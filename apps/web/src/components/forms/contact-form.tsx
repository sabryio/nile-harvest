// General inquiry contact form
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
import { contactFormSchema } from "@/lib/validation-schemas";
import { getContactInfo } from "@/lib/contact-info";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const contactInfo = getContactInfo();

  const form = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
    validators: {
      onSubmit: contactFormSchema,
    },
    onSubmit: async ({ value }) => {
      const subject = value.subject;
      const body = `
Full Name: ${value.fullName}
Email: ${value.email}
Phone: ${value.phone}

Message:
${value.message}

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
          Your email client should have opened with a pre-filled message. If
          not, please email us directly at{" "}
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
          Send Another Message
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
        name="subject"
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>Subject</FieldLabel>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                aria-invalid={isInvalid}
                placeholder="e.g., Product Information Request"
                className="border-forest/20 focus:border-harvest"
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      />

      <form.Field
        name="message"
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>Message</FieldLabel>
              <Textarea
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                aria-invalid={isInvalid}
                placeholder="Please provide details about your inquiry..."
                rows={6}
                className="border-forest/20 focus:border-harvest resize-none"
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      />

      <Button
        type="submit"
        className="w-full bg-forest text-cream hover:bg-forest-deep py-6 text-base font-medium tracking-wide"
      >
        Send Message
      </Button>

      <p className="text-xs text-forest/60 text-center">
        We respond to all inquiries within 24 hours during business days.
      </p>
    </form>
  );
}
