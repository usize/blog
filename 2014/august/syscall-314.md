---
layout: post
title: "syscall(314, &amp;systems_<wbr>programming_day)"
date: 2014-08-12
genres: [talks, computers]
blurb: "Compiling the kernel, with a few system calls of my own."
---

This weekend I'll be doing a talk/tutorial for "Systems Programming Day" in Nashville, TN. To prepare for the talk I created a handy Vagrant setup which downloads kernel source, patches it, compiles it, and installs it on the vm. I also wrote a few system calls which are patched in by default.

It's been a great learning experience. If you're interested in playing around with compiling the kernel and adding system calls feel free to check out my repository, links to the talk's slides are included in the readme.

[https://github.com/mrrrgn/syscall-3.9](https://web.archive.org/web/20140907042355/https://github.com/mrrrgn/syscall-3.9)

<figure>
  <img src="linux-compile.gif" width="705" height="407" alt="A terminal recording: Vagrant compiles and installs Linux 3.9.11, then a small program uses a new system call to say how many times it has been called.">
</figure>
