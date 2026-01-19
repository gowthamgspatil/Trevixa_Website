import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, CheckCircle2, Loader2, Eye, EyeOff } from 'lucide-react';
import { useForm, ValidationRule } from '@/hooks/useForm';
import { apiClient } from '@/lib/api-client';

interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export const SignupForm = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const validationRules: { [K in keyof SignupFormData]: ValidationRule } = {
    firstName: {
      required: 'First name is required',
      minLength: [2, 'First name must be at least 2 characters'],
      maxLength: [50, 'First name must be at most 50 characters'],
    },
    lastName: {
      required: 'Last name is required',
      minLength: [2, 'Last name must be at least 2 characters'],
      maxLength: [50, 'Last name must be at most 50 characters'],
    },
    email: {
      required: 'Email is required',
      email: 'Please enter a valid email address',
    },
    password: {
      required: 'Password is required',
      minLength: [8, 'Password must be at least 8 characters'],
      pattern: [
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        'Password must contain uppercase, lowercase, and numbers',
      ],
    },
    confirmPassword: {
      required: 'Please confirm your password',
      custom: function(value) {
        if (value !== form.values.password) {
          return 'Passwords do not match';
        }
        return null;
      },
    },
    acceptTerms: {
      required: 'You must accept the terms and conditions',
    },
  };

  const form = useForm<SignupFormData>(
    {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
    validationRules
  );

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      setApiError(null);
      setSuccessMessage(null);

      const response = await apiClient.post('/auth/register', {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password,
      });

      if (!response.success) {
        setApiError(response.error || 'Registration failed. Please try again.');
        return;
      }

      // Store auth token
      const authResponse = response.data as any;
      if (authResponse.token) {
        apiClient.setToken(authResponse.token);
      }

      setSuccessMessage('Account created successfully! Redirecting...');
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (error) {
      setApiError(error instanceof Error ? error.message : 'An unexpected error occurred');
    }
  });

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Error Alert */}
        {apiError && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800 dark:text-red-300">{apiError}</p>
          </div>
        )}

        {/* Success Alert */}
        {successMessage && (
          <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-green-800 dark:text-green-300">{successMessage}</p>
          </div>
        )}

        {/* First Name */}
        <div>
          <Label htmlFor="firstName" className="text-sm font-medium">
            First Name
          </Label>
          <Input
            id="firstName"
            name="firstName"
            type="text"
            placeholder="John"
            value={form.values.firstName}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            className={form.touched.firstName && form.errors.firstName ? 'border-red-500' : ''}
            disabled={form.isSubmitting}
          />
          {form.touched.firstName && form.errors.firstName && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{form.errors.firstName}</p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <Label htmlFor="lastName" className="text-sm font-medium">
            Last Name
          </Label>
          <Input
            id="lastName"
            name="lastName"
            type="text"
            placeholder="Doe"
            value={form.values.lastName}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            className={form.touched.lastName && form.errors.lastName ? 'border-red-500' : ''}
            disabled={form.isSubmitting}
          />
          {form.touched.lastName && form.errors.lastName && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{form.errors.lastName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="email" className="text-sm font-medium">
            Email Address
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="john@example.com"
            value={form.values.email}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            className={form.touched.email && form.errors.email ? 'border-red-500' : ''}
            disabled={form.isSubmitting}
          />
          {form.touched.email && form.errors.email && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{form.errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <Label htmlFor="password" className="text-sm font-medium">
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.values.password}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              className={form.touched.password && form.errors.password ? 'border-red-500 pr-10' : 'pr-10'}
              disabled={form.isSubmitting}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {form.touched.password && form.errors.password && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{form.errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <Label htmlFor="confirmPassword" className="text-sm font-medium">
            Confirm Password
          </Label>
          <div className="relative">
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.values.confirmPassword}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              className={form.touched.confirmPassword && form.errors.confirmPassword ? 'border-red-500 pr-10' : 'pr-10'}
              disabled={form.isSubmitting}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {form.touched.confirmPassword && form.errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{form.errors.confirmPassword}</p>
          )}
        </div>

        {/* Terms Checkbox */}
        <div className="flex items-start">
          <input
            id="acceptTerms"
            name="acceptTerms"
            type="checkbox"
            checked={form.values.acceptTerms}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            className="mt-1"
            disabled={form.isSubmitting}
          />
          <label htmlFor="acceptTerms" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
            I agree to the{' '}
            <a href="/terms" className="text-blue-600 hover:underline dark:text-blue-400">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="/privacy" className="text-blue-600 hover:underline dark:text-blue-400">
              Privacy Policy
            </a>
          </label>
        </div>
        {form.touched.acceptTerms && form.errors.acceptTerms && (
          <p className="text-sm text-red-600 dark:text-red-400">{form.errors.acceptTerms}</p>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={form.isSubmitting || !form.isDirty}
          className="w-full"
        >
          {form.isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Creating Account...
            </>
          ) : (
            'Create Account'
          )}
        </Button>
      </form>
    </div>
  );
};

export default SignupForm;
