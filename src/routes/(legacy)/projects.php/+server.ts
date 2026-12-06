import { redirect } from '@sveltejs/kit';

export const prerender = true;

// The old PHP site had a page here; send its visitors to what replaced it.
export function GET() {
	redirect(301, './downloads/');
}
