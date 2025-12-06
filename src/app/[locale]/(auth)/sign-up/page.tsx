"use client"

import { GalleryVerticalEnd } from "lucide-react"

import { SignupForm } from "@/src/components/signup-form"
import { useState } from "react";
import { useRouter } from "@/src/lib/i18n/navigation";
import { useParams } from "next/navigation";
import { authClient } from "@/src/lib/auth-client";
import { z } from "zod";

const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
	const router = useRouter();
	const params = useParams();
	const locale = params?.locale || 'en';

	async function onSubmit(formData: FormData) {
		setError(null);
    setValidationErrors({});
    setIsSubmitting(true);

		const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      password: formData.get('password') as string,
      confirmPassword: formData.get('confirmPassword') as string,
    };

    const result = signUpSchema.safeParse(data);

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        errors[String(issue.path[0])] = issue.message;
      });
      setValidationErrors(errors);
      setIsSubmitting(false);
      return;
    }

		const { name, email, password } = result.data;

		try {
			const { error } = await authClient.signUp.email(
				{
					email,
					name,
					password,
					callbackURL: `/${locale}/dashboard`,
				},
				{}
			);
			if (error) {
				setError(error.message || 'Sign up failed');
			} else {
				router.push(`/verify-email?email=${encodeURIComponent(email)}`);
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
        <SignupForm 
          onSubmit={onSubmit} 
          isSubmitting={isSubmitting} 
          error={error} 
          validationErrors={validationErrors}
        />
      </div>
    </div>
  )
}
