'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Link } from '@/src/lib/i18n/navigation';
import { authClient } from '@/src/lib/auth-client';
import { VerifyEmailForm } from '@/src/components/verify-email-form';
import { Button } from '@/src/components/ui/button';
import { useRouter, useParams, useSearchParams } from 'next/navigation';

export default function VerifyEmailPage() {
	const [error, setError] = useState<string | string[] | null>(null);
	const [statusMessage, setStatusMessage] = useState<string | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isResending, setIsResending] = useState(false);
	const [isSendingInitial, setIsSendingInitial] = useState(false);
	const [hasSentInitial, setHasSentInitial] = useState(false);
	const router = useRouter();
	const params = useParams();
	const searchParams = useSearchParams();
	const locale = params?.locale || 'en';
	const userEmail = (searchParams.get('email') || '').trim();
	const { refetch } = authClient.useSession();
	const bgUrl = 'https://placehold.co/600x400';

	async function onSubmit(formData: FormData) {
		setError(null);
		setStatusMessage(null);
		if (!hasSentInitial) {
			setError('Send a verification email first.');
			return;
		}

		if (!userEmail) {
			setError('No email address found. Please sign up again.');
			return;
		}

		const otp = ((formData.get('otp') as string) || '').trim();
		if (!otp) {
			setError('Verification code is required.');
			return;
		}

		setIsSubmitting(true);
		try {
			const { error: verifyError } = await authClient.emailOtp.verifyEmail({
				email: userEmail,
				otp,
			});
			if (verifyError) {
				setError(verifyError.message || 'Verification failed');
				return;
			}

			setStatusMessage('Email verified successfully. Redirecting…');
			await refetch();
			router.push(`/login`);
		} catch (err: unknown) {
			const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
			setError(errorMessage);
		} finally {
			setIsSubmitting(false);
		}
	}

	async function sendVerificationEmail(kind: 'initial' | 'resend') {
		setError(null);
		setStatusMessage(null);

		if (!userEmail) {
			setError('No email address found. Please sign up again.');
			return;
		}

		if (kind === 'initial') {
			setIsSendingInitial(true);
		} else {
			setIsResending(true);
		}

		try {
			const { error: resendError } = await authClient.emailOtp.sendVerificationOtp({
				email: userEmail,
				type: 'email-verification',
			});
			if (resendError) {
				setError(resendError.message || 'Failed to send verification code.');
				return;
			}

			if (kind === 'initial') {
				setHasSentInitial(true);
				setStatusMessage('Verification code sent. Enter the 6-digit code below.');
			} else {
				setStatusMessage('A new verification code has been sent to your email.');
			}
		} catch (err: unknown) {
			const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
			setError(errorMessage);
		} finally {
			if (kind === 'initial') {
				setIsSendingInitial(false);
			} else {
				setIsResending(false);
			}
		}
	}

	async function handleResendOtp() {
		await sendVerificationEmail('resend');
	}

	async function handleInitialSend() {
		await sendVerificationEmail('initial');
	}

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
						{!hasSentInitial ? (
							<div className="flex flex-col gap-6 text-center">
								<div className="flex flex-col gap-2">
									<h1 className="text-2xl font-bold">Verify Your Email</h1>
									<p className="text-muted-foreground text-sm">
										Verify your email:{' '}
										<span className="font-medium break-all text-foreground">{userEmail || 'No email provided'}</span>
									</p>
								</div>
								{error && (
									<div className="text-destructive text-sm">{Array.isArray(error) ? error.join(', ') : error}</div>
								)}
								{statusMessage && !error && <div className="text-sm text-emerald-600">{statusMessage}</div>}
								<Button onClick={handleInitialSend} className="w-full" disabled={isSendingInitial || !userEmail}>
									{isSendingInitial ? 'Sending…' : 'Send Verification Email'}
								</Button>
								<div className="text-sm">
									Need a different email?{' '}
									<Link href="/sign-up" className="underline underline-offset-4">
										Sign up again
									</Link>
								</div>
							</div>
						) : (
							<VerifyEmailForm
								error={error || undefined}
								statusMessage={statusMessage ?? undefined}
								email={userEmail}
								onSubmit={onSubmit}
								onResend={handleResendOtp}
								isSubmitting={isSubmitting}
								isResending={isResending}
								locale={locale as string}
							/>
						)}
					</div>
				</div>
			</div>
			<div className="bg-muted relative hidden lg:block">
				{<Image src={bgUrl} alt="Image" fill className="object-cover" priority />}
			</div>
		</div>
	);
}
