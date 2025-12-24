import json
import os

# 检查笔记是否已存在
def check_note_exists(title):
    if not os.path.exists('data/notes.json'):
        return False
    
    with open('data/notes.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    for note in data['notes']:
        if note['title'] == title:
            return True
    return False

# 添加新笔记
def add_new_note():
    # 笔记数据
    note_data = {
        "id": None,  # 自动生成
        "title": "确实是南京牛逼好吃的45件套！",
        "category": "美食攻略",
        "content": "📍新街口\n▫️湘当笨——湘菜\n▫️川味1号怀旧火锅——川味火锅\n▫️悠个炸鸡——韩式炸鸡\n▫️芳婆糕团——小吃\n▫️阿生鱼捞——鱼火锅\n▫️尚岛私房菜——南京苍蝇馆子\n▫️金陵杨家馄饨——小吃\n…\n📍南艺\n▫️丈母娘的饭局——南京家常菜\n▫️啦啦泡芙——甜品\n▫️南艺后门鸡蛋灌饼——小吃\n…\n📍秦虹南路\n▫️徐家鸭子——老字号小吃\n▫️好榕意面馆——面条店\n▫️李家桂花汤圆——小吃\n…\n📍南京博物院\n▫️颂福楼——老牌淮扬菜\n▫️金原鸭血粉丝——小吃\n…\n📍中山陵\n▫️醉爱厨娘——南京手工菜\n▫️灵谷寺素面馆——面条店\n…\n📍茶南美食街\n▫️许阿姨糕团——小吃\n▫️小李汤包——小吃\n…\n……\n#南京吃喝玩乐#南京日常#南京#南京旅游攻略#本地人推荐的美食#南京旅游#南京美食攻略#南京打卡#南京游玩#南京攻略",
        "source": "xiaohongshu",
        "author": "吃饱饱",
        "likes": 0,
        "bookmarks": 0,
        "date": "2024-12-02",
        "image": "./images/微信图片_20251127140414_488_18.jpg",
        "url": "https://www.xiaohongshu.com/search_result/69212757000000001e00ed4b?xsec_token=ABPQ4Oo-0cCuG2rnhX6tqnZPseOjHMjSG635vuZ9sRUkA=&xsec_source="
    }
    
    # 检查是否已存在
    if check_note_exists(note_data['title']):
        print(f"笔记已存在：{note_data['title']}")
        return False
    
    # 读取现有笔记
    if os.path.exists('data/notes.json'):
        with open('data/notes.json', 'r', encoding='utf-8') as f:
            data = json.load(f)
    else:
        data = {"notes": []}
    
    # 生成新ID
    if data['notes']:
        new_id = max(note['id'] for note in data['notes']) + 1
    else:
        new_id = 1
    
    note_data['id'] = new_id
    
    # 添加新笔记
    data['notes'].append(note_data)
    
    # 保存回文件
    with open('data/notes.json', 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    
    print(f"成功添加新笔记：ID={new_id}, 标题={note_data['title']}")
    return True

if __name__ == "__main__":
    add_new_note()