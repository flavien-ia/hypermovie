# /tuto-hypermovie

Tells you where you are with your first film, from installation to your first frozen edit, and switches the step-by-step guidance on, resumes it or stops it.

## When to use it

When you are making your first film and want to know where you are, be guided from one step to the next, resume the tutorial or stop it. You can also say "where am I with the film", "guide me through the video", "resume the tutorial" or "stop the tutorial".

The tutorial does not live in Claude: the list of steps and their texts come from the workshop, which also shows them in its Guide when a video project is open. Both therefore say the same thing at the same moment, because they read the same state.

Three ways to run it:

- `/tuto-hypermovie` on its own: Claude shows you where you are.
- `/tuto-hypermovie --activer`: Claude switches the guidance on, or resumes it, then shows you where you are.
- `/tuto-hypermovie --stop`: Claude stops the guidance.

The tutorial is a guided mode: it has no automatic mode.

## How it works

1. **Is the workshop answering?** Claude checks that it has access to your workshop. If not, it tells you to type `/start-hypermovie` and stops.

2. **Reading the path**: Claude reads in the workshop, for each step, whether it is done, whether it is "to look at" and whether you have seen it, and which one is the current step. It also reads whether the tutorial is active, dismissed or finished. Nothing is counted by Claude: a step is done when the workshop's data say so. They follow this path: a token that has been used, your keys, a video project, its brief, a validated scene, a retained voice, a whole sequence in animatic, a validated animated shot, a frozen edit.

   The film followed is the one retained when the tutorial was switched on, otherwise your most recent film. You can ask for the state of another film without changing the one the tutorial follows.

3. **Your request**:
   - with `--stop`, the tutorial is stopped. Claude tells you that the workshop's Guide stays in its menu, and that `/tuto-hypermovie --activer` resumes it;
   - with `--activer`, or if the tutorial is not active and you ask to be guided, the tutorial is switched on, on the film you name if there is one, then Claude shows you the state;
   - with nothing, Claude shows you the state.

4. **The presentation**: three parts, not a dashboard.
   - the checklist, in two parts (getting set up, the first film): one title per line, ticked or not, and "to look at" when a done step is still waiting for you to look at it;
   - the current step, highlighted: its title, the place where it happens (in the workshop, in Claude Code, or on both sides), the gesture to make, and the command to type if there is one. If the step has a cost, Claude tells you. If it is blocked (the keys), it tells you what to do first;
   - one sentence about the workshop: what its Guide is showing right now (it is the same step), and where to click.

5. **If the tutorial is finished** (an edit is frozen): Claude tells you so, congratulates you in one sentence and gives you what comes next: `/video-son` and `/video-montage` to finish the film, `/video-master` to release it, `/video-production` to move on to the next one.

6. **If the tutorial is dismissed** (you said "I'll manage" in the workshop): Claude still shows you the state, without switching it back on. It only offers `--activer` if you ask for it.

Claude never runs the next step for you: you type the command, and that is how you learn.

## What it creates for you

- A progress report: the checklist, the current step and the gesture to make
- The tutorial switched on, resumed or stopped, depending on what you asked
- A "to look at" step marked as seen, when you tell Claude you have looked at it: it is the only thing marked here

What is not done:

- Claude does not do the step for you and does not move on to the next one
- Steps are not ticked here: they tick themselves when the workshop sees they are done
- Neither the token nor the keys are written into the conversation

## Prerequisites

- Node.js on your computer
- An access to the workshop, set up by `/start-hypermovie`
