'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Link } from '@/src/lib/i18n/navigation';
import { authClient } from '@/src/lib/auth-client';
import { ResetPasswordForm } from '@/src/components/reset-password-form';
import { useParams } from 'next/navigation';
import { useRouter } from '@/src/lib/i18n/navigation';

export default function ForgotPasswordPage() {
	const [error, setError] = useState<string | string[] | null>(null);
	const [step, setStep] = useState<'email' | 'verify-and-reset'>('email');
	const [email, setEmail] = useState<string>('');
	const params = useParams();
	const router = useRouter();
	const locale = params?.locale || 'en'; // fallback to 'en' if not present
	const bgUrl = 'https://placehold.co/400';
	const onSubmit = async (formData: FormData) => {
		setError(null);

		if (step === 'email') {
			const emailValue = formData.get('email') as string;
			setEmail(emailValue);
			try {
				const { error } = await authClient.emailOtp.sendVerificationOtp({
					email: emailValue,
					type: 'forget-password',
				});
				if (error) {
					setError(error.message || 'Failed to send verification code');
				} else {
					setStep('verify-and-reset');
				}
			} catch (err: unknown) {
				const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
				setError(errorMessage);
			}
		} else if (step === 'verify-and-reset') {
			const otp = formData.get('otp') as string;
			const password = formData.get('password') as string;
			const confirmPassword = formData.get('confirmPassword') as string;

			if (password !== confirmPassword) {
				setError('Passwords do not match');
				return;
			}

			const { error } = await authClient.emailOtp.resetPassword({
				email: email,
				otp: otp,
				password: password,
			});

			if (error?.message) {
				setError(error.message);
			} else {
				router.push(`/login`);
			}
		}
	};

	return (
		<div className="grid min-h-svh lg:grid-cols-2">
			<div className="flex flex-col gap-4 p-6 md:p-10">
				<div className="flex justify-center gap-2 md:justify-start">
					<div className="flex items-center gap-2 font-medium">
						<Link href="/" className="flex items-center gap-2">
							<div className="bg-primary text-primary-foreground flex size-15 items-center justify-center rounded-md">
								<Image src="https://placehold.co/400" alt="Nexor logo" width={180} height={180} priority />
							</div>
							Nexor Software
						</Link>
					</div>
				</div>
				<div className="flex flex-1 items-center justify-center">
					<div className="w-full max-w-xs">
						<ResetPasswordForm
							error={error || undefined}
							step={step}
							email={email}
							onSubmit={onSubmit}
							locale={locale as string}
						/>
					</div>
				</div>
			</div>
			<div className="bg-muted relative hidden lg:block">
				{bgUrl && <Image src={bgUrl} alt="Image" fill className="object-cover" priority />}
			</div>
		</div>
	);
}
