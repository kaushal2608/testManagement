import { useState } from "react";
import '../../App.css';
import api from "../../utils";

function CreateTestForm({ setCurrentView}) {
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/tests', formData);
      // onTestCreated();
      setCurrentView('dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Error creating test');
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
    <div className="create-test-container">
      <div className="form-header">
        <button 
          className="back-btn"
          onClick={() => setCurrentView('dashboard')}
        >
          ← Back to Dashboard
        </button>
        <h2>Create New Test</h2>
      </div>

      <form className="create-test-form" onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <label>Test Title:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter test title"
          />
        </div>
        
        <div className="form-group">
          <label>Description (Optional):</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter test description"
            rows="4"
          />
        </div>
        
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating...' : 'Create Test'}
        </button>
      </form>
    </div>
  );
}

export default CreateTestForm