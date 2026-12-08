import { useState } from "react";
import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const NOTIFY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_NOTIFY_TEMPLATE_ID;
const REPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_REPLY_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const AUTO_REPLY_DELAY_MS = 2000;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Custom Software Development",
    budget: "",
    message: "",
    honeypot: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic honeypot spam check
    if (formData.honeypot) return;

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email address, and project details.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    const subjectLine = formData.budget
      ? `${formData.projectType} (${formData.budget})`
      : formData.projectType;

    const templateParams = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: subjectLine,
      message: formData.message.trim(),
      time: new Date().toLocaleString("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };

    try {
      await emailjs.send(SERVICE_ID, NOTIFY_TEMPLATE_ID, templateParams, {
        publicKey: PUBLIC_KEY,
      });

      try {
        await sleep(AUTO_REPLY_DELAY_MS);
        await emailjs.send(SERVICE_ID, REPLY_TEMPLATE_ID, templateParams, {
          publicKey: PUBLIC_KEY,
        });
      } catch (replyError) {
        console.error("Auto-reply failed:", replyError);
      }

      setStatus({
        type: "success",
        message: "Thank you! Your project inquiry has been sent successfully.",
      });

      setFormData({
        name: "",
        email: "",
        projectType: "Custom Software Development",
        budget: "",
        message: "",
        honeypot: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus({
        type: "error",
        message:
          "Unable to send your message right now. Please email muhadismgl.tech@gmail.com directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-gray-200/80 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-blue-600">
              Start a Project
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Have an idea?{" "}
              <span className="font-serif-display font-normal italic text-blue-600">
                Let&apos;s turn it into something real.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              Whether you need a custom business application, a management
              system, or a modern website, let&apos;s discuss your requirements
              and explore the right solution.
            </p>

            {/* Direct Channels */}
            <div className="mt-8 space-y-4">
              <a
                href="mailto:muhadismgl.tech@gmail.com"
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-[#FAFAF8] p-4 transition-colors hover:border-blue-300 hover:bg-white"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-gray-900">
                    muhadismgl.tech@gmail.com
                  </p>
                </div>
                <span className="text-sm text-blue-600">↗</span>
              </a>

              <a
                href="https://github.com/TechOraStudio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-[#FAFAF8] p-4 transition-colors hover:border-blue-300 hover:bg-white"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-gray-900">
                    github.com/TechOraStudio
                  </p>
                </div>
                <span className="text-sm text-blue-600">↗</span>
              </a>

              <a
                href="https://linkedin.com/in/techOrastudio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-[#FAFAF8] p-4 transition-colors hover:border-blue-300 hover:bg-white"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-gray-900">
                    linkedin.com/in/techOrastudio
                  </p>
                </div>
                <span className="text-sm text-blue-600">↗</span>
              </a>
            </div>
          </div>

          {/* Right Column — Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-gray-200 bg-[#FAFAF8] p-6 shadow-sm sm:p-8"
              noValidate
            >
              {/* Honeypot */}
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-semibold text-gray-800"
                  >
                    Your Name <span className="text-blue-600">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Muhammad Ali"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-semibold text-gray-800"
                  >
                    Email Address <span className="text-blue-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="projectType"
                    className="mb-1.5 block text-sm font-semibold text-gray-800"
                  >
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                  >
                    <option value="Custom Software Development">
                      Custom Software Development
                    </option>
                    <option value="Full-Stack Web Application">
                      Full-Stack Web Application
                    </option>
                    <option value="Business Website">Business Website</option>
                    <option value="Backend & API Development">
                      Backend &amp; API Development
                    </option>
                    <option value="Other / General Inquiry">
                      Other / General Inquiry
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="mb-1.5 block text-sm font-semibold text-gray-800"
                  >
                    Budget Range <span className="text-xs font-normal text-gray-500">(Optional)</span>
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                  >
                    <option value="">Prefer to discuss</option>
                    <option value="Under $500">Under $500</option>
                    <option value="$500 - $1,500">$500 – $1,500</option>
                    <option value="$1,500 - $3,000">$1,500 – $3,000</option>
                    <option value="$3,000+">$3,000+</option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-semibold text-gray-800"
                >
                  Project Details <span className="text-blue-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your goals, timeline, and what you'd like to build..."
                  className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                />
              </div>

              {status.message && (
                <div
                  role="status"
                  className={`mt-5 rounded-xl border px-4 py-3 text-sm font-medium ${
                    status.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-red-200 bg-red-50 text-red-800"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending Inquiry..." : "Send Project Inquiry →"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
