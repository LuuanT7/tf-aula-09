import axios from "axios";

export default {

    name: 'hubspot-company-list',
    description: 'List Companies in Hubspot',
    arguments: {

    },

    handle: async function () {
        const hubspotToken = process.env.HUBSPOT_API_TOKEN;
        if (!hubspotToken) {
            console.error('HUBSPOT_API_TOKEN is not set in the environment variables.');
            return;
        }

        const query = {
            "properties": "name,address,city"
        }

        const queryString = new URLSearchParams(query).toString();

        const url = `https://api.hubapi.com/crm/v3/objects/companies?${queryString}`;

        console.log(url);

        const response = await axios.get(url, {
            headers: {
                'Authorization': `Bearer ${hubspotToken}`
            }
        });

        const companies = response.data.results.map(company => ({
            id: company.id,
            name: company.properties.name,
            address: company.properties.address,
            city: company.properties.city,
        }));

        console.log(JSON.stringify(companies, null, 2));
    }
}
