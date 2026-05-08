import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  // Database se staff fetch karne ka function
  const fetchStaff = async () => {
    try {
      const response = await axios.get('https://localhost:7157/api/Registration/get-all-staff');
      setStaff(response.data);
    } catch (error) {
      console.error("Error fetching staff:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-0">Staff Directory</h2>
          <p className="text-muted">Manage your Sales and Support team</p>
        </div>
        <Link to="/register-staff" className="btn btn-success px-4 shadow-sm">+ Add Staff</Link>
      </div>

      <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
        <div className="table-responsive">
          {loading ? (
            <div className="text-center p-5">
              <div className="spinner-border text-primary" role="status"></div>
              <p className="mt-2">Loading data...</p>
            </div>
          ) : (
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="ps-4 py-3">Name</th>
                  <th className="py-3">Email</th>
                  <th className="py-3">Role</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {staff.length > 0 ? (
                  staff.map((s) => (
                    <tr key={s.id}>
                      <td className="ps-4 py-3 fw-medium">{s.fullName}</td>
                      <td className="py-3 text-muted">{s.email}</td>
                      <td className="py-3">
                        <span className="badge bg-info-subtle text-info border border-info-subtle px-3 py-2">
                          {s.role}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className={`badge px-3 py-2 ${
                          s.status === 'Verified' ? 'bg-success' : 'bg-warning text-dark'
                        }`}>
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-5">No staff found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;