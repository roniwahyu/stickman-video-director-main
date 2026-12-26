"""Resolve skill paths that moved into per-style module folders."""
import os
from pathlib import Path

KINDS = ('references', 'scripts', 'assets', 'examples', 'tests')


def resolve(skill, rel):
    rel = Path(rel)
    direct = skill / rel
    if direct.exists():
        return direct
    parts = rel.parts
    if len(parts) >= 2 and parts[0] in KINDS:
        tail = Path(*parts[1:])
        hits = sorted((skill / 'styles').glob(f'*/{parts[0]}/{tail}'))
        if len(hits) == 1:
            return hits[0]
        if len(hits) > 1:
            raise AssertionError(f'ambiguous style path: {rel}')
    raise FileNotFoundError(f'cannot resolve skill path: {rel}')


def link_from(skill, source_rel, target_rel):
    """Relative link text a source file must use to reach a relocated target."""
    source = resolve(skill, source_rel)
    target = resolve(skill, target_rel)
    return os.path.relpath(target, source.parent).replace('\\', '/')