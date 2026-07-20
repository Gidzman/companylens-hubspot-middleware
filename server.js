const dotenv = require('dotenv');
// Ensure environment variables are injected into system memory before ANY internal modules load
dotenv.config();

const webhookRoutes = require('./routes/webhook');
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/webhook', webhookRoutes);

// Import and mount route layer
const companyRoutes = require('./routes/company');
app.use('/api/company', companyRoutes);

// Root diagnostic route
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'UP', message: 'CompanyLens Business Engine Online' });
});

app.listen(PORT, () => {
    console.log(`[SYSTEM] CompanyLens core operational on port ${PORT}`);
});