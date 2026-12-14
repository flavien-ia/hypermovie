# /video-master

Releases the film: freezes an edit as a version (V1, V2...), shows it to reviewers through viewing links, reads their feedback, upscales the kept takes on a quote, renders the master with its subtitles and attaches it to the edit, then suggests lightening the storage.

## When to use it

When the edit has been reread and you want to freeze it, show it or release it. You can also ask for it in your own words: "freeze the edit", "send the film to...", "render the master", "go to 4K".

Freezing, creating a link and rendering the master cost nothing; upscaling is paid for, on a quote, then on your yes.

What you can specify when you launch it:

- **The project**: the film concerned.
- **The episode** (`--episode`): on a series, the episode to release.
- **The edit** (`--montage`): the frozen version concerned. Claude lists the film's frozen edits to find it.

## How it works

1. **Freezing**: beforehand, Claude reads the film's summary, and the check is done with `/video-audit`. Then it freezes the edit, with a name (for example "First complete edit") and a note on what changed. A frozen edit no longer moves; its takes, its master and its grading are protected from purging as long as it exists. At freezing time, Claude suggests lightening the storage: with your agreement, the takes neither kept nor liked go to the trash for 30 days, and their recipe remains.
2. **Showing**: one viewing link per recipient (for example "The producer"), on a frozen version, with a language and a password if you wish. A link goes to a real person: Claude creates it with your agreement (for whom, which version, which language, which password), and you are the one who sends it. The reviewer watches without an account and places their feedback at a moment of the film; they only see their own. Claude reads this feedback, and marks as dealt with what has been.
3. **Upscaling on a quote**: takes come out in 720p or 1080p. For a 4K master, only the kept takes are upscaled, at Topaz (through fal): $0.02 per second up to 1080p, $0.08 above. Three models: Gaia CG for drawing and animation, Proteus for all-purpose, Gaia 2 at half price. Claude costs the total (the duration of the kept takes multiplied by the price) and waits for your yes. The upscaled take replaces the original wherever a shot played it; the original remains its playback stand-in. The "Agrandissement" step of the master, in the workshop's Aperçu, does the same thing in one go.
4. **Rendering the master**, in two ways:
   - in the workshop (Aperçu, Master): grading, conforming, the pre-broadcast check, mixing to -14 LUFS, the final file, attached to the edit;
   - on your computer, with ffmpeg: Claude assembles the film with its subtitles (in a chosen language, up to 2160p), measures the sound against the -14 LUFS target, then attaches the file to the edit with its measurements. The report of this assembly tells which title cards and computed shots were only approximated (here, their image or black): for a master faithful to the title cards, render it in the workshop.

   The grading can come from a LUT (a `.cube` file): Claude sets it on the film, or removes it, and both renders apply it. An edit keeps its original master and one master per dubbed language, side by side. Attaching a new master in the same language replaces the previous one (the old file stays kept with the edit), and Claude tells you beforehand.
5. **The subtitles**: Claude exports the film's subtitles in the requested language, as a file.

What comes next: `/video-doublage`, for other languages.

## What it creates for you

- A frozen, versioned edit, protected from purging along with its takes, its master and its grading
- Viewing links, one per recipient, created with your agreement and ready to send
- The reviewers' feedback, read and marked as dealt with along the way
- The kept takes upscaled, if you accepted the quote
- The master, attached to the edit (the original one, and one per dubbed language)
- If you provide one, the film's grading LUT
- The subtitle file, in the requested language
- If you accept it, lightened storage: the takes neither kept nor liked in the trash for 30 days

What is not done: no link is sent on your behalf, no upscaling is launched without your yes, and storage is lightened only with your agreement.

## Prerequisites

- A registered access to the workshop (`/start-hypermovie` or `/video-connect`)
- Node.js installed on your computer; ffmpeg to render the master on your computer
- A fal key in Mon compte, for upscaling
- A reread edit (`/video-montage`, `/video-audit`)
