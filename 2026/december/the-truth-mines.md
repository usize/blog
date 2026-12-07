---
layout: post
title: "The Truth Mines"
date: 2026-12-06 12:00:00
genres: [AI]
blurb: "Advancing mathematics in some tiny way, for about $50."
---

A few weeks ago I wondered how difficult it might be for Fable 5.2 to advance mathematics in some tiny but trivial-to-prove way. About six hours later, it had seemingly done it, by improving on a result in an old graph theory problem that hadn't been bested since 2008.

In short, it's a special kind of graph with easy-to-verify but hard-to-find properties. Here's what it looks like:

<figure>
  <img src="the-truth-mines.svg" width="680" height="680" alt="A round, lacy web of 624 dots joined by 936 lines, the same after every 15 degree turn. A route of nine lines across it is picked out in orange.">
  <figcaption>624 nodes, three links each, and never more than nine hops from any one to any other. The orange route is nine. Before this, the biggest in <a href="https://web.mat.upc.edu/francesc.comellas/delta-d/table_degree_diameter.html">the record table</a> had 600 nodes.</figcaption>
</figure>

There's a whole explainer [here](https://usize.github.io/truth-mines/docs/).

Funny enough, finding the graph cost only about $50 at API prices, while checking it, writing the explainer and searching for additional problems cost [about 3x as much](https://github.com/usize/truth-mines/blob/main/COSTS.md).

The striking thing here, is that it's seemingly possible to treat the API as a vending machine for novel maths where you slide in $50 and out comes some new knowledge. That's neato in graph theory but starts to become much heavier when you consider how it might apply to chemistry, biology or materials science. Really any applied field.

**Update, December 7:** Dr. Comellas, who keeps the record table, came back quickly with a verification and added us to the table. To quote him:

> This is a really nice result, as improving entries for graphs of relatively small order is particularly difficult. I have independently verified the graph and updated the table and the corresponding entry for (3,9).

<figure>
  <a href="https://web.mat.upc.edu/francesc.comellas/delta-d/table_degree_diameter.html"><img src="the-truth-mines-table.png" width="1836" height="1342" alt="The table of largest known graphs. In the row for degree 3, the entry for diameter 9 is 624, colored gold. Below the table, the newest update reads: Morgan Foster, gold, December 7, 2026 (3,9)."></a>
  <figcaption>Top row, in gold: 624.</figcaption>
</figure>

In the end, I'm happy to report that the experiment was a roaring success.

*The name is from Greg Egan's [Diaspora](https://www.gregegan.net/DIASPORA/DIASPORA.html). Fable is made by Anthropic, where I work.*
