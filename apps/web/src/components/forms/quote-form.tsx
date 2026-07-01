// Product-specific quote request form
// Submission: Generates mailto: link with form data
// Future: Replace mailto with API call

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { Button } from "@nile-harvest/ui/components/button";
import { Input } from "@nile-harvest/ui/components/input";
import { Textarea } from "@nile-harvest/ui/components/textarea";
import {
  Field,
  FieldLabel,
  FieldError,
} from "@nile-harvest/ui/components/field";
import { quoteFormSchema } from "@/lib/validation-schemas";
import { getContactInfo } from "@/lib/contact-info";
import { CheckCircle2 } from "lucide-react";

interface QuoteFormProps {
  productName: string;
}

export function QuoteForm({ productName }: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const contactInfo = getContactInfo();

  const form = useForm({
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      country: "",
      productName,
      monthlyVolume: "",
      deliveryLocation: "",
      additionalRequirements: "",
    },
    validators: {
      onSubmit: quoteFormSchema,
    },
    onSubmit: async ({ value }) => {
      const subject = `Wholesale Quote Request: ${value.productName}`;
      const body = `
Full Name: ${value.fullName}
Company: ${value.companyName}
Email: ${value.email}
Phone: ${value.phone}
Country: ${value.country}

Product: ${value.productName}
Estimated Monthly Volume: ${value.monthlyVolume}
Delivery Location: ${value.deliveryLocation}

Additional Requirements:
${value.additionalRequirements || "None"}

---
This inquiry was submitted via the Freshly Frozen website.
      `.trim();

      const mailtoLink = `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoLink;

      setSubmitted(true);
    },
  });

  if (submitted) {
    return (
      <div className="bg-sage/20 rounded-xl p-8 border border-forest/10 text-center">
        <CheckCircle2 className="w-12 h-12 text-harvest mx-auto mb-4" />
        <h3 className="font-display text-2xl mb-2">Email Client Opened</h3>
        <p className="text-sm text-forest/70 mb-6">
          Your email client should have opened with a pre-filled quote request.
          If not, please email us directly at{" "}
          <a
            href={`mailto:${contactInfo.email}`}
            className="text-harvest hover:underline"
          >
            {contactInfo.email}
          </a>
        </p>
        <Button
          type="button"
          onClick={() => setSubmitted(false)}
          className="bg-forest text-cream hover:bg-forest-deep"
        >
          Submit Another Quote Request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form.Field
          name="fullName"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Full Name</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  className="border-forest/20 focus:border-harvest"
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        <form.Field
          name="companyName"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Company Name</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  className="border-forest/20 focus:border-harvest"
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form.Field
          name="email"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Email Address</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="email"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  className="border-forest/20 focus:border-harvest"
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        <form.Field
          name="phone"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Phone Number</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="tel"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="+20 XXX XXX XXXX"
                  className="border-forest/20 focus:border-harvest"
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
      </div>

      <form.Field
        name="country"
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>Country</FieldLabel>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                aria-invalid={isInvalid}
                className="border-forest/20 focus:border-harvest"
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      />

      <form.Field
        name="productName"
        children={(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Product</FieldLabel>
            <Input
              id={field.name}
              name={field.name}
              value={field.state.value}
              readOnly
              disabled
              className="bg-sage/10 border-forest/10"
            />
          </Field>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form.Field
          name="monthlyVolume"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>
                  Estimated Monthly Volume
                </FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="e.g., 5 tons, 500 lbs"
                  className="border-forest/20 focus:border-harvest"
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        <form.Field
          name="deliveryLocation"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>
                  Delivery Port/Location
                </FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="e.g., Los Angeles, CA"
                  className="border-forest/20 focus:border-harvest"
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
      </div>

      <form.Field
        name="additionalRequirements"
        children={(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>
              Additional Requirements (Optional)
            </FieldLabel>
            <Textarea
              id={field.name}
              name={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              placeholder="Custom packaging, certifications, delivery schedule, etc."
              rows={4}
              className="border-forest/20 focus:border-harvest resize-none"
            />
          </Field>
        )}
      />

      <Button
        type="submit"
        className="w-full bg-forest text-cream hover:bg-forest-deep py-6 text-base font-medium tracking-wide"
      >
        Request Quote
      </Button>

      <p className="text-xs text-forest/60 text-center">
        Submitting this form will open your email client with a pre-filled
        message. We respond to all quote requests within 48 hours.
      </p>
    </form>
  );
}
