---
layout: post
title: "pipe()"
date: 2014-04-29
genres: [poetry]
blurb: "Chaining processes into pipelines, bucket brigades."
---

A simple form of [IPC](https://en.wikipedia.org/wiki/Inter-process_communication),\
half-duplex, ferrying data via unidirectional byte streams,\
chaining processes into pipelines,\
bucket brigades.

[pipe](https://linux.die.net/man/2/pipe) will return two file descriptors,\
call them fd0 and fd1,\
represented internally as an inode,\
fd0 can read what's written to fd1.

Pipe alone does not enable IPC,\
fd0 and fd1 are only accessible from the process that created them,\
however, child processes inherit open file descriptors,\
[fork](https://linux.die.net/man/2/fork) is the answer.

P1 | P2, a simple pipeline,\
P1 calls pipe and forks, P2 is the child of P1,\
P2 closes fd1, P1 closes fd0,\
P1 writes to fd1, P2 reads from fd0.
