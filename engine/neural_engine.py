"""Pequena rede neural totalmente conectada para fins educacionais.

Implementação NumPy-free: uma camada oculta, sigmoid e retropropagação.
Não é um modelo de linguagem nem uma IA multimodal.
"""
from __future__ import annotations

import math
import random
from typing import Iterable, Sequence


def sigmoid(x: float) -> float:
    # Evita overflow em valores extremos.
    x = max(-60.0, min(60.0, x))
    return 1.0 / (1.0 + math.exp(-x))


class NeuralNetwork:
    def __init__(self, input_size: int, hidden_size: int, output_size: int, seed: int = 7):
        if min(input_size, hidden_size, output_size) <= 0:
            raise ValueError("As camadas precisam ter pelo menos um neurônio.")
        rng = random.Random(seed)
        self.input_size = input_size
        self.hidden_size = hidden_size
        self.output_size = output_size
        self.w1 = [[rng.uniform(-1, 1) for _ in range(input_size)] for _ in range(hidden_size)]
        self.b1 = [0.0] * hidden_size
        self.w2 = [[rng.uniform(-1, 1) for _ in range(hidden_size)] for _ in range(output_size)]
        self.b2 = [0.0] * output_size

    def predict(self, inputs: Sequence[float]) -> list[float]:
        if len(inputs) != self.input_size:
            raise ValueError(f"Esperados {self.input_size} valores de entrada.")
        hidden = [
            sigmoid(sum(w * x for w, x in zip(row, inputs)) + bias)
            for row, bias in zip(self.w1, self.b1)
        ]
        return [
            sigmoid(sum(w * h for w, h in zip(row, hidden)) + bias)
            for row, bias in zip(self.w2, self.b2)
        ]

    def train_one(self, inputs: Sequence[float], targets: Sequence[float], learning_rate: float = 0.7) -> float:
        if len(targets) != self.output_size:
            raise ValueError(f"Esperados {self.output_size} valores de saída.")
        hidden = [
            sigmoid(sum(w * x for w, x in zip(row, inputs)) + bias)
            for row, bias in zip(self.w1, self.b1)
        ]
        outputs = [
            sigmoid(sum(w * h for w, h in zip(row, hidden)) + bias)
            for row, bias in zip(self.w2, self.b2)
        ]
        loss = sum((target - output) ** 2 for target, output in zip(targets, outputs)) / len(targets)

        output_deltas = [
            (target - output) * output * (1.0 - output)
            for target, output in zip(targets, outputs)
        ]
        hidden_deltas = []
        for j, value in enumerate(hidden):
            downstream = sum(self.w2[k][j] * output_deltas[k] for k in range(self.output_size))
            hidden_deltas.append(value * (1.0 - value) * downstream)

        for k in range(self.output_size):
            for j in range(self.hidden_size):
                self.w2[k][j] += learning_rate * output_deltas[k] * hidden[j]
            self.b2[k] += learning_rate * output_deltas[k]

        for j in range(self.hidden_size):
            for i in range(self.input_size):
                self.w1[j][i] += learning_rate * hidden_deltas[j] * inputs[i]
            self.b1[j] += learning_rate * hidden_deltas[j]

        return loss

    def train(self, samples: Iterable[tuple[Sequence[float], Sequence[float]]],
              epochs: int = 5000, learning_rate: float = 0.7) -> list[float]:
        dataset = list(samples)
        if not dataset:
            raise ValueError("O conjunto de treinamento está vazio.")
        history = []
        for _ in range(epochs):
            total = 0.0
            for inputs, targets in dataset:
                total += self.train_one(inputs, targets, learning_rate)
            history.append(total / len(dataset))
        return history
