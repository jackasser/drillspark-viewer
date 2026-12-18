<p align="right"><a href="AI.md">日本語</a></p>

# Review and refine workflows with your AI

[Home](README.en.md) · [Open the editor](https://jackasser.github.io/drillspark-viewer/en/) · [Set up Claude Code or Codex](LOCAL.en.md)

Use Claude, ChatGPT, Gemini or another assistant that writes Mermaid flowcharts. Chat in your usual AI tool and review the diagram in DrillSpark Viewer. The editor does not send your files to an AI service.

## Who checks the reply before it goes out?

Ask your agent for its plan before it acts.

> Don’t send anything yet. Show how you would handle this customer inquiry. Save your steps as a Mermaid flowchart in `reply.mmd`.

[Open the draft](https://jackasser.github.io/drillspark-viewer/en/reply-draft.html) and select **Send reply**. Use the **+** above it to add **Human review**. [Compare the revised plan](https://jackasser.github.io/drillspark-viewer/en/reply.html).

Choose **Save Markdown ZIP** and give the updated plan to your agent with the instruction “Wait for my approval before sending.” The diagram documents your instructions. Your agent or email system must enforce the approval step.

[Download the draft](walkthrough/en/reply-draft.mmd) · [Download the revision](walkthrough/en/reply.mmd)

## Example two — Quote approval

<picture>
  <source media="(max-width: 600px)" srcset="media/en/ai-mobile.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="media/en/ai-review.png">
  <img width="100%" src="media/en/ai-review.gif" alt="Adding a path back to the draft">
</picture>

**[Open the draft](https://jackasser.github.io/drillspark-viewer/en/quote-draft.html) → [Open the revised diagram](https://jackasser.github.io/drillspark-viewer/en/quote.html)**

Both examples are editable in the browser. You can also download [draft.mmd](walkthrough/en/draft.mmd) and [revised.mmd](walkthrough/en/revised.mmd).

### 1. Describe the work

Copy this prompt into your chat.

```text
We draft a quote, get our manager’s approval and send it to the customer.
Draw a Mermaid flowchart starting with flowchart LR.
Use draft, review and send as the step IDs. Write one arrow per line.
Return only the code for an .mmd file, without explanations or code fences.
```

Save the lines starting with `flowchart LR` as a UTF-8 plain text file called `quote.mmd`. Choose **Open files** in the [editor](https://jackasser.github.io/drillspark-viewer/en/) and select it.

### 2. Look for a missing path

Where does the quote go if the manager requests changes? If the draft leaves this out, ask in the same chat.

```text
Make the review step a decision diamond called "Approved?".
Route "Yes" to the customer and "Needs changes" back to the draft.
Keep the step IDs. Return the full revised Mermaid code.
```

Save the reply as `quote-v2.mmd` and open it. Follow the **Needs changes** arrow back to **Draft quote**. Only approved quotes should reach the customer.


### 3. Bring your own edits back into the conversation

- Edit time estimates or notes in the diagram or table, then choose **Save Markdown ZIP**.
- For this example, extract `root.md` from the ZIP. Review the contents and include the relevant parts in your next request. Each subflow in a larger project has its own file.
- Use **Save as HTML** to share an editable copy. Check notes and subflows for confidential information before sharing.

Follow your organization’s data policy and the AI provider’s terms. Replace customer names and amounts with fictional values when needed.

## Edit files directly with Claude Code or Codex

Follow the [setup guide](LOCAL.en.md) and copy the [draft](walkthrough/en/draft.mmd) to `flows/draft.mmd`. This request uses MCP to create a separate working copy.

```text
Use drillspark-local to import draft.mmd into quote.zip.
Change review to a decision diamond called "Approved?".
Route "Yes" to send and "Needs changes" to draft.
Verify both destinations and export quote.html.
```

Open `flows/quote.html` to review the result. Use the language switch in the toolbar for English controls. After browser edits, save the updated ZIP under a new name in `flows/` and give your assistant the new filename.
