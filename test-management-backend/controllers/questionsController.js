const csv = require('csv-parser');
const fs = require('fs');

const Test = require("../models/testModel");
const Question = require("../models/questionModel");


// Get Test with Questions
const getTestWithQuestionsController = async (req, res) => {
  try {
    const { testId } = req.params;
    
    const test = await Test.findOne({ _id: testId, createdBy: req.user.adminId });
    if (!test) {
      return res.status(404).json({ message: 'Test not found' });
    }

    const questions = await Question.find({ testId });
    
    res.json({
      test,
      questions
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

// Add Question to Test
const addQuestionsController =  async (req, res) => {
  try {
    const { testId } = req.params;
    const { questionText, option1, option2, option3, option4, correctAnswer } = req.body;

    // Verify test ownership
    const test = await Test.findOne({ _id: testId, createdBy: req.user.adminId });
    if (!test) {
      return res.status(404).json({ message: 'Test not found' });
    }

    const question = new Question({
      questionText,
      option1,
      option2,
      option3,
      option4,
      correctAnswer,
      testId
    });

    await question.save();
    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

// Bulk Upload Questions via CSV
const bulkUploadQuestionController =  async (req, res) => {
  try {
    const { testId } = req.params;

    // Verify test ownership
    const test = await Test.findOne({ _id: testId, createdBy: req.user.adminId });
    if (!test) {
      return res.status(404).json({ message: 'Test not found' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'No CSV file uploaded' });
    }

    const questions = [];
    const filePath = req.file.path;

    // Parse CSV file
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        // Expected CSV format: questionText,option1,option2,option3,option4,correctAnswer
        const question = {
          questionText: row.questionText || row.question,
          option1: row.option1,
          option2: row.option2,
          option3: row.option3,
          option4: row.option4,
          correctAnswer: row.correctAnswer,
          testId
        };
        
        if (question.questionText && question.option1 && question.option2 && 
            question.option3 && question.option4 && question.correctAnswer) {
          questions.push(question);
        }
      })
      .on('end', async () => {
        try {
          // Insert all questions
          const insertedQuestions = await Question.insertMany(questions);
          
          // Clean up uploaded file
          fs.unlinkSync(filePath);
          
          res.json({
            message: `Successfully uploaded ${insertedQuestions.length} questions`,
            questions: insertedQuestions
          });
        } catch (error) {
          fs.unlinkSync(filePath);
          res.status(500).json({ message: 'Error saving questions', error: error.message });
        }
      })
      .on('error', (error) => {
        fs.unlinkSync(filePath);
        res.status(500).json({ message: 'Error parsing CSV', error: error.message });
      });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

// Delete Question
const deleteQuestionController = async (req, res) => {
  try {
    const { questionId } = req.params;
    
    const question = await Question.findById(questionId).populate('testId');
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    // Verify test ownership
    if (question.testId.createdBy.toString() !== req.user.adminId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Question.findByIdAndDelete(questionId);
    res.json({ message: 'Question deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}


module.exports = {
  getTestWithQuestionsController,
  addQuestionsController,
  bulkUploadQuestionController,
  deleteQuestionController
};