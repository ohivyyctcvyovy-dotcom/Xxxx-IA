"""Treina a rede didática para aprender a tabela XOR."""
from neural_engine import NeuralNetwork

DATA = [
    ([0.0, 0.0], [0.0]),
    ([0.0, 1.0], [1.0]),
    ([1.0, 0.0], [1.0]),
    ([1.0, 1.0], [0.0]),
]


def main() -> None:
    model = NeuralNetwork(input_size=2, hidden_size=4, output_size=1, seed=3)
    history = model.train(DATA, epochs=7000, learning_rate=0.8)
    print(f"Erro médio final: {history[-1]:.6f}")
    print("\nResultados:")
    for inputs, expected in DATA:
        predicted = model.predict(inputs)[0]
        print(f"{inputs} -> {predicted:.3f} (esperado: {expected[0]:.0f})")


if __name__ == "__main__":
    main()
