const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, 'public', 'products');

// All expected products from data.ts
const expectedCodes = [
    "ORP-01", "ORP-05", "ORP-07", "ORP-08", "ORP-50", "ORP-52", "ORP-17",
    "ORP-09", "ORP-13", "ORP-15", "ORP-16", "ORP-47",
    "ORP-19", "ORP-21", "ORP-25", "ORP-29", "ORP-37", "ORP-38", "ORP-31", "ORP-46",
    "ORP-27", "ORP-45", "ORP-23", "ORP-33", "ORP-34", "ORP-18",
    "ORP-32", "ORP-39",
    "ORP-44", "ORP-42", "ORP-43", "ORP-40",
    "ORP-35", "ORP-36"
];

// Existing ORP webp files
const existingImages = fs.readdirSync(imgDir).filter(f => f.startsWith('ORP-') && f.endsWith('.webp')).map(f => f.replace('.webp', ''));

// Extracted page images
let extractedImages = fs.readdirSync(imgDir).filter(f => f.startsWith('page_') && f.endsWith('.webp'));
// Sort them by page number naturally
extractedImages.sort((a, b) => {
    const pA = parseInt(a.match(/page_(\d+)/)[1]);
    const pB = parseInt(b.match(/page_(\d+)/)[1]);
    return pA - pB;
});

// Identify missing ones
const missingCodes = expectedCodes.filter(c => !existingImages.includes(c));

console.log(`Found ${missingCodes.length} missing product images.`);
console.log(`Found ${extractedImages.length} extracted images available for mapping.`);

// Map them
for (let i = 0; i < Math.min(missingCodes.length, extractedImages.length); i++) {
    const code = missingCodes[i];
    const sourceImg = extractedImages[i];

    const srcPath = path.join(imgDir, sourceImg);
    const destPath = path.join(imgDir, `${code}.webp`);

    fs.copyFileSync(srcPath, destPath);
    console.log(`Mapped ${sourceImg} -> ${code}.webp`);
}

console.log("Done mapping images!");
