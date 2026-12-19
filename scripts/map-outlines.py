"""Generate C4P's compact SVG paths from Natural Earth 1:50m country polygons."""

import json
import sys


def outline(ring):
    # Quantize to tenths of a degree, invert latitude and drop collinear points.
    points = []
    for lon, lat in ring:
        x, y = round(lon * 10), round(-lat * 10)
        if points and points[-1] == (x, y):
            continue
        if len(points) > 1:
            a, b = points[-2]
            c, d = points[-1]
            if (c - a) * (y - d) == (d - b) * (x - c):
                points.pop()
        points.append((x, y))
    if len(points) < 4:
        return ""
    # GeoJSON repeats the initial point. SVG closes the path with z.
    deltas = (f"{x-a} {y-b}" for (a, b), (x, y) in zip(points, points[1:-1]))
    return "M%d %d" % points[0] + "l" + " ".join(deltas) + "z"


countries = {}
for feature in json.load(sys.stdin)["features"]:
    name = feature["properties"]["ADMIN"]
    if name == "Antarctica":
        continue
    if name == "United States of America":
        name = "United States"
    geometry = feature["geometry"]
    polygons = geometry["coordinates"]
    if geometry["type"] == "Polygon":
        polygons = [polygons]
    path = ""
    for polygon in polygons:
        ring = polygon[0]
        if len(polygons) > 1:
            longitudes = [x for x, _ in ring]
            if max(longitudes) - min(longitudes) < 0.24:
                continue
        path += outline(ring)
    if path:
        countries[name] = path

assert countries.get("Singapore") and countries.get("United States")
json.dump(countries, sys.stdout, indent=2, sort_keys=True)
