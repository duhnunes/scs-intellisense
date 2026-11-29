import { randomBytes } from 'node:crypto'
import * as vscode from 'vscode'
import { buildReport } from './bugReport'
import type { ExtensionLog } from './log'

const NEW_ISSUE_URL = 'https://github.com/duhnunes/scs-intellisense/issues/new'
const FORUM_TOPIC_URL = 'https://forum.scssoft.com/viewtopic.php?t=354578'

/** Fewer log entries than Copy Bug Report Info: the body travels in the
 *  GitHub URL. */
const REPORT_LOG_LINES = 20

/** GitHub refuses very long URLs (414); past this the body goes to the
 *  clipboard instead, the way VS Code's own issue reporter does it. */
const MAX_URL_LENGTH = 7000

const DESCRIPTION_HINT =
  '<!-- What you did, what you expected, and what happened instead. A short excerpt of the file helps. -->'

/**
 * The GitHub "new issue" URL for a title and body. When the body doesn't
 * fit in the URL, it's left out (`bodyInUrl` false) for the caller to put
 * on the clipboard.
 */
export function newIssueUrl(
  title: string,
  body: string
): { url: string; bodyInUrl: boolean } {
  const withBody = `${NEW_ISSUE_URL}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`
  if (withBody.length <= MAX_URL_LENGTH)
    return { url: withBody, bodyInUrl: true }
  const placeholder =
    'The report was copied to your clipboard: paste it here (Ctrl+V).'
  return {
    url: `${NEW_ISSUE_URL}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(placeholder)}`,
    bodyInUrl: false,
  }
}

/**
 * "Report Issue on GitHub": a form of our own (a webview tab: VS Code has
 * no modal for extensions) with a title and a Markdown description filled
 * with the bug report info. "Preview on GitHub" opens the prefilled new
 * issue page in the browser, to review and submit there. VS Code's issue
 * reporter was tried first: it serves all of VS Code, takes several steps,
 * and left this extension unselected even when asked (owner's test, VS Code
 * 1.148). Copy Bug Report Info stays for reports without a GitHub account.
 */
export function registerReportIssueCommand(
  context: vscode.ExtensionContext,
  log: ExtensionLog
) {
  let panel: vscode.WebviewPanel | undefined

  context.subscriptions.push(
    vscode.commands.registerCommand('scsIntellisense.reportIssue', () => {
      if (panel) {
        panel.reveal()
        return
      }
      panel = vscode.window.createWebviewPanel(
        'scsIntellisense.reportIssue',
        'Report Issue: SCS IntelliSense',
        vscode.ViewColumn.Active,
        // Keeps what the user typed when they switch to another tab.
        { enableScripts: true, retainContextWhenHidden: true }
      )
      const body = [
        '### What happened',
        '',
        DESCRIPTION_HINT,
        '',
        buildReport(context, log, REPORT_LOG_LINES),
      ].join('\n')
      panel.webview.html = formHtml(body)
      panel.onDidDispose(() => (panel = undefined))
      panel.webview.onDidReceiveMessage(
        async (message: { type: string; title?: string; body?: string }) => {
          if (message.type === 'cancel') panel?.dispose()
          else if (message.type === 'forum')
            vscode.env.openExternal(vscode.Uri.parse(FORUM_TOPIC_URL))
          else if (message.type === 'preview') {
            const { url, bodyInUrl } = newIssueUrl(
              message.title ?? '',
              message.body ?? ''
            )
            if (!bodyInUrl) {
              await vscode.env.clipboard.writeText(message.body ?? '')
              vscode.window.showInformationMessage(
                'SCS IntelliSense: the report is too long for a link, so it was copied to your clipboard. Paste it into the GitHub page.'
              )
            }
            log.info(
              'REPORT_ISSUE_OPENED',
              `Opened the GitHub issue page (${bodyInUrl ? 'body in the link' : 'body on the clipboard'})`
            )
            // The string itself, not Uri.parse(url): a Uri re-encodes the
            // query, and GitHub got "%23%23%23" instead of "###" (owner's
            // test). VS Code's openExternal accepts a string at runtime and
            // opens it as written; its typings only say Uri.
            await vscode.env.openExternal(url as unknown as vscode.Uri)
            panel?.dispose()
          }
        }
      )
    })
  )
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** The form. Colors and fonts come from VS Code's theme variables. */
export function formHtml(body: string): string {
  const nonce = randomBytes(16).toString('base64')
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}';">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Report Issue</title>
<style nonce="${nonce}">
  body {
    font-family: var(--vscode-font-family);
    font-size: var(--vscode-font-size);
    color: var(--vscode-foreground);
    max-width: 860px;
    margin: 0 auto;
    padding: 24px 20px;
  }
  h1 { font-size: 1.4em; font-weight: 600; margin: 0 0 4px; }
  .intro { color: var(--vscode-descriptionForeground); margin: 0 0 20px; }
  label { display: block; font-weight: 600; margin: 16px 0 6px; }
  .required { color: var(--vscode-errorForeground); }
  input, textarea {
    box-sizing: border-box;
    width: 100%;
    padding: 6px 8px;
    color: var(--vscode-input-foreground);
    background: var(--vscode-input-background);
    border: 1px solid var(--vscode-input-border, transparent);
    border-radius: 2px;
  }
  input { font: inherit; }
  textarea {
    min-height: 360px;
    resize: vertical;
    font-family: var(--vscode-editor-font-family);
    font-size: var(--vscode-editor-font-size);
    line-height: 1.4;
  }
  input:focus, textarea:focus {
    outline: 1px solid var(--vscode-focusBorder);
    outline-offset: -1px;
  }
  .hint { color: var(--vscode-descriptionForeground); margin: 6px 0 0; }
  .actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 20px; }
  button {
    font: inherit;
    padding: 6px 14px;
    border: 1px solid var(--vscode-button-border, transparent);
    border-radius: 2px;
    cursor: pointer;
  }
  button.primary { color: var(--vscode-button-foreground); background: var(--vscode-button-background); }
  button.primary:hover:not(:disabled) { background: var(--vscode-button-hoverBackground); }
  button.secondary { color: var(--vscode-button-secondaryForeground); background: var(--vscode-button-secondaryBackground); }
  button.secondary:hover { background: var(--vscode-button-secondaryHoverBackground); }
  button:disabled { opacity: 0.5; cursor: default; }
  button:focus-visible { outline: 1px solid var(--vscode-focusBorder); outline-offset: 2px; }
  a { color: var(--vscode-textLink-foreground); }
</style>
</head>
<body>
  <h1>Report an issue</h1>
  <p class="intro">Your browser opens GitHub with this issue filled in, to review and submit there. It needs a GitHub account; without one, run <strong>Copy Bug Report Info</strong> and post it on the <a href="#" id="forum">SCS forum topic</a>.</p>

  <label for="title">Title <span class="required" aria-hidden="true">*</span></label>
  <input id="title" type="text" required aria-required="true" placeholder="E.g. Wrong &quot;unknown attribute&quot; warning on accessory_cabin_data">

  <label for="body">Description</label>
  <textarea id="body" spellcheck="false" aria-describedby="body-hint">${escapeHtml(body)}</textarea>
  <p class="hint" id="body-hint">Markdown. The versions, settings and recent log are already in; the log can include file and folder names from your computer, so read it before you send.</p>

  <div class="actions">
    <button class="secondary" id="cancel" type="button">Cancel</button>
    <button class="primary" id="preview" type="button" disabled>Preview on GitHub</button>
  </div>

<script nonce="${nonce}">
  const vscode = acquireVsCodeApi()
  const title = document.getElementById('title')
  const body = document.getElementById('body')
  const preview = document.getElementById('preview')
  const update = () => { preview.disabled = title.value.trim() === '' }
  title.addEventListener('input', update)
  title.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !preview.disabled) preview.click()
  })
  preview.addEventListener('click', () =>
    vscode.postMessage({ type: 'preview', title: title.value.trim(), body: body.value })
  )
  document.getElementById('cancel').addEventListener('click', () =>
    vscode.postMessage({ type: 'cancel' })
  )
  document.getElementById('forum').addEventListener('click', (e) => {
    e.preventDefault()
    vscode.postMessage({ type: 'forum' })
  })
  title.focus()
</script>
</body>
</html>`
}
