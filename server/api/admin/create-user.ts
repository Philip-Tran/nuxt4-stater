import { auth } from "~~/lib/auth";

export default defineEventHandler(async (event) => {
    const newUser = await auth.api.createUser({
        body: {
            email: "user@example.com", // required
            password: "some-secure-password", // required
            name: "James Smith", // required
            role: "user",
            data: { customField: "customValue" },
        },
    });

    return newUser
})
