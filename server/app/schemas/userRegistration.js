import ajv from "../core/validation/ajv.js";

// registracijos duomenys
const registerSchema = {
    type: "object",
    properties: {
        name: {
            type: "string",
            minLength: 1,
            maxLength: 100,
            pattern: "\\S", // bent vienas simbolis turi būti netarpas
            errorMessage: "Įveskite tinkamą vardą.",
        },

        email: {
            type: "string",
            format: "email",
            maxLength: 225,
            errorMessage: "Įveskite tinkamą el. pašto adresą.",
        },

        password: {
            type: "string",
            strongPassword: true,
            errorMessage:
                "Slaptažodį turi sudaryti bent 8 simboliai, didžioji ir mažoji raidė ir skaičius.",
        },

        repeatPassword: {
            type: "string",
            const: {
                // tikrinama ar pakartotas slaptažodis
                // sutampa su password lauko reikšme
                $data: "1/password",
            },
            errorMessage: "Slaptažodžiai turi sutapti.",
        },

        privacyPolicyAccepted: {
            type: "boolean",
            const: true,
            errorMessage: "Privalote sutikti su privatumo politika.",
        },
    },

    required: [
        "name",
        "email",
        "password",
        "repeatPassword",
        "privacyPolicyAccepted",
    ],

    additionalProperties: false,

    errorMessage: {
        required: {
            name: "Vardas privalomas.",
            email: "El. paštas privalomas.",
            password: "Slaptažodis privalomas.",
            repeatPassword: "Pakartokite slaptažodį.",
            privacyPolicyAccepted: "Privalote sutikti su privatumo politika.",
        },

        additionalProperties: "Pateikti neleistini registracijos duomenys.",
    },
};

export const validateRegisterBody = ajv.compile(registerSchema);
