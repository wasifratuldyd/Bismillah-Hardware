"use client";

import React, { useState } from "react";
import { Check, Clock, Copy, MapPin, MessageCircle, PhoneCall } from "lucide-react";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section id="contact" className="bg-brand-gray py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-navy-700">
            Get In Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Contact Bismillah Hardware
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Have a project list, bulk quotation request, or product availability question? Reach
            our Chattogram store team directly using the contact channels below.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Phone Placeholder */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-navy-700">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-900 text-brand-yellow">
                <PhoneCall className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-navy-900">Phone</h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Call our sales desk for immediate stock checks and BDT price quotes.
              </p>
              <p className="mt-4 font-mono text-base font-bold text-navy-900">
                +880 1XXX-XXXXXX
              </p>
              <p className="mt-1 text-xs text-slate-500">Phone number placeholder</p>
            </div>

            <button
              type="button"
              onClick={() => handleCopy("phone", "+880 1XXX-XXXXXX")}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-navy-900 px-4 py-2.5 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white"
            >
              {copiedField === "phone" ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  Placeholder Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Phone Placeholder
                </>
              )}
            </button>
          </div>

          {/* WhatsApp Placeholder */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-navy-700">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-yellow text-navy-900">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-navy-900">WhatsApp</h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Send item photos, hardware lists, or contractor requirements over WhatsApp.
              </p>
              <p className="mt-4 font-mono text-base font-bold text-navy-900">
                +880 1XXX-XXXXXX
              </p>
              <p className="mt-1 text-xs text-slate-500">WhatsApp number placeholder</p>
            </div>

            <button
              type="button"
              onClick={() => handleCopy("whatsapp", "+880 1XXX-XXXXXX")}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-yellow px-4 py-2.5 text-sm font-bold text-navy-900 transition hover:bg-brand-yellowHover"
            >
              {copiedField === "whatsapp" ? (
                <>
                  <Check className="h-4 w-4" />
                  Placeholder Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy WhatsApp Placeholder
                </>
              )}
            </button>
          </div>

          {/* Chattogram Address Placeholder */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-navy-700">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-900 text-brand-yellow">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-navy-900">Store Address</h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Visit our hardware store in Chattogram for in-person inspection &amp; pickup.
              </p>
              <p className="mt-4 text-sm font-bold text-navy-900">
                [Shop / Market Street Address Placeholder], Chattogram, Bangladesh
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5 text-navy-700" />
                Saturday – Thursday · Store Hours Placeholder
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                handleCopy(
                  "address",
                  "[Shop / Market Street Address Placeholder], Chattogram, Bangladesh"
                )
              }
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-navy-900 px-4 py-2.5 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white"
            >
              {copiedField === "address" ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  Address Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Address Placeholder
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
