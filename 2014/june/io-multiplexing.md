---
layout: post
title: "I/O Multiplexing"
date: 2014-06-05 12:00:00
genres: [poetry]
blurb: "Like tributaries feeding a river."
---

Muxing: a confluence of data streams,\
transmitted via shared channel;\
like tributaries feeding a river,\
yielding efficient concurrent transport.

Sets of open file descriptors, i/o streams,\
reading, writing, and errors are signals,\
which may be watched by [select](https://linux.die.net/man/2/select) or [poll](https://linux.die.net/man/2/poll);\
compressed into a stream [of events].
