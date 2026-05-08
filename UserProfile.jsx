import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserProfile = () => {
  // 1. LocalStorage se userId aur purani photo nikalna
  const userId = localStorage.getItem('userId');
  const savedPhoto = localStorage.getItem('userPhoto'); 
  
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState('');
  const baseURL = "https://localhost:7157";

  // Agar user ki photo pehle se hai, toh use preview mein dikhayenge
  useEffect(() => {
    if (savedPhoto) {
      setPreview(`${baseURL}${savedPhoto}`);
    }
  }, [savedPhoto]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    // Safety check: agar userId nahi hai toh alert dein
    if (!userId) {
      setMessage("User not logged in!");
      return;
    }

    const formData = new FormData();
    if (selectedFile) {
      formData.append('profileImage', selectedFile);
    }

    try {
      const res = await axios.put(`${baseURL}/api/Registration/update-profile/${userId}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setMessage("Profile Updated Successfully!");
      
      // 2. Nayi photo ka path localStorage mein update karein taaki Navbar mein bhi dikhe
      if (res.data.photoUrl) {
        localStorage.setItem('userPhoto', res.data.photoUrl);
      }
    } catch (err) {
      console.error(err);
      setMessage("Update Failed! Check Console.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow">
            <h3 className="text-center mb-4">My Profile</h3>
            <form onSubmit={handleUpdate}>
              <div className="text-center mb-4">
                <img 
                  src={preview || 'https://via.placeholder.com/150'} 
                  alt="Profile" 
                  className="rounded-circle border" 
                  style={{ width: '150px', height: '150px', objectFit: 'cover' }} 
                />
                <div className="mt-3">
                  <label className="form-label">Change Profile Picture</label>
                  <input type="file" onChange={handleFileChange} className="form-control" accept="image/*" />
                </div>
              </div>
              
              <button type="submit" className="btn btn-primary w-100 shadow-sm">
                Save Changes
              </button>
              
              {message && (
                <div className={`mt-3 alert ${message.includes('Success') ? 'alert-success' : 'alert-danger'}`}>
                  {message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;