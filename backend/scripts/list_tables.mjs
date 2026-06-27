import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'database.sqlite');
const sqlite = sqlite3.verbose();

const db = new sqlite.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
  if (err) {
    console.error('Could not open database:', err.message);
    process.exit(1);
  }
});

db.all("SELECT name, type FROM sqlite_master WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY name;", (err, rows) => {
  if (err) {
    console.error('Error querying sqlite_master:', err.message);
    db.close();
    process.exit(1);
  }

  if (!rows || rows.length === 0) {
    console.log('No user tables or views found in database.');
  } else {
    console.log('Found tables/views:');
    rows.forEach((r) => console.log(`${r.type}: ${r.name}`));
  }

  db.close();
});
