import mongoose from "mongoose";
//const { default: mongoose, model, models } = require("mongoose");

const laptopSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  laptopmodel: {
    type: String,
    required: true,
    unique: true,
  },
  laptopprice: {
    type: String,
    required: true,
  },
});

const LaptopModel =
  mongoose.models.laptop || mongoose.model("laptop", laptopSchema);

export default LaptopModel;
