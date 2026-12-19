---
title: "Predictive Delivery Routing with TensorFlow"
excerpt: "How I approached fleet logistics optimization using machine learning models trained on historical route data."
date: "2026-02-03"
tag: "AI & ML"
---

It is tempting to ask a neural network for the best route directly. A more dependable approach is to split the problem in two: let a model predict how long each leg will take, and let a solver decide the order of the stops.

## Prediction and optimization are different problems

Travel time is uncertain and depends on patterns in past data, which is what machine learning is good at. Choosing a stop order under constraints such as vehicle capacity and delivery windows is combinatorial, and tools like [OR-Tools](https://developers.google.com/optimization) already handle it well.

Keeping them apart also makes debugging easier. When a route looks wrong, you can check whether the estimate was bad or the constraints were.

## Features that carry the signal

- Distance and the road types along the leg
- Hour of day and day of week
- Origin and destination zones
- Recent delays in the same area

Hour of day needs care. As a plain number, 23:00 and 00:00 look far apart, so encode it as a cycle:

```python
import numpy as np

hour_sin = np.sin(2 * np.pi * hour / 24)
hour_cos = np.cos(2 * np.pi * hour / 24)
```

## A deliberately small model

For tabular data like this, a small dense network is a sensible start:

```python
import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.Dense(64, activation="relu"),
    tf.keras.layers.Dense(32, activation="relu"),
    tf.keras.layers.Dense(1),
])
model.compile(optimizer="adam", loss=tf.keras.losses.Huber())
```

Huber loss is less sensitive to outliers than mean squared error, which helps when a few trips in the history include a breakdown or a long unplanned stop.

## Split by time, not at random

A random split puts trips from the same day in both training and test sets, and the model looks better than it is. Train on older data and test on the most recent weeks, because that is how it will be used.

Compare against a simple baseline too, such as the average time for that leg at that hour. If the network cannot beat it, ship the average.

## Takeaway

Predict the uncertain part, solve the constrained part, and test on the future rather than the past.
