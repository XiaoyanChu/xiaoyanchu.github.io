import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

SCHOLAR_ID = os.environ.get("SCHOLAR_ID", "JpvPUK4AAAAJ")
SCRAPERAPI_KEY = os.environ.get("SCRAPERAPI_KEY", "").strip()
STATS_PATH = Path(__file__).resolve().parent.parent / "data" / "stats.json"


def fetch_via_scraperapi(scholar_id: str, api_key: str) -> dict:
    target_url = f"https://scholar.google.com/citations?user={scholar_id}&hl=en"
    params = urllib.parse.urlencode({
        "api_key": api_key,
        "url": target_url,
        "country_code": "us",
        "premium": "true",
    })
    api_url = f"https://api.scraperapi.com?{params}"
    req = urllib.request.Request(api_url, headers={"User-Agent": "github-actions-scholar-sync"})

    with urllib.request.urlopen(req, timeout=75) as resp:
        html_text = resp.read().decode("utf-8", errors="replace")

    nums = re.findall(r'class=["\']gsc_rsb_std["\'][^>]*>\s*([\d,]+)\s*<', html_text)
    if len(nums) < 3:
        raise RuntimeError("Could not locate gsc_rsb_std metrics in ScraperAPI HTML response.")

    citations = int(nums[0].replace(",", ""))
    h_index = int(nums[2].replace(",", ""))

    return {
        "citations": f"{citations}+",
        "hIndex": h_index,
        "updatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    }


def main() -> None:
    if not SCRAPERAPI_KEY:
        print("SCRAPERAPI_KEY is not set; skipping Google Scholar sync.")
        return

    try:
        new_stats = fetch_via_scraperapi(SCHOLAR_ID, SCRAPERAPI_KEY)
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")[:300]
        print(f"Skipping update (HTTP {exc.code}): {body}")
        return
    except Exception as exc:
        print(f"Skipping update (ScraperAPI fetch failed): {exc}")
        return

    STATS_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATS_PATH.write_text(
        json.dumps(new_stats, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Updated {STATS_PATH}: {new_stats}")


if __name__ == "__main__":
    main()