# /video-plans

Animates the shots of a sequence from their validated key frame: the movement prompt, the model, the duration, the resolution, then the takes reviewed, the best one validated and its entry point set, under an announced budget.

## When to use it

After the animatic, when the key frames are validated and you want to move on to video. You can also ask for it in your own words: "animate the sequence", "animate this shot", "make the takes", "turn the animatic into video".

A take is expensive. Claude announces the budget shot by shot and the total, and waits for your explicit yes before each batch. It never relaunches a failed take without telling you.

What you can specify when you launch it:

- **The project**: the film concerned.
- **The sequence**: the one whose shots are animated.
- **Some shots only**: the ones you name.

What the test bench taught:

- **Seedance 2.5** (through BytePlus) gives the best takes, and it is the only model that respeaks a line given as a reference, lips included. It refuses faces that are too realistic: a refusal is worked around with a more drawn key frame, not by insisting.
- **MiniMax H3 Max** (through fal) is the fallback: sober and clean, but the line work drifts after three or four seconds. Short takes are better.
- **No music from the model**: the model's sound stays muted (the default setting). Voice, ambience and music are placed at the edit.
- **A teaser does not speak**: image and music only.
- **720p first**, as a draft; the final version comes when the shot is right.
- **Three rounds at most per shot**; beyond that, Claude changes approach (another key frame, another duration, another model) and tells you. It is also the workshop's default ceiling: three takes per shot.

## How it works

1. **The workshop and the keys**: Claude checks your access and your keys. A BytePlus key opens Seedance, a fal key opens MiniMax. Without either, it sends you to Mon compte, on the workshop (HyperMovie tab), and stops. It also reads the model catalogue: for each one, its durations, its resolutions, its ways of animating and its price per second.
2. **Which shots**: a shot is animated from its validated key frame. A shot that only has its breakdown waits for its key frame (`/video-animatique` first); a shot already animated is flagged as such.
3. **Setting and costing**: for each shot to animate, Claude sets:
   - the prompt: the camera movement and the action, in the present tense, adding nothing the image does not carry (left empty, it starts from the shot's breakdown);
   - the duration: the shot's, rounded up to the nearest duration in the model's catalogue (the shot cuts what runs over);
   - the way of animating: from the key frame; towards a chosen exit image; or, for a speaking shot, with the already spoken line as a reference (Seedance only);
   - the number of takes: one by default, two for a difficult shot.

   The cost of a shot is the price per second multiplied by the duration and by the number of takes (for example Seedance in 720p, 5 seconds: about $1.16 per take). Claude shows you the table and the total, against what remains under the project's ceilings, and waits for your agreement. The ceilings (per shot, per sequence, per project) stop things before the spending, and only you can raise them, in the film's spending, in the workshop.
4. **Animating**: the takes run at the provider, then the workshop copies them to storage as soon as they are ready (one to ten minutes). Claude can also launch several shots at once, with your agreement on the total:
   - all the ready shots of a sequence, or the ones you name, each with its own settings;
   - a block of shots in a single Seedance take (30 seconds at most), where each shot plays its part: continuity benefits, and an already validated shot does not move;
   - a match on action: the shot starts from the last image of the previous take.
5. **Watching**: Claude watches each take like a rush. It measures what can be measured (a black frame, a frozen image, a cut the model slipped into the middle, the sound), makes a contact sheet, checks the match with the neighbouring shots, then a blind judge gives a decision: validate, retouch or reshoot. You watch the sequence in the workshop, and your opinion is the one that decides. A remark at a given moment of the take is placed as a working note on the shot, and is settled once dealt with.
6. **Validating**: the first take of a shot is validated automatically (the shot plays it, and its duration is brought to that of the take). If another one is better, Claude validates that one instead. It can also set the entry point in the take, to cut a slack beginning. Discarded takes stay in the shot's "Prises" window; a take can be thrown away, never the one the shot plays.
7. **Reworking a take without redoing it**: each rework is paid for, on a quote, and arrives as one more take of the shot, validated like the others.
   - Retouch an element (add, remove, replace), the take keeping its duration and framing: Seedance, for takes of 4 to 30 seconds.
   - Extend a take that is too short, after or before.
   - Render a Seedance draft as final: in 1080p, the same take without redoing it, within seven days.
8. **The wrap-up**: the animated shots, the ones remaining, what it cost, and the address of the sequence in the workshop. If an ingredient has changed since (a retouched character, a rewritten line), Claude tells you, with the cost of redoing it: replay or keep as is, you choose (`/video-audit`).

**When a take fails.** It carries its course of action, and Claude follows it: a safety refusal is reworded (or the key frame is drawn differently), credit used up stops everything and Claude tells you so, a rate limit is retried later.

Upscaling to 4K is not done here: it is done at output, on the kept takes only (`/video-master`).

## What it creates for you

- The takes of each animated shot, stored on your storage and visible in the workshop
- For each shot, the take it plays, with its entry point
- The working notes placed on the takes
- The reworks you accepted (retouches, extensions, finals), as extra takes
- The summary of the project's spending

What is not done: the model's sound is not kept (voice, ambience and music are placed with `/video-son`), and no take is upscaled to 4K here.

## Prerequisites

- A registered access to the workshop (`/start-hypermovie` or `/video-connect`)
- Node.js installed on your computer; ffmpeg is recommended to watch the takes
- In Mon compte: a BytePlus key (Seedance) or a fal key (MiniMax)
- Shots with a validated key frame (`/video-animatique`)
- For a speaking shot with a line as reference: the line already spoken
- Your explicit yes on the quote for each batch
