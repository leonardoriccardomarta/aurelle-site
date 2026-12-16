/**
 * Submits all public Aurelle Studio URLs to Bing / IndexNow in bulk.
 * Run AFTER deploying /public/791a244fd9da4132a5097043a786d255.txt to production:
 *   npm run indexnow
 */

const HOST = "www.aurelletheme.com";
const ORIGIN = `https://${HOST}`;
const KEY = "791a244fd9da4132a5097043a786d255";
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;

const URL_LIST = [
  `${ORIGIN}`,
  `${ORIGIN}/themes/mirel`,
  `${ORIGIN}/services`,
  `${ORIGIN}/journal`,
  `${ORIGIN}/journal/shopify-inci-metafields-guide`,
  `${ORIGIN}/journal/wcag-accessibility-luxury-skincare-shopify`,
  `${ORIGIN}/journal/custom-shopify-theme-vs-preset-skincare`,
  `${ORIGIN}/docs`,
  `${ORIGIN}/support`,
  `${ORIGIN}/privacy`,
];

async function main() {
  console.log(`1. Checking public key file at ${KEY_LOCATION}...`);
  const keyCheck = await fetch(KEY_LOCATION);
  const keyBody = (await keyCheck.text()).trim();

  if (!keyCheck.ok || keyBody !== KEY) {
    console.error(
      `Key file is not live yet (HTTP ${keyCheck.status}). Deploy the latest build to ${ORIGIN} first, then re-run \`npm run indexnow\`.`,
    );
    process.exit(1);
  }
  console.log("   Key file verified.");

  console.log(`2. Submitting ${URL_LIST.length} URLs to IndexNow (Bing, Yandex, Seznam, Naver)...`);
  const res = await fetch("https://api.indexnow.org/IndexNow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: URL_LIST,
    }),
  });

  if (res.status === 200 || res.status === 202) {
    console.log(`   Success! HTTP ${res.status} — ${URL_LIST.length} URLs submitted to IndexNow.`);
  } else {
    const errText = await res.text();
    console.error(`   Failed with HTTP ${res.status}: ${errText}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
