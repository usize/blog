---
layout: post
title: "The Process"
date: 2014-04-26
genres: [poetry]
blurb: "Each process is a world with its own address space."
---

A process is an abstraction,\
a context for programs in execution.

One process may execute multiple programs in sequence,\
multiple processes may execute the same program concurrently.

Each process is a world with its own address space,\
and though only one process can inhabit it,\
a LWP (light weight process) spawned via [clone](https://linux.die.net/man/2/clone),\
may share memory with its parent.

Preemptable processes are good citizens,\
they wait patiently when interrupted by a scheduler.

The scheduler allows finite hardware resources to support simultaneous execution,\
that is, multiprocessing.\
The scheduler may pause a running process and continue running another,\
that is, context switching.

The operating system itself acts within the execution context of a process,\
when a system call is made the CPU enters kernel mode,\
instructions continue with temporarily augmented permission,\
until the CPU enters user mode once again.
