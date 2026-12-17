import Link from "next/link";
import PageSeoJsonLd from "@/components/PageSeoJsonLd";
import { buildMetadata } from "@/lib/seo";
import Section from "@/components/Section";
import Accordion from "@/components/Accordion";
import FinalCta from "@/components/FinalCta";
import { formatINR } from "@/lib/site-config";
import { getBatches, getCourses, getFaq, getProgram } from "@/lib/cms";

export const generateMetadata = () =>
  buildMetadata({
    path: "/programs",
    title: "Programs with certificate",
    description:
      "Short, live programs that end with a job-ready portfolio, not just a PDF.",
  });

export default async function ProgramsPage() {
  const [batches, program, faq, courses] = await Promise.all([
    getBatches(),
    getProgram(),
    getFaq("home"),
    getCourses(),
  ]);
  const otherCourses = courses.filter((c) => c.slug !== "marketing-management");
  return (
    <>
      <PageSeoJsonLd path="/programs" />
      {/* FOLD 01: HEADER */}
      <Section>
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold">Programs with certificate</h1>
          <p className="max-w-xl text-base">
            Short, live programs that end with a job-ready portfolio, not just a
            PDF.
          </p>
        </div>
      </Section>

      {/* FOLD 02: CATEGORY TABS */}
      <Section>
        <div className="flex flex-wrap gap-2">
          <span className="chip-solid">Marketing</span>
          <span className="chip">Startup</span>
          <span className="chip">Business Communication</span>
          <span className="chip">Career</span>
        </div>
      </Section>

      {/* FOLD 03: PROGRAM CARDS */}
      <Section>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="card flex flex-col gap-3 border-2 border-brand">
            <div className="flex h-24 items-center justify-center rounded-md bg-mist text-xs text-muted">
              Program image
            </div>
            <h2 className="text-base font-bold">{program.title}</h2>
            <p className="text-xs text-muted">{program.cardPromise}</p>
            <p className="text-xs">
              72 hours · 6 months · Online or Offline · from{" "}
              {formatINR(batches.online.offerPrice)} · Certificate
            </p>
            <span className="chip-solid w-fit">Enrolling now</span>
            <Link
              href="/programs/marketing-management"
              className="btn-primary mt-auto px-4 py-2 text-xs"
            >
              View program
            </Link>
          </div>

          {otherCourses.map((c) => (
            <div key={c.slug} className="card flex flex-col gap-3">
              <div className="flex h-24 items-center justify-center rounded-md bg-mist text-xs text-muted">
                Program image
              </div>
              <h2 className="text-base font-bold">{c.name}</h2>
              <p className="text-xs">
                Online: {c.modes.online.days}, {c.modes.online.timing} ·{" "}
                {c.modes.online.duration} ·{" "}
                <span className="font-semibold">{formatINR(c.modes.online.offerPrice)}</span>{" "}
                <span className="text-muted line-through">{formatINR(c.modes.online.listPrice)}</span>
              </p>
              <p className="text-xs">
                Offline ({c.modes.offline.location}): {c.modes.offline.days},{" "}
                {c.modes.offline.timing} · {c.modes.offline.duration} ·{" "}
                <span className="font-semibold">{formatINR(c.modes.offline.offerPrice)}</span>{" "}
                <span className="text-muted line-through">{formatINR(c.modes.offline.listPrice)}</span>
              </p>
              <span className="chip-solid w-fit">Enrolling now</span>
              <div className="mt-auto flex gap-2">
                <Link
                  href={`/enrol?course=${c.slug}&mode=online`}
                  className="btn-primary px-4 py-2 text-xs"
                >
                  Enrol Online
                </Link>
                <Link
                  href={`/enrol?course=${c.slug}&mode=offline`}
                  className="btn-secondary px-4 py-2 text-xs"
                >
                  Enrol Offline
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* FOLD 04: WHY LEARN AT FUNDAMENTAL */}
      <Section tone="mist">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              t: "Small batches",
              d: "15 offline, 30 online",
              icon: (
                <>
                  <path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </>
              ),
            },
            {
              t: "Taught by a practitioner",
              d: "From the hiring side",
              icon: (
                <>
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </>
              ),
            },
            {
              t: "Internship built in",
              d: "Top 20% of each batch",
              icon: (
                <>
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.5 13 17 22l-5-3-5 3 1.5-9" />
                </>
              ),
            },
          ].map((c) => (
            <div key={c.t} className="card">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-mist">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-brand" aria-hidden>
                  {c.icon}
                </svg>
              </span>
              <p className="text-sm font-bold">{c.t}</p>
              <p className="text-xs text-muted">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FOLD 05: FAQ */}
      <Section>
        <div className="max-w-2xl">
          <Accordion items={faq.slice(0, 4)} variant="cards" />
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
