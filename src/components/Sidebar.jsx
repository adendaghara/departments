import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Sidebar({ activePage, onNavigate }) {
  const { t } = useTranslation();

  const navItems = [
    { id: 'dashboard', label: t('sidebar.dashboard'), icon: '⊞' },
    { id: 'departments', label: t('sidebar.departments'), icon: '🏢' },
    { id: 'employees', label: t('sidebar.employees'), icon: '👥' },
    { id: 'reports', label: t('sidebar.reports'), icon: '📊' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">🏛</div>
        <div>
          <div className="logo-text">{t('sidebar.title')}</div>
          <div className="logo-sub">{t('sidebar.subtitle')}</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-label">{t('sidebar.menuLabel')}</div>
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">v1.0.0 © 2026</div>
    </aside>
  );
}
