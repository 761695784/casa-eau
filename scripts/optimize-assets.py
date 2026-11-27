#!/usr/bin/env python3
"""
Génère les copies optimisées des ressources de marque dans public/assets.

Usage (depuis la racine du projet) :
    python3 scripts/optimize-assets.py CASAMANCAISE public/assets

Prérequis : Python 3.10+, Pillow, numpy, scipy, FFmpeg dans le PATH.
Les fichiers originaux de CASAMANCAISE/ ne sont jamais modifiés.
Les sorties sont déjà versionnées dans public/assets : ce script ne sert
qu'à les régénérer si une ressource source change.
"""
import json
import os
import subprocess
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

SRC = sys.argv[1] if len(sys.argv) > 1 else "CASAMANCAISE"
OUT = sys.argv[2] if len(sys.argv) > 2 else "public/assets"
RO = os.path.join(SRC, "Ressources Originales")
PT = os.path.join(SRC, "produits-transparents")
VID = os.path.join(RO, "video")
manifest: dict[str, dict] = {}


def out(rel: str) -> str:
    p = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    return p


def record(rel: str, src: str, note: str = "") -> None:
    p = os.path.join(OUT, rel)
    info: dict = {"source": os.path.relpath(src, SRC) if src else None, "bytes": os.path.getsize(p)}
    if p.endswith((".webp", ".png", ".jpg")):
        with Image.open(p) as im:
            info["width"], info["height"] = im.size
    if note:
        info["note"] = note
    manifest[rel] = info


def trim(im: Image.Image, pad: int = 4) -> Image.Image:
    if im.mode != "RGBA":
        return im
    bbox = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    if not bbox:
        return im
    l, t, r, b = bbox
    return im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))


def img(rel: str, src: str, *, max_w: int | None = None, max_h: int | None = None, q: int = 82,
        do_trim: bool = False, lossless: bool = False, crop=None, note: str = "") -> None:
    im = Image.open(src)
    try:
        im.seek(im.n_frames - 1) if getattr(im, "is_animated", False) else None
    except EOFError:
        pass
    im = im.convert("RGBA") if ("A" in im.getbands() or im.mode == "P") else im.convert("RGB")
    if crop:
        im = im.crop(crop)
    if do_trim:
        im = trim(im)
    if im.mode == "RGBA" and im.getchannel("A").getextrema()[0] >= 250:
        im = im.convert("RGB")
    w, h = im.size
    s = 1.0
    if max_w and w > max_w:
        s = min(s, max_w / w)
    if max_h and h > max_h:
        s = min(s, max_h / h)
    if s < 1:
        im = im.resize((round(w * s), round(h * s)), Image.LANCZOS)
    im.save(out(rel), "WEBP", quality=q, method=6, lossless=lossless, alpha_quality=90)
    record(rel, src, note)


def knock_out_white(rel: str) -> None:
    """Rend transparent le fond blanc connecté aux bords (logo sur fond blanc)."""
    im = Image.open(out(rel)).convert("RGBA")
    a = np.asarray(im).astype(np.int16)
    white = (a[:, :, :3].min(axis=2) > 235)
    lab, _ = ndimage.label(white)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    mask = np.isin(lab, list(border))
    mask = ndimage.binary_dilation(mask, iterations=1) & (a[:, :, :3].min(axis=2) > 200)
    a[:, :, 3] = np.where(mask, 0, a[:, :, 3])
    res = trim(Image.fromarray(a.astype(np.uint8), "RGBA"))
    res.save(out(rel), "WEBP", quality=90, method=6, alpha_quality=95)
    record(rel, "", "Fond blanc rendu transparent")
    manifest[rel]["source"] = "Ressources Originales/le-jus-anim-color.gif"


def ffmpeg(*args: str) -> None:
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def video(rel: str, src: str, *, ss: float = 0, t: float | None = None, size: int = 720,
          crf: int = 27, audio: bool = False, square: bool = True, note: str = "") -> None:
    vf = f"scale={size}:{size}" if square else f"scale={size}:-2"
    args = ["-ss", str(ss)]
    if t:
        args += ["-t", str(t)]
    args += ["-i", src, "-vf", vf + ",format=yuv420p", "-c:v", "libx264", "-preset", "slow",
             "-crf", str(crf), "-movflags", "+faststart", "-profile:v", "high"]
    args += ["-c:a", "aac", "-b:a", "96k"] if audio else ["-an"]
    ffmpeg(*args, out(rel))
    record(rel, src, note)
    poster = rel.rsplit(".", 1)[0] + "-poster.webp"
    tmp = out(rel) + ".png"
    ffmpeg("-sseof", "-0.2", "-i", out(rel), "-frames:v", "1", "-update", "1", tmp)
    Image.open(tmp).save(out(poster), "WEBP", quality=78, method=6)
    os.remove(tmp)
    record(poster, src, "Dernière image de la vidéo, utilisée comme poster / fallback")


def sequence(name: str, src: str, frames: range, sizes: dict[str, tuple[int, int, int]]) -> None:
    """Extrait une image sequence WebP (desktop + mobile)."""
    tmpdir = out(f"sequences/{name}/_tmp/x").rsplit("/", 1)[0]
    ffmpeg("-i", src, "-vsync", "0", os.path.join(tmpdir, "f%04d.png"))
    allf = sorted(os.listdir(tmpdir))
    picked = [allf[i] for i in frames if i < len(allf)]
    meta = {"source": os.path.relpath(src, SRC), "count": len(picked), "variants": {}}
    for variant, (size, q, step) in sizes.items():
        sub = picked[::step]
        meta["variants"][variant] = {"size": size, "count": len(sub)}
        for i, f in enumerate(sub):
            im = Image.open(os.path.join(tmpdir, f)).convert("RGB").resize((size, size), Image.LANCZOS)
            im.save(out(f"sequences/{name}/{variant}/{i:03d}.webp"), "WEBP", quality=q, method=6)
        meta["variants"][variant]["bytes"] = sum(
            os.path.getsize(out(f"sequences/{name}/{variant}/{i:03d}.webp")) for i in range(len(sub)))
    for f in allf:
        os.remove(os.path.join(tmpdir, f))
    os.rmdir(tmpdir)
    manifest[f"sequences/{name}"] = meta


def gif_sequence(name: str, src: str, sizes: dict[str, tuple[int, int, int]]) -> None:
    """GIF animé transparent -> séquence WebP avec alpha (jamais chargé tel quel)."""
    from PIL import ImageSequence
    frames = [f.convert("RGBA").copy() for f in ImageSequence.Iterator(Image.open(src))]
    bb = None
    for f in frames[::6]:
        b = f.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
        bb = b if bb is None else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
    meta = {"source": os.path.relpath(src, SRC), "variants": {}}
    for variant, (w, q, step) in sizes.items():
        sub = frames[::step]
        total = 0
        for i, f in enumerate(sub):
            c = f.crop(bb)
            c = c.resize((w, round(c.height * w / c.width)), Image.LANCZOS)
            c.save(out(f"sequences/{name}/{variant}/{i:03d}.webp"), "WEBP", quality=q, method=5, alpha_quality=80)
            total += os.path.getsize(out(f"sequences/{name}/{variant}/{i:03d}.webp"))
        meta["variants"][variant] = {"count": len(sub), "width": w, "bytes": total}
    manifest[f"sequences/{name}"] = meta


def luminance_to_alpha(rel: str, src: str, max_w: int = 1200) -> None:
    """Feuilles de palmier sur fond noir -> feuilles sur fond transparent."""
    im = Image.open(src).convert("RGB")
    a = np.asarray(im).astype(np.float32)
    alpha = np.clip((a.max(axis=2) - 18) * 2.2, 0, 255)
    rgb = np.clip(a * 255 / np.maximum(alpha[..., None], 1), 0, 255)
    res = Image.fromarray(np.dstack([rgb, alpha]).astype(np.uint8), "RGBA")
    if res.width > max_w:
        res = res.resize((max_w, round(res.height * max_w / res.width)), Image.LANCZOS)
    res.save(out(rel), "WEBP", quality=70, method=6, alpha_quality=70)
    record(rel, src, "Alpha calculé depuis la luminance (fond noir supprimé)")


def sprites(prefix: str, src: str, names: list[str]) -> None:
    im = Image.open(src).convert("RGBA")
    a = np.asarray(im)[:, :, 3] > 20
    lab, _ = ndimage.label(ndimage.binary_dilation(a, iterations=3))
    objs = [o for o in ndimage.find_objects(lab) if (o[0].stop - o[0].start) * (o[1].stop - o[1].start) > 1500]
    objs.sort(key=lambda o: (o[1].start, o[0].start))
    for name, o in zip(names, objs):
        crop = im.crop((o[1].start, o[0].start, o[1].stop, o[0].stop))
        rel = f"sprites/{prefix}-{name}.webp"
        crop.save(out(rel), "WEBP", quality=85, method=6)
        record(rel, src, "Élément décoratif extrait du visuel de marque")


def main() -> None:
    J = os.path.join
    # ---------- Branding
    img("branding/logo-casamancaise.webp", J(RO, "logo-casamancaise.png"), max_w=640, do_trim=True, q=90)
    img("branding/logo-casamancaise-signature.webp", J(RO, "logo-vert.png"), max_w=400, do_trim=True, q=90)
    img("branding/logo-sodeca.webp", J(RO, "logo-sodeca.png"), max_w=600, do_trim=True, q=90)
    img("branding/sodeca-mise-en-bouteille.webp", J(RO, "sodeca.png"), q=92, lossless=True)
    img("branding/le-jus-logo.webp", J(RO, "le-jus-anim-color.gif"), q=90, do_trim=True)
    knock_out_white("branding/le-jus-logo.webp")
    img("branding/naturelle-comme-jaime.webp", J(RO, "ELEMENTS_CASAMANCAISE.png"), max_w=1400, do_trim=True, q=88,
        note="Signature de marque issue de la charte graphique")
    img("branding/canopee.webp", J(RO, "footer.png"), q=85, note="Silhouette de palmiers (bandeau de la charte)")

    # ---------- Produits détourés
    img("products/eau-1-5l.webp", J(PT, "eau-15L-cadrage-original-detoure.png"), do_trim=True, q=90,
        note="1,5 L (le nom de fichier source « 15L » désigne la 1,5 L)")
    img("products/eau-1-5l-swoosh.webp", J(PT, "bouteille.png"), do_trim=True, q=90)
    img("products/eau-10l.webp", J(PT, "eau-10L-cadrage-original-detoure.png"), do_trim=True, q=90)
    img("products/gazeuse-750ml.webp", J(PT, "eau-gazeuse-750ml-detouree.png"), do_trim=True, q=90)
    for f in ["ananas", "ditax", "maad-mangue", "orange", "tropical"]:
        img(f"products/jus-{f}.webp", J(PT, f"pack-{f}.png"), do_trim=True, q=90)
    img("products/jus-mangue.webp", J(PT, "BRIQUE-MANGUE-1.png"), do_trim=True, q=90)
    img("products/jus-bissap-menthe-photo.webp", J(RO, "jus-bissap.jpg"), q=88,
        note="Photo basse définition sur fond blanc : ne pas utiliser en grand format")
    img("products/jus-bouye-gingembre-photo.webp", J(RO, "jus-bouille.jpg"), q=88,
        note="Recadrage incomplet de la brique : ne pas présenter comme produit entier")
    img("products/gamme-eau.webp", J(RO, "gamme-EAU-redi.png"), q=86)
    img("products/gamme-jus.webp", J(PT, "Sans-titre-1.png"), do_trim=True, q=88, max_w=1800)
    img("products/pack-gazeuse.webp", J(RO, "pack-de-casamancaise-gazeuse.jpg"), q=86)

    # ---------- Saveurs (compositions officielles extraites de l'animation produit)
    anim = J(VID, "vide╠uo-anim-produit-1.mp4")
    flavours = {"maad-mangue": 4.4, "bissap-menthe": 6.4, "ditax": 8.4, "orange": 9.9,
                "bouye-gingembre": 11.4, "ananas": 12.9, "tropical": 14.4}
    for slug, ts in flavours.items():
        tmp = out(f"flavours/{slug}.png")
        ffmpeg("-ss", str(ts), "-i", anim, "-frames:v", "1", "-update", "1", tmp)
        base = Image.open(tmp).convert("RGB")
        crop = base.crop((800, 0, 1920, 1080))
        crop.save(out(f"flavours/{slug}.webp"), "WEBP", quality=82, method=6)
        record(f"flavours/{slug}.webp", anim, f"Composition officielle à t={ts}s, recadrée sans le texte")
        crop.resize((560, 540), Image.LANCZOS).save(out(f"flavours/{slug}-sm.webp"), "WEBP", quality=80, method=6)
        record(f"flavours/{slug}-sm.webp", anim, "Variante mobile")
        os.remove(tmp)
    tmp = out("flavours/tmp.png")
    ffmpeg("-ss", "17.9", "-i", anim, "-frames:v", "1", "-update", "1", tmp)
    Image.open(tmp).convert("RGB").save(out("flavours/tey-mu-neex.webp"), "WEBP", quality=82, method=6)
    record("flavours/tey-mu-neex.webp", anim, "Plan final de gamme « Tey mu neex »")
    os.remove(tmp)

    # ---------- Sprites décoratifs
    sprites("deco", J(PT, "Sans-titre-2-1.png"), ["a", "b", "c", "d"])

    # ---------- Photographies
    H = J(RO, "histoire")
    for rel, src, w in [
        ("images/casamance/ponton.webp", J(H, "image2.jpg"), 1600),
        ("images/casamance/ponton-trait.webp", J(H, "home.jpg"), 1600),
        ("images/casamance/palmier.webp", J(H, "image1.jpg"), 1600),
        ("images/casamance/regard.webp", J(H, "image3.jpg"), 1600),
        ("images/casamance/champs.webp", J(H, "image4.jpg"), 1600),
        ("images/casamance/case.webp", J(H, "image6.jpg"), 1600),
        ("images/casamance/fromager.webp", J(H, "image7.jpg"), 1600),
        ("images/casamance/ciel.webp", J(H, "New-Project.jpg"), 1600),
        ("images/casamance/chemin-ecole.webp", J(H, "Capture-decran-2023-06-06-a-19.09.37-1.jpg"), 2000),
        ("images/casamance/lumiere.webp", J(H, "Capture-decran-2023-06-06-a-19.51.02-1-1.jpg"), 2000),
        ("images/casamance/palmier-jaune.webp", J(H, "Capture-decran-2023-06-06-a-20.33.38-1-1-1.jpg"), 2000),
        ("images/casamance/goutte.webp", J(H, "Capture-decran-2023-06-06-a-20.38.20-1-1-scaled.jpg"), 2000),
        ("images/sodeca/usine.webp", J(RO, "images-usine.jpg"), 1200),
        ("images/sodeca/cultivateur.webp", J(RO, "cultivateur.png"), 900),
        ("images/sodeca/engagement-humain.webp", J(RO, "engagement-humain.png"), 900),
        ("images/campagnes/dooleel-sunu-baykat-yi.webp", J(RO, "casa-1.png"), 1800),
        ("images/campagnes/ndoxu-reewmi.webp", J(RO, "dundu-rewmi.png"), 1640),
        ("images/campagnes/gazeuse-petillante.webp", J(RO, "images.jpg"), 900),
        ("images/campagnes/gazeuse-terrasse.webp", J(RO, "dGtRVL31_N6M7xle.jpg"), 900),
        ("images/campagnes/eau-1-5l.webp", J(RO, "15L.png"), 1080),
        ("images/campagnes/eau-10l.webp", J(RO, "1OL.png"), 1080),
        ("images/campagnes/eau-1l.webp", J(RO, "Cas-Web-2.1.png"), 1080),
        ("images/campagnes/gazeuse-750ml.webp", J(RO, "Miniature.jpg"), 1080),
        ("images/rse/don-dalal-jamm.webp", J(RO, "rse/IMG_2536-2048x1536.webp"), 1600),
        ("images/rse/distribution-eau-hann.webp", J(RO, "rse/IMG_E6865-1536x2048.jpg"), 1200),
        ("images/rse/afterwork.webp", J(RO, "rse/IMG-20260828-WA0076.webp"), 1080),
        ("images/rse/gare-routiere.webp", J(RO, "rse/mise-enavant.webp"), 1080),
        ("images/rse/saint-valentin.webp", J(RO, "rse/st-val-1-1.jpg"), 1080),
        ("images/rse/visite-uasz.webp", J(RO, "rse/visite-etudiant-assane-seck-2.jpg"), 1080),
        ("images/rse/tri-des-dechets.webp", J(RO, "rse/Image1.jpg"), 900),
        ("images/rse/partenariat-diembering.webp", J(RO, "rse/bandeau-article.png"), 1024),
        ("images/rse/ndogou-personnel.webp", J(RO, "rse/Capture-decran-2026-05-23-143045.png"), 600),
        ("images/rse/conference.webp", J(RO, "rse/5-1.jpeg"), 1080),
    ]:
        img(rel, src, max_w=w, q=80)
    luminance_to_alpha("images/textures/palmes.webp", J(RO, "300mL-E280A2-1080x1080-1-1_173_layer.jpeg"))

    # ---------- Partenaires
    for slug, f in [("generation-foot", "LOGO-AGF.png"), ("casa-sports", "LOGO-CASASPORTS.png"),
                    ("fsjda", "LOGO-FSJDA.png"), ("fsvb", "LOGO-FSVB.png"), ("ucad", "LOGO-SUCADD.png"),
                    ("uadb", "LOGO-UADB.png"), ("uasz", "LOGO-UAS.png"),
                    ("aventuriers-du-saloum", "Logo-aventuriers-du-saloum.png"),
                    ("visit-senegal", "logo_visitsenegalVIDE.png"), ("keur-madior", "VYDX_Ssw_400x400-300x300.jpg")]:
        img(f"partners/{slug}.webp", J(RO, f), max_w=240, do_trim=True, q=88)

    # ---------- Vidéos
    video("videos/formats/eau-330ml.mp4", J(VID, "300mL-•-1080x1080-1-1.mp4"),
          note="Fichier nommé 300 mL ; l'étiquette et le titre affichent 330 ml (contradiction documentée)")
    video("videos/formats/eau-500ml.mp4", J(VID, "600mL-•-1080x1080-1-1.mp4"),
          note="Fichier nommé 600 mL ; l'étiquette et le titre affichent 500 ml (contradiction documentée)")
    video("videos/formats/eau-1l.mp4", J(VID, "1L-1080x1080-min-1.mp4"))
    video("videos/formats/eau-1-5l.mp4", J(VID, "15L-1080x1080-min-1.mp4"), note="« 15L » = 1,5 L")
    video("videos/formats/eau-10l.mp4", J(VID, "10L-1080x1080-min-1.mp4"))
    gaz = J(VID, "ANIM-GAZEUSE-1080.mp4")
    video("videos/gazeuse-bulles.mp4", gaz, ss=1.0, t=1.3, crf=26, note="Plan de bulles, avant l'apparition du texte")
    video("videos/gazeuse-versee.mp4", gaz, ss=6.0, t=3.4, crf=26, note="Plan du service dans le verre")
    video("videos/gazeuse-film.mp4", gaz, crf=26, audio=True, note="Film complet avec bande son")
    film = J(VID, "CASAMANCAISE-LE-JUS-4K-2MN-2-1.mp4")
    video("videos/jus-vergers.mp4", film, ss=0.5, t=15, size=852, crf=25, square=False,
          note="Source 852×480 malgré le nom « 4K »")
    video("videos/jus-fete.mp4", film, ss=88, t=14, size=852, crf=25, square=False)
    video("videos/jus-film.mp4", film, size=852, crf=31, audio=True, square=False, note="Film complet 1 min 59")

    # ---------- Image sequences
    sequence("eau-1l", J(VID, "1L-1080x1080-min-1.mp4"), range(0, 72),
             {"desktop": (900, 62, 1), "mobile": (560, 60, 2)})

    gif_sequence("jus-verse", J(RO, "pack-et-verre.gif"), {"desktop": (820, 72, 3), "mobile": (480, 68, 6)})

    with open(os.path.join(OUT, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=1)
    print(f"{len(manifest)} entrées écrites dans {OUT}/manifest.json")


if __name__ == "__main__":
    main()
