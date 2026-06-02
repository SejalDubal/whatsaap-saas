require('dotenv').config();
const express = require('express');
const adminRoutes = require('./src/routes/admin');
const whatsappWebhook = require('./src/webhooks/whatsapp');

const app = express();
const port = process.env.PORT || 3000;

// Preserve raw request body for webhook signature verification
app.use(express.json({ verify: (req, res, buf) => { req.rawBody = buf } }));
app.use('/webhooks/whatsapp', whatsappWebhook);
app.use('/admin', adminRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`WhatsApp SaaS server running on http://localhost:${port}`);
});
