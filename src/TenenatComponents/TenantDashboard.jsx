import React, { useEffect, useState } from "react";
import {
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
      className={`rounded-2xl border border-blue-100 bg-white shadow-[0_8px_30px_rgba(37,99,235,0.06)] transition-shadow duration-300 ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-800">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">
            {subtitle}
          </p>
        )}
      </div>

      {action}
    </div>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  const colorStyles = {
    cyan: "border-sky-100 bg-sky-50 text-sky-600",
    purple: "border-violet-100 bg-violet-50 text-violet-600",
    green: "border-emerald-100 bg-emerald-50 text-emerald-600",
    orange: "border-orange-100 bg-orange-50 text-orange-600",
  };

  return (
    <NeonCard className="group p-5 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_35px_rgba(37,99,235,0.10)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 break-words text-2xl font-bold tracking-tight text-slate-800">
            {value}
          </h3>

          <p className="mt-2 text-xs text-slate-400">
            {description}
          </p>
        </div>

        <div
          className={`shrink-0 rounded-xl border p-3 ${colorStyles[color]}`}
        >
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
    <div className="relative min-h-screen overflow-x-hidden bg-[#F4FAFF] text-slate-800">
      {/* BACKGROUND EFFECTS */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-sky-200/30 blur-[120px]" />

        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-blue-200/30 blur-[120px]" />

        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-100/40 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(#60A5FA 1px, transparent 1px), linear-gradient(90deg, #60A5FA 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* MOBILE HEADER */}

      <header className="fixed left-0 right-0 top-0 z-40 flex h-[72px] items-center justify-between border-b border-blue-100/80 bg-white/90 px-5 shadow-[0_3px_15px_rgba(37,99,235,0.04)] backdrop-blur-xl lg:hidden">
        <Link
          to="/tenant/dashboard"
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 text-white shadow-lg shadow-blue-200">
            <Building2 size={21} />
          </div>

          <span className="text-lg font-black tracking-wide text-slate-800">
            PG<span className="text-blue-600">MANAGER</span>
          </span>
        </Link>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-xl border border-blue-100 bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* MOBILE OVERLAY */}

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`fixed bottom-0 left-0 top-0 z-50 flex w-[270px] flex-col border-r border-blue-100 bg-white shadow-[8px_0_30px_rgba(37,99,235,0.05)] transition-transform duration-300 lg:translate-x-0 ${
          mobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {/* LOGO */}

        <div className="flex h-[82px] items-center justify-between border-b border-blue-50 px-6">
          <Link
            to="/tenant/dashboard"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 text-white shadow-lg shadow-blue-200">
              <Building2 size={23} />
            </div>

            <div>
              <h1 className="text-lg font-black tracking-wide text-slate-800">
                PG<span className="text-blue-600">MANAGER</span>
              </h1>

              <p className="text-[9px] font-bold uppercase tracking-[3px] text-slate-400">
                Tenant Portal
              </p>
            </div>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:hidden"
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        {/* USER PROFILE */}

        <div className="mx-4 mt-6 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-50 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-gradient-to-br from-blue-100 to-sky-100 text-sm font-bold text-blue-700">
              {initials}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-800">
                {loading ? "Loading..." : tenant?.fullName}
              </p>

              <p className="mt-1 text-[11px] text-slate-500">
                Tenant Account
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Account Active
          </div>
        </div>

        {/* NAVIGATION */}

        <div className="mt-7 flex-1 overflow-y-auto px-4">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-400">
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
                    `group flex items-center gap-3 rounded-xl border px-3 py-3 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50 text-blue-700 shadow-sm"
                        : "border-transparent text-slate-500 hover:border-blue-50 hover:bg-blue-50/70 hover:text-blue-700"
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

          <div className="mt-8 rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 to-blue-50 p-4">
            <div className="flex items-center gap-2 text-blue-700">
              <CircleHelp size={17} />

              <span className="text-xs font-bold">
                Need Help?
              </span>
            </div>

            <p className="mt-2 text-[11px] leading-5 text-slate-500">
              Contact your PG owner for assistance with your stay.
            </p>

            <Link
              to="/tenant/complaints"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition hover:text-blue-800"
            >
              Get Support <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {/* LOGOUT */}

        <div className="border-t border-blue-50 p-4">
          <button
            onClick={handleLogout}
            disabled={logoutLoading}
            className="flex w-full items-center gap-3 rounded-xl border border-red-100 px-4 py-3 text-sm font-medium text-red-600 transition hover:border-red-200 hover:bg-red-50 disabled:opacity-50"
          >
            <LogOut size={18} />

            {logoutLoading ? "Logging out..." : "Logout"}
          </button>

          <p className="mt-4 text-center text-[10px] text-slate-400">
            PGManager © 2027
          </p>
        </div>
      </aside>

      {/* MAIN AREA */}

      <main className="relative min-h-screen pt-[72px] lg:ml-[270px] lg:pt-0">
        {/* TOP NAVBAR */}

        <header className="sticky top-0 z-30 hidden h-[82px] items-center justify-between border-b border-blue-100/80 bg-white/85 px-8 shadow-[0_3px_20px_rgba(37,99,235,0.03)] backdrop-blur-xl lg:flex">
          <div>
            <p className="text-xs text-slate-400">
              Tenant Portal / {activePage}
            </p>

            <h2 className="mt-1 text-lg font-bold text-slate-800">
              {activePage}
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <Link
              to="/tenant/notices"
              className="relative rounded-xl border border-blue-100 bg-white p-2.5 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
              aria-label="Notifications"
            >
              <Bell size={19} />
            </Link>

            <div className="h-8 w-px bg-blue-100" />

            <Link
              to="/tenant/profile"
              className="flex items-center gap-3"
            >
              <div className="text-right">
                <p className="text-xs font-bold text-slate-800">
                  {tenant?.fullName || "Tenant"}
                </p>

                <p className="mt-1 text-[10px] text-slate-400">
                  Tenant Account
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-100 font-bold text-blue-700">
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
              element={
                <TenantOverview
                  tenant={tenant}
                  loading={loading}
                />
              }
            />

            <Route
              path="dashboard"
              element={
                <TenantOverview
                  tenant={tenant}
                  loading={loading}
                />
              }
            />

            <Route
              path="profile"
              element={
                <TenantProfile
                  tenant={tenant}
                  loading={loading}
                />
              }
            />

            <Route
              path="payments"
              element={
                <PlaceholderPage
                  title="Payments"
                  icon={CreditCard}
                />
              }
            />

            <Route
              path="documents"
              element={
                <PlaceholderPage
                  title="My Documents"
                  icon={FileText}
                />
              }
            />

            <Route
              path="complaints"
              element={
                <PlaceholderPage
                  title="Complaints"
                  icon={Wrench}
                />
              }
            />

            <Route
              path="notices"
              element={
                <PlaceholderPage
                  title="Notices"
                  icon={Bell}
                />
              }
            />

            <Route
              path="settings"
              element={
                <PlaceholderPage
                  title="Settings"
                  icon={Settings}
                />
              }
            />

            <Route
              path="*"
              element={
                <PlaceholderPage
                  title="Page Not Found"
                  icon={AlertCircle}
                />
              }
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

      <div className="relative mb-8 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-[#F0F8FF] to-[#E3F2FF] p-6 shadow-[0_12px_40px_rgba(37,99,235,0.07)] sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-sky-200/40 blur-[70px]" />

        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-blue-200/30 blur-[70px]" />

        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[2px] text-blue-600 shadow-sm">
              <Sparkles size={13} />
              Tenant Dashboard
            </div>

            <h1 className="text-2xl font-black tracking-tight text-slate-800 sm:text-3xl">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                {loading
                  ? "..."
                  : tenant?.fullName?.split(" ")[0] || "Tenant"}
              </span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
              Manage your accommodation, monitor rent payments,
              access your documents and stay updated.
            </p>
          </div>

          <div className="flex h-20 w-20 items-center justify-center self-start rounded-3xl border border-blue-100 bg-white/80 text-blue-600 shadow-[0_8px_25px_rgba(37,99,235,0.10)] md:self-center">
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
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-100 text-blue-600">
                  <Building2 size={27} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-800">
                    {tenant?.pgName || "PG Property"}
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    Your registered accommodation
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                Active Stay
              </span>
            </div>

            <div className="my-6 h-px bg-blue-50" />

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
                    <div className="flex items-center gap-2 text-slate-400">
                      <Icon size={14} />

                      <span className="text-xs">
                        {item.label}
                      </span>
                    </div>

                    <p className="mt-2 break-words text-sm font-bold text-slate-800">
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
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                <UserRound size={23} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-800">
                  {tenant?.fullName || "Tenant"}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Tenant Account
                </p>
              </div>
            </div>

            <div className="my-5 h-px bg-blue-50" />

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-blue-500" />

                <p className="truncate text-xs text-slate-500">
                  {tenant?.email || "Email unavailable"}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-blue-500" />

                <p className="text-xs text-slate-500">
                  {tenant?.contactNumber || "Mobile unavailable"}
                </p>
              </div>
            </div>

            <Link
              to="/tenant/profile"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs font-bold text-blue-700 transition hover:border-blue-200 hover:bg-blue-100"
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

            const quickAccessColors = {
              cyan: "bg-sky-50 text-sky-600",
              purple: "bg-violet-50 text-violet-600",
              orange: "bg-orange-50 text-orange-600",
              green: "bg-emerald-50 text-emerald-600",
            };

            return (
              <Link
                key={item.title}
                to={item.path}
                className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_5px_20px_rgba(37,99,235,0.04)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_12px_30px_rgba(37,99,235,0.10)]"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition group-hover:scale-105 ${quickAccessColors[item.color]}`}
                >
                  <Icon size={21} />
                </div>

                <p className="text-xs font-bold text-slate-700">
                  {item.title}
                </p>

                <div className="mt-3 flex justify-end text-slate-300 transition group-hover:text-blue-600">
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
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-100 bg-orange-50 text-orange-600">
            <AlertCircle size={21} />
          </div>

          <div className="flex-1">
            <h3 className="text-sm font-bold text-slate-800">
              Stay Updated
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Check your notices section regularly for announcements
              from your PG owner.
            </p>
          </div>

          <Link
            to="/tenant/notices"
            className="flex items-center gap-2 text-xs font-bold text-blue-600 transition hover:text-blue-800"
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
          <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
            <ShieldCheck size={13} className="mr-1 inline" />
            Active Account
          </span>
        }
      />

      {/* PROFILE HEADER */}

      <NeonCard className="relative mb-6 overflow-hidden bg-gradient-to-br from-white via-white to-blue-50 p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-sky-100/80 blur-[80px]" />

        <div className="relative flex flex-col items-center gap-5 sm:flex-row">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-100 to-sky-100 text-3xl font-black text-blue-700 shadow-[0_8px_25px_rgba(37,99,235,0.10)]">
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
            <p className="text-[10px] font-bold uppercase tracking-[3px] text-blue-600">
              Tenant Profile
            </p>

            <h1 className="mt-2 text-2xl font-black text-slate-800">
              {loading
                ? "Loading profile..."
                : tenant?.fullName || "Tenant"}
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              {tenant?.email || "Email not available"}
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[10px] font-semibold text-blue-700">
                Tenant
              </span>

              <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-700">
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
                className="rounded-xl border border-blue-50 bg-[#F8FBFF] p-4 transition hover:border-blue-100 hover:bg-blue-50/50"
              >
                <div className="mb-3 flex items-center gap-2">
                  <Icon size={16} className="text-blue-600" />

                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {field.label}
                  </span>
                </div>

                <p className="break-words text-sm font-semibold text-slate-800">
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
              <p className="text-xs text-slate-400">
                Account Type
              </p>

              <p className="mt-2 text-sm font-bold text-slate-800">
                Tenant
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Account Status
              </p>

              <p className="mt-2 flex items-center gap-2 text-sm font-bold text-emerald-600">
                <CheckCircle2 size={16} /> Active
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Tenant ID
              </p>

              <p className="mt-2 break-all text-sm font-bold text-slate-800">
                {tenant?.id || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Registered PG
              </p>

              <p className="mt-2 text-sm font-bold text-slate-800">
                {tenant?.pgName || "Not assigned"}
              </p>
            </div>
          </div>
        </NeonCard>
      </div>

      {/* PROFILE EDIT PLACEHOLDER */}

      <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-r from-white to-blue-50 p-5 shadow-[0_5px_20px_rgba(37,99,235,0.04)]">
        <div className="flex items-start gap-3">
          <Activity size={20} className="mt-0.5 text-blue-600" />

          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Profile Management
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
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
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-100 text-blue-600">
          <Icon size={30} />
        </div>

        <h1 className="mt-6 text-2xl font-black text-slate-800">
          {title}
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          This section is ready for your future implementation.
          You can connect the required backend APIs and functionality
          whenever you are ready.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-blue-700">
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
  return <TenantLayout />;
}