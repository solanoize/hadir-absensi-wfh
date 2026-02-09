import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.tsx';
import LoginPage from './pages/LoginPage.tsx'; // Will create this later
import Navbar from './components/Navbar.tsx'; // Will create this later

// Employee Pages (Placeholders for now, will create later)
import EmployeeProfilePage from './pages/employee/ProfilePage.tsx';
import EmployeeAttendancePage from './pages/employee/AttendancePage.tsx';
import EmployeeAttendanceSummaryPage from './pages/employee/AttendanceSummaryPage.tsx';

// Admin Pages (Placeholders for now, will create later)
import AdminEmployeeListPage from './pages/admin/EmployeeListPage.tsx';
import AdminEmployeeEditPage from './pages/admin/EmployeeEditPage.tsx';
import AdminAttendanceMonitorPage from './pages/admin/AttendanceMonitorPage.tsx';

import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import type { JSX } from 'react';
import { Container } from 'react-bootstrap'; // Import Container component

// Private Route Component
const PrivateRoute: React.FC<{ children: JSX.Element; allowedRoles?: string[] }> = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Optional: Role-based access control
  if (allowedRoles && user && !allowedRoles.includes(user.role || '')) {
    // Redirect to an unauthorized page or home
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <Router>
      <Navbar /> {/* Global Navbar */}
      <Container fluid className="mt-4">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />

          {/* Redirect to /login if not authenticated, otherwise to home dashboard or employee profile */}
          <Route path="/" element={isAuthenticated ? <Navigate to="/employee/profile" replace /> : <Navigate to="/login" replace />} />

          {/* Employee Routes */}
          <Route
            path="/employee/profile"
            element={
              <PrivateRoute allowedRoles={['employee']}>
                {/* Assuming 'employee' role */}
                <EmployeeProfilePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/employee/attendance"
            element={
              <PrivateRoute allowedRoles={['employee']}>
                <EmployeeAttendancePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/employee/summary"
            element={
              <PrivateRoute allowedRoles={['employee']}>
                <EmployeeAttendanceSummaryPage />
              </PrivateRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/employees"
            element={
              <PrivateRoute allowedRoles={['admin']}>
                {/* Assuming 'admin' role */}
                <AdminEmployeeListPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/employees/:id" // For editing a specific employee
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <AdminEmployeeEditPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/attendance-monitor"
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <AdminAttendanceMonitorPage />
              </PrivateRoute>
            }
          />

          {/* Catch-all for unknown routes */}
          <Route path="*" element={<p className="text-center">404 - Page Not Found</p>} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
