const { default: mongoose } = require("mongoose");

const testSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', required: true },
  createdAt: { type: Date, default: Date.now }
});

const Test = mongoose.model('Test', testSchema);
module.exports = Test;