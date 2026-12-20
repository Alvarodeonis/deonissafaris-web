#!/usr/bin/env bash
# Comprime las copias de dist/ de los PDF de la web antigua (los originales de public/ no se tocan).
# Solo se cambia un PDF si la versión comprimida pesa al menos un 20 % menos.
set -u
dir="${1:-dist}"
before=0; after=0
while IFS= read -r -d '' f; do
  s=$(stat -c %s "$f"); before=$((before + s))
  if gs -q -dNOPAUSE -dBATCH -dSAFER -sDEVICE=pdfwrite -dPDFSETTINGS=/ebook -dCompatibilityLevel=1.6 -sOutputFile=/tmp/pdf-small.pdf "$f" 2>/dev/null; then
    n=$(stat -c %s /tmp/pdf-small.pdf)
    if [ "$n" -lt $((s * 8 / 10)) ]; then cp /tmp/pdf-small.pdf "$f"; s=$n; fi
  fi
  after=$((after + s))
done < <(find "$dir/media/files" -type f -iname '*.pdf' -size +1M -print0)
echo "[pdf antiguos] $((before / 1000000)) MB -> $((after / 1000000)) MB"
