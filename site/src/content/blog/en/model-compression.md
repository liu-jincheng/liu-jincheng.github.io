---
title: Three ways to compress a model
date: 2025-02-16
excerpt: Quantization, distillation and pruning change different parts of a model.
---
When a model is too large to run comfortably, it helps to ask what we can afford to change.

## Quantization

Use fewer bits to store each weight. Replacing 16-bit weights with 8-bit values roughly halves the space for the weights themselves. The rest of the application still needs memory, and the hardware has to support the new format for a speedup.

## Distillation

Train a smaller student model with guidance from a larger teacher. The examples you choose matter. If the student never sees a difficult case, it may miss the very behavior you wanted to preserve.

## Pruning

Remove weights or structures that contribute little to the task. Cutting whole channels or layers can change the amount of computation directly. Setting isolated weights to zero may need specialized kernels to save time.

I would compare all three on the same examples, measuring memory, latency and the mistakes each version makes.
