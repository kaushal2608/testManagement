import React, { useState, useEffect } from 'react';
// import axios from 'axios';
import './App.css';
import Header from './components/taskmanagement/Header';
import LoginForm from './components/taskmanagement/LoginForm';
import Dashboard from './components/taskmanagement/Dashboard';

// const API_BASE_URL = 'http://localhost:5000/api';

// // Configure axios defaults
// axios.defaults.baseURL = API_BASE_URL;

// // Add token to requests
// axios.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('login');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      setCurrentView('dashboard');
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    setIsAuthenticated(false);
    setCurrentView('login');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <Header 
        isAuthenticated={isAuthenticated} 
        onLogout={handleLogout}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />
      
      <main className="main-content">
        {!isAuthenticated ? (
          <LoginForm setIsAuthenticated={setIsAuthenticated} setCurrentView={setCurrentView} />
        ) : (
          <Dashboard currentView={currentView} setCurrentView={setCurrentView} />
        )}
      </main>
    </div>
  );
}



export default App;