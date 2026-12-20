import AccountForm from "@/components/account/AccountForm";

export default async function AccountPage({ searchParams }: PageProps<"/account">) {
    const { mode } = await searchParams;
    return <AccountForm key={String(mode)} login={mode === "login"} />;
}
