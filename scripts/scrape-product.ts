import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import sharp from "sharp";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, "../data");
const IMAGES_DIR = path.resolve(__dirname, "../public/images/products");

interface ScrapedProduct {
  name: string;
  images: string[];
  price: string;
  description: string;
}

async function scrapeShopee(url: string): Promise<ScrapedProduct | null> {
  const browser = await puppeteer.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });

    const name = await page.$eval(
      '[data-testid="pdp-mod-product-badge-title"]',
      (el) => el.textContent?.trim() || ""
    );

    const price = await page.$eval(
      '[data-testid="pdp-mod-product-price"]',
      (el) => el.textContent?.trim() || ""
    );

    const images = await page.$$eval(
      ".pdp-mod-product-gallery img",
      (imgs) => imgs.map((img) => img.getAttribute("src") || "").filter(Boolean)
    );

    const desc = await page.$eval(
      ".pdp-product-detail",
      (el) => el.textContent?.trim().slice(0, 200) || ""
    );

    return { name, images, price, description: desc };
  } catch (e) {
    console.error("Shopee scrape failed:", e);
    return null;
  } finally {
    await browser.close();
  }
}

async function scrapeTokopedia(url: string): Promise<ScrapedProduct | null> {
  const browser = await puppeteer.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });

    const name = await page.$eval(
      '[data-testid="lblPDPDetailProductName"]',
      (el) => el.textContent?.trim() || ""
    );

    const price = await page.$eval(
      '[data-testid="lblPDPDetailProductPrice"]',
      (el) => el.textContent?.trim() || ""
    );

    const images = await page.$$eval(
      '[data-testid="pdp-image-main"] img',
      (imgs) => imgs.map((img) => img.getAttribute("src") || "").filter(Boolean)
    );

    return { name, images, price, description: "" };
  } catch (e) {
    console.error("Tokopedia scrape failed:", e);
    return null;
  } finally {
    await browser.close();
  }
}

async function downloadAndOptimizeImage(
  url: string,
  productId: string,
  index: number
): Promise<string | null> {
  try {
    const response = await fetch(url);
    const buffer = Buffer.from(await response.arrayBuffer());

    const filename = `${productId}-${index}.webp`;
    const outputPath = path.join(IMAGES_DIR, filename);

    await sharp(buffer)
      .resize(800, 800, { fit: "inside" })
      .webp({ quality: 80 })
      .toFile(outputPath);

    return `/images/products/${filename}`;
  } catch (e) {
    console.error(`Failed to download image ${url}:`, e);
    return null;
  }
}

interface CliArgs {
  url: string;
  category: string;
  tags: string[];
  marketplace: "shopee" | "tokopedia" | "tiktokshop";
}

function parseArgs(): CliArgs | null {
  const args = process.argv.slice(2);
  const url = args[0];
  const categoryIndex = args.indexOf("--category");
  const tagsIndex = args.indexOf("--tags");
  const marketplaceIndex = args.indexOf("--marketplace");

  if (!url || url.startsWith("--")) {
    console.error(`
Usage: npm run scrape <url> --category=<slug> [--tags=tag1,tag2] [--marketplace=shopee|tokopedia|tiktokshop]

Examples:
  npm run scrape "https://shopee.co.id/..." --category=tenda --tags=ultralight,budget
  npm run scrape "https://tokopedia.com/..." --category=jaket --tags=hardshell,best-seller --marketplace=tokopedia
`);
    return null;
  }

  return {
    url,
    category: categoryIndex >= 0 ? args[categoryIndex + 1] : "aksesoris",
    tags: tagsIndex >= 0 ? args[tagsIndex + 1].split(",") : [],
    marketplace: (marketplaceIndex >= 0
      ? args[marketplaceIndex + 1]
      : "shopee") as CliArgs["marketplace"],
  };
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

async function main() {
  const cliArgs = parseArgs();
  if (!cliArgs) process.exit(1);

  console.log(`\n🔍 Scraping: ${cliArgs.url}`);
  console.log(`📂 Category: ${cliArgs.category}`);
  console.log(`🏷️ Tags: ${cliArgs.tags.join(", ") || "(none)"}`);

  let scraped: ScrapedProduct | null = null;

  if (cliArgs.url.includes("shopee.co.id")) {
    scraped = await scrapeShopee(cliArgs.url);
  } else if (cliArgs.url.includes("tokopedia.com")) {
    scraped = await scrapeTokopedia(cliArgs.url);
  } else {
    console.log("❌ Unsupported marketplace. Supported: Shopee, Tokopedia");
    console.log("   Falling back to manual input...");
  }

  if (!scraped) {
    console.log("\n⚠️ Auto-scrape failed or unsupported URL.");
    const readline = (await import("readline")).default.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    const answer = await new Promise<string>((resolve) => {
      readline.question("Enter product name manually: ", resolve);
    });
    readline.close();

    if (!answer.trim()) {
      console.error("❌ No name provided. Aborting.");
      process.exit(1);
    }

    scraped = {
      name: answer,
      images: [],
      price: "",
      description: "",
    };
  }

  console.log(`\n✅ Product: ${scraped.name}`);
  if (scraped.price) console.log(`💰 Price: ${scraped.price}`);
  if (scraped.images.length > 0)
    console.log(`🖼️ Images found: ${scraped.images.length}`);

  const productId = generateSlug(scraped.name);
  console.log(`\n📝 Product ID: ${productId}`);

  const productImagesDir = path.join(IMAGES_DIR);
  if (!fs.existsSync(productImagesDir)) {
    fs.mkdirSync(productImagesDir, { recursive: true });
  }

  const localImages: string[] = [];
  console.log("\n📥 Downloading & optimizing images...");
  for (let i = 0; i < Math.min(scraped.images.length, 5); i++) {
    const imgUrl = scraped.images[i];
    if (imgUrl.startsWith("http")) {
      const localPath = await downloadAndOptimizeImage(imgUrl, productId, i);
      if (localPath) {
        localImages.push(localPath);
        console.log(`   ✅ Image ${i + 1}: ${localPath}`);
      }
    }
  }

  const timestamp = new Date().toISOString();
  const product = {
    id: productId,
    name: scraped.name,
    category: cliArgs.category,
    links: {
      [cliArgs.marketplace]: cliArgs.url,
    },
    images: localImages,
    thumbnail: localImages[0] || "/placeholder.svg",
    specs: {},
    shortDesc: scraped.description || "—",
    longDesc: "",
    whyWeRecommend: [],
    priceRange: scraped.price || "—",
    tags: cliArgs.tags,
    featured: false,
    publishedAt: timestamp,
    updatedAt: timestamp,
  };

  const dataPath = path.join(DATA_DIR, "products.json");
  let existingProducts = [];
  if (fs.existsSync(dataPath)) {
    const raw = fs.readFileSync(dataPath, "utf-8");
    existingProducts = JSON.parse(raw);
  }

  const existingIndex = existingProducts.findIndex(
    (p: { id: string }) => p.id === productId
  );
  if (existingIndex >= 0) {
    existingProducts[existingIndex] = {
      ...existingProducts[existingIndex],
      ...product,
      updatedAt: timestamp,
    };
    console.log(`\n🔄 Updated existing product: ${productId}`);
  } else {
    existingProducts.push(product);
    console.log(`\n✅ Added new product: ${productId}`);
  }

  fs.writeFileSync(dataPath, JSON.stringify(existingProducts, null, 2));
  console.log(`\n💾 Saved to data/products.json`);
  console.log(`\n🎉 Done! Next steps:`);
  console.log(`   git add .`);
  console.log(`   git commit -m "Add ${scraped.name}"`);
  console.log(`   git push`);
  console.log(`\n   Then edit the file to fill in specs, whyWeRecommend, etc.\n`);
}

main().catch(console.error);
