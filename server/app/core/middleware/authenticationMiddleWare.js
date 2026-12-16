export function createAuthenticate(authenticationService) {
    return async function authenticate(req, res, next) {
        try {
            const token = req.cookies?.accessToken;
            if (!token) {
                return res.status(401).json({
                    message: "Authentication required",
                });
            }
            const user = await authenticationService.authenticate(token);
            if (!user) {
                return res.status(401).json({
                    message: "Invalid authentication token",
                });
            }
            req.user = user;

            next();
        } catch (error) {
            next(error);
        }
    };
}
