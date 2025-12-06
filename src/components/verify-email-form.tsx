import React from 'react';
import { cn } from '@/src/lib/utils';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { InputOTP, InputOTPGroup, InputOTPSlot } from './ui/input-otp';
import { useTranslations } from 'next-intl';

import posthog from 'posthog-js';

interface VerifyEmailFormProps extends Omit<React.ComponentPropsWithoutRef<'form'>, 'onSubmit'> {
	error?: string | string[];
	onSubmit: (formData: FormData) => Promise<void>;
	email: string;
	locale: string;
	onResend: () => Promise<void> | void;
	isSubmitting?: boolean;
	isResending?: boolean;
	statusMessage?: string;
}

export function VerifyEmailForm({
	error,
	onSubmit,
	email,
	locale,
	onResend,
	isSubmitting = false,
	isResending = false,
	statusMessage,
	className,
	...props
}: VerifyEmailFormProps) {
	const t = useTranslations('VerifyEmailForm');
	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		await onSubmit(formData);
	}

	return (
		<form className={cn('flex flex-col gap-6', className)} onSubmit={handleSubmit} {...props}>
			<div className="flex flex-col items-center gap-2 text-center">
				<h1 className="text-2xl font-bold">{t('title')}</h1>
				<p className="text-muted-foreground text-sm text-balance">
					{t('subtitle')} <span className="font-medium text-foreground">{email}</span>
				</p>
				<p className="text-muted-foreground text-xs">{t('enterCode')}</p>
			</div>
			{error && (
				<div className="text-destructive text-center text-sm">{Array.isArray(error) ? error.join(', ') : error}</div>
			)}
			{statusMessage && !error && <div className="text-center text-sm text-emerald-600">{statusMessage}</div>}
			<div className="grid gap-6">
				<div className="grid gap-3">
					<Label htmlFor="otp">{t('verificationCode')}</Label>
					<InputOTP maxLength={6} name="otp" id="otp" disabled={isSubmitting}>
						<InputOTPGroup className="mx-auto">
							<InputOTPSlot index={0} />
							<InputOTPSlot index={1} />
							<InputOTPSlot index={2} />
							<InputOTPSlot index={3} />
							<InputOTPSlot index={4} />
							<InputOTPSlot index={5} />
						</InputOTPGroup>
					</InputOTP>
				</div>
				<Button type="submit" className="w-full" disabled={isSubmitting || !email}>
					{isSubmitting ? t('verifying') : t('verifyButton')}
				</Button>
			</div>
			<div className="flex flex-col items-center gap-2 text-center text-sm">
				<button
					type="button"
					onClick={() => {
						posthog.capture('email_verification_code_resend_clicked', { email });
						onResend();
					}}
					disabled={isResending || !email}
					className="text-sm font-medium underline underline-offset-4 transition-colors disabled:cursor-not-allowed disabled:text-muted-foreground disabled:no-underline">
					{isResending ? t('sendingCode') : t('resendCode')}
				</button>
				<div>
					{t('wrongEmail')}{' '}
					<a href={`/${locale}/sign-up`} className="underline underline-offset-4">
						{t('signUpAgain')}
					</a>
				</div>
			</div>
		</form>
	);
}
