/* Single source of truth for the News section.
 *
 * Add a new item at the TOP of the array — index.html renders only the first
 * few (via data-limit on #newsList) and news.html renders all of them, so this
 * file is the only place news ever needs editing — but bump the ?v= on the
 * news.js <script> tags in index.html and news.html, or browsers keep serving
 * the cached copy for up to 10 minutes.
 *
 * `body` is inserted as HTML, so inline <a> links are fine.
 *
 * Emoji by kind: 📜 paper accepted or released, 🎓 scholarship or grant (and degree
 * milestones), 🏆 award, ✈️ attending a conference.
 */
(function (global) {
  'use strict';

  var NEWS = [
    { emoji: '📜', date: '2026.12', body: 'Our paper on joint sparsification and quantization of LLMs has been accepted to ICLR 2027!' },
    { emoji: '🎓', date: '2026.12', body: 'I successfully defended my M.S. thesis.' },
    { emoji: '✈️', date: '2026.11', body: 'I will be attending BMVC 2026. See you in Lancaster! 🇬🇧' },
    { emoji: '✈️', date: '2026.10', body: 'I will be attending EMNLP 2026. See you in Budapest! 🇭🇺' },
    { emoji: '🎓', date: '2026.08', body: 'I was selected for the NRF Research Grant for Master’s Students.' },
    { emoji: '📜', date: '2026.08', body: 'Our paper on extreme LLM sparsity has been accepted to EMNLP 2026!' },
    { emoji: '📜', date: '2026.08', body: 'Our paper on robust semiconductor anomaly detection with large vision-language models has been accepted to BMVC 2026!' },
    { emoji: '🏆', date: '2026.07', body: 'Our paper on extreme LLM sparsity received the Best Paper Award at CKAIA 2026!' },
    { emoji: '✈️', date: '2026.07', body: 'I will be attending ICML 2026 this July.' },
    { emoji: '📜', date: '2026.01', body: 'Our paper on pushing large language models to extreme sparsity has been accepted to ICLR 2026!' },
    { emoji: '🏆', date: '2025.11', body: 'Our paper on pushing large language models to extreme sparsity received the Best Paper Award at JKAIA 2025!' },
    { emoji: '🎓', date: '2025.04', body: 'I was selected as a <a href="https://www.ikef.or.kr/">Kwanjeong Educational Foundation</a> Scholar.' },
    { emoji: '🏫', date: '2025.03', body: 'I began my M.S. at POSTECH, where I am advised by <a href="https://namhoonlee.github.io">Namhoon Lee</a>.' }
  ];

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function label(d) { // '2026.11' -> 'Nov 2026'
    var p = d.split('.');
    return MONTHS[parseInt(p[1], 10) - 1] + ' ' + p[0];
  }

  function render(listEl, limit) {
    if (!listEl) return 0;
    var items = (typeof limit === 'number' && limit > 0) ? NEWS.slice(0, limit) : NEWS;
    listEl.innerHTML = items.map(function (n) {
      return '<li><time>' + label(n.date) + '</time><span class="body"><span class="emoji" aria-hidden="true">' + n.emoji + '</span>' + n.body + '</span></li>';
    }).join('');
    return NEWS.length;
  }

  /* Auto-render: #newsList gets the list, and #newsMore is revealed only when
     items are actually being hidden. */
  function init() {
    var list = document.getElementById('newsList');
    if (!list) return;

    var raw = list.getAttribute('data-limit');
    var limit = raw === null ? null : parseInt(raw, 10);
    render(list, limit);

    var more = document.getElementById('newsMore');
    if (more && limit !== null && NEWS.length > limit) more.hidden = false;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  global.News = { items: NEWS, render: render };
})(window);
