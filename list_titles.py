import sqlite3
from pathlib import Path
import sys

# 设置控制台输出编码为 UTF-8
sys.stdout.reconfigure(encoding='utf-8')

def get_note_titles() -> None:
    """
    从 SQLite 数据库中提取所有笔记的标题。
    """
    db_path = Path('data/notes.db')
    
    if not db_path.exists():
        print(f"❌ 错误: 数据库文件不存在: {db_path}")
        return

    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        cursor.execute("SELECT id, title, category FROM notes")
        notes = cursor.fetchall()
        
        print(f"📊 数据库中共有 {len(notes)} 条笔记。")
        print("-" * 30)
        
        with open('titles.txt', 'w', encoding='utf-8') as f:
            for note_id, title, category in notes:
                clean_title = title.replace('\n', ' ').strip()
                f.write(f"[{note_id}] [{category}] {clean_title}\n")
        print("✅ Titles saved to titles.txt")
            
    except sqlite3.Error as e:
        print(f"❌ 数据库错误: {e}")
    finally:
        if conn:
            conn.close()

if __name__ == "__main__":
    get_note_titles()
