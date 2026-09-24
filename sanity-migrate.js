const { createClient } = require('@sanity/client');
require('dotenv').config({ path: '.env.local' });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  useCdn: false,
  apiVersion: '2023-01-01',
  token: process.env.SANITY_API_TOKEN,
});

async function migrate() {
  // homeAboutUsSection
  const about = await client.fetch('*[_type == "homeAboutUsSection"][0]');
  if (about && typeof about.description === 'string') {
    console.log("Migrating aboutUs...");
    await client.patch(about._id)
      .set({
        description: [{
          _type: 'block',
          _key: 'migration_' + Date.now(),
          style: 'normal',
          children: [{
            _type: 'span',
            _key: 'migration_span_' + Date.now(),
            text: about.description,
            marks: []
          }]
        }]
      })
      .commit();
  } else {
    console.log("aboutUs description is not string", typeof about?.description);
  }
}
migrate().catch(console.error);
