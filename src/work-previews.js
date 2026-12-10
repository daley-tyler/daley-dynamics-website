import { inventoryForecast } from './demo-models.js';

export function workPreviews() {
  const forecast = inventoryForecast('typical', 3);
  const points = forecast.history.map((units, week) => `${week * 21},${145 - units}`).join(' ');
  return `<div class="preview-grid">
    <article class="demo-preview inventory-preview">
      <div class="preview-copy"><p class="eyebrow">Forecasting · Synthetic data</p>
        <h3>Plan the next order.</h3><p>Change demand and supplier lead time to see how much stock to buy.</p>
        <a class="preview-link" href="/work/operational-analytics/">Try forecasting <span aria-hidden="true">↗</span></a>
      </div>
      <div class="sample-panel inventory-sample">
        <span>Suggested reorder</span><strong>${forecast.reorder} <small>units</small></strong>
        <svg viewBox="0 0 300 82" role="img" aria-label="Weekly demand rises from 82 to 112 units over twelve weeks, with a typical forecast of 114 units.">
          <path class="plot-grid" d="M0 20H300 M0 48H300 M0 76H300"/>
          <polyline class="plot-history" points="${points}"/>
          <polyline class="plot-projection" points="231,${145 - forecast.history.at(-1)} 252,${145 - forecast.central} 300,${145 - forecast.central}"/>
        </svg>
        <div class="sample-caption"><span>Weekly demand</span><span>Forecast →</span></div>
      </div>
    </article>
    <article class="demo-preview search-preview">
      <div class="preview-copy"><p class="eyebrow">Knowledge search · Sample documents</p>
        <h3>Find the procedure.</h3><p>Look up a question and follow the answer back to the source document.</p>
        <a class="preview-link" href="/work/business-server-knowledge-system/">Try knowledge search <span aria-hidden="true">↗</span></a>
      </div>
      <div class="sample-panel document-sample"><span>Receiving checklist</span><strong>Delivery checks</strong>
        <p>Photograph <mark>damaged cartons</mark> and note discrepancies on the receiving record.</p>
        <div class="sample-caption">Source passage · § 1</div>
      </div>
    </article>
  </div>`;
}
