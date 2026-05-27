import fs from 'fs';

const keywords = [
  "smartphone", "t-shirt", "jeans", "sneakers", "jacket", "shorts",
  "headphones", "monitor", "laptop", "keyboard", "smartwatch",
  "cookware", "vacuum", "coffeemaker", "purifier",
  "refrigerator", "washingmachine", "microwave", "airconditioner", "dishwasher",
  "toycar", "lego", "boardgame", "actionfigure", "plushtoy",
  "officechair", "sofa", "diningtable", "tvstand", "mattress"
];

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
  const map = {};
  for (const kw of keywords) {
    const ids = await fetchIds(kw);
    map[kw] = ids;
    console.log(`Fetched ${ids.length} ids for ${kw}`);
  }
  fs.writeFileSync('backend/utils/imageMap.json', JSON.stringify(map, null, 2));
  console.log("Done!");
}
run();
