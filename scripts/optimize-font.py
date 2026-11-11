"""Optional asset preparation: pip install fonttools brotli.
Retains all Latin glyphs and all variation values used by the design.
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset
source = Path("node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2")
font = TTFont(source)
instantiateVariableFont(font, {"wght": (520, 560), "opsz": (9, 72)}, inplace=True)
# Retain all encoded Latin glyphs and the OpenType features used by the site.
options=subset.Options()
options.layout_features=["kern","liga","clig","calt","mark","mkmk","ccmp","locl","rlig","tnum","onum","lnum"]
subsetter=subset.Subsetter(options=options)
subsetter.populate(unicodes=font.getBestCmap().keys())
subsetter.subset(font)
font.flavor = "woff2"
target = Path("public/fonts/fraunces-latin-opsz-normal.woff2")
font.save(target)
print(f"Fraunces: {source.stat().st_size} -> {target.stat().st_size} bytes")
