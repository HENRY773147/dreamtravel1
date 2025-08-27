const express = require('express');
const router = express.Router();
const multer = require('multer');
const Guide = require('../models/Guide'); // Your Mongoose model

// Multer setup for in-memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

// GET: Fetch specific guide by ID
router.get('/:guideId', async (req, res) => {
  try {
    const { guideId } = req.params;
    
    const guide = await Guide.findById(guideId);
    
    if (!guide) {
      return res.status(404).json({ message: 'Guide not found' });
    }
    
    res.json(guide);
  } catch (err) {
    console.error('Error fetching guide:', err);
    res.status(500).json({ message: 'Failed to fetch guide' });
  }
});

// PUT: Update guide
router.put('/:guideId', upload.single('photo'), async (req, res) => {
  try {
    const { guideId } = req.params;

    // Prepare updated fields - only update provided fields
    const updateFields = {};
    
    // Update basic fields only if provided
    if (req.body.username !== undefined) updateFields.username = req.body.username;
    if (req.body.password !== undefined) updateFields.password = req.body.password;
    if (req.body.name !== undefined) updateFields.name = req.body.name;
    if (req.body.age !== undefined) updateFields.age = req.body.age;
    if (req.body.offer !== undefined) updateFields.offer = req.body.offer;
    if (req.body.price !== undefined) updateFields.price = req.body.price;
    if (req.body.phone !== undefined) updateFields.phone = req.body.phone;

    // Handle array fields
    if (req.body.languages) {
      try {
        updateFields.languages = JSON.parse(req.body.languages);
      } catch (e) {
        return res.status(400).json({ message: 'Invalid languages format' });
      }
    }

    if (req.body.bestFor) {
      try {
        updateFields.bestFor = JSON.parse(req.body.bestFor);
      } catch (e) {
        return res.status(400).json({ message: 'Invalid bestFor format' });
      }
    }

    // If a new image is uploaded
    if (req.file) {
      updateFields.photoBase64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    }

    const updatedGuide = await Guide.findByIdAndUpdate(
      guideId,
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    if (!updatedGuide) {
      return res.status(404).json({ message: 'Guide not found' });
    }

    res.json({ message: 'Guide updated successfully', guide: updatedGuide });
  } catch (err) {
    console.error('Error updating guide:', err);
    
    // Handle validation errors
    if (err.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Validation error', 
        errors: Object.keys(err.errors).map(key => err.errors[key].message)
      });
    }
    
    res.status(500).json({ message: 'Failed to update guide' });
  }
});
// Add this to your guideRoutes.js file
router.get('/:guideId', async (req, res) => {
  try {
    const { guideId } = req.params;
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(guideId)) {
      return res.status(400).json({ message: 'Invalid guide ID format' });
    }
    
    const guide = await Guide.findById(guideId);
    
    if (!guide) {
      return res.status(404).json({ message: 'Guide not found' });
    }
    
    res.json(guide);
  } catch (err) {
    console.error('Error fetching guide:', err);
    res.status(500).json({ message: 'Failed to fetch guide' });
  }
});

module.exports = router;