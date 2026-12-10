# /video-audit

Rereads a film or an episode before its release, in five batches (the mechanical check, what is out of date, continuity, sound and languages, feedback and storage), and returns a report ranked by priority, each point with its location, its proposal and its cost.

## When to use it

Before freezing an edit or releasing the film. You can also ask for it in your own words: "reread the film", "what's wrong", "before freezing".

The audit spends nothing: it reads, measures and judges, without replaying anything. Reworking what it finds comes after the report, on a quote and on your yes.

What you can specify when you launch it:

- **The project**: the film concerned.
- **The episode** (`--episode`): on a series, the episode to reread.

## How it works

1. **The mechanical check**: Claude runs the video check and reads the film's summary, which tells where each stage stands: the shots still only written, those with only a still image, those animated, those validated, the sequences with validated sound, the lines without a voice. The animated shots whose take is not validated yet are listed in the report.
2. **What is out of date**: for each key frame, take or voice one of whose ingredients has changed since it was made (a retouched character, a modified text, a changed voice), Claude tells you the cause in plain words and the cost of redoing it. Nothing is replayed during the audit: the report proposes one of the two routes, which you choose afterwards.
3. **Continuity**: for each animated sequence, the last image of a shot and the first of the next are taken from the kept takes, then judged blind: space, light, bodies and objects, time.
4. **Sound and languages**: the levels are measured; the readability of the subtitles is judged for each language (17 characters per second at most); the dubbing is judged where it exists.
5. **Feedback and storage**: the reviewers' feedback, placed at a moment of the film and sometimes at a spot in the image, with those dealt with and those remaining. Then what the film weighs, and what a lightening would free up: it is suggested to you, never done without your agreement.
6. **The report**: ranked by priority (what blocks, what bothers, what could be better), never as a flat list. Each point carries its location (the sequence, the shot, the moment), what Claude proposes and what it costs. You are the one who decides.
7. **Reworking what is out of date after the report**: two routes, and you choose:
   - replay: the same recipe with today's ingredients, one element at a time, or everything at once, always on a quote and on your yes; a sequence with validated sound is not replayed until you reopen it;
   - keep as is, at no cost: the decision goes to the journal, with its causes.

What comes next: `/video-montage` to rework, `/video-master` to release.

## What it creates for you

- The audit report, ranked by priority, each point with its location, its proposal and its cost
- For out-of-date elements: the rework you accepted (replayed on a quote), or the decision to keep as is, recorded in the journal with its causes

What is not done: nothing is replayed without your choice and without a quote, and storage is never lightened without your agreement.

## Prerequisites

- A registered access to the workshop (`/start-hypermovie` or `/video-connect`)
- Node.js installed on your computer, and ffmpeg to watch the takes
- A film or an episode in the workshop
