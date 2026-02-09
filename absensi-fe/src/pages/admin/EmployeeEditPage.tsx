import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Alert, Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

interface EmployeeFormData {
  name: string;
  email: string;
  password?: string; // Only for creation or password change
  role: string;
  position: string;
  phoneNumber?: string;
}

const AdminEmployeeEditPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>(); // 'id' will be undefined for new employee
  const navigate = useNavigate();
  const [formData, setFormData] = useState<EmployeeFormData>({
    name: '',
    email: '',
    role: 'employee', // Default role
    position: '',
    phoneNumber: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isNewEmployee, setIsNewEmployee] = useState(true);

  useEffect(() => {
    if (id) {
      setIsNewEmployee(false);
      const fetchEmployee = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await axios.get(`http://localhost:3000/admin/employees`); // Assuming this returns all, need to filter
          const employee = response.data.find((emp: any) => emp.id === id); // Find by ID
          if (employee) {
            setFormData({
              name: employee.name,
              email: employee.email,
              role: employee.role,
              position: employee.position,
              phoneNumber: employee.phoneNumber || '',
              password: '', // Password is not fetched
            });
          } else {
            setError('Employee not found.');
          }
        } catch (err: any) {
          setError(err.response?.data?.message || 'Failed to fetch employee details.');
        } finally {
          setLoading(false);
        }
      };
      fetchEmployee();
    } else {
      setIsNewEmployee(true);
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      if (isNewEmployee) {
        await axios.post('http://localhost:3000/admin/employees', formData);
        setSuccess('Employee created successfully!');
      } else {
        await axios.put(`http://localhost:3000/admin/employees/${id}`, formData);
        setSuccess('Employee updated successfully!');
      }
      navigate('/admin/employees'); // Redirect back to list
    } catch (err: any) {
      setError(err.response?.data?.message || 'Operation failed.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !id) { // Only show spinner on initial load if editing
    return <div className="text-center"><Spinner animation="border" /></div>;
  }

  return (
    <div>
      <h2>{isNewEmployee ? 'Add New Employee' : 'Edit Employee'}</h2>
      <Card>
        <Card.Body>
          {success && <Alert variant="success">{success}</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={!isNewEmployee} // Email usually not editable after creation
              />
            </Form.Group>
            {isNewEmployee && (
              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password || ''}
                  onChange={handleChange}
                  required={isNewEmployee} // Password required only for new employee
                />
              </Form.Group>
            )}
            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="employee">Employee</option>
                <option value="admin">Admin</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Position</Form.Label>
              <Form.Control
                type="text"
                name="position"
                value={formData.position}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="text"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
              />
            </Form.Group>
            <Button variant="primary" type="submit" className="me-2" disabled={loading}>
              {loading ? <Spinner animation="border" size="sm" /> : (isNewEmployee ? 'Add Employee' : 'Update Employee')}
            </Button>
            <Button variant="secondary" onClick={() => navigate('/admin/employees')}>
              Cancel
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default AdminEmployeeEditPage;
