import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from 'react';
import Login from "./pages/Login";
import StudentDashboard from "./pages/clubMember/StudentDashboard";
import Studentclubs from "./pages/clubMember/Studentclubs";
import Sidebar from "./components/Sidebar";
import Studentevents from "./pages/clubMember/Studentevents";
import Studentprofile from "./pages/clubMember/Studentprofile";
import Studentnotifications from "./pages/clubMember/Studentnotifications";
import ClubHeadDashboard from "./pages/clubHead/ClubHeadDashboard";
import MemberManagement from "./pages/clubHead/MemberManagement";
// import AdminDashboard from "./pages/AdminDashboard";
import AkarshanClub from "./pages/clubMember/clubs/AkarshanClub";
import TechClub from "./pages/clubMember/clubs/TechClub";
import DramaClub from "./pages/clubMember/clubs/DramaClub";
import SportsClub from "./pages/clubMember/clubs/SportsClub";

// Layout component to wrap pages with Sidebar
function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const closeOnRoute = () => setIsOpen(false);
    window.addEventListener('hashchange', closeOnRoute);
    return () => window.removeEventListener('hashchange', closeOnRoute);
  }, []);
  return (
    <div style={{ display: "flex", minHeight: "100vh", position: 'relative' }}>
      <button className="hamburger" onClick={() => setIsOpen(!isOpen)} aria-label="Open menu">
        ☰ Menu
      </button>
      <div className={`drawer-overlay ${isOpen ? 'show' : ''}`} onClick={() => setIsOpen(false)}></div>
      <div className={` ${isOpen ? 'open' : ''}`}> 
        <Sidebar />
      </div>
      {children}
    </div>
  );
}

// ProtectedRoute component to check for auth token and role
function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  
  // Redirect to login if not authenticated
  if (!token) {
    return <Navigate to="/" replace />;
  }
  
  // Check if the allowedRole is an array and includes the current role
  // or if it's a string and matches the current role
  const hasAccess = Array.isArray(allowedRole) 
    ? allowedRole.includes(role)
    : role === allowedRole;
    
  if (!hasAccess) {
    // Redirect to appropriate dashboard based on role
    const redirectPath = role === 'clubhead' ? '/clubhead/dashboard' : 
                        role === 'admin' ? '/admin/dashboard' : '/dashboard';
    return <Navigate to={redirectPath} replace />;
  }
  
  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <StudentDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/clubs"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <Studentclubs />
              </Layout>
            </ProtectedRoute>
          }
        />
        {/* New individual club routes */}
        <Route
          path="/clubs/akarshan"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <AkarshanClub />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/clubs/tech"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <TechClub />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/clubs/drama"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <DramaClub />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/clubs/sports"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <SportsClub />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/events"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <Studentevents />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <Studentprofile />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute allowedRole={['student', 'clubhead']}>
              <Layout>
                <Studentnotifications />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        {/* Club Head Routes */}
        <Route
          path="/clubhead"
          element={
            <ProtectedRoute allowedRole="clubhead">
              <Layout>
                <ClubHeadDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/clubhead/dashboard"
          element={
            <ProtectedRoute allowedRole="clubhead">
              <Layout>
                <ClubHeadDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/clubhead/members"
          element={
            <ProtectedRoute allowedRole="clubhead">
              <Layout>
                <MemberManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        {/* Admin routes can be added here when needed */}
      </Routes>
    </Router>
  );
}

export default App;