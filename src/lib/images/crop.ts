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

/** The size of a picture as it will be shown (turned the right way up). */
export async function pictureSize(file: string): Promise<{ width: number; height: number }> {
	const meta = await sharp(file).metadata();
	const turned = (meta.orientation ?? 1) >= 5;
	return turned ? { width: meta.height!, height: meta.width! } : { width: meta.width!, height: meta.height! };
}
