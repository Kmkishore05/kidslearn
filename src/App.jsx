import React, { useEffect, useState } from "react";
import { Route, Routes, useNavigate, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import Programs from "./Components/Programs/Programs";
import Title from "./Components/Title/Title";
import About from "./Components/About/About";
import Program2 from "./Components/Programs2/Programs2";
import Testimonials from "./Components/Testimonials/Testimonials";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import GoogleSignInButton from "./Components/Google";
import VideoPlayer from "./Components/VideoPlayer/VideoPlayer";
import TwoDivisionPage from "./Components/Twodivision/TwoDivisionPage";
import QRCodePage from "./Components/Qr/QRCodePage";
import TwoDivisionPage2 from "./Components/TwoDivision2/TwoDivisonPage2";
import TwoDivisionPage3 from "./Components/TwoDivision3/TwoDivisionPage3";
import TwoDivisionPage4 from "./Components/TwoDivision4/TwoDivisionPage4";
import TwoDivisionPage5 from "./Components/TwoDivision5/TwoDivisionPage5";
import TwoDivisionPage6 from "./Components/TwoDivision6/TwoDivisionPage6";
import QRCodePage2 from "./Components/Qr2/QRCodePage2";
import QRCodePage3 from "./Components/Qr3/QRCodePage3";
import QRCodePage4 from "./Components/Qr4/QrCodePage4";
import QRCodePage5 from "./Components/Qr5/QRCodePage5";
import QRCodePage6 from "./Components/Qr6/QRCodePage6";
import Explore from "./Components/Explore1/Explore";
import Explorebutton from "./Components/Explorebutton/Explorebutton";
import Bot from "./Components/Bot/bot"; 
import Quiz from "./Components/Quiz/quiz";
import Allmod from "./Components/Allmodule/Allmod";
import Space from "./Components/Module2/Module2";
import Robots from "./Components/Module1/Module1";
import Maths from "./Components/Module3/Module3";
import Logic from "./Components/Module6/Module6";
import Geology from "./Components/Module5/Module5";
import Science from "./Components/Module4/Module4";
import Login from "./Components/login";
import Three1 from "./Components/Three1/Three1";
import Three2 from "./Components/Three2/Three2";  
import Three4 from "./Components/Three4/Three4";
import Three5 from "./Components/Three5/Three5";
import Prof from "./Components/Profile/prof";
import Stat from "./Components/Stats/Stat";
import Todo from "./Components/todo/todo";


const AppContent = ({ setPlayState }) => (
  <div> 
    <Navbar />
    <Hero />
    <div className="container">
      <Title subtitle="OUR COURSE" title="AR/3D Content" />
      <Programs />
      <Program2 />
      <About setPlayState={setPlayState} />
      <Title subtitle="COMMENTS" title="Authors" />
      <Testimonials />
      <Title subtitle="Contact Us" title="Get in Touch" />
      <Contact />
      <Footer />
    </div>
    <VideoPlayer playState={setPlayState} />
  </div>
);

// Higher-order component to protect routes
const ProtectedRoute = ({ user, children }) => {
  if (!user) {
    return <Navigate to="/login" />;
  }
  return children;
};

// Main app component handling routing and authentication
const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (!currentUser) {
        navigate("/login");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      
      {/* Protected Routes */}
      <Route path="/" element={<ProtectedRoute user={user}><AppContent /></ProtectedRoute>} />
      <Route path="/Google" element={<ProtectedRoute user={user}><GoogleSignInButton /></ProtectedRoute>} />
      <Route path="/twodivisionpage" element={<ProtectedRoute user={user}><TwoDivisionPage /></ProtectedRoute>} />
      <Route path="/twodivisionpage2" element={<ProtectedRoute user={user}><TwoDivisionPage2 /></ProtectedRoute>} />
      <Route path="/twodivisionpage3" element={<ProtectedRoute user={user}><TwoDivisionPage3 /></ProtectedRoute>} />
      <Route path="/twodivisionpage4" element={<ProtectedRoute user={user}><TwoDivisionPage4 /></ProtectedRoute>} />
      <Route path="/twodivisionpage5" element={<ProtectedRoute user={user}><TwoDivisionPage5 /></ProtectedRoute>} />
      <Route path="/twodivisionpage6" element={<ProtectedRoute user={user}><TwoDivisionPage6 /></ProtectedRoute>} />
      <Route path="/qrcodepage" element={<ProtectedRoute user={user}><QRCodePage /></ProtectedRoute>} />
      <Route path="/qrcodepage2" element={<ProtectedRoute user={user}><QRCodePage2 /></ProtectedRoute>} />
      <Route path="/qrcodepage3" element={<ProtectedRoute user={user}><QRCodePage3 /></ProtectedRoute>} />
      <Route path="/qrcodepage4" element={<ProtectedRoute user={user}><QRCodePage4 /></ProtectedRoute>} />
      <Route path="/qrcodepage5" element={<ProtectedRoute user={user}><QRCodePage5 /></ProtectedRoute>} />
      <Route path="/qrcodepage6" element={<ProtectedRoute user={user}><QRCodePage6 /></ProtectedRoute>} />
      <Route path="/explore" element={<ProtectedRoute user={user}><Explore /></ProtectedRoute>} />
      <Route path="/explorebutton" element={<ProtectedRoute user={user}><Explorebutton /></ProtectedRoute>} />
      <Route path="/bot" element={<ProtectedRoute user={user}><Bot /></ProtectedRoute>} />
      <Route path="/quiz" element={<ProtectedRoute user={user}><Quiz /></ProtectedRoute>} />
      <Route path="/Allmod" element={<ProtectedRoute user={user}><Allmod /></ProtectedRoute>} />
      <Route path="/Space" element={<ProtectedRoute user={user}><Space /></ProtectedRoute>} />
      <Route path="/Robots" element={<ProtectedRoute user={user}><Robots /></ProtectedRoute>} />
      <Route path="/Maths" element={<ProtectedRoute user={user}><Maths /></ProtectedRoute>} />
      <Route path="/Logic" element={<ProtectedRoute user={user}><Logic /></ProtectedRoute>} />
      <Route path="/Science" element={<ProtectedRoute user={user}><Science /></ProtectedRoute>} />
      <Route path="/Geology" element={<ProtectedRoute user={user}><Geology /></ProtectedRoute>} />
      <Route path="/Three1" element={<ProtectedRoute user={user}><Three1 /></ProtectedRoute>} />
      <Route path="/Three2" element={<ProtectedRoute user={user}><Three2 /></ProtectedRoute>} />
      <Route path="/Three4" element={<ProtectedRoute user={user}><Three4 /></ProtectedRoute>} />
      <Route path="/Three5" element={<ProtectedRoute user={user}><Three5 /></ProtectedRoute>} />
      <Route path="/Prof" element={<ProtectedRoute user={user}><Prof/></ProtectedRoute>} />
      <Route path="/Stat" element={<ProtectedRoute user={user}><Stat/></ProtectedRoute>} />
      <Route path="/todo" element={<ProtectedRoute user={user}><Todo /></ProtectedRoute>} />
    </Routes>
  );
};
//<Route path="/Todo" element={<ProtectedRoute user={user}><Todo /></ProtectedRoute>} />
export default App;
