const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['draft', 'active', 'completed', 'paused'],
      default: 'draft',
    },
    targetAudience: {
      type: String,
      required: true,
    },
    platform: {
      type: String,
      enum: ['ocean', 'prospeo', 'eazyreach', 'brevo'],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Campaign', campaignSchema);
