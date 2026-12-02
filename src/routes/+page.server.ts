import type { Customer } from '#lib/types.ts';
import type { PageServerLoad } from './$types';
import { PUBLIC_RUST_BASE_URL } from '$app/env/private'; 
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ fetch }) => {
    const baseUrl = PUBLIC_RUST_BASE_URL || "http://localhost:3000";

    const res = await fetch(`${baseUrl}/consumers`)
    if (!res.ok) {
        throw Error(error(res.status, "failed to get customer list"));

    }
    const response = await res.json() as Customer[];
    return {customers: response};
}