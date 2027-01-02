import React, { useEffect, useRef, useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
  Outlet,
} from "react-router-dom";
import axios from "axios";

import {
  LayoutDashboard,
  Building2,
  BedDouble,
  Users,
  Wallet,
  Receipt,
  Wrench,
  UserRoundCog,
  ChartNoAxesCombined,
  Settings,
  CreditCard,
  Search,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  CalendarDays,
  ArrowUpRight,
  MoreHorizontal,
  LogOut,
  UserRound,
  ShieldCheck,
  Clock,
  Plus,
  Activity,
  Copy,
} from "lucide-react";

// ============================================
// API CONFIGURATION
// ============================================

const API_URL = "http://localhost:3000/api/auth/profile";

const GENERATE_CODE_URL =
  "http://localhost:3000/api/auth/generate-tenant-code";

const LOGOUT_URL = "http://localhost:3000/api/auth/logout";

// ============================================
// OWNER VERIFICATION STORAGE
// ============================================

const getVerificationStorageKey = (ownerId) =>
  `tenantVerification_${ownerId}`;

const getSavedVerificationCode = (ownerId) => {
  if (!ownerId) return null;

  const storageKey = getVerificationStorageKey(ownerId);

  try {
    const saved = sessionStorage.getItem(storageKey);

    if (!saved) return null;

    const parsed = JSON.parse(saved);

    if (
      !parsed.code ||
      !/^\d{6}$/.test(String(parsed.code)) ||
      !parsed.expiresAt ||
      !Number.isFinite(new Date(parsed.expiresAt).getTime()) ||
      new Date(parsed.expiresAt).getTime() <= Date.now()
    ) {
      sessionStorage.removeItem(storageKey);
      return null;
    }

    return parsed;
  } catch (error) {
    sessionStorage.removeItem(storageKey);
    return null;
  }
};

// ============================================
// SIDEBAR NAVIGATION
// Add future routes here.
// ============================================

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        path: "/owner/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },

  {
    title: "PROPERTY MANAGEMENT",
    items: [
      {
        name: "Properties",
        path: "/owner/properties/allproperties",
        icon: Building2,
      },
      {
        name: "Rooms & Beds",
        path: "/owner/properties/rooms",
        icon: BedDouble,
      },
      {
        name: "Tenants",
        path: "/owner/tenants",
        icon: Users,
      },
    ],
  },

  {
    title: "FINANCE",
    items: [
      {
        name: "Rent & Payments",
        path: "/owner/payments",
        icon: Wallet,
      },
      {
        name: "Expenses",
        path: "/owner/expenses",
        icon: Receipt,
      },
      {
        name: "Reports",
        path: "/owner/reports",
        icon: ChartNoAxesCombined,
      },
    ],
  },

  {
    title: "MANAGEMENT",
    items: [
      {
        name: "Complaints",
        path: "/owner/complaints",
        icon: Wrench,
      },
      {
        name: "Staff",
        path: "/owner/staff",
        icon: UserRoundCog,
      },
    ],
  },

  {
    title: "PREFERENCES",
    items: [
      {
        name: "Settings",
        path: "/owner/settings",
        icon: Settings,
      },
      {
        name: "Subscription",
        path: "/owner/subscription",
        icon: CreditCard,
      },
    ],
  },
];

// ============================================
// DASHBOARD STATISTICS
// ============================================

const statistics = [
  {
    title: "Total Properties",
    value: "04",
    change: "+2 this month",
    positive: true,
    icon: Building2,
    color: "cyan",
  },
  {
    title: "Total Tenants",
    value: "128",
    change: "+12 this month",
    positive: true,
    icon: Users,
    color: "purple",
  },
  {
    title: "Occupied Beds",
    value: "86%",
    change: "+5.2% this month",
    positive: true,
    icon: BedDouble,
    color: "green",
  },
  {
    title: "Pending Rent",
    value: "₹24,000",
    change: "8 payments pending",
    positive: false,
    icon: Wallet,
    color: "orange",
  },
];

// ============================================
// REVENUE DATA
// ============================================

const revenueData = [
  { month: "Jan", value: 45 },
  { month: "Feb", value: 60 },
  { month: "Mar", value: 48 },
  { month: "Apr", value: 75 },
  { month: "May", value: 65 },
  { month: "Jun", value: 85 },
  { month: "Jul", value: 70 },
  { month: "Aug", value: 95 },
  { month: "Sep", value: 78 },
  { month: "Oct", value: 88 },
  { month: "Nov", value: 72 },
  { month: "Dec", value: 100 },
];

// ============================================
// RECENT PAYMENTS
// ============================================

const payments = [
  {
    name: "Rahul Sharma",
    property: "Sunrise Boys PG",
    date: "Today, 10:42 AM",
    amount: "₹8,000",
    status: "Paid",
    initials: "RS",
  },
  {
    name: "Priya Patil",
    property: "Green Valley PG",
    date: "Today, 09:15 AM",
    amount: "₹7,500",
    status: "Pending",
    initials: "PP",
  },
  {
    name: "Amit Kumar",
    property: "Sunrise Boys PG",
    date: "Yesterday",
    amount: "₹9,000",
    status: "Paid",
    initials: "AK",
  },
  {
    name: "Sneha Joshi",
    property: "City Comfort PG",
    date: "Yesterday",
    amount: "₹8,500",
    status: "Overdue",
    initials: "SJ",
  },
];

// ============================================
// RECENT ACTIVITIES
// ============================================

const activities = [
  {
    title: "New tenant registered",
    description: "Rahul Sharma joined Sunrise Boys PG.",
    time: "10 minutes ago",
    icon: Users,
    color: "cyan",
  },
  {
    title: "Rent payment received",
    description: "₹8,000 received from Amit Kumar.",
    time: "1 hour ago",
    icon: IndianRupee,
    color: "green",
  },
  {
    title: "Maintenance request",
    description: "Room 204 reported a water leakage.",
    time: "3 hours ago",
    icon: Wrench,
    color: "orange",
  },
];

// ============================================
// STATISTIC COLORS
// ============================================

const colorStyles = {
  cyan: {
    icon: "bg-cyan-400/10 text-cyan-400",
    glow: "group-hover:border-cyan-400/40",
  },
  purple: {
    icon: "bg-purple-400/10 text-purple-400",
    glow: "group-hover:border-purple-400/40",
  },
  green: {
    icon: "bg-emerald-400/10 text-emerald-400",
    glow: "group-hover:border-emerald-400/40",
  },
  orange: {
    icon: "bg-orange-400/10 text-orange-400",
    glow: "group-hover:border-orange-400/40",
  },
};

// ============================================
// OWNER DASHBOARD COMPONENT
// ============================================

function OwnerDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const profileMenuRef = useRef(null);

  // ============================================
  // GLOBAL ROUTE DETECTION
  // ============================================

  const currentPath =
    location.pathname.replace(/\/+$/, "") || "/owner/dashboard";

  // Dashboard is the ONLY page that renders dashboard content.
  const isDashboardPage =
    currentPath === "/owner/dashboard" ||
    currentPath === "/owner";

  // Page title configuration.
  // Add future page titles here.
  const pageTitles = {
    "/owner": "Dashboard",
    "/owner/dashboard": "Dashboard",

    "/owner/properties": "Properties",
    "/owner/properties/add": "Add Property",
    "/owner/properties/rooms": "Rooms & Beds",

    "/owner/tenants": "Tenants",

    "/owner/payments": "Rent & Payments",
    "/owner/expenses": "Expenses",
    "/owner/reports": "Reports",

    "/owner/complaints": "Complaints",
    "/owner/staff": "Staff",

    "/owner/settings": "Settings",
    "/owner/subscription": "Subscription",

    "/owner/profile": "My Profile",
    "/owner/activity": "Activity",
  };

  const currentPageTitle =
    pageTitles[currentPath] || "Owner Management";

  // Find the current navigation section.
  const currentSection = navigation.find((section) =>
    section.items.some((item) => item.path === currentPath)
  );

  const currentSectionTitle =
    currentSection?.title || "OWNER CONSOLE";

  // ============================================
  // OWNER PROFILE STATES
  // ============================================

  const [owner, setOwner] = useState(null);

  const [profileLoading, setProfileLoading] = useState(true);

  const [profileError, setProfileError] = useState("");

  // ============================================
  // SIDEBAR AND PROFILE MENU STATES
  // ============================================

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // ============================================
  // VERIFICATION CODE STATES
  // ============================================

  const [verificationCode, setVerificationCode] = useState("");

  const [codeExpiresAt, setCodeExpiresAt] = useState(null);

  const [generatingCode, setGeneratingCode] = useState(false);

  const [codeError, setCodeError] = useState("");

  const [remainingSeconds, setRemainingSeconds] = useState(0);

  const [copied, setCopied] = useState(false);

  // ============================================
  // FETCH OWNER PROFILE
  // ============================================

  useEffect(() => {
    let isMounted = true;

    const fetchOwnerProfile = async () => {
      try {
        setProfileLoading(true);
        setProfileError("");

        setOwner(null);
        setVerificationCode("");
        setCodeExpiresAt(null);
        setRemainingSeconds(0);
        setCodeError("");
        setCopied(false);

        const response = await axios.get(API_URL, {
          withCredentials: true,
          timeout: 15000,
        });

        if (!isMounted) return;

        if (
          response.data?.success &&
          response.data?.owner?._id
        ) {
          const ownerData = response.data.owner;

          setOwner(ownerData);

          const savedVerification =
            getSavedVerificationCode(ownerData._id);

          if (savedVerification) {
            const expiryTime = new Date(
              savedVerification.expiresAt
            ).getTime();

            setVerificationCode(savedVerification.code);

            setCodeExpiresAt(savedVerification.expiresAt);

            setRemainingSeconds(
              Math.max(
                0,
                Math.ceil((expiryTime - Date.now()) / 1000)
              )
            );
          }
        } else {
          setProfileError(
            response.data?.message ||
              "Unable to load owner profile."
          );
        }
      } catch (error) {
        if (!isMounted) return;

        if (error.response?.status === 401) {
          navigate("/login", { replace: true });
          return;
        }

        if (error.response?.status === 403) {
          setProfileError(
            "You do not have permission to access this page."
          );
        } else {
          setProfileError(
            error.response?.data?.message ||
              "Unable to load your profile. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setProfileLoading(false);
        }
      }
    };

    fetchOwnerProfile();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  // ============================================
  // CLOSE PROFILE MENU
  // ============================================

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setProfileMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setProfileMenuOpen(false);
        setSidebarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  // ============================================
  // GENERATE TENANT VERIFICATION CODE
  // ============================================

  const handleGenerateCode = async () => {
    if (!owner?._id) {
      setCodeError("Owner profile is not available.");
      return;
    }

    try {
      setGeneratingCode(true);
      setCodeError("");
      setCopied(false);

      const response = await axios.post(
        GENERATE_CODE_URL,
        {},
        {
          withCredentials: true,
          timeout: 15000,
        }
      );

      if (response.data?.success) {
        const generatedCode = String(
          response.data.code || ""
        );

        const expiresAt = response.data.expiresAt;

        const expiryTime = new Date(expiresAt).getTime();

        if (
          !/^\d{6}$/.test(generatedCode) ||
          !expiresAt ||
          !Number.isFinite(expiryTime) ||
          expiryTime <= Date.now()
        ) {
          setCodeError(
            "The server did not return a valid verification code."
          );
          return;
        }

        const storageKey = getVerificationStorageKey(owner._id);

        sessionStorage.setItem(
          storageKey,
          JSON.stringify({
            code: generatedCode,
            expiresAt,
          })
        );

        setVerificationCode(generatedCode);
        setCodeExpiresAt(expiresAt);

        setRemainingSeconds(
          Math.max(
            0,
            Math.ceil((expiryTime - Date.now()) / 1000)
          )
        );
      } else {
        setCodeError(
          response.data?.message || "Code generation failed."
        );
      }
    } catch (error) {
      console.error(
        "Generate Code Error:",
        error.response?.data || error
      );

      setCodeError(
        error.response?.data?.message ||
          "Unable to generate verification code. Please try again."
      );

      if (error.response?.status === 401) {
        navigate("/login", { replace: true });
      }
    } finally {
      setGeneratingCode(false);
    }
  };

  // ============================================
  // VERIFICATION CODE COUNTDOWN
  // ============================================

  useEffect(() => {
    if (!codeExpiresAt || !owner?._id) return;

    const storageKey = getVerificationStorageKey(owner._id);

    const updateCountdown = () => {
      const expiryTime = new Date(codeExpiresAt).getTime();

      const remaining = Math.max(
        0,
        Math.ceil((expiryTime - Date.now()) / 1000)
      );

      setRemainingSeconds(remaining);

      if (remaining <= 0) {
        setVerificationCode("");
        setCopied(false);

        sessionStorage.removeItem(storageKey);
      }
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [codeExpiresAt, owner?._id]);

  // ============================================
  // COPY VERIFICATION CODE
  // ============================================

  const handleCopyCode = async () => {
    if (!verificationCode) return;

    try {
      await navigator.clipboard.writeText(verificationCode);

      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      setCodeError("Unable to copy the code.");
    }
  };

  // ============================================
  // LOGOUT
  // ============================================

  const handleLogout = async () => {
    try {
      await axios.post(
        LOGOUT_URL,
        {},
        {
          withCredentials: true,
        }
      );
    } catch (error) {
      // Redirect even if logout API fails.
    } finally {
      setVerificationCode("");
      setCodeExpiresAt(null);
      setRemainingSeconds(0);

      navigate("/login", { replace: true });
    }
  };

  // ============================================
  // OWNER DETAILS
  // ============================================

  const ownerName = owner?.fullName || "Owner";

  const ownerInitials = ownerName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  const propertyName = owner?.pgName || "Your PG Business";

  // ============================================
  // COMPONENT UI
  // ============================================

  return (
    <div className="min-h-screen bg-[#070B14] text-white">

      {/* ========================================
          BACKGROUND EFFECTS
      ======================================== */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/5 blur-[120px]" />

        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      {/* ========================================
          MOBILE OVERLAY
      ======================================== */}

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ========================================
          SIDEBAR
      ======================================== */}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-white/[0.07] bg-[#0B1120] transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        {/* Logo */}

        <div className="flex h-[82px] items-center justify-between border-b border-white/[0.07] px-6">

          <Link
            to="/owner/dashboard"
            className="flex items-center gap-3"
            onClick={() => setSidebarOpen(false)}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20">
              <Building2 size={23} className="text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide">
                PG<span className="text-cyan-400">Manager</span>
              </h1>

              <p className="text-[10px] tracking-[3px] text-slate-500">
                OWNER CONSOLE
              </p>
            </div>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-slate-400 hover:text-white lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}

        <div className="flex-1 overflow-y-auto px-4 py-6">

          {navigation.map((section) => (
            <div key={section.title} className="mb-7">

              <p className="mb-3 px-3 text-[10px] font-bold tracking-[2px] text-slate-600">
                {section.title}
              </p>

              <div className="space-y-1">

                {section.items.map((item) => {
                  const Icon = item.icon;

                  const active =
                    currentPath === item.path ||
                    (item.path === "/owner/properties" &&
                      currentPath === "/owner/properties/add");

                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all ${
                        active
                          ? "border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.05)]"
                          : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <Icon
                        size={18}
                        className={
                          active
                            ? "text-cyan-400"
                            : "text-slate-500 group-hover:text-cyan-400"
                        }
                      />

                      <span className="font-medium">
                        {item.name}
                      </span>

                      {active && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                      )}
                    </Link>
                  );
                })}

              </div>
            </div>
          ))}

        </div>

        {/* Sidebar Owner Profile */}

        <div className="border-t border-white/[0.07] p-4">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 font-bold text-cyan-300">
              {profileLoading ? "..." : ownerInitials || "O"}
            </div>

            <div className="min-w-0 flex-1">

              <p className="truncate text-sm font-semibold text-white">
                {profileLoading
                  ? "Loading profile..."
                  : ownerName}
              </p>

              <p className="truncate text-xs text-slate-500">
                {owner?.mobile || "Owner Account"}
              </p>

            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              className="text-slate-500 transition hover:text-red-400"
            >
              <LogOut size={17} />
            </button>

          </div>
        </div>

      </aside>

      {/* ========================================
          MAIN CONTENT
      ======================================== */}

      <main className="relative min-h-screen lg:ml-[270px]">

        {/* ======================================
            TOPBAR
        ====================================== */}

        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-white/[0.07] bg-[#070B14]/90 px-4 backdrop-blur-xl sm:px-7 lg:px-9">

          <div className="flex items-center gap-3">

            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden"
            >
              <Menu size={20} />
            </button>

            <div>

              <p className="text-xs text-slate-500">
                OWNER CONSOLE / {currentSectionTitle}
              </p>

              <h2 className="text-lg font-bold tracking-wide sm:text-xl">
                {currentPageTitle}
              </h2>

            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">

            {/* Search */}

            <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 md:flex">

              <Search size={16} className="text-slate-500" />

              <input
                type="text"
                placeholder="Search anything..."
                className="w-36 bg-transparent text-xs text-white outline-none placeholder:text-slate-600"
              />

              <span className="rounded border border-white/10 px-1.5 py-0.5 text-[9px] text-slate-500">
                /
              </span>

            </div>

            {/* Owner Profile Dropdown */}

            <div className="relative" ref={profileMenuRef}>

              <button
                onClick={() =>
                  setProfileMenuOpen(!profileMenuOpen)
                }
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-1.5 pr-2 transition hover:border-cyan-400/30"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 text-xs font-bold">
                  {profileLoading ? "..." : ownerInitials || "O"}
                </div>

                <ChevronDown
                  size={15}
                  className={`text-slate-500 transition-transform ${
                    profileMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-xl border border-white/10 bg-[#111A2B] shadow-2xl shadow-black/40">

                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">

                    <p className="text-xs font-semibold tracking-wide text-slate-300">
                      OWNER ACCOUNT
                    </p>

                    <button
                      onClick={() => setProfileMenuOpen(false)}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-400/10 hover:text-red-400"
                      title="Close"
                    >
                      <X size={17} />
                    </button>

                  </div>

                  <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-sm font-bold">
                      {ownerInitials || "O"}
                    </div>

                    <div className="min-w-0">

                      <p className="truncate text-sm font-semibold text-white">
                        {ownerName}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {owner?.mobile || "Mobile number unavailable"}
                      </p>

                    </div>
                  </div>

                  <div className="p-2">

                    <Link
                      to="/owner/profile"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-300 transition hover:bg-cyan-400/10 hover:text-cyan-300"
                    >
                      <UserRound size={17} />
                      My Profile
                    </Link>

                    <Link
                      to="/owner/settings"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-300 transition hover:bg-cyan-400/10 hover:text-cyan-300"
                    >
                      <Settings size={17} />
                      Settings
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-400 transition hover:bg-red-400/10"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>

                  </div>

                  <div className="border-t border-white/10 p-2">

                    <button
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
                    >
                      <X size={14} />
                      Close Menu
                    </button>

                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* ======================================
            PAGE CONTENT
            IMPORTANT NAVIGATION FIX
        ====================================== */}

        <div className="mx-auto max-w-[1600px] px-4 py-7 sm:px-7 lg:px-9">

          {isDashboardPage ? (

            // ==================================
            // DASHBOARD HOME
            // ==================================

            <>

              {/* Welcome Section */}

              <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                <div>

                  <div className="mb-2 flex items-center gap-2">

                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />

                    <span className="text-[10px] font-bold tracking-[2px] text-emerald-400">
                      SYSTEM OPERATIONAL
                    </span>

                  </div>

                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">

                    Welcome back,{" "}

                    <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                      {profileLoading
                        ? "Owner"
                        : ownerName.split(" ")[0]}
                    </span>

                  </h1>

                  <p className="mt-2 text-sm text-slate-500">
                    Here's what's happening with your PG business today.
                  </p>

                  {profileError && (
                    <p className="mt-2 text-xs text-red-400">
                      {profileError}
                    </p>
                  )}

                </div>

                <div className="flex flex-wrap items-center gap-3">

                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-slate-400">

                    <CalendarDays size={16} className="text-cyan-400" />

                    {new Date().toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}

                  </div>

                  <Link
                    to="/owner/properties/add"
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:brightness-110"
                  >
                    <Plus size={16} />
                    Add Property
                  </Link>

                </div>
              </div>

              {/* Business Profile */}

              <div className="mb-7 overflow-hidden rounded-2xl border border-cyan-400/15 bg-gradient-to-r from-[#10243A] via-[#101C32] to-[#15152C] p-5 sm:p-6">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                  <div>

                    <div className="mb-2 flex items-center gap-2">

                      <ShieldCheck size={16} className="text-cyan-400" />

                      <span className="text-[10px] font-bold tracking-[2px] text-cyan-300">
                        BUSINESS PROFILE
                      </span>

                    </div>

                    <h3 className="text-xl font-bold">
                      {propertyName}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      {owner?.city || "Location not available"}
                      {owner?.propertyType
                        ? ` • ${owner.propertyType}`
                        : ""}
                      {owner?.numberOfProperties
                        ? ` • ${owner.numberOfProperties} properties`
                        : ""}
                    </p>

                  </div>

                  <Link
                    to="/owner/profile"
                    className="flex w-fit items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-4 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
                  >
                    View Owner Profile
                    <ChevronRight size={15} />
                  </Link>

                </div>
              </div>

              {/* Tenant Verification Code */}

              <div className="mb-8 overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#0D1423] p-5 sm:p-6">

                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                  <div>

                    <div className="mb-2 flex items-center gap-2">

                      <ShieldCheck size={17} className="text-cyan-400" />

                      <span className="text-[10px] font-bold tracking-[2px] text-cyan-300">
                        TENANT VERIFICATION
                      </span>

                    </div>

                    <h3 className="text-lg font-bold">
                      Tenant Registration Code
                    </h3>

                    <p className="mt-1 max-w-lg text-xs leading-5 text-slate-500">
                      Generate a secure 6-digit code and share it with your tenant to verify their registration.
                    </p>

                  </div>

                  <button
                    onClick={handleGenerateCode}
                    disabled={
                      generatingCode ||
                      profileLoading ||
                      !owner?._id
                    }
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-xs font-bold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Plus size={16} />

                    {generatingCode
                      ? "Generating..."
                      : "Generate Code"}
                  </button>

                </div>

                {verificationCode && remainingSeconds > 0 && (

                  <div className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] p-5">

                    <p className="text-[10px] font-semibold tracking-[2px] text-slate-500">
                      YOUR VERIFICATION CODE
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-4">

                      <div className="flex gap-2">

                        {verificationCode.split("").map((digit, index) => (
                          <div
                            key={index}
                            className="flex h-12 w-10 items-center justify-center rounded-lg border border-cyan-400/20 bg-[#111A2B] text-xl font-bold text-cyan-300 sm:h-14 sm:w-12 sm:text-2xl"
                          >
                            {digit}
                          </div>
                        ))}

                      </div>

                      <button
                        onClick={handleCopyCode}
                        className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-xs font-semibold text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
                      >
                        <Copy size={15} />
                        {copied ? "Copied!" : "Copy Code"}
                      </button>

                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">

                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Clock size={15} className="text-orange-400" />
                        Expires in
                      </div>

                      <span className="text-sm font-bold tabular-nums text-orange-400">

                        {String(
                          Math.floor(remainingSeconds / 60)
                        ).padStart(2, "0")}

                        :

                        {String(
                          remainingSeconds % 60
                        ).padStart(2, "0")}

                      </span>

                    </div>

                    <p className="mt-3 text-[10px] text-slate-500">
                      This code can only be used within twenty minutes.
                    </p>

                  </div>
                )}

                {codeExpiresAt && remainingSeconds === 0 && (
                  <p className="mt-5 text-xs text-orange-400">
                    Your previous verification code has expired. Generate a new code to continue.
                  </p>
                )}

                {codeError && (
                  <p className="mt-4 text-xs text-red-400">
                    {codeError}
                  </p>
                )}

              </div>

              {/* Statistics */}

              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                {statistics.map((stat) => {
                  const Icon = stat.icon;
                  const styles = colorStyles[stat.color];

                  return (
                    <div
                      key={stat.title}
                      className={`group rounded-2xl border border-white/[0.07] bg-[#0D1423] p-5 transition duration-300 hover:-translate-y-1 ${styles.glow}`}
                    >

                      <div className="mb-5 flex items-center justify-between">

                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles.icon}`}
                        >
                          <Icon size={21} />
                        </div>

                        <button className="text-slate-600 hover:text-white">
                          <MoreHorizontal size={20} />
                        </button>

                      </div>

                      <p className="text-xs font-medium text-slate-500">
                        {stat.title}
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-tight">
                        {stat.value}
                      </h3>

                      <div className="mt-3 flex items-center gap-1.5">

                        {stat.positive ? (
                          <TrendingUp
                            size={14}
                            className="text-emerald-400"
                          />
                        ) : (
                          <TrendingDown
                            size={14}
                            className="text-orange-400"
                          />
                        )}

                        <span
                          className={`text-[11px] ${
                            stat.positive
                              ? "text-emerald-400"
                              : "text-orange-400"
                          }`}
                        >
                          {stat.change}
                        </span>

                      </div>
                    </div>
                  );
                })}

              </div>

              {/* Revenue and Occupancy */}

              <div className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-3">

                {/* Revenue Chart */}

                <div className="rounded-2xl border border-white/[0.07] bg-[#0D1423] p-5 sm:p-6 xl:col-span-2">

                  <div className="mb-7 flex flex-wrap items-center justify-between gap-3">

                    <div>
                      <h3 className="font-bold">
                        Revenue Overview
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        Monthly revenue performance
                      </p>
                    </div>

                    <select className="rounded-lg border border-white/10 bg-[#111A2B] px-3 py-2 text-xs text-slate-300 outline-none">
                      <option>This Year</option>
                      <option>Last Year</option>
                    </select>

                  </div>

                  <div className="mb-5">

                    <p className="text-xs text-slate-500">
                      Total Revenue
                    </p>

                    <div className="mt-1 flex items-end gap-3">

                      <h2 className="text-3xl font-bold">
                        ₹8,45,000
                      </h2>

                      <span className="mb-1 flex items-center gap-1 text-xs text-emerald-400">
                        <ArrowUpRight size={14} />
                        12.8%
                      </span>

                    </div>
                  </div>

                  <div className="flex h-48 items-end gap-2 sm:gap-4">

                    {revenueData.map((item) => (

                      <div
                        key={item.month}
                        className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
                      >

                        <div className="relative flex h-full w-full items-end">

                          <div
                            style={{
                              height: `${item.value}%`,
                            }}
                            className="w-full rounded-t-md bg-gradient-to-t from-blue-600/60 to-cyan-400 transition-all duration-300 group-hover:from-blue-500 group-hover:to-cyan-300"
                          />

                          <div className="absolute -top-7 left-1/2 hidden -translate-x-1/2 rounded bg-[#1B2940] px-2 py-1 text-[9px] group-hover:block">
                            {item.value}%
                          </div>

                        </div>

                        <span className="text-[9px] text-slate-600 sm:text-[10px]">
                          {item.month}
                        </span>

                      </div>

                    ))}

                  </div>

                  <div className="mt-5 flex items-center gap-2 text-[10px] text-slate-500">
                    <span className="h-2 w-2 rounded-sm bg-cyan-400" />
                    Revenue collected
                  </div>

                </div>

                {/* Occupancy */}

                <div className="rounded-2xl border border-white/[0.07] bg-[#0D1423] p-5 sm:p-6">

                  <div className="mb-6">

                    <h3 className="font-bold">
                      Occupancy Overview
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Current bed availability
                    </p>

                  </div>

                  <div className="flex flex-col items-center py-3">

                    <div
                      className="relative flex h-44 w-44 items-center justify-center rounded-full"
                      style={{
                        background:
                          "conic-gradient(#22d3ee 0% 86%, #263449 86% 100%)",
                      }}
                    >

                      <div className="absolute inset-3 flex flex-col items-center justify-center rounded-full bg-[#0D1423]">

                        <span className="text-4xl font-bold">
                          86%
                        </span>

                        <span className="mt-1 text-[10px] text-slate-500">
                          Occupancy
                        </span>

                      </div>
                    </div>
                  </div>

                  <div className="mt-7 space-y-4">

                    <div className="flex items-center justify-between">

                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                        Occupied Beds
                      </div>

                      <span className="text-sm font-semibold">
                        110
                      </span>

                    </div>

                    <div className="flex items-center justify-between">

                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#263449]" />
                        Vacant Beds
                      </div>

                      <span className="text-sm font-semibold">
                        18
                      </span>

                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">

                      <span className="text-xs text-slate-500">
                        Total Capacity
                      </span>

                      <span className="text-sm font-bold">
                        128 Beds
                      </span>

                    </div>

                  </div>
                </div>

              </div>

              {/* Payments and Activity */}

              <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

                {/* Recent Payments */}

                <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0D1423] xl:col-span-2">

                  <div className="flex items-center justify-between border-b border-white/[0.07] p-5 sm:px-6">

                    <div>

                      <h3 className="font-bold">
                        Recent Payments
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        Latest tenant transactions
                      </p>

                    </div>

                    <Link
                      to="/owner/payments"
                      className="flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
                    >
                      View All
                      <ArrowUpRight size={14} />
                    </Link>

                  </div>

                  <div className="overflow-x-auto">

                    <table className="w-full min-w-[580px] text-left">

                      <thead>

                        <tr className="border-b border-white/[0.05] text-[10px] uppercase tracking-wider text-slate-600">

                          <th className="px-6 py-4 font-medium">
                            Tenant
                          </th>

                          <th className="px-4 py-4 font-medium">
                            Date
                          </th>

                          <th className="px-4 py-4 font-medium">
                            Amount
                          </th>

                          <th className="px-6 py-4 font-medium">
                            Status
                          </th>

                        </tr>

                      </thead>

                      <tbody>

                        {payments.map((payment) => (

                          <tr
                            key={payment.name}
                            className="border-b border-white/[0.04] transition hover:bg-white/[0.02]"
                          >

                            <td className="px-6 py-4">

                              <div className="flex items-center gap-3">

                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400/20 to-blue-500/20 text-xs font-bold text-cyan-300">
                                  {payment.initials}
                                </div>

                                <div>

                                  <p className="text-xs font-semibold">
                                    {payment.name}
                                  </p>

                                  <p className="mt-1 text-[10px] text-slate-600">
                                    {payment.property}
                                  </p>

                                </div>

                              </div>

                            </td>

                            <td className="px-4 py-4 text-[11px] text-slate-500">
                              {payment.date}
                            </td>

                            <td className="px-4 py-4 text-xs font-semibold">
                              {payment.amount}
                            </td>

                            <td className="px-6 py-4">

                              <span
                                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                                  payment.status === "Paid"
                                    ? "bg-emerald-400/10 text-emerald-400"
                                    : payment.status === "Pending"
                                      ? "bg-orange-400/10 text-orange-400"
                                      : "bg-red-400/10 text-red-400"
                                }`}
                              >
                                {payment.status}
                              </span>

                            </td>

                          </tr>

                        ))}

                      </tbody>

                    </table>

                  </div>
                </div>

                {/* Recent Activity */}

                <div className="rounded-2xl border border-white/[0.07] bg-[#0D1423] p-5 sm:p-6">

                  <div className="mb-6 flex items-center justify-between">

                    <div>

                      <h3 className="font-bold">
                        Recent Activity
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        Latest business updates
                      </p>

                    </div>

                    <Activity size={18} className="text-cyan-400" />

                  </div>

                  <div className="space-y-6">

                    {activities.map((activity, index) => {

                      const Icon = activity.icon;

                      return (

                        <div
                          key={activity.title}
                          className="relative flex gap-3"
                        >

                          <div className="relative">

                            <div
                              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                                activity.color === "cyan"
                                  ? "bg-cyan-400/10 text-cyan-400"
                                  : activity.color === "green"
                                    ? "bg-emerald-400/10 text-emerald-400"
                                    : "bg-orange-400/10 text-orange-400"
                              }`}
                            >
                              <Icon size={17} />
                            </div>

                            {index !== activities.length - 1 && (
                              <div className="absolute left-1/2 top-10 h-8 w-px -translate-x-1/2 bg-white/10" />
                            )}

                          </div>

                          <div className="min-w-0 flex-1">

                            <p className="text-xs font-semibold">
                              {activity.title}
                            </p>

                            <p className="mt-1 text-[11px] leading-5 text-slate-500">
                              {activity.description}
                            </p>

                            <p className="mt-2 flex items-center gap-1 text-[10px] text-slate-600">
                              <Clock size={11} />
                              {activity.time}
                            </p>

                          </div>

                        </div>

                      );

                    })}

                  </div>

                  <Link
                    to="/owner/activity"
                    className="mt-7 flex items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-xs font-semibold text-slate-400 transition hover:border-cyan-400/30 hover:text-cyan-400"
                  >
                    View All Activity
                    <ChevronRight size={14} />
                  </Link>

                </div>

              </div>

              {/* Footer */}

              <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.07] py-6 text-[10px] text-slate-600 sm:flex-row">

                <p>
                  © {new Date().getFullYear()} PGManager. All rights reserved.
                </p>

                <p className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Secure Owner Console
                </p>

              </footer>

            </>

          ) : (

            // ==================================
            // ALL OTHER OWNER PAGES
            // ==================================

            <Outlet />

          )}

        </div>
      </main>
    </div>
  );
}

export default OwnerDashboard;