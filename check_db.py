
import sqlite3
import os

db_path = 'data/notes.db'

if not os.path.exists(db_path):
    print(f"Error: Database file not found at {db_path}")
    exit(1)

try:
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Check tables
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    tables = cursor.fetchall()
    print("Tables:", tables)
    
    for table_name in tables:
        name = table_name[0]
        print(f"\n--- Table: {name} ---")
        
        # Check count
        cursor.execute(f"SELECT count(*) FROM {name}")
        count = cursor.fetchone()[0]
        print(f"Row count: {count}")
        
        # Check columns
        cursor.execute(f"PRAGMA table_info({name})")
        columns = cursor.fetchall()
        print("Columns:", [col[1] for col in columns])
        
        # Show sample data if exists
        if count > 0:
            cursor.execute(f"SELECT * FROM {name} LIMIT 3")
            rows = cursor.fetchall()
            print("Sample rows:")
            for row in rows:
                print(row)

    conn.close()

except Exception as e:
    print(f"Database Error: {e}")
