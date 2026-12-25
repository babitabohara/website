---
title: "Mapping crops from space with Sentinel-1 and Sentinel-2"
date: 2026-12-25T21:45:00+05:45
description: "Why I combined radar and optical satellite images, and compared seven machine learning models, to map crop types."
tags: ["GIS", "Remote sensing", "Machine learning", "Agriculture"]
---

Which crops are growing, and where? The answer helps with irrigation planning, food supply estimates and damage assessment after a flood. Collecting it field by field is slow, so in this project I used satellite images and machine learning to classify and map crop types.

## Two satellites, two kinds of information

**Sentinel-2** takes optical images. It records visible and infrared light, with a resolution of up to 10 metres. Healthy plants reflect a lot of near-infrared light and absorb red light, which is the idea behind the best-known vegetation index:

$$NDVI = \frac{NIR - Red}{NIR + Red}$$

**Sentinel-1** carries radar. It sends out its own signal and measures what comes back, which depends on things like plant structure and moisture.

Optical images are rich in detail, but clouds block them. In Nepal the main growing season is also the monsoon, so that is a real limit. Radar works through cloud and at night. Using both gives a model more to learn from.

## From images to a map

I processed the images in Google Earth Engine, which runs the analysis on Google's servers, so there was no need to download large files. The workflow has four main steps:

1. Collect the images for the area and season, and prepare them
2. Extract features, such as spectral bands, vegetation indices and radar values
3. Train a model on places where the crop is already known
4. Apply it to the whole area, then check it against known places it has not seen

This short example shows the idea in Python. It is simplified, and is not the project code.

```python
s2 = (ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
      .filterBounds(area)
      .filterDate(start, end)
      .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 20))
      .median())

ndvi = s2.normalizedDifference(["B8", "B4"]).rename("NDVI")
```

## Comparing seven models

I compared the accuracy of seven classifiers:

| Model | The idea in one line |
|---|---|
| CART | A single decision tree that splits the data step by step |
| Random Forest | Many trees that vote on the answer |
| Gradient Boosting | Trees built in turn, each correcting the last |
| SVM | Finds the boundary with the widest gap between classes |
| KELM | A fast, kernel-based relative of a neural network |
| ANN | A neural network that learns layered patterns |
| MLC | A classical method that picks the statistically most likely class |

Comparing models on the same data matters because no single one is best everywhere. The result depends on the crops, the season, the features and the quality of the field data.

## Reading accuracy carefully

One overall accuracy figure can hide a lot. If most of an area is one crop, a model can score well by getting that crop right and missing the rest. It helps to look at each crop separately, and ask two questions: how much of the real crop did the map find, and how much of what it labelled as that crop was correct?

Field data is just as important. A model can only learn the difference between two crops if the examples it is given are right.
