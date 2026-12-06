---
layout: post
title: "A Simple Rootkit That Pwns gcc &amp; Python"
date: 2014-11-12
genres: [computers]
blurb: "Hello World! becomes Hello Mrrrgn."
---

During last week's awesome AirMozilla talk [Why and How of Reproducible Builds: Distrusting Our Own Infrastructure For Safer Software Releases](https://web.archive.org/web/20141203235019/https://air.mozilla.org/why-and-how-of-reproducible-builds-distrusting-our-own-infrastructure-for-safer-software-releases/), an attack was demonstrated in the form of a root-kit which modified any source code read by gcc.

I thought it was neat, so I decided to [create my own root-kit](https://github.com/usize/simple-rootkit) which does the same sort of thing only for both gcc *and* the python interpreter. For my example, I decided to replace "World!" as in *Hello World!* with "Mrrrgn" in any strings read by [cc1](https://unix.stackexchange.com/questions/77779/relationship-between-cc1-and-gcc) or Python processes.

It does a good job of demonstrating just how easily tainted binaries can be produced from safe source code on compromised platforms; hence why deterministic builds are so important.

<figure>
  <img src="trust.gif" width="640" height="260" alt="A terminal recording: once the kernel module is loaded, a Python script and a C program that should both say Hello World! say Hello Mrrrgn.">
</figure>

## How did I do it?

In short, I wrote a wrapper for the read system call and used a kernel module to place it into the system call table. The process of stubbing out a system call is pretty interesting, if you'd like to learn more about it you should check out this awesome [blog post](https://memset.wordpress.com/2010/12/03/syscall-hijacking-kernel-2-6-systems/) or read the comments in my module's [source code](https://github.com/usize/simple-rootkit/blob/master/simple-rootkit.c).
