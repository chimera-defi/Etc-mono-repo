import os
import pathlib
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))

from draft_release_notes import (  # noqa: E402
    Commit,
    commit_range,
    detect_breaking_change,
    extract_areas_from_files,
    filter_by_areas,
    group_commits,
    parse_conventional_subject,
)


class DraftReleaseNotesTests(unittest.TestCase):
    def test_parse_conventional_subject(self) -> None:
        commit_type, desc, breaking = parse_conventional_subject("feat(wallets)!: add hardware flow")
        self.assertEqual(commit_type, "feat")
        self.assertEqual(desc, "add hardware flow")
        self.assertTrue(breaking)

    def test_parse_non_conventional_subject(self) -> None:
        commit_type, desc, breaking = parse_conventional_subject("Update dependencies")
        self.assertEqual(commit_type, "other")
        self.assertEqual(desc, "Update dependencies")
        self.assertFalse(breaking)

    def test_detect_breaking_change_from_body(self) -> None:
        self.assertTrue(detect_breaking_change("feat: x", "BREAKING CHANGE: x", False))
        self.assertFalse(detect_breaking_change("feat: x", "normal body", False))

    def test_extract_areas_from_files(self) -> None:
        areas = extract_areas_from_files(["wallets/app.ts", "staking/contract.sol", "README.md"])
        self.assertEqual(areas, ("root", "staking", "wallets"))

    def test_filter_and_group(self) -> None:
        commits = [
            Commit(
                sha="a" * 40,
                short_sha="aaaaaaaa",
                subject="feat(wallets): add swap",
                body="",
                author="dev1",
                date="2026-02-11",
                files=("wallets/a.ts",),
                commit_type="feat",
                description="add swap",
                is_breaking=False,
                areas=("wallets",),
            ),
            Commit(
                sha="b" * 40,
                short_sha="bbbbbbbb",
                subject="fix(staking): patch bug",
                body="",
                author="dev2",
                date="2026-02-11",
                files=("staking/b.sol",),
                commit_type="fix",
                description="patch bug",
                is_breaking=False,
                areas=("staking",),
            ),
        ]
        filtered = filter_by_areas(commits, {"wallets"})
        self.assertEqual(len(filtered), 1)
        grouped = group_commits(filtered)
        self.assertIn("wallets", grouped["feat"])
        self.assertEqual(grouped["feat"]["wallets"][0].description, "add swap")


class CommitRangeTests(unittest.TestCase):
    def test_tagged_head_uses_previous_tag(self) -> None:
        # When --to names a tagged commit, the default range must start at the
        # previous tag, not at the tag itself (which gives an empty range).
        git = ["git", "-c", "user.name=t", "-c", "user.email=t@example.invalid", "-c", "core.hooksPath=/dev/null"]
        with tempfile.TemporaryDirectory() as tmp:
            subprocess.run([*git, "init", "-q", tmp], check=True)
            subprocess.run([*git, "-C", tmp, "commit", "-q", "--allow-empty", "-m", "feat: one"], check=True)
            subprocess.run([*git, "-C", tmp, "tag", "v1.0"], check=True)
            subprocess.run([*git, "-C", tmp, "commit", "-q", "--allow-empty", "-m", "fix: two"], check=True)
            subprocess.run([*git, "-C", tmp, "tag", "v1.1"], check=True)
            cwd = os.getcwd()
            os.chdir(tmp)
            try:
                range_arg, label = commit_range(None, "HEAD")
            finally:
                os.chdir(cwd)
        self.assertEqual(range_arg, "v1.0..HEAD")
        self.assertEqual(label, "v1.0")


if __name__ == "__main__":
    unittest.main()
