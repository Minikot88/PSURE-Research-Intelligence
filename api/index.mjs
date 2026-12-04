// Build the research indexes during the request, within the function duration,
// rather than during the platform's shorter module initialization window.
let application;
export default async function handler(req, res) {
 application ??= import('../lib/cloud-v092.mjs');
 return (await application).default(req, res);
}
