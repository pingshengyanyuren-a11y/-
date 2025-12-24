import json
import re

# 读取原始文件
with open('./data/notes.json', 'r', encoding='utf-8') as f:
    raw_content = f.read()

# 修复JSON格式的函数
def fix_json(raw_json):
    # 替换所有实际换行符为转义的\n
    # 1. 先处理content字段内的换行符
    # 使用正则表达式匹配content字段
    content_pattern = r'"content":\s*"(.*?)"'  
    
    def replace_newlines(match):
        content = match.group(1)
        # 将content中的换行符替换为\n
        fixed_content = content.replace('\n', '\\n')
        return f'"content": "{fixed_content}"'    
    
    fixed_json = re.sub(content_pattern, replace_newlines, raw_json, flags=re.DOTALL)
    
    return fixed_json

# 修复JSON
fixed_content = fix_json(raw_content)

# 尝试解析修复后的JSON
try:
    # 先写入临时文件
    with open('./data/notes.json.tmp', 'w', encoding='utf-8') as f:
        f.write(fixed_content)
    
    # 读取并解析
    with open('./data/notes.json.tmp', 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    # 如果解析成功，写入正式文件
    with open('./data/notes.json', 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    
    print("JSON修复成功！")
    
except json.JSONDecodeError as e:
    print(f"JSON解析失败：{e}")
    print(f"错误位置：行{e.lineno}，列{e.colno}")
    
except Exception as e:
    print(f"修复过程中发生错误：{e}")
    
finally:
    # 清理临时文件
    import os
    if os.path.exists('./data/notes.json.tmp'):
        os.remove('./data/notes.json.tmp')
