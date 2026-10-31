// Generates responsive WebP files and a size manifest from the clinic's original photos.
import sharp from 'sharp'
import fs from 'node:fs'

const SRC = 'public/static/images'
const OUT = 'public/images'
const WIDTHS = [480, 800, 1200, 1600]
const photos = {
  behzad: 'DrBehzad.jpeg',
  ehsan: 'Dr.Eshan.png',
  ahmed: 'dr_ahmad.jpeg',
  ...Object.fromEntries(
    fs.readdirSync(`${SRC}/images`).filter((f) => f.endsWith('.jpeg')).map((f) => [f.replace('.jpeg', ''), `images/${f}`]),
  ),
}

const manifest = {}
for (const [name, file] of Object.entries(photos)) {
  const input = sharp(`${SRC}/${file}`).rotate()
  // The source portrait is mirrored: the name on the scrubs reads backwards
  if (name === 'behzad') input.flop()
  const { width, height } = await input.metadata()
  const widths = WIDTHS.filter((w) => w < width)
  widths.push(Math.min(width, 1600))
  for (const w of widths) await input.clone().resize(w).webp({ quality: 78 }).toFile(`${OUT}/${name}-${w}.webp`)
  manifest[name] = { width, height, widths }
}
fs.writeFileSync('src/data/imageManifest.json', JSON.stringify(manifest, null, 2) + '\n')

// Logo mark: the white shapes of logo.png, recoloured on transparency
const { data, info } = await sharp(`${SRC}/logo.png`).resize(256).greyscale().raw().toBuffer({ resolveWithObject: true })
for (const [name, rgb] of [['logo-navy', [11, 31, 58]], ['logo-ivory', [248, 245, 238]]]) {
  const px = Buffer.alloc(info.width * info.height * 4)
  for (let i = 0; i < info.width * info.height; i++) {
    px.set(rgb, i * 4)
    px[i * 4 + 3] = Math.max(0, Math.min(255, ((data[i * info.channels] - 110) / 120) * 255))
  }
  await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 90 }).toFile(`${OUT}/${name}.webp`)
}

await sharp(`${SRC}/images/surgeryroom2.jpeg`).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toFile(`${OUT}/og.jpg`)
