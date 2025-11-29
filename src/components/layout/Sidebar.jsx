import React from 'react';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">D</div>
        <div className="sidebar-title">
          <span className="sidebar-title-main">Dealer Portal</span>
          <span className="sidebar-title-sub">Network Console</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div>
          <div className="sidebar-nav-section-label">Dashboard</div>
          <div className="sidebar-nav-item active">
            <span className="sidebar-nav-icon">📊</span>
            <span>Dealer Dashboard</span>
          </div>
        </div>
        <div>
          <div className="sidebar-nav-section-label">Operations</div>
          <div className="sidebar-nav-item">
            <span className="sidebar-nav-icon">🧾</span>
            <span>Orders</span>
          </div>
          <div className="sidebar-nav-item">
            <span className="sidebar-nav-icon">📦</span>
            <span>Inventory</span>
          </div>
          <div className="sidebar-nav-item">
            <span className="sidebar-nav-icon">⚙️</span>
            <span>Settings</span>
          </div>
        </div>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">JD</div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">Ankit kr Kushwaha</span>
            <span className="sidebar-user-role">Network Ops</span>
          </div>
        </div>
        <span className="sidebar-badge">
          <span style={{ width: 6, height: 6, borderRadius: 999, background: '#22c55e' }} />
          Online
        </span>
      </div>
    </aside>
  );
};

export default Sidebar;
