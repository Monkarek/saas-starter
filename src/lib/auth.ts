import { betterAuth } from "better-auth";
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '../db/index.ts';
import { user, session, account, verification, userRelations, accountRelations, sessionRelations  } from '../db/schema.ts';
import { createPasswordResetEmail } from './email-templates/password-reset-email.ts';
import { createVerificationEmail } from './email-templates/verification-email.ts';
import { admin, emailOTP } from 'better-auth/plugins';
import { Resend } from 'resend';
import { localizationPlugin } from "./localization.ts";

const resend = new Resend(process.env.RESEND_API_KEY);

const isProduction = process.env.NODE_ENV === 'production';
const cookieSameSite: 'none' | 'lax' = 'lax';
const cookieSecure: boolean = isProduction;

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: 'sqlite',
		schema: { user, session, account, verification, userRelations, accountRelations, sessionRelations  }
	}),
	experimental: { joins: true },
	baseURL: 'http://localhost:3000',
	emailAndPassword: {
		enabled: true,
	},
    socialProviders: { 
    google: { 
      clientId: process.env.GOOGLE_CLIENT_ID as string, 
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
    }, 
  }, 
	user: {
		additionalFields: {
			role: {
				type: 'string',
				input: false,
			},
		},
	},
	trustedOrigins: ['http://localhost:3000'],
	session: {
		cookieCache: {
			enabled: true,
			maxAge: 5 * 60, // Cache duration in seconds
		},
		cookieOptions: {
			sameSite: cookieSameSite,
			secure: cookieSecure,
			httpOnly: true,
		},
	},
	cors: {
		origin: ['http://localhost:3000'],
		credentials: true,
	},
	advanced: {
		crossSubDomainCookies: {
			enabled: isProduction,
			domain: undefined
		},
		defaultCookieAttributes: {
			sameSite: cookieSameSite,
			secure: cookieSecure,
			httpOnly: true,
		},
		database: {
			generateId: 'uuid'
		}
	},
	plugins: [
		admin(),
		localizationPlugin,
		emailOTP({
			overrideDefaultEmailVerification: true,
			async sendVerificationOTP({ email, otp, type }) {
				let subject = 'Your Verification OTP';
				let html = `<p>Your verification code is: <strong>${otp}</strong></p>`; // Default/fallback

				if (type === 'email-verification') {
					subject = 'Verify Your Email';
					html = createVerificationEmail({ otp, expiresInMinutes: 5 });
				} else if (type === 'forget-password') {
					subject = 'Your Password Reset OTP';
					html = createPasswordResetEmail({ otp, expiresInMinutes: 5 });
				}

				const { data, error } = await resend.emails.send({
					from: 'Nexor Verification <verification@auth.nexor-software.de>',
					to: [email],
					subject: subject,
					html: html,
				});

				if (error) {
					console.error('Error sending OTP:', error);
					return;
				}

				console.log('OTP sent successfully:', data);
			},
		}),
	],
});
