import { Zip } from './zips/zip.entity';
import { getZipChanges } from './zip-changes';

function zip(
  zipCode: string,
  city: string,
  state = 'OH',
  latitude = 40,
  longitude = -80,
): Zip {
  return {
    zipCode,
    city,
    state,
    latitude,
    longitude,
  };
}

describe('getZipChanges', () => {
  it('reports unchanged ZIPs when data is the same', () => {
    const existing = [zip('44867', 'Republic')];
    const incoming = [zip('44867', 'Republic')];

    const result = getZipChanges(existing, incoming);

    expect(result.added).toBe(0);
    expect(result.updated).toBe(0);
    expect(result.unchanged).toBe(1);
    expect(result.changes).toHaveLength(0);
  });

  it('reports new and updated ZIPs', () => {
    const existing = [
      zip('44867', 'Republic'),
      zip('44104', 'Cleveland'),
    ];

    const incoming = [
      zip('44867', 'Republic Updated'),
      zip('44104', 'Cleveland'),
      zip('48188', 'Canton', 'MI'),
    ];

    const result = getZipChanges(existing, incoming);

    expect(result.added).toBe(1);
    expect(result.updated).toBe(1);
    expect(result.unchanged).toBe(1);
    expect(result.changes).toHaveLength(2);
  });
});