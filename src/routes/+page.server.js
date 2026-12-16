export async function load({url, fetch}) {
    const q = url.searchParams.get('q')?.trim() ?? '';

    const params = new URLSearchParams({
        fields: 'status,instrument,property,brand,key'
    });

    if (q) {
        params.set('search', q);
    }

    const res = await fetch(
        `https://fdnd-agency.directus.app/items/preludefonds_instruments?${params}`
    );

    if (!res.ok){
        console.error('Directus fout:', res.status, await res.text());
        return { instruments: [], q };
    }

    const response = await res.json();

    return { instruments: response.data ?? [], q };
}