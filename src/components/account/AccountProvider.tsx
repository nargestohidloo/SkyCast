"use client";

import { createContext, useContext, type ReactNode } from "react";
import { authClient } from "@/lib/auth-client";

export type Account = typeof authClient.$Infer.Session.user;
const AccountContext = createContext<Account | null>(null);

export function useAccount() {
    return useContext(AccountContext);
}

export function storageKey(key: string, userId?: string) {
    return userId ? "skycast." + userId + "." + key : key;
}

export default function AccountProvider({ children }: { children: ReactNode }) {
    const { data, isPending } = authClient.useSession();
    const user = data?.user ?? null;

    // با تغییر حساب، stateهای صفحه قبلی را به حساب بعدی منتقل نکن.
    return (
        <AccountContext.Provider key={user?.id ?? "guest"} value={user}>
            {isPending ? <div role="status" className="grid min-h-screen place-items-center text-blue-600">Loading SkyCast…</div> : children}
        </AccountContext.Provider>
    );
}
