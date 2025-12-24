import os
import json
import hashlib
from collections import defaultdict

def get_file_hash(filepath):
    if not os.path.exists(filepath):
        return None
    hasher = hashlib.md5()
    with open(filepath, 'rb') as f:
        buf = f.read()
        hasher.update(buf)
    return hasher.hexdigest()

def normalize_path(path):
    # Remove leading ./ and fix slashes
    if path.startswith('./'):
        path = path[2:]
    return path.replace('\\', '/')

def analyze():
    base_dir = r'c:\project\南京行'
    images_dir = os.path.join(base_dir, 'images')
    data_dir = os.path.join(base_dir, 'data')

    # 1. Map physical images
    physical_files = {} # filename -> hash
    hash_to_files = defaultdict(list) # hash -> [filenames]
    
    for root, dirs, files in os.walk(images_dir):
        for file in files:
            if file.lower().endswith(('.jpg', '.jpeg', '.png', '.gif', '.webp')):
                full_path = os.path.join(root, file)
                rel_path = os.path.relpath(full_path, base_dir).replace('\\', '/')
                h = get_file_hash(full_path)
                physical_files[rel_path] = h
                hash_to_files[h].append(rel_path)

    # 2. Analyze data files
    data_files = ['attractions.json', 'notes.json', 'food.json']
    usage_map = defaultdict(list) # image_path -> [reference_info]
    
    for df in data_files:
        path = os.path.join(data_dir, df)
        if not os.path.exists(path):
            continue
            
        with open(path, 'r', encoding='utf-8') as f:
            data = json.load(f)
            
            # attractions.json
            if df == 'attractions.json':
                for item in data.get('attractions', []):
                    img = normalize_path(item.get('image', ''))
                    if img:
                        usage_map[img].append(f"Attraction: {item.get('name')} (ID: {item.get('id')})")
            
            # notes.json
            elif df == 'notes.json':
                for item in data.get('notes', []):
                    img = normalize_path(item.get('image', ''))
                    if img:
                        usage_map[img].append(f"Note: {item.get('title')} (ID: {item.get('id')})")
            
            # food.json
            elif df == 'food.json':
                # Food data might be different structure, check it
                for item in data.get('food', []):
                    img = normalize_path(item.get('image', ''))
                    if img:
                        usage_map[img].append(f"Food: {item.get('name')} (ID: {item.get('id')})")

    # 3. Report
    print("=== Physical Duplicates (Same content, different names) ===")
    for h, files in hash_to_files.items():
        if len(files) > 1:
            print(f"Hash {h}:")
            for f in files:
                print(f"  - {f}")
    
    print("\n=== Overused Images (Different entries pointing to same file) ===")
    for img, uses in usage_map.items():
        if len(uses) > 1:
            print(f"Image {img} used by {len(uses)} items:")
            for u in uses:
                print(f"  - {u}")

    print("\n=== Images Referenced but NOT found on disk ===")
    for img in usage_map:
        if img not in physical_files:
            print(f"  - {img}")

    print("\n=== Images on disk but NOT referenced in data ===")
    referenced_images = set(usage_map.keys())
    for img in physical_files:
        if img not in referenced_images:
            # Check if it's a physical duplicate of a referenced image
            master_hash = physical_files[img]
            used_dupes = [f for f in hash_to_files[master_hash] if f in referenced_images]
            if not used_dupes:
                print(f"  - {img} (Unused)")
            else:
                print(f"  - {img} (Unused, but same content as used: {', '.join(used_dupes)})")

if __name__ == "__main__":
    analyze()
