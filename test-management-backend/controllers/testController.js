
const Test = require("../models/testModel");
const Question = require("../models/questionModel");

// Create Test
const createTestController = async (req, res) => {
  try {
    const { title, description } = req.body;

    const test = new Test({
      title,
      description,
      createdBy: req.user.adminId
    });

    await test.save();
    res.status(201).json(test);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}


const getTestController = async (req, res) => {
  try {
    const tests = await Test.find({ createdBy: req.user.adminId }).sort({ createdAt: -1 });
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

// Delete Test
const deleteTestController = async (req, res) => {
  try {
    const { testId } = req.params;
    
    const test = await Test.findOne({ _id: testId, createdBy: req.user.adminId });
    if (!test) {
      return res.status(404).json({ message: 'Test not found' });
    }

    // Delete all questions for this test
    await Question.deleteMany({ testId });
    
    // Delete the test
    await Test.findByIdAndDelete(testId);
    
    res.json({ message: 'Test and all associated questions deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

module.exports = {
  createTestController,
  getTestController,
  deleteTestController
};