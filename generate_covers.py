"""
Gera thumbnails da primeira página de cada PDF em /files e salva em /covers.
Instale com: pip install pymupdf
"""

import fitz
from pathlib import Path

files_dir = Path("files")
covers_dir = Path("covers")
covers_dir.mkdir(exist_ok=True)

pdfs = sorted(files_dir.glob("Invincible_*.pdf"))

for i, pdf_path in enumerate(pdfs, 1):
    cover_path = covers_dir / (pdf_path.stem + ".jpg")
    if cover_path.exists():
        print(f"[{i}/{len(pdfs)}] já existe: {cover_path.name}")
        continue

    try:
        doc = fitz.open(pdf_path)
        page = doc[0]
        mat = fitz.Matrix(0.4, 0.4)
        pix = page.get_pixmap(matrix=mat)
        pix.save(str(cover_path), jpg_quality=85)
        doc.close()
        print(f"[{i}/{len(pdfs)}] gerado: {cover_path.name}")
    except Exception as e:
        print(f"[{i}/{len(pdfs)}] erro em {pdf_path.name}: {e}")

print("\nPronto!")
