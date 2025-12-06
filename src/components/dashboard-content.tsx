'use client';

import { LogoutButton } from './logout-button';

export function DashboardContent({ user }: { user: string }) {
	return (
		<div className="flex flex-col items-center justify-center min-h-screen gap-6 p-4 bg-background">
			<h1 className="text-4xl font-bold">Hello, {user}!</h1>
			<LogoutButton />
		</div>
	);
}
