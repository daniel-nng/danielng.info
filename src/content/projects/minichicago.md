---
title: "Mini Chicago: The City in Voxels"
date: 2026-12-22
image: /images/minichicago.jpg
imageAlt: Voxel model of downtown Chicago with Willis Tower and the lakefront
devOnly: true
---
**Who Was It For?** A personal project.

**What Was It?** The whole city of Chicago as a voxel miniature you can fly around in your browser, built entirely from open data: building footprints and roads from OpenStreetMap, and heights from USGS lidar.

**What Did I Do?**

- Baked the city into 192 tiles from OpenStreetMap and USGS 3DEP lidar, streamed in as you fly.
- Built the renderer in three.js, with sun shadows, a day and night cycle, lit windows at night and reflections on the lake and river.
- Hand-built landmarks: Soldier Field, the White Sox ballpark, Wrigley Field and the Centennial Wheel on Navy Pier.
- Animated CTA buses and trains from the GTFS schedule, boats on the river and lake, and car traffic that follows lanes and stops at signals.

**Can I See It?** Yes, fly around it [here](https://dev.danielng.info/minichicago/). Map data © OpenStreetMap contributors; heights from USGS 3DEP lidar.
