import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

const INPUT_DIR = 'attached_assets';
const OUTPUT_DIR = 'client/public/images';

// Ensure output directory exists
async function ensureDir(dir) {
  try {
    await fs.access(dir);
  } catch {
    await fs.mkdir(dir, { recursive: true });
  }
}

// Get all image files
async function getImageFiles() {
  try {
    const files = await fs.readdir(INPUT_DIR);
    return files.filter(file => {
      const ext = path.extname(file).toLowerCase();
      return ['.jpg', '.jpeg', '.png', '.avif', '.webp'].includes(ext);
    });
  } catch (error) {
    console.error('Error reading input directory:', error);
    return [];
  }
}

// Optimize single image
async function optimizeImage(inputPath, outputDir, filename) {
  const name = path.parse(filename).name;
  const results = [];

  try {
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    
    console.log(`Optimizing ${filename} (${metadata.width}x${metadata.height})...`);

    // Generate multiple sizes and formats
    const sizes = [
      { suffix: '_400', width: 400 },
      { suffix: '_800', width: 800 },
      { suffix: '_1200', width: 1200 },
      { suffix: '', width: null } // Original size
    ];

    const formats = [
      { ext: 'avif', options: { quality: 50, effort: 6 } },
      { ext: 'webp', options: { quality: 80, effort: 6 } },
      { ext: 'jpg', options: { quality: 85, mozjpeg: true } }
    ];

    for (const size of sizes) {
      for (const format of formats) {
        let pipeline = image.clone();
        
        // Resize if width specified
        if (size.width) {
          pipeline = pipeline.resize(size.width, null, {
            withoutEnlargement: true,
            fit: 'inside'
          });
        }

        const outputFilename = `${name}${size.suffix}.${format.ext}`;
        const outputPath = path.join(outputDir, outputFilename);

        try {
          await pipeline
            .toFormat(format.ext, format.options)
            .toFile(outputPath);
          
          const stats = await fs.stat(outputPath);
          results.push({
            file: outputFilename,
            size: (stats.size / 1024).toFixed(1) + 'KB'
          });
        } catch (error) {
          console.error(`Error creating ${outputFilename}:`, error.message);
        }
      }
    }

    return results;
  } catch (error) {
    console.error(`Error processing ${filename}:`, error);
    return [];
  }
}

// Main optimization function
async function optimizeImages() {
  console.log('🖼️  Starting image optimization...\n');
  
  await ensureDir(OUTPUT_DIR);
  const imageFiles = await getImageFiles();
  
  if (imageFiles.length === 0) {
    console.log('No images found in attached_assets/');
    return;
  }

  let totalOriginalSize = 0;
  let totalOptimizedSize = 0;
  let allResults = [];

  for (const file of imageFiles) {
    const inputPath = path.join(INPUT_DIR, file);
    
    // Get original file size
    const originalStats = await fs.stat(inputPath);
    totalOriginalSize += originalStats.size;
    
    console.log(`\n📁 Processing: ${file} (${(originalStats.size / 1024).toFixed(1)}KB)`);
    
    const results = await optimizeImage(inputPath, OUTPUT_DIR, file);
    allResults = allResults.concat(results);
    
    // Calculate optimized size
    for (const result of results) {
      const optimizedPath = path.join(OUTPUT_DIR, result.file);
      try {
        const stats = await fs.stat(optimizedPath);
        totalOptimizedSize += stats.size;
      } catch (error) {
        // File might not exist if optimization failed
      }
    }
  }

  // Summary
  console.log('\n✅ Optimization complete!\n');
  console.log('📊 Summary:');
  console.log(`   Original total: ${(totalOriginalSize / 1024).toFixed(1)}KB`);
  console.log(`   Optimized total: ${(totalOptimizedSize / 1024).toFixed(1)}KB`);
  console.log(`   Space saved: ${((totalOriginalSize - totalOptimizedSize) / 1024).toFixed(1)}KB`);
  console.log(`   Compression: ${(((totalOriginalSize - totalOptimizedSize) / totalOriginalSize) * 100).toFixed(1)}%`);
  console.log(`   Files generated: ${allResults.length}`);
  
  console.log('\n📝 Generated files:');
  allResults.forEach(result => {
    console.log(`   - ${result.file} (${result.size})`);
  });
}

// Create image manifest for the app
async function createImageManifest() {
  try {
    const files = await fs.readdir(OUTPUT_DIR);
    const images = {};
    
    files.forEach(file => {
      const parsed = path.parse(file);
      const baseName = parsed.name.replace(/_\d+$/, ''); // Remove size suffix
      
      if (!images[baseName]) {
        images[baseName] = {
          avif: [],
          webp: [],
          jpg: []
        };
      }
      
      const format = parsed.ext.substring(1);
      if (images[baseName][format]) {
        images[baseName][format].push(file);
      }
    });
    
    const manifestPath = path.join(OUTPUT_DIR, 'manifest.json');
    await fs.writeFile(manifestPath, JSON.stringify(images, null, 2));
    
    console.log('\n📋 Image manifest created: client/public/images/manifest.json');
  } catch (error) {
    console.error('Error creating manifest:', error);
  }
}

// Run optimization
optimizeImages()
  .then(() => createImageManifest())
  .catch(console.error);