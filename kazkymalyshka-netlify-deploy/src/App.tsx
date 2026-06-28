import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from './stores';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { ChildProfilePage } from './pages/ChildProfilePage';
import { BookGeneratorPage } from './pages/BookGeneratorPage';
import { BookReaderPage } from './pages/BookReaderPage';

export default function App() {
  const fetchUser = useAuthStore((s) => s.fetchUser);

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/children/new" element={<ChildProfilePage />} />
          <Route path="/generate" element={<BookGeneratorPage />} />
          <Route path="/book/:id" element={<BookReaderPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
