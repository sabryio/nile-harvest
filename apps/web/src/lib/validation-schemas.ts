// Zod validation schemas for all forms
// SRP: Owns form validation rules only

import * as z from "zod";

export const quoteFormSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  companyName: z.string().min(1, "Company name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  country: z.string().min(1, "Country is required"),
  productName: z.string().min(1, "Product is required"),
  monthlyVolume: z.string().min(1, "Estimated volume is required"),
  deliveryLocation: z.string().min(1, "Delivery location is required"),
  additionalRequirements: z.string(),
});

export const contactFormSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const wholesaleFormSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  companyName: z.string().min(1, "Company name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  country: z.string().min(1, "Country is required"),
  businessType: z.string().min(1, "Business type is required"),
  monthlyVolume: z.string().min(1, "Estimated volume is required"),
  productsInterested: z.string().min(1, "Please specify products of interest"),
  message: z.string(),
});

export type QuoteFormData = z.infer<typeof quoteFormSchema>;
export type ContactFormData = z.infer<typeof contactFormSchema>;
export type WholesaleFormData = z.infer<typeof wholesaleFormSchema>;
