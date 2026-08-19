"use client";

import { useState, type FormEvent } from "react";
import type { ContactFormUi } from "@/content/types";
import { fmt } from "@/lib/i18n";

const inputClass =
  "w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-body placeholder:text-muted/60 focus:border-accent focus:outline-none";

export default function ContactForm({
  ui,
  email,
}: {
  ui: ContactFormUi;
  email: string;
}) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    category: ui.categories[0],
    message: "",
  });

  const update =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = fmt(ui.mailSubject, {
      category: form.category,
      name: form.name,
      company: form.company,
    });
    const body = fmt(ui.mailBody, {
      name: form.name,
      company: form.company,
      email: form.email,
      category: form.category,
      message: form.message,
    });
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-line bg-surface p-8 md:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm">
            {ui.labelName} <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={update("name")}
            placeholder={ui.placeholderName}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-company" className="mb-2 block text-sm">
            {ui.labelCompany}
          </label>
          <input
            id="contact-company"
            type="text"
            value={form.company}
            onChange={update("company")}
            placeholder={ui.placeholderCompany}
            className={inputClass}
          />
        </div>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm">
            {ui.labelEmail} <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            placeholder={ui.placeholderEmail}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-category" className="mb-2 block text-sm">
            {ui.labelCategory} <span className="text-accent">*</span>
          </label>
          <select
            id="contact-category"
            required
            value={form.category}
            onChange={update("category")}
            className={inputClass}
          >
            {ui.categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="contact-message" className="mb-2 block text-sm">
          {ui.labelMessage} <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={form.message}
          onChange={update("message")}
          placeholder={ui.placeholderMessage}
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-body"
      >
        {ui.submit}
      </button>
      <p className="mt-3 text-xs text-muted/60">{ui.note}</p>
    </form>
  );
}
