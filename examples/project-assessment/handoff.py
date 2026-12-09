import json
import sys
from pathlib import Path


def main():
    tickets = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    for ticket in tickets:
        if ticket["status"] == "open":
            print(ticket["id"])


if __name__ == "__main__":
    main()
