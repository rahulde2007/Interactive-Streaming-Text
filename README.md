# <h1 align="center">Streaming Text</h1>

<p align="center">A paragraph that resolves word by word through a soft cross-blur, like model output arriving in a stream.</p>

<div align="center">

[![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>

## Features

- Wraps each word in an independently animated span.
- Resolves text through opacity and a small cross-blur.
- Streams words in reading order.
- Includes a replay button.
- Supports reduced-motion preferences.

## Tech Stack

- HTML5
- CSS3
- JavaScript

## Project Setup

1. Open the `Streaming Text` project folder.
2. Open `index.html` in a modern browser.
3. Click `Animate` to replay the word stream.

No build step or package installation is required.

## Integration Guide

Include `style.css` and `script.js`, then add the text block:

```html
<link rel="stylesheet" href="style.css">

<div class="p30-block" data-proto-stream>Your streamed paragraph.</div>

<script src="script.js"></script>
```

Call `p30Replay(element)` with the text block to replay the animation programmatically.

## Customization

- `--p30-word-gap` controls the delay between words.
- `--p30-word-dur` controls each word's cross-fade duration.
- `--p30-blur` controls the initial blur radius.
- `--p30-ease` controls the word easing.
- `.component-shell` controls the standalone stage dimensions and radius.

<div align="center">

<h2 align="center">Author</h2>

<p align="center"><strong>RAHUL DE</strong></p>

<h2 align="center">License</h2>

<p align="center"><a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a></p>

<p align="center"><strong>Created with ❤️ by RAHUL DE</strong></p>

</div>
