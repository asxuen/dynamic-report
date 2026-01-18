import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import DashboardHome from './pages/DashboardHome';
import DashboardV2 from './pages/DashboardV2';
import DesignerV2 from './pages/DesignerV2';
import DesignerLegacy from './pages/DesignerLegacy';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<DashboardHome />} />
        <Route path="/dashboard-v2" element={<DashboardV2 />} />
        <Route path="/designer" element={<DesignerV2 />} />
        <Route path="/designer-legacy" element={<DesignerLegacy />} />
      </Routes>
    </HashRouter>
  );
};

export default App;