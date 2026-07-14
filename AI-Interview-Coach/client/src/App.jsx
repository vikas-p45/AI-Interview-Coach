import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import UploadResume from "./pages/UploadResume.jsx";
import StartInterview from "./pages/StartInterview.jsx";
import AIInterview from "./pages/AIInterview.jsx";
import Result from "./pages/Result.jsx";
import Profile from "./pages/Profile.jsx";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/upload-resume" element={<ProtectedRoute><UploadResume /></ProtectedRoute>} />
        <Route path="/start-interview" element={<ProtectedRoute><StartInterview /></ProtectedRoute>} />
        <Route path="/ai-interview/:id" element={<ProtectedRoute><AIInterview /></ProtectedRoute>} />
        <Route path="/result/:interviewId" element={<ProtectedRoute><Result /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
