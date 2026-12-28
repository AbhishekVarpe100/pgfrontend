
import React, { useEffect } from "react";
import { Link } from "react-router-dom";

function Get_Started() {

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("gs-show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document
      .querySelectorAll(".gs-reveal")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="getstarted-page">

      <style>{`

        * {
          box-sizing: border-box;
        }

        .getstarted-page {
          min-height: 100vh;
          background: #f4f7fc;
          font-family: Inter, Arial, sans-serif;
          color: #172554;
          overflow: hidden;
        }

        /* NAVBAR */

        .gs-navbar {
          min-height: 76px;
          padding: 0 8%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255,255,255,.94);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid #e5eaf2;
          position: sticky;
          top: 0;
          z-index: 100;
          animation: gsNavEnter .7s ease both;
        }

        @keyframes gsNavEnter {
          from {
            opacity: 0;
            transform: translateY(-25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .gs-logo {
          font-size: 24px;
          font-weight: 800;
          color: #2563eb;
          text-decoration: none;
          transition: .3s;
        }

        .gs-logo:hover {
          transform: scale(1.04);
        }

        .gs-nav-actions {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .gs-login {
          color: #334155;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: color .3s;
        }

        .gs-login:hover {
          color: #2563eb;
        }

        .gs-back {
          background: #eff6ff;
          color: #2563eb;
          border: 1px solid #dbeafe;
          padding: 11px 18px;
          border-radius: 9px;
          font-weight: 600;
          text-decoration: none;
          transition: all .3s ease;
        }

        .gs-back:hover {
          background: #2563eb;
          color: white;
          transform: translateY(-3px);
        }

        /* MAIN BACKGROUND */

        .gs-container {
          max-width: 1050px;
          margin: auto;
          padding: 75px 22px;
          position: relative;
          isolation: isolate;
        }

        .gs-container::before,
        .gs-container::after {
          content: "";
          position: absolute;
          border-radius: 50%;
          z-index: -1;
          pointer-events: none;
        }

        .gs-container::before {
          width: 350px;
          height: 350px;
          background: rgba(37,99,235,.09);
          filter: blur(5px);
          top: 30px;
          left: -200px;
          animation: gsBlob 10s ease-in-out infinite;
        }

        .gs-container::after {
          width: 300px;
          height: 300px;
          background: rgba(96,165,250,.12);
          filter: blur(5px);
          bottom: 0;
          right: -150px;
          animation: gsBlob 12s ease-in-out infinite reverse;
        }

        @keyframes gsBlob {
          0%,100% {
            transform: translate(0,0) scale(1);
          }
          50% {
            transform: translate(35px,-30px) scale(1.15);
          }
        }

        /* HEADING */

        .gs-heading {
          text-align: center;
          margin-bottom: 48px;
          animation: gsHeadingEnter 1s ease both;
        }

        @keyframes gsHeadingEnter {
          from {
            opacity: 0;
            transform: translateY(35px);
            filter: blur(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        .gs-tag {
          display: inline-block;
          background: #dbeafe;
          color: #2563eb;
          padding: 8px 15px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
          margin-bottom: 18px;
          animation: gsTagPulse 3s ease-in-out infinite;
        }

        @keyframes gsTagPulse {
          0%,100% {
            box-shadow: 0 0 0 rgba(37,99,235,0);
          }
          50% {
            box-shadow: 0 0 20px rgba(37,99,235,.18);
          }
        }

        .gs-heading h1 {
          font-size: clamp(30px,5vw,43px);
          line-height: 1.2;
          margin: 0 0 16px;
          color: #0f172a;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .gs-heading p {
          color: #64748b;
          font-size: 16px;
          line-height: 1.7;
          max-width: 600px;
          margin: auto;
        }

        /* SCROLL REVEAL */

        .gs-reveal {
          opacity: 0;
          transform: translateY(50px);
          filter: blur(3px);
          transition:
            opacity .85s ease,
            transform .85s cubic-bezier(.2,.7,.3,1),
            filter .85s ease;
        }

        .gs-reveal.gs-show {
          opacity: 1;
          transform: translateY(0);
          filter: blur(0);
        }

        /* CARDS */

        .gs-cards {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 25px;
        }

        .gs-card {
          background: white;
          padding: 35px;
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 10px 35px rgba(15,23,42,.05);
          transition:
            transform .4s ease,
            box-shadow .4s ease,
            border-color .4s ease;
          display: flex;
          flex-direction: column;
          min-width: 0;
          position: relative;
          overflow: hidden;
        }

        .gs-card:nth-child(1) {
          transition-delay: .1s;
        }

        .gs-card:nth-child(2) {
          transition-delay: .25s;
        }

        .gs-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 80%;
          height: 100%;
          background: linear-gradient(
            100deg,
            transparent,
            rgba(37,99,235,.06),
            transparent
          );
          transition: left .7s ease;
          pointer-events: none;
        }

        .gs-card:hover::before {
          left: 130%;
        }

        .gs-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 25px 55px rgba(37,99,235,.13);
          border-color: #93c5fd;
        }

        /* ICON */

        .gs-icon {
          width: 65px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eff6ff;
          border-radius: 16px;
          font-size: 32px;
          margin-bottom: 23px;
          transition: all .4s ease;
        }

        .gs-card:hover .gs-icon {
          transform: rotate(-10deg) scale(1.15);
          background: #dbeafe;
        }

        /* CARD TEXT */

        .gs-card h2 {
          color: #0f172a;
          font-size: 23px;
          margin: 0 0 12px;
        }

        .gs-card > p {
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
          margin: 0 0 25px;
          min-height: 48px;
        }

        /* FEATURES */

        .gs-features {
          list-style: none;
          padding: 0;
          margin: 0 0 30px;
          flex: 1;
        }

        .gs-features li {
          display: flex;
          gap: 11px;
          align-items: center;
          color: #334155;
          font-size: 14px;
          margin-bottom: 16px;
          transition: transform .25s ease;
        }

        .gs-card:hover .gs-features li {
          transform: translateX(3px);
        }

        .gs-check {
          color: #16a34a;
          font-weight: 800;
          font-size: 17px;
          flex-shrink: 0;
        }

        /* BUTTONS */

        .gs-btn {
          display: block;
          width: 100%;
          box-sizing: border-box;
          padding: 15px;
          border-radius: 10px;
          border: none;
          background: #2563eb;
          color: white;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all .3s ease;
          text-align: center;
          text-decoration: none;
          position: relative;
          overflow: hidden;
        }

        .gs-btn::after {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 70%;
          height: 100%;
          background: linear-gradient(
            100deg,
            transparent,
            rgba(255,255,255,.35),
            transparent
          );
          transition: left .6s ease;
          pointer-events: none;
        }

        .gs-btn:hover::after {
          left: 130%;
        }

        .gs-btn:hover {
          background: #1d4ed8;
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(37,99,235,.25);
        }

        .gs-tenant-btn {
          background: #0f172a;
        }

        .gs-tenant-btn:hover {
          background: #1e293b;
          box-shadow: 0 10px 25px rgba(15,23,42,.2);
        }

        /* FOOTER */

        .gs-footer {
          text-align: center;
          padding: 25px;
          color: #94a3b8;
          font-size: 13px;
          border-top: 1px solid #e5eaf2;
          background: white;
        }

        /* MOBILE */

        @media(max-width: 700px) {

          .gs-cards {
            grid-template-columns: 1fr;
          }

          .gs-container {
            padding: 45px 18px;
          }

          .gs-card {
            padding: 27px;
          }

          .gs-navbar {
            padding: 0 18px;
          }

          .gs-logo {
            font-size: 20px;
          }

          .gs-heading {
            margin-bottom: 35px;
          }

          .gs-card:hover {
            transform: translateY(-5px);
          }

        }

        @media(max-width: 380px) {

          .gs-nav-actions {
            gap: 10px;
          }

          .gs-back {
            padding: 9px 11px;
          }

          .gs-logo {
            font-size: 18px;
          }

          .gs-login {
            font-size: 13px;
          }

        }

        /* ACCESSIBILITY */

        @media(prefers-reduced-motion: reduce) {

          *,
          *::before,
          *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }

          .gs-reveal {
            opacity: 1;
            transform: none;
            filter: none;
          }

        }

      `}</style>

      {/* NAVBAR */}

      <nav className="gs-navbar">

        <Link to="/" className="gs-logo">
          PG Manager
        </Link>

        <div className="gs-nav-actions">

          <Link to="/login" className="gs-login">
            Login
          </Link>

          <Link to="/" className="gs-back">
            ← Home
          </Link>

        </div>

      </nav>

      {/* MAIN CONTENT */}

      <main className="gs-container">

        <div className="gs-heading">

          <span className="gs-tag">
            GET STARTED
          </span>

          <h1>Welcome to PG Manager</h1>

          <p>
            Manage your PG business or access your tenant
            account with one simple platform. Select your
            account type to continue.
          </p>

        </div>

        <div className="gs-cards">

          {/* OWNER CARD */}

          <div className="gs-card gs-reveal">

            <div className="gs-icon">
              🏢
            </div>

            <h2>I'm a PG Owner</h2>

            <p>
              Simplify your PG business. Manage properties,
              tenants, rooms, rent payments and business
              reports from one dashboard.
            </p>

            <ul className="gs-features">

              <li>
                <span className="gs-check">✓</span>
                Manage multiple PG properties
              </li>

              <li>
                <span className="gs-check">✓</span>
                Manage tenants and room allocation
              </li>

              <li>
                <span className="gs-check">✓</span>
                Track rent and pending payments
              </li>

              <li>
                <span className="gs-check">✓</span>
                View business reports and expenses
              </li>

            </ul>

            <Link
              className="gs-btn"
              to="/register/owner"
            >
              Register as PG Owner →
            </Link>

          </div>

          {/* TENANT CARD */}

          <div className="gs-card gs-reveal">

            <div className="gs-icon">
              👤
            </div>

            <h2>I'm a Tenant</h2>

            <p>
              Access your PG information, check rent details,
              view payment history and manage your account
              conveniently.
            </p>

            <ul className="gs-features">

              <li>
                <span className="gs-check">✓</span>
                View your room and PG details
              </li>

              <li>
                <span className="gs-check">✓</span>
                Check rent payment status
              </li>

              <li>
                <span className="gs-check">✓</span>
                View payment history
              </li>

              <li>
                <span className="gs-check">✓</span>
                Access your tenant dashboard
              </li>

            </ul>

            <Link
              className="gs-btn gs-tenant-btn"
              to="/register/tenant"
            >
              Register as Tenant →
            </Link>

          </div>

        </div>

      </main>

      {/* FOOTER */}

      <footer className="gs-footer">
        © {new Date().getFullYear()} PG Manager. All rights reserved.
      </footer>

    </div>
  );
}

export default Get_Started;
