import { useCallback, useEffect, useMemo, useState } from 'react';
import { TRACKS } from '../data/curriculum';
import { LearningContext } from './learningStore';

const STORAGE_KEY = 'decode_learning_state_v1';

const DEFAULT_STATE = {
  completedLessons: [],
  completedSteps: {},
  masteredQuestions: [],
  sectionQuizzes: {},
  courseQuizzes: {},
  bookmarks: [],
  notes: {},
  customTracks: [],
  tutorHistory: {},
  xp: 0,
  language: 'en',
  lastVisited: null,
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = { ...DEFAULT_STATE, ...JSON.parse(raw) };
    if (parsed.language !== 'en' && parsed.language !== 'hinglish') {
      parsed.language = 'en';
    }
    return parsed;
  } catch {
    return DEFAULT_STATE;
  }
}

function parseUrlLocation(tracks) {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);
  const stepParam = Math.max(0, Number.parseInt(params.get('step') || '1', 10) - 1 || 0);
  const rawSectionQuiz = params.get('sectionQuiz');
  const sectionQuizModIdx =
    rawSectionQuiz !== null && rawSectionQuiz !== ''
      ? Math.max(0, Number.parseInt(rawSectionQuiz, 10) || 0)
      : null;
  const parts = pathname.split('/').filter(Boolean);

  if (parts[0] === 'studio') {
    return {
      view: 'studio',
      trackId: tracks[0].id,
      lessonId: tracks[0].lessons[0].id,
      stepIndex: 0,
    };
  }

  if (parts[0] === 'saved' || parts[0] === 'bookmarks') {
    return {
      view: 'bookmarks',
      trackId: tracks[0].id,
      lessonId: tracks[0].lessons[0].id,
      stepIndex: 0,
    };
  }

  if (parts[0] === 'interview') {
    return {
      view: 'interview',
      trackId: tracks[0].id,
      lessonId: tracks[0].lessons[0].id,
      stepIndex: 0,
    };
  }

  if (parts[0] === 'progress') {
    return {
      view: 'progress',
      trackId: tracks[0].id,
      lessonId: tracks[0].lessons[0].id,
      stepIndex: 0,
    };
  }

  if (parts[0] === 'course' && parts[1]) {
    const track = tracks.find((t) => t.id === parts[1]);
    if (track) {
      return {
        view: 'course',
        trackId: track.id,
        lessonId: track.lessons[0]?.id || '',
        stepIndex: 0,
      };
    }
  }

  if (parts[0] === 'learn' && parts[1] && parts[2]) {
    const track = tracks.find((t) => t.id === parts[1]);
    const lesson = track?.lessons.find((l) => l.id === parts[2]);
    if (track && lesson) {
      return {
        view: 'lesson',
        trackId: track.id,
        lessonId: lesson.id,
        stepIndex: Math.min(stepParam, Math.max(0, lesson.steps.length - 1)),
        sectionQuizModIdx,
      };
    }
  }

  return {
    view: 'dashboard',
    trackId: tracks[0].id,
    lessonId: tracks[0].lessons[0].id,
    stepIndex: 0,
  };
}

function buildRoutePath(view, trackId, lessonId, stepIndex, sectionQuizModIdx = null) {
  if (view === 'course') return `/course/${trackId}`;
  if (view === 'lesson') {
    if (sectionQuizModIdx !== null && sectionQuizModIdx !== undefined) {
      return `/learn/${trackId}/${lessonId}?sectionQuiz=${sectionQuizModIdx}`;
    }
    const stepNum = (stepIndex || 0) + 1;
    return stepNum > 1 ? `/learn/${trackId}/${lessonId}?step=${stepNum}` : `/learn/${trackId}/${lessonId}`;
  }
  if (view === 'studio') return '/studio';
  if (view === 'bookmarks') return '/saved';
  if (view === 'interview') return '/interview';
  if (view === 'progress') return '/progress';
  return '/';
}

export function LearningProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  const allTracks = useMemo(() => {
    return [...TRACKS, ...state.customTracks];
  }, [state.customTracks]);

  const [routeState, setRouteState] = useState(() => parseUrlLocation(allTracks));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  // Listen to browser Back / Forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setRouteState(parseUrlLocation(allTracks));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [allTracks]);

  const navigateTo = useCallback((nextRoute, replace = false) => {
    setRouteState(nextRoute);
    const targetUrl = buildRoutePath(
      nextRoute.view,
      nextRoute.trackId,
      nextRoute.lessonId,
      nextRoute.stepIndex,
      nextRoute.sectionQuizModIdx
    );
    const currentUrl = window.location.pathname + window.location.search;
    if (currentUrl !== targetUrl) {
      if (replace) {
        window.history.replaceState(null, '', targetUrl);
      } else {
        window.history.pushState(null, '', targetUrl);
      }
    }
  }, []);

  const openDashboard = useCallback(() => {
    navigateTo({
      view: 'dashboard',
      trackId: allTracks[0].id,
      lessonId: allTracks[0].lessons[0].id,
      stepIndex: 0,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [allTracks, navigateTo]);

  const openStudio = useCallback(() => {
    navigateTo({
      view: 'studio',
      trackId: allTracks[0].id,
      lessonId: allTracks[0].lessons[0].id,
      stepIndex: 0,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [allTracks, navigateTo]);

  const openBookmarks = useCallback(() => {
    navigateTo({
      view: 'bookmarks',
      trackId: allTracks[0].id,
      lessonId: allTracks[0].lessons[0].id,
      stepIndex: 0,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [allTracks, navigateTo]);

  const openInterviewBank = useCallback(() => {
    navigateTo({
      view: 'interview',
      trackId: allTracks[0].id,
      lessonId: allTracks[0].lessons[0].id,
      stepIndex: 0,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [allTracks, navigateTo]);

  const openProgressDashboard = useCallback(() => {
    navigateTo({
      view: 'progress',
      trackId: allTracks[0].id,
      lessonId: allTracks[0].lessons[0].id,
      stepIndex: 0,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [allTracks, navigateTo]);

  const openCourse = useCallback(
    (trackId, section = null) => {
      const track = allTracks.find((t) => t.id === trackId) || allTracks[0];
      navigateTo({
        view: 'course',
        trackId: track.id,
        lessonId: track.lessons[0]?.id || '',
        stepIndex: 0,
      });
      if (section === 'final-quiz') {
        setTimeout(() => {
          const el = document.getElementById('final-course-quiz');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [allTracks, navigateTo]
  );

  const isLessonUnlocked = useCallback(
    (trackId, lessonId) => {
      const track = allTracks.find((t) => t.id === trackId);
      if (!track || track.category === 'custom') return true;
      const idx = track.lessons.findIndex((l) => l.id === lessonId);
      if (idx <= 0) return true;
      if (state.completedLessons.includes(lessonId)) return true;
      const prevLesson = track.lessons[idx - 1];
      return prevLesson ? state.completedLessons.includes(prevLesson.id) : true;
    },
    [allTracks, state.completedLessons]
  );

  const openLesson = useCallback(
    (trackId, lessonId, stepIndex = 0) => {
      const track = allTracks.find((t) => t.id === trackId) || allTracks[0];
      const targetLesson =
        track.lessons.find((l) => l.id === lessonId) || track.lessons[0];
      const targetLessonId = targetLesson?.id || '';

      setState((prev) => ({
        ...prev,
        lastVisited: { trackId: track.id, lessonId: targetLessonId, stepIndex },
      }));
      navigateTo({
        view: 'lesson',
        trackId: track.id,
        lessonId: targetLessonId,
        stepIndex,
        sectionQuizModIdx: null,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [allTracks, navigateTo]
  );

  const openSectionQuiz = useCallback(
    (trackId, modIdx) => {
      const track = allTracks.find((t) => t.id === trackId) || allTracks[0];
      const mod = track?.modules?.[modIdx];
      const firstModLessonId = mod?.lessonIds?.[0] || track.lessons[0]?.id || '';
      navigateTo({
        view: 'lesson',
        trackId: track.id,
        lessonId: firstModLessonId,
        stepIndex: 0,
        sectionQuizModIdx: modIdx,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [allTracks, navigateTo]
  );

  const setStepIndex = useCallback(
    (stepIndex) => {
      setRouteState((prev) => {
        const next = { ...prev, stepIndex, sectionQuizModIdx: null };
        const targetUrl = buildRoutePath(next.view, next.trackId, next.lessonId, next.stepIndex, null);
        window.history.replaceState(null, '', targetUrl);
        setState((s) => ({
          ...s,
          lastVisited: { trackId: next.trackId, lessonId: next.lessonId, stepIndex },
        }));
        return next;
      });
    },
    []
  );

  const setLanguage = (language) => {
    setState((prev) => ({ ...prev, language }));
  };

  const markStepComplete = (lessonId, stepId) => {
    setState((prev) => {
      const existing = prev.completedSteps[lessonId] || [];
      if (existing.includes(stepId)) return prev;
      return {
        ...prev,
        completedSteps: {
          ...prev.completedSteps,
          [lessonId]: [...existing, stepId],
        },
        xp: prev.xp + 10,
      };
    });
  };

  const markLessonComplete = (lessonId, bonusXp = 40) => {
    setState((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        xp: prev.xp + bonusXp,
      };
    });
  };

  const toggleBookmark = (trackId, lessonId) => {
    const key = `${trackId}:${lessonId}`;
    setState((prev) => {
      const exists = prev.bookmarks.includes(key);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((item) => item !== key)
          : [...prev.bookmarks, key],
      };
    });
  };

  const isBookmarked = (trackId, lessonId) =>
    state.bookmarks.includes(`${trackId}:${lessonId}`);

  const toggleMasteredQuestion = (questionId) => {
    setState((prev) => {
      const existing = prev.masteredQuestions || [];
      const already = existing.includes(questionId);
      return {
        ...prev,
        masteredQuestions: already
          ? existing.filter((id) => id !== questionId)
          : [...existing, questionId],
        xp: already ? prev.xp : prev.xp + 15,
      };
    });
  };

  const recordSectionQuizResult = useCallback((trackId, modIdx, result) => {
    const key = `${trackId}:${modIdx}`;
    setState((prev) => {
      const existing = prev.sectionQuizzes?.[key];
      const firstPass = result.passed && !existing?.passed;
      const keepBestScore = existing && existing.pct > result.pct ? existing : result;
      return {
        ...prev,
        sectionQuizzes: {
          ...(prev.sectionQuizzes || {}),
          [key]: {
            ...keepBestScore,
            passed: Boolean(existing?.passed || result.passed),
            lastAttemptPct: result.pct,
            completedAt: new Date().toISOString(),
          },
        },
        xp: firstPass ? prev.xp + 25 : prev.xp,
      };
    });
  }, []);

  const recordCourseQuizResult = useCallback((trackId, result) => {
    setState((prev) => {
      const existing = prev.courseQuizzes?.[trackId];
      const firstPass = result.passed && !existing?.passed;
      const keepBestScore = existing && existing.pct > result.pct ? existing : result;
      return {
        ...prev,
        courseQuizzes: {
          ...(prev.courseQuizzes || {}),
          [trackId]: {
            ...keepBestScore,
            passed: Boolean(existing?.passed || result.passed),
            lastAttemptPct: result.pct,
            completedAt: new Date().toISOString(),
          },
        },
        xp: firstPass ? prev.xp + 50 : prev.xp,
      };
    });
  }, []);

  const exportBackup = () => {
    return JSON.stringify(
      {
        app: 'decode-how-things',
        version: 1,
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2
    );
  };

  const importBackup = (rawJson) => {
    const parsed = JSON.parse(rawJson);
    const payload = parsed?.data || parsed;
    if (!payload || typeof payload !== 'object' || !Array.isArray(payload.completedLessons)) {
      throw new Error('Invalid Decode backup file format.');
    }
    setState({ ...DEFAULT_STATE, ...payload });
  };

  const resetProgress = () => {
    setState(DEFAULT_STATE);
  };

  const saveNote = (lessonId, text) => {
    setState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [lessonId]: text },
    }));
  };

  const appendTutorMessage = (lessonId, message) => {
    setState((prev) => {
      const existing = prev.tutorHistory[lessonId] || [];
      return {
        ...prev,
        tutorHistory: {
          ...prev.tutorHistory,
          [lessonId]: [...existing, message],
        },
      };
    });
  };

  const addCustomLesson = (topic, category, difficulty, generatedLesson) => {
    const customTrackId = `custom-${category}`;
    setState((prev) => {
      const existingIndex = prev.customTracks.findIndex((t) => t.id === customTrackId);
      let updatedTracks;

      if (existingIndex >= 0) {
        updatedTracks = prev.customTracks.map((track, idx) =>
          idx === existingIndex
            ? { ...track, lessons: [generatedLesson, ...track.lessons] }
            : track
        );
      } else {
        updatedTracks = [
          {
            id: customTrackId,
            title: `Custom: ${topic}`,
            category: 'custom',
            difficulty,
            icon: 'sparkles',
            estimatedMinutes: 15,
            description: 'AI-structured custom tutorials generated in your Studio.',
            lessons: [generatedLesson],
          },
          ...prev.customTracks,
        ];
      }

      return {
        ...prev,
        customTracks: updatedTracks,
        xp: prev.xp + 25,
      };
    });

    openLesson(customTrackId, generatedLesson.id, 0);
  };

  const totalLessonsCount = useMemo(
    () => allTracks.reduce((sum, t) => sum + t.lessons.length, 0),
    [allTracks]
  );

  const activeTrack = useMemo(
    () => allTracks.find((t) => t.id === routeState.trackId) || allTracks[0],
    [allTracks, routeState.trackId]
  );

  const activeLesson = useMemo(
    () =>
      activeTrack?.lessons.find((l) => l.id === routeState.lessonId) ||
      activeTrack?.lessons[0],
    [activeTrack, routeState.lessonId]
  );

  // Keep browser tab title synced with the current route
  useEffect(() => {
    if (routeState.view === 'course' && activeTrack) {
      document.title = `${activeTrack.title} — Decode`;
    } else if (routeState.view === 'lesson' && activeLesson) {
      document.title = `${activeLesson.title} — Decode`;
    } else if (routeState.view === 'studio') {
      document.title = 'AI Tutorial Studio — Decode';
    } else if (routeState.view === 'bookmarks') {
      document.title = 'Saved Tutorials — Decode';
    } else if (routeState.view === 'interview') {
      document.title = 'Interview Prep Hub — Decode';
    } else if (routeState.view === 'progress') {
      document.title = 'Course Progress Dashboard — Decode';
    } else {
      document.title = 'Decode — AI & Interactive Learning Platform';
    }
  }, [routeState.view, activeTrack, activeLesson]);

  return (
    <LearningContext.Provider
      value={{
        state,
        language: state.language || 'en',
        setLanguage,
        allTracks,
        totalLessonsCount,
        view: routeState.view,
        activeRoute: routeState,
        activeTrack,
        activeLesson,
        openDashboard,
        openCourse,
        openStudio,
        openBookmarks,
        openInterviewBank,
        openProgressDashboard,
        openLesson,
        openSectionQuiz,
        setStepIndex,
        markStepComplete,
        markLessonComplete,
        toggleBookmark,
        isBookmarked,
        isLessonUnlocked,
        toggleMasteredQuestion,
        recordSectionQuizResult,
        recordCourseQuizResult,
        saveNote,
        appendTutorMessage,
        addCustomLesson,
        exportBackup,
        importBackup,
        resetProgress,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}
