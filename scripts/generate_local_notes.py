import json
import os

# 加载现有的笔记
def load_notes():
    file_path = 'data/notes.json'
    if not os.path.exists(file_path):
        return []
    
    with open(file_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
        return data.get('notes', [])

# 生成本地笔记
def generate_local_notes():
    # 加载现有笔记
    notes = load_notes()
    
    # 本地笔记数据
    local_notes = [
        {
            "title": "南京早餐推荐：地道金陵味",
            "category": "美食攻略",
            "content": "南京人的一天从一顿丰盛的早餐开始！推荐几家地道的早餐店：
1. 芳婆糕团店：乌饭麻团、糖芋苗、芳婆糕
2. 刘长兴