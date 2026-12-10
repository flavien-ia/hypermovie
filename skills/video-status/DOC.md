# /video-status

Reviews a video project in the workshop (film, series or teaser): its sequences and their length, where its shots stand, its sounds, what is out of date, what it has cost against its caps, its versions and their feedback, its storage, and what comes next.

## When to use it

When you want to know where your film stands, what it has cost, or before getting back to work after a break. You can also say "where is the film at", "review the teaser" or "how much has it cost".

You can name the project when you run it, by its title or by the name in its address. On a series, you can also name an episode with `--episode` (by its title or its rank: Claude finds it in the list of episodes); without it, the review covers the whole season.

The whole state comes from the workshop, read again each time: nothing is read on your computer.

## How it works

1. **Is the workshop answering?** Claude checks that it has access to your workshop. If not, it goes through `/video-connect`, and does not go on without that link.

2. **The project**: if you have no video project, Claude tells you so, points you to `/new-video`, which creates one, and stops. If you have only one video project, that is the one. If you have several and named one, it is the one that matches. If you have several and said nothing, Claude asks you which one. On a series, it takes the episode you named, otherwise the whole season.

3. **The film and its tally**: Claude reads the sequences in order, their shots and their sounds. It counts the scale of the shots, from least to most advanced:
   - **written**: a shot breakdown, no image yet;
   - **key frames**: a still image of the shot;
   - **animated**: a take exists;
   - **validated**: the retained take has been chosen.

   It also counts the sequences whose sound is validated (locked), and the lines that do not have a voice yet.

4. **What is running and what is out of date**: Claude looks at the generations in progress, and those that finished in the last quarter of an hour, with their errors. Then what is out of date: anything one of whose ingredients has changed since it was generated (a retouched character, a modified text, a changed voice), with the cause and the cost of redoing it.

5. **The cost and the storage**: the spending by item (images, takes and lips, voices, sound effects, music, translations, transcriptions, enlargement) and by sequence, against the project's caps. Then the storage: what the film weighs, and what a clean-up would free.

6. **The versions and the feedback**: the frozen edits (V1, V2…), their master if it has been rendered, and the reviewers' feedback still to be handled.

7. **The review**: in a few lines, figures and one sentence, not a dashboard.
   - the length of the film, and the gap to the target length;
   - the sequences and the scale of the shots;
   - what is running and what is out of date;
   - the cost, and what remains under the caps;
   - the edits and the feedback.

   Claude ends with what comes next, according to the lowest rung: `/video-decoupage` or `/video-animatique` for written shots, `/video-plans` to animate, `/video-son` for the sound, `/video-montage` then `/video-master` to release the film. It also gives you the project's address in the workshop.

## What it creates for you

- A progress report in the conversation: the length, the progress of the shots, what is running, what is out of date, the cost against the caps, the versions, the pending feedback and the storage
- The next step, named with its command, and the project's address

This command reads and reports: it generates nothing, validates nothing and relaunches nothing.

## Prerequisites

- Node.js on your computer
- The workshop linked to Claude Code (otherwise Claude goes through `/video-connect`)
- A video project in the workshop
