import { useEffect, useMemo, useState } from 'react';
import { Badge, Button, Dropdown } from '../ui';
import './AudioNarrator.css';

export function AudioNarrator({ title, text, speechText, language = 'en' }) {
  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [status, setStatus] = useState('idle'); // 'idle' | 'playing' | 'paused'
  const [rate, setRate] = useState(1.0);
  const [voices, setVoices] = useState(() =>
    supported ? window.speechSynthesis.getVoices() : []
  );
  const [selectedVoiceUri, setSelectedVoiceUri] = useState('');

  useEffect(() => {
    if (!supported) return undefined;
    const syncVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    syncVoices();
    window.speechSynthesis.addEventListener('voiceschanged', syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', syncVoices);
    };
  }, [supported]);

  useEffect(() => {
    return () => {
      if (supported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [supported, title, text]);

  const recommendedVoice = useMemo(() => {
    if (!voices.length) return null;
    if (language === 'hinglish') {
      return (
        voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
        voices.find((v) => v.lang.toLowerCase().includes('en-in')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
        voices[0]
      );
    }
    return (
      voices.find((v) => v.lang.toLowerCase().includes('en-in')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
      voices[0]
    );
  }, [voices, language]);

  const activeVoice = useMemo(() => {
    if (selectedVoiceUri) {
      return voices.find((v) => v.voiceURI === selectedVoiceUri) || recommendedVoice;
    }
    return recommendedVoice;
  }, [voices, selectedVoiceUri, recommendedVoice]);

  if (!supported) {
    return null;
  }

  const startSpeaking = (speed = rate) => {
    window.speechSynthesis.cancel();
    const useHindiScript =
      language === 'hinglish' &&
      speechText &&
      activeVoice?.lang?.toLowerCase().startsWith('hi');

    const utterance = new SpeechSynthesisUtterance(useHindiScript ? speechText : text);
    if (activeVoice) {
      utterance.voice = activeVoice;
      utterance.lang = activeVoice.lang;
    } else {
      utterance.lang = language === 'hinglish' ? 'en-IN' : 'en-US';
    }

    utterance.rate = speed;
    utterance.onend = () => setStatus('idle');
    utterance.onerror = () => setStatus('idle');

    window.speechSynthesis.speak(utterance);
    setStatus('playing');
  };

  const handleTogglePlay = () => {
    if (status === 'idle') {
      startSpeaking(rate);
    } else if (status === 'playing') {
      window.speechSynthesis.pause();
      setStatus('paused');
    } else {
      window.speechSynthesis.resume();
      setStatus('playing');
    }
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setStatus('idle');
  };

  const handleCycleSpeed = () => {
    const speeds = [0.9, 1.0, 1.25];
    const next = speeds[(speeds.indexOf(rate) + 1) % speeds.length];
    setRate(next);
    if (status === 'playing') {
      startSpeaking(next);
    }
  };

  return (
    <div className="dc-audio-bar">
      <div className="dc-row-wrap">
        <Badge variant={status === 'playing' ? 'primary' : 'default'} size="sm" icon="volume">
          {status === 'playing'
            ? 'Listening...'
            : status === 'paused'
            ? 'Paused'
            : 'Audio Narration'}
        </Badge>
      </div>

      <div className="dc-audio-controls">
        {voices.length > 0 && (
          <Dropdown
            size="sm"
            className="dc-audio-voice-select"
            ariaLabel="Narration voice"
            value={activeVoice?.voiceURI || ''}
            onChange={(nextUri) => {
              setSelectedVoiceUri(nextUri);
              if (status === 'playing') handleStop();
            }}
            options={voices.map((v) => ({
              value: v.voiceURI,
              label: `${v.name} (${v.lang})`,
            }))}
          />
        )}

        <Button
          size="sm"
          variant={status === 'playing' ? 'secondary' : 'primary'}
          icon={status === 'playing' ? 'pause' : 'play'}
          onClick={handleTogglePlay}
        >
          {status === 'playing'
            ? 'Pause'
            : status === 'paused'
            ? 'Resume'
            : 'Listen to Lesson'}
        </Button>

        {status !== 'idle' && (
          <Button size="sm" variant="outline" icon="x" onClick={handleStop}>
            Stop
          </Button>
        )}

        <Button size="sm" variant="ghost" onClick={handleCycleSpeed} title="Change narration speed">
          {rate}x
        </Button>
      </div>
    </div>
  );
}
