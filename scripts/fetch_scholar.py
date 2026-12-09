import json
import os
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

SCHOLAR_ID = os.environ.get("SCHOLAR_ID", "JpvPUK4AAAAJ")
SERPAPI_KEY = os.environ.get("SERPAPI_KEY", "").strip()
STATS_PATH = Path(__file__).resolve().parent.parent / "data" / "stats.json"


def fetch_via_serpapi(scholar_id: str, api_key: str) -> dict:
    params = urllib.parse.urlencode({
        "engine": "google_scholar_author",
        "author_id": scholar_id,
        "api_key": api_key,
    })
    url = f"https://serpapi.com/search.json?{params}"
    req = urllib.request.Request(url, headers={"User-Agent": "github-actions-scholar-sync"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    table = data.get("cited_by", {}).get("table", [])
    citations = None
    h_index = None
    for row in table:
        if "citations" in row:
            citations = row["citations"].get("all")
        if "h_index" in row:
            h_index = row["h_index"].get("all")

    if citations is None or h_index is None:
        raise RuntimeError("Could not parse citations or h_index from SerpApi response.")

    return {
        "citations": f"{citations}+",
        "hIndex": int(h_index),
        "updatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    }


def main() -> None:
    if not SERPAPI_KEY:
        print("SERPAPI_KEY is not set; skipping Google Scholar sync.")
        return

    new_stats = fetch_via_serpapi(SCHOLAR_ID, SERPAPI_KEY)
    STATS_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATS_PATH.write_text(json.dumps(new_stats, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Updated {STATS_PATH}: {new_stats}")


if __name__ == "__main__":
    main()
