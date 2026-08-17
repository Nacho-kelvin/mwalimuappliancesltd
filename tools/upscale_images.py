#!/usr/bin/env python3
"""
Batch upscale and optimize images in the repository using Pillow.

Behavior:
- Finds .jpg/.jpeg/.png images recursively (skips .git, .github, originals_backup).
- Backs up originals to originals_backup/<relative_path> (only if not already backed up).
- Creates an upscaled copy (2x) using Lanczos and applies an unsharp mask.
- Overwrites the original image with the improved raster copy (JPEG/PNG preserved).
- Writes a WebP copy alongside the image (same stem .webp) with quality=85.
- Prints a summary at the end.

This script is intended to run inside a CI job (GitHub Actions) after checkout.
"""

import os
import sys
import shutil
from pathlib import Path
from PIL import Image, ImageFilter

# Config
SCALE = 2
UNSHARP = dict(radius=2, percent=150, threshold=3)
WEBP_QUALITY = 85
JPEG_QUALITY = 95
SKIP_DIRS = {".git", ".github", "originals_backup"}
IMAGE_EXTS = {".jpg", ".jpeg", ".png"}

root = Path(".").resolve()
backup_root = root / "originals_backup"

def is_image(p: Path):
    return p.suffix.lower() in IMAGE_EXTS

def should_skip(path: Path):
    parts = set(path.parts)
    return not parts.isdisjoint(SKIP_DIRS)


def process_image(p: Path):
    rel = p.relative_to(root)
    # skip if inside skipped dirs
    if should_skip(rel):
        return False

    # create backup
    backup_path = backup_root / rel
    backup_path.parent.mkdir(parents=True, exist_ok=True)
    if not backup_path.exists():
        shutil.copy2(p, backup_path)
        print(f"Backed up {rel} -> {backup_path}")
    else:
        print(f"Backup already exists for {rel}")

    try:
        im = Image.open(p)
        im = im.convert("RGB") if p.suffix.lower() in {".jpg", ".jpeg"} else im.convert("RGBA")
        w, h = im.size
        new_size = (w * SCALE, h * SCALE)
        im_up = im.resize(new_size, resample=Image.LANCZOS)
        im_up = im_up.filter(ImageFilter.UnsharpMask(**UNSHARP))

        # overwrite original with high-quality raster
        if p.suffix.lower() in {".jpg", ".jpeg"}:
            im_up.save(p, format="JPEG", quality=JPEG_QUALITY, optimize=True)
        elif p.suffix.lower() == ".png":
            # for PNG keep compression but Pillow doesn't expose quality for PNG
            im_up.save(p, format="PNG", optimize=True)
        else:
            im_up.save(p)

        # save WebP alongside
        webp_path = p.with_suffix('.webp')
        im_up.save(webp_path, format="WEBP", quality=WEBP_QUALITY, method=6)

        print(f"Processed {rel}: {w}x{h} -> {new_size}, created {webp_path.relative_to(root)}")
        return True

    except Exception as e:
        print(f"Failed to process {rel}: {e}")
        return False


def main():
    changed = 0
    scanned = 0
    for dirpath, dirnames, filenames in os.walk(root):
        # modify dirnames in-place to skip unwanted dirs quickly
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for fn in filenames:
            p = Path(dirpath) / fn
            if is_image(p):
                scanned += 1
                ok = process_image(p)
                if ok:
                    changed += 1

    print("---")
    print(f"Scanned images: {scanned}")
    print(f"Images processed: {changed}")

if __name__ == '__main__':
    main()
