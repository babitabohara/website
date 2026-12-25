---
title: "What I learned surveying streams in the Kathmandu Valley"
date: 2026-12-25T21:30:00+05:45
description: "From stream banks to maps and Python: my internship with Smartphones For Water Nepal."
tags: ["Water", "GIS", "Citizen science"]
---

In January and February 2025 I was a Research Intern at Smartphones For Water Nepal (S4W-Nepal) in Lalitpur. S4W-Nepal works with young researchers, citizen scientists and mobile phones to [fill gaps in water data](https://repository.tudelft.nl/record/uuid:9d6f4c39-2439-46cc-bf1a-ba42674bd101). It was my introduction to how environmental data is made, from the stream bank to the final map.

## In the field

I collected water data and surveyed streams and the land around them in the Kathmandu Valley.

The land matters as much as the water. A stream passing through forest, farmland and then dense housing changes along the way. [Research in the valley](https://pmc.ncbi.nlm.nih.gov/articles/PMC5913389) has linked land use to water quality, which is why a survey records what is beside the stream as well as what is in it.

## Better forms, better data

I designed and set up digital survey forms in KoboToolbox. A form looks like a small thing, but it decides the quality of everything after it. A few habits help:

- Use fixed choices where possible, so answers can be compared
- Set limits on number fields, so a slipped decimal point is caught on the spot
- Record location and time automatically
- Ask for a photo, which can settle doubts later
- Test the form outdoors before relying on it

## From points to maps

Back at the desk I used QGIS to map watershed conditions, land-use patterns and the distribution of water resources. A table of readings can tell you that one site is worse than another. A map can suggest why, because you see what lies upstream.

I used Python to clean, visualise and report the data. Cleaning took patience: checking units, spotting duplicates and deciding what to do about missing values.

## Training volunteers

I also helped train volunteers to collect environmental data on their phones. Good training explains why a step matters, so that people take the same care when nobody is watching.

That lesson stayed with me. A few months later I was working with [citizen scientists measuring rainfall in Bedkot](/blog/flood-early-warning-bedkot/), where local readings support flood early warning.
