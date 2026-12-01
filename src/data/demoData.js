export const CONSTITUENCY_INFO = {
  name: "Demo Nagar Assembly Constituency",
  code: "DN-042",
  representative: {
    name: "Kavya Deshmukh",
    role: "Member of Legislative Assembly",
    party: "Fictional Civic Alliance",
    bio: "This profile is fictional and exists only to demonstrate a transparent constituency service portal.",
    officeAddress: "Constituency Service Centre, Demo Nagar",
    visitingHours: "Monday–Friday, 10:00 AM–4:00 PM",
    helpline: "+91 00000 00000"
  }
};

export const FUND_SUMMARY = {
  fiscalYear: "2026–27 (Demo)",
  totalAllocatedLakhs: 1250,
  utilizedLakhs: 680,
  inProgressCommittedLakhs: 310,
  remainingLakhs: 260,
  sectors: [
    { name: "Roads & Drainage", allocatedLakhs: 420, utilizedLakhs: 225 },
    { name: "Water Supply", allocatedLakhs: 310, utilizedLakhs: 180 },
    { name: "Education", allocatedLakhs: 280, utilizedLakhs: 155 },
    { name: "Health", allocatedLakhs: 240, utilizedLakhs: 120 }
  ]
};

export const PUBLIC_NOTICES = [
  { id: "NOTICE-001", title: "Public consultation on ward development priorities", date: "05 Dec 2026", category: "Community Meeting", body: "Residents are invited to share local infrastructure priorities. This is a fictional demo notice." },
  { id: "NOTICE-002", title: "Water-line maintenance update", date: "03 Dec 2026", category: "Public Works", body: "Scheduled maintenance will affect selected demo wards. No real service interruption applies." },
  { id: "NOTICE-003", title: "Monthly constituency office hours", date: "01 Dec 2026", category: "Office Notice", body: "Appointments may be requested through this demo portal." }
];

export const BOOTH_OPTIONS = ["Booth 01 — Central School", "Booth 02 — Station Area", "Booth 03 — Lake View", "Booth 04 — Market Road"];

export const INITIAL_PROJECTS = [
  { id: "PRJ-001", title: "Market Road resurfacing", category: "road", ward: "Ward 4 — Station Area", department: "Public Works Department", status: "in progress", budgetLakhs: 145, startDate: "15 Jul 2026", expectedCompletion: "20 Dec 2026", completionPercent: 65, description: "Resurfacing and drainage improvements along the main market corridor.", updates: ["Work began in July.", "Drainage phase completed in October."] },
  { id: "PRJ-002", title: "Lake View drinking-water pipeline", category: "water", ward: "Ward 3 — Lake View", department: "Water Resources Department", status: "planned", budgetLakhs: 96, startDate: "10 Jan 2027", expectedCompletion: "30 Jun 2027", completionPercent: 0, description: "New drinking-water pipeline for Lake View homes.", updates: ["Technical design review underway."] },
  { id: "PRJ-003", title: "Central School classroom upgrade", category: "school", ward: "Ward 1 — Central", department: "Education Department", status: "completed", budgetLakhs: 72, startDate: "05 Apr 2026", expectedCompletion: "15 Sep 2026", completionPercent: 100, description: "Upgraded classrooms, sanitation, and accessibility facilities.", updates: ["Work completed and handed over in September."] },
  { id: "PRJ-004", title: "Community health centre expansion", category: "health", ward: "Ward 2 — North Extension", department: "Health Department", status: "delayed", budgetLakhs: 180, startDate: "01 May 2026", expectedCompletion: "30 Nov 2026", completionPercent: 48, description: "Additional outpatient rooms and diagnostic facilities.", updates: ["Materials supply delay recorded in November."] }
];

export const INITIAL_APPOINTMENTS = [
  { id: "APT-DEMO-101", name: "Aarav Verma", phone: "+91 00000 00001", booth: BOOTH_OPTIONS[0], reason: "Discussion about street lighting", preferredDate: "10 Dec 2026", status: "Confirmed", createdAt: "01 Dec 2026" }
];

export const INITIAL_GRIEVANCES = [
  { id: "GRV-DEMO-201", citizenName: "Aarav Verma", category: "Road & Drainage", ward: "Ward 4 — Station Area", description: "Water collects near the market bus stop after rain.", photoLabel: null, status: "In Progress", submittedDate: "28 Nov 2026", staffNote: "Inspection assigned to the demo public-works team." }
];

export const INITIAL_VERIFICATION_REQUESTS = [
  { id: "VER-DEMO-301", name: "Aarav Verma", ward: "Ward 1 — Central", booth: BOOTH_OPTIONS[0], sampleDoc: "Masked demo record only", submittedDate: "25 Nov 2026", status: "Verified" },
  { id: "VER-DEMO-302", name: "Meera Iyer", ward: "Ward 3 — Lake View", booth: BOOTH_OPTIONS[2], sampleDoc: "Masked demo record only", submittedDate: "30 Nov 2026", status: "Verification Pending" }
];
