
import json
import os

# 景点名称 -> (lat, lng) 映射
attraction_coords = {
    "中山陵": (32.062039, 118.850550),
    "南京博物院": (32.040187, 118.823908),
    "夫子庙秦淮风光带": (32.021008, 118.788506),
    "玄武湖公园": (32.068940, 118.796349),
    "红山森林动物园": (32.094593, 118.803714),
    "总统府": (32.044033, 118.795907),
    "明孝陵": (32.057539, 118.835821),
    "老门东历史文化街区": (32.016335, 118.784403),
    "栖霞山": (32.158087, 118.961608),
    "美龄宫": (32.053896, 118.841571),
    "鸡鸣寺": (32.055893, 118.796184),
    "灵谷寺": (32.050608, 118.861787),
    "中华门": (32.012546, 118.777978),
    "瞻园": (32.021677, 118.783854),
    "先锋书店（五台山店）": (32.052061, 118.770989),
    "南京明城墙": (32.064500, 118.793000), # 泛指
    "梅花山": (32.055300, 118.833500),
    "颐和路民国公馆区": (32.064789, 118.766798),
    "南京眼步行桥": (31.996160, 118.711800),
    "牛首山文化旅游区": (31.905658, 118.742385)
}

# 美食名称 -> (lat, lng) 映射 (示例位置，通常在夫子庙或新街口)
food_coords = {
    "鸭血粉丝汤": (32.0494, 118.7969), # 回味鸭血粉丝汤(新街口店)
    "南京盐水鸭": (32.0220, 118.7890), # 夫子庙附近
    "桂花糖芋苗": (32.0215, 118.7885), # 夫子庙附近
    "鸡鸣汤包": (32.0560, 118.7965), # 鸡鸣寺附近
    "南京梅花糕": (32.0165, 118.7845), # 老门东
    "皮肚面": (32.0450, 118.7900)   # 明瓦廊
}

def enrich_json(file_path, coords_map, type_key):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        items = data.get(type_key, [])
        updated_count = 0
        
        for item in items:
            name = item.get('name')
            # 简单的模糊匹配或直接匹配
            match_coord = None
            if name in coords_map:
                match_coord = coords_map[name]
            else:
                # 尝试包含匹配
                for k, v in coords_map.items():
                    if k in name or name in k:
                        match_coord = v
                        break
            
            if match_coord:
                item['location'] = {
                    'lat': match_coord[0],
                    'lng': match_coord[1]
                }
                # 另外也保留扁平字段方便使用
                item['latitude'] = match_coord[0]
                item['longitude'] = match_coord[1]
                updated_count += 1
            else:
                print(f"Warning: No coordinates found for {name}")
                # 默认南京中心
                item['location'] = {'lat': 32.060255, 'lng': 118.796877}
                item['latitude'] = 32.060255
                item['longitude'] = 118.796877

        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            
        print(f"Successfully enriched {updated_count} items in {file_path}")
        
    except Exception as e:
        print(f"Error processing {file_path}: {e}")

if __name__ == "__main__":
    base_dir = r"c:\project\南京行\data"
    enrich_json(os.path.join(base_dir, "attractions.json"), attraction_coords, "attractions")
    enrich_json(os.path.join(base_dir, "food.json"), food_coords, "food")
