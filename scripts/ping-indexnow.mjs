/**
 * Submits TapGo production URLs to the IndexNow protocol (Bing / Copilot / Yandex / partner AI search engines).
 * Run `npm run seo:ping` AFTER pushing/deploying to Vercel so the key file is live first.
 */

const HOST = 'tapgo-pi.vercel.app';
const KEY = '8f4e2a9c7b1d40e59a3c6d8f2e1b7a40';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/?lang=ar`,
  `https://${HOST}/?lang=fr`,
  `https://${HOST}/llms.txt`,
  `https://${HOST}/llms-full.txt`,
];

async function main() {
  // Verify the hosted key file responds cleanly before notifying IndexNow.
  const keyCheck = await fetch(KEY_LOCATION);
  const keyBody = (await keyCheck.text()).trim();
  if (!keyCheck.ok || keyBody !== KEY) {
    console.error(
      `IndexNow key file is not live yet at ${KEY_LOCATION} (status ${keyCheck.status}).\n` +
        'Push & deploy to Vercel first, then run `npm run seo:ping` again.'
    );
    process.exit(1);
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: URL_LIST,
    }),
  });

  const text = await res.text();
  console.log(`IndexNow response: HTTP ${res.status}${text ? ` — ${text}` : ''}`);
  if (!res.ok) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
