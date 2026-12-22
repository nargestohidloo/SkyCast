from pathlib import Path

def replace_once(path, old, new):
    file = Path(path)
    source = file.read_text()
    if new in source:
        return
    if source.count(old) != 1:
        raise SystemExit(f"Expected one match in {path}: {old[:90]!r}")
    file.write_text(source.replace(old, new))


replace_once(
    "src/hooks/useWeather.ts",
    '    }, [includeAir, t]);',
    '    }, [activeCityKey, includeAir, t]);'
)

replace_once(
    "src/components/layout/SideBar.tsx",
    '    const { locale, t } = useLocale();',
    '    const { locale, t, text } = useLocale();'
)
replace_once(
    "src/components/layout/SideBar.tsx",
    'aria-label="SkyCast home"',
    'aria-label={text("SkyCast home", "صفحه اصلی اسکای‌کست")}'
)
replace_once(
    "src/components/layout/SideBar.tsx",
    '<nav className="flex h-full w-full items-center justify-around gap-1 lg:h-auto lg:flex-col lg:items-stretch lg:justify-start lg:gap-2">',
    '<nav aria-label={text("Main navigation", "ناوبری اصلی")} className="flex h-full w-full items-center justify-around gap-1 lg:h-auto lg:flex-col lg:items-stretch lg:justify-start lg:gap-2">'
)
replace_once(
    "src/components/layout/SideBar.tsx",
    '                    const isActive = pathname === val.href;',
    '                    const isActive = pathname === val.href || (val.id !== 1 && pathname.startsWith(`${val.href}/`));'
)

replace_once(
    "src/components/layout/LanguageToggle.tsx",
    'aria-label={locale === "en" ? "Switch to Persian" : "Switch to English"}',
    'aria-label={locale === "en" ? "Switch to Persian" : "تغییر زبان به انگلیسی"}'
)

replace_once(
    "src/app/globals.css",
    '  [data-theme=dark] .bg-rose-50 { background: #492637; color: #ffacc3; }',
    """  [data-theme=dark] .bg-rose-50 { background: #492637; color: #ffacc3; }
  [data-theme=dark] .bg-amber-50 { background: #3d321a; color: #fcd34d; }
  [data-theme=dark] .text-amber-900 { color: #fcd34d; }
  [data-theme=dark] .border-amber-200 { border-color: #6b5424; }
  [data-theme=dark] .bg-green-100 { background: #173b2e; color: #86efac; }
  [data-theme=dark] .bg-lime-100 { background: #34421b; color: #bef264; }
  [data-theme=dark] .bg-yellow-100 { background: #493c17; color: #fde047; }
  [data-theme=dark] .bg-orange-50 { background: #3d2b1c; color: #fdba74; }
  [data-theme=dark] .bg-orange-100 { background: #4a2e1a; color: #fdba74; }
  [data-theme=dark] .bg-red-100 { background: #4a2028; color: #fca5a5; }
  [data-theme=dark] .bg-purple-100 { background: #382b55; color: #d8b4fe; }"""
)

replace_once(
    "src/i18n/messages.ts",
    '        currentLocation: "Current location",',
    '        currentLocation: "Current location",\n        useMyLocation: "Use my location",\n        locating: "Finding your location...",'
)
replace_once(
    "src/i18n/messages.ts",
    '        currentLocation: "موقعیت فعلی",',
    '        currentLocation: "موقعیت فعلی",\n        useMyLocation: "استفاده از موقعیت من",\n        locating: "در حال پیدا کردن موقعیتت...",'
)

path = Path("src/components/maps/MapsPage.tsx")
source = path.read_text()
source = source.replace(
    'import { MapPin, RotateCw } from "lucide-react";',
    'import { Locate, MapPin, RotateCw } from "lucide-react";'
)
source = source.replace(
    '    const [message, setMessage] = useState("");\n    const [searchResults, setSearchResults] = useState<City[]>([]);',
    '    const [message, setMessage] = useState("");\n    const [locating, setLocating] = useState(false);\n    const [weatherRetry, setWeatherRetry] = useState(0);\n    const [searchResults, setSearchResults] = useState<City[]>([]);'
)
start = source.index('    useEffect(() => {\n        let active = true;\n        getWeather(city.latitude, city.longitude)')
end = source.index('    const selectCity = useCallback', start)
source = source[:start] + """    useEffect(() => {
        let active = true;
        getWeather(city.latitude, city.longitude)
            .then(data => { if (active) setResult({ city, data }); })
            .catch(() => { if (active) setResult({ city }); });
        return () => { active = false; };
    }, [city, weatherRetry]);

    function useMyLocation() {
        const requestId = ++request.current;
        setLocating(true);
        setSelected(undefined);
        setQuery("");
        setSearchResults([]);
        setMessage("");

        if (!navigator.geolocation) {
            setMessage(t("geolocationUnsupported"));
            setLocating(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            position => {
                if (requestId !== request.current) return;
                const location: City = {
                    id: -1,
                    name: t("yourLocation"),
                    country: t("currentLocation"),
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                };
                setSelected(location);
                setLocating(false);
            },
            () => {
                if (requestId !== request.current) return;
                setMessage(t("locationUnavailable"));
                setLocating(false);
            },
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
        );
    }

""" + source[end:]
source = source.replace(
    '        request.current++;\n        setMessage("");',
    '        request.current++;\n        setLocating(false);\n        setMessage("");',
    1
)
source = source.replace(
    '        const id = ++request.current;\n        setMessage(t("searching"));',
    '        const id = ++request.current;\n        setLocating(false);\n        setMessage(t("searching"));',
    1
)
source = source.replace(
    '                    <MapToolbar metric={metric} onChange={setLayer} />',
    """                    <div className="flex flex-wrap items-center gap-2">
                        <button type="button" onClick={useMyLocation} disabled={locating}
                            className="flex items-center gap-2 rounded-xl border border-[#d5e2f1] bg-white px-3 py-2.5 text-xs font-semibold text-[#355b87] shadow-sm transition hover:border-blue-300 hover:bg-blue-50 disabled:cursor-wait disabled:opacity-60 dark:border-[#344b68] dark:bg-[#1a2a40] dark:text-[#c6dcf7] dark:hover:bg-[#263b55] sm:text-sm">
                            <Locate size={16} className={locating ? "animate-pulse" : ""} />
                            {locating ? t("locating") : t("useMyLocation")}
                        </button>
                        <MapToolbar metric={metric} onChange={setLayer} />
                    </div>"""
)
source = source.replace(
    '                <p role="status" className="mb-3 text-sm text-blue-700 empty:hidden dark:text-blue-300">{message}</p>',
    """                <p role="status" className="mb-3 text-sm text-blue-700 empty:hidden dark:text-blue-300">{message}</p>
                {result?.city === city && !result.data && <p role="alert" className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200">
                    {t("weatherUnavailable")}
                    <button type="button" onClick={() => setWeatherRetry(value => value + 1)} className="ms-1 font-semibold underline underline-offset-2">{t("refreshWeather")}</button>
                </p>}"""
)
if 'getCurrentPosition' not in source or 'useMyLocation()' not in source:
    raise SystemExit("Location action patch did not apply correctly")
path.write_text(source)


# Make the production account limitation explicit instead of showing a form that cannot submit.
replace_once(
    "src/app/account/page.tsx",
    'return <AccountForm key={String(mode)} login={mode === "login"} />;',
    'return <AccountForm key={String(mode)} login={mode === "login"} unavailable={process.env.VERCEL === "1"} />;'
)
replace_once(
    "src/components/account/AccountForm.tsx",
    'export default function AccountForm({ login }: { login: boolean }) {',
    'export default function AccountForm({ login, unavailable = false }: { login: boolean; unavailable?: boolean }) {'
)
replace_once(
    "src/components/account/AccountForm.tsx",
    '    const { locale, dir, t } = useLocale();',
    '    const { locale, dir, t, text } = useLocale();'
)
account_file = Path("src/components/account/AccountForm.tsx")
account_source = account_file.read_text()
if '    if (unavailable) {' not in account_source:
    marker = '    async function submit(event: FormEvent<HTMLFormElement>) {'
    notice = '''    if (unavailable) {
        return (
            <main dir={dir} className="min-h-screen bg-[var(--canvas)] p-4 text-slate-800 dark:text-slate-100">
                <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-6xl flex-col">
                    <div className="flex items-center justify-end gap-2">
                        <LanguageToggle />
                        <ThemeSwitch />
                    </div>
                    <div className="flex flex-1 items-center justify-center py-10">
                        <section role="status" className="w-full max-w-xl rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
                            <span className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
                                <CloudSun size={28} strokeWidth={1.7} />
                            </span>
                            <h1 className="text-xl font-semibold tracking-tight">{text("Account features are not enabled yet", "امکانات حساب کاربری هنوز فعال نشده‌اند")}</h1>
                            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500 dark:text-slate-400">
                                {text("Sign-in and account storage are unavailable in this deployment until a persistent database is connected. The weather dashboard is still available.", "ورود و ذخیره اطلاعات حساب تا زمان اتصال پایگاه دادهٔ دائمی در این نسخه در دسترس نیست؛ بخش آب‌وهوا همچنان قابل استفاده است.")}
                            </p>
                            <Link href={`/${locale}`} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">
                                {t("backToSkyCast")}
                            </Link>
                        </section>
                    </div>
                </div>
            </main>
        );
    }

'''
    if account_source.count(marker) != 1:
        raise SystemExit("Could not add account availability notice.")
    account_file.write_text(account_source.replace(marker, notice + marker))

route = Path("src/app/api/login-history/route.ts")
route.write_text('''import { getAuth } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
    if (process.env.VERCEL === "1") {
        return Response.json(
            { message: "Login history is unavailable until persistent account storage is configured." },
            { status: 503, headers: { "Cache-Control": "no-store" } }
        );
    }

    try {
        const auth = await getAuth();
        const session = await auth.api.getSession({ headers: request.headers });
        if (!session) return new Response(null, { status: 401 });
        return Response.json(auth.historyFor(session.user.id), {
            headers: { "Cache-Control": "private, no-store" },
        });
    } catch {
        return Response.json(
            { message: "Login history is temporarily unavailable." },
            { status: 503, headers: { "Cache-Control": "no-store" } }
        );
    }
}
''')
