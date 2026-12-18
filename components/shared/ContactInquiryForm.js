"use client";

import { useState } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { CheckIcon } from "@/components/shared/Icons";

export default function ContactInquiryForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    desk: "Editorial Desk",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const mailtoHref = `mailto:${BRAND_CONFIG.contact.editorialEmail}?subject=${encodeURIComponent(
      `[${formState.desk}] Inquiry from ${formState.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    )}`;

    return (
      <div className="border border-[#E5E0D8] bg-[#F7F5F1] p-6 sm:p-8 space-y-4">
        <div className="inline-flex h-10 w-10 items-center justify-center bg-[#851F2B] text-white">
          <CheckIcon className="h-5 w-5" />
        </div>
        <h2 className="font-serif-display text-2xl font-bold text-[#242424]">
          Inquiry Prepared for {formState.desk}
        </h2>
        <p className="text-sm leading-relaxed text-[#77716B]">
          Thank you, <strong>{formState.name}</strong>. Because this public
          portal phase operates without a backend submission database, you can
          dispatch your message directly via your email client below.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={mailtoHref}
            className="bg-[#851F2B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#6B1721] transition-colors"
          >
            Open Email Draft
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFormState({
                name: "",
                email: "",
                desk: "Editorial Desk",
                message: "",
              });
            }}
            className="border border-[#CFC8BC] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#242424] hover:border-[#242424]"
          >
            Compose Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#E5E0D8] bg-white p-6 sm:p-8 space-y-5"
    >
      <div className="border-b border-[#E5E0D8] pb-3">
        <h2 className="font-serif-display text-2xl font-bold text-[#242424]">
          Write to the Newsroom
        </h2>
        <p className="mt-1 text-xs text-[#77716B]">
          Corrections, reader letters, syndication requests, and press releases.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={formState.name}
            onChange={(e) =>
              setFormState((s) => ({ ...s, name: e.target.value }))
            }
            placeholder="Your name"
            className="w-full border border-[#CFC8BC] bg-[#F7F5F1]/60 px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#851F2B] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={formState.email}
            onChange={(e) =>
              setFormState((s) => ({ ...s, email: e.target.value }))
            }
            placeholder="reader@example.com"
            className="w-full border border-[#CFC8BC] bg-[#F7F5F1]/60 px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#851F2B] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-desk"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#242424]"
        >
          Department / Desk
        </label>
        <select
          id="contact-desk"
          value={formState.desk}
          onChange={(e) =>
            setFormState((s) => ({ ...s, desk: e.target.value }))
          }
          className="w-full border border-[#CFC8BC] bg-[#F7F5F1]/60 px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#851F2B] focus:bg-white focus:outline-none"
        >
          <option value="Editorial Desk">Editorial &amp; Corrections Desk</option>
          <option value="Jyotish Desk">Jyotish &amp; Rashifal Desk</option>
          <option value="Grievance Redressal">Grievance Redressal</option>
          <option value="Partnerships">Advertising &amp; Syndication</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#242424]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={formState.message}
          onChange={(e) =>
            setFormState((s) => ({ ...s, message: e.target.value }))
          }
          placeholder="Share your feedback, story tip, or correction reference..."
          className="w-full border border-[#CFC8BC] bg-[#F7F5F1]/60 px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#851F2B] focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="bg-[#851F2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#6B1721] transition-colors"
      >
        Prepare Editorial Inquiry
      </button>
    </form>
  );
}
