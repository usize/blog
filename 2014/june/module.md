---
layout: post
title: "&lt;linux/module.h&gt;"
date: 2014-06-19
genres: [poetry]
blurb: "The kernel, a caravanserai."
---

The kernel, a caravanserai,\
exposing a common tongue for [I/O] devices,\
integrated via data structures and functions,\
following the interfaces specified by [module.h](https://github.com/torvalds/linux/blob/v3.15/include/linux/module.h).

Implementors of these interfaces,\
may run in kernel mode, post compilation,\
loaded dynamically into the kernel via [modprobe](https://linux.die.net/man/8/modprobe),\
referred to as *device drivers*.

In user space device drivers appear like files,\
located in /dev, one may *read* and *write* in the usual way.

*Character* devices offer little control over I/O,\
being non-buffered, reads and writes are immediate;\
*block* devices are buffered, allowing random access,\
read and write, size and location, may be tuned.

Interacting with a device driver prompts the kernel,\
to call its associated function, to fulfill the request.

~~~
#include <linux/init.h>
#include <linux/module.h>
#include <linux/kernel.h>

static int poem_init(void) {
  printk("all thou seest is but a clod,\n");
  return 0;}

static void poem_exit(void) {
  printk("module of confounded royalty.\n");}

module_init(poem_init);
module_exit(poem_exit);
~~~

[insmod](https://linux.die.net/man/8/insmod) poem.ko;\
*all thou seest is but a clod,*\
[rmmod](https://linux.die.net/man/8/rmmod) poem.ko;\
*module of confounded royalty.*
