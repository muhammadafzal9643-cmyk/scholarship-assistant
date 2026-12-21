import EmbeddedPostgres from 'embedded-postgres';
import fs from 'node:fs';

const databaseDir = 'prisma/data/db';
const firstRun = !fs.existsSync(databaseDir);
const pg = new EmbeddedPostgres({
  databaseDir,
  user: 'postgres',
  password: 'password',
  port: 55432,
  persistent: true,
  authMethod: 'password',
  createPostgresUser: false,
  onLog: (m) => process.env.DB_LOG === '1' && console.log('[pg]', m),
});
if (firstRun) {
  await pg.initialise();
  await pg.start();
  await pg.createDatabase('scholar');
} else {
  await pg.start();
}
process.on('exit', () => { try { pg.stop(); } catch {} });
console.log('Postgres ready on port 55432, database "scholar"');
setInterval(() => {}, 1 << 30);
