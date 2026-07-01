// Wholesale partnership inquiry form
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
import { wholesaleFormSchema } from "@/lib/validation-schemas";
import { getContactInfo } from "@/lib/contact-info";
import { CheckCircle2 } from "lucide-react";

export function WholesaleForm() {
  const [submitted, setSubmitted] = useState(false);
  const contactInfo = getContactInfo();

  const form = useForm({
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      country: "",
      businessType: "",
      monthlyVolume: "",
      productsInterested: "",
      message: "",
    },
    validators: {
      onSubmit: wholesaleFormSchema,
    },
    onSubmit: async ({ value }) => {
      const subject = `Wholesale Partnership Inquiry: ${value.companyName}`;
      const body = `
Full Name: ${value.fullName}
Company: ${value.companyName}
Email: ${value.email}
Phone: ${value.phone}
Country: ${value.country}

Business Type: ${value.businessType}
Estimated Monthly Volume: ${value.monthlyVolume}
Products of Interest: ${value.productsInterested}

Additional Message:
${value.message || "None"}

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
      <div className="text-center">
        <CheckCircle2 className="w-16 h-16 text-harvest mx-auto mb-4" />
        <h3 className="font-display text-3xl mb-3">Email Client Opened</h3>
        <p className="text-forest/70 mb-6 max-w-md mx-auto">
          Your email client should have opened with a pre-filled wholesale
          inquiry. If not, please email us directly at{" "}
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
          Submit Another Inquiry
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
                <FieldLabel htmlFor={field.name}>
                  Full Name <span className="text-harvest">*</span>
                </FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  className="border-forest/20 focus:border-harvest"
                />
                <FieldError errors={field.state.meta.errors} />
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
                <FieldLabel htmlFor={field.name}>
                  Company Name <span className="text-harvest">*</span>
                </FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  className="border-forest/20 focus:border-harvest"
                />
                <FieldError errors={field.state.meta.errors} />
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
                <FieldLabel htmlFor={field.name}>
                  Email Address <span className="text-harvest">*</span>
                </FieldLabel>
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
                <FieldError errors={field.state.meta.errors} />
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
                <FieldLabel htmlFor={field.name}>
                  Phone Number <span className="text-harvest">*</span>
                </FieldLabel>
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
                <FieldError errors={field.state.meta.errors} />
              </Field>
            );
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form.Field
          name="country"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>
                  Country <span className="text-harvest">*</span>
                </FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  className="border-forest/20 focus:border-harvest"
                />
                <FieldError errors={field.state.meta.errors} />
              </Field>
            );
          }}
        />

        <form.Field
          name="businessType"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>
                  Business Type <span className="text-harvest">*</span>
                </FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="e.g., Supermarket, Restaurant, Distributor"
                  className="border-forest/20 focus:border-harvest"
                />
                <FieldError errors={field.state.meta.errors} />
              </Field>
            );
          }}
        />
      </div>

      <form.Field
        name="monthlyVolume"
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>
                Estimated Monthly Volume <span className="text-harvest">*</span>
              </FieldLabel>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                aria-invalid={isInvalid}
                placeholder="e.g., 10 tons, 2000 lbs"
                className="border-forest/20 focus:border-harvest"
              />
              <FieldError errors={field.state.meta.errors} />
            </Field>
          );
        }}
      />

      <form.Field
        name="productsInterested"
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>
                Products of Interest <span className="text-harvest">*</span>
              </FieldLabel>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                aria-invalid={isInvalid}
                placeholder="e.g., Berries, Vegetables, All Products"
                className="border-forest/20 focus:border-harvest"
              />
              <FieldError errors={field.state.meta.errors} />
            </Field>
          );
        }}
      />

      <form.Field
        name="message"
        children={(field) => (
          <Field>
            <FieldLabel htmlFor={field.name}>
              Additional Message (Optional)
            </FieldLabel>
            <Textarea
              id={field.name}
              name={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              placeholder="Tell us about your business requirements, certifications needed, delivery preferences, etc."
              rows={5}
              className="border-forest/20 focus:border-harvest resize-none"
            />
          </Field>
        )}
      />

      <Button
        type="submit"
        className="w-full bg-forest text-cream hover:bg-forest-deep py-6 text-base font-medium tracking-wide"
      >
        Submit Wholesale Inquiry
      </Button>

      <p className="text-xs text-forest/60 text-center">
        We respond to all wholesale inquiries within 48 hours with pricing and
        partnership details.
      </p>
    </form>
  );
}
