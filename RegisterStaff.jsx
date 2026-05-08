import React, { useState } from 'react';
import axios from 'axios';

const RegisterStaff = () => {
  // 1. Form state: DTO ke fields ke mutabiq
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    role: 'Teacher',
    gender: 'Other',
    mobile: '',
    city: '',
    address: ''
  });

  const [loading, setLoading] = useState(false);

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // 2. Submit Logic
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Aapka Backend URL (7157 port)
      const response = await axios.post('https://localhost:7157/api/Registration/register-staff', formData);
      
      if (response.status === 200) {
        alert("Success: " + response.data.message);
        // Form Reset
        setFormData({
          fullName: '', email: '', role: 'Teacher',
          gender: 'Other', mobile: '', city: '', address: ''
        });
      }
    } catch (error) {
      console.error("Registration Error:", error);
      // Backend se "Email delivery failed" ya "Email already registered" ka error message dikhayega
      alert(error.response?.data || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 shadow-lg p-4" style={{ borderRadius: '15px' }}>
            <h3 className="fw-bold text-primary mb-4">Onboard New Staff</h3>
            
            <form className="row g-3" onSubmit={handleSubmit}>
              {/* Full Name */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Full Name</label>
                <input 
                  type="text" name="fullName" className="form-control" 
                  value={formData.fullName} onChange={handleChange} required 
                />
              </div>

              {/* Email */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Email Address</label>
                <input 
                  type="email" name="email" className="form-control" 
                  value={formData.email} onChange={handleChange} required 
                />
              </div>

              {/* Mobile */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Mobile</label>
                <input 
                  type="text" name="mobile" className="form-control" 
                  value={formData.mobile} onChange={handleChange} 
                />
              </div>

              {/* Role */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Role</label>
                <select name="role" className="form-select" value={formData.role} onChange={handleChange}>
                  <option value="Teacher">Teacher</option>
                  <option value="Admin">Admin</option>
                  <option value="Clerk">Clerk</option>
                  <option value="Sales">Sales</option>
                  <option value="Support">Support</option>
                </select>
              </div>

              {/* Gender */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Gender</label>
                <select name="gender" className="form-select" value={formData.gender} onChange={handleChange}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* City */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">City</label>
                <input 
                  type="text" name="city" className="form-control" 
                  value={formData.city} onChange={handleChange} 
                />
              </div>

              {/* Address */}
              <div className="col-12">
                <label className="form-label fw-semibold">Address</label>
                <textarea 
                  name="address" className="form-control" rows="2"
                  value={formData.address} onChange={handleChange}
                ></textarea>
              </div>

              <div className="col-12 mt-4 d-flex justify-content-end">
                <button type="button" className="btn btn-outline-secondary me-2 px-4" onClick={() => window.history.back()}>Cancel</button>
                <button type="submit" className="btn btn-primary px-5" disabled={loading}>
                  {loading ? (
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  ) : "Send Invitation"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterStaff;