// Load dotenv right here to guarantee variables are ready before this file initializes
require('dotenv').config();
const { Client } = require('@hubspot/api-client');

if (!process.env.HUBSPOT_ACCESS_TOKEN) {
    console.error('[CRITICAL] Missing HUBSPOT_ACCESS_TOKEN inside environment configurations.');
    console.log('[DEBUG INFO] Current process.env keys:', Object.keys(process.env).filter(key => !key.startsWith('npm_')));
    process.exit(1);
}

// Instantiate the official client explicitly using the constructor class
const hubspotClient = new Client({
    accessToken: process.env.HUBSPOT_ACCESS_TOKEN
});

module.exports = hubspotClient;