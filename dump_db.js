const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'notes.db');
const db = new sqlite3.Database(dbPath);

console.log('--- Database Notes Dump ---');
db.all('SELECT id, title, image FROM notes LIMIT 10', (err, rows) => {
    if (err) {
        console.error(err);
    } else {
        console.log(JSON.stringify(rows, null, 2));
    }
    db.close();
});
