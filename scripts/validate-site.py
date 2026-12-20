from pathlib import Path
from subprocess import run
run(['node','scripts/check-build.mjs'],cwd=Path(__file__).resolve().parents[1],check=True)
