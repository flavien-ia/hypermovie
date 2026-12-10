# /video-adapter

Adapts a comic album of your world into a film, scene by scene: each scene of the album becomes a scene on the Canvas and a sequence, each panel a shot, each lettered line a line to be spoken, given back to its character. Nothing is generated.

## When to use it

When you want to draw a film from an album already made in the workshop. You can also say "adapt the album" or "make the film of the comic".

The adaptation costs nothing: a good reason to start there. The film and the album share the world (the characters, the settings, the styles, the voices): one world, several works.

An album can only be adapted if it shares the film's world and your workshop account has the right to read it. Otherwise, Claude offers you to create the film on the album's world, with `/new-video`.

## How it works

1. **The film and the album**: Claude lists the albums this film can adapt.
2. **The choice of scenes**: the list gives each scene of the album, its number of pages, and those already adapted. Claude offers to adapt everything, or only the scenes you choose. A scene without a page is skipped: it would give an empty sequence. Claude adapts the scenes one by one.

   Each adapted scene says how many shots, images and lines it produced. The key frames are the album's panels, set in the screen format on a background drawn from themselves: they are provisional, to be redrawn in the film's format with `/video-animatique`. A panel whose shape is not known is cropped roughly: Claude checks them.
3. **The rereading and the translation**: what a comic says by ellipsis, a film must show over time. For each adapted sequence, Claude:
   - rereads the breakdown: a full-page panel becomes a shot that lasts, a run of small panels a quick succession;
   - spots the ellipses (a move, a gesture, a lapse of time between two panels) and proposes the shots that show them;
   - takes up the captions and boxes, which have become voice-overs ("Récitant", the narrator): it keeps those that serve, or has the sound carry them;
   - checks that each line has its character, and states for each one whether it is on screen, off screen or in voice-over.

   The adaptation then goes before an independent judge, blind (faithfulness, ellipses, duration, cinema), then the breakdown before a second one.

Claude announces what comes next: the voices of the characters (`/video-voix`), then the animatic (`/video-animatique`).

You can name the film project and the album when launching the command.

## What it creates for you

- On the Canvas: one scene per adapted scene
- In the Sequence view: one sequence per scene, one shot per panel, with the panel's image as a provisional key frame
- The lettered lines, given back to their character, and the captions turned into the Narrator's voice-overs
- The shots proposed to show the ellipses

What is not done:

- No image is generated and no take is animated: the key frames remain provisional until `/video-animatique`
- The lines are not spoken

## Prerequisites

- An access to the workshop (otherwise `/start-hypermovie`)
- A comic album in the same world as the film, that your account has the right to read
- Node.js on your computer (`/start-hypermovie` installs it if it is missing)
