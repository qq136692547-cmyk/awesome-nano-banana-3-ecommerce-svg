#!/usr/bin/env node
/**
 * Nano Banana 3 (gemini-nano-banana-3) E-Commerce Quickstart Demo
 * Zero-dependency Node.js >= 18 ESM script.
 *
 * Usage:
 *   node examples/nb3-quickstart.mjs
 *   node examples/nb3-quickstart.mjs --skus 20 --images 8 --units 150
 *   node examples/nb3-quickstart.mjs --out /tmp/uk-hero-badge.svg
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PRICING = Object.freeze({
  modelId: 'gemini-nano-banana-3',
  releaseDate: '2026-12-08',
  inputPer1M: 1.5,
  outputTextPer1M: 7.5,
  outputImagePer1M: 30.0,
  tiers: {
    '1k_std': { label: '1K Standard', perImage: 0.0336 },
    '1k_batch': { label: '1K Batch API (-50%)', perImage: 0.0168 },
    '8k_upscale': { label: '8K Upscale Max', perImage: 0.3402 },
  },
  baselines: {
    designerPerSku: 15.0,
    photoSaasMonthly: 49.0,
  },
});

function parseArgs(argv) {
  const opts = { skus: 20, images: 8, units: 150, out: null };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--skus' && argv[i + 1]) {
      opts.skus = Math.max(1, Number(argv[++i]) || 20);
    } else if (arg === '--images' && argv[i + 1]) {
      opts.images = Math.max(1, Number(argv[++i]) || 8);
    } else if (arg === '--units' && argv[i + 1]) {
      opts.units = Math.max(1, Number(argv[++i]) || 150);
    } else if (arg === '--out' && argv[i + 1]) {
      opts.out = argv[++i];
    }
  }
  return opts;
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function localizeSvg(svgContent, textUpdates, hexUpdates) {
  let textNodesUpdated = 0;
  let updated = svgContent;

  for (const [id, nextText] of Object.entries(textUpdates)) {
    const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(<text\\b[^>]*\\bid="${escapedId}"[^>]*>)([\\s\\S]*?)(<\\/text>)`, 'g');
    updated = updated.replace(re, (_m, open, _oldText, close) => {
      textNodesUpdated += 1;
      return `${open}${escapeXml(nextText)}${close}`;
    });
  }

  let hexTokensUpdated = 0;
  for (const [oldHex, newHex] of Object.entries(hexUpdates)) {
    const escapedHex = oldHex.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const hexRe = new RegExp(`(?<![0-9a-fA-F])${escapedHex}(?![0-9a-fA-F])`, 'gi');
    const matches = updated.match(hexRe);
    if (matches) {
      hexTokensUpdated += matches.length;
      updated = updated.replace(hexRe, newHex);
    }
  }

  const layers = [...updated.matchAll(/<g\b[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
  return { svg: updated, textNodesUpdated, hexTokensUpdated, layers };
}

function formatUsd(val, digits = 2) {
  const abs = Math.abs(val).toFixed(digits);
  return val < 0 ? `-$${abs}` : `$${abs}`;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const totalImages = opts.skus * opts.images;
  const totalUnits = opts.skus * opts.units;
  const designerCost = opts.skus * PRICING.baselines.designerPerSku;
  const saasCost = PRICING.baselines.photoSaasMonthly;

  console.log('=== Nano Banana 3 (gemini-nano-banana-3) E-Commerce Quickstart ===');
  console.log(`Verified Pricing Baseline (${PRICING.releaseDate}):`);
  console.log(`  Input: $${PRICING.inputPer1M.toFixed(2)}/1M | Text/SVG XML: $${PRICING.outputTextPer1M.toFixed(2)}/1M | Image: $${PRICING.outputImagePer1M.toFixed(2)}/1M`);
  console.log(`Workload: ${opts.skus} SKUs x ${opts.images} images/SKU = ${totalImages} images/mo (${totalUnits} units/mo)`);
  console.log(`Baselines: Freelance Designer = ${formatUsd(designerCost)}/mo ($15/SKU) | Photo SaaS = ${formatUsd(saasCost)}/mo`);
  console.log('');
  console.log('ROI Breakdown:');

  for (const tier of Object.values(PRICING.tiers)) {
    const monthlyCost = totalImages * tier.perImage;
    const savingsVsDesigner = designerCost - monthlyCost;
    const savingsVsSaas = saasCost - monthlyCost;
    const marginLiftVsDesigner = (designerCost - monthlyCost) / totalUnits;
    console.log(
      `  - ${tier.label.padEnd(20)} (${formatUsd(tier.perImage, 4)}/img): ` +
        `${formatUsd(monthlyCost)}/mo | Save ${formatUsd(savingsVsDesigner)}/mo vs Designer ` +
        `(+${formatUsd(marginLiftVsDesigner, 4)}/unit) | Save ${formatUsd(savingsVsSaas)}/mo vs SaaS`
    );
  }

  const sampleSvgPath = path.join(__dirname, 'hero-badge-card.svg');
  const rawSvg = fs.readFileSync(sampleSvgPath, 'utf8');

  const textSwaps = {
    'badge-market': 'UK TIKTOK SHOP HERO',
    'badge-price': 'GBP 19.99 FREE UK SHIP',
    'label-volume': '120 ML / 4.0 FL OZ',
    'cta-primary': 'SAVE 25% UK LAUNCH',
    'cta-secondary': 'CODE: HYDRAUK',
  };
  const hexSwaps = {
    '#0052CC': '#1D4ED8',
  };

  const result = localizeSvg(rawSvg, textSwaps, hexSwaps);

  console.log('');
  console.log('Offline Layered SVG Localization (hero-badge-card.svg -> UK Market):');
  console.log(`  Layers detected (${result.layers.length}): ${result.layers.join(', ')}`);
  console.log(`  <text> nodes updated: ${result.textNodesUpdated}`);
  console.log(`  HEX palette tokens updated: ${result.hexTokensUpdated} (#0052CC -> #1D4ED8)`);
  console.log('  API re-render cost: $0.0000 (100% offline DOM/XML swap)');

  if (opts.out) {
    const outPath = path.resolve(opts.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, result.svg, 'utf8');
    console.log(`  Localized SVG written to: ${outPath}`);
  } else {
    console.log('  Stdout mode: no files written (pass --out <path.svg> to save localized SVG).');
  }
}

main();
