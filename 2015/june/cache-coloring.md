---
layout: post
title: "Cache Coloring :: Beauty and Consistency"
date: 2015-06-30
genres: [poetry]
blurb: "Leaving a hole in our poem!"
---

/\* load stanzas into the cache by clicking them \*/
{: .note}

<button type="button" id="coloring" aria-pressed="false">toggle cache coloring</button>

`[0x00]` Imagine stanzas, like programs, mapped\
`[0x01]` to a common pool of memory -\
`[0x02]` so that lines in different stanzas,\
`[0x03]` might share the same memory address.

`[0x08]` Likewise, a cache points to the same\
`[0x01]` memory pool as the stanzas.\
`[0x06]` So that one cache line may point\
`[0x03]` to multiple memory addresses.

`[0x04]` The cache presents a problem:\
`[0x05]` two lines in the same stanza\
`[0x02]` may occupy the same cache line -\
`[0x03]` leaving a hole in our poem!

`[0x08]` To prevent adjacent stanza lines\
`[0x01]` from being cached in the same location;\
`[0x02]` the cache, stanza, and address space\
`[0x07]` are marked with colors.

`[0x08]` Matching the colors makes it so\
`[0x01]` that adjacent lines in one structure,\
`[0x02]` remain adjacent after they are copied\
`[0x03]` into another.

<div id="cache" aria-live="polite"></div>

<style>
.post.poetry { --c0: #c62828; --c1: #1f5fbf; --c2: #2e7d32; --c3: #b45309; width: fit-content; margin: 0 auto; text-align: left; }
@media (prefers-color-scheme: dark) { .post.poetry { --c0: #ff8a80; --c1: #8ab4f8; --c2: #81c995; --c3: #fdba74; } }
.poetry p { font-size: min(1em, 3.85vw); } /* so that no line wraps on a phone */
.poetry code { margin-right: .7em; }
.poetry .note { text-align: center; }
.poetry [role=button] { cursor: pointer; }
.poetry [role=button]:hover { color: var(--violet); }
#coloring { display: block; margin: 0 auto 1.8rem; padding: .45rem 1.1rem; font: italic .95rem/1.4 var(--text); color: var(--ink); background: var(--wash); border: 1px solid var(--violet); border-radius: 4px; cursor: pointer; }
#coloring[aria-pressed=true] { background: var(--violet); color: var(--paper); }
#cache { position: sticky; bottom: 0; padding: .7rem 0; background: var(--paper); border-top: 1px solid var(--hair); }
#cache p { margin: 0; min-height: 1.7em; }
</style>

<script>
(function () {
  var button = document.getElementById('coloring'), box = document.getElementById('cache');
  var coloring = false, cache = [];

  // Without coloring, some of a stanza's lines always land in the same slot
  function slot(address) {
    if (address == 1 || address == 8) return 0;
    if (address == 2 || address == 4) return 1;
    return address % 4;
  }

  function show() {
    box.innerHTML = '<b>cache</b>';
    for (var i = 0; i < 4; i++) {
      var p = box.appendChild(document.createElement('p'));
      if (cache[i]) p.append(cache[i].code.cloneNode(true), cache[i].text);
    }
  }

  function color(line) {
    line.code.style.color = coloring ? 'var(--c' + line.address % 4 + ')' : '';
  }

  var stanzas = Array.from(document.querySelectorAll('.post > p:has(code)'), function (p) {
    var lines = Array.from(p.querySelectorAll('code'), function (code) {
      return { code: code, text: code.nextSibling.textContent, address: parseInt(code.textContent.slice(1), 16) };
    });
    function load() {
      if (coloring) cache = lines.slice();
      else lines.forEach(function (line) { cache[slot(line.address)] = line; });
      show();
    }
    p.setAttribute('role', 'button');
    p.tabIndex = 0;
    p.addEventListener('click', load);
    p.addEventListener('keydown', function (e) {
      if (e.key == 'Enter' || e.key == ' ') { e.preventDefault(); load(); }
    });
    return lines;
  });

  button.addEventListener('click', function () {
    coloring = !coloring;
    button.setAttribute('aria-pressed', coloring);
    stanzas.forEach(function (lines) { lines.forEach(color); });
    cache = [];
    show();
  });

  show();
})();
</script>
