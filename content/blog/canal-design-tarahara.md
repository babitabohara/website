---
title: "From crop water needs to canal design in Tarahara"
date: 2026-12-25T21:40:00+05:45
description: "How weather data, crops and land surveying lead to a canal design for a 1,600-hectare command area."
tags: ["Agriculture", "Water"]
---

How big should an irrigation canal be? If it is too small, the fields at the far end go dry. If it is too large, it costs more to build and takes up land. In this project I estimated crop water requirements and designed a canal system for a 1,600-hectare command area in Tarahara, Sunsari.

## Start with the crop

The first question is how much water the crops use. The standard approach is:

$$ET_c = K_c \times ET_0$$

- \(ET_0\) is reference evapotranspiration: the water a standard grass surface would lose in that weather
- \(K_c\) is the crop coefficient, which changes with the crop and its growth stage
- \(ET_c\) is the water the crop needs

I used two tools from the FAO. **CLIMWAT** provides climate data from weather stations. **CROPWAT** combines climate, crop and soil information to estimate crop water and irrigation requirements.

## Subtract the rain

Rain supplies part of the need, though not all of it is useful. Some runs off and some drains below the roots. What stays available to the crop is called effective rainfall, \(P_e\). For most crops, irrigation covers the gap:

$$Irrigation = ET_c - P_e$$

Flooded rice needs more, because water is also used to prepare the land and is lost through the soil.

## Turn millimetres into flow

A depth of water over a field has to become a flow in a canal. One millimetre of water over 1,600 hectares is 16,000 cubic metres. Delivered over 24 hours, that is about 0.19 cubic metres per second.

This example shows how the numbers grow. The 5 mm need and 50% efficiency are round figures for illustration, not results from the study.

| Step | Value |
|---|---|
| Net need | 5 mm per day |
| Volume over 1,600 ha | 80,000 m³ per day |
| Continuous flow at the field | about 0.93 m³/s |
| Flow at the canal head, at 50% efficiency | about 1.85 m³/s |

Efficiency makes a big difference. Water lost through seepage, evaporation and poor distribution still has to be carried by the canal.

## Then look at the land

Water flows downhill, so the design depends on accurate levels. Land surveying shows where a canal can run and what slope is available.

Slope is a balance. If water moves too fast, it wears away the bed and banks. If it moves too slowly, silt settles and the canal fills up. The size and shape of the canal bed have to carry the flow at a speed that avoids both.

## Why it still matters to me

This project joined up weather, soil, crops, surveying and hydraulics in one design. The same thinking helps in climate work. If rainfall becomes less predictable, the gap between what crops need and what falls from the sky becomes harder to plan for, and well-designed irrigation matters more.
