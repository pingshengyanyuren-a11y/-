import json
import os

files_to_check = ['notes.json', 'notes.json.new', 'notes.json.fixed']

for filename in files_to_check:
    file_path = os.path.join('data', filename)
    if os.path.exists(file_path):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                data = json.load(f)
            
            if 'notes' in data:
                notes_count = len(data['notes'])
                print(f'{filename}中共有 {notes_count} 条笔记')
                
                # 打印最后几条笔记的ID
                if notes_count > 0:
                    last_note_id = data['notes'][-1]['id']
                    print(f'  最后一条笔记ID: {last_note_id}')
            else:
                print(f'{filename} 中没有notes字段')
                
        except Exception as e:
            print(f'读取 {filename} 时出错: {e}')
    else:
        print(f'{filename} 不存在')
