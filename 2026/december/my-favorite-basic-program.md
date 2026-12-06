---
layout: post
title: "My favorite BASIC program"
date: 2026-12-06
genres: [computers]
blurb: "<code>10 PRINT CHR$(205.5+RND(1)); : GOTO 10</code>"
monitor: true
---

A few years back, I made friends with a fellow who'd taught computer classes at the local community college in the 1980s. His garage was full of old C64s and he sent me home with a few--incredibly generous. I showed them off to another friend of mine and he immediately sat down and typed in this little program. Since then it's been one of my favorites.

<figure>
  <div class="crt-monitor crt-large">
    <div class="crt-bezel">
      <div class="crt-screen">
        <canvas id="c64-bg" data-columns="40" data-rows="25"></canvas>
      </div>
    </div>
    <textarea id="c64-input" rows="1" aria-label="BASIC program" spellcheck="false" autocapitalize="characters" autocomplete="off" autocorrect="off">10 PRINT CHR$(205.5+RND(1)); : GOTO 10</textarea>
    <div class="crt-controls">
      <button id="c64-run" type="button">RUN</button>
      <div class="crt-badge">VIDEO MONITOR<br>MODEL 1701</div>
    </div>
  </div>
  <figcaption>Type in your own, then press RUN.</figcaption>
</figure>

> Writing programs like this, the one-liner, became an entire genre of programming unto itself. The [Commodore 64] User's Guide also suggests this maze-making program, which randomly prints left- and right-leaning lines which form a maze on the computer screen [...]
>
> Later computers became easier to use, with icons, mouse, and windows, but the connection to programming was also lost, and today, sadly, computers no longer encourage us to fill the screen using small programs.
>
> -- Jesper Juul, [A History of the Commodore 64 in Twelve Objects](https://www.jesperjuul.net/c64/history/)

## The interpreter

The screen above is running on [an interpreter](https://github.com/usize/basik) that I built with my friends over a decade ago at a party.

Back in 2015 I was working on the compiler team at Mozilla, implementing the ECMAScript (JavaScript) programming language. The company had an all-hands and a subsequent party, except us compiler folk were mostly not party animals--at another party around that time, they'd gotten Macklemore to perform and I'd complained that the DJ wasn't playing any songs that I knew, oops.

A week or so before the all-hands I'd come across the BASIC code for a little game called [Chomp](https://usize.github.io/basik/), based on an old [Scientific American article](https://www.scientificamerican.com/article/mathematical-games-1973-01/) from 1973. I started working on an interpreter with the aim of running it, but didn't get too far on the plane ride. Given that, during the party, I told my pals about my plan and we decided to split the work up and try to complete it by morning. A few dozen beers later we had it working, and it's been a happy memory ever since.

Here are a few of them working on it:

<figure>
  <img src="basik-party.jpg" width="1600" height="901" alt="Three people hunched over laptops around a table while a party goes on behind them. Their faces are blurred.">
  <figcaption>December 11, 2015, 10:37 pm</figcaption>
</figure>

The fellow on the right there is the same friend who showed me the program above, so I guess he's maintained an interest in BASIC too, after all these years. There's really something to C64s and BASIC that brings a certain kind of [computer people](https://archive.org/details/Little_Computer_People_1985_Activision) together--even across generations (most of us who worked on the interpreter were born after the C64 was released).
