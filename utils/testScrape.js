import fs from 'fs';

async function fetchIds(keyword) {
  try {
    const res = await fetch(`https://unsplash.com/s/photos/${keyword}`);
    const text = await res.text();
    const regex = /images\.unsplash\.com\/photo-([a-zA-Z0-9\-]+)/g;
    let match;
    const ids = new Set();
    while ((match = regex.exec(text)) !== null) {
      ids.add(match[1]);
    }
    return Array.from(ids);
  } catch(e) {
    console.error(e);
    return [];
  }
}

async function run() {
  const ids = await fetchIds('sneakers');
  console.log(`Found ${ids.length} ids for sneakers:`);
  console.log(ids.slice(0, 5));
}
run();
