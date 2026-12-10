# /video-brief

Sets the starting point of a film, a series or a teaser: what is being told, to whom, on which channel, in how much time, at what distance from the subject, with which animation profile, and what it will cost. Then sets up the project in the workshop.

## When to use it

At the very beginning of a video project, when you have an idea or a reference document (a report, a study). Most often, right after `/new-video`. You can also say "I want to make a film about…" or "let's start from this report".

Nothing is written yet at this stage: this is the moment to settle what will drive everything else.

You can give two things when you run it: the project concerned, and the location of a source document on your computer (without a document, you start from your idea).

In guided mode, Claude asks you the questions one by one, in order, and you answer. In automatic mode (`--auto`), it answers them itself and justifies each answer in the project's journal.

## How it works

1. **The workshop and the project**: Claude checks that it has access to your workshop, otherwise it sends you to `/video-connect`. Then it looks at your video projects. If there is none, you first go through `/new-video` (kind, format, frame rate, target length), then come back here. If you have several and named none, Claude asks you which one.

2. **Where you start from**: two cases.
   - You have a reference document: Claude reads it in full, then draws the architecture of the message from it: the theses, each with its weight (untouchable, important, contextual); the data that matter; the internal tensions of the source, the best dramatic fuel; the audiences. This architecture is written in the workshop, as a text of the project.
   - You have a free idea: Claude has you clarify it in a short conversation.

3. **The questions that matter**: one at a time, in this order.
   - **Who you are talking to**: age, familiarity with the subject, what these viewers think of it.
   - **Where it is watched**: a cinema, a platform, social networks in vertical format (9:16), an exhibition screen. The channel decides the screen format and the length as much as the budget does. The planned languages (subtitles, dubbing) are said now.
   - **The length**: a short film of 3 to 10 minutes, episodes of 5 or 22 minutes, a teaser of 40 to 60 seconds (without voices: image and music only, a rhythm that speeds up).
   - **The transposition distance**: the choice that drives everything else. Claude offers you all four, each with a short pitch written for your subject, recommends one, and you decide.

     | Distance | What it is | Its strength | Its risk |
     |---|---|---|---|
     | Embodied didactic | real or realistic characters in the world of the subject: you show the thing | immediate credibility | boredom |
     | Realistic fiction | an invented story that dramatises the conclusions | identification | the subject may fade |
     | Genre allegory | an invented world that says the same thing as the message | memorability, freedom | the viewer may miss the target |
     | Mythopoetic | fable, tale, myth: you make a myth of the subject | reach and lasting power | losing the point |
   - **The animation profile**: each profile carries a robustness rating, meaning what it forgives the video models. You choose the one that absorbs their limits: limited animation or an animated comic forgive more than fluid 2D.

     | Profile | What it is | Robustness |
     |---|---|---|
     | Limited animation | few moving images, held poses, camera moves over the image | ★★★★★ |
     | Animated comic | the album's drawing, a few elements that come alive (the rain, a glance, a fabric) | ★★★★☆ |
     | Stylised 3D | volumes, light, texture of a computer-animated film | ★★★☆☆ |
     | Stop motion | modelling clay, puppets, frame by frame | ★★★☆☆ |
     | Fluid 2D | traditional animation, everything moves | ★★☆☆☆ |
     | Live action | the photographic image | ★★☆☆☆ |

4. **The estimate**: Claude gives you a range, never a single figure, and tells you what makes it vary (the number of rounds per shot). The orders of magnitude, measured in October 2026:
   - a shot lasts 4 seconds on average;
   - two draft takes (480p), at about $0.10 per second;
   - the chosen take rendered as the final version (1080p), at about $0.52 per second (Seedance 2.5, for a 16:9 screen);
   - two images per key frame, for about $0.04 to $0.08;
   - the voices, at about $0.10 per spoken minute.

   A 5-minute episode, about 75 shots, comes to around $200 to $300 of animation, not counting the final enlargement. These amounts are paid with your own keys.

   Claude also suggests the project's caps: the number of rounds per shot, the budget of a sequence, the budget of the project. They stop the work before the spending.

5. **Setting up the project**: Claude sets in the workshop the screen format, the frame rate, the target length, the languages and the caps. It writes the brief as a text of the project: it is the one the following commands read again, and the one the workshop's Guide recognises. It also places it on the Canvas ("Toile"), as one note: the audience, the channel, the length, the distance, the profile, the estimate. It records in the project's journal the chosen distance, the three set aside and why, and the first open questions.

   On a series, the project also receives its bible: the concept, the format, the tone, the arcs of the season. `/video-scenario` will complete it.

6. **What comes next**: `/video-univers` for the world, `/video-scenario` for the story, or `/video-adapter` if an album of the world already exists.

## What it creates for you

- The project's settings in the workshop: screen format, frame rate, target length, languages and caps
- The brief, as a text of the project, read again by the following commands
- The architecture of the message, as a text of the project, if you started from a document
- In the project's journal, the chosen distance and those set aside, and the open questions
- A note on the Canvas that sums it up: the audience, the channel, the length, the distance, the profile, the estimate
- On a series, the season's bible
- In automatic mode, in the project's journal, the justification of each answer

What is not done:

- The story is not started: no world, no characters, no scenario
- Nothing is generated, so nothing is spent
- The announced cost is a range, not an exact amount

## Prerequisites

- Node.js on your computer
- The workshop linked to Claude Code (otherwise Claude sends you to `/video-connect`)
- A video project in the workshop (otherwise, you first go through `/new-video`)
