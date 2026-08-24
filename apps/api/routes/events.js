/**
 * Event Routes
 */
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, data: { events: [], count: 0 }, meta: { requestId: req.requestId } });
});
module.exports = router;
