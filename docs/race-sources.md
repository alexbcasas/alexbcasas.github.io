# Personal race results

Checked against the supplied links and the official result providers on 2 December 2026. Entries were matched to Alejandro Bean Casas; HYROX lists the athlete as Bean, Alejandro.

| Event | Published result used | Source |
| --- | --- | --- |
| Valencia Marathon | Upcoming, 6 Dec 2026 | Date verified in the [official regulations](https://www.valenciaciudaddelrunning.com/maraton/reglamento-maraton-valencia/). No finish time or registration claim added. |
| HYROX Barcelona 2026 | Overall time 1:18:48 | [Official HYROX athlete result](https://results.hyrox.com/season-8/?content=detail&event=H_LR3MS4JI160B&idp=LR3MS4JI502D8F), bib 102047, HYROX Friday. |
| Barcelona Half Marathon 2026 | Chip time 1:40:57 | [Official Sportmaniacs athlete result](https://sportmaniacs.com/es/races/hyundai-mitja-marato-barcelona-2026-by-brooks/6991b894-62c8-476a-999a-4ee1ac1f2dba/rankings#/ranking/69663e38-2368-447c-b57d-4cfbac1f2038/Mitja/participant/19489), bib 19489. Gun time is 1:41:26. |
| Seville Half Marathon 2026 | Chip time 1:42:19 | [Official Sportmaniacs classification](https://sportmaniacs.com/es/races/medio-maratn-de-sevilla-2026/697614b3-f87c-4309-9cae-bb59ac1f2621/results#rankings), bib 7908. Gun time is 1:45:00. |
| Behobia-San Sebastián 2021 | Published finish time 1:32:01 | [Official classification supplied by Alex](https://clasificacion.behobia-sansebastian.com/oficial.php?lang=es&accion=buscar&tipo=1&ano=&categoria=SENIOR+M&sexo=&nombre=&apellido=&localidad=&dorsal=&paginacion=34080&siguiente=1), bib 30293. |

Barcelona’s participant detail was read in the public Sportmaniacs browser widget. Seville’s full public ranking response at `/es/races/rankings/697614b3-f87c-4309-9cae-bb59ac1f2621` contains the exact name and chip/gun times above. The governing-body PDF only includes the first 2,000 finishers, so it was not used to infer this result. No complete participant dataset is stored in this repository.

## Company logos

- Parity: [official light logo](https://www.parity.io/img/logos/parity_logo_light.svg), referenced by the footer of parity.io. The standalone mark uses the symbol path from that SVG; the full source SVG is retained.
- GIRT Mobile: [official logo asset](https://www.girtmobile.com/wp-content/uploads/2018/08/cropped-GIRT_logo_512-square.png), found in GIRT’s public WordPress media library. Hugo crops its transparent square canvas and produces a small optimized image for the work row.

## Interactive city map

The landing page uses its own self-contained map, inspired by PamPam's city/spot interaction. It does not create an account or embed a PamPam service. PamPam's [pricing page](https://www.pampam.city/pricing) places general website embeds on its Business tier (checked 2 December 2026).

Geography: [Natural Earth 1:50m country outlines](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson), projected to a local SVG. City coordinates: [Natural Earth populated places](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_populated_places_simple.geojson). Both datasets are [public domain](https://www.naturalearthdata.com/about/terms-of-use/). The map is 25KB and makes no external tile, font or geolocation requests.

| Marker | Longitude | Latitude |
| --- | --- | --- |
| Barcelona | 2.181424 | 41.385245 |
| Valencia | -0.401958 | 39.486963 |
| Seville | -5.980007 | 37.405015 |
| San Sebastián | -1.979993 | 43.320391 |

Markers show approximate city locations, not start lines, HYROX venues or race routes. Behobia's finish city is San Sebastián. There are no invented courses or GPX tracks. Barcelona groups the two supplied events; Valencia still has no finish time. Original result links and the distinctions between chip, overall and published finish time are retained.

## Marrakech addition

Added the **Marrakech Half Marathon 2025** from the [supplied official Racetimer Morocco result](https://results.racetimermorocco.com/event/1024/participants/157937). Matched Alejandro Bean Casas, bib 7162, men's 21km. The official participant API reports `net_time: 1:48:27` and `gun_time: 1:54:40`; the website uses the **net time 1:48:27**, explicitly labelled Net time. The event API gives 26 January 2025. No ranking or pace was needed for the landing page.

The local map now includes Spain and Morocco. Marrakech's approximate city coordinates (longitude -8.001933, latitude 31.631939) come from the same Natural Earth populated-places dataset, where the city is named Marrakesh. The displayed city is Marrakech, matching the event. The marker is not a course or start line.

The expanded Mercator basemap is reproducible with `python3 scripts/build-race-map.py /path/to/ne_50m_admin_0_countries.geojson`. It uses a 1000×1000 viewBox, western longitude -13°, eastern longitude 6° and northern latitude 45°. This command makes no network requests and recalculates marker percentages from the saved coordinates. Its output is `static/images/race-map-spain-morocco.svg`.
