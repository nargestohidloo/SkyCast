// رنگ آسمان، افق و سایه‌ی ساختمان‌ها برای هر شهر
const scenes = {
    Tehran: ["#84c9ff", "#ffedca", "#4875a6", "#1a416d"],
    London: ["#a6b8ee", "#ffe4c5", "#716fa2", "#343966"],
    Tokyo: ["#ffa7ac", "#ffe4d2", "#ba6177", "#672f55"],
    Paris: ["#bba6ea", "#ffd9bc", "#906aa4", "#473465"],
    "New York": ["#5cb9ce", "#ffe4ae", "#377e94", "#16445e"],
    Dubai: ["#ffb068", "#ffebbe", "#c17554", "#70404a"],
};

export type Destination = keyof typeof scenes;

function Landmark({ name }: { name: Destination }) {
    switch (name) {
        case "Tehran":
            return <path d="M-9 126L-3 62L-12 49V42H-6V37H-2L0 5L2 37H6V42H12V49L3 62L9 126Z" />;
        case "Paris":
            return <path fillRule="evenodd" d="M-37 124Q-8 91 -2 26L0 8L2 26Q8 91 37 124H23Q0 88 -23 124ZM-8 87H8L0 54Z M-21 91H21V95H-21Z M-12 64H12V67H-12Z" />;
        case "London":
            return <><path d="M-14 125V55H-17L-8 39L0 12L8 39L17 55H14V125Z" />
                <circle cy="68" r="10" fill="#fff3cd" /><path d="M0 60V68L6 71" stroke="currentColor" strokeWidth="2" fill="none" />
                <circle cx="60" cy="93" r="35" fill="none" stroke="currentColor" strokeWidth="3" />
                <path d="M42 130L60 90L76 130Z" /></>;
        case "Tokyo":
            return <>{[0,1,2,3,4].map(level => (
                <path key={level} transform={`translate(0 ${43 + level * 16}) scale(${0.65 + level * 0.1} 1)`}
                    d="M-38 0Q-22 1 0 -15Q22 1 38 0L29 6H14V17H-14V6H-29Z" />
            ))}<path d="M-3 39L0 5L3 39Z" /></>;
        case "New York":
            return <path d="M-32 125V82H-23V43H-15V33H-7V25H-2L0 3L2 25H7V33H15V43H23V82H32V125Z" />;
        case "Dubai":
            return <path d="M-29 124V98H-22V81H-16V58H-10V41H-5V28H-2L0 2L2 34H6V49H11V69H16V89H22V104H29V124Z" />;
    }
}

export default function CitySkyline({ name }: { name: Destination }) {
    const [sky, light, hills, ink] = scenes[name];
    const gradient = name.replace(" ", "") + "-sky";
    return (
        <svg aria-hidden="true" viewBox="0 0 360 138" preserveAspectRatio="none" className="block h-auto w-full">
            <defs>
                <linearGradient id={gradient} x2="0" y2="1">
                    <stop stopColor={sky} /><stop offset=".8" stopColor={light} />
                </linearGradient>
            </defs>
            <path fill={`url(#${gradient})`} d="M0 0H360V138H0Z" />
            <circle cx="117" cy="73" r="40" fill="#fff9df" opacity=".92" />
            <path fill="white" opacity=".48" d="M-10 48Q26 47 41 36Q60 23 79 42L133 48ZM245 65L293 58Q315 35 340 54L375 59V65Z" />
            <path fill={hills} opacity=".42" d="M0 83L44 62L93 88L159 51L211 81L266 65L333 90L360 72V138H0Z" />
            <path fill={hills} d="M0 105L62 89L122 105L208 78L272 104L360 80V138H0Z" />
            <g fill={ink} color={ink} transform="translate(212 0)"><Landmark name={name} /></g>
            <g fill={ink}>
                {Array.from({ length: 31 }, (_, i) => {
                    const y = 93 + ((i * 17 + name.length * 3) % 29);
                    return <g key={i}>
                        <rect x={i*12} y={y} width="13" height={138-y} />
                        <path d={`M${i*12+3} ${y+5}h6v2h-6z`} fill={light} opacity={i%3 ? .55 : 0} />
                    </g>;
                })}
            </g>
            <path d="M58 25q5 0 7 4q2-4 7-4M81 18q4 0 6 3q2-3 6-3" stroke={ink} fill="none" strokeWidth="1.5" />
        </svg>
    );
}
