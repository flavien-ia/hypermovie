# /video-personnages

Sets the characters of your film or series: their sheet, the traits each image must find again, their variants, their way of moving and the description of their voice to come.

## When to use it

When you want to know who plays in your film, or to create a specific character. You can also say "the characters of the film" or "create the character of…".

The method is the one of HyperBD (one contradiction per protagonist, forces embodied rather than a spokesperson), with what movement and voice add.

A character taken over from an album of the world keeps everything: its sheet, its images, its written voice. Claude only adds what the film requires.

## How it works

1. **What exists**: Claude rereads the characters of the world (and their variants) and the voices already stored.
2. **The sheet**: for each protagonist, an inner contradiction (what they want against what they need), their desire and what opposes it, what they keep quiet. The forces of the story are embodied by characters, never handed to a spokesperson. The sheets are placed together on the Canvas (the "Toile"), as proposals, and you are the one who decides. When you adopt a character, it is entered in the world. Only its name and its repeated traits go there; the contradiction, the desire and what they keep quiet stay on the Canvas, in its block.
3. **What the film adds**:
   - The repeated traits: what the model must find again in every shot (the face, the hair, the silhouette, the colours). Short, concrete, visual.
   - The variants: a costume, an age, a wound, each with its images. The variant is chosen shot by shot. You make these images in the workshop (the character's sheet); an image already made, Claude can add it to the sheet without spending anything.
   - The way of moving: the gait, the gesture, what is forbidden to them. It goes with every take. This is where it is written and corrected, even after a movement test from `/video-design`.
   - The voice: its description (the age, the register, the timbre, the accent) prepares the casting of `/video-voix`. Never the clone of a real person: a new voice, made for the character, or a voice from your own ElevenLabs account, including a voice from the public library that you added there yourself.
4. **The judgement**: an independent judge, blind, looks at the embodiment (shown rather than told), the originality and, as soon as a bible exists, the coherence with it.

Claude announces what comes next: the character sheets and the movement tests (`/video-design`), then the voices (`/video-voix`).

You can name the project, and a character, when launching the command.

## What it creates for you

- On the Canvas: the sheets of the characters, as proposals
- In the world: each character you adopted, with its repeated traits
- Its variants, its way of moving and the description of its voice

What is not done:

- No voice is created: that is `/video-voix`
- The images of the variants are not generated: you make them in the workshop
- The multi-view sheets and the movement tests are not done: that is `/video-design`

## Prerequisites

- An access to the workshop (otherwise `/start-hypermovie`)
- Node.js on your computer (`/start-hypermovie` installs it if it is missing)
