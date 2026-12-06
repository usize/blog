---
layout: post
title: "BASIC teamwork"
date: 2015-12-13
genres: [computers]
blurb: "The most fun I've ever had at a party."
foot: "The photo of Robo Woz is gone. Eleven years later: <a href=\"../../2026/december/my-favorite-basic-program\">My favorite BASIC program</a>"
---

[try out our interpreter here](https://usize.github.io/basik/)
{: .note style="margin-bottom: 2rem; text-align: center"}

During a "work week" with Mozilla in Disney World I had a chance to ride Spaceship Earth and was, perhaps a little too, excited to see that they'd added a robotic Steve Wozniak to the exhibit. One of my co-workers made the off hand comment that he looked like he must be writing the old Apple II BASIC interpreter, which then prompted a lot of reminiscing about copying BASIC source code out of old hobby magazines in the 70's and 80's. This blew my mind for two reasons, 1.) I didn't realize that source code used to be published **in magazines** 2.) about half of the programmers I spoke to had shared this experience. Neat!

By the next afternoon I'd become fixated on the idea of writing a BASIC interpreter and running those [same old games](http://www.vintage-basic.net/games.html), just like Woz :) . At lunch I started pitching the idea and managed to convince some awesome people to code with me at the Friday after party.

It worked out ... beautifully. Six of us contributed to the project and built an interpreter, vm, asm.js compiler, and debugger. We managed it by spreading ownership of pieces of the language pipeline ( lexer -> parser -> vm \| compiler \| debugger ) and agreeing on data structures before starting (20-30 minutes of planning). It's the most fun I've ever had at a party, and it's an excellent experience to draw from when working on future team projects.

Best of all, I got to enjoy some old BASIC games for the first time. :)

<figure>
  <img src="../../2026/december/basik-party.jpg" width="1600" height="901" alt="Three people hunched over laptops around a table while a party goes on behind them. Their faces are blurred.">
  <figcaption>Partying hard in the House of Blues</figcaption>
</figure>
