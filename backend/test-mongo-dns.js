const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const mongoose = require('mongoose');

const url = process.env.MONGO_URL;
if (!url) {
  console.error('Set MONGO_URL in the environment before running this script.');
  process.exit(1);
}

async function main() {
  try {
    await mongoose.connect(url);
    const db = mongoose.connection.db;
    const adminInfo = await db.admin().ping();
    console.log('Ping result:', adminInfo);
    const collections = await db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Connection failed:', err.message || err);
    process.exit(2);
  }
}

main();
