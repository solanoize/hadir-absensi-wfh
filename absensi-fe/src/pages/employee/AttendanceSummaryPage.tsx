import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Button, Alert, Card, Row, Col } from 'react-bootstrap';
import { format, startOfMonth, endOfDay } from 'date-fns';

interface AttendanceRecord {
  id: string;
  timestamp: string;
  status: 'IN' | 'OUT';
}

const EmployeeAttendanceSummaryPage: React.FC = () => {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [startDate, setStartDate] = useState<string>(format(startOfMonth(new Date()), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState<string>(format(endOfDay(new Date()), 'yyyy-MM-dd'));

  const fetchAttendanceSummary = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('http://localhost:3000/attendance/summary', {
        params: {
          startDate: `${startDate}T00:00:00.000Z`, // API expects ISO format
          endDate: `${endDate}T23:59:59.999Z`,   // API expects ISO format
        },
      });
      setAttendance(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch attendance summary.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendanceSummary();
  }, []); // Fetch on initial load

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    fetchAttendanceSummary();
  };

  return (
    <div>
      <h2>Your Attendance Summary</h2>
      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleFilter}>
            <Row className="mb-3">
              <Col>
                <Form.Group controlId="startDate">
                  <Form.Label>Start Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group controlId="endDate">
                  <Form.Label>End Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Button variant="primary" type="submit">
              Filter
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {loading ? (
        <p>Loading attendance records...</p>
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : attendance.length === 0 ? (
        <Alert variant="info">No attendance records found for the selected period.</Alert>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((record) => (
              <tr key={record.id}>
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

export default EmployeeAttendanceSummaryPage;
