from string import ascii_letters
from random import choice
from pathlib import Path


def generate_string(length: int = 10_000_000) -> None:
    result = []
    for _ in range(length):
        result.append(choice(ascii_letters))

    file_path = Path(__file__).parent / 'test_data.txt'
    file_path.write_text(''.join(result), encoding='utf-8')

generate_string(10_000_000)