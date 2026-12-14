import { readdir, mkdir, writeFile } from "node:fs/promises";
import { statSync } from "node:fs";
import { homedir } from "node:os";
import { basename, join, resolve } from "node:path";
import sharp from "sharp";

const source = process.argv[2] ? resolve(process.argv[2]) : join(homedir(), "Downloads", "imagenesportafolio");
const destination = new URL("../public/images/", import.meta.url);
const assets = [
  { file: "uniticket-expo.png", name: /expo|cicomp|poster/, size: [2048, 1156] },
  { file: "uniticket-equipo.png", name: /equipo|salon|aula/, size: [1600, 1200] },
  { file: "ctf-ingehack.png", name: /ingehack|three.amigos/, size: [800, 800] },
  { file: "cert-ccna.png", name: /ccna|cisco/, size: [1291, 874] },
  { file: "cert-ehe.png", name: /transcript|ec.council|cert.ehe/, size: [1287, 994] },
  { file: "reconocimiento-ehe-uaslp.png", name: /reconocimiento|felicidades|1er.lugar/, size: [1280, 915] },
];

async function readImage(path) {
  try {
    const info = await sharp(path).metadata();
    return {
      path,
      name: basename(path).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase(),
      width: info.autoOrient.width,
      height: info.autoOrient.height,
    };
  } catch {
    console.warn(`No se pudo leer ${basename(path)}.`);
    return null;
  }
}

function findImage(asset, images) {
  const explicit = images.find((image) => image.name.replace(/\.[^.]+$/, "") === asset.file.replace(/\.png$/, ""));
  if (explicit) return explicit;

  const [width, height] = asset.size;
  const exact = images.filter((image) => image.width === width && image.height === height);
  if (exact.length === 1) return exact[0];

  const named = (exact.length ? exact : images).filter((image) => asset.name.test(image.name));
  return named.length === 1 ? named[0] : undefined;
}

async function importImages() {
  const entries = await readdir(source, { withFileTypes: true });
  const paths = entries
    .filter((entry) => entry.isFile() && /\.(png|jpe?g|webp|avif)$/i.test(entry.name) && !/linkedin/i.test(entry.name))
    .map((entry) => join(source, entry.name));
  const images = (await Promise.all(paths.map(readImage))).filter(Boolean);
  const matches = assets.map((asset) => findImage(asset, images));

  await mkdir(destination, { recursive: true });
  for (const [index, { file }] of assets.entries()) {
    const output = new URL(file, destination);
    const existing = statSync(output, { throwIfNoEntry: false });
    if (existing?.isFile()) {
      console.log(`${file} ya existe.`);
      continue;
    }

    const image = matches[index];
    if (!image || matches.filter((match) => match === image).length > 1) {
      console.warn(`Queda pendiente ${file}. Asigna ese nombre al archivo correcto en la carpeta de origen y vuelve a ejecutar el importador.`);
      process.exitCode = 1;
      continue;
    }

    const png = await sharp(image.path).autoOrient().png().toBuffer();
    await writeFile(output, png, { flag: "wx" });
    console.log(`${basename(image.path)} → public/images/${file}`);
  }
}

importImages().catch((error) => {
  console.error(`No se pudo completar la importación desde ${source}.\n${error.message}`);
  process.exitCode = 1;
});
