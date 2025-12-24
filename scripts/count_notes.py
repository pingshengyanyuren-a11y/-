import json

try:
    with open('data/notes.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    notes_count = len(data['notes'])
    print(f'notes.json中共有 {notes_count} 条笔记')
    
    # 打印最后几条笔记的ID和标题，以确认最新的笔记
    print('\n最后5条笔记:')
    for note in data['notes'][-5:]:
        print(f'- ID: {note["id"]}, 标题: {note["title"]}')
        
except Exception as e:
    print(f'读取notes.json文件时出错: {e}')
    import traceback
    traceback.print_exc()
