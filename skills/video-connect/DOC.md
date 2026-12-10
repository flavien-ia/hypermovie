# /video-connect

Links Claude Code to the Studio Entremondes video workshop: reuses HyperBD's access if there is one, otherwise saves an access token after checking it, then reviews your keys.

## When to use it

When Claude does not have access to your workshop yet, when you want to link another account, or when another HyperMovie command finds that no access is saved. You can also say "link my account" or "connect to the workshop".

As long as HyperMovie has no access of its own, it reuses HyperBD's, if HyperBD is already linked on your computer. If you link another account, only HyperMovie's access changes: the two harnesses can then point to different accounts.

One option: `--url` followed by an address links a workshop other than the online one. Without it, it is the online workshop. Claude only links another address if you ask for it yourself, and repeats it to you first: that is where your token will go.

## How it works

1. **Is there already an access?** Claude checks, HyperBD's included.
   - If there is one that answers, Claude tells you which account it belongs to and on which workshop. If it is not the online workshop (a local test workshop, for example), it tells you so and offers to link the online workshop. Otherwise, it offers to keep it as it is or to link another account. If you keep it, you are done.
   - If there is none, or it does not answer, you move on to the next step. Most often, an access that does not answer points to a local workshop that is switched off, taken over from HyperBD's access: linking the online workshop settles it for HyperMovie, without touching HyperBD's access.

2. **Getting a token**: you create it yourself.
   - you open your account page on the workshop, "Clés API" (API keys) tab;
   - under "Jetons d'API" (API tokens), you create a token (name it for instance "Claude Code"), keeping its three rights ticked: Lire, Écrire, Générer (Read, Write, Generate);
   - you copy it. It will not be shown again.

   You have two ways to give it. The simplest: paste it into the conversation. It is the only secret that is pasted there, and it stays there, in the history, like everything written in it: that is why a token created just for Claude Code is best, one you can revoke with a click in "Mon compte" if needed. The other: type it yourself in a terminal, with the command Claude gives you. It asks for the token without showing it, checks it and saves it: it then never goes through the conversation.

3. **Saving and checking**: the token is checked before it is saved. If it is refused, most often it was cut short when copied: Claude offers to start again.

4. **The token's rights and the keys**: Claude checks that your token has its three rights. Without the Generate right, you can write a script but produce nothing: Claude tells you straight away and offers to create a complete one. Then the workshop says which keys are in place, never their value. Claude tells you in one line what each one opens:
   - **Cloudflare R2**: the storage, where images, takes and voices are kept. Essential;
   - **OpenAI**: the key frames, and the translation of the lines;
   - **ElevenLabs**: the characters' voices, the lines, the sound effects, the ambiences and the music;
   - **BytePlus**: animation with Seedance 2.5, the default model (and retouching, extending, the final version);
   - **fal**: animation with MiniMax H3 Max, the fallback; the lips of a dub (Kling) and enlargement (Topaz).

   What is missing is pasted into "Mon compte" (My account), on the workshop ("Clés API" tab, HyperMovie section, for ElevenLabs, BytePlus and fal), never into the conversation.

## What it creates for you

- The access to the workshop for HyperMovie: HyperBD's reused, or a new token saved in your personal folder
- A clear picture of your keys: which are in place, which are missing, and what each one opens

What is not done:

- No key is entered by Claude: you paste them into "Mon compte" yourself
- HyperBD's access is not changed
- No project is created

## Prerequisites

- Node.js on your computer
- An account on the workshop: the token is created there
