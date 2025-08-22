import api from "../../utils";
import { useState } from "react";
import '../../App.css';

function LoginForm({ setIsAuthenticated, setCurrentView }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if(isLogin){
      const response = await api.post('/admin/login', formData);
      
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('admin', JSON.stringify(response.data.admin));
      
      setIsAuthenticated(true);
      setCurrentView('dashboard');
      }else{
         await api.post('/admin/register', formData);
         setIsLogin(true);    
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>{`Admin ${!isLogin ? "Register" : "LogIn"}`}</h2>

        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {isLogin && (
          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? "Logging in..." : "Login"}
          </button>
        )}
        {!isLogin && (
          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? "regestering..." : "Register"}
          </button>
        )}
        <p className="auth-switch">
          {isLogin ? "Not Registered?" : "Not LogedIn?"}
          <span onClick={() =>{ 
            setIsLogin(!isLogin);
            setError("");
            }}>
            {isLogin ? "Register" : "Login"}
          </span>
        </p>
      </form>
    </div>
  );
}

export default LoginForm