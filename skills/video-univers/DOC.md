# /video-univers

Sets up the world of a film, a series or a teaser in the workshop: its characters, its settings and its world prompt, then what the film needs beyond the drawing (the sound ambience of the settings, the bank of reusable shots).

## When to use it

After the brief, when you want to build or complete the world of your film. You can also say "the world of the film", "the ambience of this setting" or "the shot bank".

The project's world was chosen when it was created, by `/new-video`: that of an existing work, or a new world. This command does not change it, it fills it. The way the characters move is set with `/video-personnages`, the style's animation frame with `/video-da`.

The world is the shared library: a film opened on the world of a comic finds its characters, its settings, its styles there. One world serves several works, the comic today, the film tomorrow, without duplicating anything. If your project reuses the world of a comic, much of it is already there: this command adds what is specific to the film.

You can name the project when you run it.

## How it works

Claude talks to you about the world ("Eva walks fast, shoulders forward"), never about entries or identifiers.

1. **The world**: Claude checks that it has access to your workshop (if not, it tells you to type `/video-connect` and stops), then reads what the project's world contains. A new, empty world is filled with its entries: the characters, the settings, the style boards, the texts.
   - Each character receives its traits, in words. They matter more than it seems: they are given back to the model at every generation. Reference images are not enough to hold a character; saying it again in words is what holds it.
   - A character or a setting is a parent entry (its identity, in words) and variants (the concrete side: a costume, an age, the inside and the outside of the same place). Images live in the variants; a new entry is born with its "Par défaut" (Default) variant. The same place seen from several angles is one setting with several variants, not several settings. A recurring object (a watch, a bag) is filed as a setting.
   - An image already made (a model sheet, a painted setting) is added to an entry without generating anything.
   - The world map has its own category: where the places are in relation to each other, the routes, the distances. It keeps establishing shots and journeys consistent from one episode to the next. Claude first writes its layout in words, has you validate it, and only then comes the image.

2. **The world prompt**: the laws of the world, its constraints, its positioning, written as an instruction to give to an AI. It can be read in the world's "Prompt" tab, and applies to all the works of the world.

3. **What is set elsewhere**: a character's way of moving belongs to `/video-personnages` (and its movement test to `/video-design`), the style's animation frame to `/video-da`. If one is missing, Claude tells you and names the command; it does not write it here.

4. **The ambience of the settings**: one sound ambience per setting, 5 to 30 seconds long, made to loop. Two ways to give one:
   - having it made: it is an ElevenLabs sound effect, paid with your key. Claude tells you what it costs and waits for your yes before making it;
   - adding it from a file, a sound made elsewhere that you hold the rights to: nothing is generated, nothing is paid to ElevenLabs.

   An ambience does not place itself under the sequences: Claude places it under each sequence set in that setting, where it loops over the whole length of the sequence.

5. **The voices**: voice casting is the job of `/video-voix`, because the voices belong to the characters, in the world. If characters speak and have no voice, Claude reminds you.

6. **The shot bank**: a shot put in the film's bank (the establishing shot of a place, a title sequence, a cutaway) can be reused in any sequence of the film. You put it there in the workshop, from the shot's menu ("Mettre dans la banque du film", put in the film's bank), or Claude does it for you. Claude shows you the bank and can place one of its shots in a sequence.

7. **The judgement and what comes next**: Claude has the world judged by a judge who reads it blind, on originality and embodiment, and on consistency as soon as a bible exists. Then it announces what comes next: `/video-personnages`, `/video-scenario`.

## What it creates for you

In the project's world, depending on what was missing:

- The entries of the characters and the settings, with their variants and their traits in words
- The reference images you added
- The world map, its layout in words first
- The world prompt
- The sound ambiences of the settings, those you accepted or added

In the film:

- The ambiences placed under the sequences set in their setting
- The shots put in the bank, and those reused in the sequences where you wanted them

What is not done:

- The characters' way of moving: that is `/video-personnages`
- The animation frame: that is `/video-da`
- Voice casting: that is `/video-voix`
- The story: that is `/video-scenario`

## Prerequisites

- Node.js on your computer
- The workshop linked to Claude Code (`/video-connect`)
- A video project in the workshop
- An ElevenLabs key in "Mon compte" (My account), to make the ambiences (not to add one from a file)
