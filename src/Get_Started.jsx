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
      { threshold: 0.12 },
    );

    document.querySelectorAll(".gs-reveal").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="gs2-page">
      <style>{`
        * { box-sizing: border-box; }

        .gs2-page {
          min-height: 100vh;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          color: #fff;
          background: #050816;
          font-family: Inter, Arial, sans-serif;
        }

        .gs2-bg {
          position: fixed;
          inset: 0;
          z-index: -2;
          overflow: hidden;
          pointer-events: none;
          background:
            radial-gradient(ellipse at 50% 0%, #172554 0%, transparent 55%),
            radial-gradient(ellipse at 0% 100%, #312e81 0%, transparent 45%),
            #050816;
        }

        .gs2-ring {
          position: absolute;
          border: 1px solid rgba(56,189,248,.18);
          border-radius: 50%;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          animation: gs2Rotate 35s linear infinite;
        }

        .gs2-ring-one {
          width: 650px;
          height: 650px;
          box-shadow: 0 0 50px rgba(14,165,233,.07), inset 0 0 50px rgba(14,165,233,.05);
        }

        .gs2-ring-two {
          width: 900px;
          height: 900px;
          border-color: rgba(168,85,247,.15);
          animation-duration: 50s;
          animation-direction: reverse;
        }

        .gs2-ring-three {
          width: 1150px;
          height: 1150px;
          border-style: dashed;
          border-color: rgba(56,189,248,.1);
          animation-duration: 80s;
        }

        @keyframes gs2Rotate {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        .gs2-beam {
          position: absolute;
          width: 120%;
          height: 2px;
          left: -10%;
          background: linear-gradient(90deg, transparent, #38bdf8, #a78bfa, transparent);
          filter: blur(2px);
          opacity: .35;
          animation: gs2Beam 12s ease-in-out infinite;
        }

        .gs2-beam-one { top: 25%; }
        .gs2-beam-two { top: 72%; animation-delay: -6s; }

        @keyframes gs2Beam {
          0%, 100% { transform: translateX(-20%) scaleX(.6); opacity: .1; }
          50% { transform: translateX(20%) scaleX(1); opacity: .5; }
        }

        .gs2-glow {
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          filter: blur(90px);
          opacity: .22;
          animation: gs2Glow 12s ease-in-out infinite alternate;
        }

        .gs2-glow-one {
          background: #2563eb;
          left: -150px;
          top: 15%;
        }

        .gs2-glow-two {
          background: #9333ea;
          right: -160px;
          bottom: 5%;
          animation-delay: -5s;
        }

        @keyframes gs2Glow {
          from { transform: translate(0,0) scale(.85); }
          to { transform: translate(80px,-50px) scale(1.2); }
        }

        .gs2-stars {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(2px 2px at 20% 30%, #93c5fd 50%, transparent),
            radial-gradient(2px 2px at 70% 20%, #c4b5fd 50%, transparent),
            radial-gradient(2px 2px at 40% 80%, #7dd3fc 50%, transparent),
            radial-gradient(2px 2px at 90% 65%, #93c5fd 50%, transparent),
            radial-gradient(2px 2px at 10% 70%, #c4b5fd 50%, transparent);
          background-size: 250px 250px;
          opacity: .4;
          animation: gs2Stars 30s linear infinite;
        }

        @keyframes gs2Stars {
          from { transform: translateY(0); }
          to { transform: translateY(-250px); }
        }

        .gs2-navbar {
          min-height: 76px;
          padding: 0 8%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(5,8,22,.75);
          backdrop-filter: blur(22px);
          border-bottom: 1px solid rgba(56,189,248,.15);
          position: sticky;
          top: 0;
          z-index: 10;
          animation: gs2Enter .8s ease both;
        }

        .gs2-logo {
          font-size: 25px;
          font-weight: 850;
          text-decoration: none;
          color: #fff;
          letter-spacing: -.8px;
        }

        .gs2-logo span { color: #38bdf8; }

        .gs2-actions {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .gs2-login, .gs2-home {
          text-decoration: none;
          color: #cbd5e1;
          font-size: 14px;
          font-weight: 650;
          transition: .3s;
        }

        .gs2-login:hover { color: #38bdf8; }

        .gs2-home {
          padding: 11px 18px;
          border: 1px solid rgba(56,189,248,.3);
          border-radius: 10px;
          background: rgba(14,165,233,.1);
        }

        .gs2-home:hover {
          color: white;
          background: #0369a1;
          transform: translateY(-3px);
          box-shadow: 0 0 25px rgba(14,165,233,.25);
        }

        .gs2-container {
          width: min(1050px, 100%);
          margin: auto;
          padding: 78px 22px 90px;
          position: relative;
          z-index: 1;
        }

        .gs2-heading {
          text-align: center;
          margin-bottom: 54px;
          animation: gs2Enter 1s ease both;
        }

        .gs2-tag {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          border: 1px solid rgba(56,189,248,.35);
          background: rgba(14,165,233,.1);
          border-radius: 50px;
          padding: 9px 17px;
          color: #7dd3fc;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 22px;
          box-shadow: 0 0 25px rgba(14,165,233,.12);
        }

        .gs2-tag::before {
          content: "";
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #38bdf8;
          box-shadow: 0 0 12px #38bdf8;
          animation: gs2Pulse 1.5s infinite;
        }

        @keyframes gs2Pulse {
          50% { opacity: .35; transform: scale(.65); }
        }

        .gs2-heading h1 {
          font-size: clamp(32px, 5vw, 49px);
          line-height: 1.2;
          margin: 0 0 18px;
          font-weight: 900;
          letter-spacing: -1.5px;
          background: linear-gradient(100deg, #fff 10%, #7dd3fc 45%, #c4b5fd 75%, #fff);
          background-size: 200%;
          color: transparent;
          background-clip: text;
          animation: gs2Text 6s linear infinite;
        }

        @keyframes gs2Text {
          to { background-position: 200% center; }
        }

        .gs2-heading p {
          color: #94a3b8;
          font-size: 16px;
          line-height: 1.8;
          max-width: 620px;
          margin: auto;
        }

        .gs2-cards {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 25px;
        }

        .gs2-card {
          position: relative;
          overflow: hidden;
          min-width: 0;
          display: flex;
          flex-direction: column;
          padding: 35px;
          border-radius: 22px;
          background: rgba(15,23,42,.72);
          backdrop-filter: blur(25px);
          border: 1px solid rgba(148,163,184,.2);
          box-shadow: 0 20px 65px rgba(0,0,0,.35);
          transition: .45s ease;
        }

        .gs2-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(130deg, rgba(56,189,248,.6), transparent 40%, rgba(168,85,247,.5));
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite: exclude;
          opacity: .4;
          pointer-events: none;
        }

        .gs2-card::after {
          content: "";
          position: absolute;
          top: -100%;
          left: -50%;
          width: 200%;
          height: 100%;
          background: linear-gradient(transparent, rgba(56,189,248,.07), transparent);
          transform: rotate(25deg);
          transition: top .8s ease;
          pointer-events: none;
        }

        .gs2-card:hover::after { top: 120%; }

        .gs2-card:hover {
          transform: translateY(-12px) scale(1.01);
          border-color: rgba(56,189,248,.5);
          box-shadow: 0 30px 75px rgba(14,165,233,.14);
        }

        .gs2-card:nth-child(2):hover {
          border-color: rgba(168,85,247,.55);
          box-shadow: 0 30px 75px rgba(147,51,234,.14);
        }

        .gs2-icon {
          width: 68px;
          height: 68px;
          display: grid;
          place-items: center;
          font-size: 32px;
          border-radius: 18px;
          background: linear-gradient(145deg, rgba(14,165,233,.25), rgba(37,99,235,.08));
          border: 1px solid rgba(56,189,248,.3);
          margin-bottom: 24px;
          box-shadow: 0 0 28px rgba(14,165,233,.12);
          transition: .4s;
        }

        .gs2-card:nth-child(2) .gs2-icon {
          background: linear-gradient(145deg, rgba(147,51,234,.25), rgba(126,34,206,.08));
          border-color: rgba(168,85,247,.3);
        }

        .gs2-card:hover .gs2-icon {
          transform: translateY(-5px) rotate(8deg) scale(1.12);
        }

        .gs2-card h2 {
          font-size: 24px;
          color: #f8fafc;
          margin: 0 0 13px;
        }

        .gs2-card > p {
          color: #94a3b8;
          font-size: 14px;
          line-height: 1.8;
          margin: 0 0 25px;
          min-height: 75px;
        }

        .gs2-features {
          list-style: none;
          padding: 0;
          margin: 0 0 30px;
          flex: 1;
        }

        .gs2-features li {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #cbd5e1;
          font-size: 14px;
          margin-bottom: 17px;
          transition: .3s;
        }

        .gs2-card:hover .gs2-features li {
          transform: translateX(4px);
        }

        .gs2-check {
          color: #22d3ee;
          font-size: 18px;
          font-weight: 900;
        }

        .gs2-card:nth-child(2) .gs2-check {
          color: #c084fc;
        }

        .gs2-btn {
          width: 100%;
          display: block;
          padding: 16px;
          border-radius: 11px;
          text-align: center;
          text-decoration: none;
          color: #fff;
          font-size: 15px;
          font-weight: 750;
          background: linear-gradient(110deg, #0284c7, #2563eb);
          box-shadow: 0 0 25px rgba(14,165,233,.2);
          transition: .35s;
        }

        .gs2-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 0 35px rgba(14,165,233,.4);
          filter: brightness(1.15);
        }

        .gs2-tenant-btn {
          background: linear-gradient(110deg, #7c3aed, #a855f7);
          box-shadow: 0 0 25px rgba(147,51,234,.2);
        }

        .gs2-tenant-btn:hover {
          box-shadow: 0 0 35px rgba(147,51,234,.4);
        }

        .gs2-footer {
          text-align: center;
          padding: 25px;
          color: #64748b;
          font-size: 13px;
          border-top: 1px solid rgba(148,163,184,.12);
          background: rgba(5,8,22,.7);
          position: relative;
          z-index: 1;
        }

        .gs-reveal {
          opacity: 0;
          transform: translateY(45px);
          filter: blur(5px);
          transition: opacity .8s ease, transform .8s ease, filter .8s ease;
        }

        .gs-reveal.gs-show {
          opacity: 1;
          transform: translateY(0);
          filter: blur(0);
        }

        @keyframes gs2Enter {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media(max-width: 700px) {
          .gs2-cards { grid-template-columns: 1fr; }
          .gs2-container { padding: 50px 18px 65px; }
          .gs2-card { padding: 27px; }
          .gs2-navbar { padding: 0 18px; }
          .gs2-heading { margin-bottom: 35px; }
          .gs2-card > p { min-height: auto; }
          .gs2-ring-three { width: 750px; height: 750px; }
        }

        @media(max-width: 380px) {
          .gs2-actions { gap: 10px; }
          .gs2-home { padding: 9px 11px; }
          .gs2-logo { font-size: 20px; }
          .gs2-login { font-size: 13px; }
        }

        @media(prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
          .gs-reveal { opacity: 1; transform: none; filter: none; }
        }
      `}</style>

      <div className="gs2-bg">
        <div className="gs2-stars" />
        <div className="gs2-ring gs2-ring-one" />
        <div className="gs2-ring gs2-ring-two" />
        <div className="gs2-ring gs2-ring-three" />
        <div className="gs2-glow gs2-glow-one" />
        <div className="gs2-glow gs2-glow-two" />
        <div className="gs2-beam gs2-beam-one" />
        <div className="gs2-beam gs2-beam-two" />
      </div>

      <nav className="gs2-navbar">
        <Link to="/" className="gs2-logo">
          PG<span>Manager</span>
        </Link>

        <div className="gs2-actions">
          <Link to="/login" className="gs2-login">
            Login
          </Link>
          <Link to="/" className="gs2-home">
            ← Home
          </Link>
        </div>
      </nav>

      <main className="gs2-container">
        <div className="gs2-heading">
          <span className="gs2-tag">GET STARTED</span>
          <h1>Welcome to PG Manager</h1>
          <p>
            Manage your PG business or access your tenant account with one
            simple platform. Select your account type to continue.
          </p>
        </div>

        <div className="gs2-cards">
          <div className="gs2-card gs-reveal">
            <div className="gs2-icon">🏢</div>
            <h2>I'm a PG Owner</h2>
            <p>
              Simplify your PG business. Manage properties, tenants, rooms, rent
              payments and business reports from one dashboard.
            </p>

            <ul className="gs2-features">
              <li>
                <span className="gs2-check">✓</span>Manage multiple PG
                properties
              </li>
              <li>
                <span className="gs2-check">✓</span>Manage tenants and room
                allocation
              </li>
              <li>
                <span className="gs2-check">✓</span>Track rent and pending
                payments
              </li>
              <li>
                <span className="gs2-check">✓</span>View business reports and
                expenses
              </li>
            </ul>

            <Link className="gs2-btn" to="/register/owner">
              Register as PG Owner →
            </Link>
          </div>

          <div className="gs2-card gs-reveal">
            <div className="gs2-icon">👤</div>
            <h2>I'm a Tenant</h2>
            <p>
              Access your PG information, check rent details, view payment
              history and manage your account conveniently.
            </p>

            <ul className="gs2-features">
              <li>
                <span className="gs2-check">✓</span>View your room and PG
                details
              </li>
              <li>
                <span className="gs2-check">✓</span>Check rent payment status
              </li>
              <li>
                <span className="gs2-check">✓</span>View payment history
              </li>
              <li>
                <span className="gs2-check">✓</span>Access your tenant dashboard
              </li>
            </ul>

            <Link className="gs2-btn gs2-tenant-btn" to="/register/tenant">
              Register as Tenant →
            </Link>
          </div>
        </div>
      </main>

      <footer className="gs2-footer">
        © {new Date().getFullYear()} PG Manager. All rights reserved.
      </footer>
    </div>
  );
}

export default Get_Started;
