# (turtles = () => "🐢" && turtles())()

My weblog: <https://usize.github.io/blog/>

GitHub Pages builds it with Jekyll, so pushing to `main` publishes.

## Adding a post

Make a Markdown file, like `2026/december/some-title.md`, that starts with:

```yaml
---
layout: post
title: Some Title
date: 2026-12-06
genres: [essay, AI]
blurb: The line under the title on the homepage.
---
```

The homepage lists every page with a `date`, and so does `sitemap.xml`, apart from drafts, so there's nothing else to update. A post with `when` and no `date` is left off the list, like `2026/december/the-gap.md`, which opens from the BASIC program between 2025 and 2016.

These are optional:

- `subtitle`: goes under the title, and on the homepage if there's no `blurb`
- `when`: replaces the date under the title, for example `May 2026`
- `author`: if it isn't me
- `foot`: a small note at the end
- `draft: true`: lists it under Drafts
- `monitor: true`: loads the scripts for the Commodore 64 screen

The genres are fiction, poetry, essay, AI, computers and talks. A new one needs adding to `index.html` and to the filter in `assets/style.css`.

`poetry` is only for poems, because it centres them. End a line of verse with a backslash to break it there.

`_data/years.yml` holds the line beside each year, and `_data/lost.yml` the old posts that only survive as titles.

## Previewing

`make serve`, then open <http://localhost:4000/blog/>.

## License

The text of my posts and poems is [CC BY 4.0](LICENSE): use it however you like, with credit to Morgan Foster and a link. That doesn't cover other people's words quoted in them, or the pictures, audio and video.

The code, BASIK included, is [Apache 2.0](basik/LICENSE). The fonts have their own licenses in `assets/fonts`.
