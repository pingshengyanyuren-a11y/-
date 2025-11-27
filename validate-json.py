import json
import sys

def validate_json(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        print(f"✅ {file_path} 是有效的JSON格式")
        return True
    except json.JSONDecodeError as e:
        print(f"❌ {file_path} 不是有效的JSON格式")
        print(f"   错误位置：行 {e.lineno}，列 {e.colno}")
        print(f"   错误信息：{e.msg}")
        return False
    except Exception as e:
        print(f"❌ 验证 {file_path} 时发生错误：{e}")
        return False

# 验证两个JSON文件
attractions_valid = validate_json('./data/attractions.json')
notes_valid = validate_json('./data/notes.json')

# 退出码
if attractions_valid and notes_valid:
    print("\n🎉 所有JSON文件都是有效的！")
    sys.exit(0)
else:
    print("\n❌ 有些JSON文件无效！")
    sys.exit(1)