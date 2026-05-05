import axios from "axios";

export default {

    name: 'hubspot-company-create',
    description: 'Create Company in Hubspot',
    arguments: {

    },

    handle: async function () {
        const hubspotToken = process.env.HUBSPOT_API_TOKEN;
        if (!hubspotToken) {
            console.error('HUBSPOT_API_TOKEN is not set in the environment variables.');
            return;
        }

        const url = `https://api.hubapi.com/crm/v3/objects/companies`;

        console.log(url);

        const response = await axios.post(url, {
            "properties": {
                "name": "Tech Solutions Ltda",
                "address": "Av. Paulista, 1000",
                "city": "São Paulo"
            }
        }, {
            headers: {
                'Authorization': `Bearer ${hubspotToken}`
            }
        });

        console.log(response.data);
    }
}