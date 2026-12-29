#!/usr/bin/env python3
"""Recrée les lectures et audits autonomes sans dupliquer les images dans Git."""
import argparse, base64, re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
ASSETS=ROOT/'public/pilot/assets'
TOKEN=re.compile(r'\{\{SILK_DATA:([\w/+.-]+):([\w.-]+)\}\}')
def render(out):
    out=Path(out).resolve()
    count=0
    for p in sorted((ROOT/'templates').rglob('*.html')):
        target=out/p.relative_to(ROOT/'templates')
        target.parent.mkdir(parents=True,exist_ok=True)
        text=TOKEN.sub(lambda m:'data:'+m[1]+';base64,'+base64.b64encode((ASSETS/m[2]).read_bytes()).decode('ascii'),p.read_text())
        assert '{{SILK_DATA:' not in text
        target.write_text(text);count+=1
    print(count,'lectures et audits générés')
if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('--out',type=Path,required=True);render(a.parse_args().out)
