const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./notes.db');

db.all("SELECT id, title, image FROM notes ORDER BY id LIMIT 6", [], (err, rows) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log('前6条笔记的图片路径：');
    rows.forEach(row => {
        console.log(`${row.id}. ${row.title}`);
        console.log(`   图片: ${row.image}\n`);
    });
    db.close();
});
