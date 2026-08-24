/**
 * Node Routes
 */
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, data: { nodes: [], count: 0 }, meta: { requestId: req.requestId } });
});
router.get('/identity', (req, res) => {
  res.json({ success: true, data: { nodeId: 'node_001', capabilities: ['users', 'economy'], status: 'online' }, meta: { requestId: req.requestId } });
});
module.exports = router;
