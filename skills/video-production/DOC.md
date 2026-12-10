# /video-production

Runs the production of a film, an episode or a teaser from start to finish, chaining the craft commands in order, under an overall budget that is a ceiling, with four moments where you are the one who signs off.

## When to use it

When you want to chain the whole making of the film rather than launch each command by hand. You can also ask for it in your own words: "make the film", "produce episode 3", "chain everything".

Three ways to run it:

- **Guided mode** (the default): each command stops on its decisions, and the four sign-offs wait for you.
- **Automatic mode** (`--auto`): writing decisions are taken on their own (and justified in the journal), but the four sign-offs still wait for you.
- **Fully automatic mode** (`--full-auto`): only the first sign-off (the production plan and its quote) waits for you. The rest is chained under the ceiling, and stops at the first refused key, credit or ceiling. It also stops before the release: freezing the edit, the viewing links, the paid upscaling and the dubbing are presented to you, each with its quote, and wait for your yes.

What you can also specify:

- **The project**: the film concerned.
- **The episode** (`--episode`): on a series, the episode to produce. The bible and the arcs remain those of the season.
- **The budget** (`--budget`): in dollars, for the whole production. It is a ceiling. Required in automatic and fully automatic mode; in guided mode, Claude asks you for it.

## How it works

1. **The path**: the production chains the craft commands, in this order.

   | Stage | Commands |
   |---|---|
   | 0. Foundation | `/video-brief` |
   | 1. Universe and characters | `/video-univers`, `/video-personnages`, `/video-voix` |
   | 2. Story | `/video-scenario` (or `/video-adapter`) |
   | 3. Reference scene | `/video-decoupage` of the reference scene |
   | 4. Art direction | `/video-da` |
   | 5. Design | `/video-design` |
   | 6. Breakdown | `/video-decoupage` of the other scenes |
   | 7. Animatic | `/video-animatique` |
   | 8. Shots | `/video-plans` |
   | 9. Sound | `/video-son` |
   | 10. Edit | `/video-montage` |
   | 11. Review and release | `/video-audit`, `/video-master`, `/video-doublage` |

2. **The four sign-offs**: Claude shows you where things stand, as a short checklist.
   - The production plan: the sequence outline, the duration, the number of shots, the models, the quote (a range, and what makes it vary). You do not start what you cannot finish.
   - The animatic: the whole film as still images and voices, in the workshop's Aperçu. It is the last place where changing your mind costs nothing (on the test bench, three animatics of the teaser were corrected before the first cent of animation).
   - The first finished sequence: image, voice and sound, on a real sequence. The estimate is readjusted to what was actually spent.
   - The reviewed film: the edit frozen, the feedback dealt with, the master.
3. **The budget**: it becomes the project's ceiling in the workshop (what was already spent plus the budget; a lower ceiling already set stays). Every expense is announced, and Claude keeps its own count too. At the ceiling, everything stops, and Claude tells you so.

**The safeguards.**

- The project's ceilings (the number of rounds per shot, the budget of a sequence, that of the project) stop things before the spending. Only you can raise them, in the film's spending, in the workshop.
- Three rounds at most per shot (the default ceiling: three key frames and three takes); beyond that, Claude changes approach (another key frame, another duration, another model) and tells you.
- A sequence with validated sound is padlocked: the workshop refuses any change to it (shots, cuts, lines, sounds, translation, dubbing, lips) until you reopen it.

**When a generation is refused.** A safety refusal is reworded or drawn differently, never repeated as is. Credit used up, a billing ceiling reached at the provider or a refused key stop the production: Claude tells you what to do, and nothing already done is lost. A rate limit is retried later.

**Resuming.** Nothing is kept on your computer: at each resumption, Claude rebuilds the state of the film from the workshop (the film, its summary, what is out of date, what was spent). A production can be interrupted and resumes where it left off.

## What it creates for you

- Everything the commands of the path create, in order: the brief, the story, the art direction, the voices and the breakdown, the animatic, the animated shots, the sound, the edit, the check, the master and, if you ask for them, the other languages (in fully automatic mode, the release waits for your yes)
- The production plan and its quote, submitted for your sign-off
- The decisions taken on their own in automatic mode, justified in the journal
- The budget status at each expense

What is not done: no ceiling is raised on your behalf, nothing is spent beyond the budget, and a sequence with validated sound is not rewritten.

## Prerequisites

- A registered access to the workshop (`/start-hypermovie` or `/video-connect`)
- Node.js and ffmpeg installed on your computer
- In Mon compte, the keys for the steps to be done: OpenAI, ElevenLabs, BytePlus or fal
- A budget in dollars for the whole production
