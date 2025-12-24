const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');

const db = new sqlite3.Database('./notes.db');

// 创建表
db.serialize(() => {
    // 删除旧表（如果存在）
    db.run("DROP TABLE IF EXISTS notes");

    // 创建新表
    db.run(`CREATE TABLE notes (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        category TEXT,
        content TEXT,
        author TEXT,
        likes INTEGER DEFAULT 0,
        bookmarks INTEGER DEFAULT 0,
        date TEXT,
        image TEXT,
        url TEXT
    )`, (err) => {
        if (err) {
            console.error('创建表失败:', err);
            return;
        }
        console.log('笔记表创建成功！');

        // 读取notes.json并插入数据
        const notesData = JSON.parse(fs.readFileSync('./data/notes.json', 'utf8'));
        const stmt = db.prepare(`INSERT INTO notes (id, title, category, content, author, likes, bookmarks, date, image, url) 
                                  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

        notesData.notes.forEach(note => {
            stmt.run(
                note.id,
                note.title,
                note.category,
                note.content,
                note.author,
                note.likes,
                note.bookmarks,
                note.date,
                note.image,
                note.url
            );
        });

        stmt.finalize((err) => {
            if (err) {
                console.error('插入数据失败:', err);
            } else {
                console.log(`成功插入 ${notesData.notes.length} 条笔记数据！`);

                // 验证前6条
                db.all("SELECT id, title, image FROM notes ORDER BY id LIMIT 6", [], (err, rows) => {
                    if (err) {
                        console.error(err);
                    } else {
                        console.log('\n前6条笔记验证：');
                        rows.forEach(row => {
                            console.log(`${row.id}. ${row.title}`);
                            console.log(`   图片: ${row.image}`);
                        });
                    }
                    db.close();
                });
            }
        });
    });
});
