import { SERVICES } from "@/data/services";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Digits with optional +, spaces, dashes, dots and brackets; 7–15 digits.
const PHONE_PATTERN = /^\+?[\d\s\-().]{7,20}$/;

export const NOT_SURE = "Not sure yet / other";
export const SERVICE_OPTIONS = [...SERVICES.map((service) => service.title), NOT_SURE];

// Upper limits keep enquiry emails a sensible size and block abuse.
export const MAX_LENGTH = {
  name: 100,
  email: 254,
  company: 120,
  message: 5000,
};

export function validateContactPayload(payload) {
  const errors = {};
  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const company = (payload.company ?? "").trim();
  const message = (payload.message ?? "").trim();

  if (name.length < 2) {
    errors.name = "Please enter your name.";
  } else if (name.length > MAX_LENGTH.name) {
    errors.name = `Please keep your name under ${MAX_LENGTH.name} characters.`;
  }

  if (!EMAIL_PATTERN.test(email) || email.length > MAX_LENGTH.email) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = (payload.phone ?? "").trim();
  const phoneDigits = phone.replace(/\D/g, "").length;
  if (phone && (!PHONE_PATTERN.test(phone) || phoneDigits < 7 || phoneDigits > 15)) {
    errors.phone = "Please enter a valid phone number, or leave this blank.";
  }

  if (company.length > MAX_LENGTH.company) {
    errors.company = `Please keep the company name under ${MAX_LENGTH.company} characters.`;
  }

  if (!SERVICE_OPTIONS.includes(payload.service)) {
    errors.service = "Please choose a service.";
  }

  if (message.length < 15) {
    errors.message = "Please tell us a little more about your project.";
  } else if (message.length > MAX_LENGTH.message) {
    errors.message = `Please keep your message under ${MAX_LENGTH.message} characters.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
