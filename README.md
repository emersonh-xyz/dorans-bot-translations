# Dorans.bot translations

Every piece of text [Dorans.bot](https://dorans.bot) says in Discord lives in this repo,
one file per language. Anyone can improve them.

The bot's own source is private. This repo holds only the words, which is why it can be
open.

## Languages

Every language below was **machine translated to get started**. That is a placeholder,
not a finished job. If you speak one of these, the most useful thing you can do is read
through it and fix what sounds wrong to an actual human.

| Language | File | Status |
| --- | --- | --- |
| English | `locales/en.json` | Source. Do not edit, it is generated from the bot |
| French | `locales/fr.json` | Machine translated, wants a native review |
| German | `locales/de.json` | Machine translated, wants a native review |
| Spanish | `locales/es-ES.json` | Machine translated, wants a native review |
| Polish | `locales/pl.json` | Machine translated, wants a native review |
| Portuguese (Brazil) | `locales/pt-BR.json` | Machine translated, wants a native review |
| Turkish | `locales/tr.json` | Machine translated, wants a native review |

Want a language that is not listed? Open an issue and say which one. Adding it is a
one-line change on the bot side, so it is worth doing as soon as one person commits to
maintaining it.

## How to contribute

**You do not need to know git, and you do not need to install anything.**

1. Open the file for your language above.
2. Click the pencil icon (top right of the file).
3. Edit the text on the right-hand side of each line. Leave the left-hand side alone.
4. Click **Commit changes**, then **Propose changes**.

That opens a pull request. A bot checks it within a minute and comments if anything is
off. Nobody minds if the check fails on the first try, that is what it is for.

If you would rather work offline, clone the repo, edit, and open a pull request the usual
way. Run `node validate.mjs` before you push (no install needed, any recent Node works).

## The three rules

The automated check enforces exactly these, so you will hear about it immediately if one
is broken.

**1. Never change what is inside `{curly braces}`.**

```json
"config.language.updated.body": "Dorans-bot will now reply in **{language}**."
```

`{language}` gets swapped for a real value when the message is sent. Translate the words
around it, keep it spelled exactly the same, and keep it in the sentence. If you remove
it, users see a literal `{language}` instead of their language.

You *can* move it to wherever it belongs in your language's word order.

**2. Keys ending in `.description` have a hard 100 character limit.**

These are Discord slash command descriptions. Discord rejects the bot's entire command
list if even one translation is too long, which would break every command for everyone.
Shorten it, even if you lose a little nuance.

**3. Only edit the right-hand side.**

The left-hand side (`"cmd.build.build.description"`) is an internal name. If you change
it, the string stops being found and English shows instead.

## Tone

Dorans.bot is casual and a bit playful. It talks to League players, not to enterprise
customers.

- Match how people in your language actually talk about League. Community jargon beats a
  dictionary-correct translation nobody says out loud.
- Terms like *Arena*, *Supporter*, *Lane Check*, *Allstar* and *top.gg* are product and
  feature names. Leave them as they are.
- Champion, item and rune names are Riot's, not ours. Leave them in whatever form your
  region's League client uses.
- Slash command names (`/build`, `/config language`) stay in English on purpose, because
  people type and share them. Only the descriptions get translated.
- If a string reads awkwardly in English and you are not sure what it means, open an issue
  and ask rather than guessing. That usually means the English needs fixing too.

## What if a string is missing from my language?

Nothing breaks. Any string a language does not have falls back to English on its own, per
string. So a half-finished translation is perfectly safe to submit, and you never have to
do the whole file in one sitting.

That also means you can just delete a line you are unsure about, rather than leaving a bad
translation in.

## Credit

Contributors are listed in [TRANSLATORS.md](TRANSLATORS.md). Add yourself in the same pull
request as your translation, or ask and it will be added for you.

## Licence

Apache 2.0, see [LICENSE](LICENSE). By contributing you agree your translations are
provided under that licence, which is what allows them to ship inside the bot.
