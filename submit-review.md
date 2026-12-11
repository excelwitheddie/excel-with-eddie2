---
layout: default
title: Submit Spreadsheet for Review
permalink: /submit-review/
description: Upload your Excel spreadsheet for a free professional review with optional priority turnaround.
---

<section class="section" style="max-width:800px; margin:0 auto;">

<h1>Submit Your Spreadsheet for Review</h1>

<p style="font-size:1.15rem; margin-top:15px;">
After submitting this form, I will email you with instructions for sharing your file.
</p>

<p>
You’ll receive a structured review within 1–2 business days.
</p>

<hr style="margin:40px 0;">

<form
  action="https://api.web3forms.com/submit"
  method="POST"
  enctype="multipart/form-data"
  accept-charset="UTF-8"
  class="contact-form"
>

  <div class="contact-row">
    <input
      type="text"
      name="name"
      placeholder="Your Name"
      required
    />

    <input
      type="email"
      name="email"
      placeholder="Your Email"
      required
    />
  </div>

  <textarea
    name="description"
    placeholder="What does this spreadsheet do? What feels inefficient, confusing, or fragile?"
    rows="6"
    required
  ></textarea>

  <!-- Goal of Review -->
<p style="margin-top:25px;"><strong>Primary Goal of This Review</strong></p>

<select 
  name="review_goal" 
  required 
  style="margin-top:10px; width:100%; padding:10px;"
>
  <option value="">Select one</option>
  <option value="Fix errors or broken formulas">Fix errors or broken formulas</option>
  <option value="Improve structure and organization">Improve structure and organization</option>
  <option value="Automate repetitive tasks">Automate repetitive tasks</option>
  <option value="Prepare for presentation or sharing">Prepare for presentation or sharing</option>
  <option value="General optimization">General optimization</option>
</select>

  <input type="hidden" name="access_key" value="c7f68a34-fbae-498c-a806-fcae2002825a">
  <input type="hidden" name="subject" value="New spreadsheet review request from ExcelWithEddie.com">
  <input type="hidden" name="from_name" value="ExcelWithEddie.com">
  <input type="hidden" name="redirect" value="https://excelwitheddie.com/thanks-review/">
  <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none;">

  <button type="submit" class="quiz-btn">Submit for Review</button>
</form>

</section>
