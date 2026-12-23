import fs from 'node:fs';
import path from 'node:path';
import nextConfig from '../../next.config.mjs';
import { describe, expect, it } from 'vitest';

// Linkovi ka ovim PDF-ovima se daju van sajta: ruta mora da ostane, a sajt i pretraživači ne smeju da ih prikažu.
describe('Direct-link documents contract', () => {
  const source = '/tehnicki-listovi/:fajl';

  it('serves the documents from storage with noindex', async () => {
    expect(await nextConfig.rewrites!()).toContainEqual({
      source,
      destination:
        'https://nnjmrfwepylrheykalik.supabase.co/storage/v1/object/public/product-documents/tehnicki-listovi/:fajl',
    });
    expect(await nextConfig.headers!()).toContainEqual({
      source,
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    });
  });

  it('is never mentioned in site code, including the sitemap', () => {
    const mentions = ['app', 'components', 'lib'].flatMap((dir) =>
      fs
        .readdirSync(dir, { recursive: true, encoding: 'utf8' })
        .map((file) => path.join(dir, file))
        .filter((file) => /\.(tsx?|json)$/.test(file) && fs.readFileSync(file, 'utf8').includes('tehnicki-listovi')),
    );
    expect(mentions).toEqual([]);
  });
});
