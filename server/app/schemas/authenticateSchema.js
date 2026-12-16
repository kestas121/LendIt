import ajv from "../core/validation/ajv.js";

const userDataSchema = {
    type: "object",
    properties: {
        email: {
            type: "string",
            format: "email",
            errorMessage: {
                type: "Email must be a string",
                format: "Invalid email format",
            },
        },
        password: {
            type: "string",
            minLength: 1,
            errorMessage: {
                type: "Password must be a string",
                minLength: "Password must not be empty",
            },
        },
    },
    additionalProperties: false,
};


export const validateUserLoginBody = ajv.compile(userDataSchema);

