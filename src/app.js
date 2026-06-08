require("dotenv").config();

const {
    searchPersons,
    enrichPerson,
} = require("./services/prospeo.service");
const { sendEmail } = require("./services/brevo.service");

async function main() {
    try {
        const domain = process.argv[2] || "intercom.com";;

        console.log("Searching decision makers...");

        const searchResult = await searchPersons(domain);
        if (
            !searchResult ||
            !searchResult.results ||
            searchResult.results.length === 0
        ) {
            console.log("No decision makers found");
            return;
        }

        const firstPerson =
            searchResult.results[0].person;

        console.log(
            `Found: ${firstPerson.full_name}`
        );

        console.log(
            `Title: ${firstPerson.current_job_title}`
        );

        console.log("Enriching person...");

        const enriched =
            await enrichPerson(
                firstPerson.first_name,
                firstPerson.last_name,
                domain
            );

        console.log("\n===== FINAL RESULT =====");

        console.log(
            "Name:",
            enriched.person.full_name
        );

        console.log(
            "Title:",
            enriched.person.current_job_title
        );

        console.log(
            "Email:",
            enriched.person.email.email
        );

        console.log(
            "LinkedIn:",
            enriched.person.linkedin_url
        );
        console.log("\nSending Email...");



        const emailResult = await sendEmail(
            enriched.person.email.email,
            enriched.person.full_name

        );

        console.log("Email Sent!");
        console.log(emailResult);

    } catch (error) {
        console.error(error);
    }
}

main();