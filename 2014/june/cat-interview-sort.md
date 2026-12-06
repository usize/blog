---
layout: post
title: "cat /tmp/interview | sort"
date: 2014-06-21
genres: [computers]
blurb: "One trick to memorize before a whiteboard session."
---

During my short career I've interviewed at several "hot" silicon valley companies for SWE roles, and, so far at least, I've been lucky enough to have done passably well in all of the coding challenges. Not that I always knocked it out of the park; but I've managed to get offers from all of the companies I did whiteboard sessions with (albeit barely in some cases).

There are a lot of great resources that will help you [master these sorts of interviews](https://www.amazon.com/Cracking-Coding-Interview-Programming-Questions/dp/098478280X); but if you're in a pinch and don't have time for comprehensive studying, my experiences suggest that there is at least one trick every interviewee should memorize before walking into a whiteboard session.

That is, in whatever language you're expected to work in, **know how to sort a hash/tree map by value**. For whatever reason, this has been a crucial component of many of the solutions I've given.

**Python**:

~~~
d = {"k1": 4, "k2": 0, "k3": 2}
sorted(d.items(), key=lambda x: x[1])
# returns [("k2", 0), ("k3", 2), ("k1", 4)]
~~~

**Javascript**:

~~~
var d = new Array(
    {"key": "k1", "val": 4},
    {"key": "k2", "val": 0},
    {"key":"k3", "val": 2}
);
d.sort(function(a, b) { return a.val - b.val; });
~~~

**C++**:

~~~
std::map<std::string, int> d;
d["k1"] = 4; d["k2"] = 0; d["k3"] = 2;
std::map<int, std::string> d_reversed;
std::map<std::string, int>::iterator it = d.begin();
for (it; it!=d.end(); ++it) {
    // the key will be ordered by default
    d_reversed[it->second] = it->first;
}
~~~
