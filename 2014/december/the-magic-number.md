---
layout: post
title: "The Magic Number: 0xAA55"
date: 2014-12-28
genres: [poetry]
blurb: "This poem is bootable."
foot: "The iso that went with this poem is gone. Its picture shows every byte, though, so Claude typed them back in. It still boots."
---

/\* This poem is [bootable](the-magic-number.png), download an iso [here](linux-poem-17.iso) \*/
{: .note}

~~~
poem:
  db \
  'A word gives life to bare metal', \
  'Bytes inviting execution', \
  'Guide to a sector to settle', \
  'A word gives life, to bare metal', \
  'The bootloader', 0x27, 's role is vital', \
  'Denoted by its locution--', \
  'A word gives life to bare metal', \
  'Bytes inviting execution', \
  0

[org 0x7c00]
mov bp, 0x8000
mov sp, bp
mov bx, poem
call print_str
jmp $

print_str:
  mov al, [bx]
  cmp al, 0
  je the_end
  mov ah, 0x0e
  int 0x10
  add bx, 0x1
  jmp print_str
  the_end:
    ret

times 510-($-$$) db 0   ; write zeros to the first 510 bytes
dw 0xaa55               ; write the magic number
~~~
