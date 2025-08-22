import { useEffect, useState } from "react";
import '../../App.css';
import CreateTestForm from "./CreateTestForm";
import TestDetails from "./TestDetails";
import TestCard from "./TestCard";
import api from "../../utils";

function Dashboard({ currentView, setCurrentView }) {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentView === 'dashboard') {
      fetchTests();
    }
  }, [currentView]);

  const fetchTests = async () => {
    try {
      const response = await api.get('/tests');
      setTests(response.data);
    } catch (error) {
      console.error('Error fetching tests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTest = async (testId) => {
    if (window.confirm('Are you sure you want to delete this test and all its questions?')) {
      try {
        await api.delete(`/tests/${testId}`);
        setTests(tests.filter(test => test._id !== testId));
      } catch (error) {
        console.error('Error deleting test:', error);
      }
    }
  };

  if (currentView === 'create-test') {
    return <CreateTestForm setCurrentView={setCurrentView} onTestCreated={fetchTests} />;
  }

  if (currentView.startsWith('test-')) {
    const testId = currentView.split('-')[1];
    return <TestDetails testId={testId} setCurrentView={setCurrentView} />;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Test Dashboard</h2>
        <button 
          className="create-btn"
          onClick={() => setCurrentView('create-test')}
        >
          Create New Test
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading tests...</div>
      ) : tests.length === 0 ? (
        <div className="no-tests">
          <p>No tests created yet.</p>
          <button 
            className="create-btn"
            onClick={() => setCurrentView('create-test')}
          >
            Create Your First Test
          </button>
        </div>
      ) : (
        <div className="tests-grid">
          {tests.map(test => (
            <TestCard 
              key={test._id} 
              test={test} 
              onView={() => setCurrentView(`test-${test._id}`)}
              onDelete={() => handleDeleteTest(test._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard