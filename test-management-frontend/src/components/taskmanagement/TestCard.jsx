import '../../App.css';

function TestCard({ test, onView, onDelete }) {
  return (
    <div className="test-card">
      <div className="test-card-header">
        <h3>{test.title}</h3>
        <span className="test-date">
          {new Date(test.createdAt).toLocaleDateString()}
        </span>
      </div>
      
      {test.description && (
        <p className="test-description">{test.description}</p>
      )}
      
      <div className="test-card-actions">
        <button className="view-btn" onClick={onView}>
          View & Manage
        </button>
        <button className="delete-btn" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TestCard