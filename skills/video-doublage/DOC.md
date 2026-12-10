# /video-doublage

Makes your film speak other languages: the lines translated, dubbed with their character's voice, checked, the lips redone for mouths on screen, then the dubbing and the subtitles judged.

## When to use it

When you want your film in another language, dubbed or subtitled. You can also ask for it in your own words: "dub the film in English", "Spanish version", "the subtitles in...".

Claude cannot listen: the transcription gives the words actually spoken, and you judge the performance. Translating costs little, dubbing a little, redoing lips more: Claude gives a quote at each step, then waits for your yes.

What you can specify when you launch it:

- **The project**: the film concerned.
- **The language**: the one the film should speak.
- **The episode** (`--episode`): on a series, the episode concerned; Claude then translates and dubs only its sequences.

## How it works

1. **The film's languages**: Claude reads the film's settings and adds the requested language. Its subtitles come with the translation, its dubbing when it is launched. A sequence with validated sound is padlocked: the workshop accepts no translation, dubbing or lips in it until you reopen it.
2. **Translating**: sequence by sequence. The translation keeps the length (a line must fit in the time of its voice), each character's register and the universe's proper names. What sounds wrong can be retouched by hand. A translation made on a text that has changed since has to be redone: Claude runs the sequence's translation again, which only redoes the lines never translated and those whose text changed (your retouches stay). Translating everything again, retouches included, is only done with your agreement. A line whose translation is out of date is not dubbed until it is translated again.
3. **Dubbing**: each translated line is spoken in its character's voice (the same voice, in the other language), placed on that language's Voix track, in place of the original voice. For each dubbed voice, Claude gives you the transcription (the words actually said) and how far it runs over its slot. A voice that runs over calls for a tighter translation, not a longer shot. A single line can be dubbed again.
4. **The lips**: only mouths on screen are redone, with Kling. For each shot concerned, a take of 2 to 10 seconds, in 720p or more, at $0.014 per second in 5-second slices. Claude builds the dubbed voice synced to the take, then has the lips redone. The take with redone lips becomes the shot's take in that language; the original version does not move. The workshop's Son panel does the same thing, shot by shot.
5. **Judging and watching**: one judge examines the dubbing (the text, the duration, the lips, the adaptation), another the subtitles. The dubbed version is watched in the workshop's Aperçu ("Doublée : ..."); a viewing link in that language shows it; the master renders it (`/video-master`). An edit has only one master, with no language: attaching the dubbed master to the edit replaces the original one, and Claude tells you beforehand.

## What it creates for you

- The language added to the film, with its subtitles
- The translated lines, which can be retouched by hand
- The dubbed voices of each line, on the language's Voix track, with their transcription and how far they run over
- For shots where the mouth is on screen: a take with redone lips in that language, if you accepted the quote
- The judgement of the dubbing and the subtitles
- A dubbed version that can be watched in the Aperçu

What is not done: the original version (its voices, its takes) is not modified, and no shot is lengthened to fit a voice that is too long.

## Prerequisites

- A registered access to the workshop (`/start-hypermovie` or `/video-connect`)
- Node.js installed on your computer, and ffmpeg to build the synced voices
- In Mon compte: an OpenAI or Anthropic key (translating), an ElevenLabs key (dubbing), and a fal key to redo lips
- Lines placed in the sequences, and the voice of each character who speaks (`/video-voix`)
- Your yes on the quote for each step
