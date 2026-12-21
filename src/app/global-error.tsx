"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
    return (
        <html lang="en">
            <body>
                <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "24px", fontFamily: "Arial, sans-serif", background: "#eaf2ff", color: "#152c4b" }}>
                    <section style={{ width: "100%", maxWidth: "420px", padding: "32px", borderRadius: "24px", background: "#fff", textAlign: "center", boxShadow: "0 16px 48px rgba(21,44,75,.10)" }}>
                        <p style={{ color: "#2563eb", letterSpacing: ".25em", fontSize: "12px", fontWeight: 700 }}>SKYCAST</p>
                        <h1 style={{ marginTop: "16px", fontSize: "24px" }}>SkyCast is temporarily unavailable</h1>
                        <p style={{ marginTop: "12px", color: "#64748b", lineHeight: 1.6 }}>An unexpected error occurred. Please try again.</p>
                        <button onClick={() => reset()} style={{ marginTop: "24px", border: 0, borderRadius: "12px", padding: "12px 20px", background: "#2563eb", color: "#fff", cursor: "pointer" }}>Try again</button>
                    </section>
                </main>
            </body>
        </html>
    );
}
