# /video-animatique

Makes the animatic of a sequence already broken down in the workshop: from its breakdown, the lines spoken in the characters' voices, then a key frame drawn for each shot. The sequence then plays as still images, with its voices: the whole film before animating.

## When to use it

When a scene is broken down (`/video-decoupage`) and you want to see it before paying for animation. You can also ask for it in your own words: "make the animatic", "draw the key frames", "put the scene into images".

A shot goes through four states: written (a place, a duration, its breakdown), key frame (a validated image), animated (a validated take), sound (its lines spoken and placed). The animatic brings the whole sequence to the key frame stage, with its voices. You watch it, you correct it, and only then do you animate (`/video-plans`): this is where rhythm and cost are won.

A sequence adapted from an album of the universe (`/video-adapter`) already arrives as an animatic: its shots carry the album's panels as images, and its lines carry the bubbles. You pick it up here to watch it, cut, redraw what needs redrawing and have the lines spoken.

What you can specify when you launch it:

- **The project**: the film concerned.
- **The sequence or the scene**: a sequence already broken down, or the scene it comes from. A scene without a sequence, or a sequence without a breakdown, goes through `/video-decoupage` first.

## How it works

1. **The workshop and the keys**: Claude checks your access and your keys (storage, OpenAI for the key frames, ElevenLabs for the lines). Without access, it has you connect the workshop (`/video-connect`). A missing key is pasted into Mon compte, on the workshop, never into the conversation.
2. **The sequence**: Claude takes the sequence you named, or that of your scene. If it does not exist or is not broken down, it stops and sends you to `/video-decoupage`. It also reads the project's universe: the characters, their variants and the settings.
3. **The breakdown reread**: Claude shows you as a list the breakdown already in place (for each shot, its size, its angle, its movement, its action, its sound, its reason and its duration), without rewriting it. A small retouch is free and reversible: a shot can be corrected, moved or removed. A scene to break down again goes back through `/video-decoupage`.
4. **The lines**: every character who speaks must have their voice (otherwise `/video-voix` first). The lines come from the breakdown; if one is missing, Claude places it on its shot, with a performance note and the moment it falls. Claude announces the cost (a few cents for a whole scene, on your ElevenLabs key) and waits for your agreement before having them spoken. Each voice is placed on the Voix track, at the planned moment in its shot; the shot gets longer if the voice runs over. Claude compares what was actually said with the text: a word that differs is corrected in the lexicon (`/video-voix`), then spoken again. A one-word line works badly: a sentence is better.
5. **The key frames**: for each shot, Claude picks its references from the universe. It casts the variant (the outfit, the age) rather than the character, and the setting. The image starts from the shot's breakdown, plus what is missing (the light, where everyone stands in the frame). No text in the image. By default, two images per shot, in medium quality, a few cents each. Claude announces the total (for example "12 shots, 24 images, about $1") and waits for your agreement. The images are drawn in parallel in the workshop, in one to three minutes.

   For a block of shots that take place in the same place at the same time, Claude prefers the storyboard: the key frames of two to twelve shots drawn in a single grid image (same light, same costumes, same settings), then cut up, one cell per shot. One image instead of twelve, and continuity that holds.
6. **Looking and choosing**: Claude looks at the images (the framing, the faithfulness of the characters, the continuity with the previous shot). The first key frame of a shot is validated automatically; if another one is better, it validates that one instead. A shot that does not work is redrawn with other details. A face that drifts is not kept: it would drift again in animation. The movement of a still image (the camera's push-in, the point it aims at) is set in the workshop, or by Claude; a focus placed high keeps heads in frame.
7. **The wrap-up**: the address of the sequence in the workshop, the number of shots, the duration, what is still only written, and what it cost. Claude suggests you watch it from start to finish before animating.

**When a generation fails.** It carries its course of action (reword, wait or stop), and Claude follows it.

## What it creates for you

- The sequence's breakdown, reread with you and retouched if needed
- The lines placed on their shots, spoken in their character's voice on the Voix track
- The key frames of each shot, including the one the shot plays
- A sequence that plays from start to finish as still images, with its voices

What is not done: the breakdown itself, which is the work of `/video-decoupage`, and animating the shots, which is the work of `/video-plans`.

## Prerequisites

- A registered access to the workshop (`/start-hypermovie` or `/video-connect`)
- Node.js installed on your computer
- In Mon compte: storage, an OpenAI key (the key frames) and an ElevenLabs key (the lines)
- A sequence broken down (`/video-decoupage`)
- The characters, their variants and the settings in the project's universe
- The voice of each character who speaks (`/video-voix`)
- Your agreement on the announced cost, before the lines and before the key frames
