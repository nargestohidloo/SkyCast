"use client";

export default function SkyCastLoader({ locale }: { locale: "en" | "fa" }) {
  const loadingText = locale === "fa" ? "در حال آماده‌سازی پیش‌بینی هوا" : "Preparing your forecast";
  return (
    <main className="sky-loader" role="status" aria-label={loadingText} aria-busy="true">
      <div className="sky-loader-scene" aria-hidden="true">
        <span className="sky-loader-orbit sky-loader-orbit-one" />
        <span className="sky-loader-orbit sky-loader-orbit-two" />

        <span className="sky-loader-spark sky-loader-spark-one" />
        <span className="sky-loader-spark sky-loader-spark-two" />
        <span className="sky-loader-spark sky-loader-spark-three" />

        <div className="sky-loader-sun" />

        <div className="sky-loader-cloud">
          <span className="sky-loader-cloud-part cloud-left" />
          <span className="sky-loader-cloud-part cloud-center" />
          <span className="sky-loader-cloud-part cloud-right" />
          <span className="sky-loader-cloud-base" />
        </div>

        <div className="sky-loader-rain">
          <i /><i /><i />
        </div>
      </div>

      <div className="sky-loader-brand">SKYCAST</div>
      <p className="sky-loader-message">
        {loadingText}<span className="sky-loader-dots" aria-hidden="true">...</span>
      </p>

      <div className="sky-loader-track" role="progressbar" aria-label={loadingText}>
        <span />
      </div>
    </main>
  );
}