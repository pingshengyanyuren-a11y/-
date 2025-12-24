const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'notes.db');
const db = new sqlite3.Database(dbPath);

db.each("PRAGMA table_info(notes)", (err, row) => {
    if (err) console.error(err);
    else console.log(JSON.stringify(row));
}, (err) => {
    db.close();
});
