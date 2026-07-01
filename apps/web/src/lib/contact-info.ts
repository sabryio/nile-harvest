// Deep Module: Contact Information
// Interface: Simple (1 function)
// Implementation: Centralized contact details with clear TODO markers
// SRP: Owns company contact information only

export interface ContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  businessHours: string;
  companyName: string;
}

// TODO: Replace placeholders with actual business contact information
export function getContactInfo(): ContactInfo {
  return {
    email: "info@freshlyfrozen-eg.com",
    phone: "+20 XXX XXX XXXX",
    whatsapp: "+20 XXX XXX XXXX",
    address: "Egypt",
    businessHours: "Sun-Thu: 9AM-6PM EET",
    companyName: "Freshly Frozen Preservation Co.",
  };
}
