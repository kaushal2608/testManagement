import api from "../../utils";
import { useEffect, useState } from "react";
import '../../App.css';
import AddQuestionForm from "./AddQuestionForm";
import CSVUpload from "./CSVUpload";
import QuestionCard from "./QuestionCard";

function TestDetails({ testId, setCurrentView }) {
  const [testData, setTestData] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [showUploadCSV, setShowUploadCSV] = useState(false);

  const fetchTestDetails = async () => {
    try {
      const response = await api.get(`/tests/${testId}/questions`);
      setTestData(response.data.test);
      setQuestions(response.data.questions);
    } catch (error) {
      console.error('Error fetching test details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await api.delete(`/questions/${questionId}`);
        setQuestions(questions.filter(q => q._id !== questionId));
      } catch (error) {
        console.error('Error deleting question:', error);
      }
    }
  };

  
  useEffect(() => {
    fetchTestDetails();
  }, [testId]);  // eslint-disable-line 



  if (loading) {
    return <div className="loading">Loading test details...</div>;
  }

  if (!testData) {
    return <div className="error">Test not found</div>;
  }

  return (
    <div className="test-details">
      <div className="test-header">
        <button 
          className="back-btn"
          onClick={() => setCurrentView('dashboard')}
        >
          ← Back to Dashboard
        </button>
        
        <div className="test-info">
          <h2>{testData.title}</h2>
          {testData.description && <p>{testData.description}</p>}
          <span className="question-count">
            {questions.length} question{questions.length !== 1 ? 's' : ''}
          </span>
        </div>

        <div className="test-actions">
          <button 
            className="add-btn"
            onClick={() => setShowAddQuestion(true)}
          >
            Add Question
          </button>
          <button 
            className="upload-btn"
            onClick={() => setShowUploadCSV(true)}
          >
            Upload CSV
          </button>
        </div>
      </div>

      {showAddQuestion && (
        <AddQuestionForm 
          testId={testId}
          onClose={() => setShowAddQuestion(false)}
          onQuestionAdded={(question) => {
            setQuestions([...questions, question]);
            setShowAddQuestion(false);
          }}
        />
      )}

      {showUploadCSV && (
        <CSVUpload 
          testId={testId}
          onClose={() => setShowUploadCSV(false)}
          onQuestionsUploaded={fetchTestDetails}
        />
      )}

      <div className="questions-section">
        <h3>Questions</h3>
        {questions.length === 0 ? (
          <div className="no-questions">
            <p>No questions added yet.</p>
            <button 
              className="add-btn"
              onClick={() => setShowAddQuestion(true)}
            >
              Add First Question
            </button>
          </div>
        ) : (
          <div className="questions-list">
            {questions.map((question, index) => (
              <QuestionCard 
                key={question._id} 
                question={question} 
                index={index}
                onDelete={() => handleDeleteQuestion(question._id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TestDetails