# Bug Tracking and Review Tools

Which tools cover which part of finding and fixing a bug, where they leave gaps, and VoiceBug, a product idea for one of those gaps.

> **Dated:** researched in December 2025. The prices marked 2026-12-23 were read from the vendors' pricing pages on that day. All other feature notes are from December 2025 and need checking before a purchase or a build.

## Tools by job

| Job | Tools | What sets them apart |
|-----|-------|----------------------|
| Report a visual bug from a web page | [BugHerd](https://bugherd.com), [Marker.io](https://marker.io), [Userback](https://userback.io), [Jam](https://jam.dev) | BugHerd and Marker.io target agencies and client review. Userback adds user feedback. Jam targets developers: it attaches console and network logs, replays the moments before the report, and drafts the title and steps with AI |
| Review a pull request with AI | [CodeRabbit](https://coderabbit.ai), [Greptile](https://www.greptile.com), Cursor BugBot, [Graphite](https://graphite.com), [Qodo](https://www.qodo.ai) | Greptile indexes the whole repository. Graphite is mainly for stacked pull requests; Cursor announced it was buying it in December 2025. Qodo also generates tests |
| Find slow React renders | [React Scan](https://github.com/aidenybai/react-scan) | Open source (MIT). Draws an overlay on the running app; it does not review code |
| Track production errors and replay sessions | [Sentry](https://sentry.io), [LogRocket](https://logrocket.com), [Raygun](https://raygun.com), [Better Stack](https://betterstack.com) | LogRocket centres on session replay. Better Stack offers an MCP server for coding agents |
| Record a walkthrough | [Loom](https://loom.com), [Arcade](https://arcade.software) | Loom is video. Arcade makes clickable product demos |

## Prices read on 2026-12-23

| Tool | Lowest paid plan | Free option |
|------|------------------|-------------|
| [BugHerd](https://bugherd.com/pricing) | $42 a month billed yearly, 5 members | Not checked |
| [Marker.io](https://marker.io/pricing) | $39 a month billed yearly | Not checked |
| [Jam](https://jam.dev/pricing) | $14 per creator a month billed yearly | 30 Jams, recordings up to 5 minutes |
| [CodeRabbit](https://www.coderabbit.ai/pricing) | $1 per review of up to 25 files | Public repositories |
| [Graphite](https://graphite.com/pricing) | $20 per user a month billed yearly | Hobby plan |

CodeRabbit now charges per review instead of per seat, so older per-seat comparisons do not apply to new customers.

## Bug-catching benchmark

[Greptile publishes a benchmark](https://www.greptile.com/benchmarks) from July 2025 with 50 bugs from five open-source repositories. Greptile sells one of the tools tested, and each tool has probably changed since.

| Tool | Bugs caught |
|------|-------------|
| Greptile | 82% |
| Cursor BugBot | 58% |
| GitHub Copilot | 52% |
| CodeRabbit | 44% |
| Graphite | 6% |

To choose a reviewer for this repo, run the candidates on the same past pull requests with known bugs, and count false alarms as well as catches.

## Gaps seen in December 2025

1. **Voice:** none of the visual bug tools compared was found to start a report from a spoken description.
2. **Mobile:** most capture tools are browser extensions. Jam had an iOS app.
3. **One flow:** capture, analysis, fix and check sit in separate products.
4. **Early detection:** most tools wait for a report or an error instead of spotting a visual regression during development.
5. **Code context:** bug reports rarely point to the related files or git history.
6. **One view:** a team can need separate tools for visual feedback, errors, code review and replay.
7. **Media in reviews:** a video can be linked from a pull request but is not tied to the changed lines.

## VoiceBug concept

Say what is wrong while looking at it, and get a complete issue.

**First version**

1. The user presses a button in a browser extension and describes the bug.
2. The extension saves the audio, a screenshot, the console log and failed network requests.
3. A model writes the title, the steps to reproduce, and the expected and actual results.
4. The user checks the draft and sends it to GitHub Issues.

**When it fails:** if transcription or the model is unavailable, the user can still send the screenshot, logs and typed text.

**Later, if the first version is used:** Linear and Slack, a mobile app, a suggested fix as a pull request, and visual comparison on each pull request.

**Privacy:** screenshots, logs and network requests can hold passwords, tokens and customer data. Hide known secret fields before upload, and show the user everything that will be sent.

**Reuse:** [Cadence, the voice coding assistant](../voice-coding-assistant/) already works on voice capture and on turning speech into coding actions. Check what can be shared before writing new code.

## Before building

1. Check whether Jam or another tool now offers voice reports. Jam's pricing page lists transcription.
2. Ask developers who file bugs every week whether typing is what slows them down.
3. Compare typed and spoken reports of the same bugs: time to file, and whether someone else can reproduce them.

Stop if spoken reports are not faster, or are harder to reproduce.
