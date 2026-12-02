// Build the research indexes during the request, within the function duration,
// rather than during the platform's shorter module initialization window.
let application;
export default async function handler(req, res) {
 application ??= import('../server.mjs');
 return (await application).handler(req, res);
}
