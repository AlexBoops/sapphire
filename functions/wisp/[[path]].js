import { relayWisp } from "../_shared/wisp-relay.js";
export async function onRequest({ request }) { return relayWisp(request); }
