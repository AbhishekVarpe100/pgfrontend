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
        * {
          box-sizing: border-box;
        }

        .gs2-page {
          min-height: 100vh;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          color: #172554;
          background: #F4FAFF;
          font-family: Inter, Arial, sans-serif;
        }

        /* ARCTIC SKY BACKGROUND */

        .gs2-bg {
          position: fixed;
          inset: 0;
          z-index: -2;
          overflow: hidden;
          pointer-events: none;

          background:
            radial-gradient(
              ellipse at 15% 10%,
              rgba(96, 165, 250, .22),
              transparent 38%
            ),
            radial-gradient(
              ellipse at 90% 20%,
              rgba(56, 189, 248, .17),
              transparent 38%
            ),
            radial-gradient(
              ellipse at 50% 100%,
              rgba(191, 219, 254, .55),
              transparent 50%
            ),
            #F4FAFF;
        }

        .gs2-cloud {
          position: absolute;
          border-radius: 50%;
          filter: blur(75px);
          opacity: .45;
          animation: gs2CloudFloat 16s ease-in-out infinite alternate;
        }

        .gs2-cloud-one {
          width: 420px;
          height: 300px;
          background: #BFDBFE;
          top: -120px;
          left: -130px;
        }

        .gs2-cloud-two {
          width: 480px;
          height: 380px;
          background: #BAE6FD;
          right: -180px;
          top: 30%;
          animation-delay: -5s;
        }

        .gs2-cloud-three {
          width: 400px;
          height: 300px;
          background: #DBEAFE;
          bottom: -120px;
          left: 25%;
          animation-delay: -8s;
        }

        @keyframes gs2CloudFloat {
          from {
            transform: translate(0, 0) scale(.9);
          }

          to {
            transform: translate(55px, -35px) scale(1.15);
          }
        }

        .gs2-sky-grid {
          position: absolute;
          inset: 0;
          opacity: .2;

          background-image:
            linear-gradient(
              rgba(37, 99, 235, .07) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(37, 99, 235, .07) 1px,
              transparent 1px
            );

          background-size: 55px 55px;

          mask-image: linear-gradient(
            to bottom,
            black,
            transparent 85%
          );
        }

        .gs2-sun-glow {
          position: absolute;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          top: -180px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(255, 255, 255, .9);
          filter: blur(55px);
        }

        .gs2-particle {
          position: absolute;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #60A5FA;
          box-shadow: 0 0 15px rgba(37, 99, 235, .4);
          animation: gs2ParticleFloat 12s linear infinite;
        }

        .gs2-particle-one {
          top: 25%;
          left: 12%;
        }

        .gs2-particle-two {
          top: 55%;
          left: 88%;
          animation-delay: -4s;
        }

        .gs2-particle-three {
          top: 80%;
          left: 25%;
          animation-delay: -7s;
        }

        .gs2-particle-four {
          top: 18%;
          left: 78%;
          animation-delay: -2s;
        }

        @keyframes gs2ParticleFloat {
          0% {
            transform: translateY(0) scale(.6);
            opacity: 0;
          }

          30% {
            opacity: .8;
          }

          100% {
            transform: translateY(-130px) scale(1.3);
            opacity: 0;
          }
        }

        /* NAVBAR */

        .gs2-navbar {
          min-height: 76px;
          padding: 0 8%;

          display: flex;
          align-items: center;
          justify-content: space-between;

          background: rgba(255, 255, 255, .78);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);

          border-bottom: 1px solid rgba(191, 219, 254, .7);

          box-shadow: 0 4px 25px rgba(37, 99, 235, .035);

          position: sticky;
          top: 0;
          z-index: 10;

          animation: gs2Enter .8s ease both;
        }

        .gs2-logo {
          font-size: 25px;
          font-weight: 850;
          text-decoration: none;
          color: #172554;
          letter-spacing: -.8px;
        }

        .gs2-logo span {
          color: #2563EB;
        }

        .gs2-actions {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .gs2-login,
        .gs2-home {
          text-decoration: none;
          color: #475569;
          font-size: 14px;
          font-weight: 650;
          transition: .3s ease;
        }

        .gs2-login:hover {
          color: #2563EB;
        }

        .gs2-home {
          padding: 11px 18px;
          border: 1px solid #BFDBFE;
          border-radius: 10px;
          background: rgba(239, 246, 255, .9);
          color: #2563EB;
        }

        .gs2-home:hover {
          color: #fff;
          background: #2563EB;
          border-color: #2563EB;
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(37, 99, 235, .2);
        }

        /* MAIN CONTAINER */

        .gs2-container {
          width: min(1050px, 100%);
          margin: auto;
          padding: 78px 22px 90px;
          position: relative;
          z-index: 1;
        }

        /* HEADING */

        .gs2-heading {
          text-align: center;
          margin-bottom: 54px;
          animation: gs2Enter 1s ease both;
        }

        .gs2-tag {
          display: inline-flex;
          align-items: center;
          gap: 9px;

          border: 1px solid #BFDBFE;
          background: linear-gradient(
            110deg,
            #EFF6FF,
            #E0F2FE
          );

          border-radius: 50px;
          padding: 9px 17px;

          color: #2563EB;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;

          margin-bottom: 22px;

          box-shadow: 0 5px 18px rgba(37, 99, 235, .07);
        }

        .gs2-tag::before {
          content: "";
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #2563EB;
          box-shadow: 0 0 10px rgba(37, 99, 235, .4);
          animation: gs2Pulse 1.5s infinite;
        }

        @keyframes gs2Pulse {
          50% {
            opacity: .35;
            transform: scale(.65);
          }
        }

        .gs2-heading h1 {
          font-size: clamp(32px, 5vw, 49px);
          line-height: 1.2;
          margin: 0 0 18px;
          font-weight: 900;
          letter-spacing: -1.5px;

          background: linear-gradient(
            105deg,
            #172554 10%,
            #2563EB 48%,
            #0EA5E9 75%,
            #172554
          );

          background-size: 200%;
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;

          animation: gs2Text 7s linear infinite;
        }

        @keyframes gs2Text {
          to {
            background-position: 200% center;
          }
        }

        .gs2-heading p {
          color: #64748B;
          font-size: 16px;
          line-height: 1.8;
          max-width: 620px;
          margin: auto;
        }

        /* ACCOUNT CARDS */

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

          background: rgba(255, 255, 255, .92);

          border: 1px solid #DBEAFE;

          box-shadow:
            0 15px 45px rgba(37, 99, 235, .07),
            0 3px 12px rgba(15, 23, 42, .025);

          transition: transform .4s ease, box-shadow .4s ease,
            border-color .4s ease;
        }

        .gs2-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;

          background: linear-gradient(
            135deg,
            rgba(96, 165, 250, .12),
            transparent 42%,
            rgba(56, 189, 248, .08)
          );

          opacity: .8;
          pointer-events: none;
        }

        .gs2-card::after {
          content: "";
          position: absolute;
          top: -100%;
          left: -50%;
          width: 200%;
          height: 100%;

          background: linear-gradient(
            transparent,
            rgba(56, 189, 248, .12),
            transparent
          );

          transform: rotate(25deg);
          transition: top .8s ease;
          pointer-events: none;
        }

        .gs2-card:hover::after {
          top: 120%;
        }

        .gs2-card:hover {
          transform: translateY(-10px);
          border-color: #93C5FD;

          box-shadow:
            0 25px 55px rgba(37, 99, 235, .12),
            0 5px 18px rgba(56, 189, 248, .07);
        }

        .gs2-card:nth-child(2):hover {
          border-color: #7DD3FC;

          box-shadow:
            0 25px 55px rgba(14, 165, 233, .12),
            0 5px 18px rgba(56, 189, 248, .08);
        }

        /* CARD ICONS */

        .gs2-icon {
          width: 68px;
          height: 68px;

          display: grid;
          place-items: center;

          font-size: 32px;
          border-radius: 18px;

          background: linear-gradient(
            145deg,
            #DBEAFE,
            #EFF6FF
          );

          border: 1px solid #BFDBFE;

          margin-bottom: 24px;

          box-shadow: 0 8px 20px rgba(37, 99, 235, .08);

          transition: .4s;
        }

        .gs2-card:nth-child(2) .gs2-icon {
          background: linear-gradient(
            145deg,
            #E0F2FE,
            #F0F9FF
          );

          border-color: #BAE6FD;

          box-shadow: 0 8px 20px rgba(14, 165, 233, .08);
        }

        .gs2-card:hover .gs2-icon {
          transform: translateY(-5px) rotate(7deg) scale(1.1);
          box-shadow: 0 12px 25px rgba(37, 99, 235, .13);
        }

        .gs2-card h2 {
          font-size: 24px;
          color: #172554;
          margin: 0 0 13px;
          font-weight: 800;
          letter-spacing: -.5px;
        }

        .gs2-card > p {
          color: #64748B;
          font-size: 14px;
          line-height: 1.8;
          margin: 0 0 25px;
          min-height: 75px;
        }

        /* FEATURES LIST */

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

          color: #475569;
          font-size: 14px;
          margin-bottom: 17px;

          transition: .3s ease;
        }

        .gs2-card:hover .gs2-features li {
          transform: translateX(4px);
        }

        .gs2-check {
          flex-shrink: 0;

          width: 21px;
          height: 21px;

          display: grid;
          place-items: center;

          color: #2563EB;
          font-size: 13px;
          font-weight: 900;

          background: #EFF6FF;
          border: 1px solid #BFDBFE;
          border-radius: 50%;
        }

        .gs2-card:nth-child(2) .gs2-check {
          color: #0284C7;
          background: #F0F9FF;
          border-color: #BAE6FD;
        }

        /* BUTTONS */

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

          background: linear-gradient(
            110deg,
            #2563EB,
            #1D4ED8
          );

          border: 1px solid rgba(37, 99, 235, .2);

          box-shadow: 0 8px 20px rgba(37, 99, 235, .16);

          transition: .35s ease;
        }

        .gs2-btn:hover {
          transform: translateY(-4px);

          box-shadow: 0 13px 28px rgba(37, 99, 235, .25);

          filter: brightness(1.08);
        }

        .gs2-tenant-btn {
          background: linear-gradient(
            110deg,
            #0284C7,
            #0EA5E9
          );

          box-shadow: 0 8px 20px rgba(14, 165, 233, .15);
        }

        .gs2-tenant-btn:hover {
          box-shadow: 0 13px 28px rgba(14, 165, 233, .25);
        }

        /* FOOTER */

        .gs2-footer {
          text-align: center;
          padding: 25px;

          color: #64748B;
          font-size: 13px;

          border-top: 1px solid #DBEAFE;

          background: rgba(255, 255, 255, .75);
          backdrop-filter: blur(15px);

          position: relative;
          z-index: 1;
        }

        /* SCROLL REVEAL */

        .gs-reveal {
          opacity: 0;
          transform: translateY(45px);
          filter: blur(5px);

          transition:
            opacity .8s ease,
            transform .8s ease,
            filter .8s ease;
        }

        .gs-reveal.gs-show {
          opacity: 1;
          transform: translateY(0);
          filter: blur(0);
        }

        @keyframes gs2Enter {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* RESPONSIVE */

        @media(max-width: 700px) {
          .gs2-cards {
            grid-template-columns: 1fr;
          }

          .gs2-container {
            padding: 50px 18px 65px;
          }

          .gs2-card {
            padding: 27px;
          }

          .gs2-navbar {
            padding: 0 18px;
          }

          .gs2-heading {
            margin-bottom: 35px;
          }

          .gs2-card > p {
            min-height: auto;
          }
        }

        @media(max-width: 380px) {
          .gs2-actions {
            gap: 10px;
          }

          .gs2-home {
            padding: 9px 11px;
          }

          .gs2-logo {
            font-size: 20px;
          }

          .gs2-login {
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
            scroll-behavior: auto !important;
          }

          .gs-reveal {
            opacity: 1;
            transform: none;
            filter: none;
          }
        }
      `}</style>

      {/* ARCTIC SKY BACKGROUND */}

      <div className="gs2-bg">
        <div className="gs2-sky-grid" />
        <div className="gs2-sun-glow" />

        <div className="gs2-cloud gs2-cloud-one" />
        <div className="gs2-cloud gs2-cloud-two" />
        <div className="gs2-cloud gs2-cloud-three" />

        <div className="gs2-particle gs2-particle-one" />
        <div className="gs2-particle gs2-particle-two" />
        <div className="gs2-particle gs2-particle-three" />
        <div className="gs2-particle gs2-particle-four" />
      </div>

      {/* NAVBAR */}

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

      {/* MAIN CONTENT */}

      <main className="gs2-container">
        <div className="gs2-heading">
          <span className="gs2-tag">GET STARTED</span>

          <h1>Welcome to PG Manager</h1>

          <p>
            Manage your PG business or access your tenant account with one
            simple platform. Select your account type to continue.
          </p>
        </div>

        {/* ACCOUNT TYPE CARDS */}

        <div className="gs2-cards">
          {/* OWNER CARD */}

          <div className="gs2-card gs-reveal">
            <div className="gs2-icon">🏢</div>

            <h2>I'm a PG Owner</h2>

            <p>
              Simplify your PG business. Manage properties, tenants, rooms, rent
              payments and business reports from one dashboard.
            </p>

            <ul className="gs2-features">
              <li>
                <span className="gs2-check">✓</span>
                Manage multiple PG properties
              </li>

              <li>
                <span className="gs2-check">✓</span>
                Manage tenants and room allocation
              </li>

              <li>
                <span className="gs2-check">✓</span>
                Track rent and pending payments
              </li>

              <li>
                <span className="gs2-check">✓</span>
                View business reports and expenses
              </li>
            </ul>

            <Link className="gs2-btn" to="/register/owner">
              Register as PG Owner →
            </Link>
          </div>

          {/* TENANT CARD */}

          <div className="gs2-card gs-reveal">
            <div className="gs2-icon">👤</div>

            <h2>I'm a Tenant</h2>

            <p>
              Access your PG information, check rent details, view payment
              history and manage your account conveniently.
            </p>

            <ul className="gs2-features">
              <li>
                <span className="gs2-check">✓</span>
                View your room and PG details
              </li>

              <li>
                <span className="gs2-check">✓</span>
                Check rent payment status
              </li>

              <li>
                <span className="gs2-check">✓</span>
                View payment history
              </li>

              <li>
                <span className="gs2-check">✓</span>
                Access your tenant dashboard
              </li>
            </ul>

            <Link className="gs2-btn gs2-tenant-btn" to="/register/tenant">
              Register as Tenant →
            </Link>
          </div>
        </div>
      </main>

      {/* FOOTER */}

      <footer className="gs2-footer">
        © {new Date().getFullYear()} PG Manager. All rights reserved.
      </footer>
    </div>
  );
}

export default Get_Started;