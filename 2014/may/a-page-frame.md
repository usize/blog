---
layout: post
title: "A Page Frame"
date: 2014-05-01
genres: [poetry]
blurb: "An uninterrupted space, denoted by logical memory addresses."
---

Virtual memory isolates each process,\
so that, from its point of view,\
it resides within an uninterrupted space,\
denoted by logical memory addresses.

Logical addresses are subdivided,\
contained in aligned chunks called pages,\
where, say, for a page size of four kilobytes,\
page one begins at address 0, page two at 4096, ...

A corresponding physical address space,\
with dimensions equal to a page of logical addresses,\
allows each logical address to map to a physical address,\
this is a page frame.
