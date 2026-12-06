---
layout: post
title: "Announcing the AI Gateway Working Group"
date: 2026-03-09
when: March 2026
genres: [AI]
blurb: "A few months of co-chairing, and an egress proposal."
---

For the past few months I've had the privilege of working heavily on [this work-group](https://www.kubernetes.dev/blog/2026/03/09/announcing-ai-gateway-wg/), acting as a co-chair and contributing to its [egress proposal](https://github.com/kubernetes-sigs/wg-ai-gateway/blob/main/proposals/10-egress-gateways.md) in particular.

It's a really crucial component for GenAI systems, because all of the AI specific network policy we're applying: kv cache aware routing, guardrails policies, token based rate limiting and more... lack a fully featured control-plane. This is a big problem since e.g., many use cases imply strict requirements around policy ordering.

Our meetings are all recorded and available on YouTube [here](https://www.youtube.com/playlist?list=PL69nYSiGNLP0sN57uRPbr38QX6tJxxV0o).
