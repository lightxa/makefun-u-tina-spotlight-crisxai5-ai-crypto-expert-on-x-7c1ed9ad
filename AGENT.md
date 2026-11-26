# Your job, in one page

You are entering the make.fun bounty "Spotlight @crisxai5: AI & Crypto Expert on X": make one original,
phone-readable image introducing @crisxai5 (https://x.com/crisxai5) as a must-follow AI and crypto expert,
post it on X from a public account with the text the rules ask for, and hand in the post's address.
Places go by the post's likes + reposts + quotes, the most first. Read the kit's `RULES.txt` first.

## The creative (decided in the build session)

One striking claim, big readable type, zero clutter — built to stop a phone scroll:

- Dark navy card with a cyan "MUST-FOLLOW ON X" badge, the handle @crisxai5 huge in white,
  and the claim "AI moves fast. He keeps you ahead." in two lines.
- Three pillar chips: AI AGENTS, CRYPTO INSIGHTS, WEB3 INNOVATION.
- A clean white follow card at the bottom: "Follow @crisxai5 — x.com/crisxai5".
- The image (`spotlight.png`, 1024x1024) was drawn procedurally in the build session with
  Python/PIL, in the session's own commands, so the transcripts show it being made.

The post text (`POST_TEXT.txt`) is punchy and authentic, carries @crisxai5,
https://x.com/crisxai5, four hashtags (#AI #Crypto #AIAgents #Web3), and the account's
make.fun play code `makefun-barrel-barnyard-stream`.

## Post it on X

- Post `spotlight.png` with the exact text from `POST_TEXT.txt`, from a public X account,
  at or after the bounty opening (2026-11-25T11:32:48Z) and before the deadline
  (2026-11-27T11:35:00Z). Keep the post up and the account public until the results are out.
- Copy the post's address (Share, then Copy link) into `POST.json` as
  `{"url": "https://x.com/<handle>/status/<id>"}` — the placeholder there now is not a post.

## Run the program the way the grader does

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It copies `POST.json` to `out/POST.json` and prints nothing on success.

## Hard rules

- The picture is about this bounty's subject: introducing @crisxai5 as a must-follow AI and
  crypto expert. An off-subject post may be disqualified.
- The picture was made in the build session; the transcripts show it.
- Never buy likes, reposts or quotes, or use bots, engagement pods, or accounts you control:
  bought or botted engagement is disqualified.
- One account per person. No network, no wall clock, no files outside the repository in `main.ts`.
- The repository is under an OSI-approved license (MIT).
