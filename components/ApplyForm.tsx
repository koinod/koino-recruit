"use client";
import { useState } from "react";

const STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC",
];

export function ApplyForm() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const r = await fetch("/api/apply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const j = await r.json();
      if (!r.ok || !j.ok) {
        setError(j.error || "Something went wrong. Try again.");
        setSubmitting(false);
        return;
      }
      window.location.href = j.next_step_url || "/welcome";
    } catch (err) {
      setError("Network error. Check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <section id="apply" className="border-b border-line">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <div className="mb-10">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Apply to join the team
          </h2>
          <p className="mt-3 text-muted">
            Two minutes. Real human reads every one. We&apos;ll reply within
            24 hours with a 15-minute intro call link.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="card grid gap-5"
          autoComplete="on"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" name="name" required placeholder="Jane Smith" />
            <Field label="Email" name="email" type="email" required placeholder="jane@example.com" />
            <Field label="Phone" name="phone" type="tel" required placeholder="(555) 123-4567" />
            <SelectField label="State" name="state" required options={STATES} />
          </div>

          <SelectField
            label="License status"
            name="license_status"
            required
            options={[
              "Licensed Life & Health",
              "Licensed Life only",
              "Studying for the exam",
              "Not yet licensed",
            ]}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField
              label="Years of insurance experience"
              name="years_experience"
              options={["0", "<1", "1-2", "3-5", "5-10", "10+"]}
              required
            />
            <Field
              label="Current IMO / agency"
              name="current_agency"
              placeholder="N/A if independent"
            />
          </div>

          <div>
            <label htmlFor="why" className="label">
              Why are you interested?
            </label>
            <textarea
              id="why"
              name="why"
              rows={4}
              required
              className="input resize-y"
              placeholder="What&apos;s broken at your current shop? What are you looking for?"
            />
          </div>

          <Field
            label="How did you hear about us?"
            name="referral_source"
            placeholder="Referral name, social, search, etc."
          />

          {error && (
            <div className="rounded-md border border-bad/40 bg-bad/10 p-3 text-sm text-bad">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-gold disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit application →"}
          </button>
          <p className="text-xs text-muted">
            By applying you agree to be contacted at the email and phone above
            about this opportunity. We don&apos;t sell or share your info.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label}
        {required && <span className="ml-1 text-gold">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="input"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label}
        {required && <span className="ml-1 text-gold">*</span>}
      </label>
      <select id={name} name={name} required={required} className="input">
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
