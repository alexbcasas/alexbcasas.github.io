#!/usr/bin/env python3
"""Rebuild the local map from Natural Earth's public-domain country GeoJSON.

Usage: python3 scripts/build-race-map.py /path/to/ne_50m_admin_0_countries.geojson
City coordinates live in data/race_locations.json. No network request is made.
"""
import argparse
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WIDTH = HEIGHT = 1000
WEST, EAST, NORTH = -13, 6, 45
SCALE = WIDTH / (EAST - WEST)


def mercator(latitude):
    return math.log(math.tan(math.pi / 4 + math.radians(latitude) / 2))


def project(longitude, latitude):
    return ((longitude - WEST) * SCALE,
            (mercator(NORTH) - mercator(latitude)) * 180 / math.pi * SCALE)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('countries', type=Path)
    args = parser.parse_args()
    geography = json.loads(args.countries.read_text())
    paths = []
    for feature in geography['features']:
        name = feature['properties']['ADMIN']
        if name not in {'Spain', 'Portugal', 'France', 'Andorra', 'Morocco', 'Algeria'}:
            continue
        geometry = feature['geometry']
        polygons = geometry['coordinates'] if geometry['type'] == 'MultiPolygon' else [geometry['coordinates']]
        for polygon in polygons:
            shell = polygon[0]
            if (max(p[0] for p in shell) < WEST or min(p[0] for p in shell) > EAST
                    or max(p[1] for p in shell) < 30 or min(p[1] for p in shell) > NORTH):
                continue
            path = ''
            for ring in polygon:
                path += 'M' + 'L'.join(f'{x:.1f},{y:.1f}' for x, y in (project(*p[:2]) for p in ring)) + 'Z'
            style = 'race-land' if name in {'Spain', 'Morocco'} else 'land'
            paths.append(f'<path class="{style}" d="{path}"/>')
    labels = [('Spain', -4, 40.5), ('Portugal', -8.5, 39.7), ('France', 2, 44.3), ('Morocco', -5, 33.6)]
    text = ''.join(f'<text x="{project(lon, lat)[0]:.1f}" y="{project(lon, lat)[1]:.1f}">{name}</text>'
                   for name, lon, lat in labels)
    svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">'
           '<style>.land{fill:#e2dece;stroke:#bdb9a8;stroke-width:1.5}.race-land{fill:#faf6e9;stroke:#b6b09b;stroke-width:1.5}'
           'text{fill:#7d7a69;font:22px sans-serif;text-anchor:middle;letter-spacing:1px}</style>'
           '<rect width="1000" height="1000" fill="#dbe6e5"/>' + ''.join(paths) + text
           + '<text x="860" y="520" style="font:italic 20px Georgia,serif;fill:#6c8382">Mediterranean Sea</text></svg>')
    (ROOT / 'static/images/race-map-spain-morocco.svg').write_text(svg)
    locations_path = ROOT / 'data/race_locations.json'
    locations = json.loads(locations_path.read_text())
    for city in locations:
        x, y = project(city['longitude'], city['latitude'])
        city.update(x=round(x / WIDTH * 100, 3), y=round(y / HEIGHT * 100, 3))
    locations_path.write_text(json.dumps(locations, ensure_ascii=False, indent=2) + '\n')
    print(f'Map: {len(svg.encode())} bytes; {len(locations)} city markers.')


if __name__ == '__main__':
    main()
