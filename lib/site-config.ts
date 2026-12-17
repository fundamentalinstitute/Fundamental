/**
 * Central site config.
 * Every number, date and seat count the wireframes mark "(from config)" lives
 * here. In production this moves to Supabase (settings table) or Sanity so
 * the team can edit it without a deploy.
 */

export const siteConfig = {
  name: "Fundamental",
  domain: "fundamental.institute",
  email: "hello@fundamental.institute",
  // WhatsApp number with country code; prefilled wa.me links strip the
  // formatting. NEXT_PUBLIC_WHATSAPP_NUMBER overrides without a code change.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+91 81778 54003",
  whatsappLink: process.env.NEXT_PUBLIC_WHATSAPP_LINK ?? "https://wa.me/918177854003",
  address: "Hinjewadi Studio, Phase 1, Hinjewadi, Pune 411057", // TODO: confirm
  hours: "Mon–Sat, 9 AM to 6 PM", // TODO: confirm
  replyPromise: "2 working hours",

  // Social links will come from the CMS later; nothing renders them for now.
};

export type BatchMode = "online" | "offline";

export interface Batch {
  mode: BatchMode;
  label: string;
  schedule: string;
  startDate: string;
  seats: number;
  seatsLeft: number;
  listPrice: number;
  offerPrice: number;
  location: string;
  includes: string[];
}

export const batches: Record<BatchMode, Batch> = {
  online: {
    mode: "online",
    label: "Online",
    schedule: "Mon, Wed, Fri, 9 to 10 PM",
    startDate: "15 Feb 2027",
    seats: 30,
    seatsLeft: 25,
    listPrice: 69000,
    offerPrice: 39000,
    location: "Live online",
    includes: [
      "Same 72-hour live curriculum",
      "Mentoring",
      "Certificate",
      "Internship eligibility",
    ],
  },
  offline: {
    mode: "offline",
    label: "Offline",
    schedule: "Sat and Sun, 11 AM to 12:30 PM",
    startDate: "13 Feb 2027",
    seats: 15,
    seatsLeft: 13,
    listPrice: 89000,
    offerPrice: 59000,
    location: "Hinjewadi, Pune",
    includes: [
      "Same 72-hour live curriculum",
      "Mentoring",
      "Certificate",
      "Internship eligibility",
      "In-person mock interviews",
    ],
  },
};

export const emiFrom = 4999;

export const applicationDeadline = "10 Feb 2027";

export function discountPct(b: Batch) {
  const pct = Math.round((1 - b.offerPrice / b.listPrice) * 1000) / 10;
  return Number.isInteger(pct) ? pct.toFixed(0) : pct.toFixed(1);
}

export function formatINR(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

/** Proof stats — the wireframe says: hide this fold until the numbers are verified. */
export const proofStats: { value: string; caption: string }[] = [
  // { value: "120+", caption: "learners mentored into marketing roles" },
  // { value: "92%", caption: "of batch 1 finished every live session" },
];

export const announcement = `Offline batch starts ${batches.offline.startDate}, Online batch starts ${batches.online.startDate}. ${batches.offline.seatsLeft} and ${batches.online.seatsLeft} seats left.`;

/* ───────────────────────── all courses (4 × online/offline) ──
 * Source of truth for the full catalogue, per the batch sheet. Editable
 * without a deploy via "Course" documents in Sanity (lib/cms.ts getCourses). */

export interface CourseModeInfo {
  days: string;
  timing: string;
  lectures: number;
  hours: number;
  duration: string;
  listPrice: number;
  offerPrice: number;
  seats: number;
  location: string;
}

export interface Course {
  slug: string;
  name: string;
  modes: Record<BatchMode, CourseModeInfo>;
}

export const courses: Course[] = [
  {
    slug: "marketing-management",
    name: "Marketing Management Strategy",
    modes: {
      online: { days: "Mon, Wed, Fri", timing: "9 to 10 PM", lectures: 72, hours: 72, duration: "6 months", listPrice: 69000, offerPrice: 39000, seats: 30, location: "Live online" },
      offline: { days: "Sat and Sun", timing: "11 AM to 12:30 PM", lectures: 48, hours: 72, duration: "6 months", listPrice: 89000, offerPrice: 59000, seats: 15, location: "Hinjewadi, Pune" },
    },
  },
  {
    slug: "startup-course",
    name: "Startup Course",
    modes: {
      online: { days: "Wednesday", timing: "11 AM to 1 PM", lectures: 12, hours: 24, duration: "3 months", listPrice: 59000, offerPrice: 29000, seats: 30, location: "Live online" },
      offline: { days: "Sunday", timing: "2 to 4 PM", lectures: 12, hours: 24, duration: "3 months", listPrice: 89000, offerPrice: 59000, seats: 15, location: "Hinjewadi, Pune" },
    },
  },
  {
    slug: "business-communication",
    name: "Business Communication",
    modes: {
      online: { days: "Tue and Thu", timing: "9 to 10 PM", lectures: 24, hours: 24, duration: "3 months", listPrice: 39000, offerPrice: 19000, seats: 30, location: "Live online" },
      offline: { days: "Sat and Sun", timing: "4 to 5 PM", lectures: 24, hours: 24, duration: "3 months", listPrice: 49000, offerPrice: 29000, seats: 15, location: "Hinjewadi, Pune" },
    },
  },
  {
    slug: "career-transformation",
    name: "Career Transformation",
    modes: {
      online: { days: "Tue and Thu", timing: "10 to 11 PM", lectures: 24, hours: 24, duration: "3 months", listPrice: 39000, offerPrice: 19000, seats: 30, location: "Live online" },
      offline: { days: "Saturday", timing: "2 to 4 PM", lectures: 12, hours: 24, duration: "3 months", listPrice: 49000, offerPrice: 29000, seats: 15, location: "Hinjewadi, Pune" },
    },
  },
];

/** A Course mode as the legacy Batch shape the enrol/pricing UI renders. */
export function courseModeToBatch(course: Course, mode: BatchMode): Batch {
  const m = course.modes[mode];
  const mm = course.slug === "marketing-management";
  return {
    mode,
    label: mode === "online" ? "Online" : "Offline",
    schedule: `${m.days}, ${m.timing} · ${m.duration}`,
    startDate: mm ? batches[mode].startDate : "soon",
    seats: m.seats,
    seatsLeft: mm ? batches[mode].seatsLeft : m.seats,
    listPrice: m.listPrice,
    offerPrice: m.offerPrice,
    location: m.location,
    includes: [],
  };
}
