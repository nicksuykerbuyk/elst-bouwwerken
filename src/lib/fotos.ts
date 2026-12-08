/** Werffoto's van Elst Bouwwerken, met een beschrijvende alt-tekst. */
import type { ImageMetadata } from 'astro';
import betonblokken from '../assets/foto/betonblokken-en-mortel.webp';
import betonmolen from '../assets/foto/betonmolen-mortel.webp';
import wapeningWelfsels from '../assets/foto/betonwapening-welfsels.webp';
import wapeningWerf from '../assets/foto/betonwapening-werf.webp';
import bouwkraan from '../assets/foto/bouwkraan.webp';
import bouwterrein from '../assets/foto/bouwterrein-uitzetten.webp';
import funderingsplaat from '../assets/foto/funderingsplaat-leidingen.webp';
import gevelDonker from '../assets/foto/gevel-donkere-gevelsteen.webp';
import gevelRood from '../assets/foto/gevel-rode-gevelsteen.webp';
import metselen from '../assets/foto/metselen-funderingsblokken.webp';
import aftekenen from '../assets/foto/snelbouwsteen-aftekenen.webp';
import meten from '../assets/foto/snelbouwsteen-meten.webp';
import welfselStelling from '../assets/foto/welfsel-aan-kraan-stelling.webp';
import welfselKraan from '../assets/foto/welfsel-aan-kraan.webp';
import welfselMetselwerk from '../assets/foto/welfsel-boven-metselwerk.webp';
import welfselStaal from '../assets/foto/welfsel-op-staalprofiel.webp';
import welfselPlaatsen from '../assets/foto/welfsel-plaatsen.webp';

export type Foto = { src: ImageMetadata; alt: string };

export const fotos = {
  betonblokken: { src: betonblokken, alt: 'Betonblokken en een kuip mortel op de werf' },
  betonmolen: { src: betonmolen, alt: 'Mortel wordt uit de betonmolen geschept' },
  wapeningWelfsels: { src: wapeningWelfsels, alt: 'Betonwapening op welfsels, klaar voor de druklaag' },
  wapeningWerf: { src: wapeningWerf, alt: 'Betonwapening op de welfsels van een ruwbouw' },
  bouwkraan: { src: bouwkraan, alt: 'Bouwkraan boven een werf tegen een blauwe lucht' },
  bouwterrein: { src: bouwterrein, alt: 'Bouwterrein met uitzetting en betonblokken' },
  funderingsplaat: { src: funderingsplaat, alt: 'Funderingsplaat met leidingen voor de nutsvoorzieningen' },
  gevelDonker: { src: gevelDonker, alt: 'Gevel in donkere gevelsteen' },
  gevelRood: { src: gevelRood, alt: 'Gemetselde hoek in rode gevelsteen' },
  metselen: { src: metselen, alt: 'Metser plaatst blokken op de fundering' },
  aftekenen: { src: aftekenen, alt: 'Snelbouwsteen wordt afgetekend voor het zagen' },
  meten: { src: meten, alt: 'Snelbouwsteen wordt opgemeten met een plooimeter' },
  welfselStelling: { src: welfselStelling, alt: 'Welfsel hangt aan de kraan naast de stelling' },
  welfselKraan: { src: welfselKraan, alt: 'Welfsel aan de kraan tegen een blauwe lucht' },
  welfselMetselwerk: { src: welfselMetselwerk, alt: 'Welfsel wordt boven het metselwerk binnengedraaid' },
  welfselStaal: { src: welfselStaal, alt: 'Welfsel op een stalen profiel boven het metselwerk' },
  welfselPlaatsen: { src: welfselPlaatsen, alt: 'Welfsel wordt geplaatst op een ruwbouw met stutten' },
} satisfies Record<string, Foto>;
