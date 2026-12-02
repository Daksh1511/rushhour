# RushHour project guide

The single-page guide lives in `project-guide/`. Open its index.html locally to preview the visitor experience. Both PowerPoint files have a PDF reading copy. The Markdown report expands on the page and its original file is available to download.

## Launch on GitHub Pages

1. Merge the project-guide pull request on the GitHub website.
2. When you choose to make the repository public, open the repository’s **Settings → Pages** and select **GitHub Actions** as the publishing source.
3. Open **Actions → Publish RushHour project guide → Run workflow**, select **main**, and run it. Open the deployment URL shown in the finished run.
4. To publish a later revision, merge the changes and run the same workflow again.

The workflow packages only the contents of `project-guide/` and requires a manual run on public main. Changing repository visibility also makes the repository files and history visible independently of Pages.

## Document and image sources

The four originals are the owner’s December 2026 business presentation, technical presentation, PDF report and Markdown report. The two slide previews are PDF exports. The covers, app icon, in-game restaurant scene, layout and formatted report were carried over from the existing RushHour guide (commit 4ffcc05). The restaurant uses the Kenney assets recorded in [the app’s license register](LICENSES.md). When a document changes, refresh its preview or inline reader alongside the original.
