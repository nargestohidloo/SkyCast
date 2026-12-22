import AccountForm from "@/components/account/AccountForm";

type AccountPageProps = {
    searchParams: Promise<{ mode?: string }>;
};

export default async function AccountPage({ searchParams }: AccountPageProps) {
    const { mode } = await searchParams;
    return <AccountForm key={String(mode)} login={mode === "login"} />;
}
