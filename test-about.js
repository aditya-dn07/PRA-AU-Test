import { client } from "./sanity/lib/client.js";

async function run() {
  const data = await client.fetch(`*[_type == "aboutContentSection" && _id == "aboutContentSection"][0]{paragraphs, additionalParagraphs, smallTitle}`);
  console.log(JSON.stringify(data, null, 2));
}
run();
