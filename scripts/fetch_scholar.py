import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

SCHOLAR_ID = os.environ.get("SCHOLAR_ID", "JpvPUK4AAAAJ").strip()
SCRAPERAPI_KEY = os.environ.get("SCRAPERAPI_KEY", "").strip()
STATS_PATH = Path(__file__).resolve().parent.parent / "data" / "stats.json"

# 依次尝试的 ScraperAPI 参数组合：render 已验证有效，放在第一位
ATTEMPTS = [
    {"name": "render", "extra": {"render": "true"}},
    {"name": "render-us", "extra": {"render": "true", "country_code": "us"}},
    {"name": "premium", "extra": {"premium": "true"}},
]
RETRIES_PER_ATTEMPT = 2
TIMEOUT = 90


def build_target_url(scholar_id: str) -> str:
    return (
        "https://scholar.google.com/citations"
        f"?user={scholar_id}&hl=en&cstart=0&pagesize=1"
    )


def request_once(api_key: str, target_url: str, extra: dict) -> str:
    params = {"api_key": api_key, "url": target_url}
    params.update(extra)
    api_url = "https://api.scraperapi.com/?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(
        api_url, headers={"User-Agent": "github-actions-scholar-sync"}
    )
    with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
        return resp.read().decode("utf-8", errors="replace")


def parse_metrics(html_text: str) -> tuple[int, int]:
    nums = re.findall(
        r'class=["\']gsc_rsb_std["\'][^>]*>\s*([\d,]+)\s*<', html_text
    )
    if len(nums) < 3:
        hint = ""
        low = html_text.lower()
        if "captcha" in low or "unusual traffic" in low:
            hint = " (looks like a CAPTCHA / unusual-traffic page)"
        raise RuntimeError(
            f"Could not locate gsc_rsb_std metrics, found {len(nums)} values{hint}."
        )
    # 表格顺序：[总被引, 近5年被引, h-index(总), h-index(近5年), i10(总), i10(近5年)]
    citations = int(nums[0].replace(",", ""))
    h_index = int(nums[2].replace(",", ""))
    return citations, h_index


def fetch_stats(scholar_id: str, api_key: str) -> dict:
    target_url = build_target_url(scholar_id)
    errors = []

    for attempt in ATTEMPTS:
        for i in range(1, RETRIES_PER_ATTEMPT + 1):
            label = f"[{attempt['name']} try {i}/{RETRIES_PER_ATTEMPT}]"
            try:
                html_text = request_once(api_key, target_url, attempt["extra"])
                citations, h_index = parse_metrics(html_text)
                print(f"{label} success: citations={citations}, hIndex={h_index}")
                return {
                    "citations": citations,
                    "hIndex": h_index,
                    "updatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
                }
            except urllib.error.HTTPError as exc:
                body = exc.read().decode("utf-8", errors="replace")[:150].replace("\n", " ")
                msg = f"{label} HTTP {exc.code}: {body}"
                print(msg)
                errors.append(msg)
                # 401/403 一般是 key 无效或套餐不支持该参数，换下一种组合
                if exc.code in (401, 403):
                    break
            except Exception as exc:
                msg = f"{label} {type(exc).__name__}: {exc}"
                print(msg)
                errors.append(msg)
            time.sleep(3)

    raise RuntimeError("All ScraperAPI attempts failed:\n" + "\n".join(errors))


def sanity_check(new_stats: dict) -> None:
    """被引数理论上只增不减，若新值比旧值小，说明可能解析错误，拒绝覆盖。"""
    if not STATS_PATH.exists():
        return
    try:
        old = json.loads(STATS_PATH.read_text(encoding="utf-8"))
        old_c = int(str(old.get("citations", "0")).rstrip("+").replace(",", ""))
    except Exception:
        return  # 旧文件读不了就不检查
    if new_stats["citations"] < old_c:
        raise RuntimeError(
            f"New citations {new_stats['citations']} < old {old_c}, refusing to overwrite."
        )


def main() -> None:
    if not SCRAPERAPI_KEY:
        print(
            "SCRAPERAPI_KEY is not set. Check repo Settings -> Secrets and variables -> Actions.",
            file=sys.stderr,
        )
        sys.exit(1)

    try:
        new_stats = fetch_stats(SCHOLAR_ID, SCRAPERAPI_KEY)
        sanity_check(new_stats)
    except Exception as exc:
        print(f"Update failed: {exc}", file=sys.stderr)
        sys.exit(1)  # 让工作流显示红色失败，GitHub 会发邮件通知

    STATS_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATS_PATH.write_text(
        json.dumps(new_stats, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Updated {STATS_PATH}: {new_stats}")


if __name__ == "__main__":
    main()