import { dev } from "$app/env";

const COOKIE_NAME = 'flash'

export function setFlash(cookies, type, message) {
    cookies.set(
        COOKIE_NAME,
        JSON.stringify({ type, message }),
        {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            secure: !dev,
            maxAge: 60
        }
    )
}

// To set cookies after forms put this in the server file
// setFlash(cookies, 'type', 'Bericht over de actie')

export function consumeFlash(cookies) {
    const value = cookies.get(COOKIE_NAME);

    if (!value) return null

    cookies.delete(COOKIE_NAME, { path: '/' });

    const flash = JSON.parse(value);

    return flash
}