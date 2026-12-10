import json
import sys
from pathlib import Path


def main():
    items = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    for item in items:
        missing = item["needed"] - item["have"]
        if missing > 0:
            print(f'{item["name"]}: {missing}')


if __name__ == "__main__":
    main()
