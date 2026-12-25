---
title: "Mapping Nepal's crops from space: what radar, optical images and seven models can tell us"
date: 2025-12-30
period: "About a project from my agricultural engineering degree, 2021 to 2025"
description: "How I approached crop classification with Sentinel-1 and Sentinel-2, and how it compares with published studies."
tags: ["GIS", "Remote sensing", "Machine learning", "Agriculture"]
---

Which crops are growing, and where? The answer helps with irrigation planning, food supply estimates and damage assessment after a flood. In this project I classified and mapped crop types using satellite images and compared seven machine learning models. Here is the approach, next to what other studies have found.

## Two satellites, two kinds of information

**Sentinel-2** records visible and infrared light at up to 10 metres. Healthy plants reflect near-infrared light and absorb red light, which gives the best-known vegetation index:

$$NDVI = \frac{NIR - Red}{NIR + Red}$$

**Sentinel-1** carries radar. It sends its own signal and measures what comes back, which depends on plant structure and moisture. Radar works through cloud and at night. That matters in Nepal, where the main growing season is also the monsoon.

## Does adding radar help?

It seems obvious that two sensors beat one, but the evidence is more careful. A study of 18 crop types in Ethiopia tested 33 random forest models with different inputs. Accuracy was highest when Sentinel-2's spectral bands were included, and adding Sentinel-1 improved it only slightly.[^ethiopia]

Radar may still earn its place where cloud hides the optical images for weeks at a time. The right question is how much it adds for a given place and season, and that has to be tested.

## A test close to home

A 2025 study mapped wheat across six municipalities in Kailali and Bardiya, in Nepal's western Terai, using Sentinel-2 images from one winter season. It compared Random Forest with a Support Vector Machine (SVM).[^wheat]

{{< bars title="Accuracy of wheat mapping in Kailali and Bardiya" unit="%" max="100" source="Data: Bade et al. (2025). Validation uses places the model was not trained on." >}}
Random Forest, training | 99
Random Forest, validation | 86
SVM, training | 90
SVM, validation | 72.8
{{< /bars >}}

Two things stand out. Random Forest did better here, and both models dropped sharply on places they had not seen. A 99% training score says little about how good the map is.

The choice of model also changes the answer. Random Forest mapped 254 km² of wheat, and SVM mapped 298 km². Anyone planning grain supply from those two maps would reach different conclusions.

The ranking is not fixed, either. A study in the Indian Himalaya found the two models similar in accuracy, and chose Random Forest mainly because it ran much faster.[^himalaya]

## The seven models I compared

I processed the images in Google Earth Engine, extracted spectral and radar features, and compared the accuracy of these classifiers:

| Model | The idea in one line |
|---|---|
| CART | A single decision tree that splits the data step by step |
| Random Forest | Many trees that vote on the answer |
| Gradient Boosting | Trees built in turn, each correcting the last |
| SVM | Finds the boundary with the widest gap between classes |
| KELM | A fast, kernel-based relative of a neural network |
| ANN | A neural network that learns layered patterns |
| MLC | A classical method that picks the statistically most likely class |

## Reading any crop map

These are the questions I would ask of any crop map, including my own:

1. Is the accuracy measured on places the model never saw?
2. How well does it do for each crop, and not only overall?
3. How many field points were used, and who collected them?
4. Would a different model give a very different area?

## References

[^ethiopia]: Eisfelder, C. et al. (2024). [Cropland and crop type classification with Sentinel-1 and Sentinel-2 time series using Google Earth Engine for agricultural monitoring in Ethiopia](https://doi.org/10.3390/rs16050866). *Remote Sensing*, 16(5), 866.
[^wheat]: Bade, B. et al. (2025). [Temporal Sentinel-2 imagery for wheat mapping and monitoring](https://isprs-annals.copernicus.org/articles/X-G-2025/143/2025/isprs-annals-X-G-2025-143-2025.pdf). *ISPRS Annals*, X-G-2025, 143.
[^himalaya]: [Using machine learning to generate an open-access cropland map from satellite images time series in the Indian Himalayan Region](https://arxiv.org/pdf/2203.14673) (2022). arXiv:2203.14673.
