// The seventy-one: search and two filters over a list that is already in the page.
const box = document.querySelector(".kb");
if (box) {
  const form = box.querySelector(".kb__tools");
  const count = box.querySelector(".kb__count");
  const none = box.querySelector(".kb__none");
  const plain = (s) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ");
  const items = [...box.querySelectorAll(".kb__item")].map((el) => ({ el, text: plain(el.querySelector(".kb__text").textContent) }));

  const run = () => {
    const words = plain(form.elements.q.value).split(" ").filter(Boolean);
    const { value: layout } = form.elements.layout;
    const { value: status } = form.elements.status;
    let shown = 0;
    for (const { el, text } of items) {
      const on = (!layout || el.dataset.layout === layout) && (!status || el.dataset.status === status) && words.every((w) => text.includes(w));
      el.hidden = !on;
      if (on) shown++;
    }
    count.textContent = `${shown} of ${items.length}`;
    none.hidden = shown > 0;
  };

  form.addEventListener("input", run);
  form.addEventListener("submit", (e) => e.preventDefault());
  box.querySelector(".kb__reset").addEventListener("click", () => { form.reset(); run(); form.elements.q.focus(); });
  // a link to one board (#kb-jaguar) must win over a filter that hides it
  addEventListener("hashchange", () => {
    const el = document.getElementById(location.hash.slice(1));
    if (el && el.hidden) { form.reset(); run(); el.scrollIntoView(); }
  });
  form.hidden = false;
  run(); // the browser may have restored the fields
}
