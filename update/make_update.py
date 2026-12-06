#!/usr/bin/env python3
"""用法: python make_update.py 1.0.1 "更新说明" [--force]
读取同目录 game.js，计算 SHA-256，生成 version.json。
把 game.js 与 version.json 上传到更新服务器即可。"""
import sys, json, hashlib, pathlib
d = pathlib.Path(__file__).parent
if len(sys.argv) < 2:
    sys.exit(__doc__)
code = (d / "game.js").read_bytes()
manifest = {
    "version": sys.argv[1],
    "js": "game.js",
    "sha256": hashlib.sha256(code).hexdigest(),
    "notes": sys.argv[2] if len(sys.argv) > 2 and not sys.argv[2].startswith("--") else "",
    "force": "--force" in sys.argv,
}
(d / "version.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
print("已生成 version.json ->", manifest)
