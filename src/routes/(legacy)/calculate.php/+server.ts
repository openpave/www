import { redirect } from '@sveltejs/kit';

export const prerender = true;

// The old PHP site had a page here; send its visitors to the home page.
export function GET() {
	redirect(301, '../');
}
