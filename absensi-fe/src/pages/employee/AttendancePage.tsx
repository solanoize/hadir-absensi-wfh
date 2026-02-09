import React, { useState } from 'react';
import axios from 'axios';
import { Button, Card, Alert } from 'react-bootstrap';

const EmployeeAttendancePage: React.FC = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleClockIn = async () => {
    setMessage(null);
    setError(null);
    try {
      await axios.post('http://localhost:3000/attendance/clock-in');
      setMessage('Successfully clocked in!');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to clock in.');
    }
  };

  const handleClockOut = async () => {
    setMessage(null);
    setError(null);
    try {
      await axios.post('http://localhost:3000/attendance/clock-out');
      setMessage('Successfully clocked out!');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to clock out.');
    }
  };

  return (
    <div>
      <h2>Record Attendance</h2>
      <Card className="mb-4">
        <Card.Body className="text-center">
          {message && <Alert variant="success">{message}</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}
          <div className="d-grid gap-2">
            <Button variant="success" size="lg" onClick={handleClockIn}>
              Clock In
            </Button>
            <Button variant="danger" size="lg" onClick={handleClockOut}>
              Clock Out
            </Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default EmployeeAttendancePage;
