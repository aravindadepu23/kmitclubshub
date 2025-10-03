const mongoose = require("mongoose");

const ClubSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  desc: { type: String, required: true },
  category: { 
    type: String, 
    required: true, 
    enum: ["Technical", "Cultural", "Literary", "Social"] 
  },
  img: { type: String, required: true },
  details: { type: String, required: true },
});

module.exports = mongoose.model("clubs", ClubSchema,"club");
