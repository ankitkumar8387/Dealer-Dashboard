import React from 'react';

const Header = () => {
  return (
    <header className="main-header">
      <div className="header-left">
        <span className="header-title">Dealer Dashboard</span>
        <span className="header-subtitle">Manage dealer profiles, statuses, and operations.</span>
      </div>
      <div className="header-right">
        <span className="header-badge">Live environment</span>
        <div className="header-avatar" />
      </div>
    </header>
  );
};

export default Header;
