---
layout: post
title: "Demand Paging"
date: 2014-05-04
genres: [poetry]
blurb: "Segmentation fault, execution halts."
---

An austere implementation,\
of memory allocation,\
that allows process execution,\
with no pages in physical memory.

Accessing a page,\
backed by secondary storage,\
not in physical memory,\
*present* flag is 0.

[MMU](https://en.wikipedia.org/wiki/Memory_management_unit) raises a *page fault*,\
page is swapped from disk,\
copied to physical memory,\
process continues execution.

Accessing a page,\
not in physical memory,\
nor secondary storage,\
*invalid page fault*.

*Segmentation fault*,\
execution halts.
