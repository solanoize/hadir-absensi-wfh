import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Alert, Spinner, Modal, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  position: string;
  phoneNumber?: string;
}

const AdminEmployeeListPage: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('http://localhost:3000/admin/employees');
      setEmployees(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch employees.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDeleteClick = (employee: Employee) => {
    setEmployeeToDelete(employee);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!employeeToDelete) return;
    setError(null);
    try {
      // Assuming a DELETE endpoint exists, which is common but not explicitly listed in current API.
      // For this example, we'll simulate or add a placeholder.
      // await axios.delete(`http://localhost:3000/admin/employees/${employeeToDelete.id}`);
      alert('Delete functionality not yet implemented in backend API.');
      setEmployees(employees.filter(emp => emp.id !== employeeToDelete.id)); // Optimistic update
      setShowDeleteModal(false);
      setEmployeeToDelete(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete employee.');
    }
  };

  return (
    <div>
      <h2>Employee Management</h2>
      <Button variant="primary" className="mb-3" onClick={() => navigate('/admin/employees/new')}>
        Add New Employee
      </Button>

      {loading ? (
        <div className="text-center"><Spinner animation="border" /></div>
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : employees.length === 0 ? (
        <Alert variant="info">No employees found.</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Position</th>
              <th>Phone Number</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.role}</td>
                <td>{employee.position}</td>
                <td>{employee.phoneNumber || 'N/A'}</td>
                <td>
                  <Button variant="info" size="sm" className="me-2" onClick={() => navigate(`/admin/employees/${employee.id}`)}>
                    Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDeleteClick(employee)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete employee "{employeeToDelete?.name}"? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AdminEmployeeListPage;
