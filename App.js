import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import RegistrationForm from './components/RegistrationForm';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
console.log("Token in App.js:", token);


function App() {
const [token, setToken] = useState(localStorage.getItem('token') || '');

const handleLogin = (token) => {
localStorage.setItem('token', token);
setToken(token);
};

const handleLogout = () => {
localStorage.removeItem('token');
setToken('');
};

return (
<Router>
<div>
<nav style={{ padding: '1rem', backgroundColor: '#f0f0f0' }}>
<a href="/">Home</a> |{' '}
<a href="/login">Login</a> |{' '}
<a href="/register">Register</a> |{' '}
<a href="/feedback">Feedback</a> |{' '}
<a href="/view">View Feedback</a> |{' '}
{token && <button onClick={handleLogout}>Logout</button>}
</nav>
    <Routes>
      <Route path="/" element={<h2>Welcome to Feedback App</h2>} />
      <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
      <Route path="/register" element={<RegistrationForm />} />
      <Route path="/feedback" element={token ? <FeedbackForm token={token} /> : <Navigate to="/login" />} />
      <Route path="/view" element={token ? <FeedbackList token={token} /> : <Navigate to="/login" />} />
    </Routes>
  </div>
</Router>
);
}
export default App;
