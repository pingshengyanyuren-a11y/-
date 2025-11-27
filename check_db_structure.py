import sqlite3

# 连接到SQLite数据库
def connect_db():
    conn = sqlite3.connect('data/notes.db')
    return conn

# 查看数据库表结构
def check_db_structure():
    conn = connect_db()
    cursor = conn.cursor()
    
    # 查看表结构
    cursor.execute("PRAGMA table_info(notes)")
    columns = cursor.fetchall()
    
    print("表结构:")
    for column in columns:
        print(f"{column[1]}: {column[2]}")
    
    # 查看笔记数量
    cursor.execute("SELECT COUNT(*) FROM notes")
    count = cursor.fetchone()[0]
    print(f"\n笔记总数: {count}")
    
    # 查看前几条笔记
    cursor.execute("SELECT * FROM notes LIMIT 3")
    notes = cursor.fetchall()
    print(f"\n前3条笔记:")
    for note in notes:
        print(f"ID: {note[0]}, 标题: {note[1]}")
    
    conn.close()

if __name__ == "__main__":
    check_db_structure()