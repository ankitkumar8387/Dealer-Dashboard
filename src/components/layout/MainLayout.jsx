import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const MainLayout = ({ children }) => {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <Header />
        <main className="main-content">
          <div className="main-inner">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
