---
title: "What the land does to a stream: surveying water in the Kathmandu Valley"
date: 2025-02-28
period: "About my internship at S4W-Nepal, January to February 2025"
description: "What research says about land use and water quality in the valley, and what I learned collecting that kind of data."
tags: ["Water", "GIS", "Citizen science"]
keypoints:
  - "In a study of nine Kathmandu Valley watersheds, every downstream site was in the most impaired class."
  - "Built land had the strongest link with poor water quality."
  - "Low-cost bottle rain gauges read within 2.9% of the national standard gauge, and photos helped catch reading errors."
---

In January and February 2025 I was a Research Intern at Smartphones For Water Nepal (S4W-Nepal) in Lalitpur. I collected water data and surveyed streams and the land beside them. This post looks at why those two things are recorded together, and how good the data can be when many people help to collect it.

## Clean at the top, impaired at the bottom

The clearest evidence I know comes from a 2018 study of nine perennial watersheds in the valley, measured at 38 places before and during the monsoon.[^landuse]

- In six of the nine watersheds, the upstream site was close to natural.
- In all nine, the downstream site fell in the most impaired class.
- Built land had the strongest link with poor water quality.

![Two maps of the Kathmandu Valley showing its streams, 38 measurement points and the area draining to each point](/images/blog/kathmandu-valley-stream-sites.jpg "The 38 measurement sites and the land that drains to each one. Figure 2 from Davids et al. (2018), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).")

About a quarter of the valley was built land when the study was done.

{{< bars title="Land cover in the Kathmandu Valley" unit="%" max="50" source="Data: Davids et al. (2018), from a 2015 satellite image." >}}
Agriculture | 41
Natural | 33
Built | 26
{{< /bars >}}

The season matters too. Before the monsoon, streams carried on average only about 11% of their monsoon flow. With less water to dilute waste, oxygen fell below 2 mg/l in six watersheds, which is too low for most fish.

So a survey that records only the water misses half the story. The other half is on the banks and upstream.

## Can volunteers collect reliable data?

S4W-Nepal's approach depends on young researchers, citizen scientists and phones. A fair question is whether the results can be trusted. The team tested this during the 2018 monsoon, when 154 citizen scientists made 6,656 rainfall measurements with gauges made from used soft drink bottles.[^soda]

![A rain gauge made from a clear plastic bottle and a ruler, a row of gauges on a rooftop, and a phone screen for entering the reading](/images/blog/soda-bottle-rain-gauge.jpg "A bottle gauge, gauges on the S4W-Nepal roof, and the phone form used to send a reading. Figure 2 from Davids et al. (2019), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).")

Over a year, the bottle gauge read 2.9% lower than the standard gauge used by Nepal's Department of Hydrology and Meteorology. Each one cost less than one US dollar.

The equipment was not the main weakness. About 9% of the readings needed correcting, and more than half of those errors came from reading the curved water surface at the wrong level. Because each entry came with a photo, the team could find and fix them.

## What that means for a survey form

I designed and set up digital survey forms in KoboToolbox. The study's lesson applies directly: expect mistakes, and build the form so they can be caught.

- Ask for a photo with every reading
- Record location and time automatically
- Set limits on number fields, so a slipped decimal point is rejected
- Use fixed choices where possible, so answers can be compared
- Show volunteers how to read a gauge at eye level

I also helped train volunteers to collect data on their phones.

## From points to maps

In QGIS I mapped watershed conditions, land-use patterns and the distribution of water resources. In Python I cleaned, visualised and reported the data. A table can show that one site is worse than another. A map can suggest why, because it shows what lies upstream.

## References

[^landuse]: Davids, J. C. et al. (2018). [Quantifying the connections: linkages between land-use and water in the Kathmandu Valley, Nepal](https://pmc.ncbi.nlm.nih.gov/articles/PMC5913389). *Environmental Monitoring and Assessment*, 190, 304.
[^soda]: Davids, J. C. et al. (2019). [Soda Bottle Science: citizen science monsoon precipitation monitoring in Nepal](https://doi.org/10.3389/feart.2019.00046). *Frontiers in Earth Science*, 7, 46.
