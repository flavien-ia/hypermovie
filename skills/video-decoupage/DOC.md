# /video-decoupage

Writes the technical breakdown of a sequence, shot by shot, with its dialogue in the same block, then has it checked and judged before the first key frame.

## When to use it

When a sequence must move from the story to the shots, before the animatic. You can also say "break down the sequence" or "do the technical breakdown".

The breakdown costs nothing: this is where you take your time.

## How it works

The sequence opens on its context (the place, the time of day, who is there, the register), then each shot is written as a block:

```
SHOT 4 · 8 s · close shot · static
[Action, in one or two sentences, in the present tense]
Little girl (softly, to herself): I have to make it…
[Sound: crackle of soldering, muffled breathing]
[Why this shot: we see her alone with her ambition]
```

Each shot states its duration, its size, its angle, the camera movement, the action in the present tense, its lines (none, one or several, each with its character and its delivery), its sound, and why it exists: a shot that cannot answer is cut.

Claude follows rules of the craft. They are recipes, not laws: a deviation that is motivated and noted is not a mistake.

- **The duration**: a shot with dialogue lasts at least as long as its lines; beyond eight seconds, the coherence of the video models degrades.
- **The variety** of sizes, angles and movements. Claude avoids the tics of generated video: everything in slow push-in, all shots of the same length, the opening on a wide aerial shot, the mechanical shot and reverse shot, slow motion everywhere.
- **The robustness**: no more than two or three characters acting in a shot; hands and fine interactions are framed wide or suggested.
- **The mouth**: each line states whether it is on screen, off screen or in voice-over. Only on-screen mouths need synced lips, and will have to be redone for dubbing.
- **The continuity**: the axis (the 180-degree rule), the eyelines, the light, the costume, the props.
- **One-word lines** get lost (the model invents): Claude fleshes them out ("When is that?" rather than "When?").

1. **The writing**: Claude rereads the sequence, then writes it in one go: the shots and their lines arrive together, matched with what already exists (a line already spoken keeps its voice). It can also add or touch up a single shot, or a single line.
2. **The check**: an automatic check rereads the sequence. Claude corrects the errors (a shot shorter than its lines, a line without a character) and weighs the points of attention. Then an independent judge, blind, looks at the grammar, the continuity, the robustness and the necessity of each shot, and a second one at the dialogue.

Claude announces what comes next: the animatic (`/video-animatique`), the key frames and the voices, to see the film in still images.

You can name the project and the sequence (or the scene) when launching the command.

## What it creates for you

- In the Sequence view: the shots of the sequence, each with its breakdown (duration, size, angle, movement, action, sound, reason to exist)
- The lines of each shot, given back to their character, with their delivery and their mouth

What is not done:

- No key frame is drawn and no take is animated
- The lines are not spoken: that is `/video-animatique`

## Prerequisites

- An access to the workshop (otherwise `/start-hypermovie`)
- A sequence to break down, and the characters who speak in it in the world
- Node.js on your computer (`/start-hypermovie` installs it if it is missing)
