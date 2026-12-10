# /video-importer

Imports into the workshop an edit made elsewhere: a folder that contains an edit manifest (a `.hypermovie.json` file) and the images, takes and sounds it points to. The files go to the storage of the project's owner, then the sequence appears in the Sequence view, ready to be played.

## When to use it

After an edit made outside the workshop (a test bench, an editing software). You can also say "import this edit" or "put the teaser in the workshop".

An edit is a list of shots (each with its duration in frames, its source, its fades) and of sounds laid over them (each with its track, its moment, its effects). The manifest describes it, and points to its files by their path from the folder where it sits. The workshop replays it as it is, without making anything.

## How it works

Claude shows progress as a short checklist: the manifest, the project, the upload, the sequence.

1. **The workshop**: Claude checks that the workshop answers. Otherwise, it tells you that the workshop is not linked yet and launches `/video-connect`; it does not go on without a link.
2. **The manifest**: if you give a `.hypermovie.json` file, that is the one. If you give a folder, Claude looks for the manifests in it: if there are several, it lists them by title and asks you which one. If you give nothing, it asks you where the edit is.

   Claude then checks the manifest without sending anything: the title, the number of shots and sounds, the duration, the number of files and their size. If the manifest points to a file missing from the folder, Claude tells you which one and stops. If ffmpeg is missing on your computer, the import still works, but the workshop will know neither the duration of the sounds and takes (their block on the strip), nor the size of the images and takes: Claude offers `/start-hypermovie` to install it, or goes on if you prefer.
3. **The project**: if you named a project, that is the one. Otherwise, Claude lists your video projects (film, series, teaser) by title and asks you which one. If there is none, it offers to create one with `/new-video` (the "teaser" kind for a trailer).
4. **The upload**: Claude announces the size before launching (for example "63 files, 333 MB, a few minutes depending on the connection"). The files go four at a time, straight to the storage of the project's owner. The sequence is only registered once each file has arrived and been checked, in one go: an interrupted import never leaves a half-made sequence, and relaunching it is enough.

   The workshop can refuse:
   - "Le propriétaire du projet doit renseigner son stockage" (the project's owner must set up their storage): there is no Cloudflare R2 storage in "Mon compte" (My account). Claude tells you so, sends you to "Mon compte" and stops.
   - "n'est pas un fichier vidéo / image / son" (is not a video / image / sound file): a shot points to a file of the wrong kind, and the manifest must be corrected.
   - "n'est pas arrivé sur le stockage" (did not arrive on the storage): an upload failed along the way, the import must be relaunched.
5. **The result**: Claude gives you the address of the sequence in the workshop, and tells you what you find there: the screen that plays (space to play, the arrows to go from one shot to the next, F for full screen), the strip of shots, the sound tracks, and on the right what the selected shot is.

You can give the folder (or the manifest file), then the project, when launching the command.

## What it creates for you

- On the storage of the project's owner: the images, takes and sounds of the edit
- In the Sequence view: a sequence with its shots and its sounds, ready to be played
- The address of that sequence in the workshop

What is not done:

- Nothing is generated or made: the workshop replays the edit as it is described

## Prerequisites

- An access to the workshop (otherwise `/video-connect`, or `/start-hypermovie` to prepare everything)
- A video project to receive the sequence (otherwise `/new-video`)
- A Cloudflare R2 storage set up in "Mon compte" by the project's owner
- A folder with the edit manifest and all the files it points to
- Node.js on your computer (`/start-hypermovie` installs it if it is missing)
- ffmpeg, recommended: without it, the workshop knows neither the duration of the sounds and takes, nor the size of the images and takes (`/start-hypermovie` offers to install it)
