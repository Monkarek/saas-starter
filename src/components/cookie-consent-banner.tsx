'use client';

import { useEffect, useState, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import posthog from 'posthog-js';
import { Button } from '@/src/components/ui/button';

export function CookieConsentBanner() {
	const t = useTranslations('CookieConsent');
	const [consentGiven, setConsentGiven] = useState<'yes' | 'no' | 'pending'>(() => {
		if (typeof window === 'undefined') return 'no';

		const consent = localStorage.getItem('cookie_consent') as 'yes' | 'no' | null;
		return consent ?? 'pending';
	});

	useEffect(() => {
		// Only run on client
		if (typeof window === 'undefined') return;

		const consent = localStorage.getItem('cookie_consent') as 'yes' | 'no' | null;
		if (consent === 'yes') {
			posthog.opt_in_capturing();
		} else if (consent === 'no') {
			posthog.opt_out_capturing();
		}
	}, []);

	const handleAccept = useCallback(() => {
		localStorage.setItem('cookie_consent', 'yes');
		posthog.opt_in_capturing();
		setConsentGiven('yes');
	}, []);

	const handleDecline = useCallback(() => {
		localStorage.setItem('cookie_consent', 'no');
		posthog.opt_out_capturing();
		setConsentGiven('no');
	}, []);

	if (consentGiven !== 'pending') {
		return null;
	}

	return (
		<div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-lg">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
				<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
					<div className="flex-1">
						<p className="text-sm text-card-foreground">{t('description')}</p>
						<p className="text-xs text-muted-foreground mt-2">{t('trackingNotice')}</p>
					</div>
					<div className="flex items-center gap-3 shrink-0">
						<Button onClick={handleDecline} variant="outline" size="sm" className="whitespace-nowrap">
							{t('decline')}
						</Button>
						<Button onClick={handleAccept} size="sm" className="whitespace-nowrap">
							{t('accept')}
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
}
