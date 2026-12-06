---
layout: post
title: "Process Posterity"
date: 2014-05-17
genres: [poetry]
blurb: "In this state of limbo, the child is a zombie."
---

A child process,\
spawned with [fork](https://man7.org/linux/man-pages/man2/fork.2.html),\
terminated with [_exit](https://man7.org/linux/man-pages/man2/_exit.2.html);\
status determined with [wait](https://man7.org/linux/man-pages/man2/waitid.2.html).

Post-execution,\
child metadata lingers,\
remaining in the process table,\
until its status is known.

In this state of limbo,\
the child is a **zombie**;\
if its parent dies,\
the child is an orphan.

**init**, [pid](https://man7.org/linux/man-pages/man7/credentials.7.html) == 1,\
is a foster parent;\
adopting orphaned processes,\
their [ppid](https://man7.org/linux/man-pages/man7/credentials.7.html) becomes 1.

init is a reaper,\
freeing process table slots;\
calling wait periodically,\
may its zombies R.I.P
