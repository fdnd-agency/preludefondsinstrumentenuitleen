import { setFlash } from "$lib/server/flash";
import { json } from "@sveltejs/kit";
import { fail, redirect } from "@sveltejs/kit";
import { logActivity } from "$lib/server/activity";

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

function makeKey(name) {
    return name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

export const actions = {
    edit: async ({ request, params, cookies }) => {
        const formData = await request.formData();

        const id = formData.get("id")
        const name = formData.get("name")

        const fields = {
            name,
            instrument: formData.get("instrument"),
            property: formData.get("property"),
            storage_room: formData.get("storage_room"),
            brand: formData.get("brand"),
            serial_number: formData.get("serial_number"),
            details: formData.get("details"),
        };

        // check of de strings values hebben
        const data = Object.fromEntries(
            Object.entries(fields)
                .filter(([_, value]) => value !== null)
                .map(([key, value]) => [
                    key,
                    value.toString().trim() === "" ? null : value.toString().trim(),
                ])
        );

        // check of er al een instrument is met de key
        if (data.name) {
            data.key = makeKey(data.name);

            const checkResponse = await fetch(
                `https://fdnd-agency.directus.app/items/preludefonds_instruments` +
                `?filter[key][_eq]=${encodeURIComponent(data.key)}` +
                `&filter[id][_neq]=${id}` +
                `&fields=id&limit=1`
            );

            if (checkResponse.ok) {
                const { data: existing } = await checkResponse.json();

                if (existing.length > 0) {
                    return fail(400, {
                        error: `Een instrument met de naam ${data.name} bestaat al!`,
                        value: data.name,
                        field: "name",
                        values: fields,
                    });
                }
            }
        }

        const response = await fetch(
            `https://fdnd-agency.directus.app/items/preludefonds_instruments/${id}`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data),
            }
        );
        if (!response.ok) {
            const error = await response.json();
            console.error(error);
        }


        const performedBy = null
        const involvedParty = null
        const labels = {
            name: "Naam",
            instrument: "Instrument",
            property: "Eigenschap",
            storage_room: "Opslagruimte",
            brand: "Merk",
            serial_number: "Serienummer",
            details: "Details"
        };

        const note = Object.entries(fields)
            // haal lege waarden weg 
            .filter(([key, value]) => value !== null && value !== "")
            // match de engelse labels aan de nederlandse
            .map(([key, value]) => `${labels[key] || key}: ${value}`)
            // voeg alles samen en voeg een , tussen de entries in
            .join(", ");

        await logActivity(id, performedBy, involvedParty, note, "edit");
      
        setFlash(cookies, 'success', 'Het instrument is bijgewerkt')
        redirect(303, `/details/${data.key}`);
    }
}