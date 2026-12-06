---
layout: post
title: "To Serve Developers"
date: 2015-05-01
genres: [computers]
blurb: "My new dream in life: no more fighting w/deps."
---

The neatest thing about release engineering, is the fact that our pipeline forms the primary bridge between users and developers. On one end, we maintain the CI infrastructure that engineers rely on for thorough testing of their code, and, on the other end, we build stable releases and expose them for the public to download. Being in this position means that we have the opportunity to impact the experiences of both contributors and users by improving our systems (it also makes working on them a lot of fun).

Lately, I've become very interested in improving the developer experience by bringing our CI infrastructure closer to contributors. In short, I would like developers to have access to the same environments that we use to test/build their code. This will make it:

- easier to run tests locally
- easier to set up a dev environment
- easier to reproduce bugs (especially environment dependent bugs)

<figure>
  <img src="release-pipeline.png" width="1144" height="824" alt="Four black and white photos. 1.) Hackers Ship Code. 2.) Patches Tested (CI). 3.) Release (Repacks/Signing/Updates). 4.) Uploaded / Exposed to public.">
  <figcaption>The release pipeline from 50,000ft</figcaption>
</figure>

## How?

The first part of my plan revolves around integrating release engineering's CI system with a tool that developers are already using: [mach](https://web.archive.org/web/20150502090757/https://developer.mozilla.org/en-US/docs/Mozilla/Developer_guide/mach); starting with a utility called: [mozbootstrap](https://web.archive.org/web/20150512114057/https://developer.mozilla.org/en-US/docs/Simple_Firefox_build/Linux_and_MacOS_build_preparation) -- a system that detects its host operating system and invokes a package manager for installing all of the libraries needed to build firefox desktop or firefox android.

The first step here was to make it possible to automate the bootstrapping process (see bug: [1151834](https://bugzilla.mozilla.org/show_bug.cgi?id=1151834) "allow users to bootstrap without any interactive prompts"), and then integrate it into the standing up of our own systems. Luckily, at the moment I'm also porting some of our Linux builds from [buildbot](https://wiki.mozilla.org/ReleaseEngineering#Buildbot) to [TaskCluster](https://docs.taskcluster.net/) (see bug: [1135206](https://bugzilla.mozilla.org/show_bug.cgi?id=1135206)), which necessitates scrapping our old chroot based build environments in favor of docker containers. This fresh start has given me the opportunity to begin this transition painlessly.

This simple change alone strengthens the interface between RelEng and developers, because now we'll be using the same packages (on a given platform). It also means that our team will be actively maintaining a tool used by contributors. I think it's a huge step in the right direction!

## What platforms/distributions are you supporting?

Right now, I'm only focusing on Linux, though in the future I expect to support OSX as well. The bootstrap utility supports several distributions (Debian/Ubuntu/CentOS/Arch), though, I've been trying to base all of release engineering's new docker containers on Ubuntu 14.04 -- as such, I'd consider this our *canonical* distribution. Our old builders were based on CentOS, so it would have been slightly easier to go with that platform, but I'd rather support the platform that the majority of our contributors are using.

## What about developers who don't use Ubuntu 14.04, and/or have a bizarre environment

> My new dream in life: integrate [@docker](https://twitter.com/docker) into Mozilla's build system / developer toolchain [-- no more fighting w/deps](https://bugzilla.mozilla.org/show_bug.cgi?id=1133877)
>
> — @mrrrgn, March 2, 2015

One fabulous side effect of using TaskCluster is that we're forced to create docker containers for running our jobs, in fact, they even [live in mozilla-central](https://hg.mozilla.org/mozilla-central/file/570bb53a3e7b/testing/docker/). That being the case, I've started a conversation around integrating our docker containers into mozbootstrap, giving it the option to pull down a releng docker container in lieu of bootstrapping a host system.

On my own machine, I've been mounting my src directory inside of a builder and running `./mach build`, then `./mach run` within it. All of the source, object files, and executables live on my host machine, but the actual building takes place in a black box. This is a very tidy development workflow that's easy to replicate and automate with a few bash functions [which releng should also write/support].

\[[A simulation](https://cutecatgifs.com/wp-content/uploads/2013/06/Cat-Jack-in-the-Box.gif) of how I'd like to see developers interacting with our docker containers.\]
{: .note .c}

Lastly, as the final nail in the coffin of hard to reproduce CI bugs, I'd like to make it possible for developers to run our TaskCluster based test/build jobs on their local machines. Either from mach, or a new utility that lives in [/testing](https://hg.mozilla.org/mozilla-central/file/570bb53a3e7b/testing/).

If you'd like to follow my progress toward creating this brave new world -- or heckle me in bugzilla comments -- check out these tickets:

- [Bug 1135206 - [tracker] Drive FF Desktop builds from TaskCluster](https://bugzilla.mozilla.org/show_bug.cgi?id=1135206)
- [Bug 1133877 - Combine MozBoot with docker build-environments (Docker images based on Mozilla's in house builders)](https://bugzilla.mozilla.org/show_bug.cgi?id=1133877)

And this repo, where I keep my scratch work:

- https://github.com/mrrrgn/ff64-build
