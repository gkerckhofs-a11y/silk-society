"""Add the voyage guide to the filtered catalogue on Android and the web."""
from pathlib import Path


def apply(change):
    source = Path(__file__).resolve().parents[1] / 'android/web'
    anchor = 'function library(p){'
    change('ui.js', anchor, (source / 'collections53.js').read_text() + '\n' + anchor)
    anchor = """'<div class="announcer29" role="status">'"""
    change('ui.js', anchor, "(f.group==='sagas'?'':Voyages53.guide(p,list))+\n " + anchor)
    anchor = "case 'collections':return filters29(p);"
    change('ui.js', anchor, "case 'journey53':return Voyages53.open(p,k);\n  " + anchor)
    anchor = '.reader .stage{justify-content:center}'
    change('style.css', anchor, anchor + '\n' + (source / 'collections53.css').read_text())
