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

# 检查笔记是否已存在
def check_note_exists(notes, title):
    for note in notes:
        if note['title'] == title:
            return True
    return False

# 添加新笔记
def add_new_note():
    # 加载现有笔记
    notes = load_notes()
    
    # 新笔记数据
    new_note = {
        "id": len(notes) + 1,
        "title": "南京！我认为好吃的店（已按区）",
        "category": "美食攻略",
        "content": "南京好吃美食（个人观点），已经按区分类好了，都是自吃觉得好吃的店哦～\n（供大家参考📝）\n-\n南京去的比较多的几家美食店✅\n🍲尚岛私房菜（新街口）：宝藏私房菜，是绝对的老牌\n🐔悠个炸鸡菜（新街口）：能让我特意跑一趟的美味炸鸡店\n🐟阿生鱼捞（新街口）：招牌斑鱼海鲜鸳鸯锅一定要点\n🥘川味1号怀旧火锅（新街口）：拍照嘎嘎出片，正宗牛油锅底吃得很过瘾\n🌶️湘当笨（新街口）：是平价又美味的香辣湘菜\n🧁元宝泡芙（红庙）：南京老牌泡芙\n🍲丈母娘的饭局（牛首山）：金陵鱼头汤特别绝\n🦆徐家鸭子（秦虹南路）：非遗老卤都是第五代人传承\n🍲颂福楼（南京博物院）：超正宗的淮扬菜餐厅\n🍛醉爱厨娘（中山陵）：家常菜馆子，都是手工功夫菜\n-\n#南京吃喝玩乐#南京#南京旅游攻略#本地人推荐的美食#南京旅游#南京美食攻略#南京打卡#南京游玩#南京攻略",
        "author": "小渝佩果",
        "likes": 0,
        "bookmarks": 0,
        "date": "2024-10-22",
        "image": "./images/微信图片_20251127140415_489_18.jpg",
        "url": "https://www.xiaohongshu.com/search_result/68ee0302000000000700088b?xsec_token=AB0bcxajuSPeNIaNPSRtIJta4nKCOzU-TaFT555XvHl_c=&xsec_source="
    }
    
    # 检查笔记是否已存在
    if check_note_exists(notes, new_note['title']):
        print(f"笔记 '{new_note['title']}' 已存在，跳过添加。")
        return False
    
    # 添加新笔记
    notes.append(new_note)
    
    # 保存到文件
    with open('data/notes.json', 'w', encoding='utf-8') as f:
        json.dump({'notes': notes}, f, ensure_ascii=False, indent=2)
    
    print(f"成功添加新笔记：{new_note['title']}")
    print(f"当前笔记总数：{len(notes)}")
    return True

if __name__ == "__main__":
    add_new_note()