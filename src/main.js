const elements = document.querySelectorAll("[data-include]");

await Promise.all(
  [...elements].map(async (el) => {
    const include = el.dataset.include;
    const res = await (await fetch(include)).text();
    el.outerHTML = res;
  }),
);
