---
layout: post
title: "Introducing RelEng Containers: Build Firefox Consistently (For A Better Tomorrow)"
date: 2015-02-09
genres: [computers]
blurb: "Mozilla's build machines, in a Docker container near you."
---

From time to time, Firefox developers encounter errors which only appear on our build machines. Meaning -- after they've likely already failed numerous times to coax the failure from their own environment -- they must resort to requesting RelEng to pluck a system from our infrastructure so they can use it for debugging: we call this a [worker loan](https://wiki.mozilla.org/ReleaseEngineering/How_To/Request_a_slave), and they happen frequently.

*Case in point: [bug #689291](https://bugzilla.mozilla.org/show_bug.cgi?id=689291)*

Firefox is a huge open source project: worker loans can never scale enough to serve our community. So, this weekend I took a whack at solving this problem with [Docker](https://www.docker.com/). So far, five [of an eventual fourteen] containers have been published, which replicate the following aspects of our in house build environments:

- OS (Centos 6)
- libraries (yum is pointed at our in house repo)
- compilers/interpreters/utilities (installed to /tools)
- ENV variables

As usual, you can find my scratch work on GitHub: [mozilla/build-environments](https://github.com/mozilla/build-environments)

<figure>
  <img src="yum.png" width="992" height="1076" alt="The same yum search in one of the new containers and in plain CentOS 6. Only the first finds Mozilla’s own packages.">
</figure>

<figure>
  <img src="env.png" width="1888" height="972" alt="The environment variables inside a container, set the way they are on Mozilla’s build machines.">
</figure>

## What Are These Environments Based On?

For a long time, builds have taken place inside of chroots built with [Mock](https://fedoraproject.org/wiki/Projects/Mock). We have [three bare bones mock configs](https://hg.mozilla.org/build/puppet/file/d3f57f9d1ecc/modules/runner/files/mockbuild-config-templates) which I used to bake some base platform images:

- [mozilla-centos6-x86_64-android](https://hub.docker.com/r/mrrrgn/mozilla-centos6-x86_64-android)
- [mozilla-centos6-x86_64](https://hub.docker.com/r/mrrrgn/mozilla-centos6-x86_64)
- [mozilla-centos6-i386](https://hub.docker.com/r/mrrrgn/mozilla-centos6-i386)

On top of our Mock configs, we further specialize build chroots via build scripts powered by [Mozharness](https://wiki.mozilla.org/ReleaseEngineering/Mozharness). The specifications of each environment are laid out in these [mozharness configs](https://github.com/mozilla/build-mozharness/tree/master/configs). To make use of these, [I wrote a simple script](https://github.com/mozilla/build-environments/tree/master/utils/moz_configs_to_dockerfile) which converts a mozharness config into a Dockerfile.

The environments I've published so far:

- [releng_base_linux_64](https://hub.docker.com/r/mrrrgn/releng_base_linux_64)
- [releng_base_linux_32](https://hub.docker.com/r/mrrrgn/releng_base_linux_32)

The next step, before I publish more containers, will be to write some documentation for developers so they can begin using them for builds with minimal hassle. Stay tuned!
