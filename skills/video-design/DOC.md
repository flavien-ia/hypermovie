# /video-design

Prepares the characters and the settings to play in a film: multi-view sheets that hold a character from every angle, the settings seen along both axes, and a movement test to judge how a character moves before they play in a shot.

## When to use it

Once the style is locked by `/video-da`, before the characters play in shots. You can also say "the character sheets", "test how he moves" or "the setting from another angle".

A comic character holds on a panel; a film character must hold when they turn around. The references of a film therefore cover the angles and the movement.

Each movement test is paid for: Claude announces the quote and waits for your yes. The sheets and the views of the settings, you make them in the workshop: Claude does not generate them.

## How it works

1. **The multi-view sheets**: for each character who plays, a sheet from the front, in profile, from the back and in three-quarter view, in the style locked by `/video-da`. You make it in the workshop, in the character's sheet (their images). It joins their reference images, and the one used by default is marked. A sheet already made elsewhere, Claude can add it to the character's sheet without spending anything. The character's repeated traits say what the images do not guarantee.
2. **The settings along two axes**: for each setting filmed in both directions (a shot and a reverse shot), two views, one per axis, in the images of the setting's sheet, made in the workshop or added by Claude. Without them, the model invents the reverse shot, and the continuity breaks.
3. **The movement test**: the workshop's laboratory animates a reference image of the character with their way of moving, outside any sequence (a five-second take in 720p, with Seedance 2.5). Claude follows the laboratory's tries and watches the video when it is there, for the movement and the characters; you judge the gait and the gesture. If it is off, you correct the way of moving (in `/video-personnages`) rather than trying again identically.

Claude announces what comes next: the breakdown of the other scenes (`/video-decoupage`), then the voices (`/video-voix`) if not done yet.

You can name the project, and a character or a setting, when launching the command.

## What it creates for you

- For each character who plays: their multi-view sheet among their reference images, with one image marked as default
- For each setting filmed in both directions: one view per axis
- In the laboratory: the movement tests, with their video

What is not done:

- The way of moving is not written here: it comes from `/video-personnages`
- The sheets and the views of the settings are not generated: you make them in the workshop
- No shot of a sequence is drawn or animated

## Prerequisites

- An access to the workshop (otherwise `/start-hypermovie`)
- The style locked with `/video-da`
- A BytePlus or fal key for the movement tests, and an OpenAI key in "Mon compte" (My account) for the images you make in the workshop
- The means to pay for the movement tests: this step costs money
- Node.js on your computer (`/start-hypermovie` installs it if it is missing)
