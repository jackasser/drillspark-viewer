<p align="right"><a href="README.md">日本語</a></p>

<h1 align="center"><img src="media/mark.svg" alt="" width="30" height="30"> DrillSpark Viewer</h1>

<p align="center">
  <strong>Build workflows with Claude Code or Codex. See where the time goes.</strong><br>
  Open a step to see its subtasks. The viewer adds up recorded minutes across levels.
</p>

<p align="center">
  <strong><a href="https://jackasser.github.io/drillspark-viewer/en/reply.html">Try three levels</a></strong> · <a href="https://jackasser.github.io/drillspark-viewer/en/time.mp4">Watch the 29s walkthrough</a> · <a href="AI.en.md">AI prompts</a> · <a href="CONTRIBUTING.en.md">Contribute</a>
</p>

<p align="center">
  <a href="https://jackasser.github.io/drillspark-viewer/en/time.mp4">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="media/en/depth.png">
      <img width="420" src="media/en/depth.gif" alt="Draft reply contains Check order, which contains Check shipping.">
    </picture>
  </a>
</p>

## Where does the time go?

[Record time in the diagram and table (22s)](https://jackasser.github.io/drillspark-viewer/en/levels.mp4)

1. [Open the customer reply workflow](https://jackasser.github.io/drillspark-viewer/en/reply.html) and select **Draft reply**, then **Check order**.
2. Double-click **Check shipping**, change the time from 3 to 8 minutes and apply the change. The same value appears in the table.
3. **Check order** now totals **10 min**. Go back to **Draft reply** to see the total change from **12 to 17 min**.
4. Choose **Save as HTML** to keep all three levels and your edits in one file.

[Download the three-level example](https://jackasser.github.io/drillspark-viewer/en/reply.zip) · [Try adding a human review](https://jackasser.github.io/drillspark-viewer/en/reply-draft.html)

Ask Claude, ChatGPT, Gemini or any assistant that writes Mermaid to describe its steps in a `.mmd` file. Open it in the editor, make changes and share the updated file with your assistant.

**Claude Code and Codex** can edit local files through MCP or the CLI and export an HTML file for review.

[Prompts and before-and-after files](AI.en.md) · [Set up Claude Code or Codex](LOCAL.en.md)

## Edit the details and share

Use **+** to insert a step. Change time estimates and notes in the diagram or the table. Choose **Save as HTML** to give your team a single file they can edit offline.

[Watch the 31-second editing demo](https://jackasser.github.io/drillspark-viewer/en/demo.mp4) · [Editor guide](GUIDE.en.md)

## Contributors welcome

A short report about a confusing step helps. [Tell us where you got stuck](https://github.com/jackasser/drillspark-viewer/issues/new?template=feedback-en.yml) or pick a first contribution.

- [#1 Document keyboard shortcuts](https://github.com/jackasser/drillspark-viewer/issues/1) in the two guides. No setup required.
- [#2 Test time and cost inputs](https://github.com/jackasser/drillspark-viewer/issues/2) in one JavaScript file.

**[How to contribute](CONTRIBUTING.en.md)** · [Open starter issues](https://github.com/jackasser/drillspark-viewer/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)

## Resources

- [Download the offline editor](https://github.com/jackasser/drillspark-viewer/releases/latest/download/DrillSpark-Viewer-en.html) · [Releases](https://github.com/jackasser/drillspark-viewer/releases) · [DrillSpark](https://drillspark.io/en)

[Apache 2.0](LICENSE) · [Third-party notices](NOTICE)
