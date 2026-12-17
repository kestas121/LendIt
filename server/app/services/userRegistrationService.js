import argon2 from "argon2";

export const createUserRegistrationService = (usersRepository) => {
    const register = async (data) => {
        const name = data.name.trim();
        const email = data.email.trim().toLowerCase();

        // el. pašto užimtumo tikrinimas
        const existingUser = await usersRepository.findByEmail(email);
        if (existingUser) {
            const error = new Error(
                "Naudotojas su tokiu el. paštu jau egzistuoja.",
            );
            error.status = 409;
            throw error;
        }

        const role = await usersRepository.findRoleByName("user");
        if (!role) {
            const error = new Error("Nerasta standartinė naudotojo rolė.");
            error.status = 500;
            throw error;
        }

        const passwordHash = await argon2.hash(data.password, {
            type: argon2.argon2id,
        });

        try {
            const user = await usersRepository.createUser({
                roleId: role.id,
                name,
                email,
                passwordHash,
            });

            return {
                id: user.id,
                name: user.name,
                email: user.email,
                isActive: user.is_active,
            };
        } catch (error) {
            if (
                error.code === "23505" &&
                error.constraint === "users_email_unique_idx"
            ) {
                const conflictError = new Error(
                    "Naudotojas su tokiu el.pašto adresu jau egzistuoja",
                );

                conflictError.status = 409;
                throw conflictError;
            }

            throw error;
        }
    };

    return { register };
};
