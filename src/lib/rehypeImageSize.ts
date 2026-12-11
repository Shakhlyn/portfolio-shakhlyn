import { existsSync } from 'node:fs';
import path from 'node:path';
import type { Element, Root } from 'hast';
import sharp from 'sharp';
import type { Plugin } from 'unified';
import { visit } from 'unist-util-visit';

interface RehypeImageSizeOptions {
  /** Absolute path of the folder root-relative image paths resolve against. */
  publicDir: string;
}

/**
 * Gives every image in a post its real `width` and `height`, plus
 * `loading="lazy"` and `decoding="async"` (docs/tickets/E14-tickets.md
 * decision 9).
 *
 * A Markdown image has no dimensions, so without this every screenshot in a
 * post shifts the text below it as it loads — CLS the performance budget does
 * not allow. Sizes are read from the file at build time with `sharp`, which
 * `yarn images` already depends on.
 *
 * A root-relative image that does not exist fails the build: a broken image in
 * a published post is a defect, and this is the last place to catch it.
 * External images are left their own size, but still load lazily.
 */
export const rehypeImageSize: Plugin<[RehypeImageSizeOptions], Root> =
  ({ publicDir }) =>
  async (tree, vfile) => {
    // The post's path, set by the caller on the vfile; named in errors.
    const file = vfile.path || 'a post';
    const images: Element[] = [];

    visit(tree, 'element', (node: Element) => {
      if (node.tagName === 'img') images.push(node);
    });

    await Promise.all(
      images.map(async (image) => {
        image.properties.loading = 'lazy';
        image.properties.decoding = 'async';

        const src = image.properties.src;
        if (typeof src !== 'string' || !src.startsWith('/')) return;

        const filePath = path.join(publicDir, decodeURIComponent(src));
        if (!existsSync(filePath)) {
          throw new Error(`${file}: image "${src}" does not exist under public/`);
        }

        const { width, height } = await sharp(filePath).metadata();
        if (width && height) {
          image.properties.width = width;
          image.properties.height = height;
        }
      }),
    );
  };
