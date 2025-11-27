import json
import sqlite3
import os

# 读取笔记数据
with open('data/notes.json', 'r', encoding='utf-8') as f:
    notes_data = json.load(f)

# 连接到SQLite数据库（如果不存在则创建）
conn = sqlite3.connect('data/notes.db')
cursor = conn.cursor()

# 创建笔记表
cursor.execute('''
CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    content TEXT NOT NULL,
    author TEXT NOT NULL,
    likes INTEGER NOT NULL,
    bookmarks INTEGER NOT NULL,
    date TEXT NOT NULL,
    image TEXT,
    url TEXT
)
''')

# 插入笔记数据
for note in notes_data['notes']:
    cursor.execute('''
    INSERT OR REPLACE INTO notes (id, title, category, content, author, likes, bookmarks, date, image, url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        note['id'],
        note['title'],
        note['category'],
        note['content'],
        note['author'],
        note['likes'],
        note['bookmarks'],
        note['date'],
        note['image'],
        note['url']
    ))

# 提交事务并关闭连接
conn.commit()
conn.close()

print(f"成功导入 {len(notes_data['notes'])} 条笔记到 SQLite 数据库")
print(f"数据库文件路径: {os.path.abspath('data/notes.db')}")
