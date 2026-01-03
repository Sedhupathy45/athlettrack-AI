import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import LandingPage from './pages/LandingPage';
import MainLayout from './components/Layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import TrainingPlans from './pages/TrainingPlans';
import Performance from './pages/Performance';
import Login from './pages/Login';
import Signup from './pages/Signup';

/* Main application routes structure */
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="app">
            <Navbar />
            <LandingPage />
          </div>
        } />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* App Dashboard Routes */}
        <Route path="/app" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="plans" element={<TrainingPlans />} />
          <Route path="performance" element={<Performance />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
