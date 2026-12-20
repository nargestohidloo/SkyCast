import { Lightbulb } from "lucide-react";

export default function WeatherTip() {
    return (
        <div className="flex items-start gap-3 rounded-2xl border border-blue-200/60 bg-linear-to-br from-blue-100 to-indigo-100 p-4 text-blue-950">
            <Lightbulb size={21} className="shrink-0 text-blue-700" />
            <div>
                <h3 className="text-sm font-semibold">Weather tip</h3>
                <p className="mt-1 text-sm leading-5 text-blue-900">Select a city to check the latest weather and see how warm it feels.</p>
            </div>
        </div>
    );
}
