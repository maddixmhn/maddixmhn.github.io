"""Refresh data/skyline.json from the public GitHub contribution calendar."""
import datetime as dt, json, pathlib, re, sys, urllib.request

USER, OUT = "maddixmhn", pathlib.Path(__file__).resolve().parent.parent / "data" / "skyline.json"


def parse(html, year, today):
    ids = {}
    for cell in re.findall(r"<td[^>]*>", html):
        day, ident = re.search(r'data-date="([^"]+)"', cell), re.search(r'\bid="([^"]+)"', cell)
        if day and ident:
            ids[ident[1]] = day[1]
    days = {}
    for ident, n in re.findall(r'<tool-tip[^>]*for="([^"]+)"[^>]*>\s*([\d,]+|No) contribution', html):
        day = ids.get(ident, "")
        if day.startswith(str(year)) and day <= today:
            days[day] = 0 if n == "No" else int(n.replace(",", ""))
    return [days[d] for d in sorted(days)]


def main():
    today = dt.date.today().isoformat()
    old = json.loads(OUT.read_text())
    year = int(today[:4])
    url = f"https://github.com/users/{USER}/contributions?from={year}-01-01&to={year}-12-31"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "X-Requested-With": "XMLHttpRequest"})
    days = parse(urllib.request.urlopen(req, timeout=60).read().decode(), year, today)
    if len(days) < dt.date.today().timetuple().tm_yday - 1:
        sys.exit(f"calendar looks incomplete: {len(days)} days")  # keep the old file
    if sum(days):
        old["years"][str(year)] = days
    old["updated"] = today
    OUT.write_text(json.dumps(old, separators=(",", ":")))


if __name__ == "__main__":
    main()
