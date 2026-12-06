---
layout: post
title: "<code>service \"Dockerized Firefox Builds\" status</code>"
date: 2015-06-10
genres: [computers]
blurb: "155 patches, and approximately 8,977 cups of coffee."
---

After 160 [work] days, 155 patches, and approximately 8,977 cups of coffee; I'm now wrapping up my third quarter with Mozilla -- the time has flown by! In these first eight months I've written some fun code, shaved enough yaks to knit a new [wool sweater](https://www.amazon.co.uk/Maison-Martin-Margiela-Striped-Sweater/dp/B00S1IN0SM), and become acquainted with the ghosts of Mozilla RelEng past, present, and future; to great effect.

<figure>
  <img src="buildbot.jpg" width="276" height="184" alt="Scrooge, in his nightcap, beside the hooded Ghost of Christmas Yet to Come in The Muppet Christmas Carol.">
  <figcaption>“Behold child, ’tis buildbot”</figcaption>
</figure>

Quarter one was spent getting familiar with Mozilla RelEng's legacy: re-writing/taking ownership of existing services like [clobberer](https://wiki.mozilla.org/ReleaseEngineering/Applications/Clobberer). The second was all about optimizing our existing infrastructure: principally by rolling out [runner](https://wiki.mozilla.org/ReleaseEngineering/Applications/Runner). Then, this one has been dedicated to new beginnings: porting jobs from our old buildbot based CI infra to the shiny new [TaskCluster](https://docs.taskcluster.net/) based one.

In moving [Linux] jobs from buildbot to TaskCluster, I've worked on docker containers which will build Firefox with all of the special options that RelEng needs. This is really cool because it means developers can download our images and work within them as well, thus creating parity between our CI infrastructure and their local environments (making it easier to debug certain bugs). So, what's my status update?

**The good news**: the container for Linux64 jobs is [in tree](https://hg.mozilla.org/mozilla-central/file/e101c589c242/testing/docker/desktop-build), and working for both Desktop and Android builds!

**The better news**: these new jobs are already working in the Try tree! They're hidden in treeherder, but you can reveal them with the little checkbox in the upper right hand corner of the screen. You can also just use this link: [https://treeherder.mozilla.org/#/jobs?repo=try&amp;exclusion_profile=false](https://treeherder.mozilla.org/#/jobs?repo=try&exclusion_profile=false)

<figure>
  <img src="treeherder.png" width="1438" height="396" alt="Treeherder’s list of Linux jobs. The row for Linux x64 opt ends with tc(B).">
  <figcaption>The job is under Opt Linux64: Tc(B)</figcaption>
</figure>

\# note: These are running alongside the old buildbot jobs for now, and hidden. The container is still changing a few times a week (sometimes breaking jobs), so the training wheels will stay on like this for a little while.

**The best news**: You can run the same job that the try server runs, in the same environment simply by installing docker and running the bash script below.

**Bonus**: A sister 32 bit container will be coming along shortly.

~~~
#!/bin/bash -e
# WARNING: this is experimental mileage may vary!

# Fetch docker image
docker pull mrrrgn/desktop-build:16

# Find a unique container name
export NAME='task-CCJHSxbxSouwLZE_mZBddA-container';

# Run docker command
docker run -ti \
  --name $NAME \
  -e TOOLTOOL_CACHE='/home/worker/tooltool-cache' \
  -e RELENGAPI_TOKEN='ce-n-est-pas-necessaire' \
  -e MH_BUILD_POOL='taskcluster' \
  -e MOZHARNESS_SCRIPT='mozharness/scripts/fx_desktop_build.py' \
  -e MOZHARNESS_CONFIG='builds/releng_base_linux_64_builds.py' \
  -e NEED_XVFB='true' \
  mrrrgn/desktop-build:16 \
  /bin/bash -c /home/worker/bin/build.sh \
  ;

# Delete docker container
docker rm -v $NAME;
~~~
