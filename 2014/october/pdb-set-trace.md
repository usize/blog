---
layout: post
title: "pdb.set_trace()"
date: 2014-10-09
genres: [computers]
blurb: "Half an hour, lost to commas."
---

Last night I read **[this awesome slide deck](https://speakerdeck.com/alangpierce/python-puzzlers)** of surprising Python gotchas. It immediately sprang to mind this evening when I lost half an hour to commas placed accidentally at the end of some variable declarations (silently transforming my data into tuples). >.&lt;

If you ever find yourself working with Python, and I suspect most Linux fans do at some time or other, the deck is well worth looking over.

<figure>
  <img src="pdb1.png" width="765" height="102" alt="An InterfaceError from a database query. One of its parameters is (u’debian’,), a tuple where a string should be.">
</figure>

<figure>
  <img src="pdb0.png" width="389" height="130" alt="At a Python prompt, my_dict.get(’a’) with a comma after it returns (1,).">
</figure>
