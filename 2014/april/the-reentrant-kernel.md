---
layout: post
title: "The Reentrant Kernel"
date: 2014-04-28
genres: [poetry]
blurb: "If interrupted, will return a result, which is not perturbed."
---

A reentrant function,\
if interrupted,\
will return a result,\
which is not perturbed.

~~~
int global_int;
int is_not_reentrant(int x) {
  int x = x;
  return global_int + x; },
~~~
{: style="margin-bottom: -1.5rem"}

depends on a global variable,\
which may change during execution.

~~~
int global_int;
int is_reentrant(int x) {
  int saved = global_int;
  return saved + x; },
~~~
{: style="margin-bottom: -1.5rem"}

mitigates external dependency,\
it is reentrant, though not thread safe.

UNIX kernels are reentrant,\
a process may be interrupted while in kernel mode,\
so that, for instance, time is not wasted,\
waiting on devices.

Process alpha requests to read from a device,\
the kernel obliges,\
CPU switches into kernel mode,\
system call begins execution.

Process alpha is waiting for data,\
it yields to the scheduler,\
process beta writes to a file,\
the device signals that data is available.

Context switches,\
process alpha continues execution,\
data is fetched,\
CPU enters user mode.
