export function enquiryMarkup(staticShowcase) {
  return `<form
  class="enquiry-form"
  data-enquiry-form
  aria-labelledby="form-title"
  aria-describedby="enquiry-note"
>
  <h2 id="form-title">Project details</h2>
  <p class="form-hint" id="enquiry-note">
    Name, organisation, email and a short description are required.
  </p>
  ${staticShowcase ? '<p class="showcase-notice">Enquiry submission is disabled in this temporary preview.</p>' : ''}
  <div class="form-trap" aria-hidden="true">
    <label
      >Leave this field empty <input name="website" tabindex="-1" autocomplete="off"
    /></label>
  </div>
  <input type="hidden" name="formStartedAt" />
  <div class="form-row">
    <label class="control"
      >Name<input name="name" autocomplete="name" minlength="2" maxlength="100" required
    /></label>
    <label class="control"
      >Organisation<input
        name="company"
        autocomplete="organization"
        minlength="2"
        maxlength="120"
        required
    /></label>
  </div>
  <label class="control"
    >Email<input name="email" type="email" autocomplete="email" maxlength="254" required
  /></label>
  <label class="control"
    >What would you like to improve?<textarea
      id="project-problem"
      name="problem"
      rows="5"
      minlength="20"
      maxlength="4000"
      required
    ></textarea>
    <small
      >Share a few sentences about the work. Leave out confidential information.</small
    ></label
  >
  <details class="more-fields" data-enquiry-more>
    <summary>More project details <span class="muted">(optional)</span></summary>
    <fieldset>
      <legend>Where might you need help?</legend>
      <label class="option"
        ><input name="help" type="checkbox" value="software" /> Custom software</label
      ><label class="option"
        ><input name="help" type="checkbox" value="automation" /> Automation or
        integration</label
      ><label class="option"
        ><input name="help" type="checkbox" value="data" /> Analytics or
        forecasting</label
      ><label class="option"
        ><input name="help" type="checkbox" value="ai" /> AI or knowledge search</label
      ><label class="option"
        ><input name="help" type="checkbox" value="infrastructure" />
        Infrastructure</label
      ><label class="option"
        ><input name="help" type="checkbox" value="improvement" /> ERP or an existing
        system</label
      ><label class="option"
        ><input name="help" type="checkbox" value="unsure" /> I’m not sure yet</label
      >
    </fieldset>
    <label class="control"
      >Project stage<select name="stage">
        <option value="exploring">Just exploring</option>
        <option value="identified">I know what needs improving</option>
        <option value="existing">We have a system that needs work</option>
        <option value="ready">Ready to start</option>
      </select></label
    >
    <label class="control"
      >Phone<input name="phone" type="tel" autocomplete="tel" maxlength="40"
    /></label>
  </details>
  <p class="form-hint">
    I’ll use these details to review and reply to your enquiry.
    <a href="/privacy/">Read the privacy notice.</a>
  </p>
  <button class="button" type="submit" data-enquiry-submit disabled>
    <span data-submit-label>Send project enquiry</span> <span aria-hidden="true">↗</span>
  </button>
  <p data-form-status aria-live="polite" tabindex="-1"></p>
  <noscript><p>Enable JavaScript to send a project enquiry.</p></noscript>
</form>`;
}
