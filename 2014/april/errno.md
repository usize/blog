---
layout: post
title: "&lt;sys/errno.h&gt;"
date: 2014-04-23 12:00:00
genres: [poetry]
blurb: "Last Error: Previous owner died."
---

UNIX functions do not return exceptions,\
instead they set a global symbol: **errno**,\
a symbol which expands to an integer,\
an integer which is an *error code*.

sys/errno.h is a map,\
revealing the gaffe which each code implies,\
1: "Operation not permitted",\
2: "No such file or directory."

Worry not weary traveller,\
there are guides who will show you the way,\
[perror](https://man7.org/linux/man-pages/man3/perror.3.html), [strerror](https://man7.org/linux/man-pages/man3/strerror.3.html), [err](https://man7.org/linux/man-pages/man3/err.3.html), ....\
but beware.

~~~
#include <stdio.h>
#include <sys/errno.h>
int main() {
  errno = EOWNERDEAD /* 105 */;
  perror("Last Error");
}
>> "Last Error: Previous owner died."
~~~
