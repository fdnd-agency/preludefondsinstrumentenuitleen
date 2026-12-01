import { error } from '@sveltejs/kit';

const baseUrl = 'https://fdnd-agency.directus.app/items/preludefonds_instruments/'

const instruments = [
    'Gitaar',
    'Gitaar 3/4',
    'Basgitaar',
    'Elektrische gitaar',
    'Cello',
    'Viool',
    'Ukelele',
    'Harp',
    'Blokfluit',
    'Dwarsfluit',
    'Hoorn',
    'Altsaxofoon',
    'Tenorsaxofoon',
    'Baritonsaxofoon',
    'Trompet',
    'Trombone',
    'Hobo',
    'Bugel',
    'Klarinet',
    'Keyboard'
];

export function load() {
  	return { instruments };
}

export const actions = {
 default: async ({ request, fetch }) => {
    const form = Object.fromEntries(await request.formData());
    const get = (field) => String(form[field] ?? '').trim();

    const name = get('name');
    const serial_number = get('serial_number');
    const instrument = get('instrument');
    const brand = get('brand');
    const property = get('property');

    if (
      [name].some((value) => !value) ||
      !instruments.includes(instrument)
    ) {
      error(400, 'Vul alle velden correct in.');
    }

    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const keysResponse = await fetch(`${baseUrl}?fields=key&limit=-1`);

    if (!keysResponse.ok) error(502, 'Instrumenten konden niet worden opgehaald.');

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

    if (!instrumentResponse.ok) error(502, 'Instrument kon niet worden opgeslagen.');
	return { success: true };
  }
};