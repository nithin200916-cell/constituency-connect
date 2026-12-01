import React, { useState, useMemo } from "react";
import {
  CONSTITUENCY_INFO,
  FUND_SUMMARY,
  PUBLIC_NOTICES,
  INITIAL_PROJECTS,
  BOOTH_OPTIONS,
  INITIAL_APPOINTMENTS,
  INITIAL_GRIEVANCES,
  INITIAL_VERIFICATION_REQUESTS
} from "./data/demoData";

// --- Reusable Badge & Icon Helpers ---

function StatusBadge({ status }) {
  const normalized = (status || "").toLowerCase();
  let styles = "bg-slate-100 text-slate-800 border-slate-300";

  if (
    normalized === "completed" ||
    normalized === "verified" ||
    normalized === "resolved" ||
    normalized === "confirmed"
  ) {
    styles = "bg-emerald-100 text-emerald-900 border-emerald-300";
  } else if (normalized === "in progress") {
    styles = "bg-blue-100 text-blue-900 border-blue-300";
  } else if (
    normalized === "delayed" ||
    normalized === "urgent"
  ) {
    styles = "bg-red-100 text-red-900 border-red-300";
  } else if (
    normalized === "pending" ||
    normalized === "verification pending"
  ) {
    styles = "bg-amber-100 text-amber-900 border-amber-300";
  } else if (normalized === "planned") {
    styles = "bg-indigo-100 text-indigo-900 border-indigo-300";
  }

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${styles}`}
    >
      {status}
    </span>
  );
}

function DemoTag({ label = "Demo Data" }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-300">
      {label}
    </span>
  );
}

const CATEGORY_LABELS = {
  road: "Road",
  water: "Water",
  school: "School",
  health: "Health"
};

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Demo State
  const [projects] = useState(INITIAL_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState(
    INITIAL_PROJECTS[0].id
  );
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [grievances, setGrievances] = useState(INITIAL_GRIEVANCES);
  const [verificationRequests, setVerificationRequests] = useState(
    INITIAL_VERIFICATION_REQUESTS
  );

  // Resident Verification active demo profile state (defaults to Aarav Verma)
  const currentCitizen = verificationRequests[0];

  // Filter states for Projects Page
  const [projectCategoryFilter, setProjectCategoryFilter] = useState("all");
  const [projectStatusFilter, setProjectStatusFilter] = useState("all");
  const [projectSearch, setProjectSearch] = useState("");

  // Appointment Form State
  const [aptForm, setAptForm] = useState({
    name: "",
    phone: "",
    booth: BOOTH_OPTIONS[0],
    reason: "",
    preferredDate: "2026-12-10"
  });
  const [aptError, setAptError] = useState("");
  const [confirmedAppointment, setConfirmedAppointment] = useState(null);

  // Grievance Form State
  const [grvForm, setGrvForm] = useState({
    category: "Road & Drainage",
    ward: "Ward 4 — Station Area",
    description: "",
    photoPlaceholder: ""
  });
  const [grvError, setGrvError] = useState("");
  const [submittedGrievance, setSubmittedGrievance] = useState(null);

  // Verification Form State
  const [verInputName, setVerInputName] = useState("");
  const [verInputBooth, setVerInputBooth] = useState(BOOTH_OPTIONS[1]);
  const [verSubmitNotice, setVerSubmitNotice] = useState("");

  // Staff Dashboard active tab
  const [staffTab, setStaffTab] = useState("appointments");

  const navigate = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProjectDetails = (projectId) => {
    setSelectedProjectId(projectId);
    navigate("project-details");
  };

  // Computed Stats
  const projectStats = useMemo(() => {
    const total = projects.length;
    const completed = projects.filter((p) => p.status === "completed").length;
    const inProgress = projects.filter(
      (p) => p.status === "in progress"
    ).length;
    const delayed = projects.filter((p) => p.status === "delayed").length;
    const planned = projects.filter((p) => p.status === "planned").length;
    return { total, completed, inProgress, delayed, planned };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchCat =
        projectCategoryFilter === "all" || p.category === projectCategoryFilter;
      const matchStatus =
        projectStatusFilter === "all" || p.status === projectStatusFilter;
      const q = projectSearch.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.ward.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q);
      return matchCat && matchStatus && matchSearch;
    });
  }, [projects, projectCategoryFilter, projectStatusFilter, projectSearch]);

  const selectedProject =
    projects.find((p) => p.id === selectedProjectId) || projects[0];

  const delayedProjects = useMemo(
    () => projects.filter((p) => p.status === "delayed"),
    [projects]
  );

  // Handlers
  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    setAptError("");
    if (
      !aptForm.name.trim() ||
      !aptForm.phone.trim() ||
      !aptForm.reason.trim() ||
      !aptForm.preferredDate
    ) {
      setAptError("Please fill in all required fields.");
      return;
    }

    const newApt = {
      id: `APT-DEMO-${Math.floor(200 + Math.random() * 799)}`,
      name: `${aptForm.name.trim()} (Demo)`,
      phone: aptForm.phone.trim(),
      booth: aptForm.booth,
      reason: aptForm.reason.trim(),
      preferredDate: aptForm.preferredDate,
      status: "Pending",
      createdAt: "01 Dec 2026"
    };

    setAppointments((prev) => [newApt, ...prev]);
    setConfirmedAppointment(newApt);
    setAptForm({
      name: "",
      phone: "",
      booth: BOOTH_OPTIONS[0],
      reason: "",
      preferredDate: "2026-12-10"
    });
  };

  const handleGrievanceSubmit = (e) => {
    e.preventDefault();
    setGrvError("");
    if (grvForm.description.trim().length < 10) {
      setGrvError(
        "Please provide a clear description (at least 10 characters)."
      );
      return;
    }

    const newGrv = {
      id: `GRV-DEMO-${Math.floor(300 + Math.random() * 699)}`,
      citizenName: currentCitizen.name,
      category: grvForm.category,
      ward: grvForm.ward,
      description: grvForm.description.trim(),
      photoLabel: grvForm.photoPlaceholder || null,
      status: "Pending",
      submittedDate: "01 Dec 2026",
      staffNote: "Received at Demo Grievance Desk; awaiting review."
    };

    setGrievances((prev) => [newGrv, ...prev]);
    setSubmittedGrievance(newGrv);
    setGrvForm({
      category: "Road & Drainage",
      ward: "Ward 4 — Station Area",
      description: "",
      photoPlaceholder: ""
    });
  };

  const handleAttachSamplePhoto = () => {
    setGrvForm((prev) => ({
      ...prev,
      photoPlaceholder: "civic_issue_photo_placeholder.jpg (Demo Preview)"
    }));
  };

  const handleFileInputMock = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setGrvForm((prev) => ({
        ...prev,
        photoPlaceholder: `${file.name} (Local Demo Placeholder)`
      }));
    }
  };

  // Staff Actions
  const updateAppointmentStatus = (id, status) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  };

  const updateGrievanceStatus = (id, status) => {
    setGrievances((prev) =>
      prev.map((g) =>
        g.id === id
          ? {
              ...g,
              status,
              staffNote: `Updated to "${status}" in Demo Staff Portal.`
            }
          : g
      )
    );
  };

  const updateVerificationStatus = (id, status) => {
    setVerificationRequests((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status } : v))
    );
  };

  const handleSubmitDemoVerification = (e) => {
    e.preventDefault();
    if (!verInputName.trim()) return;
    const newReq = {
      id: `VER-DEMO-${Math.floor(400 + Math.random() * 599)}`,
      name: `${verInputName.trim()} (Demo)`,
      ward: "Ward 4 — Station Area",
      booth: verInputBooth,
      sampleDoc: "Self-Declared Demo Placeholder (No real ID)",
      submittedDate: "01 Dec 2026",
      status: "Verification Pending"
    };
    setVerificationRequests((prev) => [newReq, ...prev]);
    setVerInputName("");
    setVerSubmitNotice(
      `Demo request ${newReq.id} created with "Verification Pending" status. You can review or approve it in the Staff Dashboard.`
    );
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "appointment", label: "Book Appointment" },
    { id: "grievance", label: "Grievance" },
    { id: "verification", label: "Verification" },
    { id: "constituent-dashboard", label: "My Dashboard" },
    { id: "staff-dashboard", label: "Staff Portal" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Persistent Demo Notice Bar */}
      <div className="bg-amber-50 border-b border-amber-300 text-amber-950 px-4 py-2 text-center text-xs sm:text-sm font-medium">
        <strong>DEMO PROTOTYPE:</strong> Fictional data for{" "}
        <span className="underline font-semibold">Demo Nagar Constituency</span>{" "}
        only. No real Voter ID, OTP, government database, or payment system is
        connected.
      </div>

      {/* Dark-Blue Trustworthy Civic Navigation */}
      <header className="bg-[#0B2545] text-white sticky top-0 z-40 shadow-md">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigate("home")}
              className="flex items-center gap-3 text-left focus:outline-none"
            >
              <div className="w-10 h-10 rounded-lg bg-white text-[#0B2545] flex items-center justify-center font-extrabold text-lg shadow-sm shrink-0">
                CC
              </div>
              <div>
                <div className="font-bold text-base sm:text-lg leading-tight">
                  Constituency Connect
                </div>
                <div className="text-xs text-blue-200 leading-tight">
                  Demo Nagar Constituency • Demo Portal
                </div>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive =
                  activePage === item.id ||
                  (activePage === "project-details" && item.id === "projects");
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`px-3 py-2 rounded-md text-sm font-semibold transition min-h-[40px] ${
                      isActive
                        ? "bg-blue-700 text-white"
                        : "text-blue-100 hover:bg-blue-900/70 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex items-center justify-center px-3 py-2 rounded-md border border-blue-700 bg-blue-900/60 text-sm font-semibold min-h-[44px]"
            >
              {mobileMenuOpen ? "Close ✕" : "Menu ☰"}
            </button>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <nav className="lg:hidden pb-4 pt-2 border-t border-blue-800 grid grid-cols-1 gap-1">
              {navItems.map((item) => {
                const isActive =
                  activePage === item.id ||
                  (activePage === "project-details" && item.id === "projects");
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-md text-base font-semibold min-h-[44px] ${
                      isActive
                        ? "bg-blue-700 text-white"
                        : "text-blue-100 hover:bg-blue-900"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:py-8">
        {/* ================= 1. PUBLIC HOMEPAGE ================= */}
        {activePage === "home" && (
          <div className="space-y-8">
            {/* Hero & MP/MLA Profile */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-[#13315C] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                    Public Representative Profile (Fictional Demo)
                  </span>
                  <h1 className="text-xl sm:text-2xl font-bold mt-0.5">
                    {CONSTITUENCY_INFO.name}
                  </h1>
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-900/80 border border-blue-400/40 text-xs font-semibold">
                  {CONSTITUENCY_INFO.code}
                </span>
              </div>

              <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                <div className="flex items-start gap-4 md:col-span-2">
                  {/* Avatar Emblem */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-blue-100 border-2 border-blue-300 text-[#0B2545] flex items-center justify-center font-extrabold text-2xl shrink-0">
                    KD
                  </div>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                        {CONSTITUENCY_INFO.representative.name}
                      </h2>
                      <DemoTag label="Fictional Profile" />
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-blue-800">
                      {CONSTITUENCY_INFO.representative.role} •{" "}
                      {CONSTITUENCY_INFO.representative.party}
                    </p>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                      {CONSTITUENCY_INFO.representative.bio}
                    </p>
                  </div>
                </div>

                {/* Contact & Quick Actions */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
                  <div className="text-sm space-y-1.5 text-slate-700">
                    <div>
                      <span className="font-bold text-slate-900">Office: </span>
                      {CONSTITUENCY_INFO.representative.officeAddress}
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">
                        Visiting Hours:{" "}
                      </span>
                      {CONSTITUENCY_INFO.representative.visitingHours}
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">
                        Helpline:{" "}
                      </span>
                      {CONSTITUENCY_INFO.representative.helpline}
                    </div>
                  </div>
                  <div className="pt-2 flex flex-col gap-2">
                    <button
                      onClick={() => navigate("appointment")}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#0B2545] hover:bg-blue-900 text-white font-semibold text-sm sm:text-base min-h-[44px] transition"
                    >
                      Book Appointment
                    </button>
                    <button
                      onClick={() => navigate("grievance")}
                      className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-slate-100 text-[#0B2545] border-2 border-[#0B2545] font-semibold text-sm sm:text-base min-h-[44px] transition"
                    >
                      Submit Civic Grievance
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Project Statistics */}
            <section>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Constituency Project Statistics
                  </h2>
                  <p className="text-sm text-slate-600">
                    Live summary of Demo Nagar public works (Demo Data)
                  </p>
                </div>
                <button
                  onClick={() => navigate("projects")}
                  className="text-sm font-bold text-blue-800 hover:underline min-h-[44px] px-2"
                >
                  View All Projects →
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm col-span-2 lg:col-span-1">
                  <div className="text-sm font-semibold text-slate-600">
                    Total Projects
                  </div>
                  <div className="text-3xl font-extrabold text-[#0B2545] mt-1">
                    {projectStats.total}
                  </div>
                  <div className="mt-2">
                    <DemoTag />
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border-l-4 border-l-emerald-600 border border-slate-200 shadow-sm">
                  <div className="text-sm font-semibold text-slate-600">
                    Completed
                  </div>
                  <div className="text-3xl font-extrabold text-emerald-800 mt-1">
                    {projectStats.completed}
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border-l-4 border-l-blue-600 border border-slate-200 shadow-sm">
                  <div className="text-sm font-semibold text-slate-600">
                    In Progress
                  </div>
                  <div className="text-3xl font-extrabold text-blue-800 mt-1">
                    {projectStats.inProgress}
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border-l-4 border-l-indigo-600 border border-slate-200 shadow-sm">
                  <div className="text-sm font-semibold text-slate-600">
                    Planned
                  </div>
                  <div className="text-3xl font-extrabold text-indigo-800 mt-1">
                    {projectStats.planned}
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border-l-4 border-l-red-600 border border-slate-200 shadow-sm">
                  <div className="text-sm font-semibold text-slate-600">
                    Delayed
                  </div>
                  <div className="text-3xl font-extrabold text-red-800 mt-1">
                    {projectStats.delayed}
                  </div>
                </div>
              </div>
            </section>

            {/* Fund Usage Summary + Public Notices */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Fund-Usage Summary */}
              <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Constituency Fund-Usage Summary
                    </h2>
                    <p className="text-sm text-slate-600">
                      {FUND_SUMMARY.fiscalYear}
                    </p>
                  </div>
                  <DemoTag label="Demo Financials" />
                </div>

                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <div className="text-xs font-semibold text-slate-600">
                      Allocated
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold text-slate-900">
                      ₹{FUND_SUMMARY.totalAllocatedLakhs}L
                    </div>
                  </div>
                  <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200">
                    <div className="text-xs font-semibold text-emerald-800">
                      Utilized (73%)
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold text-emerald-900">
                      ₹{FUND_SUMMARY.utilizedLakhs}L
                    </div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                    <div className="text-xs font-semibold text-blue-800">
                      Committed/Bal
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold text-blue-900">
                      ₹
                      {FUND_SUMMARY.inProgressCommittedLakhs +
                        FUND_SUMMARY.remainingLakhs}
                      L
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-5">
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Overall Fund Utilization (Demo)</span>
                    <span>
                      {Math.round(
                        (FUND_SUMMARY.utilizedLakhs /
                          FUND_SUMMARY.totalAllocatedLakhs) *
                          100
                      )}
                      % Utilized
                    </span>
                  </div>
                  <div className="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden flex">
                    <div
                      className="bg-emerald-600 h-full"
                      style={{
                        width: `${
                          (FUND_SUMMARY.utilizedLakhs /
                            FUND_SUMMARY.totalAllocatedLakhs) *
                          100
                        }%`
                      }}
                    />
                    <div
                      className="bg-blue-500 h-full"
                      style={{
                        width: `${
                          (FUND_SUMMARY.inProgressCommittedLakhs /
                            FUND_SUMMARY.totalAllocatedLakhs) *
                          100
                        }%`
                      }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-2">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
                      Utilized
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
                      Committed to Active Works
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
                      Unspent Balance
                    </span>
                  </div>
                </div>

                {/* Sector Breakdown */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
                    Sector-Wise Utilization (₹ Lakhs — Demo)
                  </h3>
                  {FUND_SUMMARY.sectors.map((sec) => {
                    const pct = Math.round(
                      (sec.utilizedLakhs / sec.allocatedLakhs) * 100
                    );
                    return (
                      <div key={sec.name}>
                        <div className="flex justify-between text-sm font-medium text-slate-800 mb-1">
                          <span>{sec.name}</span>
                          <span>
                            ₹{sec.utilizedLakhs}L / ₹{sec.allocatedLakhs}L ({pct}
                            %)
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="bg-[#0B2545] h-full rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Public Notices */}
              <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Public Notices & Advisories
                    </h2>
                    <p className="text-sm text-slate-600">
                      Latest civic updates for Demo Nagar
                    </p>
                  </div>
                  <DemoTag label="Demo Notices" />
                </div>

                <div className="divide-y divide-slate-200">
                  {PUBLIC_NOTICES.map((notice) => (
                    <article key={notice.id} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded bg-blue-50 text-blue-900 border border-blue-200 text-xs font-bold">
                          {notice.category}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {notice.date}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">
                        {notice.title}
                      </h3>
                      <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                        {notice.summary}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* ================= 2. PROJECTS PAGE ================= */}
        {activePage === "projects" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Constituency Development Projects
                </h1>
                <p className="text-slate-600 text-sm sm:text-base">
                  Track road, water, school, and health works across Demo Nagar
                  Constituency (Fictional Demo Data).
                </p>
              </div>
              <DemoTag label="Demo Project Registry" />
            </div>

            {/* Filters */}
            <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Search Project or Ward
                  </label>
                  <input
                    type="text"
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="e.g., Station Road, Ward 7, Jal Board..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Sector Category
                  </label>
                  <select
                    value={projectCategoryFilter}
                    onChange={(e) => setProjectCategoryFilter(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    <option value="all">All Categories</option>
                    <option value="road">Road</option>
                    <option value="water">Water</option>
                    <option value="school">School</option>
                    <option value="health">Health</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Project Status
                  </label>
                  <select
                    value={projectStatusFilter}
                    onChange={(e) => setProjectStatusFilter(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    <option value="all">All Statuses</option>
                    <option value="planned">Planned</option>
                    <option value="in progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="delayed">Delayed</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Project Cards */}
            {filteredProjects.length === 0 ? (
              <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-600">
                No demo projects match your current filters.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredProjects.map((prj) => (
                  <div
                    key={prj.id}
                    className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between hover:border-blue-400 transition"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold uppercase">
                          {CATEGORY_LABELS[prj.category]}
                        </span>
                        <StatusBadge status={prj.status} />
                      </div>

                      <h2 className="text-lg font-bold text-slate-900 leading-snug">
                        {prj.title}
                      </h2>
                      <p className="text-sm font-semibold text-blue-800 mt-1">
                        {prj.ward} • {prj.id}
                      </p>
                      <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                        {prj.description}
                      </p>

                      <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-slate-500 block text-xs">
                            Budget
                          </span>
                          <span className="font-bold text-slate-900">
                            {prj.budget}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-xs">
                            Expected Completion
                          </span>
                          <span className="font-bold text-slate-900">
                            {prj.expectedCompletion}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-slate-600">
                        Progress: {prj.completionPercent}%
                      </span>
                      <button
                        onClick={() => openProjectDetails(prj.id)}
                        className="px-4 py-2 rounded-lg bg-[#0B2545] hover:bg-blue-900 text-white text-sm font-semibold min-h-[44px] transition"
                      >
                        View Details →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= 3. PROJECT DETAILS PAGE ================= */}
        {activePage === "project-details" && selectedProject && (
          <div className="space-y-6">
            <button
              onClick={() => navigate("projects")}
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-900 bg-white border border-slate-300 px-4 py-2 rounded-lg hover:bg-slate-100 min-h-[44px]"
            >
              ← Back to All Projects
            </button>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold uppercase">
                      {CATEGORY_LABELS[selectedProject.category]}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      {selectedProject.id}
                    </span>
                    <DemoTag />
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {selectedProject.title}
                  </h1>
                  <p className="text-base font-semibold text-blue-800">
                    {selectedProject.ward}
                  </p>
                </div>
                <StatusBadge status={selectedProject.status} />
              </div>

              <p className="text-slate-700 text-base leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-500">
                    Sanctioned Budget
                  </div>
                  <div className="text-lg font-bold text-slate-900 mt-1">
                    {selectedProject.budget}
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-500">
                    Start Date
                  </div>
                  <div className="text-lg font-bold text-slate-900 mt-1">
                    {selectedProject.startDate}
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-500">
                    Expected Completion
                  </div>
                  <div className="text-lg font-bold text-slate-900 mt-1">
                    {selectedProject.expectedCompletion}
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-500">
                    Implementing Department
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-1">
                    {selectedProject.department}
                  </div>
                </div>
              </div>

              {/* Overall Progress Bar */}
              <div>
                <div className="flex justify-between text-sm font-bold text-slate-800 mb-1.5">
                  <span>Physical Completion Progress (Demo)</span>
                  <span>{selectedProject.completionPercent}%</span>
                </div>
                <div className="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      selectedProject.status === "delayed"
                        ? "bg-red-600"
                        : selectedProject.status === "completed"
                        ? "bg-emerald-600"
                        : "bg-blue-700"
                    }`}
                    style={{ width: `${selectedProject.completionPercent}%` }}
                  />
                </div>
              </div>

              {/* Progress Updates Timeline */}
              <div className="pt-4 border-t border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  Progress Updates & Field Remarks (Demo Log)
                </h2>
                <div className="space-y-4">
                  {selectedProject.updates.map((upd, idx) => (
                    <div
                      key={idx}
                      className="relative pl-6 border-l-2 border-blue-700 pb-1"
                    >
                      <div className="w-3 h-3 rounded-full bg-blue-700 absolute -left-[7px] top-1.5" />
                      <div className="text-xs font-bold text-blue-900">
                        {upd.date} • {upd.author}
                      </div>
                      <p className="text-sm sm:text-base text-slate-800 mt-1">
                        {upd.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= 4. APPOINTMENT-BOOKING FORM ================= */}
        {activePage === "appointment" && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Book Constituency Appointment
                </h1>
                <p className="text-slate-600 text-sm sm:text-base">
                  Schedule a public meeting at Jan Seva Kendra, Demo Nagar.
                </p>
              </div>
              <DemoTag label="No Real OTP / SMS" />
            </div>

            {confirmedAppointment ? (
              <div className="bg-white rounded-xl border-2 border-emerald-500 shadow-sm p-6 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl font-bold shrink-0">
                    ✓
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-emerald-800">
                      Demo Appointment Confirmed
                    </span>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      Request Submitted Successfully
                    </h2>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-sm space-y-2">
                  <div>
                    <strong>Reference ID:</strong> {confirmedAppointment.id}
                  </div>
                  <div>
                    <strong>Visitor Name:</strong> {confirmedAppointment.name}
                  </div>
                  <div>
                    <strong>Phone (Demo):</strong> {confirmedAppointment.phone}
                  </div>
                  <div>
                    <strong>Booth Number:</strong> {confirmedAppointment.booth}
                  </div>
                  <div>
                    <strong>Preferred Date:</strong>{" "}
                    {confirmedAppointment.preferredDate}
                  </div>
                  <div>
                    <strong>Reason:</strong> {confirmedAppointment.reason}
                  </div>
                  <div>
                    <strong>Status:</strong>{" "}
                    <StatusBadge status={confirmedAppointment.status} />
                  </div>
                </div>

                <p className="text-xs text-slate-600">
                  Note: This is a frontend prototype confirmation. No real SMS
                  or government scheduling occurs.
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => navigate("constituent-dashboard")}
                    className="px-5 py-2.5 rounded-lg bg-[#0B2545] hover:bg-blue-900 text-white font-semibold text-sm sm:text-base min-h-[44px]"
                  >
                    View in My Dashboard
                  </button>
                  <button
                    onClick={() => setConfirmedAppointment(null)}
                    className="px-5 py-2.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 font-semibold text-sm sm:text-base min-h-[44px]"
                  >
                    Book Another Appointment
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleAppointmentSubmit}
                className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5"
              >
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-900">
                  <strong>Demo Notice:</strong> Enter sample details below. Do
                  not enter sensitive personal information.
                </div>

                {aptError && (
                  <div className="bg-red-50 border border-red-300 text-red-900 p-3 rounded-lg text-sm font-semibold">
                    {aptError}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={aptForm.name}
                    onChange={(e) =>
                      setAptForm({ ...aptForm, name: e.target.value })
                    }
                    placeholder="e.g., Priya Sharma"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">
                      Phone Number (Demo Only) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={aptForm.phone}
                      onChange={(e) =>
                        setAptForm({ ...aptForm, phone: e.target.value })
                      }
                      placeholder="e.g., 98000 00000"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={aptForm.preferredDate}
                      onChange={(e) =>
                        setAptForm({ ...aptForm, preferredDate: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Booth Number *
                  </label>
                  <select
                    value={aptForm.booth}
                    onChange={(e) =>
                      setAptForm({ ...aptForm, booth: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    {BOOTH_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Reason for Meeting *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={aptForm.reason}
                    onChange={(e) =>
                      setAptForm({ ...aptForm, reason: e.target.value })
                    }
                    placeholder="Briefly describe the civic issue, public work suggestion, or assistance needed..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-lg bg-[#0B2545] hover:bg-blue-900 text-white font-bold text-base min-h-[48px] transition"
                >
                  Submit Demo Appointment Request
                </button>
              </form>
            )}
          </div>
        )}

        {/* ================= 5. GRIEVANCE FORM ================= */}
        {activePage === "grievance" && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Submit a Civic Grievance
                </h1>
                <p className="text-slate-600 text-sm sm:text-base">
                  Report local infrastructure or service issues in Demo Nagar.
                </p>
              </div>
              <DemoTag label="Demo Grievance Form" />
            </div>

            {submittedGrievance && (
              <div className="bg-emerald-50 border-2 border-emerald-400 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h2 className="text-lg font-extrabold text-emerald-950">
                    ✓ Grievance Logged ({submittedGrievance.id})
                  </h2>
                  <StatusBadge status={submittedGrievance.status} />
                </div>
                <p className="text-sm text-emerald-900">
                  Category: <strong>{submittedGrievance.category}</strong> •{" "}
                  {submittedGrievance.ward}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    onClick={() => navigate("constituent-dashboard")}
                    className="px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold min-h-[44px]"
                  >
                    Track in My Dashboard
                  </button>
                  <button
                    onClick={() => setSubmittedGrievance(null)}
                    className="px-4 py-2 rounded-lg bg-white border border-emerald-400 text-emerald-900 text-sm font-semibold min-h-[44px]"
                  >
                    Dismiss Notice
                  </button>
                </div>
              </div>
            )}

            <form
              onSubmit={handleGrievanceSubmit}
              className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5"
            >
              {grvError && (
                <div className="bg-red-50 border border-red-300 text-red-900 p-3 rounded-lg text-sm font-semibold">
                  {grvError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Grievance Category *
                  </label>
                  <select
                    value={grvForm.category}
                    onChange={(e) =>
                      setGrvForm({ ...grvForm, category: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    <option>Road & Drainage</option>
                    <option>Water Supply</option>
                    <option>School Infrastructure</option>
                    <option>Health Center</option>
                    <option>Streetlights & Safety</option>
                    <option>Sanitation & Waste</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Ward / Locality (Demo)
                  </label>
                  <select
                    value={grvForm.ward}
                    onChange={(e) =>
                      setGrvForm({ ...grvForm, ward: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    <option>Ward 2 — Nehru Colony</option>
                    <option>Ward 3 — Lakeview</option>
                    <option>Ward 4 — Station Area</option>
                    <option>Ward 7 — Shanti Vihar</option>
                    <option>Ward 11 — East Demo Nagar</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-1.5">
                  Description of Issue *
                </label>
                <textarea
                  rows={4}
                  required
                  value={grvForm.description}
                  onChange={(e) =>
                    setGrvForm({ ...grvForm, description: e.target.value })
                  }
                  placeholder="Describe the location, landmark, and problem details..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              {/* Optional Photo Placeholder */}
              <div className="bg-slate-50 border border-dashed border-slate-300 rounded-lg p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Optional Photo Placeholder (Demo Only)
                    </div>
                    <p className="text-xs text-slate-600">
                      No file is uploaded to any server. Attach a sample
                      placeholder or pick a local filename preview.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 items-center">
                  <button
                    type="button"
                    onClick={handleAttachSamplePhoto}
                    className="px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-sm font-semibold text-slate-800 min-h-[44px]"
                  >
                    + Use Sample Photo Placeholder
                  </button>
                  <label className="px-3.5 py-2 rounded-lg bg-blue-50 border border-blue-300 hover:bg-blue-100 text-sm font-semibold text-blue-900 cursor-pointer min-h-[44px] inline-flex items-center">
                    Choose Local File (Preview Only)
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileInputMock}
                      className="hidden"
                    />
                  </label>
                </div>

                {grvForm.photoPlaceholder && (
                  <div className="flex items-center justify-between bg-white border border-slate-300 rounded-md px-3 py-2 text-sm">
                    <span className="font-medium text-slate-800 truncate">
                      🖼 {grvForm.photoPlaceholder}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setGrvForm({ ...grvForm, photoPlaceholder: "" })
                      }
                      className="text-xs font-bold text-red-700 hover:underline ml-3"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 rounded-lg bg-[#0B2545] hover:bg-blue-900 text-white font-bold text-base min-h-[48px] transition"
              >
                Submit Demo Grievance
              </button>
            </form>
          </div>
        )}

        {/* ================= 6. RESIDENT VERIFICATION PAGE ================= */}
        {activePage === "verification" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Resident Verification Status (Demo Only)
                </h1>
                <p className="text-slate-600 text-sm sm:text-base">
                  Sample verification states for Demo Nagar Constituency. No
                  real Voter ID (EPIC), Aadhaar, or government database check is
                  performed.
                </p>
              </div>
              <DemoTag label="Simulated States Only" />
            </div>

            {/* Side-by-side Sample States */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Sample State: Verification Pending */}
              <div className="bg-white rounded-xl border-2 border-amber-300 shadow-sm p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Sample State A
                  </span>
                  <StatusBadge status="Verification Pending" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Meera Nair (Demo Resident)
                  </h2>
                  <p className="text-sm text-slate-700 mt-1">
                    Ward 11 — East Demo Nagar • Booth 103
                  </p>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 text-sm text-amber-950">
                  Your demo residency request is queued for constituency desk
                  review. Typical demo review turnaround is 2–3 working days.
                </div>
                <div className="text-xs text-slate-500">
                  Demo Proof Placeholder: Utility Bill Sample (No real document)
                </div>
              </div>

              {/* Sample State: Verified */}
              <div className="bg-white rounded-xl border-2 border-emerald-400 shadow-sm p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Sample State B
                  </span>
                  <StatusBadge status="Verified" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {currentCitizen.name}
                  </h2>
                  <p className="text-sm text-slate-700 mt-1">
                    {currentCitizen.ward} • {currentCitizen.booth}
                  </p>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3.5 text-sm text-emerald-950">
                  Verified Demo Nagar resident badge active. Enables faster
                  appointment check-in and ward-level grievance routing in this
                  prototype.
                </div>
                <div className="text-xs text-slate-500">
                  Demo Profile ID: {currentCitizen.id}
                </div>
              </div>
            </div>

            {/* Interactive Demo Request Box */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                Try Demo Verification Request
              </h2>
              <p className="text-sm text-slate-600">
                Create a fictional <strong>“Verification Pending”</strong>{" "}
                entry and toggle it to <strong>“Verified”</strong> inside the
                Staff Portal.
              </p>

              {verSubmitNotice && (
                <div className="bg-blue-50 border border-blue-200 text-blue-900 p-3 rounded-lg text-sm font-medium flex flex-wrap items-center justify-between gap-2">
                  <span>{verSubmitNotice}</span>
                  <button
                    onClick={() => navigate("staff-dashboard")}
                    className="underline font-bold"
                  >
                    Open Staff Portal →
                  </button>
                </div>
              )}

              <form
                onSubmit={handleSubmitDemoVerification}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
              >
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1">
                    Demo Resident Name
                  </label>
                  <input
                    type="text"
                    required
                    value={verInputName}
                    onChange={(e) => setVerInputName(e.target.value)}
                    placeholder="e.g., Kiran Patel"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1">
                    Demo Booth
                  </label>
                  <select
                    value={verInputBooth}
                    onChange={(e) => setVerInputBooth(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base bg-white"
                  >
                    {BOOTH_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#0B2545] hover:bg-blue-900 text-white font-bold text-base min-h-[44px]"
                >
                  Request Demo Verification
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ================= 7. CONSTITUENT DASHBOARD ================= */}
        {activePage === "constituent-dashboard" && (
          <div className="space-y-6">
            {/* Citizen Profile Header */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Constituent Dashboard (Demo Citizen View)
                  </span>
                  <DemoTag />
                </div>
                <h1 className="text-2xl font-bold text-slate-900 mt-1">
                  {currentCitizen.name}
                </h1>
                <p className="text-sm text-slate-600">
                  {currentCitizen.ward} • {currentCitizen.booth}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={currentCitizen.status} />
                <button
                  onClick={() => navigate("verification")}
                  className="text-sm font-bold text-blue-800 hover:underline min-h-[44px]"
                >
                  Verification Details →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sample & Submitted Appointments */}
              <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">
                    My Appointments ({appointments.length})
                  </h2>
                  <button
                    onClick={() => navigate("appointment")}
                    className="text-sm font-bold text-blue-800 hover:underline min-h-[44px]"
                  >
                    + Book New
                  </button>
                </div>

                <div className="space-y-3">
                  {appointments.map((apt) => (
                    <div
                      key={apt.id}
                      className="p-4 rounded-lg border border-slate-200 bg-slate-50 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-500">
                          {apt.id} • Preferred: {apt.preferredDate}
                        </span>
                        <StatusBadge status={apt.status} />
                      </div>
                      <div className="font-bold text-slate-900 text-base">
                        {apt.reason}
                      </div>
                      <div className="text-xs text-slate-600">
                        {apt.name} • {apt.booth}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Sample & Submitted Grievances */}
              <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">
                    My Grievances ({grievances.length})
                  </h2>
                  <button
                    onClick={() => navigate("grievance")}
                    className="text-sm font-bold text-blue-800 hover:underline min-h-[44px]"
                  >
                    + Submit Issue
                  </button>
                </div>

                <div className="space-y-3">
                  {grievances.map((grv) => (
                    <div
                      key={grv.id}
                      className="p-4 rounded-lg border border-slate-200 bg-slate-50 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-500">
                          {grv.id} • {grv.submittedDate}
                        </span>
                        <StatusBadge status={grv.status} />
                      </div>
                      <div className="font-bold text-slate-900 text-base">
                        {grv.category} — {grv.ward}
                      </div>
                      <p className="text-sm text-slate-700">
                        {grv.description}
                      </p>
                      {grv.photoLabel && (
                        <div className="text-xs font-semibold text-blue-800">
                          🖼 Attachment: {grv.photoLabel}
                        </div>
                      )}
                      <div className="text-xs text-slate-600 pt-1 border-t border-slate-200">
                        <strong>Office Remark (Demo):</strong> {grv.staffNote}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* ================= 8. STAFF / ADMIN DASHBOARD ================= */}
        {activePage === "staff-dashboard" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Staff & Constituency Office Dashboard
                </h1>
                <p className="text-slate-600 text-sm sm:text-base">
                  Manage pending appointments, grievances, verification
                  requests, and delayed projects (Demo Mode — No Real Login).
                </p>
              </div>
              <DemoTag label="Demo Staff View" />
            </div>

            {/* Staff KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                onClick={() => setStaffTab("appointments")}
                className={`text-left p-4 rounded-xl border shadow-sm transition ${
                  staffTab === "appointments"
                    ? "bg-[#0B2545] text-white border-[#0B2545]"
                    : "bg-white text-slate-900 border-slate-200 hover:border-blue-400"
                }`}
              >
                <div className="text-xs font-bold uppercase opacity-80">
                  Pending Appointments
                </div>
                <div className="text-2xl font-extrabold mt-1">
                  {appointments.filter((a) => a.status === "Pending").length}
                </div>
              </button>

              <button
                onClick={() => setStaffTab("grievances")}
                className={`text-left p-4 rounded-xl border shadow-sm transition ${
                  staffTab === "grievances"
                    ? "bg-[#0B2545] text-white border-[#0B2545]"
                    : "bg-white text-slate-900 border-slate-200 hover:border-blue-400"
                }`}
              >
                <div className="text-xs font-bold uppercase opacity-80">
                  Active Grievances
                </div>
                <div className="text-2xl font-extrabold mt-1">
                  {grievances.filter((g) => g.status !== "Resolved").length}
                </div>
              </button>

              <button
                onClick={() => setStaffTab("verifications")}
                className={`text-left p-4 rounded-xl border shadow-sm transition ${
                  staffTab === "verifications"
                    ? "bg-[#0B2545] text-white border-[#0B2545]"
                    : "bg-white text-slate-900 border-slate-200 hover:border-blue-400"
                }`}
              >
                <div className="text-xs font-bold uppercase opacity-80">
                  Verification Requests
                </div>
                <div className="text-2xl font-extrabold mt-1">
                  {
                    verificationRequests.filter(
                      (v) => v.status === "Verification Pending"
                    ).length
                  }
                </div>
              </button>

              <button
                onClick={() => setStaffTab("delayed")}
                className={`text-left p-4 rounded-xl border shadow-sm transition ${
                  staffTab === "delayed"
                    ? "bg-[#0B2545] text-white border-[#0B2545]"
                    : "bg-white text-slate-900 border-slate-200 hover:border-blue-400"
                }`}
              >
                <div className="text-xs font-bold uppercase opacity-80">
                  Delayed Projects
                </div>
                <div className="text-2xl font-extrabold mt-1">
                  {delayedProjects.length}
                </div>
              </button>
            </div>

            {/* Tab 1: Pending Appointments */}
            {staffTab === "appointments" && (
              <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Appointment Requests Queue (Demo)
                </h2>
                <div className="space-y-3">
                  {appointments.map((apt) => (
                    <div
                      key={apt.id}
                      className="p-4 rounded-lg border border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-900">
                            {apt.name}
                          </span>
                          <span className="text-xs text-slate-500">
                            ({apt.id})
                          </span>
                          <StatusBadge status={apt.status} />
                        </div>
                        <p className="text-sm text-slate-800 font-medium">
                          {apt.reason}
                        </p>
                        <p className="text-xs text-slate-600">
                          Date: {apt.preferredDate} • Phone (Demo): {apt.phone}{" "}
                          • {apt.booth}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 shrink-0">
                        <button
                          onClick={() =>
                            updateAppointmentStatus(apt.id, "Confirmed")
                          }
                          className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold min-h-[44px]"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() =>
                            updateAppointmentStatus(apt.id, "Pending")
                          }
                          className="px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold min-h-[44px]"
                        >
                          Mark Pending
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Tab 2: Grievances */}
            {staffTab === "grievances" && (
              <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Citizen Grievances (Demo)
                </h2>
                <div className="space-y-3">
                  {grievances.map((grv) => (
                    <div
                      key={grv.id}
                      className="p-4 rounded-lg border border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-900">
                            {grv.category}
                          </span>
                          <span className="text-xs text-slate-500">
                            {grv.id} • {grv.ward}
                          </span>
                          <StatusBadge status={grv.status} />
                        </div>
                        <p className="text-sm text-slate-800">
                          {grv.description}
                        </p>
                        <p className="text-xs text-slate-600">
                          Reported by {grv.citizenName} on {grv.submittedDate}
                          {grv.photoLabel
                            ? ` • Photo: ${grv.photoLabel}`
                            : ""}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 shrink-0">
                        <button
                          onClick={() =>
                            updateGrievanceStatus(grv.id, "In Progress")
                          }
                          className="px-3 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold min-h-[44px]"
                        >
                          In Progress
                        </button>
                        <button
                          onClick={() =>
                            updateGrievanceStatus(grv.id, "Resolved")
                          }
                          className="px-3 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold min-h-[44px]"
                        >
                          Resolve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Tab 3: Verification Requests */}
            {staffTab === "verifications" && (
              <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Resident Verification Requests (Demo Only)
                </h2>
                <div className="space-y-3">
                  {verificationRequests.map((ver) => (
                    <div
                      key={ver.id}
                      className="p-4 rounded-lg border border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-900">
                            {ver.name}
                          </span>
                          <span className="text-xs text-slate-500">
                            {ver.id}
                          </span>
                          <StatusBadge status={ver.status} />
                        </div>
                        <p className="text-sm text-slate-700">
                          {ver.ward} • {ver.booth}
                        </p>
                        <p className="text-xs text-slate-600">
                          Demo Proof: {ver.sampleDoc} • Submitted{" "}
                          {ver.submittedDate}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 shrink-0">
                        <button
                          onClick={() =>
                            updateVerificationStatus(ver.id, "Verified")
                          }
                          className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold min-h-[44px]"
                        >
                          Approve (Verified)
                        </button>
                        <button
                          onClick={() =>
                            updateVerificationStatus(
                              ver.id,
                              "Verification Pending"
                            )
                          }
                          className="px-3.5 py-2 rounded-lg bg-amber-100 border border-amber-300 hover:bg-amber-200 text-amber-950 text-xs sm:text-sm font-bold min-h-[44px]"
                        >
                          Set Pending
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Tab 4: Delayed Projects */}
            {staffTab === "delayed" && (
              <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Delayed Projects Watchlist (Demo)
                </h2>
                <div className="space-y-3">
                  {delayedProjects.map((prj) => (
                    <div
                      key={prj.id}
                      className="p-4 rounded-lg border border-red-200 bg-red-50/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-900">
                            {prj.title}
                          </span>
                          <StatusBadge status={prj.status} />
                        </div>
                        <p className="text-sm text-slate-700">
                          {prj.ward} • {prj.department}
                        </p>
                        <p className="text-xs text-red-900 font-semibold">
                          Expected: {prj.expectedCompletion} • Completion:{" "}
                          {prj.completionPercent}%
                        </p>
                      </div>
                      <button
                        onClick={() => openProjectDetails(prj.id)}
                        className="px-4 py-2 rounded-lg bg-[#0B2545] hover:bg-blue-900 text-white text-sm font-bold min-h-[44px] shrink-0"
                      >
                        Inspect Updates →
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#0B2545] text-blue-100 mt-12 py-6 px-4 text-sm">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <strong className="text-white">Constituency Connect</strong> —{" "}
            {CONSTITUENCY_INFO.name}
          </div>
          <div className="text-xs text-blue-200">
            Frontend Prototype • All profiles, budgets, notices, and statuses
            are fictional demo data.
          </div>
        </div>
      </footer>
    </div>
  );
}