# /video-son

Makes the sound of a sequence in the workshop: the voices placed and checked, the lips resynced to a respoken line, the sound effects, the ambiences and the music, the levels measured, then the padlock on the validated sound.

## When to use it

When the shots of a sequence are animated and you want to make its sound. You can also ask for it in your own words: "the sound of the sequence", "add an ambience", "compose the music", "sync the lips".

Claude cannot listen: it tells you what it measures, and your ear is the judge. Every generation is paid for (a voice, a sound, a piece of music, lips): Claude gives you the quote, then waits for your yes.

What you can specify when you launch it:

- **The project**: the film concerned.
- **The sequence**: the one whose sound you are making.

## How it works

1. **The state of the sound**: Claude reads the sequence and its lines. A sequence whose sound is already validated is padlocked: the workshop refuses any change to it, from Claude as from you (the shots and their cuts, the lines, the sounds, translation, dubbing, lips). Only the order of the sequences in the film and freezing an edit remain possible. To retouch it, you are the one who reopens it in the workshop.
2. **The voices**: each line of a character is spoken in their voice, placed at the planned moment in its shot. Claude checks each voice: what was actually said, its duration, its level. Other routes exist: a whole recording of your actors, which the workshop transcribes and splits into lines (a small cost; Claude imports it); the recording of a single line, as is (free) or converted to the character's voice (paid), which Claude places from your file, or you do in the workshop's Son panel; taking the sound of the take, isolated and brought to the character's timbre (paid); or speaking the sequence in one go, in a single multi-voice generation (paid), for a dialogue that flows.
3. **The lips**: a respoken line no longer matches the lips of its take. For a shot where the mouth is on screen, Claude builds the voice synced to the take, then has the lips redone by Kling (at fal). The price: $0.014 per second, in 5-second slices, for a take of 2 to 10 seconds in 720p or more. The redone take replaces the shot's take. On a shot already validated, it arrives among its takes without replacing anything: Claude validates it if you prefer it.
4. **Sound effects, ambiences, music**:
   - the setting's ambience, made once and for all in the universe, looped under the whole sequence;
   - a sound effect or an ambience you describe, with its duration;
   - the music, composed at the tempo you choose. The project's themes can be reused. It lowers by itself under the voices, and its beats snap the cuts.

   No music from the video model: takes are requested without music, and only the take's voice is kept, isolated.
5. **The levels**: Claude measures the sounds placed: voices between -24 and -14 LUFS, ambiences lower, peaks under -1 dBFS. It tells you what it measures; you listen.
6. **The padlock**: once you have listened and approved, Claude validates the sequence's sound, which gets padlocked. After that, cutting or retouching one of its shots, in the edit too, requires reopening it. What comes next: `/video-montage`.

## What it creates for you

- The voices of the lines, placed on the sequence's Voix track
- The takes with redone lips, for speaking shots where the mouth is on screen
- The setting's looped ambience, and the sound effects and ambiences you asked for
- The sequence's music, which lowers under the voices
- The record of the measured levels
- A sequence with validated, padlocked sound, once you have approved it

What is not done: no music from the video model is kept, and the sound is validated only with your agreement, after you have listened.

## Prerequisites

- A registered access to the workshop (`/start-hypermovie` or `/video-connect`)
- Node.js installed on your computer, and ffmpeg to measure the sounds
- In Mon compte: an ElevenLabs key, and a fal key to redo lips
- The voice of each character who speaks (`/video-voix`)
- Animated shots (`/video-plans`)
- Your yes on the quote for each generation
