import sqlite3

# 连接到SQLite数据库
conn = sqlite3.connect('data/notes.db')
cursor = conn.cursor()

# 查询笔记数量
cursor.execute('SELECT COUNT(*) FROM notes')
count = cursor.fetchone()[0]
print(f"数据库中共有 {count} 条笔记")

# 查询前5条笔记的标题和分类
cursor.execute('SELECT title, category FROM notes LIMIT 5')
notes = cursor.fetchall()
print("\n前5条笔记:")
for title, category in notes:
    print(f"- {title} ({category})")

# 查询不同分类的笔记数量
cursor.execute('SELECT category, COUNT(*) FROM notes GROUP BY category')
categories = cursor.fetchall()
print("\n各分类笔记数量:")
for category, count in categories:
    print(f"- {category}: {count} 条")

# 关闭连接
conn.close()
