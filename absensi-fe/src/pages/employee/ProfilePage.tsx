import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.tsx';
import axios from 'axios';
import { Card, Form, Button, Alert } from 'react-bootstrap';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role?: string;
  position?: string;
  phoneNumber?: string;
  photo?: string;
}

const EmployeeProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      try {
        const response = await axios.get(`http://localhost:3000/user/me`);
        setProfile(response.data);
        setName(response.data.name);
        setPhoneNumber(response.data.phoneNumber || '');
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to fetch profile.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (password && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      const updatePayload: any = { name, phoneNumber };
      if (password) {
        updatePayload.password = password;
      }
      const response = await axios.put(`http://localhost:3000/user/me`, updatePayload);
      setProfile(response.data);
      setSuccess('Profile updated successfully!');
      setEditMode(false);
      setPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    }
  };

  if (loading) {
    return <p>Loading profile...</p>;
  }

  if (error && !profile) {
    return <Alert variant="danger">{error}</Alert>;
  }

  return (
    <div>
      <h2>Employee Profile</h2>
      <Card className="mb-4">
        <Card.Body>
          {success && <Alert variant="success">{success}</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}
          {!editMode ? (
            <div>
              <p><strong>Name:</strong> {profile?.name}</p>
              <p><strong>Email:</strong> {profile?.email}</p>
              <p><strong>Role:</strong> {profile?.role}</p>
              <p><strong>Position:</strong> {profile?.position || 'N/A'}</p>
              <p><strong>Phone Number:</strong> {profile?.phoneNumber || 'N/A'}</p>
              <Button variant="secondary" onClick={() => setEditMode(true)}>Edit Profile</Button>
            </div>
          ) : (
            <Form onSubmit={handleUpdate}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control type="text" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>New Password (leave blank to keep current)</Form.Label>
                <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Confirm New Password</Form.Label>
                <Form.Control type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              </Form.Group>
              <Button variant="primary" type="submit" className="me-2">Save Changes</Button>
              <Button variant="secondary" onClick={() => setEditMode(false)}>Cancel</Button>
            </Form>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default EmployeeProfilePage;
