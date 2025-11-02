import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './components/AppContext';
import { LoginScreen } from './components/LoginScreen';
import { CreateProfile } from './components/CreateProfile';
import { CreateEvent } from './components/CreateEvent';
import { EventsPage } from './components/EventsPage';
import { MessagesPage } from './components/MessagesPage';
import { MyEventsPage } from './components/MyEventsPage';
import { SettingsPage } from './components/SettingsPage';
import { Toaster } from './components/ui/sonner';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { currentUser } = useApp();
  
  if (!currentUser) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
}

function AppRoutes() {
  const { currentUser } = useApp();

  return (
    <>
      <Routes>
        <Route 
          path="/" 
          element={currentUser ? <Navigate to="/events" replace /> : <LoginScreen />} 
        />
        <Route path="/create-profile" element={<CreateProfile />} />
        <Route
          path="/events"
          element={
            <ProtectedRoute>
              <EventsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-event"
          element={
            <ProtectedRoute>
              <CreateEvent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/messages"
          element={
            <ProtectedRoute>
              <MessagesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-events"
          element={
            <ProtectedRoute>
              <MyEventsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster position="top-center" />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </Router>
  );
}
