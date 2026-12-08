import React, { useMemo, useRef, useState } from 'react';
import { LeadFilterForm } from './components/LeadFilterForm';
import { ShowcaseSlider, SlideItem } from './components/ShowcaseSlider';
import { WhatsAppReadyCard } from './components/WhatsAppReadyCard';
import { trackMetaLead } from './utils/pixel';
import {
  LeadField,
  LeadFormData,
  ValidationErrors,
  buildWhatsAppUrl,
  hasValidationErrors,
  resolveWhatsAppNumber,
  validateLeadForm,
} from './utils/whatsapp';

const SHOWCASE_SLIDES: SlideItem[] = [
  {
    src: '/assets/aistudio/IMG-20261208-WA0001_d52f87bc.jpg',
    alt: 'Noor Lights and Decorating ki taraf se poore ghar par warm fairy lights ki sajawat',
  },
  {
    src: '/assets/aistudio/IMG-20261208-WA0002_fc081ba0.jpg',
    alt: 'Noor Lights and Decorating ki taraf se ghar ke bahar modern lighting decoration',
  },
];

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function App() {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    phone: '',
    eventDate: '',
    location: '',
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const directLinkRef = useRef<HTMLAnchorElement | null>(null);

  const whatsappNumber = useMemo(() => {
    const search = typeof window !== 'undefined' ? window.location.search : '';
    const envNumber = import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined;
    return resolveWhatsAppNumber(search, envNumber);
  }, []);

  const minDate = useMemo(() => getTodayIsoDate(), []);

  const handleFieldChange = (field: LeadField, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateLeadForm(formData);
    if (hasValidationErrors(validation)) {
      setErrors(validation);
      return;
    }

    const url = buildWhatsAppUrl(formData, whatsappNumber);
    trackMetaLead();
    setErrors({});
    setSubmittedUrl(url);

    // Trigger direct WhatsApp opening via native anchor element (avoids window.open)
    if (directLinkRef.current) {
      directLinkRef.current.href = url;
      directLinkRef.current.click();
    }
  };

  const handleEdit = () => {
    setSubmittedUrl(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-950">
      {/* Compact single-row brand header */}
      <header className="w-full border-b border-neutral-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-6">
          <a
            href="#top"
            id="top"
            className="text-base sm:text-lg font-bold tracking-tight text-neutral-950 whitespace-nowrap shrink-0"
          >
            Noor Lights and Decorating
          </a>
          <a
            href="#inquiry-form"
            className="hidden sm:inline-block text-sm font-medium text-neutral-700 hover:text-neutral-950 underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Rate Poochain
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-12 lg:gap-y-7 items-start">
          {/* Block 1: Clear headline (Top on mobile & left-top on desktop) */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
            <h1 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-bold tracking-tight leading-[1.18] text-neutral-950 text-balance">
              WhatsApp Par Event Ki Date Aur Rate Check Karein
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg">
              Bas 4 aasaan sawal bharein aur seedha WhatsApp par lighting aur sajawat ka rate paayein.
            </p>
          </div>

          {/* Block 2: 4-Question Form / WhatsApp Ready State (Above fold on mobile, right column on desktop) */}
          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2">
            {submittedUrl ? (
              <WhatsAppReadyCard
                formData={formData}
                whatsappUrl={submittedUrl}
                onEdit={handleEdit}
              />
            ) : (
              <LeadFilterForm
                formData={formData}
                errors={errors}
                minDate={minDate}
                onFieldChange={handleFieldChange}
                onSubmit={handleSubmit}
              />
            )}
          </div>

          {/* Block 3: Event Lighting Showcase Slider (Below form on mobile, left-bottom on desktop) */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 space-y-3">
            <ShowcaseSlider slides={SHOWCASE_SLIDES} />

            <div className="pt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-neutral-600">
              <span className="whitespace-nowrap">Shadi &amp; Mehndi</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">Ghar Ki Lighting</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">Stage Decor</span>
            </div>
          </div>
        </div>
      </main>

      {/* Hidden anchor for direct WhatsApp launch */}
      <a
        ref={directLinkRef}
        href="https://wa.me/"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
      >
        WhatsApp
      </a>

      {/* Quiet Footer */}
      <footer className="w-full border-t border-neutral-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
          <span>Noor Lights and Decorating</span>
          <span>WhatsApp par foran jawab</span>
        </div>
      </footer>
    </div>
  );
}
