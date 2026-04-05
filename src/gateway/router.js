const express = require('express');
const router = express.Router();
const Orchestrator = require('../orchestrator');

const orchestrator = new Orchestrator();

router.post('/chat', async (req, res) => {
  const { business_id, user_id, message } = req.body;

  if (!business_id || !user_id || !message) {
    return res.status(400).json({ error: 'Missing required fields: business_id, user_id, message' });
  }

  try {
    const result = await orchestrator.handleMessage({ business_id, user_id, message });
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/health', (req, res) => {
  return res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

module.exports = router;
