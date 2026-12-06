---
layout: post
title: "The Idle Thread"
date: 2014-07-15
genres: [poetry]
blurb: "Doing nothing is complex for an operating system."
---

Doing nothing is complex\
for an operating system;\
running in an infinite loop,\
responding to interrupts.

CPUs have low power states,\
tiered, components powered down -\
the time to resume full activity\
described as *exit latency*.

A lower power state,\
means higher *exit latency* -\
the appropriate idle state\
depends on context.

Defined in [&lt;linux/cpuidle.h>](https://github.com/torvalds/linux/blob/v3.15/include/linux/cpuidle.h),\
changes are applied via driver modules;\
cpuidle drivers enact idle states,\
by registration with CPUs.

Heuristics determine state,\
upcoming timer events are measured,\
guessing the most efficient way\
to get nothing done.

[process.c](https://github.com/torvalds/linux/blob/v2.6.31/arch/x86/kernel/process_64.c#L110)

~~~
/* The idle thread. There's no useful work to be
 * done, so just try to conserve power and have a
 * low exit latency (ie sit in a loop waiting for
 * somebody to say that they'd like to reschedule)*/
void cpu_idle(void) { ... }
~~~
