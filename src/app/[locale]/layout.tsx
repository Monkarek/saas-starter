import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/src/lib/i18n/routing';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { CookieConsentBanner } from '@/src/components/cookie-consent-banner';
import { Suspense } from 'react';

export function generateStaticParams() {
        return routing.locales.map((locale) => ({locale}));
    }

export default async function LocaleLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {

	const { locale } = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

    generateStaticParams();

    setRequestLocale(locale);

	// Providing all messages to the client
	// side is the easiest way to get started
	const messages = await getMessages({ locale });

	return (
		<NextIntlClientProvider messages={messages}>
			{children}
			<Suspense fallback={null}>
				<CookieConsentBanner />
			</Suspense>
		</NextIntlClientProvider>
	);
}
