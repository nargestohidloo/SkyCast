import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, twoFactorClient, usernameClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
    plugins: [
        usernameClient(), twoFactorClient(),
        inferAdditionalFields({ user: { phone: { type: "string", required: false } } }),
    ],
});
