---
layout: post
title: "TaskCluster GitHub Has Landed"
date: 2015-09-11
genres: [computers]
blurb: "All it takes is a single config file. #DocsSoon"
---

[TaskCluster based CI](https://github.com/taskcluster/taskcluster-github) has landed for Mozilla developers. One can begin using the system today by simply dropping a `.taskcluster.yml` file into the base of their repository. For an example configuration file, and other documentation please see: [http://docs.taskcluster.net/services/taskcluster-github/](https://web.archive.org/web/20160327132223/http://docs.taskcluster.net/services/taskcluster-github/)

To get started ASAP steal [this config file](https://github.com/taskcluster/taskcluster-github/blob/master/.taskcluster.yml) and replace `npm install . && npm test` section with whatever commands will run your project's test suite. :)

> TC-GH ci is live: now any Mozillian can hook into TaskCluster by placing a single config file in their repo #DocsSoon
>
> — @mrrrgn, August 26, 2015
