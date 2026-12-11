---
layout: default
title: Contact Eddie
description: "Contact Eddie Hodges in Houma, Louisiana for one-on-one Excel tutoring, spreadsheet fixes, or questions about booking a session online from anywhere."
permalink: /contact/
---

<section class="contact-page">
  <div class="contact-hero">
    <h1>Contact Eddie</h1>

    <img
      src="/assets/images/eddie.logo.main.new.png" width="440" height="545" loading="lazy"
      alt="Excel with Eddie logo"
      class="contact-eddie-img"
    >

    <p>
      Have a question or want to schedule something custom?
      Send me a message below. I respond quickly.
    </p>
  </div>

  <form
    id="contactForm"
    class="contact-form"
    action="https://api.web3forms.com/submit"
    method="POST"
    accept-charset="UTF-8"
    novalidate
  >
    <div class="contact-row">
      <input type="text" name="name" placeholder="Your Name" autocomplete="name" required>
      <input type="email" name="email" placeholder="Your Email" autocomplete="email" required>
    </div>

    <textarea name="message" placeholder="How can I help you?" rows="6" required></textarea>

    <input type="hidden" name="access_key" value="c7f68a34-fbae-498c-a806-fcae2002825a">
    <input type="hidden" name="subject" value="New message from ExcelWithEddie.com">
    <input type="hidden" name="from_name" value="ExcelWithEddie.com">

    <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none;">

    <button type="submit" class="quiz-btn">Send Message</button>

    <p id="contactStatus" style="margin-top:14px; display:none;"></p>
  </form>
</section>

<script>
(function () {
  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(() => {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("contactStatus");
    if (!form || !status) return;

    function setStatus(msg, color) {
      status.style.display = "block";
      status.style.color = color || "#083c5a";
      status.textContent = msg;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = form.querySelector('input[name="name"]');
      const email = form.querySelector('input[name="email"]');
      const message = form.querySelector('textarea[name="message"]');

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        setStatus("Please fill out all fields.", "#b00020");
        return;
      }

      setStatus("Sending…", "#083c5a");

      try {
        const res = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });

        if (res.ok) {
          form.reset();
          window.location.assign("/thanks/");
          return;
        }

        let data = null;
        try { data = await res.json(); } catch (_) {}

        setStatus(
          data && (data.message || data.error) ? (data.message || data.error) : "Something went wrong. Please try again.",
          "#b00020"
        );
      } catch (err) {
        setStatus("Network error. Please try again.", "#b00020");
      }
    });
  });
})();
</script>
