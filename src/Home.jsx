
import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: "🏢",
    title: "Multiple Properties",
    description:
      "Manage all your PG properties and buildings from one dashboard.",
  },
  {
    icon: "💰",
    title: "Rent Management",
    description:
      "Track monthly rent, pending payments, deposits and receipts.",
  },
  {
    icon: "👥",
    title: "Tenant Management",
    description:
      "Manage tenant profiles, contact details and identity documents.",
  },
  {
    icon: "🛏️",
    title: "Room & Bed Management",
    description:
      "Track occupied, available and reserved beds in real time.",
  },
  {
    icon: "🔔",
    title: "Payment Reminders",
    description:
      "Keep track of upcoming rent dues and send reminders.",
  },
  {
    icon: "📊",
    title: "Business Reports",
    description:
      "Monitor income, expenses, rent collections and outstanding dues.",
  },
];

const plan = {
  name: "Business",
  setupCost: "4,999",
  price: "1,499",
  description: "Everything you need to manage your PG business.",
  features: [
    "Unlimited properties",
    "Tenant management",
    "Room & bed management",
    "Rent tracking",
    "Payment reminders",
    "Expense management",
    "Online rent collection",
    "Tenant portal",
    "Staff management",
    "Advanced analytics & reports",
    "Priority support",
  ],
};

function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    document
      .querySelectorAll(".dynamic-reveal")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const chartBars = [
    35, 55, 45, 70, 60, 85,
    65, 95, 72, 88, 76, 100,
  ];

  return (
    <>
      <style>{`

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: Inter, Arial, sans-serif;
          color: #172033;
          background: #fff;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        button {
          font-family: inherit;
        }

        .app {
          overflow: hidden;
        }

        /* NAVBAR */

        .navbar {
          height: 78px;
          padding: 0 8%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #edf0f5;
          background: rgba(255,255,255,.94);
          backdrop-filter: blur(14px);
          position: sticky;
          top: 0;
          z-index: 100;
          animation: navEnter .7s ease both;
        }

        @keyframes navEnter {
          from {
            opacity: 0;
            transform: translateY(-25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 22px;
          font-weight: 800;
          color: #18233a;
        }

        .logo-text {
          color: #64748b;
        }

        .logo-icon {
          background: #2563eb;
          color: white;
          border-radius: 9px;
          padding: 7px 11px;
          margin-right: 5px;
        }

        .nav-links {
          display: flex;
          gap: 35px;
          color: #64748b;
          font-size: 14px;
          font-weight: 600;
        }

        .nav-links a {
          transition: color .25s ease;
        }

        .nav-links a:hover {
          color: #2563eb;
        }

        .nav-button,
        .primary-button {
          background: #2563eb;
          color: white;
          padding: 13px 22px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          display: inline-block;
          transition: all .3s ease;
          position: relative;
          overflow: hidden;
        }

        .nav-button:hover,
        .primary-button:hover {
          background: #1d4ed8;
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(37,99,235,.25);
        }

        .nav-button::after,
        .primary-button::after {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 70%;
          height: 100%;
          background: linear-gradient(
            100deg,
            transparent,
            rgba(255,255,255,.3),
            transparent
          );
          transition: left .6s ease;
          pointer-events: none;
        }

        .nav-button:hover::after,
        .primary-button:hover::after {
          left: 130%;
        }

        /* HERO */

        .hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: linear-gradient(
            125deg,
            #eff6ff,
            #e0ecff,
            #f8fbff,
            #dbeafe
          );
          background-size: 300% 300%;
          padding: 85px 8%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
          animation: gradientFlow 12s ease infinite;
        }

        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .hero::before,
        .hero::after {
          content: "";
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: -1;
        }

        .hero::before {
          width: 350px;
          height: 350px;
          background: rgba(37,99,235,.12);
          top: -120px;
          right: -70px;
          filter: blur(2px);
          animation: blobMove 9s ease-in-out infinite;
        }

        .hero::after {
          width: 260px;
          height: 260px;
          background: rgba(96,165,250,.16);
          bottom: -100px;
          left: 25%;
          animation: blobMove 12s ease-in-out infinite reverse;
        }

        @keyframes blobMove {
          0%,100% {
            transform: translate(0,0) scale(1);
          }
          33% {
            transform: translate(-30px,35px) scale(1.12);
          }
          66% {
            transform: translate(25px,-25px) scale(.92);
          }
        }

        .eyebrow {
          display: inline-block;
          color: #2563eb;
          font-size: 12px;
          letter-spacing: 1.3px;
          font-weight: 800;
        }

        .hero-content {
          animation: heroEnter 1s cubic-bezier(.2,.8,.2,1) both;
        }

        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translateY(45px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-content h1 {
          font-size: clamp(40px,5vw,59px);
          line-height: 1.12;
          letter-spacing: -2px;
          margin: 23px 0;
          max-width: 580px;
          animation: headingReveal 1s ease both;
          animation-delay: .2s;
        }

        @keyframes headingReveal {
          from {
            opacity: 0;
            transform: translateY(25px);
            filter: blur(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        .hero-content h1 span {
          color: #2563eb;
        }

        .hero-content > p {
          color: #64748b;
          font-size: 16px;
          line-height: 1.8;
          max-width: 530px;
        }

        .hero-buttons {
          display: flex;
          gap: 14px;
          margin-top: 30px;
          flex-wrap: wrap;
        }

        .secondary-button {
          border: 1px solid #cbd5e1;
          color: #334155;
          border-radius: 8px;
          padding: 13px 22px;
          font-size: 14px;
          font-weight: 700;
          transition: all .3s ease;
        }

        .secondary-button:hover {
          background: white;
          transform: translateY(-3px);
          border-color: #2563eb;
        }

        .hero-note {
          margin-top: 25px;
          color: #64748b;
          font-size: 12px;
          line-height: 1.8;
        }

        /* DASHBOARD */

        .dashboard {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 25px;
          box-shadow: 0 25px 65px rgba(30,64,175,.12);
          transition: box-shadow .4s ease;
        }

        .dashboard:hover {
          box-shadow: 0 30px 80px rgba(37,99,235,.18);
        }

        .dashboard-animation.show {
          animation: dashboardFloat 5s ease-in-out infinite;
        }

        @keyframes dashboardFloat {
          0%,100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        .dashboard-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 23px;
        }

        .dashboard-label {
          font-size: 10px;
          font-weight: 800;
          color: #94a3b8;
          letter-spacing: 1px;
        }

        .dashboard-top h3,
        .dashboard-bottom h3 {
          margin-top: 7px;
          font-size: 19px;
        }

        .live-badge {
          color: #16a34a;
          font-size: 11px;
          background: #f0fdf4;
          padding: 8px 10px;
          border-radius: 20px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .stat-card {
          border: 1px solid #edf0f5;
          padding: 17px;
          border-radius: 10px;
          transition: all .3s ease;
        }

        .stat-card:hover {
          transform: translateY(-6px) scale(1.025);
          border-color: #60a5fa;
          background: #f8fbff;
        }

        .stat-card span,
        .stat-card small {
          color: #94a3b8;
          font-size: 11px;
        }

        .stat-card h2 {
          font-size: 27px;
          margin: 10px 0 5px;
        }

        .dashboard-bottom {
          border: 1px solid #edf0f5;
          padding: 18px;
          border-radius: 10px;
          margin-top: 15px;
        }

        .chart {
          height: 105px;
          display: flex;
          align-items: end;
          gap: 10px;
          margin-top: 20px;
        }

        .chart-bar {
          flex: 1;
          background: #93b5ff;
          border-radius: 5px 5px 0 0;
          min-height: 8px;
          transform-origin: bottom;
          animation: barRise 1.4s cubic-bezier(.2,.8,.2,1) both;
        }

        .chart-bar:nth-child(3n) {
          background: #2563eb;
        }

        .chart-bar:nth-child(1) { animation-delay: .1s; }
        .chart-bar:nth-child(2) { animation-delay: .2s; }
        .chart-bar:nth-child(3) { animation-delay: .3s; }
        .chart-bar:nth-child(4) { animation-delay: .4s; }
        .chart-bar:nth-child(5) { animation-delay: .5s; }
        .chart-bar:nth-child(6) { animation-delay: .6s; }
        .chart-bar:nth-child(7) { animation-delay: .7s; }
        .chart-bar:nth-child(8) { animation-delay: .8s; }
        .chart-bar:nth-child(9) { animation-delay: .9s; }
        .chart-bar:nth-child(10) { animation-delay: 1s; }
        .chart-bar:nth-child(11) { animation-delay: 1.1s; }
        .chart-bar:nth-child(12) { animation-delay: 1.2s; }

        @keyframes barRise {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }

        .chart-labels {
          display: flex;
          justify-content: space-between;
          color: #94a3b8;
          font-size: 10px;
          margin-top: 8px;
        }

        /* SCROLL ANIMATIONS */

        .dynamic-reveal {
          opacity: 0;
          transform: translateY(45px);
          filter: blur(3px);
          transition:
            opacity .8s ease,
            transform .8s cubic-bezier(.2,.7,.3,1),
            filter .8s ease;
        }

        .dynamic-reveal.show {
          opacity: 1;
          transform: translateY(0);
          filter: blur(0);
        }

        /* TRUST STRIP */

        .trust-strip {
          padding: 35px 8%;
          text-align: center;
          border-bottom: 1px solid #edf0f5;
        }

        .trust-strip > p {
          color: #94a3b8;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin-bottom: 22px;
        }

        .trust-items {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 45px;
          color: #475569;
          font-weight: 700;
          font-size: 14px;
        }

        .trust-items span {
          transition: all .3s ease;
        }

        .trust-items span:hover {
          color: #2563eb;
          transform: translateY(-5px);
        }

        /* COMMON SECTIONS */

        .section {
          padding: 90px 8%;
        }

        .section-heading {
          text-align: center;
          max-width: 620px;
          margin: 0 auto 50px;
        }

        .section-heading h2,
        .cta-section h2 {
          font-size: clamp(30px,4vw,42px);
          letter-spacing: -1.3px;
          margin: 15px 0;
        }

        .section-heading p,
        .cta-section p {
          color: #64748b;
          line-height: 1.8;
          font-size: 15px;
        }

        /* FEATURES */

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 20px;
        }

        .feature-card {
          position: relative;
          overflow: hidden;
          padding: 27px;
          border: 1px solid #e8edf4;
          border-radius: 12px;
          transition: all .35s ease;
        }

        .feature-card:nth-child(1) { transition-delay: .05s; }
        .feature-card:nth-child(2) { transition-delay: .12s; }
        .feature-card:nth-child(3) { transition-delay: .19s; }
        .feature-card:nth-child(4) { transition-delay: .26s; }
        .feature-card:nth-child(5) { transition-delay: .33s; }
        .feature-card:nth-child(6) { transition-delay: .40s; }

        .feature-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: -110%;
          width: 70%;
          height: 100%;
          background: linear-gradient(
            100deg,
            transparent,
            rgba(37,99,235,.07),
            transparent
          );
          transition: left .65s ease;
          pointer-events: none;
        }

        .feature-card:hover::before {
          left: 130%;
        }

        .feature-card:hover {
          transform: translateY(-10px) scale(1.015);
          border-color: #60a5fa;
          box-shadow: 0 20px 40px rgba(37,99,235,.12);
        }

        .feature-icon {
          width: 48px;
          height: 48px;
          background: #eff6ff;
          border-radius: 10px;
          display: grid;
          place-items: center;
          font-size: 23px;
          transition: transform .4s ease;
        }

        .feature-card:hover .feature-icon {
          transform: rotate(-10deg) scale(1.15);
        }

        .feature-card h3 {
          margin: 20px 0 10px;
          font-size: 17px;
        }

        .feature-card p,
        .step p {
          color: #64748b;
          font-size: 14px;
          line-height: 1.8;
        }

        /* HOW IT WORKS */

        .how-section {
          padding: 85px 8%;
          background: #f8faff;
        }

        .steps {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 35px;
        }

        .step {
          background: white;
          padding: 30px;
          border-radius: 12px;
          border: 1px solid #edf0f5;
          transition: all .35s ease;
        }

        .step:hover {
          transform: translateY(-9px);
          box-shadow: 0 18px 35px rgba(37,99,235,.1);
        }

        .step > span {
          display: inline-block;
          color: #2563eb;
          font-weight: 800;
          font-size: 24px;
          transition: transform .3s ease;
        }

        .step:hover > span {
          transform: scale(1.2);
        }

        .step h3 {
          margin: 20px 0 10px;
        }

        /* PRICING */

        .pricing-grid {
          display: flex;
          justify-content: center;
          align-items: stretch;
        }

        .price-card {
          width: 100%;
          max-width: 440px;
          border: 1px solid #e2e8f0;
          border-radius: 13px;
          padding: 32px;
          position: relative;
          background: white;
          transition: all .4s ease;
        }

        .price-card.popular {
          border: 2px solid #2563eb;
          box-shadow: 0 15px 35px rgba(37,99,235,.1);
        }

        .price-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 25px 55px rgba(37,99,235,.15);
        }

        .popular-label {
          position: absolute;
          top: -13px;
          right: 20px;
          background: #2563eb;
          color: white;
          padding: 7px 12px;
          font-size: 10px;
          font-weight: 800;
          border-radius: 20px;
          animation: labelPulse 2.5s ease-in-out infinite;
        }

        @keyframes labelPulse {
          0%,100% {
            box-shadow: 0 0 0 rgba(37,99,235,0);
          }
          50% {
            box-shadow: 0 0 18px rgba(37,99,235,.35);
          }
        }

        .price-card h3 {
          font-size: 20px;
        }

        .price-card > p {
          color: #64748b;
          font-size: 13px;
          margin-top: 8px;
          line-height: 1.7;
        }

        .setup-price {
          margin-top: 28px;
          padding: 17px;
          background: #f8faff;
          border: 1px solid #e8edf4;
          border-radius: 10px;
        }

        .setup-price small {
          color: #64748b;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .6px;
          display: block;
          margin-bottom: 7px;
        }

        .setup-price h2 {
          font-size: 32px;
          font-weight: 800;
          color: #172033;
        }

        .setup-price span {
          font-size: 12px;
          color: #94a3b8;
          font-weight: 400;
        }

        .monthly-price {
          margin: 22px 0 25px;
        }

        .monthly-price small {
          display: block;
          color: #64748b;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .6px;
          margin-bottom: 7px;
        }

        .monthly-price h2 {
          font-size: 38px;
          font-weight: 800;
          color: #2563eb;
        }

        .monthly-price span {
          font-size: 13px;
          color: #94a3b8;
          font-weight: 400;
        }

        .price-button {
          display: block;
          text-align: center;
          padding: 14px;
          border: 1px solid #2563eb;
          color: #2563eb;
          font-weight: 700;
          border-radius: 8px;
          font-size: 14px;
          transition: all .3s ease;
        }

        .price-button:hover {
          background: #eff6ff;
          transform: translateY(-3px);
        }

        .popular .price-button {
          background: #2563eb;
          color: white;
        }

        .popular .price-button:hover {
          background: #1d4ed8;
        }

        .plan-features {
          margin-top: 25px;
          display: grid;
          gap: 15px;
          color: #475569;
          font-size: 13px;
        }

        .pricing-note {
          text-align: center;
          margin-top: 25px;
          color: #94a3b8;
          font-size: 12px;
          line-height: 1.7;
        }

        /* CTA */

        .cta-section {
          margin: 30px 8% 80px;
          padding: 70px 25px;
          text-align: center;
          border-radius: 18px;
          background: linear-gradient(
            120deg,
            #eff6ff,
            #dbeafe,
            #eff6ff
          );
          background-size: 200% 200%;
          animation: ctaGradient 8s ease infinite;
          transition: transform .4s ease;
        }

        @keyframes ctaGradient {
          0%,100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .cta-section h2 {
          max-width: 650px;
          margin: 18px auto;
        }

        .cta-section p {
          max-width: 550px;
          margin: 0 auto 25px;
        }

        .cta-section:hover {
          transform: translateY(-4px);
        }

        /* FOOTER */

        .footer {
          padding: 30px 8%;
          border-top: 1px solid #edf0f5;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .footer p,
        .footer > a:last-child {
          font-size: 12px;
          color: #64748b;
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr;
          }

          .hero-content {
            max-width: 650px;
          }

          .features-grid {
            grid-template-columns: repeat(2,1fr);
          }
        }

        @media (max-width: 600px) {
          .navbar {
            padding: 0 5%;
            height: 68px;
          }

          .nav-links {
            display: none;
          }

          .nav-button {
            padding: 11px 14px;
            font-size: 12px;
          }

          .hero {
            padding: 65px 5%;
            gap: 35px;
          }

          .hero-content h1 {
            font-size: 42px;
          }

          .dashboard {
            padding: 16px;
          }

          .dashboard-animation.show {
            animation: none;
          }

          .trust-strip {
            padding: 30px 5%;
          }

          .trust-items {
            gap: 18px;
          }

          .section,
          .how-section {
            padding: 65px 5%;
          }

          .features-grid,
          .steps {
            grid-template-columns: 1fr;
          }

          .pricing-grid {
            display: flex;
            justify-content: center;
          }

          .price-card {
            max-width: 100%;
            padding: 25px;
          }

          .cta-section {
            margin: 15px 5% 50px;
            padding: 55px 20px;
          }

          .footer {
            padding: 25px 5%;
            justify-content: center;
            text-align: center;
          }

          .feature-card:hover,
          .step:hover,
          .price-card:hover {
            transform: translateY(-4px);
          }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }

          .dynamic-reveal {
            opacity: 1;
            transform: none;
            filter: none;
          }
        }

      `}</style>

      <div className="app">

        {/* NAVBAR */}

        <nav className="navbar">

          <a href="#home" className="logo">
            <span className="logo-icon">P</span>
            PG<span className="logo-text">Manager</span>
          </a>

          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#pricing">Pricing</a>
          </div>

          <Link to="/get-started" className="nav-button">
            Get Started
          </Link>

        </nav>

        {/* HERO */}

        <section className="hero" id="home">

          <div className="hero-content">

            <div className="eyebrow">
              ✨ SMART MANAGEMENT FOR MODERN PGs
            </div>

            <h1>
              Manage your PG business.
              <span> The smarter way.</span>
            </h1>

            <p>
              One simple platform to manage tenants, rooms,
              rent, payments and your entire PG business.
              Spend less time managing records and more time
              growing your business.
            </p>

            <div className="hero-buttons">

              <Link to="/get-started" className="primary-button">
                Start Managing Today →
              </Link>

              <a href="#features" className="secondary-button">
                Explore Features
              </a>

            </div>

            <div className="hero-note">
              ✓ Easy to use &nbsp; ✓ Access from anywhere &nbsp;
              ✓ Built for PG owners
            </div>

          </div>

          {/* DASHBOARD */}

          <div className="dashboard dashboard-animation">

            <div className="dashboard-top">

              <div>
                <span className="dashboard-label">
                  OVERVIEW
                </span>

                <h3>Dashboard</h3>
              </div>

              <span className="live-badge">
                ● Live Overview
              </span>

            </div>

            <div className="stats-grid">

              <div className="stat-card">
                <span>Total Tenants</span>
                <h2>128</h2>
                <small>Across all properties</small>
              </div>

              <div className="stat-card">
                <span>Occupied Beds</span>
                <h2>86%</h2>
                <small>128 of 150 beds</small>
              </div>

              <div className="stat-card">
                <span>Rent Collected</span>
                <h2>₹1.8L</h2>
                <small>This month</small>
              </div>

              <div className="stat-card">
                <span>Pending Rent</span>
                <h2>₹24K</h2>
                <small>Needs attention</small>
              </div>

            </div>

            <div className="dashboard-bottom">

              <span className="dashboard-label">
                MONTHLY COLLECTION
              </span>

              <h3>Rent Overview</h3>

              <div className="chart">
                {chartBars.map((height, index) => (
                  <div
                    key={index}
                    className="chart-bar"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>

              <div className="chart-labels">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
              </div>

            </div>

          </div>

        </section>

        {/* TRUST STRIP */}

        <section className="trust-strip dynamic-reveal">

          <p>
            EVERYTHING YOU NEED TO RUN YOUR PG BUSINESS
          </p>

          <div className="trust-items">
            <span>🏢 Properties</span>
            <span>🛏️ Rooms</span>
            <span>👥 Tenants</span>
            <span>💳 Rent</span>
            <span>📈 Reports</span>
          </div>

        </section>

        {/* FEATURES */}

        <section className="section" id="features">

          <div className="section-heading dynamic-reveal">

            <span className="eyebrow">
              POWERFUL FEATURES
            </span>

            <h2>Everything under one roof.</h2>

            <p>
              No more registers, spreadsheets or scattered records.
              Manage your PG operations from one place.
            </p>

          </div>

          <div className="features-grid">

            {features.map((feature) => (
              <div
                className="feature-card dynamic-reveal"
                key={feature.title}
              >

                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

              </div>
            ))}

          </div>

        </section>

        {/* HOW IT WORKS */}

        <section className="how-section" id="how-it-works">

          <div className="section-heading dynamic-reveal">

            <span className="eyebrow">
              SIMPLE PROCESS
            </span>

            <h2>Get started in three steps.</h2>

            <p>
              Spend less time learning software and more time
              running your business.
            </p>

          </div>

          <div className="steps">

            <div className="step dynamic-reveal">
              <span>01</span>
              <h3>Create your account</h3>
              <p>
                Sign up and set up your PG business profile.
              </p>
            </div>

            <div className="step dynamic-reveal">
              <span>02</span>
              <h3>Add your properties</h3>
              <p>
                Add rooms, beds, tenants and rent details.
              </p>
            </div>

            <div className="step dynamic-reveal">
              <span>03</span>
              <h3>Manage everything</h3>
              <p>
                Track rent, occupancy and business performance.
              </p>
            </div>

          </div>

        </section>

        {/* PRICING */}

        <section className="section" id="pricing">

          <div className="section-heading dynamic-reveal">

            <span className="eyebrow">
              SIMPLE PRICING
            </span>

            <h2>Everything you need. One simple plan.</h2>

            <p>
              Get started with a one-time setup cost of ₹4,999
              and enjoy all PG management features for just
              ₹1,499 per month.
            </p>

          </div>

          <div className="pricing-grid">

            <div className="price-card popular dynamic-reveal">

              <div className="popular-label">
                ALL-IN-ONE PLAN
              </div>

              <h3>{plan.name}</h3>

              <p>{plan.description}</p>

              <div className="setup-price">

                <small>INITIAL SETUP COST</small>

                <h2>
                  ₹{plan.setupCost}
                  <span> / one-time</span>
                </h2>

              </div>

              <div className="monthly-price">

                <small>MONTHLY SUBSCRIPTION</small>

                <h2>
                  ₹{plan.price}
                  <span> / month</span>
                </h2>

              </div>

              <Link to="/get-started" className="price-button">
                Get Started →
              </Link>

              <div className="plan-features">

                {plan.features.map((item) => (
                  <div key={item}>
                    ✓ &nbsp; {item}
                  </div>
                ))}

              </div>

            </div>

          </div>

          <p className="pricing-note">
            ₹4,999 one-time setup + ₹1,499 monthly subscription.
            Taxes, if applicable, will be additional.
          </p>

        </section>

        {/* CTA */}

        <section className="cta-section dynamic-reveal" id="contact">

          <span className="eyebrow">
            READY TO SIMPLIFY YOUR BUSINESS?
          </span>

          <h2>
            Your PG business deserves better management.
          </h2>

          <p>
            Take control of your tenants, rooms and rent
            with one easy-to-use platform.
          </p>

          <a
            href="mailto:hello@pgmanager.in"
            className="primary-button"
          >
            Contact Us →
          </a>

        </section>

        {/* FOOTER */}

        <footer className="footer">

          <a href="#home" className="logo">
            <span className="logo-icon">P</span>
            PG<span className="logo-text">Manager</span>
          </a>

          <p>
            © {new Date().getFullYear()} PG Manager.
            All rights reserved.
          </p>

          <a href="#home">
            Back to top ↑
          </a>

        </footer>

      </div>
    </>
  );
}

export default Home;
