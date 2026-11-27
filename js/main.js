(function () {
  'use strict';

  // ---- Gallery data (every image shown in the preview modal) ----
  var G = {
    p1: { title: 'Netflix Content Portfolio', items: [
      ['p1-powerbi-dashboard.png', 'Power BI dashboard: movies versus TV shows, with rating, release-period and year-added charts and slicers.'],
      ['p1-excel-dashboard.png', 'Excel dashboard for the content portfolio.'],
      ['p1-excel-kpi-summary.png', 'Excel KPI summary of the portfolio.'],
      ['p1-excel-pivottable.png', 'Excel PivotTable of titles by type and rating.'],
      ['p1-excel-validation.png', 'Excel data-validation results table.']
    ]},
    p2: { title: 'Global Market Performance', items: [
      ['p2-excel-dashboard.png', 'Excel dashboard: top 10 markets, regional share, format mix and market concentration.']
    ]},
    p3: { title: 'Audience Segmentation', items: [
      ['p3-excel-dashboard.png', 'Excel dashboard of audience segments: Kids, Family, Teens, Adults and Unrated.']
    ]},
    p4: { title: 'Content Growth & Trends', items: [
      ['p4-powerbi-dashboard.png', 'Power BI dashboard of content growth and trends.'],
      ['p4-excel-dashboard.png', 'Excel dashboard of content growth and trends.']
    ]},
    p5: { title: 'Content Category Performance', items: [
      ['p5-powerbi-dashboard.png', 'Power BI dashboard scoring 42 categories by size, momentum and freshness.'],
      ['p5-excel-dashboard.png', 'Excel category scorecard dashboard.']
    ]},
    p6: { title: 'SQL PQP Training', items: [
      ['p6-sql-part1.png', 'SQL queries Q1 to Q5: basic SELECT, WHERE and GROUP BY.'],
      ['p6-sql-part2.png', 'SQL queries Q6 to Q10: date filtering and JOINs.'],
      ['p6-sql-part3.png', 'SQL queries Q11 to Q15: NULL checks, aggregation and promo-channel analysis.']
    ]}
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // ---- Footer year ----
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  // ---- Project filters ----
  var chips = $$('.chip'), cards = $$('.card'), status = $('#filter-status');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter'), shown = 0;
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      cards.forEach(function (card) {
        var ok = f === 'all' || card.getAttribute('data-tools').split(' ').indexOf(f) > -1;
        card.hidden = !ok; if (ok) shown++;
      });
      status.textContent = 'Showing ' + (f === 'all' ? 'all ' : '') + shown + ' project' + (shown === 1 ? '' : 's') +
        (f === 'all' ? '' : ' using ' + chip.textContent);
    });
  });

  // ---- Preview modal ----
  var modal = $('#modal'), img = $('#modal-img'), cap = $('#modal-cap'), title = $('#modal-title'),
      counter = $('#counter'), prev = $('#prev'), next = $('#next'), closeBtn = $('.modal-close');
  var current = null, idx = 0, lastFocus = null;

  function render() {
    var g = G[current], it = g.items[idx];
    title.textContent = g.title;
    img.src = 'assets/img/' + it[0];
    img.alt = it[1];
    cap.textContent = it[1];
    counter.textContent = (idx + 1) + ' of ' + g.items.length;
    var single = g.items.length < 2;
    prev.disabled = next.disabled = single;
    prev.hidden = next.hidden = single;
  }
  function step(d) {
    var n = G[current].items.length;
    if (n < 2) return;
    idx = (idx + d + n) % n; render();
  }
  function openModal(id, trigger) {
    current = id; idx = 0; lastFocus = trigger;
    render();
    modal.hidden = false;
    document.body.classList.add('modal-open');
    closeBtn.focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    img.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }

  $$('[data-open]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(a.getAttribute('data-open'), a);
    });
  });
  $$('[data-close]').forEach(function (el) { el.addEventListener('click', closeModal); });
  prev.addEventListener('click', function () { step(-1); });
  next.addEventListener('click', function () { step(1); });

  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'Tab') { // keep focus inside the dialog
      var f = $$('button:not([disabled]):not([hidden])', modal);
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
