---
title: "How much water does a canal need to carry? Lessons from Tarahara and the Terai"
date: 2024-12-31
updated: 2026-12-25
period: "About a project from my agricultural engineering degree, December 2024"
description: "Crop water needs, canal design for 1,600 hectares, and what happened to Nepal's largest irrigation scheme."
tags: ["Agriculture", "Water"]
keypoints:
  - "Crop water need is reference evapotranspiration multiplied by a crop coefficient. Irrigation covers what rain does not."
  - "Across Terai districts, rice needs about 431 to 802 mm of irrigation per season."
  - "Nepal’s Sunsari Morang main canal has lost more than half its capacity at 22 km because of silt and weeds."
---

If a canal is too small, the fields at the far end go dry. If it is too large, it costs more to build and takes up land. In this project I estimated crop water requirements and designed a canal system for a 1,600-hectare command area in Tarahara, Sunsari. This post explains the method and tests it against published figures from the Terai.

## Start with the crop

The standard approach multiplies the water a reference grass surface would lose in that weather, \(ET_0\), by a coefficient for the crop and its growth stage, \(K_c\):

$$ET_c = K_c \times ET_0$$

Rain covers part of that need. The rest has to come from irrigation:

$$Irrigation = ET_c - P_e$$

Here \(P_e\) is effective rainfall, the part that stays available to the crop. I used CLIMWAT for climate data and CROPWAT for the calculation, both from the FAO.

## What the numbers look like in the Terai

A 2025 study ran CROPWAT 8.0 for districts across the Terai.[^terai] The range for each crop shows how much the answer depends on place.

{{< bars title="Irrigation needed per season across Terai districts" unit=" mm" max="850" source="Data: Adhikari et al. (2025)." >}}
Rice | 431 | 802
Maize | 87 | 547
Wheat | 231 | 399
Potato | 220 | 475
Cauliflower | 93 | 179
{{< /bars >}}

Rice needs the most, and the highest district figure for it is almost twice the lowest. A canal designed from a national average would be wrong nearly everywhere, which is why local climate data comes first.

## From millimetres to a canal

One millimetre of water over 1,600 hectares is 16,000 cubic metres. Using the range above, a full season of rice on an area that size would need between about 6.9 and 12.8 million cubic metres. These are my own sums from the published range, not results from the Tarahara design.

The canal has to carry more than that, because some water is lost on the way.

## What happens to a canal after it is built

Tarahara is in the same district as part of the Sunsari Morang Irrigation Scheme, the largest in Nepal, designed to irrigate 68,000 hectares from the Koshi River.

![A long concrete intake with many gates beside a river, with forested hills behind](/images/blog/chatara-irrigation-headworks.jpg "The intake of the Sunsari Morang Irrigation Scheme on the Koshi River. The arrow shows the direction of flow. Cropped from Figure 6 in Kaini et al. (2024), CC BY.")

A 2024 study measured what its main canal can carry today.[^smis] Silt and weeds have reduced it well below the original design.

{{< bars title="Capacity of the Sunsari Morang main canal" unit=" m³/s" max="60" source="Data: Kaini et al. (2024). Distances are measured along the canal." >}}
Original design | 60
Up to 10.7 km | 53
At 13.8 km | 35
At 22.1 km | 27
{{< /bars >}}

At 22 km the canal can carry less than half of what it was built for. The farmers furthest from the river feel that most. The same study found enough dry-season water for about 13,000 hectares of wheat, while farmers were watering about 26,000, so each field was getting less than it needed.

## What I take from this for design

- **Slope is a balance.** Water that moves too fast wears away the bed. Water that moves too slowly drops its silt. The bed shape has to keep the flow between the two, which is why accurate land surveying matters.
- **Losses belong in the design.** The study measured an average loss of 0.86 cubic metres a day through each square metre of the main canal.
- **Maintenance is part of capacity.** A canal that can't be cleaned will not keep its design flow.
- **The dry season sets the limit.** Water in the river in February and March decides how much winter crop is possible.

## References

[^terai]: Adhikari, T. et al. (2025). [Estimation of crop water and irrigation requirement for major cereals and vegetable crops using FAO CROPWAT 8.0 model in the Terai region of Nepal](https://nepjol.info/index.php/fwr/article/view/84685). *Far Western Review*, 3(1), 287–300.
[^smis]: Kaini, S. et al. (2024). [Comprehensive assessment of climate change impacts on river water availability for irrigation, wheat crop area coverage, and irrigation canal hydraulic capacity of large-scale irrigation scheme in Nepal](https://www.mdpi.com/2073-4441/16/18/2595). *Water*, 16(18), 2595.
