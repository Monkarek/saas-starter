"use client"

import { GalleryVerticalEnd } from "lucide-react"

import { useState } from "react"
import { useParams } from "next/navigation"
import { useRouter } from "@/src/lib/i18n/navigation"
import { useTranslations } from "next-intl"
import { authClient } from "@/src/lib/auth-client"
import posthog from "posthog-js"

import { z } from "zod";
import { LoginForm } from "@/src/components/login-form"

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export default function LoginPage() {
  const [error, setError] = useState<string | string[] | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const params = useParams();
	const router = useRouter();
	const locale = params?.locale || 'en'; // fallback to 'en' if not present
	const t = useTranslations('LoginPage');

	async function onSubmit(formData: FormData) {
		setError(null);
    setValidationErrors({});
    setIsSubmitting(true);

    const data = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    };

    const result = loginSchema.safeParse(data);

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        errors[String(issue.path[0])] = issue.message;
      });
      setValidationErrors(errors);
      setIsSubmitting(false);
      return;
    }

    const { email, password } = result.data;

		try {
			const { data, error } = await authClient.signIn.email(
				{
					email,
					password,
				},
				{}
			);
			if (error) {
				// If sign-in itself failed, just show the error (e.g., "User not found", "Invalid password")
				setError(error.message || 'Login failed');
				return;
			}

			const user = data?.user;
			if (!user) {
				setError('Unexpected error: No user data');
				return;
			}

			// Ensure cookies are flushed before redirecting
			// This is important for fresh logins to ensure auth state is properly set
			await new Promise((resolve) => setTimeout(resolve, 100));

      posthog.identify(user.id, {
							email: email,
              name: user.name
						});

			const targetUrl = `/${locale}/dashboard`;

			// Use a hard navigation to bypass any cached middleware redirect responses
			if (typeof window !== 'undefined') {
				window.location.assign(targetUrl);
			} else {
				router.push('/dashboard');
			}
		} catch (err: unknown) {
			const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
			setError(errorMessage);
		} finally {
			setIsSubmitting(false);
		}
	}

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="size-4" />
          </div>
          Acme Inc.
        </a>
        <LoginForm 
          onSubmit={onSubmit} 
          isSubmitting={isSubmitting} 
          error={error} 
          validationErrors={validationErrors}
        />
      </div>
    </div>
  )
}
