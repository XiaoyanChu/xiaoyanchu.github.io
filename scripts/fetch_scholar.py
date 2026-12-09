import json
import os
from datetime import datetime, timezone
from pathlib import Path

from scholarly import scholarly

SCHOLAR_ID = os.environ.get("SCHOLAR_ID", "JpvPUK4AAAAJ")
STATS_PATH = Path(__file__).resolve().parent.parent / "data" / "stats.json"


def fetch_via_scholarly(scholar_id: str) -> dict:
    author = scholarly.search_author_id(scholar_id)
    author = scholarly.fill(author, sections=["indices"])

    citations = author.get("citedby")
    h_index = author.get("hindex")

    if citations is None or h_index is None:
        raise RuntimeError("Missing citedby or hindex in scholarly response.")

    return {
        "citations": f"{int(citations)}+",
        "hIndex": int(h_index),
        "updatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    }


def main() -> None:
    try:
        new_stats = fetch_via_scholarly(SCHOLAR_ID)
    except Exception as exc:
        # 云端 IP 偶尔会触发 Google 验证码，失败时保留现有 stats.json，避免工作流报错
        print(f"Skipping update (Google Scholar fetch failed): {exc}")
        return

    STATS_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATS_PATH.write_text(
        json.dumps(new_stats, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Updated {STATS_PATH}: {new_stats}")


if __name__ == "__main__":
    main()
