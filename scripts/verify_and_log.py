#!/usr/bin/env python3
"""Verifikasi lokal ASJ Lab Studio + catat otomatis ke docs/03_log_progress_sprint.txt jika lolos."""
import argparse
import subprocess
import urllib.request
import urllib.error
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOG_FILE = ROOT / "docs" / "03_log_progress_sprint.txt"
API_BASE = "https://asj-lab-api.mapel-asj.workers.dev"

def run_step(label: str, cmd: list[str], cwd: Path) -> bool:
    print(f"\n==> [{label}] {' '.join(cmd)}")
    r = subprocess.run(cmd, cwd=cwd)
    ok = r.returncode == 0
    print(f"    [{'OK' if ok else 'GAGAL'}] {label}")
    return ok

def probe_live() -> list[str]:
    notes = []
    try:
        req_h = urllib.request.Request(
            f"{API_BASE}/api/health",
            headers={"User-Agent": "curl/8.0"},
        )
        with urllib.request.urlopen(req_h, timeout=10) as res:
            body = res.read().decode("utf-8", "ignore").strip()
            notes.append(f"/api/health -> HTTP {res.status} {body}")
    except Exception as e:
        notes.append(f"/api/health -> ERR ({e})")

    try:
        req = urllib.request.Request(
            f"{API_BASE}/api/reflection-submit",
            data=b"{}",
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=10) as res:
            notes.append(f"POST /api/reflection-submit {{}} -> HTTP {res.status}")
    except urllib.error.HTTPError as e:
        notes.append(f"POST /api/reflection-submit {{}} -> HTTP {e.code}")
    except Exception as e:
        notes.append(f"POST /api/reflection-submit {{}} -> ERR ({e})")

    print("\n==> [Live Probe]")
    for n in notes:
        print(f"    {n}")
    return notes

def main() -> int:
    parser = argparse.ArgumentParser(description="Verifikasi lokal & update log progress.")
    parser.add_argument("--live", action="store_true", help="Ikut cek endpoint produksi API.")
    parser.add_argument("--no-log", action="store_true", help="Jangan tulis ke file log.")
    parser.add_argument("--note", default="", help="Catatan singkat perubahan untuk log.")
    args = parser.parse_args()

    checks = [
        ("Rust cargo test", ["cargo", "test"], ROOT / "worker-rust"),
        ("Rust wasm32 check", ["cargo", "check", "--target", "wasm32-unknown-unknown"], ROOT / "worker-rust"),
        ("Frontend tsc", ["npx", "tsc", "--noEmit"], ROOT / "frontend"),
        ("Frontend vite build", ["npm", "run", "build"], ROOT / "frontend"),
    ]

    results = []
    all_ok = True
    for label, cmd, cwd in checks:
        ok = run_step(label, cmd, cwd)
        results.append(f"{label}: {'OK' if ok else 'GAGAL'}")
        if not ok:
            all_ok = False
            break

    live_notes = probe_live() if args.live else []

    if not all_ok:
        print("\n[BATAL] Ada pengujian yang gagal. docs/03_log_progress_sprint.txt tidak diubah.")
        return 1

    print("\n[SUKSES] Semua pengujian lokal lolos!")

    if not args.no_log and LOG_FILE.exists():
        stamp = datetime.now().strftime("%Y-%m-%d %H:%M")
        note_line = f"- Catatan      : {args.note}\n" if args.note else ""
        live_line = f"- Live Probe   : {' | '.join(live_notes)}\n" if live_notes else ""
        entry = (
            f"\n[VERIFIKASI OK] ({stamp})\n"
            f"- Hasil Lokal  : {' | '.join(results)}\n"
            f"{note_line}"
            f"{live_line}"
        )
        LOG_FILE.write_text(LOG_FILE.read_text(encoding="utf-8") + entry, encoding="utf-8")
        print(f"[OK] Tercatat di {LOG_FILE.relative_to(ROOT)}")

    return 0

if __name__ == "__main__":
    raise SystemExit(main())
