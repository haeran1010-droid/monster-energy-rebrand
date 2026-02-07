import os
import shutil

source_dir = "/Users/haeran_mac/Downloads/ezgif-음료수캔 영상 컷-jpg"
dest_dir = "/Users/haeran_mac/에니메이션 웹사이트/sol-ui-nun/public/sequence"

if not os.path.exists(dest_dir):
    os.makedirs(dest_dir)

print(f"Migrating images from {source_dir} to {dest_dir}...")

count = 0
for i in range(1, 201):
    src_filename = f"ezgif-frame-{i:03d}.jpg"
    src_path = os.path.join(source_dir, src_filename)
    
    if os.path.exists(src_path):
        dest_filename = f"{i:03d}.jpg"
        dest_path = os.path.join(dest_dir, dest_filename)
        shutil.copy2(src_path, dest_path)
        count += 1
    else:
        # Try without leading zeros if 001 fails (though list_dir showed 001)
        src_filename_alt = f"ezgif-frame-{i}.jpg"
        src_path_alt = os.path.join(source_dir, src_filename_alt)
        if os.path.exists(src_path_alt):
             dest_filename = f"{i:03d}.jpg"
             dest_path = os.path.join(dest_dir, dest_filename)
             shutil.copy2(src_path_alt, dest_path)
             count += 1
        else:
            print(f"Warning: Frame {i} not found")

print(f"Successfully migrated {count} frames.")
