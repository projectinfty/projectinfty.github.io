---
title: "Week 0: Scratch"
studyDays: ["2026-12-28", "2026-12-29"]
---

Computer science is the study of information. Computational thinking is a way of solving problems.

## Binary numbers

### Counting on one hand

- **Unary (base 1)** uses one symbol. I raise one finger for each count, up to 5.
- **Binary (base 2)** uses `0` and `1`. Each finger can be down or up. With five fingers, I can count from 0 to 31.
- **Decimal (base 10)** uses the digits `0` through `9`.

| Binary | Decimal | Binary | Decimal |
| :----: | ------: | :----: | ------: |
| `000` | 0 | `100` | 4 |
| `001` | 1 | `101` | 5 |
| `010` | 2 | `110` | 6 |
| `011` | 3 | `111` | 7 |

Three bits give me eight patterns, from 0 to 7. To write 8, I need a fourth bit (`1000`).

### Bits and bytes

A **bit** is short for *binary digit*, either `0` or `1`. Think of a transistor as a switch that turns a light bulb off or on.

A **byte** is 8 bits. As an unsigned integer, one byte ranges from `00000000` (0) to `11111111` (255).

Integers commonly use 32 or 64 bits. With 32 bits, we can represent 2<sup>32</sup> distinct values, a little over 4 billion.

## Text and character encoding

### ASCII

ASCII stands for *American Standard Code for Information Interchange*. Each lowercase letter is 32 places after its uppercase counterpart.

| Uppercase | Decimal | Binary | Lowercase | Decimal | Binary |
| :-------: | ------: | :----: | :-------: | ------: | :----: |
| `A` | 65 | `01000001` | `a` | 97 | `01100001` |
| `B` | 66 | `01000010` | `b` | 98 | `01100010` |
| `C` | 67 | `01000011` | `c` | 99 | `01100011` |
| `H` | 72 | `01001000` | `h` | 104 | `01101000` |
| `I` | 73 | `01001001` | `i` | 105 | `01101001` |

The ASCII code for `!` is 33. Here’s `HI!` in characters, decimal and binary.

```text
   H        I        !
   72       73       33
01001000 01001001 00100001
```

### Unicode

Unicode assigns code points to characters across writing systems, including emoji. UTF-8, UTF-16 and UTF-32 are different ways to encode them.

The code point for 😂 is `U+1F602`. In UTF-8, it takes four bytes.

```text
11110000 10011111 10011000 10000010
```

Read left to right as one unsigned binary number, those bits give 4,036,991,106. The same emoji can look different across platforms depending on the font or artwork.

## Images, video and music

- **Images** are made up of pixels. In 24-bit RGB, each pixel uses three bytes, one each for red, green and blue. Each ranges from 0 to 255. For example, `(0, 0, 0)` is black and `(255, 255, 255)` is white.
- **Video** is a sequence of still images shown in quick succession, say 30 frames per second.
- **Music** can be represented by encoding the frequency, duration and loudness of each note.

## Algorithms and efficiency

**Input → Algorithm → Output**

An algorithm is a set of step-by-step instructions for solving a problem. Code implements an algorithm in a programming language.

First, does the code give the correct result? Then, how much time and memory does it use?

**Time complexity** describes how the number of steps grows with the size of the problem. Binary search halves the remaining search space at each step, so searching *n* sorted entries takes about log<sub>2</sub> *n* steps.

### Searching a phone book

**Pseudocode** lets me write out the steps in plain language. Here’s the phone book example from [Lecture 0](https://video.cs50.io/UuIEbpQms8o?start=1).

```text
Pick up the phone book
While there are pages left to search
    Open to the middle of the remaining pages
    If the person is on the page
        Call the person and stop
    Else if the name comes earlier
        Keep only the pages before this one
    Else
        Keep only the pages after this one
Quit
```

### Building blocks of a program

I can already spot the main building blocks in the phone book example.

- **Functions** are actions, like picking up the phone book or calling someone.
- **Arguments** are inputs to a function, like the phone number to call.
- **Conditionals** are forks in the road (`if`, `else if`, `else`).
- **Boolean expressions** are yes-or-no questions. Is the person on this page?
- **Loops** repeat steps. Here, I keep opening to the middle of the remaining pages.

## C and Scratch

### Hello, world in C

Here’s the classic “hello, world” example from lecture.

```c
#include <stdio.h>

int main(void)
{
    printf("hello, world\n");
}
```

### Scratch

[Scratch](https://scratch.mit.edu/) is a graphical programming language developed at the MIT Media Lab.

---

Lecture examples adapted from [CS50x Week 0](https://cs50.harvard.edu/x/2026/weeks/0/), David J. Malan and the CS50 team, Harvard University. Adapted material is shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
