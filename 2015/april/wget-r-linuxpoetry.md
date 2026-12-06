---
layout: post
title: "wget <nobr>-r</nobr> linuxpoetry.com"
date: 2015-04-05
genres: [computers]
blurb: "A nice trick, if you're as cheap and lazy as I am."
---

This month my free year of AWS ran out, so, linuxpoetry.com was moved to github pages (for free hosting). The whole process took about 5 minutes -- most of which was spent trying to remember the credentials to my godaddy account -- which is interesting because github pages only supports static sites, and linuxpoetry.com is an (extremely poorly written) django application.

I was able to convert my django app into a static website in 30 seconds by simply crawling the pages with `wget -r`. If you ever find yourself in the same situation, and you're as cheap and lazy as I am, it's a nice trick....

<figure>
  <img src="wget.gif" width="901" height="605" alt="A screen recording: the site runs locally, wget -r crawls it, and the pages it saved are pushed to GitHub.">
</figure>
