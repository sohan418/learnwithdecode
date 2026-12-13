import { useLearning } from '../../context/learningStore';
import { Button } from '../ui';
import { Navbar } from './Navbar';
import './AppShell.css';

export function AppShell({ children }) {
  const { view, state, openDashboard, openStudio, openBookmarks, openInterviewBank } = useLearning();

  return (
    <div className="dc-shell">
      <Navbar />
      <main className="dc-shell-main">{children}</main>

      <footer className="dc-footer">
        <div className="dc-container dc-footer-inner">
          <span>Decode · Interactive AI &amp; Systems Learning Platform</span>
          <div className="dc-row-wrap">
            <Button variant="ghost" size="sm" active={view === 'dashboard'} onClick={openDashboard}>
              Explore
            </Button>
            <Button variant="ghost" size="sm" active={view === 'interview'} onClick={openInterviewBank}>
              Interview Q&amp;A
            </Button>
            <Button variant="ghost" size="sm" active={view === 'studio'} onClick={openStudio}>
              AI Studio
            </Button>
            <Button variant="ghost" size="sm" active={view === 'bookmarks'} onClick={openBookmarks}>
              Saved ({state.bookmarks.length})
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
