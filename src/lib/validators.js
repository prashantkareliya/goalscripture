const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Digits with optional +, spaces, dashes, dots and brackets; 7–15 digits.
const PHONE_PATTERN = /^\+?[\d\s\-().]{7,20}$/;

export function validateContactPayload(payload) {
  const errors = {};

  if (!payload.name?.trim() || payload.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!EMAIL_PATTERN.test((payload.email ?? "").trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = (payload.phone ?? "").trim();
  const phoneDigits = phone.replace(/\D/g, "").length;
  if (phone && (!PHONE_PATTERN.test(phone) || phoneDigits < 7 || phoneDigits > 15)) {
    errors.phone = "Please enter a valid phone number, or leave this blank.";
  }

  if (!payload.service?.trim()) {
    errors.service = "Please choose a service.";
  }

  if (!payload.message?.trim() || payload.message.trim().length < 15) {
    errors.message = "Please tell us a little more about your project.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
