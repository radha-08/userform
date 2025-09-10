const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, required: true },
  website: { type: String, required: true },
  role: { type: String, required: true, enum: ['Admin', 'Editor', 'Viewer'], trim: true },
  streetAddress: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  zipcode: { type: String, required: true },
  workOrganization: { type: String, required: true, trim: true },
  companyName: { type: String, required: true, trim: true },
  skills: {
    type: [String],
    required: true,
    validate: {
      validator: (arr) => arr.length > 0,
      message: 'At least one skill is required'
    }
  },
  availableSlots: {
    type: [String],
    required: true,
    validate: {
      validator: (arr) => arr.length > 0,
      message: 'At least one time slot is required'
    }
  },
  accountStatus: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
});

module.exports = mongoose.model('User', userSchema);