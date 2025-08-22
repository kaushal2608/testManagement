import { useState } from "react";
import '../../App.css';
import api from "../../utils";

function AddQuestionForm({ testId, onClose, onQuestionAdded }) {
  const [formData, setFormData] = useState({
    questionText: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    correctAnswer: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post(`/tests/${testId}/questions`, formData);
      onQuestionAdded(response.data);
    } catch (error) {
      setError(error.response?.data?.message || 'Error adding question');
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
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Add New Question</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form className="add-question-form" onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label>Question Text:</label>
            <textarea
              name="questionText"
              value={formData.questionText}
              onChange={handleChange}
              required
              placeholder="Enter your question"
              rows="3"
            />
          </div>
          
          <div className="options-grid">
            <div className="form-group">
              <label>Option A:</label>
              <input
                type="text"
                name="option1"
                value={formData.option1}
                onChange={handleChange}
                required
                placeholder="Option A"
              />
            </div>
            
            <div className="form-group">
              <label>Option B:</label>
              <input
                type="text"
                name="option2"
                value={formData.option2}
                onChange={handleChange}
                required
                placeholder="Option B"
              />
            </div>
            
            <div className="form-group">
              <label>Option C:</label>
              <input
                type="text"
                name="option3"
                value={formData.option3}
                onChange={handleChange}
                required
                placeholder="Option C"
              />
            </div>
            
            <div className="form-group">
              <label>Option D:</label>
              <input
                type="text"
                name="option4"
                value={formData.option4}
                onChange={handleChange}
                required
                placeholder="Option D"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Correct Answer:</label>
            <select
              name="correctAnswer"
              value={formData.correctAnswer}
              onChange={handleChange}
              required
            >
              <option value="">Select correct answer</option>
              <option value={formData.option1}>A) {formData.option1}</option>
              <option value={formData.option2}>B) {formData.option2}</option>
              <option value={formData.option3}>C) {formData.option3}</option>
              <option value={formData.option4}>D) {formData.option4}</option>
            </select>
          </div>
          
          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? 'Adding...' : 'Add Question'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddQuestionForm