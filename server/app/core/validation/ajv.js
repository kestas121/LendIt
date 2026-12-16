import Ajv from "ajv";
import ajvErrors from "ajv-errors";
import addFormats from "ajv-formats";

const ajv = new Ajv({
    allErrors: true,
    $data: true,
});

addFormats(ajv);
ajvErrors(ajv);

export default ajv;

