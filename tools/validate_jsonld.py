#!/usr/bin/env python3
"""Validate every application/ld+json block in the site.

Checks:
- each block parses as JSON
- the JSON-LD @context is schema.org
- no bare Product / ProductGroup node is left without offers / review / aggregateRating
- every {"@id": ...} reference resolves to a node declared in the same document
- each Product-ish node (if any) carries the fields Google needs for product snippets
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BLOCK = re.compile(
    r'<script[^>]+type="application/ld\+json"[^>]*>(.*?)</script>', re.S)

problems = []
checked = 0


def walk(node, fn):
    if isinstance(node, dict):
        fn(node)
        for v in node.values():
            walk(v, fn)
    elif isinstance(node, list):
        for v in node:
            walk(v, fn)


def types_of(node):
    t = node.get("@type")
    if t is None:
        return []
    return t if isinstance(t, list) else [t]


for html in sorted(ROOT.rglob("*.html")):
    text = html.read_text(encoding="utf-8")
    blocks = BLOCK.findall(text)
    if not blocks:
        continue
    for i, raw in enumerate(blocks, 1):
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as e:
            problems.append(f"{html}: block {i}: JSON error {e}")
            continue
        checked += 1
        ctx = data.get("@context")
        if ctx != "https://schema.org":
            problems.append(f"{html}: block {i}: unexpected @context {ctx!r}")

        declared = set()

        def collect(n):
            if "@id" in n and len([k for k in n if k != "@id"]) > 0 and "@type" in n:
                declared.add(n["@id"])

        walk(data, collect)

        def check_refs(n):
            if set(n.keys()) == {"@id"} and n["@id"] not in declared:
                problems.append(f"{html}: block {i}: unresolved @id reference {n['@id']}")
            for t in types_of(n):
                if t in ("Product", "ProductGroup"):
                    has = [k for k in ("offers", "review", "aggregateRating") if k in n]
                    if not has:
                        problems.append(
                            f"{html}: block {i}: {n.get('@id', n.get('name'))} "
                            f"is typed {t} without offers/review/aggregateRating")
                    else:
                        print(f"  note: {n.get('name')} typed {t} with {has}")
                if t == "Offer":
                    if "price" not in n and "priceSpecification" not in n:
                        problems.append(
                            f"{html}: block {i}: Offer without price/priceSpecification")

        walk(data, check_refs)
        print(f"{html.relative_to(ROOT)}: block {i} OK "
              f"({len(declared)} declared @id nodes)")

print(f"\n{checked} JSON-LD block(s) parsed")
if problems:
    print("\nPROBLEMS:")
    for p in problems:
        print(" -", p)
    sys.exit(1)
print("No problems found.")
