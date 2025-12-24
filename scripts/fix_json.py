import json
import re

# 读取原始JSON文件
with open('data/notes.json', 'r', encoding='utf-8') as f:
    content = f.read()

# 修复JSON文件中的特殊字符
def fix_json(json_str):
    # 移除JSON中的换行符，保留字符串内的换行符
    json_str = re.sub(r'\n\s*', '', json_str)
    # 确保所有字符串都用双引号包裹
    json_str = re.sub(r"'", '"', json_str)
    return json_str

# 修复JSON内容
fixed_content = fix_json(content)

# 尝试解析修复后的JSON
try:
    notes_data = json.loads(fixed_content)
    print(f"成功解析JSON，包含 {len(notes_data['notes'])} 条笔记")
    
    # 连接到SQLite数据库（如果不存在则创建）
    import sqlite3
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
    print(f"数据库文件路径: data/notes.db")
    
except json.JSONDecodeError as e:
    print(f"JSON解析错误: {e}")
    print(f"错误位置: 行 {e.lineno}, 列 {e.colno}")
    print(f"错误上下文: {fixed_content[e.pos-20:e.pos+20]}")
