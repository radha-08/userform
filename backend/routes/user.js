const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const User = require('../modals/user');

// Validations
const validateUser = [
  body('fullName').trim().notEmpty().withMessage('Full Name is required'),
  body('username').trim().notEmpty().withMessage('Username is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('phone').matches(/^\d{10}$/).withMessage('Phone number must be 10 digits'),
  body('website').isURL({ require_protocol: false }).withMessage('Valid website URL is required'),
  body('role').isIn(['Admin', 'Editor', 'Viewer']).withMessage('Role must be Admin, Editor, or Viewer'),
  body('streetAddress').trim().notEmpty().withMessage('Street Address is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('zipcode').matches(/^\d{5}$/).withMessage('Zipcode must be 5 digits'),
  body('workOrganization').trim().notEmpty().withMessage('Work Organization is required'),
  body('companyName').trim().notEmpty().withMessage('Company Name is required'),
  body('skills').isArray({ min: 1 }).withMessage('At least one skill is required'),
  body('skills.*').trim().isLength({ max: 10 }).withMessage('Each skill must be 10 characters or less'),
  body('availableSlots').isArray({ min: 1 }).withMessage('At least one time slot is required'),
  body('availableSlots.*').matches(/^\d{4}-\d{2}-\d{2}$/).withMessage('Time slots must be in YYYY-MM-DD format'),
  body('accountStatus').isIn(['Active', 'Inactive']).withMessage('Invalid account status'),
];

// Routes
router.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.error('GET /users error:', err);
    res.status(500).json({ errors: [{ msg: 'Server error' }] });
  }
});

router.post('/users', validateUser, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    console.error('POST /users error:', err);
    res.status(400).json({ errors: [{ msg: err.message || 'Failed to create user' }] });
  }
});

router.put('/users/:id', validateUser, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!user) {
      return res.status(404).json({ errors: [{ msg: 'User not found' }] });
    }
    res.json(user);
  } catch (err) {
    console.error('PUT /users/:id error:', err);
    res.status(400).json({ errors: [{ msg: err.message || 'Failed to update user' }] });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ errors: [{ msg: 'User not found' }] });
    }
    res.json({ message: 'User deleted' });
  } catch (err) {
    console.error('DELETE /users/:id error:', err);
    res.status(500).json({ errors: [{ msg: 'Server error' }] });
  }
});

module.exports = router;