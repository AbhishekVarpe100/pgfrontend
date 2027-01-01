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
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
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
      "Your message has been validated. Connect the backend API to send it.",
    );
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-[#0b1428] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-600 ${
      errors[field]
        ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
        : "border-cyan-500/20 hover:border-cyan-400/40 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
    }`;

  const labelClass = "mb-2 block text-sm font-semibold text-slate-300";

  const ErrorText = ({ name }) =>
    errors[name] ? (
      <p className="mt-1.5 text-xs text-red-400">{errors[name]}</p>
    ) : null;

  const contactCards = [
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak directly with our support team.",
      value: contactDetails.phone,
      link: `tel:${contactDetails.phone.replace(/\s/g, "")}`,
      action: "Call Now",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us your questions anytime.",
      value: contactDetails.email,
      link: `mailto:${contactDetails.email}`,
      action: "Send Email",
    },
    {
      icon: MapPin,
      title: "Our Location",
      description: "Connect with the PGManager team.",
      value: contactDetails.address,
      link: "https://www.google.com/maps/search/?api=1&query=Pune%2C%20Maharashtra%2C%20India",
      action: "View Location",
    },
    {
      icon: Clock,
      title: "Working Hours",
      description: "Our support team is available.",
      value: contactDetails.workingHours,
      link: null,
      action: null,
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] px-4 py-16 text-white sm:px-6 lg:px-8">
      <style>{`
        @keyframes contactFade {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes neonPulse {
          0%, 100% {
            box-shadow: 0 0 15px rgba(34,211,238,0.08);
          }
          50% {
            box-shadow: 0 0 28px rgba(34,211,238,0.2);
          }
        }

        .contact-fade {
          animation: contactFade 0.7s ease-out both;
        }

        .contact-card {
          background: linear-gradient(
            145deg,
            rgba(17,27,49,0.95),
            rgba(7,15,32,0.98)
          );
          border: 1px solid rgba(34,211,238,0.15);
          transition: all 0.3s ease;
        }

        .contact-card:hover {
          transform: translateY(-5px);
          border-color: rgba(34,211,238,0.55);
          box-shadow: 0 10px 35px rgba(34,211,238,0.08);
        }

        .contact-gradient {
          background: linear-gradient(
            100deg,
            #22d3ee,
            #3b82f6,
            #a78bfa
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .contact-button {
          background: linear-gradient(
            100deg,
            #0891b2,
            #2563eb 55%,
            #7c3aed
          );
          box-shadow: 0 8px 25px rgba(37,99,235,0.25);
        }

        .contact-button:hover:not(:disabled) {
          box-shadow: 0 0 25px rgba(34,211,238,0.35);
          transform: translateY(-2px);
        }
      `}</style>

      {/* Background Effects */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.2) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Hero Section */}
        <div className="contact-fade mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-5 py-2 text-xs font-bold tracking-[0.2em] text-cyan-300">
            <Sparkles size={14} />
            WE ARE HERE TO HELP
          </div>

          <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Let's Start a <span className="contact-gradient">Conversation</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Have questions about PGManager? Need assistance with your account or
            property management? Our team is ready to help you.
          </p>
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
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                  <Icon size={22} />
                </div>

                <h3 className="text-lg font-bold text-white">{item.title}</h3>

                <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500">
                  {item.description}
                </p>

                <p className="mt-4 break-words text-sm font-semibold text-cyan-300">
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
                    className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-slate-400 transition hover:text-white"
                  >
                    {item.action}
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        {/* Centered Contact Form */}
        <div className="flex justify-center">
          <div className="contact-card contact-fade w-full max-w-3xl rounded-3xl p-6 sm:p-9">
            <div className="mb-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-400/10 text-purple-300">
                <MessageSquare size={22} />
              </div>

              <h2 className="text-2xl font-extrabold">
                Send Us a <span className="contact-gradient">Message</span>
              </h2>

              <p className="mt-2 text-sm text-slate-400">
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
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={inputClass("fullName")}
                />

                <ErrorText name="fullName" />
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
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass("email")}
                />

                <ErrorText name="email" />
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
                />

                <ErrorText name="subject" />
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
                />

                <div className="mt-2 flex justify-between">
                  <ErrorText name="message" />

                  <span className="text-xs text-slate-600">
                    {formData.message.length}/2000
                  </span>
                </div>
              </div>

              {/* Success Message */}
              {successMessage && (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-300">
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
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-slate-800 pt-8 text-center">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} PGManager. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
