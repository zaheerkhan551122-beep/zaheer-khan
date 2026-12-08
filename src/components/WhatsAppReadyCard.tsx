import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Pencil } from 'lucide-react';
import {
  LeadFormData,
  buildWhatsAppMessage,
  formatEventDateDisplay,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WhatsAppReadyCardProps {
  formData: LeadFormData;
  whatsappUrl: string;
  onEdit: () => void;
}

export const WhatsAppReadyCard: React.FC<WhatsAppReadyCardProps> = ({
  formData,
  whatsappUrl,
  onEdit,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage(formData));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-live="polite"
      className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
    >
      <div className="mb-5">
        <h2 className="text-lg sm:text-xl font-semibold text-neutral-950 tracking-tight">
          WhatsApp Khul Raha Hai
        </h2>
        <p className="text-sm text-neutral-600 mt-1">
          Agar WhatsApp khud na khule to neeche button dabayein.
        </p>
      </div>

      <dl className="divide-y divide-neutral-200 border border-neutral-200 rounded-xl bg-neutral-50/70 px-4">
        <div className="py-3 flex items-baseline justify-between gap-4">
          <dt className="text-xs font-medium text-neutral-500 shrink-0">Naam</dt>
          <dd className="text-sm font-medium text-neutral-950 text-right break-words">
            {formData.name.trim()}
          </dd>
        </div>
        <div className="py-3 flex items-baseline justify-between gap-4">
          <dt className="text-xs font-medium text-neutral-500 shrink-0">Phone</dt>
          <dd className="text-sm font-medium text-neutral-950 text-right tabular-nums">
            {formData.phone.trim()}
          </dd>
        </div>
        <div className="py-3 flex items-baseline justify-between gap-4">
          <dt className="text-xs font-medium text-neutral-500 shrink-0">
            Event Ki Tareekh
          </dt>
          <dd className="text-sm font-medium text-neutral-950 text-right tabular-nums">
            {formatEventDateDisplay(formData.eventDate)}
          </dd>
        </div>
        <div className="py-3 flex items-baseline justify-between gap-4">
          <dt className="text-xs font-medium text-neutral-500 shrink-0">Jagah</dt>
          <dd className="text-sm font-medium text-neutral-950 text-right break-words">
            {formData.location.trim()}
          </dd>
        </div>
      </dl>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 w-full min-h-[52px] px-6 py-3 rounded-xl bg-neutral-950 text-white font-semibold text-base hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-950 whitespace-nowrap"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span>Abhi WhatsApp Kholein</span>
        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="min-h-[44px] px-3 py-2 rounded-xl border border-neutral-300 bg-white text-neutral-950 text-sm font-medium hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Copy Ho Gaya</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Message Copy Karein</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onEdit}
          className="min-h-[44px] px-3 py-2 rounded-xl border border-neutral-300 bg-white text-neutral-950 text-sm font-medium hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 whitespace-nowrap"
        >
          <Pencil className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Details Badlein</span>
        </button>
      </div>
    </section>
  );
};
