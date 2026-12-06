---
layout: post
title: "struct kobject"
date: 2014-09-22
genres: [poetry]
blurb: "Bound to a concept more elegant than itself."
---

Each [kobject](https://github.com/torvalds/linux/blob/v3.16/include/linux/kobject.h) is a keystone,\
joining device model and sysfs.

Simple, fundamental;\
bound to a concept\
more elegant than itself.

And like all keystones, by nature,\
a kobject must be embedded within\
another structure to take true form.

Structures with a kobject\
inherit properties and functions,\
notably a *name* and [reference count](https://github.com/torvalds/linux/blob/v3.16/include/linux/kref.h#L24).

Reflected in the hierarchies of /sys,\
collections of kobjects form [ksets](https://github.com/torvalds/linux/blob/v3.16/include/linux/kobject.h#L167),\
collections of ksets form *subsystems*.

~~~
// to achieve representation in sysfs
int kobject_add(struct kobject *kobj);
~~~
