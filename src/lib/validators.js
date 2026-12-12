const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(payload) {
  const errors = {};

  if (!payload.name?.trim() || payload.name.trim().length < 2) {
    errors.name = "Please share your name (at least 2 characters).";
  }

  if (!EMAIL_PATTERN.test((payload.email ?? "").trim())) {
    errors.email = "Please enter a valid work or personal email.";
  }

  if (!payload.service?.trim()) {
    errors.service = "Select the area you need help with.";
  }

  if (!payload.message?.trim() || payload.message.trim().length < 15) {
    errors.message = "Tell us a bit about your goals (at least 15 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
