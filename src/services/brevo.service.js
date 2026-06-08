const axios = require("axios");
const { brevoApiKey } = require("../config");

async function sendEmail(toEmail, personName) {
    try {
        if (!toEmail) {
            throw new Error(
                "Recipient email is required"
            );
        }

        const response = await axios.post(
            "https://api.brevo.com/v3/smtp/email",
            {
                sender: {
                    name: "Tulasi",
                    email:
                        "lakshmitulasitullimilli@gmail.com"
                },
                to: [
                    {
                        email: toEmail
                    }
                ],
                subject:
                    "Software Engineer Internship Opportunity",
                htmlContent: `
                    <h3>Hello ${personName},</h3>

                    <p>
                        I came across your profile while researching companies in the software industry.
                    </p>

                    <p>
                        I am a Full Stack Developer skilled in React, Node.js, NestJS, PostgreSQL and REST APIs.
                    </p>

                    <p>
                        I would love to connect and explore any internship or entry-level opportunities available at your organization.
                    </p>

                    <p>
                        Thank you for your time.
                    </p>

                    <p>
                        Regards,<br/>
                        Lakshmi Tulasi
                    </p>
                `
            },
            {
                headers: {
                    "api-key": brevoApiKey,
                    "Content-Type":
                        "application/json"
                }
            }
        );

        return {
            messageId:
                response.data.messageId
        };
    } catch (error) {
        throw new Error(
            error.response?.data?.message ||
            error.message
        );
    }
}

module.exports = {
    sendEmail
};