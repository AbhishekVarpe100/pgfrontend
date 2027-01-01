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
          scroll-padding-top: 90px;
        }

        body {
          font-family: Inter, Arial, sans-serif;
          background: #050816;
          color: #f8fafc;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        button {
          font-family: inherit;
        }

        /* MAIN APPLICATION */

        .app {
          position: relative;
          isolation: isolate;
          min-height: 100vh;
          overflow: hidden;
          background: #050816;
          color: #f8fafc;
        }

        /* ANIMATED BACKGROUND */

        .neon-background {
          position: fixed;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: -1;
          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(30, 64, 175, .22),
              transparent 55%
            ),
            radial-gradient(
              ellipse at 0% 100%,
              rgba(91, 33, 182, .18),
              transparent 45%
            ),
            #050816;
        }

        .neon-grid {
          position: absolute;
          inset: 0;
          opacity: .15;

          background-image:
            linear-gradient(
              rgba(56, 189, 248, .16) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(56, 189, 248, .16) 1px,
              transparent 1px
            );

          background-size: 55px 55px;

          mask-image: linear-gradient(
            to bottom,
            black,
            transparent 95%
          );
        }

        .neon-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: .23;
          animation: orbMovement 16s ease-in-out infinite alternate;
        }

        .neon-orb-one {
          width: 450px;
          height: 450px;
          background: #2563eb;
          top: 5%;
          left: -180px;
        }

        .neon-orb-two {
          width: 500px;
          height: 500px;
          background: #7c3aed;
          right: -200px;
          top: 30%;
          animation-delay: -5s;
        }

        .neon-orb-three {
          width: 400px;
          height: 400px;
          background: #0891b2;
          bottom: -150px;
          left: 35%;
          animation-delay: -9s;
        }

        @keyframes orbMovement {
          0% {
            transform: translate(0, 0) scale(.9);
          }

          50% {
            transform: translate(80px, -50px) scale(1.15);
          }

          100% {
            transform: translate(-40px, 40px) scale(1);
          }
        }

        /* ANIMATED RINGS */

        .neon-ring {
          position: absolute;
          border: 1px solid rgba(56, 189, 248, .13);
          border-radius: 50%;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          animation: ringRotate 45s linear infinite;
        }

        .neon-ring-one {
          width: 650px;
          height: 650px;
        }

        .neon-ring-two {
          width: 900px;
          height: 900px;
          border-color: rgba(168, 85, 247, .12);
          animation-direction: reverse;
          animation-duration: 65s;
        }

        .neon-ring-three {
          width: 1200px;
          height: 1200px;
          border-style: dashed;
          border-color: rgba(56, 189, 248, .08);
          animation-duration: 85s;
        }

        @keyframes ringRotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }

          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        /* PARTICLES */

        .neon-particle {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #7dd3fc;
          box-shadow: 0 0 15px #38bdf8;
          animation: particleFloat 10s linear infinite;
        }

        .particle-one {
          top: 20%;
          left: 12%;
        }

        .particle-two {
          top: 45%;
          left: 85%;
          animation-delay: -3s;
        }

        .particle-three {
          top: 75%;
          left: 30%;
          animation-delay: -5s;
        }

        .particle-four {
          top: 85%;
          left: 70%;
          animation-delay: -7s;
        }

        .particle-five {
          top: 15%;
          left: 65%;
          animation-delay: -2s;
        }

        @keyframes particleFloat {
          0% {
            transform: translateY(0) scale(.5);
            opacity: 0;
          }

          30% {
            opacity: 1;
          }

          100% {
            transform: translateY(-180px) scale(1.5);
            opacity: 0;
          }
        }

        /* NAVBAR */

        .navbar {
          height: 78px;
          padding: 0 8%;
          display: flex;
          align-items: center;
          justify-content: space-between;

          background: rgba(5, 8, 22, .82);
          backdrop-filter: blur(22px);

          border-bottom: 1px solid rgba(56, 189, 248, .15);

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
          color: #f8fafc;
        }

        .logo-text {
          color: #38bdf8;
        }

        .logo-icon {
          background: linear-gradient(
            135deg,
            #0284c7,
            #2563eb
          );

          color: white;
          border-radius: 9px;
          padding: 7px 11px;
          margin-right: 5px;

          box-shadow: 0 0 20px rgba(14, 165, 233, .35);
        }

        .nav-links {
          display: flex;
          gap: 35px;
          color: #94a3b8;
          font-size: 14px;
          font-weight: 600;
        }

        .nav-links a {
          transition: color .25s ease;
        }

        .nav-links a:hover {
          color: #38bdf8;
          text-shadow: 0 0 12px rgba(56, 189, 248, .7);
        }

        /* BUTTONS */

        .nav-button,
        .primary-button {
          background: linear-gradient(
            110deg,
            #0284c7,
            #2563eb
          );

          color: white;
          padding: 13px 22px;
          border-radius: 9px;
          font-size: 14px;
          font-weight: 700;

          display: inline-block;
          position: relative;
          overflow: hidden;

          border: 1px solid rgba(125, 211, 252, .35);

          box-shadow: 0 0 22px rgba(14, 165, 233, .2);

          transition: all .3s ease;
        }

        .nav-button:hover,
        .primary-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 0 35px rgba(14, 165, 233, .55);
          filter: brightness(1.15);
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
            rgba(255, 255, 255, .35),
            transparent
          );

          transition: left .6s ease;
          pointer-events: none;
        }

        .nav-button:hover::after,
        .primary-button:hover::after {
          left: 130%;
        }

        /* HERO SECTION */

        .hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          background:
            radial-gradient(
              ellipse at 80% 20%,
              rgba(14, 165, 233, .16),
              transparent 45%
            ),
            linear-gradient(
              125deg,
              rgba(10, 20, 48, .92),
              rgba(12, 17, 43, .85),
              rgba(25, 15, 54, .9)
            );

          padding: 85px 8%;

          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;

          border-bottom: 1px solid rgba(56, 189, 248, .13);
        }

        .hero::before {
          content: "";
          position: absolute;
          width: 450px;
          height: 450px;
          border-radius: 50%;

          background: rgba(37, 99, 235, .15);

          top: -180px;
          right: -100px;

          filter: blur(50px);
          z-index: -1;

          animation: heroBlob 12s ease-in-out infinite alternate;
        }

        .hero::after {
          content: "";
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;

          background: rgba(147, 51, 234, .12);

          bottom: -160px;
          left: 20%;

          filter: blur(50px);
          z-index: -1;

          animation: heroBlob 15s ease-in-out infinite alternate-reverse;
        }

        @keyframes heroBlob {
          from {
            transform: translate(0, 0) scale(.9);
          }

          to {
            transform: translate(60px, -50px) scale(1.2);
          }
        }

        .eyebrow {
          display: inline-block;
          color: #38bdf8;
          font-size: 12px;
          letter-spacing: 1.5px;
          font-weight: 800;
          text-shadow: 0 0 15px rgba(56, 189, 248, .4);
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
          font-size: clamp(40px, 5vw, 59px);
          line-height: 1.12;
          letter-spacing: -2px;
          margin: 23px 0;
          max-width: 580px;

          background: linear-gradient(
            110deg,
            #ffffff,
            #7dd3fc,
            #a5b4fc,
            #ffffff
          );

          background-size: 250%;
          color: transparent;
          background-clip: text;

          animation: headingGradient 7s linear infinite;
        }

        @keyframes headingGradient {
          to {
            background-position: 250% center;
          }
        }

        .hero-content h1 span {
          color: #38bdf8;
          display: block;
        }

        .hero-content > p {
          color: #a5b4cf;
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
          border: 1px solid rgba(56, 189, 248, .35);
          color: #bae6fd;

          background: rgba(14, 165, 233, .07);

          border-radius: 9px;
          padding: 13px 22px;

          font-size: 14px;
          font-weight: 700;

          transition: all .3s ease;
        }

        .secondary-button:hover {
          background: rgba(14, 165, 233, .2);
          border-color: #38bdf8;
          transform: translateY(-3px);
          box-shadow: 0 0 25px rgba(14, 165, 233, .2);
        }

        .hero-note {
          margin-top: 25px;
          color: #94a3b8;
          font-size: 12px;
          line-height: 1.8;
        }

        /* DASHBOARD */

        .dashboard {
          position: relative;
          overflow: hidden;

          background: rgba(15, 23, 42, .78);

          border: 1px solid rgba(56, 189, 248, .25);
          border-radius: 18px;
          padding: 25px;

          backdrop-filter: blur(25px);

          box-shadow:
            0 25px 70px rgba(0, 0, 0, .35),
            0 0 35px rgba(14, 165, 233, .09);

          transition: box-shadow .4s ease;
        }

        .dashboard::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            130deg,
            rgba(56, 189, 248, .06),
            transparent 45%,
            rgba(168, 85, 247, .06)
          );
          pointer-events: none;
        }

        .dashboard:hover {
          box-shadow:
            0 30px 85px rgba(0, 0, 0, .45),
            0 0 45px rgba(14, 165, 233, .18);
        }

        .dashboard-animation.show {
          animation: dashboardFloat 5s ease-in-out infinite;
        }

        @keyframes dashboardFloat {
          0%, 100% {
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
          color: #38bdf8;
          letter-spacing: 1.3px;
        }

        .dashboard-top h3,
        .dashboard-bottom h3 {
          margin-top: 7px;
          font-size: 19px;
          color: #f8fafc;
        }

        .live-badge {
          color: #4ade80;
          font-size: 11px;

          background: rgba(34, 197, 94, .1);
          border: 1px solid rgba(34, 197, 94, .25);

          padding: 8px 10px;
          border-radius: 20px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .stat-card {
          background: rgba(30, 41, 59, .65);
          border: 1px solid rgba(148, 163, 184, .13);

          padding: 17px;
          border-radius: 11px;

          transition: all .3s ease;
        }

        .stat-card:hover {
          transform: translateY(-6px) scale(1.025);
          border-color: rgba(56, 189, 248, .6);
          background: rgba(30, 58, 95, .65);

          box-shadow: 0 0 22px rgba(14, 165, 233, .13);
        }

        .stat-card span,
        .stat-card small {
          color: #94a3b8;
          font-size: 11px;
        }

        .stat-card h2 {
          font-size: 27px;
          color: #f8fafc;
          margin: 10px 0 5px;
        }

        .dashboard-bottom {
          background: rgba(30, 41, 59, .5);
          border: 1px solid rgba(148, 163, 184, .13);

          padding: 18px;
          border-radius: 11px;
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
          background: linear-gradient(
            to top,
            #0369a1,
            #38bdf8
          );

          border-radius: 5px 5px 0 0;
          min-height: 8px;
          transform-origin: bottom;

          box-shadow: 0 0 12px rgba(56, 189, 248, .25);

          animation: barRise 1.4s cubic-bezier(.2,.8,.2,1) both;
        }

        .chart-bar:nth-child(3n) {
          background: linear-gradient(
            to top,
            #6d28d9,
            #c084fc
          );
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
          from {
            transform: scaleY(0);
          }

          to {
            transform: scaleY(1);
          }
        }

        .chart-labels {
          display: flex;
          justify-content: space-between;
          color: #64748b;
          font-size: 10px;
          margin-top: 8px;
        }

        /* SCROLL ANIMATIONS */

        .dynamic-reveal {
          opacity: 0;
          transform: translateY(45px);
          filter: blur(4px);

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

          background: rgba(15, 23, 42, .6);
          border-bottom: 1px solid rgba(56, 189, 248, .13);
        }

        .trust-strip > p {
          color: #64748b;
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

          color: #cbd5e1;
          font-weight: 700;
          font-size: 14px;
        }

        .trust-items span {
          transition: all .3s ease;
        }

        .trust-items span:hover {
          color: #38bdf8;
          transform: translateY(-5px);
          text-shadow: 0 0 15px rgba(56, 189, 248, .5);
        }

        /* COMMON SECTIONS */

        .section {
          padding: 90px 8%;
          background: rgba(5, 8, 22, .35);
        }

        .section-heading {
          text-align: center;
          max-width: 620px;
          margin: 0 auto 50px;
        }

        .section-heading h2,
        .cta-section h2 {
          color: #f8fafc;
          font-size: clamp(30px, 4vw, 42px);
          letter-spacing: -1.3px;
          margin: 15px 0;
        }

        .section-heading p,
        .cta-section p {
          color: #94a3b8;
          line-height: 1.8;
          font-size: 15px;
        }

        /* FEATURES */

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .feature-card {
          position: relative;
          overflow: hidden;

          padding: 27px;

          background: rgba(15, 23, 42, .72);
          border: 1px solid rgba(148, 163, 184, .15);
          border-radius: 14px;

          backdrop-filter: blur(18px);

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
          inset: 0;

          background: linear-gradient(
            120deg,
            transparent,
            rgba(56, 189, 248, .09),
            transparent
          );

          transform: translateX(-110%);
          transition: transform .7s ease;
          pointer-events: none;
        }

        .feature-card:hover::before {
          transform: translateX(110%);
        }

        .feature-card:hover {
          transform: translateY(-10px) scale(1.015);

          border-color: rgba(56, 189, 248, .55);

          box-shadow:
            0 20px 45px rgba(0, 0, 0, .25),
            0 0 30px rgba(14, 165, 233, .13);
        }

        .feature-icon {
          width: 48px;
          height: 48px;

          background: rgba(14, 165, 233, .12);
          border: 1px solid rgba(56, 189, 248, .2);

          border-radius: 12px;

          display: grid;
          place-items: center;

          font-size: 23px;

          transition: transform .4s ease;
        }

        .feature-card:hover .feature-icon {
          transform: rotate(-10deg) scale(1.15);
          box-shadow: 0 0 20px rgba(56, 189, 248, .18);
        }

        .feature-card h3 {
          color: #f1f5f9;
          margin: 20px 0 10px;
          font-size: 17px;
        }

        .feature-card p,
        .step p {
          color: #94a3b8;
          font-size: 14px;
          line-height: 1.8;
        }

        /* HOW IT WORKS */

        .how-section {
          padding: 85px 8%;

          background:
            linear-gradient(
              120deg,
              rgba(15, 23, 42, .8),
              rgba(30, 27, 75, .45),
              rgba(15, 23, 42, .8)
            );

          border-top: 1px solid rgba(56, 189, 248, .12);
          border-bottom: 1px solid rgba(56, 189, 248, .12);
        }

        .steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 35px;
        }

        .step {
          background: rgba(15, 23, 42, .8);
          padding: 30px;

          border-radius: 14px;
          border: 1px solid rgba(148, 163, 184, .16);

          backdrop-filter: blur(18px);

          transition: all .35s ease;
        }

        .step:hover {
          transform: translateY(-9px);

          border-color: rgba(56, 189, 248, .5);

          box-shadow: 0 20px 40px rgba(14, 165, 233, .1);
        }

        .step > span {
          display: inline-block;
          color: #38bdf8;
          font-weight: 800;
          font-size: 24px;

          text-shadow: 0 0 18px rgba(56, 189, 248, .5);

          transition: transform .3s ease;
        }

        .step:hover > span {
          transform: scale(1.2);
        }

        .step h3 {
          color: #f8fafc;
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

          border: 1px solid rgba(56, 189, 248, .25);
          border-radius: 16px;

          padding: 32px;
          position: relative;

          background: rgba(15, 23, 42, .8);

          backdrop-filter: blur(25px);

          box-shadow:
            0 20px 60px rgba(0, 0, 0, .3),
            0 0 35px rgba(14, 165, 233, .08);

          transition: all .4s ease;
        }

        .price-card.popular {
          border: 1px solid rgba(56, 189, 248, .6);

          box-shadow:
            0 15px 45px rgba(14, 165, 233, .12),
            inset 0 0 35px rgba(14, 165, 233, .035);
        }

        .price-card:hover {
          transform: translateY(-12px);

          box-shadow:
            0 25px 65px rgba(0, 0, 0, .4),
            0 0 40px rgba(14, 165, 233, .18);
        }

        .popular-label {
          position: absolute;
          top: -13px;
          right: 20px;

          background: linear-gradient(
            100deg,
            #0284c7,
            #2563eb
          );

          color: white;
          padding: 7px 12px;

          font-size: 10px;
          font-weight: 800;

          border-radius: 20px;

          box-shadow: 0 0 20px rgba(14, 165, 233, .35);

          animation: labelPulse 2.5s ease-in-out infinite;
        }

        @keyframes labelPulse {
          0%, 100% {
            box-shadow: 0 0 10px rgba(37, 99, 235, .15);
          }

          50% {
            box-shadow: 0 0 25px rgba(37, 99, 235, .6);
          }
        }

        .price-card h3 {
          color: #f8fafc;
          font-size: 20px;
        }

        .price-card > p {
          color: #94a3b8;
          font-size: 13px;
          margin-top: 8px;
          line-height: 1.7;
        }

        .setup-price {
          margin-top: 28px;
          padding: 17px;

          background: rgba(30, 41, 59, .7);
          border: 1px solid rgba(148, 163, 184, .15);

          border-radius: 11px;
        }

        .setup-price small {
          color: #94a3b8;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .6px;

          display: block;
          margin-bottom: 7px;
        }

        .setup-price h2 {
          font-size: 32px;
          font-weight: 800;
          color: #f8fafc;
        }

        .setup-price span {
          font-size: 12px;
          color: #64748b;
          font-weight: 400;
        }

        .monthly-price {
          margin: 22px 0 25px;
        }

        .monthly-price small {
          display: block;
          color: #94a3b8;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .6px;
          margin-bottom: 7px;
        }

        .monthly-price h2 {
          font-size: 38px;
          font-weight: 800;
          color: #38bdf8;

          text-shadow: 0 0 20px rgba(56, 189, 248, .2);
        }

        .monthly-price span {
          font-size: 13px;
          color: #64748b;
          font-weight: 400;
        }

        .price-button {
          display: block;
          text-align: center;
          padding: 14px;

          border: 1px solid #0ea5e9;
          color: #7dd3fc;

          background: rgba(14, 165, 233, .08);

          font-weight: 700;
          border-radius: 9px;
          font-size: 14px;

          transition: all .3s ease;
        }

        .price-button:hover {
          background: #0284c7;
          color: white;

          transform: translateY(-3px);

          box-shadow: 0 0 25px rgba(14, 165, 233, .35);
        }

        .popular .price-button {
          background: linear-gradient(
            110deg,
            #0284c7,
            #2563eb
          );

          color: white;
        }

        .popular .price-button:hover {
          box-shadow: 0 0 35px rgba(14, 165, 233, .5);
        }

        .plan-features {
          margin-top: 25px;
          display: grid;
          gap: 15px;

          color: #cbd5e1;
          font-size: 13px;
        }

        .plan-features > div {
          transition: transform .25s ease;
        }

        .plan-features > div:hover {
          transform: translateX(5px);
          color: #7dd3fc;
        }

        .pricing-note {
          text-align: center;
          margin-top: 25px;
          color: #64748b;
          font-size: 12px;
          line-height: 1.7;
        }

        /* CTA */

        .cta-section {
          position: relative;
          overflow: hidden;

          margin: 30px 8% 80px;
          padding: 70px 25px;

          text-align: center;

          border-radius: 18px;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(14, 165, 233, .2),
              transparent 60%
            ),
            linear-gradient(
              120deg,
              rgba(15, 23, 42, .95),
              rgba(30, 27, 75, .85)
            );

          border: 1px solid rgba(56, 189, 248, .3);

          box-shadow:
            0 20px 60px rgba(0, 0, 0, .25),
            inset 0 0 40px rgba(14, 165, 233, .04);

          transition: transform .4s ease;
        }

        .cta-section::before {
          content: "";
          position: absolute;

          width: 300px;
          height: 300px;

          background: rgba(14, 165, 233, .12);
          filter: blur(70px);

          border-radius: 50%;

          top: -150px;
          left: 50%;

          transform: translateX(-50%);

          pointer-events: none;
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

          box-shadow:
            0 25px 70px rgba(0, 0, 0, .3),
            0 0 35px rgba(14, 165, 233, .12);
        }

        /* FOOTER */

        .footer {
          padding: 30px 8%;

          border-top: 1px solid rgba(56, 189, 248, .13);

          display: flex;
          justify-content: space-between;
          align-items: center;

          gap: 20px;
          flex-wrap: wrap;

          background: rgba(5, 8, 22, .9);
        }

        .footer p,
        .footer > a:last-child {
          font-size: 12px;
          color: #64748b;
        }

        .footer > a:last-child {
          transition: color .3s ease;
        }

        .footer > a:last-child:hover {
          color: #38bdf8;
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
            grid-template-columns: repeat(2, 1fr);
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

          .neon-ring-three {
            width: 750px;
            height: 750px;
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

        {/* ANIMATED BACKGROUND */}

        <div className="neon-background">

          <div className="neon-grid" />

          <div className="neon-orb neon-orb-one" />
          <div className="neon-orb neon-orb-two" />
          <div className="neon-orb neon-orb-three" />

          <div className="neon-ring neon-ring-one" />
          <div className="neon-ring neon-ring-two" />
          <div className="neon-ring neon-ring-three" />

          <div className="neon-particle particle-one" />
          <div className="neon-particle particle-two" />
          <div className="neon-particle particle-three" />
          <div className="neon-particle particle-four" />
          <div className="neon-particle particle-five" />

        </div>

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
              <span>The smarter way.</span>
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