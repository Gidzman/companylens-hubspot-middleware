const express = require('express');
const router = express.Router();
const hubspotClient = require('../services/hubspot');

// ==========================================
// 1. CREATE COMPANY ENDPOINT
// ==========================================
router.post('/create', async (req, res) => {
    try {
        const { 
            domain, 
            companyName, 
            annualRevenue, 
            timezone, 
            description, 
            numberOfEmployees, 
            postalCode, 
            stateOrRegion 
        } = req.body;

        if (!companyName) {
            return res.status(400).json({ error: 'The "companyName" field is required to create a company.' });
        }

        console.log(`[CRM CREATE] Creating new company record for: "${companyName}"`);

        // Corrected mapping: Changed internal key 'revenue' to 'annualrevenue'
        const companyProperties = {
            domain: domain || '',
            name: companyName,
            annualrevenue: annualRevenue ? annualRevenue.toString() : '0', 
            timezone: timezone || '',
            description: description || '',
            numberofemployees: numberOfEmployees ? numberOfEmployees.toString() : '0',
            zip: postalCode || '',
            state: stateOrRegion || ''
        };

        const apiResponse = await hubspotClient.crm.companies.basicApi.create({
            properties: companyProperties
        });

        const props = apiResponse.properties;
        const formattedCreatedResponse = {
            id: apiResponse.id,
            domain: props.domain || null,
            company_name: props.name || null,
            annual_revenue: props.annualrevenue || null, // Updated reference
            time_zone: props.timezone || null,
            description: props.description || null,
            number_of_employee: props.numberofemployees || null,
            postal_code: props.zip || null,
            state_or_region: props.state || null
        };

        return res.status(201).json({
            message: 'Company created successfully in HubSpot!',
            company: formattedCreatedResponse
        });

    } catch (error) {
        const detailedMessage = error.message || 'Unknown creation error';
        const nestedCause = error.cause ? ` (Cause: ${error.cause.message || error.cause})` : '';
        console.error('[CRM ERROR] Creation failed:', detailedMessage + nestedCause);
        
        return res.status(500).json({ 
            error: 'Internal CRM integration creation error', 
            details: detailedMessage + nestedCause 
        });
    }
});

// ==========================================
// 2. SEARCH COMPANY ENDPOINT
// ==========================================
router.post('/search', async (req, res) => {
    try {
        const { companyName } = req.body;

        if (!companyName || companyName.trim() === '') {
            return res.status(400).json({ error: 'Search parameter "companyName" is required.' });
        }

        console.log(`[CRM SEARCH] Initiating direct lookup for term: "${companyName}"`);

        const searchRequest = {
            filterGroups: [
                {
                    filters: [
                        {
                            propertyName: 'name',
                            operator: 'EQ',
                            value: companyName
                        }
                    ]
                }
            ],
            properties: [
                'domain', 
                'name', 
                'annualrevenue', // Updated internal key name here as well
                'timezone', 
                'description',
                'numberofemployees', 
                'zip', 
                'state'
            ],
            limit: 5
        };

        const apiResponse = await hubspotClient.crm.companies.searchApi.doSearch(searchRequest);
        
        if (!apiResponse || !apiResponse.results || apiResponse.results.length === 0) {
            return res.status(404).json({ message: `No company found matching "${companyName}".` });
        }

        const formattedCompanies = apiResponse.results.map(company => {
            const props = company.properties;
            return {
                domain: props.domain || null,
                company_name: props.name || null,
                annual_revenue: props.annualrevenue || null, // Updated reference
                time_zone: props.timezone || null,
                description: props.description || null,
                number_of_employee: props.numberofemployees || null,
                postal_code: props.zip || null,
                state_or_region: props.state || null
            };
        });

        return res.status(200).json({
            count: formattedCompanies.length,
            companies: formattedCompanies
        });

    } catch (error) {
        const detailedMessage = error.message || 'Unknown integration error';
        const nestedCause = error.cause ? ` (Cause: ${error.cause.message || error.cause})` : '';
        console.error('[CRM ERROR] Search execution failed:', detailedMessage + nestedCause);
        
        return res.status(500).json({ 
            error: 'Internal CRM integration error', 
            details: detailedMessage + nestedCause 
        });
    }
});

module.exports = router;