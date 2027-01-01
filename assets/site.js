// Everything on the page is readable without this file. It only adds interaction.
(() => {
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // "What brings you here?" reorders the page. Shareable as ?for=speaking or ?for=role
  const main = document.querySelector("main");
  const orders = {
    any: ["board", "results", "talks", "path", "writing", "kit", "off"],
    speaking: ["talks", "board", "kit", "writing", "results", "path", "off"],
    role: ["results", "path", "board", "writing", "talks", "kit", "off"],
  };
  const choose = (why) => {
    if (!orders[why]) why = "any";
    orders[why].forEach((id) => main.append(document.getElementById(id)));
    $$(".answer p").forEach((p) => (p.hidden = p.dataset.for !== why));
    $$('input[name="why"]').forEach((i) => (i.checked = i.value === why));
  };
  $$('input[name="why"]').forEach((i) =>
    i.addEventListener("change", () => {
      choose(i.value);
      history.replaceState(null, "", `?for=${i.value}`);
    })
  );
  const initial = new URLSearchParams(location.search).get("for");
  if (initial) choose(initial);

  // Delegation board
  const cells = $$(".cell");
  const tasks = $$(".tasks button");
  const show = (cap, risk, story) => {
    cells.forEach((c) => {
      const on = c.dataset.cap === cap && c.dataset.risk === risk;
      c.classList.toggle("on", on);
      c.setAttribute("aria-pressed", on);
    });
    $$(".story p").forEach((p) => (p.hidden = p.dataset.story !== story));
    tasks.forEach((t) => t.setAttribute("aria-pressed", t.dataset.story === story));
  };
  tasks.forEach((t) => t.addEventListener("click", () => show(t.dataset.cap, t.dataset.risk, t.dataset.story)));
  cells.forEach((c) => {
    c.setAttribute("aria-pressed", c.classList.contains("on"));
    c.addEventListener("click", () => show(c.dataset.cap, c.dataset.risk, "own"));
  });

  // Copy bios
  const status = document.getElementById("copy-status");
  $$("[data-copy]").forEach((b) =>
    b.addEventListener("click", async () => {
      const label = b.textContent;
      const text = document.getElementById(b.dataset.copy);
      try {
        await navigator.clipboard.writeText(text.textContent.trim());
        b.textContent = "Copied";
        status.textContent = "Bio copied to your clipboard.";
      } catch {
        getSelection().selectAllChildren(text);
        b.textContent = "Selected, now copy";
        status.textContent = "Bio selected. Copy it with your keyboard.";
      }
      setTimeout(() => {
        b.textContent = label;
        status.textContent = "";
      }, 2000);
    })
  );
})();
