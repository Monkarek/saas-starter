import { cn } from '@/src/lib/utils';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/src/components/ui/input-otp';
import { useTranslations } from 'next-intl';
import posthog from 'posthog-js';

type ResetPasswordStep = 'email' | 'verify-and-reset';

interface ResetPasswordFormProps extends Omit<React.ComponentPropsWithoutRef<'form'>, 'onSubmit'> {
	error?: string | string[];
	step: ResetPasswordStep;
	onSubmit: (formData: FormData) => Promise<void>;
	email?: string; // To display email in verify-and-reset step
	locale: string;
}

export function ResetPasswordForm({
	error,
	step,
	onSubmit,
	email,
	locale,
	className,
	...props
}: ResetPasswordFormProps) {
	const t = useTranslations('ResetPasswordForm');
	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		if (step === 'email') {
			posthog.capture('password_reset_request_submitted');
		} else if (step === 'verify-and-reset') {
			posthog.capture('password_reset_verification_submitted', { email });
		}
		await onSubmit(formData);
	}

	const renderEmailStep = () => (
		<>
			<div className="flex flex-col items-center gap-2 text-center">
				<h1 className="text-2xl font-bold">{t('title')}</h1>
				<p className="text-muted-foreground text-sm text-balance">
					{t('subtitle')}
				</p>
			</div>
			{error && (
				<div className="text-destructive text-center text-sm">{Array.isArray(error) ? error.join(', ') : error}</div>
			)}
			<div className="grid gap-6">
				<div className="grid gap-3">
					<Label htmlFor="email">{t('emailLabel')}</Label>
					<Input id="email" name="email" type="email" placeholder={t('emailPlaceholder')} required />
				</div>
				<Button type="submit" className="w-full">
					{t('sendCodeButton')}
				</Button>
			</div>
			<div className="text-center text-sm">
				{t('rememberPassword')}{' '}
				<a href={`/${locale}/login`} className="underline underline-offset-4">
					{t('signInLink')}
				</a>
			</div>
		</>
	);

	const renderVerifyAndResetStep = () => (
		<>
			<div className="flex flex-col items-center gap-2 text-center">
				<h1 className="text-2xl font-bold">{t('verifyTitle')}</h1>
				<p className="text-muted-foreground text-sm text-balance">
					{t('verifySubtitle', { email: email || t('yourEmail') })}
				</p>
			</div>
			{error && (
				<div className="text-destructive text-center text-sm">{Array.isArray(error) ? error.join(', ') : error}</div>
			)}
			<div className="grid gap-6">
				<div className="grid gap-3">
					<Label htmlFor="otp">{t('verificationCode')}</Label>
					<InputOTP maxLength={6} name="otp" id="otp">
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
				<div className="grid gap-3">
					<Label htmlFor="password">{t('newPassword')}</Label>
					<Input id="password" name="password" type="password" placeholder={t('newPasswordPlaceholder')} required />
				</div>
				<div className="grid gap-3">
					<Label htmlFor="confirmPassword">{t('confirmPassword')}</Label>
					<Input
						id="confirmPassword"
						name="confirmPassword"
						type="password"
						placeholder={t('confirmPasswordPlaceholder')}
						required
					/>
				</div>
				<Button type="submit" className="w-full">
					{t('resetPasswordButton')}
				</Button>
			</div>
			<div className="text-center text-sm">
				{t('didntReceiveCode')}{' '}
				<button
					type="button"
					className="underline underline-offset-4"
					onClick={() => {
						// This would trigger resending the code
						// You can handle this in the parent component
					}}>
					{t('resendCode')}
				</button>
			</div>
		</>
	);

	const renderStep = () => {
		switch (step) {
			case 'email':
				return renderEmailStep();
			case 'verify-and-reset':
				return renderVerifyAndResetStep();
			default:
				return renderEmailStep();
		}
	};

	return (
		<form className={cn('flex flex-col gap-6', className)} onSubmit={handleSubmit} {...props}>
			{renderStep()}
		</form>
	);
}
