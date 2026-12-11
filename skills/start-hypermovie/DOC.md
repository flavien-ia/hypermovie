# /start-hypermovie

Gets everything ready, once, to work with HyperMovie: your computer (Node.js and ffmpeg), the link between Claude Code and the video workshop, then the storage and your keys.

## When to use it

Right after installing the plugin, before your first film. You can also say "install HyperMovie" or "get everything ready for video".

HyperMovie declares the "studio-entremondes" connector, the same as HyperBD: you connect it once with your account, with no token to create or paste.

## How it works

Claude shows progress as a short checklist: the machine, the workshop, the storage, what comes next.

1. **Node.js**: Claude checks that Node.js is on your computer, in version 18 or later. If it is missing, it installs it straight away, without asking for your agreement, and tells you what it is doing (through winget on Windows, through Homebrew or the official installer on macOS); on Linux, it gives you the command to run yourself, since it asks for your password. If your computer refuses the installation (a company computer, for example), Claude does not insist and gives you the message to send to your IT team.

2. **ffmpeg**: HyperMovie uses it to look at the takes (the rushes), measure the sounds and render a film on your computer. If it is missing, Claude tells you what it is for and asks for your agreement before installing anything. With your agreement, it installs it through winget on Windows, through Homebrew on macOS, or through your system's package manager on Linux.

   Without your agreement, you carry on: everything done in the workshop still works. Claude will simply look at the takes less well, and the master will be rendered in the workshop.

3. **The workshop**: Claude links Claude to your workshop, as `/video-connect` does. Through the "studio-entremondes" connector: if it is not connected yet, Claude tells you how to connect it once (in Claude Code, `/mcp`; in the Claude app, the connectors), you sign in with your account, keep the three rights ticked (Read, Write, Generate) and authorize. If you prefer an API key: HyperBD's access is reused if it exists on this computer, otherwise you create a token in the workshop, "Connecter Claude" (Connect Claude) tab, and paste it into the conversation, where it stays in the history, which is why a token created just for Claude Code is best.

4. **The storage and the keys**: a film's files (takes, images, sounds) are stored on your Cloudflare R2 storage. If it is missing, Claude explains it in one sentence and sends you to "Mon compte" (My account), in the workshop. It also tells you, in one line per key, what the others open:
   - **OpenAI**: the key frames and the translations;
   - **ElevenLabs**: the voices, the sound effects and the music;
   - **BytePlus**: Seedance 2.5, the default animation, with retouching and extending a take;
   - **fal**: MiniMax (the fallback animation), Kling (redoing the lips of a dub) and Topaz (enlarging the takes of the master).

   Keys are pasted into "Mon compte", never into the conversation. None is paid for by the workshop: everyone pays with their own, and nothing is spent without an estimate and your yes.

5. **What comes next**: Claude offers to guide you through your first film, telling you what to do in Claude Code and what to go and look at in the workshop. If you say yes, the tutorial mode is switched on (that is `/tuto-hypermovie`). Then it shows you, in a few lines, the path of a film:
   - the foundation: `/new-video` (film, series or teaser), `/video-brief`;
   - the story: `/video-univers`, `/video-personnages`, `/video-scenario`, or `/video-adapter` to start from a comic album of the world;
   - the style: `/video-da` (the movement), `/video-design` (the characters and the settings, their movement tests);
   - the voices and the shot breakdown: `/video-voix`, `/video-decoupage`;
   - the animatic: `/video-animatique`, the whole film in still images, before the first cent of animation;
   - the shots, the sound, the edit: `/video-plans`, `/video-son`, `/video-montage`;
   - the release: `/video-audit`, `/video-master`, `/video-doublage`;
   - steering: `/video-production` (everything, end to end), `/video-status`, `/update-hypermovie`.

   An edit made elsewhere is imported with `/video-importer`.

## What it creates for you

- Node.js on your computer, if it was missing
- ffmpeg on your computer, if it was missing and you said yes
- The access to the workshop: through the connector, an access granted by your account, with nothing saved on your computer; through a token, HyperBD's reused, or a new token saved in your personal folder
- A clear picture of your storage and your keys
- The tutorial mode switched on, if you asked for it

What is not done:

- No key is entered by Claude: you paste them into "Mon compte" yourself
- No project is created: to start a film, use `/new-video`

## Prerequisites

- The HyperMovie plugin installed
- An account on the workshop: Claude's access and the keys are set in its "Mon compte"
- To produce: a Cloudflare R2 storage, and the keys of the services you need, each paid on your own account

Node.js and ffmpeg do not need to be installed beforehand: the command takes care of them if they are missing.
