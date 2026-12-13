#!/usr/bin/env python3
"""Gera index.html a partir de src/app.html + config.json + arquivos de conteúdo."""
import json, pathlib
root = pathlib.Path(__file__).parent
cfg = json.loads((root / "config.json").read_text(encoding="utf-8"))
app = (root / "src/app.html").read_text(encoding="utf-8")
esc = lambda t: t.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;")
content = "\n".join((root / f).read_text(encoding="utf-8") for f in cfg["contentFiles"])
out = (app.replace("{{TITLE}}", esc(cfg["title"]))
          .replace("{{SEARCH}}", esc(cfg["search"]))
          .replace("/*CONFIG*/", "const CFG=" + json.dumps(cfg, ensure_ascii=False).replace("<", "\\u003c") + ";")
          .replace("/*CONTENT*/", content))
(root / "index.html").write_text(out, encoding="utf-8")
print("index.html gerado")
