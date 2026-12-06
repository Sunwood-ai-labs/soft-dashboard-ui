import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent.parent
LINTER = ROOT / "scripts" / "lint_readme_polish.py"


class ReadmePolishTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.repo = Path(directory.name)
        for name in (".readme-polish.json", "README.md", "README.ja.md"):
            shutil.copyfile(ROOT / name, self.repo / name)
        shutil.copytree(ROOT / "assets" / "readme", self.repo / "assets" / "readme")

    def run_linter(self):
        return subprocess.run(
            [sys.executable, str(LINTER), "--repo", str(self.repo), "--require-demo"],
            capture_output=True, text=True, encoding="utf-8", timeout=5,
        )

    def replace(self, file, source, replacement):
        path = self.repo / file
        contents = path.read_text(encoding="utf-8")
        self.assertIn(source, contents)
        path.write_text(contents.replace(source, replacement, 1), encoding="utf-8")

    def assert_failed(self, *messages):
        result = self.run_linter()
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        for message in messages:
            self.assertIn(message, result.stderr)

    def test_both_actual_readmes_pass(self):
        result = self.run_linter()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("README.md, README.ja.md", result.stdout)

    def test_inline_markdown_header_is_supported(self):
        self.replace(
            "README.md",
            '<h1 align="center"><img src="assets/readme/en/header.png" alt="Soft Dashboard UI" width="100%"></h1>',
            "# Soft Dashboard UI\n\n![Soft Dashboard UI](assets/readme/en/header.png)",
        )
        result = self.run_linter()
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_missing_header_in_japanese_fails(self):
        self.replace("README.ja.md", 'src="assets/readme/header.png"', 'src="assets/readme/other.png"')
        self.assert_failed("README.ja.md:", "header.png")

    def test_badge_link_must_match_the_config(self):
        self.replace("README.md", '/releases/latest"><img', '/issues"><img')
        self.assert_failed("README.md:", "must link to", "/releases/latest")

    def test_missing_badge_fails_even_if_its_url_is_in_an_html_comment(self):
        self.replace(
            "README.md",
            '<a href="https://github.com/Sunwood-ai-labs/soft-dashboard-ui/blob/main/LICENSE"><img src="https://img.shields.io/github/license/Sunwood-ai-labs/soft-dashboard-ui" alt="MIT License"></a>',
            '<!-- <img src="https://img.shields.io/github/license/Sunwood-ai-labs/soft-dashboard-ui" alt="MIT License"> -->',
        )
        self.assert_failed("README.md:", "github/license")

    def test_plain_links_do_not_count_as_language_or_demo_badges(self):
        self.replace(
            "README.md",
            '<img src="https://img.shields.io/badge/English-465954" alt="English">',
            "English",
        )
        self.replace(
            "README.ja.md",
            '<img src="https://img.shields.io/badge/%E6%93%8D%E4%BD%9C%E3%81%A7%E3%81%8D%E3%82%8B%E3%83%87%E3%83%A2-22604F" alt="操作できるデモ">',
            "操作できるデモ",
        )
        self.assert_failed(
            "README.md: expected one linked navigation badge above the first section for README.md",
            "README.ja.md: expected one linked navigation badge above the first section for https://sunwood-ai-labs.github.io/soft-dashboard-ui/",
        )

    def test_missing_screenshots_fail_in_either_language(self):
        self.replace("README.md", 'src="assets/readme/en/demo-desktop.png"', 'src="assets/readme/other.png"')
        self.replace("README.ja.md", 'src="assets/readme/demo-mobile.png"', 'src="assets/readme/other.png"')
        self.assert_failed("README.md:", "demo-desktop.png", "README.ja.md:", "demo-mobile.png")

    def test_local_asset_must_exist_and_be_an_image(self):
        image = self.repo / "assets" / "readme" / "demo-mobile.png"
        image.unlink()
        self.assert_failed("missing file", "demo-mobile.png")
        image.write_bytes(b"an accidental text file")
        self.assert_failed("invalid or unsupported image", "demo-mobile.png")

    def test_demo_policy_cannot_be_silently_removed(self):
        path = self.repo / ".readme-polish.json"
        config = json.loads(path.read_text(encoding="utf-8"))
        del config["demo"]
        path.write_text(json.dumps(config), encoding="utf-8")
        self.assert_failed("--require-demo")

    def test_japanese_screenshot_cannot_replace_english_capture(self):
        self.replace("README.md", 'src="assets/readme/en/demo-mobile.png"', 'src="assets/readme/demo-mobile.png"')
        self.assert_failed("README.md:", "assets/readme/en/demo-mobile.png")

    def test_renamed_japanese_capture_is_still_a_locale_mismatch(self):
        directory = self.repo / "assets" / "readme"
        shutil.copyfile(directory / "demo-mobile.png", directory / "en" / "demo-mobile.png")
        self.assert_failed("duplicates the locale asset")

    def test_japanese_demo_cannot_replace_english_demo_link(self):
        root = "https://sunwood-ai-labs.github.io/soft-dashboard-ui/"
        self.replace("README.md", f'href="{root}en/"', f'href="{root}"')
        self.assert_failed("README.md:", "top navigation", "/en/")

    def test_missing_translated_readme_fails(self):
        (self.repo / "README.ja.md").unlink()
        self.assert_failed("missing file: README.ja.md")


if __name__ == "__main__":
    unittest.main()
