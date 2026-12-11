import sharp from 'sharp';
import { cropBox } from '../identity/preview.ts';

/** A cover file cropped to a shape around its focus (a CSS `object-position`) and resized to it, as a sharp pipeline. */
export async function croppedCover(file: string, focus: string | undefined, target: { width: number; height: number }) {
	const meta = await sharp(file).metadata();
	// Phone photos are stored sideways with a note to turn them; the crop is chosen on the turned picture.
	const turned = (meta.orientation ?? 1) >= 5;
	const [w, h] = turned ? [meta.height!, meta.width!] : [meta.width!, meta.height!];
	return sharp(file).rotate().extract(cropBox(w, h, target, focus)).resize(target.width, target.height);
}
