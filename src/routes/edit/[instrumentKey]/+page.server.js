export async function load({ fetch, params, url }) {
    const res = await fetch(
        `https://fdnd-agency.directus.app/items/preludefonds_instruments?filter[key][_eq]=${params.instrumentKey}`
    );
    const data = await res.json();

    return {
        instruments: await getInstrumentTypes(fetch),
        instrument: data.data[0],
    }
}

async function getInstrumentTypes(fetch) {
    const response = await fetch(`https://fdnd-agency.directus.app/items/preludefonds_instruments?fields=instrument&limit=-1`);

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
