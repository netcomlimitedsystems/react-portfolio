import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import BlogPage from './pages/BlogPage';
import MyCoursesPage from './pages/MyCoursesPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'courses':
        return <CoursesPage onAuthClick={() => setShowAuthModal(true)} />;
      case 'blog':
        return <BlogPage />;
      case 'my-courses':
        return <MyCoursesPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar
          onNavigate={setCurrentPage}
          currentPage={currentPage}
          onAuthClick={() => setShowAuthModal(true)}
        />
        {renderPage()}
        {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
      </div>
    </AuthProvider>
  );
}

export default App;
