import React from 'react';
import { auth, provider } from '../firebase'; // Correct imports from your firebase.js
import { signInWithPopup } from 'firebase/auth'; // Import signInWithPopup directly from firebase/auth
import googleImage from '../Components/google.png'; 
import './Google.css';
import { useNavigate } from 'react-router-dom';

const GoogleSignInButton = () => {
    const navigate = useNavigate();

    const handleGoogleSignIn = async () => {
        try {
            await signInWithPopup(auth, provider); // Use signInWithPopup directly here
            navigate('/'); // Redirect after successful sign-in
        } catch (error) {
            console.error('Error during Google sign-in:', error.message);
        }
    };

    return (
        <div className="google-signin-container">
            <p className="continue-p">-- Or Continue with --</p>
            <div>
                <img 
                    src={googleImage} 
                    alt="Google Sign-In" 
                    className="google-signin-button" 
                    onClick={handleGoogleSignIn} 
                />
            </div>
        </div>
    );
};

export default GoogleSignInButton;
