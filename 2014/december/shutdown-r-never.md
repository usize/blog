---
layout: post
title: "shutdown <nobr>-r</nobr> never"
date: 2014-12-03
genres: [computers]
blurb: "Rebooting was costing us nearly five months of machine time, every day."
---

For the past month I've worked on achieving the effects of a reboot without actually doing one. Sort of a "virtual" reboot. This isn't a usual optimization; but in Mozilla's case it's likely to create a huge impact on performance.

Mozilla build/test infrastructure is complex. The jobs can be expensive and messy. So messy that, for a while now, machines have been rebooted after completing tasks to ensure that environments remain fresh.

This strategy works marvelously at preventing unnecessary failures; but wastes a lot of resources. In particular, with reboots taking something like two minutes to complete, and at around 100k jobs per day, a whopping 200,000 minutes of machine time. That's nearly five months - *yikes*!<sup><a href="#ref1">[1]</a></sup>

Yesterday I began rolling out these "virtual" reboots for all of our Linux hosts, and it seems to be working well [edit: after a few rollbacks]. By next month I should also have it turned on for OSX and Windows machines.

<figure>
  <img src="builds.png" width="1508" height="364" alt="A machine’s list of recent builds, every one of them successful.">
</figure>

<figure>
  <img src="reboot-skipped.png" width="368" height="154" alt="Step 13 of a build, reboot: reboot skipped.">
</figure>

## What does a "virtual" reboot look like?

For starters [pun intended], each job requires a good amount of setup and teardown, so, a sort of init system is necessary. To achieve this a utility called [runner](https://github.com/mozilla/build-runner) has been created. *Runner is a project that manages starting tasks in a defined order. If tasks fail, the chain can be retried, or halted.* Many tasks that once lived in /etc/init.d/ are now managed by runner including buildbot itself.

<figure>
  <img src="runner.gif" width="600" height="260" alt="A terminal recording: runner goes around and around two test tasks, bar and foo.">
</figure>

Among runner's tasks are various scripts for cleaning up temporary files, starting/restarting services, and also a utility called [cleanslate](https://github.com/mozilla/build-cleanslate). Cleanslate resets a user's running processes to a previously recorded state.

At boot, cleanslate takes a snapshot of all running processes, then, before each job it kills any processes (by name) which weren't running when the system was fresh. This particular utility is key to maintaining stability and may be extended in the future to enforce other kinds of system state as well.

<figure>
  <img src="cleanslate.gif" width="600" height="260" alt="A terminal recording: cleanslate saves a list of running processes, top is started, and the next time cleanslate runs it kills top.">
</figure>

The end result is this:

*old work flow*

~~~
Boot + init -> Take Job -> Reboot (2-5 min)
~~~

*new work flow*

~~~
Boot + Runner -> Take Job -> Shutdown Worker
(runner loops and restarts worker)
~~~

<ol class="refs">
<li id="ref1">What’s more, this estimate does not take into account the fact that jobs run faster on a machine that’s already “warmed up.”</li>
</ol>
