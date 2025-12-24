import sqlite3
import json
import os

# 连接到SQLite数据库
def connect_db():
    conn = sqlite3.connect('data/notes.db')
    return conn

# 从数据库中获取所有笔记
def get_all_notes():
    conn = connect_db()
    cursor = conn.cursor()
    
    # 查询所有笔记
    cursor.execute('''
        SELECT id, title, category, content, author, likes, bookmarks, date, image, url 
        FROM notes
        ORDER BY id
    ''')
    
    notes = []
    for row in cursor.fetchall():
        note = {
            "id": row[0],
            "title": row[1],
            "category": row[2],
            "content": row[3],
            "author": row[4],
            "likes": row[5],
            "bookmarks": row[6],
            "date": row[7],
            "image": row[8],
            "url": row[9]
        }
        notes.append(note)
    
    conn.close()
    return notes

# 将笔记导出到JSON文件
def export_to_json():
    notes = get_all_notes()
    
    # 写入JSON文件
    with open('data/notes.json', 'w', encoding='utf-8') as f:
        json.dump({'notes': notes}, f, ensure_ascii=False, indent=2)
    
    print(f"成功从数据库导出 {len(notes)} 条笔记到 data/notes.json")

if __name__ == "__main__":
    export_to_json()