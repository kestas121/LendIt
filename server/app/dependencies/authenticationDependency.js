import authenticationService from "../application/services/authenticationService.js";

import { createAuthenticate } from "../core/middleware/authenticationMiddleWare.js";

export const authenticate = createAuthenticate(authenticationService);
