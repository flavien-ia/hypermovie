# /new-video

Creates a video project in the workshop: a film, a series (one season) or a teaser, with its working title, its world, its screen format, its frame rate and its target length.

## When to use it

When you want to start a film, a series or a teaser. You can also say "new film", "new series", "let's make a teaser" or "I want to make the trailer for…".

Beforehand, the workshop must be linked to Claude Code, which `/video-connect` does (or `/start-hypermovie`, which gets everything ready).

You can give everything when you run it, or nothing: Claude only asks for what is missing, one question at a time.

- **The working title**: you write it right after the command.
- **The kind**: `--kind` followed by `film`, `serie` or `teaser`.
- **The screen format**: `--format` followed by `16:9`, `9:16`, `1:1` or `2.39:1`.
- **The frame rate**: `--fps` followed by `24` or `25`.
- **The target length**: `--duration` followed by a number of seconds.

## How it works

1. **Is the workshop answering?** Claude checks that it has access to your workshop. If not, it tells you to type `/video-connect` and stops there.

2. **The kind**: if it is not given, Claude asks you: film, series or teaser?
   - a film is a work in one piece;
   - a series is a season, which will contain episodes: the target length is then that of one episode;
   - a teaser is a trailer of 40 to 60 seconds, cut to music, to make people want a work (often without voices).

3. **The working title**: if it is given, Claude takes it. Otherwise, it asks you for it, in one question. It can be changed in the workshop at any time.

4. **The world**: it is the project's shared library: its characters, its settings, its style references. A teaser or an adaptation reuses the world of the original work. Claude looks at your projects: if one of them carries the world you want (a comic you are making the teaser for, for example), it offers to reuse it. Otherwise, the workshop opens a new world, named after the project.

5. **The screen, the frame rate, the length**: only what you did not give, with the default value first.
   - the screen format: 16:9 (the default, the wide screen), 9:16 (the vertical format of social networks), 1:1, or 2.39:1 (cinema scope);
   - the frame rate: 24 frames per second (the default, cinema) or 25 (European television);
   - the target length, in seconds (of one episode for a series): it is the target for the edit and the basis for the estimate. The brief can set it later.

   Everything can be changed afterwards in the film's settings.

6. **The creation**: Claude creates the project in the workshop and gives you its address. If the creation fails, it tells you the error and stops: it does not try again, so as never to create two projects from one request. If the tutorial is on, Claude tells you which step of the path you are at; the step ticks itself once the project exists. On a series, episodes are added with the scenario (`/video-scenario` writes their sheets), or one by one.

7. **What comes next**: Claude announces it. First `/video-brief` (what is being told, to whom, and what it will cost), then the story, with `/video-scenario`, or `/video-adapter` to start from an album of the world. For an edit made elsewhere, it is `/video-importer`. To be guided step by step, `/tuto-hypermovie`.

## What it creates for you

- A video project in the workshop, with its working title, its kind and its address
- Its world: a new world named after the project, or the world of one of your projects, reused
- Its starting settings: the screen format, the frame rate and, if you gave it, the target length

What is not done:

- The brief does not start by itself: it is the next command, `/video-brief`
- On a series, no episode is created at this stage

## Prerequisites

- Node.js on your computer
- An access to the workshop, set up by `/video-connect` or `/start-hypermovie`
