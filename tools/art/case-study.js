// Shared layout for the case study link previews (tools/art/case-*.html).
// Each file sets window.CASE before loading this script; the layout matches the Work and Blog
// previews: copy on the left, the project's Work card art (colour field and pictogram) on the right.
(function () {
  const c = window.CASE;
  document.querySelector('.canvas').innerHTML = `
    <div class="mesh"></div>
    <div class="card-copy cs">
      <p class="card-eyebrow">Case study</p>
      <h1 class="cs-title">${c.title}</h1>
      <dl class="cs-figs">${c.figures.map(([v, l]) => `<div><dt>${v}</dt><dd>${l}</dd></div>`).join('')}</dl>
    </div>
    <span class="card-url">gianlucacaico.com/work/${c.slug}</span>
    <div class="cs-art" style="--a:var(--art-${c.art})">
      <img src="/assets/img/work/${c.pic}.svg" alt="">
      <b>${c.client}</b>
      <p><span>${c.industry}</span><span>${c.year}</span></p>
    </div>`;
})();
