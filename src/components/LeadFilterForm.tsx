import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LeadField, LeadFormData, ValidationErrors } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface LeadFilterFormProps {
  formData: LeadFormData;
  errors: ValidationErrors;
  minDate: string;
  onFieldChange: (field: LeadField, value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export const LeadFilterForm: React.FC<LeadFilterFormProps> = ({
  formData,
  errors,
  minDate,
  onFieldChange,
  onSubmit,
}) => {
  return (
    <form
      id="inquiry-form"
      onSubmit={onSubmit}
      noValidate
      className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
    >
      <div className="mb-5">
        <h2 className="text-lg sm:text-xl font-semibold text-neutral-950 tracking-tight">
          4 Aasaan Sawal
        </h2>
        <p className="text-sm text-neutral-600 mt-1">
          WhatsApp par baat karne ke liye details bharein.
        </p>
      </div>

      <div className="space-y-4">
        {/* Question 1: Name */}
        <div>
          <label
            htmlFor="lead-name"
            className="block text-sm font-semibold text-neutral-950 mb-1.5"
          >
            1. Aap Ka Naam
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={formData.name}
            onChange={(e) => onFieldChange('name', e.target.value)}
            placeholder="Apna poora naam likhein"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'lead-name-error' : undefined}
            className={`w-full h-12 px-4 rounded-xl text-base text-neutral-950 placeholder:text-neutral-400 bg-white border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
              errors.name
                ? 'border-red-600 focus:border-red-600'
                : 'border-neutral-300 focus:border-neutral-950'
            }`}
          />
          {errors.name && (
            <p
              id="lead-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Question 2: Phone Number */}
        <div>
          <label
            htmlFor="lead-phone"
            className="block text-sm font-semibold text-neutral-950 mb-1.5"
          >
            2. Phone Number
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={formData.phone}
            onChange={(e) => onFieldChange('phone', e.target.value)}
            placeholder="Jaise 0300 1234567"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'lead-phone-error' : undefined}
            className={`w-full h-12 px-4 rounded-xl text-base text-neutral-950 placeholder:text-neutral-400 bg-white border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
              errors.phone
                ? 'border-red-600 focus:border-red-600'
                : 'border-neutral-300 focus:border-neutral-950'
            }`}
          />
          {errors.phone && (
            <p
              id="lead-phone-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.phone}
            </p>
          )}
        </div>

        {/* Question 3: Event Date (Optional) */}
        <div>
          <label
            htmlFor="lead-date"
            className="block text-sm font-semibold text-neutral-950 mb-1.5"
          >
            3. Event Ki Tareekh{' '}
            <span className="font-normal text-neutral-500">(Zaroori Nahi)</span>
          </label>
          <input
            id="lead-date"
            name="eventDate"
            type="date"
            min={minDate}
            value={formData.eventDate}
            onChange={(e) => onFieldChange('eventDate', e.target.value)}
            aria-invalid={Boolean(errors.eventDate)}
            aria-describedby={errors.eventDate ? 'lead-date-error' : undefined}
            className={`w-full h-12 px-4 rounded-xl text-base text-neutral-950 bg-white border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
              errors.eventDate
                ? 'border-red-600 focus:border-red-600'
                : 'border-neutral-300 focus:border-neutral-950'
            }`}
          />
          {errors.eventDate && (
            <p
              id="lead-date-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.eventDate}
            </p>
          )}
        </div>

        {/* Question 4: Event Location */}
        <div>
          <label
            htmlFor="lead-location"
            className="block text-sm font-semibold text-neutral-950 mb-1.5"
          >
            4. Event Ki Jagah (Location)
          </label>
          <input
            id="lead-location"
            name="location"
            type="text"
            autoComplete="street-address"
            required
            value={formData.location}
            onChange={(e) => onFieldChange('location', e.target.value)}
            placeholder="Ilaqa, hall ya shehar likhein"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'lead-location-error' : undefined}
            className={`w-full h-12 px-4 rounded-xl text-base text-neutral-950 placeholder:text-neutral-400 bg-white border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
              errors.location
                ? 'border-red-600 focus:border-red-600'
                : 'border-neutral-300 focus:border-neutral-950'
            }`}
          />
          {errors.location && (
            <p
              id="lead-location-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.location}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full min-h-[52px] px-6 py-3 rounded-xl bg-neutral-950 text-white font-semibold text-base hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-950 whitespace-nowrap"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span>WhatsApp Par Bhejein</span>
        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </button>

      <p className="mt-3 text-center text-xs text-neutral-500">
        Aap ki details seedha WhatsApp par khul jayengi.
      </p>
    </form>
  );
};
