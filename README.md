# Demo of client side html includes

This project demonstrates how to simulate a client side include in html
without using a build tool.

## Getting started

Because of CORS you need to run a server.
The easiest way is to simply run `python3 -m http.server 8080` in this projects folder.

## Adding a new include.

If you want to include a new component, you simply write it into a separate `component.html` file.
To include it in `file.html` add a `<div data-include="component.html"></div>`
You can name your component however you want.

## Preparing a new file for includes

You need to add the the `main.js` to the bottom the the body.
`<script type="module" src="/src/main.js"></script>`
