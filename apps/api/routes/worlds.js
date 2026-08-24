/**
 * World Routes
 */
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, data: { worlds: [], count: 0 }, meta: { requestId: req.requestId } });
});
router.post('/', (req, res) => {
  res.json({ success: true, data: { message: 'Create world - to be implemented' }, meta: { requestId: req.requestId } });
});
module.exports = router;
