import { consumeFlash } from "$lib/server/flash";

export function load({cookies}){
    return{
        flash: consumeFlash(cookies)
    }
}