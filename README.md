# Dorans.bot translations

Every piece of text [Dorans.bot](https://dorans.bot) says in Discord lives in this repo,
one file per language. Anyone can improve them.

The bot's own source is private. This repo holds only the words, which is why it can be
open.

## Languages

Every language below was **machine translated to get started**. That is a placeholder,
not a finished job. If you speak one of these, the most useful thing you can do is read
through it and fix what sounds wrong to an actual human.

| Language | File | |
| --- | --- | --- |
| French | [`fr.json`](locales/fr.json) | [Edit](https://github.com/emersonh-xyz/dorans-bot-translations/edit/main/locales/fr.json) |
| German | [`de.json`](locales/de.json) | [Edit](https://github.com/emersonh-xyz/dorans-bot-translations/edit/main/locales/de.json) |
| Spanish | [`es-ES.json`](locales/es-ES.json) | [Edit](https://github.com/emersonh-xyz/dorans-bot-translations/edit/main/locales/es-ES.json) |
| Polish | [`pl.json`](locales/pl.json) | [Edit](https://github.com/emersonh-xyz/dorans-bot-translations/edit/main/locales/pl.json) |
| Portuguese (Brazil) | [`pt-BR.json`](locales/pt-BR.json) | [Edit](https://github.com/emersonh-xyz/dorans-bot-translations/edit/main/locales/pt-BR.json) |
| Turkish | [`tr.json`](locales/tr.json) | [Edit](https://github.com/emersonh-xyz/dorans-bot-translations/edit/main/locales/tr.json) |
| English | [`en.json`](locales/en.json) | Comes from the bot, please don't edit |

The joke lines (`flavor.*`) are not translated at all. They are waiting for someone funny, see
[below](#the-flavor-lines-are-jokes-rewrite-them-do-not-translate-them).

Want a language that is not listed? [Ask for it](https://github.com/emersonh-xyz/dorans-bot-translations/issues/new/choose). It gets added
as soon as one person can look after it.

## How to contribute

**You do not need to know git, and you do not need to install anything.**

1. Press **Edit** next to your language above. GitHub asks you to sign in, and may offer to
   make a copy (a "fork") for you. Say yes.
2. Change the text on the right-hand side of each line. Leave the left-hand side alone.
3. Press **Commit changes**, then **Propose changes**, then **Create pull request**.

A check runs on your pull request and turns red if something is off. Press **Details** to
see which line. Nobody minds if it fails on the first try, that is what it is for. If you
are new to GitHub the check waits for us to start it.

Rather not edit? [Report the bad line](https://github.com/emersonh-xyz/dorans-bot-translations/issues/new/choose) and we will fix it.

If you would rather work offline, clone the repo, edit, and open a pull request the usual
way. Run `node validate.mjs` before you push (no install needed, any recent Node works).

### When does it show up?

Merged translations are pulled into the bot about once a week and go out with its next
update.

## The four rules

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

**4. Do not add links or mentions.**

No new URLs, `@everyone`, or Discord mentions. If the English line has a link, keep it.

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

## The `flavor.*` lines are jokes. Rewrite them, do not translate them.

These are the taunts and hype lines that appear at the bottom of every match alert:

```json
"flavor.negative.3": "Yo {player}, McDonalds is hiring"
```

Translated literally, that is not funny in any language. **Write the joke your community
would actually make.** Reference whatever is funny to League players who speak your
language. It does not have to mean the same thing as the English, it has to land the same
way.

Two things make this easier than it looks:

- **You can write fewer lines than English has.** These are picked at random, and a
  language uses its own pool only if it has one. Three lines a native wrote beat twelve
  translated word for word. Just delete the keys you do not want.
- **It is all or nothing per group.** If `flavor.victory` has any lines in your language,
  only yours are used. You will never get a French line followed by an English one.

The groups are `flavor.victory` (won), `flavor.defeat` (lost), `flavor.negative` (lost and
played badly), `flavor.insane` (won and hard carried) and `flavor.mvp` (best in the lobby).
Match the mood of the group.

Placeholders available: `{player}` (their name), `{champion}` (what they played),
`{opponent}` (the enemy laner's champion), `{position}` (Top, Jungle, ...) and `{kda}`.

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
