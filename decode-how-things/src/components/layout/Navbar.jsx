import { useState } from 'react';
import { useLearning } from '../../context/learningStore';
import { UI_COPY } from '../../data/translations';
import { Badge, Button, Icon } from '../ui';
import { LanguageSelector } from './LanguageSelector';
import { ThemeToggle } from './ThemeToggle';
import './Navbar.css';

export function Navbar() {
  const {
    view,
    state,
    language,
    totalLessonsCount,
    openDashboard,
    openProgressDashboard,
    openStudio,
    openBookmarks,
    openInterviewBank,
  } = useLearning();
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[language] || UI_COPY.en;

  const navigateAndClose = (fn) => {
    fn();
    setMobileOpen(false);
  };

  return (
    <header className="dc-navbar">
      <div className="dc-container dc-navbar-inner">
        <button type="button" className="dc-brand" onClick={() => navigateAndClose(openDashboard)}>
          <span className="dc-brand-mark">
            <Icon name="layers" size={18} />
          </span>
          <span>Decode</span>
          <span className="dc-desktop-only">
            <Badge variant="primary" size="sm">
              AI Platform
            </Badge>
          </span>
        </button>

        <nav className="dc-nav-links" aria-label="Primary navigation">
          <Button
            variant="ghost"
            size="sm"
            icon="compass"
            active={view === 'dashboard' || view === 'course'}
            onClick={openDashboard}
          >
            {copy.explore}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            icon="barChart"
            active={view === 'progress'}
            onClick={openProgressDashboard}
          >
            Progress
          </Button>
          <Button
            variant="ghost"
            size="sm"
            icon="award"
            active={view === 'interview'}
            onClick={openInterviewBank}
          >
            Interview Q&amp;A
          </Button>
          <Button
            variant="ghost"
            size="sm"
            icon="sparkles"
            active={view === 'studio'}
            onClick={openStudio}
          >
            {copy.studio}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            icon="bookmark"
            active={view === 'bookmarks'}
            onClick={openBookmarks}
          >
            {copy.saved} ({state.bookmarks.length})
          </Button>
        </nav>

        <div className="dc-nav-actions">
          <span className="dc-desktop-only">
            <LanguageSelector />
          </span>
          <Badge variant="success" size="sm" icon="award">
            {state.xp} XP
          </Badge>
          <span className="dc-desktop-only">
            <Badge variant="default" size="sm">
              {state.completedLessons.length}/{totalLessonsCount}
            </Badge>
          </span>
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            icon={mobileOpen ? 'x' : 'menu'}
            className="dc-mobile-only"
            aria-label="Toggle mobile menu"
            onClick={() => setMobileOpen((o) => !o)}
          />
        </div>
      </div>

      {mobileOpen && (
        <div className="dc-mobile-drawer">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <Button
              variant="ghost"
              size="sm"
              icon="compass"
              active={view === 'dashboard' || view === 'course'}
              onClick={() => navigateAndClose(openDashboard)}
            >
              {copy.explore}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              icon="barChart"
              active={view === 'progress'}
              onClick={() => navigateAndClose(openProgressDashboard)}
            >
              Progress
            </Button>
            <Button
              variant="ghost"
              size="sm"
              icon="award"
              active={view === 'interview'}
              onClick={() => navigateAndClose(openInterviewBank)}
            >
              Interview Q&amp;A
            </Button>
            <Button
              variant="ghost"
              size="sm"
              icon="sparkles"
              active={view === 'studio'}
              onClick={() => navigateAndClose(openStudio)}
            >
              {copy.studio}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              icon="bookmark"
              active={view === 'bookmarks'}
              onClick={() => navigateAndClose(openBookmarks)}
            >
              {copy.saved} ({state.bookmarks.length})
            </Button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <LanguageSelector />
            <Badge variant="default" size="sm">
              {state.completedLessons.length}/{totalLessonsCount} Done
            </Badge>
          </div>
        </div>
      )}
    </header>
  );
}
