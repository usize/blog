---
layout: post
title: "&lt;linux/mm_types.h&gt;"
date: 2014-05-10
genres: [poetry]
blurb: "Geological formations, in kernel space."
---

Process metadata,\
encapsulated in data structures;\
geological formations,\
in kernel space.

distributed in stratum,\
yielding subsystem datum;\
pointing the way,\
down a chain of inference.

[mm_struct](https://lxr.linux.no/linux+v2.6.28.1/include/linux/mm_types.h#L173), describes program memory;\
delimiting segments, like heap and stack,\
exposing metrics, like vm_total and rss,\
referencing [vm_area_struct](https://lxr.linux.no/linux+v2.6.28.1/include/linux/mm_types.h)s and [pgd_t](https://github.com/torvalds/linux/blob/v2.6.28/arch/um/include/asm/page.h#L61)s.

A vm_area_struct [vma],\
denotes a range of memory;\
virtual addresses,\
access permissions.

mm_struct.mmap,\
a linked list of **vma**s,\
`cat /proc/<pid>/maps;`\
`# prints the list`

pgd_t, a *page table*,\
made of page table entries (pte);\
each pte an address mapping,\
virtual to physical.

mm_struct.pgd is tethered,\
as implied, to a process;\
page tables switch,\
along with context.
