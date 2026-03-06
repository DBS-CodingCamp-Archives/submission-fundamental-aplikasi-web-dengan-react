import { Navigate, Route, Routes } from 'react-router';
import { Navbar } from './components/Navbar';
import { useSession } from './hooks/useSession';
import NotFound from './pages/404';
import AddNote from './pages/AddNote';
import ArchiveNote from './pages/ArchiveNote';
import DetailNote from './pages/DetailNote';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

const ProtectedRoute = ({ authedUser, isLoading, children }) => {
  if (isLoading) {
    return children;
  }

  if (!authedUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const PublicRoute = ({ authedUser, isLoading, children }) => {
  if (isLoading) {
    return children;
  }

  if (authedUser) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const { authedUser, isLoading } = useSession();

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute authedUser={authedUser} isLoading={isLoading}>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute authedUser={authedUser} isLoading={isLoading}>
              <Register />
            </PublicRoute>
          }
        />

        <Route
          path="/"
          element={
            <ProtectedRoute authedUser={authedUser} isLoading={isLoading}>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notes/:noteId"
          element={
            <ProtectedRoute authedUser={authedUser} isLoading={isLoading}>
              <DetailNote />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notes/new"
          element={
            <ProtectedRoute authedUser={authedUser} isLoading={isLoading}>
              <AddNote />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notes/archive"
          element={
            <ProtectedRoute authedUser={authedUser} isLoading={isLoading}>
              <ArchiveNote />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
