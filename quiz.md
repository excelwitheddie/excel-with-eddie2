---
layout: default
title: Excel Knowledge Quiz
description: "Test your Excel skills with interactive formula challenges across Basic, Intermediate, and Advanced tiers."
permalink: /quiz/
---

<section class="quiz-section section">
  <h1>Excel Knowledge Quiz</h1>

  <p class="quiz-intro">
    Think you know Excel? Prove it. Three levels of hands-on formula challenges —
    type the actual formula, not just the answer.
  </p>

  <iframe
    id="excel-quiz-frame"
    src="/quiz-app/excel-quiz.html"
    width="100%"
    style="border:none; min-height:600px;"
    title="Excel Knowledge Quiz"
    loading="lazy">
  </iframe>
</section>

<script>
window.addEventListener('message', function(e) {
  if (e.origin !== window.location.origin) return;
  var f = document.getElementById('excel-quiz-frame');
  if (!f || !e.data) return;
  if (e.data.type === 'quiz-resize' && e.data.height) {
    f.style.height = e.data.height + 'px';
  } else if (e.data.type === 'quiz-scroll' && typeof e.data.top === 'number') {
    // The quiz asks us to scroll a target (offset within the iframe) into
    // view. Allowance keeps it clear of the sticky site header.
    var headerAllowance = 96;
    var frameTop = f.getBoundingClientRect().top + window.scrollY;
    var elTop = frameTop + e.data.top;
    var elBottom = elTop + (e.data.height || 0);
    var viewTop = window.scrollY + headerAllowance;
    var viewBottom = window.scrollY + window.innerHeight;
    if (elTop >= viewTop && elBottom <= viewBottom) return; // already fully visible
    var target = Math.max(0, elTop - headerAllowance);
    if (Math.abs(window.scrollY - target) < 8) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top: target, behavior: reduce ? 'auto' : 'smooth'});
  }
});
</script>
