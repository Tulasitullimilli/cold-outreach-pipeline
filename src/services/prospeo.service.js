const axios = require("axios");
const { prospeoApiKey } = require("../config");

async function enrichPerson(firstName, lastName, companyWebsite) {
    try {
        const response = await axios.post(
            "https://api.prospeo.io/enrich-person",
            {
                only_verified_email: true,
                enrich_mobile: false,
                data: {
                    first_name: firstName,
                    last_name: lastName,
                    company_website: companyWebsite,
                },
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "X-KEY": prospeoApiKey,
                },
            }
        );

        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
}



async function searchPersons(domain) {
    try {
        const response = await axios.post(
            "https://api.prospeo.io/search-person",
            {
                page: 1,
                filters: {
                    company: {
                        websites: {
                            include: [domain]
                        }
                    },
                    person_seniority: {
                        include: [
                            "Founder/Owner",
                            "C-Suite"
                        ]
                    }
                }
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "X-KEY": prospeoApiKey
                }
            }
        );

        return response.data;
    } catch (error) {
        console.log(error.response?.data || error.message);
    }
}

module.exports = {
    enrichPerson,
    searchPersons
};