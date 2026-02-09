import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Button, Alert, Spinner, Row, Col } from 'react-bootstrap';
import { format, startOfMonth, endOfDay } from 'date-fns';

interface AttendanceRecord {
  id: string;
  timestamp: string;
  status: 'IN' | 'OUT';
  employee: {
    id: string;
    name: string;
    email: string;
  };
}

const AdminAttendanceMonitorPage: React.FC = () => {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [startDate, setStartDate] = useState<string>(format(startOfMonth(new Date()), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState<string>(format(endOfDay(new Date()), 'yyyy-MM-dd'));
  const [employeeFilter, setEmployeeFilter] = useState<string>('');

  const fetchAllAttendance = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('http://localhost:3000/admin/attendance', {
        params: {
          startDate: `${startDate}T00:00:00.000Z`,
          endDate: `${endDate}T23:59:59.999Z`,
          employeeId: employeeFilter || undefined, // Only include if set
        },
      });
      setAttendance(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch attendance records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllAttendance();
  }, []); // Fetch on initial load

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    fetchAllAttendance();
  };

  return (
    <div>
      <h2>All Employee Attendance Records</h2>
      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleFilter}>
            <Row className="mb-3">
              <Col md={4}>
                <Form.Group controlId="startDate">
                  <Form.Label>Start Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="endDate">
                  <Form.Label>End Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="employeeFilter">
                  <Form.Label>Filter by Employee ID</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Employee ID"
                    value={employeeFilter}
                    onChange={(e) => setEmployeeFilter(e.target.value)}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Button variant="primary" type="submit">
              Filter Records
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {loading ? (
        <div className="text-center"><Spinner animation="border" /></div>
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : attendance.length === 0 ? (
        <Alert variant="info">No attendance records found for the selected criteria.</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Employee Email</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((record) => (
              <tr key={record.id}>
                <td>{record.employee.name}</td>
                <td>{record.employee.email}</td>
                <td>{format(new Date(record.timestamp), 'yyyy-MM-dd')}</td>
                <td>{format(new Date(record.timestamp), 'HH:mm:ss')}</td>
                <td>{record.status}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default AdminAttendanceMonitorPage;
