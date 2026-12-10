# /video-scenario

Writes the story of your film, series or teaser on the Canvas (the "Toile") of the workshop: the premise, the structure in acts, then the scenes with their planned duration. On a series, also the bible, the arcs of the season and the sheet of each episode.

## When to use it

Once the brief is set, when you want to build the story. You can also say "write the scenario", "the structure of the film" or "the episodes of the season".

Without a brief (the target duration, the audience, the distance), Claude first sends you to `/video-brief`.

## How it works

Everything happens on the Canvas, the shared space of the project, where you work with the mouse while Claude works on its side. It places its proposals in batches, so that they can be compared at a glance, and you are the one who decides. What it places arrives as a proposal (dashed outline): you adopt it, change it or discard it. Claude never validates in your place. A block you have validated, it no longer rewrites: it proposes alongside. A discarded block stays in the trash with its reason, and it does not place it again.

1. **The starting point**: Claude rereads the brief and what is already on the Canvas.
2. **The premise**: Claude places three leads together, each built from a different imposed angle. This is what prevents stopping at the first idea, which is almost always the most common one. It avoids the clichés you have not chosen. The leads go before an independent judge, blind, who looks at their originality and their dramaturgy. The judge advises, you are the one who chooses the premise: the one you keep receives the best of the discarded leads, and the discarded ones stay in the trash with their reason.
3. **The structure**: the acts first (the Canvas shows them as bands), then the scenes. Each scene carries:
   - its synopsis, in two lines;
   - its planned duration: the budget of a film is time, and the sum of the scenes is compared to the target duration. A pivotal scene can last twenty seconds, a transition two minutes: the duration says the importance;
   - its heading: interior or exterior, and the time of day (which also serves the lighting);
   - its characters and its setting;
   - its story threads, when the film weaves several.

   The "Le temps" (Time) lens and the "à la durée" (by duration) width show the film from very far: you see at a glance that one act eats half of the time. The structure is then judged on its dramaturgy, on its embodiment (showing rather than telling) and, if your project has a source, on its faithfulness.
4. **A series**: in addition, Claude writes:
   - the bible: the concept, the format, the tone, the arcs of the season;
   - the episodes, each with its sheet: its title, its target duration and its synopsis (a place, a question);
   - the story threads: the arc of the season and the arc of each episode, in rows on the Canvas, where the episodes show as bands.
5. **Moving to film**: each scene that is shot becomes one or more sequences, in the Sequence view. A sequence created from a scene takes the episode of its scene. Claude announces what comes next, in this order: the breakdown of the benchmark scene (`/video-decoupage`), the style of the movement tried on it (`/video-da`), the design (`/video-design`), then the breakdown of the other scenes. The voices (`/video-voix`) come as soon as the characters who speak exist.

You can name the project when launching the command. On a series, `--episode` followed by the identifier of an episode (the one the list of episodes gives) works on that episode only.

## What it creates for you

- On the Canvas: the premise kept, the acts, and the scenes with their synopsis, their planned duration, their heading, their characters, their setting and their story threads
- The discarded leads, in the trash with their reason
- On a series: the bible, the episodes with their sheet, the arc of the season and the arc of each episode

What is not done:

- The shots are not broken down: that is `/video-decoupage`
- No image is generated

## Prerequisites

- An access to the workshop (otherwise `/start-hypermovie`)
- A brief with the target duration, the audience and the distance (otherwise `/video-brief`)
- Node.js on your computer (`/start-hypermovie` installs it if it is missing)
