---
layout: post
title: "x86 Segmentation"
date: 2014-06-29
genres: [poetry]
blurb: "Artifact of a bygone era."
---

A vestigial step of address translation,\
for mapping > 2<sup>16</sup> bytes of memory,\
via 16-bit registers.

The **logical address** schema:\
segment selector and offset -\
artifact of a bygone era.

The segment selector is an index,\
into a descriptor table, storing segment boundaries,\
as **linear addresses**.

Storing the selector in a particular register\
indicates what type of segment is being referenced:\
[ss] stack, [cs] code, or [ds] data.

To derive a linear address:\
look up the segment's linear address,\
add the offset.

Lest paging is disabled,\
the paging unit maps linear to **physical** [addresses],\
else; linear == physical.

The kernel [bypasses segmentation](https://github.com/torvalds/linux/blob/v2.6.31/arch/x86/kernel/cpu/common.c#L102),\
initializing all boundaries as 0-2<sup>32</sup>.
