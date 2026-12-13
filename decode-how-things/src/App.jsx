import { LearningProvider } from './context/LearningContext';
import { useLearning } from './context/learningStore';
import { ThemeProvider } from './context/ThemeContext';
import { AIStudioView } from './components/features/AIStudioView';
import { BookmarksView } from './components/features/BookmarksView';
import { CourseOverviewView } from './components/features/CourseOverviewView';
import { DashboardView } from './components/features/DashboardView';
import { InterviewBankView } from './components/features/InterviewBankView';
import { LessonPlayer } from './components/features/LessonPlayer';
import { ProgressDashboardView } from './components/features/ProgressDashboardView';
import { AppShell } from './components/layout/AppShell';

function PlatformRouter() {
  const { view, activeTrack } = useLearning();

  return (
    <AppShell>
      {view === 'dashboard' && <DashboardView />}
      {view === 'progress' && <ProgressDashboardView />}
      {view === 'course' && <CourseOverviewView />}
      {view === 'lesson' && <LessonPlayer key={activeTrack?.id || 'lesson'} />}
      {view === 'interview' && <InterviewBankView />}
      {view === 'studio' && <AIStudioView />}
      {view === 'bookmarks' && <BookmarksView />}
    </AppShell>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LearningProvider>
        <PlatformRouter />
      </LearningProvider>
    </ThemeProvider>
  );
}
