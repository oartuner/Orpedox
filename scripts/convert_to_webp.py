import os
from PIL import Image
from glob import glob

def optimize_images(directory):
    # Find all png, jpg, jpeg files
    image_files = []
    for ext in ['png', 'jpg', 'jpeg']:
        image_files.extend(glob(os.path.join(directory, f"**/*.{ext}"), recursive=True))

    print(f"Found {len(image_files)} images to convert.")

    for file in image_files:
        if 'logo' in file.lower(): 
            print(f"Skipping logo: {file}")
            continue # Skip logos to preserve 100% sharpness / vector-like quality if needed

        try:
            img = Image.open(file)
            # Create webp path
            webp_path = os.path.splitext(file)[0] + ".webp"
            
            # Save as webp
            img.save(webp_path, "webp", quality=85, method=6)
            print(f"Converted: {os.path.basename(file)} -> {os.path.basename(webp_path)}")
            
            # Optional: remove the old file to clean up space
            # os.remove(file)
            
        except Exception as e:
            print(f"Failed to convert {file}: {e}")

if __name__ == "__main__":
    optimize_images("public")
