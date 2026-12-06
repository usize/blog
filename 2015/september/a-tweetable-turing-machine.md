---
layout: post
title: "A Tweetable Turing Machine"
date: 2015-09-16
genres: [computers]
blurb: "Sure enough, it works!"
foot: "The gist, and a GIF that went with this post, are gone."
---

I woke up a few weekends ago, after a night of working homework problems, and realized that I could probably fit a Turing machine into a tweet.... Sure enough, it works!

Here's a gist with an example program and many improvements: https://gist.github.com/mrrrgn/3200044be3fd31f4c3b5

<blockquote>
<pre class="wrap"><code>t=(c,k)=&gt;{i=0;s='q0';while(true){p=c[s+k[i]];if(p[0]=='t'||p[0]=='f'){return p[0]};;k[i]=p[0];if(p[1]=='R'){i++}else{i--};s=p[2]+p[3];}};</code></pre>
<p>— @mrrrgn, August 9, 2015</p>
</blockquote>
