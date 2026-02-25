import { BarChart3, Code2, Video } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    title: "Practice Problems",
    description: "Sharpen your coding and aptitude skills with curated question sets.",
    icon: Code2
  },
  {
    title: "Mock Interviews",
    description: "Simulate real interview rounds and improve confidence with feedback.",
    icon: Video
  },
  {
    title: "Track Progress",
    description: "Monitor consistency, strengths, and gaps in one focused dashboard.",
    icon: BarChart3
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-purple-50 text-ink">
      <main className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <section className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-ink md:text-6xl">
            Ace Your Placement
          </h1>
          <p className="mt-5 text-lg text-muted md:text-xl">
            Practice, assess, and prepare for your dream job
          </p>
          <Link
            to="/app"
            className="mt-8 inline-flex rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Get Started
          </Link>
        </section>

        <section className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex rounded-xl bg-indigo-100 p-3 text-primary">
                  <Icon size={22} />
                </div>
                <h2 className="text-xl font-semibold text-ink">{feature.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{feature.description}</p>
              </article>
            );
          })}
        </section>
      </main>

      <footer className="border-t border-indigo-100 bg-white py-5 text-center text-sm text-slate-600">
        Copyright (c) {new Date().getFullYear()} Placement Readiness Platform. All rights
        reserved.
      </footer>
    </div>
  );
}
