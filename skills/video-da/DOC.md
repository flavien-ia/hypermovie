# /video-da

Chooses the animation style of your film by actually producing it: three leads of style and movement tried on the same benchmark scene, the bench of the video models on the same shot, then the locking of the animation frame.

## When to use it

When you want to decide what your film will look like and how it will move. You can also say "which animation style", "run the test bench" or "test the models".

Here, the art direction is an engineering decision: you choose the style that absorbs the limits of the video models, not only the one you like. Each lead is watched (its two key frames and its take) rather than described.

Everything is paid for: Claude announces the quote of each lead and the quote of the model bench, and waits for your yes before spending.

## How it works

1. **The benchmark scene**: a representative and demanding scene of the film (a dialogue, a movement, a setting), chosen with you. The path goes like this: the scenario, the breakdown of the benchmark scene, the art direction, the design, then the breakdown of the other scenes. The shots of the benchmark scene are therefore already broken down (`/video-decoupage`) and its characters exist in the world (`/video-personnages`); their multi-view sheets come afterwards, in the style chosen here.
2. **Three contrasting leads**: Claude proposes three leads that really differ, not three variants of one style. Each one states its animation profile (limited animation, animated comic, fluid 2D, stylised 3D, stop motion...), its texture, its palette, its way of moving and its robustness note: what it forgives the video models, and what breaks it. The three are placed together on the Canvas (the "Toile").
3. **The leads for real**: for each lead, on the same shot of the benchmark scene, Claude makes two key frames in medium quality, then a short five-second take as a draft (480p). A short draft take is enough to judge the movement.
4. **The model bench**: on the shot kept, one take per model in the workshop's catalogue. You watch them side by side in the workshop (Takes window, compare), and Claude watches them too. At the October 2026 bench, Seedance 2.5 held the style best and repeated a line given as reference; MiniMax H3 Max drifted after three or four seconds.
5. **The judgement**: an independent judge, blind, looks at the key frames and the contact sheets of the takes, and judges each lead on how it holds, its robustness, its singularity and its cost. Then you are the one who chooses.
6. **The locking**: this is what turns your choice into a rule.
   - The animation frame, written on the style sheet: what you never want to see.
   - The negatives: what keeps coming back and that you refuse (a slow zoom in, a pulsing light).
   - The default model and the working definition: the draft in 480p, then the final in 1080p on the validated shots.

Claude announces what comes next: the character sheets and the movement tests (`/video-design`), then the breakdown of the other scenes (`/video-decoupage`).

You can name the project and the benchmark scene when launching the command.

## What it creates for you

- Three style leads on the Canvas, each with its two key frames and its draft take
- The takes of the model bench, on the same shot, to compare in the workshop
- The animation frame, on the style sheet
- The negatives, the default model and the working definition

What is not done:

- The multi-view sheets and the movement tests of the characters: that is `/video-design`
- The other shots of the film are neither drawn nor animated

## Prerequisites

- An access to the workshop (otherwise `/start-hypermovie`)
- An OpenAI key for the key frames, and a BytePlus or fal key for the takes
- The means to pay for images and takes: this step costs money
- A broken-down benchmark scene (`/video-decoupage`), whose characters exist in the world (`/video-personnages`)
- Node.js on your computer (`/start-hypermovie` installs it if it is missing)
