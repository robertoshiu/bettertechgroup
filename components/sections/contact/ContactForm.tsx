"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

const categories = [
  "設備採購",
  "拆裝機運送",
  "技術導入",
  "人才培訓",
  "AI 應用",
] as const;

const inputClass =
  "w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-body placeholder:text-muted/60 focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    category: categories[0] as string,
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
    const subject = `【官網詢價】${form.category} — ${form.name}（${form.company}）`;
    const body = [
      `姓名：${form.name}`,
      `公司：${form.company}`,
      `Email：${form.email}`,
      `需求類別：${form.category}`,
      "",
      "訊息：",
      form.message,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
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
            姓名 <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={update("name")}
            placeholder="您的姓名"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-company" className="mb-2 block text-sm">
            公司
          </label>
          <input
            id="contact-company"
            type="text"
            value={form.company}
            onChange={update("company")}
            placeholder="公司 / 機構名稱"
            className={inputClass}
          />
        </div>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            placeholder="name@company.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-category" className="mb-2 block text-sm">
            需求類別 <span className="text-accent">*</span>
          </label>
          <select
            id="contact-category"
            required
            value={form.category}
            onChange={update("category")}
            className={inputClass}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="contact-message" className="mb-2 block text-sm">
          訊息 <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={form.message}
          onChange={update("message")}
          placeholder="請簡述您的需求，例如：設備類型、目標節點、時程等"
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-body"
      >
        送出詢價
      </button>
      <p className="mt-3 text-xs text-muted/60">
        送出後將開啟您的郵件軟體，內容已為您預先填妥。
      </p>
    </form>
  );
}
