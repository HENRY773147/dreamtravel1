const mongoose = require('mongoose');

const guideSchema = new mongoose.Schema({
  username: String,
  password: String,
  name: String,
  age: Number,
  offer: String,
  price: String,
  bestFor: [String],
  languages: [String],
  photoBase64: { type: String }, // base64 image string
  phone: String,
});

module.exports = mongoose.model('Guide', guideSchema);
