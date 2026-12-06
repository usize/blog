---
layout: post
title: "The Pessimistic Technologist"
date: 2014-06-12
genres: [essay]
blurb: "Playing with computers should be fun."
---

> "The tragedy of a species becoming unfit for life by over-evolving one ability is not confined to humankind. Thus it is thought, for instance, that certain deer in paleontological times succumbed as they acquired overly-heavy horns. The mutations must be considered blind, they work, are thrown forth, without any contact of interest with their environment.
>
> In depressive states, the mind may be seen in the image of such an antler, in all its fantastic splendour pinning its bearer to the ground."
>
> — Peter Wessel Zapffe, *The Last Messiah*

During my foray into STEM I've noticed that the archetypal [constructive pessimist](https://web.archive.org/web/20140503232214/http://techbrew.net/7h4r012rh1d0-923h23d/) is, implicitly or explicitly, in every field, considered to be a sort of [arhat](https://en.wikipedia.org/wiki/Arahant); the fully awakened engineer. The problem is, I think that this concept is often misunderstood; creating environments where jaded demeanors are associated with expertise. Where having an eye for detail and realistic expectations about performance, requirements, and scope are conflated with being a curmudgeon.

This misunderstanding was painfully inscribed within the culture of one of my previous teams. It first became apparent during an early one-on-one, where my manager asked me to bring him a list of complaints and criticisms of my team's projects and approaches. Fair enough in itself, except that this was expected *each week* thereafter. Three months in, I always felt very stressed before meetings when I couldn't find enough things to criticize. Looking back, it was completely nutty.

The idea that forcing everyone on the team to constantly criticize each other would help us become über engineers was, in my opinion, an excellent example of managerial [cargo cult](https://en.wikipedia.org/wiki/Cargo_cult) thinking. Collaboration is great; but what we had was an environment where everyone was so busy tearing each other down that it was exhausting trying to accomplish almost anything....

Case in point, I was tasked with creating a simple logging system for some of our scheduled maintenance jobs. Considering our scale, I decided to write the logs to a sql server and roll them into a Hadoop cluster for long-term storage in three day intervals - robust, easy to grok, and straightforward to implement. I ran my idea by some people on the team and lost an entire day chasing red herrings (for instance having to justify why we shouldn't use HBase for logging such a small amount of data).

I quickly learned that I couldn't rely on my team mates for advice. We had been pushed to play the part of the jaded, pessimistic, engineer and, as a result, became completely dysfunctional.

Playing with computers should be **fun** and good teams should default to providing each other with a supportive environment. It's nearly impossible to design a system's specifications perfectly from the start; the most important thing is having the motivation to get started building *something* in the first place. We shouldn't be afraid to tell one another: "hey, that sounds like a good approach." \*high five\*

If a negative inquisitorial demeanor is a necessary component of reaching nirvana, I don't think I mind being among the unenlightened.
