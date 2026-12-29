"""Run once at launch: python3 launch.py https://www.example.nl
Puts the real domain in every tag, the sitemap and robots.txt, and lets search engines in."""
import glob, re, sys

if len(sys.argv) != 2 or not re.fullmatch(r"https://[a-z0-9.-]+", sys.argv[1]):
    sys.exit("Use: python3 launch.py https://www.example.nl")
old = re.search(r"Sitemap: (https://[^/]+)", open("robots.txt").read())[1]
for name in glob.glob("*.html") + glob.glob("nl/*.html") + ["sitemap.xml", "robots.txt"]:
    text = open(name, encoding="utf-8").read().replace(old, sys.argv[1])
    if name != "404.html":
        text = re.sub(r' *<meta name="robots" content="noindex" />\n', "", text)
    open(name, "w", encoding="utf-8").write(text)
print(f"Done: {old} is now {sys.argv[1]} and search engines are allowed.")
