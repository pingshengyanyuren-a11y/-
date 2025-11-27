import json

title_to_check = "南京Citywalk终极攻略｜8条宝藏巷子+美食"

try:
    with open('data/notes.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    found = any(note['title'] == title_to_check for note in data['notes'])
    print(f'笔记 "{title_to_check}" 已存在: {found}')
    
    # 如果存在，打印该笔记的ID
    if found:
        for note in data['notes']:
            if note['title'] == title_to_check:
                print(f'笔记ID: {note["id"]}')
                break
                
except Exception as e:
    print(f'检查笔记时出错: {e}')
    import traceback
    traceback.print_exc()
