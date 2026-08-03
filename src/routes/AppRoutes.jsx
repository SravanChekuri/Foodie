import { Routes, Route } from 'react-router-dom';
import HomePage from '@/features/home/HomePage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
}

export default AppRoutes;
