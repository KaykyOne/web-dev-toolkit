const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
const toIco = require("to-ico");

const input = "logo.png";
const outputDir = "./favicons";

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

const tamanhos = [
  16,
  32,
  48,
  64,
  72,
  96,
  128,
  144,
  152,
  180,
  192,
  256,
  384,
  512
];

async function gerarFavicons() {
  const buffers = [];

  for (const size of tamanhos) {
    const outputPath = path.join(outputDir, `favicon-${size}x${size}.png`);

    const buffer = await sharp(input)
      .resize(size, size)
      .png()
      .toBuffer();

    buffers.push(buffer);

    fs.writeFileSync(outputPath, buffer);

    console.log(`✔ ${size}x${size}`);
  }

  // favicon.ico
  const icoBuffer = await toIco([
    await sharp(input).resize(16, 16).png().toBuffer(),
    await sharp(input).resize(32, 32).png().toBuffer(),
    await sharp(input).resize(48, 48).png().toBuffer()
  ]);

  fs.writeFileSync(path.join(outputDir, "favicon.ico"), icoBuffer);

  console.log("✔ favicon.ico gerado");

  // manifest.json
  const manifest = {
    name: "Meu Site",
    short_name: "Site",
    icons: [
      {
        src: "/favicons/favicon-192x192.png",
        sizes: "192x192",
        type: "image/png"
      },
      {
        src: "/favicons/favicon-512x512.png",
        sizes: "512x512",
        type: "image/png"
      }
    ],
    theme_color: "#ffffff",
    background_color: "#ffffff",
    display: "standalone"
  };

  fs.writeFileSync(
    path.join(outputDir, "site.webmanifest"),
    JSON.stringify(manifest, null, 2)
  );

  console.log("✔ manifest gerado");
}

gerarFavicons();