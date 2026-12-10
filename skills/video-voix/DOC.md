# /video-voix

Runs the voice casting of your film, series or teaser: for each character who speaks, three described voices that you listen to and choose between, a voice from a file you hold the rights to, or a voice from your own ElevenLabs account. Also sets the voice bible and the lexicon that says how proper names are pronounced.

## When to use it

Before having the lines spoken. You can also say "find Eva's voice", "voice casting", "we need voices for the characters", "the voice bible" or "how they speak". If you name a character when launching the command, Claude starts with them.

Three rules hold all along:

- Voices of your own: never the clone of a real person. A voice from your own ElevenLabs account is allowed, including a voice from the public library that you added there yourself.
- A voice belongs to the character and follows them in every film and every series of the world. A variant (an outfit, an age) inherits the character's voice, unless it has its own.
- You are the one who chooses a voice, by ear. Claude proposes and has you listen; it keeps or retains nothing without your explicit choice.

## How it works

Claude shows progress as a short checklist, one character per line.

1. **The workshop and the key**: Claude checks the access to the workshop and your ElevenLabs key. Without it, the workshop refuses to describe a voice, to keep a proposal, to check or link a voice from your ElevenLabs account, and to make a voice speak. What remains possible: uploading a voice from a file, listening to and applying an effect, adjusting and storing the voices, and the lexicon. Claude tells you so in one sentence and sends you to "Mon compte" (My account) in the workshop (HyperMovie tab). It never asks for the key in the conversation.
2. **Who speaks**: Claude rereads the characters of the world and the voices already stored, then lists those who speak in the scenario and do not have a kept voice yet.
3. **The voice bible**: before the timbre, the way of speaking. The level of language (and where it comes from), the rhythm, what each one never says, their tics, what gives them away. It is filled in with you, then goes before an independent judge, blind: each sample line, without the name, must give away who is speaking. It then becomes a text of the project, which the breakdown (`/video-decoupage`) rereads before writing the lines. A teaser without voices does without it.
4. **The description**: for each character, two or three sentences drawn from their sheet and the scenario: the age, the register (low, medium, high), the timbre (clear, husky, hoarse), the accent, the way of speaking (the pace, what it holds back). Their voice, not their appearance. Claude shows it to you and adjusts it with you. It also writes the benchmark line, at least one hundred characters, that each proposal will say: by default a sentence where the character introduces themselves, better a real line that shows their acting.
5. **Three proposals**: this costs a few cents on your ElevenLabs key, and Claude waits for your agreement. The three proposals are downloaded to your computer; Claude tells you where to find them and asks you which one to keep. If none fits, you rework the description together and it launches three more. The first voice kept for a character becomes theirs; the following ones remain candidates, and one of them becomes theirs if you ask.

   Two other paths lead to a voice:
   - **From a file**, only if you hold the rights to that voice. Claude shows you the attestation sentence and waits for an explicit yes: "J'atteste avoir les droits sur cette voix : ce n'est ni une voix de bibliothèque, ni la voix d'une personne réelle sans son accord écrit." (I attest that I hold the rights to this voice: it is neither a library voice nor the voice of a real person without their written consent.) The file must last ten to thirty seconds, with a single voice and no music. It becomes the benchmark, on the storage of the owner of the world: nothing is sent to ElevenLabs at that moment. The voice is cloned in the ElevenLabs account of whoever makes it speak, at the first try (no credit used, but it takes a custom voice slot of their subscription).
   - **From your ElevenLabs account**: a voice you already have in "My Voices" (its identifier is copied with "Copy voice ID"). A voice from the ElevenLabs public library works too, once you have added it yourself to your account. Your ElevenLabs key is needed, even to check. Claude checks that it is there, then links it to the character, without spending anything. Its preview becomes the benchmark; on your side, the voice speaks as it is, without cloning.
6. **The try**: Claude has the voice say a real line of the scenario, with its stage direction (calm, worried…). Along with the sound it receives a control transcription, what is actually heard: if a word differs (a proper name said wrong), you move on to the lexicon. If the acting is off, it adjusts it with you: a low stability makes the voice act more, a high stability keeps it even, and the speed goes from 0.7 to 1.2. A one-word line comes out badly: a sentence is better. A voice can also be renamed.

   **The effect** is applied to every line said by the voice (a robot, a little girl, a giant). Six sliders, neutral by default: the pitch, the voice size (the timbre), the breadth of the melody, the robot, the robot's note and the echo. Claude has you listen to it before applying it, and it is free: on the last try, otherwise on the first twenty seconds of the benchmark. Changing the effect makes the lines already said with this voice "périmées" (out of date): Claude tells you so beforehand. An effect can be kept as a preset, your own in this world, and later applied to another voice: it is copied there, so removing the preset does not change the sound of any voice.

   **The trash**: at your request, a candidate voice goes to the trash. Nothing is erased, neither the voice nor its benchmark, and it can come back among the candidates.
7. **The lexicon**: for each proper name of the world that risks being said wrong (acronyms, invented names, foreign names), Claude proposes a spelling to say: "HELO" is said "Hélo", "Gurugram" is said "Gourougram". Each line goes through it before being spoken. The new lexicon replaces the old one: Claude always starts from the existing one.
8. **The review**: one line per character, with the name of their kept voice, or what is missing. Claude reminds you that voices can also be adjusted in the character's sheet, in the world, and that the lines are spoken in the editing table (Sound tab of a shot) or with `/video-animatique`.

## What it creates for you

- The voice bible, as a text of the project
- In the world, for each character who speaks: their kept voice, with its description and its benchmark, and the candidate voices
- The acting settings and the effect of each voice, and your effect presets
- The pronunciation lexicon of the world
- On your computer: the casting proposals, the tries and the effect previews, to listen to again

What is not done:

- No scene line is spoken or placed in the film: that is the editing table or `/video-animatique`

## Prerequisites

- An access to the workshop (otherwise `/start-hypermovie`)
- An ElevenLabs key in "Mon compte" in the workshop, HyperMovie tab (without it, you can upload a voice from a file, adjust the voices and the lexicon, but neither create, link nor make a voice speak)
- The characters in the world and a scenario that says who speaks
- Node.js on your computer (`/start-hypermovie` installs it if it is missing)
