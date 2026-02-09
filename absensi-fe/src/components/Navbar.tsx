import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useAuth } from '../context/AuthContext.tsx';
import { useNavigate } from 'react-router-dom';

const AppNavbar: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand className="fw-bold fs-4">🚀 Absensi App</Navbar.Brand>
        </LinkContainer>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {isAuthenticated && user && user.role === 'employee' && (
              <>
                <LinkContainer to="/employee/profile">
                  <Nav.Link>Profile</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/employee/attendance">
                  <Nav.Link>Attendance</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/employee/summary">
                  <Nav.Link>Summary</Nav.Link>
                </LinkContainer>
              </>
            )}
            {isAuthenticated && user && user.role === 'admin' && (
              <>
                <LinkContainer to="/admin/employees">
                  <Nav.Link>Employees</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/admin/attendance-monitor">
                  <Nav.Link>Monitor Attendance</Nav.Link>
                </LinkContainer>
              </>
            )}
          </Nav>
          <Nav>
            {isAuthenticated && (
              <Button variant="outline-light" onClick={handleLogout} className="ms-3">
                Logout ({user?.name})
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
