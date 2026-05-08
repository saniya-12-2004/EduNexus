import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const VerifySuccess = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('verifying'); // 'verifying', 'success', 'error'
  const [message, setMessage] = useState('Verifying your email, please wait...');

  useEffect(() => {
    const verifyEmail = async () => {
      const token = searchParams.get('token'); // URL se token nikalta hai

      if (!token) {
        setStatus('error');
        setMessage('Invalid verification link. Token is missing.');
        return;
      }

      try {
        // Backend API call (Port 7157)
        const response = await axios.get(`https://localhost:7157/api/Registration/verify?token=${token}`);
        
        if (response.status === 200) {
          setStatus('success');
          setMessage('Your email has been verified. Welcome to the team!');
        }
      } catch (error) {
        setStatus('error');
        setMessage(error.response?.data || 'Verification failed or link expired.');
      }
    };

    verifyEmail();
  }, [searchParams]);

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card p-5 text-center shadow-sm border-0" style={{ maxWidth: '400px', borderRadius: '20px' }}>
        
        {status === 'verifying' && (
          <div className="spinner-border text-primary mb-3" role="status"></div>
        )}

        {status === 'success' && (
          <>
            <div className="display-1 text-success mb-3">✅</div>
            <h2 className="fw-bold">Success!</h2>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="display-1 text-danger mb-3">❌</div>
            <h2 className="fw-bold">Failed!</h2>
          </>
        )}

        <p className="text-muted">{message}</p>

        {status !== 'verifying' && (
          <Link to="/login" className="btn btn-primary w-100 mt-3 py-2">Go to Login</Link>
        )}
      </div>
    </div>
  );
};

export default VerifySuccess;