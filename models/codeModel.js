// models/Snippet.js
const mongoose = require("mongoose");

const SnippetSchema = new mongoose.Schema({
  id:{type:String, required:true},
  language: { type: String, required: true }, 
  code: { type: String, maxlength: 10000, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Snippet", SnippetSchema);
