#!/usr/bin/env python3
"""
Verkleinert die großen Layer-Dateien (Koordinaten auf 6 Nachkommastellen,
ca. 10 cm Genauigkeit - für eine Karte mehr als ausreichend).

Aufruf: im Projektordner (dort, wo index.html liegt):
    python3 kleiner_machen.py

Nur Dateien im Ordner layers/, die größer als 5 MB sind, werden verändert.
Die Funktion lässt sich gefahrlos mehrfach ausführen.
"""
import re
import glob
import os

pat = re.compile(r'(-?\d+\.\d{7,})')
gesamt_vorher = gesamt_nachher = 0

for f in sorted(glob.glob(os.path.join('layers', '*.js'))):
    vorher = os.path.getsize(f)
    if vorher < 5_000_000:
        continue
    with open(f, encoding='utf-8', newline='') as fh:
        text = fh.read()
    neu = pat.sub(lambda m: '%.6f' % float(m.group(1)), text)
    with open(f, 'w', encoding='utf-8', newline='') as fh:
        fh.write(neu)
    nachher = os.path.getsize(f)
    gesamt_vorher += vorher
    gesamt_nachher += nachher
    print(f"{os.path.basename(f):50s} {vorher/1048576:7.1f} -> {nachher/1048576:7.1f} MB")

print(f"\nGesamt: {gesamt_vorher/1048576:.0f} MB -> {gesamt_nachher/1048576:.0f} MB")
