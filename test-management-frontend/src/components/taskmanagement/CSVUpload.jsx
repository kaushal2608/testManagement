import { useState } from "react";
import '../../App.css';
import api from "../../utils";

function CSVUpload({ testId, onClose, onQuestionsUploaded }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'text/csv') {
      setSelectedFile(file);
      setError('');
    } else {
      setError('Please select a valid CSV file');
      setSelectedFile(null);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (!selectedFile) {
      setError('Please select a CSV file');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('csvFile', selectedFile);

    try {
      const response = await api.post(`/tests/${testId}/upload-csv`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setSuccess(response.data.message);
      setTimeout(() => {
        onQuestionsUploaded();
        onClose();
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Error uploading CSV');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Upload Questions via CSV</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="csv-upload-content">
          <div className="csv-format-info">
            <h4>CSV Format Requirements:</h4>
            <p>Your CSV file should have the following columns:</p>
            <code>questionText,option1,option2,option3,option4,correctAnswer</code>
            
            <h5>Example:</h5>
            <pre>{`questionText,option1,option2,option3,option4,correctAnswer
What is 2+2?,1,2,3,4
Capital of Germany?,Berlin,Paris,Madrid,Rome,Berlin`}</pre>
          </div>

          <form onSubmit={handleUpload} className="csv-upload-form">
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            
            <div className="form-group">
              <label>Select CSV File:</label>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="file-input"
              />
            </div>

            <div className="form-actions">
              <button type="button" onClick={onClose} className="cancel-btn">
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={uploading || !selectedFile} 
                className="submit-btn"
              >
                {uploading ? 'Uploading...' : 'Upload Questions'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CSVUpload