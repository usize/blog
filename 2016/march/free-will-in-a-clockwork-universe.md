---
layout: post
title: "Free Will In a Clockwork Universe ?"
date: 2016-03-20
genres: [essay]
blurb: "Daniel Dennett, the Game of Life, and Rush."
foot: "The copy of Dennett's talk that was first linked here is gone, so in 2026 Claude swapped in the Skeptics Society's own and changed the time in note 2 to match."
---

I recently stumbled on this fun talk by Daniel Dennett, an awesome pop-philosopher, where he argues that it's possible to construct agents acting in free will from completely deterministic components. The idea is undeniably cool, and *seems* plausible enough. After all, aren't we all familiar with situations where a whole is greater than the sum of its parts? However, much as I like many of his ideas, I found this talk wanting for clarification.

<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/Lg-9k1uAHCo" title="Dr. Daniel Dennett, Freedom Evolves: Free Will, Determinism, and Evolution" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>

Dennett illustrates his theory by invoking "Conway's Game of Life" (seen below). He begins by noting how the game, while being governed by only four simple rules, manages to evolve very interesting behaviors including the potential for something he calls "evitability" or avoidability.

He continues by proposing a hypothetical situation where some Game of Life pattern, that world's equivalent of a multi-cellular organism, evolves the ability gobble up other live tiles. Then, through an evolutionary arms race, other patterns become capable of dodging such attacks -- demonstrating evitability. This type of evasion is then used as a basic unit of "will."

<figure class="life">
  <button type="button" aria-label="A new world for the Game of Life" onclick="LYFE.randomize(SEED++); LYFE.draw(WORLD)"><span id="lyfe"></span></button>
  <figcaption>My own game of life, the source is at the bottom. Click the board to generate a new world.</figcaption>
</figure>

To the obvious counterpoint: "if the pattern contains some evasion mechanism, how is it choosing to evade any more than a clock hand chooses to tick away the seconds?" Dennett responds, as far as I currently understand it, by arguing that once an evasion mechanism reaches a critical level of sophistication -- perhaps where it becomes impractical for an outside observer to compute? -- the actions it produces become equivalent to willful choice.

This is a bold argument, and I believe it's due a more technical discussion. The good news is, because we're using a computable world as our model we may be able to make some progress by way of computability theory.

Starting from that position, our first order of business should be to throw out the entire class of arguments which rely on free will being non-computable.<sup><a href="#ref1">[1]</a></sup> My stab at it goes something like:

- For a problem to be computable it must be *decidable* in finite time.
- We can break the game of life into *N* decision problems where *N* is the number of tiles and the decision is: "alive or dead [true or false]?"
- Deciding this for any *N* just means applying the four rules of the game.
- Because the rules only rely on information about the tile's eight neighbors the problem is trivially decidable in finite time for every possible board, even if the board is infinite!

That seems to leave no place for non-computability to hide.<sup><a href="#plus">[+]</a></sup>

Now everything hinges on how we define free will, and, perhaps, on the frame of reference we are considering.

## What is "Free Will?"

<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/OnxkfLe4G74" title="Freewill, by Rush" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>

Free will is notoriously difficult to pin down. Probably the most succinct, but rigorous, definition can be found [here](http://plato.stanford.edu/entries/freewill/), which itself states:

> "If there is such a thing as free will, it has many dimensions. In what follows, I will sketch the freedom-conferring characteristics that have attracted most of the attention. The reader is warned, however, that while many philosophers emphasize a single such characteristic, perhaps in response to the views of their immediate audience, it is probable that most would recognize the significance of many of the other features discussed here."

In the talk above Dr. Dennett uses Huntington's Disease to illustrate his own concept of free will. He emphasizes choices made which avoid some otherwise inevitable outcome -- like choosing to treat a completely fatal genetic condition.<sup><a href="#ref2">[2]</a></sup> Unfortunately, again, this begs the question: "if your choice making mechanism is deterministic how are you choosing to treat the disease any more than a toaster chooses when to stop toasting bread slices?"

It's all a bit unsatisfying. Yet, I'm glad I watched the talk because it got me thinking about whether or not he was implying that free will really hinges on making a choice that confounds the predictions of some outside observer.

What I mean is, a doctor can read your DNA and predict with 100% certainty that you will die, however, it's likely *computationally unfeasible* for him to predict whether or not you will choose to take treatment. In that circumstance you have *de facto* free will. That is, to any other observer within your own universe/frame of reference you will always appear to be a free agent. Maybe that's good enough.

Moving back to the Game of Life world, imagine a pattern attempting to predict the changes within another pattern. To do so, they'll need to reach out and "touch" the boundaries of that other pattern, but by the time they'd made a single reading the world would have ticked and the state would have changed. Further, their own interactions with other patterns will modify the state of the board so that, for large patterns, they won't be able to reliably predict the state of its inner tiles based on some incomplete perimeter data.

From within the game board, with no way for a pattern to always predict the behavior of other patterns, free will seems to exist. Sure, to an observer outside of their frame of reference [us] each pattern is a totally predictable automaton; but to a "scientist" pattern [on the board] that should make no difference. To them, if something isn't provable it's not worth worrying about. Given that, if de facto free will exists, I am willing to convert from fatalism to compatibilism.<sup><a href="#minus">[-]</a></sup>

If you're interested in reading some more thoughtful opinions on the subject I recommend the blog of my good friend [Jason Orendorff](http://jorendorff.blogspot.com/2015/05/determinism.html) and the [Stanford Encyclopedia of Philosophy](http://plato.stanford.edu/entries/compatibilism/)

<ol class="refs">
<li id="plus" data-mark="+">Likewise we could imagine our world as being described by <i>N</i> decision problems where <i>N</i> is the number of particles in the universe and the problems concern basic physical quantities like momentum. Unfortunately, thanks to the uncertainty principle, our responses are limited to probability distributions rather than absolute values.</li>
<li id="minus" data-mark="-">To further this debate it would be interesting to try constructing a formal proof that a pattern exists in the Game of Life who's state could never be predicated by another pattern.</li>
<li id="ref1" data-mark="1"><a href="https://books.google.com/books?id=gDbOAK89tmcC&amp;pg=PA145">“Shadows of the Mind: A Search for the Missing Science of Consciousness”, Roger Penrose</a></li>
<li id="ref2" data-mark="2">The Huntington's Disease bit starts around <a href="https://youtu.be/Lg-9k1uAHCo?t=2579">42:59</a>.</li>
</ol>

<script class="source">
function Lyfe(width, height) {
    var self = this;
    self.width = width;
    self.height = height;
    self.board = new Array(width);
    for (var i = 0; i < height; i++)
        self.board[i] = new Array(width);
    self.randomize = function(seed) {
        for (var i = 0; i < self.height; i++) {
            for (var j = 0; j < self.width; j++) {
                seed ^= seed >> 12;
                seed ^= seed << 25;
                seed ^= seed >> 27;
                if (seed % 255 < 50) {
                    self.board[i][j] = true;
                } else {
                    self.board[i][j] = false;
                }
            }
        }
        return self;
    };
    self.tick = function() {
        var dead = [];
        var live = [];
        for (var y = 0; y < self.height; y++) {
            for (var x = 0; x < self.width; x++) {
                var count = 0;
                if (y > 0) {
                    count = x > 0 && self.board[y - 1][x - 1] ? count + 1 : count;
                    count = self.board[y - 1][x] ? count + 1 : count;
                    count = x < self.width + 1 && self.board[y - 1][x + 1] ? count + 1 : count;
                }
                count = x > 0 && self.board[y][x - 1] ? count + 1 : count;
                count = x < self.width + 1 && self.board[y][x + 1] ? count + 1 : count;
                if (y < self.height - 1) {
                    count = x > 0 && self.board[y + 1][x - 1] ? count + 1 : count;
                    count = self.board[y + 1][x] ? count + 1 : count;
                    count = x < self.width + 1 && self.board[y + 1][x + 1] ? count + 1 : count;
                }
                if (count < 2 || count > 3)
                    dead.push([y, x]);
                if (count == 3)
                    live.push([y, x]);
            }
        }
        for (var i in dead)
            self.board[dead[i][0]][dead[i][1]] = false;
        for (var i in live)
            self.board[live[i][0]][live[i][1]] = true;
    };
    self.drawToConsole = function() {
        for (var i = 0; i < self.height; i++) {
            console.log(self.board[i].map(function (v) { return v ? '#' : '.'; }).join(''));
        }
    };
    self.draw = function(e) {
        e.innerHTML = '';
        for (var i = 0; i < self.height; i++) {
            e.innerHTML += self.board[i].map(function (v) { return v ? '#' : '.'; }).join('');
            e.innerHTML += '<br/>';
        }
    };
    self.run = function(rate, e) {
        try {
            (Window);
            setInterval(function() { self.tick(); self.draw(e); }, rate || 250);
        } catch (_) {
            setInterval(function() { self.tick(); self.drawToConsole(); }, rate || 250);
        }
    }
}

try {
    (module);
    module.exports = Lyfe;
} catch(e) {};
</script>

<script>
var SEED = 22, WORLD = document.getElementById('lyfe'), LYFE = new Lyfe(90, 40).randomize(SEED);
LYFE.draw(WORLD);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) LYFE.run(200, WORLD);
</script>
