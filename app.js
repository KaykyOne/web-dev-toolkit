const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

async function converterPasta(dir) {
  const arquivos = fs.readdirSync(dir);

  for (const arquivo of arquivos) {
    const full = path.join(dir, arquivo);
    const stat = fs.statSync(full);

    if (stat.isDirectory()) {
      await converterPasta(full);
      continue;
    }

    const ext = path.extname(arquivo).toLowerCase();

    if ([".png", ".jpg", ".jpeg"].includes(ext)) {
      const nome = path.parse(full).name;

      await sharp(full)
        .webp({ quality: 80 })
        .toFile(`imagens/${nome}.webp`);

      console.log(`✔ ${arquivo}`);
    }
  }
}

converterPasta("C:\\Users\\kayky\\Desktop\\coisas\\trabalho\\freelas\\site-Meu Momento Gourmet-finalizado\\imgs\\horizontal");