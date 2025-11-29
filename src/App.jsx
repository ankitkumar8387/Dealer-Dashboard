import React from 'react';
import MainLayout from './components/layout/MainLayout';
import DealerDashboard from './components/dashboard/DealerDashboard';

const App = () => {
  return (
    <MainLayout>
      <DealerDashboard />
    </MainLayout>
  );
};

export default App;
