import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import axios from "axios";

import {
  LayoutDashboard,
  UserRound,
  CreditCard,
  FileText,
  Wrench,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  CalendarDays,
  BedDouble,
  Building2,
  Wallet,
  Clock3,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  User,
  Hash,
  Sparkles,
  Activity,
  Receipt,
  CircleHelp,
} from "lucide-react";

/* =========================================================
   DASHBOARD CONFIGURATION
========================================================= */

const API_URL = "http://localhost:3000";

const navigation = [
  {
    label: "Overview",
    path: "/tenant/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "My Profile",
    path: "/tenant/profile",
    icon: UserRound,
  },
  {
    label: "Payments",
    path: "/tenant/payments",
    icon: CreditCard,
  },
  {
    label: "My Documents",
    path: "/tenant/documents",
    icon: FileText,
  },
  {
    label: "Complaints",
    path: "/tenant/complaints",
    icon: Wrench,
  },
  {
    label: "Notices",
    path: "/tenant/notices",
    icon: Bell,
  },
  {
    label: "Settings",
    path: "/tenant/settings",
    icon: Settings,
  },
];

/* =========================================================
   REUSABLE COMPONENTS
========================================================= */

function NeonCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-cyan-400/15 bg-[#0b1424]/90 shadow-[0_0_25px_rgba(0,217,255,0.04)] ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold tracking-wide text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  const colorStyles = {
    cyan: "border-cyan-400/20 text-cyan-300 bg-cyan-400/10",
    purple: "border-purple-400/20 text-purple-300 bg-purple-400/10",
    green: "border-emerald-400/20 text-emerald-300 bg-emerald-400/10",
    orange: "border-orange-400/20 text-orange-300 bg-orange-400/10",
  };

  return (
    <NeonCard className="group p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <h3 className="mt-3 text-2xl font-bold text-white">{value}</h3>
          <p className="mt-2 text-xs text-slate-500">{description}</p>
        </div>

        <div className={`rounded-xl border p-3 ${colorStyles[color]}`}>
          <Icon size={21} />
        </div>
      </div>
    </NeonCard>
  );
}

/* =========================================================
   MAIN DASHBOARD LAYOUT
========================================================= */

function TenantLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tenant, setTenant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);

  useEffect(() => {
    const fetchTenantProfile = async () => {
      try {
        /*
          Replace this endpoint with your actual tenant
          profile endpoint when your backend is ready.
        */

        const response = await axios.get(
          `${API_URL}/api/tenant/profile`,
          {
            withCredentials: true,
          }
        );

        if (response.data.success) {
          setTenant(response.data.tenant);
        }
      } catch (error) {
        console.error("Tenant profile loading error:", error);

        /*
          Temporary fallback data for UI development.
          Remove this fallback when your API is connected.
        */
        setTenant({
          fullName: "Tenant Name",
          email: "tenant@example.com",
          contactNumber: "9876543210",
          emergencyContactNumber: "9876501234",
          homeAddress: "Your registered home address",
          id: "TENANT-001",
          pgName: "PG Property",
          roomNumber: "Not assigned",
          bedNumber: "Not assigned",
          joinedAt: null,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchTenantProfile();
  }, []);

  const handleLogout = async () => {
    try {
      setLogoutLoading(true);

      await axios.post(
        `${API_URL}/api/auth/logout`,
        {},
        { withCredentials: true }
      );

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      setLogoutLoading(false);
    }
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const activePage =
    navigation.find((item) => item.path === location.pathname)?.label ||
    "Overview";

  const initials = tenant?.fullName
    ? tenant.fullName
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "TN";

  return (
    <div className="min-h-screen bg-[#050b16] text-white">
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-cyan-500/5 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-purple-500/5 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,220,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,220,255,0.5) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
      </div>

      {/* MOBILE HEADER */}
      <header className="fixed left-0 right-0 top-0 z-40 flex h-[72px] items-center justify-between border-b border-cyan-400/15 bg-[#07101f]/95 px-5 backdrop-blur-xl lg:hidden">
        <Link
          to="/tenant/dashboard"
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
            <Building2 size={21} />
          </div>

          <span className="text-lg font-black tracking-wide">
            PG<span className="text-cyan-400">MANAGER</span>
          </span>
        </Link>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-xl border border-cyan-400/20 p-2 text-cyan-300"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* MOBILE OVERLAY */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed bottom-0 left-0 top-0 z-50 flex w-[270px] flex-col border-r border-cyan-400/15 bg-[#081222] transition-transform duration-300 lg:translate-x-0 ${
          mobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {/* LOGO */}
        <div className="flex h-[82px] items-center justify-between border-b border-cyan-400/10 px-6">
          <Link
            to="/tenant/dashboard"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-[0_0_18px_rgba(0,220,255,0.12)]">
              <Building2 size={23} />
            </div>

            <div>
              <h1 className="text-lg font-black tracking-wide">
                PG<span className="text-cyan-400">MANAGER</span>
              </h1>
              <p className="text-[9px] font-bold uppercase tracking-[3px] text-slate-500">
                Tenant Portal
              </p>
            </div>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-500 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* USER PROFILE */}
        <div className="mx-4 mt-6 rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.04] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/30 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 text-sm font-bold text-cyan-200">
              {initials}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white">
                {loading ? "Loading..." : tenant?.fullName}
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Tenant Account
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            Account Active
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="mt-7 flex-1 overflow-y-auto px-4">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-600">
            Workspace
          </p>

          <nav className="space-y-1.5">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/tenant/dashboard"}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                      isActive
                        ? "border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 shadow-[0_0_15px_rgba(0,220,255,0.05)]"
                        : "border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white"
                    }`
                  }
                >
                  <Icon size={18} />

                  <span>{item.label}</span>

                  {location.pathname === item.path && (
                    <ChevronRight
                      size={16}
                      className="ml-auto"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* HELP CARD */}
          <div className="mt-8 rounded-2xl border border-purple-400/15 bg-purple-400/[0.05] p-4">
            <div className="flex items-center gap-2 text-purple-300">
              <CircleHelp size={17} />
              <span className="text-xs font-bold">Need Help?</span>
            </div>

            <p className="mt-2 text-[11px] leading-5 text-slate-400">
              Contact your PG owner for assistance with your stay.
            </p>

            <Link
              to="/tenant/complaints"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-purple-300 hover:text-purple-200"
            >
              Get Support <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {/* LOGOUT */}
        <div className="border-t border-cyan-400/10 p-4">
          <button
            onClick={handleLogout}
            disabled={logoutLoading}
            className="flex w-full items-center gap-3 rounded-xl border border-red-400/10 px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-400/10 disabled:opacity-50"
          >
            <LogOut size={18} />
            {logoutLoading ? "Logging out..." : "Logout"}
          </button>

          <p className="mt-4 text-center text-[10px] text-slate-600">
            PGManager © 2027
          </p>
        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="relative min-h-screen pt-[72px] lg:ml-[270px] lg:pt-0">
        {/* TOP NAVBAR */}
        <header className="sticky top-0 z-30 hidden h-[82px] items-center justify-between border-b border-cyan-400/10 bg-[#07101f]/80 px-8 backdrop-blur-xl lg:flex">
          <div>
            <p className="text-xs text-slate-500">
              Tenant Portal / {activePage}
            </p>

            <h2 className="mt-1 text-lg font-bold text-white">
              {activePage}
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <Link
              to="/tenant/notices"
              className="relative rounded-xl border border-cyan-400/15 p-2.5 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
              aria-label="Notifications"
            >
              <Bell size={19} />
            </Link>

            <div className="h-8 w-px bg-slate-700" />

            <Link
              to="/tenant/profile"
              className="flex items-center gap-3"
            >
              <div className="text-right">
                <p className="text-xs font-bold text-white">
                  {tenant?.fullName || "Tenant"}
                </p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Tenant Account
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 font-bold text-cyan-300">
                {initials}
              </div>
            </Link>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="relative z-10 p-5 sm:p-7 lg:p-8">
          <Routes>
            <Route
              index
              element={<TenantOverview tenant={tenant} loading={loading} />}
            />

            <Route
              path="dashboard"
              element={<TenantOverview tenant={tenant} loading={loading} />}
            />

            <Route
              path="profile"
              element={<TenantProfile tenant={tenant} loading={loading} />}
            />

            <Route path="payments" element={<PlaceholderPage title="Payments" icon={CreditCard} />} />
            <Route path="documents" element={<PlaceholderPage title="My Documents" icon={FileText} />} />
            <Route path="complaints" element={<PlaceholderPage title="Complaints" icon={Wrench} />} />
            <Route path="notices" element={<PlaceholderPage title="Notices" icon={Bell} />} />
            <Route path="settings" element={<PlaceholderPage title="Settings" icon={Settings} />} />

            <Route
              path="*"
              element={<PlaceholderPage title="Page Not Found" icon={AlertCircle} />}
            />
          </Routes>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   TENANT OVERVIEW
========================================================= */

function TenantOverview({ tenant, loading }) {
  return (
    <div className="mx-auto max-w-[1500px]">
      {/* WELCOME */}
      <div className="relative mb-8 overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#0c2437] via-[#101c35] to-[#21183b] p-6 sm:p-8">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-[70px]" />

        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[2px] text-cyan-300">
              <Sparkles size={13} />
              Tenant Dashboard
            </div>

            <h1 className="text-2xl font-black text-white sm:text-3xl">
              Welcome back,{" "}
              <span className="text-cyan-300">
                {loading ? "..." : tenant?.fullName?.split(" ")[0] || "Tenant"}
              </span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
              Manage your accommodation, monitor rent payments,
              access your documents and stay updated.
            </p>
          </div>

          <div className="flex h-20 w-20 items-center justify-center self-start rounded-3xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300 md:self-center">
            <Building2 size={37} />
          </div>
        </div>
      </div>

      {/* STATS */}
      <SectionHeading
        title="Your Overview"
        subtitle="A quick look at your accommodation and account."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Monthly Rent"
          value="₹ 0"
          description="Connect your rent data"
          icon={Wallet}
          color="cyan"
        />

        <StatCard
          title="Payment Status"
          value="Pending"
          description="Awaiting payment data"
          icon={CreditCard}
          color="orange"
        />

        <StatCard
          title="Room Number"
          value={tenant?.roomNumber || "—"}
          description="Your assigned room"
          icon={BedDouble}
          color="purple"
        />

        <StatCard
          title="Account Status"
          value="Active"
          description="Tenant account"
          icon={ShieldCheck}
          color="green"
        />
      </div>

      {/* MAIN GRID */}
      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* ACCOMMODATION */}
        <div className="xl:col-span-2">
          <SectionHeading
            title="Accommodation Details"
            subtitle="Information about your current stay."
          />

          <NeonCard className="p-6">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                  <Building2 size={27} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-white">
                    {tenant?.pgName || "PG Property"}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Your registered accommodation
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                Active Stay
              </span>
            </div>

            <div className="my-6 h-px bg-cyan-400/10" />

            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {[
                {
                  label: "Room",
                  value: tenant?.roomNumber || "Not assigned",
                  icon: BedDouble,
                },
                {
                  label: "Bed",
                  value: tenant?.bedNumber || "Not assigned",
                  icon: Hash,
                },
                {
                  label: "Tenant ID",
                  value: tenant?.id || "—",
                  icon: User,
                },
                {
                  label: "Joined",
                  value: tenant?.joinedAt
                    ? new Date(tenant.joinedAt).toLocaleDateString()
                    : "—",
                  icon: CalendarDays,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label}>
                    <div className="flex items-center gap-2 text-slate-500">
                      <Icon size={14} />
                      <span className="text-xs">{item.label}</span>
                    </div>

                    <p className="mt-2 break-words text-sm font-bold text-white">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </NeonCard>
        </div>

        {/* ACCOUNT CARD */}
        <div>
          <SectionHeading
            title="Account"
            subtitle="Your account information."
          />

          <NeonCard className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-400/10 text-purple-300">
                <UserRound size={23} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">
                  {tenant?.fullName || "Tenant"}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Tenant Account
                </p>
              </div>
            </div>

            <div className="my-5 h-px bg-cyan-400/10" />

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-cyan-300" />
                <p className="truncate text-xs text-slate-400">
                  {tenant?.email || "Email unavailable"}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={16} className="text-cyan-300" />
                <p className="text-xs text-slate-400">
                  {tenant?.contactNumber || "Mobile unavailable"}
                </p>
              </div>
            </div>

            <Link
              to="/tenant/profile"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-xs font-bold text-cyan-300 transition hover:bg-cyan-400/15"
            >
              View Full Profile <ArrowUpRight size={15} />
            </Link>
          </NeonCard>
        </div>
      </div>

      {/* QUICK ACCESS */}
      <div className="mt-8">
        <SectionHeading
          title="Quick Access"
          subtitle="Quickly access your tenant services."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
          {[
            {
              title: "Payments",
              icon: Receipt,
              path: "/tenant/payments",
              color: "cyan",
            },
            {
              title: "Documents",
              icon: FileText,
              path: "/tenant/documents",
              color: "purple",
            },
            {
              title: "Complaints",
              icon: Wrench,
              path: "/tenant/complaints",
              color: "orange",
            },
            {
              title: "Notices",
              icon: Bell,
              path: "/tenant/notices",
              color: "green",
            },
            {
              title: "My Profile",
              icon: UserRound,
              path: "/tenant/profile",
              color: "cyan",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path}
                className="group rounded-2xl border border-cyan-400/10 bg-[#0b1424] p-5 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300 transition group-hover:shadow-[0_0_18px_rgba(0,220,255,0.12)]">
                  <Icon size={21} />
                </div>

                <p className="text-xs font-bold text-white">
                  {item.title}
                </p>

                <div className="mt-3 flex justify-end text-slate-600 transition group-hover:text-cyan-300">
                  <ArrowUpRight size={16} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* NOTICE */}
      <div className="mt-8">
        <NeonCard className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-400/10 text-orange-300">
            <AlertCircle size={21} />
          </div>

          <div className="flex-1">
            <h3 className="text-sm font-bold text-white">
              Stay Updated
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-400">
              Check your notices section regularly for announcements
              from your PG owner.
            </p>
          </div>

          <Link
            to="/tenant/notices"
            className="flex items-center gap-2 text-xs font-bold text-cyan-300 hover:text-cyan-200"
          >
            View Notices <ChevronRight size={15} />
          </Link>
        </NeonCard>
      </div>
    </div>
  );
}

/* =========================================================
   TENANT PROFILE
========================================================= */

function TenantProfile({ tenant, loading }) {
  const profileFields = [
    {
      label: "Full Name",
      value: tenant?.fullName,
      icon: User,
    },
    {
      label: "Email Address",
      value: tenant?.email,
      icon: Mail,
    },
    {
      label: "Contact Number",
      value: tenant?.contactNumber,
      icon: Phone,
    },
    {
      label: "Emergency Contact",
      value: tenant?.emergencyContactNumber,
      icon: Phone,
    },
    {
      label: "Home Address",
      value: tenant?.homeAddress,
      icon: MapPin,
    },
    {
      label: "Tenant ID",
      value: tenant?.id,
      icon: Hash,
    },
  ];

  return (
    <div className="mx-auto max-w-[1200px]">
      <SectionHeading
        title="My Profile"
        subtitle="View your personal and account information."
        action={
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
            <ShieldCheck size={13} className="mr-1 inline" />
            Active Account
          </span>
        }
      />

      {/* PROFILE HEADER */}
      <NeonCard className="relative mb-6 overflow-hidden p-6 sm:p-8">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-[80px]" />

        <div className="relative flex flex-col items-center gap-5 sm:flex-row">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-cyan-300/30 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 text-3xl font-black text-cyan-200 shadow-[0_0_30px_rgba(0,220,255,0.10)]">
            {tenant?.fullName
              ? tenant.fullName
                  .split(" ")
                  .map((word) => word[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()
              : "TN"}
          </div>

          <div className="text-center sm:text-left">
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-cyan-300">
              Tenant Profile
            </p>

            <h1 className="mt-2 text-2xl font-black text-white">
              {loading ? "Loading profile..." : tenant?.fullName || "Tenant"}
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              {tenant?.email || "Email not available"}
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[10px] font-semibold text-cyan-300">
                Tenant
              </span>

              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-semibold text-emerald-300">
                Active
              </span>
            </div>
          </div>
        </div>
      </NeonCard>

      {/* PERSONAL INFORMATION */}
      <SectionHeading
        title="Personal Information"
        subtitle="Your registered personal details."
      />

      <NeonCard className="p-5 sm:p-7">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {profileFields.map((field) => {
            const Icon = field.icon;

            return (
              <div
                key={field.label}
                className="rounded-xl border border-white/5 bg-white/[0.02] p-4"
              >
                <div className="mb-3 flex items-center gap-2">
                  <Icon size={16} className="text-cyan-300" />

                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {field.label}
                  </span>
                </div>

                <p className="break-words text-sm font-semibold text-white">
                  {loading
                    ? "Loading..."
                    : field.value || "Not provided"}
                </p>
              </div>
            );
          })}
        </div>
      </NeonCard>

      {/* ACCOUNT INFORMATION */}
      <div className="mt-8">
        <SectionHeading
          title="Account Information"
          subtitle="Your PGManager account details."
        />

        <NeonCard className="p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-500">Account Type</p>
              <p className="mt-2 text-sm font-bold text-white">
                Tenant
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Account Status</p>
              <p className="mt-2 flex items-center gap-2 text-sm font-bold text-emerald-300">
                <CheckCircle2 size={16} /> Active
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Tenant ID</p>
              <p className="mt-2 break-all text-sm font-bold text-white">
                {tenant?.id || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Registered PG</p>
              <p className="mt-2 text-sm font-bold text-white">
                {tenant?.pgName || "Not assigned"}
              </p>
            </div>
          </div>
        </NeonCard>
      </div>

      {/* PROFILE EDIT PLACEHOLDER */}
      <div className="mt-6 rounded-2xl border border-purple-400/15 bg-purple-400/[0.04] p-5">
        <div className="flex items-start gap-3">
          <Activity size={20} className="mt-0.5 text-purple-300" />

          <div>
            <h3 className="text-sm font-bold text-white">
              Profile Management
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-400">
              Profile editing functionality can be connected to your
              backend update-profile API later.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   ROUTE PLACEHOLDER
========================================================= */

function PlaceholderPage({ title, icon: Icon }) {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-[1000px] items-center justify-center">
      <NeonCard className="w-full max-w-lg p-8 text-center sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
          <Icon size={30} />
        </div>

        <h1 className="mt-6 text-2xl font-black text-white">
          {title}
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          This section is ready for your future implementation.
          You can connect the required backend APIs and functionality
          whenever you are ready.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-400/10 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-purple-300">
          <Clock3 size={13} />
          Coming Soon
        </div>
      </NeonCard>
    </div>
  );
}

/* =========================================================
   EXPORT
========================================================= */

export default function TenantDashboard() {
  return (
    <TenantLayout />
  );
}
