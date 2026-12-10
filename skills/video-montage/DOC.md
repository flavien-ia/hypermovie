# /video-montage

Edits the film in the workshop: the order of the sequences, the cuts and the entry points of the takes, the durations, the fades, the title cards and the credits, the "previously" of an episode, then the rhythm measured and judged.

## When to use it

When the sequences exist and you want to assemble them into a film, or tighten an edit. You can also ask for it in your own words: "edit the film", "tighten the rhythm", "add a title card", "the credits".

Editing costs nothing: it can be done and undone. Ctrl+Z, in the workshop, undoes your own actions, not what Claude did: to go back on one of its cuts, ask it, it notes the previous value so it can put it back. Claude talks to you in seconds, cuts and breathing room, never in identifiers.

What you can specify when you launch it:

- **The project**: the film concerned.
- **The episode** (`--episode`): on a series, the episode to edit.

## How it works

1. **The film as it is**: Claude reads the assembled film and runs the video check, which measures the duration of each shot, the gap with the target duration and the density of speech. You watch the film in the workshop's Aperçu: the best state of each shot, the animatic alone, or only what is validated.
2. **The order and the cuts**:
   - the order of the sequences;
   - the duration of a shot;
   - the part of the take the shot plays, in seconds within the take: trimming destroys nothing;
   - a shot split in two, or moved;
   - fades to black or to white, at the start or end of a shot, with their duration.

   A sequence with validated sound is padlocked: nothing in it is cut, trimmed or moved until you reopen it. The order of the sequences can always be changed.
3. **Title cards, credits, previously**:
   - a title card (a composed text, a date, a place) or credits are placed from the workshop's fan menu, with "+ Carton" and "+ Générique";
   - the previously of an episode is assembled from the validated shots of past episodes, each one shortened. Claude can compose it on its own, or with the shots you choose and a maximum duration per shot.
4. **The rhythm**: a judge examines the pulse, the density and the duration of the film, based on the measurements. Claude reworks the cuts it points out. The target duration is a commitment: more than 10% off is discussed with you.

What comes next: `/video-audit`, then `/video-master`.

## What it creates for you

- The film edited in the workshop: the order of the sequences, the durations, the cuts, the entry and exit points in the takes, the fades
- The title cards and credits, if you placed them
- The previously of the episode, for a series
- The judgement of the rhythm, and the cuts reworked

What is not done: no take is destroyed or regenerated, and nothing is spent.

## Prerequisites

- A registered access to the workshop (`/start-hypermovie` or `/video-connect`)
- Node.js installed on your computer
- Sequences in the project; for a previously, validated shots in past episodes
