import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import DepartmentsPage from './components/DepartmentsPage.jsx';
import LoginPage from './components/LoginPage.jsx';
import './styles/app.css';

export default function App() {
  const { i18n } = useTranslation();

  const [activePage, setActivePage] = useState('departments');
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (saved && token) {
      try { return JSON.parse(saved); } catch { return null; }
    }
    return null;
  });

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const dir = i18n.language.startsWith('ar') ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const handleLoginSuccess = (loggedUser) => {
    setUser(loggedUser);
    setActivePage('departments');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <div className="app-main">
        <Header
          activePage={activePage}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(prev => !prev)}
          user={user}
          onLogout={handleLogout}
        />
        <main className="app-content">
          {activePage === 'departments' && <DepartmentsPage />}
        </main>
      </div>
    </div>
  );
}
