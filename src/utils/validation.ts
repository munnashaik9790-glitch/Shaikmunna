export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactInput, string>>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function validateContact(input: ContactInput): ValidationResult {
  const errors: Partial<Record<keyof ContactInput, string>> = {};

  if (!input.name.trim()) {
    errors.name = "Name is required";
  } else if (input.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!input.email.trim()) {
    errors.email = "Email is required";
  } else if (!isValidEmail(input.email)) {
    errors.email = "Email is invalid";
  }

  if (!input.message.trim()) {
    errors.message = "Message is required";
  } else if (input.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
