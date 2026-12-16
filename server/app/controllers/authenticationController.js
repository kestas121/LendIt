export const createAuthenticationController = (AuthenticationService) => {
    const register = async (req, res, next) => {
        try {
            // perduofdami rsgistracijos duomenys servise
            const user = await AuthenticationService.register(req.body);

            return res
                .status(201)
                .json({ message: "Registracija sėkminga.", user });
        } catch (error) {
            return next(error);
        }
    };

    return { register };
};
