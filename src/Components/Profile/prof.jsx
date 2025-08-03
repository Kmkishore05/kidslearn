import React, { useState } from 'react';
import './prof.css';
import { FaCamera } from 'react-icons/fa';
import { db, storage } from '../../firebase';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, setDoc } from "firebase/firestore"; 
import { v4 as uuidv4 } from 'uuid'; 

function Prof() {
  const [profile, setProfile] = useState({
      userName: '',
      email: '',
      location: '',
      phone: '',
      selectedImage: '',
  });

  // Handle Image Upload and Save URL to Firebase Storage
  const handleImageChange = async (e) => {
      const file = e.target.files[0];
      if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
              setProfile((prevProfile) => ({
                  ...prevProfile,
                  selectedImage: reader.result // Temporary image display before upload completes
              }));
          };
          reader.readAsDataURL(file);

          try {
              const storageRef = ref(storage, `profilePictures/${uuidv4()}_${file.name}`);
              await uploadBytes(storageRef, file);
              const downloadURL = await getDownloadURL(storageRef);
              setProfile((prevProfile) => ({
                  ...prevProfile,
                  selectedImage: downloadURL // Set the actual download URL
              }));
          } catch (error) {
              console.error('Error uploading image:', error);
              alert('Failed to upload image.');
          }
      }
  };

  // Handle Form Input Changes
  const handleInputChange = (e) => {
      const { name, value } = e.target;
      setProfile((prevProfile) => ({
          ...prevProfile,
          [name]: value
      }));
  };

  // Save Profile Data to Firestore
  const handleSave = async () => {
      try {
          const { userName, email, location, phone, selectedImage } = profile;
          
          // Validate the input fields before saving
          if (!userName || !email || !location || !phone || !selectedImage) {
              alert("All fields are required, including the profile picture.");
              return;
          }

          // Reference the document in Firestore
          const userDocRef = doc(db, 'profiles', email);

          // Save the data to Firestore
          await setDoc(userDocRef, {
              userName,
              email,
              location,
              phone,
              profileImage: selectedImage // Store the profile image URL
          });

          alert('Profile saved successfully!');
      } catch (error) {
          console.error('Error saving profile:', error.message); // Improved error logging
          alert(`Failed to save profile: ${error.message}`);
      }
  };

  return (
      <div className="profile-container">
          <div className="profile-card">
              <h1 className="profile-title">Profile</h1>
              <div className="profile-content">
                  <div className="profile-picture">
                      <img
                          src={profile.selectedImage || 'https://via.placeholder.com/150'}
                          alt="Profile"
                          className="profile-image"
                      />
                      <label htmlFor="upload" className="camera-icon">
                          <FaCamera />
                      </label>
                      <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          id="upload"
                          style={{ display: 'none' }}
                      />
                  </div>
                  <div className="profile-details">
                      <div className="profile-field">
                          <label>User Name</label>
                          <input
                              type="text"
                              name="userName"
                              value={profile.userName}
                              onChange={handleInputChange}
                              className="profile-input"
                          />
                      </div>
                      <div className="profile-field">
                          <label>E-Mail</label>
                          <input
                              type="email"
                              name="email"
                              value={profile.email}
                              onChange={handleInputChange}
                              className="profile-input"
                          />
                      </div>
                      <div className="profile-field">
                          <label>Location</label>
                          <input
                              type="text"
                              name="location"
                              value={profile.location}
                              onChange={handleInputChange}
                              className="profile-input"
                          />
                      </div>
                      <div className="profile-field">
                          <label>Phone</label>
                          <input
                              type="text"
                              name="phone"
                              value={profile.phone}
                              onChange={handleInputChange}
                              className="profile-input"
                          />
                      </div>
                  </div>
              </div>
              <button className="save-button" onClick={handleSave}>Save</button>
          </div>
      </div>
  );
}

export default Prof;
