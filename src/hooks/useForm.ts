import { useState, useCallback } from 'react';

export interface ValidationRule {
  required?: boolean | string;
  minLength?: number | [number, string];
  maxLength?: number | [number, string];
  pattern?: RegExp | [RegExp, string];
  custom?: (value: any) => string | null;
  email?: boolean | string;
  url?: boolean | string;
  min?: number | [number, string];
  max?: number | [number, string];
}

export interface FormErrors {
  [key: string]: string | undefined;
}

export interface FormValues {
  [key: string]: any;
}

export interface UseFormReturn<T extends FormValues> {
  values: T;
  errors: FormErrors;
  touched: { [key: string]: boolean };
  setFieldValue: (field: string, value: any) => void;
  setFieldError: (field: string, error: string) => void;
  setFieldTouched: (field: string, touched?: boolean) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleSubmit: (onSubmit: (values: T) => Promise<void> | void) => (e: React.FormEvent) => Promise<void>;
  resetForm: () => void;
  isSubmitting: boolean;
  isDirty: boolean;
}

/**
 * Comprehensive form validation hook
 * Handles form state, validation, and submission
 */
export function useForm<T extends FormValues>(
  initialValues: T,
  validationRules?: { [K in keyof T]: ValidationRule },
  onSubmit?: (values: T) => Promise<void> | void
): UseFormReturn<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ============ Validation Functions ============

  const validateField = useCallback((field: string, value: any): string | undefined => {
    const rules = validationRules?.[field as keyof T];
    if (!rules) return undefined;

    // Required
    if (rules.required) {
      if (!value || (typeof value === 'string' && !value.trim())) {
        return typeof rules.required === 'string' ? rules.required : `${field} is required`;
      }
    }

    if (!value && !rules.required) return undefined;

    // Email
    if (rules.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return typeof rules.email === 'string' ? rules.email : 'Invalid email address';
      }
    }

    // URL
    if (rules.url) {
      try {
        new URL(value);
      } catch {
        return typeof rules.url === 'string' ? rules.url : 'Invalid URL';
      }
    }

    // Min/Max Length
    if (rules.minLength) {
      const [min, msg] = Array.isArray(rules.minLength)
        ? rules.minLength
        : [rules.minLength, `Must be at least ${rules.minLength} characters`];
      if (value.length < min) return msg;
    }

    if (rules.maxLength) {
      const [max, msg] = Array.isArray(rules.maxLength)
        ? rules.maxLength
        : [rules.maxLength, `Must be at most ${rules.maxLength} characters`];
      if (value.length > max) return msg;
    }

    // Min/Max Number
    if (rules.min) {
      const [min, msg] = Array.isArray(rules.min)
        ? rules.min
        : [rules.min, `Must be at least ${rules.min}`];
      if (Number(value) < min) return msg;
    }

    if (rules.max) {
      const [max, msg] = Array.isArray(rules.max)
        ? rules.max
        : [rules.max, `Must be at most ${rules.max}`];
      if (Number(value) > max) return msg;
    }

    // Pattern
    if (rules.pattern) {
      const [pattern, msg] = Array.isArray(rules.pattern)
        ? rules.pattern
        : [rules.pattern, `Invalid ${field} format`];
      if (!pattern.test(value)) return msg;
    }

    // Custom validation
    if (rules.custom) {
      return rules.custom(value);
    }

    return undefined;
  }, [validationRules]);

  const validateForm = useCallback((): FormErrors => {
    const newErrors: FormErrors = {};
    Object.keys(initialValues).forEach(field => {
      const error = validateField(field, values[field as keyof T]);
      if (error) newErrors[field] = error;
    });
    return newErrors;
  }, [values, validateField, initialValues]);

  // ============ Event Handlers ============

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value, type } = e.target;
      const fieldValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
      
      setValues(prev => ({ ...prev, [name]: fieldValue }));
      
      // Clear error when user starts typing
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name } = e.target;
      setTouched(prev => ({ ...prev, [name]: true }));

      // Validate on blur
      const error = validateField(name, values[name as keyof T]);
      setErrors(prev => ({ ...prev, [name]: error }));
    },
    [validateField, values]
  );

  const setFieldValue = useCallback((field: string, value: any) => {
    setValues(prev => ({ ...prev, [field]: value }));
  }, []);

  const setFieldError = useCallback((field: string, error: string) => {
    setErrors(prev => ({ ...prev, [field]: error }));
  }, []);

  const setFieldTouched = useCallback((field: string, touched = true) => {
    setTouched(prev => ({ ...prev, [field]: touched }));
  }, []);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const handleSubmit = useCallback(
    (submitHandler?: (values: T) => Promise<void> | void) => async (e: React.FormEvent) => {
      e.preventDefault();
      
      const newErrors = validateForm();
      setErrors(newErrors);
      
      // Mark all fields as touched
      const allTouched = Object.keys(initialValues).reduce(
        (acc, key) => ({ ...acc, [key]: true }),
        {}
      );
      setTouched(allTouched);

      if (Object.keys(newErrors).length > 0) {
        return;
      }

      try {
        setIsSubmitting(true);
        await Promise.resolve(submitHandler ? submitHandler(values) : onSubmit?.(values));
      } catch (error) {
        console.error('Form submission error:', error);
        setErrors(prev => ({
          ...prev,
          submit: error instanceof Error ? error.message : 'An error occurred',
        }));
      } finally {
        setIsSubmitting(false);
      }
    },
    [validateForm, values, initialValues, onSubmit]
  );

  const isDirty = JSON.stringify(values) !== JSON.stringify(initialValues);

  return {
    values,
    errors,
    touched,
    setFieldValue,
    setFieldError,
    setFieldTouched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    isSubmitting,
    isDirty,
  };
}

export default useForm;
