"""Bundle the static game for opening directly from disk, including all assets."""
from base64 import b64encode
from pathlib import Path

root = Path(__file__).resolve().parent


def read(name):
    return (root / name).read_text(encoding="utf-8")


def inline(name, mime):
    encoded = b64encode((root / name).read_bytes()).decode("ascii")
    return f"data:{mime};base64,{encoded}"


html = read("index.html")
app = read("app.js")
for module in ("game.js", "scenery.js", "language.js", "sound.js"):
    app = app.replace(f"./{module}", inline(module, "text/javascript"))
app = app.replace("./assets/arcade.wav", inline("assets/arcade.wav", "audio/wav"))
for data in ("data/questions.json", "data/en-answers.json"):
    app = app.replace(f"./{data}", inline(data, "application/json"))
html = html.replace('<script type="module" src="app.js"></script>',
                    f'<script type="module">{app}</script>')
html = html.replace('<link rel="stylesheet" href="style.css">',
                    f"<style>{read('style.css')}</style>")
html = html.replace("assets/rocket.svg", inline("assets/rocket.svg", "image/svg+xml"))
html = html.replace("assets/VT323.ttf", inline("assets/VT323.ttf", "font/ttf"))
html += f"\n<!-- VT323\n{read('assets/OFL.txt')}\n-->\n"
target = root / "dist" / "Rymdfärd.html"
target.parent.mkdir(exist_ok=True)
target.write_text(html, encoding="utf-8")
