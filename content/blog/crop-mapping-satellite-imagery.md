---
title: "Mapping crops in Inaruwa from space: what our thesis found"
date: 2025-05-31
period: "About my final-year team thesis at Purwanchal Campus, May 2025"
description: "We combined radar and optical satellite images with field visits, and tested three machine learning models on wheat, maize, banana and bare land."
tags: ["GIS", "Remote sensing", "Machine learning", "Agriculture"]
keypoints:
  - "Our 2025 thesis mapped wheat, maize, banana and bare land in Inaruwa, Nepal, from Sentinel-1 and Sentinel-2 images and 173 field samples."
  - "CART reached 76.6% overall accuracy, Random Forest 76.3% and Support Vector Machine 57.2%."
  - "Banana was easiest to identify. Bare land was the weakest class."
---

Which crops are growing, and where? In Nepal that is still mostly answered by visiting fields. For our final-year thesis, five of us tested whether free satellite images could answer it for a whole municipality.[^thesis]

Two of our three models were right about 76% of the time. Where they went wrong turned out to be as useful as where they were right.

## Where we worked

Inaruwa is the headquarters of Sunsari District, in the flat eastern Terai. It covers 77.69 square kilometres. We studied January to May 2025, when wheat and spring maize are the main crops. Banana grows all year in a few places, and some land lies empty.

![Three maps showing the wards of Inaruwa, its place in Sunsari District, and Sunsari's place in Nepal](/images/blog/inaruwa-study-area.jpg "The study area. Map from our thesis, base map © OpenStreetMap contributors.")

## Starting on the ground

A model can only learn from places where the crop is known. We visited fields and drew the outline of each one in the SW Maps app, noting the crop, its growth stage and the field's condition. That gave us 173 samples, all from fields bigger than about 20 by 20 metres. We used 70% to train the models and 30% to test them.

![Satellite view of Inaruwa with small coloured outlines marking surveyed fields of banana, bare land, maize and wheat](/images/blog/inaruwa-field-data.jpg "The fields we surveyed. Map from our thesis.")

## Two kinds of satellite

**Sentinel-1** uses radar, which works through cloud and at night. We used 22 images. Its signal responds to the structure of a crop and the moisture around it.

**Sentinel-2** takes optical images. From these we calculated three indices that respond to greenness and water. The best known is NDVI:

$$NDVI = \frac{NIR - Red}{NIR + Red}$$

Radar showed why banana is easy to spot. Its dense, permanent canopy reflects a strong signal all season, while wheat, maize and bare land stay lower and closer together until May.

![Line chart of radar signal from January to May 2025, with banana well above bare land, maize and wheat](/images/blog/crop-radar-profile.jpg "Average radar signal (VV) for each class. Chart from our thesis.")

## Testing three models

We ran everything in Google Earth Engine, using a 2020 land cover map from ICIMOD to leave out towns, forest and water.

{{< bars title="Overall accuracy of each model" unit="%" max="100" source="Data: our thesis, 2025." >}}
CART (one decision tree) | 76.6
Random Forest (many trees) | 76.3
Support Vector Machine | 57.2
{{< /bars >}}

The gap between the first two is too small to call a winner. The Support Vector Machine was clearly behind.

## Where the map can be trusted

One overall figure hides a lot. This table asks a more practical question: when the map says a pixel is a certain class, how often is it right?

| Class | Random Forest | CART | Support Vector Machine |
|---|---|---|---|
| Banana | 100% | 100% | 85.7% |
| Maize | 81.9% | 82.6% | 73.5% |
| Wheat | 81.7% | 80.3% | 50.5% |
| Bare land | 65.0% | 66.1% | 55.6% |

Bare land was the weak point. About a third of what the best models called bare was really something else. Wheat had the opposite problem: when the map said wheat it was usually right, but Random Forest found only 67.5% of the real wheat.

## Which data helped most?

The two best models gave different answers. Random Forest ranked the optical indices first, with NDVI at the top, but its scores for all six inputs were close together. CART relied most on one radar measure, VH.

Other studies also find that the answer depends on the place and the model. Research in Ethiopia found that adding radar to optical data improved accuracy only slightly.[^ethiopia] A study in Morocco found that combining them helped significantly, and reached 89%.[^morocco]

## The finished map

![Land cover map of Inaruwa with maize in blue, wheat in purple, bare land in orange, banana in yellow and built-up areas in red](/images/blog/inaruwa-crop-map.jpg "Our final map, which joins the crop classes to the existing land cover. Map from our thesis.")

{{< bars title="Share of Inaruwa by land cover, early 2025" unit="%" max="30" source="Data: our thesis, 2025. Water and shrub, both under 0.1%, are left out." >}}
Maize | 26.6
Wheat | 24.1
Bare land | 22.9
Built-up | 22.4
Forest | 2.0
Banana | 1.9
{{< /bars >}}

Because the map is about 76% accurate, these shares are estimates and not a crop census.

## What I would do next

- **Cover more than one season.** Our results describe one spring in one municipality, and the models may not work as well elsewhere.
- **Collect more field data for bare land and wheat,** where the errors were.
- **Use a newer land cover map.** Ours was from 2020, so it may miss newer buildings.
- **Try other models.** We recommended ones that follow a crop through time. Researchers comparing four models on the same two satellites got their best result, 96.8%, from a kernel extreme learning machine.[^japan]

## The team

This was joint work by Arbind Singh Kushwaha, Bishwas Dhungana, Dharma Salami Magar, Umesh Rana Magar and me, supervised by Assoc. Prof. Jawed Alam.

## References

[^thesis]: Kushwaha, A. S., Bohara, B., Dhungana, B., Magar, D. S. and Magar, U. R. (2025). *Crop type classification using satellite imagery and accuracy assessment of machine learning models*. Bachelor's thesis, Department of Agricultural Engineering, Purwanchal Campus, Institute of Engineering, Tribhuvan University, Dharan.
[^ethiopia]: Eisfelder, C. et al. (2024). [Cropland and crop type classification with Sentinel-1 and Sentinel-2 time series using Google Earth Engine for agricultural monitoring in Ethiopia](https://doi.org/10.3390/rs16050866). *Remote Sensing*, 16(5), 866.
[^morocco]: Moumni, A. and Lahrouni, A. (2021). [Machine learning-based classification for crop-type mapping using the fusion of high-resolution satellite imagery in a semiarid area](https://doi.org/10.1155/2021/8810279). *Scientifica*, 2021.
[^japan]: Sonobe, R. et al. (2017). [Assessing the suitability of data from Sentinel-1A and 2A for crop classification](https://doi.org/10.1080/15481603.2017.1351149). *GIScience and Remote Sensing*, 54, 918–938.
