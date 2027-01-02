import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Send,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

function ContactUs() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const contactDetails = {
    phone: "+91 7840974011",
    email: "abhishekvarpe8@gmail.com",
    address: "Pune, Maharashtra, India",
    workingHours: "Monday – Saturday, 9 AM – 6 PM",
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccessMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Connect this form to your backend contact API.
    setSuccessMessage(
      "Your message has been validated. Connect the backend API to send it."
    );
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition-all duration-300 placeholder:text-slate-400 ${
      errors[field]
        ? "border-red-400 focus:ring-4 focus:ring-red-100"
        : "border-sky-100 hover:border-sky-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
    }`;

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

  const ErrorText = ({ name }) =>
    errors[name] ? (
      <p className="mt-1.5 text-xs font-medium text-red-500">
        {errors[name]}
      </p>
    ) : null;

  const contactCards = [
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak directly with our support team.",
      value: contactDetails.phone,
      link: `tel:${contactDetails.phone.replace(/\s/g, "")}`,
      action: "Call Now",
      color: "blue",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us your questions anytime.",
      value: contactDetails.email,
      link: `mailto:${contactDetails.email}`,
      action: "Send Email",
      color: "cyan",
    },
    {
      icon: MapPin,
      title: "Our Location",
      description: "Connect with the PGManager team.",
      value: contactDetails.address,
      link: "https://www.google.com/maps/search/?api=1&query=Pune%2C%20Maharashtra%2C%20India",
      action: "View Location",
      color: "indigo",
    },
    {
      icon: Clock,
      title: "Working Hours",
      description: "Our support team is available.",
      value: contactDetails.workingHours,
      link: null,
      action: null,
      color: "sky",
    },
  ];

  const iconColors = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    cyan: "bg-cyan-50 text-cyan-600 border-cyan-100",
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
    sky: "bg-sky-50 text-sky-600 border-sky-100",
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F4FAFF] px-4 py-16 text-slate-800 sm:px-6 lg:px-8">
      <style>{`
        @keyframes contactFade {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes contactFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes contactShimmer {
          from {
            background-position: 0% 50%;
          }
          to {
            background-position: 200% 50%;
          }
        }

        .contact-fade {
          animation: contactFade 0.7s ease-out both;
        }

        .contact-float {
          animation: contactFloat 8s ease-in-out infinite;
        }

        .contact-card {
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(191, 219, 254, 0.65);
          box-shadow: 0 8px 30px rgba(30, 64, 175, 0.045);
          transition: all 0.3s ease;
        }

        .contact-card:hover {
          transform: translateY(-5px);
          border-color: rgba(96, 165, 250, 0.65);
          box-shadow: 0 18px 40px rgba(37, 99, 235, 0.09);
        }

        .contact-gradient {
          background: linear-gradient(
            100deg,
            #2563eb,
            #0ea5e9,
            #06b6d4
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: contactShimmer 6s linear infinite;
        }

        .contact-button {
          background: linear-gradient(
            105deg,
            #2563eb,
            #0ea5e9 55%,
            #06b6d4
          );
          box-shadow: 0 8px 22px rgba(37, 99, 235, 0.2);
        }

        .contact-button:hover {
          box-shadow: 0 12px 28px rgba(37, 99, 235, 0.28);
          transform: translateY(-2px);
        }

        .contact-input:focus-visible {
          outline: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-fade,
          .contact-float,
          .contact-gradient {
            animation: none !important;
          }

          .contact-card,
          .contact-button {
            transition: none !important;
          }
        }
      `}</style>

      {/* Background Design */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59,130,246,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.07) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="contact-float absolute -left-40 top-0 h-96 w-96 rounded-full bg-sky-300/20 blur-[120px]" />

        <div className="contact-float absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-blue-300/20 blur-[130px]" />

        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-200/20 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Hero Section */}
        <div className="contact-fade mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-5 py-2 text-xs font-bold tracking-[0.18em] text-blue-600 shadow-sm">
            <Sparkles size={14} />
            WE ARE HERE TO HELP
          </div>

          <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Let's Start a{" "}
            <span className="contact-gradient">Conversation</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Have questions about PGManager? Need assistance with your account
            or property management? Our team is ready to help you.
          </p>

          <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400" />
        </div>

        {/* Contact Cards */}
        <div className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="contact-card contact-fade rounded-2xl p-6"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border ${
                    iconColors[item.color]
                  }`}
                >
                  <Icon size={22} />
                </div>

                <h3 className="text-lg font-bold text-slate-800">
                  {item.title}
                </h3>

                <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500">
                  {item.description}
                </p>

                <p className="mt-4 break-words text-sm font-bold text-blue-600">
                  {item.value}
                </p>

                {item.link && (
                  <a
                    href={item.link}
                    target={
                      item.title === "Our Location" ? "_blank" : undefined
                    }
                    rel={
                      item.title === "Our Location"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-slate-500 transition hover:text-blue-600"
                  >
                    {item.action}
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="flex justify-center">
          <div className="contact-card contact-fade w-full max-w-3xl rounded-3xl p-6 sm:p-9">
            <div className="mb-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                <MessageSquare size={22} />
              </div>

              <h2 className="text-2xl font-extrabold text-slate-900">
                Send Us a{" "}
                <span className="contact-gradient">Message</span>
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Fill out the form below and tell us how we can help.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Full Name */}
              <div className="mb-5">
                <label className={labelClass} htmlFor="fullName">
                  Full Name *
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={inputClass("fullName")}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? "fullName-error" : undefined
                  }
                />

                {errors.fullName && (
                  <p id="fullName-error" className="mt-1.5 text-xs text-red-500">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="mb-5">
                <label className={labelClass} htmlFor="email">
                  Email Address *
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  maxLength={254}
                  autoComplete="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "email-error" : undefined
                  }
                />

                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div className="mb-5">
                <label className={labelClass} htmlFor="subject">
                  Subject *
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  maxLength={120}
                  placeholder="What is your enquiry about?"
                  value={formData.subject}
                  onChange={handleChange}
                  className={inputClass("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                />

                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-xs text-red-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mb-7">
                <label className={labelClass} htmlFor="message">
                  Your Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={2000}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClass("message")} resize-y`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : "message-count"
                  }
                />

                <div className="mt-2 flex items-start justify-between gap-3">
                  {errors.message ? (
                    <p
                      id="message-error"
                      className="text-xs text-red-500"
                    >
                      {errors.message}
                    </p>
                  ) : (
                    <span />
                  )}

                  <span
                    id="message-count"
                    className="shrink-0 text-xs text-slate-400"
                  >
                    {formData.message.length}/2000
                  </span>
                </div>
              </div>

              {/* Success Message */}
              {successMessage && (
                <div
                  role="status"
                  className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
                >
                  <CheckCircle2 size={19} className="shrink-0" />
                  {successMessage}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="contact-button flex w-full items-center justify-center gap-3 rounded-xl px-6 py-4 font-bold text-white transition-all duration-300"
              >
                Send Message
                <Send size={17} />
              </button>

              <p className="mt-4 text-center text-xs text-slate-400">
                We appreciate your interest in PGManager.
              </p>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-blue-100 pt-8 text-center">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} PGManager. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;