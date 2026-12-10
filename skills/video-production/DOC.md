# /video-production

Runs the production of a film, an episode or a teaser from start to finish, chaining the craft commands in order, under an overall budget that is a ceiling, with four moments where you are the one who signs off.

## When to use it

When you want to chain the whole making of the film rather than launch each command by hand. You can also ask for it in your own words: "make the film", "produce episode 3", "chain everything".

Three ways to run it:

- **Guided mode** (the default): each command stops on its decisions, and the four sign-offs wait for you.
- **Automatic mode** (`--auto`): writing decisions are taken on their own (and justified in the journal), but the four sign-offs still wait for you.
- **Fully automatic mode** (`--full-auto`): only the first sign-off (the production plan and its quote) waits for you. The rest is chained under the ceiling, and stops at the first refused key, credit or ceiling.

What you can also specify:

- **The project**: the film concerned.
- **The episode** (`--episode`): on a series, the episode to produce. The bible and the arcs remain those of the season.
- **The budget** (`--budget`): in dollars, for the whole production. It is a ceiling.

## How it works

1. **The path**: the production chains the craft commands, in this order.

   | Stage | Commands |
   |---|---|
   | 0. Foundation | `/video-brief` |
   | 1. Story | `/video-scenario` (or `/video-adapter`) |
   | 2. Art direction | `/video-da`, `/video-design` |
   | 3. Voices and breakdown | `/video-voix`, `/video-decoupage` |
   | 4. Animatic | `/video-animatique` |
   | 5. Shots | `/video-plans` |
   | 6. Sound | `/video-son` |
   | 7. Edit | `/video-montage` |
   | 8. Review and release | `/video-audit`, `/video-master`, `/video-doublage` |

2. **The four sign-offs**: Claude shows you where things stand, as a short checklist.
   - The production plan: the sequence outline, the duration, the number of shots, the models, the quote (a range, and what makes it vary). You do not start what you cannot finish.
   - The animatic: the whole film as still images and voices, in the workshop's Aperçu. It is the last place where changing your mind costs nothing (on the test bench, three animatics of the teaser were corrected before the first cent of animation).
   - The first finished sequence: image, voice and sound, on a real sequence. The estimate is readjusted to what was actually spent.
   - The reviewed film: the edit frozen, the feedback dealt with, the master.
3. **The budget**: every expense is announced. At the ceiling, everything stops, and Claude tells you so.

**The safeguards.**

- The project's ceilings (the number of rounds per shot, the budget of a sequence, that of the project) stop things before the spending. Only you can raise them, in the film's settings.
- Three rounds at most per shot; beyond that, Claude changes approach (another key frame, another duration, another model) and tells you.
- A sequence with validated sound is padlocked: it is not rewritten.

**When a generation is refused.** A safety refusal is reworded or drawn differently, never repeated as is. Credit used up, a billing ceiling reached at the provider or a refused key stop the production: Claude tells you what to do, and nothing already done is lost. A rate limit is retried later.

**Resuming.** Nothing is kept on your computer: at each resumption, Claude rebuilds the state of the film from the workshop (the film, its summary, what is out of date, what was spent). A production can be interrupted and resumes where it left off.

## What it creates for you

- Everything the commands of the path create, in order: the brief, the story, the art direction, the voices and the breakdown, the animatic, the animated shots, the sound, the edit, the check, the master and, if you ask for them, the other languages
- The production plan and its quote, submitted for your sign-off
- The decisions taken on their own in automatic mode, justified in the journal
- The budget status at each expense

What is not done: no ceiling is raised on your behalf, nothing is spent beyond the budget, and a sequence with validated sound is not rewritten.

## Prerequisites

- A registered access to the workshop (`/start-hypermovie` or `/video-connect`)
- Node.js and ffmpeg installed on your computer
- In Mon compte, the keys for the steps to be done: OpenAI, ElevenLabs, BytePlus or fal
- A budget in dollars for the whole production
