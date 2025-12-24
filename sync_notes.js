const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'notes.db');
const jsonPath = path.join(__dirname, 'data', 'notes.json');

const db = new sqlite3.Database(dbPath);
const notesData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

db.serialize(() => {
    // 首先根据 JSON 数据更新现有记录的图片和内容
    const stmt = db.prepare("UPDATE notes SET title = ?, category = ?, content = ?, author = ?, likes = ?, bookmarks = ?, date = ?, image = ?, url = ? WHERE id = ?");

    notesData.notes.forEach(note => {
        stmt.run(
            note.title,
            note.category,
            note.content,
            note.author,
            note.likes,
            note.bookmarks,
            note.date,
            note.image,
            note.url,
            note.id
        );
    });

    stmt.finalize();
    console.log(`Successfully updated ${notesData.notes.length} notes in the database.`);
});

db.close();
