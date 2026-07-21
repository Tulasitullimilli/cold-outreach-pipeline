const express = require('express');
const router = express.Router();
const campaignController = require('../controllers/campaign.controller');

// Create a new campaign
router.post('/', campaignController.createCampaign);

// Retrieve all campaigns
router.get('/', campaignController.getAllCampaigns);

// Retrieve a single campaign by ID
router.get('/:id', campaignController.getCampaignById);

// Update a campaign by ID
router.put('/:id', campaignController.updateCampaign);

// Delete a campaign by ID
router.delete('/:id', campaignController.deleteCampaign);

module.exports = router;
