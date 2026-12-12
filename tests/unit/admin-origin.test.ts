import { describe, expect, it } from 'vitest';

import { checkOrigin } from '@/lib/auth/guard';

const expected = 'https://newgalaxyfurniture.in';

function request(headers: Record<string, string>): Request {
  return new Request(`${expected}/api/admin/products`, { method: 'POST', headers });
}

describe('admin origin checks', () => {
  it('accepts a matching Origin or an absent Origin with a matching Referer', () => {
    expect(checkOrigin(request({ origin: expected }), expected)).toBe(true);
    expect(checkOrigin(request({ referer: `${expected}/admin` }), expected)).toBe(true);
  });

  it('rejects an invalid or opaque Origin even with a matching Referer', () => {
    for (const origin of ['null', 'not-a-url', '']) {
      expect(checkOrigin(request({ origin, referer: `${expected}/admin` }), expected)).toBe(false);
    }
  });

  it('rejects a cross-site Origin even with a matching Referer', () => {
    expect(
      checkOrigin(
        request({ origin: 'https://evil.example', referer: `${expected}/admin` }),
        expected,
      ),
    ).toBe(false);
  });
});
