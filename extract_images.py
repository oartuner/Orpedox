import fitz # PyMuPDF
import os

pdf_path = "public/OrpedoxCatalog.pdf"
output_dir = "public/products"

if not os.path.exists(output_dir):
    os.makedirs(output_dir)

doc = fitz.open(pdf_path)
count = 0

for i in range(len(doc)):
    page = doc[i]
    images = page.get_images(full=True)
    
    for img_index, img in enumerate(images):
        xref = img[0]
        base_image = doc.extract_image(xref)
        image_bytes = base_image["image"]
        image_ext = base_image["ext"]
        
        # skip very small images (likely logos or icons)
        if len(image_bytes) < 10000:
            continue
            
        count += 1
        with open(f"{output_dir}/page_{i+1}_img_{count}.{image_ext}", "wb") as f:
            f.write(image_bytes)

print(f"Extracted {count} large images to {output_dir}")
