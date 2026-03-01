"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

type FormData = {
  name: string;
  role: string;
  school: string;
  email: string;
  phone: string;
  preferredDates: string;
  challenges: string;
  website: string; // honeypot
};

const initialData: FormData = {
  name: "",
  role: "",
  school: "",
  email: "",
  phone: "",
  preferredDates: "",
  challenges: "",
  website: "",
};

const roles = [
  "Principal",
  "Assistant Principal",
  "PD / Instructional Coordinator",
  "District Administrator",
  "Special Education Director",
  "Teacher Leader / Coach",
  "Teacher",
  "Other",
];

type FieldError = Partial<Record<keyof FormData, string>>;

function validate(data: FormData): FieldError {
  const errors: FieldError = {};
  if (!data.name.trim()) errors.name = "Full name is required.";
  if (!data.role) errors.role = "Please select your role.";
  if (!data.school.trim()) errors.school = "School or district name is required.";
  if (!data.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }
  return errors;
}

export function ContactForm() {
  const [form, setForm] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FieldError>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Focus first error field
      const firstKey = Object.keys(validationErrors)[0];
      document.getElementById(firstKey)?.focus();
      return;
    }

    setStatus("loading");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm(initialData);
      } else {
        setStatus("error");
        setServerError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setServerError("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-green-50 border border-green-100 rounded-2xl p-10 text-center"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 mx-auto mb-5">
          <svg
            className="w-7 h-7 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-charcoal mb-3">
          We received your message!
        </h3>
        <p className="text-charcoal/65 leading-relaxed max-w-sm mx-auto">
          Thanks for reaching out. We&rsquo;ll be in touch within 1–2 business
          days to schedule a discovery call or answer your questions.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm text-primary font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact and booking inquiry form"
    >
      {/* Honeypot – hidden from real users, visible to bots */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] opacity-0 pointer-events-none"
        tabIndex={-1}
      >
        <label htmlFor="website">Leave this blank</label>
        <input
          type="text"
          id="website"
          name="website"
          value={form.website}
          onChange={handleChange}
          autoComplete="off"
          tabIndex={-1}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Name */}
        <div className="sm:col-span-2 lg:col-span-1">
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-charcoal mb-1.5"
          >
            Full Name <span className="text-red-500" aria-label="required">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`w-full px-4 py-3 rounded-xl border text-sm text-charcoal placeholder:text-charcoal/38 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary ${
              errors.name ? "border-red-300" : "border-slate-200"
            }`}
            placeholder="Jane Smith"
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1.5 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        {/* Role */}
        <div>
          <label
            htmlFor="role"
            className="block text-sm font-semibold text-charcoal mb-1.5"
          >
            Your Role <span className="text-red-500" aria-label="required">*</span>
          </label>
          <select
            id="role"
            name="role"
            value={form.role}
            onChange={handleChange}
            aria-required="true"
            aria-invalid={!!errors.role}
            aria-describedby={errors.role ? "role-error" : undefined}
            className={`w-full px-4 py-3 rounded-xl border text-sm text-charcoal bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary appearance-none ${
              errors.role ? "border-red-300" : "border-slate-200"
            } ${!form.role ? "text-charcoal/38" : ""}`}
          >
            <option value="" disabled>
              Select your role
            </option>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          {errors.role && (
            <p id="role-error" role="alert" className="mt-1.5 text-xs text-red-600">
              {errors.role}
            </p>
          )}
        </div>

        {/* School/District */}
        <div className="sm:col-span-2">
          <label
            htmlFor="school"
            className="block text-sm font-semibold text-charcoal mb-1.5"
          >
            School or District <span className="text-red-500" aria-label="required">*</span>
          </label>
          <input
            id="school"
            name="school"
            type="text"
            value={form.school}
            onChange={handleChange}
            autoComplete="organization"
            aria-required="true"
            aria-invalid={!!errors.school}
            aria-describedby={errors.school ? "school-error" : undefined}
            className={`w-full px-4 py-3 rounded-xl border text-sm text-charcoal placeholder:text-charcoal/38 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary ${
              errors.school ? "border-red-300" : "border-slate-200"
            }`}
            placeholder="Jefferson Elementary, JCPS, etc."
          />
          {errors.school && (
            <p id="school-error" role="alert" className="mt-1.5 text-xs text-red-600">
              {errors.school}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-charcoal mb-1.5"
          >
            Email Address <span className="text-red-500" aria-label="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`w-full px-4 py-3 rounded-xl border text-sm text-charcoal placeholder:text-charcoal/38 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary ${
              errors.email ? "border-red-300" : "border-slate-200"
            }`}
            placeholder="jane@school.edu"
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-charcoal mb-1.5"
          >
            Phone{" "}
            <span className="font-normal text-charcoal/42">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            autoComplete="tel"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-charcoal placeholder:text-charcoal/38 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            placeholder="(502) 555-0100"
          />
        </div>

        {/* Preferred dates */}
        <div className="sm:col-span-2">
          <label
            htmlFor="preferredDates"
            className="block text-sm font-semibold text-charcoal mb-1.5"
          >
            Preferred Training Dates{" "}
            <span className="font-normal text-charcoal/42">(optional)</span>
          </label>
          <input
            id="preferredDates"
            name="preferredDates"
            type="text"
            value={form.preferredDates}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-charcoal placeholder:text-charcoal/38 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            placeholder="e.g., January or February 2026, school PD day on March 14…"
          />
        </div>

        {/* Challenges */}
        <div className="sm:col-span-2">
          <label
            htmlFor="challenges"
            className="block text-sm font-semibold text-charcoal mb-1.5"
          >
            Biggest Behavior Challenges Right Now{" "}
            <span className="font-normal text-charcoal/42">(optional)</span>
          </label>
          <textarea
            id="challenges"
            name="challenges"
            value={form.challenges}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-charcoal placeholder:text-charcoal/38 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"
            placeholder="Tell us a little about what your team is dealing with. The more context, the better we can tailor the conversation."
          />
        </div>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-5 p-4 bg-red-50 border border-red-100 rounded-xl text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <div className="mt-7">
        <Button
          type="submit"
          size="lg"
          className="w-full justify-center"
          disabled={status === "loading"}
          aria-disabled={status === "loading"}
        >
          {status === "loading" ? (
            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 12 0 12 0v4a8 8 0 00-8 8z"
                />
              </svg>
              Sending…
            </span>
          ) : (
            "Send Inquiry"
          )}
        </Button>
        <p className="mt-3 text-center text-xs text-charcoal/45">
          We typically respond within 1–2 business days.
        </p>
      </div>
    </form>
  );
}
