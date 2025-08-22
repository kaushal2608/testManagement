import '../../App.css';

function QuestionCard({ question, index, onDelete }) {
  return (
    <div className="question-card">
      <div className="question-header">
        <h4>Question {index + 1}</h4>
        <button className="delete-question-btn" onClick={onDelete}>
          ×
        </button>
      </div>
      
      <div className="question-content">
        <p className="question-text">{question.questionText}</p>
        
        <div className="options">
          <div className={`option ${question.correctAnswer === question.option1 ? 'correct' : ''}`}>
            A) {question.option1}
          </div>
          <div className={`option ${question.correctAnswer === question.option2 ? 'correct' : ''}`}>
            B) {question.option2}
          </div>
          <div className={`option ${question.correctAnswer === question.option3 ? 'correct' : ''}`}>
            C) {question.option3}
          </div>
          <div className={`option ${question.correctAnswer === question.option4 ? 'correct' : ''}`}>
            D) {question.option4}
          </div>
        </div>
        
        <div className="correct-answer">
          <strong>Correct Answer: {question.correctAnswer}</strong>
        </div>
      </div>
    </div>
  );
}

export default QuestionCard