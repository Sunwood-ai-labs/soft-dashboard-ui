#!/usr/bin/env python3
"""Run README polish checks from any working directory."""
from pathlib import Path
import subprocess
import sys


def main():
    repo = Path(__file__).resolve().parents[1]
    lint = subprocess.run(
        [sys.executable, str(repo / "scripts" / "lint_readme_polish.py"), "--repo", str(repo), "--require-demo"],
        check=False,
    )
    if lint.returncode:
        return lint.returncode
    tests = subprocess.run(
        [sys.executable, "-B", str(repo / "tests" / "test_readme_polish.py")],
        check=False,
    )
    return tests.returncode


if __name__ == "__main__":
    sys.exit(main())
