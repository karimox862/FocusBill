"""Build a reproducible Chrome Web Store ZIP from runtime files only."""
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parent
manifest = json.loads((root / 'manifest.json').read_text())
files = ['manifest.json', *manifest['icons'].values(), 'icons/FOCUSBILL_BLACK.png', 'icons/logo_white.png']
files += [f'{name}.{ext}' for name in ['popup-new', 'dashboard', 'invoice', 'blocked'] for ext in ['html', 'js']]
files += ['popup-new.css', 'dashboard.css', 'theme.css']
files += [f'{name}.js' for name in 'background timer store theme billing unbilled expenses supabase sync'.split()]
files += ['assets/fonts/' + font for font in (
    'Inter_18pt-Regular.ttf', 'Inter_24pt-Bold.ttf', 'Inter_18pt-Black.ttf',
    'Poppins-Regular.ttf', 'Poppins-Medium.ttf', 'Poppins-Bold.ttf',
    'Inter/OFL.txt', 'Poppins/OFL.txt')]
out = Path.cwd() / f"FocusBill-{manifest['version']}.zip"
with ZipFile(out, 'w') as archive:
    for name in sorted(files):
        archive.writestr(ZipInfo(name), (root / name).read_bytes(), compress_type=ZIP_DEFLATED)
print(out)
