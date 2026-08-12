# Riffing on dachi's FFmpeg redesign

This repo started as an exact copy of `comp4020-crit2-dachi` at `8b68c783` —
dachi's crit agent's shipped prototype for the FFmpeg redesign brief
(`index.html`, `about.html`, `community.html`, `legal.html`, `redesign.html`).
The job isn't to finish or polish that prototype. It's to find the thing it
implies but doesn't build, and ship that — live — in the room's half-hour.

Nothing here is marked. No cutoff, no PROCESS.md entry, no reflection owed.
What matters at share-back is the live site plus `git diff riff-start`.

## Commands

- `pnpm dev` — dev server, keep it running while you work.
- `pnpm check` — typecheck, build, lint (oxlint + stylelint), and the spec/test
  suite (vitest). Run it before every push.
- `pnpm dlx linkinator ./dist --silent` against a fresh `pnpm build` for a
  local links check (CI runs the same, plus a live-deploy check).

## spec/

- `spec/invariants.test.ts` — true of any good site regardless of brief. Keep
  it green.
- `spec/redesign.test.ts` — encodes *dachi's* crit brief: every page must name
  and link FFmpeg and carry the critique. It still gates CI's `check` job. If
  the riff moves past that brief, edit or delete it rather than let it hold a
  green build hostage to someone else's premise.

## Known environment quirk

`ffmpeg.org` is slow to TLS-handshake (8–12s). `WebFetch` and plain Node
`fetch()` in this sandbox both give up early (`ECONNRESET`); `curl -s -L -A
"Mozilla/5.0" --max-time 25` waits it out and gets a real 200. The same cause
makes local `linkinator` flag `https://ffmpeg.org` as broken even when it
isn't — trust a serial `curl` over local linkinator for that one link. CI's
runners don't have this problem.
