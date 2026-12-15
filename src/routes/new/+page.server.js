import { setFlash } from "$lib/server/flash";
import { error, redirect } from '@sveltejs/kit';

const baseUrl = 'https://fdnd-agency.directus.app/items/preludefonds_instruments/';

async function getInstrumentTypes(fetch) {
    const response = await fetch(`${baseUrl}?fields=instrument&limit=-1`);

    if (!response.ok) {
        error(502, 'Instrumenten konden niet worden opgehaald.');
    }

    const { data: items = [] } = await response.json();

    return [
        ...new Set(
            items
                .map((item) => item.instrument)
                .filter((value) => typeof value === 'string' && value.trim())
                .map((value) => {
                    const trimmed = value.trim();
                    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
                })
        )
    ].sort();
}

export async function load({ fetch, url }) {
    return {
        instruments: await getInstrumentTypes(fetch),
        success: url.searchParams.has('success')
    };
}

export const actions = {
    default: async ({ request, fetch, cookies }) => {
        const instruments = await getInstrumentTypes(fetch);
        const form = Object.fromEntries(await request.formData());
        const get = (field) => String(form[field] ?? '').trim();

        const name = get('name');
        const serial_number = get('serial_number');
        const instrument = get('instrument');
        const brand = get('brand');
        const property = get('property');

        if (!name || !instruments.includes(instrument)) {
            error(400, 'Vul alle velden correct in.');
        }

        const slug = name
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

        const keysResponse = await fetch(`${baseUrl}?fields=key&limit=-1`);

        if (!keysResponse.ok) {
            error(502, 'Instrumenten konden niet worden opgehaald.');
        }

        const { data: items = [] } = await keysResponse.json();
        const keys = new Set(items.map((item) => item.key));

        let number = 1;
        let key;

        do {
            key = `${slug || 'instrument'}-${String(number++).padStart(2, '0')}`;
        } while (keys.has(key));

        const instrumentResponse = await fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name,
                serial_number,
                instrument,
                brand,
                property,
                status: 'Beschikbaar',
                key
            })
        });

        if (!instrumentResponse.ok) {
            error(502, 'Instrument kon niet worden opgeslagen.');
        }

        const url = new URL(request.url);
        setFlash(cookies, 'success', 'Het instrument is aangemaakt')
        redirect(303, `${url.pathname}`);
    }
};