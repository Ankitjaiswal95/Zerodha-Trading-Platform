const dns = require('dns');

const cluster = process.argv[2];
if (!cluster) {
  console.error('Usage: node test-mongo-srv.js <cluster-host>');
  console.error('Example: node test-mongo-srv.js cluster1906.sbloh6i.mongodb.net');
  process.exit(1);
}

const srvName = `_mongodb._tcp.${cluster}`;
console.log('Resolving SRV for', srvName);

dns.resolveSrv(srvName, (err, addresses) => {
  if (err) {
    console.error('SRV resolution error:', err.message || err);
    process.exit(2);
  }
  console.log('SRV records:');
  addresses.forEach(a => console.log(` - ${a.name}:${a.port} (priority=${a.priority}, weight=${a.weight})`));

  // Try TXT as well for additional connection options
  const txtName = cluster;
  dns.resolveTxt(txtName, (err2, txt) => {
    if (err2) {
      console.warn('TXT lookup not available or failed:', err2.message || err2);
    } else {
      console.log('TXT records:');
      console.log(JSON.stringify(txt, null, 2));
    }
    process.exit(0);
  });
});
