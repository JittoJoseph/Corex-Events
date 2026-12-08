import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId, dataset });

export const urlFor = (source: SanityImageSource) => builder.image(source).auto("format");

/** Image URL for a given width, cropped to the editor's hotspot when an aspect ratio is given. */
export function imageUrl(source: SanityImageSource | undefined | null, width: number, aspect?: number) {
  if (!source) return null;
  let img = urlFor(source).width(width).quality(80);
  if (aspect) img = img.height(Math.round(width / aspect)).fit("crop");
  return img.url();
}
