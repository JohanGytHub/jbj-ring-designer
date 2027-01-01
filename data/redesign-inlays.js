/* 2026-11-21 REDESIGN (WP1): late file data/redesign-inlays.js - written by tools/build.mjs from common/109a-css-10-new-builder-ready-layouts.css + common/109d-css-13-new-builder-easy-widths.css + common/109o-css-24-new-builder-precut-choice.css + common/109g-css-16-new-builder-one-total-card-price.css + common/109u-css-30-redesign-summary.css + common/109q-css-26-redesign-inlays.css + common/109r-css-27-redesign-inlay-dialog.css + common/109s-css-28-redesign-sleeve.css + common/109v-css-31-inlay-handling.css + common/109va-css-31a-add-inlay-flow.css + common/109w-css-32-summary-page.css + common/109x-css-33-precut-size-stock.css + common/109zd-css-40-bevel-card.css + common/109ze-css-41-how-to-videos.css + common/109zj-css-46-changes-without-a-word.css + common/109zk-css-47-summary-and-size.css + common/109zm-css-48-screen-proposals.css + common/109zf-css-43-phone-sideways.css + common/369a-router-10-ready-layouts.js + common/369f-router-15-easy-widths.js + common/369j-router-19-phone-inlay-groups.js + common/369o-router-24-redesign-inlays.js + common/369p-router-25-redesign-inlay-dialog.js + common/369q-router-26-redesign-sleeve.js + common/369v0-router-31a-band-engine.js + common/369v-router-31-inlay-handling.js + common/369v1-router-31b-inlay-handling-picker.js + common/369v2-router-31c-inlay-widths.js + common/369v3-router-31d-inlay-notes.js + common/369v4-router-31e-width-keep.js + common/369va-router-31f-add-inlay-flow.js + common/369w-router-32-summary-page.js + common/369w1-router-32a-summary-engraving.js + common/369w2-router-32b-summary-store.js + common/369z-router-35-blank-edge-gap.js + common/369zb-router-38-stoppers-steps.js + common/369zc-router-39-listing-pass.js + common/369zd-router-40-bevel-card.js + common/369y-router-34-precut-size-stock.js + common/369y1-router-34a-listing-line.js + common/369g-router-16-total-above-zero.js + common/369h-router-17-staff-prices-follow.js + common/369i-router-18-one-total-on-summary.js + common/369ze-router-41-how-to-videos.js + common/369zn-router-42-shown-names.js + common/369zf-router-43-phone-sideways.js + common/369zo-router-49-stone-builder.js + common/369zi-router-45b-ring-3d-start.js + common/369zj-router-46-changes-without-a-word.js + common/369zk-router-47-summary-and-size.js + common/369zm-router-48-screen-proposals.js + common/369x0-router-44-inside-steps.js + common/369x-router-33-still-here.js + common/369u1-router-30a-human-check-late.js (comments left out); do not edit by hand */
(function(){if(document.getElementById("nbRiLateCss"))return;var s=document.createElement('style');s.id="nbRiLateCss";s.textContent=".nb-layouts{margin:0 0 16px;border:1px solid var(--nb-line,var(--border));border-radius:18px;background:var(--nb-card,var(--bg2));color:var(--nb-ink,var(--text));padding:4px 14px 14px}\n.nb-layouts>summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:48px;font-size:15.5px;font-weight:600;-webkit-tap-highlight-color:transparent}\n.nb-layouts>summary::-webkit-details-marker{display:none}\n.nb-layouts>summary::after{content:\"+\";font-size:22px;line-height:1;color:var(--nb-muted,var(--text-muted));font-weight:400}\n.nb-layouts[open]>summary::after{content:\"\\2212\"}\n.nb-layouts .nb-lay-note,.nb-layouts .nb-lay-plain{font-size:13px;line-height:1.4;color:var(--nb-muted,var(--text-muted));margin:0 0 10px}\n.nb-layouts .nb-lay-plain{margin:10px 0 0}\n.nb-layouts .nb-lay-grid{display:grid;grid-auto-flow:column;grid-auto-columns:150px;gap:8px;overflow-x:auto;margin:0 -14px;padding:2px 14px 6px;scroll-snap-type:x proximity}\n.nb-lay-card{display:flex;flex-direction:column;gap:6px;min-height:96px;padding:8px;border:1.5px solid var(--nb-line2,var(--border));border-radius:14px;background:var(--nb-card,var(--bg));color:inherit;font:inherit;text-align:left;cursor:pointer;scroll-snap-align:start;-webkit-tap-highlight-color:transparent}\n.nb-lay-card:hover,.nb-lay-card:focus-visible{border-color:var(--nb-accent,var(--gold))}\n.nb-lay-card.selected{border-color:var(--nb-accent,var(--gold));background:var(--nb-sel,var(--bg2));box-shadow:inset 0 0 0 1px var(--nb-accent,var(--gold))}\n.nb-lay-bar{display:flex;width:100%;height:40px;border-radius:8px;overflow:hidden;background:#b9bcc4;box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)}\n.nb-lay-bar i{display:block;height:100%;box-shadow:inset 1px 0 0 rgba(0,0,0,.28)}\n.nb-lay-bar i:first-child{box-shadow:none}\n.nb-lay-name{font-size:15px;line-height:1.25;font-weight:600}\n.nb-lay-card[data-nb-w]::after{content:attr(data-nb-w);font-size:12px;color:var(--nb-muted,var(--text-muted));font-variant-numeric:tabular-nums}\n.nb-lay-more{margin-top:8px;width:100%;min-height:44px;border:1.5px dashed var(--nb-line2,var(--border));border-radius:12px;background:transparent;color:inherit;font:inherit;font-size:14px;font-weight:600;cursor:pointer}\n@media(min-width:900px){.nb-layouts .nb-lay-grid{grid-auto-flow:row;grid-template-columns:repeat(2,minmax(0,1fr));overflow:visible;margin:0;padding:0}}\n.nb-layouts.nb-lay-below{margin:16px 0 0}\nbody.nb-easy .v2-strip-row .v2-row-w{display:none !important}\nbody.nb-easy .v2-strip-row .nb-w{width:66px;height:36px;padding:0 4px;border:1px solid var(--border-light,#ccd2df);border-radius:10px;background:var(--input-bg,#fff);color:var(--gold,#5362e6);font:inherit;font-size:15px;font-weight:700;text-align:center;-moz-appearance:textfield;appearance:textfield}\nbody.nb-easy .v2-strip-row .nb-w::-webkit-outer-spin-button,body.nb-easy .v2-strip-row .nb-w::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}\nbody.nb-easy .v2-strip-row .nb-w:focus{outline:2px solid var(--gold,#5362e6);outline-offset:1px;border-color:transparent}\nbody.nb-easy .v2-strip-row .nb-w-u{font-size:12px;color:var(--text-muted,#778095);margin:0 2px 0 -2px}\nbody.nb-easy .nb-w-hint{font-size:13px !important;line-height:1.5 !important;color:var(--text-dim,#4e5668) !important;text-align:left !important;margin:10px 2px 0 !important}\n@media(max-width:767.98px){\n  body.nb-easy .v2-strip-row .nb-w{width:64px;height:44px;font-size:16px}\n}\n.nb-lay-bar i.nb-ch{background:repeating-linear-gradient(45deg,#c3c8d2 0 3px,#eef0f4 3px 6px)}\nbody.nb-pre #acc-body-compose .width-control,body.nb-pre .composer-actions .btn-gold,body.nb-pre .composer-actions .btn-outline:not(.btn-undo),body.nb-pre .remaining-width,body.nb-pre .strip-block:not(.nb-pc-ed) .s-remove,body.nb-pre .v2-strip-row:not(.nb-pc-ed) .nb-row-remove,body.nb-pre:not(.nb-pch) .nb-w-hint,body.nb-pre .v2-strip-row:not(.nb-pc-ed) .v2-row-group,body.nb-pre .v2-grip,body.nb-pre #acc-body-compose .panel-desc,body.nb-pre:not(.nb-pch) #addStripModalInner div:has(>.width-picker){display:none!important}\n.nb-lay-sub{font-size:13px;line-height:1.3;color:var(--text-dim);margin-top:-4px}\n.nb-lay-style{font-size:12px;line-height:1.3;color:var(--text-muted)}\nbody.nb-easy #v2-price.nb-total-twice{display:none !important}\n@media(min-width:768px){ body.nb-pc:has(#v2-price.nb-total-twice) .acc-stack{padding-bottom:44px !important} }\nbody.nb-easy.staff-mode .mat-card:has(> .staff-price){display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;column-gap:10px;row-gap:1px}\nbody.nb-easy.staff-mode .mat-card:has(> .staff-price) > .swatch{grid-row:1 / span 2}\nbody.nb-easy.staff-mode .mat-card:has(> .staff-price) > .name{grid-column:2;align-self:end;min-width:0}\nbody.nb-easy.staff-mode .mat-card > .staff-price{grid-column:2;align-self:start;justify-self:start;margin-left:0;padding-left:0;font-size:12px;line-height:1.25;max-width:100%;overflow:hidden;text-overflow:ellipsis}\nhtml #acc-body-summary.nb-rd>.v2-upsell-banner{border:0;border-radius:12px;padding:12px 14px;font-size:15px;align-items:flex-start}\nhtml #acc-body-summary.nb-rd .nb-rd-price .summary-section{margin:0;padding:0;border:0;background:none;display:grid;gap:6px}\nhtml #acc-body-summary.nb-rd .summary-total{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:4px 8px;margin:0;padding:0;border:0;background:none;box-shadow:none}\nhtml #acc-body-summary.nb-rd :is(.summary-total .label,.nb-range-main>.nb-k){font-size:13px;font-weight:600;letter-spacing:.02em;color:var(--nb-muted)}\nhtml #acc-body-summary.nb-rd :is(.summary-total .price,.nb-range-v){font-family:inherit;font-size:24px;line-height:1.2;font-weight:600;letter-spacing:-.01em;color:var(--nb-ink);font-variant-numeric:tabular-nums}\nhtml #acc-body-summary.nb-rd .nb-rd-busy{font-size:15px;color:var(--nb-muted)}\n.nb-rd-price:not([aria-busy=\"true\"])>.nb-rd-spin{display:none}\n.nb-rd-spin,.nb-rd-busy::before{content:\"\";display:inline-block;width:12px;height:12px;margin-right:6px;vertical-align:-1px;border-radius:50%;border:2px solid var(--nb-line2);border-top-color:var(--nb-accent);animation:nb-spin .9s linear infinite}\nhtml #acc-body-summary.nb-rd .nb-range{margin:0;padding:0;border:0;background:none;box-shadow:none;display:grid;gap:6px}\nhtml #acc-body-summary.nb-rd .nb-range-main{display:grid;gap:1px}\nhtml #acc-body-summary.nb-rd .nb-range:has(.nb-groups){border:1px solid var(--nb-line);border-radius:var(--nb-r-md);padding:10px 14px}\nhtml #acc-body-summary.nb-rd .nb-groups>.nb-k{font-size:13px;font-weight:600;color:var(--nb-ink2)}\nhtml #acc-body-summary.nb-rd .nb-range.nb-nudge{border-color:var(--nb-err);box-shadow:0 0 0 1px var(--nb-err)}\nhtml #acc-body-summary.nb-rd .nb-range.nb-nudge .nb-groups>.nb-k{color:var(--nb-err)}\nhtml #acc-body-summary.nb-rd .nb-range-n{font-size:12px;color:var(--nb-muted)}\nhtml #acc-body-summary.nb-rd .nb-groups+.nb-range-main{border-top:1px solid var(--nb-line);margin:0;padding-top:8px}\nhtml #acc-body-summary.nb-rd .nb-group-row{grid-template-columns:repeat(auto-fit,minmax(118px,1fr))}\nhtml #acc-body-summary.nb-rd .nb-group{white-space:nowrap;min-height:46px;border:1.5px solid var(--nb-line2);border-radius:var(--nb-r-sm);background:var(--nb-card);color:var(--nb-ink);font-size:13px;font-weight:600}\nhtml #acc-body-summary.nb-rd .nb-group[aria-pressed=\"true\"]{border-color:var(--nb-accent);background:var(--nb-sel);box-shadow:inset 0 0 0 1px var(--nb-accent)}\nhtml #acc-body-summary.nb-rd :is(#staffBreakdownBox:not(:empty),.nb-cust-sees){border:1px dashed var(--nb-line2);border-radius:var(--nb-r-sm);background:var(--nb-soft);padding:8px 12px;margin:0}\nhtml #acc-body-summary.nb-rd #staffBreakdownBox .summary-row{font-size:13px;padding:3px 0}\nhtml #acc-body-summary.nb-rd #staffBreakdownBox h4{margin:0 0 4px;padding:0;border:0;font-family:inherit;font-size:13px;font-weight:600;color:var(--nb-ink2)}\nhtml #acc-body-summary.nb-rd .nb-cs-v{color:var(--nb-ink);font-size:14px}\n.nb-rd-tag{padding:2px 8px;border-radius:999px;background:var(--nb-sel);color:var(--nb-accent);font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase}\nhtml #acc-body-summary.nb-rd :is(.form-row input[type=text],.form-row input[type=email],textarea,.engraving-input,select):focus,:is(body.nb-pc,body.nb-easy) .exit-modal input:focus{outline:2px solid var(--nb-accent);outline-offset:2px;border-color:var(--nb-accent)}\nhtml #acc-body-summary.nb-rd :is(input,textarea)::placeholder,:is(body.nb-pc,body.nb-easy) .exit-modal input::placeholder{color:var(--nb-muted);opacity:1}\nhtml #acc-body-summary.nb-rd .nb-rd-ok input{padding-right:40px;background:var(--nb-card) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 22'%3E%3Ccircle cx='11' cy='11' r='11' fill='%233d7d55'/%3E%3Cpath d='M6.5 11.5l3 3 6-6' fill='none' stroke='%23fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") no-repeat right 10px center/22px}\nhtml #acc-body-summary.nb-rd .nb-rd-err{color:var(--nb-err) !important;font-size:13px !important;font-weight:600}\nhtml #acc-body-summary.nb-rd .nb-rd-wait{padding:8px 10px !important;border-radius:10px;background:var(--nb-warn-bg);color:var(--nb-warn) !important}\nhtml #acc-body-summary.nb-rd .nb-rd-fail{padding:10px 12px !important;border:1px solid currentColor;border-radius:12px;background:var(--nb-err-bg);color:var(--nb-err) !important;font-size:14px !important;font-weight:600}\nhtml #acc-body-summary.nb-rd .nb-next::before{content:\"\";display:inline-block;width:16px;height:16px;margin-right:6px;vertical-align:-3px;background:currentColor;-webkit-mask:var(--nb-rd-lock) center/16px no-repeat;mask:var(--nb-rd-lock) center/16px no-repeat}\n#acc-body-summary.nb-rd{--nb-rd-lock:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round'%3E%3Crect x='5' y='11' width='14' height='9' rx='2'/%3E%3Cpath d='M8 11V8a4 4 0 0 1 8 0v3'/%3E%3C/svg%3E\")}\nhtml #acc-body-summary.nb-rd .nb-receipt-row .nb-k{font-size:12px;color:var(--nb-muted)}\nhtml #acc-body-summary.nb-rd .nb-receipt-row .nb-t{font-size:15px;font-weight:600;color:var(--nb-ink)}\nhtml #acc-body-summary.nb-rd .nb-receipt-row .nb-t.nb-unk{color:var(--nb-warn)}\nhtml #acc-body-summary.nb-rd .nb-edit{min-width:60px;min-height:44px;color:var(--nb-accent);font-size:14px;font-weight:600}\nhtml #acc-body-summary.nb-rd .nb-sb-card{display:grid;gap:10px;margin:0;padding:14px;border:1px solid var(--nb-line);border-radius:var(--nb-r-md);background:var(--nb-card);color:var(--nb-ink)}\nhtml #acc-body-summary.nb-rd .nb-sb-title{margin:0;font-size:17px;line-height:1.3;font-weight:600}\nhtml #acc-body-summary.nb-rd :is(.nb-sb-card,.nb-rd-mini) .nb-sb-details{display:grid;gap:6px;margin:0}\nhtml #acc-body-summary.nb-rd .nb-sb-row{display:flex;justify-content:space-between;gap:12px;font-size:14px;line-height:1.4}\nhtml #acc-body-summary.nb-rd .nb-sb-row dt{color:var(--nb-muted)}\nhtml #acc-body-summary.nb-rd .nb-sb-row dd{margin:0;text-align:right;font-weight:600;overflow-wrap:anywhere}\nhtml #acc-body-summary.nb-rd .nb-sb-change{width:100%;min-height:44px;border:1.5px solid var(--nb-line2);border-radius:12px;background:transparent;color:var(--nb-ink);font-size:14px;font-weight:600}\nhtml #acc-body-summary.nb-rd .nb-sb-unavail{margin:0;padding:10px 12px;border:1px solid currentColor;border-radius:12px;background:var(--nb-err-bg);color:var(--nb-err);font-size:14px;font-weight:600}\nhtml #acc-body-summary.nb-rd details.nb-details{margin:0;border:1px solid var(--nb-line);border-radius:12px;background:var(--nb-card)}\nhtml #acc-body-summary.nb-rd details.nb-details>summary{min-height:52px;justify-content:flex-start;gap:10px;padding:0 14px;font-size:15px;font-weight:600;color:var(--nb-ink)}\nhtml #acc-body-summary.nb-rd details.nb-details>summary::before{display:grid;place-items:center;width:28px;height:28px;flex:none;border-radius:8px;background:var(--nb-soft);color:var(--nb-muted);font-size:16px;font-weight:400}\nhtml #acc-body-summary.nb-rd details.nb-details>summary::after{margin-left:2px;font-size:22px;color:var(--nb-muted)}\n.nb-sum-t{flex:1;min-width:0}\n.nb-rd-sv{max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:600;color:var(--nb-ok)}\n.nb-rd-sv:empty{display:none}\n.nb-rd details.nb-eng>summary::before{content:\"\\270E\"}\n.nb-rd details.nb-opt>summary::before{content:\"\\2709\"}\n.nb-rd details.nb-all>summary::before{content:\"\\2630\"}\nhtml #acc-body-summary.nb-rd details.nb-details>.nb-inner{display:grid;gap:10px;padding:2px 14px 14px}\nhtml #acc-body-summary.nb-rd details.nb-rd-wood>summary{display:none}\nhtml #acc-body-summary.nb-rd details.nb-rd-wood{border:0;background:none}\nhtml #acc-body-summary.nb-rd details.nb-rd-wood>.nb-inner{padding:0}\nhtml #acc-body-summary.nb-rd .eng-wood-note{margin:0 !important;padding:10px 12px;border-radius:12px;background:var(--nb-soft);color:var(--nb-ink2) !important;font-size:14px !important}\nhtml #acc-body-summary.nb-rd .nb-inner .summary-section{margin:0;padding:0;border:0;background:none;display:grid;gap:8px}\nhtml #acc-body-summary.nb-rd .engraving-preview{min-height:64px;display:grid;place-items:center;padding:10px;border:0;border-radius:12px;background:linear-gradient(180deg,#d9dde3,#aeb4bd 55%,#c9ced5);box-shadow:inset 0 2px 6px rgba(0,0,0,.25);color:#2b2f36;font-size:22px;text-align:center;overflow-wrap:anywhere}\nhtml #acc-body-summary.nb-rd .eng-font-wrap{display:grid;gap:4px;margin:0}\nhtml #acc-body-summary.nb-rd :is(.nb-eng .summary-section>div>span,.nb-eng .summary-section>p,#shopPayNote .sp-note){font-size:12.5px !important;color:var(--nb-muted) !important}\nhtml #acc-body-summary.nb-rd :is(.nb-inner,.nb-rd-mini) a{color:var(--nb-accent) !important}\nhtml #acc-body-summary.nb-rd .nb-inner .summary-section>h4{margin:6px 0 4px;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--nb-muted)}\nhtml #acc-body-summary.nb-rd .nb-inner .summary-row{display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid var(--nb-line);font-size:14px}\nhtml #acc-body-summary.nb-rd .nb-inner .summary-row .label{color:var(--nb-muted)}\nhtml #acc-body-summary.nb-rd .nb-inner .summary-row .value{font-weight:600;color:var(--nb-ink);text-align:right}\nhtml #acc-body-summary.nb-rd .nb-inner>p{font-size:13px !important;color:var(--nb-muted) !important;text-align:center;margin:0 !important}\nhtml #acc-body-summary.nb-rd #quoteBudgetBox{display:grid;gap:8px;margin:0 !important;padding:12px 14px !important;border:2px solid #d4a017 !important;border-radius:12px !important;background:var(--nb-pp-bg) !important}\nhtml #acc-body-summary.nb-rd #quoteBudgetBox>:is(label,div:not([id])){color:var(--nb-pp-ink) !important;margin:0 !important}\nhtml #acc-body-summary.nb-rd #quoteBudgetBox .pp-row{min-height:48px !important;background:var(--nb-card) !important;border-color:var(--nb-pp-line) !important;color:var(--nb-ink) !important;box-shadow:none !important}\nhtml #acc-body-summary.nb-rd #quoteBudgetBox .pp-row:has(input:checked){border-color:#d4a017 !important;box-shadow:0 0 0 2px rgba(212,160,23,.25) !important}\nhtml #acc-body-summary.nb-rd #shopPayNote{margin:0 !important;border-color:var(--nb-pp-line) !important;background:var(--nb-card) !important;color:var(--nb-ink)}\nhtml #acc-body-summary.nb-rd .nb-rd-share{margin:0 !important;display:flex;justify-content:center}\nhtml #acc-body-summary.nb-rd .nb-rd-share .btn-outline{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 16px;border:1.5px solid var(--nb-line2);border-radius:12px;background:var(--nb-card);color:var(--nb-ink);font-family:inherit;font-size:14px;font-weight:600;letter-spacing:0;text-transform:none}\nhtml #acc-body-summary.nb-rd .nb-rd-share .btn-outline::before{content:\"\";width:18px;height:18px;background:currentColor;-webkit-mask:var(--nb-rd-link) center/18px no-repeat;mask:var(--nb-rd-link) center/18px no-repeat}\n#acc-body-summary.nb-rd{--nb-rd-link:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1'/%3E%3C/svg%3E\")}\nhtml #acc-body-summary.nb-rd .email-form.nb-rd-sent>:not(.nb-rd-done,#nbRdNone):not(#nbRdNone2){display:none !important}\nbody.nb-rd-sent #acc-body-summary.nb-rd>:is(.nb-rd-lbl,.nb-receipt,.nb-sb-card,details){display:none}\n@media (prefers-reduced-motion:reduce){.nb-rd-check{animation:none}.nb-rd-busy::before{animation-duration:2.4s}}\n:is(body.nb-pc,body.nb-easy) .exit-modal{padding:22px 18px;border:1px solid var(--nb-line);border-radius:18px;background:var(--nb-card);color:var(--nb-ink);box-shadow:var(--nb-shadow);text-align:left}\n:is(body.nb-pc,body.nb-easy) .exit-modal h3{font-family:inherit;font-size:20px;font-weight:600;color:var(--nb-ink)}\n:is(body.nb-pc,body.nb-easy) .exit-modal p{font-size:14px;color:var(--nb-ink2)}\n:is(body.nb-pc,body.nb-easy) .exit-modal input{min-height:48px;padding:10px 12px;border:1.5px solid var(--nb-line2);border-radius:12px;background:var(--nb-card);color:var(--nb-ink)}\n:is(body.nb-pc,body.nb-easy) .exit-modal .exit-err{color:var(--nb-err);font-size:13px;font-weight:600}\n:is(body.nb-pc,body.nb-easy) .exit-modal .exit-btns{flex-wrap:wrap}\n:is(body.nb-pc,body.nb-easy) .exit-modal .exit-btns button{flex:1 1 140px;min-height:48px;border-radius:12px;font-size:15px;font-weight:600}\n:is(body.nb-pc,body.nb-easy) .exit-modal .btn-exit-submit{background:var(--nb-accent);color:var(--nb-on-accent);box-shadow:none}\n:is(body.nb-pc,body.nb-easy) .exit-modal .btn-exit-skip{background:var(--nb-card);border:1.5px solid var(--nb-line2) !important;color:var(--nb-ink)}\nhtml #acc-body-summary.nb-rd .nb-rd-hero .nb-pn{margin:0;font-size:14px;line-height:1.45;color:var(--nb-info)}\n.nb-easy #controlsCol{overflow-anchor:none}\n#controlsCol .nb-x{display:none!important}\n#controlsCol .nb-rw{display:flex;align-items:center;gap:6px;margin:0 0 10px!important;padding:10px 0 4px;background:var(--nb-card)}\n#controlsCol .nb-rw-t{flex:1;font:var(--nb-w-bold) 15px/1.2 var(--font-body,inherit);color:var(--nb-ink)}\n#controlsCol .nb-rw input{width:62px!important;min-height:44px;border:1px solid var(--nb-line2)!important;border-radius:var(--nb-r-sm)!important;background:var(--nb-card)!important;color:var(--nb-ink)!important;font:var(--nb-w-bold) 16px var(--font-body,inherit)!important;text-align:center}\n#controlsCol .nb-rw>span:not(.nb-rw-t){color:var(--nb-muted);font-size:13px}\n#controlsCol .nb-ib{width:44px;height:44px;flex:0 0 44px;display:grid;place-items:center;padding:0;border-radius:var(--nb-r-sm);border:1px solid var(--nb-line2);background:var(--nb-card);color:var(--nb-ink);font:var(--nb-w-bold) 20px/1 var(--font-body,inherit);cursor:pointer}\n#controlsCol :is(.nb-ib,.nb-btn):disabled{opacity:.45;cursor:default}\n#controlsCol :is(.nb-ib,.nb-btn,.nb-gap):focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}\n#controlsCol .nb-band{display:flex;flex-wrap:nowrap;gap:0;padding:0;margin:0 0 4px;min-height:0;background:var(--nb-card);border:0;border-radius:0;box-shadow:none;overflow:visible}\n#controlsCol .nb-band>:is(.strip-block,.nb-free){width:auto!important;min-width:min(44px,calc(100%/var(--n,1)))!important;height:86px;min-height:0;margin:0;padding:0!important;border:0!important;border-radius:0!important;opacity:1;box-shadow:inset 1px 0 0 rgba(0,0,0,.3)!important;transform:none!important;outline-offset:-3px}\n#controlsCol .nb-band>:first-child{border-radius:12px 0 0 12px!important;box-shadow:none!important}\n#controlsCol .nb-band>:is(.nb-free,.nb-last){border-radius:0 12px 12px 0!important}\n#controlsCol .nb-band>.nb-last:first-child{border-radius:12px!important}\n#controlsCol .nb-band>.nb-free{opacity:.5!important;border:2px dashed var(--nb-ink2)!important;border-left:0!important}\n#controlsCol .nb-band>*>div,#controlsCol .nb-band .v2-grip,#controlsCol .nb-band .s-remove{display:none!important}\n#controlsCol .nb-band>.nb-qch{display:grid!important;place-items:center;background:repeating-linear-gradient(45deg,var(--nb-soft) 0 6px,var(--nb-soft2) 6px 12px)!important}\n#controlsCol .nb-band>.nb-qch>.s-name{display:block!important;visibility:visible!important;writing-mode:initial;max-height:none;font:600 20px/1 var(--font-body,inherit);color:var(--nb-accent)}\n#controlsCol .nb-band>.active-selected{outline:3px solid var(--nb-accent);z-index:1}\n#controlsCol .nb-band>.active-selected::after{content:\"\";position:absolute;left:50%;bottom:-1px;margin-left:-7px;border:7px solid transparent;border-bottom-color:var(--nb-card)}\n#controlsCol .nb-band>:focus-visible{outline:3px solid var(--nb-accent);z-index:2}\n#controlsCol .nb-band>.active-selected .s-remove{display:flex!important;align-items:center;justify-content:center;top:2px;right:2px;width:40px;height:40px;font-size:16px;z-index:2;border:0;box-shadow:none;color:var(--nb-card);background:radial-gradient(circle,var(--nb-err) 0 13px,transparent 13.5px)!important}\n#controlsCol .nb-plain{min-height:86px;background:var(--nb-base,var(--nb-soft2));border-radius:12px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.25)}\n#controlsCol .nb-blab{display:flex;padding-top:4px;font:var(--nb-w-bold) 12px/1.3 var(--font-body,inherit);color:var(--nb-ink2);font-variant-numeric:tabular-nums}\n#controlsCol .nb-blab span{min-width:min(44px,calc(100%/var(--n,1)));text-align:center;white-space:nowrap}\n#controlsCol .nb-blab-f{color:var(--nb-muted)}\n#controlsCol .nb-gaps{position:relative;height:48px}\n#controlsCol .nb-gap{position:absolute;top:2px;width:44px;height:44px;margin-left:-22px;display:grid;place-items:center;padding:0;border-radius:50%;border:2px solid var(--nb-accent);background:var(--nb-card);color:var(--nb-accent);font:600 22px/1 var(--font-body,inherit);box-shadow:var(--nb-shadow);cursor:pointer}\n#controlsCol .nb-gap::before{content:\"+\"}\n#controlsCol .nb-solo{width:auto;margin:0;transform:translateX(-50%);border-radius:999px;padding:0 16px;display:inline-flex;gap:6px;font-size:14px;white-space:nowrap}\n#controlsCol .nb-iu{margin:0 0 10px;font:14px/1.45 var(--font-body,inherit);color:var(--nb-ink);font-variant-numeric:tabular-nums}\n#controlsCol .nb-iu-t{font-weight:var(--nb-w-bold)}\n#controlsCol .nb-iu-ps{display:flex;flex-wrap:wrap;align-items:center;column-gap:6px;row-gap:2px;margin-top:2px;color:var(--nb-ink2)}\n#controlsCol .nb-iu-p{display:inline-flex;align-items:center;white-space:nowrap;max-width:100%}\n#controlsCol .nb-iu-p:not(:last-child)::after{content:\"\\00B7\";margin-left:6px;color:var(--nb-muted)}\n#controlsCol .nb-iu-p i{flex:0 0 auto;width:10px;height:10px;border-radius:3px;margin-right:5px;background:var(--nb-soft2);box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)}\n#controlsCol .nb-iu-p b{font-weight:var(--nb-w-bold);color:var(--nb-ink)}\n#controlsCol .nb-iu-f{color:var(--nb-muted)}\n#controlsCol .nb-iu-f i{background:transparent;box-shadow:none;border:1px dashed var(--nb-muted)}\n#controlsCol .nb-tools{gap:8px;margin:0 0 12px}\n#controlsCol .nb-tools .btn{min-height:44px;padding:0 16px;border-radius:var(--nb-r-btn);border:1px solid var(--nb-line2);background:var(--nb-card);color:var(--nb-ink);font:var(--nb-w-bold) 14px var(--font-body,inherit);box-shadow:none;display:inline-flex;align-items:center;gap:6px}\n#controlsCol .nb-tools .btn-gold{background:var(--nb-accent);border-color:var(--nb-accent);color:var(--nb-on-accent)}\n#controlsCol .nb-tools .btn svg{width:16px;height:16px}\n#controlsCol .nb-tools~.validation-msg{display:flex;gap:8px;margin:0 0 10px;padding:9px 11px;border:0;border-radius:var(--nb-r-sm);font:400 13.5px/1.45 var(--font-body,inherit);background:var(--nb-soft);color:var(--nb-ink2)}\n#controlsCol .nb-tools~.validation-msg.error{background:var(--nb-err-bg);color:var(--nb-err)}\n#controlsCol .nb-tools~#v2-edge-note{margin:0 0 10px!important;border:0!important;border-radius:var(--nb-r-sm)!important;background:var(--nb-warn-bg)!important;color:var(--nb-warn)!important;font-size:13.5px!important}\n#controlsCol .nb-ed{display:grid;gap:12px;margin:0 0 12px;padding:14px;border:2px solid var(--nb-accent);border-radius:var(--nb-r-lg);background:var(--nb-card);color:var(--nb-ink)}\n#controlsCol .nb-ed-h{display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:center}\n#controlsCol .nb-sw{width:34px;height:44px;border-radius:7px;background:var(--nb-soft2);box-shadow:inset 0 0 0 1px rgba(0,0,0,.22)}\n#controlsCol .nb-ed-h b{display:block;font-size:17px;line-height:1.2;font-weight:var(--nb-w-bold);overflow-wrap:anywhere}\n#controlsCol .nb-ed-h small{font-size:12.5px;color:var(--nb-muted)}\n#controlsCol .nb-step{display:grid;grid-template-columns:52px 1fr 52px;gap:8px;align-items:center}\n#controlsCol .nb-step .nb-ib{width:52px;height:52px;font-size:24px}\n#controlsCol .nb-num{display:flex;align-items:center;justify-content:center;gap:3px;min-height:52px;border:1px solid var(--nb-line2);border-radius:var(--nb-r-sm);background:var(--nb-card)}\n#controlsCol .nb-num:focus-within{border-color:var(--nb-accent)}\n#controlsCol .nb-num input{height:44px;width:70px;border:0;background:none;color:var(--nb-ink);font:var(--nb-w-bold) 22px var(--font-body,inherit);text-align:right;outline:0}\n#controlsCol .nb-num span{font-size:13px;color:var(--nb-ink2)}\n#controlsCol .nb-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n#controlsCol .nb-acts .nb-btn{padding:0 10px;font-size:14px}\n#controlsCol .nb-bad{color:var(--nb-err)}\n#controlsCol .nb-mvl::before{content:\"« \"}\n#controlsCol .nb-mvr::after{content:\" »\"}\n#controlsCol .nb-sll::before{content:\"◀ \"}\n#controlsCol .nb-slr::after{content:\" ▶\"}\n#controlsCol .nb-tap{display:grid;gap:4px;margin:0 0 12px;padding:14px;border:1.5px dashed var(--nb-line2);border-radius:var(--nb-r-lg);text-align:center;font-size:14px;line-height:1.45;color:var(--nb-ink2)}\n#controlsCol .nb-tap b{color:var(--nb-ink);font-weight:var(--nb-w-bold)}\n#controlsCol .nb-tap :is(p,.nb-emp){margin:4px 0 0!important;font-size:13px!important;color:var(--nb-muted)!important;text-align:center!important}\n#controlsCol .nb-tap~.staff-item-prices,#controlsCol .nb-ed~.staff-item-prices{border:1px solid var(--nb-line);border-radius:var(--nb-r-md);background:var(--nb-soft);color:var(--nb-ink2)}\n.nb-easy #controlsCol .v2-strip-rows{gap:8px}\n.nb-easy #controlsCol .v2-strip-row{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:8px 10px!important;border:1.5px solid var(--nb-line);border-radius:var(--nb-r-md);background:var(--nb-card);box-shadow:none}\n.nb-easy #controlsCol .v2-strip-row:is(.nb-row-e,.v2-row-ghost){background:var(--nb-soft)}\n.nb-easy #controlsCol .v2-strip-row.v2-row-selected{border-color:var(--nb-accent);background:var(--nb-sel)}\n.nb-easy #controlsCol .v2-row-dot{order:1;width:26px;height:44px;border-radius:6px;border:0;box-shadow:inset 0 0 0 1px rgba(0,0,0,.22)}\n.nb-easy #controlsCol .v2-row-name{order:2;flex:1 1 calc(100% - 140px);min-height:44px;display:flex!important;flex-direction:column;justify-content:center;align-items:flex-start;white-space:normal;overflow-wrap:anywhere;font:var(--nb-w-bold) 14.5px/1.25 var(--font-body,inherit)!important;color:var(--nb-ink)}\n.nb-easy #controlsCol .v2-row-min{margin:0;font-size:12px!important;font-weight:400;color:var(--nb-muted)}\n.nb-easy #controlsCol .v2-row-name[data-nb-role]::after{content:attr(data-nb-role);font-size:12px;font-weight:400;color:var(--nb-muted)}\n.nb-easy #controlsCol .v2-row-btn{min-width:44px;width:44px;height:44px;border-radius:var(--nb-r-sm);border:1px solid var(--nb-line2);background:var(--nb-card);color:var(--nb-ink)}\n.nb-easy #controlsCol .v2-strip-row .nb-w{height:44px;border-color:var(--nb-line2);color:var(--nb-ink);background:var(--nb-card)}\n.nb-easy #controlsCol .nb-row-remove{color:var(--nb-err);border-color:var(--nb-line2)}\n@media(min-width:900px){\n  #controlsCol>.nb-band{position:sticky;top:var(--nb-hdr,0px);z-index:3;box-shadow:0 0 0 4px var(--nb-card)}\n}\n.nb-easy #controlsCol .v2-strip-row .nb-w-u{color:var(--nb-ink2)}\n.nb-easy #controlsCol .nb-row-remove{min-height:44px}\n.nb-easy #controlsCol>.panel-title{font:600 22px/1.25 var(--font-body,inherit);letter-spacing:-.01em;color:var(--nb-ink);margin:0 0 4px}\n.nb-easy #controlsCol>.panel-desc{font-size:14px;line-height:1.5;color:var(--nb-ink2);margin:0 0 14px}\n.nb-d5o{--gold:var(--nb-accent);--gold-light:var(--nb-accent2);--gold-dim:var(--nb-accent);--gold-grad:var(--nb-accent);--gold-wash:var(--nb-sel);--gold-ring:var(--nb-line2);--bg:var(--nb-bg);--bg2:var(--nb-card);--bg3:var(--nb-soft);--bg4:var(--nb-soft2);--text:var(--nb-ink);--text-dim:var(--nb-ink2);--text-muted:var(--nb-muted);--border:var(--nb-line);--border-light:var(--nb-line2);--input-bg:var(--nb-card);--swatch-border:var(--nb-line2);--done-dot-text:var(--nb-on-accent);color:var(--nb-ink);padding:0!important;align-items:flex-end!important;background:rgba(16,19,26,.55)!important}\n.nb-d5o .v2-modal-frame{max-width:none!important;width:100%;animation:nb-up .22s ease-out}\n@keyframes nb-up{from{transform:translateY(48px);opacity:.3}}\n.nb-d5{display:flex!important;flex-direction:column;width:100%;max-width:none!important;height:96vh;height:96dvh;max-height:none!important;overflow:hidden!important;padding:16px 16px max(12px,env(safe-area-inset-bottom))!important;border:0!important;border-radius:18px 18px 0 0!important;background:var(--nb-card)!important;color:var(--nb-ink)}\n.nb-d5>*{flex:0 0 auto;margin-top:0!important}\n.nb-d5>h3{margin:0 48px 10px 0!important;font:var(--nb-w-bold) 19px/1.25 var(--font-body,inherit)!important;color:var(--nb-ink)}\n.nb-d5o .v2-modal-x{top:10px!important;right:10px!important;width:44px!important;height:44px!important;border-radius:50%;border:1px solid var(--nb-line2);background:var(--nb-card);color:var(--nb-ink);z-index:3}\n.nb-d5>div:first-of-type:not(.nb-live){font-size:13px;color:var(--nb-muted);margin-bottom:8px!important}\n.nb-live{display:grid;gap:6px;margin:0 0 10px;padding:10px 12px;border-radius:var(--nb-r-md);background:var(--nb-soft)}\n.nb-cap{display:flex;justify-content:space-between;gap:10px;font-size:13px;color:var(--nb-muted)}\n.nb-cap b{color:var(--nb-ink);font-weight:var(--nb-w-bold);overflow-wrap:anywhere}\n.nb-cap span{white-space:nowrap}\n.nb-lband{display:flex;height:34px;border-radius:8px;overflow:hidden;background:var(--nb-card);box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)}\n.nb-lband i{position:relative;min-width:3px;box-shadow:inset 1px 0 0 rgba(0,0,0,.25)}\n.nb-lband .nb-new{box-shadow:inset 0 0 0 3px var(--nb-accent)}\n.nb-lband .nb-gh{background:var(--nb-card);box-shadow:none;outline:2px dashed var(--nb-accent);outline-offset:-3px}\n.nb-lband .nb-auto::after{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(45deg,rgba(255,255,255,.55) 0 3px,transparent 3px 6px)}\n.nb-lband .nb-fr,.nb-k-fr::before{background:repeating-linear-gradient(45deg,var(--nb-soft2) 0 4px,var(--nb-card) 4px 8px)}\n.nb-key{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12px;color:var(--nb-muted)}\n.nb-key span::before{content:\"\";position:relative;display:inline-block;width:11px;height:11px;margin-right:5px;vertical-align:-1px;border-radius:3px;background:var(--nb-soft2);box-shadow:inset 0 0 0 1px var(--nb-line2)}\n.nb-k-new::before{box-shadow:inset 0 0 0 2px var(--nb-accent)!important;background:none!important}\n.nb-k-auto::before{background:repeating-linear-gradient(45deg,var(--nb-muted) 0 2px,var(--nb-soft2) 2px 4px)!important}\n.nb-live .validation-msg{margin:0!important;padding:0;border:0;background:none;color:var(--nb-dok);font-size:13px;line-height:1.4}\n.nb-d5>label:has(+.nb-gs){display:none!important}\n.nb-gs>.mat-groups.nb-sg{display:block;position:relative;margin:0 0 8px!important}\n.nb-gs>.mat-groups.nb-sg>.mat-group-btn{display:none}\n.nb-d5 .nb-sg-btn{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:46px;padding:0 18px;border-radius:999px;border:1px solid var(--nb-line2);background:var(--nb-card);color:var(--nb-ink);font:500 15px/1.2 var(--font-body,inherit);text-align:left;cursor:pointer}\n.nb-d5 .nb-sg-btn::after{content:\"\";width:8px;height:8px;margin:-4px 2px 0 12px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg)}\n.nb-d5 .nb-sg-btn[aria-expanded=true]::after{margin-top:4px;transform:rotate(225deg)}\n.nb-d5 .nb-sg-list{position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:5;max-height:330px;overflow-y:auto;overscroll-behavior:contain;padding:4px 0;border:1px solid var(--nb-line2);border-radius:var(--nb-r-md);background:var(--nb-card);box-shadow:0 10px 28px rgba(0,0,0,.22)}\n.nb-d5 .nb-sg-row{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:44px;padding:4px 18px;border:0;background:var(--nb-card);color:var(--nb-ink);font:400 15px/1.25 var(--font-body,inherit);text-align:left;cursor:pointer}\n.nb-d5 .nb-sg-row::after{content:attr(data-nb-n);font-size:13px;color:var(--nb-muted)}\n.nb-d5 .nb-sg-on{background:var(--nb-sel);box-shadow:inset 3px 0 0 var(--nb-accent);font-weight:var(--nb-w-bold)}\n.nb-d5 :is(.nb-sg-btn,.nb-sg-row,.mat-card,.nb-clr):focus-visible{outline:2px solid var(--nb-accent);outline-offset:-2px}\n.nb-gs>.mat-search{min-height:48px;margin:0 0 8px!important;padding:0 44px 0 16px;border:1px solid var(--nb-line2);border-radius:var(--nb-r-btn);background:var(--nb-card);color:var(--nb-ink);font-size:16px}\n.nb-gs>.mat-search::placeholder{color:var(--nb-muted);opacity:1}\n.nb-clr{position:absolute;right:2px;bottom:2px;width:44px;height:44px;margin:0!important;border:0;border-radius:50%;background:none;color:var(--nb-muted);font-size:20px;cursor:pointer;z-index:1}\n.nb-d5>.mat-grid{flex:1 1 0;min-height:128px;max-height:none!important;overflow-y:auto;overscroll-behavior:contain;display:grid;grid-template-columns:minmax(0,1fr);grid-auto-rows:max-content;align-content:start;gap:6px;padding:2px 2px 8px}\n.nb-d5 .mat-card{display:grid;grid-template-columns:42px minmax(0,1fr) auto;column-gap:12px;align-items:center;min-height:54px;padding:6px 12px 6px 6px;border:1px solid var(--nb-line);border-radius:var(--nb-r-sm);background:var(--nb-card);box-shadow:none;transform:none!important}\n.nb-d5 .mat-card>.swatch{grid-row:1/3;width:42px;height:42px;border-radius:var(--nb-r-sm);background-size:cover}\n.nb-d5 .mat-card>.name{grid-column:2;align-self:end;font:var(--nb-w-bold) 15px/1.3 var(--font-body,inherit);color:var(--nb-ink);overflow-wrap:anywhere}\n.nb-d5 .mat-card .nb-mat-n,.nb-d5 .mat-card .nb-mat-s{display:block}\n.nb-d5 .mat-card .nb-mat-s{font-size:12px;font-weight:400;color:var(--nb-warn)}\n.nb-d5 .mat-card[data-nb-sub]:not(:has(.nb-mat-s))::before{content:attr(data-nb-sub);grid-column:2;grid-row:2;align-self:start;font-size:12px;color:var(--nb-muted)}\n.nb-d5 .mat-card>:not(.swatch):not(.name){grid-column:2}\n.nb-d5 .mat-card.selected{border-color:var(--nb-accent);background:var(--nb-sel);box-shadow:inset 0 0 0 1px var(--nb-accent)}\n.nb-d5 .mat-card.selected::after{position:static;grid-column:3;grid-row:1/3;width:24px;height:24px;background:var(--nb-accent);color:var(--nb-on-accent)}\n.nb-d5 .mat-card.disabled{opacity:1!important;background:var(--nb-soft);box-shadow:none}\n.nb-d5 .mat-card.disabled>.name{color:var(--nb-muted)}\n.nb-d5 .mat-card.disabled .swatch{filter:saturate(.35)}\n.nb-d5 .swatch-zoom-btn{right:-9px!important;bottom:-7px!important;width:22px!important;height:22px!important;pointer-events:none!important;min-width:0!important;min-height:0!important;border:0!important;border-radius:50%!important;background:radial-gradient(circle,var(--nb-card) 0 9.5px,var(--nb-line2) 9.5px 10.5px,transparent 11px)!important;color:var(--nb-ink)!important;font-size:12px!important;line-height:22px!important;box-shadow:none!important}\n.nb-d5 mark{background:var(--nb-sel);color:inherit;border-radius:3px}\n.nb-none{grid-column:1/-1;margin:16px 0;text-align:center;font-size:14px;color:var(--nb-muted)}\n.nb-d5>div:has(>a){margin:8px 0 0!important;font-size:13px!important;color:var(--nb-muted)!important}\n.nb-d5 a{color:var(--nb-accent)}\n.nb-d5>div:has(>.width-picker){margin:10px 0 0!important;padding-top:10px;border-top:1px solid var(--nb-line)}\n.nb-d5>div:has(>.width-picker)>label{font-size:12px!important;color:var(--nb-muted)!important;letter-spacing:.08em}\n.nb-wh{margin-left:6px;text-transform:none;letter-spacing:0;font-weight:400}\n.nb-d5 .width-picker{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}\n.nb-d5 .width-picker input[type=number]{width:82px;min-height:48px;border:1px solid var(--nb-line2);border-radius:var(--nb-r-sm);background:var(--nb-card);color:var(--nb-ink);font-size:16px;font-weight:var(--nb-w-bold);text-align:center}\n.nb-d5 .width-picker span{font-size:12px!important;color:var(--nb-muted)!important;margin:0!important}\n.nb-d5 .width-picker .nb-small{order:9;flex:1 0 40%}\n.nb-d5 .width-picker>span:nth-child(3){order:10}\n.nb-wsl{order:3;flex:1 1 120px;height:44px!important;padding:0!important;background:none!important;margin:0;-webkit-appearance:none;appearance:none;accent-color:var(--nb-accent);color:var(--nb-ink)}\n.nb-wsl::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:var(--nb-line2)}\n.nb-wsl::-moz-range-track{height:6px;border-radius:3px;background:var(--nb-line2)}\n.nb-wsl::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;margin-top:-9px;border-radius:50%;border:2px solid var(--nb-card);background:var(--nb-accent);box-shadow:var(--nb-shadow)}\n.nb-wsl::-moz-range-thumb{width:22px;height:22px;border-radius:50%;border:2px solid var(--nb-card);background:var(--nb-accent)}\n.nb-wsl:disabled::-webkit-slider-thumb{background:var(--nb-line2)}\n.nb-d5 .v2-width-note{margin:6px 0 0!important;padding:8px 10px;border-radius:var(--nb-r-sm);background:var(--nb-warn-bg);color:var(--nb-warn);font-size:13px}\n.nb-dst{margin:8px 0 0!important;font-size:13.5px;color:var(--nb-muted)}\n.nb-dst.nb-dok{color:var(--nb-dok);font-weight:var(--nb-w-bold)}\n.nb-dst.nb-dok::before{content:\"✓ \"}\n.nb-foot{display:flex;gap:8px;margin:10px 0 0!important}\n.nb-foot .btn{min-height:48px;border-radius:var(--nb-r-btn);font:var(--nb-w-bold) 15px var(--font-body,inherit)}\n.nb-foot .btn-outline{background:var(--nb-card);border:1px solid var(--nb-line2);color:var(--nb-ink)}\n.nb-foot .btn-gold{flex:1;background:var(--nb-accent);border:1px solid var(--nb-accent);color:var(--nb-on-accent)}\n.nb-foot .btn-gold:disabled{opacity:1;pointer-events:none;background:var(--nb-soft2);border-color:var(--nb-line2);color:var(--nb-muted);box-shadow:none}\n.nb-d5 .nb-flash{animation:nb-flash 1.2s ease-out 1}\n.nb-easy .swatch-lightbox .slb-box{background:var(--nb-card);border-radius:var(--nb-r-lg);padding:16px}\n.nb-easy .swatch-lightbox .slb-close{top:8px;right:8px;width:44px;height:44px;background:var(--nb-card);color:var(--nb-ink);border:1px solid var(--nb-line2);z-index:2}\n.nb-easy .swatch-lightbox .slb-name{font:var(--nb-w-bold) 15px var(--font-body,inherit);color:var(--nb-ink)}\n@media(min-width:900px){\n  .nb-d5o{align-items:center!important}\n  .nb-d5o .v2-modal-frame{width:min(940px,calc(100% - 64px))}\n  .nb-d5{height:calc(100vh - 64px);border-radius:18px!important;padding:20px 24px 18px!important}\n  .nb-d5>.mat-grid{grid-template-columns:1fr 1fr}\n}\n@media(max-height:760px){\n  .nb-key{display:none}\n  .nb-live{gap:4px;padding:8px 10px;margin-bottom:8px}\n  .nb-lband{height:24px}\n  .nb-d5>h3{margin-bottom:6px!important}\n  .nb-d5>.mat-grid{min-height:96px}\n  .nb-d5>div:has(>a){font-size:12px!important;margin-top:4px!important}\n  .nb-d5>div:has(>.width-picker){margin-top:6px!important;padding-top:6px}\n  .nb-dst{margin-top:4px!important}\n  .nb-gs>.mat-search,.nb-gs>.mat-groups.nb-sg{margin-bottom:4px!important}\n}\n@media(max-height:700px){\n  .nb-small,.nb-dst.nb-dok,.nb-d5:not(.nb-ihr-bad) .nb-dst{display:none}\n  .nb-lband{height:20px}\n  .nb-cap{font-size:12px}\n  .nb-d5 .mat-card{min-height:48px;padding:3px 10px 3px 4px}\n  .nb-gs>.mat-search,.nb-d5 .nb-sg-btn{min-height:44px}\n  .nb-d5>.mat-grid{min-height:120px}\n}\n@media(prefers-reduced-motion:reduce){.nb-d5o .v2-modal-frame{animation:none}}\n.nb-d5{overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior:contain;scroll-padding-bottom:var(--nb-ih-awp,84px)}\n.nb-foot{position:sticky;bottom:calc(-1 * max(12px,env(safe-area-inset-bottom)));z-index:3;padding:8px 0 max(12px,env(safe-area-inset-bottom));margin-top:2px!important;margin-bottom:calc(-1 * max(12px,env(safe-area-inset-bottom)))!important;background:var(--nb-card);box-shadow:0 -1px 0 var(--nb-line)}\n@media(min-width:900px){.nb-foot{bottom:-18px;padding-bottom:18px;margin-bottom:-18px!important}}\n@media(max-height:620px){\n  .nb-d5>.mat-grid{flex:none;min-height:0;overflow:visible}\n  .nb-d5 .nb-ih-awsr{display:none}\n  #addStripModalInner.nb-d5>.nb-ih-aw{position:sticky;bottom:var(--nb-ih-awf,68px);z-index:3;background:var(--nb-card);margin-top:6px!important;padding:6px 0 4px}\n}\n.nb-d5{scroll-padding-top:56px}\n.nb-d5o .v2-modal-x{z-index:5}\n.nb-d5>h3{position:sticky;top:-16px;z-index:4;box-sizing:border-box;min-height:56px;margin:-16px -16px -6.25px!important;padding:16px 64px 6px 16px;background:var(--nb-card)}\n@media(max-height:760px){.nb-d5>h3{margin-bottom:-10.25px!important}}\n@media(min-width:900px){.nb-d5>h3{top:-20px;margin:-20px -24px -2.25px!important;padding:20px 72px 6px 24px}}\n@media(min-width:900px) and (max-height:760px){.nb-d5>h3{margin-bottom:-6.25px!important}}\n.nb-gs{position:relative;display:grid;gap:8px;margin:0 0 8px}\n.nb-gs>*{margin:0!important}\n@media(min-width:900px){.nb-gs{grid-template-columns:1fr 1fr;align-items:start}}\n.nb-ruler{position:relative;height:16px;font-size:12px;line-height:16px;color:var(--nb-muted);font-variant-numeric:tabular-nums}\n.nb-ruler span{position:absolute;top:0;transform:translateX(-50%)}\n.nb-ruler span:first-child{transform:none}\n.nb-ruler .nb-ru-end{left:auto;right:0;transform:none;color:var(--nb-ink2)}\n@media(max-height:700px){.nb-ruler{display:none}}\n#acc-body-sleeve .nb-x{display:none!important}\n#acc-body-sleeve .nb-cap5{display:grid;gap:2px;margin:0 0 12px;padding:10px 12px;border-radius:var(--nb-r-md);background:var(--nb-soft);color:var(--nb-ink2);font-size:13px}\n#acc-body-sleeve .nb-cap5 p{margin:0}\n#acc-body-sleeve .nb-ne5{color:var(--nb-warn)}\n#acc-body-sleeve .nb-cap5 b{color:var(--nb-ink);font-size:15px;font-weight:var(--nb-w-bold)}\n#acc-body-sleeve :is(.nb-tag,.nb-opt){display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;background:var(--nb-soft2);color:var(--nb-ink2);font:var(--nb-w-bold) 12px/1.4 var(--font-body,inherit);letter-spacing:.06em;text-transform:uppercase;vertical-align:middle}\n#acc-body-sleeve .nb-opt i{font-size:0}\n#acc-body-sleeve .nb-figs{display:none}\n#acc-body-sleeve .nb-sub{margin:0 0 12px;font-size:14px;color:var(--nb-ink2)}\n#acc-body-sleeve .nb-label{margin:0 0 6px}\n#acc-body-sleeve .nb-seg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:0 0 10px;padding:4px;border-radius:var(--nb-r-md);background:var(--nb-soft)}\n#acc-body-sleeve .nb-sg5{min-height:44px;padding:4px 6px;border:0;border-radius:var(--nb-r-sm);background:none;color:var(--nb-ink);font:500 14px/1.15 var(--font-body,inherit);cursor:pointer}\n#acc-body-sleeve .nb-sg5[aria-pressed=true]{background:var(--nb-card);color:var(--nb-accent);font-weight:var(--nb-w-bold);box-shadow:var(--nb-shadow)}\n#acc-body-sleeve :is(.nb-sg5,.nb-chip,.mat-card,.nb-find):focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}\n#acc-body-sleeve .nb-help{margin:0 0 12px;font-size:14px;line-height:1.5;color:var(--nb-ink2)}\n#acc-body-sleeve .nb-trayh{display:grid;gap:8px;margin:0 0 8px}\n#acc-body-sleeve .nb-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px}\n#acc-body-sleeve .nb-chip{flex:0 0 auto;white-space:nowrap}\n#acc-body-sleeve .nb-find{min-height:48px;padding:0 14px;border:1px solid var(--nb-line2);border-radius:var(--nb-r-btn);background:var(--nb-card);color:var(--nb-ink);font-size:16px}\n#acc-body-sleeve .nb-count{margin:0;font-size:12px;color:var(--nb-muted)}\n#acc-body-sleeve .nb-tray{display:grid!important;grid-auto-flow:column;grid-auto-columns:76px;grid-template-columns:none!important;gap:6px;max-height:none!important;overflow-x:auto;overflow-y:hidden;padding:4px 2px 8px;scroll-snap-type:x proximity}\n#acc-body-sleeve .nb-tray .mat-card{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:44px;padding:4px 2px;border:0;background:none;box-shadow:none;transform:none!important;text-align:center;scroll-snap-align:start}\n#acc-body-sleeve .nb-tray .swatch{width:52px;height:52px;border-radius:50%;background-size:cover;box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)}\n#acc-body-sleeve .nb-tray .name{font-size:12px;line-height:1.25;color:var(--nb-ink);overflow-wrap:anywhere}\n#acc-body-sleeve .nb-tray .name.nb-snw{margin-inline:-4px;letter-spacing:-.4px}\n#acc-body-sleeve .nb-tray .mat-card.selected{background:none}\n#acc-body-sleeve .nb-tray .mat-card.selected .swatch{box-shadow:0 0 0 3px var(--nb-card),0 0 0 5px var(--nb-accent)}\n#acc-body-sleeve .nb-tray .mat-card.selected::after{top:0;right:8px}\n#acc-body-sleeve .nb-tray .mat-card[data-nb-ne]::before{content:attr(data-nb-ne);order:3;font-size:12px;line-height:1.2;color:var(--nb-warn)}\n#acc-body-sleeve .nb-tray .swatch-zoom-btn{right:-8px!important;bottom:-8px!important;width:28px!important;height:28px!important;pointer-events:none!important;min-width:0!important;min-height:0!important;border:0!important;border-radius:50%!important;background:radial-gradient(circle,var(--nb-card) 0 12px,var(--nb-line2) 12px 13px,transparent 13.5px)!important;color:var(--nb-ink)!important;font-size:13px!important;line-height:28px!important;box-shadow:none!important}\n#acc-body-sleeve :is(.nb-none5,.nb-note5):empty{display:none}\n#acc-body-sleeve :is(.nb-none5,.nb-note5){margin:0 0 10px;font-size:13px;color:var(--nb-muted)}\n#acc-body-sleeve .nb-note5::before{content:attr(data-tag);margin-right:6px;padding:1px 6px;border-radius:999px;background:var(--nb-warn-bg);color:var(--nb-warn);font-weight:var(--nb-w-bold);font-size:12px}\n#acc-body-sleeve .nb-warn5{margin:0 0 10px;padding:9px 11px;border-radius:var(--nb-r-sm);background:var(--nb-warn-bg);color:var(--nb-warn);font-size:13.5px}\n.nb-easy #acc-body-sleeve>.validation-msg,.nb-easy #acc-body-sleeve>.v2-precut-sleeve-note{margin:0 0 10px;padding:9px 11px;border:0;border-radius:var(--nb-r-sm);background:var(--nb-info-bg);color:var(--nb-info);font-size:13.5px}\n@media(min-width:900px){\n  #acc-body-sleeve .nb-cap5{position:sticky;top:var(--nb-hdr,0px);z-index:3;box-shadow:var(--nb-shadow)}\n  #acc-body-sleeve .nb-figs{display:grid;grid-template-columns:1.15fr 1fr;gap:8px;margin-bottom:6px}\n  #acc-body-sleeve .nb-figs svg{width:100%;height:auto;border-radius:var(--nb-r-sm);background:var(--nb-card)}\n  #acc-body-sleeve .nb-tray{grid-auto-flow:row;grid-template-columns:repeat(auto-fill,minmax(76px,1fr))!important;overflow:visible}\n  #acc-body-sleeve .nb-chips{flex-wrap:wrap}\n}\n.nb-easy #acc-body-sleeve>.panel-title{font:600 22px/1.25 var(--font-body,inherit);letter-spacing:-.01em;color:var(--nb-ink);margin:0 0 4px}\n.nb-easy #acc-body-sleeve>.panel-desc{font-size:14px;line-height:1.5;color:var(--nb-ink2);margin:0 0 8px}\n#controlsCol.nb-ih-on>:is(.composer-actions,.composer-strips,.remaining-width,.strip-arrows,.v2-strip-rows,.nb-tap,.nb-blab,.nb-gaps,.nb-iu,.nb-ed,.nb-ih-x){display:none!important}\n#controlsCol.nb-ih-on>.panel-desc{display:none!important}\n:is(#controlsCol,#addStripModalInner) .nb-ih{--nb-ih-gold:#b08d57}\n#controlsCol .nb-ih-b{font:var(--nb-w-bold) 16px/1.2 var(--font-body,inherit);min-height:44px;padding:0 16px;border-radius:var(--nb-r-btn,12px);border:1px solid var(--nb-line2);background:var(--nb-card);color:var(--nb-ink);cursor:pointer;box-shadow:none}\n#controlsCol .nb-ih-b:focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}\n#controlsCol .nb-ih-main{background:var(--nb-accent);border-color:var(--nb-accent);color:var(--nb-on-accent)}\n#controlsCol .nb-ih-b.nb-ih-dis{opacity:.45;cursor:default}\n#controlsCol .nb-ih-tools{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 4px}\n:is(#controlsCol,#addStripModalInner) .nb-ih-pin{background:var(--nb-ih-bg,var(--nb-bg))}\n:is(#controlsCol,#addStripModalInner) .nb-ih-wrap{position:relative;padding-top:28px}\n:is(#controlsCol,#addStripModalInner) .nb-ih-bar{position:relative;height:84px;border-radius:14px;overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}\n:is(#controlsCol,#addStripModalInner) .nb-ih-bar::after{content:\"\";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(0,0,0,.25);pointer-events:none;z-index:3}\n:is(#controlsCol,#addStripModalInner) .nb-ih-ml{position:absolute;inset:0}\n:is(#controlsCol,#addStripModalInner) .nb-ih-mp,:is(#controlsCol,#addStripModalInner) .nb-ih-in{position:absolute;top:0;bottom:0}\n:is(#controlsCol,#addStripModalInner) .nb-ih-in{z-index:1;cursor:grab;transition:left .12s,width .12s;box-shadow:inset 1px 0 0 rgba(0,0,0,.25),inset -1px 0 0 rgba(0,0,0,.25)}\n:is(#controlsCol,#addStripModalInner) .nb-ih-in.nb-ih-drag{transition:none;cursor:grabbing;z-index:2}\n:is(#controlsCol,#addStripModalInner) .nb-ih-in.nb-ih-sel{outline:3px solid var(--nb-ih-gold);outline-offset:-3px;z-index:2}\n:is(#controlsCol,#addStripModalInner) .nb-ih-in:focus{outline-color:var(--nb-ih-gold)}\n:is(#controlsCol,#addStripModalInner) .nb-ih-in:focus-visible{outline:3px solid var(--nb-accent);outline-offset:-3px;z-index:2}\n:is(#controlsCol,#addStripModalInner) .nb-ih-q{display:grid;place-items:center;background:repeating-linear-gradient(45deg,var(--nb-soft) 0 6px,var(--nb-soft2) 6px 12px);color:var(--nb-accent);font:600 20px/1 var(--font-body,inherit)}\n:is(#controlsCol,#addStripModalInner) .nb-ih-tip{position:absolute;top:0;background:var(--nb-ink);color:var(--nb-card);font:600 13px/1.4 var(--font-body,inherit);padding:3px 8px;border-radius:8px;white-space:nowrap;pointer-events:none;z-index:4}\n:is(#controlsCol,#addStripModalInner) .nb-ih-nums{position:relative;height:20px;margin-top:4px;font:var(--nb-w-bold) 14px/20px var(--font-body,inherit);color:var(--nb-muted);font-variant-numeric:tabular-nums}\n:is(#controlsCol,#addStripModalInner) .nb-ih-nums span{position:absolute;top:0;white-space:nowrap}\n:is(#controlsCol,#addStripModalInner) .nb-ih-ends{display:flex;justify-content:space-between;margin-top:2px;font-size:12.5px;line-height:1.4;color:var(--nb-muted)}\n:is(#controlsCol,#addStripModalInner) .nb-ih-lay{display:flex;flex-wrap:wrap;align-items:center;column-gap:10px;row-gap:2px;margin-top:6px;font:15px/1.45 var(--font-body,inherit);color:var(--nb-ink2);font-variant-numeric:tabular-nums}\n:is(#controlsCol,#addStripModalInner) .nb-ih-pc{display:inline-flex;align-items:center;white-space:nowrap;max-width:100%}\n:is(#controlsCol,#addStripModalInner) .nb-ih-pc:not(:last-child)::after{content:\"\\00B7\";margin-left:10px;color:var(--nb-muted)}\n:is(#controlsCol,#addStripModalInner) .nb-ih-pc i,:is(#controlsCol,#addStripModalInner) .nb-ih-sw{flex:0 0 auto;width:10px;height:10px;border-radius:3px;margin-right:5px;background:var(--nb-soft2);box-shadow:inset 0 0 0 1px rgba(0,0,0,.25)}\n:is(#controlsCol,#addStripModalInner) .nb-ih-pc b{margin-left:4px;font-weight:var(--nb-w-bold);color:var(--nb-ink)}\n:is(#controlsCol,#addStripModalInner) :is(.nb-ih-pc,.nb-ih-sw).nb-ih-pq i,:is(#controlsCol,#addStripModalInner) .nb-ih-sw.nb-ih-pq{background:repeating-linear-gradient(45deg,var(--nb-soft) 0 3px,var(--nb-soft2) 3px 6px)}\n#controlsCol .nb-ih-msg{min-height:22px;margin:10px 0 6px;font-size:14px;line-height:1.45;color:var(--nb-warn)}\n#controlsCol .nb-ih-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n#controlsCol .nb-ih-panel{margin:0 0 12px;padding:14px;border:2px solid var(--nb-accent);border-radius:16px;background:var(--nb-sel);color:var(--nb-ink)}\n#controlsCol .nb-ih-empty{border-style:dashed;text-align:center}\n#controlsCol .nb-ih-where{color:var(--nb-muted);font-size:14px;font-weight:400}\n#controlsCol .nb-ih-pos{flex:1 1 100px;min-width:0}\n#controlsCol .nb-ih-h{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:18px;font-weight:700}\n#controlsCol .nb-ih-hl{display:flex;align-items:center;flex-wrap:wrap;column-gap:6px;min-width:0;flex:0 1 auto}\n#controlsCol .nb-ih-sw{display:inline-block;width:14px;height:14px;margin:0 8px 0 0;vertical-align:-1px}\n#controlsCol .nb-ih-b.nb-ih-name{border:0;background:none;padding:0 2px;font-size:18px;font-weight:700;text-align:left;flex:0 1 auto;min-width:0;white-space:normal;text-decoration:none;overflow-wrap:anywhere}\n#controlsCol .nb-ih-name>span{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}\n#controlsCol .nb-ih-b.nb-ih-link{flex:0 0 auto;border:0;background:none;color:var(--nb-accent);text-decoration:underline;padding:0 4px}\n#controlsCol .nb-ih-row{display:flex;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap}\n#controlsCol .nb-ih-lb{width:56px;color:var(--nb-muted);font-weight:var(--nb-w-bold);font-size:16px}\n#controlsCol .nb-ih-b.nb-ih-sq{width:44px;padding:0;font-size:20px}\n#controlsCol .nb-ih-val{width:56px;min-width:56px;height:44px;border:1px solid var(--nb-line2);border-radius:12px;background:var(--nb-card);color:var(--nb-ink);text-align:center;font:700 16px var(--font-body,inherit)}\n#controlsCol .nb-ih-val:focus{outline:2px solid var(--nb-accent);outline-offset:1px}\n#controlsCol .nb-ih-b.nb-ih-swap{font-size:14px;padding:0 12px}\n#controlsCol .nb-ih-panel :is(button,input),#controlsCol>.nb-ih-msg{scroll-margin-top:var(--nb-ih-smt,0px)}\n#controlsCol .nb-ih-panel :is(button,input),#controlsCol>.nb-ih-msg{scroll-margin-bottom:var(--nb-ih-smb,0px)}\n#controlsCol .nb-ih-ic{font-size:16px}\n#controlsCol.nb-ih-on>.validation-msg{display:flex;gap:8px;margin:0 0 10px;padding:9px 11px;border:0;border-radius:var(--nb-r-sm);font:400 13.5px/1.45 var(--font-body,inherit);background:var(--nb-soft);color:var(--nb-ink2)}\n#controlsCol.nb-ih-on>.validation-msg.error{background:var(--nb-err-bg);color:var(--nb-err)}\n#controlsCol.nb-ih-on>#v2-edge-note{margin:0 0 10px!important;border:0!important;border-radius:var(--nb-r-sm)!important;background:var(--nb-warn-bg)!important;color:var(--nb-warn)!important;font-size:13.5px!important}\n#controlsCol.nb-ih-on>.staff-item-prices{border:1px solid var(--nb-line);border-radius:var(--nb-r-md);background:var(--nb-soft);color:var(--nb-ink2)}\nbody:not(.nb-pc) #controlsCol>.nb-ih-blk{display:contents}\nbody:not(.nb-pc) #controlsCol .nb-ih-pin{position:sticky;top:var(--nb-ih-top,0px);z-index:4;padding-bottom:2px}\nbody:not(.nb-pc) #controlsCol .nb-ih-wrap{padding-top:24px}\nbody.nb-pc #controlsCol>.nb-ih-blk{position:sticky;top:var(--nb-ih-top,var(--nb-hdr,0px));z-index:4;background:var(--nb-ih-bg,var(--nb-bg));padding-bottom:4px}\nbody.nb-pc #controlsCol.nb-ih-pp>.nb-ih-blk{display:contents}\nbody.nb-pc #controlsCol.nb-ih-pp .nb-ih-pin{position:sticky;top:var(--nb-ih-top,0px);z-index:4;padding-bottom:2px}\nbody #controlsCol.nb-ih-np>.nb-ih-blk,body #controlsCol.nb-ih-np .nb-ih-pin{position:static}\nbody:not(.nb-pc) .studio-controls:has(section.open #controlsCol.nb-ih-on){min-height:var(--nb-ih-mh,100svh);margin-bottom:var(--nb-ih-mb,0px)}\nbody:not(.nb-pc) .studio-controls:has(section.open #controlsCol.nb-ih-on)>.acc-stack{padding-bottom:var(--nb-ih-pb,220px)}\n@media(prefers-reduced-motion:reduce){#controlsCol .nb-ih-in{transition:none}}\n:is(#controlsCol,#addStripModalInner) .nb-ih-mp.nb-ih-sel{outline:3px solid var(--nb-ih-gold);outline-offset:-3px;z-index:2}\n#controlsCol .nb-ih-mp.nb-ih-mz{cursor:pointer}\n#controlsCol .nb-ih-mp.nb-ih-mz:focus{outline-color:var(--nb-ih-gold)}\n#controlsCol .nb-ih-mp.nb-ih-mz:focus-visible{outline:3px solid var(--nb-accent);outline-offset:-3px;z-index:2}\n#controlsCol .nb-ih-mn{display:inline-flex;align-items:center;min-width:0;overflow-wrap:anywhere}\n#controlsCol .nb-ih-mh{font-size:15px;line-height:1.45;color:var(--nb-ink2)}\n#addStripModalInner .nb-ih-head{gap:4px}\n#addStripModalInner .nb-ih-head .nb-ih-pin{background:none;padding:0}\n#addStripModalInner .nb-ih-head .nb-ih-wrap{padding-top:0}\n#addStripModalInner .nb-ih-head .nb-ih-bar{height:48px;touch-action:auto}\n#addStripModalInner .nb-ih-head .nb-ih-in{cursor:default;transition:none}\n#addStripModalInner .nb-ih-head .nb-ih-lay{font-size:13px;margin-top:4px}\n@media(max-width:899px){\n  #addStripModalInner .nb-ih-head .nb-ih-lay{display:none}\n  #addStripModalInner .nb-ih-head .nb-ih-nums{max-height:40px;overflow:hidden}\n  #addStripModalInner .nb-ih-head{max-height:160px;overflow:hidden}\n}\n#addStripModalInner.nb-ihr-bad .nb-dst:not(.nb-dok){color:var(--nb-warn)}\n#addStripModalInner .nb-ih-aw{margin:10px 0 0!important;padding-top:10px;border-top:1px solid var(--nb-line)}\n#addStripModalInner .nb-ih-awr{display:flex;align-items:center;gap:8px}\n#addStripModalInner .nb-ih-awl{flex:1 1 0;min-width:0;overflow-wrap:anywhere;color:var(--nb-muted);font:var(--nb-w-bold) 16px/1.3 var(--font-body,inherit)}\n#addStripModalInner .nb-ih-awh{margin:4px 0 0;color:var(--nb-muted);font-size:13px;line-height:1.35}\n#addStripModalInner .nb-ih-awh:empty{display:none}\n#addStripModalInner .nb-ih-awb{flex:0 0 44px;width:44px;height:44px;min-height:44px;padding:0;border:1px solid var(--nb-line2);border-radius:var(--nb-r-btn,12px);background:var(--nb-card);color:var(--nb-ink);font:var(--nb-w-bold) 20px/1 var(--font-body,inherit);cursor:pointer;box-shadow:none;touch-action:manipulation}\n#addStripModalInner .nb-ih-awb:focus-visible,#addStripModalInner .nb-ih-awv:focus{outline:2px solid var(--nb-accent);outline-offset:1px}\n#addStripModalInner .nb-ih-awb.nb-ih-awdis{opacity:.45;cursor:default}\n#addStripModalInner .nb-ih-awv{flex:0 0 64px;width:64px;min-width:56px;height:44px;margin:0;padding:0 4px;border:1px solid var(--nb-line2);border-radius:12px;background:var(--nb-card);color:var(--nb-ink);text-align:center;font:700 16px var(--font-body,inherit)}\n#addStripModalInner .nb-ih-awu{color:var(--nb-muted);font-size:14px}\n#addStripModalInner .nb-ih-awsr{margin-top:6px}\n#addStripModalInner .nb-ih-aws{display:block;width:100%;height:36px;margin:0;padding:0;background:none;-webkit-appearance:none;appearance:none;accent-color:var(--nb-accent);touch-action:pan-y}\n#addStripModalInner .nb-ih-aws::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:var(--nb-line2)}\n#addStripModalInner .nb-ih-aws::-moz-range-track{height:6px;border-radius:3px;background:var(--nb-line2)}\n#addStripModalInner .nb-ih-aws::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-10px;border-radius:50%;border:2px solid var(--nb-card);background:var(--nb-accent);box-shadow:var(--nb-shadow)}\n#addStripModalInner .nb-ih-aws::-moz-range-thumb{width:24px;height:24px;border-radius:50%;border:2px solid var(--nb-card);background:var(--nb-accent)}\n#addStripModalInner .nb-ih-aws:disabled::-webkit-slider-thumb{background:var(--nb-line2)}\n#addStripModalInner .nb-ih-aws:disabled::-moz-range-thumb{background:var(--nb-line2)}\n#addStripModalInner .nb-ih-awe{display:flex;justify-content:space-between;gap:8px;font-size:12px;line-height:16px;color:var(--nb-muted);font-variant-numeric:tabular-nums}\n#addStripModalInner .nb-ih-awm{margin:4px 0 0;font-size:13px;line-height:1.4;color:var(--nb-warn)}\n#addStripModalInner .nb-ih-awm:empty{display:none}\n#addStripModalInner .nb-ih-aw.nb-ih-awoff .nb-ih-awb,#addStripModalInner .nb-ih-aw.nb-ih-awoff .nb-ih-awv{opacity:.45;cursor:default}\n#addStripModalInner .nb-ih-aw.nb-ih-awoff .nb-ih-awsr{display:none}\n@media(max-width:599px),(max-height:899px){\n  #addStripModalInner .nb-ih-aw{margin-top:6px!important;padding-top:6px}\n  #addStripModalInner .nb-ih-aw.nb-ih-awoff{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:6px}\n  #addStripModalInner .nb-ih-aw.nb-ih-awoff>.nb-ih-awr{display:block;flex:0 0 auto}\n  #addStripModalInner .nb-ih-aw.nb-ih-awoff :is(.nb-ih-awb,.nb-ih-awv,.nb-ih-awu){display:none}\n  #addStripModalInner .nb-ih-aw.nb-ih-awoff .nb-ih-awl{font-size:14px;line-height:20px}\n  #addStripModalInner .nb-ih-aw.nb-ih-awoff>.nb-ih-awh{flex:1 1 0;min-width:0;margin:0;line-height:20px}\n  #addStripModalInner .nb-ih-awsr{margin-top:2px}\n  #addStripModalInner .nb-ih-aws{height:30px}\n}\n@media(max-height:760px){\n  #addStripModalInner .nb-ih-awsr{display:none}\n}\n#addStripModalInner .mat-card.nb-ih-awx{background:var(--nb-soft);box-shadow:none}\n#addStripModalInner .mat-card.nb-ih-awx>.name{color:var(--nb-muted)}\n#addStripModalInner .mat-card.nb-ih-awx .swatch{filter:saturate(.35);opacity:.7}\n#controlsCol.nb-ia-s1>:is(.width-control,.nb-ih-blk),#controlsCol.nb-ia-on>.panel-title{display:none!important}\n#acc-body-compose:has(#controlsCol.nb-ia-s1) .nb-layouts{display:none!important}\nbody:not(.nb-pc) #controlsCol.nb-ia-on :is(.nb-ih-ends,.nb-ih-lay){display:none}\n#controlsCol .nb-ia :is(p,button,span,b){letter-spacing:normal;text-transform:none}\n#controlsCol.nb-ia-on>.nb-ih-msg{position:relative;z-index:5;display:block;box-sizing:border-box;min-height:36px;margin:0 0 -16px;padding:7px 12px 7px 40px;border-radius:var(--nb-r-sm);font:var(--nb-w-bold) 15px/22px var(--font-body,inherit);background:var(--nb-warn-bg);color:var(--nb-warn)}\n#controlsCol.nb-ia-on>.nb-ih-msg::before{content:\"!\";position:absolute;left:12px;top:8px;width:20px;height:20px;border-radius:50%;background:var(--nb-warn);color:var(--nb-card);font:700 12px/20px var(--font-body,inherit);text-align:center}\n#controlsCol.nb-ia-on>.nb-ih-msg.nb-ia-ok{background:var(--nb-ok-bg);color:var(--nb-ok)}\n#controlsCol.nb-ia-on>.nb-ih-msg.nb-ia-ok::before{content:\"\\2713\";background:var(--nb-ok-strong);color:#fff}\n#controlsCol.nb-ia-on>.nb-ih-msg.nb-ia-plain{padding-left:12px;background:var(--nb-soft);color:var(--nb-ink2)}\n#controlsCol.nb-ia-on>.nb-ih-msg.nb-ia-plain::before{display:none}\n#controlsCol.nb-ia-on>.nb-ih-msg:not(:has(.nb-ih-mt:not(:empty))){background:none}\n#controlsCol.nb-ia-on>.nb-ih-msg:not(:has(.nb-ih-mt:not(:empty)))::before{display:none}\n#controlsCol.nb-ia-s1>.nb-ih-msg{margin-bottom:12px}\n#controlsCol.nb-ia-s1>.nb-ih-msg:not(:has(.nb-ih-mt:not(:empty))){min-height:0;height:0;margin:0;padding:0;overflow:hidden}\n#controlsCol.nb-ia-on>.nb-ih-msg.nb-ih-mt0{background:none}\n#controlsCol.nb-ia-on>.nb-ih-msg.nb-ih-mt0::before{display:none}\n#controlsCol.nb-ia-s1>.nb-ih-msg.nb-ih-mt0{min-height:0;height:0;margin:0;padding:0;overflow:hidden}\n#controlsCol .nb-ia-h1{margin:0 0 4px;font:var(--nb-w-bold) 21px/1.25 var(--font-body,inherit);color:var(--nb-ink)}\n#controlsCol .nb-ia-p{margin:0 0 12px;font-size:14.5px;line-height:1.4;color:var(--nb-ink2)}\n:is(#controlsCol,#addStripModalInner) .nb-ia-h2{margin:0 0 8px;font:var(--nb-w-bold) 15.5px/1.3 var(--font-body,inherit);color:var(--nb-ink)}\n#controlsCol .nb-ia-ds{display:grid;grid-auto-flow:column;grid-auto-columns:172px;gap:10px;overflow-x:auto;margin:0 0 14px;padding:2px 2px 6px;scroll-snap-type:x proximity;scroll-padding-left:2px;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}\nbody:not(.nb-pc) #controlsCol .nb-ia-ds{margin-left:-20px;margin-right:-20px;padding-left:20px;padding-right:20px;scroll-padding-left:20px}\n#controlsCol .nb-ih-b.nb-ia-dc{display:flex;flex-direction:column;gap:7px;min-width:0;padding:8px;border:1.5px solid var(--nb-line2);border-radius:var(--nb-r-md);text-align:left;scroll-snap-align:start}\n#controlsCol .nb-ia-db{display:flex;width:100%;height:88px;border-radius:9px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)}\n#controlsCol .nb-ia-db i{display:block;box-shadow:inset 1px 0 0 rgba(0,0,0,.28)}\n#controlsCol .nb-ia-dc b{min-height:2.5em;font:var(--nb-w-bold) 14.5px/1.25 var(--font-body,inherit);white-space:normal;overflow-wrap:anywhere}\n#controlsCol .nb-ih-b.nb-ia-main{display:block;width:100%;min-height:52px;border-radius:var(--nb-r-md);font-size:16.5px}\n#controlsCol .nb-ia-ls{display:flex;flex-wrap:wrap;justify-content:center;column-gap:12px;margin-top:4px}\n#controlsCol .nb-ih-b.nb-ia-link{display:block;width:auto;min-height:44px;margin:0;padding:0 12px;border:0;background:none;color:var(--nb-accent);font-size:14.5px;text-decoration:underline;text-underline-offset:3px}\n#controlsCol .nb-ia-drag{margin:0 0 10px;text-align:center;font-size:13.5px;line-height:1.4;color:var(--nb-muted)}\n#controlsCol .nb-ia-who{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 8px}\n#controlsCol .nb-ia-who .nb-ih-b.nb-ia-name{min-height:24px;padding:0;font:var(--nb-w-bold) 15.5px/1.3 var(--font-body,inherit)}\n#controlsCol .nb-ia-who .nb-ia-name>span{text-decoration:none}\n#controlsCol .nb-ia-who .nb-ih-sw{display:none}\n#controlsCol .nb-ia-w{flex:0 0 auto;font-size:13.5px;font-weight:500;color:var(--nb-muted);font-variant-numeric:tabular-nums}\n#controlsCol .nb-ia-four{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0 0 10px}\n#controlsCol .nb-ih-b.nb-ia-act{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;min-height:66px;padding:4px 2px;border-radius:var(--nb-r-md);font-size:13px;line-height:1.15;touch-action:manipulation}\n#controlsCol .nb-ia-ic{flex:0 0 auto;width:22px;height:22px;fill:none;stroke:var(--nb-accent);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n#controlsCol .nb-ih-b.nb-ia-ghost{display:block;width:100%;min-height:48px;border-radius:var(--nb-r-md);font-size:15.5px}\n.nb-ia-more{margin:10px 0 0;border:1px solid var(--nb-line);border-radius:var(--nb-r-md);background:var(--nb-card);color:var(--nb-ink)}\n.nb-ia-more>summary{display:flex;justify-content:space-between;align-items:center;min-height:48px;padding:0 14px;list-style:none;font:var(--nb-w-bold) 15px/1.3 var(--font-body,inherit);cursor:pointer;-webkit-tap-highlight-color:transparent}\n.nb-ia-more>summary::-webkit-details-marker{display:none}\n.nb-ia-more>summary::after{content:\"+\";flex:0 0 auto;margin-left:8px;font-size:22px;font-weight:400;color:var(--nb-muted)}\n.nb-ia-more[open]>summary::after{content:\"\\2212\"}\n.nb-ia-more>summary:focus-visible{outline:2px solid var(--nb-accent);outline-offset:-2px;border-radius:var(--nb-r-md)}\n.nb-ia-in{padding:0 14px 14px}\n#controlsCol .nb-ia-in>.nb-ih-row:first-child{margin-top:0}\n#controlsCol .nb-ia-in .nb-ih-lb{width:78px;font-size:15px}\n#controlsCol .nb-ia-in>.width-control{margin:8px 0 0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important}\n#controlsCol .nb-ia-after :is(button,input,summary){scroll-margin-top:var(--nb-ih-smt,0px);scroll-margin-bottom:var(--nb-ih-smb,0px)}\n@media(max-width:767.98px) and (max-height:699.98px){\n  body:has(section.open #controlsCol.nb-ia-on) .v2-preview{height:21svh!important;min-height:130px!important}\n  body:has(section.open #controlsCol.nb-ia-on) .acc-panel{scroll-margin-top:calc(max(21svh,130px) + 10px)!important}\n  #controlsCol .nb-ia-h1{font-size:19px}\n  #controlsCol .nb-ia-p{margin-bottom:8px;font-size:14px;line-height:1.3}\n  #controlsCol .nb-ia-h2{margin-bottom:6px}\n  #controlsCol .nb-ia-ds{margin-bottom:9px}\n  #controlsCol .nb-ih-b.nb-ia-dc{gap:5px}\n  #controlsCol .nb-ia-db{height:52px}\n  #controlsCol.nb-ia-s4 .nb-ih-bar{height:70px}\n  #controlsCol .nb-ia-drag{margin-bottom:7px}\n  #controlsCol .nb-ih-b.nb-ia-act{min-height:60px}\n  #controlsCol .nb-ia-ls{margin-top:0}\n}\n.nb-ia-ov{padding:0!important;align-items:flex-end!important;background:rgba(16,19,26,.55)!important}\n.nb-ia-ov .v2-modal-frame{max-width:none!important;width:100%;animation:nb-up .22s ease-out}\n#addStripModalInner.nb-ia-sheet{display:flex;flex-direction:column;box-sizing:border-box;width:100%;max-width:none;height:calc(100vh - 26px);height:calc(100dvh - 26px);max-height:none;overflow:hidden;padding:0;border:0;border-radius:20px 20px 0 0;background:var(--nb-card);color:var(--nb-ink);outline:none}\n.nb-ia-ov .v2-modal-x{top:10px!important;right:12px!important;width:44px!important;height:44px!important;border-radius:50%;border:1px solid var(--nb-line2);background:var(--nb-card);color:var(--nb-ink);z-index:5}\n.nb-ia-sheet>*{flex:0 0 auto}\n#addStripModalInner.nb-ia-sheet>.nb-ia-st{margin:0;padding:18px 68px 14px 20px;font:var(--nb-w-bold) 19px/1.25 var(--font-body,inherit);color:var(--nb-ink)}\n.nb-ia-sheet button{font-family:var(--font-body,inherit);letter-spacing:normal;text-transform:none;-webkit-tap-highlight-color:transparent}\n.nb-ia-s{position:relative;margin:0 20px 10px}\n.nb-ia-sheet .nb-ia-q{box-sizing:border-box;width:100%;height:48px;margin:0;padding:0 44px 0 16px;border:1px solid var(--nb-line2);border-radius:12px;background:var(--nb-card);color:var(--nb-ink);font:400 16px var(--font-body,inherit)}\n.nb-ia-q::placeholder{color:var(--nb-muted);opacity:1}\n.nb-ia-q:focus{outline:2px solid var(--nb-accent);outline-offset:1px}\n.nb-ia-x{position:absolute;right:2px;top:2px;width:44px;height:44px;padding:0;border:0;background:none;color:var(--nb-muted);font-size:20px;cursor:pointer}\n.nb-ia-x[hidden]{display:none}\n#addStripModalInner>.nb-ia-b{flex:1 1 0;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 20px 20px}\n.nb-ia-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:0 0 18px}\n.nb-ia-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:0 0 14px}\n.nb-ia-t{position:relative;display:flex;min-width:0}\n.nb-ia-tb,.nb-ia-k{display:flex;width:100%;min-width:0;margin:0;padding:0;border:1.5px solid var(--nb-line);border-radius:var(--nb-r-md);background:var(--nb-card);color:var(--nb-ink);overflow:hidden;cursor:pointer;touch-action:manipulation}\n.nb-ia-tb{flex-direction:column;text-align:center}\n.nb-ia-k{flex-direction:row;align-items:stretch;min-height:68px;text-align:left}\n.nb-ia-im{position:relative;display:block;width:100%;aspect-ratio:1.12;overflow:hidden;background:#fff center/contain no-repeat;border-bottom:1px solid var(--nb-line)}\n.nb-ia-im img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#fff}\n.nb-ia-im.nb-ia-ph{display:grid;place-items:center;background-color:var(--nb-soft)}\n.nb-ia-ph i{display:block;width:46%;aspect-ratio:1;border-radius:50%;background:var(--nb-line2);box-shadow:inset 0 0 0 1px rgba(0,0,0,.2),inset 0 8px 14px rgba(255,255,255,.28)}\n.nb-ia-k .nb-ia-im{flex:0 0 66px;width:66px;aspect-ratio:auto;border:0;border-right:1px solid var(--nb-line)}\n.nb-ia-nm{display:grid;place-items:center;flex:1;min-width:0;min-height:42px;box-sizing:border-box;padding:5px 5px 6px;font-size:13px;line-height:1.22;font-weight:var(--nb-w-bold);overflow-wrap:anywhere}\n@media(max-width:359.98px){.nb-ia-nm.nb-snw{padding-inline:2px;letter-spacing:-.4px}}\n.nb-ia-k .nb-ia-nm{place-items:center start;padding:4px 8px;font-size:14px}\n.nb-ia-no .nb-ia-tb{background:var(--nb-soft);color:var(--nb-muted)}\n.nb-ia-no .nb-ia-im{filter:saturate(.35);opacity:.6}\n@media(hover:hover){.nb-ia-tb:hover,.nb-ia-k:hover,.nb-ia-w1:hover{border-color:var(--nb-accent)}}\n.nb-ia-tb:active,.nb-ia-k:active{border-color:var(--nb-accent);background:var(--nb-sel)}\n.nb-ia-sheet :is(.nb-ia-tb,.nb-ia-k,.nb-ia-w1,.nb-ia-bk,.nb-ia-sq,.nb-ia-go,.nb-ia-x,.nb-ia-z,a):focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}\n.nb-ia-z{position:absolute;right:4px;top:4px;width:30px;height:30px;padding:0;border:1px solid var(--nb-line2);border-radius:50%;background:var(--nb-card);color:var(--nb-ink);font-size:14px;line-height:1;pointer-events:none}\n.nb-ia-none{margin:0 0 14px;padding:14px;border-radius:12px;background:var(--nb-soft);color:var(--nb-ink2);font-size:15px;line-height:1.4}\n.nb-ia-mk{margin-top:0}\n.nb-ia-mk .nb-ia-g2{margin-bottom:0}\n.nb-ia-cta{margin:16px 0 0;text-align:center;font-size:13.5px;line-height:1.4;color:var(--nb-muted)}\n.nb-ia-cta a{color:var(--nb-accent)}\n.nb-ia-bk{display:block;min-height:44px;margin:0 0 6px -6px;padding:0 6px;border:0;background:none;color:var(--nb-accent);font-weight:var(--nb-w-bold);font-size:15px;cursor:pointer}\n.nb-ia-pk{display:flex;align-items:center;gap:12px;margin:0 0 12px}\n.nb-ia-pk .nb-ia-im{flex:0 0 72px;width:72px;height:72px;aspect-ratio:auto;box-sizing:border-box;border:1px solid var(--nb-line);border-radius:12px}\n.nb-ia-pk b{min-width:0;font-size:17px;font-weight:var(--nb-w-bold);line-height:1.25;overflow-wrap:anywhere}\n.nb-ia-hold .nb-ih-wrap{padding-top:0!important}\n.nb-ia-hold .nb-ih-pin{background:none!important}\n.nb-ia-hold .nb-ih-bar{touch-action:auto!important}\n.nb-ia-hold .nb-ih-in{cursor:default!important}\n.nb-ia-hold :is(.nb-ih-ends,.nb-ih-lay){display:none!important}\n.nb-ia-hold .nb-ih-nums{max-height:40px;overflow:hidden}\n.nb-ia-w3{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);margin:14px 0 6px}\n.nb-ia-w1{display:grid;justify-items:center;align-content:center;gap:7px;min-width:0;min-height:98px;padding:8px 4px;border:1.5px solid var(--nb-line2);border-radius:var(--nb-r-md);background:var(--nb-card);color:var(--nb-ink);font-size:16px;font-weight:var(--nb-w-bold);cursor:pointer;touch-action:manipulation}\n.nb-ia-w1 small{font-size:13px;font-weight:500;color:var(--nb-muted)}\n.nb-ia-w1[aria-pressed=true]{border-color:var(--nb-accent);background:var(--nb-sel);box-shadow:inset 0 0 0 1px var(--nb-accent)}\n.nb-ia-mi{display:flex;width:62px;height:24px;border-radius:5px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)}\n.nb-ia-sheet .nb-ih-row{display:flex;align-items:center;gap:8px;margin-top:6px}\n.nb-ia-sq{width:46px;height:46px;padding:0;border:1px solid var(--nb-line2);border-radius:12px;background:var(--nb-card);color:var(--nb-ink);font-size:20px;font-weight:var(--nb-w-bold);cursor:pointer;touch-action:manipulation}\n.nb-ia-sq[aria-disabled=true]{opacity:.45;cursor:default}\n.nb-ia-sheet .nb-ia-v{box-sizing:border-box;width:64px;height:46px;margin:0;padding:0 4px;border:1px solid var(--nb-line2);border-radius:12px;background:var(--nb-card);color:var(--nb-ink);text-align:center;font:var(--nb-w-bold) 16px var(--font-body,inherit)}\n.nb-ia-v:focus{outline:2px solid var(--nb-accent);outline-offset:1px}\n.nb-ia-u{color:var(--nb-muted);font-size:14px}\n.nb-ia-sheet .nb-ia-r{display:block;width:100%;height:40px;margin:4px 0 0;padding:0;background:none;-webkit-appearance:none;appearance:none;touch-action:pan-y}\n.nb-ia-r::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--nb-accent) var(--p,0%),var(--nb-line2) var(--p,0%))}\n.nb-ia-r::-moz-range-track{height:8px;border-radius:4px;background:var(--nb-line2)}\n.nb-ia-r::-moz-range-progress{height:8px;border-radius:4px;background:var(--nb-accent)}\n.nb-ia-r::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-9px;border-radius:50%;border:2px solid var(--nb-card);background:var(--nb-accent);box-shadow:var(--nb-shadow)}\n.nb-ia-r::-moz-range-thumb{width:24px;height:24px;border-radius:50%;border:2px solid var(--nb-card);background:var(--nb-accent)}\n.nb-ia-en{display:flex;justify-content:space-between;font-size:13px;color:var(--nb-muted);font-variant-numeric:tabular-nums}\n.nb-ia-gap{margin:6px 0 0;font-size:13px;line-height:1.4;color:var(--nb-muted)}\n.nb-ia-nt{margin:6px 0 0;font-size:13px;line-height:1.4;color:var(--nb-warn)}\n.nb-ia-nt:empty{display:none}\n.nb-ia-ft{padding:10px 20px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--nb-line)}\n.nb-ia-go{display:block;width:100%;min-height:52px;padding:8px 16px;border:1px solid var(--nb-accent);border-radius:var(--nb-r-md);background:var(--nb-accent);color:var(--nb-on-accent);font-size:16.5px;font-weight:var(--nb-w-bold);cursor:pointer;touch-action:manipulation}\n.nb-ia-toast{position:absolute;left:14px;right:14px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:6;padding:11px 14px;border-radius:12px;background:var(--nb-ink);color:var(--nb-card);font-size:14px;line-height:1.4;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.35)}\n@media(max-height:699.98px){\n  #addStripModalInner.nb-ia-sheet>.nb-ia-st{padding-top:14px;padding-bottom:10px}\n  .nb-ia-ov .v2-modal-x{top:6px!important}\n  .nb-ia-pk .nb-ia-im{flex-basis:56px;width:56px;height:56px}\n  .nb-ia-w1{min-height:84px;gap:5px}\n  .nb-ia-hold .nb-ih-bar{height:58px!important}\n}\n@media(max-width:374px){\n  #addStripModalInner>.nb-ia-b,.nb-ia-ft{padding-left:16px;padding-right:16px}\n  .nb-ia-s{margin-left:16px;margin-right:16px}\n  #addStripModalInner.nb-ia-sheet>.nb-ia-st{padding-left:16px}\n  .nb-ia-k .nb-ia-nm{padding:4px 6px;font-size:13px}\n  #controlsCol .nb-ia-four{gap:6px}\n  #controlsCol .nb-ih-b.nb-ia-act{font-size:12.5px}\n}\n@media(min-width:900px){\n  .nb-ia-ov{align-items:center!important}\n  .nb-ia-ov .v2-modal-frame{width:min(940px,calc(100% - 64px))}\n  #addStripModalInner.nb-ia-sheet{height:calc(100vh - 64px);border-radius:18px}\n  .nb-ia-g3:not(.nb-ia-w3){grid-template-columns:repeat(5,minmax(0,1fr))}\n  .nb-ia-g3.nb-ia-pop{grid-template-columns:repeat(6,minmax(0,1fr))}\n  .nb-ia-g2{grid-template-columns:repeat(4,minmax(0,1fr))}\n}\n@media(prefers-reduced-motion:reduce){.nb-ia-ov .v2-modal-frame{animation:none}}\nhtml #acc-body-summary.nb-s7{container:nbs7/inline-size}\nhtml #acc-body-summary.nb-s7 :is(.nb-s7-hid,.nb-s7-hold,.nb-s7-off):not(#nbS7none):not(#nbS7none2){display:none !important}\nhtml #acc-body-summary.nb-s7 [hidden]:not(#nbS7none):not(#nbS7none2){display:none !important}\nbody.nb-pc #acc-body-summary.nb-s7>*{max-width:1040px}\nhtml #acc-body-summary.nb-s7>.nb-s7-sub{margin-top:-10px;font-size:14.5px;color:var(--nb-ink2)}\n.nb-s7-strip:empty,.nb-s7r-pill:empty,.nb-s7-slot:empty,.nb-s7e-slot:empty,.nb-s7f-signup:empty{display:none}\n.nb-s7-cols,.nb-s7-colL,.nb-s7-colR{display:grid;gap:14px;min-width:0;align-content:start}\n.nb-s7-colL>*,.nb-s7-colR>*{margin:0;min-width:0}\n@container nbs7 (min-width:640px){.nb-s7-cols{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:start}}\n.nb-s7d-lbl{margin:0 0 -8px;font-family:inherit;font-size:12px;line-height:1.3;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--nb-muted)}\n.nb-s7d{border:1px solid var(--nb-line);border-radius:var(--nb-r-md);background:var(--nb-card);overflow:hidden}\n.nb-s7d-row{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:48px;padding:3px 4px 3px 14px;border-top:1px solid var(--nb-line)}\n.nb-s7d-row:first-child{border-top:0}\n.nb-s7d-tx{min-width:0}\n.nb-s7d-k{display:block;font-size:12px;line-height:1.3;color:var(--nb-muted)}\n.nb-s7d-v{display:block;font-size:15px;line-height:1.3;font-weight:600;color:var(--nb-ink);overflow-wrap:anywhere}\n.nb-s7d-v.nb-s7d-unk{color:var(--nb-warn)}\nhtml #acc-body-summary.nb-s7 .nb-s7d-edit{flex:none;min-width:60px;min-height:44px;margin:0;padding:0 8px;border:0;border-radius:10px;background:none;color:var(--nb-accent);font-family:inherit;font-size:14px;font-weight:600;cursor:pointer}\nhtml #acc-body-summary.nb-s7 details.nb-all{margin-top:-6px}\nhtml #acc-body-summary.nb-s7 #quoteBudgetBox>:not(#shopPayNote):not(#nbS7none){display:none !important}\nhtml #acc-body-summary.nb-s7 #quoteBudgetBox #shopPayNote{margin-top:0 !important}\n.nb-s7r .nb-range-main{display:none !important}\n.nb-s7r .nb-range:not(:has(.nb-groups)){display:none !important}\n.nb-sg-wait :is(.nb-s7r-r,.nb-s7r-keep,.nb-s7r-eng,.nb-range-v,.nb-sr-b){display:none !important}\n.nb-s7r-r{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px}\n.nb-s7r-r[hidden]{display:none}\n.nb-s7r-k{flex:0 0 100%;font-size:13px;font-weight:600;letter-spacing:.02em;color:var(--nb-muted)}\n.nb-s7r-v{font-size:24px;line-height:1.2;font-weight:600;letter-spacing:-.01em;color:var(--nb-ink);font-variant-numeric:tabular-nums}\n.nb-s7r-was{font-size:15px;font-weight:500;color:var(--nb-muted);white-space:nowrap}\n.nb-s7r-pill{justify-self:start}\nhtml #acc-body-summary.nb-s7 :is(.nb-s7r-keep,.nb-s7r-eng,.nb-s7r-valid){margin:0;font-size:13px;line-height:1.4;color:var(--nb-ink2)}\n.nb-s7r-r.nb-s7r-wait .nb-s7r-v{display:inline-block;min-height:1.2em}\n.nb-s7r-r .nb-rd-spin{align-self:center}\n.nb-s7x-btns{display:flex !important;flex-wrap:wrap}\nhtml #acc-body-summary.nb-s7 .nb-s7x-btns .nb-s7-btn{flex:1 1 150px;white-space:nowrap;padding:0 12px}\nhtml #acc-body-summary.nb-s7 .email-form>.nb-s7f-signup+label.nb-s7f-tick{margin-top:12px !important}\n.nb-s7z,.nb-s7n{display:grid;gap:10px;padding:14px;border:1px solid var(--nb-line);border-radius:var(--nb-r-md);background:var(--nb-card)}\nhtml #acc-body-summary.nb-s7 :is(.nb-s7z-h,.nb-s7n-h){margin:0;font-family:inherit;font-size:16px;line-height:1.3;font-weight:600;color:var(--nb-ink)}\nhtml #acc-body-summary.nb-s7 :is(.nb-s7z-tick,.nb-s7f-tick){display:flex;align-items:flex-start;gap:10px;min-height:44px;margin:0;padding:8px 0;font-size:14.5px;line-height:1.4;font-weight:600;letter-spacing:0;text-transform:none;color:var(--nb-ink);cursor:pointer}\nhtml #acc-body-summary.nb-s7 :is(.nb-s7z-tick,.nb-s7f-tick) input{width:22px;height:22px;min-height:0;margin:1px 0 0;padding:0;flex:none;accent-color:var(--nb-accent)}\n.nb-s7z-t{display:block}\n.nb-s7z-help{display:block;margin-top:2px;font-size:12.5px;font-weight:400;color:var(--nb-muted)}\nhtml #acc-body-summary.nb-s7 .nb-s7f-row input[type=date]{width:100%;min-height:48px;margin:0;padding:10px 12px;border:1.5px solid var(--nb-line2);border-radius:12px;background-color:var(--nb-card);color:var(--nb-ink);font-family:inherit;font-size:16px;box-shadow:none;box-sizing:border-box}\nhtml #acc-body-summary.nb-s7 .nb-s7f-row select{appearance:auto}\nhtml #acc-body-summary.nb-s7 .nb-s7f-row :is(input,select):focus,html #acc-body-summary.nb-s7 :is(.nb-s7f-send,.nb-s7f-typo,.nb-s7d-edit,.nb-s7-btn):focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}\nhtml #acc-body-summary.nb-s7 .nb-s7f-ok :is(input[type=text],input[type=email]){padding-right:40px;background:var(--nb-card) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 22'%3E%3Ccircle cx='11' cy='11' r='11' fill='%233d7d55'/%3E%3Cpath d='M6.5 11.5l3 3 6-6' fill='none' stroke='%23fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") no-repeat right 10px center/22px}\nhtml #acc-body-summary.nb-s7 .nb-s7f-bad :is(input,select){border-color:var(--nb-err);box-shadow:0 0 0 1px var(--nb-err)}\n.nb-s7f-err{color:var(--nb-err);font-size:13px;font-weight:600}\n.nb-s7f-err[hidden],.nb-s7f-typo[hidden]{display:none}\n.nb-s7f-help{font-size:12.5px;color:var(--nb-muted)}\nhtml #acc-body-summary.nb-s7 .nb-s7f-typo{justify-self:start;min-height:44px;margin:2px 0 0;padding:8px 12px;border:1.5px solid var(--nb-accent);border-radius:12px;background:var(--nb-sel);color:var(--nb-accent);font-family:inherit;font-size:14px;font-weight:600;text-align:left;overflow-wrap:anywhere;cursor:pointer}\nhtml #acc-body-summary.nb-s7 .nb-s7f-send{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:54px;margin:0;padding:12px;border:0;border-radius:14px;background:var(--nb-accent);color:var(--nb-on-accent);font-family:inherit;font-size:17px;font-weight:600;cursor:pointer;opacity:1}\nhtml #acc-body-summary.nb-s7 .nb-s7f-send.nb-s7f-busy{cursor:progress}\nhtml #acc-body-summary.nb-s7 .nb-s7f-send.nb-s7f-busy::before{content:\"\";width:16px;height:16px;border-radius:50%;border:2px solid rgba(255,255,255,.45);border-top-color:#fff;animation:nb-s7-spin .9s linear infinite}\n@keyframes nb-s7-spin{to{transform:rotate(360deg)}}\n@media (prefers-reduced-motion:reduce){html #acc-body-summary.nb-s7 .nb-s7f-send.nb-s7f-busy::before{animation-duration:2.4s}}\n.nb-s7k{padding:10px 12px;border:1px solid currentColor;border-radius:12px;background:var(--nb-err-bg);color:var(--nb-err);font-size:14px;font-weight:600}\n.nb-s7k[hidden],.nb-s7f-status[hidden]{display:none}\n.nb-s7f-status{font-size:13.5px;line-height:1.4;font-weight:600;color:var(--nb-err)}\nhtml #acc-body-summary.nb-s7 .nb-next::before{content:\"\\1F512\";margin-right:6px;font-size:12px}\n.nb-s7n-ol{margin:0;padding:0;list-style:none;text-align:left}\n.nb-s7n-ol li{position:relative;display:grid;grid-template-columns:32px 1fr;gap:10px;padding:8px 0}\n.nb-s7n-ol li::before{content:\"\";position:absolute;left:15px;top:38px;bottom:-6px;width:2px;background:var(--nb-line)}\n.nb-s7n-ol li:last-child::before{display:none}\n.nb-s7n-dot{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--nb-soft2);color:var(--nb-ink2);font-size:14px;font-weight:600;font-style:normal}\n.nb-s7n-ol b{display:block;font-size:15px;font-weight:600;color:var(--nb-ink)}\n.nb-s7n-ol span{display:block;font-size:13.5px;color:var(--nb-muted)}\n.nb-s7x .nb-s7n-ol li:first-child .nb-s7n-dot{background:var(--nb-ok-strong);color:#fff}\n.nb-s7-share{display:flex;justify-content:center}\nhtml #acc-body-summary.nb-s7 .nb-s7-btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;margin:0;padding:0 16px;border:1.5px solid var(--nb-line2);border-radius:12px;background:var(--nb-card);color:var(--nb-ink);font-family:inherit;font-size:14px;font-weight:600;text-align:center;cursor:pointer}\nhtml #acc-body-summary.nb-s7 .email-form.nb-s7-sent>:not(.nb-s7x){display:none !important}\nhtml #acc-body-summary.nb-s7 .email-form.nb-s7-sent{border-color:var(--nb-ok-strong)}\n.nb-s7x{display:grid;justify-items:center;gap:14px;padding:8px 0;text-align:center}\n.nb-s7x[hidden]{display:none}\n.nb-s7x-live{display:grid;justify-items:center;gap:8px}\nhtml #acc-body-summary.nb-s7 .nb-s7x-h{margin:0;font-family:inherit;font-size:24px;line-height:1.25;font-weight:600;color:var(--nb-ink);outline:none}\nhtml #acc-body-summary.nb-s7 .nb-s7x-p{margin:0;max-width:40ch;font-size:15px;color:var(--nb-ink2);overflow-wrap:anywhere}\nhtml #acc-body-summary.nb-s7 .nb-s7x-warn{color:var(--nb-warn)}\n.nb-s7x .nb-s7n-ol,.nb-s7x>.nb-s7-slot{width:100%;max-width:460px}\n.nb-s7x-btns{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;width:100%;max-width:460px}\n:is(body.nb-pc,body.nb-easy).nb-rd-sum #nbStepBar #nbRdQuote.nb-s7-bq:not(.nb-rd-done)::after{content:none}\n@media (max-width:899.98px){\n  html #acc-body-summary.nb-s7{gap:10px}\n  html #acc-body-summary.nb-s7>.nb-s7-sub{margin-top:-7px}\n  .nb-s7-colL,.nb-s7-colR{gap:10px}\n  .nb-s7d-row{min-height:44px;padding-top:1px;padding-bottom:1px}\n  html #acc-body-summary.nb-s7 details.nb-all{margin-top:-3px}\n  html #acc-body-summary.nb-s7 details.nb-all>summary{min-height:46px}\n  html #acc-body-summary.nb-s7 [data-nbs7=\"sale-strip\"] .nb-s7s-strip{padding:6px 8px;font-size:12.5px;line-height:1.3;border-radius:10px}\n  html #acc-body-summary.nb-s7 .nb-s7r.nb-rd-hero{gap:8px;padding:10px 12px}\n}\n@media (max-width:899.98px){\n  body.nb-s7-sum .v2-preview{position:relative !important;top:auto !important;height:92px !important;min-height:0 !important;max-height:none !important;padding:4px 10px !important;box-shadow:none !important}\n  body.nb-s7-sum .v2-preview #ringPreview{height:100% !important;min-height:0 !important}\n  body.nb-s7-sum .v2-preview #ringPreview canvas{height:100% !important;width:auto !important;max-height:100% !important}\n  body.nb-s7-sum .v2-preview :is(.stage-label,#dragCaption,#crossSectionHost){display:none !important}\n  body.nb-s7-sum.nb-s7-kb .v2-preview{height:0 !important;padding:0 !important;visibility:hidden}\n  body.nb-s7-sum.nb-s7-kb .v2-header{visibility:hidden}\n  body.nb-s7-sum .v2-preview .nb-sb-view .nb-sb-photos{grid-template-columns:repeat(3,auto);justify-content:center;height:100%}\n  body.nb-s7-sum .v2-preview .nb-sb-view .nb-sb-photo{width:auto;height:100%;max-height:84px}\n}\n@media (min-width:768px) and (max-width:899.98px){\n  body.nb-pc.nb-s7-sum{--nb-ring-h:92px}\n  body.nb-pc.nb-s7-sum .nb-pc-steps{top:0}\n  html:has(body.nb-pc.nb-s7-sum){scroll-padding-top:140px}\n}\n@media (min-width:768px) and (max-width:899.98px) and (max-height:479.98px){\n  body.nb-pc.nb-s7-sum .nb-pc-steps{position:relative !important;top:auto !important}\n  html:has(body.nb-pc.nb-s7-sum){scroll-padding-top:12px}\n}\n@media (min-width:900px){\n  body.nb-pc.nb-s7-sum .studio-controls{margin-left:calc(-1 * var(--nb-s7-ov,0px));position:relative;z-index:60;box-shadow:-12px 0 28px rgba(0,0,0,.22)}\n  body.nb-pc.nb-s7-sum .v2-preview :is(#ringPreview,#nbSbView){transform:translateX(calc(var(--nb-s7-ov,0px) / -2)) scale(var(--nb-s7-sc,1))}\n  body.nb-pc.nb-s7-sum .v2-preview :is(.stage-label,#dragCaption,#crossSectionHost){display:none !important}\n  body.nb-pc.nb-s7-sum .v2-header{width:var(--nb-s7-pw,55%) !important}\n  body.nb-pc.nb-s7-sum .v2-header .studio-brand-copy{display:none}\n  body.nb-pc.nb-s7-sum.nb-rd-sent .v2-preview>.nb-rd-sentpill{right:calc(var(--nb-s7-ov,0px) + 10px)}\n}\nbody.nb-s7-sum:not(.nb-pc) .studio-controls>.acc-stack{padding-bottom:12px}\nhtml #acc-body-summary.nb-s7 .nb-s7m-fold{border:1px solid var(--nb-line);border-radius:var(--nb-r-lg);background:var(--nb-card)}\n.nb-s7m-sum{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:52px;padding:6px 14px;list-style:none;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.nb-s7m-sum::-webkit-details-marker{display:none}\n.nb-s7m-sum::after{content:\"+\";flex:none;font-size:22px;line-height:1;color:var(--nb-muted)}\n.nb-s7m-fold[open]>.nb-s7m-sum::after{content:\"\\2212\"}\n.nb-s7m-sum:focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px;border-radius:12px}\n.nb-s7m-t{display:block;font-size:15px;line-height:1.35;font-weight:600;color:var(--nb-ink)}\n.nb-s7m-h{display:block;font-size:13px;line-height:1.4;font-weight:400;color:var(--nb-muted)}\n.nb-s7m-in{display:grid;gap:12px;padding:4px 14px 14px}\nhtml #acc-body-summary.nb-s7 .nb-s7m-in>*{margin:0;min-width:0}\nhtml #acc-body-summary.nb-s7 details.nb-details.nb-s7m-note{border:0;border-radius:0;background:none}\nhtml #acc-body-summary.nb-s7 details.nb-details.nb-s7m-note>summary{display:none}\nhtml #acc-body-summary.nb-s7 details.nb-details.nb-s7m-note>.nb-inner{padding:0}\nhtml #acc-body-summary.nb-s7m-on .nb-s7r{position:relative}\nhtml #acc-body-summary.nb-s7m-on .nb-s7r:has(>.nb-s7m-edit:not([hidden]))>.nb-rd-name{padding-right:56px}\nhtml #acc-body-summary.nb-s7 .nb-s7m-edit{position:absolute;top:0;right:0;min-width:60px;min-height:44px;margin:0;padding:0 12px;border:0;border-radius:10px;background:none;color:var(--nb-accent);font-family:inherit;font-size:14px;font-weight:600;cursor:pointer}\nhtml #acc-body-summary.nb-s7 .nb-s7m-edit:focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}\n@media (max-width:899.98px) and (max-height:699.98px){\n  body.nb-s7-sum.nb-s7m-page:not(.nb-s7-kb) .v2-preview{height:56px !important}\n  body.nb-s7-sum.nb-s7m-page .v2-preview .nb-sb-view .nb-sb-photo{max-height:48px}\n  body.nb-pc.nb-s7-sum.nb-s7m-page{--nb-ring-h:56px}\n}\n@media (max-width:767.98px){\n  html body:not(.nb-pc) #acc-body-summary.nb-s7.nb-s7m-on>:is(.panel-title,.nb-s7-sub){position:absolute;width:1px;height:1px;min-height:0;margin:0;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n}\n#nbPsoAsk{position:fixed;inset:0;z-index:100001;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(5,7,12,.62)}\n#nbPsoAsk .nb-pso-box{width:min(380px,100%);border-radius:16px;padding:22px 22px 18px;background:#fff;color:#14161f;box-shadow:0 18px 50px rgba(0,0,0,.4);border:1px solid var(--border,rgba(0,0,0,.12))}\n#nbPsoAsk h3{margin:0 0 8px;font:600 1.1rem/1.3 var(--font-body);color:inherit}\n#nbPsoAsk p{margin:0 0 18px;font-size:.92rem;line-height:1.45;color:#4b5165}\n#nbPsoAsk .nb-pso-row{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}\n#nbPsoAsk button{min-height:44px;padding:0 16px;border-radius:12px;font:600 .9rem/1 var(--font-body);cursor:pointer;border:1px solid var(--accent,#5b6cff);background:var(--accent,#5b6cff);color:#fff}\n#nbPsoAsk button:disabled{opacity:.6;cursor:default}\n.nb-wp .profile-card.nb-bvc-card:not([data-nb-sub])::after{content:attr(data-nb-bvc)}\r\n.nb-wp .nb-warn[hidden]{display:none}\r\n.nb-hv-i{flex:none;width:0;height:0;border:solid transparent;border-width:6px 0 6px 9px;border-left-color:currentColor}\r\n#nbStepList .nb-hv-item{display:flex;align-items:center;gap:12px;min-height:52px;position:sticky;bottom:-8px;z-index:1;flex:none;margin:4px -8px -8px;padding:6px 22px;border:0;border-top:1px solid var(--border,#d8dbe6);border-radius:0;background:inherit;color:inherit;font-size:14px;font-weight:600;text-align:left}\r\n#nbStepList .nb-hv-item>i{color:var(--gold,#5b63ff)}\r\n.nb-hv-link{pointer-events:auto;position:absolute;z-index:5;display:inline-flex;align-items:center;gap:7px;padding:0 8px;border:0;border-radius:10px;background:none;color:#d7dced;font:600 13px/1 var(--font-body);letter-spacing:.01em;white-space:nowrap;cursor:pointer}\r\n.nb-hv-link:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}\r\n.nb-hv-link:focus-visible{outline:2px solid #fff;outline-offset:-2px}\r\n.nb-hv-link[hidden]{display:none}\r\n@media(max-width:767.98px){.nb-hv-link{display:none}}\r\n.nb-hv-ph{display:none}\r\n@media(max-width:767.98px){.nb-hv-ph{position:absolute;right:8px;z-index:5;display:inline-flex;align-items:center;gap:7px;height:44px;margin:0;padding:0 10px;border:0;border-radius:10px;background:none;color:#d7dced;font:600 13px/1 var(--font-body);letter-spacing:.01em;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}.nb-hv-ph:focus-visible{outline:2px solid #fff;outline-offset:-2px}}\r\n@media (max-width:559.98px),(max-width:767.98px) and (orientation:portrait),(max-width:767.98px) and (min-height:500.02px),(max-width:767.98px) and (pointer:fine){.nb-hv-ph{top:0!important;padding:0 10px 28px}}\n#nbHvS{animation:nb-hv-in .22s ease-out}\r\n@keyframes nb-hv-in{from{opacity:0}}\r\n@media(prefers-reduced-motion:reduce){#nbHvS{animation:none}}\r\n.nb-hv-sb{position:relative;box-sizing:border-box;width:min(620px,100%);max-height:100%;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;padding:30px 32px 32px;border-radius:22px;background:var(--nb-card,#fff);color:var(--nb-ink,#151823);box-shadow:0 20px 60px rgba(0,0,0,.5);outline:0}\r\n.nb-hv-sb h2{margin:4px 40px 22px 2px;font:600 28px/1.25 var(--font-body);letter-spacing:0;color:inherit}\r\n.nb-hv-sb .nb-hv-x{position:absolute;right:14px;top:12px;width:44px;height:44px;padding:0;border:0;border-radius:10px;background:none;color:inherit;font:400 20px/1 var(--font-body);cursor:pointer}\r\n.nb-hv-cs{display:grid;grid-template-columns:1fr 1fr;gap:14px}\r\n.nb-hv-c{display:flex;flex-direction:column;align-items:center;gap:14px;min-width:0;box-sizing:border-box;margin:0;padding:22px 20px;border:2px solid var(--nb-accent,#4a59dc);border-radius:16px;background:none;color:inherit;text-align:center;font:400 15px/1.35 var(--font-body);cursor:pointer;-webkit-tap-highlight-color:transparent}\r\n.nb-hv-c1{background:var(--nb-accent,#4a59dc);color:var(--nb-on-accent,#fff)}\r\n.nb-hv-c b{display:block;font-weight:600;font-size:21px;line-height:1.25}\r\n.nb-hv-c small{display:block;margin-top:4px;font-size:inherit}\r\n.nb-hv-c2 small{color:var(--nb-muted,#566074)}\r\n.nb-hv-ring{flex:none;width:78px;height:78px}\r\n.nb-hv-ring svg{display:block;width:100%;height:100%}\r\n.nb-hv-c .nb-hv-p{width:104px;height:78px}\r\n.nb-hv-c .nb-hv-p::after{left:45px;top:29px}\r\n.nb-hv-sb button:focus-visible{outline:3px solid var(--nb-ink,#151823);outline-offset:2px}\r\n@media(hover:hover){.nb-hv-c:hover{box-shadow:0 0 0 4px var(--nb-sel,#edf0ff)}}\r\n@media(min-width:768px) and (max-height:429.98px){.nb-hv-sb{padding:18px 24px 22px}.nb-hv-sb h2{margin-bottom:14px;font-size:24px}.nb-hv-c{padding:14px 16px;gap:10px}}\r\n#nbHv,#nbHvS{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;background:rgba(8,10,16,.62);touch-action:none;overscroll-behavior:contain;font-family:var(--font-body)}\r\n.nb-hv-box{width:min(520px,100%);max-height:100%;box-sizing:border-box;display:flex;flex-direction:column;border-radius:20px;background:var(--nb-card,#fff);color:var(--nb-ink,#151823);box-shadow:0 18px 50px rgba(0,0,0,.4);overflow:hidden;outline:0}\r\n.nb-hv-h{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 14px 4px 22px}\r\n.nb-hv-h h2{margin:0;font:600 21px/1.25 var(--font-body);letter-spacing:0;color:inherit}\r\n.nb-hv-h button{flex:none;min-width:44px;height:44px;padding:0;border:0;border-radius:10px;background:none;color:inherit;font:400 20px/1 var(--font-body);cursor:pointer;-webkit-tap-highlight-color:transparent}\r\n.nb-hv-h .nb-hv-back{padding:0 12px;font-size:16px;font-weight:600}\r\n.nb-hv-l{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 22px 22px;display:grid;gap:9px}\r\n.nb-hv-scr .nb-hv-l{touch-action:pan-y}\r\n.nb-hv-r{display:flex;align-items:center;gap:13px;width:100%;box-sizing:border-box;margin:0;padding:9px;border:1px solid var(--nb-line,#d3d8e3);border-radius:14px;background:none;color:inherit;text-align:left;font:400 13.5px/1.4 var(--font-body);cursor:pointer;-webkit-tap-highlight-color:transparent}\r\n@media(hover:hover){.nb-hv-r:hover{border-color:var(--nb-accent,#4a59dc);background:var(--nb-sel,#edf0ff)}}\r\n.nb-hv-p{position:relative;flex:none;width:92px;height:69px;border-radius:9px;background:#24292e center/cover}\r\n.nb-hv-p::after{content:\"\";position:absolute;left:39px;top:25px;border:solid transparent;border-width:10px 0 10px 15px;border-left-color:#fff;filter:drop-shadow(0 1px 3px #000)}\r\n.nb-hv-r b{display:block;font-weight:600;font-size:15.5px;line-height:1.25}\r\n.nb-hv-r small{font-size:inherit;color:var(--nb-muted,#566074)}\r\n#nbHv :is(.nb-hv-h button,.nb-hv-r,.nb-hv-no button):focus-visible{outline:2px solid var(--nb-accent,#4a59dc);outline-offset:-2px}\r\n#nbHv{--nb-hv-s:56px;--nb-hv-h:100vh}\r\n@supports(height:100dvh){#nbHv{--nb-hv-h:100dvh}}\r\n@media(max-height:369.98px){#nbHv{--nb-hv-s:0px}}\r\n.nb-hv-play .nb-hv-box{--nb-hv-w:min(1100px,100vw - 24px,(var(--nb-hv-h) - 84px - var(--nb-hv-s))*16/9);width:var(--nb-hv-w);background:#0d1016;color:#fff}\r\n.nb-hv-play .nb-hv-h{padding:8px 8px 8px 6px}\r\n.nb-hv-play :is(.nb-hv-h button,.nb-hv-no button):focus-visible{outline-color:#fff!important}\r\n.nb-hv-v{flex:none;height:calc(var(--nb-hv-w)*9/16 + var(--nb-hv-s));min-height:0;display:flex;container-type:size;background:#000}\r\n.nb-hv-v video{--w:min(100cqw,(100cqh - var(--nb-hv-s))*var(--nb-hv-r,1.77778));margin:auto;width:100%;height:100%;width:var(--w);height:calc(var(--w)/var(--nb-hv-r,1.77778) + var(--nb-hv-s));object-fit:contain;object-position:50% 0;background:#000;outline:0}\r\n.nb-hv-v video:fullscreen{object-position:50% 50%}\r\n.nb-hv-no{margin:auto;padding:20px;text-align:center;font:400 16px/1.45 var(--font-body)}\r\n.nb-hv-no p{margin:0 0 14px}\r\n.nb-hv-no button{min-height:48px;padding:0 22px;border:0;border-radius:12px;background:#4a58dc;color:#fff;font:600 16px/1 var(--font-body);cursor:pointer}\r\n#nbHv [hidden]{display:none}\r\n@media(max-width:767.98px){\r\n  #nbHvS{padding:18px}\r\n  .nb-hv-sb{padding:20px 18px}\r\n  .nb-hv-sb h2{margin:4px 40px 16px 2px;font-size:23px}\r\n  .nb-hv-sb .nb-hv-x{right:10px;top:10px}\r\n  .nb-hv-cs{grid-template-columns:1fr}\r\n  .nb-hv-c{flex-direction:row;padding:16px;text-align:left}\r\n  .nb-hv-ring{width:54px;height:54px}\r\n  .nb-hv-c .nb-hv-p{width:74px;height:56px}\r\n  .nb-hv-c .nb-hv-p::after{left:30px;top:18px}\r\n  #nbHv{align-items:flex-end;padding:24px 0 0}\r\n  .nb-hv-box{width:100%;border-radius:22px 22px 0 0}\r\n  .nb-hv-h{padding:10px 8px 2px 16px}\r\n  .nb-hv-l{padding:4px 16px calc(18px + env(safe-area-inset-bottom,0px))}\r\n  #nbHv.nb-hv-play{padding:0}\r\n  .nb-hv-play .nb-hv-box{width:100%;height:100%;border-radius:0}\r\n  .nb-hv-play .nb-hv-h{padding:4px 6px}\r\n  #nbHv{--nb-hv-s:60px}\r\n  .nb-hv-v{flex:1 1 0;height:auto;padding-bottom:env(safe-area-inset-bottom,0px)}\r\n}\r\n@media(max-width:767.98px) and (max-height:341.98px){#nbHv{--nb-hv-s:0px}}\r\n#controlsCol>.nb-ih-msg.nb-cw-on{display:flex;flex-wrap:wrap;align-items:center;gap:0 8px;color:var(--nb-ink2)}\n#controlsCol>.nb-cw-on .nb-ih-mt{flex:0 1 auto;max-width:calc(100% - 66px)}\n#controlsCol>.nb-cw-on .nb-ihn-note{flex:1 0 100%;max-width:none}\n#controlsCol .nb-ih-b.nb-cw-undo{flex:0 0 auto;min-height:44px;margin:-6px -6px -6px 0;padding:0 10px;border:0;background:none;color:var(--nb-accent);font-size:15px;text-decoration:underline;text-underline-offset:3px}\n#nbNewAsk.nb-cw h3{margin:0 0 18px}\n#nbStepList{overscroll-behavior:contain}\n.acc-body-inner>.nb-cw-next{box-sizing:border-box;margin:0 0 12px;padding:7px 12px;border-radius:var(--nb-r-sm);font:var(--nb-w-bold) 15px/22px var(--font-body,inherit);background:var(--nb-soft);color:var(--nb-ink2)}\n.nb-sr-w{position:relative;height:0}\n.nb-sr-b{position:absolute;top:-2px;right:0;display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:baseline;gap:0 8px;width:max-content;max-width:100%;text-align:right}\n.nb-sr-k{font-size:13px;font-weight:600;letter-spacing:.02em;color:var(--nb-muted)}\n.nb-sr-b::before{content:\"\";order:1;flex:0 0 100%;height:0}\n.nb-sr-v{order:2;min-height:1.2em;font-size:24px;line-height:1.2;font-weight:600;letter-spacing:-.01em;color:var(--nb-ink);font-variant-numeric:tabular-nums;white-space:nowrap}\n.nb-sr-was{font-size:15px;font-weight:500;color:var(--nb-muted);white-space:nowrap}\n.nb-sr-was:empty{display:none}\n.nb-sr-b .nb-rd-spin{order:2;align-self:center;margin-right:0}\n.nb-sr-b:not([aria-busy=true]) .nb-rd-spin{display:none}\n.nb-sr-long>.nb-rs-cap{min-height:46px}\n#acc-body-size .nb-sr-n{margin:0;font-size:14px;line-height:1.3;font-weight:600;color:var(--nb-ink)}\n.nb-sr-ni>:is(.nb-rs-sub,.nb-rs-ring){display:none!important}\n@media (max-width:899.98px){html:not(.v2-modal-lock) :is(body.nb-pc,body.nb-easy) .rule-toast.v2-hold{top:calc(12px + env(safe-area-inset-top,0px));bottom:auto;width:max-content;max-width:min(440px,calc(100vw - 24px));box-sizing:border-box}}\n@media (min-width:900px){\n  body.nb-pc:not(:has(:is(.modal-overlay,.swatch-lightbox).open)) .rule-toast.v2-hold{top:12px;left:max(210px,27.5vw);width:max-content;max-width:min(440px,calc(2*max(210px,27.5vw) - 24px));box-sizing:border-box}\n  body.nb-pc.nb-s7-sum:not(:has(:is(.modal-overlay,.swatch-lightbox).open)) .rule-toast.v2-hold{left:calc(clamp(300px,30vw,480px)/2);max-width:calc(clamp(300px,30vw,480px) - 24px)}\n}\n@media (orientation:landscape) and (max-height:500px) and (min-width:560px) and (pointer:coarse){\n  html:not(.v2-modal-lock) :is(body.nb-pc,body.nb-easy):not(#nb-ls):not(:has(:is(.modal-overlay,.swatch-lightbox).open)) .rule-toast.v2-hold{top:12px;bottom:auto;width:max-content;box-sizing:border-box;left:calc((var(--nb-ls-w) + var(--nb-ls-l))/2);max-width:calc(var(--nb-ls-w) - var(--nb-ls-l) - 16px);max-height:calc(100dvh - 24px);overflow-y:auto}\n}\n.v2-preview>.nb-o6-turn{position:absolute;left:62px;right:78px;bottom:14px;z-index:4;margin:0;text-align:center;font:600 13px/1.3 var(--font-body);color:#fff;text-shadow:0 1px 3px #000,0 0 8px #000;pointer-events:none;opacity:0;transition:opacity .3s}\n.v2-preview>.nb-o6-turn.nb-o6-on{opacity:1}\n@media(min-width:900px){.v2-preview #dragCaption{max-width:calc(100% - 282px)}.reset-image-btn{flex:none}}\n.nb-rs-rb,[data-nbih=\"w+\"],[data-nbih=\"w-\"],[data-nbih=\"aw+\"],[data-nbih=\"aw-\"],.nb-ia-sq,[data-nb5k=\"rw+\"],[data-nb5k=\"rw-\"],.v2-row-btn{touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n@media (orientation:landscape) and (max-height:500px) and (min-width:560px) and (pointer:coarse){\n  body:not(#nb-ls#nb-ls) .v2-preview .nb-sb-view .nb-sb-photos{display:grid;grid-template-columns:1fr 1fr!important;height:auto!important}\n  body:not(#nb-ls#nb-ls) .v2-preview .nb-sb-view .nb-sb-photo{width:100%!important;height:auto!important;max-height:none!important}\n  body:not(#nb-ls#nb-ls) .v2-preview>.nb-rd-sentpill{top:76px!important}\n  body:not(#nb-ls#nb-ls) .v2-preview:has(#nbSbView:not([hidden]))>.nb-rd-sentpill{top:calc(50% + 3px + (var(--nb-ls-w) - var(--nb-ls-l))/4)!important;right:calc((var(--nb-ls-w) - var(--nb-ls-l))/4 - 36px)!important}\n  body:not(#nb-ls#nb-ls) #controlsCol .nb-ih-blk :is(.nb-ih-ends,.nb-ih-lay){display:none!important}\n  body:not(#nb-ls#nb-ls) #acc-body-summary.nb-s7.nb-s7m-on>:is(.panel-title,.nb-s7-sub){position:absolute;width:1px;height:1px;min-height:0;margin:0;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n  body:not(#nb-ls#nb-ls).nb-steps-open #nbStepList{left:calc(var(--nb-ls-w) + 10px);right:calc(10px + var(--nb-ls-r));bottom:calc(58px + var(--nb-ls-b));max-height:calc(100dvh - 68px)}\n  body:not(#nb-ls#nb-ls) #controlsCol .nb-ih-bar{height:60px}\n  body:not(#nb-ls#nb-ls) .email-form .nb-s7f-row{margin-bottom:-4px!important}\n  body:not(#nb-ls#nb-ls) .email-form :is(#nbS7Full,#quoteEmail){height:44px!important;min-height:44px!important}\n  body:not(#nb-ls#nb-ls) .email-form .form-row:has(>#nbS7Full){scroll-margin-bottom:130px}\n  body:not(#nb-ls#nb-ls) .email-form .form-row:has(>#quoteEmail){scroll-margin-bottom:60px}\n  body:not(#nb-ls#nb-ls) #nbS7Send{min-height:48px!important;height:48px;padding:8px 12px!important}\n  body:not(#nb-ls#nb-ls) .nb-ia-ov{align-items:flex-end!important}\n  body:not(#nb-ls#nb-ls) .nb-ia-ov .v2-modal-frame{width:100%!important}\n  body:not(#nb-ls#nb-ls) #addStripModalInner.nb-ia-sheet{height:calc(100dvh - 8px);border-radius:16px 16px 0 0;padding:0 var(--nb-ls-r) 0 var(--nb-ls-l)}\n  body:not(#nb-ls#nb-ls) #addStripModalInner.nb-ia-sheet>.nb-ia-st{min-height:52px;box-sizing:border-box;padding:14px 68px 8px 20px}\n  body:not(#nb-ls#nb-ls) .nb-ia-ov .v2-modal-x{top:4px!important;right:calc(12px + var(--nb-ls-r))!important}\n  body:not(#nb-ls#nb-ls) .nb-ia-sheet>.nb-ia-s{margin:-48px 68px 8px 206px}\n  body:not(#nb-ls#nb-ls) .nb-ia-sheet>.nb-ia-s .nb-ia-q{height:44px}\n  body:not(#nb-ls#nb-ls) .nb-ia-g3:not(.nb-ia-w3){grid-template-columns:repeat(6,minmax(0,1fr))}\n  body:not(#nb-ls#nb-ls) .nb-ia-g2{grid-template-columns:repeat(3,minmax(0,1fr))}\n  body:not(#nb-ls#nb-ls) .nb-ia-tb .nb-ia-nm{font-size:12px}\n  body:not(#nb-ls#nb-ls) .nb-ia-b:has(>.nb-ia-hold){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:20px;align-content:start;padding-top:0}\n  body:not(#nb-ls#nb-ls) .nb-ia-b>.nb-ia-bk{grid-area:1/1;margin-bottom:0;text-align:left}\n  body:not(#nb-ls#nb-ls) .nb-ia-b>.nb-ia-pk{grid-area:2/1}\n  body:not(#nb-ls#nb-ls) .nb-ia-b>.nb-ia-hold{grid-area:3/1}\n  body:not(#nb-ls#nb-ls) .nb-ia-b>.nb-ia-hold~*{grid-column:2}\n  body:not(#nb-ls#nb-ls) .nb-ia-b>.nb-ia-w3{grid-area:1/2/3/2;align-self:start;margin-top:4px}\n  body:not(#nb-ls#nb-ls) .nb-ia-b>.nb-ia-ex{grid-area:3/2;align-self:start;margin-top:0}\n  body:not(#nb-ls#nb-ls) .nb-ia-b>.nb-ia-w3~:not(.nb-ia-ex){grid-column:1/-1}\n  body:not(#nb-ls#nb-ls) .nb-ia-sheet>.nb-ia-ft{padding:6px 20px calc(6px + var(--nb-ls-b))}\n  body:not(#nb-ls#nb-ls) .nb-ia-sheet .nb-ia-go{min-height:44px;padding:4px 16px}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet){display:grid!important;grid-template-columns:minmax(0,2fr) minmax(0,3fr);grid-template-rows:auto auto auto auto auto auto minmax(0,1fr) auto;column-gap:16px;height:calc(100dvh - 8px)!important;padding:0 calc(16px + var(--nb-ls-r)) 0 calc(16px + var(--nb-ls-l))!important;border-radius:16px 16px 0 0!important}\n  body:not(#nb-ls#nb-ls) .nb-d5o{align-items:flex-end!important}\n  body:not(#nb-ls#nb-ls) .nb-d5o:not(.nb-ia-ov) .v2-modal-frame{width:100%!important}\n  body:not(#nb-ls#nb-ls) .nb-d5o:not(.nb-ia-ov) .v2-modal-x{top:4px!important;right:calc(12px + var(--nb-ls-r))!important}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet)>*{grid-column:1}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet)>h3{grid-area:1/1;position:static;min-height:52px;margin:0!important;padding:14px 0 6px}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet)>div:has(>a){grid-area:1/2;align-self:center;margin:0 56px 0 0!important;text-align:left!important;line-height:1.3!important}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet)>.nb-gs{grid-area:2/2;grid-template-columns:minmax(0,6fr) minmax(0,5fr);align-items:start;margin:0 0 6px}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet)>.mat-grid{grid-area:3/2/8/3;min-height:0;max-height:none!important;overflow-y:auto!important;grid-template-columns:repeat(auto-fill,minmax(210px,1fr))}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet) .nb-sg-btn{padding:0 12px;font-size:14px}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet) .nb-wsl{flex-basis:80px;min-width:0}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet) .nb-cap b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet) .width-picker input[type=number]{width:64px;min-height:44px}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet) .nb-sg-list{max-height:calc(100dvh - 180px)}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet)>.nb-foot{grid-area:8/1/9/3;position:static;margin:0!important;padding:6px 0 calc(6px + var(--nb-ls-b))}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet)>.nb-foot .btn{min-height:44px}\n  body:not(#nb-ls#nb-ls) .nb-d5:not(.nb-ia-sheet)>.nb-ih-aw{position:static!important}\n}\n@media (orientation:landscape) and (max-height:210px) and (min-width:560px) and (pointer:coarse){\n  body:not(#nb-ls#nb-ls) #nbStepBar{display:none!important}\n  body:not(#nb-ls#nb-ls) :is(input,textarea,select){scroll-margin-block:26px 8px}\n}\n";(document.head||document.documentElement).appendChild(s);})();
window.nbN=window.nbN||function(t){ return t; }; window.nbK=window.nbK||nbN;
(function(){
  function builder(){ try{ return (typeof BUILDER!=='undefined'&&BUILDER)?BUILDER:null; }catch(e){ return null; } }
  function st(){ try{ return (typeof state!=='undefined'&&state)?state:null; }catch(e){ return null; } }
  function data(){ try{ return (typeof DATA!=='undefined'&&DATA&&DATA.m)?DATA:null; }catch(e){ return null; } }
  function cfg(){
    var b=builder(), c=b&&b.ready_layouts;
    if(!c||typeof c!=='object'||!Array.isArray(c.layouts)||!(Number(c.designed_for_width)>0)) return null;
    return c;
  }
  function el(tag,cls,text){ var e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
  function snap(value,step,mode){ var n=value/step; n=(mode==='floor')?Math.floor(n+1e-9):(mode==='ceil')?Math.ceil(n-1e-9):Math.round(n); return Math.round(n*step*1000)/1000; }
  function isPrecut(){ var b=builder(), s=st(); try{ var blanks=b.rules&&b.rules.precut_blanks&&s.baseMetal?b.rules.precut_blanks[s.baseMetal]:null; return !!(blanks&&blanks.length); }catch(e){ return false; } }
  function minFor(name,isBase){
    var d=data(), b=builder(), mat=d.m[name]; if(!mat) return null;
    try{ if(isBase&&typeof getBaseMetalMinWidth==='function') return getBaseMetalMinWidth(); }catch(e){}
    try{ if(typeof isMetal==='function'&&isMetal(name)&&typeof metalStripMin==='function') return metalStripMin(name); }catch(e){}
    var mi=mat.mi||{};
    return mi.solid_inlay||mi.inlay_swarf||b.material_default_min_width||b.strip_width.min;
  }
  function maxFor(name){ var b=builder(); var m=b.rules&&b.rules.max_width_materials; return (m&&Number(m[name])>0)?Number(m[name]):Infinity; }

  function compute(layout){
    var c=cfg(), b=builder(), s=st(), d=data();
    if(!c||!b||!s||!d||!layout||!Array.isArray(layout.strips)||layout.strips.length<3) return null;
    if(!s.baseMetal||!d.m[s.baseMetal]||!(Number(s.ringWidth)>0)||isPrecut()) return null;
    if(Array.isArray(b.inlay_profiles)&&s.profile&&b.inlay_profiles.indexOf(s.profile)<0) return null;
    var step=b.strip_width.step, W=Number(s.ringWidth), ref=Number(c.designed_for_width), n=layout.strips.length;
    var parts=[];
    for(var i=0;i<n;i++){
      var raw=layout.strips[i]; if(!raw||typeof raw.material!=='string'||!(Number(raw.width)>0)) return null;
      var isBase=(raw.material==='base'), name=isBase?s.baseMetal:raw.material;
      if(!d.m[name]) return null;
      if(!isBase&&name===s.baseMetal) return null;
      parts.push({ material:name, ref:Number(raw.width), base:isBase, fixed:!!raw.fixed, edge:(isBase&&(i===0||i===n-1)), width:0 });
    }
    if(!parts[0].edge||!parts[n-1].edge) return null;
    for(var k=0;k<n;k++){ if(!parts[k].base){ try{ if(typeof stripRuleBlock==='function'&&stripRuleBlock(parts[k].material)) return null; }catch(e){ return null; } } }
    var fixedSum=0, flexRef=0, edgeRef=0;
    parts.forEach(function(p){ if(p.edge) edgeRef+=p.ref; else if(p.fixed) fixedSum+=p.ref; else flexRef+=p.ref; });
    var room=W-fixedSum; if(!(room>0)||!(ref-fixedSum>0)) return null;
    var factor=room/(ref-fixedSum);
    var inner=parts.filter(function(p){ return !p.edge&&!p.fixed; });
    parts.forEach(function(p){ if(p.fixed&&!p.edge) p.width=p.ref; });
    inner.forEach(function(p){ p.width=Math.min(snap(p.ref*factor,step,'floor'),snap(maxFor(p.material),step,'floor')); });
    var edgeMin=minFor(s.baseMetal,true); if(edgeMin==null) return null;
    function innerSum(){ return inner.reduce(function(a,p){ return a+p.width; },0); }
    function edgeTotal(){ return Math.round((W-fixedSum-innerSum())*1000)/1000; }
    for(var q=0;q<inner.length;q++){ var mn=snap(minFor(inner[q].material,false),step,'ceil'); if(inner[q].width<mn) inner[q].width=mn; if(inner[q].width>maxFor(inner[q].material)) return null; }
    function r3(x){ return Math.round(x*1000)/1000; }
    function low(p){ var m=minFor(p.material,p.base); return snap(m==null?step:m,step,'ceil'); }
    function edgesNow(){ var used=0; parts.forEach(function(p){ if(!p.edge) used+=p.width; }); return r3(W-used); }
    var mirror=parts.every(function(p,ix){ var o=parts[n-1-ix]; return p.base===o.base&&p.ref===o.ref&&p.fixed===o.fixed; });
    function pairLow(pr){ return Math.max(low(pr[0]),low(pr[1])); }
    var left, right, total, guard=0;
    if(mirror){
      var mid=(n%2===1)?parts[(n-1)/2]:null, pairs=[];
      for(var a=1;a<n-1-a;a++) pairs.push([parts[a],parts[n-1-a]]);
      for(var b2=0;b2<pairs.length;b2++){
        var pr0=pairs[b2], pw=Math.min(pr0[0].width,pr0[1].width); if(!pr0[0].fixed&&pw<pairLow(pr0)) pw=pairLow(pr0);
        if(pw>Math.min(maxFor(pr0[0].material),maxFor(pr0[1].material))+1e-9) return null;
        pr0[0].width=pr0[1].width=pw;
      }
      while(edgesNow()<2*edgeMin-1e-9&&guard++<200){
        var best=null;
        if(mid&&!mid.fixed&&mid.width-step>=low(mid)-1e-9) best={ w:mid.width, mid:true };
        pairs.forEach(function(pr){ if(!pr[0].fixed&&pr[0].width-step>=pairLow(pr)-1e-9&&(!best||pr[0].width>best.w)) best={ w:pr[0].width, pair:pr }; });
        if(!best) return null;
        if(best.mid) mid.width=r3(mid.width-step); else { best.pair[0].width=r3(best.pair[0].width-step); best.pair[1].width=best.pair[0].width; }
      }
      if(Math.round(edgesNow()/step)%2!==0){
        if(!mid) return null;
        if(mid.width-step>=low(mid)-1e-9) mid.width=r3(mid.width-step);
        else if(mid.width+step<=maxFor(mid.material)+1e-9&&edgesNow()-step>=2*edgeMin-1e-9) mid.width=r3(mid.width+step);
        else return null;
      }
      total=edgesNow(); if(total<2*edgeMin-1e-9||Math.round(total/step)%2!==0) return null;
      left=right=r3(total/2);
    } else {
      while(edgeTotal()<2*edgeMin-1e-9&&guard++<200){
        var widest=null; inner.forEach(function(p){ var mn=snap(minFor(p.material,false),step,'ceil'); if(p.width-step>=mn-1e-9&&(!widest||p.width>widest.width)) widest=p; });
        if(!widest) return null;
        widest.width=Math.round((widest.width-step)*1000)/1000;
      }
      total=edgeTotal(); if(total<2*edgeMin-1e-9) return null;
      left=snap(total/2,step,'floor'); right=Math.round((total-left)*1000)/1000;
    }
    if(left<edgeMin-1e-9||right<edgeMin-1e-9) return null;
    parts[0].width=left; parts[n-1].width=right;
    var strips=parts.map(function(p){ return { material:p.material, width:p.width }; });
    var sum=strips.reduce(function(a,x){ return a+x.width; },0);
    if(Math.abs(sum-W)>1e-6||strips.some(function(x){ return !(x.width>0); })) return null;
    for(var f=0;f<n;f++){ if(parts[f].fixed&&!parts[f].edge){ var fm=minFor(parts[f].material,parts[f].base); if(fm!=null&&parts[f].width<fm-1e-9) return null; } }
    try{ if(typeof validateProposedStrips==='function'&&validateProposedStrips(strips)) return null; }catch(e){ return null; }
    return strips;
  }
  function staff(){ try{ return typeof _staffMode!=='undefined'&&!!_staffMode; }catch(e){ return false; } }
  function pre(){ var b=builder(); return (b&&b.precut_choice&&isPrecut())?b.precut_choice:null; }
  function blanks(){ var b=builder(), s=st(); return ((b.rules.precut_blanks||{})[s.baseMetal]||[]).map(function(x,i){ return { index:'b'+i, blank:x,
    name:x.plain?'Plain band · '+x.width+'mm '+x.profile:x.segments.map(function(g){ return g.w+'mm '+(g.t==='base'?s.baseMetal:'Inlay'); }).join(' · '),
    sub:x.plain?'':'= '+x.width+'mm '+x.profile+(x.corner==='beveled'?', beveled corners':''), style:x.style,
    strips:x.segments.map(function(g){ return { material:g.t==='base'?s.baseMetal:'(choose)', width:Number(g.w) }; }) }; }); }
  function applyBlank(i){
    var s=st(), item=blanks()[i]; if(!s||!item) return false;
    try{ if(typeof pushUndo==='function') pushUndo(); }catch(e){}
    var x=item.blank; s.ringWidth=Number(x.width); s.profile=x.profile; s.precutStyle=x.style;
    s.strips=x.plain?[]:item.strips; s.selectedStrip=-1; s.wantsInlays=true;
    s._touched=s._touched||{}; s._touched.compose=true; moreOpen=false; ownAction=true;
    try{ window.__V2_ROUTER__.rerenderSection('compose'); }catch(e){}
    ownAction=false;
    try{ renderRing(); updatePrice(); }catch(e){}
    schedule();
    var k=s.strips.map(function(z){ return z.material; }).indexOf('(choose)');
    if(k>=0) setTimeout(function(){ try{ openEditStripModal(k); }catch(e){} },80);
    return true;
  }
  function available(){ if(pre()) return blanks(); var c=cfg(); if(!c) return []; var out=[]; c.layouts.forEach(function(l,i){ var strips=compute(l); if(strips) out.push({ index:i, name:String(l.name||''), strips:strips }); }); return out; }
  function sameStrips(a,b){ if(!a||!b||a.length!==b.length) return false; for(var i=0;i<a.length;i++){ if(a[i].material!==b[i].material||Math.abs(a[i].width-b[i].width)>1e-6) return false; } return true; }
  function apply(index){
    if(String(index).charAt(0)==='b') return applyBlank(Number(String(index).slice(1)));
    var c=cfg(), s=st(); if(!c||!s) return false;
    var strips=compute(c.layouts[index]); if(!strips) return false;
    try{ if(typeof pushUndo==='function') pushUndo(); }catch(e){}
    s.strips=strips.map(function(x){ return { material:x.material, width:x.width }; });
    s.selectedStrip=-1; s.wantsInlays=true;
    s._touched=s._touched||{}; s._touched.compose=true;
    moreOpen=false;
    ownAction=true;
    try{ window.__V2_ROUTER__.rerenderSection('compose'); }catch(e){}
    ownAction=false;
    try{ if(typeof renderRing==='function') renderRing(); }catch(e){}
    try{ if(typeof updatePrice==='function') updatePrice(); }catch(e){}
    schedule();
    return true;
  }

  function look(name){ return window.__NB5__?window.__NB5__.look(name):''; }
  var moreOpen=false, userToggled=null, hadInlays=null;
  function boxBelow(){ var h=document.getElementById('acc-body-compose'), b=h&&h.querySelector('.nb-layouts'); return !!(b&&b.classList.contains('nb-lay-below')); }
  function paint(){
    var host=document.getElementById('acc-body-compose'); if(!host) return;
    var pc=pre(), c=pc||cfg(), s=st(), old=host.querySelector('.nb-layouts');
    document.body.classList.toggle('nb-pre',!!pc);
    if(pc) host.querySelectorAll('.v2-row-name').forEach(function(n){ var f=n.firstChild; if(f&&f.nodeType===3) f.nodeValue=f.nodeValue.replace('(choose)','? - tap to choose the inlay'); });
    var list=(c&&s)?available():[];
    if(!list.length){ if(old) old.remove(); return; }
    var hasInlays=Array.isArray(s.strips)&&s.strips.some(function(x){ return x&&x.material!==s.baseMetal&&!(pc&&x.material==='(choose)'); });
    var current=-1; list.forEach(function(item){ if(pc?(item.blank.style===s.precutStyle&&Number(item.blank.width)===Number(s.ringWidth)&&item.blank.profile===s.profile):sameStrips(item.strips,s.strips)) current=item.index; });
    if(hadInlays!==null&&hadInlays!==hasInlays) userToggled=null;
    hadInlays=hasInlays;
    var open=(userToggled!=null)?userToggled:!hasInlays;
    var first=Math.max(1,Number(c.show_first)||6), showAll=moreOpen||list.length<=first;
    var sig=[staff()?1:0,s.baseMetal,s.ringWidth,s.profile,list.map(function(i){ return i.index+':'+i.strips.map(function(x){ return x.width; }).join('/'); }).join(','),current,open?1:0,showAll?1:0,hasInlays?1:0].join('|');
    var below=!pc&&newBuilderOn(); sig+='|'+(below?1:0);
    var anchor=below?(host.querySelector('.nav-buttons')||null):(host.querySelector('.width-control')||null);
    if(old&&old.getAttribute('data-sig')===sig&&old.parentNode&&(!below||old.nextElementSibling===anchor)){ return; }
    var box=el('details','nb-layouts'+(below?' nb-lay-below':'')); box.setAttribute('data-sig',sig); if(open) box.open=true;
    var sum=el('summary',null,(hasInlays&&!pc)?'Popular designs':String(c.title||'Start from a popular design'));
    box.appendChild(sum);
    box.addEventListener('toggle',function(){ if(box.open!==open) userToggled=box.open; });
    if(c.note) box.appendChild(el('p','nb-lay-note',String(c.note)));
    var grid=el('div','nb-lay-grid');
    (showAll?list:list.slice(0,first)).forEach(function(item){
      var card=el('button','nb-lay-card'+(item.index===current?' selected':'')); card.type='button';
      card.setAttribute('data-nb-layout',String(item.index)); card.setAttribute('aria-pressed',item.index===current?'true':'false');
      var bar=el('span','nb-lay-bar'); bar.setAttribute('aria-hidden','true');
      item.strips.forEach(function(x){ var seg=document.createElement('i'); seg.style.flex=String(x.width)+' 1 0'; var bg=x.material==='(choose)'?'':look(x.material); if(bg) seg.style.background=bg; else seg.className='nb-ch'; bar.appendChild(seg); });
      card.appendChild(bar); card.appendChild(el('span','nb-lay-name',item.name));
      if(item.style==null) card.setAttribute('data-nb-w',item.strips.map(function(x){ return parseFloat(x.width.toFixed(2)); }).join(' · ')+' mm');
      if(item.style!=null){ card.setAttribute('data-nb-style',String(item.style)); if(item.sub) card.appendChild(el('span','nb-lay-sub',item.sub)); if(staff()) card.appendChild(el('span','nb-lay-style','Style '+item.style)); }
      card.addEventListener('click',function(){ userToggled=null; apply(item.index); });
      grid.appendChild(card);
    });
    box.appendChild(grid);
    if(!showAll){
      var more=el('button','nb-lay-more',(pc?'More blanks (':'More designs (')+(list.length-first)+')'); more.type='button';
      more.addEventListener('click',function(){ moreOpen=true; schedule(); });
      box.appendChild(more);
    }
    if(!hasInlays&&!pc) box.appendChild(el('p','nb-lay-plain',below?'Or build your own above - or keep the band plain and continue.':'Or build your own below - or keep the band plain and continue.'));
    if(old) old.remove();
    var parent=anchor?anchor.parentNode:host.firstElementChild||host;
    if(anchor) parent.insertBefore(box,anchor); else parent.appendChild(box);
  }
  var ownAction=false, wrapped=null, inside=0, pendingShift=0, lockWatch=null;
  function newBuilderOn(){ var b=document.body; return !!(b&&(b.classList.contains('nb-pc')||b.classList.contains('nb-easy'))); }
  function pageLocked(){ return document.documentElement.classList.contains('v2-modal-lock'); }
  function boxHeight(){ var h=document.getElementById('acc-body-compose'), b=h&&h.querySelector('.nb-layouts'); return b?b.getBoundingClientRect().height:0; }
  function scroller(){
    var e=document.getElementById('acc-body-compose');
    for(e=e&&e.parentElement;e&&e!==document.body&&e!==document.documentElement;e=e.parentElement){
      var oy=''; try{ oy=getComputedStyle(e).overflowY; }catch(x){}
      if((oy==='auto'||oy==='scroll')&&e.scrollHeight>e.clientHeight+1) return e;
    }
    return null;
  }
  function getY(sc){ return sc?sc.scrollTop:(window.scrollY||window.pageYOffset||0); }
  function setY(sc,y){ if(y<0) y=0; if(sc) sc.scrollTop=y; else if(Math.abs(getY(null)-y)>=1) window.scrollTo(0,y); }
  function applyPending(){
    if(!pendingShift||pageLocked()) return;
    var d=pendingShift; pendingShift=0;
    try{ var sc=scroller(); setY(sc,getY(sc)+d); }catch(e){}
  }
  function keepInPlace(inner,self,args){
    if(inside||!newBuilderOn()||!(cfg()||pre())) return inner.apply(self,args);
    inside++;
    var sc=null,y0=0,h0=0,locked=false,own=ownAction,result;
    try{ sc=scroller(); locked=!sc&&pageLocked(); y0=getY(sc); h0=boxHeight(); }catch(e){}
    try{ result=inner.apply(self,args); }
    finally{
      inside--;
      try{
        paint();
        var h1=boxHeight(), shift=(!own&&h0>0&&!boxBelow())?Math.round(h1-h0):0;
        if(locked){ pendingShift+=shift; }
        else setY(sc,y0+shift);
      }catch(e){ if(window.console) console.error('ready layouts (keep in place):',e); }
    }
    return result;
  }
  function wrapRender(){
    try{
      if(typeof renderComposePanel!=='function'||renderComposePanel===wrapped) return;
      var inner=renderComposePanel;
      wrapped=function(){ return keepInPlace(inner,this,arguments); };
      renderComposePanel=wrapped;
      if(!lockWatch){ lockWatch=new MutationObserver(applyPending); lockWatch.observe(document.documentElement,{ attributes:true, attributeFilter:['class'] }); }
    }catch(e){}
  }
  var queued=false;
  function schedule(){ wrapRender(); if(queued) return; queued=true; setTimeout(function(){ queued=false; try{ paint(); }catch(e){ if(window.console) console.error('ready layouts:',e); } },40); }
  function start(){
    var host=document.getElementById('acc-body-compose'); if(!host) return;
    try{ new MutationObserver(schedule).observe(host,{ childList:true, subtree:true }); }catch(e){}
    try{ var mq=window.matchMedia('(max-width:767.98px)'); if(mq.addEventListener) mq.addEventListener('change',schedule); else mq.addListener(schedule); }catch(e){}
    host.addEventListener('click',function(e){ var n=pre()&&e.target.closest&&e.target.closest('.v2-row-name'), s=st(), i=n?parseInt(n.textContent,10)-1:-1;
      if(s&&s.strips[i]&&s.strips[i].material!==s.baseMetal){ e.preventDefault(); e.stopPropagation(); try{ openEditStripModal(i); }catch(x){} } },true);
    schedule();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
  window.__V2_LAYOUTS__={ available:available, compute:function(i){ var c=cfg(); return c?compute(c.layouts[i]):null; }, apply:apply, paint:paint };
})();
(function(){
  function B(){ try{ return (typeof BUILDER!=='undefined')?BUILDER:null; }catch(e){ return null; } }
  function S(){ try{ return (typeof state!=='undefined')?state:null; }catch(e){ return null; } }
  function on(){ var b=B(); return !!(b&&Array.isArray(b.steps)&&b.steps.some(function(x){ return x&&x.group; })); }
  function r3(x){ return Math.round(x*1000)/1000; }
  function eps(){ var b=B(); return (b&&b.width_epsilon)||0.01; }
  function unit(){ return B().strip_width.step; }
  function stepOf(name){ var b=B(), m=(b.rules&&b.rules.width_increment_materials)||{}, v=parseFloat(m[name]); return v>0?v:b.strip_width.step; }
  function isEdge(i){ var s=S(); return (i===0||i===s.strips.length-1)&&s.strips[i].material===s.baseMetal; }
  function minOf(i){
    var b=B(), s=S(), name=s.strips[i].material, floor=b.strip_width.min, m=null;
    try{
      if(isEdge(i)&&typeof getBaseMetalMinWidth==='function') m=getBaseMetalMinWidth();
      else if(typeof isMetal==='function'&&isMetal(name)) m=(typeof metalStripMin==='function')?metalStripMin(name):null;
      else { var mi=(DATA.m[name]&&DATA.m[name].mi)||{}; m=mi.solid_inlay||mi.inlay_swarf||b.material_default_min_width; }
    }catch(e){}
    m=parseFloat(m); return Math.max(isNaN(m)?floor:m,floor);
  }
  function maxOf(name){ var b=B(), m=b.rules&&b.rules.max_width_materials, v=m?parseFloat(m[name]):NaN; return v>0?v:Infinity; }
  function free(strips){ var s=S(), used=0; strips.forEach(function(x){ used+=x.width; }); return r3(Number(s.ringWidth)-used); }
  function tiers(i){
    var s=S(), n=s.strips.length, edges=[], inlays=[];
    if(isEdge(0)&&i!==0) edges.push(0); if(n>1&&isEdge(n-1)&&i!==n-1) edges.push(n-1);
    if(!isEdge(i)) return [edges];
    for(var k=0;k<n;k++){ if(k!==i&&s.strips[k].material!==s.baseMetal) inlays.push(k); }
    return [edges,inlays];
  }
  function partners(i){ var t=tiers(i), out=[]; t.forEach(function(x){ out=out.concat(x); }); return out; }
  function plan(i,want){
    var s=S(); if(!s||!s.strips||!s.strips[i]) return { error:'' };
    var name=s.strips[i].material, st=stepOf(name), cur=s.strips[i].width;
    want=r3(Math.round(want/st)*st);
    var mn=minOf(i), mx=maxOf(name);
    if(want<mn-eps()) return { error:name+' must be at least '+mn+'mm wide.' };
    if(want>mx+eps()) return { error:name+' can be '+mx+'mm wide at most.' };
    var strips=s.strips.map(function(x){ return Object.assign({},x); });
    if(want<=cur+eps()){ strips[i].width=want; return { strips:strips, got:want, changed:Math.abs(want-cur)>eps() }; }
    var need=r3(want-cur-Math.max(0,free(strips))), ask=tiers(i), guard=0;
    while(need>eps()&&guard++<400){
      var best=-1;
      for(var t=0;t<ask.length&&best<0;t++){ var who=ask[t];
        for(var k=0;k<who.length;k++){ var j=who[k], sj=stepOf(strips[j].material); if(strips[j].width-sj>=minOf(j)-eps()&&(best<0||strips[j].width>strips[best].width+eps())) best=j; } }
      if(best<0) break;
      var give=stepOf(strips[best].material); strips[best].width=r3(strips[best].width-give); need=r3(need-give);
    }
    var got=want;
    if(need>eps()){ got=r3(Math.floor((want-need)/st+1e-9)*st); if(got<=cur+eps()) return { error:noRoom(i) }; }
    strips[i].width=got;
    return { strips:strips, got:got, changed:true, capped:got<want-eps() };
  }
  function noRoom(i){
    var s=S(), base=s.baseMetal;
    if(isEdge(i)) return 'No room left: the other edge and every inlay are at their narrowest. Make the ring wider first.';
    if(!partners(i).length) return 'No free width left - make another strip narrower or the ring wider first.';
    return 'No room left: the '+base+' edges are at their narrowest ('+minOf(0)+'mm). Make the ring wider or another strip narrower.';
  }
  function say(msg){ try{ if(msg&&typeof showRuleToast==='function') showRuleToast(msg); }catch(e){} }
  function apply(i,want){
    var p=plan(i,want); if(p.error!==undefined){ say(p.error); return false; }
    if(!p.changed) return false;
    try{ var why=(typeof validateProposedStrips==='function')?validateProposedStrips(p.strips):null; if(why){ say(why); return false; } }catch(e){ return false; }
    var s=S();
    try{ if(typeof pushUndo==='function') pushUndo(); }catch(e){}
    s.strips=p.strips; s.selectedStrip=-1;
    try{ if(typeof clearEstimate==='function') clearEstimate(); }catch(e){}
    try{ window.__V2_ROUTER__.rerenderSection('compose'); }catch(e){}
    try{ if(typeof renderRing==='function') renderRing(); }catch(e){}
    try{ if(typeof updatePrice==='function') updatePrice(); }catch(e){}
    if(p.capped) say('Widest possible here: '+p.got+'mm.');
    return true;
  }
  function plusWant(i){
    var s=S(), cur=s.strips[i].width, st=stepOf(s.strips[i].material), who=partners(i);
    if(!isEdge(i)&&who.length===2&&Math.abs(s.strips[who[0]].width-s.strips[who[1]].width)<eps()&&free(s.strips)<eps()){
      var two=r3(cur+2*unit()); if(Math.abs(Math.round(two/st)*st-two)<eps()&&two<=maxOf(s.strips[i].material)+eps()){ var p=plan(i,two); if(p.error===undefined&&!p.capped) return two; }
    }
    return r3(cur+st);
  }
  function dress(){
    var host=document.getElementById('acc-body-compose'); if(!host) return;
    if(!B()) return;
    var active=on(); document.body.classList.toggle('nb-easy',active);
    if(!active) return;
    var s=S(); if(!s||!s.strips) return;
    var rows=host.querySelectorAll('.v2-strip-rows > .v2-strip-row:not(.v2-row-ghost)');
    for(var i=0;i<rows.length&&i<s.strips.length;i++){ (function(row,i){
      var label=row.querySelector('.v2-row-w'); if(!label||row.querySelector('.nb-w')) return;
      var name=s.strips[i].material, box=document.createElement('input');
      box.type='number'; box.className='nb-w'; box.inputMode='decimal'; box.step=String(stepOf(name)); box.min=String(minOf(i)); box.value=String(parseFloat(s.strips[i].width));
      box.setAttribute('aria-label','Width of '+name+' in millimetres'); box.title='Type a width, then press Enter';
      var mm=document.createElement('span'); mm.className='nb-w-u'; mm.textContent='mm';
      label.parentNode.insertBefore(box,label); label.parentNode.insertBefore(mm,label);
      var busy=false;
      function commit(){ if(busy) return; var v=parseFloat(box.value); if(isNaN(v)){ box.value=String(parseFloat(s.strips[i].width)); return; } if(Math.abs(v-s.strips[i].width)<eps()) return; busy=true; if(!apply(i,v)) box.value=String(parseFloat(S().strips[i]?S().strips[i].width:v)); busy=false; }
      box.addEventListener('focus',function(){ try{ box.select(); }catch(e){} });
      box.addEventListener('click',function(e){ e.stopPropagation(); });
      box.addEventListener('keydown',function(e){ e.stopPropagation(); if(e.key==='Enter'){ e.preventDefault(); commit(); } else if(e.key==='Escape'){ box.value=String(parseFloat(s.strips[i].width)); box.blur(); } });
      box.addEventListener('change',commit);
      var btns=row.querySelectorAll('.v2-row-group:last-of-type .v2-row-btn'), plus=label.parentNode.querySelector('.v2-row-btn:last-child');
      if(plus&&plus.disabled){
        var p=plan(i,plusWant(i));
        if(p.error===undefined&&p.changed){
          plus.disabled=false; plus.setAttribute('data-nb-borrow','1');
          plus.title=isEdge(i)?'Wider - the width comes from the other edge':'Wider - the width comes from the '+s.baseMetal+' edges';
          plus.addEventListener('click',function(e){ if(plus.getAttribute('data-nb-borrow')!=='1') return; e.preventDefault(); e.stopImmediatePropagation(); apply(i,plusWant(i)); },true);
        }
      }
    })(rows[i],i); }
    var ps=host.querySelectorAll('p');
    for(var k=0;k<ps.length;k++){ if(/Tap a strip to edit/.test(ps[k].textContent||'')){ ps[k].textContent='To change a width, type it in the box or press − / +. A wider inlay takes its width from the '+s.baseMetal+' edges; a wider edge takes it from the other edge. « » move a strip.'; ps[k].classList.add('nb-w-hint'); } }
  }
  var queued=false;
  function schedule(){ if(queued) return; queued=true; setTimeout(function(){ queued=false; try{ dress(); }catch(e){ if(window.console) console.error('easy widths:',e); } },40); }
  function start(){
    var host=document.getElementById('acc-body-compose'); if(!host) return;
    try{ new MutationObserver(schedule).observe(host,{ childList:true, subtree:true }); }catch(e){}
    schedule();
  }
  window.__V2_WIDTHS__={ on:on, plan:plan, apply:apply, plusWant:plusWant };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
(function(){
  var phone=window.matchMedia?window.matchMedia('(max-width:767.98px)'):null;
  var open=false;
  var refocus=false;
  function on(){ return !!(document.body&&document.body.classList.contains('nb-easy')); }
  function count(label,edit){
    try{
      var b=BUILDER, W=b.groups.woods, dis=b.disabled_metal_inlays||[], keys=['All'].concat(getAllGroups()), g=null;
      for(var i=0;i<keys.length;i++) if((keys[i]==='All'?'All':metalGroupLabel(keys[i]))===label) g=keys[i];
      if(g===null) return '';
      return String(Object.keys(DATA.m).filter(function(n){ var x=DATA.m[n];
        if(dis.indexOf(n)>=0&&n!==state.baseMetal) return false;
        if(g==='All') return edit||!isMetal(n);
        if(g==='most popular '+W) return x.g===W&&POPULAR_WOODS.has(n);
        if(g==='other '+W) return x.g===W&&!POPULAR_WOODS.has(n);
        return x.g===g; }).length);
    }catch(e){ return ''; }
  }
  function allText(){ try{ var t=BUILDER.ui_texts.inlay_dialog.all_materials; return (typeof t==='string'&&t.trim())?t:'All'; }catch(e){ return 'All'; } }
  function inMode(inner){ return inner.classList.contains('v2-add-strip-mode')||inner.classList.contains('v2-edit-strip-mode'); }
  function cut(t){
    var d=null; try{ d=(typeof DATA!=='undefined'&&DATA&&DATA.m)?DATA.m:null; }catch(e){}
    if(!d||d[nbK(t)]) return -1;
    for(var k=t.lastIndexOf(' (');k>0;k=t.lastIndexOf(' (',k-1)){ if(d[nbK(t.slice(0,k))]) return k; }
    return -1;
  }
  function rows(inner){
    if(!on()||!inMode(inner)) return;
    var names=inner.querySelectorAll('.mat-grid > .mat-card > .name');
    for(var i=0;i<names.length;i++){
      var n=names[i]; if(n.childNodes.length!==1||n.firstChild.nodeType!==3) continue;
      var t=n.firstChild.nodeValue, k=cut(t); if(k<0) continue;
      var a=document.createElement('span'), b=document.createElement('span');
      a.className='nb-mat-n'; a.textContent=t.slice(0,k); b.className='nb-mat-s'; b.textContent=t.slice(k);
      n.removeChild(n.firstChild); n.appendChild(a); n.appendChild(b);
    }
  }
  function chipText(c){ return String(c.textContent||'').replace(/\s+/g,' ').trim(); }
  function shownChips(groups){
    var all=groups.querySelectorAll('.mat-group-btn'), out=[];
    for(var i=0;i<all.length;i++) if(all[i].style.display!=='none'&&!all[i].hidden) out.push(all[i]);
    return out;
  }
  function closeList(focusBtn){
    open=false;
    var inner=document.getElementById('addStripModalInner'); if(!inner) return;
    var list=inner.querySelector('.nb-sg-list'), btn=inner.querySelector('.nb-sg-btn');
    if(list) list.remove();
    if(btn){ if(btn.getAttribute('aria-expanded')!=='false') btn.setAttribute('aria-expanded','false'); if(focusBtn){ try{ btn.focus({preventScroll:true}); }catch(e){} } }
  }
  function openList(groups,btn){
    var chips=shownChips(groups), inner=document.getElementById('addStripModalInner');
    var list=document.createElement('div'); list.className='nb-sg-list'; list.id='nbSgList'; list.setAttribute('role','group'); list.setAttribute('aria-label','Material groups');
    var chosen=null;
    for(var i=0;i<chips.length;i++){
      var t=chipText(chips[i]), row=document.createElement('button'), on1=chips[i].classList.contains('active');
      row.type='button'; row.className='nb-sg-row'+(on1?' nb-sg-on':''); row.textContent=(t==='All'?allText():t);
      row.setAttribute('data-nb-n',count(t,inner.classList.contains('v2-edit-strip-mode')));
      row.setAttribute('aria-pressed',on1?'true':'false');
      (function(index){ row.addEventListener('click',function(ev){
        ev.preventDefault(); ev.stopPropagation();
        var g=document.querySelector('#addStripModalInner .mat-groups'), now=g?shownChips(g):[];
        open=false; refocus=true;
        if(now[index]) now[index].click(); else closeList(true);
      }); })(i);
      if(on1) chosen=row;
      list.appendChild(row);
    }
    var foot=inner.lastElementChild, room=(foot?foot.getBoundingClientRect().top:window.innerHeight)-btn.getBoundingClientRect().bottom-12;
    list.style.maxHeight=Math.max(96,Math.floor(room))+'px';
    list.addEventListener('keydown',function(ev){
      var k=ev.key, rowsNow=list.querySelectorAll('.nb-sg-row'), at=-1;
      for(var j=0;j<rowsNow.length;j++) if(rowsNow[j]===document.activeElement) at=j;
      if(k==='Escape'||k==='Esc'){ ev.preventDefault(); ev.stopPropagation(); closeList(true); return; }
      var to=-1;
      if(k==='ArrowDown') to=Math.min(rowsNow.length-1,at+1); else if(k==='ArrowUp') to=Math.max(0,at-1); else if(k==='Home') to=0; else if(k==='End') to=rowsNow.length-1;
      if(to>=0){ ev.preventDefault(); rowsNow[to].focus(); }
    });
    open=true;
    groups.appendChild(list);
    btn.setAttribute('aria-expanded','true');
    var first=chosen||list.firstChild;
    if(first){ list.scrollTop=Math.max(0,first.offsetTop-(list.clientHeight-first.offsetHeight)/2); try{ first.focus({preventScroll:true}); }catch(e){} }
  }
  function decorate(){
    var inner=document.getElementById('addStripModalInner'); if(!inner) return;
    try{ rows(inner); }catch(e){ if(window.console) console.error('material rows:',e); }
    var groups=inner.querySelector('.mat-groups'); if(!groups) return;
    var chips=shownChips(groups), btn=groups.querySelector('.nb-sg-btn'), list=groups.querySelector('.nb-sg-list');
    if(!on()||!inMode(inner)||chips.length<2){
      if(list) list.remove(); if(btn) btn.remove(); if(groups.classList.contains('nb-sg')) groups.classList.remove('nb-sg');
      open=false; refocus=false;
      return;
    }
    if(!groups.classList.contains('nb-sg')) groups.classList.add('nb-sg');
    var n=0; for(var i=0;i<chips.length;i++) if(chipText(chips[i])!=='All') n++;
    if(!btn){
      btn=document.createElement('button'); btn.type='button'; btn.className='nb-sg-btn';
      btn.setAttribute('aria-haspopup','true'); btn.setAttribute('aria-controls','nbSgList'); btn.setAttribute('aria-expanded','false');
      btn.addEventListener('click',function(ev){
        ev.preventDefault(); ev.stopPropagation();
        var g=btn.parentNode; if(!g) return;
        if(open&&g.querySelector('.nb-sg-list')) closeList(false); else openList(g,btn);
      });
      btn.addEventListener('keydown',function(ev){ if(open&&(ev.key==='Escape'||ev.key==='Esc')){ ev.preventDefault(); ev.stopPropagation(); closeList(true); } });
      groups.insertBefore(btn,groups.firstChild);
      if(refocus){ refocus=false; var act=document.activeElement; if(!act||act===document.body||!document.body.contains(act)){ try{ btn.focus({preventScroll:true}); }catch(e){} } }
    }
    if(open&&!list) open=false;
    var label='Select Material Group ('+n+')';
    if(btn.textContent!==label) btn.textContent=label;
  }
  function start(){
    var overlay=document.getElementById('addStripModal'), inner=document.getElementById('addStripModalInner');
    if(!overlay||!inner) return;
    try{
      new MutationObserver(function(list){
        for(var i=0;i<list.length;i++){ var was=String(list[i].oldValue||''), is=overlay.classList.contains('open'); if(/\bopen\b/.test(was)!==is&&open) closeList(false); }
      }).observe(overlay,{ attributes:true, attributeFilter:['class'], attributeOldValue:true });
      new MutationObserver(function(){ try{ decorate(); }catch(e){ if(window.console) console.error('inlay groups:',e); } }).observe(inner,{ childList:true, subtree:true, attributes:true, attributeFilter:['class'] });
    }catch(e){}
    document.addEventListener('click',function(ev){
      if(!open) return;
      var t=ev.target; if(t&&t.closest&&(t.closest('.nb-sg-list')||t.closest('.nb-sg-btn'))) return;
      closeList(false);
    },true);
    window.addEventListener('resize',function(){ if(open) closeList(false); });
    if(phone&&phone.addEventListener) phone.addEventListener('change',function(){ if(open) closeList(false); decorate(); });
    decorate();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
  window.__V2_INLAY_GROUPS__={ run:decorate, isOpen:function(){ return open; } };
})();
(function(){
  const B=()=>{try{return BUILDER}catch(e){return null}},S=()=>{try{return state}catch(e){return null}},
    on=()=>/\bnb-(pc|easy)\b/.test(document.body.className),pre=()=>document.body.classList.contains('nb-pre'),
    q=(r,s)=>r.querySelector(s),qa=(r,s)=>[...r.querySelectorAll(s)],
    T=(g,k,v)=>{const u=(B()||{}).ui_texts;let t=u&&u[g]&&u[g][k];if(typeof t!='string'||!t.trim())return'';for(const n in v||{}){if(v[n]==null||v[n]==='')return'';t=t.split('{'+n+'}').join(n=='query'?v[n]:nbN(v[n]))}return/\{[a-z_]+\}/.test(t)?'':t},
    el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},
    at=(e,o)=>{for(const k in o)if(o[k]!=null&&o[k]!=='')e.setAttribute(k,o[k]);return e},
    btn=(c,x,k,fn,a)=>{const b=at(el('button',c,x),{type:'button','data-nb5k':k,'aria-label':a});b.onclick=e=>{e.preventDefault();e.stopPropagation();fn(e)};return b},
    r2=x=>Math.round(x*100)/100,f=x=>String(r2(+x)),eps=()=>(B()||{}).width_epsilon||.01,
    look=n=>{try{const r=typeof METAL_SHADE_RAMPS!='undefined'&&METAL_SHADE_RAMPS[n],c=v=>'rgb('+v+')';
      return typeof METAL_TEXTURES!='undefined'&&METAL_TEXTURES[n]?'center/cover url(data:image/jpeg;base64,'+METAL_TEXTURES[n]+')':
        typeof TEXTURE_MATERIALS!='undefined'&&TEXTURE_MATERIALS.has(n)?'center/cover url(swatches-tex/'+swatchSlug(n)+'.jpg)':
        r&&r.length>3?'linear-gradient('+c(r[1])+','+c(r[3])+' 38%,'+c(r[2])+' 58%,'+c(r[0])+')':getColor(n)||''}catch(e){return''}};
  const hdr=()=>{const n=document.querySelector('.studio-controls .nb-pc-steps');document.documentElement.style.setProperty('--nb-hdr',(n&&getComputedStyle(n).position=='sticky'?n.offsetHeight:0)+'px')};
  window.__NB5__={B,S,on,q,qa,T,el,at,btn,f,r2,eps,look,hdr};
  const I=(k,v)=>T('inlays',k,v),CH='(choose)',isM=n=>{try{return n!=CH&&isMetal(n)}catch(e){return!1}},
    stepOf=n=>parseFloat(((B().rules||{}).width_increment_materials||{})[n])||B().strip_width.step,
    freeW=()=>{const s=S();return Math.max(0,r2(s.ringWidth-s.strips.reduce((a,x)=>a+x.width,0)))},
    edge=i=>{const s=S();return(i==0||i==s.strips.length-1)&&s.strips[i].material==s.baseMetal},
    kind=i=>{const s=S(),m=s.strips[i].material;return m==CH?'q':isM(m)?(i==0||i==s.strips.length-1?'edge':'pin'):'inlay'},
    minOf=i=>{const b=B(),n=S().strips[i].material,x=(DATA.m[n]||{}).mi||{};let m;try{m=edge(i)?getBaseMetalMinWidth():isM(n)?metalStripMin(n):x.solid_inlay||x.inlay_swarf||b.material_default_min_width}catch(e){}return Math.max(parseFloat(m)||0,b.strip_width.min)},
    role=i=>{const k=kind(i);if(k=='edge')return I(i?'role_right_edge':'role_left_edge');if(k=='pin')return I('role_pinstripe');if(k=='q')return'?';let c=0;for(let j=0;j<=i;j++)c+=kind(j)=='inlay';return I('role_inlay',{n:c})},
    col=()=>document.getElementById('controlsCol'),redraw=()=>{try{__V2_ROUTER__.rerenderSection('compose')}catch(e){}},
    select=i=>{S().selectedStrip=i;redraw()},hide=e=>e&&e.classList.add('nb-x'),
    put=(r,e)=>{if(e){r.l.after(e);r.l=e}};
  let gap=null;

  const RW=()=>B().ring_width,inl=s=>s.strips.filter(x=>x.material!=s.baseMetal),
    wk=()=>{const s=S(),N=window.__NB_IH__,K=N&&N.widthKeep;return!pre()&&s&&Array.isArray(s.strips)&&s.strips.length&&s.strips.every(x=>x&&x.material!=CH&&x.width>0)&&inl(s).length&&K&&typeof K.refit=='function'?K:null},
    lst=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:a[0]||'',
    ins=l=>JSON.stringify(l.filter(x=>x.material!=S().baseMetal).map(x=>[x.material,x.width]));
  const fc=new Map();
  function ok(K,list,o,W2){
    const s=S();if(!Array.isArray(o)||ins(o)!==ins(list))return null;
    const bu=window.v2EdgeAutoBump;if(typeof bu=='function'){const c=o.map(x=>({material:x.material,width:x.width})),kp={},nop=()=>{};
      ['showRuleToast','renderRing','requestEstimate'].forEach(n=>{kp[n]=window[n];window[n]=nop});s.strips=c;
      try{bu()}catch(e){}finally{s.strips=[];for(const n in kp)window[n]=kp[n]}o=c}
    if(ins(o)!==ins(list))return null;
    let x=0;const L={W:Math.round(W2*4),base:s.baseMetal,items:[]};o.forEach(p=>{const w=Math.round(p.width*4);if(p.material!=s.baseMetal)L.items.push({mat:p.material,w,x});x+=w});
    return K.judge(L)?o:null;
  }
  function more(K,list,W1,W2){
    const s=S(),it=[],g0=[];let x=0,p=0;list.forEach(q=>{const w=Math.round(q.width*4);if(q.material!=s.baseMetal){it.push({mat:q.material,w});g0.push(x-p);p=x+w}x+=w});
    const Wq=Math.round(W2*4),F=Wq-it.reduce((a,i)=>a+i.w,0),n=it.length+1,F0=Math.round(W1*4)-it.reduce((a,i)=>a+i.w,0);g0.push(Math.round(W1*4)-p);
    if(F<0||n>5)return null;const all=[],g=new Array(n).fill(0);let cnt=0;
    const rec=(i,l)=>{if(cnt>2500)return;if(i==n-1){g[i]=l;cnt++;let c=0,a=0,b=0;for(let k=0;k<n-1;k++){a+=g[k];b+=F0?g0[k]*F/F0:0;c+=Math.abs(a-b)}all.push([c,g.slice()]);return}for(let v=0;v<=l;v++){g[i]=v;rec(i+1,l-v)}};
    rec(0,F);if(cnt>2500)return null;all.sort((u,v)=>u[0]-v[0]);
    for(const[,gg]of all){const o=[];it.forEach((q,k)=>{if(gg[k])o.push({material:s.baseMetal,width:gg[k]/4});o.push({material:q.mat,width:q.w/4})});if(gg[n-1])o.push({material:s.baseMetal,width:gg[n-1]/4});
      if(it.some((q,k)=>k&&!gg[k]&&it[k-1].mat==q.mat))continue;const r=ok(K,list,o,W2);if(r)return r}
    return null;
  }
  function fitW(K,list,W1,W2){
    const s=S(),r=RW();if(W2<r.min-eps()||W2>r.max- -eps())return null;
    const key=JSON.stringify([ins(list),list.map(x=>[x.material,x.width]),W1,W2,s.baseMetal,s.sleeve,s.finish,s.profile]);if(fc.has(key))return fc.get(key);
    const k0=s.ringWidth,s0=s.strips;let o=null;s.ringWidth=W2;s.strips=[];
    try{o=ok(K,list,K.refit(list.map(x=>({material:x.material,width:x.width})),W1,W2),W2);
      if(!o)o=more(K,list,W1,W2);
    }catch(e){o=null}finally{s.ringWidth=k0;s.strips=s0}
    if(fc.size>80)fc.clear();fc.set(key,o);return o;
  }
  function own(){
    try{const s=S(),N=window.__NB_IH__,fm=N.core.forms(N.core.model());if(!fm||!fm.C)return'';
      return validateProposedStrips(fm.C.map(x=>({material:x.material,width:x.width})))||(N.widths&&typeof N.widths.extra=='function'&&N.widths.extra(fm.C))||''}catch(e){return''}
  }
  function why(d,W,W2){
    const e=own();if(e)return e;
    if(d>0)return'Widest possible here: '+f(W)+'mm.';
    const i=inl(S()),nm=[];i.forEach(x=>{if(nm.indexOf(x.material)<0)nm.push(x.material)});
    const v={material:lst(nm),mm:f(i.reduce((a,x)=>a+x.width,0)),ring:f(W2)};return(/^(8|11)(\D|$)/.test(v.ring)&&I('no_room_add_an',v))||I('no_room_add',v);
  }
  function tell(t){if(!t)return;setTimeout(()=>{try{const N=window.__NB_IH__,c=col();if(N&&N.screen&&N.screen.on()&&c&&q(c,':scope>.nb-ih-msg'))N.screen.say(t);else if(typeof showRuleToast=='function')showRuleToast(t)}catch(e){}},0)}
  function setW(W2,o){
    const s=S(),c=col();try{pushUndo()}catch(e){}
    s.ringWidth=W2;s.strips=o.map(x=>({material:x.material,width:x.width}));s.selectedStrip=-1;
    try{if(c)renderComposePanel(c)}catch(e){console.error('redesign inlays:',e)}try{renderRing()}catch(e){}try{updatePrice()}catch(e){}
    try{(c||document.body).dispatchEvent(new Event('change'))}catch(e){}
  }
  const nxt=(w,d)=>{const r=RW(),k=(w-r.min)/r.step,i=Math.round(k);return r2(Math.abs(k-i)<1e-6?w+d*r.step:+r.min+(d>0?Math.ceil(k):Math.floor(k))*r.step)};
  function typed(K,n){
    const s=S(),r=RW(),W=+s.ringWidth;let v=parseFloat(n.value);if(!(v>0)||Math.abs(v-W)<=eps()){n.value=W;return}
    v=r2(Math.min(Math.max(Math.round(v/r.step)*r.step,+r.min),+r.max));if(Math.abs(v-W)<=eps()){n.value=W;return}
    const d=v>W?1:-1;let cur=s.strips,w=W,t='';
    while(Math.abs(w-v)>eps()){const w2=nxt(w,d),o=fitW(K,cur,w,w2);if(!o){t=why(d,w,w2);break}cur=o;w=w2}
    if(w!=W)setW(w,cur);else n.value=W;tell(t);
  }
  (()=>{try{if(typeof pushUndo!='function'||typeof undoAction!='function'||typeof undoStack=='undefined')return;
    const pu=pushUndo,ua=undoAction;
    pushUndo=function(){const r=pu.apply(this,arguments);try{const s=S(),e=undoStack[undoStack.length-1];if(s&&e&&typeof e=='object'&&e.rw==null){e.rw=s.ringWidth;Promise.resolve().then(()=>{try{if(e.rwA==null)e.rwA=+S().ringWidth}catch(x){}})}}catch(x){}return r};
    undoAction=function(){try{const s=S(),e=undoStack[undoStack.length-1];if(s&&e&&typeof e.rw=='number'&&(e.rwA==null||Math.abs(e.rwA-s.ringWidth)<=eps())&&Math.abs(e.rw-s.ringWidth)>eps())s.ringWidth=e.rw}catch(x){}return ua.apply(this,arguments)};
  }catch(e){}})();

  function topLine(wc){
    const n=q(wc,'input[type=number]');if(!n||q(wc,'.nb-ib'))return;
    [...wc.children].forEach(c=>{if(c!=n&&c!=n.nextElementSibling)hide(c)});
    if(I('band_label'))wc.prepend(el('span','nb-rw-t',I('band_label')));
    const K=wk();
    if(K){const s=S(),W=+s.ringWidth,
        mk=(x,k,d,a)=>{const W2=nxt(W,d),o=fitW(K,s.strips,W,W2),b=btn('nb-ib',x,k,()=>{const K2=wk();if(o&&K2&&+S().ringWidth==W)setW(W2,o);else tell(why(d,W,W2))},a);
          if(o)b.title=n.title;else{at(b,{'aria-disabled':'true',title:why(d,W,W2)});b.style.opacity='.45';b.style.cursor='default'}return b};
      n.before(mk('−','rw-',-1,I('ring_narrower')));(n.nextElementSibling||n).after(mk('+','rw+',1,I('ring_wider')));wc.classList.add('nb-rw');
      wc.addEventListener('change',e=>{const K2=wk();if(e.target!==n||!K2)return;e.stopImmediatePropagation();typed(K2,n)},!0);
      return}
    const st=+B().ring_width.step,v=+n.value,go=d=>{const x=pre()?r2(+n.value+d*st):nxt(+n.value,d);if(x<n.min-eps()||x>n.max- -eps())return;n.value=x;n.dispatchEvent(new Event('change',{bubbles:!0}))},
      m=btn('nb-ib','−','rw-',()=>go(-1),I('ring_narrower')),p=btn('nb-ib','+','rw+',()=>go(1),I('ring_wider'));
    const lo=pre()?v-st:nxt(v,-1),hi=pre()?v+st:nxt(v,1);m.disabled=n.disabled||lo<n.min-eps();p.disabled=n.disabled||hi>n.max- -eps();    m.title=p.title=n.title;
    n.before(m);(n.nextElementSibling||n).after(p);wc.classList.add('nb-rw');
  }

  function band(cp,add){
    const s=S(),W=+s.ringWidth,fr=freeW(),n=s.strips.length,gh=q(cp,':scope>div[title]:not(.strip-block)');
    cp.classList.add('nb-band');cp.style.setProperty('--n',n+!!gh);cp.classList.toggle('nb-plain',!n);if(!n){cp.style.setProperty('--nb-base',look(s.baseMetal));at(cp,{role:'img','aria-label':nbN(s.baseMetal)+', '+f(W)+' mm · '+I('role_whole')})}
    qa(cp,':scope>.strip-block').forEach((b,i)=>{const x=s.strips[i];if(!x)return;const c=x.material==CH;
      b.style.flex=x.width+' 1 0';if(!c)b.style.background=look(x.material);b.classList.toggle('nb-qch',c);b.classList.toggle('nb-last',i==n-1&&fr<=eps());
      at(b,{role:'button',tabindex:0,'data-nb5k':'b'+i,'aria-label':(c?'?':nbN(x.material))+', '+f(x.width)+' mm','aria-pressed':s.selectedStrip==i});
      const r=q(b,'.s-remove');if(r)at(r,{'aria-label':I('remove')})});
    if(gh){gh.className='nb-free';gh.style.flex=fr+' 1 0';at(gh,{role:'button',tabindex:0,'data-nb5k':'free','aria-label':f(fr)+' mm '+I('free_word')})}
    const l=n&&at(el('div','nb-blab'),{'aria-hidden':'true'}),g=el('div','nb-gaps'),R=cp.getBoundingClientRect(),bl=qa(cp,':scope>.strip-block');
    if(l){l.style.setProperty('--n',n+!!gh);s.strips.concat(gh?[{width:fr,f:1}]:[]).forEach(x=>{const e=el('span',x.f?'nb-blab-f':'',f(x.width));e.style.flex=x.width+' 1 0';l.append(e)})}
    if(pre()||!add||add.disabled)return[l];
    const sm=+B().strip_width.min,x2=i=>i<0?50:(bl[i].getBoundingClientRect().right-R.left)/R.width*100,o=(p,i,t)=>{const b=btn('nb-gap'+(t?' nb-solo':''),t||'',i<0?'gend':'g'+i,()=>{
        if(i<0)return add.click();gap={i,p:s.selectedStrip};s.selectedStrip=i;openAddStripModal()},t?'':(I('add_after',{material:s.strips[p]&&s.strips[p].material})||I('add_at_spot')));    b.style.left=Math.min(94,Math.max(6,x2(p)))+'%';g.append(b)};
    let bm=0;try{bm=getBaseMetalMinWidth()}catch(e){}
    if(!n){if(I('add_here'))o(-1,-1,I('add_here'))}
    else s.strips.forEach((x,i)=>{const y=s.strips[i+1];if(!y)o(i,-1);else if(isM(y.material)&&x.material!=CH&&fr>=sm+(isM(x.material)?0:bm)-eps())o(i,i)});
    return[l,g.firstChild&&g];
  }

  function sum(){
    const s=S(),W=+s.ringWidth,fr=freeW(),u=r2(W-fr),full=fr<=eps(),
      l1=full?I('used_full',{mm:f(u),ring:f(W)}):I('used_line',{mm:f(u),ring:f(W),free:f(fr)});
    if(!l1)return null;
    const e=el('div','nb-iu'),ps=el('div','nb-iu-ps'),sr=[],
      pc=(nm,w,m,c)=>{const x=el('span','nb-iu-p'+(c?' '+c:'')),i=el('i');if(m)i.style.background=look(m);x.append(i,el('span',null,nbN(nm)+' '),el('b',null,f(w)));ps.append(x);const a=I('piece_aria',{material:nm,width:f(w)});if(a)sr.push(a)};
    s.strips.forEach(x=>pc(x.material==CH?'?':x.material,x.width,x.material!=CH&&x.material,x.material==CH?'nb-iu-q':''));
    if(!full&&I('free_name'))pc(I('free_name'),fr,null,'nb-iu-f');
    e.append(el('div','nb-iu-t',l1),ps);
    return at(e,{role:'img','aria-label':l1.split(' · ').join(', ')+(sr.length?': '+sr.join(', '):'')});
  }

  function editor(i,c){
    const s=S(),x=s.strips[i],k=kind(i),W=window.__V2_WIDTHS__,n=s.strips.length,st=stepOf(x.material),ed=at(el('div','nb-ed'),{role:'group','aria-label':nbN(x.material)}),
      h=el('div','nb-ed-h'),sw=el('span','nb-sw'),tx=el('span'),set=v=>{if(W&&W.apply(i,v)&&S().strips[i])select(i)},
      bx=at(el('input'),{inputmode:'decimal','data-nb5k':'ew','aria-label':I('width_aria')}),lb=el('label','nb-num'),rw=el('div','nb-step'),acts=el('div','nb-acts'),
      a=(key,cl,fn,d)=>{if(I(key)){const b=btn('nb-btn '+cl,I(key),'e'+key,fn);b.disabled=!!d;acts.append(b)}},
      mi=btn('nb-ib','−','e-',()=>set(r2(x.width-st)),I('narrower')),pl=btn('nb-ib','+','e+',()=>W&&set(W.plusWant(i)),I('wider'));
    sw.style.background=look(x.material);tx.append(el('b',null,nbN(x.material)),el('small',null,[role(i),I('min_width',{mm:f(minOf(i))})].filter(Boolean).join(' · ')));h.append(sw,tx);
    bx.value=f(x.width);bx.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter'){e.preventDefault();bx.onchange()}else if(e.key=='Escape')bx.value=f(x.width)};
    bx.onchange=()=>{const v=parseFloat(bx.value);v>0&&Math.abs(v-x.width)>eps()?set(v):bx.value=f(x.width)};
    lb.append(bx,el('span','nb-u','mm'));
    mi.disabled=x.width-st<minOf(i)-eps();if(W){const p=W.plan(i,W.plusWant(i));pl.disabled=p.error!==undefined||!p.changed}
    rw.append(mi,lb,pl);ed.append(h,rw);
    if(k=='inlay'){const r=qa(c,'.v2-strip-rows>.v2-strip-row:not(.v2-row-ghost)')[i],mv=r?qa(qa(r,'.v2-row-group')[0]||r,'.v2-row-btn'):[],
        mo=d=>{const nm=x.material,sg=JSON.stringify(S().strips),b=d<0?mv[0]:mv[1];b.click();const st=S().strips;if(JSON.stringify(st)==sg)return select(i);const c2=st.map((y,j)=>y.material==nm?j:-1).filter(j=>j>=0);if(c2.length)select(c2.reduce((a,j)=>(d<0?j<i:j>i)&&Math.abs(j-i)<Math.abs(a-i)?j:a,c2[0]))};
      a('move_left','nb-mvl',()=>mo(-1),!mv[0]||mv[0].disabled);a('move_right','nb-mvr',()=>mo(1),!mv[1]||mv[1].disabled);
      qa(c,'.strip-arrows .strip-arrow').forEach(b=>{const l=/left/i.test(b.title);a('slide',l?'nb-sll':'nb-slr',()=>b.click());const z=acts.lastChild;if(z&&I(l?'slide_left':'slide_right'))at(z,{'aria-label':I(l?'slide_left':'slide_right')})});
      a('change_material','',()=>{const e=q(c,'.strip-edit-btn');e?e.click():openEditStripModal(i)});
      a('remove','nb-bad',()=>{const b=qa(c,'.composer-strips>.strip-block')[i],r=b&&q(b,'.s-remove');if(r)r.click()});
    }else if(k=='edge'&&edge(0)&&n>1){const z=rgt();if(z!=null)a('make_edges_equal','',equal,Math.abs(s.strips[0].width-z)<=eps())}
    a('done','nb-done',()=>select(-1));ed.append(acts);return ed;
  }
  const rgt=()=>{const s=S(),n=s.strips.length,fr=freeW();return n>2&&edge(n-1)&&fr<=eps()?s.strips[n-1].width:!edge(n-1)&&fr>eps()?fr:null};
  function equal(){
    const s=S(),n=s.strips.length,st=stepOf(s.baseMetal),z=rgt(),t=r2(s.strips[0].width+z),h=r2(Math.floor(t/2/st+1e-9)*st),p=s.strips.map(x=>({...x}));
    p[0].width=h;if(z!=freeW())p[n-1].width=r2(t-h);const why=validateProposedStrips(p);if(why)return showRuleToast(why);
    pushUndo();s.strips=p;redraw();renderRing();updatePrice();
  }

  function dress(key){
    const c=col(),s=S();if(!c||!on()||!s||!Array.isArray(s.strips))return;hdr();
    const k=x=>q(c,':scope>'+x),wc=k('.width-control'),cp=k('.composer-strips'),ac=k('.composer-actions');
    if(!cp||!ac||cp.classList.contains('nb-band'))return;
    const rows=k('.v2-strip-rows'),ar=k('.strip-arrows'),sl=s.selectedStrip,n=s.strips.length,fr=freeW();
    if(wc)topLine(wc);
    if(window.__NB_IH__&&__NB_IH__.screen&&__NB_IH__.screen.on()){const t=key&&q(c,'[data-nb5k="'+key+'"]');if(t&&!t.disabled)t.focus({preventScroll:!0});return}
    ac.classList.add('nb-tools');
    if(wc)wc.after(ac);ac.after(cp);
    const[lb,gp]=band(cp,q(ac,'.btn-gold')),r={l:cp},us=(n||!pre())?sum():null;put(r,lb);put(r,gp);put(r,us);
    const rw=k('.remaining-width');put(r,rw);if(us&&rw){hide(rw);at(rw,{'aria-hidden':'true'})}    qa(c,':scope>.validation-msg,:scope>#v2-edge-note').forEach(e=>{put(r,e);if(e.classList.contains('info')&&fr>eps()&&e.textContent.indexOf(f(fr).replace(/^\d+$/,m=>m+'.'))>=0&&/remaining/.test(e.textContent))hide(e)});
    if(!pre()&&sl>=0&&s.strips[sl]&&s.strips[sl].material!=CH){put(r,editor(sl,c));hide(ar);if(ar)hide(ar.nextElementSibling)}
    else if(!pre()){const t=el('div','nb-tap'),a=I(n?'tap_strip':'tap_plain'),b=I(n?'tap_plus':'tap_designs'),em=!n&&q(cp,':scope>div:not([class])');
      if(a)t.append(el('b',null,a));if(b&&(!n||gp))t.append(el('span',null,b));
      if(em){em.className='nb-emp';em.removeAttribute('style');t.append(em)}
      qa(c,':scope>p:not([class])').forEach(p=>{t.append(p);if(n)hide(p)});if(t.firstChild)put(r,t)}
    put(r,k('.staff-item-prices'));
    if(rows){put(r,rows);qa(rows,'.v2-strip-row').forEach((w,i)=>{const nm=q(w,'.v2-row-name');if(!nm)return;
      if(w.classList.contains('v2-row-ghost'))return at(nm,{'data-nb-role':[I('free_word'),I('role_rest')].filter(Boolean).join(' · ')});    if(!s.strips[i])return;
      const t=kind(i);w.classList.toggle('nb-row-e',t!='inlay');at(nm,{'data-nb-role':t=='edge'?I('role_edge'):t=='pin'?I('role_between'):role(i)})})}
    const t=key&&q(c,'[data-nb5k="'+key+'"]');if(t&&!t.disabled)t.focus({preventScroll:!0});
  }

  let done=0;
  function start(){
    if(!done&&typeof renderComposePanel=='function'){done=1;const inner=renderComposePanel;
      renderComposePanel=function(){const a=document.activeElement,c=col(),key=a&&c&&c.contains(a)?a.dataset.nb5k:null,r=inner.apply(this,arguments);
        Promise.resolve().then(()=>{try{dress(key)}catch(e){console.error('redesign inlays:',e)}});return r}}
    const h=document.getElementById('acc-body-compose'),ov=document.getElementById('addStripModal');
    if(h){h.addEventListener('click',e=>{if(!on()||pre())return;const t=e.target,b=t.closest('.composer-strips>.strip-block');if(!b||t.closest('.s-remove'))return;
        const i=qa(b.parentNode,':scope>.strip-block').indexOf(b),x=S().strips[i];if(!x||x.material==CH)return;e.preventDefault();e.stopPropagation();select(i)},!0);
      h.addEventListener('keydown',e=>{const t=e.target;if(on()&&(e.key=='Enter'||e.key==' ')&&t.matches('.nb-band>[role=button]')){e.preventDefault();t.click()}})}
    if(ov)new MutationObserver(()=>{if(ov.classList.contains('open')||!gap)return;const g=gap,s=S();gap=null;if(s.selectedStrip==g.i){s.selectedStrip=g.p;redraw()}}).observe(ov,{attributes:!0,attributeFilter:['class']});
    new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(n=>{const c=n.classList;if(c)at(n,{role:c.contains('rule-toast')?'alert':c.contains('v2-ok-toast')?'status':''})}))).observe(document.body,{childList:!0});
  }
  document.readyState=='loading'?document.addEventListener('DOMContentLoaded',start):start();
  window.__NB_INLAYS__={dress,equal};
})();
(function(){
  const N=window.__NB5__;if(!N)return;
  const{S,B,on,q,qa,T,el,at,btn,f,r2,eps,look}=N,D=(k,v)=>T('inlay_dialog',k,v),
    ov=()=>document.getElementById('addStripModal'),inn=()=>document.getElementById('addStripModalInner'),
    isM=n=>{try{return isMetal(n)}catch(e){return!1}},
    mat=c=>{const t=nbK(((c&&q(c,'.name'))||{}).textContent||'');if(DATA.m[t])return t;for(let k=t.lastIndexOf(' (');k>0;k=t.lastIndexOf(' (',k-1))if(DATA.m[t.slice(0,k)])return t.slice(0,k);return null},
    minOf=n=>{const b=B(),x=(DATA.m[n]||{}).mi||{};let m;try{m=isM(n)?metalStripMin(n):x.solid_inlay||x.inlay_swarf||b.material_default_min_width}catch(e){}return Math.max(parseFloat(m)||0,b.strip_width.min)},
    ev=(e,t)=>e.dispatchEvent(new Event(t,{bubbles:!0}));
  let opener=null;

  function live(m,ed,pk,w){
    const s=S(),W=+s.ringWidth,st=s.strips.map(x=>({m:x.material,w:x.width}));let bm=0,sg;try{bm=getBaseMetalMinWidth()}catch(e){}
    if(ed>=0){sg=st.slice();sg[ed]={m:pk||st[ed].m,w,n:1}}
    else{const p=s.selectedStrip>=0?s.selectedStrip+1:st.length,rm=W-st.reduce((a,x)=>a+x.w,0),au=(!st.length||(p>0&&!isM(st[p-1].m)))&&rm-w>=bm&&!(pk&&isM(pk));
      sg=st.slice(0,p).concat(au?[{m:s.baseMetal,w:bm,a:1}]:[],[{m:pk,w,n:1,g:!pk}],st.slice(p))}
    const fr=r2(W-sg.reduce((a,x)=>a+x.w,0)),bx=el('div','nb-live'),cp=el('div','nb-cap'),bd=at(el('div','nb-lband'),{role:'img','aria-label':D('band_aria',{ring:f(W)})}),ky=at(el('div','nb-key'),{'aria-hidden':'true'});
    cp.append(el('b',null,pk?nbN(pk)+' · '+f(w)+' mm':D('new_strip')),el('span',null,D('free_of',{free:f(Math.max(0,fr)),ring:f(W)})));
    sg.concat(fr>eps()?[{w:fr,f:1}]:[]).forEach(x=>{const i=el('i',x.f?'nb-fr':x.g?'nb-new nb-gh':x.n?'nb-new':x.a?'nb-auto':'');i.style.flex=x.w+' 1 0';if(x.m&&!x.g)i.style.background=look(x.m);bd.append(i)});
    [['new_strip','new'],['key_auto','auto',{base:s.baseMetal}],['key_free','fr']].forEach(([k,c,v])=>{if(D(k,v))ky.append(el('span','nb-k-'+c,D(k,v)))});
    const ru=at(el('div','nb-ruler'),{'aria-hidden':'true'});for(let v=0;v<W-.6;v+=2){const s=el('span',null,f(v));s.style.left=(v/W*100)+'%';ru.append(s)}const e=el('span','nb-ru-end',T('common','mm',{mm:f(W)})||f(W));ru.append(e);
    bx.append(cp,bd,ru,ky);qa(m,':scope>.validation-msg.info').forEach(i=>bx.append(i));return bx;
  }

  function dress(){
    const m=inn();if(!m||!on()||!ov().classList.contains('open'))return;
    const h3=q(m,':scope>h3'),ht=h3?h3.textContent:'',ad=/^Add an Inlay Strip/.test(ht),em=ht.match(/^Edit Strip (\d+)/),ok=!!(ad||em);
    m.classList.toggle('nb-d5',ok);ov().classList.toggle('nb-d5o',ok);if(!ok||q(m,':scope>.nb-live'))return;
    const ih=window.__NB_IH__&&__NB_IH__.picker&&__NB_IH__.picker.dress?__NB_IH__.picker.dress(m):null;
    const pk=ih?ih.mat:mat(q(m,'.mat-card.selected')),inp=q(m,'.width-picker input[type=number]'),w=ih?ih.w:inp?+inp.value:0,b=B(),
      sr=q(m,'.mat-search'),tm=sr?sr.value.trim().toLowerCase():'',gr=q(m,':scope>.mat-grid'),cs=gr?qa(gr,':scope>.mat-card'):[],ft=m.lastElementChild;
    at(m,{role:'dialog','aria-modal':'true','aria-labelledby':'nbDlgT'});h3.id='nbDlgT';h3.after(ih?ih.head:live(m,em?em[1]-1:-1,pk,w));
    const gs=q(m,':scope>.mat-groups');if(gs&&sr){const ae=document.activeElement,w=el('div','nb-gs');gs.before(w);w.append(gs,sr);if(ae&&ae!=document.activeElement&&w.contains(ae))ae.focus({preventScroll:!0})}    
    if(tm&&D('clear_search'))sr.after(btn('nb-clr','×','',()=>{sr.value='';ev(sr,'input');q(inn(),'.mat-search').focus()},D('clear_search')));
    if(gr&&window.__NB_IA__)__NB_IA__.cards(gr,mat);
    const t0=q(gr||m,'.mat-card.selected')||cs[0];if(gr)at(gr,{role:'group','aria-label':(q(m,'.nb-sg-btn')||{}).textContent});
    cs.forEach(c=>{at(c,{role:'button',tabindex:c==t0?0:-1,'aria-pressed':c.classList.contains('selected')});const n=mat(c);if(!n)return;
      if(!q(c,'.nb-mat-s')){let g=DATA.m[n].g;try{g=metalGroupLabel(g)}catch(e){}c.dataset.nbSub=[g,T('inlays','min_width',{mm:f(minOf(n))})].filter(Boolean).join(' · ')}
      const t=q(c,'.nb-mat-n')||q(c,'.name'),x=t.firstChild,i=tm&&x&&x.nodeType==3?x.nodeValue.toLowerCase().indexOf(tm):-1;
      if(i>=0){const r=x.splitText(i),k=el('mark');r.splitText(tm.length);r.before(k);k.append(r)}});
    if(gr&&!cs.length&&D('no_match'))gr.append(el('p','nb-none',D('no_match')));
    const wb=!ih&&inp&&inp.closest('.width-picker');
    if(wb){const lo=pk?minOf(pk):+b.strip_width.min,hi=+inp.max,sl=at(el('input','nb-wsl'),{type:'range',min:lo,max:Math.max(lo,hi),'data-nb5k':'sl','aria-label':(wb.previousElementSibling||{}).textContent});
      sl.step=parseFloat(((b.rules||{}).width_increment_materials||{})[pk])||b.strip_width.step;sl.value=w;sl.disabled=!pk||hi<lo;
      sl.oninput=()=>{inp.value=sl.value};sl.onchange=()=>{inp.value=sl.value;ev(inp,'input');ev(inp,'change')};
      wb.append(sl);if(D('smallest',{mm:f(lo)}))wb.append(el('span','nb-small',D('smallest',{mm:f(lo)})));
      if(!pk&&!em&&D('width_hint'))wb.parentNode.firstElementChild.append(el('span','nb-wh',D('width_hint')))}
    const rd=ih?ih.ready:pk&&w>=minOf(pk)-eps()&&(!inp||w<=+inp.max+eps()),st=at(el('p','nb-dst'+(rd?' nb-dok':''),ih?ih.status:!pk?D('todo_material'):rd?D('ready',{material:pk,width:f(w)}):D('todo_width')),{role:'status'});
    if(st.textContent&&ft)ft.before(st);
    if(ft&&!ft.__nb){ft.__nb=1;ft.classList.add('nb-foot');ft.addEventListener('click',e=>{const g=q(ft,'.btn-gold');if(e.target!=ft||!g||!g.disabled)return;
      const r=g.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
      if(!q(inn(),'.mat-card.selected')&&D('pick_first'))showRuleToast(D('pick_first'));const t=q(inn(),':scope>.mat-grid');if(t){t.classList.remove('nb-flash');void t.offsetWidth;t.classList.add('nb-flash')}})}
  }

  function start(){
    const m=inn(),o=ov();if(!m||!o)return;
    new MutationObserver(()=>Promise.resolve().then(()=>{try{dress()}catch(e){console.error('redesign dialog:',e)}})).observe(m,{childList:!0});
    new MutationObserver(()=>{if(!on())return;if(o.classList.contains('open')){if(!opener)opener=document.activeElement;dress();const s=matchMedia('(pointer:fine)').matches?q(m,'.mat-search'):(m.tabIndex=-1,m);if(s&&!m.contains(document.activeElement))s.focus({preventScroll:!0})}
      else if(opener){const b=opener;opener=null;if(document.contains(b))b.focus({preventScroll:!0})}}).observe(o,{attributes:!0,attributeFilter:['class']});
    m.addEventListener('keydown',e=>{const c=e.target;if(!c.matches('.mat-card'))return;if(e.key=='Enter'||e.key==' '){e.preventDefault();c.click();return}
      const l=qa(m,'.mat-grid>.mat-card'),i=l.indexOf(c),k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key],j=e.key=='Home'?0:e.key=='End'?l.length-1:k?Math.max(0,Math.min(l.length-1,i+k)):-1;
      if(j<0)return;e.preventDefault();c.tabIndex=-1;l[j].tabIndex=0;l[j].focus()});
    addEventListener('keydown',e=>{if(e.key!='Escape'||!on()||!o.classList.contains('open'))return;const l=document.getElementById('swatchLightbox');
      if((l&&l.classList.contains('open'))||(window.__V2_INLAY_GROUPS__&&__V2_INLAY_GROUPS__.isOpen()))return;o.classList.remove('open')},!0);
  }
  document.readyState=='loading'?document.addEventListener('DOMContentLoaded',start):start();
  window.__NB_DLG__=dress;
})();
(function(){
  const N=window.__NB5__;if(!N)return;
  const{S,B,on,q,qa,T,el,at,btn,hdr}=N,L=(k,v)=>T('sleeve',k,v),host=()=>document.getElementById('acc-body-sleeve'),
    no=n=>{const e=B().engraving||{},g=e.unavailable_sleeve_groups||(e.unavailable_sleeve_group?[e.unavailable_sleeve_group]:[]),m=DATA.m[n];return!!m&&(g.includes(m.g)||(e.unavailable_sleeve_materials||[]).includes(n))},
    nm=c=>{const t=nbK((q(c,'.name')||{}).textContent||'').trim();return DATA.m[t]?t:''},
    cl=n=>{try{return getColor(n)}catch(e){return'#999'}},
    fo=k=>{const f=q(host(),'[data-nb5k="'+k+'"]');if(f)f.focus()},
    svg=(o,i)=>'<svg viewBox="0 0 120 70"><ellipse cx="60" cy="40" rx="54" ry="26" fill="'+o+'"/><ellipse cx="60" cy="30" rx="54" ry="26" fill="'+o+'" stroke="#0004"/><ellipse cx="60" cy="30" rx="44" ry="19" fill="'+i+'"/><ellipse cx="60" cy="33" rx="40" ry="15" fill="#0002"/></svg><svg viewBox="0 0 120 70"><rect x="4" y="52" width="112" height="16" rx="3" fill="#e8c4a8"/><path d="M14 14h92l6 10v18H8V24z" fill="'+o+'" stroke="#0004"/><rect x="8" y="42" width="104" height="9" fill="'+i+'" stroke="#0004"/></svg>';
  let tab,term='',chip=null;
  const sum=l=>l.reduce((a,x)=>a+x.width,0),eps=()=>B().width_epsilon||.01,
    edgeMin=(n,sl)=>{const m=DATA.m[n];return m&&m.mi&&(isMetalGroup(n)||m.g===B().groups.mokume_composite)?Number(n===sl?m.mi.edge_same_sleeve:m.mi.edge_diff_sleeve)||0:0},
    closed=()=>{const s=S(),b=s.baseMetal,C=(s.strips||[]).map(x=>({material:x.material,width:x.width})),r=s.ringWidth-sum(C),z=C[C.length-1];if(z&&r>eps()){if(z.material===b)z.width+=r;else C.push({material:b,width:r})}
      for(let p,n=0;n++<2&&(p=metalEdgeProblem(C));)C[p.side=='left'?'unshift':'push']({material:b,width:0});
      const hd=Number((B().rules.hard_edge_base_metals||{})[b])||0;all=hd&&!C.some((x,i)=>i&&i<C.length-1&&x.material===b&&x.width>=hd-eps()),miss=x=>x&&x.material!==b&&(all||needsMetalEdges(x.material));if(miss(C[0]))C.unshift({material:b,width:0});if(miss(C[C.length-1]))C.push({material:b,width:0});
      return C},
    edgeFault=()=>{const s=S(),st=s.strips||[],b=s.baseMetal,sl=s.sleeve||b;
      if(sl===b||!st.length||!st.every(x=>x&&typeof x.width=='number'&&DATA.m[x.material])||!st.some(x=>x.material!==b)||isPrecutBase())return null;
      const x=(C=>[C[0],C[C.length-1]])(closed()).find(x=>x.width<edgeMin(x.material,sl)-eps());
      return x?{m:x.material,sl,min:edgeMin(x.material,sl)}:null},
    fits=(l,w)=>{const s=S(),o=s.ringWidth;s.ringWidth=w;try{const X=(window.__NB_IH__||{}).widths;return!validateProposedStrips(l.map(x=>({...x})))&&!(X&&X.extra&&X.extra(l))}catch(e){return false}finally{s.ringWidth=o}},
    cures=()=>{const s=S(),b=s.baseMetal,sl=s.sleeve,C=closed(),z=()=>C.length-1;
      const lack=[0,z()].map(i=>Math.max(0,edgeMin(C[i].material,sl)-C[i].width)),need=lack[0]+lack[1],q=B().strip_width.step,R=B().ring_width;
      const wide=()=>{for(let w=s.ringWidth+R.step;w<=R.max+eps();w+=R.step){const more=w-s.ringWidth-need;if(more<-eps())continue;
          const l=C.map(x=>({...x}));l[0].width+=lack[0]+Math.floor(more/2/q)*q;l[z()].width+=lack[1]+more-Math.floor(more/2/q)*q;if(fits(l,w))return true}return false},
        thin=()=>{const l=C.map(x=>({...x}));l[0].width+=lack[0];l[z()].width+=lack[1];let n=need;
          while(n>eps()){let best=-1;for(let i=1;i<z();i++)if(l[i].material!==b&&l[i].width>q+eps()&&(best<0||l[i].width>l[best].width)){const t=l.map(x=>({...x}));t[i].width-=q;if(!validateOne(t[i]))best=i}
            if(best<0)return false;l[best].width-=q;n-=q}
          return fits(l,s.ringWidth)};
      return{wide:wide(),thin:thin()}},
    validateOne=x=>{const m=(DATA.m[x.material]||{}).mi||{},n=isMetalGroup(x.material)?Number(m.edge_same_sleeve)||0:Number(m.solid_inlay||m.inlay_swarf)||0;return x.width<n-eps()},
    edgeSays=f=>'A '+f.m+' edge that differs from the '+f.sl+' sleeve must be at least '+f.min+'mm wide.',
    cureText=()=>{const c=cures();return(c.wide&&c.thin?'Choose a wider ring or a thinner inlay.':c.wide?'Choose a wider ring.':c.thin?'Choose a thinner inlay.':'Choose \u201c'+(L('tab_same')||'Same as outside')+'\u201d for the inside of your ring.')};
  const edgeNote=h=>{qa(h,'.nb-edge5').forEach(e=>e.remove());const f=edgeFault(),V=window.__NB_IHN__,t=f?edgeSays(f):V&&V.says&&V.says();if(!t)return;const e=at(el('p','nb-warn5 nb-edge5 nb-s5',nbN(t)+(f?' '+cureText():'')),{role:'alert'}),bar=document.getElementById('nbStepBar');
    let s=h;while(s&&s!==document.body&&!(/auto|scroll/.test(getComputedStyle(s).overflowY)&&s.scrollHeight>s.clientHeight+1))s=s.parentElement;
    const end=s&&s!==document.body?s.getBoundingClientRect().bottom:innerHeight,top=bar&&bar.getClientRects().length?bar.getBoundingClientRect().top:end;
    e.style.cssText='position:sticky;z-index:3;box-shadow:0 2px 12px rgba(0,0,0,.18);bottom:'+Math.max(8,Math.round(end-top+8))+'px';h.append(e)};
  (window.__NB_IH__=window.__NB_IH__||{}).edgeCure=t=>{try{const f=edgeFault();return f&&edgeSays(f)===t?' '+cureText():''}catch(e){return''}};
  window.__NB_IH__.edgeText=()=>{try{const f=edgeFault();return f?edgeSays(f):null}catch(e){return null}};
  window.__NB_IH__.edgeNote=()=>{const h=host();if(h&&on()&&q(h,'.nb-cap5'))edgeNote(h)};

  function dress(){
    const h=host(),s=S();if(!h||!on()||!s)return;hdr();
    qa(h,'.nb-s5').forEach(e=>e.remove());qa(h,'.nb-x').forEach(e=>e.classList.remove('nb-x'));
    const k=x=>q(h,':scope>'+x),add=(e,r,a)=>{e.classList.add('nb-s5');a?r.after(e):r.before(e);return e},
      bs=s.baseMetal,sl=s.sleeve||bs,h2=k('h2'),gp=k('.mat-groups'),gd=k('.mat-grid');if(!h2||!gp||!gd)return;
    const cp=el('div','nb-cap5'),l1=el('p'),fg=at(el('div','nb-figs'),{'aria-hidden':'true'});
    l1.append(el('b',null,L('caption_inside',{sleeve:sl})));if(sl==bs&&L('caption_default'))l1.append(el('span','nb-tag',L('caption_default')));
    fg.innerHTML=svg(cl(bs),cl(sl));cp.append(fg,l1,el('p',null,L('caption_outside',{base:bs})));if(no(sl)&&L('caption_no_engraving'))cp.append(el('p','nb-ne5',L('caption_no_engraving')));    add(cp,h2);
    const m=!q(h2,'.nb-opt')&&h2.textContent.match(/^(.*?)\s*\((.+)\)\s*$/);if(m){const t=el('span','nb-opt');t.append(el('i',null,'('),m[2],el('i',null,')'));h2.textContent=m[1]+' ';h2.append(t)}
    if(L('subtitle'))add(el('p','nb-sub',L('subtitle')),k('.panel-desc')||h2,1);
    const tb=qa(gp,'.mat-group-btn'),sh=tb.filter(b=>b.style.display!='none'),g=((tb.find(b=>b.classList.contains('active'))||{}).dataset||{}).g;
    if(g!=tab){tab=g;term='';chip=null}gp.classList.add('nb-x');
    if(sh.length>1){const sg=at(el('div','nb-seg'),{role:'group','aria-label':L('tabs_aria')}),K={default:'tab_same',metals:'tab_metal',woods:'tab_wood',other:'tab_special'};
      if(L('inside_label'))add(el('p','nb-label',L('inside_label')),gp);
      tb.forEach(b=>{const x=b.dataset.g;sg.append(at(btn('nb-sg5',L(K[x])||b.textContent,'t'+x,()=>{b.click();dress();fo('t'+x)}),{'aria-pressed':b.classList.contains('active')}))});add(sg,gp)}
    const cs=qa(gd,':scope>.mat-card');
    if(tab=='default'){if(sh.length>1&&L('same_help',{base:bs})){gd.classList.add('nb-x');add(el('p','nb-help',L('same_help',{base:bs})),gd)}}
    else{gd.classList.add('nb-tray');
      if(tab=='woods')try{cs.filter(c=>POPULAR_WOODS.has(nm(c))).reverse().forEach(c=>gd.prepend(c))}catch(e){}
      const tp=add(el('div','nb-trayh'),gd),ct=el('p','nb-count'),no5=add(el('p','nb-none5'),gd,1),nt=add(at(el('p','nb-note5'),{'data-tag':L('note_tag')}),no5,1),sk=tab=='woods'?'search_woods':'search_materials';
      if(tab=='other'){const gs=[...new Set(cs.map(c=>(DATA.m[nm(c)]||{}).g).filter(Boolean))].sort(),ch=at(el('div','nb-chips'),{role:'group','aria-label':L('groups_aria')});
        [null].concat(gs).forEach(x=>{let t=x;try{t=x==null?L('group_all',{count:cs.length}):metalGroupLabel(x)}catch(e){}
          if(t)ch.append(at(btn('nb-chip',t,'c'+x,()=>{chip=x;dress();fo('c'+x)}),{'aria-pressed':chip==x}))});tp.append(ch)}
      if(cs.length>8&&L(sk)){const i=at(el('input','nb-find'),{type:'search',placeholder:L(sk),'aria-label':L(sk),'data-nb5k':'find'});i.value=term;i.oninput=()=>{term=i.value;fl()};tp.append(i)}
      tp.append(ct);
      const fl=()=>{let v=0,b=0;const t=term.trim().toLowerCase(),rk=nbRank(t);
        cs.forEach(c=>{const n=nm(c),ok=(!t||n.toLowerCase().includes(t) ||nbN(n).toLowerCase().includes(t) )&&(chip==null||(DATA.m[n]||{}).g==chip);c.classList.toggle('nb-x',!ok);if(rk||c.style.order)c.style.order=rk?rk(n):'';if(ok){v++;b+=no(n)}});
        ct.textContent=L(tab=='woods'?'popular_count':'count',{count:tab=='woods'?cs.length:v});no5.textContent=v?'':L('no_match',{query:t&&term.trim()});nt.textContent=v&&b==v?L('none_engravable'):''};
      cs.forEach(c=>{if(nbLong(nm(c)))q(c,'.name').classList.add('nb-snw')});
      cs.forEach(c=>{if(no(nm(c)))at(c,{'data-nb-ne':L('no_engraving')})});fl()}
    cs.forEach(c=>at(c,{role:'button',tabindex:0,'aria-pressed':c.classList.contains('selected'),'data-nb5k':'m'+nm(c)}));
    if(sl!=bs&&no(sl)&&L('engraving_notice',{sleeve:sl}))add(at(el('p','nb-warn5',[L('engraving_notice',{sleeve:sl}),L('engraving_keep',{base:bs})].filter(Boolean).join(' ')),{role:'note'}),k('.validation-msg')||gd,1);
    edgeNote(h);
  }

  let done=0;
  function start(){
    if(!done&&typeof renderSleevePanel=='function'){done=1;const inner=renderSleevePanel;
      renderSleevePanel=function(){const a=document.activeElement,h=host(),key=a&&h&&h.contains(a)?a.dataset.nb5k:null,r=inner.apply(this,arguments);
        Promise.resolve().then(()=>{try{dress();if(key)fo(key)}catch(e){console.error('redesign sleeve:',e)}});return r}}
    const h=host();if(h)h.addEventListener('keydown',e=>{const t=e.target;if((e.key=='Enter'||e.key==' ')&&t.matches('.mat-card')){e.preventDefault();t.click()}});
  }
  document.readyState=='loading'?document.addEventListener('DOMContentLoaded',start):start();
})();
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BandEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var Q = 4;
  function q(mm) { return Math.round(mm * Q); }
  function mm(u) { return u / Q; }
  function fmt(u) { return String(mm(u)) + 'mm'; }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  function createEngine(cfg) {
    cfg = cfg || {};
    var isMetal = cfg.isMetal || function () { return false; };
    var minWidth = cfg.minWidth || function () { return 1; };
    var needsMetal = cfg.needsMetal || function () { return false; };
    var mayBeEdge = cfg.mayBeEdge || function (n) { return !needsMetal(n); };
    var pairError = cfg.pairError || function () { return null; };
    var say = cfg.say || function (n) { return n; };
    var edgeMinFn = cfg.edgeMin || function () { return 0; };
    var stripMinFn = cfg.stripMin || function (s) { return minWidth(s.base); };
    var ringMin = q(cfg.ringMin == null ? 2 : cfg.ringMin), ringMax = q(cfg.ringMax == null ? 14 : cfg.ringMax), ringStep = q(cfg.ringStep == null ? 0.5 : cfg.ringStep);

    function inn(s) {
      var items = s.inlays.map(function (i) { return { id: i.id, mat: i.mat, w: q(i.w), x: q(i.x) }; });
      items.sort(function (a, b) { return a.x - b.x; });
      var S = { W: q(s.width), base: s.base, items: items, src: s };
      S.strip = q(stripMinFn(s)); S.edge = Math.max(q(edgeMinFn(s)), 0);
      return S;
    }
    function out(S) {
      var o = {}; for (var k in S.src) o[k] = S.src[k];
      o.width = mm(S.W); o.base = S.base;
      o.inlays = S.items.map(function (i) { return { id: i.id, mat: i.mat, w: mm(i.w), x: mm(i.x) }; });
      return o;
    }
    function clone(S) { var c = { W: S.W, base: S.base, src: S.src, strip: S.strip, edge: S.edge }; c.items = S.items.map(function (i) { return { id: i.id, mat: i.mat, w: i.w, x: i.x }; }); return c; }
    function gaps(S) {
      var g = [], pos = 0;
      for (var i = 0; i < S.items.length; i++) { g.push(S.items[i].x - pos); pos = S.items[i].x + S.items[i].w; }
      g.push(S.W - pos); return g;
    }
    function rule(S, a, b) {
      if (!a && !b) return { min: 0, zero: true };
      if (!a || !b) {
        var it = a || b, m = Math.max(S.strip, S.edge);
        return { min: m, zero: S.edge === 0 && mayBeEdge(it.mat), edge: true };
      }
      var touch = !pairError(a.mat, b.mat, S.base) && (!needsMetal(a.mat) || isMetal(b.mat)) && (!needsMetal(b.mat) || isMetal(a.mat));
      return { min: S.strip, zero: touch };
    }
    function rules(S) { var r = []; for (var i = 0; i <= S.items.length; i++) r.push(rule(S, S.items[i - 1] || null, S.items[i] || null)); return r; }
    function legal(g, r) { return g === 0 ? r.zero : g >= r.min; }
    function least(r) { return r.zero ? 0 : r.min; }
    function sumW(S) { return S.items.reduce(function (t, i) { return t + i.w; }, 0); }

    function whyGap(S, a, b) {
      var r = rule(S, a, b);
      if (!a || !b) {
        var it = a || b;
        if (S.edge > S.strip) return 'Your ' + say(S.base) + ' edges need to be at least ' + fmt(S.edge) + ' wide.';
        return cap(say(it.mat)) + " can't be the outside of the ring. It needs a " + say(S.base) + ' edge of at least ' + fmt(r.min) + '.';
      }
      if (needsMetal(a.mat) && needsMetal(b.mat)) return cap(say(a.mat)) + ' and ' + say(b.mat) + ' are both coated materials, so they need at least ' + fmt(r.min) + ' of metal between them.';
      var c = needsMetal(a.mat) ? a : needsMetal(b.mat) ? b : null;
      if (c) return cap(say(c.mat)) + ' is a coated material, so it needs at least ' + fmt(r.min) + ' of metal on both sides.';
      if (!r.zero) return cap(say(a.mat)) + ' and ' + say(b.mat) + ' need at least ' + fmt(r.min) + ' of metal between them.';
      return 'A strip of ' + say(S.base) + ' has to be at least ' + fmt(r.min) + ' wide.';
    }
    function problemsIn(S) {
      var p = [], g = gaps(S), R = rules(S), i;
      if (S.W < ringMin || S.W > ringMax) p.push({ code: 'ring-width', reason: 'The ring has to be between ' + fmt(ringMin) + ' and ' + fmt(ringMax) + ' wide.' });
      for (i = 0; i < S.items.length; i++) {
        var it = S.items[i];
        if (it.w < q(minWidth(it.mat))) p.push({ code: 'too-narrow', id: it.id, reason: cap(say(it.mat)) + ' needs to be at least ' + fmt(q(minWidth(it.mat))) + ' wide.' });
      }
      for (i = 0; i < g.length; i++) {
        if (g[i] < 0) { p.push({ code: 'overlap', gap: i, reason: 'Two inlays overlap.' }); continue; }
        if (!legal(g[i], R[i])) p.push({ code: 'gap', gap: i, ids: [S.items[i - 1] && S.items[i - 1].id, S.items[i] && S.items[i].id].filter(Boolean), reason: whyGap(S, S.items[i - 1] || null, S.items[i] || null) });
      }
      return p;
    }
    function done(S, moved, extra) { var r = { ok: true, state: out(S), moved: moved || [] }; for (var k in (extra || {})) r[k] = extra[k]; return r; }
    function no(code, reason, extra) { var r = { ok: false, code: code, reason: reason }; for (var k in (extra || {})) r[k] = extra[k]; return r; }
    function idx(S, id) { for (var i = 0; i < S.items.length; i++) if (S.items[i].id === id) return i; return -1; }
    function movedList(S0, S1) {
      var m = [];
      S1.items.forEach(function (i) { var o = S0.items[idx(S0, i.id)]; if (o && o.x !== i.x) m.push({ id: i.id, mat: i.mat, by: mm(i.x - o.x), text: cap(say(i.mat)) + ' moved ' + fmt(Math.abs(i.x - o.x)) + ' to the ' + (i.x > o.x ? 'right' : 'left') + ' to make room.' }); });
      return m;
    }

    function take(S, i, side, loose) {
      var T = clone(S), g = gaps(T), R = rules(T), k, j;
      if (side === 'R') {
        for (k = i + 1; k < g.length && g[k] === 0; k++);
        if (k >= g.length || !legal(g[k] - 1, R[k])) return null;
        T.items[i].w += 1; for (j = i + 1; j < k; j++) T.items[j].x += 1;
      } else {
        for (k = i; k >= 0 && g[k] === 0; k--);
        if (k < 0 || !legal(g[k] - 1, R[k])) return null;
        T.items[i].x -= 1; T.items[i].w += 1; for (j = k; j < i; j++) T.items[j].x -= 1;
      }
      var id = T.items[i].id, left = problemsIn(T).filter(function (p) { return !(loose && p.code === 'too-narrow' && p.id === id); });
      return left.length ? null : T;
    }
    function give(S, i, side) {
      var T = clone(S), g = gaps(T), k, j;
      if (side === 'R') {
        for (k = i + 1; k < g.length && g[k] === 0; k++);
        if (k >= g.length) return null;
        T.items[i].w -= 1; for (j = i + 1; j < k; j++) T.items[j].x -= 1;
      } else {
        for (k = i; k >= 0 && g[k] === 0; k--);
        if (k < 0) return null;
        T.items[i].x += 1; T.items[i].w -= 1; for (j = k; j < i; j++) T.items[j].x += 1;
      }
      return problemsIn(T).length ? null : T;
    }
    function resize(state, id, dir) {
      var S = inn(state), i = idx(S, id); if (i < 0) return no('missing', 'That inlay is not in the design.');
      var it = S.items[i], g = gaps(S), T, order;
      if (dir > 0) {
        order = g[i + 1] >= g[i] ? ['R', 'L'] : ['L', 'R'];
        T = take(S, i, order[0]) || take(S, i, order[1]);
        if (!T) return no('no-room', 'There is no room to make ' + say(it.mat) + ' wider. ' + (S.W + ringStep <= ringMax ? 'Make the ring wider, or make another inlay narrower.' : 'Make another inlay narrower.'), { fixWidth: S.W + ringStep <= ringMax ? mm(S.W + ringStep) : null });
        return done(T, movedList(S, T));
      }
      if (it.w - 1 < q(minWidth(it.mat))) return no('min-width', cap(say(it.mat)) + ' needs to be at least ' + fmt(q(minWidth(it.mat))) + ' wide.');
      order = g[i + 1] <= g[i] ? ['R', 'L'] : ['L', 'R'];
      T = give(S, i, order[0]) || give(S, i, order[1]);
      if (!T) return no('sliver', 'Making ' + say(it.mat) + ' narrower would leave a strip of ' + say(S.base) + ' thinner than ' + fmt(S.strip) + '.');
      return done(T, movedList(S, T));
    }
    function setWidthOf(state, id, wMm) {
      var target = q(wMm), cur = state, r = null, guard = 0, i = idx(inn(cur), id);
      if (i < 0) return no('missing', 'That inlay is not in the design.');
      while (guard++ < 400) {
        var w = inn(cur).items[idx(inn(cur), id)].w; if (w === target) break;
        r = resize(cur, id, target > w ? 1 : -1); if (!r.ok) return guard > 1 ? { ok: true, state: cur, moved: [], stoppedAt: mm(w), reason: r.reason } : r;
        cur = r.state;
      }
      return { ok: true, state: cur, moved: movedList(inn(state), inn(cur)) };
    }

    function move(state, id, dir) {
      var S = inn(state), i = idx(S, id); if (i < 0) return no('missing', 'That inlay is not in the design.');
      var g = gaps(S), R = rules(S), lead = dir > 0 ? i + 1 : i, trail = dir > 0 ? i : i + 1, it = S.items[i];
      var nb = dir > 0 ? S.items[i + 1] : S.items[i - 1];
      if (g[lead] === 0) return no('touching', nb ? cap(say(it.mat)) + ' is already against ' + say(nb.mat) + '. Use Swap to change their order.' : cap(say(it.mat)) + ' is already at the edge of the ring.');
      var maxJump = Math.max(R[lead].min, R[trail].min, 1);
      for (var k = 1; k <= maxJump && k <= g[lead]; k++) {
        if (legal(g[lead] - k, R[lead]) && legal(g[trail] + k, R[trail])) { var T = clone(S); T.items[i].x += dir * k; if (!problemsIn(T).length) return done(T, []); }
      }
      return no('blocked', dir > 0 ? whyGap(S, it, S.items[i + 1] || null) : whyGap(S, S.items[i - 1] || null, it));
    }
    function dragTo(state, id, xMm) {
      var S = inn(state), i = idx(S, id); if (i < 0) return no('missing', 'That inlay is not in the design.');
      var it = S.items[i], lo = i ? S.items[i - 1].x + S.items[i - 1].w : 0, hi = (S.items[i + 1] ? S.items[i + 1].x : S.W) - it.w, want = q(xMm), best = null;
      var R = rules(S);
      for (var x = lo; x <= hi; x++) { if (legal(x - lo, R[i]) && legal(hi - x, R[i + 1]) && (best === null || Math.abs(x - want) < Math.abs(best - want))) best = x; }
      if (best === null) return no('blocked', 'There is nowhere else for ' + say(it.mat) + ' to go.');
      var T = clone(S); T.items[i].x = best; return done(T, [], { snappedTo: mm(best), overshoot: mm(want < lo ? want - lo : want > hi ? want - hi : 0) });
    }

    function swap(state, idA, idB) {
      var S = inn(state), a = idx(S, idA), b = idx(S, idB); if (a < 0 || b < 0 || Math.abs(a - b) !== 1) return no('not-neighbors', 'Only inlays that are next to each other can swap.');
      if (a > b) { var t = a; a = b; b = t; }
      var T = clone(S), A = T.items[a], B = T.items[b], start = A.x, mid = B.x - (A.x + A.w);
      B.x = start; A.x = start + B.w + mid; T.items[a] = B; T.items[b] = A;
      var p = problemsIn(T); if (p.length) return no('rule', p[0].reason);
      return done(T, []);
    }
    function pushPast(state, id, overshootMm) {
      var S = inn(state), i = idx(S, id); if (i < 0) return no('missing', 'That inlay is not in the design.');
      var nb = overshootMm > 0 ? S.items[i + 1] : S.items[i - 1]; if (!nb) return no('edge', '');
      if (Math.abs(q(overshootMm)) * 2 < nb.w) return no('not-far-enough', '');
      return swap(state, id, nb.id);
    }

    function center(state) {
      var S = inn(state); if (!S.items.length) return done(S, []);
      var g = gaps(S), total = g[0] + g[g.length - 1], left = Math.floor(total / 2), d = left - g[0], T = clone(S);
      T.items.forEach(function (i) { i.x += d; });
      var p = problemsIn(T); if (p.length) return no('rule', p[0].reason);
      return done(T, movedList(S, T));
    }

    function narrowest(state) {
      var S = inn(state); if (!S.items.length) return mm(ringMin);
      var g = gaps(S), R = rules(S), spare = (g[0] - least(R[0])) + (g[g.length - 1] - least(R[g.length - 1]));
      var w = S.W - Math.max(spare, 0); w = Math.ceil(w / ringStep) * ringStep; return mm(Math.max(w, ringMin));
    }
    function setRingWidth(state, wMm) {
      var S = inn(state), W = q(wMm), d = W - S.W;
      if (W < ringMin || W > ringMax || W % ringStep) return no('ring-width', 'The ring has to be between ' + fmt(ringMin) + ' and ' + fmt(ringMax) + ' wide, in ' + fmt(ringStep) + ' steps.');
      var T = clone(S); T.W = W; if (!S.items.length || d === 0) return done(T, []);
      var g = gaps(S), R = rules(S), n = g.length - 1, half = Math.trunc(d / 2), l = g[0] + half, r = g[n] + (d - half);
      if (d < 0) {
        var aL = g[0] - least(R[0]), aR = g[n] - least(R[n]), need = -d;
        if (aL + aR < need) return no('too-narrow', 'Your inlays need a ring at least ' + fmt(q(narrowest(state))) + ' wide. To go narrower, make an inlay narrower or remove one.', { narrowest: narrowest(state) });
        var tl = Math.min(aL, Math.ceil(need / 2)), tr = need - tl; if (tr > aR) { tr = aR; tl = need - tr; }
        l = g[0] - tl; r = g[n] - tr;
        if (!legal(l, R[0]) && legal(l + 1, R[0]) && legal(r - 1, R[n])) { l += 1; r -= 1; }
        if (!legal(r, R[n]) && legal(r + 1, R[n]) && legal(l - 1, R[0])) { r += 1; l -= 1; }
      }
      var shift = l - g[0]; T.items.forEach(function (i) { i.x += shift; });
      var p = problemsIn(T); if (p.length) return no('rule', p[0].reason, { narrowest: narrowest(state) });
      return done(T, []);
    }

    function slotInfo(S, p, mat, w) {
      var N = { id: '?', mat: mat, w: w, x: 0 }, T = clone(S); T.items.splice(p, 0, N);
      var R = rules(T), need = sumW(T) + R.reduce(function (t, r) { return t + least(r); }, 0);
      return { ok: need <= S.W, spare: S.W - need, R: R };
    }
    function canAdd(state, mat) {
      var S = inn(state), minw = q(minWidth(mat)), best = -1, g = gaps(S), widest = Math.max.apply(null, g);
      for (var p = 0; p <= S.items.length; p++) { var s = slotInfo(S, p, mat, minw); if (s.ok) best = Math.max(best, minw + s.spare); }
      if (best >= minw) return { ok: true, min: mm(minw), max: mm(best) };
      var fix = null;
      for (var W = S.W + ringStep; W <= ringMax && fix === null; W += ringStep) { var S2 = clone(S); S2.W = W; for (var p2 = 0; p2 <= S2.items.length; p2++) if (slotInfo(S2, p2, mat, minw).ok) { fix = mm(W); break; } }
      return { ok: false, code: 'no-room', min: mm(minw), widest: mm(widest), fixWidth: fix,
        reason: cap(say(mat)) + ' needs at least ' + fmt(minw) + '. The widest free stretch in your band is ' + fmt(widest) + '.', fix: fix ? 'Make ring ' + fmt(q(fix)) + ' wide' : null };
    }
    function add(state, mat, wMm, newId) {
      var S = inn(state), w = Math.max(q(minWidth(mat)), q(wMm || 0)), g = gaps(S), n = S.items.length, order = [], p, k;
      for (p = 0; p <= n; p++) order.push(p);
      order.sort(function (a, b) { return g[b] - g[a] || b - a; });
      for (k = 0; k < order.length; k++) {
        p = order[k]; var info = slotInfo(S, p, mat, w); if (!info.ok) continue;
        var T = clone(S), id = newId || ('i' + Date.now().toString(36) + Math.floor(Math.random() * 1e4)), N = { id: id, mat: mat, w: w, x: 0 };
        var rl = info.R[p], rr = info.R[p + 1], start = p ? S.items[p - 1].x + S.items[p - 1].w : 0, room = g[p];
        var needRoom = w + least(rl) + least(rr);
        if (room < needRoom) {
          var E = needRoom - room, T2 = clone(S), R0 = rules(S), G = g.slice();
          var slack = function (j) { return G[j] > 0 && G[j] - 1 >= R0[j].min ? G[j] - R0[j].min : 0; };
          while (E > 0) {
            var jr = -1, jl = -1, j;
            for (j = p + 1; j <= n; j++) if (slack(j) > 0) { jr = j; break; }
            for (j = p - 1; j >= 0; j--) if (slack(j) > 0) { jl = j; break; }
            if (jr < 0 && jl < 0) break;
            if (jr >= 0 && (jl < 0 || slack(jr) >= slack(jl))) { G[jr] -= 1; for (j = p; j < jr; j++) T2.items[j].x += 1; }
            else { G[jl] -= 1; for (j = jl; j < p; j++) T2.items[j].x -= 1; start -= 1; }
            E -= 1; room += 1;
          }
          if (E > 0) continue;
          T = T2;
        }
        var free = room - w, bestL = null;
        for (var L = 0; L <= free; L++) { if (legal(L, rl) && legal(free - L, rr) && (bestL === null || Math.abs(L - free / 2) < Math.abs(bestL - free / 2))) bestL = L; }
        if (bestL === null) continue;
        N.x = start + bestL; T.items.splice(p, 0, N);
        if (problemsIn(T).length) continue;
        var moved = movedList(S, T);
        return done(T, moved, { id: id, text: cap(say(mat)) + ' added (' + fmt(w) + ').' + (moved.length ? ' ' + moved.map(function (m) { return m.text; }).join(' ') : '') });
      }
      var c = canAdd(state, mat); return no('no-room', c.reason || ('There is no room for ' + say(mat) + ' in this ring.'), { fixWidth: c.fixWidth, fix: c.fix });
    }
    function roomForAny(state, names) {
      var fix = null, ok = false, S = inn(state);
      names.forEach(function (n) { var c = canAdd(state, n); if (c.ok) ok = true; else if (c.fixWidth != null && (fix === null || c.fixWidth < fix)) fix = c.fixWidth; });
      if (ok) return { ok: true };
      return { ok: false, fixWidth: fix, reason: "There isn't room for another inlay in " + (/^(8|11)/.test(fmt(S.W)) ? 'an ' : 'a ') + fmt(S.W) + ' ring.', fix: fix != null ? 'Make ring ' + fmt(q(fix)) + ' wide' : null };
    }

    function gapInfo(state, k, metal) {
      var S = inn(state), g = gaps(S), R = rules(S); if (k < 0 || k >= g.length) return null;
      var mw = metal ? q(minWidth(metal)) : null, side = Math.max(S.strip, R[k].edge ? S.edge : 0), isEdge = !!R[k].edge;
      var leftSide = (k === 0) ? side : S.strip, rightSide = (k === g.length - 1) ? side : S.strip, pinMax = g[k] - leftSide - rightSide;
      return { index: k, width: mm(g[k]), left: S.items[k - 1] ? S.items[k - 1].id : null, right: S.items[k] ? S.items[k].id : null, isEdge: isEdge,
        canReplace: mw === null ? g[k] > 0 : g[k] >= mw, canPinstripe: mw === null ? pinMax > 0 : pinMax >= mw, pinstripeMax: mm(Math.max(pinMax, 0)),
        pinstripeWhy: 'A pinstripe needs ' + fmt(S.strip) + ' of ' + say(S.base) + ' on each side. This space is ' + fmt(g[k]) + ' wide.' };
    }
    function replaceGap(state, k, metal, newId) {
      var S = inn(state), g = gaps(S); if (k < 0 || k >= g.length || g[k] <= 0) return no('missing', 'There is no metal there.');
      if (g[k] < q(minWidth(metal))) return no('min-width', cap(say(metal)) + ' needs at least ' + fmt(q(minWidth(metal))) + '. This space is ' + fmt(g[k]) + ' wide.');
      var T = clone(S), start = k ? S.items[k - 1].x + S.items[k - 1].w : 0, id = newId || ('m' + Date.now().toString(36));
      T.items.splice(k, 0, { id: id, mat: metal, w: g[k], x: start });
      var p = problemsIn(T); if (p.length) return no('rule', p[0].reason);
      return done(T, [], { id: id });
    }
    function addPinstripe(state, k, metal, wMm, newId) {
      var S = inn(state), info = gapInfo(state, k, metal); if (!info) return no('missing', 'There is no metal there.');
      var w = Math.max(q(minWidth(metal)), q(wMm || 0)), g = gaps(S), R = rules(S);
      if (!info.canPinstripe || w > q(info.pinstripeMax)) return no('no-room', info.pinstripeWhy);
      var side = Math.max(S.strip, R[k].edge ? S.edge : 0), lmin = k === 0 ? side : S.strip, rmin = k === g.length - 1 ? side : S.strip;
      var free = g[k] - w, L = Math.floor(free / 2); if (L < lmin) L = lmin; if (free - L < rmin) L = free - rmin;
      var T = clone(S), start = k ? S.items[k - 1].x + S.items[k - 1].w : 0, id = newId || ('m' + Date.now().toString(36));
      T.items.splice(k, 0, { id: id, mat: metal, w: w, x: start + L });
      var p = problemsIn(T); if (p.length) return no('rule', p[0].reason);
      return done(T, [], { id: id });
    }

    function changeMaterial(state, id, mat) {
      var S = inn(state), i = idx(S, id); if (i < 0) return no('missing', 'That inlay is not in the design.');
      var T = clone(S); T.items[i].mat = mat; var guard = 0, minw = q(minWidth(mat));
      while (T.items[i].w < minw && guard++ < 200) {
        var g = gaps(T), order = g[i + 1] >= g[i] ? ['R', 'L'] : ['L', 'R'], N = take(T, i, order[0], true) || take(T, i, order[1], true);
        if (!N) return no('no-room', cap(say(mat)) + ' needs at least ' + fmt(minw) + '. There is no room to make it that wide here.', { fixWidth: S.W + ringStep <= ringMax ? mm(S.W + ringStep) : null });
        T = N;
      }
      var p = problemsIn(T); if (p.length) return no('rule', p[0].reason);
      return done(T, movedList(S, T));
    }
    function remove(state, id) {
      var S = inn(state), i = idx(S, id); if (i < 0) return no('missing', 'That inlay is not in the design.');
      var T = clone(S); T.items.splice(i, 1);
      return done(T, [], { problems: problemsIn(T) });
    }
    function setBase(state, metal) {
      var S = inn(state), T = clone(S), merged = []; T.base = metal;
      T.items = T.items.filter(function (i) { if (i.mat === metal) { merged.push(i.id); return false; } return true; });
      var s2 = out(T); s2.base = metal; var S2 = inn(s2);
      return { ok: true, state: s2, merged: merged, problems: problemsIn(S2) };
    }

    function toStrips(state) {
      var S = inn(state), g = gaps(S), o = [];
      for (var i = 0; i <= S.items.length; i++) { if (g[i] > 0) o.push({ material: S.base, width: mm(g[i]) }); if (S.items[i]) o.push({ material: S.items[i].mat, width: mm(S.items[i].w) }); }
      return o;
    }
    function fromStrips(strips, base, widthMm) {
      var x = 0, inl = [], n = 0;
      strips.forEach(function (s) { if (s.material !== base) inl.push({ id: 'i' + (++n), mat: s.material, w: s.width, x: mm(x) }); x += q(s.width); });
      return { width: widthMm == null ? mm(x) : widthMm, base: base, inlays: inl };
    }
    function leftOver(state) {
      var S = inn(state), g = gaps(S); return { left: mm(g[0]), between: g.slice(1, -1).map(mm), right: mm(g[g.length - 1]) };
    }
    function describe(state, id) {
      var S = inn(state), i = idx(S, id), it = S.items[i], l = it.x, r = S.W - it.x - it.w;
      return l <= r ? fmt(l) + ' from the left edge' : fmt(r) + ' from the right edge';
    }

    function chState(blank, base) { return { base: base, blank: blank, channels: blank.parts.filter(function (p) { return !p.metal; }).map(function () { return []; }) }; }
    function chParts(s) { var c = -1; return s.blank.parts.map(function (p, i) { return p.metal ? null : { c: ++c, w: q(p.w), wallL: !!(s.blank.parts[i - 1] && s.blank.parts[i - 1].metal), wallR: !!(s.blank.parts[i + 1] && s.blank.parts[i + 1].metal) }; }).filter(Boolean); }
    function chCopy(s) { return { base: s.base, blank: s.blank, channels: s.channels.map(function (c) { return c.map(function (i) { return { id: i.id, mat: i.mat, w: i.w }; }); }) }; }
    function chFind(s, id) { for (var c = 0; c < s.channels.length; c++) for (var i = 0; i < s.channels[c].length; i++) if (s.channels[c][i].id === id) return { c: c, i: i }; return null; }
    function chFree(s, c) { return mm(chParts(s)[c].w - s.channels[c].reduce(function (t, i) { return t + q(i.w); }, 0)); }
    function chProblems(s) {
      var p = [], parts = chParts(s);
      s.channels.forEach(function (list, c) {
        var free = q(chFree(s, c));
        if (free > 0) p.push({ code: 'empty', channel: c, reason: fmt(free) + ' of the channel is empty. Make an inlay wider or add one.' });
        if (free < 0) p.push({ code: 'overfull', channel: c, reason: 'The inlays are wider than the channel.' });
        list.forEach(function (it, i) {
          if (q(it.w) < q(minWidth(it.mat))) p.push({ code: 'too-narrow', id: it.id, reason: cap(say(it.mat)) + ' needs to be at least ' + fmt(q(minWidth(it.mat))) + ' wide.' });
          var L = list[i - 1], Rn = list[i + 1];
          var okL = L ? isMetal(L.mat) : parts[c].wallL, okR = Rn ? isMetal(Rn.mat) : parts[c].wallR;
          if (needsMetal(it.mat) && (!okL || !okR)) p.push({ code: 'needs-metal', id: it.id, reason: cap(say(it.mat)) + ' is a coated material, so it needs metal on both sides.' });
          if (!L && !parts[c].wallL && !mayBeEdge(it.mat)) p.push({ code: 'rim', id: it.id, reason: cap(say(it.mat)) + " can't be the outside of the ring." });
          if (!Rn && !parts[c].wallR && free <= 0 && !mayBeEdge(it.mat)) p.push({ code: 'rim', id: it.id, reason: cap(say(it.mat)) + " can't be the outside of the ring." });
          if (Rn && pairError(it.mat, Rn.mat, s.base)) p.push({ code: 'pair', id: it.id, reason: cap(say(it.mat)) + ' and ' + say(Rn.mat) + " can't sit next to each other." });
        });
      });
      return p;
    }
    function chAdd(s, c, mat, wMm, newId) {
      var w = Math.max(q(minWidth(mat)), q(wMm || 0)), free = q(chFree(s, c));
      if (free < w) return no('full', free > 0 ? cap(say(mat)) + ' needs at least ' + fmt(q(minWidth(mat))) + '. The channel has ' + fmt(free) + ' left.' : 'The channel is full.');
      var t = chCopy(s), id = newId || ('c' + Date.now().toString(36)); t.channels[c].push({ id: id, mat: mat, w: mm(w) });
      return { ok: true, state: t, id: id, problems: chProblems(t) };
    }
    function chResize(s, id, dir) {
      var at = chFind(s, id); if (!at) return no('missing', 'That inlay is not in the design.');
      var t = chCopy(s), list = t.channels[at.c], it = list[at.i];
      if (dir < 0) { if (q(it.w) - 1 < q(minWidth(it.mat))) return no('min-width', cap(say(it.mat)) + ' needs to be at least ' + fmt(q(minWidth(it.mat))) + ' wide.'); it.w = mm(q(it.w) - 1); return { ok: true, state: t, problems: chProblems(t) }; }
      if (q(chFree(s, at.c)) >= 1) { it.w = mm(q(it.w) + 1); return { ok: true, state: t, problems: chProblems(t) }; }
      var from = [list[at.i + 1], list[at.i - 1]].filter(function (nb) { return nb && q(nb.w) - 1 >= q(minWidth(nb.mat)); });
      return no('full', 'The channel is full. To make ' + say(it.mat) + ' wider, take width from the inlay beside it.', { takeFrom: from.map(function (nb) { return { id: nb.id, label: 'Take ' + fmt(1) + ' from ' + say(nb.mat) }; }) });
    }
    function chTake(s, id, fromId) {
      var a = chFind(s, id), b = chFind(s, fromId); if (!a || !b || a.c !== b.c || Math.abs(a.i - b.i) !== 1) return no('not-neighbors', 'Only the inlay beside it can give width.');
      var t = chCopy(s), A = t.channels[a.c][a.i], B = t.channels[b.c][b.i];
      if (q(B.w) - 1 < q(minWidth(B.mat))) return no('min-width', cap(say(B.mat)) + ' needs to be at least ' + fmt(q(minWidth(B.mat))) + ' wide.');
      A.w = mm(q(A.w) + 1); B.w = mm(q(B.w) - 1); return { ok: true, state: t, problems: chProblems(t) };
    }
    function chSwap(s, idA, idB) {
      var a = chFind(s, idA), b = chFind(s, idB); if (!a || !b || a.c !== b.c || Math.abs(a.i - b.i) !== 1) return no('not-neighbors', 'Only inlays that are next to each other can swap.');
      var t = chCopy(s), l = t.channels[a.c], x = l[a.i]; l[a.i] = l[b.i]; l[b.i] = x;
      var p = chProblems(t).filter(function (e) { return e.code !== 'empty'; }); if (p.length) return no('rule', p[0].reason);
      return { ok: true, state: t, problems: chProblems(t) };
    }
    function chRemove(s, id) { var at = chFind(s, id); if (!at) return no('missing', 'That inlay is not in the design.'); var t = chCopy(s); t.channels[at.c].splice(at.i, 1); return { ok: true, state: t, problems: chProblems(t) }; }
    function chToStrips(s) {
      var o = [], c = -1;
      s.blank.parts.forEach(function (p) { if (p.metal) o.push({ material: s.base, width: p.w }); else { c++; s.channels[c].forEach(function (i) { o.push({ material: i.mat, width: i.w }); }); } });
      return o;
    }

    return {
      problems: function (state) { return problemsIn(inn(state)); },
      resize: resize, setWidthOf: setWidthOf, move: move, dragTo: dragTo, swap: swap, pushPast: pushPast, center: center,
      setRingWidth: setRingWidth, narrowest: narrowest, canAdd: canAdd, roomForAny: roomForAny, add: add,
      gapInfo: gapInfo, replaceGap: replaceGap, addPinstripe: addPinstripe, changeMaterial: changeMaterial, remove: remove, setBase: setBase,
      toStrips: toStrips, fromStrips: fromStrips, leftOver: leftOver, describe: describe,
      blank: { start: chState, free: chFree, problems: chProblems, add: chAdd, resize: chResize, take: chTake, swap: chSwap, remove: chRemove, toStrips: chToStrips },
      fmt: function (mmv) { return fmt(q(mmv)); }
    };
  }
  return { createEngine: createEngine };
});
(function(){
  'use strict';
  var NS=window.__NB_IH__=window.__NB_IH__||{};
  if(window.BandEngine&&!NS.BandEngine){ NS.BandEngine=window.BandEngine; try{ delete window.BandEngine; }catch(e){ window.BandEngine=undefined; } }
  var CH='(choose)', Q=4;
  var KEYS=['add_inlay','undo','center','width_label','move_label','swap_label','from_min','from_left','drag_tip','swap_left','swap_right',
    'empty_panel','added','moved_right','moved_left','moved_past','removed','swapped','centered','already_centered','undone','nothing_to_undo',
    'cant_move','no_room_wider','no_room_add','no_room_add_an','no_room_any','blank_fixed'];

  function B(){ try{ return typeof BUILDER!=='undefined'?BUILDER:null; }catch(e){ return null; } }
  function S(){ try{ return typeof state!=='undefined'?state:null; }catch(e){ return null; } }
  function D(){ try{ return typeof DATA!=='undefined'?DATA:null; }catch(e){ return null; } }
  function U(){ try{ return typeof undoStack!=='undefined'?undoStack:null; }catch(e){ return null; } }
  function q(mm){ return Math.round(Number(mm)*Q); }
  function onGrid(mm){ var v=Number(mm)*Q; return isFinite(v)&&Math.abs(v-Math.round(v))<1e-6; }
  function f(u){ return String(Math.round(u/Q*1000)/1000); }
  function mi(n){ var d=D(); return (d&&d.m&&d.m[n]&&d.m[n].mi)||{}; }
  function minInlay(n){ var b=B(), x=mi(n), m=parseFloat(x.solid_inlay||x.inlay_swarf||b.material_default_min_width); return Math.max(isNaN(m)?0:m,b.strip_width.min); }
  function stepOf(n){ var b=B(), v=parseFloat(((b.rules||{}).width_increment_materials||{})[n]); return v>0?v:b.strip_width.step; }
  function stepQ(n){ return Math.max(1,q(stepOf(n))); }
  function maxOf(n){ var v=parseFloat(((B().rules||{}).max_width_materials||{})[n]); return v>0?v:Infinity; }
  function maxStrips(){ var b=B(); return (b&&b.limits&&b.limits.max_strips)||20; }
  function isBlank(){ try{ var b=B(); return !!(b&&b.precut_choice&&typeof isPrecutBase==='function'&&isPrecutBase()); }catch(e){ return false; } }
  function needsMetal(n){ try{ return !!needsMetalEdges(n); }catch(e){ return false; } }
  function WS(){ var w=NS.widths; return w&&typeof w.feasible==='function'&&typeof w.layout==='function'?w:null; }
  function noCH(list){ return (list||[]).filter(function(s){ return s&&s.material!==CH; }); }
  function X(C){ try{ var w=NS.widths; return w&&typeof w.extra==='function'?(w.extra(noCH(C).map(function(s){ return {material:s.material,width:s.width}; }))||null):null; }catch(e){ return null; } }
  function lowQ(n){ var st=stepQ(n); return Math.ceil(q(minInlay(n))/st)*st; }
  function maxQ(n){ var m=maxOf(n); return m===Infinity?Infinity:q(m); }
  function S1(n){ return n+' must be at least '+f(lowQ(n))+'mm wide.'; }
  function S2(n){ return n+' can be '+f(maxQ(n))+'mm wide at most.'; }
  function S3(wq){ return 'Widest possible here: '+f(wq)+'mm.'; }
  function S4(n,wq){ var T=window.__NB5__&&window.__NB5__.T; return typeof T==='function'?T('inlay_dialog','ready',{material:n,width:f(wq)}):''; }
  function S5(n,tq,wq){ return n+' can’t be '+f(tq)+'mm wide here. Nearest possible: '+f(wq)+'mm.'; }
  function S6(set,st){ var R=[]; (set||[]).forEach(function(x){ var l=R[R.length-1]; if(l&&x-l[1]===st) l[1]=x; else R.push([x,x]); });
    if(R.length<2) return ''; var p=R.map(function(r){ return r[0]===r[1]?f(r[0]):f(r[0])+' to '+f(r[1]); });
    return 'Possible here: '+p.slice(0,-1).join(', ')+' or '+p[p.length-1]+' mm.'; }
  var CUT=' Make the inlay narrower to leave room for the edge.';
  function cut(s){ return s?String(s).split(CUT).join(''):s; }
  function clash(c,mat,k){
    try{ var w=NS.widths; if(!c||!w||typeof w.finishClash!=='function') return null;
      var ms=c.L.items.map(function(it,i){ return i===k&&mat?mat:it.mat; }); if(mat&&k<0) ms.push(mat);
      return w.finishClash([c.L.base].concat(ms.filter(function(n){ return n&&n!==CH; })))||null; }catch(e){ return null; }
  }

  function cfg(){
    var b=B();
    return {
      isMetal:function(){ return false; },
      needsMetal:needsMetal,
      pairError:function(a,c){ try{ return checkPairAdjacency(a,c)||null; }catch(e){ return null; } },
      mayBeEdge:function(n){ try{ return !needsMetalEdges(n)&&!needsProtectedNeighbors(n)&&(!metalEdgeRuleOn()||isPrecutBase()||isEdgeExempt(n)); }catch(e){ return true; } },
      minWidth:minInlay,
      stripMin:function(s){ var m=parseFloat(mi(s.base).edge_same_sleeve); return m>0?m:b.strip_width.min; },
      edgeMin:function(){ return 0; },
      say:function(n){ return n; },
      ringMin:b.ring_width.min, ringMax:b.ring_width.max, ringStep:b.ring_width.step
    };
  }
  function engine(){ return NS.BandEngine?NS.BandEngine.createEngine(cfg()):null; }

  function text(key,vars){
    var T=window.__NB5__&&window.__NB5__.T; if(typeof T!=='function') return '';
    vars=vars||{};
    if(vars.ring!=null&&/^(8|11)(\D|$)/.test(String(vars.ring))){ var a=T('inlays',key+'_an',vars); if(a) return a; }
    return T('inlays',key,vars);
  }
  function textsIn(){ var b=B(), t=b&&b.ui_texts&&b.ui_texts.inlays; return !!t&&KEYS.every(function(k){ return typeof t[k]==='string'&&!!t[k].trim(); }); }
  function join(a,b){ return [a,b].filter(function(x){ return !!x; }).join(' '); }

  function merge(list){
    var o=[]; list.forEach(function(s){ var l=o[o.length-1]; if(l&&l.material===s.material) l.width=parseFloat((l.width+s.width).toFixed(2)); else o.push({material:s.material,width:s.width}); });
    return o;
  }
  function formsL(L){
    var out=[], pos=0;
    L.items.forEach(function(it){ if(it.x>pos) out.push({material:L.base,width:(it.x-pos)/Q}); out.push({material:it.mat,width:it.w/Q}); pos=it.x+it.w; });
    if(L.W>pos) out.push({material:L.base,width:(L.W-pos)/Q});
    var C=merge(out), O=C.length&&C[C.length-1].material===L.base?C.slice(0,-1):C.slice();
    return { O:O, C:C };
  }
  function parse(strips,base,W){
    var x=0, items=[];
    for(var i=0;i<strips.length;i++){ var s=strips[i]; if(!s||typeof s.width!=='number'||!(s.width>0)||!onGrid(s.width)) return null;
      var u=q(s.width); if(s.material!==base) items.push({mat:s.material,w:u,x:x}); x+=u; }
    return x>W?null:{ W:W, base:base, items:items };
  }
  function copyL(L){ return { W:L.W, base:L.base, items:L.items.map(function(i){ return {mat:i.mat,w:i.w,x:i.x}; }) }; }
  function gaps(L){ var g=[], p=0; L.items.forEach(function(i){ g.push(i.x-p); p=i.x+i.w; }); g.push(L.W-p); return g; }
  function normal(L){ return parse(formsL(L).C,L.base,L.W); }
  function selAt(L,x){ for(var k=0;k<L.items.length;k++) if(x>=L.items[k].x&&x<L.items[k].x+L.items[k].w) return k; return L.items.length?0:-1; }
  function same(a,b){ return a.length===b.length&&a.every(function(s,i){ return s.material===b[i].material&&Math.abs(s.width-b[i].width)<1e-9; }); }
  function sig(){ var s=S(); return s?JSON.stringify([s.baseMetal,s.ringWidth,s.profile,s.finish,s.sleeve,s.precutStyle,s.strips]):''; }

  function val(list){
    if(typeof validateProposedStrips!=='function') return 'validator missing';
    try{ return validateProposedStrips(list.map(function(s){ return {material:s.material,width:s.width}; }))||null; }catch(e){ return String(e&&e.message||e); }
  }
  function bumped(L){ try{ var w=NS.widths, b=w&&typeof w.bumpL==='function'?w.bumpL(L):null; return b&&Array.isArray(b.items)?b:L; }catch(e){ return L; } }
  function touchSame(L){ for(var i=1;i<L.items.length;i++){ var a=L.items[i-1], b=L.items[i]; if(a.mat===b.mat&&a.x+a.w===b.x) return true; } return false; }
  function adopt(C,g){ if(!g||!g.L||g.L===C.L||!C.L.items.length) return C; var d=g.L.items[0].x-C.L.items[0].x, o={}; for(var k in C) o[k]=C[k]; o.L=g.L; o.x=C.x+d; o.bumped=true; return o; }
  function gateL(L,base0,strict){
    var p=0;
    for(var i=0;i<L.items.length;i++){ var it=L.items[i]; if(it.w<=0||it.x<p) return {ok:false,code:'geometry',why:null}; p=it.x+it.w; }
    if(p>L.W) return {ok:false,code:'geometry',why:null};
    L=bumped(L);
    if(strict&&touchSame(L)) return {ok:false,code:'merge',why:null};
    var fm=formsL(L);
    if(fm.C.length>maxStrips()) return {ok:false,code:'limit',why:null};
    if(!fm.C.concat(fm.O).every(function(s){ return onGrid(s.width); })) return {ok:false,code:'grid',why:null};
    var e=val(fm.O)||val(fm.C);
    if(e&&e!==base0) return {ok:false,code:'rule',why:e};
    var x=e?null:X(fm.C);
    if(x&&x!==base0) return {ok:false,code:'rule',why:x};
    if((e||x)&&strict) return {ok:false,code:'rule',why:e||x};
    return {ok:true,why:e||x||null,f:fm,L:L};
  }

  function read(){
    var s=S(), b=B(); if(!s||!b||!s.baseMetal||!Array.isArray(s.strips)||!onGrid(s.ringWidth)) return null;
    var W=q(s.ringWidth), blank=isBlank();
    if(s.strips.some(function(x){ return !x||typeof x.width!=='number'||!(x.width>0); })) return null;
    var st=merge(s.strips);
    if(!blank&&st.some(function(x){ return x.material===CH; })) return null;
    var L=parse(st,s.baseMetal,W); if(!L) return null;
    var open=st.length&&st[st.length-1].material===s.baseMetal?st.slice(0,-1):st;
    if(!same(formsL(L).O,open)) return null;
    var fm=formsL(L);
    return { L:L, err:val(fm.O)||val(fm.C)||X(fm.C)||null, blank:blank, sig:sig(), strips:st, open:open };
  }
  function model(L,err,blank){
    return { W:L.W/Q, base:L.base, blank:!!blank, err:err||null,
      inlays:L.items.map(function(it,k){ return {k:k,mat:it.mat,w:it.w/Q,x:it.x/Q}; }) };
  }
  function fromModel(m){
    if(!m||!Array.isArray(m.inlays)||!onGrid(m.W)) return null;
    var it=[]; for(var i=0;i<m.inlays.length;i++){ var x=m.inlays[i]; if(!onGrid(x.w)||!onGrid(x.x)) return null; it.push({mat:x.mat,w:q(x.w),x:q(x.x)}); }
    it.sort(function(a,b){ return a.x-b.x; });
    return { W:q(m.W), base:m.base, items:it };
  }

  function no(code,reason,extra){ var r={ok:false,code:code,reason:reason||''}; for(var k in extra||{}) r[k]=extra[k]; return r; }
  function movedLines(L0,L1,skip){
    var out=[];
    L1.items.forEach(function(it,j){ if(j===skip) return; var o=L0.items.filter(function(a){ return a.mat===it.mat&&a.w===it.w; });
      if(!o.length) return; var best=o.reduce(function(a,b){ return Math.abs(b.x-it.x)<Math.abs(a.x-it.x)?b:a; });
      if(best.x!==it.x) out.push(text(it.x>best.x?'moved_right':'moved_left',{material:it.mat,mm:f(Math.abs(it.x-best.x))})); });
    return out.filter(Boolean);
  }
  function joins(list,base){ var o=[], l=null; list.forEach(function(s){ if(l&&l.mat===s.material){ l.n++; l.w+=s.width; } else o.push(l={mat:s.material,n:1,w:s.width}); });
    return o.filter(function(x){ return x.n>1&&x.mat!==base&&x.mat!==CH; }).map(function(x){ x.w=f(q(x.w)); return x; }); }
  function joinsL(L){ var a=[], p=0; L.items.forEach(function(i){ if(i.x>p) a.push({material:L.base,width:(i.x-p)/Q}); a.push({material:i.mat,width:i.w/Q}); p=i.x+i.w; }); return joins(a,L.base); }
  function done(c,L2,g,atX,line,extra){
    var N=normal(L2)||L2, r={ ok:true, joined:joinsL(L2), model:model(N,g.why,c.blank), sel:atX==null?(N.items.length?0:-1):selAt(N,atX), line:line||'', strips:g.f.O, sig:c.sig, rule:g.why||null, changed:!same(g.f.O,c.open) };
    for(var k in extra||{}) r[k]=extra[k];
    return r;
  }
  function first(cands,base0,strict,cur){
    var why=null;
    for(var i=0;i<cands.length;i++){ var g=gateL(cands[i],base0,strict); if(g.ok){ if(cur&&same(g.f.O,cur)) continue; return {L:g.L||cands[i],g:g}; } if(!why&&g.why) why=g.why; }
    return {why:why};
  }
  function with1(L,i,x,w,mat){ var T=copyL(L); if(x!=null) T.items[i].x=x; if(w!=null) T.items[i].w=w; if(mat!=null) T.items[i].mat=mat; return T; }

  function edgeFree(n){ return cfg().mayBeEdge(n); }
  function touchOk(a,b){ var c=cfg(); return !c.pairError(a,b)&&!needsMetal(a)&&!needsMetal(b); }
  function addCands(c,mat){
    var L=c.L, w=lowQ(mat), g=gaps(L), n=L.items.length, order=[], p;
    for(p=0;p<=n;p++) order.push(p);
    order.sort(function(a,b){ return g[b]-g[a]||b-a; });
    var plain=[], slide=[];
    order.forEach(function(p){
      var start=p?L.items[p-1].x+L.items[p-1].w:0, room=g[p]; if(room<w) return;
      var free=room-w, pos=[]; for(var l=0;l<=free;l++) pos.push(l);
      pos.sort(function(a,b){ return Math.abs(a-free/2)-Math.abs(b-free/2)||a-b; });
      pos.forEach(function(l){ var T=copyL(L); T.items.splice(p,0,{mat:mat,w:w,x:start+l}); plain.push({L:T,x:start+l,wide:g[p]===Math.max.apply(null,g)}); });
    });
    if(L.W-L.items.reduce(function(a,i){ return a+i.w; },0)>=w){
      try{ var E=engine(), r=E&&E.add({width:L.W/Q,base:L.base,inlays:L.items.map(function(it,k){ return {id:'i'+k,mat:it.mat,w:it.w/Q,x:it.x/Q}; })},mat,w/Q,'nbih-new');
        if(r&&r.ok){ var T=parse(E.toStrips(r.state),L.base,L.W), nx=r.state.inlays.filter(function(i){ return i.id==='nbih-new'; })[0]; if(T&&nx) slide.push({L:T,x:q(nx.x),m:-1}); } }catch(e){}
      var sm=cfg().stripMin({base:L.base});
      [0,1].forEach(function(variant){
        order.forEach(function(p,rank){
          for(var x0=0;x0+w<=L.W;x0++){
            var T=copyL(L), nw={mat:mat,w:w,x:x0}; T.items.splice(p,0,nw);
            var mg=function(a,b){ if(!a) return edgeFree(b.mat)?0:q(sm); if(!b) return edgeFree(a.mat)?0:q(sm); return !variant&&touchOk(a.mat,b.mat)?0:q(sm); };
            var ok=true, j;
            for(j=p-1;j>=0&&ok;j--){ var R=T.items[j+1], it=T.items[j], need=R.x-mg(it,R)-it.w; if(it.x>need) it.x=need; if(it.x<0) ok=false; }
            for(j=p+1;j<T.items.length&&ok;j++){ var Lf=T.items[j-1], it2=T.items[j], need2=Lf.x+Lf.w+mg(Lf,it2); if(it2.x<need2) it2.x=need2; if(it2.x+it2.w>L.W) ok=false; }
            if(!ok) continue;
            var mv=0; for(j=0;j<n;j++){ var o=L.items[j], t=T.items[j<p?j:j+1]; mv+=Math.abs(t.x-o.x); }
            if(mv>0) slide.push({L:T,x:nw.x,m:mv,rank:rank,mid:Math.abs(x0-((p?L.items[p-1].x+L.items[p-1].w:0)+g[p]/2-w/2))});
          }
        });
      });
      slide.sort(function(a,b){ return (a.m<0?-1:0)-(b.m<0?-1:0)||a.m-b.m||a.rank-b.rank||a.mid-b.mid; });
    }
    return { w:w, list:plain.concat(slide) };
  }
  function addedShort(mat,mm,base){
    var Z='\u0001', t=text('added',{material:mat,mm:mm,base:Z}), i=t.indexOf(Z), cut=i>0?t.lastIndexOf(',',i):-1;
    if(i<0||cut<=0) return '';
    return t.slice(0,cut).replace(/\s+$/,'')+t.slice(i+1).replace(/^[^.!?]*/,'');
  }
  function addHere(c,mat,p,wq,plainOnly){
    var L=c.L, w=wq||lowQ(mat), g=gaps(L), n=L.items.length, plain=[], slide=[];
    var start=p?L.items[p-1].x+L.items[p-1].w:0, room=g[p], end=start+room, l, x0, j;
    if(room>=w){ var free=room-w, pos=[]; for(l=0;l<=free;l++) pos.push(l);
      pos.sort(function(a,b){ return Math.abs(a-free/2)-Math.abs(b-free/2)||a-b; });
      pos.forEach(function(l){ var T=copyL(L); T.items.splice(p,0,{mat:mat,w:w,x:start+l}); plain.push({L:T,x:start+l}); }); }
    if(!plainOnly&&L.W-L.items.reduce(function(a,i){ return a+i.w; },0)>=w){
      var sm=cfg().stripMin({base:L.base}), lo=Math.max(0,Math.min(start,end-w)), hi=Math.min(L.W-w,Math.max(start,end-w)), mid=start+room/2-w/2;
      [0,1].forEach(function(variant){
        for(x0=lo;x0<=hi;x0++){
          var T=copyL(L), nw={mat:mat,w:w,x:x0}; T.items.splice(p,0,nw);
          var mg=function(a,b){ if(!a) return edgeFree(b.mat)?0:q(sm); if(!b) return edgeFree(a.mat)?0:q(sm); return !variant&&touchOk(a.mat,b.mat)?0:q(sm); };
          var ok=true;
          for(j=p-1;j>=0&&ok;j--){ var R=T.items[j+1], it=T.items[j], need=R.x-mg(it,R)-it.w; if(it.x>need) it.x=need; if(it.x<0) ok=false; }
          for(j=p+1;j<T.items.length&&ok;j++){ var Lf=T.items[j-1], it2=T.items[j], need2=Lf.x+Lf.w+mg(Lf,it2); if(it2.x<need2) it2.x=need2; if(it2.x+it2.w>L.W) ok=false; }
          if(!ok) continue;
          var mv=0; for(j=0;j<n;j++){ var o=L.items[j], t=T.items[j<p?j:j+1]; mv+=Math.abs(t.x-o.x); }
          if(mv>0) slide.push({L:T,x:x0,m:mv,mid:Math.abs(x0-mid)});
        }
      });
      slide.sort(function(a,b){ return a.m-b.m||a.mid-b.mid||a.x-b.x; });
    }
    return { w:w, list:plain.concat(slide) };
  }
  function addAt(c,mat,p,wq){
    var n=c.L.items.length, g=gaps(c.L);
    if(!(p>=0&&p<=n&&p===Math.floor(p))||!(g[p]>0)) return no('missing','');
    if(wq!=null&&wq!==lowQ(mat)) return addW(c,mat,p,wq);
    var A=addHere(c,mat,p), why=null, clean=null, sm=q(cfg().stripMin({base:c.L.base}));
    for(var i=0;i<A.list.length;i++){ var C0=A.list[i], g1=gateL(C0.L,c.err,true);
      if(g1.ok){ C0=adopt(C0,g1);     var idx=C0.L.items.indexOf(C0.L.items.filter(function(it){ return it.x===C0.x&&it.mat===mat; })[0]), mv=movedLines(c.L,C0.L,idx);
        return done(c,C0.L,g1,C0.x,[addedShort(mat,f(A.w),c.L.base)].concat(mv).filter(Boolean).join(' '),{width:A.w/Q,at:p}); }
      if(g1.why){ if(!why) why=g1.why; if(!clean&&!gaps(C0.L).some(function(x){ return x>0&&x<sm; })) clean=g1.why; } }
    if(wq!=null){ var r3=addW(c,mat,p,wq); if(r3.ok) return r3; }
    else { var F=feasAdd(c,mat,p); if(F&&F.set.length&&F.set[0]!==A.w){ var r2=addW(c,mat,p,F.set[0]); if(r2.ok) return r2; } }
    why=clean||why;
    return no(why?'rule':'room',why||text('no_room_here',{material:mat,mm:f(A.w),base:c.L.base}),{rule:why,width:A.w/Q,at:p});
  }
  function add(c,mat,at,wMm){
    if(!mat||mat===c.L.base) return no('missing','');
    if(c.blank) return no('dialog','');
    var fc=clash(c,mat,-1); if(fc) return no('finish',fc,{rule:fc});
    var wq=wMm!=null?snapQ(mat,wMm):null;
    if(at!=null) return addAt(c,mat,+at,wq);
    if(wq!=null&&wq!==lowQ(mat)) return addW(c,mat,null,wq);
    var A=addCands(c,mat), why=null, why0=null, smA=q(cfg().stripMin({base:c.L.base}));
    for(var i=0;i<A.list.length;i++){ var g=gateL(A.list[i].L,c.err,true); if(g.ok){
        var Ai=adopt(A.list[i],g);
        var mv=movedLines(c.L,Ai.L,Ai.L.items.indexOf(Ai.L.items.filter(function(it){ return it.x===Ai.x&&it.mat===mat; })[0]));
        return done(c,Ai.L,g,Ai.x,[Ai.wide&&!Ai.bumped?text('added',{material:mat,mm:f(A.w),base:c.L.base}):addedShort(mat,f(A.w),c.L.base)].concat(mv).filter(Boolean).join(' '),{width:A.w/Q}); }
      if(g.why){ if(!why0) why0=g.why; if(!why&&!gaps(A.list[i].L).some(function(x){ return x>0&&x<smA; })) why=g.why; } }
    why=why||why0;
    if(wq!=null){ var r3=addW(c,mat,null,wq); if(r3.ok) return r3; }
    else { var F=feasAdd(c,mat,null); if(F&&F.set.length&&F.set[0]!==A.w){ var r2=addW(c,mat,null,F.set[0]); if(r2.ok) return r2; } }
    return no(why?'rule':'room',join(text('no_room_add',{material:mat,mm:f(A.w),ring:f(c.L.W)}),why),{rule:why,width:A.w/Q});
  }
  function snapQ(mat,mm){ var st=stepQ(mat); return Math.round(q(Number(String(mm).replace(',','.')))/st)*st; }
  function feasAdd(c,mat,p){ var w=NS.widths; if(!w||typeof w.feasibleAdd!=='function') return null;
    try{ var r=w.feasibleAdd(copyL(c.L),mat,p==null?null:p); return r&&Array.isArray(r.set)?r:null; }catch(e){ if(window.console) console.warn('nb-ih-w error',e); return null; } }
  function widthNo(c,mat,wq,F){
    if(wq<lowQ(mat)) return no('width',S1(mat),{width:wq/Q});
    if(wq>maxQ(mat)) return no('width',S2(mat),{width:wq/Q});
    var hi=F&&F.set.length?F.set[F.set.length-1]:0;
    return no('width',hi?S3(hi):text('no_room_add',{material:mat,mm:f(wq),ring:f(c.L.W)}),{width:wq/Q});
  }
  function addW(c,mat,p,wq){
    var F=feasAdd(c,mat,p), w=NS.widths; if(!F||F.set.indexOf(wq)<0) return widthNo(c,mat,wq,F);
    var L=c.L, g=gaps(L), n=L.items.length, slots=[], s0=F.slotOf&&F.slotOf[wq];
    if(p!=null) slots=[p];
    else { if(typeof s0==='number') slots.push(s0); var o=[]; for(var i=0;i<=n;i++) o.push(i); o.sort(function(a,b){ return g[b]-g[a]||b-a; }); o.forEach(function(x){ if(slots.indexOf(x)<0) slots.push(x); }); }
    var mx=Math.max.apply(null,g), why=null;
    for(var si=0;si<slots.length;si++){ var sp=slots[si];
      if(p==null&&si>0){ var Fs=feasAdd(c,mat,sp); if(!Fs||Fs.set.indexOf(wq)<0) continue; }
      var A=addHere(c,mat,sp,wq,true);
      for(var j=0;j<A.list.length;j++){ var gg=gateL(A.list[j].L,c.err,true); if(gg.ok){ var C0=adopt(A.list[j],gg);
          var ix=C0.L.items.indexOf(C0.L.items.filter(function(it){ return it.x===C0.x&&it.mat===mat; })[0]);
          return done(c,C0.L,gg,C0.x,[p==null&&g[sp]===mx&&!C0.bumped?text('added',{material:mat,mm:f(wq),base:L.base}):addedShort(mat,f(wq),L.base)].concat(C0.bumped?movedLines(L,C0.L,ix):[]).filter(Boolean).join(' '),p!=null?{width:wq/Q,at:p}:{width:wq/Q}); }
        if(!why&&gg.why) why=gg.why; }
      var R=null; try{ R=w&&typeof w.layoutAdd==='function'?w.layoutAdd(copyL(L),mat,wq,sp):null; }catch(e){ R=null; }
      if(R&&R.L){ var g2=gateL(R.L,c.err,true);
        if(g2.ok){ R=adopt(R,g2);     var idx=R.L.items.indexOf(R.L.items.filter(function(it){ return it.x===R.x&&it.mat===mat; })[0]);
          return done(c,R.L,g2,R.x,[addedShort(mat,f(wq),L.base)].concat(movedLines(L,R.L,idx)).filter(Boolean).join(' '),p!=null?{width:wq/Q,at:p}:{width:wq/Q}); }
        if(window.console) console.warn('nb-ih-w mismatch',{kind:'add',mat:mat,w:wq/Q,slot:sp,why:g2.why}); if(!why&&g2.why) why=g2.why; }
    }
    return no(why?'rule':'room',why||text('no_room_add',{material:mat,mm:f(wq),ring:f(L.W)}),{rule:why,width:wq/Q});
  }

  function move(c,k,dir){
    var L=c.L, it=L.items[k]; if(!it) return no('missing','');
    if(c.blank) return blankMove(c,k,dir<0?-1:1);
    dir=dir<0?-1:1;
    var lo=k?L.items[k-1].x+L.items[k-1].w:0, hi=(L.items[k+1]?L.items[k+1].x:L.W)-it.w, cands=[];
    for(var x=it.x+dir;x>=lo&&x<=hi;x+=dir) cands.push(with1(L,k,x));
    var r=first(cands,c.err,false,c.open);
    if(r.L) return done(c,r.L,r.g,r.L.items[k].x,'');
    var sm=q(cfg().stripMin({base:L.base})), why=null;
    for(var i=0;i<cands.length&&!why;i++){ var gs=gaps(cands[i]); if(gs.some(function(g){ return g>0&&g<sm; })) continue; var g1=gateL(cands[i],c.err); if(!g1.ok&&g1.why) why=g1.why; }
    why=cut(why||r.why);
    return no(why?'rule':'edge',join(text('cant_move'),why),{rule:why});
  }
  function drag(c,k,xMm){
    var L=c.L, it=L.items[k]; if(!it) return no('missing','');
    if(c.blank) return blankDrag(c,k,xMm);
    var want=q(xMm), lo=k?L.items[k-1].x+L.items[k-1].w:0, hi=(L.items[k+1]?L.items[k+1].x:L.W)-it.w, xs=[];
    for(var x=lo;x<=hi;x++) xs.push(x);
    xs.sort(function(a,b){ return Math.abs(a-want)-Math.abs(b-want)||Math.abs(a-it.x)-Math.abs(b-it.x); });
    var over=(want<lo?want-lo:want>hi?want-hi:0)/Q, r=first(xs.map(function(x){ return with1(L,k,x); }),c.err);
    if(r.L) return done(c,r.L,r.g,r.L.items[k].x,'',{over:over,x:r.L.items[k].x/Q});
    var dw=cut(r.why);
    return no(dw?'rule':'edge',join(text('cant_move'),dw),{rule:dw,over:over});
  }
  function swapL(c,a,b){
    var L=c.L, A=L.items[a], Bt=L.items[b], start=A.x, end=Bt.x+Bt.w, mid=Bt.x-(A.x+A.w), span=end-start-A.w-Bt.w, cands=[];
    for(var m=0;m<=span;m++) for(var off=0;off+m<=span;off++){ var T=copyL(L); T.items[a]={mat:Bt.mat,w:Bt.w,x:start+off}; T.items[b]={mat:A.mat,w:A.w,x:start+off+Bt.w+m}; cands.push({T:T,d:Math.abs(m-mid),off:off,m:m}); }
    cands.sort(function(p,r){ return p.d-r.d||(p.m===mid?p.off-r.off:0)||p.off-r.off; });
    return first(cands.map(function(x){ return x.T; }),c.err);
  }
  function noQ(c,k){ var it=c.L.items[k]; return c.blank&&it&&it.mat===CH; }
  function pickFirst(){ var T=window.__NB5__&&window.__NB5__.T; return no('pick',typeof T==='function'?T('inlay_dialog','pick_first'):''); }
  function blankIx(c,k){ var n=-1; for(var i=0;i<c.strips.length;i++){ if(c.strips[i].material!==c.L.base){ n++; if(n===k) return i; } } return -1; }
  function blankDone(c,list,k,line,strict){
    var lim=list.length>maxStrips(), e=lim?null:(val(list)||X(list));
    if(lim) return no('limit','');
    if(e&&(e!==c.err||strict)) return no('rule',e,{rule:e});
    var L=parse(merge(list),c.L.base,c.L.W)||c.L;
    return { ok:true, joined:joins(list,c.L.base), model:model(L,e,true), sel:Math.min(k,L.items.length-1), line:line||'', strips:list, sig:c.sig, rule:e||null };
  }
  function blankPlace(c,k,xq){
    var B=c.L.base, cells=[], mats={}, n=-1, me=null;
    c.strips.forEach(function(s){ var tag; if(s.material===B) tag='B'; else { n++; tag=s.material===CH?'?'+n:'i'+n; mats[tag]=s.material; if(n===k) me=tag; }
      for(var z=q(s.width);z>0;z--) cells.push(tag); });
    if(!me||me.charAt(0)!=='i') return no('blank',text('blank_fixed',{base:B}));
    var w=0; cells.forEach(function(t,i){ if(t===me){ cells[i]='?'; w++; } else if(t.charAt(0)==='?') cells[i]='?'; });
    if(xq<0||xq+w>cells.length) return no('edge','');
    for(var i=xq;i<xq+w;i++) if(cells[i]!=='?') return no('missing','');
    for(i=xq;i<xq+w;i++) cells[i]=me;
    var list=[], last=null, kk=-1, cnt=-1;
    cells.forEach(function(t){ if(t!==last){ list.push({material:t==='B'?B:t==='?'?CH:mats[t],width:0}); if(t!=='B'){ cnt++; if(t===me) kk=cnt; } last=t; } list[list.length-1].width+=1/Q; });
    list.forEach(function(s){ s.width=Math.round(s.width*100)/100; });
    var r=blankDone(c,list,kk,''); if(r.ok){ r.blank=true; r.x=xq/Q; } return r;
  }
  function blankX(c,k){ var x=0, n=-1; for(var i=0;i<c.strips.length;i++){ var s=c.strips[i]; if(s.material!==c.L.base){ n++; if(n===k) return q(x); } x+=s.width; } return -1; }
  function blankMove(c,k,d){
    var x0=blankX(c,k), why=null; if(x0<0) return no('missing','');
    if(c.strips[blankIx(c,k)].material===CH) return no('blank',text('blank_fixed',{base:c.L.base}));
    for(var x=x0+d;x>=0&&x<=q(c.L.W);x+=d){ var r=blankPlace(c,k,x); if(r.ok) return r; if(!why&&r.code==='rule'&&r.reason) why=r; }
    return why||no('edge',text('cant_move'));
  }
  function blankDrag(c,k,xMm){
    var x0=blankX(c,k), want=q(xMm), W=q(c.L.W), xs=[]; if(x0<0) return no('missing','');
    for(var x=0;x<=W;x++) xs.push(x);
    xs.sort(function(a,b){ return Math.abs(a-want)-Math.abs(b-want)||Math.abs(a-x0)-Math.abs(b-x0); });
    var why=null;
    var over=(want-x0)/Q;
    for(var i=0;i<xs.length;i++){ var r=blankPlace(c,k,xs[i]); if(r.ok){ r.over=xs[i]===x0?over:0; return r; } if(!why&&r.code==='rule'&&r.reason) why=r; if(r.code==='blank') break; }
    if(why){ why.over=over; return why; }
    return no('blank',text('blank_fixed',{base:c.L.base}),{over:over});
  }
  function swap(c,k,j){
    var L=c.L; if(!L.items[k]||!L.items[j]||Math.abs(k-j)!==1) return no('missing','');
    if(L.items[k].mat===L.items[j].mat&&L.items[k].w===L.items[j].w) return no('same','');
    var line=text('swapped',{material:L.items[k].mat,inlays:L.items[j].mat});
    if(!c.blank&&(noQ(c,k)||noQ(c,j))) return pickFirst();
    if(c.blank){ var si=blankIx(c,k), sj=blankIx(c,j); if(si<0||Math.abs(si-sj)!==1) return no('blank',text('blank_fixed',{base:L.base}));
      var a=c.strips.map(function(s){ return {material:s.material,width:s.width}; }), t=a[si]; a[si]=a[sj]; a[sj]=t; return blankDone(c,a,j,line); }
    var lo=Math.min(k,j), r=swapL(c,lo,lo+1);
    if(r.L) return done(c,r.L,r.g,r.L.items[j].x,line);
    return no('rule',r.why||text('cant_move'),{rule:r.why});
  }
  function push(c,k,overMm){
    var L=c.L, it=L.items[k]; if(!it) return no('missing','');
    var j=overMm>0?k+1:k-1, nb=L.items[j]; if(!nb) return no('edge','');
    if(Math.abs(q(overMm))*2<nb.w) return no('not-far','');
    var r=swap(c,k,j); if(r.ok) r.line=text('moved_past',{material:it.mat,inlays:nb.mat});
    return r;
  }
  function center(c){
    var L=c.L; if(!L.items.length) return no('empty',text('empty_panel'));
    if(c.blank) return no('blank',text('blank_fixed',{base:L.base}));
    var g=gaps(L), g0=g[0], gn=g[g.length-1], d=Math.floor((g0+gn)/2)-g0;
    if(d===0) return no('centered',text('already_centered'));
    var sh=[]; for(var s=-g0;s<=gn;s++) if(s!==0&&Math.abs((g0+s)-(gn-s))<Math.abs(g0-gn)) sh.push(s);
    sh.sort(function(a,b){ return Math.abs(a-d)-Math.abs(b-d)||b-a; });
    var r=first(sh.map(function(s){ var T=copyL(L); T.items.forEach(function(i){ i.x+=s; }); return T; }),c.err,false,c.open);
    if(r.L) return done(c,r.L,r.g,r.L.items[0].x,text('centered'));
    var cw=cut(r.why);
    return no('rule',cw||text('cant_move'),{rule:cw});
  }
  function stepL(L,i,dir,side,st){
    var T=copyL(L), g=gaps(T), k, j;
    if(dir>0){
      if(side==='R'){ for(k=i+1;k<g.length&&g[k]===0;k++); if(k>=g.length||g[k]<st) return null; T.items[i].w+=st; for(j=i+1;j<k;j++) T.items[j].x+=st; }
      else { for(k=i;k>=0&&g[k]===0;k--); if(k<0||g[k]<st) return null; T.items[i].x-=st; T.items[i].w+=st; for(j=k;j<i;j++) T.items[j].x-=st; }
    } else {
      if(T.items[i].w-st<=0) return null;
      if(side==='R'){ for(k=i+1;k<g.length&&g[k]===0;k++); if(k>=g.length) return null; T.items[i].w-=st; for(j=i+1;j<k;j++) T.items[j].x-=st; }
      else { for(k=i;k>=0&&g[k]===0;k--); if(k<0) return null; T.items[i].x+=st; T.items[i].w-=st; for(j=k;j<i;j++) T.items[j].x+=st; }
    }
    return T;
  }
  function sides(L,i,dir){ var g=gaps(L); return dir>0?(g[i+1]>=g[i]?['R','L']:['L','R']):(g[i+1]<=g[i]?['R','L']:['L','R']); }
  function resizeL(c,L,k,dir){
    var it=L.items[k], st=stepQ(it.mat), w2=it.w+(dir>0?st:-st);
    var cands=sides(L,k,dir).map(function(s){ return stepL(L,k,dir,s,st); }).filter(Boolean), r=first(cands,c.err,dir>0,formsL(L).O);
    if(r.L) return r;
    if(dir>0&&w2/Q>maxOf(it.mat)+1e-9){
      var sm=cfg().stripMin({base:L.base}), why=r.why||val([{material:L.base,width:sm},{material:it.mat,width:w2/Q},{material:L.base,width:sm}]);
      return {code:'max',why:why,reason:why||text('no_room_wider',{material:it.mat})}; }
    if(dir<0&&w2<lowQ(it.mat)) return {code:'min',why:null,reason:S1(it.mat)};
    return {code:r.why?'rule':'room',why:r.why,reason:join(dir>0?text('no_room_wider',{material:it.mat}):text('cant_move'),r.why)};
  }
  function solverSet(L,k,mat){ var w=WS(); if(!w) return null;
    try{ var r=w.feasible(copyL(L),k,mat||undefined); return r&&Array.isArray(r.set)?r:null; }catch(e){ if(window.console) console.warn('nb-ih-w error',e); return null; } }
  function toW(c,L,k,wq,mat,strict){
    var it=L.items[k], m=mat||it.mat, st=stepQ(m), d=wq>it.w?1:-1, r;
    if(m===it.mat&&Math.abs(wq-it.w)===st){ r=first(sides(L,k,d).map(function(s){ return stepL(L,k,d,s,st); }).filter(Boolean),c.err,strict,formsL(L).O);     if(r.L) return r; }
    var w=WS(), L2=null; if(!w) return null;
    try{ L2=w.layout(copyL(L),k,wq,{mat:m,dir:d}); }catch(e){ L2=null; }
    if(!L2||!Array.isArray(L2.items)||!L2.items[k]) return null;
    if(L2.items[k].mat!==m||L2.items[k].w!==wq){ if(window.console) console.warn('nb-ih-w mismatch',{kind:'layout',mat:m,w:wq/Q}); return null; }
    var g=gateL(L2,c.err,strict); if(g.ok) return {L:g.L||L2,g:g};
    if(window.console) console.warn('nb-ih-w mismatch',{kind:'width',mat:m,w:wq/Q,why:g.why});
    return null;
  }
  function press(c,L,k,dir){
    var it=L.items[k], F=solverSet(L,k,null);
    if(F){ var list=F.set.filter(function(w){ return dir>0?w>it.w:w<it.w; }); if(dir<0) list.reverse();
      for(var i=0;i<list.length;i++){ var r=toW(c,L,k,list[i],null,dir>0); if(r) return r; } }
    var r0=resizeL(c,L,k,dir);
    if(!r0.L&&F&&dir>0&&r0.code!=='max'&&!c.err) return {code:'room',why:null,reason:join(text('no_room_wider',{material:it.mat}),S3(Math.max(F.set.length?F.set[F.set.length-1]:0,it.w)))};
    return r0;
  }
  function blankWidth(c,k,wantMm,strict){
    var si=blankIx(c,k), P=window.__V2_CHANNELS__; if(si<0||!P||typeof P.plan!=='function') return no('blank','');
    var p; try{ p=P.plan(si,wantMm); }catch(e){ p={error:''}; }
    if(!p||p.error!==undefined||!p.strips) return no('rule',(p&&p.error)||'',{rule:(p&&p.error)||null});
    return blankDone(c,p.strips.map(function(s){ return {material:s.material,width:s.width}; }),k,'',strict);
  }
  function blankResize(c,k,dir){
    var it=c.L.items[k], st=stepQ(it.mat), BW=NS.widths&&NS.widths.blank;
    if(dir>0&&BW&&typeof BW.next==='function'&&typeof BW.place==='function'){
      try{ var wq=BW.next(c,k,1);
        if(wq!=null){ var pl=BW.place(c,k,wq), li=pl&&(Array.isArray(pl)?pl:pl.strips);
          if(Array.isArray(li)){ var r=blankDone(c,li.map(function(s){ return {material:s.material,width:s.width}; }),typeof pl.k==='number'&&pl.k>=0?pl.k:k,'',true); if(r.ok) return r; if(window.console) console.warn('nb-ih-w mismatch',{kind:'blank',w:wq/Q,why:r.reason}); } } }catch(e){}
    }
    return blankWidth(c,k,(it.w+(dir>0?1:-1)*st)/Q,dir>0);
  }
  function resize(c,k,dir){
    var L=c.L, it=L.items[k]; if(!it) return no('missing','');
    if(noQ(c,k)) return pickFirst();
    if(c.blank) return blankResize(c,k,dir>0?1:-1);
    var r=press(c,L,k,dir>0?1:-1);
    if(r.L) return done(c,r.L,r.g,r.L.items[k].x,movedLines(L,r.L,k).join(' '));
    return no(r.code,r.reason,{rule:r.why||null});
  }
  function setWidth(c,k,mmv){
    var L=c.L, it=L.items[k]; if(!it) return no('missing','');
    var v=parseFloat(String(mmv==null?'':mmv).replace(',','.')), st=stepQ(it.mat), t=Math.round(v*Q/st)*st;
    var F=c.blank||noQ(c,k)?null:solverSet(L,k,null), set=F?F.set:[], lo=set.length?set[0]:lowQ(it.mat), hi=set.length?set[set.length-1]:it.w;
    if(!(v>0)||!isFinite(v)) return no('min',join(S1(it.mat),S3(Math.max(hi,it.w))));
    if(c.blank) return t>0?blankWidth(c,k,t/Q,t>it.w):no('min',S1(it.mat));
    if(noQ(c,k)) return no('dialog','');
    if(t===it.w) return no('same','');
    var tgt=t, line='';
    if(F&&set.length){
      if(t<lo){ tgt=lo; line=S1(it.mat); }
      else if(t>hi){ tgt=hi; line=hi>=maxQ(it.mat)?S2(it.mat):S3(hi); }
      else if(set.indexOf(t)<0){ var dd=t>it.w?1:-1; tgt=set.reduce(function(a,b){ var da=Math.abs(a-t), db=Math.abs(b-t); return db<da||(db===da&&(b-a)*dd>0)?b:a; }); line=S5(it.mat,t,tgt); }
      if(tgt===it.w) return no('same',line||S4(it.mat,tgt));
    } else if(t<lowQ(it.mat)){ tgt=lowQ(it.mat); line=S1(it.mat); if(tgt===it.w) return no('same',line); }
    var cur=L, last=null, guard=0, d=tgt>it.w?1:-1;
    while((d>0?cur.items[k].w<tgt:cur.items[k].w>tgt)&&guard++<400){
      var r=press(c,cur,k,d);
      if(!r.L){ if(!last) return no(r.code,join(line,r.reason),{rule:r.why||null}); return done(c,last.L,last.g,last.L.items[k].x,movedLines(L,last.L,k).join(' '),{stoppedAt:last.L.items[k].w/Q,reason:r.reason}); }
      last=r; cur=r.L;
    }
    var wl=last.L.items[k].w;
    return done(c,last.L,last.g,last.L.items[k].x,movedLines(L,last.L,k).concat([line,wl!==t&&!(wl===tgt&&line===S5(it.mat,t,tgt))?S4(it.mat,wl):'']).filter(Boolean).join(' '));
  }
  function remove(c,k){
    var L=c.L, it=L.items[k]; if(!it) return no('missing','');
    if(noQ(c,k)) return no('dialog','');
    var line=text('removed',{material:it.mat,base:L.base});
    if(c.blank){ var si=blankIx(c,k); if(si<0) return no('missing','');
      var a=c.strips.map(function(s){ return {material:s.material,width:s.width}; }); a[si]={material:CH,width:a[si].width};
      var e=val(a), M=parse(merge(a),L.base,L.W)||L; return { ok:true, model:model(M,e,true), sel:0, line:line, strips:a, sig:c.sig, rule:e||null }; }
    var T=copyL(L); T.items.splice(k,1);
    var R=first([T].concat(removeCands(T,k)),c.err), all=null;
    if(!R.L){ all=everyPlace(T); if(all&&all.length) R=first(all,c.err); }
    if(R.L){ var N1=normal(R.L)||R.L; return { ok:true, joined:joinsL(R.L), model:model(N1,R.g.why,false), sel:N1.items.length?0:-1, line:[line].concat(movedLines(L,R.L,-1)).filter(Boolean).join(' '), strips:R.g.f.O, sig:c.sig, rule:R.g.why||null }; }
    var fm=formsL(T), e2=val(fm.O)||val(fm.C)||null, N=normal(T)||T, out={ ok:true, model:model(N,e2,false), sel:N.items.length?0:-1, line:join(line,e2&&e2!==c.err?e2:''), strips:fm.O, sig:c.sig, rule:e2 };
    if(all&&e2) out.noValid=true;
    return out;
  }
  function everyPlace(T){
    var n=T.items.length, F=T.W-T.items.reduce(function(a,i){ return a+i.w; },0), cnt=1, i;
    if(F<0) return null;
    for(i=1;i<=n;i++){ cnt=cnt*(F+i)/i; if(cnt>5000) return null; }
    var out=[];
    (function rec(j,x,left,S){
      if(j===n){ out.push(S); return; }
      for(var g=0;g<=left;g++){ var C=copyL(S); C.items[j].x=x+g; rec(j+1,x+g+C.items[j].w,left-g,C); }
    })(0,0,F,copyL(T));
    return out;
  }
  function removeCands(T,k){
    var a=k-1, b=k, A=T.items[a], Bn=T.items[b], lo=A?A.x+A.w:0, hi=Bn?Bn.x:T.W, hole=hi-lo, n=T.items.length,
      sm=q(cfg().stripMin({base:T.base})), cap=Math.min(T.W,Math.max(sm,hole)+4), og=gaps(T), out=[], seen={};
    function shift(S,i,dx,floor){
      if(!dx) return true; var it=S.items[i]; it.x+=dx; var j;
      if(dx>0){ for(j=i+1;j<n;j++){ var need=S.items[j-1].x+S.items[j-1].w+floor(og[j]); if(S.items[j].x<need) S.items[j].x=need; else break; } return S.items[n-1].x+S.items[n-1].w<=S.W; }
      for(j=i-1;j>=0;j--){ var need2=S.items[j+1].x-floor(og[j+1])-S.items[j].w; if(S.items[j].x>need2) S.items[j].x=need2; else break; } return S.items[0].x>=0;
    }
    function put(S,kind,side){ var key=S.items.map(function(i){ return i.x; }).join(','); if(seen[key]) return; seen[key]=1;
      var mv=0; S.items.forEach(function(i,j){ mv+=Math.abs(i.x-T.items[j].x); }); if(mv) out.push({L:S,m:mv,kind:kind,side:side}); }
    var floors=[function(g){ return Math.min(g,sm); },function(g){ return g; },function(){ return 0; }];
    for(var d=1;d<=cap;d++) for(var l=0;l<=d;l++){ var r=d-l; if((l&&!A)||(r&&!Bn)) continue;
      floors.forEach(function(fl){ var S=copyL(T); if((!r||shift(S,b,r,fl))&&(!l||shift(S,a,-l,fl))) put(S,0,l); }); }
    if(hole>0&&(A&&Bn?touchOk(A.mat,Bn.mat)&&A.mat!==Bn.mat:A?edgeFree(A.mat):Bn?edgeFree(Bn.mat):false))
      for(var t=0;t<=hole;t++){ if((t&&!A)||(hole-t&&!Bn)) continue; var S2=copyL(T); if(A) S2.items[a].x+=t; if(Bn) S2.items[b].x-=hole-t; put(S2,1,t); }
    out.sort(function(p,s){ return p.m-s.m||p.kind-s.kind||p.side-s.side; });
    return out.map(function(x){ return x.L; });
  }
  function change(c,k,mat,wMm){
    var L=c.L, it=L.items[k]; if(!it||!mat||mat===L.base) return no('missing','');
    if(c.blank) return no('dialog','');
    if(wMm!=null&&mat===it.mat) return setWidth(c,k,wMm);
    var fc=clash(c,mat,k); if(fc) return no('finish',fc,{rule:fc});
    var st=stepQ(mat), t0=Math.max(Math.ceil(it.w/st)*st,lowQ(mat)), t=wMm!=null?snapQ(mat,wMm):t0, F=null;
    if(wMm!=null){ F=solverSet(L,k,mat); if(F&&F.set.indexOf(t)<0) return widthNo(c,mat,t,F); }
    var base=with1(L,k,null,null,mat), cands=[];
    if(t===it.w) cands.push(base);
    else if(t<it.w) cands.push(with1(L,k,null,t,mat),with1(L,k,it.x+it.w-t,t,mat));
    else [['more'],['R'],['L'],['alt']].forEach(function(mode){
      var T=base, n=0, ok=true;
      while(T.items[k].w<t&&ok&&n++<200){ var s=mode[0]==='more'?sides(T,k,1):mode[0]==='alt'?(n%2?['R','L']:['L','R']):[mode[0]], N=null;
        for(var i=0;i<s.length&&!N;i++) N=stepL(T,k,1,s[i],Math.min(1,t-T.items[k].w)); if(N) T=N; else ok=false; }
      if(ok) cands.push(T); });
    cands=cands.filter(function(T){ return !touchSame(T); });
    var r=first(cands,c.err,t>it.w);
    if(r.L) return done(c,r.L,r.g,r.L.items[k].x,movedLines(L,r.L,k).join(' '));
    F=F||solverSet(L,k,mat);
    if(F&&F.set.length){ var tg=wMm!=null?t:F.set.reduce(function(a,b){ var da=Math.abs(a-t0), db=Math.abs(b-t0); return db<da||(db===da&&b>a)?b:a; });
      var r2=toW(c,L,k,tg,mat,tg>it.w); if(r2) return done(c,r2.L,r2.g,r2.L.items[k].x,movedLines(L,r2.L,k).join(' ')); }
    return no(r.why?'rule':'room',join(text('no_room_wider',{material:mat}),r.why),{rule:r.why});
  }
  function rangeOf(c,kind,a,b){
    if(c.blank) return no('dialog','');
    var mat, F, it=null, t0, r;
    if(kind==='add'){ mat=a; if(!mat||mat===c.L.base) return no('missing','');
      var fc=clash(c,mat,-1); if(fc) return no('finish',fc,{rule:fc});
      F=feasAdd(c,mat,b==null?null:+b);
      if(!F||!F.set.length){ r=add(c,mat,b==null?null:+b); if(!r.ok) return r; F={set:[q(r.width)]}; }
      t0=F.set[0]; }
    else if(kind==='change'){ it=c.L.items[a]; mat=b; if(!it||!mat||mat===c.L.base) return no('missing','');
      var fc2=mat===it.mat?null:clash(c,mat,a); if(fc2) return no('finish',fc2,{rule:fc2});
      F=solverSet(c.L,a,mat);
      if(!F||!F.set.length){ r=mat===it.mat?{ok:true}:change(c,a,mat); if(!r.ok) return r; F={set:[mat===it.mat?it.w:q((r.model.inlays[a]||{w:it.w/Q}).w)]}; }
      var tq=Math.max(it.w,lowQ(mat)); t0=F.set.reduce(function(x,y){ var dx=Math.abs(x-tq), dy=Math.abs(y-tq); return dy<dx||(dy===dx&&y>x)?y:x; }); }
    else return no('missing','');
    var set=F.set.slice().sort(function(x,y){ return x-y; });
    return { ok:true, mat:mat, lo:set[0]/Q, hi:set[set.length-1]/Q, feas:set.map(function(x){ return x/Q; }), step:stepOf(mat), def:t0/Q, min:lowQ(mat)/Q, max:maxOf(mat) };
  }
  function snapW(rg,typed,cur){
    if(!rg||!rg.ok||!rg.feas||!rg.feas.length) return {w:cur,line:'',bad:true};
    var set=rg.feas.map(q), lo=set[0], hi=set[set.length-1], v=parseFloat(String(typed==null?'':typed).replace(',','.')), st=Math.max(1,q(rg.step)), m=rg.mat;
    if(!(v>0)||!isFinite(v)) return {w:cur,line:join(S1(m),S3(hi)),bad:true};
    var t=Math.round(v*Q/st)*st, cq=q(cur);
    if(t<lo) return {w:lo/Q,line:S1(m),bad:false};
    if(t>hi) return {w:hi/Q,line:hi>=maxQ(m)?S2(m):S3(hi),bad:false};
    var d=t>=cq?1:-1, w=set.reduce(function(a,b){ var da=Math.abs(a-t), db=Math.abs(b-t); return db<da||(db===da&&(b-a)*d>0)?b:a; });
    return {w:w/Q,line:w!==t?S5(m,t,w):'',bad:false};
  }
  function gapsLine(rg){ try{ if(!rg||!rg.ok||!rg.feas||rg.feas.length<2) return ''; return S6(rg.feas.map(q).sort(function(a,b){ return a-b; }),Math.max(1,q(rg.step))); }catch(e){ return ''; } }
  function stepW(rg,cur,dir){
    if(!rg||!rg.ok||!rg.feas) return null; var cq=q(cur), l=rg.feas.map(q).filter(function(x){ return dir>0?x>cq:x<cq; });
    return l.length?(dir>0?l[0]:l[l.length-1])/Q:null;
  }

  var memo={s:null,m:{}};
  function cached(key,fn){ var s=sig(); if(memo.s!==s) memo={s:s,m:{}}; if(!(key in memo.m)) memo.m[key]=fn(); return memo.m[key]; }
  function offered(){
    var d=D(), s=S(), b=B(); if(!d||!d.m||!s) return [];
    var dis=(b.disabled_materials||[]), r=b.rules||{}, lists=[].concat(r.flexible_memorial_materials||[],r.needs_metal_edges_materials||[],r.protected_neighbor_materials||[],r.coated_materials||[],
      r.metal_edge_exempt_materials||[],Object.keys(r.width_increment_materials||{}),Object.keys(r.max_width_materials||{}),[r.whale_bone_material]), seen={}, out=[];
    Object.keys(d.m).forEach(function(n){
      if(n===s.baseMetal||dis.indexOf(n)>=0) return;
      try{ if(typeof stripRuleBlock==='function'&&stripRuleBlock(n)) return; }catch(e){}
      var m=d.m[n], key=lists.indexOf(n)>=0?n:JSON.stringify([m.g,m.s,/crushed/i.test(n),minInlay(n)]);
      if(!seen[key]){ seen[key]=1; out.push(n); } });
    return out.sort(function(a,b){ return minInlay(a)-minInlay(b); });
  }
  function canOf(r){ return {ok:!!(r&&r.ok),reason:r&&!r.ok?r.reason:''}; }

  function run(fn){ return function(){ var c=read(); if(!c) return no('off',''); var a=[c].concat([].slice.call(arguments)); return fn.apply(null,a); }; }
  var act={ add:run(add), move:run(move), drag:run(drag), push:run(push), swap:run(swap), center:run(center), resize:run(resize), setWidth:run(setWidth), remove:run(remove), change:run(change) };

  function on(){
    try{
      if(!NS.BandEngine||!window.__NB5__||typeof window.__NB5__.on!=='function'||!window.__NB5__.on()) return false;
      if(!textsIn()) return false;
      return !!read();
    }catch(e){ return false; }
  }
  function commit(r){
    if(!r||!r.ok||!Array.isArray(r.strips)||r.sig!==sig()||r.changed===false) return false;
    var s=S(); if(!s) return false;
    var before=NS.core.sel;
    try{ pushUndo(); }catch(e){}
    try{ var u0=U(); if(u0&&u0.length) selOf.set(u0[u0.length-1],before); }catch(e){}
    s.strips=r.strips.map(function(x){ return {material:x.material,width:x.width}; });
    s.selectedStrip=-1;
    var col=document.getElementById('controlsCol');
    try{ if(col) renderComposePanel(col); }catch(e){ if(window.console) console.error('inlay handling:',e); }
    try{ renderRing(); }catch(e){}
    try{ updatePrice(); }catch(e){}
    try{ var u1=U(), f1=u1&&u1.length?finOf.get(u1[u1.length-1]):null; if(f1&&f1.a==null) f1.a=s.finish; }catch(e){}
    try{ (col||document.body).dispatchEvent(new Event('change')); }catch(e){}
    NS.core.sel=typeof r.sel==='number'?r.sel:-1;
    return true;
  }
  var selOf=typeof WeakMap==='function'?new WeakMap():{ set:function(){}, get:function(){} };
  var finOf=typeof WeakMap==='function'?new WeakMap():{ set:function(){}, get:function(){} };
  try{ if(typeof validateProposedStrips==='function'&&!validateProposedStrips.__nbihw){ var vp0=validateProposedStrips;
    validateProposedStrips=function(a){ var e=vp0.apply(this,arguments); if(e||!isBlank()||!Array.isArray(a)) return e;
      try{ var w=NS.widths, s=S(); if(w&&s&&typeof w.finishClash==='function') return w.finishClash([s.baseMetal].concat(a.map(function(x){ return x&&x.material; }).filter(function(n){ return n&&n!==CH; })))||e; }catch(x){}
      return e; };
    validateProposedStrips.__nbihw=true; } }catch(e){}
  try{ if(typeof pushUndo==='function'&&!pushUndo.__nbihw){ var pu0=pushUndo; pushUndo=function(){ var s=S(), fz=s&&s.finish, r=pu0.apply(this,arguments); try{ var u=U(); if(u&&u.length&&fz){ var rec={b:fz,a:null}; finOf.set(u[u.length-1],rec); Promise.resolve().then(function(){ try{ if(rec.a==null){ var s2=S(); rec.a=s2?s2.finish:null; } }catch(e){} }); } }catch(e){} return r; }; pushUndo.__nbihw=true; } }catch(e){}
  function look(list){ var s=S(), m=merge((list||[]).filter(function(x){ return x&&x.width>0; })); if(s&&m.length&&m[m.length-1].material===s.baseMetal) m.pop(); return JSON.stringify(m.map(function(x){ return [x.material,Math.round(x.width*1000)]; })); }
  function rwStep(e,s){ try{ return !!e&&typeof e.rw==='number'&&(e.rwA==null||Math.abs(e.rwA-s.ringWidth)<1e-6)&&Math.abs(e.rw-s.ringWidth)>1e-6; }catch(x){ return false; } }
  function realStep(){ var u=U(), s=S(); if(!u||!s) return -1; var now=look(s.strips); for(var i=u.length-1;i>=0;i--) if(look(u[i].strips)!==now||rwStep(u[i],s)) return i; return -1; }
  function undo(){
    var u=U(), i=realStep(); if(!u||!u.length||i<0) return no('nothing',text('nothing_to_undo'));
    var entry=u[i], was=selOf.get(entry), fin=finOf.get(entry);
    try{ var sF=S(); fin=fin&&fin.a&&fin.b!==fin.a&&sF&&sF.finish===fin.a?fin.b:null; }catch(e){ fin=null; }
    try{ while(u.length>i+1) u.pop(); undoAction(); }catch(e){ return no('error',''); }
    try{ var s0=S(); if(fin&&s0&&s0.finish!==fin){ s0.finish=fin; try{ renderRing(); }catch(e){} try{ updatePrice(); }catch(e){} try{ window.__V2_ROUTER__.rerenderSection('finish'); }catch(e){} } }catch(e){}
    try{ var col=document.getElementById('controlsCol'); (col||document.body).dispatchEvent(new Event('change')); }catch(e){}
    var c=read(), n=c?c.L.items.length:0, k=typeof was==='number'&&was>=0?was:NS.core.sel;
    NS.core.sel=n?Math.min(Math.max(k,0),n-1):-1;
    return { ok:true, line:text('undone'), sel:NS.core.sel, model:c?model(c.L,c.err,c.blank):null };
  }
  function audit(r){ try{ if(r&&!r.ok&&r.rule) ringAudit.record('validation','composer_rule_blocked',{message:nbK(r.rule)}); }catch(e){} }

  NS.core={
    KEYS:KEYS.slice(), sel:-1,
    on:on,
    model:function(){ var c=read(); return c?model(c.L,c.err,c.blank):null; },
    gate:function(m){ var c=read(), L=fromModel(m); if(!L) return {ok:false,code:'grid',reason:''}; var g=gateL(L,c?c.err:null); return {ok:g.ok,code:g.ok?'':g.code,reason:g.why||''}; },
    forms:function(m){ var L=fromModel(m); return L?formsL(L):null; },
    act:act,
    can:{
      add:function(mat,at){ return cached('a:'+mat+(at!=null?':'+at:''),function(){ return canOf(at!=null?act.add(mat,at):act.add(mat)); }); },
      any:function(){ return cached('any',function(){ var c=read(); if(!c) return {ok:false,reason:''}; if(c.blank) return {ok:true,reason:''};
        var cl=clash(c,null,-1); if(cl) return {ok:false,reason:cl};
        var l=offered(); for(var i=0;i<l.length;i++) if(add(c,l[i]).ok) return {ok:true,reason:''}; return {ok:false,reason:text('no_room_any')}; }); },
      move:function(k,d){ return cached('m:'+k+':'+d,function(){ return canOf(act.move(k,d)); }); },
      resize:function(k,d){ return cached('r:'+k+':'+d,function(){ return canOf(act.resize(k,d)); }); },
      swap:function(k,j){ return cached('s:'+k+':'+j,function(){ return canOf(act.swap(k,j)); }); },
      center:function(){ return cached('c',function(){ return canOf(act.center()); }); },
      undo:function(){ return realStep()>=0?{ok:true,reason:''}:{ok:false,reason:text('nothing_to_undo')}; }
    },
    commit:commit, undo:undo, audit:audit,
    range:function(kind,a,b){ var c=read(); return c?rangeOf(c,kind,a,b):no('off',''); },
    snapW:snapW, stepW:stepW, gapsLine:gapsLine,
    clash:function(mat){ var c=read(); return c?clash(c,mat||null,-1):null; },
    preview:function(mat){ return act.add(mat); },
    text:text
  };
})();

(function(){
  'use strict';
  var NS=window.__NB_IH__=window.__NB_IH__||{}, core=NS.core; if(!core) return;
  var CH='(choose)', TH=6, GOLD='nb-ih-sel';
  var st={ msg:'', sr:'', broken:false, drag:null, done:false, msgEl:null };
  function N5(){ return window.__NB5__||null; }
  function I(k,v){ var n=N5(); return n&&typeof n.T==='function'?n.T('inlays',k,v):''; }
  function X(k,v){ return core.text(k,v); }
  function fm(x){ return String(Math.round(Number(x)*1000)/1000); }
  function look(m){ var n=N5(); try{ return n&&n.look?n.look(m)||'':''; }catch(e){ return ''; } }
  function S(){ try{ return typeof state!=='undefined'?state:null; }catch(e){ return null; } }
  function col(){ return document.getElementById('controlsCol'); }
  function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e; }
  function at(e,o){ for(var k in o) if(o[k]!=null&&o[k]!=='') e.setAttribute(k,o[k]); return e; }
  function nm(m){ return m===CH?'?':nbN(m); }
  function staff(){ try{ return typeof _staffMode!=='undefined'&&!!_staffMode&&typeof bindStaffPrice==='function'; }catch(e){ return false; } }
  function minOf(n){ try{ var b=BUILDER, x=(DATA.m[n]||{}).mi||{}, v=parseFloat(x.solid_inlay||x.inlay_swarf||b.material_default_min_width); return Math.max(isNaN(v)?0:v,b.strip_width.min); }catch(e){ return 0; } }
  function on(){ return !st.broken&&!!core.on(); }
  function flow(m){ var A=window.__NB_IA__; try{ return A&&A.active(m||core.model())?A:null; }catch(e){ return null; } }
  function wback(c){ var w=c.querySelector(':scope>.nb-ih .width-control'), a; if(!w) return; a=c.querySelector(':scope>.composer-actions'); if(a) a.before(w); else c.prepend(w); }
  function rm(c){ wback(c); [].slice.call(c.querySelectorAll(':scope>.nb-ih')).forEach(function(e){ if(e.__nbih&&e.__nbih.ro) e.__nbih.ro.disconnect(); e.remove(); }); }
  function openOf(list){ var s=S(), o=[]; (list||[]).forEach(function(x){ var l=o[o.length-1]; if(l&&l.material===x.material) l.width+=x.width; else o.push({material:x.material,width:x.width}); });
    if(s&&o.length&&o[o.length-1].material===s.baseMetal) o.pop(); return o; }
  function same(a,b){ return a.length===b.length&&a.every(function(s,i){ return s.material===b[i].material&&Math.abs(s.width-b[i].width)<1e-9; }); }

  function joinLine(J){ return (J||[]).map(function(j){ return 'Your '+(j.n===2?'two ':'')+j.mat+' strips are now one '+j.w+' mm strip.'; }).join(' '); }
  function dragJoins(a,b){
    var s=S(), W=function(l,m){ return l.filter(function(x){ return x.material===m; }).map(function(x){ return fm(x.width); }); }, seen={}, out=[];
    a.forEach(function(x){ var m=x.material; if(m===s.baseMetal||m===CH||seen[m]) return; seen[m]=1;
      var wa=W(a,m), wb=W(b,m), d=wa.length-wb.length, nw; if(d<1) return; nw=wb.filter(function(w){ var i=wa.indexOf(w); if(i<0) return true; wa.splice(i,1); return false; });
      nw.forEach(function(w,i){ out.push({mat:m,n:i<nw.length-1?2:d+2-nw.length,w:w}); }); });
    return out; }
  function sayR(J,line,tone){ J=joinLine(J); st.jn=J?'*':''; say(J||line,'',J?'plain':tone); }
  function undoNow(key){ var u=UQ(), u0=u?u.slice():[], r=core.undo(); if(r.ok&&u){ var w=msU.get(u0[u.length]); if(w) st.ms=w; } st.jn=''; if(key) st.fk=key; mark(); say(r.ok?r.line:r.reason,'',r.ok?'plain':''); }
  function joinBtn(m){ var on=!!st.jn&&!!st.msg, b=m.querySelector('.nb-cw-undo'); m.classList.toggle('nb-cw-on',on);
    if(on&&!b) m.insertBefore(btn('nb-cw-undo','jundo',X('undo')||'Undo',function(){ undoNow('x'); }),m.lastChild); else if(!on&&b) b.remove(); }

  function msgEl(){ if(!st.msgEl){ var m=at(el('div','nb-ih nb-ih-msg'),{'aria-live':'polite'}); m.append(el('span','nb-ih-mt'),el('span','nb-ih-sr')); st.msgEl=m;
    var has=false; try{ has=CSS.supports('selector(:has(*))'); }catch(e){}
    if(!has){ var e0=function(){ m.classList.toggle('nb-ih-mt0',![].some.call(m.querySelectorAll('.nb-ih-mt'),function(x){ return x.firstChild; })); }; e0(); new MutationObserver(e0).observe(m,{ childList:true, characterData:true, subtree:true }); } } return st.msgEl; }
  function say(t,sr,tone){ var nt=nbN(t||''); if(!nt&&!sr&&st.jn&&(st.jn==='*'||st.jn===sigNow())) return; if(st.jn!=='*'&&nt!==st.msg) st.jn=''; st.msg=nt; st.sr=sr||''; st.tone=t&&tone||''; var m=msgEl(), fl=!!st.tone&&!!flow(); m.classList.toggle('nb-ia-ok',fl&&st.tone==='ok'); m.classList.toggle('nb-ia-plain',fl&&st.tone==='plain'); if(m.firstChild.textContent!==st.msg) m.firstChild.textContent=st.msg; if(m.lastChild.textContent!==st.sr) m.lastChild.textContent=st.sr; joinBtn(m); }
  function sigNow(){ var s=S(); try{ return s?JSON.stringify([s.baseMetal,s.ringWidth,s.profile,s.finish,s.sleeve,s.precutStyle,s.strips]):null; }catch(e){ return null; } }
  function mark(){ st.lastSig=sigNow(); if(st.jn==='*'){ st.jn=st.lastSig; showLine(st.jn,0); } }
  function showLine(sg,n){ setTimeout(function(){ try{
    var c=col(), m=st.msgEl, H=window.__V2_BACK__&&window.__V2_BACK__.state; if(st.jn!==sg||!c||!m||!m.isConnected) return;
    if(H&&(H.busy||H.lt)&&n<30) return showLine(sg,n+1);
    top(c);
    var u=m.querySelector('.nb-cw-undo'), a=m.getBoundingClientRect(), b=u?u.getBoundingClientRect():a, t=Math.min(a.top,b.top), e=Math.max(a.bottom,b.bottom), sp=box(c), s0=sp?sp.getBoundingClientRect().top+sp.clientTop:0,
      lo=s0+(parseFloat(c.style.getPropertyValue('--nb-ih-top'))||0), hi=sp?s0+sp.clientHeight:innerHeight, k=c.querySelector(':scope>.nb-ih-blk'), P=k&&(k.compareDocumentPosition(m)&4)?[k,k.querySelector('.nb-ih-pin')]:[];
    P.forEach(function(x){ var q=x&&getComputedStyle(x); if(q&&q.position==='sticky') lo=Math.max(lo,s0+(parseFloat(q.top)||0)+x.offsetHeight); });
    ['v2-price','nbStepBar'].forEach(function(i){ var x=document.getElementById(i), q=x&&getComputedStyle(x); if(q&&q.display!=='none'&&x.offsetHeight&&/fixed|sticky/.test(q.position)) hi=Math.min(hi,x.getBoundingClientRect().top); });
    var d=t<lo?t-lo-8:e>hi?Math.min(e-hi+8,t-lo-8):0; if(d) (sp||window).scrollBy(0,d);
  }catch(x){} },n?30:0); }

  function parts(m){ var o=[], p=0, n=m.inlays.length;
    m.inlays.forEach(function(it,i){ if(it.x>p+1e-9) o.push({mat:m.base,w:it.x-p,x:p,k:-1,g:i}); o.push({mat:it.mat,w:it.w,x:it.x,k:it.k}); p=it.x+it.w; });
    if(m.W>p+1e-9||!o.length) o.push({mat:m.base,w:m.W-p,x:p,k:-1,g:n});
    return o; }
  function metalOn(){ try{ var t=BUILDER.ui_texts.inlays; return ['metal_here','no_room_here'].every(function(k){ return typeof t[k]==='string'&&!!t[k].trim(); }); }catch(e){ return false; } }
  function gapsOf(m){ var g=[], p=0; m.inlays.forEach(function(i){ g.push(i.x-p); p=i.x+i.w; }); g.push(m.W-p); return g; }
  function msOf(m,g){ var n=m.inlays.length; return { g:g, lm:g>0?m.inlays[g-1].mat:null, rm:g<n?m.inlays[g].mat:null }; }
  function msFind(m){
    var s=st.ms; if(!s||!m||m.blank||!metalOn()) return -1;
    var G=gapsOf(m), n=m.inlays.length, best=-1;
    for(var g=0;g<=n;g++){ if(!(G[g]>1e-9)) continue; if((g?m.inlays[g-1].mat:null)!==s.lm||(g<n?m.inlays[g].mat:null)!==s.rm) continue; if(best<0||Math.abs(g-s.g)<Math.abs(best-s.g)) best=g; }
    return best;
  }
  var msU=typeof WeakMap==='function'?new WeakMap():{ set:function(){}, get:function(){} };
  function UQ(){ try{ return typeof undoStack!=='undefined'?undoStack:null; }catch(e){ return null; } }
  function pc(x,W){ return (x/W*100)+'%'; }

  function mkBar(m,k,live,msp){
    var mz=!!live&&!m.blank&&metalOn();
    var blk=el('div','nb-ih nb-ih-blk'), pin=el('div','nb-ih-pin'), wrap=el('div','nb-ih-wrap'),
      bar=at(el('div','nb-ih-bar'),{role:'group','aria-label':I('band_label')}), ml=at(el('div','nb-ih-ml'),{'aria-hidden':mz?null:'true'}),
      tip=at(el('div','nb-ih-tip'),{'aria-hidden':'true'}), nums=at(el('div','nb-ih-nums'),{'aria-hidden':'true'}),
      ends=at(el('div','nb-ih-ends'),{'aria-hidden':'true'}), lay=el('div','nb-ih-lay');
    tip.hidden=true; bar.style.background=look(m.base); bar.append(ml);
    ends.append(el('span',null,I('role_left_edge')),el('span',null,I('role_right_edge')));
    wrap.append(bar,tip); pin.append(wrap,nums); blk.append(pin,ends,lay);
    var els=m.inlays.map(function(it){ var b=at(el('div','nb-ih-in'+(it.mat===CH?' nb-ih-q':'')),{role:live?'button':null,'data-nbih':live?'b'+it.k:null});     if(it.mat===CH) b.textContent='?'; else b.style.background=look(it.mat); bar.append(b); return b; });
    var R={blk:blk,bar:bar,ml:ml,tip:tip,nums:nums,lay:lay,els:els,live:live,mz:mz,msp:msp>=0?msp:-1};
    blk.__nbih=R;
    if(window.ResizeObserver){ R.ro=new ResizeObserver(function(){ if(live&&blk.parentElement) top(blk.parentElement); fit(R); }); R.ro.observe(nums); var vp=live&&document.getElementById('v2-price'); if(vp) R.ro.observe(vp); if(live) ['aside.v2-preview','#nbPcSteps'].forEach(function(q){ var a=document.querySelector(q); if(a) R.ro.observe(a); }); if(live){ if(st.ro) st.ro.disconnect(); st.ro=R.ro; }   }    
    upd(R,m,k);
    if(live){ bar.addEventListener('pointerdown',down); bar.addEventListener('pointermove',move); bar.addEventListener('pointerup',up); bar.addEventListener('pointercancel',up);
      bar.addEventListener('lostpointercapture',function(e){ var d=st.drag; if(d&&d.id===e.pointerId&&d.R===R) up(e); });
      bar.addEventListener('keydown',keys); }
    if(staff()&&live) parts(m).forEach(function(p){ var e=p.k>=0?els[p.k]:null; if(!e){ e=[].filter.call(ml.children,function(z){ return +z.getAttribute('data-x')===p.x; })[0]; }
      try{ if(e&&p.mat!==CH) bindStaffPrice(e,'title','strip',p.mat,p.w,p.mat+' '+fm(p.w)+'mm: '); }catch(x){} });
    return blk;
  }
  function upd(R,m,k,tipOn){
    var W=m.W, P=parts(m);
    var ms=R.msp>=0?R.msp:-1, t0=ms>=0?'m'+ms:m.inlays.length?'b'+(k<0?0:k):R.mz?'m0':'';
    R.ml.textContent=''; P.forEach(function(p){ if(p.k>=0) return; var e=el('div','nb-ih-mp'); e.style.left=pc(p.x,W); e.style.width=pc(p.w,W); e.style.background=look(p.mat); e.setAttribute('data-x',p.x); e.setAttribute('data-g',p.g);
      if(p.g===ms) e.classList.add(GOLD);
      if(R.mz){ e.classList.add('nb-ih-mz'); at(e,{role:'button','data-nbih':'m'+p.g,tabindex:t0==='m'+p.g?'0':'-1','aria-pressed':String(p.g===ms),'aria-label':I('piece_aria',{material:p.mat,width:fm(p.w)})||p.mat}); }
      R.ml.append(e); });
    m.inlays.forEach(function(it,i){ var b=R.els[i]; if(!b) return; b.style.left=pc(it.x,W); b.style.width=pc(it.w,W); b.classList.toggle(GOLD,i===k);
      if(R.live){ at(b,{'data-k':i,'data-nbih':'b'+i,tabindex:t0==='b'+i?'0':'-1','aria-pressed':String(i===k),'aria-label':I('piece_aria',{material:nm(it.mat),width:fm(it.w)})||nm(it.mat)}); } });
    R.nums.textContent=''; P.forEach(function(p){ var s=el('span',null,fm(p.w)); s.setAttribute('data-c',(p.x+p.w/2)/W*100); if(p.k<0) s.setAttribute('data-m','1'); R.nums.append(s); });
    R.lay.textContent=''; P.forEach(function(p){ var x=el('span','nb-ih-pc'+(p.mat===CH?' nb-ih-pq':'')), i=el('i'); if(p.mat!==CH) i.style.background=look(p.mat); x.append(i,el('span',null,nm(p.mat)+' '),el('b',null,fm(p.w))); R.lay.append(x); });
    R.lw=-1;
    if(tipOn&&k>=0&&m.inlays[k]){ var it=m.inlays[k]; R.tip.hidden=false; R.tip.textContent=X('drag_tip',{mm:fm(it.x)}); var ww=R.bar.clientWidth, c=(it.x+it.w/2)/W*ww, tw=R.tip.offsetWidth; R.tip.style.left=Math.max(0,Math.min(ww-tw,c-tw/2))+'px'; }
    else R.tip.hidden=true;
    fit(R);
  }
  var RH=20;
  function fit(R){
    var n=R.nums; if(!n.isConnected){ requestAnimationFrame(function(){ if(n.isConnected) fit(R); }); return; }
    var W=n.clientWidth, mx=0; if(!W||W===R.lw) return; R.lw=W;
    var MR=R.live?4:(innerWidth<900?2:4), sp=[].map.call(n.children,function(s){ s.style.display=''; var w=s.offsetWidth, c=parseFloat(s.getAttribute('data-c'))/100*W; return {s:s,w:w,l:Math.max(0,Math.min(W-w,c-w/2)),m:s.getAttribute('data-m')==='1'}; });
    function lay(list,drop){ var rows=[], ok=true, r, i; for(i=0;i<MR;i++) rows.push([]);
      function ov(r,a){ var o=0; rows[r].forEach(function(b){ var x=Math.min(a.l+a.w+6,b.l+b.w+6)-Math.max(a.l,b.l); if(x>0) o+=x; }); return o; }
      list.forEach(function(a){ for(r=0;r<MR&&ov(r,a)>0;r++); if(r>=MR){ if(!drop){ ok=false; r=-1; } else if(a.m){ a.r=-1; return; } else { var b=0; for(i=1;i<MR;i++) if(ov(i,a)<ov(b,a)) b=i; r=b; } } a.r=r; if(r>=0) rows[r].push(a); });
      return ok; }
    if(!lay(sp,false)) lay(sp.filter(function(a){ return !a.m; }).concat(sp.filter(function(a){ return a.m; })),true);
    sp.forEach(function(a){ if(a.r<0){ a.s.style.display='none'; return; } a.s.style.left=a.l+'px'; a.s.style.top=(a.r*RH)+'px'; if(a.r>mx) mx=a.r; });
    n.style.height=(RH*(mx+1))+'px';
    if(R.live&&R.blk.parentElement) pinH(R.blk.parentElement);
  }

  function btn(cls,key,txt,fn,aria){ var b=at(el('button','nb-ih-b'+(cls?' '+cls:''),txt),{type:'button','data-nbih':key,'aria-label':aria}); b.onclick=function(e){ e.preventDefault(); e.stopPropagation(); say(''); st.act=key; try{ fn(); }catch(x){ fail(x); } st.act=''; }; return b; }
  function grey(b,c){ if(c&&!c.ok){ b.setAttribute('aria-disabled','true'); b.classList.add('nb-ih-dis'); if(c.reason) b.title=nbN(c.reason); } return b; }
  function run(r,k){
    if(!r) return;
    if(r.ok){ var line=[r.line,r.stoppedAt!=null?r.reason:''].filter(Boolean).join(' '), F=flow(); if(F) line=F.line(r,k,line);
      sayR(r.joined,line,r.stoppedAt!=null&&r.reason?'':/^(rm)$/.test(st.act)?'plain':'ok'); var ok=core.commit(r);
      mark(); if(!ok) paint(); return; }
    if(r.code==='dialog') return pick(k);
    say(r.reason||''); core.audit(r);
  }
  function picked(r){ if(!r||!r.ok) return; var u=UQ(); if(r.at!=null&&st.msOpen&&u&&u.length) msU.set(u[u.length-1],st.msOpen); st.msOpen=null; st.ms=null;
    if(typeof r.sel==='number') core.sel=r.sel; sayR(r.joined,r.line||'',r.tone); mark(); paint(); }    
  function pick(k){
    if(k==null){ var m0=core.model(); if(m0&&m0.blank&&core.sel>=0&&m0.inlays[core.sel]&&m0.inlays[core.sel].mat===CH) k=core.sel; }
    var P=NS.picker, r=null, g=k==null?msFind(core.model()):-1;
    st.msOpen=g>=0?st.ms:null;
    try{ r=k!=null?P.openChange(k,picked):g>=0?P.openAdd(picked,g):P.openAdd(picked); }catch(e){ if(window.console) console.error('inlay handling picker:',e); }
    if(r&&!r.ok) say(r.reason||'');
  }

  function mkTools(m){
    var row=el('div','nb-ih nb-ih-tools'), anyOk=core.can.any();
    row.append(grey(btn('nb-ih-main','add',X('add_inlay'),function(){ pick(null); }),anyOk),
      grey(btn('','undo',X('undo'),function(){ undoNow(); }),core.can.undo()),    
      grey(btn('','center',X('center'),function(){ var k=core.sel; run(core.act.center()); if(k>=0) core.sel=k; }),core.can.center()));
    return row;
  }
  function mkPanel(m,k){
    var p=at(el('div','nb-ih nb-ih-panel'),{role:'group'});
    if(k<0){ p.classList.add('nb-ih-empty'); p.append(el('div','nb-ih-where',X('empty_panel'))); return p; }
    var it=m.inlays[k], q=it.mat===CH, prev=m.inlays[k-1], next=m.inlays[k+1];
    p.setAttribute('aria-label',nm(it.mat));
    var h=el('div','nb-ih-h'), hl=el('span','nb-ih-hl'), sw=el('i','nb-ih-sw'+(q?' nb-ih-pq':'')), mn=q?'':X('from_min',{mm:fm(minOf(it.mat))});
    if(!q) sw.style.background=look(it.mat);
    var nb=btn('nb-ih-name','name',null,function(){ pick(k); },[nm(it.mat),I('change_material')].filter(Boolean).join(', ')); at(sw,{'aria-hidden':'true'}); nb.append(sw,el('span',null,nm(it.mat))); hl.append(nb);
    if(mn) hl.append(el('span','nb-ih-where',mn));
    h.append(hl,btn('nb-ih-link','rm',I('remove'),function(){ run(core.act.remove(k),k); })); p.append(h);
    var lb=function(t){ return el('span','nb-ih-lb',t); };
    var w=el('div','nb-ih-row'), box=at(el('input','nb-ih-val'),{type:'text',inputmode:'decimal','data-nbih':'wv','aria-label':I('width_aria'),autocomplete:'off'});
    box.value=fm(it.w);
    box.onkeydown=function(e){ e.stopPropagation(); if(e.key==='Enter'){ e.preventDefault(); box.blur(); } else if(e.key==='Escape') box.value=fm(it.w); };
    box.onchange=function(){ say(''); var r=core.act.setWidth(k,box.value); if(!r.ok){ box.value=fm(it.w); if(r.code==='same'){ say(r.reason||''); return; } } run(r,k); };
    w.append(lb(X('width_label')),grey(btn('nb-ih-sq','w-','−',function(){ run(core.act.resize(k,-1),k); },I('narrower')),core.can.resize(k,-1)),box,
      grey(btn('nb-ih-sq','w+','+',function(){ run(core.act.resize(k,1),k); },I('wider')),core.can.resize(k,1)),el('span','nb-ih-where','mm'));
    p.append(w);
    var mv=el('div','nb-ih-row');
    mv.append(lb(X('move_label')),grey(btn('nb-ih-sq','m-','←',function(){ run(core.act.move(k,-1),k); },I('move_left')),core.can.move(k,-1)),
      grey(btn('nb-ih-sq','m+','→',function(){ run(core.act.move(k,1),k); },I('move_right')),core.can.move(k,1)),el('span','nb-ih-where nb-ih-pos',X('from_left',{mm:fm(it.x)})));
    p.append(mv);
    if(prev||next){ var sr=el('div','nb-ih-row'); sr.append(lb(X('swap_label')));
      [[prev,k-1,'swap_left','sl'],[next,k+1,'swap_right','sr']].forEach(function(a){ if(!a[0]) return; if(a[0].mat===it.mat&&Math.abs(a[0].w-it.w)<1e-9) return;     var t=X(a[2],{material:nm(a[0].mat)}); if(!t) return;
        var b=btn('nb-ih-swap',a[3],null,function(){ var r=core.act.swap(k,a[1]); st.fk=r&&r.ok?(a[3]==='sr'?'sl':'sr'):null; run(r,k); });     b.append(at(el('span','nb-ih-ic','⇆'),{'aria-hidden':'true'}),document.createTextNode(' '+t)); sr.append(grey(b,core.can.swap(k,a[1]))); });
      p.append(sr); }
    return p;
  }
  function mkMetal(m,g){
    var w=gapsOf(m)[g], p=at(el('div','nb-ih nb-ih-panel nb-ih-mpanel'),{role:'group','aria-label':nbN(m.base)}), h=el('div','nb-ih-h'), hl=el('span','nb-ih-hl'),
      nmE=el('span','nb-ih-mn'), sw=at(el('i','nb-ih-sw'),{'aria-hidden':'true'});
    sw.style.background=look(m.base); nmE.append(sw,el('span',null,nbN(m.base))); hl.append(nmE,el('span','nb-ih-where',fm(w)+'mm')); h.append(hl); p.append(h);
    var r1=el('div','nb-ih-row nb-ih-mh'); r1.append(el('span',null,I('metal_here'))); p.append(r1);
    var r2=el('div','nb-ih-row'); r2.append(grey(btn('nb-ih-main','padd',X('add_inlay'),function(){ pick(null); }),core.can.any())); p.append(r2);
    return p;
  }
  function selectMetal(g){ var m=core.model(); if(!m||g<0||g>m.inlays.length) return; st.ms=msOf(m,g); core.sel=-1; say(''); paint(); }

  function hideOld(c){
    [].forEach.call(c.querySelectorAll(':scope>p:not([class])'),function(e){ e.classList.add('nb-ih-x'); });
    [].forEach.call(c.querySelectorAll(':scope>.validation-msg.info'),function(e){ if(/remaining/i.test(e.textContent)) e.classList.add('nb-ih-x'); });
  }
  function box(e){ for(var p=e.parentElement;p&&p!==document.body&&p!==document.documentElement;p=p.parentElement){ var s=getComputedStyle(p); if(/auto|scroll|hidden/.test(s.overflowY+s.overflowX)) return p; } return null; }
  function top(c){
    var v=0, b=document.body;
    try{ var sp=box(c), s0=sp?sp.getBoundingClientRect().top+sp.clientTop:0, cr=c.getBoundingClientRect();
      ['aside.v2-preview','#nbPcSteps','.v2-header'].forEach(function(q){ var a=document.querySelector(q), cs=a&&getComputedStyle(a); if(!cs||cs.display==='none'||!a.offsetHeight) return;
        var r=a.getBoundingClientRect(); if(!(r.left<cr.right&&r.right>cr.left)) return;
        if(cs.position==='fixed') v=Math.max(v,r.bottom-s0); else if(cs.position==='sticky'&&box(a)===sp) v=Math.max(v,a.offsetHeight+(parseFloat(cs.top)||0)); });
      v=Math.round(v*100)/100;
      var bg='', e=c; for(;e&&e!==document.documentElement;e=e.parentElement){ var x=getComputedStyle(e).backgroundColor; if(x&&x!=='transparent'&&!/,\s*0\)$/.test(x)){ bg=x; break; } }
      c.style.setProperty('--nb-ih-top',v+'px'); if(bg) c.style.setProperty('--nb-ih-bg',tok(c,bg)||bg); }catch(e){}
    pinH(c);
  }
  var TOKS=['--nb-bg','--nb-card','--nb-soft','--nb-sel','--nb-soft2'];
  function tok(c,bg){
    var p=document.createElement('div'); p.style.display='none'; c.append(p);
    try{ for(var i=0;i<TOKS.length;i++){ p.style.backgroundColor='var('+TOKS[i]+')'; if(getComputedStyle(p).backgroundColor===bg) return 'var('+TOKS[i]+')'; } }finally{ p.remove(); }
    return '';
  }
  function pinH(c){
    try{ var b=c.querySelector(':scope>.nb-ih-blk'), pc=document.body.classList.contains('nb-pc'), pin=b&&b.querySelector('.nb-ih-pin'), lay=b&&b.querySelector('.nb-ih-lay'); if(!pin) return;
      var u=0; ['v2-price','nbStepBar'].forEach(function(id){ var p=document.getElementById(id), s=p&&getComputedStyle(p); if(s&&s.display!=='none'&&p.offsetHeight&&/fixed|sticky/.test(s.position)) u=Math.max(u,(parseFloat(s.bottom)||0)+p.offsetHeight); });
      var sp=box(c), H=sp?sp.clientHeight:innerHeight, v=parseFloat(c.style.getPropertyValue('--nb-ih-top'))||0, ph=pin.offsetHeight;
      var f0=b.querySelector('.nb-ih-ends')||lay;
      if(ph){ var free=H-v-u, full=lay?ph+(parseFloat(getComputedStyle(f0).marginTop)||0)+lay.getBoundingClientRect().bottom-f0.getBoundingClientRect().top+4:ph+4, md=pc&&free-full>=240?'pf':free-ph>=130?'pp':'np';
        ['pf','pp','np'].forEach(function(x){ c.classList.toggle('nb-ih-'+x,x===md); }); }
      var md2=c.classList.contains('nb-ih-np')?'np':c.classList.contains('nb-ih-pp')?'pp':pc?'pf':'pp', e=md2==='pf'?b:pin;
      var se=sp||document.documentElement, ss=getComputedStyle(se), pt=parseFloat(ss.scrollPaddingTop)||0, pb=parseFloat(ss.scrollPaddingBottom)||0;
      var t=md2==='np'?v:(parseFloat(getComputedStyle(e).top)||0)+e.offsetHeight; c.style.setProperty('--nb-ih-smt',Math.max(0,Math.ceil(t+8-pt))+'px');
      c.style.setProperty('--nb-ih-smb',Math.max(0,Math.ceil(u+8-pb))+'px');
      var sc=c.closest('.studio-controls'), ap=c.closest('.v2-app'), a0=(ap?parseFloat(getComputedStyle(ap).paddingBottom)||0:0)+(parseFloat(getComputedStyle(document.body).paddingBottom)||0), d=Math.ceil(u+12-a0);
      if(sc&&!pc){ sc.style.setProperty('--nb-ih-pb',Math.max(0,d)+'px'); sc.style.setProperty('--nb-ih-mb',Math.min(0,d)+'px'); sc.style.setProperty('--nb-ih-mh',Math.max(0,Math.floor(innerHeight-a0-(parseFloat(getComputedStyle(c).getPropertyValue('--nb-ih-top'))||0)))+'px'); }
      else if(sc) ['pb','mb','mh'].forEach(function(k){ sc.style.removeProperty('--nb-ih-'+k); });     }catch(x){}
  }
  function paint(key){
    var c=col(); if(!c||!on()){ if(c){ c.classList.remove('nb-ih-on','nb-ia-on','nb-ia-s1','nb-ia-s4'); rm(c); } return; }
    var m=core.model(); if(!m) return;
    if(key===undefined){ var a=document.activeElement; key=a&&c.contains(a)?a.getAttribute('data-nbih'):null; }
    c.classList.add('nb-ih-on'); hideOld(c); rm(c);
    var g=msFind(m); if(g<0) st.ms=null; else st.ms=msOf(m,g);
    var A=flow(m); if(A&&!m.inlays.length){ g=-1; st.ms=null; }
    var n=m.inlays.length, k=core.sel; if(g>=0) k=-1; else if(!(k>=0&&k<n)) k=n?0:-1; core.sel=k;
    var wc=c.querySelector(':scope>.width-control'), first=c.querySelector(':scope>.composer-actions')||c.firstChild,
      tools=mkTools(m), blk=mkBar(m,k,true,g), ms=msgEl(), pan=g>=0?mkMetal(m,g):mkPanel(m,k);
    var F=null; if(A) try{ F=A.screen(m,k,g,{ el:el, at:at, btn:btn, grey:grey, run:run, pick:pick, say:say, mark:mark, look:look, fm:fm, tools:tools, panel:pan }); }catch(e){ A.broke(e); return paint(key); }
    c.classList.toggle('nb-ia-on',!!F); c.classList.toggle('nb-ia-s1',!!F&&!n); c.classList.toggle('nb-ia-s4',!!F&&!!n);
    if(F){ if(wc) wc.after(ms); else if(first) first.before(ms); else c.append(ms); ms.after(blk); blk.after(F.el); pan=F.el;
      if(F.fold&&wc&&!st.due){ var wf=document.activeElement; F.fold.append(wc); if(wf&&wc.contains(wf)) try{ wf.focus({preventScroll:true}); }catch(e){} } }
    else{
    if(wc) wc.after(tools); else if(first) first.before(tools); else c.append(tools);
    tools.after(blk); blk.after(ms); ms.after(pan); }
    var sg=sigNow(); if(st.lastSig!=null&&sg!==st.lastSig){ st.msg=''; st.sr=''; st.jn=''; } st.lastSig=sg;
    say(st.msg,st.sr,st.tone);
    if(!st.msg&&m.err&&m.err===core.clash()) say(m.err);
    var r={l:pan}; ['.staff-item-prices','#v2-edge-note','.validation-msg:not(.nb-ih-x)'].forEach(function(s){ [].forEach.call(c.querySelectorAll(':scope>'+s),function(e){ r.l.after(e); r.l=e; }); });
    top(c); fit(blk.__nbih);
    var fk=st.fk; st.fk=null;
    var t=fk?(c.querySelector('[data-nbih="'+fk+'"]')||blk.__nbih.els[k]):key&&c.querySelector('[data-nbih="'+key+'"]'); if(t) try{ t.focus({preventScroll:true}); }catch(e){}
  }
  function select(k){ st.ms=null; core.sel=k; say(''); paint(); }
  function fail(e){
    if(window.console) console.error('inlay handling screen:',e);
    st.broken=true; st.drag=null; var c=col(); if(c){ c.classList.remove('nb-ih-on','nb-ia-on','nb-ia-s1','nb-ia-s4'); rm(c); }
    try{ __V2_ROUTER__.rerenderSection('compose'); }catch(x){}
  }

  function virt(d,fn){ var s=S(), keep=s.strips; s.strips=d.cur; try{ return fn(); } finally{ s.strips=keep; } }
  function down(e){
    if(st.drag||(e.pointerType==='mouse'&&e.button!==0)) return;
    var t=e.target.closest&&e.target.closest('.nb-ih-in');
    if(!t){ var mp=e.target.closest&&e.target.closest('.nb-ih-mp'); st.mt=mp?{ id:e.pointerId, x:e.clientX, y:e.clientY, g:+mp.getAttribute('data-g'), z:mp.classList.contains('nb-ih-mz') }:null; return; }
    var R=(t.closest('.nb-ih-blk')||{}).__nbih, m=core.model(), k=+t.getAttribute('data-k'); if(!R||!m||!m.inlays[k]) return;
    st.drag={ id:e.pointerId, R:R, k:k, x0:e.clientX, mm0:m.inlays[k].x, ppm:R.bar.clientWidth/m.W, on:false, cur:S().strips.map(function(x){ return {material:x.material,width:x.width}; }),
      last:null, model:m, why:null, els:R.els.slice() };
    try{ R.bar.setPointerCapture(e.pointerId); }catch(x){}
  }
  function move(e){
    var d=st.drag; if(!d||e.pointerId!==d.id) return;
    var dx=e.clientX-d.x0;
    if(!d.on){ if(Math.abs(dx)<TH) return; d.on=true; st.ms=null; d.R.msp=-1; core.sel=d.k; say(''); d.els[d.k].classList.add('nb-ih-drag'); }
    var want=d.mm0+dx/d.ppm, k0=d.bk!=null?d.bk:d.k, r=virt(d,function(){ return core.act.drag(k0,want); });
    if(r.ok){ d.last=r; d.model=r.model; if(!d.pushed) d.sig0=r.sig; }
    if(r.ok&&r.blank){ if(d.bk==null) d.bk=d.k; d.k=r.sel; d.els=rebuild(d,r.model); d.els.forEach(function(b,i){ b.classList.toggle('nb-ih-drag',i===d.k); }); }
    var over=r.over||0;
    if(over){ var p=virt(d,function(){ return core.act.push(d.k,over); });
      if(p.ok){ var j=p.sel, A=d.els; if(!d.pushed) d.sig0=p.sig; d.pushed=true; d.bk=null;
        if(p.model.inlays.length===A.length&&A[j]){ var t=A[d.k]; A[d.k]=A[j]; A[j]=t; } else { d.els=A=rebuild(d,p.model); }
        A.forEach(function(b,i){ b.classList.toggle('nb-ih-drag',i===j); });
        d.cur=p.strips.map(function(x){ return {material:x.material,width:x.width}; }); d.k=j; d.last=p; d.model=p.model; d.mm0=p.model.inlays[j].x; d.x0=e.clientX; d.why=null;
        say(p.line); }
      else if(p.reason&&!/^(not-far|edge|missing)$/.test(p.code)) d.why=p; }
    d.R.els=d.els; upd(d.R,d.model,d.k,true);
    var pos=document.querySelector('#controlsCol .nb-ih-pos'), it=d.model.inlays[d.k]; if(pos&&it) pos.textContent=X('from_left',{mm:fm(it.x)});
  }
  function rebuild(d,m){ var R=d.R; R.els.forEach(function(b){ b.remove(); }); return m.inlays.map(function(it){ var b=el('div','nb-ih-in'+(it.mat===CH?' nb-ih-q':'')); if(it.mat===CH) b.textContent='?'; else b.style.background=look(it.mat); R.bar.append(b); return b; }); }
  function up(e){
    var mt=st.mt; if(mt&&mt.id===e.pointerId){ st.mt=null;
      if(e.type==='pointerup'&&Math.abs(e.clientX-mt.x)<TH&&Math.abs(e.clientY-mt.y)<TH){ if(mt.z) selectMetal(mt.g); else { var m0=core.model(); if(m0&&m0.blank) say(X('blank_fixed',{base:m0.base})); } }
      return; }
    var d=st.drag; if(!d||e.pointerId!==d.id) return;
    st.drag=null; try{ d.R.bar.releasePointerCapture(d.id); }catch(x){}
    if(!d.on){ if(e.type==='pointerup') select(d.k); return; }
    var s=S(), L=d.last, it=d.model.inlays[d.k], line=st.jn?'':st.msg;
    if(L&&!same(L.strips,openOf(s.strips))){
      var res={ ok:true, strips:L.strips, sig:d.sig0, sel:L.sel, line:'', changed:true };
      if(d.why) line=[line,d.why.reason].filter(Boolean).join(' ');
      else if(!line&&it&&flow()) line=flow().text('moved',{material:nm(it.mat)});
      var J=joinLine(dragJoins(openOf(s.strips),openOf(L.strips))); st.jn=J?'*':'';
      say(J||line,it?[nm(it.mat)+':',X('from_left',{mm:fm(it.x)})].join(' '):'',J?'plain':d.why?'':'ok');
      if(d.why) core.audit(d.why);
      var ok=core.commit(res); mark(); if(!ok) paint();
      return; }
    say(d.why?d.why.reason:'',''); if(d.why) core.audit(d.why); core.sel=d.k; paint();
  }
  function drop(){ var d=st.drag; if(!d) return; st.drag=null; try{ d.R.bar.releasePointerCapture(d.id); }catch(x){} say(''); paint(); }

  function keys(e){
    var t=e.target; if(!t.classList||!(t.classList.contains('nb-ih-in')||t.classList.contains('nb-ih-mz'))) return;
    var R=(t.closest('.nb-ih-blk')||{}).__nbih; if(!R) return;
    var L=R.els.concat([].slice.call(R.ml.querySelectorAll('.nb-ih-mz'))).sort(function(a,b){ return parseFloat(a.style.left)-parseFloat(b.style.left); }),
      n=L.length, k=L.indexOf(t), j=k; if(k<0) return;
    if(e.key==='ArrowLeft') j=Math.max(0,k-1); else if(e.key==='ArrowRight') j=Math.min(n-1,k+1); else if(e.key==='Home') j=0; else if(e.key==='End') j=n-1;
    else if(e.key==='Enter'||e.key===' '){ e.preventDefault(); if(t.classList.contains('nb-ih-mz')) selectMetal(+t.getAttribute('data-g')); else select(+t.getAttribute('data-k')); return; } else return;
    e.preventDefault(); if(j!==k&&L[j]){ L.forEach(function(b,i){ b.setAttribute('tabindex',i===j?'0':'-1'); }); L[j].focus(); }
  }

  function draw(key){
    var c=col(); if(!c) return;
    if(st.drag) st.drag=null;
    if(!on()){ c.classList.remove('nb-ih-on','nb-ia-on','nb-ia-s1','nb-ia-s4'); rm(c); return; }
    paint(key);
  }
  function install(){
    if(st.done||typeof renderComposePanel!=='function') return; st.done=true;
    var inner=renderComposePanel;
    renderComposePanel=function(){ var a=document.activeElement, c=col(), key=a&&c&&c.contains(a)?a.getAttribute('data-nbih'):null, r=inner.apply(this,arguments); st.due=true;
      Promise.resolve().then(function(){ st.due=false; try{ draw(key); }catch(e){ fail(e); } }); return r; };
    document.addEventListener('keydown',function(e){ if(st.drag&&e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); drop(); } },true);
    var rz=0, rz2=0, re=function(){ var c=col(), b=c&&c.querySelector(':scope>.nb-ih-blk'); if(b&&b.__nbih){ top(c); fit(b.__nbih); } },
      sz=function(){ if(!rz) rz=requestAnimationFrame(function(){ rz=0; re(); }); clearTimeout(rz2); rz2=setTimeout(re,150); };
    addEventListener('resize',sz); try{ if(window.visualViewport) visualViewport.addEventListener('resize',sz); }catch(e){}
    try{ new MutationObserver(function(){ re(); clearTimeout(rz2); rz2=setTimeout(re,150); }).observe(document.body,{attributes:true,attributeFilter:['class']}); }catch(e){}
    var th=function(){ var c=col(), b=c&&c.querySelector(':scope>.nb-ih-blk'); if(b&&b.__nbih) top(c); };
    try{ new MutationObserver(th).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','class']}); }catch(e){}
    try{ var mq=matchMedia('(prefers-color-scheme: dark)'); mq.addEventListener?mq.addEventListener('change',th):mq.addListener(th); }catch(e){}
    try{ var R0=ringAudit.record; if(typeof R0==='function'&&!R0.__nbih){ var rw=function(t,n,p){ try{ if(t==='navigation'&&(n==='section_closed'||(n==='section_opened'&&p&&p.to!=='compose'))) clearMsg(); }catch(e){} return R0.apply(this,arguments); }; rw.__nbih=true; ringAudit.record=rw; } }catch(e){}
    taps();
    var t0=Date.now(), wake=function(){ var c=col(); if(st.broken||!c||c.classList.contains('nb-ih-on')) return; if(on()){ try{ draw(null); }catch(x){ fail(x); } return; } if(Date.now()-t0<180000) setTimeout(wake,100); };    
    setTimeout(wake,0);
  }
  function clearMsg(){ st.msg=''; st.sr=''; st.jn=''; if(st.msgEl){ joinBtn(st.msgEl); st.msgEl.firstChild.textContent=''; st.msgEl.lastChild.textContent=''; } }
  function taps(){
    var tp=null, pend=null, lastScroll=-1e9, now=function(){ return performance.now(); };
    addEventListener('scroll',function(){ lastScroll=now(); },{passive:true});
    document.addEventListener('pointerdown',function(e){ tp=null; if(e.pointerType!=='touch'||!e.target.closest) return;
      var b=e.target.closest('#controlsCol .nb-ih-b, #controlsCol .nb-ih-val'); if(b) tp={b:b,id:e.pointerId,x:e.clientX,y:e.clientY,t:now(),clicked:false,synth:0}; },true);
    document.addEventListener('pointercancel',function(e){ if(tp&&tp.id===e.pointerId) tp=null; },true);
    document.addEventListener('pointerup',function(e){ var p=tp; if(!p||p.id!==e.pointerId) return; tp=null;
      if(now()-p.t>700||Math.abs(e.clientX-p.x)>12||Math.abs(e.clientY-p.y)>12||lastScroll>p.t-250) return;
      pend=p; setTimeout(function(){ if(pend!==p||p.clicked||!p.b.isConnected||lastScroll>p.t-250) return; p.synth=now();
        try{ if(p.b.tagName==='INPUT') p.b.focus(); else p.b.click(); }catch(x){} },150); },true);
    document.addEventListener('click',function(e){ var p=pend; if(!p||!p.b.contains(e.target)) return;
      if(!e.isTrusted) return;
      if(p.synth){ if(now()-p.synth<800){ e.stopPropagation(); e.preventDefault(); } pend=null; return; }
      p.clicked=true; },true);
  }
  NS.screen={
    on:on, say:say, paint:function(){ paint(); }, select:select,
    bar:function(m,k,g){ return mkBar(m,k==null?-1:k,false,g==null?-1:g); }
  };
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',install):install();
})();
(function(){
  'use strict';
  var NS=window.__NB_IH__=window.__NB_IH__||{};
  if(NS.picker) return;
  var CH='(choose)';
  var M=null;
  var OLD=null;
  function C(){ return NS.core||null; }
  function N(){ return window.__NB5__||null; }
  function S(){ try{ return typeof state!=='undefined'?state:null; }catch(e){ return null; } }
  function DA(){ try{ return typeof DATA!=='undefined'?DATA:null; }catch(e){ return null; } }
  function ov(){ return document.getElementById('addStripModal'); }
  function inn(){ return document.getElementById('addStripModalInner'); }
  function isOpen(){ var o=ov(); return !!(o&&o.classList.contains('open')); }
  function no(code,reason){ return {ok:false,code:code,reason:reason||''}; }
  function say(t){ try{ if(t) showRuleToast(t); }catch(e){}
    try{ if(t&&M&&isOpen()) [].forEach.call(document.querySelectorAll('.rule-toast'),function(x){ if(x.textContent.indexOf('⚠ '+nbN(t))===0) x.remove(); }); }catch(e){} }
  function one(r){ var t=r&&r.reason?String(r.reason):'', q=r&&r.rule?String(r.rule):''; if(q){ var i=t.indexOf(q); if(i>0) t=t.slice(0,i); } return t.replace(/\s+$/,''); }
  function stop(e){ e.preventDefault(); e.stopPropagation(); }
  function matOf(c){ var e=c&&c.querySelector('.name'), t=e?nbK(e.textContent).trim():'', d=DA(); if(!d||!t) return null; if(d.m[t]) return t;
    for(var k=t.lastIndexOf(' (');k>0;k=t.lastIndexOf(' (',k-1)) if(d.m[t.slice(0,k)]) return t.slice(0,k); return null; }
  function stripIx(m,k){ var s=S(), it=m&&m.inlays[k]; if(!s||!it) return -1; var x=0;
    for(var i=0;i<s.strips.length;i++){ var t=s.strips[i]; if(t.material!==s.baseMetal&&Math.abs(x-it.x)<1e-6) return i; x+=t.width; } return -1; }
  function startX(si){ var s=S(), x=0; for(var i=0;i<si;i++) x+=s.strips[i].width; return x; }
  function done(fn,r){ if(typeof fn==='function') try{ fn(r); }catch(e){ if(window.console) console.error('inlay picker:',e); } }

  function openOld(si,fn){
    var s=S(); OLD={ snap:JSON.stringify(s.strips), x:startX(si), si:si, done:fn };
    try{ openEditStripModal(si); }catch(e){ OLD=null; return no('error',''); }
    if(!isOpen()){ OLD=null; return no('blank',''); }
    return {ok:true,mode:'old'};
  }
  function oldClosed(){
    var o=OLD; OLD=null; var s=S(), c=C(); if(!o||!s||!c||JSON.stringify(s.strips)===o.snap) return;
    var m=c.model(), k=-1; if(m) m.inlays.forEach(function(it,i){ if(k<0&&o.x>=it.x-1e-6&&o.x<it.x+it.w-1e-6) k=i; });
    var J=[], z=k>=0?m.inlays[k]:null, n=1, x=0; if(z){ JSON.parse(o.snap).forEach(function(t,i){ if(i!==o.si&&t.material===z.mat&&x>=z.x-1e-6&&x<z.x+z.w-1e-6) n++; x+=t.width; }); if(n>1&&z.mat!==CH) J=[{mat:z.mat,n:n,w:String(Math.round(z.w*1000)/1000)}]; }
    done(o.done,{ ok:true, old:true, joined:J, model:m, sel:k<0?(m&&m.inlays.length?0:-1):k, line:'' });
  }
  function widestQ(){ var s=S(), b=-1; s.strips.forEach(function(t,i){ if(t.material===CH&&(b<0||t.width>s.strips[b].width)) b=i; }); return b; }

  function ready(){ var c=C(); if(!c||!c.on()) return no('off',''); if(isOpen()) return no('busy',''); M=null; OLD=null; return null; }
  function openAdd(fn,at){
    var c=C(), x=ready(); if(x) return x;
    var m=c.model(); if(!m) return no('off','');
    if(m.blank){ var q=widestQ(); return q<0?no('room',c.text('no_room_any')):openOld(q,fn); }
    var any=c.can.any(); if(!any.ok) return no('room',any.reason);
    var fr=flow(m,'openAdd',[fn,at!=null&&at>=0?at:null]); if(fr) return fr;
    var s=S(), keep=s.strips, sel=s.selectedStrip;
    M={ kind:'add', k:-1, si:-1, cur:null, pick:null, reason:'', done:fn, at:at!=null&&at>=0?at:null, w:null, rg:null, note:'' };
    s.strips=[]; s.selectedStrip=-1;
    try{ openAddStripModal(); }catch(e){ M=null; }finally{ s.strips=keep; s.selectedStrip=sel; }
    if(!M||!isOpen()){ M=null; return no('error',''); }
    inn().classList.add('nb-ih-pick');
    return {ok:true,mode:'new'};
  }
  function flow(m,f,a){ var A=window.__NB_IA__; try{ if(A&&A.active(m)) return A[f].apply(A,a); }catch(e){ try{ A.broke(e); }catch(x){} } return null; }
  function refuse(n,kind){
    try{ if(FLAT_ONLY_INLAYS.has(n)&&state.profile!==FLAT_ONLY_PROFILE) return n+' is available on the '+FLAT_ONLY_PROFILE+' profile only'; }catch(e){}
    var rb=null; try{ rb=stripRuleBlock(n); }catch(e){} if(rb) return rb.toast||'';
    var c=C(); try{ return kind==='add'&&c&&typeof c.clash==='function'&&c.clash(n)||''; }catch(e){ return ''; }
  }
  function openChange(k,fn){
    var c=C(), x=ready(); if(x) return x;
    var m=c.model(), it=m&&m.inlays[k], si=stripIx(m,k); if(!it||si<0) return no('missing','');
    if(m.blank) return openOld(si,fn);
    var fr=flow(m,'openChange',[k,fn]); if(fr) return fr;
    M={ kind:'change', k:k, si:si, cur:it.mat, curW:it.w, pick:null, reason:'', done:fn, w:it.w, rg:null, note:'' };
    M.rg=rangeOf(it.mat);
    try{ openEditStripModal(si); }catch(e){ M=null; }
    if(!M||!isOpen()){ M=null; return no('error',''); }
    inn().classList.add('nb-ih-pick');
    return {ok:true,mode:'new'};
  }

  function rangeOf(n){
    var c=C(); if(!c||typeof c.range!=='function') return null;
    var r=null; try{ r=M.kind==='add'?c.range('add',n,M.at):c.range('change',M.k,n); }catch(e){ if(window.console) console.error('inlay width:',e); r=null; }
    if(!r||!r.ok||!Array.isArray(r.feas)||!r.feas.length) return r&&!r.ok?r:null;
    return r;
  }
  function eqW(a,b){ return a!=null&&b!=null&&Math.abs(a-b)<1e-6; }
  function feas(){ var r=M&&M.rg; return r&&r.ok&&r.feas?r.feas:(M&&M.w!=null?[M.w]:[]); }
  function stepTo(dir){ var c=C(), r=M.rg, f=feas(); if(r&&r.ok&&typeof c.stepW==='function') try{ return c.stepW(r,M.w,dir); }catch(e){}
    for(var i=dir>0?0:f.length-1;i>=0&&i<f.length;i+=dir>0?1:-1) if(dir>0?f[i]>M.w+1e-6:f[i]<M.w-1e-6) return f[i]; return null; }
  function snap(v){ var c=C(), r=M.rg; if(r&&r.ok&&typeof c.snapW==='function') try{ return c.snapW(r,v,M.w); }catch(e){}
    return {w:M.w,line:'',bad:true}; }
  function endLine(dir){ var r=M.rg; if(!r||!r.ok) return ''; return snap(dir<0?r.lo/2:r.hi+1000).line||''; }
  function curMat(){ return M.pick?M.pick.mat:M.kind==='change'?M.cur:null; }
  function live(){ var n=curMat(); return !!n&&n!==S().baseMetal&&!(M.pick&&M.pick.r&&M.pick.r.ok===false); }

  function close(){ M=null; var m=inn(), o=ov(); if(m) m.classList.remove('nb-ih-pick'); if(o) o.classList.remove('open'); }
  function redraw(){ var s=inn()&&inn().querySelector('.mat-search'); if(s) s.dispatchEvent(new Event('input',{bubbles:true})); }
  function tryMat(n,w){
    var c=C(), s=S();
    if(M.kind==='add') return w!=null?c.act.add(n,M.at,w):M.at!=null?c.act.add(n,M.at):c.act.add(n);
    if(n===M.cur){ if(w==null||eqW(w,M.curW)) return {ok:true,same:true,model:c.model(),sel:M.k,line:''}; return c.act.change(M.k,n,w); }
    return n===s.baseMetal?c.act.remove(M.k):w!=null?c.act.change(M.k,n,w):c.act.change(M.k,n);
  }
  function pick(n){
    if(M.kind==='add'&&n===S().baseMetal) return;
    var rg=n===S().baseMetal?null:rangeOf(n), w=null;
    if(rg&&!rg.ok){ M.pick=null; M.rg=null; M.reason=one(rg); say(M.reason); redraw(); return; }
    if(rg&&rg.ok){ w=rg.def!=null?rg.def:rg.lo;
      if(M.kind==='change'&&M.w!=null){ var t=Math.max(M.w,rg.lo); w=rg.feas.reduce(function(b,x){ var d=Math.abs(x-t), e=Math.abs(b-t); return d<e-1e-9||(Math.abs(d-e)<1e-9&&x>b)?x:b; },rg.feas[0]); }
    }
    var r=tryMat(n,(rg&&!(M.kind==='add'&&eqW(w,rg.lo)))?w:null);
    if(!r.ok){ M.pick=null; M.reason=one(r); say(M.reason); redraw(); return; }
    M.pick={ mat:n, r:r }; M.reason=''; M.note=''; M.rg=rg; M.wset=false;
    M.w=w!=null?w:(M.kind==='add'?r.width:n===M.cur?M.curW:(r.model&&r.model.inlays[r.sel]?r.model.inlays[r.sel].w:null));
    redraw();
  }
  function confirm(){
    var p=M.pick, fn=M.done;
    if(!p||p.r.same){ if(M.kind==='change') close(); return; }
    var rg=M.rg, w=rg&&rg.ok&&!(M.kind==='add'&&eqW(M.w,rg.lo)&&!M.wset)?M.w:null;
    if(M.kind==='change'&&p.mat===M.cur) w=M.w;
    var r=tryMat(p.mat,w);
    if(!r.ok){ M.pick=null; M.reason=one(r); say(M.reason); redraw(); return; }
    if(r.same){ close(); return; }
    close();
    if(C().commit(r)) done(fn,r);
  }
  function blocked(n,card){
    if(card.classList.contains('nb-rim-off')) return {};
    try{ if(FLAT_ONLY_INLAYS.has(n)&&state.profile!==FLAT_ONLY_PROFILE) return {}; }catch(e){}
    var rb=null; try{ rb=stripRuleBlock(n); }catch(e){}
    if(!rb){ var x=clashOf(n); return x?{self:x,x5:1}:null; }
    var t=(card.querySelector('.name')||{}).textContent||'';
    return / \(min /.test(t)?{self:rb.toast}:{};
  }
  function clashOf(n){ var c=C(); if(!M||M.kind!=='add'||!c||typeof c.clash!=='function') return null; try{ return c.clash(n)||null; }catch(e){ return null; } }
  function canTake(n,card){
    if(n===S().baseMetal) return true;
    if(blocked(n,card)) return false;
    var s=S(), k=JSON.stringify([s.strips,s.ringWidth,s.profile,s.finish,s.sleeve,M.kind,M.k,M.at]);
    if(!M.can||M.can.key!==k) M.can={ key:k, m:{} };
    if(!(n in M.can.m)){ var r=null; try{ r=rangeOf(n); if(!r||r.ok) r=tryMat(n); }catch(e){ r=null; } M.can.m[n]=!r||r.ok!==false; }
    return M.can.m[n];
  }
  function pause(m){ if(m.__v2applyingMinimum) return; m.__v2applyingMinimum=true; setTimeout(function(){ m.__v2applyingMinimum=false; },0); }
  function onClick(e){
    if(!M) return; var m=inn(), t=e.target; if(!m||!t||!t.closest||!m.contains(t)) return;
    var g=t.closest('.btn-gold'); if(g&&m.lastElementChild&&m.lastElementChild.contains(g)){ stop(e); confirm(); return; }
    var wb=t.closest('[data-nbih="aw-"],[data-nbih="aw+"]'); if(wb){ stop(e); press(wb.getAttribute('data-nbih')==='aw+'?1:-1); return; }
    if(t.closest('.nb-ih-aw')) return;
    var card=t.closest('.mat-card'); if(!card||t.closest('.swatch-zoom-btn')) return;
    var n=matOf(card); if(!n) return;
    var b=blocked(n,card);
    if(b){ if(!b.x5) pause(m); if(b.self){ stop(e); M.reason=b.self; say(b.self); redraw(); } return; }
    stop(e); pick(n);
  }
  var lastHead=null;
  function head(model,sel,mark,cap,g){
    var X=N(), sc=NS.screen, bx=X.el('div','nb-live nb-ih-head'), cp=X.el('div','nb-cap');
    cp.append(X.el('b',null,cap||X.T('inlay_dialog','new_strip')));
    if(lastHead&&lastHead.__nbih&&lastHead.__nbih.ro) try{ lastHead.__nbih.ro.disconnect(); }catch(e){}
    lastHead=sc&&typeof sc.bar==='function'?(g!=null?sc.bar(model,mark?sel:-1,g):sc.bar(model,mark?sel:-1)):null;
    bx.append(cp); if(lastHead) bx.append(lastHead);
    return bx;
  }
  function view(){
    var c=C(), p=M.pick, r=p?p.r:null, model=(r&&r.model)||c.model(), gone=!!(p&&p.mat===S().baseMetal), sel=r?r.sel:M.k, it=model&&model.inlays[sel],
      w=r&&M.kind==='add'?(M.w!=null?M.w:r.width):gone?M.curW:(M.w!=null?M.w:it?it.w:0), name=p?p.mat:M.cur, X=N();
    if(!model) return null;
    return { model:model, w:w, name:name, head:function(){ return head(model,sel,M.kind==='add'?!!p:!gone,name?nbN(name)+' · '+X.f(w)+' mm':'',M.kind==='add'&&!p&&M.at!=null?M.at:null); },
      status:nbN(M.reason)||(p?X.T('inlay_dialog','ready',{material:p.mat,width:X.f(w)}):'') };
  }
  function dress(m){
    if(!M) return null;
    var c=C(), h3=m.querySelector(':scope>h3'), t=h3?h3.textContent:'';
    if(!c||!(M.kind==='add'?/^Add an Inlay Strip/.test(t):new RegExp('^Edit Strip '+(M.si+1)+'(\\D|$)').test(t))){ M=null; m.classList.remove('nb-ih-pick'); return null; }
    m.classList.add('nb-ih-pick');
    var inp=m.querySelector('.width-picker input[type=number]'), blk=inp&&inp.closest('.width-picker').parentNode;
    if(blk&&blk!==m) blk.style.display='none';
    [].forEach.call(m.querySelectorAll(':scope>.validation-msg.info,.v2-width-note'),function(x){ x.style.display='none'; });
    var p=M.pick, ft=m.lastElementChild, g=ft&&ft.querySelector('.btn-gold');
    if(p) [].forEach.call(m.querySelectorAll('.mat-card'),function(x){ var on=matOf(x)===p.mat; x.classList.toggle('selected',on); x.setAttribute('aria-pressed',String(on)); });
    [].forEach.call(m.querySelectorAll('.mat-card'),function(x){ var n=matOf(x); if(!n) return; var no=!canTake(n,x), d=x.classList.contains('disabled');
      if(!no&&d) x.classList.remove('disabled'); x.classList.toggle('nb-ih-awx',no&&!d); if(no) x.setAttribute('aria-disabled','true'); else x.removeAttribute('aria-disabled'); });
    if(g) g.disabled=M.kind==='add'?!p:false;
    var v=view(); if(!v) return null;
    var aw=control(); if(blk&&blk!==m&&blk.parentNode===m) blk.after(aw); else if(ft&&ft.parentNode===m) ft.before(aw); else m.append(aw);
    requestAnimationFrame(pinVars);
    m.classList.toggle('nb-ihr-bad',!!M.reason);
    if(M.reason) requestAnimationFrame(function(){ try{ var st=m.querySelector(':scope>.nb-dst'); if(st&&st.scrollIntoView) st.scrollIntoView({block:'nearest'}); }catch(e){} });
    return { mat:p?p.mat:null, w:v.w, ready:!!p, head:v.head(),
      status:v.status };
  }

  function T(g,k,v){ var X=N(); return X?X.T(g,k,v)||'':''; }
  function I(k,v){ return T('inlays',k,v); }
  function el(t,c,x){ return N().el(t,c,x); }
  function at(e,o){ return N().at(e,o); }
  function fmt(x){ return N().f(x); }
  function ctl(){ var m=inn(); return m&&m.querySelector(':scope>.nb-ih-aw'); }
  function control(){
    var b=at(el('div','nb-ih-aw'),{role:'group','aria-label':I('width_label')||null}), row=el('div','nb-ih-awr'), lab=el('span','nb-ih-awl',I('width_label')),
      mk=function(k,txt,aria){ return at(el('button','nb-ih-awb',txt),{type:'button','data-nbih':k,'aria-label':aria||null}); },
      minus=mk('aw-','−',I('narrower')), plus=mk('aw+','+',I('wider')),
      box=at(el('input','nb-ih-awv'),{type:'text',inputmode:'decimal','data-nbih':'awv','aria-label':I('width_aria')||null,autocomplete:'off'}),
      unit=el('span','nb-ih-awu','mm'), hint=el('p','nb-ih-awh'), sr=el('div','nb-ih-awsr'),
      sl=at(el('input','nb-ih-aws'),{type:'range','data-nbih':'aws','aria-label':I('width_aria')||null}), ends=at(el('div','nb-ih-awe'),{'aria-hidden':'true'}),
      note=at(el('p','nb-ih-awm'),{role:'status','aria-live':'polite'});
    ends.append(el('span','nb-ih-awlo'),el('span','nb-ih-awhi'));
    row.append(lab,minus,box,unit,plus); sr.append(sl,ends); b.append(row,hint,sr,note);
    box.addEventListener('keydown',function(e){ e.stopPropagation(); if(e.key==='Enter'){ e.preventDefault(); typed(box.value); } else if(e.key==='Escape'&&M&&M.w!=null){ box.value=fmt(M.w); } });
    box.addEventListener('input',function(e){ e.stopPropagation(); });
    box.addEventListener('change',function(e){ e.stopPropagation(); if(M&&live()) typed(box.value); });
    var raf=0;
    sl.addEventListener('input',function(e){ e.stopPropagation(); if(!M||!live()) return; var v=+sl.value; if(raf) cancelAnimationFrame(raf); raf=requestAnimationFrame(function(){ raf=0; slide(v); }); });
    sl.addEventListener('change',function(e){ e.stopPropagation(); if(!M||!live()) return; if(raf){ cancelAnimationFrame(raf); raf=0; } slide(+sl.value); });
    sl.addEventListener('keydown',function(e){ e.stopPropagation(); });
    fill(b);
    return b;
  }
  function fill(b){
    if(!b||!M) return;
    var on=live(), r=M.rg, f=feas(), q=function(s){ return b.querySelector(s); }, box=q('.nb-ih-awv'), sl=q('.nb-ih-aws'), mi=q('[data-nbih="aw-"]'), pl=q('[data-nbih="aw+"]'),
      hint=q('.nb-ih-awh'), lo=q('.nb-ih-awlo'), hi=q('.nb-ih-awhi'), note=q('.nb-ih-awm'), gone=!!(M.pick&&M.pick.mat===S().baseMetal);
    b.classList.toggle('nb-ih-awoff',!on);
    if(on) b.removeAttribute('aria-disabled'); else b.setAttribute('aria-disabled','true');
    hint.textContent=!on&&M.kind==='add'&&!gone?T('inlay_dialog','width_hint'):on?gapLine(r):'';
    b.classList.toggle('nb-ih-awgap',!!(on&&hint.textContent));
    box.readOnly=!on; if(!on) box.setAttribute('aria-disabled','true'); else box.removeAttribute('aria-disabled');
    box.value=on&&M.w!=null?fmt(M.w):'';
    var a=on&&f.length?f[0]:0, z=on&&f.length?f[f.length-1]:0, st=r&&r.ok&&r.step>0?r.step:0.25;
    sl.min=String(a); sl.max=String(Math.max(a,z)); sl.step=String(st); sl.value=String(on&&M.w!=null?M.w:a); sl.disabled=!on||!(z>a);
    lo.textContent=on&&f.length?T('inlay_dialog','smallest',{mm:fmt(a)}):''; hi.textContent=on&&f.length?(T('common','mm',{mm:fmt(z)})||fmt(z)):'';
    var dn=on&&stepTo(-1)!=null, up=on&&stepTo(1)!=null;
    off(mi,!dn,on?endLine(-1):''); off(pl,!up,on?endLine(1):'');
    note.textContent=on?M.note||'':'';
  }
  function gapLine(r){ var c=C(); try{ return c&&typeof c.gapsLine==='function'?c.gapsLine(r)||'':''; }catch(e){ return ''; } }
  function off(btn,is,why){ btn.classList.toggle('nb-ih-awdis',!!is); if(is){ btn.setAttribute('aria-disabled','true'); if(why) btn.title=why; else btn.removeAttribute('title'); } else { btn.removeAttribute('aria-disabled'); btn.removeAttribute('title'); } }
  function setW(w,line){
    if(!M||!live()) return;
    var n=curMat();
    if(eqW(w,M.w)){ M.note=line||''; refreshWidth(); return; }
    var r=tryMat(n,w);
    if(!r.ok){ M.note=r.reason||line||''; refreshWidth(); return; }
    M.w=w; M.wset=true; M.note=line||''; M.reason='';
    M.pick={ mat:n, r:r };
    refreshWidth();
  }
  function press(dir){
    if(!M||!live()) return;
    var w=stepTo(dir);
    if(w==null){ M.note=endLine(dir); refreshWidth(); return; }
    setW(w,'');
  }
  function typed(v){ if(!M||!live()) return; var s=snap(v); setW(s.w,s.line||''); var b=ctl(), box=b&&b.querySelector('.nb-ih-awv'); if(box) box.value=fmt(M.w); }
  function slide(v){ if(!M||!live()) return; var f=feas(), best=null; f.forEach(function(x){ if(best==null||Math.abs(x-v)<Math.abs(best-v)-1e-9||(Math.abs(Math.abs(x-v)-Math.abs(best-v))<1e-9&&(v>M.w?x>best:x<best))) best=x; }); if(best!=null) setW(best,''); }
  function refreshWidth(){
    var m=inn(); if(!m||!M) return;
    var v=view(); if(!v) return;
    var h=m.querySelector(':scope>.nb-ih-head'); if(h){ var nh=v.head(); h.replaceWith(nh); }
    var st=m.querySelector(':scope>.nb-dst'), ft=m.lastElementChild;
    if(!st&&v.status&&ft&&ft.classList.contains('nb-foot')){ st=at(el('p','nb-dst'),{role:'status'}); ft.before(st); }
    if(st){ st.textContent=v.status; st.classList.toggle('nb-dok',!!M.pick&&!M.reason); }
    fill(ctl());
    pinVars();
  }
  function pinVars(){
    var m=inn(), ft=m&&m.lastElementChild, aw=ctl(); if(!m||!ft||!aw) return;
    var pb=parseFloat(getComputedStyle(m).paddingBottom)||0, f=Math.max(0,Math.round(ft.getBoundingClientRect().height-pb)), st=getComputedStyle(aw).position==='sticky';
    m.style.setProperty('--nb-ih-awf',f+'px'); m.style.setProperty('--nb-ih-awp',(f+(st?aw.offsetHeight:0)+8)+'px');
    if(!ft.__nbihRo&&window.ResizeObserver){ ft.__nbihRo=new ResizeObserver(function(){ if(M&&isOpen()&&inn().lastElementChild===ft) pinVars(); }); ft.__nbihRo.observe(ft); }
  }

  function start(){
    var o=ov(); if(!o) return;
    o.addEventListener('click',onClick,true);
    new MutationObserver(function(){ if(isOpen()) return; if(M){ M=null; var m=inn(); if(m) m.classList.remove('nb-ih-pick'); } if(OLD) oldClosed(); }).observe(o,{attributes:true,attributeFilter:['class']});
    addEventListener('resize',function(){ if(M&&isOpen()) pinVars(); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
  NS.picker={ openAdd:openAdd, openChange:openChange, dress:dress, refuse:refuse, one:one,
    mode:function(){ return M?{kind:M.kind,k:M.k,si:M.si,mat:M.pick?M.pick.mat:null,reason:M.reason,w:M.w}:OLD?{kind:'old'}:null; } };
})();
(function(){
  'use strict';
  try{
  var NS=window.__NB_IH__=window.__NB_IH__||{};
  var CH='(choose)', Q=4, INF=1e15;

  function B(){ try{ return typeof BUILDER!=='undefined'?BUILDER:null; }catch(e){ return null; } }
  function S(){ try{ return typeof state!=='undefined'?state:null; }catch(e){ return null; } }
  function D(){ try{ return typeof DATA!=='undefined'?DATA:null; }catch(e){ return null; } }
  function R(){ var b=B(); return (b&&b.rules)||{}; }
  function mi(n){ var d=D(); return (d&&d.m&&d.m[n]&&d.m[n].mi)||{}; }
  function md(n){ var d=D(); return (d&&d.m&&d.m[n])||null; }
  function eps(){ var b=B(); return (b&&b.width_epsilon)||0.01; }
  function q(mm){ return Math.round(Number(mm)*Q); }
  function upQ(mm){ return Math.max(0,Math.ceil(Number(mm)*Q-1e-9)); }
  function upQe(mm){ return Math.max(0,Math.ceil((Number(mm)-eps())*Q-1e-9)); }
  var PS=null;
  function lp(){ var p=window.__NB_LP__; return p&&p.on?p:null; }
  function withPass(fn){ return function(){ var p=PS?null:lp(), a=arguments; if(!p) return fn.apply(null,a); return p.raw(function(){ PS=p; try{ return fn.apply(null,a); }finally{ PS=null; } }); }; }
  function okd(kind,n,u){ return !!PS&&PS.allow(kind,n,u/Q); }
  function ind(mats){ return PS?(PS.soft(function(){ return indep(mats); })||PS.mats(mats)):indep(mats); }
  function keepOf(K,L,at,k,mat){
    if(!PS||!PS.clean()) return K;
    var g=gapsOf(L), keep=g.slice(), same=g.map(function(){ return true; });
    if(at!=null){ keep.splice(at,1,-1,-1); same.splice(at,1,false,false); }
    else if(k!=null&&mat!==L.items[k].mat) same[k]=same[k+1]=false;
    var m0=matsOf(L), both=m0.map(function(n,i){ return (needsME(n)||needsPN(n))&&g[i]===0&&g[i+1]===0&&wrongAt(m0,i,-1)&&wrongAt(m0,i,1); });
    if(at!=null) both.splice(at,0,false); else if(k!=null&&mat!==m0[k]) both[k]=false;
    K.keep=keep; K.same=same; K.both=both;
    if(at==null&&(K.hardQ||K.hamQ)&&PS.pairOk(K.hardQ?'hard':'hamedge',g[0]/Q,g[g.length-1]/Q)){ var A={}; for(var x in K) A[x]=K[x]; A.hardQ=A.hamQ=0; A.pin=[g[0],g[g.length-1]]; K.alt=A; }
    return K;
  }
  function call(fn,a,b,dflt){ try{ return fn(a,b); }catch(e){ return dflt; } }
  function minInlay(n){ var b=B(), x=mi(n), m=parseFloat(x.solid_inlay||x.inlay_swarf||b.material_default_min_width); return Math.max(isNaN(m)?0:m,b.strip_width.min); }
  function incOf(n){ var v=parseFloat((R().width_increment_materials||{})[n]); return v>0?v:0; }
  function stepQ(n){ var b=B(), v=incOf(n); return Math.max(1,q(v>0?v:b.strip_width.step)); }
  function maxOf(n){ var v=parseFloat((R().max_width_materials||{})[n]); return v>0?v:Infinity; }
  function maxStrips(){ var b=B(); return (b&&b.limits&&b.limits.max_strips)||20; }
  function metalG(n){ try{ return !!isMetalGroup(n); }catch(e){ return false; } }
  function mokume(n){ var b=B(), m=md(n); return !!(m&&b&&b.groups&&m.g===b.groups.mokume_composite); }
  function needsME(n){ try{ return !!needsMetalEdges(n); }catch(e){ return false; } }
  function needsPN(n){ try{ return !!needsProtectedNeighbors(n); }catch(e){ return false; } }
  function edgeRuleOn(){ try{ return !!metalEdgeRuleOn(); }catch(e){ return true; } }
  function exempt(n){ try{ return !!isEdgeExempt(n); }catch(e){ return true; } }
  function precut(){ try{ return !!isPrecutBase(); }catch(e){ return false; } }
  function pairBad(a,b){ try{ return !!checkPairAdjacency(a,b); }catch(e){ return true; } }
  function hammered(){ try{ return typeof HAMMERED_FINISH!=='undefined'?HAMMERED_FINISH:R().hammered_finish; }catch(e){ return R().hammered_finish; } }
  function hammerProfiles(){ try{ if(typeof HAMMERED_PROFILES!=='undefined'&&Array.isArray(HAMMERED_PROFILES)) return HAMMERED_PROFILES; }catch(e){} return Array.isArray(R().hammered_profiles)?R().hammered_profiles:[]; }
  function hardOf(base){ return Number((R().hard_edge_base_metals||{})[base])||0; }
  function f(u){ return String(Math.round(u/Q*1000)/1000); }
  function edgeDiffMin(n,sl){ if(!metalG(n)&&!mokume(n)) return 0; var x=mi(n); return n===sl?(Number(x.edge_same_sleeve)||0):(Number(x.edge_diff_sleeve)||0); }

  function finishClash(mats){
    var s=S(); if(!s) return null;
    var list=(mats||[]).slice(); if(s.baseMetal&&list.indexOf(s.baseMetal)<0) list.push(s.baseMetal);
    var allowed=null;
    list.forEach(function(n){ var m=md(n); if(m&&Array.isArray(m.f)) allowed=allowed?allowed.filter(function(x){ return m.f.indexOf(x)>=0; }):m.f.slice(); });
    if(!allowed) return null;
    var H=hammered(), HP=hammerProfiles();
    if(H&&HP.length&&HP.indexOf(s.profile)<0) allowed=allowed.filter(function(x){ return x!==H; });
    if(allowed.length) return null;
    var fin=s.finish;
    for(var i=0;i<list.length;i++){ var m=md(list[i]); if(m&&Array.isArray(m.f)&&m.f.indexOf(fin)<0) return list[i]+' cannot receive a '+fin+' finish.'; }
    if(H&&fin===H&&HP.length) return 'The '+H+' finish is available on the '+HP.join(' or ')+' profile only.';
    return (list[0]||'')+' cannot receive a '+fin+' finish.';
  }

  function blockedMat(mats){
    var s=S(), r=R(); if(!s) return null;
    var fo=Array.isArray(r.flat_only_inlay_materials)?r.flat_only_inlay_materials:[], fp=r.flat_only_profile||'Flat';
    for(var i=0;i<mats.length;i++){ var n=mats[i]; if(!n||n===s.baseMetal||n===CH) continue;
      if(fo.length&&s.profile!==fp&&fo.indexOf(n)>=0) return n+' is available on the '+fp+' profile only.';
      var rb=null; try{ rb=typeof stripRuleBlock==='function'?stripRuleBlock(n):null; }catch(e){}
      if(rb&&rb.kind!=='finish'&&rb.toast) return rb.toast; }
    return null;
  }
  function indep(mats){ return finishClash(mats)||blockedMat(mats); }

  function extra(list){
    var s=S(), b=B(); if(!s||!b||!Array.isArray(list)||!list.length) return null;
    var base=s.baseMetal, e=eps();
    var x5=indep(list.map(function(x){ return x&&x.material; }).filter(function(n){ return n&&n!==CH; }));
    if(x5) return x5;
    if(precut()) return null;
    if(!list.some(function(x){ return x&&x.material!==base; })) return null;
    if(!list.every(function(x){ return x&&md(x.material)&&typeof x.width==='number'&&isFinite(x.width); })) return null;
    var used=list.reduce(function(a,x){ return a+x.width; },0), rem=s.ringWidth-used, first=list[0], last=list[list.length-1];
    function edges(min){ return { l:first.material===base&&first.width>=min-e, r:(last.material===base&&last.width>=min-e)||rem>=min-e }; }
    var hard=hardOf(base);
    if(hard>0){ var he=edges(hard), ov=list.some(function(x,i){ return i>0&&i<list.length-1&&x.material===base&&x.width>=hard-e; });
      if(!(he.l&&he.r)&&!ov) return base+' rings need at least '+hard+'mm '+base+' edges on both sides — add a '+hard+'mm '+base+' strip at each end (or a '+base+' pinstripe between inlays for an overlay build).'; }
    var H=hammered(), ham=Number(R().hammered_min_edge_mm)||0;
    if(ham>0&&H&&s.finish===H){ var hm=edges(ham); if(!hm.l||!hm.r) return 'The '+H+' finish needs at least '+ham+'mm '+base+' edges on both sides of the inlays.'; }
    var sl=s.sleeve||base, idx=(rem>e||list.length===1)?[0]:[0,list.length-1];
    for(var i=0;i<idx.length;i++){ var x=list[idx[i]], min=edgeDiffMin(x.material,sl);
      if(min>0&&x.width<min-e) return 'A '+x.material+' edge that differs from the '+sl+' sleeve must be at least '+min+'mm wide.'; }
    return bumpCheck(list,rem);
  }
  function bumpMinMm(){
    var s=S(); if(!s||!s.baseMetal||precut()) return 0;
    var base=s.baseMetal, m=hardOf(base), sl=s.sleeve||base;
    if(sl!==base) m=Math.max(m,Number(mi(base).edge_diff_sleeve)||0);
    return m;
  }
  function bumpQOf(){ var m=bumpMinMm(); return m>0?Math.max(0,Math.ceil((m-0.001)*Q-1e-9)):0; }
  function bumpOf(L){
    if(!L||!L.items||!L.items.length) return L;
    var E=bumpQOf(); if(!E) return L;
    var g0=L.items[0].x, last=L.items[L.items.length-1], gn=L.W-(last.x+last.w);
    if(!(g0>0&&g0<E&&gn>=E-g0)) return L;
    var d=E-g0;
    return { W:L.W, base:L.base, items:L.items.map(function(i){ return {mat:i.mat,w:i.w,x:i.x+d}; }) };
  }
  function bumpCheck(list,rem){
    var s=S(), E=bumpMinMm(); if(!s||!(E>0)) return null;
    var base=s.baseMetal, first=list[0], last=list[list.length-1];
    if(first.material!==base||!(first.width<E-0.001)) return null;
    var tail=(list.length>1&&last.material===base)?last.width:0, free=tail+Math.max(0,rem), need=E-first.width;
    if(!(free>=need-0.001)) return null;
    var b=list.map(function(x){ return {material:x.material,width:x.width}; });
    b[0].width=E;
    var cut=need, j=b.length-1;
    if(tail>0){ var t=Math.round((b[j].width-cut)*1000)/1000; if(t>0.001) b[j].width=t; else b.pop(); }
    var o=b.length&&b[b.length-1].material===base?b.slice(0,-1):b;
    return val(o)||val(b)||extra(b)||null;
  }

  function rulesFor(L){
    var s=S(), b=B(), base=L.base, pre=precut(), xb=mi(base), e=eps();
    var esPage=Number(xb.edge_same_sleeve)||b.strip_width.min;
    var esWorker=metalG(base)?(Number(xb.edge_same_sleeve)||b.strip_width.min):(Number(xb.solid_inlay||xb.inlay_swarf)||b.material_default_min_width);
    var sl=(s&&s.sleeve)||base, H=hammered(), ham=(s&&H&&s.finish===H)?(Number(R().hammered_min_edge_mm)||0):0, hard=pre?0:hardOf(base);
    var bmin=0; try{ bmin=getBaseMetalMinWidth(); }catch(err){ bmin=esPage; }
    var inc=incOf(base), mx=maxOf(base);
    return { base:base, sl:sl, pre:pre, minQ:Math.max(1,upQ(esPage),upQ(esWorker)), incQ:inc>0?Math.max(1,q(inc)):1,
      maxQ:mx<Infinity?Math.floor((mx+e)*Q+1e-9):Infinity, hamQ:ham>0?upQe(ham):0, hardQ:hard>0?upQe(hard):0,
      diffQ:pre?0:upQe(edgeDiffMin(base,sl)), bminQ:upQe(bmin), edgeRule:!pre&&edgeRuleOn(), maxS:maxStrips(), bumpQ:PS?PS.soft(bumpQOf):bumpQOf() };    
  }
  function variants(K,adm,n){
    if(PS&&K.same&&K.wrong&&K.wrong.length){ var L0=[adm]; K.wrong.forEach(function(i){ var o=[]; L0.forEach(function(l){
        var A=l.slice(), Z=l.slice(); A[i]=l[i].filter(function(g){ return g>0; }); A[i+1]=l[i+1].filter(function(g){ return g>0; }); Z[i]=l[i].filter(function(g){ return g===0; }); Z[i+1]=l[i+1].filter(function(g){ return g===0; });
        o.push(A); if(Z[i].length&&Z[i+1].length) o.push(Z); }); L0=o; });
      return L0.reduce(function(a,l){ return a.concat(variants1(K,l,n)); },[]); }
    return variants1(K,adm,n);
  }
  function variants1(K,adm,n){
    var E=K.bumpQ; if(!E||n<1) return [adm];
    var a0=adm[0], low=a0.filter(function(g){ return g>0&&g<E; }); if(!low.length) return [adm];
    var out=[], v=adm.slice(); v[0]=a0.filter(function(g){ return g===0||g>=E; }); out.push(v);
    low.forEach(function(b){ var w=adm.slice(); w[0]=[b]; w[n]=adm[n].filter(function(g){ return g<E-b; }); out.push(w); });
    return out;
  }
  function edgeZeroOk(K,a,wq){
    if(K.hamQ>0||needsME(a)||needsPN(a)) return false;
    if(K.edgeRule&&!exempt(a)) return false;
    if(!K.pre){ var m=edgeDiffMin(a,K.sl); if(m>0&&wq<upQe(m)) return false; }
    return true;
  }
  function positiveOk(K,g){ return g>=K.minQ&&g%K.incQ===0&&g<=K.maxQ; }
  function admFor(K,mats,ws,Fmax){
    var n=mats.length, out=[], i, g;
    for(i=0;i<=n;i++){
      var l=[], zero, lo=0;
      if(i===0) zero=edgeZeroOk(K,mats[0],ws[0]);
      else if(i===n) zero=edgeZeroOk(K,mats[n-1],ws[n-1]);
      else zero=mats[i-1]!==mats[i]&&!pairBad(mats[i-1],mats[i])&&!needsME(mats[i-1])&&!needsME(mats[i]);
      if(i===0||i===n){ lo=Math.max(K.hamQ,K.diffQ); if(i===n&&K.edgeRule&&!exempt(mats[n-1])) lo=Math.max(lo,K.bminQ); }
      if(zero) l.push(0);
      for(g=Math.max(1,lo);g<=Fmax;g++) if(positiveOk(K,g)) l.push(g);
      if(PS&&K.keep) l=keepGap(K,mats,ws,l,i,n,lo,Fmax);
      out.push(l);
    }
    if(PS&&K.keep){ K.wrong=[]; for(i=0;i<n;i++) if(K.both[i]){ var a=out[i][0]===0&&wrongAt(mats,i,-1), z=out[i+1][0]===0&&wrongAt(mats,i,1); if(a&&z) K.wrong.push(i); else if(a) out[i]=out[i].slice(1); else if(z) out[i+1]=out[i+1].slice(1); } }
    return out;
  }
  function wrongAt(mats,i,d){ var y=mats[i+d]; if(y===undefined) return true; if(needsME(mats[i])) return true; try{ return !isMetalOrMeteorite(y); }catch(e){ return true; } }
  function keepGap(K,mats,ws,l,i,n,lo,Fmax){
    var c=K.keep[i], a, ok=false;
    if(c===0&&K.same[i]&&l[0]!==0){ ok=true;
      if(i===0||i===n){ a=i?n-1:0; var m=K.pre?0:edgeDiffMin(mats[a],K.sl); if(m>0&&ws[a]<upQe(m)&&!okd('edge',mats[a],ws[a])) ok=false; if(K.hamQ>0) ok=false; } }
    else if(c>0&&c<=Fmax&&l.indexOf(c)<0&&(c>=K.minQ||okd('min',K.base,c))&&(c%K.incQ===0||okd('inc',K.base,c))&&(c<=K.maxQ||okd('max',K.base,c))){ ok=true;
      if(i===0||i===n){ if(c<K.hamQ||(c<K.diffQ&&!okd('edge',K.base,c))) ok=false; if(i===n&&c<lo&&K.edgeRule&&!exempt(mats[n-1])&&c<K.bminQ) ok=false; } }
    if(ok){ l=l.concat([c]).sort(function(x,y){ return x-y; }); }
    if(K.pin&&(i===0||i===n)) l=l.filter(function(g){ return g===K.pin[i?1:0]; });
    return l;
  }
  function runsOf(list){ var r=[], i=0; while(i<list.length){ if(list[i]===0){ i++; continue; } var a=list[i], b=a; while(i+1<list.length&&list[i+1]===b+1){ i++; b++; } r.push([a,b]); i++; } return r; }
  function spread(a,b,out,Fmax,pc){
    for(var s=a;s<=Fmax;s++){ var hi=s-a, lo=s-b; if(lo<0) lo=0; if(pc[hi+1]-pc[lo]>0) out[s]=1; }
  }
  function reach(K,adm,n,Fmax){
    var track=2*n+1>K.maxS, maxPos=K.maxS-n, ok=new Uint8Array(Fmax+1);
    if(maxPos<0) return ok;
    var hq=K.hardQ, cur=[], nxt, i, key, s, j, pc=new Int32Array(Fmax+2);
    cur[0]=new Uint8Array(Fmax+1); cur[0][0]=1;
    for(i=0;i<=n;i++){
      var zero=adm[i][0]===0, runs=runsOf(adm[i]), last=i===n, parts=[];
      runs.forEach(function(r){ if(!hq||r[1]<hq) parts.push([r[0],r[1],0]); else if(r[0]>=hq) parts.push([r[0],r[1],1]); else { parts.push([r[0],hq-1,0]); parts.push([hq,r[1],1]); } });
      nxt=last?null:[];
      for(key=0;key<cur.length;key++){ var A=cur[key]; if(!A) continue;
        var c=key>>2, fe=(key>>1)&1, fo=key&1;
        pc[0]=0; for(s=0;s<=Fmax;s++) pc[s+1]=pc[s]+A[s];
        if(zero){ if(last){ if(!hq||fo) for(s=0;s<=Fmax;s++) if(A[s]) ok[s]=1; }
          else { var T0=nxt[key]||(nxt[key]=new Uint8Array(Fmax+1)); for(s=0;s<=Fmax;s++) if(A[s]) T0[s]=1; } }
        var c2=track?c+1:0; if(track&&c2>maxPos) continue;
        for(j=0;j<parts.length;j++){ var P=parts[j];
          if(last){ if(!hq||fo||(fe&&P[2])) spread(P[0],P[1],ok,Fmax,pc); continue; }
          var e2=fe|(i===0&&P[2]?1:0), o2=fo|(i>0&&P[2]?1:0), k2=c2*4+e2*2+o2;
          spread(P[0],P[1],nxt[k2]||(nxt[k2]=new Uint8Array(Fmax+1)),Fmax,pc); } }
      if(!last) cur=nxt;
    }
    return ok;
  }
  function reachV(K,adm,n,Fmax){
    var V=variants(K,adm,n); if(V.length===1) return reach(K,V[0],n,Fmax);
    var ok=new Uint8Array(Fmax+1);
    V.forEach(function(a){ var r=reach(K,a,n,Fmax); for(var s=0;s<=Fmax;s++) if(r[s]) ok[s]=1; });
    return ok;
  }
  function blankL(L){ return L.items.some(function(i){ return i.mat===CH; }); }
  function sumW(items,skip){ var t=0; items.forEach(function(i,j){ if(j!==skip) t+=i.w; }); return t; }
  function grid(mat){ var st=stepQ(mat), lo=Math.ceil(upQ(minInlay(mat))/st)*st, mx=maxOf(mat), hi=mx<Infinity?Math.floor((mx+eps())*Q+1e-9):Infinity; return {st:st,lo:lo,hi:hi}; }
  function widthSet(K,mats,ws,k,mat,others,W,own){
    var G=grid(mat), top=Math.min(G.hi,W-others), set=[];
    if(PS){ return widthSetP(K,mats,ws,k,mat,others,W,own,G,top); }
    if(top<G.lo) return set;
    var Fmax=W-others-G.lo, n=mats.length;
    var atEdge=k===0||k===n-1, m=K.pre?0:edgeDiffMin(mat,K.sl), thr=atEdge&&m>0?upQe(m):0, tabs={};
    function tab(big){ var key=big?1:0; if(!tabs[key]){ var w2=ws.slice(); w2[k]=big?Math.max(thr,G.lo):0; tabs[key]=reachV(K,admFor(K,mats,w2,Fmax),n,Fmax); }     return tabs[key]; }
    for(var w=G.lo;w<=top;w+=G.st){ var t=tab(thr>0&&w>=thr); if(t[W-others-w]) set.push(w); }
    return set;
  }
  function widthSetP(K,mats,ws,k,mat,others,W,own,G,top){
    var set=[], n=mats.length, w, m=K.pre?0:edgeDiffMin(mat,K.sl), thr=(k===0||k===n-1)&&m>0?upQe(m):0, tabs={}, min=own>0?Math.min(G.lo,own):G.lo, Fmax=W-others-min; if(Fmax<0) return set;
    function can(x,key,w2k){ if(!tabs[key]){ var w2=ws.slice(); w2[k]=w2k; tabs[key]=[K,K.alt].filter(Boolean).map(function(J){ return reachV(J,admFor(J,mats,w2,Fmax),n,Fmax); }); } return tabs[key].some(function(t){ return !!t[W-others-x]; }); }
    for(w=G.lo;w<=top;w+=G.st) if(w!==own&&can(w,thr>0&&w>=thr?'b':'s',thr>0&&w>=thr?Math.max(thr,G.lo):0)) set.push(w);
    if(own>0&&ownOk(mat,own,G)&&can(own,'own',own)) set.push(own);
    return set.sort(function(a,b){ return a-b; });
  }
  function ownOk(n,w,G){ return (w>=upQ(minInlay(n))||okd('min',n,w))&&(w%G.st===0||okd('inc',n,w))&&(w<=G.hi||okd('max',n,w)); }
  function othersOk(items,skip){
    for(var i=0;i<items.length;i++){ if(i===skip) continue; var it=items[i], G=grid(it.mat); if(PS&&ownOk(it.mat,it.w,G)) continue;     if(it.w<upQ(minInlay(it.mat))||it.w%G.st||it.w>G.hi) return false; }
    return true;
  }
  function pack(set){ return set.length?{lo:set[0],hi:set[set.length-1],set:set}:null; }
  function matsOf(L){ return L.items.map(function(i){ return i.mat; }); }

  function feasible(L,k,mat){
    if(!L||!L.items||!L.items[k]||blankL(L)) return null;
    mat=mat||L.items[k].mat; if(mat===L.base) return null;
    var mats=matsOf(L); mats[k]=mat;
    if(ind(mats)||!othersOk(L.items,k)) return null;
    var K=keepOf(rulesFor(L),L,null,k,mat), ws=L.items.map(function(i){ return i.w; });
    return pack(widthSet(K,mats,ws,k,mat,sumW(L.items,k),L.W,mat===L.items[k].mat?L.items[k].w:0));
  }
  function gapsOf(L){ var g=[], p=0; L.items.forEach(function(i){ g.push(i.x-p); p=i.x+i.w; }); g.push(L.W-p); return g; }
  function slotOrder(L){ var g=gapsOf(L), o=[]; for(var p=0;p<=L.items.length;p++) o.push(p); o.sort(function(a,b){ return g[b]-g[a]||b-a; }); return o; }
  function feasibleAdd(L,mat,p){
    if(!L||!L.items||!mat||mat===L.base||blankL(L)) return null;
    var n=L.items.length; if(p!=null&&!(p>=0&&p<=n&&p===Math.floor(p))) return null;
    var mats0=matsOf(L); if(ind(mats0.concat([mat]))||!othersOk(L.items,-1)) return null;
    var others=sumW(L.items,-1), slots=p!=null?[p]:slotOrder(L), slotOf={}, all={};
    slots.forEach(function(pp){
      var mats=mats0.slice(), ws=L.items.map(function(i){ return i.w; }); mats.splice(pp,0,mat); ws.splice(pp,0,0); var K=keepOf(rulesFor(L),L,pp);
      widthSet(K,mats,ws,pp,mat,others,L.W).forEach(function(w){ if(!(w in slotOf)){ slotOf[w]=pp; all[w]=1; } });
    });
    var set=Object.keys(all).map(Number).sort(function(a,b){ return a-b; }), r=pack(set);
    if(r) r.slotOf=slotOf;
    return r;
  }

  var BIG=100000, K2=50000;
  function solve(K,mats,ws,W,cost){
    var n=mats.length, F=W-ws.reduce(function(a,b){ return a+b; },0); if(F<0) return null;
    var adm0=admFor(K,mats,ws,F), track=2*n+1>K.maxS, maxPos=K.maxS-n; if(maxPos<0) return null;
    var NC=track?maxPos+1:1, hq=K.hardQ, NF=hq?4:1, pre=[0], i, x;
    for(i=0;i<n;i++) pre.push(pre[i]+ws[i]);
    var CA=[]; for(i=0;i<n;i++){ var row=new Float64Array(W+1); for(x=0;x<=W;x++) row[x]=cost(i,x); CA.push(row); }
    var V=variants(K,adm0,n), win=null;
    for(var vi=0;vi<V.length;vi++){ var r0=solveA(V[vi]); if(r0&&(!win||r0.c<win.c)) win=r0; }
    if(PS&&K.alt){ var alt=solve(K.alt,mats,ws,W,cost), ca=0; if(alt){ alt.forEach(function(x,j){ ca+=cost(j,x); }); if(!win||ca<win.c) return alt; } }
    return win?win.xs:null;
    function solveA(adm){
    var s, c, fl, j;
    var SZ=(F+1)*NC*NF, best=[];
    for(i=0;i<=n;i++) best.push(new Float64Array(SZ).fill(INF));
    var an={}; adm[n].forEach(function(g){ an[g]=1; });
    for(s=0;s<=F;s++){ var gn=F-s; if(!an[gn]) continue;
      for(c=0;c<NC;c++){ var c2=track?c+(gn>0?1:0):0; if(track&&c2>maxPos) continue;
        for(fl=0;fl<NF;fl++){ if(!hq||(fl&1)||((fl>>1)&&gn>=hq)) best[n][(s*NC+c)*NF+fl]=0; } } }
    for(i=n-1;i>=0;i--){ var A=adm[i], Bn=best[i+1], Bi=best[i], row2=CA[i], off=pre[i], cmax=track?Math.min(i,maxPos):0;
      for(s=0;s<=F;s++) for(c=0;c<=cmax;c++) for(fl=0;fl<NF;fl++){ var v=INF, fe2=fl>>1, fo2=fl&1;
        for(j=0;j<A.length;j++){ var g=A[j]; if(s+g>F) break; var cc=track?c+(g>0?1:0):0; if(cc>maxPos) continue;
          var nf=hq?(((fe2|(i===0&&g>=hq?1:0))<<1)|(fo2|(i>0&&g>=hq?1:0))):0, r=Bn[((s+g)*NC+cc)*NF+nf]; if(r>=INF) continue;
          var tt=r+row2[s+g+off]; if(tt<v) v=tt; }
        Bi[(s*NC+c)*NF+fl]=v; } }
    if(best[0][0]>=INF) return null;
    var xs=[], s0=0, c0=0, f0=0;
    for(i=0;i<n;i++){ var a2=adm[i], want=best[i][(s0*NC+c0)*NF+f0], hit=false;
      for(j=0;j<a2.length&&!hit;j++){ var g2=a2[j]; if(s0+g2>F) break; var c3=track?c0+(g2>0?1:0):0; if(c3>maxPos) continue;
        var f3=hq?((((f0>>1)|(i===0&&g2>=hq?1:0))<<1)|((f0&1)|(i>0&&g2>=hq?1:0))):0, r2=best[i+1][((s0+g2)*NC+c3)*NF+f3];
        if(r2<INF&&r2+CA[i][s0+g2+pre[i]]===want){ xs.push(s0+g2+pre[i]); s0+=g2; c0=c3; f0=f3; hit=true; } }
      if(!hit) return null; }
    return { xs:xs, c:best[0][0] };
    }
  }
  function sides(L,i,dir){ var g=gapsOf(L); return dir>0?(g[i+1]>=g[i]?'R':'L'):(g[i+1]<=g[i]?'R':'L'); }
  function layout(L,k,wq,o){
    o=o||{}; if(!L||!L.items||!L.items[k]||blankL(L)) return null;
    var mat=o.mat||L.items[k].mat; if(mat===L.base) return null;
    var mats=matsOf(L); mats[k]=mat; if(ind(mats)||!othersOk(L.items,k)) return null;
    var G=grid(mat); if(!(PS&&mat===L.items[k].mat&&wq===L.items[k].w&&ownOk(mat,wq,G))&&(wq<G.lo||wq>G.hi||(wq-G.lo)%G.st)) return null;
    var it=L.items[k], dir=o.dir>0?1:o.dir<0?-1:(wq>=it.w?1:-1), side=sides(L,k,dir), ws=L.items.map(function(i){ return i.w; }); ws[k]=wq;
    var K=keepOf(rulesFor(L),L,null,k,mat);
    var TN=200, dW=Math.abs(wq-it.w);
    var xs=solve(K,mats,ws,L.W,function(i,x){
      if(i!==k) return Math.abs(x-L.items[i].x)*BIG;
      var chL=it.x-x, chR=(x+wq)-(it.x+it.w), d=Math.abs(chL)+Math.abs(chR); if(dir<0){ chL=-chL; chR=-chR; }
      return d*TN+K2-Math.max(0,Math.min(dW,side==='R'?chR:chL));
    });
    if(!xs) return null;
    return { W:L.W, base:L.base, items:mats.map(function(m,i){ return {mat:m,w:ws[i],x:xs[i]}; }) };
  }
  function layoutAdd(L,mat,wq,p){
    if(!L||!L.items||!mat||mat===L.base||blankL(L)) return null;
    if(p==null){ var fa=feasibleAdd(L,mat,null); if(!fa||!(wq in fa.slotOf)) return null; p=fa.slotOf[wq]; }
    var n=L.items.length; if(!(p>=0&&p<=n)) return null;
    var mats=matsOf(L); mats.splice(p,0,mat); if(ind(mats)||!othersOk(L.items,-1)) return null;
    var G=grid(mat); if(wq<G.lo||wq>G.hi||(wq-G.lo)%G.st) return null;
    var ws=L.items.map(function(i){ return i.w; }); ws.splice(p,0,wq);
    var g=gapsOf(L), start=p?L.items[p-1].x+L.items[p-1].w:0, mid2=2*start+g[p], K=keepOf(rulesFor(L),L,p);
    var xs=solve(K,mats,ws,L.W,function(i,x){
      if(i===p) return Math.abs(2*x+wq-mid2);
      return Math.abs(x-L.items[i<p?i:i-1].x)*BIG;
    });
    if(!xs) return null;
    return { L:{ W:L.W, base:L.base, items:mats.map(function(m,i){ return {mat:m,w:ws[i],x:xs[i]}; }) }, x:xs[p] };
  }
  function next(L,k,dir){
    var fz=feasible(L,k); if(!fz) return null; var w=L.items[k].w, s=fz.set, i;
    if(dir>0){ for(i=0;i<s.length;i++) if(s[i]>w) return s[i]; return null; }
    for(i=s.length-1;i>=0;i--) if(s[i]<w) return s[i]; return null;
  }

  function val(list){ if(typeof validateProposedStrips!=='function') return 'validator missing'; try{ return validateProposedStrips(list.map(function(s){ return {material:s.material,width:s.width}; }))||null; }catch(e){ return String(e&&e.message||e); } }
  function cellsOf(c,k){
    var base=c.L.base, cells=[], mats={}, n=-1, me=null, si=-1;
    c.strips.forEach(function(s,ix){ var tag; if(s.material===base) tag='B'; else { n++; tag=s.material===CH?'?'+n:'i'+n; mats[tag]=s.material; if(n===k){ me=tag; si=ix; } }
      for(var z=q(s.width);z>0;z--) cells.push(tag); });
    return { cells:cells, mats:mats, me:me, si:si, base:base };
  }
  function listOf(C,c2){
    var list=[], last=null, kk=-1, cnt=-1;
    c2.forEach(function(t){ if(t!==last){ list.push({material:t==='B'?C.base:t==='?'?CH:C.mats[t],width:0}); if(t!=='B'){ cnt++; if(t===C.me) kk=cnt; } last=t; } list[list.length-1].width+=1/Q; });
    list.forEach(function(s){ s.width=Math.round(s.width*100)/100; });
    return { list:list, k:kk };
  }
  var bmemo={ s:null, m:{} };
  function bsig(c){ var s=S(); return JSON.stringify([c&&c.sig,s&&[s.baseMetal,s.ringWidth,s.profile,s.finish,s.sleeve,s.precutStyle,s.strips]]); }
  function bcached(c,key,fn){ var s=bsig(c); if(bmemo.s!==s) bmemo={ s:s, m:{} }; if(!(key in bmemo.m)) bmemo.m[key]=fn(); return bmemo.m[key]; }
  function placeOnly(c,k,wq){
    var C=cellsOf(c,k); if(!C.me||C.me.charAt(0)!=='i') return null;
    var cells=C.cells, x0=cells.indexOf(C.me), lo=x0, hi=x0;
    while(lo>0&&cells[lo-1]!=='B') lo--; while(hi<cells.length&&cells[hi]!=='B') hi++;
    if(wq<1||wq>hi-lo) return null;
    var xs=[]; for(var x=lo;x+wq<=hi;x++) xs.push(x);
    xs.sort(function(a,b){ return Math.abs(a-x0)-Math.abs(b-x0)||(a>=x0?0:1)-(b>=x0?0:1)||a-b; });
    for(var i=0;i<xs.length;i++){ var xx=xs[i], ok=true, j;
      for(j=xx;j<xx+wq;j++) if(cells[j]!==C.me&&cells[j].charAt(0)!=='?'){ ok=false; break; }
      if(!ok) continue;
      var c2=cells.map(function(t){ return t===C.me||t.charAt(0)==='?'?'?':t; });
      for(j=xx;j<xx+wq;j++) c2[j]=C.me;
      var r=listOf(C,c2); if(r.list.length>maxStrips()) continue;
      if(!val(r.list)&&!extra(r.list)) return { strips:r.list, k:r.k, x:xx/Q, via:'place' };
    }
    return null;
  }
  function viaPlan(c,k,wq){
    var C=cellsOf(c,k), P=window.__V2_CHANNELS__; if(C.si<0||!P||typeof P.plan!=='function') return null;
    var p; try{ p=P.plan(C.si,wq/Q); }catch(e){ return null; }
    if(!p||p.error!==undefined||!Array.isArray(p.strips)) return null;
    var list=p.strips.map(function(s){ return {material:s.material,width:s.width}; });
    if(list.length>maxStrips()||val(list)||extra(list)) return null;
    return { strips:list, k:k, via:'plan' };
  }
  function bplace(c,k,wq){
    if(!c||!c.L||!Array.isArray(c.strips)) return null;
    var C=cellsOf(c,k); if(!C.me||C.me.charAt(0)!=='i') return null;
    var mat=C.mats[C.me], G=grid(mat); if(wq<G.lo||wq>G.hi||(wq-G.lo)%G.st) return null;
    return bcached(c,'p:'+k+':'+wq,function(){ return placeOnly(c,k,wq)||viaPlan(c,k,wq); });
  }
  function bnext(c,k,dir){
    if(!c||!c.L||!Array.isArray(c.strips)) return null;
    return bcached(c,'n:'+k+':'+(dir>0?1:-1),function(){
      var C=cellsOf(c,k); if(!C.me||C.me.charAt(0)!=='i') return null;
      var mat=C.mats[C.me], G=grid(mat), own=C.cells.filter(function(t){ return t===C.me; }).length, w;
      var top=Math.min(G.hi,C.cells.length);
      if(dir>0){ for(w=own+G.st;w<=top;w+=G.st) if(placeOnly(c,k,w)) return w; w=own+G.st; return w<=G.hi&&viaPlan(c,k,w)?w:null; }
      for(w=own-G.st;w>=G.lo;w-=G.st) if(placeOnly(c,k,w)) return w; w=own-G.st; return w>=G.lo&&viaPlan(c,k,w)?w:null;
    });
  }

  NS.widths={ extra:extra, finishClash:finishClash, feasible:withPass(feasible), feasibleAdd:withPass(feasibleAdd), layout:withPass(layout), layoutAdd:withPass(layoutAdd), next:withPass(next),
    blank:{ next:bnext, place:bplace }, fmt:f, bumpL:bumpOf };
  }catch(e){ try{ if(window.console) console.error('inlay widths:',e); }catch(e2){} }
})();
(function(){
  try{
  if(window.__NB_IHN__) return; window.__NB_IHN__={};
  var Q=4;
  function S(){ try{ return typeof state!=='undefined'?state:null; }catch(e){ return null; } }
  function r2(x){ return Math.round(x*100)/100; }
  function num(x){ return String(parseFloat(Number(x).toFixed(2))); }
  function widths(){ var N=window.__NB_IH__; return N&&N.widths&&typeof N.widths.extra==='function'?N.widths:null; }
  function step(){ var s=S(); return s&&s._openSection; }
  function toast(t){ try{ if(t&&typeof showRuleToast==='function') showRuleToast(t); }catch(e){} }
  function onGrid(w){ return typeof w==='number'&&w>0&&Math.abs(w*Q-Math.round(w*Q))<1e-6; }

  function parse(){
    var s=S(); if(!s||!s.baseMetal||!Array.isArray(s.strips)||!s.strips.length||!onGrid(Number(s.ringWidth))) return null;
    var x=0, items=[], W=Math.round(s.ringWidth*Q);
    for(var i=0;i<s.strips.length;i++){ var t=s.strips[i]; if(!t||!onGrid(t.width)||t.material==='(choose)') return null;
      var u=Math.round(t.width*Q); if(t.material!==s.baseMetal) items.push({mat:t.material,w:u,x:x}); x+=u; }
    return (x>W||!items.length)?null:{ W:W, base:s.baseMetal, items:items };
  }
  function forms(L){
    var out=[], pos=0;
    L.items.forEach(function(it){ if(it.x>pos) out.push({material:L.base,width:(it.x-pos)/Q}); out.push({material:it.mat,width:it.w/Q}); pos=it.x+it.w; });
    if(L.W>pos) out.push({material:L.base,width:(L.W-pos)/Q});
    var C=[]; out.forEach(function(t){ var l=C[C.length-1]; if(l&&l.material===t.material) l.width=r2(l.width+t.width); else C.push({material:t.material,width:t.width}); });
    var O=C.length&&C[C.length-1].material===L.base?C.slice(0,-1):C.slice();
    return { O:O, C:C };
  }
  function edges(L){ var f=forms(L).C; return [f[0]&&f[0].material===L.base?f[0].width:0, f[f.length-1]&&f[f.length-1].material===L.base?f[f.length-1].width:0]; }
  function blankBase(b){ try{ return ((BUILDER.rules.precut_blanks||{})[b]||[]).length>0; }catch(e){ return false; } }
  function isBlank(){ var s=S(); try{ return !!(s&&s.precutStyle!=null&&((BUILDER.rules.precut_blanks||{})[s.baseMetal]||[]).length); }catch(e){ return false; } }

  function note(t,go){
    var host=document.querySelector('#controlsCol .nb-ih-msg'); if(!host) return false;
    var n=host.querySelector('.nb-ihn-note'), b=host.querySelector('.nb-ihn-go');
    if(!t){ if(n) n.remove(); if(b) b.remove(); return true; }
    if(!n){ n=document.createElement('span'); n.className='nb-ih-mt nb-ihn-note'; n.style.display='block'; host.insertBefore(n,host.lastChild); }
    t=nbN(t); if(n.textContent!==t) n.textContent=t;
    var tab=go?sleeveTab():null, lab=tab?tabName(tab):'';
    if(lab){ if(!b){ b=document.createElement('button'); b.type='button'; b.className='nb-ihn-go'; n.after(b); } if(b.textContent!==lab+' →') b.textContent=lab+' →'; }
    else if(b) b.remove();
    return true;
  }
  function sleeveTab(){ var t=document.querySelector('#studio-tool-rail .tool-tab[data-sec="sleeve"]'); return t&&!t.hidden&&!t.classList.contains('v2-locked')?t:null; }
  function tabName(t){ var l=t&&t.querySelector('.tool-label'); return l?String(l.textContent||'').trim():''; }
  function dropToast(t){ try{ if(t) [].forEach.call(document.querySelectorAll('.rule-toast'),function(x){ if(String(x.textContent||'').indexOf(nbN(t))>=0) x.remove(); }); }catch(e){} }
  function inLine(t){ try{ var n=document.querySelector('#controlsCol .nb-ih-msg .nb-ihn-note'); return !!(t&&n&&n.textContent===nbN(t)&&n.getClientRects().length); }catch(e){ return false; } }
  function show(t){
    var shown=false; try{ shown=note(t,!!bad&&t===badT);     }catch(e){}
    if(shown&&step()==='compose'&&inLine(t)) dropToast(t); else toast(t);
    try{ var h=document.querySelector('#controlsCol .nb-ih-msg .nb-ihn-note'); if(h&&h.scrollIntoView) h.scrollIntoView({block:'nearest',behavior:'smooth'}); }catch(e){}
    return shown;
  }

  function lockMsg(){
    if(step()!=='compose') return null;
    var t=document.querySelector('.tool-tab[data-sec="sleeve"]'); if(!t||!t.classList.contains('v2-locked')) return null;
    var R=window.__V2_RIM__, n=null; try{ n=R&&typeof R.name==='function'?R.name():null; }catch(e){}
    if(n&&typeof R.message==='function'){ try{ var m=R.message(n); if(m) return m; }catch(e){} }
    return 'Please finish the inlay layout first — '+S().baseMetal+' rings must match one of the precut blanks.';
  }

  var bad=null, badT='',   lastSig=null, lastConf=null, busy=false;
  function edgeCure(t){ var N=window.__NB_IH__; return N&&typeof N.edgeCure==='function'?N.edgeCure(t):''; }
  function sentence(){
    var wd=widths(), L=parse(); if(!wd||!L||isBlank()) return null;
    try{ var C=forms(L).C, N=window.__NB_IH__, p=null; return (N.edgeText&&N.edgeText())||wd.extra(C)||((p=metalEdgeProblem(C))?metalEdgeMessage(p):[C[0],C[C.length-1]].some(function(x){ return x.material!==L.base&&needsMetalEdges(x.material); })?validateProposedStrips(C.map(function(x){ return {material:x.material,width:x.width}; }))||null:null);     }catch(e){ return null; }
  }
  function refit(){
    var wd=widths(), L=parse(), s=S(); if(!wd||!L||isBlank()||typeof wd.feasible!=='function'||typeof wd.layout!=='function') return false;
    var cur=L.items[0].w, f=null, L2=null;
    try{ f=wd.feasible(L,0); if(!f||!f.set||f.set.indexOf(cur)<0) return false; L2=wd.layout(L,0,cur,{dir:1}); }catch(e){ return false; }
    if(!L2||!L2.items||L2.items.length!==L.items.length) return false;
    for(var i=0;i<L.items.length;i++) if(L2.items[i].mat!==L.items[i].mat||L2.items[i].w!==L.items[i].w) return false;
    var fm=forms(L2), old=s.strips, oldSel=s.selectedStrip;
    s.strips=fm.O.map(function(t){ return {material:t.material,width:t.width}; }); s.selectedStrip=-1;
    var ok=false; try{ ok=!validateProposedStrips(s.strips.map(function(t){ return {material:t.material,width:t.width}; }))&&!wd.extra(fm.C); }catch(e){ ok=false; }
    if(!ok){ s.strips=old; s.selectedStrip=oldSel; return false; }
    var e0=edges(L), e1=edges(L2), grown=Math.max(e1[0]>e0[0]?e1[0]:0,e1[1]>e0[1]?e1[1]:0);
    try{ renderRing(); }catch(e){}
    try{ window.__V2_ROUTER__.rerenderSection('compose'); }catch(e){}
    try{ if(typeof updatePrice==='function') updatePrice(); }catch(e){}
    try{ if(typeof requestEstimate==='function') requestEstimate(); }catch(e){}
    try{ window.__V2_ROUTER__.updatePriceBar(); }catch(e){}
    if(grown>0){
      var t=s.baseMetal+' edges were increased to the '+num(grown)+'mm manufacturing minimum.';
      var on=[].some.call(document.querySelectorAll('.rule-toast'),function(x){ return String(x.textContent||'').indexOf(nbN(t))>=0; });
      if(!on) toast(t);
    }
    return true;
  }
  function conf(){ var s=S(); return s?[s.baseMetal,s.sleeve,s.finish,s.profile].join('|'):''; }
  function sigNow(){ var s=S(); return s?[conf(),s.ringWidth,s.precutStyle,JSON.stringify(s.strips),step()].join('|'):''; }
  function check(force){
    if(busy) return; busy=true;
    try{
      var s=S(), g=sigNow();
      if(s&&s.baseMetal&&(force||g!==lastSig)){
        var c=conf(), changed=lastConf!=null&&c!==lastConf, sent=sentence();
        if(sent&&changed&&step()!=='compose'){ if(refit()) sent=sentence(); }
        var oldT=badT; badT=sent?sent+edgeCure(sent):''; if(oldT&&oldT!==badT) dropToast(oldT);
        if(sent&&sent!==bad&&changed) toast(badT);
        bad=sent||null; lastConf=c; lastSig=sigNow();
        if(step()==='sleeve'){ var N=window.__NB_IH__; if(N&&N.edgeNote) N.edgeNote(); }
      } else if(s&&s.baseMetal&&lastConf==null){ lastConf=conf(); }
    }catch(e){} finally{ busy=false; }
    ui();
  }

  function blockMsg(){
    var m=lockMsg(); if(m) return m;
    var st=step(); return (bad&&(st==='compose'||st==='finish'))?badT:null;
  }
  function ui(){
    try{
      var m=blockMsg(), nx=document.getElementById('nbStepNext');
      if(nx){ if(m) nx.setAttribute('aria-disabled','true'); else if(nx.getAttribute('aria-disabled')==='true') nx.removeAttribute('aria-disabled'); }
      var pn=document.querySelector('#acc-body-'+step()+' .btn-next');
      if(pn){ if(m) pn.setAttribute('aria-disabled','true'); else if(pn.getAttribute('aria-disabled')==='true') pn.removeAttribute('aria-disabled'); }
      if(!m&&!bad) note('');
      else if(!m&&bad&&step()==='compose') note(badT,true);
      else if(m&&step()==='compose'&&badT===m) note(m,true);
      if(step()==='compose'){ var ln=badT||m; if(ln&&inLine(ln)){ dropToast(ln); setTimeout(function(){ if(step()==='compose'&&inLine(ln)) dropToast(ln); },350); } }
    }catch(e){}
  }
  window.addEventListener('click',function(ev){
    try{
      var tg=ev.target&&ev.target.closest?ev.target:null; if(!tg) return;
      if(tg.closest('.nb-ihn-go')){ ev.preventDefault(); ev.stopImmediatePropagation(); var gt=sleeveTab(); if(gt) gt.click(); return; }
      var nx=tg.closest('#nbStepNext, #acc-body-compose .btn-next, #acc-body-finish .btn-next'), m=null;
      if(nx){ m=blockMsg(); if(m){ ev.preventDefault(); ev.stopImmediatePropagation(); show(m); return; } }
      var tab=tg.closest('#studio-tool-rail .tool-tab[data-sec]');
      if(tab&&bad){ var sec=tab.getAttribute('data-sec'); if(sec==='size'||sec==='summary'){ ev.preventDefault(); ev.stopImmediatePropagation(); show(badT); return; } }
      if(tg.closest('#acc-panel-metal .mat-card')){ var s=S(); if(s) metalPre={ base:s.baseMetal, strips:(s.strips||[]).map(function(t){ return {material:t.material,width:t.width}; }) }; }
      setTimeout(function(){ check(); d7(); },160);
    }catch(e){}
  },true);

  var metalPre=null, seen=null;
  function d7(){
    try{
      var C=window.__V2_METAL_CHANGE__, last=C&&C.last, s=S(); if(!last||last===seen||!s) return; seen=last;
      var pre=metalPre; metalPre=null; if(!pre||pre.base!==last.from||s.baseMetal!==last.to||!blankBase(last.to)) return;
      var to=last.to, from=last.from;
      var before=pre.strips.map(function(t){ return {material:t.material===from?to:(t.material===to?from:t.material),width:t.width}; }).filter(function(t){ return t.material!==to&&t.material!=='(choose)'; });
      var after=(s.strips||[]).filter(function(t){ return t&&t.material!==to&&t.material!=='(choose)'; });
      if(!before.length||before.length!==after.length) return;
      var add=[], gave={};
      for(var i=0;i<before.length;i++){
        if(before[i].material!==after[i].material) return;
        var a=before[i].width, b=after[i].width;
        if(b>a+1e-6) add.push(after[i].material+' strip widened from '+num(a)+'mm to '+num(b)+'mm.');
        else if(b<a-1e-6) gave[after[i].material]=r2((gave[after[i].material]||0)+(a-b));
      }
      var gk=Object.keys(gave); if(gk.length) add.push('Width taken from: '+gk.map(function(n){ return n+' '+num(gave[n])+'mm'; }).join(', ')+'.');
      add=add.filter(function(t){ return last.notes.indexOf(t)<0; });
      if(!add.length) return;
      var box=document.getElementById('nb-metal-change-note'), ul=box&&box.querySelector('ul');
      add.forEach(function(t){
        last.notes.push(t);
        if(ul){ var li=document.createElement('li'); li.textContent=nbN(t); ul.appendChild(li); }
      });
    }catch(e){}
  }
  window.__NB_IHN__={ check:function(){ check(true); }, bad:function(){ return bad; }, d7:d7, says:sentence };

  try{
    if(!document.getElementById('nb-ihn-css')){ var st=document.createElement('style'); st.id='nb-ihn-css';
      st.textContent='#nbStepNext[aria-disabled="true"]{opacity:.55;cursor:not-allowed}#controlsCol .nb-ihn-note{margin-top:4px}#controlsCol .nb-ihn-go{display:block;min-height:44px;margin-top:8px;padding:0 16px;border:1px solid var(--nb-line2);border-radius:var(--nb-r-btn,12px);background:var(--nb-card);color:var(--nb-ink);font:var(--nb-w-bold,600) 15px var(--font-body,inherit);cursor:pointer}#controlsCol .nb-ihn-go:focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}'; document.head.appendChild(st); }
  }catch(e){}
  var tick=null;
  function soon(){ if(tick) return; tick=setTimeout(function(){ tick=null; check(); d7(); },0); }
  function watch(){
    var rail=document.getElementById('studio-tool-rail'); if(!rail) return false;
    try{ new MutationObserver(soon).observe(rail,{ attributes:true, subtree:true, childList:true, characterData:true, attributeFilter:['class','aria-selected','aria-disabled','hidden','data-nb-group'] }); }catch(e){}
    var col=document.getElementById('controlsCol'); if(col){ try{ new MutationObserver(function(){ ui(); }).observe(col,{ childList:true }); }catch(e){} }
    return true;
  }
  if(!watch()) document.addEventListener('DOMContentLoaded',watch);
  setTimeout(function(){ check(true); },600);
  document.addEventListener('change',function(ev){ try{ var w=document.getElementById('acc-body-width'), t=ev.target; if(w&&t&&t.nodeType===1&&w.contains(t)) setTimeout(function(){ try{ w.dispatchEvent(new Event('input')); }catch(e){} },0); }catch(e){} });
  window.addEventListener('popstate',function(){ setTimeout(function(){ check(); },60); });
  }catch(err){ try{ if(window.console) console.warn('nb-ihn',err); }catch(e){} }
})();

(function(){
  'use strict';
  try{
  var NS=window.__NB_IH__=window.__NB_IH__||{};
  if(NS.widthKeep) return;
  var Q=4, CH='(choose)';
  function S(){ try{ return typeof state!=='undefined'?state:null; }catch(e){ return null; } }
  function B(){ try{ return typeof BUILDER!=='undefined'?BUILDER:null; }catch(e){ return null; } }
  function q(mm){ return Math.round(Number(mm)*Q); }
  function onGrid(mm){ var v=Number(mm)*Q; return isFinite(v)&&Math.abs(v-Math.round(v))<1e-6; }
  function blank(){ try{ return typeof isPrecutBase==='function'&&!!isPrecutBase(); }catch(e){ return false; } }
  function merge(list){ var o=[]; (list||[]).forEach(function(s){ if(!s) return; var l=o[o.length-1]; if(l&&l.material===s.material) l.width=Math.round((l.width+s.width)*1000)/1000; else o.push({material:s.material,width:s.width}); }); return o; }
  function parse(strips,base,W){
    var x=0, items=[], st=merge(strips);
    for(var i=0;i<st.length;i++){ var s=st[i]; if(typeof s.width!=='number'||!(s.width>0)||!onGrid(s.width)||s.material===CH) return null;
      var u=q(s.width); if(s.material!==base) items.push({mat:s.material,w:u,x:x}); x+=u; }
    return x>W?null:{ W:W, base:base, items:items };
  }
  function gapsOf(L){ var g=[], p=0; L.items.forEach(function(i){ g.push(i.x-p); p=i.x+i.w; }); g.push(L.W-p); return g; }
  function fromGaps(L,g){ var p=0, it=L.items.map(function(i,k){ p+=g[k]; var o={mat:i.mat,w:i.w,x:p}; p+=i.w; return o; }); return { W:L.W, base:L.base, items:it }; }
  function modelOf(L){ return { W:L.W/Q, base:L.base, blank:false, err:null, inlays:L.items.map(function(it,k){ return {k:k,mat:it.mat,w:it.w/Q,x:it.x/Q}; }) }; }
  function val(list){ try{ return typeof validateProposedStrips==='function'?(validateProposedStrips(list.map(function(s){ return {material:s.material,width:s.width}; }))||null):'validator missing'; }catch(e){ return String(e&&e.message||e); } }

  function edgeIssue(C){
    var s=S(), b=B(), base=s&&s.baseMetal, eps=(b&&b.width_epsilon)||0.01; if(!base||!C||!C.length||blank()) return null;
    if(!C.some(function(x){ return x.material!==base; })) return null;
    var first=C[0], last=C[C.length-1];
    function edges(min){ return first.material===base&&first.width>=min-eps&&last.material===base&&last.width>=min-eps; }
    var hard=0; try{ hard=Number(HARD_EDGE_BASES[base])||0; }catch(e){}
    if(hard>0&&!edges(hard)&&!C.some(function(x,i){ return i>0&&i<C.length-1&&x.material===base&&x.width>=hard-eps; })) return 'hard';
    try{ if(HAMMERED_MIN_EDGE>0&&HAMMERED_FINISH&&s.finish===HAMMERED_FINISH&&!edges(HAMMERED_MIN_EDGE)) return 'hammer'; }catch(e){}
    var sl=s.sleeve||base, out=null;
    [first,last].forEach(function(x){ if(out) return; var d=DATA.m[x.material]; if(!d||!d.mi) return;
      var mok=false; try{ mok=d.g===b.groups.mokume_composite; }catch(e){}
      if(!isMetalGroup(x.material)&&!mok) return;
      var min=x.material===sl?(Number(d.mi.edge_same_sleeve)||0):(Number(d.mi.edge_diff_sleeve)||0); if(min>0&&x.width<min-eps) out='diff:'+x.material; });
    if(out) return out;
    try{ var p=metalEdgeProblem(C); if(p) return 'metal:'+p.side; }catch(e){}
    try{ var fMin=Number((FINISH_MIN_METAL||{})[s.finish])||0; if(fMin>0&&C.some(function(x){ return isMetalGroup(x.material)&&x.width<fMin-eps; })) return 'finish'; }catch(e){}
    return null;
  }
  function judge(L,oldErr,oldEdge){
    var core=NS.core; if(!core||typeof core.gate!=='function'||typeof core.forms!=='function') return null;
    try{ var Wb=NS.widths, Lb=Wb&&typeof Wb.bumpL==='function'?Wb.bumpL(L):null; if(Lb&&Array.isArray(Lb.items)) L=Lb; }catch(e0){}
    var m=modelOf(L), g=core.gate(m);
    if(!g||(!g.ok&&!(oldErr&&g.code==='rule'&&g.reason===oldErr))) return null;
    var fm=core.forms(m); if(!fm||!fm.C) return null;
    if(fm.C.filter(function(s){ return s.material!==L.base; }).length!==L.items.length) return null;
    var e=edgeIssue(fm.C); if(e&&e!==oldEdge) return null;
    var W=NS.widths; if(W&&typeof W.extra==='function'){ var x=null; try{ x=W.extra(fm.C); }catch(e2){ x=null; } if(x&&x!==oldErr) return null; }
    return fm.O.map(function(s){ return {material:s.material,width:s.width}; });
  }
  function scaled(L0,W2){
    var G=gapsOf(L0), F=G.reduce(function(a,b){ return a+b; },0), used=L0.W-F, F2=W2-used; if(F2<0) return null;
    var raw=F>0?G.map(function(g){ return g*F2/F; }):G.map(function(g,i){ return (i===0||i===G.length-1)?F2/2:0; });
    var g=raw.map(Math.floor), left=F2-g.reduce(function(a,b){ return a+b; },0);
    raw.map(function(r,i){ return {i:i,r:r-Math.floor(r)}; }).sort(function(a,b){ return b.r-a.r||b.i-a.i; }).forEach(function(o){ if(left>0){ g[o.i]++; left--; } });
    return { L:fromGaps({W:W2,base:L0.base,items:L0.items},g), g:g };
  }
  function search(Lr,gr,oldErr,oldEdge,cap){
    var n=gr.length, xr=Lr.items.map(function(i){ return i.x; });
    function cost(g){ var p=0, c=0; for(var k=0;k<Lr.items.length;k++){ p+=g[k]; c+=Math.abs(p-xr[k]); p+=Lr.items[k].w; } return c; }
    var heap=[], seen={}, tries=0;
    function push(g){ var key=g.join(','); if(seen[key]) return; seen[key]=1; var c=cost(g); heap.push({g:g,c:c}); var i=heap.length-1; while(i>0){ var p=(i-1)>>1; if(heap[p].c<=heap[i].c) break; var t=heap[p]; heap[p]=heap[i]; heap[i]=t; i=p; } }
    function pop(){ var top=heap[0], last=heap.pop(); if(heap.length){ heap[0]=last; var i=0; for(;;){ var l=2*i+1, r=l+1, m=i; if(l<heap.length&&heap[l].c<heap[m].c) m=l; if(r<heap.length&&heap[r].c<heap[m].c) m=r; if(m===i) break; var t=heap[m]; heap[m]=heap[i]; heap[i]=t; i=m; } } return top; }
    push(gr.slice());
    while(heap.length&&tries<cap){
      var cur=pop(); tries++;
      var out=judge(fromGaps(Lr,cur.g),oldErr,oldEdge); if(out) return out;
      for(var a=0;a<n;a++){ if(cur.g[a]<=0) continue; for(var b=0;b<n;b++){ if(a===b) continue; var g2=cur.g.slice(); g2[a]--; g2[b]++; push(g2); } }
    }
    return null;
  }
  function same(L,L2){ return !!L2&&Array.isArray(L2.items)&&L2.W===L.W&&L2.items.length===L.items.length&&L2.items.every(function(it,k){ return it.mat===L.items[k].mat&&it.w===L.items[k].w; }); }
  function refit(sn,W2,final){
    var L0=sn.L; if(!L0) return null;
    if(W2===L0.W) return sn.strips.map(function(s){ return {material:s.material,width:s.width}; });
    var sc=scaled(L0,W2); if(!sc) return null;
    var W=NS.widths, fits=null, out;
    if(W&&typeof W.feasible==='function'){ try{ var fz=W.feasible(sc.L,0); fits=fz&&Array.isArray(fz.set)?fz.set.indexOf(sc.L.items[0].w)>=0:null; }catch(e){ fits=null; } }
    out=search(sc.L,sc.g,sn.err,sn.edge,fits===false?(final?300:40):(final?1500:250));
    if(out){ if(fits===false&&!sn.err&&!sn.edge){ try{ console.warn('nb-ih-w mismatch','width-keep',JSON.stringify(sc.L)); }catch(e){} } return out; }
    if(fits!==false&&W&&typeof W.layout==='function'){
      try{ var L2=W.layout(sc.L,0,sc.L.items[0].w,{dir:1}); if(same(sc.L,L2)){ out=judge(L2,sn.err,sn.edge); if(out) return out; } }catch(e){}
    }
    return null;
  }

  function names(sn){ var o=[]; sn.L.items.forEach(function(i){ if(o.indexOf(i.mat)<0) o.push(i.mat); }); return o; }
  function sentence(sn,W){
    var n=names(sn), list=n.length>1?n.slice(0,-1).join(', ')+' and '+n[n.length-1]:n[0];
    return list+(n.length>1?' don’t':' doesn’t')+' fit in a '+W+'mm ring, so '+(n.length>1?'they were':'it was')+' removed.';
  }
  var pend=null;
  function toast(t){ try{ if(typeof showRuleToast==='function') showRuleToast(t); }catch(e){} }

  function widthTarget(t){
    if(!t||!t.closest) return null;
    var host=t.closest('#acc-body-width'); if(!host) return null;
    if(t.closest('.width-control')&&t.tagName==='INPUT') return t.type==='range'?'range':'box';
    var b=t.closest('button'); if(b&&host.contains(b)&&/\(\d+(?:\.\d+)?mm\)/.test(b.textContent||'')) return 'card';
    return null;
  }
  function snap(){
    var s=S(); if(!s||!s.baseMetal||!Array.isArray(s.strips)||!onGrid(s.ringWidth)) return null;
    var L=parse(s.strips,s.baseMetal,q(s.ringWidth)), inl=L&&L.items.length;
    if(!inl) return { L:null, inl:false };
    var fm=NS.core&&NS.core.forms?NS.core.forms(modelOf(L)):null;
    return { L:L, inl:true, strips:s.strips.map(function(x){ return {material:x.material,width:x.width}; }), base:s.baseMetal, profile:s.profile,
      wants:s.wantsInlays, sel:s.selectedStrip, err:fm?(val(fm.O)||val(fm.C)):null, edge:fm?edgeIssue(fm.C):null, flat:s.strips.some(function(x){ try{ return FLAT_ONLY_INLAYS.has(x.material); }catch(e){ return false; } }) };
  }
  var cur=null, drag=null;
  function capture(e){
    try{
      var k=widthTarget(e.target); if(!k||blank()) { cur=null; return; }
      if(k==='range'){ if(e.type==='click'){ cur=null; return; } if(!drag) drag=snap(); cur={ sn:drag, kind:k, type:e.type, done:false }; }
      else { drag=null; cur={ sn:snap(), kind:k, type:e.type, done:false }; }
      var c=cur; setTimeout(function(){ if(!c.done) after(c); },0);
    }catch(x){ cur=null; }
  }
  function bubble(e){ try{ var c=cur; if(c&&!c.done&&c.type===e.type) after(c); }catch(x){} }
  function after(c){
    c.done=true; if(cur===c) cur=null;
    var final=!(c.kind==='range'&&c.type==='input');
    if(c.kind==='range'&&c.type==='change'){ var keep=drag; drag=null; if(keep) c.sn=keep; }
    var sn=c.sn, s=S(); if(!sn||!sn.inl||!s) return;
    if(blank()||s.baseMetal!==sn.base||s.profile!==sn.profile||s.wantsInlays!==sn.wants) return;
    if(Array.isArray(s.strips)&&s.strips.length) return;
    if(!onGrid(s.ringWidth)) return;
    var W2=q(s.ringWidth), out=refit(sn,W2,final);
    if(out){
      s.strips=out; s.selectedStrip=W2===sn.L.W?sn.sel:-1;
      try{ if(typeof undoStack!=='undefined') undoStack.length=0; }catch(x){}
      pend=null; redraw(c,sn);
      return;
    }
    if(!final) return;
    var t=sentence(sn,s.ringWidth); pend=t; toast(t);
  }
  function redraw(c,sn){
    try{ if(c.kind==='card'&&sn.flat) window.__V2_ROUTER__.rerenderSection('width'); }catch(x){}
    try{ if(S()._openSection==='compose') window.__V2_ROUTER__.rerenderSection('compose'); }catch(x){}
    try{ renderRing(); }catch(x){}
    try{ updatePrice(); }catch(x){}
  }
  ['click','input','change'].forEach(function(t){ window.addEventListener(t,capture,true); window.addEventListener(t,bubble,false); });

  function show(){
    try{ var s=S(); if(!pend||!s||s._openSection!=='compose') return;
      if(Array.isArray(s.strips)&&s.strips.some(function(x){ return x&&x.material!==s.baseMetal; })){ pend=null; return; }
      var sc=NS.screen; if(!sc||typeof sc.on!=='function'||!sc.on()||typeof sc.say!=='function') return;
      var c=document.getElementById('controlsCol'); if(!c||!c.querySelector(':scope>.nb-ih-msg')) return;
      var t=pend; pend=null; sc.say(t);
    }catch(e){}
  }
  function watch(){ var c=document.getElementById('controlsCol'); if(!c){ setTimeout(watch,200); return; } try{ new MutationObserver(function(){ if(pend) setTimeout(show,0); }).observe(c,{childList:true}); }catch(e){} }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',watch):watch();

  NS.widthKeep={ refit:function(strips,W1,W2){ var s=S(), keepW=s.ringWidth; var L=parse(strips,s.baseMetal,q(W1)); if(!L) return null; s.ringWidth=W1; var fm=NS.core.forms(modelOf(L)), sn={L:L,strips:strips,err:val(fm.O)||val(fm.C),edge:edgeIssue(fm.C)}; s.ringWidth=keepW; return refit(sn,q(W2),true); }, judge:function(L){ return judge(L,null,null); }, pending:function(){ return pend; } };
  }catch(e){ try{ console.error('width keep:',e); }catch(x){} }
})();
(function(){
  'use strict';
  if(window.__NB_IA__) return;
  var NS=window.__NB_IH__=window.__NB_IH__||{}, CH='(choose)', U='http://www.w3.org/2000/svg';
  var KEYS=['title','intro','designs','add_own','plain','design_in','pick_title','change_title','search','popular','kinds','more_kinds','back_kinds','match_one','match_many','none',
    'width_title','another_material','thin','medium','wide','exact','put_in','is_in','moved','drag','wide_now','thinner','add_another','more','no_room','photo_aria'];
  var ST={ broken:false, more:false }, P=null, memo={ s:null, m:{} };
  function B(){ try{ return typeof BUILDER!=='undefined'?BUILDER:null; }catch(e){ return null; } }
  function S(){ try{ return typeof state!=='undefined'?state:null; }catch(e){ return null; } }
  function M(){ try{ return typeof DATA!=='undefined'&&DATA&&DATA.m||null; }catch(e){ return null; } }
  function C(){ return NS.core||null; }
  function N(){ return window.__NB5__; }
  function cfg(){ var b=B(), c=b&&b.inlay_flow; return c&&typeof c==='object'&&!Array.isArray(c)?c:null; }
  function X(k,v){ return N().T('inlay_flow',k,v); }
  function I(k,v){ return N().T('inlays',k,v); }
  function el(t,c,x){ return N().el(t,c,x); }
  function at(e,o){ return N().at(e,o); }
  function fm(x){ return N().f(x); }
  function mm(x){ return N().T('common','mm',{mm:fm(x)})||fm(x)+' mm'; }
  function arr(x){ return Array.isArray(x)?x:[]; }
  function on(){ if(ST.broken||!cfg()) return false; var b=B(), t=b.ui_texts&&b.ui_texts.inlay_flow; return !!t&&typeof t==='object'&&!!N()&&KEYS.every(function(k){ return typeof t[k]==='string'&&!!t[k].trim(); }); }
  function active(m){ var c=C(), p=NS.picker; return on()&&!!m&&!m.blank&&!!c&&typeof c.range==='function'&&!!p&&typeof p.refuse==='function'; }
  function broke(e){ if(window.console) console.error('add-inlay flow:',e); ST.broken=true; if(P) shut(); }
  function fail(e){ broke(e); try{ window.__V2_ROUTER__.rerenderSection('compose'); }catch(x){} }
  function safe(fn){ return function(e){ try{ return fn.call(this,e); }catch(x){ fail(x); } }; }

  function offered(){ var m=M()||{}, b=B(), s=S(), dis=arr(b.disabled_metal_inlays).concat(arr(b.disabled_materials)); return Object.keys(m).filter(function(n){ return n!==CH&&n!==s.baseMetal&&dis.indexOf(n)<0; }); }
  function label(g){ try{ return metalGroupLabel(g)||g; }catch(e){ return g; } }
  function rank(n){ var i=arr(cfg()&&cfg().first).indexOf(n); if(i>=0) return i; i=arr(B().popular_woods).indexOf(n); return i>=0?1e4+i:1e6; }
  function cmp(a,b){ return rank(a)-rank(b)||(a<b?-1:a>b?1:0); }
  function ofKind(g){ var m=M(); return offered().filter(function(n){ return m[n].g===g; }).sort(cmp); }
  function kinds(){
    var m=M(), have={}, out=[]; offered().forEach(function(n){ have[m[n].g]=1; });
    arr(cfg().groups).forEach(function(g){ if(!g||have[g.key]!==1) return; have[g.key]=2; out.push({key:g.key,name:typeof g.name==='string'&&g.name.trim()?g.name:label(g.key),picture:g.picture}); });
    return out.concat(Object.keys(have).filter(function(k){ return have[k]===1; }).map(function(k){ return {key:k,name:label(k)}; }).sort(function(a,b){ return a.name<b.name?-1:1; }));
  }
  try{ if(typeof getAllGroups==='function'&&!getAllGroups.__nbia){ var g0=getAllGroups;
    getAllGroups=function(){ var l=g0.apply(this,arguments); try{ if(on()){
      var W=B().groups.woods, o=[], add=function(g){ if(l.indexOf(g)>=0&&o.indexOf(g)<0) o.push(g); };
      arr(cfg().groups).forEach(function(g){ if(!g) return; if(g.key===W){ add('most popular '+W); add('other '+W); } else add(g.key); });
      l.forEach(add); return o; } }catch(e){} return l; };
    getAllGroups.__nbia=true; } }catch(e){}
  function cards(gr,name){
    if(!on()) return; var l=[].slice.call(gr.children).filter(function(c){ return c.classList.contains('mat-card'); }), t=l.map(function(c,i){ return {c:c,n:name(c)||'',i:i}; }), o=t.slice().sort(function(a,b){ return cmp(a.n,b.n)||a.i-b.i; });
    if(o.every(function(x,i){ return x===t[i]; })) return;
    var y=gr.scrollTop, e=l[l.length-1].nextSibling; o.forEach(function(x){ gr.insertBefore(x.c,e); }); gr.scrollTop=y;
    var s=gr.querySelector('.mat-card.selected'); if(s&&!y) gr.scrollTop=Math.max(0,s.offsetTop-gr.offsetTop-(gr.clientHeight-s.offsetHeight)/2);
  }

  function line(r,k,l){
    var m=C().model(), a=m&&m.inlays[k], z=r.model&&r.model.inlays[r.sel]; if(!a||!z||r.model.inlays.length!==m.inlays.length||a.mat!==z.mat) return l;
    if(Math.abs(a.w-z.w)>1e-6) return [X('wide_now',{width:fm(z.w)}),l].filter(Boolean).join(' · ');
    return l||(Math.abs(a.x-z.x)>1e-6?X('moved',{material:z.mat}):'');
  }
  function movedAside(m0,r){ var out=[], c=C(); r.model.inlays.forEach(function(it,j){ if(j===r.sel) return; var o=m0.inlays.filter(function(a){ return a.mat===it.mat&&Math.abs(a.w-it.w)<1e-6; }); if(!o.length) return;
      var b=o.reduce(function(x,y){ return Math.abs(y.x-it.x)<Math.abs(x.x-it.x)?y:x; }); if(Math.abs(b.x-it.x)>1e-6) out.push(c.text(it.x>b.x?'moved_right':'moved_left',{material:it.mat,mm:fm(Math.abs(it.x-b.x))})); }); return out.filter(Boolean).join(' '); }

  var ICON={ wide:'M8 7l-5 5 5 5M16 7l5 5-5 5M3 12h18', thin:'M4 7l5 5-5 5M20 7l-5 5 5 5M1 12h8M15 12h8', change:'M20 11a8 8 0 1 0-2.5 6.3M20 4v7h-7', off:'M5 5l14 14M19 5L5 19' };
  function icon(k){ var s=document.createElementNS(U,'svg'), p=document.createElementNS(U,'path'); at(s,{viewBox:'0 0 24 24','aria-hidden':'true','class':'nb-ia-ic'}); p.setAttribute('d',ICON[k]); s.append(p); return s; }
  function head(c,t,l){ return at(el('div',c,t),{role:'heading','aria-level':l||3}); }
  function fold(cls,t,open,put){ var d=el('details','nb-ia-more '+cls), i=el('div','nb-ia-in'); d.append(el('summary',null,t),i); d.open=!!open; d.addEventListener('toggle',safe(function(){ put(d.open,d); })); return {d:d,i:i}; }
  function screen(m,k,g,a){ return m.inlays.length?after(m,k,g,a):first(m,a); }
  function first(m,a){
    var r=el('div','nb-ih nb-ia nb-ia-first'), L=window.__V2_LAYOUTS__, l=L&&L.available?L.available():[], u=a.tools.querySelector('[data-nbih="undo"]');
    r.append(head('nb-ia-h1',X('title')),el('p','nb-ia-p',X('intro')));
    if(l.length){ var row=at(el('div','nb-ia-ds'),{role:'group','aria-label':X('designs')}); r.append(head('nb-ia-h2',X('designs'),4),row);
      l.forEach(function(d,i){ var b=a.btn('nb-ia-dc','d'+i,null,safe(function(){ design(L,d,a); })), bd=at(el('span','nb-ia-db'),{'aria-hidden':'true'});
        d.strips.forEach(function(s){ var x=el('i'); x.style.flex=s.width+' 1 0'; x.style.background=a.look(s.material); bd.append(x); }); b.append(bd,el('b',null,d.name)); row.append(b); }); }
    r.append(a.grey(a.btn('nb-ih-main nb-ia-main','add',X('add_own'),safe(function(){ a.pick(null); })),C().can.any()));
    var ls=el('div','nb-ia-ls'); ls.append(a.btn('nb-ia-link','plain',X('plain'),safe(plain))); if(u&&C().can.undo().ok){ u.classList.add('nb-ia-link'); ls.append(u); } r.append(ls);
    return { el:r };
  }
  function design(L,d,a){ if(!L.apply(d.index)) return; C().sel=0; a.say(X('design_in'),'','ok'); a.mark(); }
  function plain(){ var b=document.querySelector('#acc-panel-compose .nav-buttons .btn-next')||document.getElementById('nbStepNext'); if(b) b.click(); }
  function after(m,k,g,a){
    var c=C(), r=el('div','nb-ih nb-ia nb-ia-after'), q=function(x){ return a.panel.querySelector('[data-nbih="'+x+'"]'); }; r.append(el('p','nb-ia-drag',X('drag')));
    if(g>=0) r.append(a.panel);
    else{
      var it=m.inlays[k], w=el('div','nb-ia-who'), f=el('div','nb-ia-four'), nm=q('name'),
        b=function(key,ic,t,fn,can,aria){ var x=a.btn('nb-ia-act',key,null,safe(fn),aria); x.append(icon(ic),el('span',null,t)); f.append(can?a.grey(x,can):x); };
      if(nm){ nm.classList.add('nb-ia-name'); w.append(nm); } w.append(el('span','nb-ia-w',X('wide_now',{width:fm(it.w)}))); r.append(w);
      b('w+','wide',I('wider'),function(){ a.run(c.act.resize(k,1),k); },c.can.resize(k,1));
      b('w-','thin',X('thinner'),function(){ a.run(c.act.resize(k,-1),k); },c.can.resize(k,-1));
      b('cm','change',I('change_material'),function(){ a.pick(k); });
      b('rm','off',I('remove'),function(){ a.run(c.act.remove(k),k); });
      r.append(f,a.grey(a.btn('nb-ia-ghost','add',X('add_another'),safe(function(){ a.pick(null); })),c.can.any()));
    }
    var d=fold('nb-ia-mo',X('more'),ST.more,function(o){ ST.more=o; }), row=el('div','nb-ih-row'); at(d.d.firstChild,{'data-nbih':'more'});
    ['undo','center'].forEach(function(x){ var e=a.tools.querySelector('[data-nbih="'+x+'"]'); if(e) row.append(e); }); d.i.append(row);
    if(g<0){ [].forEach.call(a.panel.querySelectorAll('[data-nbih="w-"],[data-nbih="w+"]'),function(e){ e.remove(); }); [].slice.call(a.panel.querySelectorAll(':scope>.nb-ih-row')).forEach(function(e){ d.i.append(e); }); }
    r.append(d.d); return { el:r, fold:d.i };
  }

  function ov(){ return document.getElementById('addStripModal'); }
  function inn(){ return document.getElementById('addStripModalInner'); }
  function sig(){ var s=S(); return JSON.stringify([s.baseMetal,s.strips,s.ringWidth,s.profile,s.finish,s.sleeve,P&&P.kind,P&&P.k,P&&P.at]); }
  function room(n){
    var s=sig(); if(memo.s!==s) memo={ s:s, m:{} }; if(memo.m[n]) return memo.m[n];
    var why=P.kind==='change'&&n===P.cur?'':NS.picker.refuse(n,P.kind), r=null, o;
    if(why) o={ ok:false, why:why };
    else{ r=P.kind==='add'?C().range('add',n,P.at):C().range('change',P.k,n);
      o=r&&r.ok&&arr(r.feas).length?{ ok:true, r:r }:{ ok:false, why:r&&(r.code==='finish'||P.at!=null)&&NS.picker.one(r)||X('no_room',{material:n}) }; }
    return memo.m[n]=o;
  }
  function openAdd(fn,g){ return open({ kind:'add', k:-1, at:g!=null&&g>=0?g:null, done:fn }); }
  function openChange(k,fn){ var it=C().model().inlays[k]; return open({ kind:'change', k:k, at:null, cur:it.mat, curW:it.w, done:fn }); }
  function open(p){
    var o=ov(), m=inn(); if(!o||!m) return null;
    P=p; P.q=''; P.key=null; P.top={}; memo={ s:null, m:{} };
    o.classList.add('nb-ia-ov'); m.classList.add('nb-ia-sheet'); at(m,{role:'dialog','aria-modal':'true','aria-labelledby':'nbIaT'});
    pick(); o.classList.add('open');
    setTimeout(function(){ try{ var i=P&&matchMedia('(pointer:fine)').matches&&m.querySelector('.nb-ia-q'); if(i) i.focus({preventScroll:true}); }catch(e){} },0);
    return { ok:true, mode:'flow' };
  }
  function clean(){ P=null; var o=ov(), m=inn(); if(o) o.classList.remove('nb-ia-ov'); if(m){ m.classList.remove('nb-ia-sheet'); m.textContent=''; } }
  function shut(){ var o=ov(); clean(); if(o) o.classList.remove('open'); }
  function shell(t){ var m=inn(); m.textContent=''; var h=at(el('h3','nb-ia-st',t),{id:'nbIaT'}); m.append(h); return m; }
  function toast(t){ var m=inn(), e=m&&m.querySelector('.nb-ia-toast'); if(!m||!t) return; if(e) e.remove(); e=at(el('div','nb-ia-toast',nbN(t)),{role:'alert'}); m.append(e); clearTimeout(toast.t); toast.t=setTimeout(function(){ e.remove(); },4200); C().audit({ok:false,rule:t}); }

  function thumb(n){ var a=null; try{ a=MATERIAL_IMAGES[n]; }catch(e){} if(!a) try{ a=BASE_METAL_IMAGES[n]; }catch(e){} return a||''; }
  function late(){ try{ return Object.keys(MATERIAL_IMAGES).length<100; }catch(e){ return false; } }
  function small(){ var w=innerWidth; return (w<900?(w-46)/3:180)/1.12*(window.devicePixelRatio||1)<=360; }
  function pic(e,n,big){ e.textContent=''; var t=n&&thumb(n); e.classList.toggle('nb-ia-ph',!t); e.style.backgroundImage=t?'url(data:image/jpeg;base64,'+t+')':'';
    if(!t){ var c=el('i'); try{ c.style.background=getColor(n)||''; }catch(x){} e.append(c); if(n&&late()) e.setAttribute('data-nb-pic',(big?'1':'0')+n); return e; }
    e.removeAttribute('data-nb-pic'); if(big){ var i=el('img'); i.alt=''; i.loading='lazy'; i.decoding='async'; i.draggable=false; var f='/'+swatchSlug(n)+'.jpg', sm=small(); i.onerror=function(){ if(sm){ sm=false; i.src='swatches'+f; } else i.remove(); }; i.src='swatches'+(sm?'-sm':'')+f; e.append(i); }
    return e; }
  function refill(){ if(!P) return; var l=inn().querySelectorAll('[data-nb-pic]'); if(!l.length) return; if(!late()) return [].forEach.call(l,function(e){ var v=e.getAttribute('data-nb-pic'); e.removeAttribute('data-nb-pic'); pic(e,v.slice(1),v[0]==='1'); if(thumb(v.slice(1))) zoom(e.closest('.nb-ia-t'),v.slice(1)); }); if(P.n=(P.n||0)+1,P.n<60) setTimeout(safe(refill),300); }
  function kindPic(k){ var l; if(k.picture&&M()[k.picture]) return k.picture; l=ofKind(k.key); return l.filter(thumb)[0]||l[0]||''; }

  function zoom(w,n){ if(!w||w.querySelector('.nb-ia-z')) return; var z=at(el('button','nb-ia-z','⌕'),{type:'button','aria-label':X('photo_aria',{material:n})}); z.onclick=safe(function(e){ e.stopPropagation(); openSwatchZoom(n); }); w.append(z); }
  function onBadge(e,w){ var z=e.isTrusted&&w.querySelector('.nb-ia-z'), r; if(!z||!e.detail) return false; r=z.getBoundingClientRect(); return !!r.width&&Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)<=r.width/2; }
  function tiles(l){
    var g=el('div','nb-ia-g3'), staff=false; try{ staff=!!_staffMode&&typeof bindStaffPrice==='function'; }catch(e){}
    l.forEach(function(n){ var o=room(n), w=el('div','nb-ia-t'), b=at(el('button','nb-ia-tb'),{type:'button','data-m':n});
      b.append(pic(el('span','nb-ia-im'),n,true),el('span','nb-ia-nm'+(nbLong(n)?' nb-snw':''),nbN(n))); w.append(b); if(!o.ok){ w.classList.add('nb-ia-no'); b.setAttribute('aria-disabled','true'); }
      b.onclick=safe(function(e){ if(onBadge(e,w)) return openSwatchZoom(n); choose(n); });
      if(thumb(n)) zoom(w,n);
      if(staff&&o.ok) bindStaffPrice(w,'title','strip',n,o.r.lo,n+' @ '+fm(o.r.lo)+'mm: ');
      g.append(w); });
    return g;
  }
  function kindTiles(l){ var g=el('div','nb-ia-g2'); l.forEach(function(k){ var b=at(el('button','nb-ia-k'),{type:'button','data-k':k.key}); b.append(pic(el('span','nb-ia-im'),kindPic(k)),el('span','nb-ia-nm',k.name)); b.onclick=safe(function(){ P.top.all=list().scrollTop; P.key=k.key; P.q=''; pick(); }); g.append(b); }); return g; }
  function popular(){
    var want=arr(cfg().popular), have=offered(), ok=function(n,i,a){ return have.indexOf(n)>=0&&a.indexOf(n)===i&&room(n).ok; }, l=want.filter(ok), f=arr(cfg().first);
    for(var i=0;i<f.length&&l.length<want.length;i++) if(l.indexOf(f[i])<0&&ok(f[i],i,f)) l.push(f[i]);
    return l;
  }
  function find(q){
    var out=[], have=offered(), w=cfg().words||{}, ql=q.split(/\s+/), add=function(n){ if(have.indexOf(n)>=0&&out.indexOf(n)<0) out.push(n); };
    Object.keys(w).forEach(function(x){ if(x===q||(q.length>2&&x.indexOf(q)===0)||ql.indexOf(x)>=0) arr(w[x]).forEach(function(t){ t=String(t); if(t.indexOf('group:')===0) ofKind(t.slice(6)).forEach(add); else add(t); }); });
    if(!out.length) kinds().forEach(function(k){ if(k.name.toLowerCase().indexOf(q)>=0) ofKind(k.key).forEach(add); });
    have.filter(function(n){ return n.toLowerCase().indexOf(q)>=0 ||nbN(n).toLowerCase().indexOf(q)>=0 ; }).sort(cmp).forEach(add); var rk=nbRank(q); if(rk) out=out.map(function(n,i){ return [rk(n),i,n]; }).sort(function(a,b){ return a[0]-b[0]||a[1]-b[1]; }).map(function(x){ return x[2]; }); return out;
  }
  function list(){ return inn().querySelector('.nb-ia-b'); }
  function pick(){
    P.mat=null; var m=shell(X(P.kind==='change'?'change_title':'pick_title')), s=el('div','nb-ia-s'), i=at(el('input','nb-ia-q'),{type:'text',placeholder:X('search'),'aria-label':X('search'),autocomplete:'off',autocapitalize:'off',spellcheck:'false',enterkeyhint:'search'}),
      x=at(el('button','nb-ia-x','×'),{type:'button','aria-label':N().T('inlay_dialog','clear_search')||'×'}), b=el('div','nb-ia-b');
    i.value=P.q; i.oninput=safe(function(){ P.q=i.value; body(); }); i.onkeydown=function(e){ if(e.key==='Enter') i.blur(); };
    x.onclick=safe(function(){ i.value=P.q=''; body(); i.focus(); }); s.append(i,x); m.append(s,b); body(true);
    function body(back){
      var q=P.q.trim().toLowerCase(), K=kinds(), k=P.key!=null&&K.filter(function(y){ return y.key===P.key; })[0]; b.textContent=''; x.hidden=!P.q;
      var link=function(t,fn){ var z=at(el('button','nb-ia-bk',t),{type:'button'}); z.onclick=safe(fn); return z; };
      if(q.length>1){ var r=find(q); if(r.length) b.append(at(head('nb-ia-h2',r.length===1?X('match_one'):X('match_many',{count:String(r.length)}),4),{'aria-live':'polite'}),tiles(r)); else b.append(at(el('div','nb-ia-none',X('none')),{role:'status'}),kindTiles(K)); }
      else if(k) b.append(link(X('back_kinds'),function(){ P.key=null; pick(); }),head('nb-ia-h2',k.name,4),tiles(ofKind(k.key)));
      else{ var pop=popular(), nOpen=cfg().open>0?Math.floor(cfg().open):K.length;
        if(pop.length){ var pg=tiles(pop); pg.classList.add('nb-ia-pop'); b.append(head('nb-ia-h2',X('popular'),4),pg); } b.append(head('nb-ia-h2',X('kinds'),4),kindTiles(K.slice(0,nOpen)));
        if(K.length>nOpen){ var f=fold('nb-ia-mk',X('more_kinds'),P.more,function(o){ P.more=o; }); f.i.append(kindTiles(K.slice(nOpen))); b.append(f.d); }
        var p=el('p','nb-ia-cta',"Not seeing what you're looking for? "), u=''; try{ u=BUSINESS.contact_url; }catch(e){} if(u){ p.append(at(el('a',null,'Contact us'),{href:u,target:'_blank',rel:'noopener'}),' — we may be able to source it for you.'); b.append(p); } }
      b.scrollTop=back===true&&!q?(k?P.top[k.key]:P.top.all)||0:0; refill();
    }
  }
  function three(set,n){
    var m=M()[n]||{}, b=B(), sh=cfg().shares||{}, W=Number(S().ringWidth), metal=arr(b.metal_groups).indexOf(m.g)>=0||m.g===b.precious_group, s=arr(metal?sh.metal:sh.other), lo=set[0], hi, mid, t=function(k,w){ return {k:k,w:w}; },
      near=function(l,i){ var x=s[i]>0?s[i]*W:l[Math.floor((l.length-1)*(i+1)/2)]; return l.reduce(function(a,c){ return Math.abs(c-x)<Math.abs(a-x)-1e-9?c:a; }); };
    hi=near(set,1); if(!(hi>lo)) hi=set[set.length-1]; if(!(hi>lo)) return [t('medium',lo)];
    mid=set.filter(function(x){ return x>lo&&x<hi; }); return mid.length?[t('thin',lo),t('medium',near(mid,0)),t('wide',hi)]:[t('thin',lo),t('wide',hi)];
  }
  function choose(n){
    var o=room(n), l=list(); if(!o.ok) return toast(o.why);
    if(l) P.top[P.key!=null?P.key:'all']=l.scrollTop;
    P.mat=n; P.rg=o.r; var t=three(o.r.feas,n); P.w=P.kind==='change'?o.r.def:t[t.length===3?1:0].w; P.exact=false; wide(t);
  }
  function trial(){ var c=C(); if(P.kind==='add') return c.act.add(P.mat,P.at,P.w);
    if(P.mat===P.cur&&Math.abs(P.w-P.curW)<1e-6) return { ok:true, same:true, model:c.model(), sel:P.k }; return c.act.change(P.k,P.mat,P.w); }
  function wide(t){
    var n=P.mat, r=P.rg, set=r.feas, m=shell(X('width_title')), b=el('div','nb-ia-b nb-ia-wb'), c=C(), base=S().baseMetal, W=Number(S().ringWidth), look=N().look;
    var bk=at(el('button','nb-ia-bk',X('another_material')),{type:'button'}); bk.onclick=safe(pick);
    var pk=el('div','nb-ia-pk'), hold=el('div','nb-ia-hold'), g=el('div','nb-ia-g3 nb-ia-w3'); pk.append(pic(el('span','nb-ia-im'),n,true),el('b',null,nbN(n))); b.append(bk,pk,hold,g);
    t.forEach(function(x){ var y=at(el('button','nb-ia-w1'),{type:'button','data-w':x.w}), mi=at(el('span','nb-ia-mi'),{'aria-hidden':'true'});
      [[W-x.w,base],[2*x.w,n],[W-x.w,base]].forEach(function(z){ var i=el('i'); i.style.flex=z[0]+' 1 0'; i.style.background=look(z[1]); mi.append(i); });
      y.append(mi,el('span',null,X(x.k)),el('small',null,mm(x.w))); y.onclick=safe(function(){ set1(x.w,''); }); g.append(y); });
    var d=fold('nb-ia-ex',X('exact'),P.exact,function(o,e){ P.exact=o; if(o) e.scrollIntoView({block:'nearest'}); }), row=el('div','nb-ih-row'), sq=function(x,a,dir){ var z=at(el('button','nb-ia-sq',x),{type:'button','aria-label':a}); z.onclick=safe(function(){ var w=c.stepW(r,P.w,dir); if(w==null) set1(P.w,c.snapW(r,dir<0?r.lo/2:r.hi+1000,P.w).line); else set1(w,''); }); return z; },
      mi=sq('−',I('narrower'),-1), pl=sq('+',I('wider'),1), bx=at(el('input','nb-ia-v'),{type:'text',inputmode:'decimal','aria-label':I('width_aria'),autocomplete:'off'}),
      sl=at(el('input','nb-ia-r'),{type:'range',min:0,max:set.length-1,step:1,'aria-label':I('width_aria')}), en=at(el('div','nb-ia-en'),{'aria-hidden':'true'}), nt=at(el('p','nb-ia-nt'),{role:'status','aria-live':'polite'}), gap=c.gapsLine?c.gapsLine(r):'';
    sl.disabled=set.length<2; en.append(el('span',null,mm(set[0])),el('span',null,mm(set[set.length-1])));
    bx.onkeydown=function(e){ e.stopPropagation(); if(e.key==='Enter'){ e.preventDefault(); bx.blur(); } else if(e.key==='Escape') bx.value=fm(P.w); };
    bx.onchange=safe(function(){ var s=c.snapW(r,bx.value,P.w); set1(s.w,s.line||''); bx.value=fm(P.w); });
    sl.oninput=safe(function(){ set1(set[+sl.value],''); });
    row.append(mi,bx,pl,el('span','nb-ia-u','mm')); d.i.append(row,sl,en); if(gap) d.i.append(el('p','nb-ia-gap',gap)); d.i.append(nt); b.append(d.d);
    var ft=el('div','nb-ia-ft'), go=at(el('button','nb-ia-go',X('put_in')),{type:'button'}); go.onclick=safe(put); ft.append(go); m.append(b,ft);
    function set1(w,l){ P.w=w; nt.textContent=nbN(l||''); show(); }
    function show(){
      var q=trial(), old=hold.firstChild; if(!q.ok){ toast(NS.picker.one(q)); return; }
      if(old&&old.__nbih&&old.__nbih.ro) old.__nbih.ro.disconnect(); hold.textContent=''; hold.append(NS.screen.bar(q.model,q.sel));
      [].forEach.call(g.children,function(y){ y.setAttribute('aria-pressed',String(Math.abs(+y.getAttribute('data-w')-P.w)<1e-6)); });
      if(document.activeElement!==bx) bx.value=fm(P.w); var ix=set.reduce(function(a,x,j){ return Math.abs(x-P.w)<Math.abs(set[a]-P.w)?j:a; },0); sl.value=ix; sl.setAttribute('aria-valuetext',mm(P.w)); sl.style.setProperty('--p',(set.length>1?ix/(set.length-1)*100:0)+'%');
      [[mi,-1],[pl,1]].forEach(function(z){ if(c.stepW(r,P.w,z[1])==null) z[0].setAttribute('aria-disabled','true'); else z[0].removeAttribute('aria-disabled'); });
    }
    show(); b.scrollTop=0; refill();
  }
  function put(){
    var c=C(), m0=c.model(), q=trial(), fn=P.done, n=P.mat; if(!q.ok) return toast(NS.picker.one(q));
    if(q.same) return shut();
    q.line=[P.kind==='change'&&n===P.cur?X('wide_now',{width:fm(P.w)}):X('is_in',{material:n}),movedAside(m0,q)].filter(Boolean).join(' '); q.tone='ok';
    shut(); if(c.commit(q)&&typeof fn==='function') fn(q);
  }

  function start(){ var o=ov(); if(!o) return; new MutationObserver(function(){ if(P&&!o.classList.contains('open')) clean(); }).observe(o,{attributes:true,attributeFilter:['class']}); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
  window.__NB_IA__={ KEYS:KEYS.slice(), on:on, active:active, screen:screen, line:line, text:X, openAdd:openAdd, openChange:openChange, cards:cards, kinds:kinds, ofKind:ofKind, find:find, three:three, broke:broke, fail:fail, state:ST, sheet:function(){ return P?{kind:P.kind,k:P.k,at:P.at,mat:P.mat,w:P.w,key:P.key,q:P.q}:null; } };
})();
(function(){
  'use strict';
  var W=window, D=document;
  if(W.__NB_S7__&&W.__NB_S7__.state) return;
  var started=false, $=function(id){ return D.getElementById(id); };
  function B(){ try{ return (typeof BUILDER!=='undefined'&&BUILDER)?BUILDER:null; }catch(e){ return null; } }
  function ST(){ try{ return (typeof state!=='undefined'&&state)?state:null; }catch(e){ return null; } }
  function SV(){ try{ return (typeof SERVICES!=='undefined'&&SERVICES)?SERVICES:null; }catch(e){ return null; } }
  function BZ(){ try{ return (typeof BUSINESS!=='undefined'&&BUSINESS)?BUSINESS:null; }catch(e){ return null; } }
  function staff(){ try{ return typeof _staffMode!=='undefined'&&!!_staffMode; }catch(e){ return false; } }
  function rdOn(){ var c=D.body&&D.body.classList; return !!(c&&(c.contains('nb-pc')||c.contains('nb-easy'))); }
  function grp(){ var b=B(), u=b&&b.ui_texts, g=u&&u.summary_page; return (g&&typeof g==='object'&&!Array.isArray(g))?g:null; }
  function on(){ return !!(started&&rdOn()&&grp()); }
  function raw(k){ var b=B(), u=b&&b.ui_texts, v;
    if(k.indexOf('.')>0){ var p=k.split('.'); v=u&&u[p[0]]&&u[p[0]][p[1]]; } else { var g=grp(); v=g&&g[k]; }
    return (typeof v==='string'&&v.trim())?v:''; }
  function fill(t,m){ if(!t) return ''; var bad=false, out=t.replace(/\{([a-z_]+)\}/g,function(x,k){ var v=m&&m[k]; if(v==null||v===''){ bad=true; return ''; } return String(v); }); return bad?'':out; }
  function T7(k,m){ return fill(raw(k),m); }
  function andList(a){ a=a.filter(Boolean); if(a.length<2) return a[0]||''; var and=raw('common.and'); return and?a.slice(0,-1).join(', ')+' '+and+' '+a[a.length-1]:''; }
  function money(n){ return '$'+Math.round(Number(n)).toLocaleString('en-US'); }
  function cents(c){ return '$'+(Number(c)/100).toLocaleString('en-US',{ minimumFractionDigits:2, maximumFractionDigits:2 }); }
  function dateOf(sec){ try{ return new Date((Number(sec)-1)*1000).toLocaleDateString('en-US',{ month:'short', day:'numeric', timeZone:'America/Chicago' }); }catch(e){ return ''; } }
  function el(tag,cls,text){ var e=D.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
  function txt(e,t){ if(e&&e.textContent!==t) e.textContent=t; }
  function attr(e,k,v){ if(!e) return; if(v==null){ if(e.hasAttribute(k)) e.removeAttribute(k); } else if(e.getAttribute(k)!==String(v)) e.setAttribute(k,String(v)); }
  function cls(e,c,v){ if(e&&e.classList.contains(c)!==!!v) e.classList.toggle(c,!!v); }
  function hide(e,v){ if(e&&e.hidden!==!!v) e.hidden=!!v; }
  function vis(e){ return !!(e&&e.getClientRects().length); }
  function kid(h,c){ for(var i=0;i<h.children.length;i++){ if(h.children[i].classList.contains(c)) return h.children[i]; } return null; }
  function place(h,list){ var prev=null; list.forEach(function(n){ if(!n) return; var want=prev?prev.nextSibling:h.firstChild; if(n!==want) h.insertBefore(n,want); prev=n; }); }
  function sz(){ return W.__V2_SIZE__&&W.__V2_SIZE__.state; }
  function sbOn(){ try{ return !!(W.__V2_SB__&&W.__V2_SB__.active()); }catch(e){ return false; } }
  function sentNow(){ return !!(D.body&&D.body.classList.contains('nb-rd-sent')); }
  function today(y){ var d=new Date(); return (d.getFullYear()+(y||0))+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function calm(){ try{ return matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){ return true; } }
  function scrollTo(e,block){ try{ e.scrollIntoView({ block:block||'center', behavior:calm()?'auto':'smooth' }); }catch(x){} }

  var S={ sent:false, held:false, quoteId:'', sentEmail:'', sentSale:null, uploadFailed:false, busy:false, phase:'', armed:null, waitT:null,
    est:null, estSeq:0, stk:null, stN:'', q:null, qT:null, niAt:0, last:null, focusDone:false, touched:{}, pressed:false, ppTouched:false, upload:null, sig:'', mirror:'' };
  var X=W.__NB_S7__={ on:on, T7:T7, state:S, apply:function(){ schedule(); }, refreshEstimate:refreshEstimate, priceAgain:priceAgain, priceAgainQuiet:true, stonesMark:null,
    fields:{ fullName:'', needBy:'', subscribe:false, dealsNews:false, woodSamples:false, sizingProgram:true, alreadySubscribed:false },
    eng:null, host:null, sale:function(){ return null; }, engPrices:function(){ return null; },
    uploads:{ run:function(){ return Promise.resolve({ ids:[], failed:false }); } }, onSent:[], fmt:{ money:money, cents:cents, date:dateOf } };
  function sale(){ try{ var s=X.sale(); return (s&&Number(s.percent)>0)?s:null; }catch(e){ return null; } }
  function engNow(){ var e=X.eng; return (e&&typeof e==='object'&&(e.type==='text'||e.type==='image'))?e:null; }
  function engCents(e){ var c=e&&e.cents; return (typeof c==='number'&&isFinite(c)&&c>=0&&Math.round(c)===c)?c:null; }

  function refreshEstimate(){ try{ if(typeof clearEstimate==='function') clearEstimate(); }catch(e){} try{ if(sz()) sz().pending=true; }catch(e){} try{ if(typeof updatePrice==='function') updatePrice(); }catch(e){} schedule(); }

  function priceAgain(o){
      if(o&&o.quiet===true&&quietOk()){ clearTimeout(S.qT); S.qT=setTimeout(quietSend,ESTIMATE_DEBOUNCE_MS); return true; }
    clearTimeout(S.qT); S.qT=S.q=null;
    var ask=false, z=sz();
    try{ ask=!!SV()&&designReady(); }catch(e){}
    try{ _estimateSeq++; }catch(e){} S.estSeq++; S.est=null; X.stonesMark=null;
    if(z){ z.seq++; z.range=null; z.pending=ask; }
    try{ clearEstimate(); }catch(e){}
    try{ if(SV()) updatePrice(); }catch(e){}
    if(applying) schedule(); else apply();
    say();
    return ask; }
  function say(){ try{ D.dispatchEvent(new CustomEvent('nb-s7-change',{ detail:{ from:'369w', state:S, stones:X.stonesMark } })); }catch(e){} }
  function markOk(){ var m=X.stonesMark, t=Date.now(); if(m!=='not_in') return m==='in';
    if(D.querySelector('#acc-body-summary [data-jbj-st-notin]')){ S.niAt=0; return true; }
    if(!S.niAt){ S.niAt=t; setTimeout(schedule,1520); } return t-S.niAt<1500; }
  function notInText(){ var n=W.__JBJ_STONES_NET__, x=X.stonesMark==='not_in'&&n&&n.notInText; return typeof x==='string'?x.trim():''; }
  function stNow(){ var n=W.__JBJ_STONES_NET__; return n?JSON.stringify([n.st,!!n.lost],['layout','stone','cut','set','ct','bezel','n','pos','at','inlay','mid']):''; }
  function asking(){ var z=sz(); return _estimatePending||!!(z&&z.pending); }
  function quietOk(){ try{ return on()&&!staff()&&!sbOn()&&S.stk!=null&&S.stN===stNow()&&/^(in|not_in)$/.test(X.stonesMark)&&!!sz().range&&!asking()&&designReady()&&tokenReady()&&JSON.stringify(designPayload())===_lastEstimateKey; }catch(e){ return false; } }
  function quietSend(){
    S.qT=null; if(!quietOk()){ if(!asking()) priceAgain(); return; }
    var me=S.q={}, p; _estimateSeq++; S.estSeq++;
    try{ p=W.fetch(SV().estimate_url,{ method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(designPayload()), nbQuiet:me }); }catch(e){ S.q=null; return; }
    p.then(function(res){ return res.json().then(function(j){ if(S.q===me&&res.ok&&quietOk()&&!S.phase&&!sentNow()) quietTake(j); }); }).catch(function(){}).then(function(){ if(S.q===me) S.q=null; }); }
  function quietTake(j){
    var r=j&&j.ok&&/^(in|not_in)$/.test(j.stones)&&j.priceRange, rs=j&&j.priceRangeShown, s=ST(), z=sz(), u=j&&j.unknownSize, fin=Number.isFinite;
    if(!r||!fin(r.low)||!(r.from===true||fin(r.high))||!j.estimateToken||(PUBLIC_SHOW_PRICES&&!fin(j.total))) return;
    s.serverTotal=fin(j.total)?j.total:null; s.estimateToken=j.estimateToken; _estimateIssuedAt=Date.now();
    z.range={ low:r.low, high:r.from===true?null:r.high, from:r.from===true }; z.groupNeeded=!!(z.unknown&&u&&u.groupNeeded);
    S.est={ range:{ low:r.low, high:z.range.high }, shown:(rs&&fin(rs.low))?rs:null }; X.stonesMark=j.stones;
    try{ clearEstimateError(); refreshPriceDisplays(); }catch(e){}
    try{ W.__NB_SR__.paint(); }catch(e){}
    if(applying) schedule(); else apply();
    say(); }

  function shownObj(){ var o={}, s=sale(), e=engNow();
    if(s){ o.salePercent=Math.round(Number(s.percent)); if(s.name) o.saleName=String(s.name); if(Number(s.endsAtEpoch)>0) o.saleEndsAt=Math.round(Number(s.endsAtEpoch)); }
    if(e&&engCents(e)!=null){ o.engravingCents=engCents(e); if(e.label) o.engravingLabel=String(e.label).slice(0,80); }
    return Object.keys(o).length?o:null; }

  var N={};
  function make(){
    if(N.cols) return;
    N.strip=el('div','nb-s7-strip'); attr(N.strip,'data-nbs7','sale-strip');
    N.sub=el('p','nb-s7-sub');
    N.cols=el('div','nb-s7-cols'); N.L=el('div','nb-s7-colL'); N.R=el('div','nb-s7-colR'); N.cols.appendChild(N.L); N.cols.appendChild(N.R);
    N.hold=el('div','nb-s7-hold'); N.hold.hidden=true;
    N.dl=el('h3','nb-s7d-lbl'); N.rows=el('div','nb-s7d'); attr(N.rows,'data-nbs7','design');
    N.hero=el('section','nb-rd-hero nb-s7r'); attr(N.hero,'data-nbs7','range');
    N.name=el('div','nb-rd-name'); N.name.appendChild(el('b')); N.name.appendChild(el('span'));
    N.price=el('div','nb-rd-price'); attr(N.price,'aria-live','polite');
    N.rr=el('div','nb-s7r-r'); N.rk=el('span','nb-s7r-k'); N.rv=el('span','nb-s7r-v'); N.was=el('s','nb-s7r-was'); N.rr.appendChild(N.rk); N.rr.appendChild(N.rv); N.rr.appendChild(N.was);
    N.spin=el('span','nb-rd-spin'); attr(N.spin,'aria-hidden','true');
    N.pill=el('div','nb-s7r-pill'); attr(N.pill,'data-nbs7','sale-pill');
    N.keep=el('p','nb-s7r-keep'); N.engl=el('p','nb-s7r-eng'); N.valid=el('p','nb-s7r-valid');
    N.pn=el('div','nb-pn-live'); attr(N.pn,'role','status'); attr(N.pn,'aria-live','polite');
    N.trust=el('div','nb-rd-trust');
    [N.name,N.price,N.pill,N.keep,N.engl,N.pn,N.trust,N.valid].forEach(function(n){ N.hero.appendChild(n); });
    N.eng=el('div','nb-s7e-slot'); attr(N.eng,'data-nbs7','eng');
    N.size=el('section','nb-s7z'); N.sizeH=el('h3','nb-s7z-h'); N.size.appendChild(N.sizeH);
    var zl=el('label','nb-s7z-tick'); N.sizeBox=el('input'); N.sizeBox.type='checkbox'; N.sizeBox.id='nbS7Sizing'; N.sizeBox.checked=true;
    var zs=el('span'); N.sizeT=el('span','nb-s7z-t'); N.sizeHelp=el('small','nb-s7z-help'); zs.appendChild(N.sizeT); zs.appendChild(N.sizeHelp); zl.appendChild(N.sizeBox); zl.appendChild(zs); N.size.appendChild(zl);
    N.sizeBox.addEventListener('change',function(){ X.fields.sizingProgram=!!N.sizeBox.checked; schedule(); });
    N.fhead=null;
    N.full=row('nbS7Full','text'); N.fullIn=N.full.inp; attr(N.fullIn,'autocomplete','name'); attr(N.fullIn,'enterkeyhint','next'); attr(N.fullIn,'autocapitalize','words');
      N.nameErr=el('div','nb-s7f-err'); attr(N.nameErr,'role','alert'); N.nameErr.hidden=true; N.nameErr.id='nbS7FullErr'; N.full.appendChild(N.nameErr); attr(N.fullIn,'aria-describedby','nbS7FullErr');
    N.typo=el('button','nb-s7f-typo'); N.typo.type='button'; N.typo.hidden=true;
    N.mailErr=el('div','nb-s7f-err'); attr(N.mailErr,'role','alert'); N.mailErr.hidden=true;
    N.pp=row('nbS7Pp','select'); N.ppIn=N.pp.inp;
    N.need=row('nbS7Need','date'); N.needIn=N.need.inp; N.needHelp=el('div','nb-s7f-help'); N.needErr=el('div','nb-s7f-err'); attr(N.needErr,'role','alert'); N.needErr.hidden=true;
    N.need.appendChild(N.needHelp); N.need.appendChild(N.needErr); attr(N.needIn,'aria-describedby','nbS7NeedHelp'); N.needHelp.id='nbS7NeedHelp';
    N.signup=el('div','nb-s7f-signup'); attr(N.signup,'data-nbs7','signup');
    N.wood=el('label','nb-s7f-tick'); N.woodBox=el('input'); N.woodBox.type='checkbox'; N.woodBox.id='nbS7Wood'; N.woodT=el('span'); N.wood.appendChild(N.woodBox); N.wood.appendChild(N.woodT);
    N.woodBox.addEventListener('change',function(){ X.fields.woodSamples=!!N.woodBox.checked; });
    N.send=el('button','nb-s7f-send'); N.send.type='button'; N.send.id='nbS7Send'; N.sendT=el('span','nb-s7f-st'); N.send.appendChild(N.sendT);
    N.send.addEventListener('click',function(){ press('form'); });
    N.kbox=el('div','nb-s7k'); attr(N.kbox,'role','group'); N.k=el('div','nb-s7k-t'); attr(N.k,'aria-live','assertive'); N.kbox.appendChild(N.k); N.kbox.hidden=true;
    N.stat=el('div','nb-s7f-status'); attr(N.stat,'aria-live','polite'); N.stat.hidden=true;
    N.next=el('section','nb-s7n'); N.nextH=el('h3','nb-s7n-h'); N.next.appendChild(N.nextH); N.nextOl=el('ol','nb-s7n-ol'); N.next.appendChild(N.nextOl);
    N.rev=el('div','nb-s7-slot'); attr(N.rev,'data-nbs7','reviews');
    N.q=el('div','nb-s7-slot'); attr(N.q,'data-nbs7','questions');
    N.shareRow=el('div','nb-s7-share'); N.share=el('button','nb-s7-btn'); N.share.type='button'; N.shareRow.appendChild(N.share);
    N.share.addEventListener('click',shareClick);
    N.x=el('div','nb-s7x'); attr(N.x,'data-nbs7','sent'); N.xCheck=el('div','nb-rd-check'); attr(N.xCheck,'aria-hidden','true'); N.xH=el('h2','nb-s7x-h'); N.xH.tabIndex=-1;
    N.xLive=el('div','nb-s7x-live'); attr(N.xLive,'role','status'); attr(N.xLive,'aria-live','polite');
    N.xRef=el('p','nb-s7x-p'); N.xHeld=el('p','nb-s7x-p'); N.xSale=el('p','nb-s7x-p'); N.xUp=el('p','nb-s7x-p nb-s7x-warn');
    N.xLive.appendChild(N.xH); N.xLive.appendChild(N.xRef); N.xLive.appendChild(N.xHeld); N.xLive.appendChild(N.xSale); N.xLive.appendChild(N.xUp);
    N.xOl=el('ol','nb-s7n-ol'); N.xBtns=el('div','nb-s7x-btns'); N.xShare=el('button','nb-s7-btn'); N.xShare.type='button'; N.xAgain=el('button','nb-s7-btn'); N.xAgain.type='button';
    N.xShare.addEventListener('click',shareClick); N.xAgain.addEventListener('click',againNow);
    N.xBtns.appendChild(N.xShare); N.xBtns.appendChild(N.xAgain);
    N.xQ=el('div','nb-s7-slot'); attr(N.xQ,'data-nbs7','questions');
    [N.xCheck,N.xLive,N.xOl,N.xBtns,N.xQ].forEach(function(n){ N.x.appendChild(n); });
    wireForm();
  }
  function moreOn(){ return !!(T7('more_title')&&T7('more_hint')); }
  function makeMore(){
    if(N.more) return;
    N.more=el('details','nb-s7m-fold'); attr(N.more,'data-nbs7','more'); var sm=el('summary','nb-s7m-sum'), w=el('span','nb-s7m-tx'); N.moreT=el('span','nb-s7m-t'); N.moreH=el('small','nb-s7m-h');
    w.appendChild(N.moreT); w.appendChild(N.moreH); sm.appendChild(w); N.more.appendChild(sm); N.moreIn=el('div','nb-s7m-in'); N.more.appendChild(N.moreIn);
    N.jump=el('button','nb-s7m-edit'); N.jump.type='button';
    N.jump.addEventListener('click',function(){ var f=N.rows.querySelector('.nb-s7d-edit'); scrollTo(N.rows); if(f) try{ f.focus({ preventScroll:true }); }catch(e){} }); }
  function typing(){ var a=D.activeElement, h=$('acc-body-summary'); return !!(a&&h&&h.contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=='checkbox'); }
  function oneCol(){ if(S.one==null||(vis(N.cols)&&!typing())){ var g=''; try{ g=getComputedStyle(N.cols).gridTemplateColumns; }catch(e){} S.one=String(g).trim().split(/\s+/).length<2; } return S.one; }
  function paintMore(opt,mto,sent){
    txt(N.moreT,T7('more_title')); txt(N.moreH,T7('more_hint'));
    if(opt){ cls(opt,'nb-s7m-note',true); if(!opt.open) opt.open=true; var ta=opt.querySelector('textarea'), lb=ta&&ta.closest('.form-row'); lb=lb&&lb.querySelector('label');
      if(lb){ if(!ta.id) ta.id='nbS7Note'; if(lb.htmlFor!==ta.id) lb.htmlFor=ta.id; txt(lb,T7('note_fold')||lb.textContent); } }
    place(N.moreIn,[N.eng,N.pp,N.need,N.wood,opt]);
    var s=ST()||{}, f=!sent&&!!((!mto&&(engNow()||s.engraving))||(!mto&&N.eng.querySelector('.nb-s7e-warn'))||s.budget||String(s.notes||'').trim()||N.needIn.value||(!N.wood.hidden&&N.woodBox.checked));
    if(f&&!S.moreFilled&&!N.more.open) N.more.open=true; S.moreFilled=f;
    cls(N.more,'nb-s7-off',sent); }
  function row(id,type){ var r=el('div','form-row nb-s7f-row'), lb=el('label'); lb.htmlFor=id; var i;
    if(type==='select'){ i=el('select'); } else { i=el('input'); i.type=type; }
    i.id=id; r.appendChild(lb); r.appendChild(i); r.lab=lb; r.inp=i; return r; }

  function nameParts(v){ var t=String(v||'').replace(/\s+/g,' ').trim(), i=t.indexOf(' '); return i<0?{ first:t, last:'' }:{ first:t.slice(0,i), last:t.slice(i+1) }; }
  function nameMax(){ var b=B(), m=b&&b.limits&&b.limits.name_max_length; return (typeof m==='number'&&m>0)?m:null; }
  function okName(v){ var t=String(v||'').replace(/\s+/g,' ').trim(), p=nameParts(t), mx=nameMax();
    if(!t||t.length>161||/[<>\u0000-\u001f]/.test(t)) return false;     if(mx&&(p.first.length>mx||p.last.length>mx)) return false; return true; }
  function okMail(v){ var t=String(v||'').trim(), n=0, x=0, m, l, z; try{ n=DATA.quote_config.email_tld_min_length; }catch(e){} try{ x=Number(BUILDER.limits.email_max_length); }catch(e){}
    var at=t.lastIndexOf('@'), dm=at>0?t.slice(at+1):''; if(/[^\x00-\x7f]/.test(dm)&&!/[\s\/\\:?#@\[\]%<>"'`^{}|]/.test(dm)){ try{ var hn=new URL('http://'+dm).hostname; if(hn&&!/[^\x00-\x7f]/.test(hn)) t=t.slice(0,at)+'@'+hn; }catch(e){} }
    if(!n||!t||t.length>254||(x>0&&t.length>x)||(S.mailNo&&S.mailNo===String(v||'').trim())) return false;
    m=t.match(/^([^@\s<>"(),;:\\\[\]\u0000-\u001f\u007f-\u009f]{1,64})@([A-Za-z0-9.-]{1,253})$/); if(!m) return false;
    l=m[2].split('.'); if(l.length<2||l.some(function(p){ return !p||p.length>63||p.charAt(0)==='-'||p.charAt(p.length-1)==='-'; })) return false;
    z=l[l.length-1]; return /^(?:[A-Za-z]{2,}|xn--[A-Za-z0-9-]{2,})$/.test(z)&&z.length>=n; }
  function okDate(v){ if(!v) return true; if(!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false; var d=new Date(v+'T12:00:00'); if(isNaN(d)) return false; return v>=today()&&v<=today(3); }
  function mailIn(){ return $('quoteEmail'); }
  function pushName(){ var p=nameParts(N.fullIn.value), f=$('quoteFirstName'), l=$('quoteLastName'), s=ST();
    X.fields.fullName=String(N.fullIn.value||'').replace(/\s+/g,' ').trim();
    [[f,p.first],[l,p.last]].forEach(function(x){ var i=x[0]; if(i&&i.value!==x[1]){ i.value=x[1]; try{ i.dispatchEvent(new Event('input',{ bubbles:true })); }catch(e){} } });
    if(s){ s.firstName=p.first; s.lastName=p.last; } }
  var DOMAINS=['gmail.com','yahoo.com','hotmail.com','outlook.com','icloud.com','aol.com','comcast.net','msn.com','live.com'];
  function dist(a,b){ var m=a.length, n=b.length, d=[], i, j; if(Math.abs(m-n)>2) return 9; for(i=0;i<=m;i++){ d[i]=[i]; } for(j=0;j<=n;j++) d[0][j]=j;
    for(i=1;i<=m;i++) for(j=1;j<=n;j++){ var c=a[i-1]===b[j-1]?0:1; d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c); if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1); }
    return d[m][n]; }
  var REAL=' me.com mac.com mail.com email.com ymail.com aim.com love.com gmx.com gmx.net gmx.de gmx.us pm.me proton.me protonmail.com att.net sbcglobal.net verizon.net cox.net charter.net bellsouth.net earthlink.net rocketmail.com live.ca yahoo.ca hotmail.ca outlook.ca hotmail.co.uk yahoo.co.uk googlemail.com duck.com hey.com fastmail.com fastmail.fm zoho.com shaw.ca rogers.com telus.net bell.net sympatico.ca videotron.ca juno.com netzero.net optonline.net frontier.com windstream.net centurylink.net q.com roadrunner.com rr.com tutanota.com tuta.com hushmail.com inbox.com comcast.com ';
  function slip(a,b){ return a===b?0:dist(a,b); }
  function typoFor(v){ var m=String(v||'').trim().toLowerCase().match(/^([^\s@]+)@([^\s@]+)$/); if(!m) return ''; var dom=m[2].replace(/,/g,'.').replace(/\.{2,}/g,'.').replace(/\.$/,''), best='', bd=3;
    if(REAL.indexOf(' '+dom+' ')>=0) return '';
    var p=dom.split('.'); if(p.length>2) return '';
    DOMAINS.forEach(function(x){ var q=x.split('.'), k=9; if(dom.charAt(0)!==x.charAt(0)) return;
      if(p.length===1){ if(q[0].length>4&&dom===q[0]+q[1]) k=1; }
      else { var a=slip(p[0],q[0]), b=slip(p[1],q[1]); if(b<=1&&(a===0||(a===1&&q[0].length>4))) k=a+b; }
      if(k<bd){ bd=k; best=x; } });
    return best&&best!==m[2]?String(v).trim().split('@')[0]+'@'+best:''; }
  function paintTypo(){ var m=mailIn(), s=m?typoFor(m.value):''; N.typo.dataset.v=s; txt(N.typo,s?T7('typo',{ email:s }):''); hide(N.typo,!N.typo.textContent); }
  function mark(r,state){ cls(r,'nb-s7f-ok',state==='ok'); cls(r,'nb-s7f-bad',state==='bad'); var i=r&&r.querySelector('input,select'); if(i) attr(i,'aria-invalid',state==='bad'?'true':null); }
  var NAME_TEXT='Please type your name.';
  function judge(which,leave){
    var r, v, ok, empty;
    if(which==='name'){ r=N.full; v=N.fullIn.value; ok=okName(v); empty=!String(v).trim(); }
    else if(which==='mail'){ var m=mailIn(); r=m&&m.closest('.form-row'); v=m?m.value:''; ok=okMail(v); empty=!String(v).trim(); }
    else { r=N.need; v=N.needIn.value; ok=okDate(v); empty=!v; }
    if(!r) return ok;
    var bad=!ok&&(leave||r.classList.contains('nb-s7f-bad'))&&(!empty||S.touched[which]||S.pressed);
    mark(r,ok&&!empty?'ok':(bad?'bad':''));
    if(which==='name'){ txt(N.nameErr,bad?NAME_TEXT:''); hide(N.nameErr,!bad); }
    if(which==='mail'){ txt(N.mailErr,bad?T7('email_bad'):''); hide(N.mailErr,!N.mailErr.textContent); }
    if(which==='date'){ txt(N.needErr,bad?T7('need_bad'):''); hide(N.needErr,!N.needErr.textContent); }
    return ok; }
  function wireForm(){
    N.fullIn.addEventListener('input',function(){ pushName(); judge('name',false); if(S.pressed) needLine(false); });
    N.fullIn.addEventListener('blur',function(){ if(String(N.fullIn.value).trim()) S.touched.name=true; judge('name',true); });
    N.fullIn.addEventListener('keydown',function(ev){ if(ev.key==='Enter'&&!ev.isComposing){ ev.preventDefault(); var m=mailIn(); if(m) m.focus(); } });
    N.needIn.addEventListener('input',function(){ X.fields.needBy=N.needIn.value||''; judge('date',false); if(S.pressed) needLine(false); });
    N.needIn.addEventListener('change',function(){ X.fields.needBy=N.needIn.value||''; judge('date',true); });
    N.needIn.addEventListener('blur',function(){ judge('date',true); });
    N.ppIn.addEventListener('change',function(){ S.ppTouched=true; var v=N.ppIn.value, r=[].find.call(D.querySelectorAll('input[name=quotePricePoint]'),function(x){ return x.value===v; }); if(r&&!r.checked) r.click(); });
    N.typo.addEventListener('click',function(){ var m=mailIn(), v=N.typo.dataset.v; if(!m||!v) return; m.value=v; try{ m.dispatchEvent(new Event('input',{ bubbles:true })); }catch(e){} paintTypo(); judge('mail',true); try{ m.focus(); }catch(e){} });
    D.addEventListener('input',function(ev){ if(on()&&ev.target&&ev.target.id==='quoteEmail'){ judge('mail',false); paintTypo(); if(S.pressed) needLine(false); } },true);
    D.addEventListener('blur',function(ev){ if(on()&&ev.target&&ev.target.id==='quoteEmail'){ if(String(ev.target.value).trim()) S.touched.mail=true; judge('mail',true); paintTypo(); } },true);
  }

  function rangeNow(box,rs){
    var z=sz()||{}, r=z.range, e=S.est, shown=null, staffLine=!!z.basis;
    var note=rs?notInText():''; if(S.stk!=null&&!(tokenReady()&&(rs?X.stonesMark==='in'||!!note:markOk()))) r=null;
    if(r&&e&&e.range&&e.range.low===r.low&&(e.range.high==null?r.high==null:e.range.high===r.high)) shown=e.shown;
    var rv368=box&&box.querySelector('.nb-range-v'), pre=rv368?String(rv368.textContent||'').replace(/\$.*$/,''):'';
    var lo=shown?shown.low:(r&&r.low), hi=shown?(shown.from?null:shown.high):(r&&r.high), from=shown?!!shown.from:!!(r&&r.from);
    var vtxt=(r&&!staffLine&&lo!=null)?(from?(pre||'')+money(lo):money(lo)+' – '+money(hi)):'';
    if(from&&!pre) vtxt='';
    var wasT='';
    if(shown&&vtxt&&Number(shown.salePercent)>0&&shown.regularLow!=null){ wasT=(from||shown.regularHigh==null)?money(shown.regularLow):money(shown.regularLow)+' – '+money(shown.regularHigh); if(wasT===vtxt) wasT=''; }
    return { label:T7('range_label'), text:vtxt, was:wasT, aria:wasT?T7('range_was_aria',{ price:wasT })||null:null, shown:shown, staffLine:staffLine, note:note }; }
  X.rangeNow=function(){ var h=$('acc-body-summary'); return rangeNow(h&&h.querySelector('.nb-range'),true); };
  function paintRange(h){
    var s=ST(), z=sz()||{}, card=h.querySelector('.nb-sb-card'), name='', sub='';
    if(card&&sbOn()){ var t=card.querySelector('.nb-sb-title'); name=t?String(t.textContent||'').trim():''; }
    else if(s){ name=T7('summary.hero_name',{ metal:nbN(s.baseMetal), width:s.ringWidth!=null?String(s.ringWidth):'', profile:s.profile });
      var inl=[]; (s.strips||[]).forEach(function(x){ var m=x&&x.material; if(m&&m!==s.baseMetal&&m!=='(choose)'&&inl.indexOf(m)<0) inl.push(m); });
      sub=inl.length?T7('summary.hero_with',{ inlays:nbN(andList(inl)) }):''; }
    txt(N.name.firstChild,name); txt(N.name.lastChild,sub); hide(N.name.lastChild,!sub); hide(N.name,!name);
    var sec=null, tot=h.querySelector('.summary-total'); if(tot) sec=tot.closest('.summary-section');
    if(sec&&sec.parentNode!==N.price) N.price.insertBefore(sec,N.price.firstChild);
    var box=h.querySelector('.nb-range'); if(box&&box.parentNode!==N.price) N.price.insertBefore(box,N.rr.parentNode===N.price?N.rr:null);
    if(N.rr.parentNode!==N.price) N.price.appendChild(N.rr);
    if(N.spin.parentNode!==N.rr) N.rr.insertBefore(N.spin,N.rv);
    var q=rangeNow(box), shown=q.shown, staffLine=q.staffLine, vtxt=q.text, wasT=q.was;
    txt(N.rk,q.label); txt(N.rv,vtxt); txt(N.was,wasT); hide(N.was,!wasT); attr(N.was,'aria-label',q.aria);
    var busy=!!(z.pending&&!vtxt&&!(z.groupNeeded&&z.group==null)); try{ busy=busy||!!(_estimatePending&&!vtxt&&!staffLine&&!(z.groupNeeded&&z.group==null)); }catch(x){}
    if(staffLine) busy=false;
    hide(N.spin,!busy); attr(N.price,'aria-busy',busy?'true':'false'); hide(N.rr,!vtxt&&!busy); cls(N.rr,'nb-s7r-wait',busy&&!vtxt);
    var sl=sale(), sent=sentNow();
    cls(N.pill,'nb-s7-off',!sl||sent);
    var kp=(sl&&!sent&&sl.showEnd===true&&typeof sl.endText==='string')?T7('sale_keep',{ date:sl.endText }):''; txt(N.keep,kp); hide(N.keep,!kp);
    var ec=shown&&Number(shown.engravingCents)>0?T7('eng_included',{ price:cents(shown.engravingCents) }):''; txt(N.engl,ec); hide(N.engl,!ec||!vtxt);
    var pt=''; if(!(card&&sbOn())&&s){ var b=B(), pn=b&&b.profile_notices&&Object.prototype.hasOwnProperty.call(b.profile_notices,s.profile)?b.profile_notices[s.profile]:null; pt=(pn&&typeof pn.customer==='string'&&pn.customer.trim())?pn.customer:''; }
    var pc=N.pn.firstChild; if(!pt){ if(pc) N.pn.textContent=''; } else if(!pc||pc.textContent!==pt){ N.pn.textContent=''; N.pn.appendChild(el('p','nb-pn',pt)); }
    var chips=[T7('summary.trust_pay'),z.unknown?'':T7('summary.trust_price',dm())].filter(Boolean);
    if(N.trust.getAttribute('data-t')!==chips.join('|')){ N.trust.setAttribute('data-t',chips.join('|')); N.trust.textContent=''; chips.forEach(function(c){ N.trust.appendChild(el('span','',c)); }); }
    hide(N.trust,!chips.length);
    var vd=T7('valid_days'); txt(N.valid,vd); hide(N.valid,!vd);
  }
  function dm(m){ var bz=BZ(), d=bz?Number(bz.quote_turnaround_business_days):NaN; m=m||{}; if(isFinite(d)&&d>0){ m.days=d; m.day_word=raw(d===1?'common.day_one':'common.day_many'); } return m; }

  function engRows(h){ var out={}, sec=null; h.querySelectorAll('.summary-section').forEach(function(x){ var t=x.querySelector('h4'); if(t&&String(t.textContent||'').trim().indexOf('Configuration')===0) sec=x; });
    if(sec) sec.querySelectorAll('.summary-row').forEach(function(r){ var l=r.querySelector('.label'), v=r.querySelector('.value'); if(l&&v) out[String(l.textContent||'').trim()]=String(v.textContent||'').trim(); });
    var inl=[], base=out['Base Metal'];
    h.querySelectorAll('.summary-section').forEach(function(x){ var t=x.querySelector('h4'); if(!t||String(t.textContent||'').trim().indexOf('Band Composition')!==0) return;
      x.querySelectorAll('.summary-row').forEach(function(r){ var l=r.querySelector('.label'), v=r.querySelector('.value'), m=l&&/^Strip\s+\d+:\s*(.+)$/.exec(String(l.textContent||'').trim()); if(m&&m[1]!==base) inl.push(m[1]+' '+String(v?v.textContent:'').trim()); }); });
    out._inl=inl; return out; }
  function paintRows(h){
    var s=ST(), r=engRows(h), z=sz()||{}, sent=sentNow(), wv=(r['Ring Width']||'').replace(/\s*mm$/,'');
    var list=[
      ['metal','row_metal',r['Base Metal']||''],
      ['width','row_width',(wv&&r['Profile'])?T7('row_width_value',{ width:wv, profile:r['Profile'] }):''],
      ['compose','row_inlays',r._inl.length?r._inl.join(', '):T7('row_inlays_none')],
      ['finish','row_finish',r['Finish']||''],
      ['sleeve','row_sleeve',r['Sleeve']||T7('row_none')],
      ['size','row_size',r['Ring Size']||T7('row_size_none')]
    ];
    var sig=JSON.stringify(list)+'|'+sent+'|'+raw('edit')+'|'+!!z.unknown+'|'+(s&&s.ringSize==null);
    if(N.rows.getAttribute('data-sig')===sig) return;
    N.rows.setAttribute('data-sig',sig); N.rows.textContent='';
    list.forEach(function(x){ var k=T7(x[1]); if(!k||!x[2]) return;
      var rw=el('div','nb-s7d-row'), w=el('div','nb-s7d-tx'); w.appendChild(el('span','nb-s7d-k',k)); var v=el('span','nb-s7d-v',x[2]||'');
      if(x[0]==='size'&&(z.unknown||(s&&s.ringSize==null))) v.classList.add('nb-s7d-unk');
      w.appendChild(v); rw.appendChild(w);
      var et=T7('edit'); if(et&&!sent){ var b=el('button','nb-s7d-edit nb-edit',et); b.type='button'; b.setAttribute('data-nb-edit',x[0]); var a=T7('edit_aria',{ row:k }); if(a) b.setAttribute('aria-label',a);
        b.addEventListener('click',function(){ try{ var sec=x[0], p=$('acc-panel-'+sec), off=sec==='compose'&&(state.wantsInlays===false||(p&&p.style.display==='none')); W.__V2_ROUTER__.openSection(off?'width':sec); }catch(e){} });
        rw.appendChild(b); }
      N.rows.appendChild(rw); });
  }

  function nextList(ol){
    var bz=BZ()||{}, words=raw('number_words').split(','), n=function(k){ var v=Number(bz[k]); return (isFinite(v)&&v>0&&Math.round(v)===v)?v:null; };
    var wk=n('sizing_weeks'), wkTxt=wk==null?'':(words[wk-1]&&words[wk-1].trim()?words[wk-1].trim():String(wk));
    var rows=[[T7('next_1',dm()),T7('next_1_text')],
      [T7('next_2',{ weeks:wkTxt, week_word:wk==null?'':raw(wk===1?'week_one':'week_many') }),T7('next_2_text')],
      [T7('next_3',{ craft_days:n('crafting_business_days') }),T7('next_3_text',{ craft_days_precious:n('crafting_business_days_precious') })],
      [T7('next_4',{ ship_min:n('shipping_business_days_min'), ship_max:n('shipping_business_days_max') }),'']];
    var sig=JSON.stringify(rows); if(ol.getAttribute('data-sig')===sig) return; ol.setAttribute('data-sig',sig); ol.textContent='';
    attr(ol,'aria-label',T7('next_aria')||null);
    var i=0; rows.forEach(function(r){ if(!r[0]) return; i++; var li=el('li'), d=el('i','nb-s7n-dot',String(i)); attr(d,'aria-hidden','true'); li.appendChild(d); var w=el('div'); w.appendChild(el('b','',r[0])); if(r[1]) w.appendChild(el('span','',r[1])); li.appendChild(w); ol.appendChild(li); });
  }

  function hasWood(){ var s=ST(), b=B(), g=b&&b.groups&&b.groups.woods, m=null; try{ m=DATA.m; }catch(e){} if(!s||!g||!m) return false;
    var isW=function(n){ return !!(n&&m[n]&&m[n].g===g); }; return (s.strips||[]).some(function(x){ return x&&isW(x.material); })||isW(s.sleeve); }
  function teardown(h){
    if(h) cls(h,'nb-s7',false); setBody('nb-s7-sum',false);
    if(N.more){ if(h) cls(h,'nb-s7m-on',false); setBody('nb-s7m-page',false); var nt=N.more.querySelector('details.nb-opt'); if(nt&&N.form) N.form.insertBefore(nt,N.send.parentNode===N.form?N.send:null); N.more.remove(); N.jump.remove(); }     setBody('nb-s7-sent',false); setBody('nb-s7-kb',false);
    if(N.cols&&N.cols.parentNode){
      [N.L,N.R,N.hold].forEach(function(c){ while(c.firstChild){ var k=c.firstChild; if(k.nodeType===1&&/(^| )nb-s7/.test(k.className||'')&&!k.classList.contains('nb-rd-hero')){ c.removeChild(k); } else if(h) h.appendChild(k); else c.removeChild(k); } });
      N.cols.remove(); }
    if(N.hold&&N.hold.parentNode) N.hold.remove();
  }
  function sweep(){ var mine=[N.dl,N.rows,N.kbox,N.hero,N.eng,N.size,N.next,N.rev,N.q,N.shareRow,N.rr,N.spin,N.name,N.pill,N.keep,N.engl,N.pn,N.trust,N.valid];
    [N.L,N.R,N.hold,N.price].forEach(function(c){ [].slice.call(c.children).forEach(function(k){ if(mine.indexOf(k)<0&&!k.classList.contains('nb-range')&&k!==N.more) c.removeChild(k); }); });
    if(N.more){ var od=N.moreIn.querySelector(':scope > details.nb-opt'); if(od) od.remove(); } }
  function setBody(c,v){ if(D.body) cls(D.body,c,v); }
  var applying=false;
  function apply(){
    if(applying) return; applying=true;
    try{ draw(); }catch(e){ if(W.console) console.error('summary page:',e); }
    finally{ applying=false; }
  }
  function draw(){
    var h=$('acc-body-summary'), s=ST(); if(!h) return;
    if(!on()||!s){ if(h.classList.contains('nb-s7')) teardown(h); bar(); return; }
    make();
    var sp=$('acc-panel-summary'), sum=s._openSection==='summary'&&!!(sp&&sp.classList.contains('open')); setBody('nb-s7-sum',sum); pcVars(sum);
    try{ if(W.__V2_QUOTESTEP__) W.__V2_QUOTESTEP__.apply(); }catch(e){}
    var form=h.querySelector('.email-form'); if(!form){ bar(); return; }
    if(form!==N.form){ N.form=form; sweep(); }
    cls(h,'nb-s7',true); if(!h.classList.contains('nb-rd')) h.classList.add('nb-rd');
    [].slice.call(h.children).forEach(function(k){ if((k.classList.contains('nb-rd-hero')&&k!==N.hero)||k.classList.contains('nb-rd-sub')||k.classList.contains('nb-rd-lbl')){ var ps=k.querySelector('.summary-section'); if(ps) h.appendChild(ps); var rb=k.querySelector('.nb-range'); if(rb) h.appendChild(rb); k.remove(); } });
    var done=form.querySelector(':scope > .nb-rd-done'); if(done) done.remove();
    syncSent();
    var sent=sentNow(); if(!sent&&S.sent&&!s._quoteSubmitted){ S.sent=false; } if(sent&&!S.sent){ S.sent=true; if(!S.sentEmail) S.sentEmail=s.email||''; }
    if(!sent){ S.focusDone=false; }
    setBody('nb-s7-sent',sent);
    var title=h.querySelector(':scope > .panel-title'), desc=h.querySelector(':scope > .panel-desc'), banner=h.querySelector(':scope > .v2-upsell-banner'), nav=h.querySelector(':scope > .nav-buttons');
    var rec=h.querySelector('.nb-receipt'), all=h.querySelector('details.nb-all'), opt=h.querySelector('details.nb-opt'), engF=h.querySelector('details.nb-eng'), sbCard=h.querySelector('.nb-sb-card');
    var ob=h.querySelector('.btn-outline'), shareSec=ob&&ob.parentNode!==h?ob.parentNode:null;
    if(shareSec&&shareSec.classList.contains('nb-s7-share')) shareSec=null;
    txt(N.sub,T7('summary.subtitle')); hide(N.sub,!N.sub.textContent);
    var top=[N.strip,banner,title,N.sub,desc], afterDesc=desc&&desc.nextSibling===sbCard&&sbCard?sbCard:null;
    place(h,top.concat([afterDesc,N.cols,N.hold]));
    var mto=!!(sbCard&&sbOn());
    txt(N.dl,T7('summary.your_design')); hide(N.dl,!N.dl.textContent||mto);
    paintRows(h); hide(N.rows,mto);
    if(all){ var at=all.querySelector(':scope > summary .nb-sum-t'); if(at) txt(at,T7('show_all')||at.textContent); }
    paintRange(h);
    if(engF) cls(engF,'nb-s7-hid',true);
    txt(N.sizeH,T7('sizing_title')); txt(N.sizeT,T7('sizing_box')); txt(N.sizeHelp,T7('sizing_help')); hide(N.size,!N.sizeT.textContent||sent);
    N.sizeBox.checked=X.fields.sizingProgram!==false;
    var mo=moreOn(), one=false; if(mo) makeMore();
    if(N.more){ cls(h,'nb-s7m-on',mo); setBody('nb-s7m-page',mo&&sum); }
    if(mo){ one=oneCol(); if(N.jump.parentNode!==N.hero) N.hero.insertBefore(N.jump,N.name.nextSibling); txt(N.jump,T7('edit')); attr(N.jump,'aria-label',T7('edit_aria',{ row:T7('summary.your_design') })||null); hide(N.jump,!one||mto||sent||!N.jump.textContent); }
    else if(N.jump&&N.jump.parentNode) N.jump.remove();
    var des=[N.dl,N.rows,topNeed()?N.kbox:null,all];
    if(mo) place(N.L,one?[N.hero]:[N.hero].concat(des,[N.size])); else
    place(N.L,[N.dl,N.rows,topNeed()?N.kbox:null,all,N.hero,N.eng,N.size]);
    paintForm(form,h,opt,mto,sent);
    txt(N.nextH,T7('next_title')); nextList(N.nextOl); hide(N.next,!N.nextOl.children.length||sent);
    txt(N.share,T7('share')); hide(N.shareRow,!N.share.textContent||!ob||sent);
    cls(N.rev,'nb-s7-off',sent); cls(N.q,'nb-s7-off',sent);
    if(mo) place(N.R,[form,N.more].concat(one?des.concat([N.size]):[],[N.next,N.rev,N.q,N.shareRow])); else {
    place(N.R,[form,N.next,N.rev,N.q,N.shareRow]); if(N.more&&N.more.parentNode) N.more.remove(); }
    place(N.hold,[rec,engF,shareSec,nav]);
    bar(); pic();
    if((S.kind==='price'||S.kind==='design')&&tokenReady()) setNeed('');
    var sg=[sent,S.held,S.quoteId,N.rv.textContent,N.was.textContent,JSON.stringify(sale()),S.busy,S.phase,mto,N.eng.hidden,X.stonesMark].join('|');
    if(sg!==S.sig){ S.sig=sg; say(); }
  }
  function paintForm(form,h,opt,mto,sent){
    var btn=$('quoteSubmitBtn'), st=btn&&btn.nextElementSibling, f=$('quoteFirstName'), mail=mailIn(), nx=form.querySelector('.nb-next');
    if(st&&!(st.tagName==='DIV'&&!st.querySelector('*')&&!st.id)) st=null;
    var h4=form.querySelector(':scope > h4');
    var head=form.querySelector(':scope > .nb-rd-fhead'); if(!head){ head=el('div','nb-rd-fhead'); head.appendChild(el('h3')); head.appendChild(el('span','nb-rd-tag')); }
    txt(head.firstChild,T7('summary.form_head')); txt(head.lastChild,T7('summary.form_tag')); hide(head.lastChild,!head.lastChild.textContent); hide(head,!head.firstChild.textContent);
    var intro=null; for(var i=0;i<form.children.length;i++){ var c=form.children[i]; if(c.tagName==='P'&&!c.classList.contains('nb-next')&&!c.closest('.nb-s7x')){ intro=c; break; } }
    if(intro) cls(intro,'nb-rd-intro',true);
    var names=f&&f.closest('.form-row'); names=names&&names.parentNode!==form?names.parentNode:null; var nameErr=names&&names.nextElementSibling&&names.nextElementSibling.tagName==='DIV'&&(!names.nextElementSibling.className||names.nextElementSibling.className==='nb-rd-err')?names.nextElementSibling:null;
    if(names) cls(names,'nb-s7-hid',true); if(nameErr) cls(nameErr,'nb-s7-hid',true);
    var mrow=mail&&mail.closest('.form-row'), engMailErr=null;
    if(mrow){ cls(mrow,'nb-s7f-row',true); var ml=mrow.querySelector('label'); if(ml){ if(ml.htmlFor!=='quoteEmail') ml.htmlFor='quoteEmail'; txt(ml,T7('email_label')||ml.textContent); }
      for(var j=0;j<mrow.children.length;j++){ var x=mrow.children[j]; if(x.tagName==='DIV'&&(!x.className||x.className==='nb-rd-err')&&x!==N.mailErr) engMailErr=x; }
      if(engMailErr) cls(engMailErr,'nb-s7-hid',true);
      ['autocomplete','email','autocapitalize','off','spellcheck','false','inputmode','email','enterkeyhint','next'].forEach(function(v,k,a){ if(k%2===0) attr(mail,v,a[k+1]); });
      if(N.typo.parentNode!==mrow||N.mailErr.parentNode!==mrow){ mrow.appendChild(N.mailErr); mrow.appendChild(N.typo); } }
    txt(N.full.lab,T7('full_name')); var s=ST();
    if(!N.fullIn.value&&s&&(s.firstName||s.lastName)&&D.activeElement!==N.fullIn) N.fullIn.value=[s.firstName,s.lastName].filter(Boolean).join(' ');
    if(N.fullIn.value) pushName();
    var mx=nameMax(); attr(N.fullIn,'maxlength',mx?String(Math.min(161,mx*2+1)):'161');
    txt(N.pp.lab,T7('pp_label')); var radios=[].slice.call(D.querySelectorAll('input[name=quotePricePoint]'));
    var opts=radios.map(function(r){ return r.value; }), osig=opts.join('|');
    if(N.ppIn.getAttribute('data-sig')!==osig){ N.ppIn.setAttribute('data-sig',osig); N.ppIn.textContent=''; opts.forEach(function(v){ var o=el('option','',v); o.value=v; N.ppIn.appendChild(o); }); }
    var cur=s&&s.budget&&opts.indexOf(s.budget)>=0?s.budget:(opts.length?opts[opts.length-1]:'');
    if(N.ppIn.value!==cur) N.ppIn.value=cur; hide(N.pp,!opts.length);
    txt(N.need.lab,T7('need_label')); txt(N.needHelp,T7('need_help')); attr(N.needIn,'min',today()); attr(N.needIn,'max',today(3)); hide(N.needHelp,!N.needHelp.textContent);
    txt(N.woodT,T7('wood_box')); var wd=!mto&&hasWood()&&!!N.woodT.textContent; hide(N.wood,!wd); if(!wd&&N.woodBox.checked){ N.woodBox.checked=false; } X.fields.woodSamples=wd&&N.woodBox.checked;
    if(opt){ var ot=opt.querySelector(':scope > summary .nb-sum-t'); if(ot) txt(ot,T7('note_fold')||ot.textContent); }
    paintSend(btn);
    if(btn) cls(btn,'nb-s7-hid',true); if(st) cls(st,'nb-s7-hid',true);
    paintSent(form,sent);
    cls(form,'nb-s7-sent',sent);
    if(moreOn()){ makeMore(); place(form,[h4,head,N.x,N.full,mrow,N.send,topNeed()?null:N.kbox,N.stat,N.signup,intro,nx,names,nameErr,btn,st]); paintMore(opt,mto,sent); return; }
    if(opt) cls(opt,'nb-s7m-note',false);
    place(form,[h4,head,N.x,intro,N.full,mrow,N.pp,N.need,N.signup,N.wood,opt,N.send,topNeed()?null:N.kbox,N.stat,names,nameErr,btn,st,nx]);
  }
  function paintSend(btn){
    var t=S.phase==='upload'?T7('eng_uploading'):S.phase==='send'?T7('sending'):S.phase==='wait'?T7('btn_wait'):T7('summary.get_quote');
    if(!t) t=T7('summary.get_quote');
    txt(N.sendT,t); cls(N.send,'nb-s7f-busy',!!S.phase); attr(N.send,'aria-disabled',S.phase?'true':null);
    if(N.send.disabled) N.send.disabled=false;
  }
  function paintSent(form,sent){
    if(!sent){ hide(N.x,true); return; }
    hide(N.x,false); txt(N.xH,T7('summary.done_title'));
    var held=S.held, held_t=''; try{ held_t=SV().human_check.texts.held||''; }catch(e){}
    var ref=held?'':(S.quoteId?T7('sent_ref',{ ref:S.quoteId, email:S.sentEmail }):'')||(held?'':T7('sent_noref',{ email:S.sentEmail }));
    txt(N.xRef,ref); hide(N.xRef,!ref);
    txt(N.xHeld,held?held_t:''); hide(N.xHeld,!N.xHeld.textContent);
    var sl=(!held&&S.sentSale)?T7('sent_sale'):''; txt(N.xSale,sl); hide(N.xSale,!sl);
    var up=(S.uploadFailed||S.engUploadFailed===true)?T7('eng_upload_failed'):''; txt(N.xUp,up); hide(N.xUp,!up);
    nextList(N.xOl); hide(N.xOl,!N.xOl.children.length);
    txt(N.xShare,T7('share')); hide(N.xShare,!N.xShare.textContent); txt(N.xAgain,T7('again')); hide(N.xAgain,!N.xAgain.textContent);
    if(!S.focusDone){ S.focusDone=true; setTimeout(function(){ try{ N.xH.focus({ preventScroll:true }); var r=N.x.getBoundingClientRect(); if(r.top<0||r.top>innerHeight*0.6) scrollTo(N.x,'start'); }catch(e){} },60); }
  }
  function againNow(){ var N2=W.__V2_NEW_DESIGN__; if(!N2) return; if(!sentNow()){ try{ N2.ask(); }catch(e){} return; }
    try{ W.removeEventListener('beforeunload',_exitGuard); }catch(e){} try{ D.removeEventListener('mouseout',_exitIntentHandler); }catch(e){}
    try{ ringAudit.record('navigation','new_design',{}); }catch(e){}
    N2.leaving=true; try{ N2.go(N2.freshUrl()); }catch(e){ try{ location.replace(N2.freshUrl()); }catch(x){} } }
  function shareClick(){ var h=$('acc-body-summary'), b=h&&h.querySelector('.btn-outline'); if(b) b.click(); }

  var qbMo=null;
  function bar(){
    var qb=$('nbRdQuote'); if(!qb) return;
    if(!qbMo){ qbMo=new MutationObserver(barText); qbMo.observe(qb,{ childList:true, characterData:true, subtree:true, attributes:true, attributeFilter:['class'] }); }
    barText();
  }
  function barText(){
    var qb=$('nbRdQuote'); if(!qb) return; var o=on(), d=qb.classList.contains('nb-rd-done'), t=o&&!d?T7('bar_quote'):'';
    cls(qb,'nb-s7-bq',!!t); if(t&&qb.textContent!==t) qb.textContent=t;
  }
  D.addEventListener('click',function(ev){
    var q=ev.target&&ev.target.closest?ev.target.closest('#nbRdQuote'):null; if(!q||!on()) return;
    ev.stopImmediatePropagation(); ev.preventDefault();
    if(sentNow()) return;
    if(!S.phase&&(!okName(N.fullIn.value)||!okMail((mailIn()||{}).value))){
      if(!S.pressed&&!S.jumped){ S.jumped=true; toField(!okName(N.fullIn.value)?N.fullIn:mailIn()); return; }
      press('bar',Date.now()); return; }
    var form=$('acc-body-summary'); form=form&&form.querySelector('.email-form'); if(form) scrollTo(form,'start');
    var t0=Date.now(); setTimeout(function(){ press('bar',t0); },calm()?0:250);
  },true);

  function needLine(show){
    var items=[]; if(!okName(N.fullIn.value)) items.push(T7('need_name')); if(!okMail((mailIn()||{}).value)) items.push(T7('need_email')); if(!okDate(N.needIn.value)) items.push(T7('need_date'));
    items=items.filter(Boolean);
    if(!items.length){ if(S.kind==='fields') setNeed(''); return items; }
    if(show||S.kind==='fields'){ S.kind='fields'; setNeed(T7('need_prefix',{ items:andList(items) })); }
    return items; }
  function setNeed(t,kind){ if(kind) S.kind=kind; if(!t) S.kind=''; txt(N.k,t); attr(N.kbox,'aria-label',T7('need_aria')||null); hide(N.kbox,!t); if((N.kbox.parentNode===N.L)!==topNeed()) schedule(); }
  function topNeed(){ return S.kind==='design'; }
  function clear(e){ var r=e.getBoundingClientRect(), b=$('nbStepBar'), pv=D.querySelector('.v2-preview'), vv=W.visualViewport, bot=vv?Math.min(innerHeight,vv.height+vv.offsetTop):innerHeight, top=0;
    if(vis(b)) bot=Math.min(bot,b.getBoundingClientRect().top); if(pv&&innerWidth<900&&vis(pv)){ var q=pv.getBoundingClientRect(); if(q.top<=60&&q.right>r.left&&/sticky|fixed/.test(getComputedStyle(pv).position)) top=q.bottom; }
    return { over:Math.max(0,r.bottom+8-bot), under:Math.max(0,top+8-r.top) }; }
  function toSee(e){ if(!e||!e.isConnected) return; var c=clear(e); if(!c.over&&!c.under) return; var sc=scroller(), d=c.under?-c.under:c.over; if(sc) sc.scrollTop+=d; else W.scrollBy(0,d); }
  function toField(f){ if(!f) return; var r=f.closest('.form-row')||f; try{ f.focus({ preventScroll:true }); }catch(e){} scrollTo(r); setTimeout(function(){ if(D.activeElement===f) toSee(r); },700); }
  function banner(){ return $('pricing-error-banner')||$('v2-pricing-error'); }
  function tokenReady(){ try{ return estimateComplete(); }catch(e){ return false; } }
  function pending(){ var z=sz()||{}; try{ if(_estimatePending) return true; }catch(e){} return !!z.pending; }
  function firstEdit(){ return N.rows.querySelector('.nb-s7d-edit')||D.querySelector('#acc-body-summary .nb-sb-change'); }
  var TMO_TEXT='This is taking longer than it should. Please press Get my quote again.';
  function lims(){ var a=60000, b=30000, t=W.__NB_S7_TEST__;
    try{ if(t&&typeof t==='object'&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)){ if(Number(t.sendLimitMs)>0) a=Number(t.sendLimitMs); if(Number(t.quoteExtraMs)>=0&&t.quoteExtraMs!=null) b=Number(t.quoteExtraMs); } }catch(e){}
    return [a,b,a*2/3]; }
  var SIG=typeof WeakMap==='function'?new WeakMap():null;
  function dog(t0){
    if(S.att) return S.att;
    var a={ t0:t0||Date.now(), dead:false, f:false, q:false, ext:false, tm:null, ac:null, kill:null }, L=lims();
    S.att=a; a.tm=setTimeout(function(){ bark(a); },Math.max(0,a.t0+L[0]-Date.now()));
    return a; }
  function endAtt(a){ if(!a) return; clearTimeout(a.tm); if(S.att===a) S.att=null; }
  function bark(a){
    if(a.dead||S.att!==a) return;
    if(a.q&&!a.ext){ a.ext=true; a.tm=setTimeout(function(){ bark(a); },lims()[1]); return; }
    timeout(a); }
  function hcQ(){ var X2=W.__NB_HC__, H=X2&&X2.hc; return (H&&H.q)?H:null; }
  function hcBusy(){ var H=hcQ(); return !!(H&&(H.q.pr||typeof H.q.f==='function')); }
  function hcFree(){ var H=hcQ(); if(!H) return; var Q=H.q;
    try{ if(typeof Q.f==='function') Q.f('unavailable'); }catch(e){}
    Q.pr=null; Q.tok=null; Q.used=true; try{ if(!W.turnstile) H.ld=Promise.resolve(null); }catch(e){}
    try{ if(Q.id!=null&&W.turnstile) W.turnstile.reset(Q.id); }catch(e){} }
  function timeout(a){
    var stage=S.phase==='wait'?'estimate':S.phase==='upload'?'upload':a.q?'quote':(a.f&&hcBusy())?'human_check':'page', msg='timeout:'+stage;
    a.dead=true; endAtt(a);
    if(S.phase==='wait') stopWait();
    if(a.kill){ try{ a.kill(new Error(msg)); }catch(e){} }
    else { try{ ringAudit.record('quote','quote_submit_failed',{ message:msg }); }catch(e){} }
    try{ if(a.ac) a.ac.abort(); }catch(e){}
    if(a.f||hcBusy()) hcFree();
    if(stage==='upload'){ try{ if(X.uploads&&typeof X.uploads.cancel==='function') X.uploads.cancel(); }catch(e){} }
    S.armed=null; S.phase=''; S.tmo=true;
    setStat(TMO_TEXT); schedule(); ins('timeout');   }
  function ins(c){ try{ var I=W.__NB_INS__; if(c) I.stop(c); else I.sent(); }catch(e){} }
  function insAns(res,j){ var e=String(j.error||''), v=Array.isArray(j.validationErrors)?j.validationErrors.join('|'):'', s=res?res.status:0;
    return !res?'network':s===429?'limit':e==='human_check_failed'?'human':e==='Invalid email'||v.indexOf('Invalid email')>=0?'badmail':s===503||e==='estimate_needed'?'price':
      !v?'other':/^Invalid (first|last) name/.test(v)?'name':/ring size/.test(v)?'size':/^Invalid (notes|client|attribution|mockup|ring image)/.test(v)?'other':'design'; }
  function press(src,t0){
    if(S.phase==='send'||S.phase==='upload') return;
    syncSent();
    if(sentNow()) return;
    var tc=(src==='form'||src==='bar')?(t0||Date.now()):Date.now();
    S.pressed=true; S.touched.name=S.touched.mail=true; setStat(''); S.tmo=false;
    var okN=judge('name',true), okM=judge('mail',true), okD=judge('date',true);
    if(!okN||!okM||!okD){ ins(!okN?'name':!okM?'email':'date');   stopWait(); endAtt(S.att); needLine(true); if(!okD&&N.more&&moreOn()) N.more.open=true;   toField(!okN?N.fullIn:!okM?mailIn():N.needIn); return; }
    if(S.kind==='fields') setNeed('');
    var z=sz(); if(z&&z.unknown&&z.groupNeeded&&z.group==null){ ins('size');   stopWait(); endAtt(S.att); z.nudge=true; try{ W.__V2_SIZE__.paint(); }catch(e){} var box=D.querySelector('#acc-body-summary .nb-range'); if(box) scrollTo(box); return; }
    var bn=banner(); if(bn&&!tokenReady()){ ins('price');   stopWait(); endAtt(S.att); setNeed(T7('need_prefix',{ items:T7('need_price') }),'price'); var rb=bn.querySelector('button'); if(rb){ scrollTo(bn); setTimeout(function(){ try{ rb.focus({ preventScroll:true }); }catch(e){} },300); } return; }
    if(S.kind==='price'||S.kind==='design') setNeed('');
    if(!tokenReady()){
      if(pending()){ dog(tc); wait(); return; }
      ins('design');   stopWait(); endAtt(S.att); setNeed(T7('need_prefix',{ items:T7('need_design') }),'design'); var fe=firstEdit(); apply(); if(vis(N.kbox)) scrollTo(N.kbox); if(fe){ if(!vis(N.kbox)) scrollTo(fe); setTimeout(function(){ try{ fe.focus({ preventScroll:true }); }catch(e){} },300); } return;
    }
    stopWait(); dog(tc); go();
  }
  function wait(){
    if(S.phase==='wait') return; S.phase='wait'; schedule();
    var w=0; try{ w=Number(SV().wait_banner_seconds); }catch(e){} if(!(w>0)) w=15; var t0=Date.now();
    S.waitT=setInterval(function(){ if(tokenReady()){ stopWait(); go(); return; } if(banner()||Date.now()-t0>(w+3)*1000||(!pending()&&Date.now()-t0>800)){ stopWait(); press('wait'); } },150);
  }
  function stopWait(){ if(S.waitT){ clearInterval(S.waitT); S.waitT=null; } if(S.phase==='wait'){ S.phase=''; schedule(); } }
  function setStat(t){ txt(N.stat,t||''); hide(N.stat,!t); }
  function upSig(e){ return e?JSON.stringify([e.kind,e.label||'',e.note||'',[].slice.call(e.files||[]).map(function(f){ return f?[f.name,f.size,f.lastModified]:0; })]):''; }
  function go(){
    var e=engNow(), img=!!(e&&e.type==='image'&&(e.kind==='own'||e.kind==='custom')), att=S.att;
    S.phase=img?'upload':'send'; schedule(); paintSend();
    if(!img) S.engUploadFailed=false;
    var up=img?upLimit(att,S.upload&&S.upload.sig===upSig(e)&&S.upload.res&&S.upload.res.ids&&S.upload.res.ids.length&&!S.upload.res.failed?Promise.resolve(S.upload.res):Promise.resolve().then(function(){ return X.uploads.run(); })):Promise.resolve({ ids:[], failed:false });
    up.then(function(r){ return (r&&typeof r==='object')?r:{ ids:[], failed:true }; },function(){ return { ids:[], failed:true }; }).then(function(r){
      if(att&&att.dead) return;
      var ids=Array.isArray(r.ids)?r.ids.filter(function(x){ return typeof x==='string'&&/^[0-9a-f]{32}$/.test(x); }).slice(0,5):[];
      if(img) S.upload={ sig:upSig(e), res:{ ids:ids, failed:!!r.failed } };
      S.phase='send'; paintSend();
      if(!tokenReady()){ again(att); return; }
      try{ if(typeof refreshSubmitGate==='function') refreshSubmitGate(); }catch(x){}
      var btn=$('quoteSubmitBtn'); if(btn&&btn.dataset.busy==='1'){ delete btn.dataset.busy; try{ refreshSubmitGate(); }catch(x){} }
      if(!btn||btn.disabled){ again(att); return; }
      pushName(); var p=nameParts(N.fullIn.value), s=ST(), keepLast=s.lastName;
      var x={ first:p.first, img:img?{ kind:e.kind, ids:ids, note:String(e.note||'').slice(0,1000), failed:!!r.failed||(e.kind==='own'&&!ids.length) }:null, sale:sale(), att:att };
      S.armed=x; S.uploadFailed=!!(x.img&&x.img.failed);
      if(!p.last){ s.lastName=p.first; }
      try{ btn.click(); } finally { s.lastName=keepLast; }
      if(btn.dataset.busy!=='1'){ S.armed=null; S.phase=''; endAtt(att); mirrorRefusal(); schedule(); ins('engine');   }
    });
  }
  function again(att){ var n=att?(att.n=(att.n||0)+1):9; S.phase=''; schedule();
    if(n>5){ endAtt(att); setStat(TMO_TEXT); ins('nostart');   return; }
    setTimeout(function(){ if(att&&(att.dead||S.att!==att)) return; press('again'); },150*n); }
  function syncSent(){
    var s=ST(), Q=W.__V2_REDESIGN_SUMMARY__, R=Q&&Q.sent, K=W.__V2_BACK__; if(!s||!R||!R.sig||typeof Q.sig!=='function'||S.phase==='send'||S.phase==='upload') return;
    var same=R.sig===Q.sig(); if(same===!!s._quoteSubmitted){ S.diffAt=0; return; }
    if(!S.diffAt){ S.diffAt=Date.now(); return; } if(Date.now()-S.diffAt<250) return;
    S.diffAt=0; s._quoteSubmitted=same;
    try{ if(K&&K.state){ K.state.sent=same; if(same) localStorage.removeItem(K.key); else K.save(); } }catch(e){}
    if(same) keepForm(false); else { keepForm(true); var b=$('quoteSubmitBtn'); if(b){ delete b.dataset.busy; try{ refreshSubmitGate(); }catch(e){} } }
    schedule(); }
  setInterval(function(){ tryForm(); try{ syncSent(); }catch(e){} },300);
  function upLimit(att,p){ var L=lims(), left=Math.max(L[0]/12,((att&&att.t0)||Date.now())+L[2]-Date.now()), done=false;
    return new Promise(function(ok){ var fin=function(r){ if(!done){ done=true; clearTimeout(tm); ok(r); } }, bad={ ids:[], failed:true };
      var tm=setTimeout(function(){ if(att&&att.dead) return; try{ if(X.uploads&&typeof X.uploads.cancel==='function') X.uploads.cancel(); }catch(e){} setTimeout(function(){ fin(bad); },250); },left);
      p.then(fin,function(){ fin(bad); }); }); }
  var FKEY='nb-ring-form';
  function keepForm(v){ try{ var m=mailIn(), s=ST(), n=(N.fullIn&&N.fullIn.value)||'', e=(m?m.value:(s&&s.email))||'', nd=W.__V2_NEW_DESIGN__; if(nd&&nd.leaving) v=false;
    if(v&&(n.trim()||e.trim())) localStorage.setItem(FKEY,JSON.stringify({ t:Date.now(), n:n.slice(0,161), e:e.slice(0,254) })); else localStorage.removeItem(FKEY); }catch(x){} }
  function backForm(){ var o=null, s=ST(), m=mailIn(); try{ o=JSON.parse(localStorage.getItem(FKEY)||'null'); }catch(e){}
    if(!o||!s) return; if(typeof o.t!=='number'||!(Date.now()-o.t<2592e6)||typeof o.n!=='string'||typeof o.e!=='string'){ keepForm(false); return; }
    if(!s.firstName&&!s.lastName&&okName(o.n)){ var p=nameParts(o.n); s.firstName=p.first; s.lastName=p.last; }
    if(!s.email&&(!m||!m.value)&&o.e.length<=254){ s.email=o.e.trim(); if(m) m.value=s.email; } }
  var formBack=false;
  function tryForm(){ try{ if(!formBack&&on()&&ST()){ formBack=true; backForm(); schedule(); } }catch(e){} }
  D.addEventListener('input',function(ev){ var t=ev.target; if(on()&&t&&(t===N.fullIn||t.id==='quoteEmail')) keepForm(true); });
  function hookForm(){ var a=null, nd=W.__V2_NEW_DESIGN__; try{ a=ringAudit; }catch(e){}
    if(a&&typeof a.record==='function'&&!a.record.__nbForm){ var rec=a.record, w=function(t,n){ if(n==='quote_submit_succeeded'||n==='exit_quote_submit_succeeded') keepForm(false); return rec.apply(this,arguments); }; for(var k in rec) w[k]=rec[k]; w.__nbForm=true; a.record=w; }
    if(nd&&typeof nd.go==='function'&&!nd.go.__nbForm){ var g=nd.go, h=function(){ keepForm(false); return g.apply(this,arguments); }; for(var j in g) h[j]=g[j]; h.__nbForm=true; nd.go=h; } }
  function mirrorRefusal(){ var h=$('acc-body-summary'), t=''; if(!h) return;
    [].some.call(h.querySelectorAll('.email-form div'),function(d){ if(d.childElementCount===0&&d.style.display==='block'&&d.textContent&&!d.closest('.nb-s7k,.nb-s7f-status,.nb-s7x')){ t=d.textContent; return true; } return false; });
    if(t) setNeed(t,'engine'); }
  function mirrorFail(){ var btn=$('quoteSubmitBtn'), st=btn&&btn.nextElementSibling, t=st&&st.style.display==='block'?String(st.textContent||''):''; setStat(t); }

  var nf=W.fetch;
  if(typeof nf==='function') W.fetch=function(input,init){
    var sv=SV(), url=(typeof input==='string')?input:((input&&input.url)||'');
    if(!sv||!url||!on()) return nf.apply(this,arguments);
    if(url===sv.estimate_url&&init&&typeof init.body==='string'){
      var seq=++S.estSeq, b0=null; try{ b0=JSON.parse(init.body); }catch(e){}
      var sk=b0&&typeof b0.stones==='string'&&b0.stones?b0.stones:null;
      if(init.nbQuiet){ if(init.nbQuiet!==S.q||sk!==S.stk){ S.q=null; setTimeout(priceAgain,0); return Promise.reject(new Error('quiet')); }
        var zq=sz(), sq=shownObj(), pq; if(sq) b0.shown=sq; pq=nf.call(this,input,Object.assign({},init,{ body:JSON.stringify(b0) })); zq.seq++; zq.pending=false;
        try{ clearTimeout(W.__NB_HC__.state.et); }catch(e){}
        return pq; }
      S.stN=stNow();
      if(sk!==S.stk){ S.stk=sk; X.stonesMark=null; schedule(); }
      var sh=shownObj(); if(b0&&sh){ b0.shown=sh; init=Object.assign({},init,{ body:JSON.stringify(b0) }); }
      var p=nf.call(this,input,init);
      p.then(function(res){ return res.clone().json().then(function(j){ if(seq!==S.estSeq) return; if(sk){ X.stonesMark=j&&j.ok&&/^(in|not_in|no_size)$/.test(j.stones)?j.stones:null; setTimeout(schedule,30); }
        var r=j&&j.ok&&j.priceRange, rs=j&&j.ok&&j.priceRangeShown;
        S.est=(r&&isFinite(r.low))?{ range:{ low:Number(r.low), high:r.from===true?null:Number(r.high) }, shown:(rs&&isFinite(rs.low))?rs:null }:null; schedule(); }); }).catch(function(){ if(seq===S.estSeq){ S.est=null; X.stonesMark=null; schedule(); } });
      return p;
    }
    if(url===sv.quote_url&&init&&typeof init.body==='string'){
      var x=S.armed; S.armed=null; var body=null; try{ body=JSON.parse(init.body); }catch(e){}
      if(body){
        var fullOk=!!(x&&body.firstName===x.first&&X.fields.fullName);
        if(fullOk) body.fullName=X.fields.fullName;
        if(x){
          var fl=X.fields, b=body;
          if(fl.needBy&&okDate(fl.needBy)) b.needBy=fl.needBy;
          b.subscribe=!!fl.subscribe; b.dealsNews=!!fl.dealsNews; b.sizingProgram=fl.sizingProgram!==false;
          if(!sbOn()&&!N.wood.hidden) b.woodSamples=!!fl.woodSamples;
          if(fl.alreadySubscribed) b.alreadySubscribed=true;
          if(x.img) b.engravingImage={ kind:x.img.kind, ids:x.img.ids, note:x.img.note, failed:x.img.failed };
          var sh2=shownObj(); if(sh2) b.shown=sh2;
        }
        init=Object.assign({},init,{ body:JSON.stringify(body) });
      }
      var a=(x&&x.att&&!x.att.dead)?x.att:null;
      if(a){ a.f=true; if(!init.signal&&typeof AbortController==='function'){ a.ac=new AbortController(); if(SIG) SIG.set(a.ac.signal,a); init=Object.assign({},init,{ signal:a.ac.signal }); } }
      var q=nf.call(this,input,init);
      if(a&&!(HC&&typeof HC.send==='function')) a.q=true;
      q.then(function(res){ return res.clone().json().catch(function(){ return {}; }).then(function(j){ quoteAnswer(res,j||{},x,body); }); },function(){ quoteAnswer(null,{},x,body); });
      if(!a) return q;
      var kp=new Promise(function(ok,no){ a.kill=no; }); kp.catch(function(){});
      return Promise.race([q,kp]);
    }
    return nf.apply(this,arguments);
  };
  var HC=W.__NB_HC__;
  if(HC&&typeof HC.fetch==='function'&&!HC.send){ var hf=HC.fetch; HC.fetch=function(input,init){ try{ var a=SIG&&init&&init.signal?SIG.get(init.signal):null; if(a&&!a.dead&&!init.signal.aborted) a.q=true; }catch(e){} return hf.apply(this,arguments); }; }
  function quoteAnswer(res,j,x,body){
    var ok=!!(res&&res.ok&&j.ok);
    if(x&&x.att){ if(!ok&&x.att.dead) return; endAtt(x.att); }
    if(ok) ins(); else if(x) ins(insAns(res,j));
    if(ok){
      S.held=j.customerEmail==='held'; S.quoteId=(typeof j.quoteId==='string'&&/^[A-Za-z0-9-]{1,40}$/.test(j.quoteId))?j.quoteId:'';
      S.sentEmail=(body&&body.email)||((ST()||{}).email)||''; S.sentSale=(x&&x.sale)||null; S.sent=true; S.focusDone=false;
      try{ var R=W.__V2_REDESIGN_SUMMARY__&&W.__V2_REDESIGN_SUMMARY__.sent; if(R){ var bs=T7('bar_sent'); if(bs) R.pill=bs; } }catch(e){}
      if(x){ (X.onSent||[]).forEach(function(fn){ try{ if(typeof fn==='function') fn({ held:S.held, quoteId:S.quoteId, email:S.sentEmail, sale:S.sentSale?JSON.parse(JSON.stringify(S.sentSale)):null, fields:JSON.parse(JSON.stringify(X.fields)) }); }catch(e){} }); }
      if(x) S.phase=''; setNeed(''); setStat('');
      setTimeout(schedule,0); setTimeout(schedule,120);
    } else if(x){
      if(res&&res.status===400&&(j.error==='Invalid email'||(Array.isArray(j.validationErrors)&&j.validationErrors.indexOf('Invalid email')>=0))){
        S.mailNo=String((body&&body.email)||'').trim();
        setTimeout(function(){ S.phase=''; setStat(''); S.touched.mail=true; judge('mail',true); needLine(true); toField(mailIn()); schedule(); },30); return; }
      setTimeout(function(){ S.phase=''; mirrorFail(); schedule(); },30); setTimeout(function(){ mirrorFail(); },400);
    }
  }

  function pcVars(sum){
    var de=D.documentElement, pv=D.querySelector('.v2-preview'), b=D.body;
    if(!sum||!b.classList.contains('nb-pc')||innerWidth<900||!pv){ ['--nb-s7-ov','--nb-s7-pw','--nb-s7-sc'].forEach(function(k){ de.style.removeProperty(k); }); return; }
    var w=pv.getBoundingClientRect().width, target=Math.round(Math.max(300,Math.min(innerWidth*0.3,480))), ov=Math.max(0,Math.round(w-target));
    if(de.style.getPropertyValue('--nb-s7-ov')!==ov+'px') de.style.setProperty('--nb-s7-ov',ov+'px');
    if(de.style.getPropertyValue('--nb-s7-pw')!==target+'px') de.style.setProperty('--nb-s7-pw',target+'px');
    var cv=pv.querySelector('#ringPreview canvas'), cw=cv?cv.offsetWidth:0, k=cw>0?Math.min(1,Math.round((target-40)/cw*100)/100):1;
    if(de.style.getPropertyValue('--nb-s7-sc')!==String(k)) de.style.setProperty('--nb-s7-sc',String(k));
  }
  function pic(){
    var vv=W.visualViewport, a=D.activeElement, inForm=!!(a&&a.closest&&a.closest('#acc-body-summary')&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=='checkbox');
    setBody('nb-s7-kb',!!(on()&&vv&&inForm&&vv.height<0.75*innerHeight));
  }
  var FK={ el:null, top:0 };
  function scroller(){ var sc=D.querySelector('.studio-controls'); if(sc){ try{ if(/auto|scroll/.test(getComputedStyle(sc).overflowY)&&sc.scrollHeight>sc.clientHeight+1) return sc; }catch(e){} } return null; }
  function keepMark(){ var a=D.activeElement, h=$('acc-body-summary'); if(on()&&a&&h&&h.contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)){ FK.el=a; FK.top=a.getBoundingClientRect().top; } else FK.el=null; }
  function keepFix(){ var a=FK.el; if(!a||a!==D.activeElement||!a.isConnected){ keepMark(); return; } var d=a.getBoundingClientRect().top-FK.top;
    if(Math.abs(d)>1){ var sc=scroller(); if(sc) sc.scrollTop+=d; else W.scrollBy(0,d); } keepMark(); }
  D.addEventListener('focusin',keepMark,true); D.addEventListener('scroll',keepMark,true);
  try{ if(W.ResizeObserver) new ResizeObserver(keepFix).observe($('acc-body-summary')||D.body); }catch(e){}
  try{ if(W.visualViewport) W.visualViewport.addEventListener('resize',pic); }catch(e){}
  D.addEventListener('focusin',pic); D.addEventListener('focusout',function(){ setTimeout(pic,50); });
  W.addEventListener('resize',function(){ schedule(); });

  var queued=false;
  function schedule(){ if(queued) return; queued=true; Promise.resolve().then(function(){ queued=false; apply(); }); }
  function start(){
    try{ var lo=W.__V2_RI_LATE__&&W.__V2_RI_LATE__.state; if(lo&&lo.order&&lo.order.indexOf('release:timeout')>=0){ S.lateOff=true; return; } }catch(e){}
    started=true; hookForm(); tryForm();
    var h=$('acc-body-summary'), rail=$('studio-tool-rail');
    try{ if(h) new MutationObserver(function(){ if(!applying) schedule(); }).observe(h,{ childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:['style','disabled','hidden'] }); }catch(e){}
    try{ if(rail) new MutationObserver(schedule).observe(rail,{ attributes:true, subtree:true, attributeFilter:['class','aria-selected'] }); }catch(e){}
    try{ new MutationObserver(schedule).observe(D.body,{ attributes:true, attributeFilter:['class'] }); }catch(e){}
    try{ var sp=$('acc-panel-summary'); if(sp) new MutationObserver(schedule).observe(sp,{ attributes:true, attributeFilter:['class'] }); }catch(e){}
    setInterval(function(){ if(on()&&ST()&&ST()._openSection==='summary') schedule(); },500);
    apply();
  }
  function exitBox(){
    var m=D.querySelector('.exit-overlay > .exit-modal'); if(!m||m.getAttribute('role')==='dialog') return;
    var h3=m.querySelector('h3'); m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true'); if(h3){ h3.id='nbRdExitH'; m.setAttribute('aria-labelledby','nbRdExitH'); }
    var lb=D.querySelector('label[for="quoteEmail"]');
    [].forEach.call(m.querySelectorAll('input'),function(i){ var t=i.type==='email'&&lb?String(lb.textContent||'').trim():i.placeholder; if(t&&!i.getAttribute('aria-label')) i.setAttribute('aria-label',t); });
    [].forEach.call(m.querySelectorAll('.exit-err'),function(x){ x.setAttribute('role','alert'); });
  }
  function exitWatch(){ try{ new MutationObserver(exitBox).observe(D.body,{ childList:true }); }catch(e){} exitBox(); }
  if(D.readyState==='loading') D.addEventListener('DOMContentLoaded',exitWatch); else exitWatch();
  if(D.readyState==='loading') D.addEventListener('DOMContentLoaded',start); else start();
})();
void 'nb-s7-p3b-369w1';
(function(){
  var N=window.__NB_S7__; if(!N||typeof N.on!=='function'||typeof N.T7!=='function') return;
  var D=document, DID='nbS7EngDlg', HEX=/^[0-9a-f]{32}$/;
  var KINDS=[['image/jpeg',['jpg','jpeg']],['image/png',['png']],['image/gif',['gif']],['image/webp',['webp']],['image/svg+xml',['svg']],['application/pdf',['pdf']]];
  var E={ img:null, dropped:'', sig:'', focus:null, busy:null, built:false };
  function B(){ try{ return (typeof BUILDER!=='undefined'&&BUILDER)?BUILDER:null; }catch(e){ return null; } }
  function S(){ try{ return (typeof state!=='undefined'&&state)?state:null; }catch(e){ return null; } }
  function SV(){ try{ return (typeof SERVICES!=='undefined'&&SERVICES)?SERVICES:null; }catch(e){ return null; } }
  function BZ(){ try{ return (typeof BUSINESS!=='undefined'&&BUSINESS)?BUSINESS:null; }catch(e){ return null; } }
  function on(){ try{ return !!N.on(); }catch(e){ return false; } }
  function T(k,m){ var t=''; try{ t=N.T7(k,m||{}); }catch(e){} return (typeof t==='string')?t:''; }
  function SL(k,m){ var b=B(), g=b&&b.ui_texts&&b.ui_texts.sleeve, v=g&&g[k], bad=false; if(typeof v!=='string'||!v.trim()) return '';
    v=v.replace(/\{([a-z_]+)\}/g,function(x,n){ var r=m&&m[n]; if(r==null||r===''){ bad=true; return ''; } return nbN(String(r)); }); return bad?'':v; }
  function el(tag,cls,text){ var e=D.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
  function at(e,o){ for(var k in o) if(o[k]!=null) e.setAttribute(k,o[k]); return e; }
  function money(c){ if(c==null||c==='') return ''; c=Number(c); if(!(isFinite(c)&&c>=0&&Math.floor(c)===c)) return ''; return '$'+(c/100).toLocaleString('en-US',{ minimumFractionDigits:2, maximumFractionDigits:2 }); }
  function cents(c){ return (typeof c==='number'&&isFinite(c)&&c>0&&Math.floor(c)===c)?c:null; }
  function cfg(){ var b=B(); return (b&&b.engraving&&Array.isArray(b.engraving.fonts)&&b.engraving.fonts.length)?b.engraving:null; }
  function up(){ var s=SV(), u=s&&s.engraving_upload; return (u&&typeof u.url==='string'&&/^https?:\/\//.test(u.url)&&Number(u.max_bytes)>0&&Number(u.max_files)>0&&allowed(u).length)?u:null; }
  function allowed(u){ var t=Array.isArray(u&&u.types)?u.types.map(function(x){ return String(x).toLowerCase().replace(/^\./,''); }):[];
    return KINDS.filter(function(k){ return t.indexOf(k[0])>=0||k[1].some(function(x){ return t.indexOf(x)>=0; }); }); }
  function noteMax(){ var u=up(), n=u&&Number(u.max_note_length); return (n>0&&Math.floor(n)===n)?n:0; }
  function mb(u){ var m=Number(u.max_bytes)/1048576; return String(Math.round(m*10)/10); }
  function P(){ var p=null; try{ p=typeof N.engPrices==='function'?N.engPrices():null; }catch(e){} if(!p||typeof p!=='object') return { text:null, own:null, custom:null };
    return { text:cents(p.text), own:cents(p.own), custom:cents(p.custom) }; }
  function mto(){ try{ return !!(window.__V2_SB__&&window.__V2_SB__.active()); }catch(e){ return false; } }
  function sent(){ return !!(D.body&&D.body.classList.contains('nb-rd-sent')); }
  function blocked(){ var s=S(), e=(B()||{}).engraving||{}, n=s&&(s.sleeve||s.baseMetal), m=null; if(!n) return '';
    try{ m=DATA.m[n]; }catch(x){} if(!m) return '';
    var g=e.unavailable_sleeve_groups||(e.unavailable_sleeve_group?[e.unavailable_sleeve_group]:[]);
    return (g.indexOf(m.g)>=0||(e.unavailable_sleeve_materials||[]).indexOf(n)>=0)?n:''; }

  function engInput(){ return D.querySelector('#acc-body-summary .engraving-input'); }
  function writeText(text,font){
    var s=S(); if(!s) return;
    if(font!=null){ var f=D.getElementById('engFontSelect');
      if(f&&f.value!==font){ f.value=font; f.dispatchEvent(new Event('change',{ bubbles:true })); }
      if(s.engravingFont!==font) s.engravingFont=font; }
    var i=engInput();
    if(i&&i.value!==text){ i.value=text; i.dispatchEvent(new Event('input',{ bubbles:true })); }
    if((s.engraving||'')!==text) s.engraving=text;
  }

  function what(e){
    if(!e) return '';
    if(e.type==='text') return T('eng_added_text',{ text:e.text, font:e.font });
    if(e.kind==='own') return T('eng_added_own',{ file:e.files[0]&&e.files[0].name });
    var c=T('eng_added_custom'), n=e.files.length;
    return !c?'':(n===1?c+' · '+e.files[0].name:(n>1?[c,T('eng_added_files',{ count:n })].filter(Boolean).join(' · '):c));
  }
  function want(){
    var s=S(), c=cfg(); if(!s||!c||mto()||blocked()) return null;
    var p=P(), t=s.engraving||'';
    if(E.img&&t) E.img=null;
    if(E.img&&!up()) E.img=null;
    var e;
    if(E.img) e={ type:'image', kind:E.img.kind, files:E.img.files.map(function(x){ return x.f; }), note:E.img.note, cents:E.img.kind==='own'?p.own:p.custom };
    else if(t) e={ type:'text', text:t, font:s.engravingFont||c.default_font||'', cents:p.text };
    else return null;
    e.label=what(e).slice(0,80);
    return e;
  }
  function sigOf(e){ return e?JSON.stringify([e.type,e.text||'',e.font||'',e.kind||'',(E.img?E.img.files:[]).map(function(x){ return [x.name,x.size,x.type]; }),e.note||'',e.cents]):''; }
  function sync(force){
    if(!on()) return;
    var b=blocked(), had=N.eng;
    if(b&&(had||E.dropped)) E.dropped=b; else if(!b) E.dropped='';
    if(b||mto()) E.img=null;
    var e=want(), g=sigOf(e);
    if(!force&&g===E.sig) return;
    E.sig=g; N.eng=e;
    try{ if(typeof N.refreshEstimate==='function') N.refreshEstimate(); }catch(x){}
    try{ D.dispatchEvent(new CustomEvent('nb-s7-change',{ detail:{ from:'369w1' } })); }catch(x){}
  }

  function lowest(p){ var u=up(), l=[p.text].concat(u?[p.own,p.custom]:[]).filter(function(x){ return x!=null; }); return l.length?Math.min.apply(null,l):null; }
  function cardSig(){ var e=N.eng, p=P(); return JSON.stringify([E.sig,blocked(),E.dropped,lowest(p),!!up(),sent(),mto(),!!cfg()]); }
  function card(slot){
    var e=N.eng, b=blocked(), c=el('section','nb-s7e-card'), h=el('h3','nb-s7e-h',T('eng_title'));
    h.id='nbS7eH'; at(c,{ 'aria-labelledby':'nbS7eH', 'data-nbs7e':cardSig() }); if(h.textContent) c.appendChild(h);
    var row=el('div','nb-s7e-row'), tx=el('p','nb-s7e-t'), bt=el('span','nb-s7e-btns');
    row.appendChild(tx); row.appendChild(bt); c.appendChild(row);
    if(b){
      tx.textContent=SL('caption_no_engraving')||SL('no_engraving'); tx.classList.add('nb-s7e-no');
      var nt=E.dropped?[SL('engraving_notice',{ sleeve:E.dropped }),SL('engraving_keep',{ base:(S()||{}).baseMetal })].filter(Boolean).join(' '):'';
      if(nt) c.appendChild(at(el('p','nb-s7e-warn',nt),{ role:'note' }));
    } else if(e){
      var w=what(e), pr=money(e.cents);
      tx.textContent=pr?(T('eng_added_price',{ what:w, price:pr })||w):w; tx.classList.add('nb-s7e-added');
      bt.appendChild(button('nb-s7e-link','eng_edit','edit',function(){ openDlg('edit'); }));
      bt.appendChild(button('nb-s7e-link','eng_remove','remove',remove));
    } else {
      var lo=lowest(P());
      tx.textContent=(lo!=null?T('eng_intro',{ price:money(lo) }):'')||T('eng_intro_noprice');
      bt.appendChild(button('nb-s7e-btn','eng_add','add',function(){ openDlg('add'); }));
    }
    if(!tx.textContent) tx.hidden=true;
    slot.textContent=''; slot.appendChild(c);
  }
  function button(cls,key,id,fn){ var t=T(key), x=el('button',cls,t); x.type='button'; x.setAttribute('data-nbs7e-b',id); x.hidden=!t; x.addEventListener('click',fn); return x; }
  function remove(){ E.img=null; E.focus='add'; writeText('',null); sync(false); ensure(); }
  function ensure(){
    var slots=D.querySelectorAll('.nb-s7e-slot[data-nbs7="eng"]');
    if(!slots.length) return;
    var show=on()&&!!cfg()&&!mto()&&!sent();
    if(on()) sync(false);
    var sg=show?cardSig():'';
    Array.prototype.forEach.call(slots,function(s){
      if(!show){ if(s.firstChild) s.textContent=''; s.hidden=true; return; }
      s.hidden=false; css();
      var c=s.querySelector(':scope > .nb-s7e-card');
      if(!c||c.getAttribute('data-nbs7e')!==sg) card(s);
    });
    if(E.focus){ var f=D.querySelector('.nb-s7e-slot [data-nbs7e-b="'+E.focus+'"]'); if(f&&!f.hidden){ E.focus=null; try{ f.focus({ preventScroll:false }); }catch(x){} } }
  }
  var q=false;
  function schedule(){ if(q) return; q=true; setTimeout(function(){ q=false; try{ ensure(); }catch(e){ if(window.console) console.error('summary engraving:',e); } },30); }

  var G={}, R={ kind:'text', img:'own', files:[], err:'', from:null };
  function dlg(){
    if(G.d&&G.d.isConnected) return G.d;
    css();
    var d=el('dialog','nb-s7g'); d.id=DID; at(d,{ 'aria-labelledby':'nbS7gH' });
    var w=el('div','nb-s7g-in'), hd=el('div','nb-s7g-head'), h2=el('h2','nb-s7g-title'); h2.id='nbS7gH';
    G.x=at(el('button','nb-s7g-x','✕'),{ type:'button' }); G.x.addEventListener('click',function(){ closeDlg(); });
    hd.appendChild(h2); hd.appendChild(G.x); G.h2=h2;
    var bd=el('div','nb-s7g-body'); G.body=bd;
    G.q=el('p','nb-s7g-q'); G.q.id='nbS7gQ';
    G.seg=at(el('div','nb-s7g-seg'),{ role:'group', 'aria-labelledby':'nbS7gQ' });
    G.bT=at(el('button','nb-s7g-sb'),{ type:'button', 'data-k':'text' }); G.bI=at(el('button','nb-s7g-sb'),{ type:'button', 'data-k':'image' });
    G.bT.addEventListener('click',function(){ R.kind='text'; R.err=''; paint(); }); G.bI.addEventListener('click',function(){ R.kind='image'; R.err=''; paint(); });
    G.seg.appendChild(G.bT); G.seg.appendChild(G.bI);
    var pt=el('div','nb-s7g-pane'); G.pT=pt;
    G.lF=at(el('label','nb-s7g-lbl'),{ 'for':'nbS7gFont' }); G.font=el('select','nb-s7g-sel'); G.font.id='nbS7gFont';
    G.font.addEventListener('change',function(){ R.font=G.font.value; styleFont(); });
    G.place1=el('p','nb-s7g-small');
    G.lT=at(el('label','nb-s7g-lbl'),{ 'for':'nbS7gText' }); G.text=at(el('input','nb-s7g-inp'),{ type:'text', autocomplete:'off', autocapitalize:'off', enterkeyhint:'done' }); G.text.id='nbS7gText';
    G.text.addEventListener('input',function(){ R.text=G.text.value; if(R.err){ R.err=''; paintErr(); } });
    G.text.addEventListener('keydown',function(ev){ if(ev.key==='Enter'&&!ev.isComposing){ ev.preventDefault(); ok(); } });
    G.text.addEventListener('focus',function(){ setTimeout(function(){ try{ G.text.scrollIntoView({ block:'nearest' }); }catch(x){} },250); });
    [G.lF,G.font,G.place1,G.lT,G.text].forEach(function(x){ pt.appendChild(x); });
    var pi=el('div','nb-s7g-pane'); G.pI=pi;
    G.it=el('p','nb-s7g-lbl'); G.it.id='nbS7gIt';
    var rg=at(el('div','nb-s7g-radios'),{ role:'radiogroup', 'aria-labelledby':'nbS7gIt' });
    G.r={}; ['own','custom'].forEach(function(k){ var l=el('label','nb-s7g-radio'), i=at(el('input'),{ type:'radio', name:'nbS7gKind', value:k }), s1=el('span','nb-s7g-rt'), s2=el('span','nb-s7g-amt');
      i.addEventListener('change',function(){ if(i.checked){ if(R.img!==k){ R.img=k; if(k==='own'&&R.files.length>1) R.files=[]; } R.err=''; paint(); } });
      l.appendChild(i); l.appendChild(s1); l.appendChild(s2); rg.appendChild(l); G.r[k]={ l:l, i:i, t:s1, a:s2 }; });
    G.place2=el('p','nb-s7g-small');
    G.file=at(el('input','nb-s7g-file'),{ type:'file' }); G.file.id='nbS7gFile';
    G.lFile=at(el('label','nb-s7g-pick'),{ 'for':'nbS7gFile' }); G.lFileT=el('span'); G.lFile.appendChild(at(el('span','nb-s7g-plus','+'),{ 'aria-hidden':'true' })); G.lFile.appendChild(G.lFileT);
    G.file.addEventListener('change',function(){ var l=Array.prototype.slice.call(G.file.files||[]); G.file.value=''; if(l.length) pick(l); });
    G.help=el('p','nb-s7g-help'); G.help.id='nbS7gHelp'; G.file.setAttribute('aria-describedby','nbS7gHelp');
    G.list=at(el('ul','nb-s7g-files'),{ 'aria-live':'polite' });
    G.lN=at(el('label','nb-s7g-lbl'),{ 'for':'nbS7gNote' }); G.note=el('textarea','nb-s7g-note'); G.note.id='nbS7gNote'; G.note.rows=3;
    G.note.addEventListener('input',function(){ R.note=G.note.value; if(R.err){ R.err=''; paintErr(); } });
    G.after=el('p','nb-s7g-small');
    [G.it,rg,G.place2,G.file,G.lFile,G.help,G.list,G.lN,G.note,G.after].forEach(function(x){ pi.appendChild(x); });
    [G.q,G.seg,pt,pi].forEach(function(x){ bd.appendChild(x); });
    var ft=el('div','nb-s7g-foot'); G.err=at(el('p','nb-s7g-err'),{ role:'alert' }); G.ok=at(el('button','nb-s7g-ok'),{ type:'button' });
    G.ok.addEventListener('click',ok); ft.appendChild(G.err); ft.appendChild(G.ok);
    w.appendChild(hd); w.appendChild(bd); w.appendChild(ft); d.appendChild(w);
    d.addEventListener('cancel',function(ev){ ev.preventDefault(); closeDlg(); });
    d.addEventListener('close',function(){ done(); });
    d.addEventListener('click',function(ev){ if(ev.target===d){ var r=d.getBoundingClientRect(), x=ev.clientX, y=ev.clientY; if(x<r.left||x>r.right||y<r.top||y>r.bottom) closeDlg(); } });
    d.addEventListener('keydown',trap);
    D.body.appendChild(d); G.d=d;
    return d;
  }
  function styleFont(){ var c=cfg(), st=c&&c.font_stacks&&c.font_stacks[G.font.value]; G.font.style.fontFamily=st||''; G.text.style.fontFamily=st||''; }
  function trap(ev){
    if(ev.key!=='Tab') return;
    var l=Array.prototype.filter.call(G.d.querySelectorAll('button,input,select,textarea'),function(x){ return !x.disabled&&x.tabIndex>=0&&!x.closest('.nb-s7g-hook')&&!x.closest('[hidden]')&&(x===G.file||x.getClientRects().length)&&!(x.type==='radio'&&!x.checked); });
    if(!l.length) return;
    var a=D.activeElement, i=l.indexOf(a);
    if(ev.shiftKey&&(i<=0)){ ev.preventDefault(); l[l.length-1].focus(); }
    else if(!ev.shiftKey&&(i<0||i===l.length-1)){ ev.preventDefault(); l[0].focus(); }
  }
  function texts(){
    var c=cfg(), u=up(), p=P(), z=BZ()||{};
    G.h2.textContent=T('dlg_title'); G.x.setAttribute('aria-label',T('dlg_close')||G.x.textContent);
    var aria=T('dlg_aria'); if(aria) G.d.setAttribute('aria-description',aria);
    G.q.textContent=T('dlg_q'); G.q.hidden=!u||!G.q.textContent; G.seg.hidden=!u;
    G.bT.textContent=T('dlg_text'); G.bI.textContent=T('dlg_image');
    G.lF.textContent=T('dlg_font'); G.place1.textContent=G.place2.textContent=T('dlg_place');
    G.lT.textContent=T('dlg_text_label'); G.text.placeholder=T('dlg_text_ph');
    if(c&&Number(c.max_length)>0) G.text.maxLength=Number(c.max_length); else G.text.removeAttribute('maxlength');
    if(c&&G.font.getAttribute('data-f')!==c.fonts.join('|')){ G.font.textContent=''; G.font.setAttribute('data-f',c.fonts.join('|'));
      c.fonts.forEach(function(f){ var o=el('option',null,f); o.value=f; var st=c.font_stacks&&c.font_stacks[f]; if(st) o.style.fontFamily=st; G.font.appendChild(o); }); }
    G.it.textContent=T('dlg_img_type');
    G.r.own.t.textContent=T('dlg_img_own'); G.r.custom.t.textContent=T('dlg_img_custom');
    G.r.own.a.textContent=money(p.own); G.r.custom.a.textContent=money(p.custom);
    G.help.textContent=u?T('dlg_file_help',{ mb:mb(u) }):'';
    G.after.textContent=T('dlg_after',{ proc_min:z.engraving_process_business_days_min, proc_max:z.engraving_process_business_days_max });
    [G.place1,G.place2,G.after,G.help,G.it].forEach(function(x){ x.hidden=!x.textContent; });
    if(u){ var ex=[]; allowed(u).forEach(function(k){ k[1].forEach(function(x){ ex.push('.'+x); }); ex.push(k[0]); }); G.file.accept=ex.join(','); }
    var nm=noteMax(); if(nm) G.note.maxLength=nm; else G.note.removeAttribute('maxlength');
  }
  function paint(){
    var u=up(), p=P(), img=R.kind==='image'&&!!u, cu=R.img==='custom';
    if(!u) R.kind='text';
    G.bT.setAttribute('aria-pressed',img?'false':'true'); G.bI.setAttribute('aria-pressed',img?'true':'false');
    G.pT.hidden=img; G.pI.hidden=!img;
    G.r.own.i.checked=!cu; G.r.custom.i.checked=cu;
    G.r.own.l.classList.toggle('nb-s7g-on',!cu); G.r.custom.l.classList.toggle('nb-s7g-on',cu);
    G.lFileT.textContent=T(cu?'dlg_file_custom':'dlg_file_own'); G.file.multiple=cu;
    G.lN.textContent=T(cu?'dlg_note_custom':'dlg_note_own');
    G.list.textContent=''; R.files.forEach(function(x,i){ var li=el('li','nb-s7g-fi'); li.appendChild(el('span','nb-s7g-fn',x.name));
      var rt=T('eng_remove'); if(rt){ var b=at(el('button','nb-s7g-frm',rt),{ type:'button', 'aria-label':rt+' '+x.name, 'data-i':String(i) });
        b.addEventListener('click',function(){ R.files.splice(i,1); R.err=''; paint(); var n=G.list.querySelectorAll('.nb-s7g-frm'); try{ (n[Math.min(i,n.length-1)]||G.file).focus(); }catch(e){} }); li.appendChild(b); }
      G.list.appendChild(li); }); G.list.hidden=!R.files.length;
    var pr=money(img?(cu?p.custom:p.own):p.text);
    G.ok.textContent=(pr?T('dlg_ok',{ price:pr }):'')||T('dlg_ok_noprice');
    paintErr(); fit();
  }
  function paintErr(){ G.err.textContent=R.err||''; G.err.hidden=!R.err; }
  function fit(){ var d=G.d; if(!isOpen(d)) return; var v=window.visualViewport, h=v?v.height:window.innerHeight, t=v?v.offsetTop:0;
    d.style.setProperty('--nb-s7g-h',Math.round(h)+'px'); d.style.setProperty('--nb-s7g-t',Math.round(t)+'px'); }
  if(window.visualViewport){ window.visualViewport.addEventListener('resize',fit); window.visualViewport.addEventListener('scroll',fit); }
  window.addEventListener('resize',fit);

  function isOpen(d){ return !!d&&d.hasAttribute('open'); }
  function fkey(ev){ if(ev.key==='Escape'||ev.key==='Esc'){ ev.preventDefault(); ev.stopPropagation(); closeDlg(); } else if(!G.d.contains(ev.target)) trap(ev); }
  function ffoc(ev){ if(!G.d.contains(ev.target)) try{ G.x.focus({ preventScroll:true }); }catch(x){} }
  function fall(d){
    if(!G.bk){ G.bk=el('div','nb-s7g-bk'); G.bk.addEventListener('click',function(ev){ if(ev.target===G.bk) closeDlg(); }); D.body.appendChild(G.bk); G.bk.appendChild(d); at(d,{ role:'dialog', 'aria-modal':'true' }); }
    G.bk.hidden=false; d.setAttribute('open',''); window.addEventListener('keydown',fkey,true); D.addEventListener('focusin',ffoc,true);
  }
  function unfall(d){ window.removeEventListener('keydown',fkey,true); D.removeEventListener('focusin',ffoc,true); G.bk.hidden=true; d.removeAttribute('open'); done(); }
  function openDlg(from){
    if(!on()||blocked()||!cfg()) return;
    var d=dlg(); if(isOpen(d)) return;
    var s=S()||{}, c=cfg(), e=N.eng;
    R.from=from; R.err='';
    R.kind=(e&&e.type==='image')?'image':'text';
    R.text=(e&&e.type==='text')?e.text:'';
    R.font=(s.engravingFont&&c.fonts.indexOf(s.engravingFont)>=0)?s.engravingFont:(c.default_font||c.fonts[0]);
    R.img=E.img?E.img.kind:'own'; R.files=E.img?E.img.files.slice():[]; R.note=E.img?E.img.note:'';
    texts(); G.text.value=R.text; G.font.value=R.font; styleFont(); G.note.value=R.note;
    paint();
    try{ d.showModal(); }catch(x){ fall(d); }
    fit(); hPush();
    var f=!G.seg.hidden?(R.kind==='image'?G.bI:G.bT):G.font;
    setTimeout(function(){ try{ f.focus({ preventScroll:true }); }catch(x){} },0);
  }
  var HS={ tok:null, skip:0 };
  function hPush(){
    var s=history.state; if(HS.tok&&s&&s.nbS7g===HS.tok) return;
    var tok='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,8), c={}; if(s&&typeof s==='object') for(var k in s) c[k]=s[k];
    c.nbS7g=tok; try{ history.pushState(c,''); HS.tok=tok; }catch(e){ HS.tok=null; }
  }
  function hBack(){ var s=history.state, t=HS.tok; HS.tok=null; if(t&&s&&s.nbS7g===t){ HS.skip++; try{ history.back(); }catch(e){ HS.skip--; } } }
  window.addEventListener('popstate',function(ev){
    var s=ev.state, mine=!!(s&&typeof s==='object'&&s.nbS7g);
    if(HS.skip>0){ HS.skip--; if(!mine) return; }
    if(isOpen(G.d)){ if(mine&&s.nbS7g===HS.tok) return; HS.tok=null; closeDlg(true); return; }
    if(mine){ HS.skip++; try{ history.back(); }catch(e){ HS.skip--; } }
  });
  function closeDlg(fromPop){ var d=G.d; if(!d) return; if(!fromPop) hBack(); if(G.bk&&!G.bk.hidden) unfall(d); else if(isOpen(d)){ try{ d.close(); }catch(x){ d.removeAttribute('open'); done(); } } else done(); }
  function done(){
    if(HS.tok) hBack();
    var k=E.focus||(N.eng?'edit':'add'); E.focus=k; schedule();
  }

  function ext(n){ var m=/\.([A-Za-z0-9]+)$/.exec(String(n||'')); return m?m[1].toLowerCase():''; }
  function sniff(f){
    return new Promise(function(y,n){ var r=new FileReader(); r.onload=function(){ y(r.result); }; r.onerror=n; r.readAsArrayBuffer(f.slice(0,512));   }).then(function(ab){
      var b=new Uint8Array(ab), s=''; for(var i=0;i<b.length;i++) s+=String.fromCharCode(b[i]);
      if(b[0]===0xFF&&b[1]===0xD8&&b[2]===0xFF) return 'image/jpeg';
      if(s.slice(0,8)==='\x89PNG\r\n\x1a\n') return 'image/png';
      if(s.slice(0,6)==='GIF87a'||s.slice(0,6)==='GIF89a') return 'image/gif';
      if(s.slice(0,4)==='RIFF'&&s.slice(8,12)==='WEBP') return 'image/webp';
      if(s.slice(0,5)==='%PDF-') return 'application/pdf';
      if(b[0]===0xEF&&b[1]===0xBB&&b[2]===0xBF) return '';
      var t=s.replace(/^[\t\n\r ]+/,'');
      if(t.slice(0,5)==='<?xml'||t.slice(0,4)==='<svg') return 'image/svg+xml';
      return '';
    },function(){ return ''; });
  }
  function hname(n,x){ var t=String(n||'').replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g,'').replace(/[\/\\:*?"<>|]/g,'_').replace(/^[\s.]+|\s+$/g,'');
    if(!t||t.length>120){ var e=x?'.'+x:''; t=(t.replace(/\.[^.]*$/,'')||'file').slice(0,120-e.length)+e; }
    try{ return encodeURIComponent(t); }catch(err){ return encodeURIComponent(t.replace(/[\ud800-\udfff]/g,'_')); } }
  function pick(list){
    var u=up(); if(!u) return;
    var cu=R.img==='custom', max=cu?Number(u.max_files):1, kinds=allowed(u);
    if(list.length>max){ R.err=cu?T('err_files_max',{ n:max }):T('err_file'); paint(); return; }
    var mx=Number(u.max_bytes);
    Promise.all(list.map(function(f){
      var x=ext(f.name), k=kinds.filter(function(q){ return q[1].indexOf(x)>=0; })[0];
      if(!k) return Promise.resolve({ bad:'type' });
      if(!(f.size>0)) return Promise.resolve({ bad:'type' });
      if(f.size>mx) return Promise.resolve({ bad:'big' });
      return sniff(f).then(function(t){ return t===k[0]?{ f:f, name:f.name, size:f.size, type:t, hname:hname(f.name,x), id:null }:{ bad:'type' }; });
    })).then(function(r){
      var bad=r.filter(function(x){ return x.bad; })[0];
      if(bad){ R.err=bad.bad==='big'?T('err_file_big',{ mb:mb(u) }):T('err_file_type'); paint(); return; }
      R.files=r; R.err=''; paint();
    });
  }

  function ok(){
    var u=up(), c=cfg(); if(!c) return;
    if(R.kind==='image'&&u){
      var cu=R.img==='custom', note=String(G.note.value||'').trim(), nm=noteMax();
      if(nm&&note.length>nm) note=note.slice(0,nm).trim();
      if(cu&&!note){ R.err=T('err_custom'); paint(); try{ G.note.focus(); }catch(x){} return; }
      if(!cu&&R.files.length!==1){ R.err=T('err_file'); paint(); try{ G.file.focus(); }catch(x){} return; }
      if(R.files.length>Number(u.max_files)){ R.err=T('err_files_max',{ n:Number(u.max_files) }); paint(); return; }
      E.img={ kind:cu?'custom':'own', files:R.files.slice(), note:note };
      writeText('',null);
    } else {
      var t=String(G.text.value||'').trim(), f=G.font.value;
      if(!t){ R.err=T('err_text'); paint(); try{ G.text.focus(); }catch(x){} return; }
      E.img=null; writeText(t,f);
    }
    E.focus='edit'; sync(false); closeDlg();
  }

  function hpass(force){ var X=window.__NB_HC__; try{ if(X&&typeof X.enabled==='function'&&X.enabled()&&typeof X.pass==='function') return X.pass(!!force); }catch(e){} return Promise.resolve(null); }
  function wait(){ var u=up()||{}, s=SV()||{}, a=Number(u.timeout_seconds), w=Number(s.wait_banner_seconds); return (a>0?a:(w>0?w*4:60))*1000; }
  function one(x,u,again,sg){
    return hpass(again).then(function(p){
      if(sg&&sg.aborted) return null;
      var h={ 'Content-Type':x.type, 'X-File-Name':x.hname }; if(p) h['X-Human-Pass']=p;
      return window.fetch(u.url,{ method:'POST', headers:h, body:x.f, credentials:'omit', signal:sg||undefined }).then(function(r){
        return r.json().catch(function(){ return {}; }).then(function(j){ j=j||{};
          if(r.ok&&j.ok===true&&typeof j.id==='string'&&HEX.test(j.id)) return j.id;
          if(r.status===403&&j.error==='human_check_failed'&&!again) return one(x,u,true,sg);
          return null; });
      },function(){ return null; });
    }).catch(function(){ return null; });
  }
  function run(){
    if(E.busy) return E.busy;
    var st=N.state&&typeof N.state==='object'?N.state:null, e=N.eng, im=E.img, u=up();
    if(!e||e.type!=='image'||!im){ if(st) st.engUploadFailed=false; return Promise.resolve({ ids:[], failed:false }); }
    var l=im.files, ms=wait(), stops=[], mine=null;
    mine=E.busy=Promise.all(l.map(function(x){
      if(x.id||!u) return Promise.resolve(x.id||null);
      var ac=typeof AbortController==='function'?new AbortController():null, tm=null, rel=null;
      var lim=new Promise(function(ok){ rel=ok; tm=setTimeout(function(){ try{ if(ac) ac.abort(); }catch(e){} ok(null); },ms); });
      stops.push(function(){ clearTimeout(tm); try{ if(ac) ac.abort(); }catch(e){} rel(null); });
      return Promise.race([one(x,u,false,ac?ac.signal:null),lim]).then(function(id){ clearTimeout(tm); if(id) x.id=id; return id; },function(){ clearTimeout(tm); return null; });
    })).then(function(){
      var ids=l.map(function(x){ return x.id; }).filter(Boolean), f=(!u&&l.length>0)||ids.length!==l.length;
      if(st) st.engUploadFailed=f; if(E.busy===mine){ E.busy=null; E.stops=null; } return { ids:ids, failed:f };
    },function(){ if(E.busy===mine){ E.busy=null; E.stops=null; } if(st) st.engUploadFailed=true; return { ids:[], failed:true }; });
    E.stops=stops;
    return mine;
  }
  function cancel(){ var s=E.stops; E.stops=null; E.busy=null; if(s) s.forEach(function(f){ try{ f(); }catch(e){} }); }
  if(!N.uploads||typeof N.uploads!=='object') N.uploads={};
  N.uploads.run=run; N.uploads.cancel=cancel;

  function css(){
    if(E.built||D.getElementById('nbS7eCss')){ E.built=true; return; } E.built=true;
    var s=el('style'); s.id='nbS7eCss';
    s.textContent=
      '.nb-s7e-slot[hidden]{display:none}'
     +'.nb-s7e-card{background:var(--nb-card);border:1px solid var(--nb-line);border-radius:var(--nb-r-md);padding:14px 16px;display:grid;gap:8px;color:var(--nb-ink)}'
     +'.nb-s7e-h{margin:0;font-size:16px;font-weight:var(--nb-w-bold,600);color:var(--nb-ink)}'
     +'.nb-s7e-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}'
     +'.nb-s7e-t{margin:0;flex:1 1 180px;font-size:14px;line-height:1.45;color:var(--nb-ink2);overflow-wrap:anywhere}'
     +'.nb-s7e-t.nb-s7e-added{color:var(--nb-ink);font-weight:var(--nb-w-bold,600)}'
     +'.nb-s7e-no{color:var(--nb-warn);font-weight:var(--nb-w-bold,600)}'
     +'.nb-s7e-warn{margin:0;padding:8px 10px;border-radius:var(--nb-r-sm);background:var(--nb-warn-bg);color:var(--nb-warn);font-size:13.5px;line-height:1.45}'
     +'.nb-s7e-btns{display:flex;gap:4px;flex:none}'
     +'.nb-s7e-btn{min-height:var(--nb-tap,44px);min-width:130px;padding:0 16px;border:1.5px solid var(--nb-accent);border-radius:var(--nb-r-btn);background:var(--nb-card);color:var(--nb-accent);font:inherit;font-size:15px;font-weight:var(--nb-w-bold,600);cursor:pointer}'
     +'.nb-s7e-btn:hover{background:var(--nb-sel)}'
     +'.nb-s7e-link{min-height:var(--nb-tap,44px);padding:0 10px;border:0;border-radius:var(--nb-r-sm);background:none;color:var(--nb-accent);font:inherit;font-size:14px;font-weight:var(--nb-w-bold,600);cursor:pointer}'
     +'.nb-s7e-btn:focus-visible,.nb-s7e-link:focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}'
     +'#nbS7EngDlg{position:fixed;left:0;right:0;top:calc(var(--nb-s7g-t,0px) + 12px);bottom:auto;margin:0 auto;width:min(520px,calc(100vw - 24px));max-width:none;max-height:calc(var(--nb-s7g-h,100vh) - 24px);padding:0;border:1px solid var(--nb-line);border-radius:var(--nb-r-lg);background:var(--nb-card);color:var(--nb-ink);box-shadow:var(--nb-shadow);overflow:hidden;box-sizing:border-box}'
     +'#nbS7EngDlg[open]{display:flex;flex-direction:column}'
     +'#nbS7EngDlg::backdrop{background:rgba(21,24,35,.55)}'
     +'.nb-s7g-bk{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483001;background:rgba(21,24,35,.55)}.nb-s7g-bk[hidden]{display:none}'
     +'.nb-s7e-no::first-letter{text-transform:uppercase}'
     +'.nb-s7g-in{display:flex;flex-direction:column;min-height:0;flex:1 1 auto;max-height:inherit}'
     +'.nb-s7g-head{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 10px 4px 18px;flex:none}'
     +'.nb-s7g-title{margin:0;font-size:19px;font-weight:var(--nb-w-bold,600)}'
     +'.nb-s7g-x{min-width:44px;min-height:44px;border:0;border-radius:var(--nb-r-sm);background:none;color:var(--nb-ink2);font-size:18px;cursor:pointer}'
     +'.nb-s7g-body{display:grid;gap:12px;padding:4px 18px 12px;overflow:auto;overscroll-behavior:contain;min-height:0;flex:1 1 auto}'
     +'.nb-s7g-pane{display:grid;gap:10px}.nb-s7g-pane[hidden],.nb-s7g-seg[hidden]{display:none}'
     +'.nb-s7g-q,.nb-s7g-small,.nb-s7g-help{margin:0;font-size:13.5px;line-height:1.45;color:var(--nb-ink2)}'
     +'.nb-s7g-lbl{margin:0;font-size:14px;font-weight:var(--nb-w-bold,600);color:var(--nb-ink)}'
     +'.nb-s7g-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
     +'.nb-s7g-sb{min-height:46px;border:1.5px solid var(--nb-line2);border-radius:var(--nb-r-btn);background:var(--nb-card);color:var(--nb-ink);font:inherit;font-size:15px;font-weight:var(--nb-w-bold,600);cursor:pointer}'
     +'.nb-s7g-sb[aria-pressed="true"]{border-color:var(--nb-accent);background:var(--nb-sel);box-shadow:inset 0 0 0 1px var(--nb-accent)}'
     +'.nb-s7g-sel,.nb-s7g-inp,.nb-s7g-note{width:100%;box-sizing:border-box;min-height:var(--nb-input,48px);padding:10px 12px;border:1.5px solid var(--nb-line2);border-radius:var(--nb-r-btn);background:var(--nb-card);color:var(--nb-ink);font:inherit;font-size:16px}'
     +'.nb-s7g-note{min-height:88px;resize:vertical}'
     +'.nb-s7g-radios{display:grid;gap:8px}'
     +'.nb-s7g-radio{display:flex;align-items:center;gap:10px;min-height:48px;padding:6px 12px;border:1.5px solid var(--nb-line2);border-radius:var(--nb-r-btn);font-size:14.5px;font-weight:var(--nb-w-bold,600);cursor:pointer;box-sizing:border-box}'
     +'.nb-s7g-radio.nb-s7g-on{border-color:var(--nb-accent);background:var(--nb-sel)}'
     +'.nb-s7g-radio input{width:20px;height:20px;margin:0;flex:none;accent-color:var(--nb-accent)}'
     +'.nb-s7g-rt{flex:1 1 auto}.nb-s7g-amt{margin-left:auto;white-space:nowrap}.nb-s7g-amt:empty{display:none}'
     +'.nb-s7g-file{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden;clip:rect(0 0 0 0)}'
     +'.nb-s7g-pick{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 14px;border:1.5px dashed var(--nb-accent);border-radius:var(--nb-r-btn);background:var(--nb-card);color:var(--nb-accent);font-size:15px;font-weight:var(--nb-w-bold,600);cursor:pointer;box-sizing:border-box}'
     +'.nb-s7g-plus{font-size:20px;line-height:1}'
     +'.nb-s7g-file:focus-visible+.nb-s7g-pick,.nb-s7g-sel:focus,.nb-s7g-inp:focus,.nb-s7g-note:focus,.nb-s7g-sb:focus-visible,.nb-s7g-x:focus-visible,.nb-s7g-ok:focus-visible,.nb-s7g-radio input:focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}'
     +'.nb-s7g-files{margin:0;padding:0;list-style:none;display:grid;gap:4px;font-size:14px;color:var(--nb-ink);overflow-wrap:anywhere}.nb-s7g-files[hidden]{display:none}'
     +'.nb-s7g-fi{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-left:10px;border-left:3px solid var(--nb-line2)}.nb-s7g-fn{min-width:0;flex:1 1 auto}'
     +'.nb-s7g-frm{flex:none;min-height:44px;padding:0 10px;border:0;border-radius:var(--nb-r-sm);background:none;color:var(--nb-accent);font:inherit;font-size:14px;font-weight:var(--nb-w-bold,600);cursor:pointer}.nb-s7g-frm:focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}'
     +'.nb-s7g-foot{display:grid;gap:8px;padding:10px 18px 16px;border-top:1px solid var(--nb-line);flex:none;background:var(--nb-card)}'
     +'.nb-s7g-err{margin:0;padding:8px 10px;border-radius:var(--nb-r-sm);background:var(--nb-err-bg);color:var(--nb-err);font-size:14px;font-weight:var(--nb-w-bold,600)}.nb-s7g-err[hidden]{display:none}'
     +'.nb-s7g-ok{min-height:50px;border:0;border-radius:var(--nb-r-btn);background:var(--nb-accent);color:var(--nb-on-accent,#fff);font:inherit;font-size:16px;font-weight:var(--nb-w-bold,600);cursor:pointer}'
     +'@media (min-width:768px) and (min-height:560px){#nbS7EngDlg{top:calc(var(--nb-s7g-t,0px) + 50%);transform:translateY(-50%)}}';
    (D.head||D.documentElement).appendChild(s);
  }

  function repaintPrices(){ if(!isOpen(G.d)) return; var p=P(); G.r.own.a.textContent=money(p.own); G.r.custom.a.textContent=money(p.custom); paint(); }
  D.addEventListener('nb-s7-change',function(ev){ if(ev&&ev.detail&&ev.detail.from==='369w1') return; try{ repaintPrices(); }catch(e){} schedule(); });
  D.addEventListener('change',function(){ if(on()) schedule(); },true);
  function start(){
    var h=D.getElementById('acc-body-summary');
    try{ if(h) new MutationObserver(function(rs){ for(var i=0;i<rs.length;i++){ var t=rs[i].target; if(t&&t.closest&&t.closest('.nb-s7e-slot')) continue; schedule(); return; } }).observe(h,{ childList:true, subtree:true }); }catch(e){}
    try{ new MutationObserver(schedule).observe(D.body,{ attributes:true, attributeFilter:['class'] }); }catch(e){}
    schedule();
  }
  if(D.readyState==='loading') D.addEventListener('DOMContentLoaded',start); else start();
  N.engCard={ ensure:ensure, open:openDlg, close:closeDlg, state:E };
})();
(function(){
  var X=window.__NB_S7__; if(!X||typeof X.on!=='function') return;
  var ORIGINS=['https://jewelrybyjohan.com','https://www.jewelrybyjohan.com','https://jewelry-by-johan.myshopify.com'];
  var HOSTS=['jewelrybyjohan.com','www.jewelrybyjohan.com','jewelry-by-johan.myshopify.com'];
  var NB_S7_REVIEWS={ score:'4.9 out of 5', count:'· 3,592 reviews', list:[
    ['Angela T.', "Jewelry by Johan is superb to work with! From the quality of the product, the workmanship, responsiveness and superior customer service, our entire experience was exceptional!"],
    ['Susan E.', "Great customer service, communication and quality product. I highly recommend Johan for unique and personal jewelry."],
    ['Shella J.', "This is a top-notch company that delivers exactly as they say they will, with the best quality jewelry and service. The whole process was great, and I wouldn’t hesitate to purchase from them again. My ring is beautiful and well made. It arrived earlier than anticipated. They answered all of my questions and were all around excellent to work with. I highly recommend them!"],
    ['Sheena P.', "I was really impressed with the customer service and how easy the process was to customize my husband's anniversary ring. We celebrated 10 years this last week and he loves his new alt-ring! Thank you for making this so easy and making sure we got the perfect fit! I also feel reassured by the continuing service and warrantee that came with the ring."],
    ['Brandon S.', "I really can't say enough about the courtesy and professionalism of Johan's customer service. Not only is the jewelry unique and beautiful, the people behind it are equally amazing. I recommend them to anyone and everyone."],
    ['Leif R.', "This was our first time using Jewelry by Johan. It was totally seamless. They really take the time to measure your finger and ensure that what you order is correct and looks wonderful. I would not hesitate to order from them again."],
    ['Gwyn S.', "I cannot express enough how happy I am with not only the ring i had made for my fiancé, but also the incredible customer service we received from start to finish. They worked with us on customizing the ring to a 7mm, I called several times as I was a bit nervous ordering online. . and they were great. They made the whole process so easy. The ring itself is gorgeous, but even the small details were beautiful. From the packaging, the certificates that came shipped with it, the engraving. . everything was exquisite."],
    ['Joanny', "Amazing shop with amazing service! I custom ordered a ring and the team was very kind and easy to work with, they made it just as requested and gave me solid advice! Love love love!!!"],
    ['Michael C.', "The team members were fantastic. Some of the best vendors and support staff that I've ever worked with."],
    ['Marilou M.', "The ring is amazing, made of good quality materials, and the client support is exceptional. Would buy again from this jeweler!"]
  ] };
  var REV_AT=Math.floor(Math.random()*NB_S7_REVIEWS.list.length);
  var framed=true; try{ framed=window.parent!==window; }catch(e){ framed=true; }
  var G={ origin:null, host:null, hostSig:'', asked:false, booted:false, est:null, disp:null, timer:null, emailBtn:null,
    tick:{ m:false, d:false }, shown:{ m:false, d:false }, chk:{}, cur:'', subscribed:false, done:(typeof WeakSet==='function')?{ u:new WeakSet(), n:new WeakSet() }:null };

  function on(){ try{ return !!X.on(); }catch(e){ return false; } }
  function T(k,m){ var v=''; try{ v=X.T7(k,m); }catch(e){ v=''; } return (typeof v==='string'&&v.trim())?v:''; }
  function SV(){ try{ return (typeof SERVICES!=='undefined'&&SERVICES)?SERVICES:null; }catch(e){ return null; } }
  function BZ(){ try{ return (typeof BUSINESS!=='undefined'&&BUSINESS)?BUSINESS:null; }catch(e){ return null; } }
  function el(tag,cls,text){ var e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
  function txt(e,t){ if(e&&e.textContent!==t) e.textContent=t; }
  function hide(e,v){ if(e&&e.hidden!==!!v) e.hidden=!!v; }
  function attr(e,k,v){ if(!e) return; if(v==null){ if(e.hasAttribute(k)) e.removeAttribute(k); } else if(e.getAttribute(k)!==v) e.setAttribute(k,v); }
  function fieldsObj(){ if(!X.fields||typeof X.fields!=='object') X.fields={}; return X.fields; }

  function isInt(v,lo,hi){ return typeof v==='number'&&isFinite(v)&&Math.floor(v)===v&&v>=lo&&v<=hi; }
  function str(v,lo,hi){ if(typeof v!=='string') return null; var t=v.replace(/[​-‏‪-‮⁠-⁤⁦-⁩﻿؜]/g,'').trim(); return (t.length>=lo&&t.length<=hi&&!/[\u0000-\u001f\u007f<>]/.test(t))?t:null; }
  function url(v){ if(typeof v!=='string'||v.length>2000) return null; var u; try{ u=new URL(v); }catch(e){ return null; }
    return (u.protocol==='https:'&&HOSTS.indexOf(u.hostname)>=0&&!u.username&&!u.password&&!u.port)?u.href:null; }
  function phone(v){ return (typeof v==='string'&&/^\+\d{8,15}$/.test(v))?v:null; }
  function epoch(v){ return typeof v==='number'&&isFinite(v)&&v>=0&&v<1e11; }
  function oneSale(s){
    if(!s||typeof s!=='object'||Array.isArray(s)) return null;
    var h=str(s.headline,1,60), d=s.showEndDateDaysBefore;
    if(d==null) d=0; else if(!isInt(d,0,60)) return null;
    if(!h||!isInt(s.percent,1,90)||!epoch(s.startsAtEpoch)||!epoch(s.endsAtEpoch)||!(s.endsAtEpoch>s.startsAtEpoch)) return null;
    return { percent:s.percent, startsAtEpoch:s.startsAtEpoch, endsAtEpoch:s.endsAtEpoch, headline:h, showEndDateDaysBefore:d, replacesMemberOffer:s.replacesMemberOffer===true };
  }
  var KINDS=[['own','Provide your own image'],['custom','Request a custom image design']];
  function engraving(e){
    if(!e||typeof e!=='object'||Array.isArray(e)) return null; var o={};
    if(e.text&&typeof e.text==='object'&&isInt(e.text.priceCents,0,100000)) o.text={ priceCents:e.text.priceCents };
    var vs=e.image&&typeof e.image==='object'?e.image.variants:null;
    if(Array.isArray(vs)&&vs.length>=1&&vs.length<=20){
      KINDS.forEach(function(k){ var p=null, bad=false, any=false;
        vs.forEach(function(v){ var t=v&&typeof v==='object'?str(v.title,1,120):null; if(!t||t.indexOf(k[1])!==0) return; any=true;
          if(!isInt(v.priceCents,0,100000)||(p!=null&&p!==v.priceCents)) bad=true; else p=v.priceCents; });
        if(any&&!bad&&p!=null) o[k[0]]=p; });
    }
    return (o.text||o.own!=null||o.custom!=null)?o:null;
  }
  function validHost(h){
    if(!h||typeof h!=='object'||Array.isArray(h)||h.version!==1) return null;
    var o={ version:1 };
    ['pageUrl','shopUrl','privacyUrl','backUrl'].forEach(function(k){ var u=url(h[k]); if(u) o[k]=u; });
    var p=phone(h.phone); if(p) o.phone=p;
    var m=str(h.memberOfferText,1,80); if(m) o.memberOfferText=m;
    if(Array.isArray(h.sales)){ var ss=[]; h.sales.slice(0,20).forEach(function(s){ var v=oneSale(s); if(v) ss.push(v); }); o.sales=ss; }
    var e=engraving(h.engraving); if(e) o.engraving=e;
    return o;
  }
  function freeze(o){ if(o&&typeof o==='object'){ Object.keys(o).forEach(function(k){ freeze(o[k]); }); try{ Object.freeze(o); }catch(e){} } return o; }

  function nowS(){ return Math.floor(Date.now()/1000); }
  function endText(end){ var d=new Date(end*1000);
    try{ return new Intl.DateTimeFormat('en-US',{ month:'short', day:'numeric', timeZone:'America/Chicago' }).format(d); }
    catch(e){ try{ return d.toLocaleDateString('en-US',{ month:'short', day:'numeric' }); }catch(e2){ return ''; } } }
  function active(){ var h=G.host, n=nowS(), best=null; if(!h||!h.sales) return null;
    h.sales.forEach(function(s){ if(s.startsAtEpoch<=n&&n<=s.endsAtEpoch&&(!best||s.startsAtEpoch>best.startsAtEpoch)) best=s; }); return best; }
  function sale(){ if(!on()) return null; var s=active(); if(!s) return null;
    return { name:s.headline, percent:s.percent, endsAtEpoch:s.endsAtEpoch, showEnd:nowS()>=s.endsAtEpoch-s.showEndDateDaysBefore*86400, endText:endText(s.endsAtEpoch), replacesMemberOffer:s.replacesMemberOffer }; }
  function noMember(){ var s=sale(); return !!(s&&s.replacesMemberOffer===true); }
  function engPrices(){ if(!on()||!G.host||!G.host.engraving) return null; var e=G.host.engraving;
    var r={ text:e.text?e.text.priceCents:null, own:e.own!=null?e.own:null, custom:e.custom!=null?e.custom:null };
    return (r.text==null&&r.own==null&&r.custom==null)?null:r; }
  X.host=null; X.sale=sale; X.engPrices=engPrices;

  function post(msg){ if(!G.origin) return false; try{ window.parent.postMessage(msg,G.origin); return true; }catch(e){ return false; } }
  function ask(){ if(!framed||G.origin||G.asked) return; G.asked=true; ORIGINS.forEach(function(o){ try{ window.parent.postMessage({ type:'jbj-host-request' },o); }catch(e){} }); }
  window.addEventListener('message',function(ev){
    try{
      if(!framed||!ev||ev.isTrusted===false||ev.source!==window.parent) return;
      if(ORIGINS.indexOf(ev.origin)<0||(G.origin&&ev.origin!==G.origin)) return;
      var d=ev.data; if(!d||typeof d!=='object') return;
      if(d.type==='jbj-host'){ var h=validHost(d.host); if(!h) return; if(!G.origin) G.origin=ev.origin; var s=JSON.stringify(h); if(s===G.hostSig) return; G.hostSig=s; G.host=freeze(h); changed(); return; }
      if(!G.origin) return;
      if(d.type==='jbj-email-closed') backToEmail();
      else if(d.type==='jbj-needs-by-saved') G.nbSaved=d.ok===true;
    }catch(e){}
  });
  function backToEmail(){ var b=G.emailBtn;
    if(!b||!document.contains(b)||!b.getClientRects().length){ b=null; var all=document.querySelectorAll('button.nb-s7q-email'); for(var i=0;i<all.length;i++){ if(all[i].getClientRects().length){ b=all[i]; break; } } }
    if(b) try{ b.focus(); }catch(e){} }

  function sigEst(){ var s=sale(); return JSON.stringify([s?[s.name,s.percent,s.endsAtEpoch]:null,engPrices()]); }
  function sigDisp(){ return JSON.stringify([sale(),engPrices(),G.hostSig,!!G.origin]); }
  function changed(){
    if(!on()) return;
    X.host=G.host;
    var e=sigEst(), d=sigDisp();
    if(G.est!==e){ var first=G.est==null; G.est=e; if(!first||e!==JSON.stringify([null,null])) try{ X.refreshEstimate(); }catch(x){} }
    if(G.disp!==d){ G.disp=d; render(); try{ document.dispatchEvent(new CustomEvent('nb-s7-change',{ detail:{ from:'369w2' } })); }catch(x){} }
    arm();
  }
  function arm(){
    clearTimeout(G.timer); var h=G.host, n=nowS(), next=Infinity; if(!h||!h.sales) return;
    h.sales.forEach(function(s){ [s.startsAtEpoch,s.endsAtEpoch+1,s.endsAtEpoch-s.showEndDateDaysBefore*86400].forEach(function(t){ if(t>n&&t<next) next=t; }); });
    if(next<Infinity) G.timer=setTimeout(changed,Math.min(2147483000,Math.max(0,next*1000-Date.now()))+50);
  }

  function css(){ if(document.getElementById('nbS7bCss')) return; var s=el('style'); s.id='nbS7bCss';
    s.textContent='.nb-s7u [hidden],.nb-s7q [hidden],.nb-s7v [hidden],[data-nbs7][hidden],.nb-s7f-signup[hidden]{display:none!important}.nb-s7s-strip{padding:9px 12px;border-radius:12px;background:#e9c46a;color:#2b2206;font-size:14px;font-weight:600;text-align:center;overflow-wrap:break-word}'+
      '.nb-s7s-pill{display:inline-block;justify-self:start;max-width:100%;padding:4px 10px;border-radius:999px;background:#e9c46a;color:#2b2206;font-size:12.5px;font-weight:600;overflow-wrap:break-word}'+
      '.nb-s7s-seg{display:inline-block;max-width:100%}'+
      '.nb-s7u{display:grid;gap:2px;min-width:0}.nb-s7u-tick{display:flex;align-items:flex-start;gap:10px;min-height:44px;padding:8px 0;font-size:14.5px;font-weight:600;line-height:1.35;color:var(--nb-ink);cursor:pointer}'+
      '.nb-s7u-tick input{width:22px;height:22px;margin:0;flex:none;accent-color:var(--nb-accent);cursor:pointer}.nb-s7u-tick input:focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}'+
      '.nb-s7u-priv{margin:0;font-size:12.5px;color:var(--nb-muted)}.nb-s7u .nb-s7u-priv a{display:inline;padding:0;margin:0;min-width:0;color:var(--nb-accent)}'+
      '.nb-s7v,.nb-s7q{display:grid;gap:10px;min-width:0;padding:14px;border:1px solid var(--nb-line);border-radius:14px;background:var(--nb-card);color:var(--nb-ink)}'+
      '.nb-s7v h3,.nb-s7q h3{margin:0;font-size:16px;font-weight:600;color:var(--nb-ink)}'+
      '.nb-s7v-rate{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:14px;color:var(--nb-ink2)}.nb-s7v-rate b{color:var(--nb-ink);font-weight:600}'+
      '.nb-s7v-stars{color:#c98a00;font-size:20px;letter-spacing:2px}.nb-s7v-quote{margin:0;font-size:14.5px;color:var(--nb-ink);overflow-wrap:anywhere}.nb-s7v-who{font-size:13.5px;font-weight:600;color:var(--nb-ink2)}'+
      '.nb-s7q-btns{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}'+
      '.nb-s7q-btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 14px;border:1.5px solid var(--nb-line2);border-radius:12px;background:var(--nb-card);color:var(--nb-ink);font:inherit;font-size:14px;font-weight:600;text-decoration:none;text-align:center;cursor:pointer}'+
      '.nb-s7q .nb-s7q-btns>.nb-s7q-btn{display:flex;box-sizing:border-box;margin:0;padding:0 14px;min-width:0;min-height:46px;height:auto;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
      '.nb-s7q-btn:focus-visible{outline:2px solid var(--nb-accent);outline-offset:2px}'+
      '.nb-s7q-ct{display:none;align-items:center;justify-content:center;min-height:46px;font-size:14px;font-weight:600;color:var(--nb-ink);text-align:center}'+
      '@media (min-width:768px){.nb-s7q .nb-s7q-btns.nb-s7q-hastext>.nb-s7q-tel{display:none}.nb-s7q-hastext .nb-s7q-ct{display:flex}}';
    (document.head||document.documentElement).appendChild(s); }
  function slots(sel){ return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function oneLine(slot,cls,tag,text,aria){ var c=slot.querySelector(':scope > .'+cls);
    if(!text){ if(c) c.remove(); hide(slot,true); return; }
    var n=c||el(tag,cls);
    if(n._nbS7t!==text){ var parts=text.split(' \u00b7 '), kids=[]; parts.forEach(function(p,i){ if(i) kids.push(document.createTextNode(' \u00b7 ')); kids.push(el('span','nb-s7s-seg',p)); });
      while(n.firstChild) n.removeChild(n.firstChild); kids.forEach(function(k){ n.appendChild(k); }); n._nbS7t=text; }
    if(aria){ attr(n,'role','note'); attr(n,'aria-label',aria); }
    if(!c) slot.appendChild(n); hide(slot,false); }
  function saleText(){ var s=sale(); if(!s) return ''; return T(s.showEnd?'sale_strip':'sale_strip_noend',{ sale:s.name, date:String(s.endText||'').replace(/ /g,'\u00a0') }); }
  function privacyHref(){ if(G.host&&G.host.privacyUrl) return G.host.privacyUrl; var b=BZ(), w=b&&typeof b.website_url==='string'?b.website_url.replace(/\/+$/,''):'';
    return /^https:\/\/[^\s"'<>]+$/.test(w)?w+'/pages/privacy-policy':''; }
  function signupBox(slot){
    var w=slot.querySelector(':scope > .nb-s7u');
    if(!w){ w=el('div','nb-s7u'); slot.appendChild(w);
      [['m','nbS7Member'],['d','nbS7Deals']].forEach(function(k){ var lb=el('label','nb-s7u-tick nb-s7u-'+k[0]), cb=el('input'); cb.type='checkbox'; if(!document.getElementById(k[1])) cb.id=k[1];
        cb.addEventListener('change',function(){ G.tick[k[0]]=!!cb.checked; setFields(); }); lb.appendChild(cb); lb.appendChild(el('span')); w.appendChild(lb); });
      var p=el('p','nb-s7u-priv'); p.appendChild(el('span')); p.appendChild(document.createTextNode(' ')); var a=el('a'); a.target='_blank'; a.rel='noopener noreferrer'; p.appendChild(a); w.appendChild(p); }
    var nm=noMember(); if(nm) G.tick.m=false;
    var mt=nm?'':((G.host&&G.host.memberOfferText)||T('member_default')), dt=T('deals_box'), rows=w.querySelectorAll('.nb-s7u-tick');
    [[rows[0],mt,'m'],[rows[1],dt,'d']].forEach(function(r){ var lb=r[0], cb=lb.querySelector('input'), show=!!r[1]&&!G.subscribed; txt(lb.lastChild,r[1]); hide(lb,!show); if(cb.checked!==G.tick[r[2]]) cb.checked=G.tick[r[2]]; G.shown[r[2]]=show; });
    var pr=w.querySelector('.nb-s7u-priv'), pt=T('privacy_text'), pl=T('privacy_link'), href=privacyHref(), a=pr.querySelector('a');
    txt(pr.firstChild,pt); txt(a,href?pl:''); attr(a,'href',href&&pl?href:null); hide(a,!(href&&pl)); hide(pr,G.subscribed||!(pt||(href&&pl))||!(G.shown.m||G.shown.d));
    hide(slot,!(G.shown.m||G.shown.d));
  }
  function reviews(slot){
    var r=NB_S7_REVIEWS.list[REV_AT], t=T('rev_title'), sa=T('stars_aria'), sig=JSON.stringify([REV_AT,t,sa]), b=slot.querySelector(':scope > .nb-s7v');
    if(b&&b._nbS7===sig) return; if(b) b.remove();
    b=el('section','nb-s7v'); b._nbS7=sig; if(t) b.appendChild(el('h3','',t));
    var rt=el('div','nb-s7v-rate'), st=el('span','nb-s7v-stars','★★★★★');
    if(sa){ st.setAttribute('role','img'); st.setAttribute('aria-label',sa); } else st.setAttribute('aria-hidden','true');
    rt.appendChild(st); rt.appendChild(el('b','',NB_S7_REVIEWS.score)); rt.appendChild(el('span','',NB_S7_REVIEWS.count)); b.appendChild(rt);
    b.appendChild(el('p','nb-s7v-quote','“'+r[1]+'”')); b.appendChild(el('div','nb-s7v-who',r[0]));
    slot.appendChild(b); hide(slot,false);
  }
  function contactHref(){ var b=BZ(), c=b&&b.contact_url; return (typeof c==='string'&&/^https:\/\/[^\s"'<>]+$/.test(c))?c:''; }
  function questions(slot){
    var bridge=!!(G.origin&&G.host), tel=(G.host&&G.host.phone)||phone(T('q_call_tel')), qe=T('q_email'), qc=T('q_call'), ct=T('q_call_text'), ch=bridge?'':contactHref();
    var sig=JSON.stringify([T('q_title'),qe,qc,ct,tel,bridge,ch]), b=slot.querySelector(':scope > .nb-s7q');
    if(b&&b._nbS7===sig) return; if(b) b.remove();
    b=el('section','nb-s7q'); b._nbS7=sig; var t=T('q_title'); if(t) b.appendChild(el('h3','',t));
    var row=el('div','nb-s7q-btns'), n=0;
    if(qe&&bridge){ var eb=el('button','nb-s7q-btn nb-s7q-email',qe); eb.type='button'; eb.addEventListener('click',function(){ G.emailBtn=eb; post({ type:'jbj-open-email' }); }); row.appendChild(eb); n++; }
    else if(qe&&ch){ var ea=el('a','nb-s7q-btn nb-s7q-mail',qe); ea.href=ch; ea.target='_blank'; ea.rel='noopener noreferrer'; row.appendChild(ea); n++; }
    if(qc&&tel){ var ca=el('a','nb-s7q-btn nb-s7q-tel',qc); ca.href='tel:'+tel; row.appendChild(ca); n++;
      if(ct){ row.classList.add('nb-s7q-hastext'); row.appendChild(el('span','nb-s7q-ct',ct)); } }
    if(!n&&!t){ hide(slot,true); return; }
    if(n) b.appendChild(row); slot.appendChild(b); hide(slot,false);
  }
  function render(){
    if(!on()) return; css();
    var st=saleText();
    slots('[data-nbs7="sale-strip"]').forEach(function(s){ oneLine(s,'nb-s7s-strip','div',st,T('sale_aria')); });
    slots('[data-nbs7="sale-pill"]').forEach(function(s){ oneLine(s,'nb-s7s-pill','span',st,''); });
    slots('.nb-s7f-signup').forEach(signupBox);
    slots('[data-nbs7="reviews"]').forEach(reviews);
    slots('[data-nbs7="questions"]').forEach(questions);
    setFields();
  }

  function curMail(){ var i=document.getElementById('quoteEmail'); return String(i?i.value:'').trim(); }
  function okMail(v){ var m=String(v||'').trim().match(/^([^\s@]+)@([^\s@]+)\.([^\s@]+)$/), n=0; try{ n=DATA.quote_config.email_tld_min_length; }catch(e){} return !!(m&&n&&m[3].length>=n); }
  function setFields(){ var f=fieldsObj(), sub=G.subscribed&&curMail().toLowerCase()===G.cur;
    f.alreadySubscribed=!!sub; f.subscribe=!G.subscribed&&G.shown.m&&G.tick.m; f.dealsNews=!G.subscribed&&G.shown.d&&G.tick.d; }
  function setSub(v){ G.subscribed=!!v; render(); }
  function check(raw){
    var e=String(raw||'').trim(), k=e.toLowerCase();
    if(!okMail(e)){ G.cur=''; setSub(false); return; }
    G.cur=k;
    if(Object.prototype.hasOwnProperty.call(G.chk,k)){ if(G.chk[k]!=='wait') setSub(G.chk[k]); return; }
    var s=SV(), u=s&&s.signup_check_url; if(typeof u!=='string'||!/^https:\/\/[^\s"'<>]+$/.test(u)){ setSub(false); return; }
    G.chk[k]='wait'; setSub(false);
    var ac=typeof AbortController==='function'?new AbortController():null, to=setTimeout(function(){ if(ac) try{ ac.abort(); }catch(x){} done(false); },4000);
    function done(v){ clearTimeout(to); if(G.chk[k]!=='wait') return; G.chk[k]=!!v; if(G.cur===k) setSub(!!v); }
    try{ window.fetch(u,{ method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ email:e }), credentials:'omit', cache:'no-store', redirect:'error', signal:ac?ac.signal:undefined })
      .then(function(r){ return r&&r.ok?r.json():null; }).then(function(j){ done(!!(j&&j.subscribed===true)); },function(){ done(false); }); }catch(x){ done(false); }
  }
  document.addEventListener('focusout',function(ev){ var t=ev.target; if(!t||t.id!=='quoteEmail'||!on()) return; check(t.value); },true);
  document.addEventListener('input',function(ev){ var t=ev.target; if(!t||t.id!=='quoteEmail'||!on()) return; if(G.subscribed&&curMail().toLowerCase()!==G.cur) setSub(false); else setFields(); },true);

  function once(info,tag){ var w=G.done&&G.done[tag]; if(!info||typeof info!=='object') return false; if(!w) return true; if(w.has(info)) return false; w.add(info); return true; }
  function needsBy(info){
    if(!on()||!G.origin||!once(info,'n')) return;
    var f=fieldsObj(), v=f.needBy; try{ if(typeof v==='function') v=v(); }catch(e){ v=''; }
    if(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)) post({ type:'jbj-needs-by', date:v, occasion:'' });
  }
  if(!Array.isArray(X.onSent)) X.onSent=[];
  X.onSent.push(needsBy);

  function boot(){ if(!on()) return; if(!G.booted){ G.booted=true; ask(); setInterval(function(){ try{ if(G.host) changed(); }catch(e){} },30000); } changed(); render(); }
  var q=false; function soon(){ if(q) return; q=true; setTimeout(function(){ q=false; try{ boot(); }catch(e){ if(window.console) console.error('summary store:',e); } },30); }
  document.addEventListener('nb-s7-change',function(ev){ if(ev&&ev.detail&&ev.detail.from==='369w2') return; soon(); });
  document.addEventListener('visibilitychange',function(){ if(!document.hidden) soon(); });
  function watch(){ var h=document.getElementById('acc-body-summary')||document.body; try{ new MutationObserver(soon).observe(h,{ childList:true, subtree:true }); }catch(e){} }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',watch); else watch();
  var tries=0, iv=setInterval(function(){ tries++; if(on()){ clearInterval(iv); soon(); } else if(tries>750) clearInterval(iv); },400);
  soon();
})();
(function(){
  var R=window.__V2_RIM__; if(!R||R.__nbGap) return;
  var GAP='\u0001gap', BOTH='\u0001both:', Q='(choose)';
  function eps(){ try{ return BUILDER.width_epsilon||0.01; }catch(e){ return 0.01; } }
  function minOf(n){
    var d=DATA.m[n], mi=(d&&d.mi)||{}, m=parseFloat(isMetal(n)?metalStripMin(n):(mi.solid_inlay||mi.inlay_swarf||BUILDER.material_default_min_width));
    return Math.max(isNaN(m)?0:m,BUILDER.strip_width.min);
  }
  var cache={};
  function edgeMin(){
    var base=state.baseMetal; if(cache[base]!=null) return cache[base];
    var best=Infinity;
    try{ Object.keys(DATA.m).forEach(function(n){ if(n===base||n===Q||R.listed(n)) return; var w=minOf(n); if(w>0&&w<best) best=w; }); }catch(e){}
    return cache[base]=(best===Infinity?0:Math.round(best*100)/100);
  }
  var name0=R.name, msg0=R.message;
  R.name=function(f){
    wrapSplit(); var n=name0.apply(this,arguments); if(!f||!f.length) return n;
    var a=f[0], z=f[f.length-1];
    if(n){ var other=(a&&a.material===n)?z:a, one=!f.some(function(x){ return x&&x.material===state.baseMetal; });
      return one&&other&&(other.material===Q||f.length===1)?BOTH+n:n; }
    var em=edgeMin(), e=eps();
    if(em>0&&[a,z].some(function(x){ return x&&x.material===Q&&x.width<em-e; })) return GAP;
    return n;
  };
  R.message=function(n){
    if(n===GAP) return 'Leave at least '+edgeMin()+'mm free at the edge of the ring for a metal or meteorite edge - make the inlay narrower.';
    if(typeof n==='string'&&n.indexOf(BOTH)===0){ n=n.slice(BOTH.length); return '"'+n+'" cannot be the outside edge of a '+state.baseMetal+' ring. Put a metal or meteorite on each edge first, then add "'+n+'" between them.'; }
    return msg0.apply(this,arguments);
  };
  function wrapSplit(){ var V0=window.validateProposedStrips; if(typeof V0!=='function'||V0.__nbSplit) return;
  var f=function(a){
    try{
      var bl=state.precutStyle!=null&&((BUILDER.rules.precut_blanks||{})[state.baseMetal]||[]).length;
      if(bl&&Array.isArray(a)&&!a.some(function(x){ return x&&x.material===Q; })){
        var used=a.reduce(function(t,x){ return t+(Number(x&&x.width)||0); },0), free=Math.round((state.ringWidth-used)*100)/100;
        if(free>eps()) for(var i=0;i<a.length-1;i++){ var m=a[i]&&a[i].material;
          if(m&&m!==state.baseMetal&&a[i+1]&&a[i+1].material===m){
            var t=a.map(function(x){ return { material:x.material, width:x.width }; }); t.splice(i+1,0,{ material:Q, width:free });
            if(!V0.call(this,t)) a.splice(i+1,0,{ material:Q, width:free });
            break; } }
      }
    }catch(e){}
    return V0.apply(this,arguments);
  };
  f.__nbSplit=1; window.validateProposedStrips=validateProposedStrips=f; }
  wrapSplit(); var t0=Date.now(), tick=setInterval(function(){ wrapSplit(); if(Date.now()-t0>180000) clearInterval(tick);   },250);
  R.__nbGap=1;
})();
(function(){
  if(window.__NB_STP__) return; window.__NB_STP__={ taps:0 };
  try{
    var st=document.createElement('style'); st.id='nb-stp-css';
    st.textContent='.nb-rs-dial.nb-rs-none .nb-rs-pin{visibility:hidden}.nb-rs-tape{cursor:pointer}';
    document.head.appendChild(st);
  }catch(e){}
  document.addEventListener('click',function(ev){
    try{
      var tp=ev.target&&ev.target.closest?ev.target.closest('.nb-rs-tape'):null; if(!tp) return;
      var ks=[].slice.call(tp.querySelectorAll('.nb-tk')), num=tp.querySelector('.nb-tk em'), best=null, bd=1e9; if(!ks.length) return;
      var top=num&&ev.clientY<=num.getBoundingClientRect().bottom+4;
      ks.forEach(function(k){ if(top&&!k.querySelector('em')) return; var r=k.getBoundingClientRect(), d=Math.abs(r.left+r.width/2-ev.clientX); if(d<bd){ bd=d; best=k; } });
      if(!best||bd>30) return;
      var v=best.dataset.v, b=[].filter.call(document.querySelectorAll('#acc-body-size .size-btn'),function(x){ return +x.textContent===+v; })[0];
      if(b){ window.__NB_STP__.taps++; b.click(); }
    }catch(e){}
  });
})();
(function(){
  var de=document.documentElement, LK='v2-modal-lock';
  if(window.MutationObserver){ var lk, room=function(){ var on=de.classList.contains(LK), w=0;
    if(on===lk) return; lk=on;
    if(on){ de.classList.remove(LK); w=Math.max(0,(window.innerWidth||0)-de.clientWidth); de.classList.add(LK); lo.takeRecords(); }
    if(w) de.style.setProperty('--nb-sbw',w+'px'); else de.style.removeProperty('--nb-sbw'); }, lo=new MutationObserver(room);
    lo.observe(de,{ attributes:true, attributeFilter:['class'] }); room(); }
})();
(function(){
  function isStaff(){ try{ return typeof _staffToken!=='undefined'&&!!_staffToken; }catch(e){ return false; } }
  function tidy(){
    try{
      var f=document.querySelectorAll('input[type="email"]');
      for(var i=0;i<f.length;i++){ var el=f[i];
        if(el.getAttribute('autocomplete')!=='email') el.setAttribute('autocomplete','email');
        if(el.getAttribute('inputmode')!=='email') el.setAttribute('inputmode','email');
        if(!el.getAttribute('enterkeyhint')) el.setAttribute('enterkeyhint','done');
        if(el.getAttribute('autocapitalize')!=='off') el.setAttribute('autocapitalize','off');
        if(el.getAttribute('spellcheck')!=='false') el.setAttribute('spellcheck','false');
      }
      var lastFailReason=window.__V2_PICTURE__.lastFailReason();
      if(lastFailReason&&isStaff()){
        var d=document.querySelectorAll('div');
        for(var n=0;n<d.length;n++){ var el2=d[n];
          if(el2.childElementCount===0&&/^Something went wrong\./.test(el2.textContent||'')&&el2.textContent.indexOf('[Staff: ')===-1) el2.textContent=el2.textContent+' [Staff: '+lastFailReason+']';
        }
      }
    }catch(e){}
  }
  var scheduled=false;
  function schedule(){ if(scheduled) return; scheduled=true; setTimeout(function(){ scheduled=false; tidy(); },120); }
  try{ new MutationObserver(schedule).observe(document.documentElement,{ childList:true, subtree:true, characterData:true }); }catch(e){}
  schedule();
})();
(function(){
  'use strict';
  try{
  if(window.__NB_LP__) return;
  var KEY='nb-ring-pass', OK=/^[^\s\/\\?#%&"'<>\u0000-\u001f]{1,120}$/u, AGE=2592e6, CH='(choose)';
  var R=[], L=null, O=null, F0=null, raw=false, mode='none', laid='', target=null, top=null, depth=0, lastQ='', t0=Date.now(), settle, settled=new Promise(function(r){ settle=r; });
  var P=window.__NB_LP__={ v:1, on:false, waiting:false, listing:'', keys:{}, allow:allow, over:function(a){ return over(a); }, mats:mats, pairOk:pairOk, clean:clean, raw:function(fn){ return inMode('none',true,fn); }, soft:function(fn){ return inMode('now',false,fn); } };

  function ls(){ try{ return window.localStorage||null; }catch(e){ return null; } }
  function forget(){ lastQ=''; try{ var s=ls(); if(s) s.removeItem(KEY); }catch(e){} }
  function firstQ(){ try{ return new URL(performance.getEntriesByType('navigation')[0].name).searchParams; }catch(e){ return new URLSearchParams(location.search); } }
  function kept(){ try{ var s=ls(), o=s&&s.getItem('nb-ring-design')?JSON.parse(s.getItem('nb-ring-listing')||'null'):null; return o&&OK.test(o.h)&&Date.now()-o.t<AGE?o.h:''; }catch(e){ return ''; } }
  var q0=firstQ(), h0=q0.get('design')?(q0.get('listing')||''):kept();
  if(!OK.test(h0)){ forget(); settle(); return; }

  function back(){ var B=window.__V2_BACK__; return B&&B.state?B:null; }
  function r2(x){ return Math.round(x*100)/100; }
  function eps(){ return BUILDER.width_epsilon||0.01; }
  function has(o,k){ return Object.prototype.hasOwnProperty.call(o,k); }
  function fill(a,v){ a.length=0; v.forEach(function(x){ a.push(x); }); }
  function cp(a){ return (a||[]).map(function(x){ return {material:x.material,width:x.width}; }); }

  function originals(){
    var r=BUILDER.rules, o={ p:{}, f:{}, mi:{}, inlay:INLAY_PROFILES.slice(), binlay:(BUILDER.inlay_profiles||[]).slice(), flat:Array.from(FLAT_ONLY_INLAYS), flist:Array.isArray(r.flat_only_inlay_materials)?r.flat_only_inlay_materials.slice():null,
      finmin:Object.assign({},FINISH_MIN_METAL), hard:Object.assign({},HARD_EDGE_BASES), ham:HAMMERED_MIN_EDGE, hamr:r.hammered_min_edge_mm, ex:r.metal_edge_exempt_materials, exl:Array.isArray(r.metal_edge_exempt_materials)?r.metal_edge_exempt_materials.slice():[],
      rim:Array.isArray(BUILDER.precut_rim_blocked_materials)?BUILDER.precut_rim_blocked_materials.slice():null };
    Object.keys(DATA.m).forEach(function(n){ var m=DATA.m[n]; if(!m) return; if(Array.isArray(m.p)) o.p[n]=m.p.slice(); if(Array.isArray(m.f)) o.f[n]=m.f.slice(); if(m.mi) o.mi[n]=Object.assign({},m.mi); });
    return o;
  }
  function put1(o,k,v){ if(v===undefined) delete o[k]; else o[k]=v; }
  function restore(){
    var r=BUILDER.rules; fill(INLAY_PROFILES,O.inlay); if(BUILDER.inlay_profiles) fill(BUILDER.inlay_profiles,O.binlay);
    FLAT_ONLY_INLAYS.clear(); O.flat.forEach(function(n){ FLAT_ONLY_INLAYS.add(n); }); if(O.flist) fill(r.flat_only_inlay_materials,O.flist);
    if(O.rim) fill(BUILDER.precut_rim_blocked_materials,O.rim); put1(r,'metal_edge_exempt_materials',O.ex);
    HAMMERED_MIN_EDGE=O.ham; put1(r,'hammered_min_edge_mm',O.hamr);
    R.forEach(function(x){ var a=x.a, d=DATA.m[a[0]==='fin'?a[2]:a[1]];
      if(a[0]==='prof'&&d) fill(d.p,O.p[a[1]]||[]);
      else if(a[0]==='fin'&&d) fill(d.f,O.f[a[2]]||[]);
      else if(a[0]==='edge'&&d&&d.mi) ['edge_same_sleeve','edge_diff_sleeve'].forEach(function(k){ put1(d.mi,k,O.mi[a[1]][k]); });
      else if(a[0]==='finmin') put1(FINISH_MIN_METAL,a[1],O.finmin[a[1]]);
      else if(a[0]==='hard') put1(HARD_EDGE_BASES,a[1],O.hard[a[1]]); });
  }
  function add(a,v){ if(a&&a.indexOf(v)<0) a.push(v); }
  function cut(a,v){ var i=a?a.indexOf(v):-1; if(i>=0) a.splice(i,1); }
  function loosen(a){
    var m=a[1], d=DATA.m[m], r=BUILDER.rules, t, k;
    if(a[0]==='prof'){ if(d) add(d.p,a[2]); }
    else if(a[0]==='inprof'){ add(INLAY_PROFILES,m); add(BUILDER.inlay_profiles,m); }
    else if(a[0]==='fin'){ d=DATA.m[a[2]]; if(d) add(d.f,m); }
    else if(a[0]==='flat'){ FLAT_ONLY_INLAYS.delete(m); cut(O.flist?r.flat_only_inlay_materials:null,m); }
    else if(a[0]==='finmin'){ t=+a[3]; if(Number(FINISH_MIN_METAL[m])>t) FINISH_MIN_METAL[m]=t; }
    else if(a[0]==='edge'){ t=+a[2]; k=m===(state.sleeve||state.baseMetal)?'edge_same_sleeve':'edge_diff_sleeve'; if(d&&d.mi&&Number(d.mi[k])>t) d.mi[k]=t; }
    else if(a[0]==='hard'){ t=Math.min(+a[2],+a[3]); if(Number(HARD_EDGE_BASES[m])>t) HARD_EDGE_BASES[m]=t; }
    else if(a[0]==='hamedge'){ t=Math.min(+a[2],+a[3]); if(HAMMERED_MIN_EDGE>t) HAMMERED_MIN_EDGE=r.hammered_min_edge_mm=t; }
    else if(a[0]==='outer'){ if(!Array.isArray(r.metal_edge_exempt_materials)||r.metal_edge_exempt_materials===O.ex) r.metal_edge_exempt_materials=O.exl.slice(); add(r.metal_edge_exempt_materials,m); if(O.rim) cut(BUILDER.precut_rim_blocked_materials,m); }
  }
  function live(x){ return mode==='all'||(mode==='now'&&x.on); }
  function lay(m){
    mode=m; var s=state, sig=[m,s.baseMetal,s.sleeve,R.map(function(x){ return live(x)?1:0; }).join('')].join('|'); if(sig===laid) return;
    restore(); R.forEach(function(x){ if(live(x)) loosen(x.a); }); laid=sig;
  }
  function inMode(m,isRaw,fn){ var m0=mode, w0=raw; try{ raw=isRaw; lay(m); return fn(); }finally{ raw=w0; lay(m0); } }
  function wrapRules(){
    F0={ pair:checkPairAdjacency, side:needsMetalEdges, both:needsProtectedNeighbors, block:stripRuleBlock };
    function any(k,t){ return !raw&&R.some(function(x){ return x.a[0]===k&&live(x)&&t(x.a); }); }
    checkPairAdjacency=function(a,b){ var e=F0.pair(a,b), k=[a,b].sort().join('|'); return e&&any('pair',function(x){ return x[1]+'|'+x[2]===k; })?null:e; };
    needsMetalEdges=function(n){ return F0.side(n)&&!any('side',function(x){ return x[1]===n; }); };
    needsProtectedNeighbors=function(n){ return F0.both(n)&&!any('both',function(x){ return x[1]===n; }); };
    stripRuleBlock=function(n){ var r=F0.block(n); return r&&r.kind!=='finish'&&any('base',function(x){ return x[1]===state.baseMetal&&x[2]===n; })?null:r; };
  }

  function blanks(b){ var l=(BUILDER.rules.precut_blanks||{})[b]; return Array.isArray(l)&&l.length?l:null; }
  function exempt(n){
    if(n===CH||n===state.baseMetal) return true; var d=DATA.m[n], r=BUILDER.rules; if(!d) return true;
    var g=Array.isArray(r.metal_edge_exempt_groups)?r.metal_edge_exempt_groups:BUILDER.metal_groups.concat([BUILDER.groups.meteorite,BUILDER.groups.mokume_composite]);
    return g.indexOf(d.g)>=0||O.exl.indexOf(n)>=0;
  }
  function min0(n){
    var x=O.mi[n]||{}, b=BUILDER, inl=Number(x.solid_inlay||x.inlay_swarf)||0, same=Number(x.edge_same_sleeve)||b.strip_width.min;
    if(n===state.baseMetal) return same;
    if(isMetalGroup(n)) return inl>0?Math.min(same,inl):same;
    return inl||Number(b.material_default_min_width)||0;
  }
  function pageMin(n){ var x=O.mi[n]||{}, b=BUILDER; return n===state.baseMetal?(x.edge_same_sleeve||b.strip_width.min):(x.solid_inlay||x.inlay_swarf||b.material_default_min_width); }
  function join(a){ var o=[]; a.forEach(function(x){ if(!x||!(x.width>0)) return; var l=o[o.length-1]; if(l&&l.material===x.material) l.width=r2(l.width+x.width); else o.push({material:x.material,width:x.width}); }); return o; }
  function canon(segs){ var t=segs.map(function(g){ return (g.t==='base'?'b':'i')+r2(Number(g.w)); }), a=t.join('-'), z=t.slice().reverse().join('-'); return a<z?a:z; }
  function segsOf(a){
    var o=[], used=0, base=state.baseMetal; a.forEach(function(x){ used+=x.width; var t=x.material===base?'base':'inlay', l=o[o.length-1]; if(l&&l.t===t) l.w=r2(l.w+x.width); else o.push({t:t,w:x.width}); });
    var rem=r2(state.ringWidth-used), l=o[o.length-1]; if(rem>eps()){ if(l&&l.t==='base') l.w=r2(l.w+rem); else o.push({t:'base',w:rem}); } return o;
  }
  function faults(list,fin){
    var s=state, b=BUILDER, r=b.rules, base=s.baseMetal, W=Number(s.ringWidth), E=eps(), sl=s.sleeve||base, a=join(list), n=a.length, out=[], pre=!!blanks(base), used=0, w0=raw;
    function F(k,t){ out.push([k,t]); }
    function add1(x,i){
      var m=x.material, w=x.width, y=a[i+1], z=a[i-1], t;
      if(m===CH) return;
      if(w<min0(m)) F('min|'+m+'|'+w,'"'+m+'" requires minimum width of '+pageMin(m)+'mm (currently '+w+'mm).');
      t=Number((r.width_increment_materials||{})[m])||0; if(t>0&&Math.abs(w/t-Math.round(w/t))>E) F('inc|'+m+'|'+w,'"'+m+'" must be in '+t+'mm width steps (e.g. 2, 2.5, 3\u2026).');
      t=Number((r.max_width_materials||{})[m])||0; if(t>0&&w>t+E) F('max|'+m+'|'+w,'"'+m+'" has a maximum width of '+t+'mm.');
      if(y&&y.material!==CH){ t=F0.pair(m,y.material); if(t) F('pair|'+[m,y.material].sort().join('|'),t); }
      if(m===base) return;
      t=F0.block(m); if(t&&t.kind!=='finish') F('base|'+base+'|'+m,t.toast);
      if(m===r.whale_bone_material&&(r.whale_bone_prohibited_base_metals||[]).indexOf(base)>=0) F('base|'+base+'|'+m,'"'+m+'" cannot be inlaid into a '+base+' ring.');
      if(s.profile!==FLAT_ONLY_PROFILE&&O.flat.indexOf(m)>=0) F('flat|'+m+'|'+s.profile,m+' is available on the '+FLAT_ONLY_PROFILE+' profile only.');
      var auto=i===n-1&&used<W-E;
      function nb(test){ var lo=z&&(z.material===CH||test(z.material)), ro=auto||(y&&(y.material===CH||test(y.material)));
        return lo&&ro?null:{ k:[lo?'':(z?z.material:'outside'),ro?'':(y?y.material:'outside')].sort().join('|'), left:!lo }; }
      if(F0.side(m)&&(t=nb(function(q){ return q===base; }))) F('side|'+m+'|'+t.k,'"'+m+'" must have metal on its '+(t.left?'left':'right')+' side.');
      if(F0.both(m)&&(t=nb(isMetalOrMeteorite))) F('both|'+m+'|'+t.k,'"'+m+'" must have metal (or meteorite) on its '+(t.left?'left':'right')+' side.');
    }
    try{ raw=true;
      a.forEach(function(x){ used+=x.width; }); used=r2(used);
      var rem=r2(W-used), f=a[0], l=a[n-1];
      a.forEach(add1);
      if(n&&a.some(function(x){ return x.material!==base; })){
        var edges=function(mn){ return { l:f.material===base&&f.width>=mn-E, r:(l.material===base&&l.width>=mn-E)||rem>=mn-E }; },
          lr=function(){ var x=f.material===base?f.width:0, y=rem>E?r2(rem+(l.material===base?l.width:0)):(l.material===base?l.width:0); return [x,y].sort().join('|'); }, e, h;
        h=pre?0:Number(O.hard[base])||0;
        if(h>0){ e=edges(h); if(!(e.l&&e.r)&&!a.some(function(x,i){ return i>0&&i<n-1&&x.material===base&&x.width>=h-E; })) F('hard|'+base+'|'+lr(),base+' rings need at least '+h+'mm '+base+' edges on both sides \u2014 add a '+h+'mm '+base+' strip at each end (or a '+base+' pinstripe between inlays for an overlay build).'); }
        if(O.ham>0&&HAMMERED_FINISH&&(fin||s.finish)===HAMMERED_FINISH){ e=edges(O.ham); if(!e.l||!e.r) F('hamedge|'+base+'|'+lr(),'The '+HAMMERED_FINISH+' finish needs at least '+O.ham+'mm '+base+' edges on both sides of the inlays.'); }
        if(!pre){
          (rem>E||n===1?[f]:[f,l]).forEach(function(x){ var d=DATA.m[x.material]; if(!d||(!isMetalGroup(x.material)&&d.g!==b.groups.mokume_composite)) return; var mi=O.mi[x.material]||{}, mn=Number(x.material===sl?mi.edge_same_sleeve:mi.edge_diff_sleeve)||0;
            if(mn>0&&x.width<mn-E) F('edge|'+x.material+'|'+x.width,'A '+x.material+' edge that differs from the '+sl+' sleeve must be at least '+mn+'mm wide.'); });
          if(metalEdgeRuleOn()){ var mb=Number((O.mi[base]||{}).edge_same_sleeve)||b.strip_width.min, em=function(side,m){ return metalEdgeMessage({material:m,min:mb,side:side}); };
            if(!exempt(f.material)) F('outer|'+f.material,em('left',f.material));
            if(!exempt(l.material)&&rem<mb-E) F(rem>E?'min|'+base+'|'+rem:'outer|'+l.material,em('right',l.material)); }
        } else {
          (rem>E?[f]:[f,l]).forEach(function(x){ var m=x.material; if(m!==CH&&m!==base&&((O.rim||[]).indexOf(m)>=0||(metalEdgeRuleOn()&&!exempt(m)))) F('outer|'+m,window.__V2_RIM__?__V2_RIM__.message(m):m); });
          if(!a.some(function(x){ return x.material===CH; })){ var c=canon(segsOf(a));
            if(!blanks(base).some(function(q){ return q.style!=='L'&&Number(q.width)===W&&q.profile===s.profile&&canon(q.segments||[])===c; })) F('blank|'+base+'|'+s.profile+'|'+W+'|'+c,base+' rings are made from precut blanks \u2014 this layout isn\u2019t one of them, so you can\u2019t continue yet.'); }
        }
      }
      var fn=fin||s.finish, no=function(m){ return O.f[m]&&O.f[m].indexOf(fn)<0; }, fm=Number(O.finmin[fn])||0;
      if(base&&no(base)) F('fin|'+fn+'|'+base,base+' cannot receive a '+fn+' finish.');
      a.forEach(function(x){ if(x.material!==CH&&x.material!==base&&no(x.material)) F('fin|'+fn+'|'+x.material,x.material+' cannot receive a '+fn+' finish.'); });
      if(fm>0&&n){ a.forEach(function(x){ if(isMetalGroup(x.material)&&x.width<fm-E) F('finmin|'+fn+'|'+x.material+'|'+x.width,''); }); if(rem>E&&rem<fm-E) F('finmin|'+fn+'|'+base+'|'+rem,''); }
    }finally{ raw=w0; }
    return out;
  }
  function left(k){ return has(P.keys,k)?P.keys[k]:0; }
  function excess(fs){ var c={}; return fs.filter(function(f){ c[f[0]]=(c[f[0]]||0)+1; return c[f[0]]>left(f[0]); }); }
  function over(list){
    if(!P.on) return null;
    var x=excess(faults(list)).filter(function(f){ var k=f[0].split('|')[0]; if(k==='finmin') return false; if(k==='fin') return left(f[0])>0;
      if(k==='blank') return R.some(function(y){ return y.a[0]==='blank'&&y.a[1]===state.baseMetal; })&&!excess(faults(state.strips)).some(function(g){ return g[0].indexOf('blank|')===0; }); return true; })[0];
    return x?x[1]:null;
  }
  function mats(l){
    var c={}, s=state, out=null; l.forEach(function(m){ if(out||!m||m===CH||m===s.baseMetal) return;
      R.forEach(function(x){ var a=x.a; if(out||(a[0]==='fin'?a[1]!==s.finish||a[2]!==m:a[0]==='flat'?a[1]!==m||a[2]!==s.profile:a[0]==='base'?a[1]!==s.baseMetal||a[2]!==m:true)) return; c[x.k]=(c[x.k]||0)+1;
        if(c[x.k]>x.n) out=a[0]==='fin'?m+' cannot receive a '+s.finish+' finish.':a[0]==='flat'?m+' is available on the '+FLAT_ONLY_PROFILE+' profile only.':(F0.block(m)||{}).toast||m; }); });
    return out;
  }
  function clean(){ return !excess(faults(state.strips||[])).some(function(f){ return !/^(fin|finmin|blank)\|/.test(f[0]); }); }
  function allow(kind,m,w){ return P.on&&left(kind+'|'+m+'|'+r2(Number(w)))>0; }
  function pairOk(kind,l,r){ return P.on&&left(kind+'|'+state.baseMetal+'|'+[r2(l),r2(r)].sort().join('|'))>0; }

  function tune(){
    if(!P.on||raw) return;
    try{
      var s=state, ex={}, prof=target||s.profile, cache={};
      excess(faults(s.strips||[])).forEach(function(f){ ex[f[0].split('|')[0]]=1; });
      R.forEach(function(x){ var a=x.a, n=function(m){ return m===s.baseMetal?1:join(s.strips||[]).filter(function(y){ return y.material===m; }).length; };
        if(a[0]==='fin') x.on=n(a[2])<=x.n;
        else if(a[0]==='finmin'){ if(!(a[1] in cache)) cache[a[1]]=!excess(faults(s.strips||[],a[1])).some(function(f){ return f[0].indexOf('finmin|')===0; }); x.on=cache[a[1]]; }
        else if(a[0]==='flat') x.on=prof===a[2]&&n(a[1])<=x.n;
        else x.on=!/^(edge|hard|hamedge|outer|pair|side|both|base)$/.test(a[0])||!ex[a[0]]; });
    }catch(e){ R.forEach(function(x){ x.on=true; }); }
    lay('now');
  }

  function shape(){
    var s=state, b=s.baseMetal, was=s.profile, n;
    if(!b||blanks(b)||INLAY_PROFILES.indexOf(was)>=0||!R.some(function(x){ return x.a[0]==='prof'&&x.a[2]===was; })||!(s.strips||[]).some(function(x){ return x.material!==b&&x.material!==CH; })) return;
    n=INLAY_PROFILES.filter(function(p){ return DATA.m[b].p.indexOf(p)>=0; })[0]; if(!n) return;
    s.profile=n; tune(); showRuleToast(b+' is not made in the '+was+' profile - profile set to '+n+'.');
  }

  function low(fn){
    if(depth) return fn();
    var un=[], r=BUILDER.rules, set=function(o,k,v){ un.push([o,k,o[k]]); put1(o,k,v); };
    try{ if(blanks(state.baseMetal)&&window.__V2_RIM__) __V2_RIM__.name([{material:CH,width:state.ringWidth}]); }catch(e){}
    depth++;
    try{ return inMode('all',false,function(){
      R.forEach(function(x){ var a=x.a, m=a[1], w=+a[2], d=DATA.m[m], k;
        if(a[0]==='min'&&d&&d.mi){ k=m===state.baseMetal?'edge_same_sleeve':d.mi.solid_inlay||!d.mi.inlay_swarf?'solid_inlay':'inlay_swarf'; if(!(Number(d.mi[k])<=w)) set(d.mi,k,w); }
        else if(a[0]==='inc'&&r.width_increment_materials) set(r.width_increment_materials,m,undefined);
        else if(a[0]==='base'&&a[2]===r.whale_bone_material&&Array.isArray(r.whale_bone_prohibited_base_metals)) set(r,'whale_bone_prohibited_base_metals',r.whale_bone_prohibited_base_metals.filter(function(b){ return b!==m; }));
        else if(a[0]==='side'&&r.needs_metal_edges_materials.indexOf(m)>=0) set(r,'needs_metal_edges_materials',r.needs_metal_edges_materials.filter(function(b){ return b!==m; }));
        else if(a[0]==='max'&&r.max_width_materials&&Number(r.max_width_materials[m])<w) set(r.max_width_materials,m,w); });
      try{ return fn(); }finally{ while(un.length){ var u=un.pop(); put1(u[0],u[1],u[2]); } }
    }); }finally{ depth--; }
  }
  function gate(){
    var V0=window.validateProposedStrips; if(typeof V0!=='function'||V0===top) return;
    var f=function(a){
      if(!P.on) return V0.apply(this,arguments);
      var me=this, args=arguments, e=low(function(){ return V0.apply(me,args); }); if(e) return e;
      try{ return Array.isArray(a)?over(a):e; }catch(x){ return e; }
    };
    f.__nbSplit=1; f.__nbihw=true; f.__nbLp=1;
    top=f; window.validateProposedStrips=validateProposedStrips=f;
  }

  function copy(){ try{ var s=ls(), o=s?JSON.parse(s.getItem(KEY)||'null'):null; return o&&o.v===1&&o.h===h0&&typeof o.q==='string'&&o.q.indexOf('?design=')===0&&typeof o.t==='number'&&Date.now()-o.t<AGE?o.q:''; }catch(e){ return ''; } }
  function look(){ var s=state; return JSON.stringify([s.baseMetal,s.ringWidth,s.profile,s.finish,s.sleeve,s.wantsInlays,s.strips]); }
  function put(){
    var H=back().state, q=H.link&&H.linkOk?location.search:H.restored?copy():''; if(!q) return false;
    var p=new URLSearchParams(q), z=JSON.parse(atou(p.get('design'))), s=state, st=Array.isArray(z.st)?z.st:[];
    if(!DATA.m[z.bm]||st.some(function(x){ return !x||(x.material!==CH&&!DATA.m[x.material])||!(x.width>0); })) return false;
    if(acted||(H.tapN>0&&s.baseMetal!==z.bm)) return false;
    s.baseMetal=z.bm; s.ringWidth=Number(z.w); s.profile=z.p; s.finish=z.f; s.sleeve=z.sl||z.bm; s.strips=cp(st); s.selectedStrip=-1; s.wantsInlays=z.wi!=null?Boolean(z.wi):st.length>0;
    if(H.restored&&!H.link&&(H.restored.nul||[]).indexOf('wantsInlays')>=0) s.wantsInlays=null;
    var ps=p.get('ps'), bk=R.filter(function(x){ return x.a[0]==='blank'&&x.a[1]===z.bm; })[0];
    if(ps) s.precutStyle=/^\d+$/.test(ps)?Number(ps):ps; else if(bk&&bk.a[2]===z.p&&+bk.a[3]===s.ringWidth&&canon(segsOf(join(s.strips)))===bk.a[4]) s.precutStyle='L';
    return true;
  }
  function draw(moved){
    var s=state, V=window.__V2_ROUTER__, B=back(), H=B.state, o=s._openSection;
    if(moved){ undoStack.length=0; try{ if(window.__NB_IH__&&__NB_IH__.core) __NB_IH__.core.sel=-1; }catch(e){} }
    try{ _lastEstimateKey=null; }catch(e){}
    try{ document.querySelectorAll('.rule-toast').forEach(function(t){ t.remove(); }); }catch(e){}
    if(moved){
      var own=showRuleToast, till=Date.now()+3000, f=function(m){ if(Date.now()<till&&/ - profile set to /.test(m)) return; return own.apply(this,arguments); }; showRuleToast=f; setTimeout(function(){ if(showRuleToast===f) showRuleToast=own; },3100); }
    var want=H.link?(H.cmp?'compose':'summary'):(H.restored&&H.restored.step), i=STEPS.map(function(x){ return x.id; }).indexOf(want);
    ['width','sleeve','finish'].forEach(function(id){ try{ if(id!==o) V.rerenderSection(id); }catch(e){} });
    s._skipNextStudioScroll=true;
    try{ if(moved&&o==='compose'&&i>=0&&want!==o&&blanks(s.baseMetal)&&!H.tapN&&['sleeve','finish','summary'].indexOf(want)>=0) window.goToStep(i); else if(o==='summary') V.openSection(o); else { V.rerenderSection('compose'); if(o&&o!=='compose') V.rerenderSection(o); } }catch(e){ if(window.console) console.error('listing pass:',e); }
    s._skipNextStudioScroll=false;
    try{ renderRing(); }catch(e){} try{ updatePrice(); }catch(e){}
    try{ B.save(); keep(); }catch(e){}
  }

  function keep(){
    try{ var B=back(), nd=window.__V2_NEW_DESIGN__; if(!P.on||!B) return; if(B.state.sent||(nd&&nd.leaving)){ forget(); return; }
      var o=B.saved(); if(o&&o.q!==lastQ){ ls().setItem(KEY,JSON.stringify({ v:1, h:P.listing, q:o.q, t:Date.now() })); lastQ=o.q; } }catch(e){}
  }
  function share(u){ return typeof u==='string'&&P.on&&u.indexOf('?design=')>0&&!/[?&]listing=/.test(u)?u+'&listing='+encodeURIComponent(P.listing):u; }
  function links(){
    var c=navigator.clipboard, w=c&&c.writeText, pr=window.prompt;
    if(w) c.writeText=function(x){ return w.call(c,share(x)); };
    window.prompt=function(m,v){ return arguments.length>1?pr.call(window,m,share(v)):pr.call(window,m); };
  }
  var nf=window.fetch;
  if(typeof nf==='function') window.fetch=function(u,i){
    var sv=null, wait=P.waiting; try{ sv=SERVICES; }catch(e){}
    if(!sv||!i||typeof i.body!=='string'||[sv.estimate_url,sv.staff_components_url,sv.quote_url].indexOf(u)<0) return nf.apply(this,arguments);
    if(P.on) try{ var b=JSON.parse(i.body); if(u===sv.quote_url) b.shareUrl=share(b.shareUrl); else b.listing=P.listing; i=Object.assign({},i,{body:JSON.stringify(b)}); }catch(e){}
    var p=nf.call(this,u,i); if(!wait||u!==sv.estimate_url) return p;
    return p.then(function(r){ return r.clone().json().then(function(j){ if(!j||j.precutSizeOut!==true) return r;
      return settled.then(function(){ if(!P.on) return r; delete j.precutSizeOut; return new Response(JSON.stringify(j),{ status:r.status, headers:{'Content-Type':'application/json'} }); }); }).catch(function(){ return r; }); });
  };

  function done(ms){ P.waiting=false; settle(); setTimeout(function(){ try{ document.documentElement.classList.remove('nb-lp-wait'); css.remove(); }catch(e){} },ms||0); }
  function none(){
    P.on=false; forget(); done(); fit();
  }
  function fit(){
    try{ var s=state, W=Number(s.ringWidth), r=BUILDER.ring_width; if(!s.baseMetal||numberRange(r).indexOf(W)>=0||left('width|'+W)||blanks(s.baseMetal)) return;
      __V2_ROUTER__.rerenderSection('compose');
      setTimeout(function(){ try{ var n=function(){ return document.querySelector('#controlsCol .width-control input[type=number]'); }, go=function(v){ var b=n(); if(!b) return; b.value=String(v); b.dispatchEvent(new Event('change',{bubbles:true})); };
        go(snapToStep(Math.min(Math.max(W,r.min),r.max),r)); if(Number(s.ringWidth)===W) go(snapToStep(W-r.step/2,r)); if(Number(s.ringWidth)!==W&&s._openSection!=='compose') __V2_ROUTER__.rerenderSection(s._openSection); }catch(e){} },60); }catch(e){}
  }
  function begin(p){
    var k=p.keys; L=p.design; P.keys={};
    Object.keys(k).forEach(function(x){ var n=Math.floor(Number(k[x])); if(n>0){ P.keys[x]=n; R.push({ k:x, a:x.split('|'), n:n, on:true }); } });
    if(!R.length) return none();
    O=originals(); P.listing=h0; P.on=true;
    R.forEach(function(x){ var a=x.a, l;
      if(a[0]==='width'&&WIDTHS.indexOf(+a[1])<0){ WIDTHS.push(+a[1]); WIDTHS.sort(function(y,z){ return y-z; }); }
      if(a[0]==='slv'&&SLEEVE_MATERIALS.indexOf(a[1])<0&&!has(SLEEVE_OTHER_MATERIALS||{},a[1])) SLEEVE_MATERIALS.push(a[1]);
      if(a[0]==='blank'&&(l=blanks(a[1]))){ var sg=a[4].split('-').map(function(t){ return { t:t.charAt(0)==='b'?'base':'inlay', w:Number(t.slice(1)) }; }), d=L&&L.strips&&L.strips[0]; if(d&&(d.material===a[1])!==(sg[0].t==='base')) sg.reverse();
        l.push({ style:'L', width:Number(a[3]), profile:a[2], label:sg.map(function(g){ return g.w+' '+(g.t==='base'?a[1].toLowerCase():'inlay'); }).join(' - '), segments:sg }); } });
    wrapRules(); gate();
    var vs=validateStrips; validateStrips=function(){ var l=low(vs), t=l.some(function(x){ return x.type==='error'; })?null:over(state.strips); if(t) l.push({type:'error',msg:t}); return l; };
    var n=0, iv=setInterval(function(){ gate(); if(++n>240) clearInterval(iv); },250);
    var rc=renderComposePanel; renderComposePanel=function(){ tune(); shape(); return rc.apply(this,arguments); };
    var rw=renderWidthPanel; renderWidthPanel=function(){ tune(); return rw.apply(this,arguments); };
    var rf=renderFinishPanel; renderFinishPanel=function(){ tune(); return rf.apply(this,arguments); };
    function sleeve(fn){ return function(){ var s=state, b=s.baseMetal, v=s.sleeve, keep1=b&&left('pcsleeve|'+b+'|'+v)>0, r=fn.apply(this,arguments); tune(); if(keep1&&s.baseMetal===b&&s.sleeve!==v){ s.sleeve=v; lay('now'); } return r; }; }
    renderSleevePanel=sleeve(renderSleevePanel); renderMetalPanel=sleeve(renderMetalPanel);
    window.addEventListener('click',function(e){ var c=e.target&&e.target.closest?e.target.closest('#acc-body-width .profile-card'):null; if(!c) return; target=(c.textContent||'').trim(); tune(); setTimeout(function(){ target=null; tune(); },0); },true);
    links();
    var moved=false; try{ moved=put(); }catch(e){ moved=false; }
    tune(); done(300); draw(moved); fit();
    setInterval(keep,500); document.addEventListener('click',function(){ setTimeout(keep,300); },true); window.addEventListener('pagehide',keep); document.addEventListener('visibilitychange',keep);
  }
  function ready(){ try{ var B=back(); return !!(BUILDER&&DATA&&state&&B&&B.state.ready&&window.__NB_LISTING__&&window.__V2_ROUTER__); }catch(e){ return false; } }

  P.waiting=true;
  var css=document.createElement('style'); css.textContent='html.nb-lp-wait :is(.rule-toast,#v2-edge-note,#v2-precut-note.v2-precut-open,#controlsCol .validation-msg.error,#controlsCol .nb-ih-msg>*){display:none!important}'; document.head.appendChild(css); document.documentElement.classList.add('nb-lp-wait');
  var acted=false;
  ['click','change'].forEach(function(t){ window.addEventListener(t,function(e){ if(!P.waiting||!e.isTrusted) return; var b; try{ b=look(); }catch(x){ return; } setTimeout(function(){ try{ if(P.waiting&&look()!==b) acted=true; }catch(x){} },0); },true); });
  var ac=typeof AbortController==='function'?new AbortController():null, late=new Promise(function(r){ setTimeout(function(){ try{ if(ac) ac.abort(); }catch(e){} r(null); },5000); });
  Promise.race([late,nf(DESIGNER_CONFIG_URL.replace(/\/designer-config$/,'/listing-pass')+'?listing='+encodeURIComponent(h0),{ cache:'no-store', signal:ac?ac.signal:undefined }).then(function(r){ return r.ok?r.json():null; }).catch(function(){ return null; })]).then(function(j){
    var p=j&&j.ok===true&&j.pass, good=!!(p&&p.listing===h0&&p.keys&&typeof p.keys==='object');
    (function wait(){
      if(!ready()){ if(Date.now()-t0<180000) return setTimeout(wait,20);   return done(); }
      if(!good||window.__NB_LISTING__.get()!==h0) return none();
      try{ begin(p); }catch(e){ if(window.console) console.error('listing pass:',e); try{ if(O){ mode='none'; laid=''; restore(); } }catch(x){} none(); }
    })();
  });
  }catch(e){ try{ if(window.console) console.error('listing pass:',e); }catch(x){} }
})();
(function(){
  if(window.__NB_BVC__) return;
  var Q='(choose)', D=document, mem=null, hold=null, down=false, T=null, busy=false, css=null, listed=null, off=0, full=false;
  function eps(){ return BUILDER.width_epsilon||0.01; }
  function r2(x){ return Math.round(x*100)/100; }
  function all(b){ var p=BUILDER.rules&&BUILDER.rules.precut_blanks, l=p&&p[b||state.baseMetal]; return Array.isArray(l)?l:[]; }
  function isBev(b){ return !!b&&b.corner==='beveled'&&!b.plain; }
  function isL(){ return String(state.precutStyle)==='L'; }
  function by(style,b){ return style==null?null:all(b).filter(function(x){ return String(x.style)===String(style); })[0]||null; }
  function here(b){ return Math.abs(Number(b.width)-Number(state.ringWidth))<=eps(); }
  function made(b){ var m=DATA.m[state.baseMetal]; return !!(m&&(m.p||[]).indexOf(b.profile)>=0); }
  function bevs(){ return all().filter(function(b){ return isBev(b)&&here(b)&&made(b); }); }
  function name(b){ return b.profile+', beveled corners'; }
  function fits(b,p){
    if(!b||!here(b)||b.profile!==(p||state.profile)) return false;
    var base=state.baseMetal, a=(state.strips||[]).filter(function(x){ return x&&x.width>0; }).map(function(x){ return { m:x.material, w:x.width }; }),
      rem=r2(state.ringWidth-a.reduce(function(t,x){ return t+x.w; },0)), l=a[a.length-1], e=eps();
    if(!a.length) return false;
    if(rem>e){ if(l.m===base) l.w=r2(l.w+rem); else a.push({ m:base, w:rem }); }
    function ok(s){ var p=0; for(var i=0;i<s.length;i++){ var w=Number(s[i].w);
        if(s[i].t==='base'){ if(!a[p]||a[p].m!==base||Math.abs(a[p].w-w)>e) return false; p++; }
        else { var f=0; while(p<a.length&&a[p].m!==base&&f<w-e) f+=a[p++].w; if(Math.abs(f-w)>e) return false; } } return p===a.length; }
    return ok(b.segments)||ok(b.segments.slice().reverse());
  }
  function sel(){ var b=state.wantsInlays!==false&&!isL()?by(state.precutStyle):null; return isBev(b)&&made(b)&&fits(b)?b:null; }
  function inlays(){ return (state.strips||[]).filter(function(x){ return x&&x.material!==state.baseMetal&&x.material!==Q&&x.width>0; }); }
  function say(t){ try{ showRuleToast(t); }catch(e){} }
  function undo(p){ try{ if(!state.strips.length) return; pushUndo(); var e=undoStack[undoStack.length-1]; if(e) e.nbBvc={ s:state.precutStyle, p:p||state.profile }; }catch(e){} }
  function redraw(){
    busy=true;
    try{ clearEstimate(); }catch(e){}
    try{ window.__V2_ROUTER__.rerenderSection('compose'); }catch(e){}
    try{ renderRing(); updatePrice(); }catch(e){}
    busy=false; paint();
  }
  function place(from){
    var l=bevs(), b=l.filter(function(x){ return fits(x); })[0], s=state, base=s.baseMetal, mine=inlays().map(function(x){ return { material:x.material, width:x.width }; }), c=[], lost=false, told=mine.length>0;
    if(!l.length) return false;
    if(b){ s.precutStyle=b.style; redraw(); return true; }
    var sum=r2(mine.reduce(function(t,x){ return t+x.width; },0));
    if(sum>0) l.forEach(function(x){ var ch=x.segments.filter(function(g){ return g.t!=='base'; }); if(ch.length===1&&Number(ch[0].w)>=sum-eps()) c.push({ b:x, gap:r2(ch[0].w-sum) }); });
    c.sort(function(x,y){ return x.gap-y.gap; });
    function open(x){ return x.segments.map(function(g){ return { material:g.t==='base'?base:Q, width:Number(g.w) }; }); }
    undo(from); s.selectedStrip=-1;
    b=c.length?c[0].b:l[0]; s.precutStyle=b.style; s.strips=open(b);
    if(c.length){
      var a=[]; s.strips.forEach(function(x){ if(x.material!==Q){ a.push(x); return; }
        mine.forEach(function(y){ var z=a[a.length-1]; if(z&&z.material===y.material) z.width=r2(z.width+y.width); else a.push(y); });
        if(c[0].gap>eps()) a.push({ material:Q, width:c[0].gap }); });
      var bad=null; try{ bad=validateProposedStrips(a.map(function(x){ return { material:x.material, width:x.width }; })); }catch(e){ bad=1; }
      if(bad) lost=true; else s.strips=a;
    } else lost=sum>0;
    redraw();
    if(told) say(lost?'Your inlays do not fit a ring blank with beveled corners. Please choose them again on the next screen. Undo is there too.':'Your inlays were moved to a ring blank with beveled corners. Please check them on the next screen. Undo is there too.');
    return true;
  }
  function tapCard(){
    var from=state.profile; state.profile=(bevs()[0]||{}).profile||from; hold=null; full=false;
    if(!sel()) place(from); mem=sel()?{ b:state.baseMetal, w:state.ringWidth }:null; paint();
  }
  function refused(p){ return !!(sel()&&inlays().length&&!all().some(function(b){ return b.corner!=='beveled'&&String(b.style)!=='L'&&fits(b,p); })); }
  function refuse(p){ full=true; paint(); say('This layout is made only with beveled corners. To get a '+p.toLowerCase()+' ring, choose another blank on the next screen.'); }
  function keep(t,f){
    var y=t.getBoundingClientRect().top; f(); if(!t.isConnected) return; var d=t.getBoundingClientRect().top-y, p=D.querySelector('.studio-controls'); if(!d) return;
    if(p&&p.scrollHeight>p.clientHeight+1&&/auto|scroll/.test(getComputedStyle(p).overflowY)) p.scrollTop+=d; else window.scrollBy(0,d);
  }
  function leave(){
    if(isL()||!(mem||isBev(by(state.precutStyle)))) return;
    var l=all().filter(function(b){ return b.corner!=='beveled'&&String(b.style)!=='L'&&fits(b); })[0], b=by(state.precutStyle);
    mem=null; full=false; state.precutStyle=null;
    if(l) state.precutStyle=l.style;
    else if(all().some(function(x){ return isBev(x)&&fits(x); })){ state.precutStyle=b?b.style:null; undo(); state.precutStyle=null; state.strips=[]; state.selectedStrip=-1; }
    redraw();
  }
  function booted(){ var b=window.__V2_BACK__; return !!(b&&(b.state.ready||b.state.sent)&&state.baseMetal); }
  function wide(){ return mem&&(mem.b!==state.baseMetal||Math.abs(mem.w-state.ringWidth)>eps()||!state.strips.length); }
  function settle(){
    if(busy||!booted()||state._quoteSubmitted) return;
    var s=state, l=all(), t0=off, was, b; off=0;
    if(!l.length){
      if(mem||(s.precutStyle!=null&&!isL()&&Object.keys(BUILDER.rules.precut_blanks||{}).some(function(m){ return isBev(by(s.precutStyle,m)); }))){ mem=null; if(!isL()) s.precutStyle=null; paint(); }
      return; }
    if(isL()){ mem=null; paint(); return; }
    if(sel()){ mem={ b:s.baseMetal, w:s.ringWidth }; paint(); return; }
    b=by(s.precutStyle); was=isBev(b);
    full=false;
    if(!was&&b&&fits(b)){ mem=null; paint(); return; }
    if(s.wantsInlays===false||!l.some(function(x){ return x.profile===s.profile&&isBev(x); })){ if(mem||was){ mem=null; if(was) s.precutStyle=null; } paint(); return; }
    var f=l.filter(function(x){ return isBev(x)&&fits(x); })[0], flat=l.some(function(x){ return !isBev(x)&&fits(x); });
    if(f&&(mem||was||!flat)){ s.precutStyle=f.style; mem={ b:s.baseMetal, w:s.ringWidth }; }
    else if(wide()&&bevs().length){ place(); mem=sel()?{ b:s.baseMetal, w:s.ringWidth }:null; }
    else if(mem||was){ off=t0||Date.now(); if(Date.now()-off<250) return later(260); off=0; mem=null; s.precutStyle=null; redraw(); }
    paint();
  }
  function later(ms){ clearTimeout(T); T=setTimeout(function(){ if(down) return later(120); try{ settle(); }catch(e){ if(window.console) console.error('bevel card:',e); } },ms||0); }

  function at(e,k,v){ if(e.getAttribute(k)!==v) e.setAttribute(k,v); }
  var PIC='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="57"><path d="M17 0H183L199 15V41Q198 51 185 53Q100 59 15 53Q2 51 1 41V15Z"/></svg>');
  function card(b){
    var c=D.createElement('div'), i=D.createElement('img'); c.className='profile-card nb-bvc-card'; i.alt=''; i.src=PIC; c.appendChild(i); c.appendChild(D.createTextNode(name(b)));
    at(c,'role','button'); at(c,'tabindex','0'); at(c,'data-nb-k',''); at(c,'data-nb-bvc','Straight top, angled edges'); return c;
  }
  function lines(h,g,o,N){
    var on=o.map(function(x){ return x.textContent; }), W={}, k=[], S=g.parentNode, had=[].slice.call(S.querySelectorAll('.nb-bvc-w'));
    all().forEach(function(b){ var p=b.profile, w=Number(b.width); if(String(b.style)==='L'||!made(b)||on.indexOf(p)>=0) return; if(!W[p]){ W[p]=[]; k.push(p); } if(W[p].indexOf(w)<0) W[p].push(w); });
    var t=k.map(function(p){ var a=W[p].sort(function(x,y){ return x-y; }).map(function(w){ return w+' mm'; }), z=a.pop(); return p+' is made in '+(a.length?a.join(', ')+' and ':'')+z+' only.'; });
    if(had.map(function(x){ return x.textContent; }).join('|')!==t.join('|')){
      had.forEach(function(x){ x.remove(); }); var at0=N||null;
      t.forEach(function(x){ var e=D.createElement('p'); e.className='nb-note nb-bvc-w'; e.textContent=x; if(at0) at0.after(e); else g.before(e); at0=e; }); }
    var only1=on.length>0&&on.every(function(x){ return x===FLAT_ONLY_PROFILE||refused(x); });
    [].forEach.call(S.querySelectorAll('.nb-warn'),function(e){ if(e.textContent.indexOf(' available on the '+FLAT_ONLY_PROFILE+' profile only')>=0&&e.hidden!==only1) e.hidden=only1; });
  }
  function paintCard(){
    var h=D.getElementById('acc-body-width'), g=h&&h.querySelector('.nb-wp .profile-grid'); if(!g) return;
    var c=g.querySelector('.nb-bvc-card'), l=all(), s=sel(), b=(l.length&&state.wantsInlays?bevs():[])[0];
    if(!l.length&&!c) return;
    var o=[].filter.call(g.children,function(x){ return x.classList.contains('profile-card')&&x!==c; }), after=b&&o.filter(function(x){ return x.textContent===b.profile; })[0];
    if(!after||(c&&c.textContent!==name(b))){ if(c) c.remove(); c=null; }
    if(!h.getClientRects().length) hold=null;
    if(after&&!c&&(s||hold!==g)){ c=card(b); after.after(c); hold=null; }
    var N=h.querySelector('.nb-sec[data-q="profile"] .nb-note:not(.nb-bvc-w)'), nm=o.map(function(x){ return x.textContent; }), a=': '+nm.join(', ')+'.', T0=N?N.textContent:'';
    if(N&&c&&T0.slice(-a.length)===a){ N.__nbBvc=T0; N.textContent=T0.slice(0,-a.length)+': '+nm.map(function(x){ return b&&x===b.profile?x+', '+x+' with beveled corners':x; }).join(', ')+'.'; }
    else if(N&&!c&&N.__nbBvc){ N.textContent=N.__nbBvc; N.__nbBvc=null; }
    if(l.length&&hold!==g) lines(h,g,o,N);
    if(!c) return;
    o.forEach(function(x){ var on=!s&&x.textContent===state.profile; if(x.classList.contains('selected')!==on) x.classList.toggle('selected',on); at(x,'aria-pressed',''+on); });
    if(c.classList.contains('selected')!==!!s) c.classList.toggle('selected',!!s); at(c,'aria-pressed',''+!!s);
    var m=h.querySelector('.nb-sec[data-q="profile"] .nb-state'), t=s?name(s):state.profile; if(m&&m.textContent!==t) m.textContent=t;
  }
  function only(){ return !!(!full&&!isL()&&state.wantsInlays!==false&&all().length&&(sel()||(mem&&mem.b===state.baseMetal))); }
  function paintList(){
    var pc=BUILDER.precut_choice; if(!pc) return;
    if(listed!==pc){ listed=pc; var n=pc.show_first; try{ Object.defineProperty(pc,'show_first',{ configurable:true, enumerable:true, get:function(){ return only()?all().length:n; }, set:function(v){ n=v; } }); }catch(e){} }
    var t=only()?'.nb-lay-card[data-nb-style]'+all().filter(isBev).map(function(b){ return ':not([data-nb-style="'+String(b.style).replace(/["\\]/g,'')+'"])'; }).join('')+'{display:none}':'';
    if(!css){ css=D.createElement('style'); css.id='nb-bvc-css'; D.head.appendChild(css); }
    if(css.textContent!==t){ css.textContent=t; try{ window.__V2_LAYOUTS__.paint(); }catch(e){} }
  }
  function paintSum(){
    var k=''; try{ k=BUILDER.ui_texts.summary_page.row_width; }catch(e){} if(!k) return;
    var s=sel(), T=', beveled corners';
    [].forEach.call(D.querySelectorAll('#acc-body-summary .nb-s7d-row'),function(r){ var a=r.querySelector('.nb-s7d-k'), v=r.querySelector('.nb-s7d-v'); if(!a||!v||a.textContent!==k) return;
      var t=v.textContent, p=t.slice(-T.length)===T?t.slice(0,-T.length):t, n=s&&p.slice(-s.profile.length)===s.profile?p+T:p; if(n!==t) v.textContent=n; });
  }
  function paint(){ if(busy) return; try{ paintCard(); paintList(); paintSum(); }catch(e){ if(window.console) console.error('bevel card:',e); } }

  var n=0;
  function boot(){
    var ok=false; try{ ok=window.__V2_REDESIGN_STEPS__&&window.__V2_BACK__&&window.__V2_BACK__.state.ready&&BUILDER.rules&&state; }catch(e){}
    if(!ok) return ++n<3600&&setTimeout(boot,50);
    var w=D.getElementById('acc-body-width'), c=D.getElementById('acc-body-compose'), g=w&&w.querySelector('.profile-grid');
    if(!w||!c) return;
    if(g&&w.getClientRects().length) hold=g;
    var rr=renderRing; renderRing=window.renderRing=function(){ var r=rr.apply(this,arguments); if(!busy) later(0); return r; };
    var mo=new MutationObserver(paint); mo.observe(w,{ childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:['class'] });
    new MutationObserver(function(){ paint(); later(0); }).observe(c,{ childList:true, subtree:true });
    var pw=D.getElementById('acc-panel-width'), su=D.getElementById('acc-body-summary');
    if(pw) new MutationObserver(paint).observe(pw,{ attributes:true, attributeFilter:['class','style'] });
    if(su) new MutationObserver(function(){ try{ paintSum(); }catch(e){} }).observe(su,{ childList:true, subtree:true, characterData:true });
    var ua=undoAction; undoAction=function(){ try{ var e=undoStack[undoStack.length-1], t=e&&e.nbBvc; if(t&&!isL()){ state.precutStyle=t.s; state.profile=t.p; mem=null; full=false; } }catch(x){} return ua.apply(this,arguments); };
    c.addEventListener('click',function(e){ var k=e.target.closest&&e.target.closest('.nb-lay-card[data-nb-style]'); if(k&&isBev(by(k.getAttribute('data-nb-style')))) full=false; },true);
    ['pointerdown','touchstart'].forEach(function(e){ addEventListener(e,function(){ down=true; },{ capture:true, passive:true }); });
    ['pointerup','pointercancel','touchend','touchcancel'].forEach(function(e){ addEventListener(e,function(x){ down=!!(x.touches&&x.touches.length); },{ capture:true, passive:true }); });
    w.parentNode.addEventListener('click',function(e){
      var k=e.target.closest&&e.target.closest('.profile-card'); if(!k||!w.contains(k)||!all().length) return;
      var own=k.classList.contains('nb-bvc-card'), p=k.textContent.trim(); if(!own&&!refused(p)) return;
      e.stopPropagation(); e.preventDefault(); if(own) keep(k,tapCard); else refuse(p);
    },true);
    w.addEventListener('click',function(e){
      var t=e.target, k=t.closest&&t.closest('.profile-card'); if(k&&all().length) keep(k,leave);
      if(hold) keep(t,function(){ hold=null; paint(); });
    });
    paint(); later(0);
  }
  window.__NB_BVC__={ sel:sel, settle:settle, paint:paint };
  boot();
})();
(function(){
  try{
    if(window.__NB_PSO__) return;
    var S={ seq:0, flagged:0, shown:false, boot:false };
    window.__NB_PSO__=S;
    function st(){ try{ return (typeof state!=='undefined'&&state)?state:null; }catch(e){ return null; } }
    function sv(){ try{ return (typeof SERVICES!=='undefined'&&SERVICES)?SERVICES:null; }catch(e){ return null; } }
    function precut(s){ try{ var pb=BUILDER&&BUILDER.rules&&BUILDER.rules.precut_blanks, l=pb&&s&&s.baseMetal&&pb[s.baseMetal]; return Array.isArray(l)&&l.length>0; }catch(e){ return false; } }
    function unknown(){ try{ return !!(window.__V2_SIZE__&&window.__V2_SIZE__.state&&window.__V2_SIZE__.state.unknown); }catch(e){ return false; } }
    function startFresh(){
      try{ window.removeEventListener('beforeunload',_exitGuard); }catch(e){}
      try{ document.removeEventListener('mouseout',_exitIntentHandler); }catch(e){}
      try{ ringAudit.record('navigation','new_design',{}); }catch(e){}
      var N=window.__V2_NEW_DESIGN__;
      if(N){ N.leaving=true; try{ var f=new URL(N.freshUrl()); f.searchParams.delete('ps'); f.searchParams.delete('sb'); N.go(f.toString()); return; }catch(e){} }
      try{ var u=new URL(location.href); ['design','su','sg','ps','sb','step'].forEach(function(k){ u.searchParams.delete(k); }); u.hash=''; try{ localStorage.removeItem('nb-ring-design'); }catch(x){} location.replace(u.toString()); }catch(e){}
    }
    function warn(){
      if(S.shown||document.getElementById('nbPsoAsk')) return;
      S.shown=true;
      var s=st(), metal=(s&&s.baseMetal)||'', size=(s&&s.ringSize!=null)?String(s.ringSize):'';
      try{ var a=document.getElementById('nbNewAsk'); if(a) a.remove(); }catch(e){}
      var o=document.createElement('div'); o.id='nbPsoAsk'; o.setAttribute('role','alertdialog'); o.setAttribute('aria-modal','true'); o.setAttribute('aria-labelledby','nbPsoTitle'); o.setAttribute('aria-describedby','nbPsoText');
      var box=document.createElement('div'); box.className='nb-pso-box';
      var h=document.createElement('h3'); h.id='nbPsoTitle'; h.textContent='Not in stock in your size';
      var p=document.createElement('p'); p.id='nbPsoText';
      p.textContent='Sorry, the '+(metal?nbN(metal)+' ':'')+'ring blank you chose is not in stock'+(size?' in size '+size:' in your size')+'. Your choices will be cleared so you can start a new design.';
      var row=document.createElement('div'); row.className='nb-pso-row';
      var go=document.createElement('button'); go.type='button'; go.className='nb-pso-go'; go.textContent='Start a new design';
      go.addEventListener('click',function(){ go.disabled=true; startFresh(); });
      row.appendChild(go); box.appendChild(h); box.appendChild(p); box.appendChild(row); o.appendChild(box);
      document.body.appendChild(o);
      try{ go.focus(); }catch(e){}
    }
    function open_(){ var s=st(); try{ return !!(s&&Array.isArray(s.strips)&&s.strips.some(function(t){ return t&&t.material==='(choose)'; })); }catch(e){ return false; } }
    function release(){
      if(!S.held||open_()||S.shown) return;
      S.held=false; var s=st();
      if(s&&precut(s)&&s.ringSize!=null&&!unknown()&&typeof updatePrice==='function'){ try{ _lastEstimateKey=null; }catch(e){} try{ updatePrice(); }catch(e){} }
    }
    ['click','pointerup','change','keyup'].forEach(function(ev){ window.addEventListener(ev,function(){ if(S.held) setTimeout(release,450); },true); });
    window.addEventListener('popstate',function(){ if(S.held) setTimeout(release,200); });
    var nf=window.fetch;
    if(typeof nf==='function') window.fetch=function(input,init){
      var v=sv(), url=(typeof input==='string')?input:((input&&input.url)||'');
      if(!v||!url||url!==v.estimate_url) return nf.apply(this,arguments);
      var seq=++S.seq, p=nf.apply(this,arguments);
      try{ p.then(function(res){ return res.clone().json().then(function(j){ if(seq!==S.seq) return; if(j&&j.ok&&j.precutSizeOut===true){ S.flagged++; if(open_()){ S.held=true; return; } S.held=false; warn(); }     }); }).catch(function(){}); }catch(e){}
      return p;
    };
    function bootCheck(){
      if(S.boot) return; S.boot=true;
      var s=st();
      if(s&&precut(s)&&s.ringSize!=null&&!unknown()&&typeof updatePrice==='function'){ try{ _lastEstimateKey=null; }catch(e){} try{ updatePrice(); }catch(e){} }
    }
    if(document.readyState==='complete') setTimeout(bootCheck,0); else window.addEventListener('load',function(){ setTimeout(bootCheck,0); });
  }catch(e){}
})();
(function(){
  try{
    var a=document.getElementById('v2-exit-btn'); if(!a||window.__NB_FROM__) return;
    var KEY='nb-ring-from', OK=/^[^\s\/\\?#%&"'<>\u0000-\u001f]{1,120}$/u, F=window.__NB_FROM__={ h:'', set:set }, home='', last='';
    function put(){ try{ if(F.h) sessionStorage.setItem(KEY,F.h); else sessionStorage.removeItem(KEY); }catch(e){} }
    function same(){
      try{ var n=performance.getEntriesByType('navigation')[0]; if(n&&n.type==='reload') return true; }catch(e){}
      try{ return new URL(document.referrer).origin===location.origin; }catch(e){ return false; }
    }
    function path(u){ return new URL(u).pathname.replace(/\/+$/,''); }
    function back(){ try{ var h=window.__NB_S7__&&window.__NB_S7__.host, b=h&&h.backUrl; if(b&&!(h.pageUrl&&path(h.pageUrl)===path(b))) return b; }catch(e){} return ''; }
    function set(){ try{ if(a.href!==last) home=a.href; a.href=back()||(F.h?'https://www.jewelrybyjohan.com/products/'+encodeURIComponent(F.h):home); last=a.href; }catch(e){} }
    var raw=null; try{ raw=new URLSearchParams(location.search).get('listing'); }catch(e){}
    if(raw!=null&&OK.test(raw)) F.h=raw;
    else if(same()) try{ var o=sessionStorage.getItem(KEY); if(o&&OK.test(o)) F.h=o; }catch(e){}
    put(); set();
    document.addEventListener('nb-s7-change',set); document.addEventListener('DOMContentLoaded',set);
    window.addEventListener('pageshow',function(e){ if(e.persisted) put(); });
    document.addEventListener('click',function(e){
      try{ if(window.self===window.top||!e.target.closest('.v2-upsell-leave')) return; }catch(x){ return; }
      e.preventDefault(); e.stopImmediatePropagation(); a.click();
    },true);
  }catch(e){}
})();
(function(){
  try{
    if(window.__NB_LISTING__) return;
    var KEY='nb-ring-listing', OK=/^[^\s\/\\?#%&"'<>\u0000-\u001f]{1,120}$/u    , AGE=2592e6, L={ h:'', done:false };
    function store(){ try{ return window.localStorage||null; }catch(e){ return null; } }
    function put(h){ L.h=h||''; try{ var s=store(); if(s){ if(L.h) s.setItem(KEY,JSON.stringify({ h:L.h, t:Date.now() })); else s.removeItem(KEY); } }catch(e){} }
    function saved(){ try{ var s=store(), o=s?JSON.parse(s.getItem(KEY)||'null'):null; if(o&&typeof o.h==='string'&&OK.test(o.h)&&typeof o.t==='number'&&Date.now()-o.t<AGE) return o.h; }catch(e){} return ''; }
    function strip(){ try{ var u=new URL(location.href); if(u.searchParams.has('listing')){ u.searchParams.delete('listing'); history.replaceState(history.state,'',u.href); } }catch(e){} }
    function resolve(){
      if(L.done) return true;
      var B=window.__V2_BACK__, H=B&&B.state; if(!H||!H.ready) return false;
      L.done=true;
      var p=null, raw=null; try{ p=new URLSearchParams(location.search); raw=p.get('listing'); }catch(e){}
      if(H.link&&H.linkOk&&p&&p.get('design')){ if(raw!=null&&OK.test(raw)) put(raw); else { put(''); if(raw!=null) strip(); } }
      else { if(raw!=null) strip(); put(H.restored?saved():''); }
      return true;
    }
    var nf=window.fetch;
    if(typeof nf==='function') window.fetch=function(input,init){
      var i2=null;
      try{
        var sv=(typeof SERVICES!=='undefined'&&SERVICES)?SERVICES:null, url=(typeof input==='string')?input:((input&&input.url)||'');
        if(sv&&url&&url===sv.quote_url&&init&&typeof init.body==='string'){
          resolve();
          var b=L.h?JSON.parse(init.body):null;
          if(b&&typeof b==='object'&&!Array.isArray(b)){ b.listing=L.h; i2=Object.assign({},init,{ body:JSON.stringify(b) }); }
        }
      }catch(e){ i2=null; }
      if(!i2) return nf.apply(this,arguments);
      var q=nf.call(this,input,i2);
      try{ q.then(function(r){ return r.clone().json().then(function(j){ if(r.ok&&j&&j.ok===true){ var h=L.h; put(''); try{ if(window.__NB_LP__&&__NB_LP__.on&&__NB_LP__.listing===h) L.h=h; }catch(e){} }     }); }).catch(function(){}); }catch(e){}
      return q;
    };
    var n=0, iv=setInterval(function(){ if(resolve()||++n>900) clearInterval(iv); },200);
    resolve();
    (function(){
      var LK='nb-ring-link', M={ d:'', on:false, q0:null, done:false };
      function ss(v){ try{ if(v) sessionStorage.setItem(LK,v); else sessionStorage.removeItem(LK); }catch(e){} }
      function num(a,b){ a=(a||[]).map(function(x){ return [x.material,x.width]; }); while(a.length&&a[a.length-1][0]===b) a.pop(); return a; }
      function key(z,q){ return JSON.stringify([z.bm,Number(z.w),z.p,num(z.st,z.bm),z.sl||z.bm,z.f,q.get('su')==='1'?0:Number(z.sz),z.eng||'',z.eng?z.font||'':'',q.get('su')==='1',q.get('sg')||'']); }
      function read(q){ var p=new URLSearchParams(q); return key(JSON.parse(atou(p.get('design'))),p); }
      function ahead(H,B){
        var ua=navigator.userActivation, h=history.state, l, i, n;
        if(!M.n0||history.length!==M.n0||H.busy||H.popN>H.tapN||!ua||!ua.isActive||!h||h.nbB!==1||h.g||B.layers()) return;
        l=Array.prototype.filter.call(document.querySelectorAll('#studio-tool-rail .tool-tab[data-sec]'),function(t){ return !t.hidden; }).map(function(t){ return t.getAttribute('data-sec'); });
        i=l.indexOf(state._openSection); n=i>=0?l[i+1]:null; if(!n) return;
        H.far=n; H.stray=true; B.reconcile();
      }
      function note(ev){
        try{
          var B=window.__V2_BACK__, H=B&&B.state, nd=window.__V2_NEW_DESIGN__; if(!H||!H.ready) return; if(nd&&nd.leaving){ ss(''); return; }
          if(!M.done){ M.done=true; var p=new URLSearchParams(location.search), was=''; try{ was=sessionStorage.getItem(LK)||''; }catch(e){}
            if(H.link&&H.linkOk){ M.d=p.get('design')||''; M.sb=p.has('sb'); M.k=read(location.search); M.n0=history.length; ss(''); }
            else if(H.restored&&was){ M.d=was.replace(/^\d+/,''); M.on=true; } else if(was) ss(''); }
          if(!M.d) return;
          if(!M.on){ var o=B.saved(); if(!o) return; if(M.q0==null) M.q0=o.q; if(M.sb?o.q!==M.q0:read(o.q)!==M.k) M.on=true; }
          if(M.on&&!ev) ahead(H,B);
          if(M.on) ss(history.length+M.d);
        }catch(e){}
      }
      setInterval(note,500); document.addEventListener('click',function(){ setTimeout(note,300); },true);
      window.addEventListener('pagehide',note); document.addEventListener('visibilitychange',note); note();
      window.__NB_LINKNOTE__=M;
    })();
    window.__NB_LISTING__={ v:1, get:function(){ resolve(); return L.h; } };
  }catch(e){}
})();
(function(){
  try{
    var T='This design uses a material we no longer offer. Please start a new design or contact us.', E=null, D=document;
    var gone=function(){
      var n=performance.getEntriesByType('navigation')[0], raw=n&&new URL(n.name).searchParams.get('design'); if(!raw) return false;
      var c=JSON.parse(atou(raw.replace(/ /g,'+'))), off=BUILDER.disabled_materials||[];
      return [c.bm,c.sl].concat((Array.isArray(c.st)?c.st:[]).map(function(x){ return x&&x.material; })).some(function(m){ return typeof m==='string'&&m&&m!=='(choose)'&&(!DATA.m[m]||off.indexOf(m)>=0); });
    };
    var show=function(){
      var h=D.getElementById('acc-body-metal'); if(state.baseMetal){ if(E) E.remove(); E=null; return false; }
      if(!h) return true;
      if(!E){ E=D.createElement('p'); E.id='nbLinkGone'; E.setAttribute('role','alert'); E.textContent=T;
        E.style.cssText='margin:0 0 12px;padding:10px 12px;border-radius:var(--nb-r-sm);background:var(--nb-warn-bg);color:var(--nb-warn);font-size:15px;font-weight:600;line-height:1.4'; }
      if(h.firstChild!==E) h.insertBefore(E,h.firstChild);
      return true;
    };
    var n=0, iv=setInterval(function(){
      try{
        var B=window.__V2_BACK__, H=B&&B.state; if(!H||!H.ready||typeof state==='undefined'||typeof DATA==='undefined'||!DATA||!DATA.m){ if(++n>900) clearInterval(iv); return; }
        clearInterval(iv); if(H.linkOk!==false||!gone()||!show()) return;
        var h=D.getElementById('acc-body-metal'), mo=new MutationObserver(function(){ if(!show()) mo.disconnect(); });
        if(h) mo.observe(h,{ childList:true });
      }catch(e){ clearInterval(iv); }
    },100);
  }catch(e){}
})();
(function(){
  function builderOn(){ var c=document.body.classList; return c.contains('nb-pc')||c.contains('nb-easy'); }
  function amount(txt){ var m=String(txt||'').replace(/,/g,'').match(/\d+(?:\.\d+)?/g); if(!m) return 0; var best=0; for(var i=0;i<m.length;i++){ var n=parseFloat(m[i]); if(n>best) best=n; } return best; }
  function update(){
    var box=document.getElementById('v2-price'); if(!box) return;
    var amt=document.getElementById('v2-price-amount')||box;
    var empty=builderOn()&&!(amount(amt.textContent)>0);
    if(box.classList.contains('nb-total-empty')!==empty) box.classList.toggle('nb-total-empty',empty);
  }
  var queued=false;
  function schedule(){ if(queued) return; queued=true; setTimeout(function(){ queued=false; try{ update(); }catch(e){ if(window.console) console.error('total box:',e); } },0); }
  function start(){
    var box=document.getElementById('v2-price'); if(!box) return;
    try{ new MutationObserver(schedule).observe(box,{ childList:true, subtree:true, characterData:true }); }catch(e){}
    try{ new MutationObserver(schedule).observe(document.body,{ attributes:true, attributeFilter:['class'] }); }catch(e){}
    schedule();
  }
  window.__V2_TOTALBOX__={ update:update, amount:amount };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
(function(){
  function builderOn(){ var c=document.body.classList; return c.contains('nb-pc')||c.contains('nb-easy'); }
  function staff(){ try{ return typeof _staffMode!=='undefined'&&!!_staffMode; }catch(e){ return false; } }
  function check(){
    if(!staff()||!builderOn()) return;
    if(typeof designReady!=='function'||!designReady()) return;
    if(typeof staffDesignDigestLite!=='function') return;
    var host=document.getElementById('acc-body-metal'); if(!host) return;
    var el=host.querySelector('.mat-card .staff-price'); if(!el) return;
    var key=el.__staffKey_text, now=staffDesignDigestLite();
    if(typeof key==='string'&&key.slice(key.lastIndexOf('|')+1)===now) return;
    if(!window.__V2_ROUTER__||typeof window.__V2_ROUTER__.rerenderSection!=='function') return;
    window.__V2_ROUTER__.rerenderSection('metal');
  }
  var queued=false;
  function schedule(){ if(queued) return; queued=true; setTimeout(function(){ queued=false; try{ check(); }catch(e){ if(window.console) console.error('staff prices:',e); } },80); }
  function start(){
    if(!staff()) return;
    document.addEventListener('click',schedule,true);
    document.addEventListener('change',schedule,true);
    ['acc-sum-size','tool-sum-size','acc-sum-width','tool-sum-width','v2-price'].forEach(function(id){
      var e=document.getElementById(id); if(!e) return;
      try{ new MutationObserver(schedule).observe(e,{ childList:true, subtree:true, characterData:true }); }catch(err){}
    });
    schedule();
  }
  window.__V2_STAFFPRICES__={ check:check };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
(function(){
  function builderOn(){ var c=document.body.classList; return c.contains('nb-pc')||c.contains('nb-easy'); }
  function shown(e){ return !!(e&&e.getClientRects().length); }
  function update(){
    var box=document.getElementById('v2-price'); if(!box) return;
    var panel=document.getElementById('acc-panel-summary'), own=panel?panel.querySelector('#acc-body-summary .summary-total'):null;
    var twice=builderOn()&&!!(panel&&panel.classList.contains('open')&&shown(own));
    if(box.classList.contains('nb-total-twice')!==twice) box.classList.toggle('nb-total-twice',twice);
  }
  var queued=false;
  function schedule(){ if(queued) return; queued=true; setTimeout(function(){ queued=false; try{ update(); }catch(e){ if(window.console) console.error('one total:',e); } },0); }
  function start(){
    var panel=document.getElementById('acc-panel-summary'), body=document.getElementById('acc-body-summary');
    try{ if(panel) new MutationObserver(schedule).observe(panel,{ attributes:true, attributeFilter:['class'] }); }catch(e){}
    try{ if(body) new MutationObserver(schedule).observe(body,{ childList:true, subtree:true }); }catch(e){}
    try{ new MutationObserver(schedule).observe(document.body,{ attributes:true, attributeFilter:['class'] }); }catch(e){}
    document.addEventListener('toggle',schedule,true);
    schedule();
  }
  window.__V2_ONETOTAL__={ update:update };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
(function(){
  'use strict';
  if(window.__NB_HV__) return;
  var V=[
    { title:'Add two inlays and move them', line:'Titanium, meteorite, dinosaur bone',
      wide:{ len:'3:24', 
        orig:'https://cdn.shopify.com/videos/c/o/v/49d968ee4b5b40d5a84649ca6182c935.mp4', 
        '1080':'https://cdn.shopify.com/videos/c/vp/49d968ee4b5b40d5a84649ca6182c935/49d968ee4b5b40d5a84649ca6182c935.HD-1080p-2.5Mbps-106659337.mp4', 
        '720':'https://cdn.shopify.com/videos/c/vp/49d968ee4b5b40d5a84649ca6182c935/49d968ee4b5b40d5a84649ca6182c935.HD-720p-1.6Mbps-106659337.mp4', 
        '480':'https://cdn.shopify.com/videos/c/vp/49d968ee4b5b40d5a84649ca6182c935/49d968ee4b5b40d5a84649ca6182c935.SD-480p-0.9Mbps-106659337.mp4' },
      phone:{ len:'3:15', 
        orig:'https://cdn.shopify.com/videos/c/o/v/20ec970690d24cdd8180d14511743b55.mp4', 
        '1080':'https://cdn.shopify.com/videos/c/vp/20ec970690d24cdd8180d14511743b55/20ec970690d24cdd8180d14511743b55.HD-1080p-2.5Mbps-106659341.mp4', 
        '720':'https://cdn.shopify.com/videos/c/vp/20ec970690d24cdd8180d14511743b55/20ec970690d24cdd8180d14511743b55.HD-720p-1.6Mbps-106659341.mp4', 
        '480':'https://cdn.shopify.com/videos/c/vp/20ec970690d24cdd8180d14511743b55/20ec970690d24cdd8180d14511743b55.SD-480p-0.9Mbps-106659341.mp4' } },
    { title:'Pick a wood and set its width', line:'14k gold, green box elder',
      wide:{ len:'2:34', 
        orig:'https://cdn.shopify.com/videos/c/o/v/283583e2d5eb4f54b1539882d2dc0f56.mp4', 
        '1080':'https://cdn.shopify.com/videos/c/vp/283583e2d5eb4f54b1539882d2dc0f56/283583e2d5eb4f54b1539882d2dc0f56.HD-1080p-2.5Mbps-106659338.mp4', 
        '720':'https://cdn.shopify.com/videos/c/vp/283583e2d5eb4f54b1539882d2dc0f56/283583e2d5eb4f54b1539882d2dc0f56.HD-720p-1.6Mbps-106659338.mp4', 
        '480':'https://cdn.shopify.com/videos/c/vp/283583e2d5eb4f54b1539882d2dc0f56/283583e2d5eb4f54b1539882d2dc0f56.SD-480p-0.9Mbps-106659338.mp4' },
      phone:{ len:'2:27', 
        orig:'https://cdn.shopify.com/videos/c/o/v/f51915fd527945309e7bf0d05b51233c.mp4', 
        '1080':'https://cdn.shopify.com/videos/c/vp/f51915fd527945309e7bf0d05b51233c/f51915fd527945309e7bf0d05b51233c.HD-1080p-2.5Mbps-106659342.mp4', 
        '720':'https://cdn.shopify.com/videos/c/vp/f51915fd527945309e7bf0d05b51233c/f51915fd527945309e7bf0d05b51233c.HD-720p-1.6Mbps-106659342.mp4', 
        '480':'https://cdn.shopify.com/videos/c/vp/f51915fd527945309e7bf0d05b51233c/f51915fd527945309e7bf0d05b51233c.SD-480p-0.9Mbps-106659342.mp4' } },
    { title:'Add three inlays and change them', line:'Tungsten, ashes, gold',
      wide:{ len:'3:47', 
        orig:'https://cdn.shopify.com/videos/c/o/v/8aca484a6f814ef2b5c8f60521551762.mp4', 
        '1080':'https://cdn.shopify.com/videos/c/vp/8aca484a6f814ef2b5c8f60521551762/8aca484a6f814ef2b5c8f60521551762.HD-1080p-2.5Mbps-106659339.mp4', 
        '720':'https://cdn.shopify.com/videos/c/vp/8aca484a6f814ef2b5c8f60521551762/8aca484a6f814ef2b5c8f60521551762.HD-720p-1.6Mbps-106659339.mp4', 
        '480':'https://cdn.shopify.com/videos/c/vp/8aca484a6f814ef2b5c8f60521551762/8aca484a6f814ef2b5c8f60521551762.SD-480p-0.9Mbps-106659339.mp4' },
      phone:{ len:'3:40', 
        orig:'https://cdn.shopify.com/videos/c/o/v/0a46a16dcb1846c1a5c24b39c34ced66.mp4', 
        '1080':'https://cdn.shopify.com/videos/c/vp/0a46a16dcb1846c1a5c24b39c34ced66/0a46a16dcb1846c1a5c24b39c34ced66.HD-1080p-2.5Mbps-106659343.mp4', 
        '720':'https://cdn.shopify.com/videos/c/vp/0a46a16dcb1846c1a5c24b39c34ced66/0a46a16dcb1846c1a5c24b39c34ced66.HD-720p-1.6Mbps-106659343.mp4', 
        '480':'https://cdn.shopify.com/videos/c/vp/0a46a16dcb1846c1a5c24b39c34ced66/0a46a16dcb1846c1a5c24b39c34ced66.SD-480p-0.9Mbps-106659343.mp4' } },
    { title:'Start with a ring from our store', line:'Crushed emerald ring',
      wide:{ len:'5:58', 
        orig:'https://cdn.shopify.com/videos/c/o/v/64512f03e1f242a096eecefdf4ea6aaa.mp4', 
        '1080':'https://cdn.shopify.com/videos/c/vp/64512f03e1f242a096eecefdf4ea6aaa/64512f03e1f242a096eecefdf4ea6aaa.HD-1080p-2.5Mbps-106659340.mp4', 
        '720':'https://cdn.shopify.com/videos/c/vp/64512f03e1f242a096eecefdf4ea6aaa/64512f03e1f242a096eecefdf4ea6aaa.HD-720p-1.6Mbps-106659340.mp4', 
        '480':'https://cdn.shopify.com/videos/c/vp/64512f03e1f242a096eecefdf4ea6aaa/64512f03e1f242a096eecefdf4ea6aaa.SD-480p-0.9Mbps-106659340.mp4' },
      phone:{ len:'5:49', 
        orig:'https://cdn.shopify.com/videos/c/o/v/38d68ea8367e4825870ede231c7214ce.mp4', 
        '1080':'https://cdn.shopify.com/videos/c/vp/38d68ea8367e4825870ede231c7214ce/38d68ea8367e4825870ede231c7214ce.HD-1080p-2.5Mbps-106659344.mp4', 
        '720':'https://cdn.shopify.com/videos/c/vp/38d68ea8367e4825870ede231c7214ce/38d68ea8367e4825870ede231c7214ce.HD-720p-1.6Mbps-106659344.mp4', 
        '480':'https://cdn.shopify.com/videos/c/vp/38d68ea8367e4825870ede231c7214ce/38d68ea8367e4825870ede231c7214ce.SD-480p-0.9Mbps-106659344.mp4' } }
  ];
  var PIC=[
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5Ojf/2wBDAQoKCg0MDRoPDxo3JR8lNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzf/wAARCACKALgDASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAAAQACAwYHBAUI/8QAPxAAAQMDAgIHBQUHAgcAAAAAAQACAwQFERIhBjEHE0FRYZGxIiMycYEUQqGywSQzUmLR4fA2ckNTc4SSwuL/xAAZAQEBAQEBAQAAAAAAAAAAAAAAAgEDBAX/xAAfEQEBAQACAgMBAQAAAAAAAAAAAQIDERIxISJBBCP/2gAMAwEAAhEDEQA/AMubyRQSCtIooBEIETpGfJRhF5y7HYEEBCIQCKAooJwQEBOAQCeAgQCeAgE4ICAnAJBOAQABOARARAQABHCcAjhA3CRCeAkQghcEk9wSQeUiEEggIRJwCUEJDsB9UDEUAnBAUgkuy0W+a63GCipx7crsZ/hHafoEHdw5w5W36YinAjgYfeTP+FvgO8+CusfRxbQ0CWuqnO7S0NA9CrXbaCC10EVHSt0xRjHiT2k+JU255KLpXSoP6MKeRhdS3OTPY18Y9QV50nR+YXBktZM053Ipw4DyctGppTFIM8u1d08IkaHA4I7fBTrVk7VmTvqsorej+rhh6+jrYamEczpLS35jdclJwfUVD2xmsgje7GnWHYd9QCtdpmEPcS7bk5uM5Xh3K3MoaiWZjCISzU0A8nZxj6ZysxyeXo3jxrOL5wpdbIwS1MbZIM4MsRy0fPtC8YLa7HVivp5qOs0y5B2dvrYeYI8FmPGFjNiu7oYwTTSjXC477d2fBdJUWPEATgEApAFTAARATgE4BA3CBCkwkQggeEk94SQeIkEEUDgo3HLj3J+cZPcokDgigkgK0joqtWmGpukjd3nqosjsG7j6D6FZut64foBbbLR0YGDHENX+47n8SVmmx2FuSjpT8JYUKRubkLvo3dbTgHfGxXJhT284lkZ3jKDzGyy0dSaeM9Y7Xp6tz85b2Hw2712XmF9TaJtIzJGNYHfjf0XXUwxteZQwazgk454U0bQ4EHBBG+CvNm+PJ076+3H2odrqfs1XDUZ0gH2mju/z0Xp9I1sbXcPuqWNBlpHdY09uk7OHofouWuo2sqHRxlxj1OYM9ju0KzUTGV9kbDJ7TZITE/t7ML1POwpqe1KWJ8E8kMnxxuLXfMHCc1Wk4BOASaE4BAsIEJ4CJCDneEk94SQV1FBFAnbMPko0+T4R80wIHJIBFB6vC1J9u4ht9OWa2umaXD+Ubn8At5A2WP8ARdT9dxQJMbQwvd54H6rY8eyp17VEeEsJyWFLTcLkt9yZJxLLbhjVFA2Qn/cTt+A8124VE4Zruv6ULjhw0lpj/wDEtH9UGl1jPYackbrnp2Fk7DnOrIK7bgWR0rnvcGtaQSSV4VDUGpuY1SHq4nAMDTs4lctfFdc/OXHderiutVG9w0OaHHbcE43HmfxXqcORGOmli9nAk1DTywQD65UN/pwLlHJpbh7W8+eQefopeFJzPFUNcDlrg7sxvldXFk3GdOaXiq5Rkc5i/b+YB36rymqz9KEfV8WSO/jhY78MfoquxdImpWqRoUbVK1AQESEQnY2Qc8gSTpUkFXRQRCAScmhNRk5j5IICigkg0HofhDq64TEHLY2NH1JP6Bam4YaFmvQ4Bi6HG+Yv/ZafKzDGeKi+1RBhLCfpSwsajcNisl4EnMvSB1wP72SVx8c5K1irJjpZnjm1hI8lj/RqDJxhTux2PJ8v7rYxt96la23ytc3VqGAPqvMgYIIYCSSQ4bt7yV13d3ueWQdPqvAqqivfcKKjtsccsjy6QxPODIGjJaDyB7s7dm3NfK5/PfL1Hu4vHPH3Xff3uc5rnb+xp8dyjwe0slqC7bW0EDwyvJulxp65kb4tWzS17HjS+NwO7XA8iO4r0OE36ayqYAQ1jQBn5lev+bWrmzX483LJL3FN6WP9URHvpWfmcqgxWzpWdniaLwpW/mcqiwr2T041O1SBRNTwVrEoKdnZRgpE7IGyFJNeUkFaRCaiEAk+78k0J0nIJoQFFBJBpvQ4R1dzHbqj9HLVJ2+5hPeCso6G3jVdGdvuj+ZazKc00PhlRfao5sJaU7KSxrluA/Yaj/pu9Fk/RNEX8SvkwMMgP5mrXK1pko52N5ujcB5LNeh+lIqrhUOHwhsfqT+i2emNFvsro6AyNHwvaXeAzuvHrp6q3XC23C3UhrJA2QNGcMBcwgFx7B8t16V+Y6ajEbZCzLsnbOoDsXFYJZKlzesx7rLSB3Y2Xm1iXkmnozf87FXuldNeb/LcDNHEerYXRQtA2I+GTfd7HBzc7HA7iArXwljFQ/VqJDQXeO+V5V9jhjr5xThjSRqdgY3HP6lenwa0ttsjj2ykZ78BehwUXpOl18Ulv8EDG+p/VVhhXr8dVP2jiuvcCcMc2Pf+VoB/HK8ZhXSekVOCngqEFPyglBSJUYKJKAPKSY8pIK+kEkkCf8P1TAnndpHgowgckkkgvvRBUaLzW05I95AHeOWu/wDorYS7MAHcVg3RzVtpOLaTU7DZg6I/UbfiAt1acswpvtULKWUxJS047ghVbo7tpt9uqi4EOkqpeYwcB2kfl/FWcnAyhSsDIzgAZJOAEHLcpG9a1pcNh6plsgjFXLUN2OgNdvsf8wuSrkElU/xPP5Lp3o7PPJHlz3NJGe87Bcc2a06365VszOqqqocGgtkfJvgbZ5Z8wrXZWsitUAYfY05BPaO9Ucv639kp9LtTgA7f2nHbyVs4iqW2jheqfHgdVB1cfzPsj1XdyY5c6o1t0q6r/nTPf5nKiaSoGqVpVoTAp+VECnZQSApEpmUiUAeUkx5SQeMkkggcOe6ixg4PYpEyT4s96BJIIoJqKpfR1kFVF+8hkbI35g5X0bb6mOrpIaiJ2WSsD2nwIyvmta50VX0VdrdbJn+/pN2DvjP9Dt5KdRsX5wwfBNTshw3THHT2qVGyHbSOZUF0qhR26WQZ1Y0sxzydgnh2XZKrnENXFVTtpwdTYjuM7F39lOr1G5ndQ2ueSaYwkue4END8Yz/ddHGlxFNBT0EZOqT2nAH7o2Hn+i6LMyOCB1XJhkMbTp7h3lVC91huFwkqfuPA0lwxhvYFPFn9Xya7+Hq8J00lRd2yuz1cILjnffkP88FH0r3MNp6S2MI1SO66TwA2Hmc+SsHD9IyzWd0tU4NcWmWZx+6AOX0CyXiG6vvN4qK5+Q17sRtP3WjYBdZ7cq42qRp2ULVIFaUoKcCowUkEupAlNygSgTikmOKSDy0kkljSQdu35bopBGIwigEQtCXXablU2m4RVtG/TLGfo4doPgVyIFBtdl49s1wpmmoqWUc4HtxzHAB8DyK9F/E1lxtdqI/9w3+qwNIKfFvbZrlxbR9WYrdUMmedjI1ww35Lzbe10o66tlipaYbuc9+7vkFliOT3rPBXl01C/wB9FaGUNtDvsjcBxY0kvPYMdy7bLaWtYytuo6lkJyxkhxsO13d8lkzJHsOWPc094OFI+eWQYkle4dznEremdrvxzxe24tNttjyaUH3so/4hHYPD1VMaomqRq2RiVqeCo2p7ea1h4KOU1JA/KBKCCAOKSDuSSD//2Q==',
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5Ojf/2wBDAQoKCg0MDRoPDxo3JR8lNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzf/wAARCACKALgDASIAAhEBAxEB/8QAHAAAAgIDAQEAAAAAAAAAAAAAAQIAAwUGBwQI/8QAPRAAAgEDAQQHBQQJBQEAAAAAAAECAwQRBQYSITEHEyJBUWGBMnGRocEUYrGyFSNCUlSCkqLRFiQzk+Hw/8QAGQEBAAMBAQAAAAAAAAAAAAAAAAECBAMF/8QAIhEBAAICAwACAgMAAAAAAAAAAAECAxESITEEMkFREyIz/9oADAMBAAIRAxEAPwDl0eQQERdUQgQUBG91Z+BWgzeZY7kBAEKAEAhQEMgCkMkBDpARIdICQyQBSGSIkMkAEhkiJDJABIOBkgpALgjiOkRoCiaIWTRAMUFACgIg5wmwAm+S9QECBDICIZAQQCi2jSqVpbtKnKcvCKyxrC0q395RtLeO9VqzUYr3na9D0i00Oxhb2sI72F1lXHaqS8X8zjmzRjhelOTikqNWnxnTnFfei0BH0JQjb3tOdle0oVqFVYcJrKONbcbPvZzXZ20Y71tVW/bzlz3X3e9PgUxfIi/Wi9OLBodIFF1act+lJwmuKaeGjo2xV5abV2VTRNfUa1yoN29y1+sXit7nlc/Pjk6WycY3pSvc6c8SHSPbrel1tG1W4sLj26M8KWMb0e5+qPGjpExMbgFIZIiQyRIiQyQUhkgFwBoswRoCia4EHmiAYQiAEAoSTzJj5wm/AqAZBQEFAEIAgb70VaYqt3c6lUjworq6T+8+fy/E6O45eDB7A2Ss9l7TMcTrJ1pZ78vh8sGxKJ5We3K8tVI1VUouDUo81xMX0raWtU2UpahT/wCW0mpN/dlwkvjh+hmsHrnbrUNnL6yksuVKpBeq4fMpjnVokyRur526pQjvRcW14s9ui6jU0zVba+pQWaNRTSXz+WTy1pLhHdTlnvJOm1xj49y5np63DFHTp3S7p9OvbadrlthwmlSnJd6a3oP8xzWJ1mcXrHRF2oudW2o8PFdXLn/Sjk0SuCf68f062/ayI6QsUWRO6qJDpESGSAmANDpBaA880QeaIBroQBQEl7D+BWh6nsr3iAMgoVDIAhhFznGEeMpNJAMjs1S6/aDTaWMqVzDKxnhvIi06jZEbd3sqCt7ShQisKlTjBeiwX4GiuyTB409y2wXBkdDfbrQ8kzwD7OXfW69f2uU1RoU5esnL6JFqRuVbeOHa9Yu11q+ouDSp3FSKT8FJlcaS3e1Hu4LBtW2tpCntPqcZcVKs5pLxkk/qYDcUYYT8uR6ceMUuldGi+27KanYtdhylFbzzhThj6M5BHhwfM690PyxHUqLXdTl6do5ZqtCVtq17byWJUq84Neak0RjjVpX/ABCqJZErgWxOyDIdIWJYgGiiOIYjPkB56iINVIBq4QBQAqcooUNTmvcAAoZCoYCGw9H9LrdrrBYyouUn6RZrxtPRmnLa62a7oVH/AGspk+krV9h2xLsAwXKH6nPmJus8jTWTBhtjarl0h7QRfKNvRS+C/wAmc3WaxsJJvpB2mlJ57MF8Dri63Kl2N20oQ/1ZfSqbrUnFpfyowtSjRllqlFcOeTKbaVFLaa8i+5rL/lRhaUrxW9zeqhvWFCqqM60OPVycU1vLuTzjPLPPms8+eTJM6IpSrduiuDo39/DnGdKLi8eDf+Tm21S3dqtXT/jav52dK6M5Slf3U21jqV6cTmm1kt7arVmv4yr+Zm74uSb+uOSsV8eCJbEpgWxZrc1qHiVJliYFiYzfArTI2AtRkEqMgGthQoUAKn7Io1TkhUAyCKEAm19GLS2toZ76VRf2mp5Nn6NpxjtfZ7zxlTS9+6ymX6StX7Q75Tjm1b8JITdRZQf+0mvNMXJ5n4hpLuGqbDU0tsdqK3HKqwj8jbcmC2VtXb6xtBV5qpeRx/1xf1JidRKJ7c4201PG2WqQl2qaqpLHNNRSf4Hv2J20tNKjc6RK2jVqancbqncLFKCdNRjvrvTlhNcOGXk1faa4lW2h1OtBrErqp+ZmEqPfTc1Frv8AI148dazyj1m/kmenWeh2tUrXmr1J040EtxKhBPdo8ZdlNtvhjvNB1+rGttBqVWDzGd3Vkn5OTN96GYxpaVqdwuEXUhHyW7Fv6nMqlbra9So+c5OXxZbF/pbS0/WF0WWRZRFotizQouTGTKkxkwLUyNiJkbAFRkK5sgGAIiEAk/Y9REO/Za8itAOgioIBM1sXX+z7VaZPxrqH9XZ+phS6yuHaXtvcx9qjUjNejz9CLRuswmPX0zRl+pkvITeFs6iqUoyi8xlFNeoOTaZ4+9dNh95lcJwtaF3ccks1JPxxH/wLeFkwe2d67DZDUKilidSm6a983j8GTXudInqNuF3NzKvVnPl1k3KWPNhnFOOIxz3Io3XGqlyyXRm1OKjjLeeCPThhl1zY6UdM6Nb27fB1IVp8fHG6vmkcridQ2ok9H6Nraya3alaNOnJfefbl+DOXRZTB3uzrbqIhfHBZFlMWOnwNCi5MOSpMZMCxMjYiZGwBNkEmyAYYAQAMufEqxhtPuHTFn7WfECIYRDIAkAggd82E1H9IbM2NZtOcafVz98eH0z6mwVVx3lyZyTom1yNtd1tJrzxGu+so5/fS4r1X4HV+txE8rNTheYa6TuC1Hw3V3nPelvVIxoWWlxa3pSdaa8lwj+L+BvFzc07elUuK81CnTi5Sk+SS5nBNptYlruuXF9PKpylu0l+7BcEvr6lvj03bf6Uy21XTyVJPK7Sl7u4yWyth+ldfsrXi4zqpzwv2VxfyRiotqLwk/DJ0jo4sKel6dd6/f4p09xqm2uUVza974I15Lcas9K7nReljUVVvrTTqcsqhB1Jpcsy5fJfM0aLLtW1Cpqmp3F7W9qtNyxn2V3L0WEeeJ0xV40iFrzudrkx0ypMdM6KnTGyVphyBZkDYmSNgSbIJJkBtiyEIQICXGPmuJA//AHyJgVoZCoKAYgAgGnUnRqRq0pOFSElKMovDTXebtadJmrUbeNOvbW9eaWOseYt+/HeaOyFL4639haLTHjYtotsdS12h9nq7lC35yp089p+b7/ca6k+9vBAomtK1jUQiZ369WnTs6NzCd7b1LilHnTVTdz645Gb2g2qudYoU7SlSjaWNNJRoU3zxyy/oa4h4kTSszuSJmFsSyLKkWIuhYmMmVobvAfIcikQD5A2KRgCTIBkA/9k=',
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5Ojf/2wBDAQoKCg0MDRoPDxo3JR8lNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzf/wAARCACKALgDASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAAAQACAwYHBQQI/8QAPhAAAQMDAQQGCQIEBQUAAAAAAQACAwQFESEGEjFREyJBYXGBByMyQpGhscHRFFIkM0PhFVNicrImZJKi8P/EABkBAQEBAQEBAAAAAAAAAAAAAAABAgMEBf/EACERAQEAAgICAgMBAAAAAAAAAAABAhEDITFBBBJRUmFx/9oADAMBAAIRAxEAPwDLm8EUEgtsiigEQgRO6M/BRhF5y7HYEEBCIQCKAopBFAQE4BAJwQEBPAQCcEBATgEgE4BAAE4BEBEBAAEcJwCOEDcJEJ4CRCCFwST3BJBykQgkEBCJOASghIdAPNAxFAJyAqakpp6yoZBSxOllecNY0ZJSoKOe4VcdLSML5pDhoH1PILYNmtnqWwUuGAPqnj1sxGp7hyCEiuWT0fRtY2W8ylz+PQRHAHi78K1UtmtNGxrae307cdpjDj8Tqvc9+qiIJ7cKNI5KC3S46WhpX4/dE0/ZeWXZmwVRHTW2NuBjMJMf0IB817dw8yl1m650UHCrvRxRyN6S1yykY1ic7reRxquA/ZSBkvRvmqGdh6ocQfDRaNR1JY4EH4L13O2R3aHp4sNqWDJwPbH5XLO5Yd76aklZo/YKrljdJa62Cq3Rno3Axv8AhqPmq1W0NVb5zBWQPhkHuvHHw5rS4+lppWyRvdvA6OGeqeS7PQ0W09I+iuUDP1DRlrhoT3jkUnLZ5LhPTFgE4BdfaSwVFhruil68L8mKXHtDke9coBd3MgE7CICcAgbhAhSYSIQQPCSe8JIOIkEEUDgo3HLjyT84yeSiQFFBd/Yq0C8XyKORu9Tw+tlyNCBwHmfugvPo+2fFtt4r6hn8XUtyMjVjOweJ4/BWp5UhGAoyNVlpHupYT8IHAGqo89XUQ0dO+oqZBHEwZc5yzTaHa2quT3w0bnU9JwwDhzx3n7Jm2u0LrtWmmpn/AMHC7Awf5ju134VcARNrlsXtG+nmZb62QmJ2kT3H2Dy8FqtrqS1wweGoXz2MjhxWtbE3c3C2RPkdmaE7knfjt8xhLNxZVj2ho2Rz9O3SCpGv+l/NcCJ0lLVNc1xZLEeq4c/wrrLH+stM0IAc9o3mZ+Kpb5N6UuOG54gLySa3jfTp/VivNDTbT2HeIDTIOONY3jgf/uwrF6mnlpKmSnnZuSxOLXDkQti2UqA2ofREHop2lzSTwcOz4fRU/wBJlq/T10VexuBL6uXA03hwPmPouvDl5xrGc9qW1PATWqQBd2AwkQngIlqDzvCSe8JIK6igigTzhh+CjynyeyPFMQFav6MbaKaxurHN9ZVvzn/Q3QfPKyhjS97WNGS44C+grVRsobfTUrPZhjaweQUqxK/QKPCkk1cm4UU3CrG393Nts5hhdieqJY3HEN94/bzVpwsh2+uBr9opo2n1dKOibr2jU/M48lRXWhSAJrQpQFWQAVs9HlZ0F1kpnOw2dmQM+83X6ZVVwujs7L+nvtDJn+sAfA6fdFb9ZpNWg8C0hVS70/6e4SsGjWuIGR2disNofu7hPAOXI2raDcJHxkAPaMkjtxheLmzxwz7rthjcp089smZTVcUjHZDSHeA7V0/SDQiqsdXgAljBM097dT8s/FV2IdC8O904GAFealoq7VAX6iSLddntyFcMpcpYmUs6rBWqVqjc3o5XMPFriFI1exxPARIRanEIPPIEk6RJBV0UEQgEnBqYnScR4JqDrbKwCp2jt0RbvAztJHMA5P0W9RNy0lYn6O4xJtbR590PcPHdK3KFvqHuUqx4nakoJyWFFQ1ErYKeWZ/sxsLj4AZWCzSuqKiSZ/tSPLj4k5W1bVy9Bs3cXj/Ic34jH3WJNViVI0KUBRtUgVQVPQndrad3YJWn5qFT29u/X0zcZzK0Y8wg3KhJDQO8LwbU1FPDVQipkbGJAGtLjjLiTgfJdGhZloxx3houde4oKnamx09VGySF85bIyQAtc3o5Mgg9i+R8njuXyJL4r28WWuPccxrmOYAzOG6Aq5W8h2z9IQc4HH4qjXI0FnvYtltq/wBXSygPi6MOeacOG81rn4w5pB0dknHHmbvbgBs/SjPZ9yunFxZceer+WeTOZzcYteWNivVfGwYayokAHIbxUDSvRfzm/wBxP/dSf8ivK0r6byJ2lOJUQKJKBshSTXlJBWkQmohAJPdTMp8h0CYgtHo2P/VtN/sk/wCJW60zc0kvgsB2Dm6DaygcTgOeWHzaR9Vv9AcxSt5tUqxzUk5ww4jvQworg7b5Gy1wx/lj6hYw1bdtbEZtmrkwcegc74DP2WItViVK1SBRtTwqhy6uy8PT7QULOwSh/wD46/ZclXD0b0ZluM9W4dWFm6D3u/sChGq2tusfjlVPbemjud0milc/djIxh2NdzBHeNTorlbwGDePBrdVQLvOay4SSNO6HPLsc9fwvJyXfJ/jtj4c6109RTui6ctIih6JmGne3d4uAJzjQuIGANNNcDGnxertFGxwwejaSPL+6olJG6pq44xnL3AD44Vw2qq/0VnqpgcGKndu+JGB88J55JD0xSplM1XNK4kl8jnZPbkpNK87CpmletxTAokqMFElAHlJMeUkFfSSSQKT2PAqNSHVpHcokHqtlUaG5UtW0ZMMzX454OV9G0Eo6rmnLXDQ8180LcdgLn/iOzdI8uzJCOhk8W8PlhSrFinGJT3qNTTdYbyhUVHURNnp5YX+zIwtPgRhYDUQvpqmWB+j4nlh8QcL6CWSeka1mhvxqmN9TWDfBxoHDRw+h81YlVdpKeMpjSngqodkrXNh7WbfZoWytxLN62Qcs8B8MKhbF2U3a5tklb/C05D5CfePY1bDSx5I71nK6m61Idc6gUdnmfnDpBut8/wC2VRiHTPAYQMZwuztZcDJVNpov5cOh73H8LgMy3B3gG65Xkx3d2+3Xx0sWyVLv1zZCNI27xPfwC8npQuPRWttM09apl/8AVup+eFYNn4v01qbKRh84B8uz8rLNuboLlf5WxuzDTDomYOhI4n4/RdOGbyuTOfU04jSpWlQNKkaV6XJMCkSowUSUAcUkx5SQcZJJBA4cVDjBI5KRNk0dnmgarj6M74LbeDRzuxBWYaCfdk7PjqPgqaiCQcjQhFfSjXZCY9u7qOCqGwW1jLxSto6x4FfE3Bz/AFWj3h381cgQQsqiXG2rsrL7aZKbRszevC89jh2eB4Ltuj/aU3dcEHz9PDLTTvgnY6OWN265rhggr32S0Vd5rG09IzT35D7LBzK1LaDZK33uojqJ9+KZuA98WAXt5H8rpW+30lrpRT0ULYoxrgcSeZPaVdppHZbVT2mhjpKYdVurnHi89pK91xr2WuhdKT61/VjbzKbNUwUNO6pq37sbeA7XHkFSrrd319YZz1mjqxs/aF5uTL736zw64zXYVVQ9xxI8vkc4l5JwvbYqJ1xrhGWYp2DMueXLzXJpqeaqqWQwDflee0cOZ8Fdt+k2ctL3Ty4awb0sh4uPIfYKX9Z5WfmvNtvfm2e0v6FwFRKDHAB2Htd5fhY60nieK920F5mvlyfVS9Vg6sUefYb+V4G8F6cMZjNRyyu7tK0qQFRNKcCtMpAUiUzKRKBOKSY4pIOWkkkopIPGWeCKQRESSSSofBNLTzMmgkdHKw7zXtOC09y0jZv0kM3GwX1hDhoKiJuQf9zezyWaJJpX0DRX611zc0twppe4SDI8RxXsM7MZ3248V85hSxzzR/y5Xsz+1xCzVj6CkqGgEgjA4knAC41w2nt1EOpK2qnPssjPV+KyKnq6mXSSoleAdN55K7dOAYS4jJ6QDK45bvtuajqXK81N0mMk7yQPZY0aNHcF67VaKq4ODomObF2yP0b/AHXp2UpoJKr1kMb8ajeYDhdzaGWSK3TGKRzC1uhacYWPf1i/2mTV1o2UpCXygzvGp4vk8By+SzbaPaOrv1RmQmOnafVwg6DvPMrjTSyTSvkme57ydXOOSfNJq9GOExc7lakapGqJqkatspAU7KYEUD8oEoIFAHFJB3BJB//Z',
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5Ojf/2wBDAQoKCg0MDRoPDxo3JR8lNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzf/wAARCACKALgDASIAAhEBAxEB/8QAHAAAAQUBAQEAAAAAAAAAAAAAAQACAwYHBQQI/8QAQxAAAQMDAgIGBgcFBgcAAAAAAQACAwQFEQYhEjEHQVFhcaETFCJygcEjJDJSkbHCFRZCgrImM1NiotE1NkRzdOLw/8QAGQEBAAMBAQAAAAAAAAAAAAAAAAIDBAEF/8QAIxEBAAICAgMAAQUAAAAAAAAAAAECAxESIQQxMkEiUWGRsf/aAAwDAQACEQMRAD8Ay5vJFBIKaIooBEIETwjP4KMIvOXY6ggEBRCCKAohIIhAQE4BAJ4CBAJ4CATgEBATgEgE4BAAE4BIBOAQABHCcAiAgbhItTwEiEEDwkpHhJBykQgiECCOcAlBB55D4oGIoBOCBBOCARGScDcoHxRvlkbHExz3uOGtaMknwV5snRxV1MbZrrUClBGREwcT/j1DzVg0FpRlppWXCuiBr5W5aHD+5aerx7fwVsc7dY8vkTvVV1Mce5Uw9GtsweGuqw7GxPCceS4t60BVW6F9VTyvrKVgJeYmZkYMcyzO47wc9y0v2uxSQTOieCNiFTXyLxPtOaVYbJbgynZVR1DZaR54fWI2ktY77rhzafEeGVMLQ8Br3VVM2CQ4inc4+jkPZxYw09zsK566s409VDUdop2vt1WfR3KiI+jdk9nUCevqOD1qr1XDp+sZNR/W7Dc4uMRScpY87sd2PYds8wQCtlck2jcKZrEOdW2+rt8jY6yB0RcOJpO4cO0EbEd4UIVqpJ6W1zwWa5yuqtL3MekoKl/2qVx22PUWk4cPj1lcjUFmnsV1loanfhOWPxtIw8nBTrfc6lGY05wCcAkE8BTcABOARATgEDcIEKTCRCCB42ST3hJBxEggigITHHLin5wCexRIHBEIBFAlcejWxC53g1k7M01Hh242dJ/CPhz/AAVOW66JtItOnaWFzeGWQell953+wwPgqM9+NevynjruXaKbwqQhLC85pMwqPq7Wotla2itzWSyRuBnc7kN92jv7+pdzWl7/AGHZZJYz9ZlPo4R2OPX8B8libnOe4ue4ucTkknclacGLl3Kq99dQ+gLVLR6ksklM8h9JXwlvunH5g+YWXWqikmt970pVNLquge+opM/eYcSNHvN3C63RNdnMlnt7nE8JE0Y+OHD8vNejXvDp/pItl6YPoqoMdJ2ED2H/AOnCsxxwvNEZncbVqxQi+afrrDKc1EINXQkndr2/bYPeb1doXahP709HbKh547lZD6N7jzfCeXjsP9J7Vx6kHSuvC5jcMpqvI68xE5/pKsmlY4rF0l3Gxub9Rr2vjYz+EtcONnlkfFWT63CKiNUgCnulE63XSqonnJgldHntweaharoncbQOATsJNCcAuhYQITwESEHneEk94SQV1FBEIE77B/BRhPk+yPFMQOCSARQdbStvF01DQ0jm8THSgyA9bRufILfwNlknRHR+mvtTVEAiCDA7i4/7ArXseysHlW3bTRijraNLCdhQVk7aWknqH/Zijc8+AGVmWMi6S7oa7ULqZjsw0bfRjfYuO7j+Q+CqYT55n1NRLPIcvleXu8ScoAL1qV41iGW07l2tG1Ro9S0MmcNdJ6M+DtvmtC6Y6VtRpq01vJ0Uxiz3Ob/6rKqST0FVDKM/Rva7buK2jpCh9Z6O6h/XDNG8d/tAfqVOTrLWUq/Ms+12wzy2m5543VtuhdI7I3e0cLvyC9F9qDT3PSV/a88TqaL0js7udE7hchdoJqzRunH8OJY2zxnO2AH7eSiv8Dm6IsTpM8dPUzxYJzscOH5LsWrNuMSTE+3R6UaVtPq+aRgw2oiZLt4cJ/pVWYrr0mkVNNp6vLuJ1RRDJ7dmn9RVJZyVmL5hC3tK1SAKNqlCm4ICJCITiNkHnkCSdKkgq6KCIQCTk0JqMnMeCCApJJINV6HKYNt1fU75kmDPg0Z/UtGeMNCpPRIzh0wXffqXnyA+SvVQ3h4PDK8zN3eWqnzCBV3X9S6k0lXvZs57RGPBzgD5EqyKldLEpj0zHHkj0lS0eOAT8lHHG7xBbqJZC0KQDZMapAvVZSW43mUy9HkvpPac+ONzs9uWH81h63DUTG0ugJmucPYbGzJ6/aaFj8zfGNLsOt9qhUuH7p23JGfTygeSbco21Og42v5iuIB7MtK9Vvo6e4UulqKtjEsFRXSh7D1jcKLXdP8Auja/2PJL6xE6p9PTzFwLyOEjheByd38iOzcLFjxXmOdf3abXrE6kdbHOjdIHr9U/QxUxhVw1m7+xmjx1+pg4/kYqcxeri+WK3tO1SBQt5KUFWIpAU4lRgpEoGyFJMeUkFbRCaiEAk/hTU6TkE0ICkkkUG1dEv/K0f/ff+YV7rW4cz3VQeiGTi0wW/cqXjyafmtArt2xO/wAuF5uT6s019Q8eFQ+l/wD4FR/+UP6XK+qk9LUXHpmKTB+jqWnwyCFzF9w7f5lkTVIFE0gJ4cF6bK9dvi9PX00OM+kla38SAtV6WKj1bQkUW+Zqpjdu7J+Sz7Q1MavVFE0DLY3GR3cGjI88K1dNlUfQ2a2MGXHilc0duzR+blnyd5awsr1WXBvtVVWvTmlPVKiSGpbTyVAkBGQXu2OerbK4upDWSWSyVFc0OfLHI1s5k4nyMY72eIY2xxOGc7gDs36nSD9Fe6a28WY7fRw04x3MyfMr1ampDVXzS1iDSHRUsDJG7bOecuUq6j0T3LsdJo9Wg0/QEYdT0Q4h8AP0lUphVo6UqkS6tkjB2ghZHjs24v1KqsKlij9MI29vQ0p4KhB2TwVYilBSJTAUiUAkKSjeUkHASCSSBP8AsfFMCefskdyjCBySCKDVehiq4qO4Un+HK2Qb/eGP0rUZjxU7T91Yb0S13q2pjTOdhtVC5oGebh7Q8gVuEZ4mFp7F5/kRq8tGPuqEKva/pHVmkrgxg9pjBKP5SHHyBVg5bFR1ELKinlglGWSMLHDtBGCqazqYlOY3D5ubhSDCkuNHJb7hUUcoIfDI5hz14PNRxMdLI2OMFz3kBoHWSvViY1tlaL0R23jnqq9zdtoWfm75KDUUjNQdLVNS8fHT0jmMfgbAMHG/PxyFcrRDDpPSjpJsfVYDJIfvP5nz2WY2CaWls1/1JVOxVVZNLA7HN8h4nkeAWWk8r2utmNREPMC7U2tm4yfXKwnB6mZ+TQrPp1zb/wBLNXXh3FT0rnva4cuFo4G/IqvaNP7Po7rf3gfUqcxQE9c0nstx4DK7Gjg6waBu14e7E9c70FOevG4z5uP8qnbqJ/pGHAv1cLjfK6safZmnc5vu528sLytKgapWlXxGo0hKYFPBUQKcCuuJAUiUzKRKAPKSY8pIOMgiggcOe6ixgkdieCmvHtZ7UCSQRQem2VsltuNNWxDL4JWvA7cHkvpG2VkVZSQ1MDuKKVgew9oIXzIVqPRPqZpj/YdXJhzcupnE8xzLfmPErN5NOUbj8LcdtTpqMzd+Icio1I1+Rgprmt6isC9l3SvYHNmZe6ZmWOAZU4HIjZrvl8AoujXTL5Z23mtjIiYfqzXD7TvveA6u/wAFp9RHHNE+GZjZI3jhc1wyCOwhcbUl9o9NWl1VNw5aOCCFu3G7qA7vkr4y2mvCEJpG9qp0rXaSYUemrfl89Q9rpmNO539hvxO/wCqmq5Y4DRadoHccdvZwyOZuJJ3bvP47J9PVTWxk2p7oeO712TQxu5sB2MpHUANmrzWFsdrp5NS3MB/C4iiid/1E33vdbzJ7VprXjXSE9vfd6SVsdo0dRb1Lniasx/jOGwPutXt6QKyGB1Fp+gcfVbdGGu/zPx194HmSm6eDtPWyo1VeDx3Wv4hRxyc/a3LyPPw8VUpZZJ5XzTPc+SRxc5zjuSeZUqxu38R/qNp1B7VI0qJqkBVytICnZUYKOUEmUCU3KBKBOKSY4pIOWkkkuBIO3b3jdJH/AO8l2BGEUAkEBTopHwyslie5kjCHNc04LSORCakkjUtL9JkJhZT38OjlaMCpY3LXe8BuD4K2s1hp+RuW3alwe1+D5rAEhzWa3jUntZGWYbTd9f2ynY8W4mtmGw4SGRg973YH4ZVBrK2S43D1+7ZutaNqeip2kwRdnEevwGc9ZVWCIcRyJUq4a09HOZWEUstZcDV318lZVvPs0FN7T39jTjZje7n3LoSR08VW256sfE6WFobSWenIIjA5B2Nmju5nr7FVG1E4BAmkx75UbVLjvpzk6t6vFVe651VWO35MYPsxt7AvE1RtUjVZEREahFIE8FMCcF1w8FHKYEQgflAlNSKAOKSBSQf/2Q=='
  ];
  var T={ go:'See how it works', pill:'How to Videos', label:'How-to videos', start:'Design your own ring', now:'Design it now', nowSub:'3 short steps, free quote by email', goSub:'{n} short videos, step by step', all:'‹ All videos', close:'Close', bad:'The video could not load. Please try again.', again:'Try again' };
  var D=document, H=D.documentElement, W=window, L=null, ST=null, MO=null, KEY='nb-ring-start', K={ lv:0, i:-1, q:[], tok:null, skip:0, from:null, y:0 };
  V.forEach(function(v,i){ v.pic=PIC[i]; });
  V=V.filter(function(v){ return v.wide&&v.wide.orig||v.phone&&v.phone.orig; });
  if(!V.length) return;
  function safe(f){ return function(){ try{ return f.apply(this,arguments); }catch(e){ if(W.console) console.error('how-to videos:',e); } }; }
  function el(t,c,x){ var e=D.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; if(t==='button') e.type='button'; return e; }

  function ver(v){ var up=innerWidth<768&&innerHeight>innerWidth; return (up?v.phone||v.wide:v.wide||v.phone); }
  function files(v){
    var c=navigator.connection||{}, f=ver(v), o=['orig','1080','720','480'], slow=c.saveData===true||/2g|3g/.test(c.effectiveType||'');
    return o.slice(slow?(f===v.phone?2:3):0).map(function(k){ return f[k]; }).filter(Boolean);
  }

  function trap(o,x){
    var s1=el('span'), s2=el('span'); s1.tabIndex=s2.tabIndex=0;
    function ends(){ return [].filter.call(x.querySelectorAll('button,video'),function(e){ return e.getClientRects().length; }); }
    s1.addEventListener('focus',function(){ var l=ends(); l[l.length-1].focus(); }); s2.addEventListener('focus',function(){ ends()[0].focus(); });
    o.append(s1,x,s2);
  }
  function build(){
    L=el('div'); L.id='nbHv';
    var x=L.b=el('div','nb-hv-box'), h=el('div','nb-hv-h');
    x.setAttribute('role','dialog'); x.setAttribute('aria-modal','true'); x.tabIndex=-1;
    L.t=el('h2',null,T.go); L.bk=el('button','nb-hv-back',T.all); L.x=el('button','nb-hv-x','✕'); L.x.setAttribute('aria-label',T.close);
    h.append(L.t,L.bk,L.x);
    L.l=el('div','nb-hv-l');
    V.forEach(function(v,i){ var r=el('button','nb-hv-r'), p=el('span','nb-hv-p'), t=el('span'); p.style.backgroundImage='url('+v.pic+')'; p.setAttribute('aria-hidden','true');
      v.sm=el('small'); t.append(el('b',null,v.title),v.sm); r.append(p,t); r.addEventListener('click',safe(function(){ push(2,i); play(i); })); L.l.append(r); });
    L.v=el('div','nb-hv-v'); L.m=D.createElement('video'); L.m.controls=true; L.m.playsInline=true; L.m.setAttribute('playsinline',''); L.m.preload='none';
    L.no=el('div','nb-hv-no'); L.no.setAttribute('role','alert'); var n=el('button',null,T.again); L.no.append(el('p',null,T.bad),n); L.v.append(L.m,L.no);
    x.append(h,L.l,L.v);
    trap(L,x);
    L.addEventListener('click',safe(function(e){ if(e.target===L) close(); }));
    L.x.addEventListener('click',safe(function(){ close(); }));
    L.bk.addEventListener('click',safe(function(){ if(mark()===2) history.back(); else list(); }));
    n.addEventListener('click',safe(function(){ play(K.i); }));
    L.m.addEventListener('error',safe(function(){ if(K.lv!==2||!L.m.getAttribute('src')) return; K.at=L.m.currentTime||K.at; K.q.shift(); load(); }));
    L.m.addEventListener('loadedmetadata',safe(function(){ if(K.at>1) L.m.currentTime=K.at; }));
    L.addEventListener('wheel',function(e){ var l=L.l, up=e.deltaY<0; if(!l.contains(e.target)||(up?l.scrollTop<=0:l.scrollTop+l.clientHeight>=l.scrollHeight-1)) e.preventDefault(); },{ passive:false });
  }
  function above(){ return !!D.querySelector('.exit-overlay,.v2-upsell-overlay,#nbPsoAsk,#staffKeyOverlay,#nbNewAsk,.nb-hc-host .nb-hc-on,.modal-overlay.open,.swatch-lightbox.open'); }
  var onKey=safe(function(e){
    var o=ST||K.lv&&L; if(!o||above()) return;
    if(e.key==='Escape'||e.key==='Esc'){ if(D.fullscreenElement) return; e.preventDefault(); e.stopPropagation(); if(ST) shut(1); else close(); }
    else if(!o.contains(D.activeElement)&&e.key==='Tab'){ e.preventDefault(); o.querySelector('.nb-hv-x').focus(); }
  });
  function onScroll(){ if((K.lv||ST)&&Math.abs(W.pageYOffset-K.y)>1) W.scrollTo(0,K.y); }
  function fit(){ if(K.lv) L.classList.toggle('nb-hv-scr',L.l.scrollHeight>L.l.clientHeight+1); }
  function stop(){ var m=L.m; K.q=[]; if(m.getAttribute('src')){ m.pause(); m.removeAttribute('src'); m.load(); } }
  function view(lv){
    K.lv=lv; var p=lv===2; L.classList.toggle('nb-hv-play',p); L.t.hidden=L.l.hidden=p; L.bk.hidden=L.v.hidden=!p; L.b.setAttribute('aria-label',p?V[K.i].title:T.go);
    if(!p) V.forEach(function(v){ v.sm.textContent=v.line+' ·\u00a0'+ver(v).len; });
    fit();
  }
  function list(){ var i=K.i; stop(); view(1); K.i=-1; (i<0?L.b:L.l.children[i]).focus({ preventScroll:i<0 }); }
  function play(i){ K.i=i; K.at=0; K.q=files(V[i]); L.v.style.setProperty('--nb-hv-r',ver(V[i])===V[i].phone?'.5':'1.77778'); view(2); L.m.setAttribute('aria-label',V[i].title); load(); L.m.focus({ preventScroll:true }); }
  function load(){
    var ok=!!K.q.length; L.m.hidden=!ok; L.no.hidden=ok;
    if(!ok){ L.m.removeAttribute('src'); L.no.lastChild.focus(); return; }
    L.m.src=K.q[0]; var p=L.m.play(); if(p&&p.catch) p.catch(function(){});
  }
  function open(e,n){
    if(K.lv||above()) return;
    var B=W.__V2_BACK__; if(B&&B.state.busy&&!(n>20)) return void setTimeout(safe(function(){ open(e,(n||0)+1); }),50);
    if(!L) build();
    if(ST) shut(1);
    K.from=e; K.y=W.pageYOffset; K.i=-1; D.body.append(L); view(1); fit(); push(1); L.b.focus({ preventScroll:true });
    addEventListener('scroll',onScroll);
  }
  function close(pop){
    if(!K.lv) return;
    stop(); K.lv=0; removeEventListener('scroll',onScroll); L.remove();
    var n=mark(); K.tok=null; if(!pop&&n) go(n);
    if(K.from) try{ K.from.focus({ preventScroll:true }); }catch(e){}
  }

  function mark(){ var s=history.state; return K.tok&&s&&s.nbHv===K.tok?s.nbHvL:0; }
  function go(n){ K.skip++; try{ history.go(-n); }catch(e){ K.skip--; } }
  function push(lv,i){
    var s=history.state, c={}, k; if(lv===2&&mark()!==1) return; if(s&&typeof s==='object') for(k in s) c[k]=s[k];
    if(lv===1) K.tok='v'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
    c.nbHv=K.tok; c.nbHvL=lv; c.nbHvI=i; try{ history.pushState(c,''); }catch(e){ if(lv===1) K.tok=null; }
  }
  var onPop=safe(function(e){
    var s=e.state, n=s&&typeof s==='object'&&s.nbHv?s.nbHvL:0;
    if(K.skip>0){ K.skip--; if(!n) return; }
    if(K.lv){ if(n&&s.nbHv===K.tok){ if(n===K.lv) return; if(n===2) play(s.nbHvI); else list(); } else close(true); return; }
    if(n) go(n);
  });

  function mem(st,v){ try{ var m=W[st]; if(v==null) return m.getItem(KEY); m.setItem(KEY,v); return '1'; }catch(e){ return 'x'; } }
  function shut(seen){
    if(!ST) return; var o=ST; ST=null; MO.disconnect(); mem(seen?'localStorage':'sessionStorage','1'); if(!K.lv) removeEventListener('scroll',onScroll); o.remove();
  }
  function choice(c,a,b,pic){ var x=el('button','nb-hv-c '+c), t=el('span'); t.append(el('b',null,a),el('small',null,b)); x.append(pic,t); return x; }
  function show(){
    var o=ST=el('div'), x=el('div','nb-hv-sb'), h=el('h2',null,T.start), X=el('button','nb-hv-x','✕'), g=el('span','nb-hv-ring'), p=el('span','nb-hv-p'), c=el('div','nb-hv-cs');
    o.id='nbHvS'; h.id='nbHvSt'; x.setAttribute('role','dialog'); x.setAttribute('aria-modal','true'); x.setAttribute('aria-labelledby',h.id); x.tabIndex=-1; X.setAttribute('aria-label',T.close);
    g.innerHTML='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.4" aria-hidden="true"><ellipse cx="32" cy="32" rx="22" ry="25"/><ellipse cx="32" cy="32" rx="14" ry="17"/><path d="M12 24c4 5 8 6 9 6M12 42c4-4 8-6 9-6"/></svg>';
    p.style.backgroundImage='url('+V[0].pic+')'; p.setAttribute('aria-hidden','true');
    var a=choice('nb-hv-c1',T.now,T.nowSub,g), b=choice('nb-hv-c2',T.go,T.goSub.replace('{n}',V.length),p);
    c.append(a,b); x.append(h,c,X); trap(o,x);
    a.addEventListener('click',safe(function(){ shut(1); })); X.addEventListener('click',safe(function(){ shut(1); }));
    o.addEventListener('click',safe(function(e){ if(e.target===o) shut(1); }));
    b.addEventListener('click',safe(function(){ shut(1); open(null); }));
    o.addEventListener('wheel',function(e){ if(x.scrollHeight<=x.clientHeight+1) e.preventDefault(); },{ passive:false });
    K.y=W.pageYOffset; addEventListener('scroll',onScroll); D.body.append(o); x.focus({ preventScroll:true });
  }
  var down=false;
  function start(){
    var B=W.__V2_BACK__, H0=B.state, N=W.nbB, q=location.search;
    if(D.body.classList.contains('nb-b0')||down) return void setTimeout(safe(start),30);
    if(mem('localStorage')||mem('sessionStorage')) return;
    if(state.baseMetal||H0.restored||H0.linkOk!=null||/[?&](design|listing|sb|staff)\b/.test(q)||D.body.classList.contains('staff-mode')||state._openSection!==STEPS[0].id
      ||N&&N.g||H0.tapN||H0.touched||above()||K.lv||B.layers()) return void mem('sessionStorage','1');
    show();
    (MO=new MutationObserver(safe(function(){ if(above()) shut(0); }))).observe(D.body,{ childList:true, subtree:true, attributes:true, attributeFilter:['class'] });
  }

  function ways(){
    var l=D.getElementById('nbStepList'), n=D.getElementById('nbNewDesign'), hd=n&&n.parentNode;
    if(l){
      var it=el('button','nb-hv-item'); it.setAttribute('role','menuitem'); it.append(el('i','nb-hv-i'),el('span',null,T.label));
      it.addEventListener('click',safe(function(){ var sc=D.getElementById('nbStepScrim'); if(sc) sc.click(); calm(0); }));
      var put=function(){ if(l.lastChild!==it) l.append(it); };
      put(); new MutationObserver(put).observe(l,{ childList:true });
    }
    var sl=D.querySelector('.v2-preview .stage-label');
    if(sl){
      var f=el('button','nb-hv-ph'); f.append(el('i','nb-hv-i'),el('span',null,T.pill)); f.setAttribute('aria-label',T.label); f.setAttribute('aria-haspopup','dialog');
      f.addEventListener('click',safe(function(){ open(f); })); sl.parentNode.append(f);
      var put3=safe(function(){ if(innerWidth>=768) return; var on=sl.getClientRects().length>0; f.hidden=!on; f.style.display=on?'':'none'; if(on) f.style.top=sl.offsetTop+sl.offsetHeight/2-22+'px'; });
      put3(); if(W.ResizeObserver) new ResizeObserver(put3).observe(sl.parentNode); new MutationObserver(put3).observe(D.body,{ attributes:true, attributeFilter:['class'] }); addEventListener('resize',put3);
    }
    if(hd){
      var k=el('button','nb-hv-link'); k.append(el('i','nb-hv-i'),el('span',null,T.pill)); k.setAttribute('aria-label',T.label); k.setAttribute('aria-haspopup','dialog');
      k.addEventListener('click',safe(function(){ open(k); })); hd.insertBefore(k,n);
      var put2=safe(function(){
        if(innerWidth<768||!n.getClientRects().length) return;
        var h=hd.getBoundingClientRect(), r=n.getBoundingClientRect(), b=hd.querySelector('.studio-brand-copy'), left; if(!b||!b.getClientRects().length) b=hd.querySelector('.studio-brand-mark');
        k.hidden=false; k.style.height=r.height+'px'; left=r.left-6-k.offsetWidth;
        var ok=left>=b.getBoundingClientRect().right+10;
        if(!ok&&state._openSection==='summary'){ k.hidden=true; return; }
        k.style.height=(ok?r.height:28)+'px'; k.style.top=(ok?r.top:r.bottom+2)-h.top+'px'; k.style.right=(ok?h.right-r.left+6:h.right-r.right)+'px';
      });
      put2(); if(W.ResizeObserver) new ResizeObserver(put2).observe(hd); new MutationObserver(put2).observe(n,{ attributes:true, attributeFilter:['style'] });
      new MutationObserver(put2).observe(D.body,{ attributes:true, attributeFilter:['class'] }); addEventListener('resize',put2); if(D.fonts&&D.fonts.ready) D.fonts.ready.then(put2);
    }
  }
  function calm(n){ setTimeout(safe(function(){ var B=W.__V2_BACK__, s=history.state;
    if((B.state.busy||B.state.lt||s&&s.g>0&&!B.layers())&&n<30) return calm(n+1); open(D.getElementById('nbStepMid')); }),60); }

  var tries=0;
  var boot=safe(function(){
    var B=W.__V2_BACK__;
    if(!(B&&B.state.ready)) return void(++tries<3600&&setTimeout(boot,50));
    addEventListener('resize',safe(fit)); addEventListener('popstate',onPop); addEventListener('keydown',onKey,true);
    var s=history.state; if(s&&s.nbHv) go(s.nbHvL);
    ways(); start();
  });
  ['touchstart','touchend','touchcancel'].forEach(function(t){ addEventListener(t,function(e){ down=!!e.touches.length; },{ capture:true, passive:true }); });
  W.__NB_HV__={ videos:V, state:K, files:files };
  boot();
})();
(function(){
  if(typeof summaryRow==='function'){ var row=summaryRow; summaryRow=function(l,v){ var m=/^Strip \d+: /.test(l); return row(m?nbN(l):l,/^(Base Metal|Sleeve)$/.test(l)?nbN(v):v); }; }
  if(typeof openSwatchZoom==='function'){ var zoom=openSwatchZoom; openSwatchZoom=function(n){ var r=zoom.apply(this,arguments), b=document.getElementById('swatchLightbox'), t=b&&b.querySelector('.slb-name'), i=b&&b.querySelector('img');
    if(t) t.textContent=nbN(t.textContent); if(i) i.alt=nbN(i.alt); return r; }; }
  document.addEventListener('mouseover',function(e){ var x=e.target&&e.target.closest?e.target.closest('[title]'):null, t=x&&nbN(x.title); if(x&&t!==x.title) x.title=t; },true);
  window.nbRank=function(t){ var l=BUILDER&&BUILDER.shown_names; if(!t||!l||!l.map||!l[0]) return null; return function(n){ var a=n.toLowerCase(), b=nbN(n).toLowerCase(); return a===t||b===t?0:1; }; };
  window.nbLong=function(n){ var s=nbN(n); return s!==n&&/[A-Za-z]{10}/.test(s); };
  [].forEach.call(document.querySelectorAll('#acc-body-summary .summary-row'),function(r){ var l=r.querySelector('.label'), v=r.querySelector('.value'); if(!l||!v) return;
    if(/^Strip \d+: /.test(l.textContent)) l.textContent=nbN(l.textContent); else if(/^(Base Metal|Sleeve)$/.test(l.textContent)) v.textContent=nbN(v.textContent); });
  (function keep(i){
    try{ if(typeof BUILDER==='undefined'||!BUILDER||!DATA){ if(i<300) setTimeout(function(){ keep(i+1); },100); return; }
      localStorage.setItem('nb-names',Object.keys(DATA.m).filter(function(k){ return nbN(k)!==k; }).map(function(k){ return k+' = '+nbN(k); }).join('\n')); }catch(e){}
  })(0);
})();
(function(){
  if(!window.matchMedia) return;
  var m=matchMedia('(orientation:landscape) and (max-height:500px) and (min-width:560px) and (pointer:coarse)'), y=scrollY;
  if(!m.addEventListener) return;
  addEventListener('scroll',function(){ if(m.matches) y=scrollY; },{ passive:true });
  m.addEventListener('change',function(){
    if(m.matches){ y=scrollY; return; }
    var y0=y, n=0;
    (function look(){
      var a=document.querySelector('aside.v2-preview'), d=scrollY-y0;
      if(m.matches||!a) return;
      if(d>40){ window.scrollTo({ top:scrollY-Math.min(d,Math.max(0,a.getBoundingClientRect().bottom)), behavior:'instant' }); return; }
      if(++n<20) requestAnimationFrame(look);
    })();
  });
})();
(function(){
  'use strict';
  function net(){
    var W=window, D=document, N=W.__JBJ_STONES_NET__; if(N&&N.v) return N;
    var KEY='jbj-stones-1', SPENT='jbj-stones-link', DAY=864e5, H=D.documentElement.classList;
    var WORDS={ price:'We email you a quote with the price.', notin:'This price range does not include your stones. We email you a quote for the complete ring.', down:'We could not load your stones, but they go along with your quote.', lost:'We could not read the stones in this link. We will ask you about them when you request a quote.', again:'Try again', out:'Take the stones out' };
    function store(n){ try{ return W[n]||null; }catch(e){ return null; } }
    function get(s,k){ try{ return JSON.parse(store(s).getItem(k)||'null'); }catch(e){ return null; } }
    function dec(x){ return JSON.parse(decodeURIComponent(escape(atob(String(x).replace(/ /g,'+'))))); }
    function enc(o){ return btoa(unescape(encodeURIComponent(JSON.stringify(o)))); }
    function id(q){ try{ var z=dec(new URLSearchParams(q).get('design')), n=function(x){ return Number(x).toFixed(2); }, st; st=z&&z.bm?(z.st||[]).map(function(s){ return [s.material,n(s.width)]; }):[]; while(st.length&&st[st.length-1][0]===z.bm) st.pop();     return z&&z.bm?JSON.stringify([z.bm,n(z.w),z.p,z.sl||z.bm,z.f,st]):''; }catch(e){ return ''; } }
    function pick(x){
      var o=[].concat(x).slice(0,8).map(function(t){ var a=t&&t.at, r={}, ok=!!t&&typeof t==='object'&&!!a&&typeof a==='object'&&a.mid>=0&&a.mid<=1; if(!ok) return null;
        ['layout','stone','cut','set','ct','bezel','pos'].forEach(function(k){ if(typeof t[k]==='string'&&/^[^<>"\\{}|\u0000-\u001f]{1,60}$/.test(t[k])) r[k]=t[k]; else ok=false; });
        r.n=t.n>=0&&t.n<100?Number(t.n):0; r.at={ inlay:!!a.inlay, mid:Number(a.mid) }; return ok?r:null; });
      if(o.indexOf(null)>=0) return null;
      return o.length?o.length>1?o:o[0]:null;
    }
    var nv={}, q0, L='', D0=null, raw='', ls=null, R0=get('localStorage','nb-ring-design');
    try{ nv=performance.getEntriesByType('navigation')[0]||nv; }catch(e){}
    try{ q0=new URL(nv.name).searchParams; }catch(e){ q0=new URLSearchParams(location.search); }
    if(q0.get('design')) L='?design='+encodeURIComponent(q0.get('design')); raw=L&&q0.get('stones')||''; if(raw) try{ ls=pick(dec(raw)); }catch(e){}
    if(!(R0&&typeof R0.q==='string'&&Date.now()-R0.t<30*DAY)) R0=null;
    var spent=nv.type!=='navigate'&&get('sessionStorage',SPENT)===raw, fresh=false, t0=Date.now();
    function rec(){ var o=get('localStorage',KEY); return o&&o.v===1&&typeof o.q==='string'&&typeof o.t==='number'&&Date.now()-o.t<(o.d>0?o.d:30)*DAY?o:null; }
    function builder(){ var B=W.__V2_BACK__, s=B&&B.state; return s&&(s.ready||s.sent)?s:null; }
    function find(){
      var s=builder(), rings, o=rec(), k=null, mine; N.own=false; N.lost=false;
      if(ls&&!spent&&(!s||s.link)){ fresh=true; return ls; } fresh=false;
      rings=(s?[s.link?L:s.restored?s.restored.q:'']:[L,R0?R0.q:'']).map(id).filter(Boolean);
      mine=!!o&&rings.some(function(r){ return r===id(o.q)||r===id(o.r||''); });
      if(mine&&!o.x){ k=pick(o.st); N.own=!!k&&!o.l; if(!k&&o.st!=null) N.lost=true; }
      if(!k){ if(raw&&!ls&&!spent&&(!s||s.link)){ N.lost=true; fresh=true; } else if(mine&&o.x) N.lost=true; }
      return k;
    }
    N=W.__JBJ_STONES_NET__={ v:'2027-01-01u', st:null, lost:false, own:false, ready:false, failed:false, decided:false, show:false, text:null, note:'CUSTOMER NOTE:', retry:null, days:0,
      set:function(st){ N.ready=true; N.failed=false; if(!st){ N.out(); return; } N.st=st; N.lost=false; N.own=true; write(); look(); card(); },
      out:function(){ N.st=null; N.lost=false; mark(); try{ store('localStorage').removeItem(KEY); }catch(e){} clean(); look(); card(); },
      fail:function(){ if(!N.ready&&!N.text&&(N.st||N.lost)){ N.failed=true; card(); } },
      when:function(f){ if(N.decided) f(); else wait.push(f); }, hidden:function(){ return state()==='np'; }, notInText:WORDS.notin, state:function(){ return state(); }, look:function(){ look(); } };
    var wait=[], hid=null, was=null, had=false, box=null, iv=0, nf=W.fetch;
    function write(){ if(stale||(!N.st&&!N.lost)) return; try{ var o=rec()||{}, k=get('localStorage','nb-ring-design'), s=builder(), r=k&&typeof k.q==='string'&&s&&(s.restored||k.t>=t0)?k.q:'', c=JSON.stringify(o);
      if(fresh||!o.q){ o={ v:1, t:Date.now(), q:fresh?L:r||L, d:o.d }; fresh=false; } if(N.st){ o.st=N.st; delete o.x; } else { delete o.st; o.x=1; } if(N.days>0) o.d=N.days; if(N.own) delete o.l; else o.l=1; if(r) o.r=r; if(o.q&&JSON.stringify(o)!==c) store('localStorage').setItem(KEY,JSON.stringify(o)); }catch(e){} }
    function clean(){ try{ var u=new URL(location.href); if(u.searchParams.has('stones')){ u.searchParams.delete('stones'); history.replaceState(history.state,'',u.pathname+u.search+u.hash); } }catch(e){} }
    function mark(){ if(raw) try{ store('sessionStorage').setItem(SPENT,JSON.stringify(raw)); }catch(e){} }
    function staff(){ try{ return _staffMode===true&&!!(_staffToken||staffStoredToken()); }catch(e){ return false; } }
    var SIZE_FIELD='stonesSize', used=0, asks=0;
    function group(){ try{ var z=W.__V2_SIZE__.state; return !!z.unknown&&z.group>0; }catch(e){ return false; } }
    N.countSize=function(sz){ return used&&group()?used:sz; };
    function sized(n,a){ if(n!==asks||!a||a.ok!==true) return; var v=a[SIZE_FIELD]; v=typeof v==='number'&&v>0&&v<30?v:0; if(v!==used){ used=v; if(N.resized) N.resized(); } }
    function real(){ var S=W.__NB_S7__, f=S&&S.engPrices; return f?(f._jbj||f).call(S):null; }
    var E={ sent:null, first:0, ans:null, called:null, late:'', since:Date.now(), cur:null, can:false, quiet:null, next:null, page:null };
    function text(){ var f=function(t){ return { layout:t.layout, stone:t.stone, cut:t.cut, set:t.set, ct:t.ct, bezel:t.bezel, n:t.n, pos:t.pos, at:{ inlay:!!t.at.inlay, mid:t.at.mid } }; }; try{ return enc(Array.isArray(N.st)?N.st.map(f):f(N.st)); }catch(e){ return enc(N.st); } }
    function key(){ var t; if(N.lost) return 'x'; if(!N.st) return ''; t=text(); return t.length>3000?'x':t; }
    function state(){
      var k=key(), a=E.ans; if(!k||staff()) return 'none';
      if(a&&a.k===k) return a.m==='in'?'in':a.m==='not_in'?'notin':a.m==='no_size'?'none':'np';
      return (E.sent===k&&E.first?Date.now()-E.first>45000:!E.can&&Date.now()-E.since>45000)?'np':'wait';
    }
    function again(q){ var S=W.__NB_S7__; try{ if(S&&typeof S.priceAgain==='function'){ E.can=true; if(q) S.priceAgain({ quiet:true }); else S.priceAgain(); return true; } }catch(e){} return false; }
    function ask(){
      if(!N.decided) return; var k=key(); if(E.cur!==k){ E.cur=k; E.since=Date.now(); } if(E.called===k) return;
      if(E.sent===k||(E.sent===null&&!k)){ E.called=k; return; }
      E.called=k; E.ans=null; E.first=0; if(!again()) E.called=null;
    }
    function got(k,a){
      if(k!==key()) return; var m=a&&typeof a.stones==='string'?a.stones:''; E.ans={ k:k, m:m }; E.first=0;
      if((m==='no_price'||m==='not_in')&&a.stonesWhy==='late'&&E.late!==k){ E.late=k; setTimeout(function(){ try{ if(key()===k&&E.ans&&E.ans.k===k&&E.ans.m===m){
        if(m==='not_in'&&W.__NB_S7__&&W.__NB_S7__.priceAgainQuiet===true){ E.quiet=E.ans; again(true); look(); return; }
        E.ans=null; E.first=0; if(!again()) E.ans={ k:k, m:m }; look(); } }catch(e){} },5000); }
      look();
    }
    function gotQuiet(k,a,was){ var m=a&&a.ok===true&&/^(in|not_in)$/.test(a.stones)?a.stones:''; if(m&&k===key()&&E.ans===was){ E.next={ k:k, m:m, was:was, t:Date.now() }; look(); } }
    function swap(){ var n=E.next, S=W.__NB_S7__; if(!n) return; if(E.ans!==n.was){ E.next=null; return; }
      if(n.m===n.was.m||E.page===n.m||(Date.now()-n.t>1500&&S&&S.stonesMark===n.m)){ E.ans={ k:n.k, m:n.m }; E.next=null; } }
    var ni=null;
    D.addEventListener('nb-s7-change',function(ev){ try{ var d=ev&&ev.detail; if(d&&d.from==='stones') return; if(d&&d.stones!==undefined) E.page=d.stones;
      if(d&&d.stones===null&&E.quiet&&E.ans===E.quiet){ E.ans=null; E.first=0; }
      if(N.st||N.lost){ if(E.next) look(); setTimeout(look,0); } }catch(e){} });
    function note(on){
      try{ var h=on&&D.querySelector('#acc-body-summary .nb-s7r .nb-rd-price'), t=String(N.notInText||WORDS.notin);
        if(!h){ if(ni){ ni.remove(); ni=null; } return; }
        if(!ni){ ni=D.createElement('p'); ni.setAttribute('data-jbj-st-notin',''); ni.setAttribute('role','status'); ni.style.cssText='margin:4px 0 8px;font-size:14px;line-height:1.35;font-weight:600'; }
        if(ni.textContent!==t) ni.textContent=t;
        if(!ni.isConnected||ni.parentNode!==h.parentNode) h.parentNode.insertBefore(ni,h.nextSibling);
      }catch(e){}
    }
    function look(){
      if(N.st||N.lost) had=true; if(!had) return;
      ask(); swap();
      var mode=state(), on=mode==='np', S=W.__NB_S7__, f=S&&S.engPrices; H.toggle('jbj-st-on',!!N.st||N.lost); H.toggle('jbj-st-np',on); H.toggle('jbj-st-wait',mode==='wait'); H.toggle('jbj-st-notin',mode==='notin'); note(mode==='notin');
      if(f&&!f._jbj){ S.engPrices=function(){ return N.hidden()?null:f.call(S); }; S.engPrices._jbj=f; hid=null; }
      try{ if(on&&BUILDER.price_display!=='off'){ was=[BUILDER.price_display]; BUILDER.price_display='off'; } else if(!on&&was){ BUILDER.price_display=was[0]; was=null; } }catch(e){}
      if(on!==hid){ hid=on; try{ D.dispatchEvent(new CustomEvent('nb-s7-change',{ detail:{ from:'stones' } })); }catch(e){} }
    }
    function tick(){
      if(!N.decided&&builder()){ N.st=find(); if(N.st||N.lost) mark(); done(); }
      if(N.decided&&(N.st||N.lost)) write(); look(); card();
      if(N.st||N.lost||!N.decided) setTimeout(tick,N.decided||Date.now()-t0>3e4?500:60);
    }
    function done(){ N.decided=true; wait.splice(0).forEach(function(f){ try{ f(); }catch(e){} }); }
    function card(){
      if(!N.failed||N.ready||!(N.st||N.lost)){ if(box){ box.remove(); box=null; } return; }
      var h=D.querySelector('#acc-body-summary .nb-s7r'); if(!h) return;
      if(!box){ box=D.createElement('section'); box.setAttribute('role','status'); box.setAttribute('data-jbj-stones','down'); box.style.cssText='margin-top:8px;padding-top:8px;border-top:1px solid rgba(128,138,160,.35);font-size:14px;line-height:1.35';
        var p=D.createElement('p'), r=D.createElement('div'); p.textContent=N.lost?WORDS.lost:WORDS.down; p.style.margin='0'; r.style.cssText='display:flex;gap:20px;margin-bottom:-10px';
        [[WORDS.again,function(){ N.failed=false; card(); if(N.retry) N.retry(); }],[WORDS.out,N.out]].forEach(function(x){ var b=D.createElement('button'); b.type='button'; b.textContent=x[0]; b.style.cssText='font:inherit;font-weight:600;min-height:44px;padding:0;border:0;background:transparent;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer'; b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); x[1](); }); r.appendChild(b); });
        box.appendChild(p); box.appendChild(r); }
      if(box.parentNode!==h) h.appendChild(box);
    }
    function quote(i){
      var b=JSON.parse(i.body), x='', l=b.shareUrl, e=N.st?'&stones='+encodeURIComponent(text()):'', fits=!!N.st, own, mx=1e6; try{ x=N.text&&N.text()||''; }catch(z){}
      if(N.st&&typeof l==='string'&&/[?&]stones=/.test(l)) l=l.replace(/([?&])stones=[^&#]*&?/,'$1').replace(/[?&]$/,'');
      if(typeof l==='string'&&l.indexOf('?design=')>0&&!/[?&]stones=/.test(l)){ fits=fits&&l.length+e.length<3900; b.shareUrl=l+(fits?e:'&stones=x'); }
      if(!x&&!N.st) x='STONES: the design link named stones that could not be read. Ask the customer which stones.';
      if(!x) x='STONES (not checked, '+(N.ready?'the ring was not complete':'the stone builder was not loaded')+'). '
        +(N.own?[].concat(N.st).map(function(t){ return [t.stone,t.cut,t.ct+' ct',t.set,t.layout].join(', '); }).join(' | ')+'.':fits?'Open the design link to see them.':'They did not fit in the design link. Ask the customer which stones.');
      own=typeof b.notes==='string'&&b.notes?N.note+' '+b.notes:''; try{ mx=Number(BUILDER.limits.notes_max_length)||mx; }catch(z){}
      if(own&&x.length+own.length+1>mx) x=x.slice(0,Math.max(0,mx-own.length-1)); if(!own||x.length>5) b.notes=x+(own?' '+own:'');     return Object.assign({},i,{ body:JSON.stringify(b) });
    }
    var stale=false, sig0=null, kept0=true, away=false;
    function sig(){ var o=rec(); return o?JSON.stringify([id(o.q),id(o.r||''),o.st==null?null:o.st,o.x?1:0]):''; }
    function hide(){ if(!away&&!stale){ away=true; kept0=H.contains('nb-sg-wait'); H.add('nb-sg-wait'); } }
    N.hide=function(){ try{ hide(); setTimeout(here,4000); }catch(e){} };
    W.addEventListener('pagehide',function(){ try{ if(stale) return; sig0=sig(); hide(); setTimeout(here,1000); }catch(e){} });
    function here(){ try{ if(!away||stale) return; if(sig0!==null&&sig()!==sig0){ stale=true; location.reload(); return; } away=false; if(!kept0) H.remove('nb-sg-wait'); }catch(e){} }
    W.addEventListener('pageshow',here); D.addEventListener('visibilitychange',function(){ if(D.visibilityState==='visible') here(); });
    N.st=find(); if(!N.st&&!N.lost){ N.decided=true; return N; }
    var s=D.createElement('style');
    s.textContent='.jbj-st-np .nb-s7r-r,.jbj-st-np .nb-range-main,.jbj-st-np .nb-range-v,.jbj-st-np .nb-sr-b,.jbj-st-np .nb-s7r-keep,.jbj-st-np .nb-s7r-eng,.jbj-st-on .nb-cust-sees{display:none!important}'
      +'.jbj-st-np .nb-rd-price::after,.jbj-st-np .nb-sr-w::after{content:'+JSON.stringify(WORDS.price)+';display:block;font-weight:600;line-height:1.35}.jbj-st-np .nb-rd-price::after{font-size:17px}'
      +'.jbj-st-np .nb-sr-w::after{position:absolute;top:0;right:0;max-width:50%;font-size:14px;text-align:right}'
      +'.jbj-st-wait .nb-s7r-v,.jbj-st-wait .nb-s7r-was,.jbj-st-wait .nb-range-v,.jbj-st-wait .nb-sr-v,.jbj-st-wait .nb-sr-was{visibility:hidden!important}';
    (D.head||D.documentElement).appendChild(s);
    W.fetch=function(u,i){
      var en=null, g, p, c, k='', b, r, qa=null, an=0;
      try{ if(i&&typeof i.body==='string'&&typeof SERVICES!=='undefined'&&SERVICES&&u===SERVICES.estimate_url){ k=key(); b=k?JSON.parse(i.body):null;
        if(b&&typeof b==='object'&&!Array.isArray(b)){ b.stones=k; i=Object.assign({},i,{ body:JSON.stringify(b) }); } else k='';
        if(k) an=group()?++asks:0; if(k&&i.nbQuiet&&E.ans&&E.ans.k===k) qa=E.ans;
        else { if(E.sent!==k||E.ans||!E.first) E.first=Date.now(); E.sent=k; E.ans=null; if(k) setTimeout(look,0); } } else k=''; }catch(err){ k=''; }
      try{ if((N.st||N.lost)&&i&&typeof i.body==='string'&&typeof SERVICES!=='undefined'&&SERVICES&&u===SERVICES.quote_url){ i=quote(i);
        g=N.hidden()&&W.__NB_S7__&&W.__NB_S7__.eng; p=g&&g.cents==null&&real(); c=p&&(g.type==='text'?p.text:p[g.kind]); if(c>0){ g.cents=c; en=g; } } }catch(err){}
      try{ r=nf.call(this,u,i); }finally{ if(en) en.cents=null; }
      if(k) try{ r.then(function(x){ if(x&&x.ok) return x.clone().json().then(function(a){ if(an) sized(an,a); if(qa) gotQuiet(k,a,qa); else got(k,a); }); }).then(null,function(){}); }catch(err){}
      return r;
    };
    W.addEventListener('pagehide',function(){ try{ if(stale) return; var n=W.__V2_NEW_DESIGN__; if(n&&n.leaving) N.out(); else if(N.decided) write(); sig0=sig(); }catch(e){} });
    tick(); return N;
  }
  try{
    if(!/^(designer\.jewelrybyjohan\.com|johangythub\.github\.io|localhost|127\.0\.0\.1)$/.test(window.location.hostname)) return;
    var W=window, D=document, A='data/stones-start.js', N=net(), F=W.__NB_R3F__, n=0, tm=0, busy=false;
    if(N.st&&F){ W.__JBJ_R3F__=F; W.__NB_R3F__=A+'?3d'; }
    var add=function(u,bad){ var s=D.createElement('script'); s.async=true; s.src=u; if(bad) s.onerror=bad; D.head.appendChild(s); };
    var ask=function(){ if(W.__JBJ_STONES_START__) return; clearTimeout(tm); if(n++===2){ busy=false; giveUp(); return; }
      var k=n, next=function(){ if(k===n) ask(); }; tm=setTimeout(next,6000); add(A+(n>1?'?again='+Date.now():''),next); };
    var giveUp=function(){ N.fail(); if(!F||W.__NB_R3F__===F) return; W.__NB_R3F__=F; var o=W.__NB_R3S__; if(o&&o.order.indexOf('ask')>=0&&!W.__NB_R3P__) add(F); };
    N.retry=function(){ if(!busy){ busy=true; n=0; ask(); } };
    N.retry();
  }catch(e){}
})();
(function(){ var W=window, N=W.__JBJ_STONES_NET__, c=document.documentElement.classList; if(N&&(N.st||N.lost||N.decided)) c.remove('nb-sg-wait'); else if(c.contains('nb-sg-wait')&&W.__NB_S7__) W.__NB_S7__.engPrices=function(){ return null; }; })();
(function(){
  'use strict';
  if(window.__NB_R3S__) return;
  var L=window.__NB_R3S__={ order:[], kept:null }, T=null, WAIT_MS=500, t0=0, quick=false;
  function on(){ var r=BUILDER.ring_3d; return !!r&&typeof r==='object'&&!Array.isArray(r)&&r.enabled===true; }
  function off(){ try{ return !!sessionStorage.getItem('nb-r3-off'); }catch(e){ return false; } }
  function mem(v){ try{ if(v===undefined) return !!localStorage.getItem('nb-r3'); if(v) localStorage.setItem('nb-r3','1'); else localStorage.removeItem('nb-r3'); }catch(e){} return false; }
  function ask(retry){
    var s=document.createElement('script'); s.async=true; s.src=window.__NB_R3F__+(retry?'&retry=1':''); L.order.push(retry?'retry':'ask');
    s.onload=function(){ L.order.push('in'); setTimeout(function(){ var P=window.__NB_R3P__; mem(P&&P.state.shown); },2500); };
    s.onerror=function(){ s.remove(); L.order.push('error'); if(!retry) setTimeout(function(){ ask(1); },4000); };
    (document.head||document.documentElement).appendChild(s);
  }
  function tick(){
    T=null; var b=null, s=null, k=window.__V2_BACK__; try{ b=BUILDER; s=state; }catch(e){}
    if(b){
      if(!on()||!window.__NB_R3F__||typeof WebGL2RenderingContext==='undefined'||off()){ L.order.push('off'); mem(0); return; }
      var up=k&&k.state&&(k.state.ready||k.state.sent)&&!document.getElementById('nbF')&&!document.documentElement.classList.contains('nb-ri-wait');
      if(up&&!t0){ t0=Date.now(); L.kept=!!(s&&s.baseMetal);
        quick=L.kept&&mem(); }
      if(s&&s.baseMetal&&up&&(quick||Date.now()-t0>=WAIT_MS)&&document.readyState==='complete'&&!document.hidden&&document.querySelector('#ringPreview canvas')){
        if(quick) setTimeout(ask,0); else if(window.requestIdleCallback) requestIdleCallback(function(){ ask(); },{ timeout:3000 }); else setTimeout(ask,120);
        return; } }
    T=setTimeout(tick,b?100:300);
  }
  tick();
})();
(function(){
  'use strict';
  if(window.__NB_CW__) return;
  var D=document, W=window, CH='(choose)', K={ go:false, on:false, y:0, moved:false, ty:0, far:null }; window.__NB_CW__=K;
  function id(x){ return D.getElementById(x); }
  function el(t,c,x){ var e=D.createElement(t); if(c) e.className=c; if(x) e.textContent=x; return e; }

  function hasInlays(){ try{ return (state.strips||[]).some(function(s){ return s&&s.width>0&&s.material!==state.baseMetal&&s.material!==CH; }); }catch(e){ return false; } }
  function noBtn(){ return D.querySelectorAll('#acc-body-width .nb-wp-two button')[1]||null; }
  function focus(b){ if(b) try{ b.focus({ preventScroll:true }); }catch(e){} }
  function hist(){ var b=W.__V2_BACK__; return b&&b.state||{}; }
  function shut(){ var a=id('nbNewAsk'); if(a&&a.classList.contains('nb-cw')){ a.remove(); if(K.far) hist().far=K.far; } D.removeEventListener('keydown',keys,true); }
  function keys(e){
    var a=id('nbNewAsk'), b; if(!a||!a.classList.contains('nb-cw')) return D.removeEventListener('keydown',keys,true);
    if(e.key==='Escape'||e.key==='Esc'){ e.preventDefault(); e.stopPropagation(); keep(); return; }
    if(e.key!=='Tab') return; b=a.querySelectorAll('button');
    if(!a.contains(D.activeElement)||D.activeElement===b[e.shiftKey?0:1]){ e.preventDefault(); b[e.shiftKey?1:0].focus(); }
  }
  function keep(){ shut(); focus(noBtn()); }
  function remove(){ shut(); var b=noBtn(); if(!b) return; K.go=true; try{ b.click(); }finally{ K.go=false; } focus(noBtn()); }
  function ask(){
    if(id('nbNewAsk')) return; K.far=hist().far;
    var o=el('div','nb-cw'), x=el('div','nb-new-box'), h=el('h3',null,'This removes your inlays.'), r=el('div','nb-new-row'), a=el('button','nb-new-cancel','Keep my inlays'), b=el('button','nb-new-go','Remove inlays');
    o.id='nbNewAsk'; h.id='nbNewAskTitle'; o.setAttribute('role','alertdialog'); o.setAttribute('aria-modal','true'); o.setAttribute('aria-labelledby',h.id); a.type=b.type='button';
    a.addEventListener('click',keep); b.addEventListener('click',remove); o.addEventListener('click',function(e){ if(e.target===o) keep(); });
    var t0=performance.now(); ['mousedown','click'].forEach(function(n){ o.addEventListener(n,function(e){ if(e.isTrusted&&e.detail&&performance.now()-t0<450){ e.stopPropagation(); e.preventDefault(); } },true); });
    r.append(a,b); x.append(h,r); o.append(x); D.body.append(o); D.addEventListener('keydown',keys,true); focus(a);
  }
  D.addEventListener('click',function(e){
    try{ var b=!K.go&&e.target.closest&&e.target.closest('#acc-body-width .nb-wp-two button'); if(!b||b!==noBtn()||state.wantsInlays===false||!hasInlays()) return; }catch(x){ return; }
    e.stopPropagation(); e.preventDefault(); ask();
  },true);

  function runs(l){ var o=[], x=0; (l||[]).forEach(function(s){ var w=Number(s.width)||0, r=o[o.length-1]; if(r&&r.m===s.material) r.w+=w; else o.push({ m:s.material, x:x, w:w }); x+=w; }); return o; }
  function mm(w){ return String(Math.round(w*1000)/1000); }
  function joined(a,b){ return b.filter(function(r){ return r.m!==CH&&r.m!==state.baseMetal&&a.filter(function(q){ return q.m===r.m&&q.x>r.x-1e-6&&q.x+q.w<r.x+r.w+1e-6; }).length>1; }); }
  function sig(){ var s=state, r=runs(s.strips), l=r[r.length-1]; if(l&&l.m===s.baseMetal) r.pop(); return JSON.stringify([s.baseMetal,s.ringWidth,s.profile,s.finish,s.sleeve,s.ringSize,s.precutStyle,s.wantsInlays,s.engraving,s.engravingFont,r.map(function(q){ return [q.m,mm(q.w)]; })]); }
  var N=null;
  function gone(){ if(!N) return; N.o.disconnect(); N.e.remove(); N=null; }
  function look(){ try{ if(N&&(!N.p.classList.contains('open')&&N.seen||N.sg!==sig())) gone(); else if(N&&N.p.classList.contains('open')) N.seen=true; }catch(e){ gone(); } }
  function tell(words){
    gone(); var i=state._openSection, p=id('acc-panel-'+i), b=id('acc-body-'+i); if(i==='compose'||!p||!b) return;
    var e=el('p','nb-cw-next',nbN(words)); e.setAttribute('role','status'); b.parentNode.insertBefore(e,b);
    N={ e:e, p:p, sg:sig(), seen:p.classList.contains('open'), o:new MutationObserver(look) };
    N.o.observe(p,{ attributes:true, attributeFilter:['class'] }); N.o.observe(b,{ childList:true, subtree:true });
  }
  ['click','input','change','keyup'].forEach(function(n){ D.addEventListener(n,function(){ if(N) setTimeout(look,0); },true); });
  (function(){ var P=W.__V2_CHANNELS__, g=P&&P.grow; if(typeof g!=='function') return;
    P.grow=function(dry){ if(dry) return g.apply(this,arguments); var a=null, r, J; try{ a=runs(state.strips); }catch(e){} r=g.apply(this,arguments);
      try{ J=a&&a.some(function(q){ return q.m===CH; })?joined(a,runs(state.strips)):[]; if(J.length) Promise.resolve(J.map(function(j){ return 'Your '+j.m+' strips are now one '+mm(j.w)+' mm strip.'; }).join(' ')).then(tell).catch(gone); }catch(e){}
      return r; };
  })();
  function open(){
    var d=id('nbS7EngDlg'), l=D.body.classList.contains('nb-steps-open')&&id('nbStepList');
    return id('nbPsoAsk')||D.querySelector('.v2-upsell-overlay')||id('nbNewAsk')||(d&&d.hasAttribute('open')?d:null)||(l&&l.getClientRects().length?l:null);
  }
  function room(t,down){
    for(var n=t&&t.nodeType===1?t:null;n&&n!==D.body&&n!==D.documentElement;n=n.parentElement){
      if(n.classList.contains('v2-app')) return false;
      if(n.scrollHeight>n.clientHeight+1&&/auto|scroll/.test(getComputedStyle(n).overflowY)&&(down?n.scrollTop+n.clientHeight<n.scrollHeight-1:n.scrollTop>0)) return !inPage(n);
    }
    return false;
  }
  function inPage(n){ return !!n.closest('.v2-app'); }
  function start(e){ if(e.touches.length===1) K.ty=e.touches[0].clientY; }
  function move(e){ if(e.touches.length!==1||!e.cancelable||!open()) return; var d=e.touches[0].clientY-K.ty; if(!room(e.target,d<0)) e.preventDefault(); }
  function wheel(e){ if(e.ctrlKey||!e.cancelable||!open()) return; if(!room(e.target,e.deltaY>0)) e.preventDefault(); }
  function typing(){ var a=D.activeElement; return !!a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName); }
  function locked(){ return D.documentElement.classList.contains('v2-modal-lock'); }
  function scrolled(){ if(!K.on||locked()||Math.abs(W.pageYOffset-K.y)<=1||!open()) return; if(typing()) K.moved=true; else W.scrollTo(0,K.y); }
  function sync(){
    var on=!!open(); if(on===K.on) return; K.on=on;
    if(on){ K.y=W.pageYOffset; K.moved=false; }
    else if(K.moved&&!locked()) W.scrollTo(0,K.y);
    var f=on?'addEventListener':'removeEventListener';
    W[f]('touchstart',start,{ capture:true, passive:true }); W[f]('touchmove',move,{ capture:true, passive:false }); W[f]('wheel',wheel,{ capture:true, passive:false }); W[f]('scroll',scrolled);
  }
  var seen=null, mo=new MutationObserver(function(){ watch(); sync(); });
  function watch(){ var d=id('nbS7EngDlg'); if(d&&d!==seen){ seen=d; mo.observe(d,{ attributes:true, attributeFilter:['open'] }); } }
  function boot(){ mo.observe(D.body,{ childList:true, attributes:true, attributeFilter:['class'] }); watch(); sync(); W.addEventListener('resize',sync); }
  if(D.readyState==='loading') D.addEventListener('DOMContentLoaded',boot); else boot();
})();
(function(){
  'use strict';
  if(window.__NB_SR__) return;
  var D=document, W=window, tm=0, seen=null, K=W.__NB_SR__={};
  function el(t,c){ var e=D.createElement(t); e.className=c; return e; }
  function txt(e,t){ if(e.textContent!==t) e.textContent=t; }
  function mto(s){ var L=W.__V2_SB_LATE__, c=BUILDER.solid_band; return !!(L&&c&&c.enabled===true&&s.wantsInlays===false&&isPrecious(s.baseMetal)&&L.profiles.indexOf(s.profile)>=0); }
  function view(){
    var X=W.__NB_S7__, z=(W.__V2_SIZE__||{}).state, s, q;
    try{
      s=state; if(!X||!X.rangeNow||!X.on()||!z||!s.baseMetal||s.ringSize==null||z.unknown||z.basis||_staffMode||mto(s)) return null;
      if((s.strips||[]).some(function(x){ return x&&x.material==='(choose)'; })) return null;
      q=X.rangeNow(); q.busy=!!(_estimatePending||z.pending);
      if(q.busy) q.text=q.was=''; else if(!s.estimateToken||!q.text) return null;
      return q.label?q:null;
    }catch(e){ return null; }
  }
  function note(c,t){
    var n=c.querySelector('.nb-sr-n'), s=c.querySelector('.nb-rs-sub'), d=c.querySelector('.nb-rs-dial'), k=t+'|'+c.clientWidth, a, y=function(){ return d.getBoundingClientRect().top-c.getBoundingClientRect().top; };
    if(n&&t&&n.nbK===k) return;
    if(n) n.remove(); c.classList.remove('nb-sr-ni'); if(!t||!s||!d) return;
    a=y(); n=el('p','nb-sr-n'); n.setAttribute('role','status'); n.textContent=t; n.nbK=k; s.before(n); c.classList.add('nb-sr-ni');
    a-=y(); if(a>0) n.style.minHeight=n.getBoundingClientRect().height+a+'px';
  }
  function paint(){
    var c=D.getElementById('acc-body-size'), cap=c&&c.querySelector('.nb-rs-cap'), w, b, v, h, r; clearTimeout(tm); if(!cap) return;
    w=c.querySelector('.nb-sr-w');
    if(!w){ w=el('div','nb-sr-w'); w.setAttribute('role','status'); w.setAttribute('aria-live','polite'); c.insertBefore(w,cap); }
    v=view(); b=w.firstChild;
    if(!v){ if(b) b.remove(); }
    else{
      if(!b){ b=el('div','nb-sr-b'); ['nb-sr-k','nb-sr-was','nb-rd-spin','nb-sr-v'].forEach(function(k){ b.appendChild(el(k==='nb-sr-was'?'s':'span',k)); }); b.children[2].setAttribute('aria-hidden','true'); w.appendChild(b); }
      txt(b.children[0],v.label); txt(b.children[1],v.was); txt(b.children[3],v.text);
      if(v.aria&&v.was) b.children[1].setAttribute('aria-label',v.aria); else b.children[1].removeAttribute('aria-label');
      b.setAttribute('aria-busy',String(v.busy));
      if(v.busy) tm=setTimeout(paint,90);
    }
    note(c,v?v.note:'');
    h=c.querySelector('.panel-title'); r=false;
    if(v&&h&&b.getClientRects().length){ var g=D.createRange(); g.selectNodeContents(h); r=g.getBoundingClientRect().right+10>b.children[3].getBoundingClientRect().left; }
    if(!v||!v.busy) c.classList.toggle('nb-sr-long',r);
  }
  K.paint=paint;
  function boot(n){
    var c=D.getElementById('acc-body-size'), p=D.getElementById('acc-panel-size'); if(!c||!p) return n<200&&setTimeout(function(){ boot(n+1); },100);
    new MutationObserver(paint).observe(c,{ childList:true });
    new MutationObserver(function(){ var o=p.classList.contains('open'); if(o!==seen){ seen=o; paint(); } }).observe(p,{ attributes:true, attributeFilter:['class'] });
    D.addEventListener('nb-s7-change',paint); addEventListener('resize',paint); paint();
  }
  boot(0);
})();
(function(){
  'use strict';
  if(window.__NB_O6__) return;
  var D=document, W=window, K=W.__NB_O6__={ hold:null };
  function on(e){ return !!e&&e.getClientRects().length>0; }

  function mto(){ var s=state, c=BUILDER.solid_band, L=W.__V2_SB_LATE__; return !!(L&&c&&c.enabled===true&&s.wantsInlays===false&&s.baseMetal&&isPrecious(s.baseMetal)&&L.profiles.indexOf(s.profile)>=0); }
  W.__NB_NX__=function(){ try{ return state._openSection==='width'&&mto()?D.querySelector('.tool-tab[data-sec="summary"]'):null; }catch(e){ return null; } };
  function tab(){ var t=D.querySelector('.tool-tab[data-sec="compose"]'), no=state.wantsInlays===false; if(!t||t.hidden===no||!no&&D.body.classList.contains('nb-sb-on')) return; t.hidden=no; if(W.__V2_PC__) W.__V2_PC__.refresh(); }
  function bar(){ try{ if(state._openSection==='width'){ tab(); W.__V2_STEPBAR__.refresh(); } }catch(e){} }

  var KEY='nb-ring-turned', tip=null, sx=null, sid=null;
  function seen(){ try{ return !!localStorage.getItem(KEY); }catch(e){ return !!K.turned; } }
  function words(k,was){ var t; try{ t=BUILDER.ui_texts.common[k]; }catch(e){} return typeof t==='string'&&t.trim()&&!/[{}]/.test(t)?t:was; }
  function hint(){
    var h=D.getElementById('ringPreview'), P=W.__NB_R3P__, c=P&&P.canvas&&P.canvas(), b=D.body.classList, s=''; try{ s=state._openSection; }catch(e){}
    var show=!K.turned&&!!c&&P.state.shown&&on(c)&&s!=='summary'&&!b.contains('nb-s7-sum')&&matchMedia('(pointer:coarse)').matches&&!seen(), g=D.querySelector('.drag-hint'), big=on(g)&&g.offsetWidth>2, w=words('turn_phone','Drag to rotate'), l='↔ '+(big||!on(g)?words('turn_computer','Drag to turn your ring'):w);
    if(g&&g.textContent!==l) g.textContent=l;
    if(big) show=false;
    if(show&&!tip&&h){ tip=D.createElement('p'); tip.className='nb-o6-turn'; tip.setAttribute('aria-hidden','true'); tip.textContent=w; h.parentNode.appendChild(tip); void tip.offsetWidth; }
    if(tip) tip.classList.toggle('nb-o6-on',show);
  }
  function turned(){ K.turned=true; sx=null; try{ localStorage.setItem(KEY,'1'); }catch(e){} hint(); }
  function hintStart(){
    var h=D.getElementById('ringPreview'); if(!h) return;
    new MutationObserver(hint).observe(h,{ childList:true, subtree:true, attributes:true, attributeFilter:['style'] });
    new MutationObserver(hint).observe(D.body,{ attributes:true, attributeFilter:['class'] });
    h.addEventListener('pointerdown',function(e){ if(!K.turned&&e.pointerType==='touch'&&e.target.classList.contains('nb-r3-c')){ sx=e.clientX; sid=e.pointerId; } });
    h.addEventListener('pointermove',function(e){ if(sx!==null&&e.pointerId===sid&&Math.abs(e.clientX-sx)>=12) turned(); });
    ['pointerup','pointercancel'].forEach(function(n){ h.addEventListener(n,function(){ sx=null; }); });
    addEventListener('resize',hint); hint();
  }

  function pull(y){ var c=D.querySelector('.studio-controls'); if(Math.abs(y)<2) return; if(D.body.classList.contains('nb-pc')&&c&&c.scrollHeight>c.clientHeight+1) c.scrollTop+=y; else W.scrollTo({ top:W.pageYOffset+y, behavior:'instant' }); }
  D.addEventListener('click',function(e){
    var q='#acc-body-width .nb-wp-two button', b=e.target.closest&&e.target.closest(q); if(!b) return;
    var i=[].indexOf.call(D.querySelectorAll(q),b), y0=b.getBoundingClientRect().top, f=function(){ var x=D.querySelectorAll(q)[i]; if(x&&on(x)) pull(x.getBoundingClientRect().top-y0); };
    Promise.resolve().then(f); requestAnimationFrame(f);
  },true);

  var WAIT=380, EVERY=165, FINGER=90, AIR=12, H=null, drop=null, go=false;
  var SEL='.nb-rs-rb,[data-nbih="w+"],[data-nbih="w-"],[data-nbih="aw+"],[data-nbih="aw-"],.nb-ia-sq,[data-nb5k="rw+"],[data-nb5k="rw-"],.v2-strip-row .v2-row-btn';
  var ROWS='#acc-body-compose .v2-strip-rows>.v2-strip-row:not(.v2-row-ghost)';
  function now(){ return performance.now(); }
  function each(q){ return [].filter.call(D.querySelectorAll(q),on); }
  function stack(){ try{ return Array.isArray(undoStack)?undoStack:null; }catch(e){ return null; } }
  function mid(i){ var x=0, s=state.strips; for(var j=0;j<i;j++) x+=Number(s[j].width)||0; return x+(Number(s[i].width)||0)/2; }
  function box(){ return ['.nb-ia-v','.nb-ih-awv'].map(function(q){ var e=D.querySelector('#addStripModal.open '+q); return e?e.value:''; }).join('|'); }
  function sig(){ var s=state; return JSON.stringify([s.ringSize,s.ringWidth,s.strips,box()]); }
  function layer(){ var m=D.getElementById('addStripModal'); return (m&&m.classList.contains('open')?1:0)+'|'+(D.getElementById('nbNewAsk')?1:0)+'|'+state._openSection; }
  function runs(l){ var n=0, p=null; (l||[]).forEach(function(x){ if(!(x.width>0)) return; if(x.material!==p&&x.material!==state.baseMetal&&x.material!=='(choose)') n++; p=x.material; }); return n; }
  function glyph(b){ return b.textContent.trim()==='+'?1:/^[−–-]$/.test(b.textContent.trim())?-1:0; }
  function who(b){
    var k=b.getAttribute('data-nbih'), k5=b.getAttribute('data-nb5k'), r=b.closest('.v2-strip-row'), q;
    if(b.classList.contains('v2-row-btn')){ var i=each(ROWS).indexOf(r); return i>=0&&state.strips[i]&&glyph(b)?{ row:i, mat:state.strips[i].material, dir:glyph(b) }:null; }
    q=k?'[data-nbih="'+k+'"]':k5?'[data-nb5k="'+k5+'"]':b.classList.contains('nb-ia-sq')?'.nb-ia-sq':'.nb-rs-rb';
    return { q:q, i:each(q).indexOf(b), k:k, dir:/-$/.test(k||'')?-1:1 };
  }
  function find(d){
    if(d.row===undefined) return each(d.q)[d.i]||null;
    var r=each(ROWS)[d.row]; return r?[].filter.call(r.querySelectorAll('.v2-row-btn'),function(b){ return glyph(b)===d.dir; })[0]||null:null;
  }
  function follow(d,at){
    if(d.row===undefined) return; var b=-1, w=1e9; state.strips.forEach(function(x,i){ var z=Math.abs(mid(i)-at); if(x.material===d.mat&&z<w){ w=z; b=i; } }); d.row=b;
  }
  function stops(d){
    var C=W.__NB_IH__&&W.__NB_IH__.core, r, P=W.__V2_CHANNELS__;
    if(d.k==='w+'||d.k==='w-'){ r=C.act.resize(C.sel,d.dir); return !r||!r.ok||!!r.strips&&runs(r.strips)<runs(state.strips); }
    if(d.row!==undefined&&d.by&&P&&P.plan&&P.cur()){ r=P.plan(d.row,state.strips[d.row].width+d.dir*d.by); return !!r&&(r.error!==undefined||!!r.strips&&runs(r.strips)<runs(state.strips)); }
    return false;
  }
  function inside(b){ var r=b.getBoundingClientRect(); return H.x>=r.left-AIR&&H.x<=r.right+AIR&&H.y>=r.top-AIR&&H.y<=r.bottom+AIR; }
  function stay(d,y0){
    var f=function(){ try{ if(layer().charAt(0)==='1') return; var b=find(d), y=b?b.getBoundingClientRect().top-y0:0; pull(y); }catch(e){} };
    Promise.resolve().then(f); requestAnimationFrame(f);
  }
  function step(b){
    var u=stack(), a=u&&u.slice(), s0=sig(), d=H.d, at=d.row!==undefined?mid(d.row):0, w0=d.row!==undefined?state.strips[d.row].width:0, n0=runs(state.strips), y0=b.getBoundingClientRect().top, t;
    H.n++; K.steps=(K.steps||0)+1; go=true; try{ b.click(); }finally{ go=false; }
    u=stack();
    if(u&&a&&(u.length!==a.length||u[u.length-1]!==a[a.length-1])){
      if(!H.keep) H.keep=u.slice();
      else{ u.length=0; H.keep.forEach(function(x){ u.push(x); }); t=u[u.length-1]; if(t&&typeof t.rw==='number') t.rwA=Number(state.ringWidth); }
    }
    if(d.row!==undefined){ follow(d,at); if(d.row>=0) d.by=Math.abs(state.strips[d.row].width-w0); }
    stay(d,y0);
    return sig()!==s0&&runs(state.strips)>=n0;
  }
  function first(){ if(!H||H.n) return; clearTimeout(H.t1); try{ H.over=!step(H.b); }catch(e){ H.over=true; } }
  function again(){
    if(!H||H.over) return; var b=null, t=now();
    try{ if(!H.n) first(); b=!H.over&&!D.hidden&&layer()===H.layer&&find(H.d); if(!b||b.disabled||b.getAttribute('aria-disabled')==='true'||!inside(b)||stops(H.d)||!step(b)) H.over=true; }catch(e){ H.over=true; }
    if(H&&!H.over) H.t2=setTimeout(again,Math.max(60,EVERY-(now()-t)));
  }
  function end(lifted){
    var h=H; if(!h) return; if(lifted&&!h.n&&!h.off) first();
    H=K.hold=null; clearTimeout(h.t1); clearTimeout(h.t2);
    if(h.touch) ['touchend','touchcancel','touchmove'].forEach(function(n){ h.t.removeEventListener(n,h[n],n==='touchmove'?{ passive:false }:undefined); });
    if(!h.n) return;
    drop={ x:h.x, y:h.y, till:now()+700, got:false };
    if(h.n>1) try{ D.body.dispatchEvent(new Event('change')); }catch(e){}
    var p=drop; setTimeout(function(){ try{ var B=W.__V2_BACK__, S=B&&B.state; if(!p.got&&S&&S.ready){ S.touched=true; S.tapN=++S.n; if(!S.busy) B.reconcile(); } }catch(e){} },350);
  }
  function down(e){
    if(H) end(false); drop=null;
    if(e.button||e.isPrimary===false||!e.isTrusted||!e.target.closest) return;
    var b=e.target.closest(SEL), d; if(!b||b.disabled||D.documentElement.classList.contains('nb-lp-wait')) return;
    try{ d=who(b); if(!d||d.i<0) return;
      H=K.hold={ b:b, d:d, id:e.pointerId, x:e.clientX, y:e.clientY, x0:e.clientX, y0:e.clientY, t:e.target, touch:e.pointerType!=='mouse', n:0, layer:layer() }; }catch(x){ H=K.hold=null; return; }
    if(H.touch){
      H.touchend=function(){ end(true); }; H.touchcancel=function(){ end(false); };
      H.touchmove=function(ev){ if(H&&H.n&&ev.cancelable) ev.preventDefault(); };
      ['touchend','touchcancel'].forEach(function(n){ H.t.addEventListener(n,H[n]); }); H.t.addEventListener('touchmove',H.touchmove,{ passive:false });
      H.t1=setTimeout(first,FINGER);
    }
    H.t2=setTimeout(again,WAIT);
  }
  function move(e){
    if(!H||e.pointerId!==H.id) return; H.x=e.clientX; H.y=e.clientY;
    if(!H.n){ if(Math.abs(H.x-H.x0)>10||Math.abs(H.y-H.y0)>10){ H.off=true; end(false); } return; }
    var b=find(H.d); if(!H.over&&(!b||!inside(b))) H.over=true;
  }
  W.addEventListener('pointerdown',down,true);
  function ghost(e){ var p=drop; return !!p&&now()<=p.till&&Math.abs(e.clientX-p.x)<=40&&Math.abs(e.clientY-p.y)<=40; }
  W.addEventListener('mousedown',function(e){ if(H&&!H.touch) first(); else if(!H&&e.isTrusted&&ghost(e)) e.preventDefault(); },true);
  W.addEventListener('pointermove',move,true);
  W.addEventListener('pointerup',function(e){ if(H&&e.pointerId===H.id) end(true); },true);
  W.addEventListener('pointercancel',function(e){ if(H&&e.pointerId===H.id) end(false); },true);
  W.addEventListener('blur',function(){ end(false); });
  D.addEventListener('visibilitychange',function(){ if(D.hidden) end(false); });
  W.addEventListener('contextmenu',function(e){ if(H&&H.touch||drop&&now()<drop.till) e.preventDefault(); },true);
  D.body.addEventListener('click',function(e){
    var p=drop; if(go||!p||now()>p.till) return; var b=e.target.closest&&e.target.closest(SEL);
    if(e.isTrusted?!e.detail||!ghost(e):!b) return;
    if(e.isTrusted) p.got=true; e.preventDefault(); e.stopImmediatePropagation();
  },true);

  function boot(n){
    var ok=false; try{ ok=!!(W.__V2_REDESIGN_STEPS__&&state&&W.__V2_STEPBAR__&&typeof renderRing==='function'); }catch(e){}
    if(!ok) return n<3600&&setTimeout(function(){ boot(n+1); },50);
    var rr=renderRing; renderRing=W.renderRing=function(){ var r=rr.apply(this,arguments); bar(); return r; };
    bar(); hintStart();
  }
  boot(0);
})();
(function(){
  'use strict';
  try{
    if(window.__NB_INS__) return;
    var api=window.__V2_FUNNEL__; if(!api||typeof api.snapshot!=='function') return;
    var F=api.snapshot(), D=document, tm=null, was=false, sig0='', pend=false, hand=false, cnt=false;
    ['io','ip','ia','iq','ipl','ird','fp'].forEach(function(k){ F[k]=0; });
    function up(k){ F[k]=Math.min(999,(F[k]||0)+1); }
    function mark(code,detail){
      var t=F.tr||(F.tr=[]), s=Math.max(0,Math.min(999999,Math.floor((Date.now()-F.started)/1000)));
      if(t.length<40) t.push(s+':'+code+(detail?':'+String(detail).replace(/[\u0000-\u001f]/g,' ').slice(0,60):''));
      clearTimeout(tm); tm=setTimeout(function(){ try{ api.flush(); }catch(e){} },1500);
    }
    function sig(){ var x=0, o=[], l=null; (state.strips||[]).forEach(function(s){ var w=Number(s.width)||0;
        if(s.material===state.baseMetal) l=null; else if(l&&l[0]===s.material) l[1]=+(l[1]+w).toFixed(3); else o.push(l=[s.material,w,+x.toFixed(3)]); x+=w; }); return JSON.stringify(o); }
    var ov=D.getElementById('addStripModal');
    ['click','pointerup','touchend','keydown'].forEach(function(n){ window.addEventListener(n,function(e){ if(e.isTrusted){ hand=true; setTimeout(function(){ hand=false; },0); } },{ capture:true, passive:true }); });
    function opened(){ if(was&&!cnt){ cnt=true; up('io'); mark('open'); } }
    function look(){ try{ var is=ov.classList.contains('open'); if(is===was) return; was=is;
        if(is){ sig0=sig(); cnt=false; if(hand) opened(); } else if(!cnt) return; else if(sig()!==sig0){ up('ia'); mark('put'); } else { up('iq'); mark('quit'); } }catch(e){} }
    if(ov){ new MutationObserver(look).observe(ov,{ attributes:true, attributeFilter:['class'] }); look(); }
    function key(c){ var n=c&&c.querySelector('.name'), t=n?nbK(n.textContent).trim():'', i; if(!t||DATA.m[t]) return t; for(i=t.lastIndexOf(' (');i>0;i=t.lastIndexOf(' (',i-1)) if(DATA.m[t.slice(0,i)]) return t.slice(0,i); return ''; }
    function chosen(){ var a=window.__NB_IA__, h=window.__NB_IH__, p=a&&a.sheet&&a.sheet(), m=h&&h.picker&&h.picker.mode&&h.picker.mode(); return p?p.mat:m&&m.kind!=='old'?m.mat:key(ov.querySelector('.mat-card.selected')); }
    window.addEventListener('click',function(e){ try{
        var t=e.target, c, k, b; if(!e.isTrusted||!t||!t.closest) return;
        if(ov&&ov.contains(t)){ c=t.closest('button,input,summary,.mat-card'); if(c&&!c.matches('.v2-modal-x,.btn-outline')&&c.textContent.trim()!=='×') opened(); c=t.closest('[data-m],.mat-card'); if(!c) return; k=c.getAttribute('data-m')||key(c); b=chosen();
          if(k&&b!==k) setTimeout(function(){ try{ if(chosen()===k){ up('ip'); mark('pick',k); } }catch(x){} },0); return; }
        if(t.closest('#nbS7Send,#nbRdQuote:not(.nb-rd-done)')){ up('fp'); pend=true; mark('press'); return; }
        c=t.closest('[data-nbih],.nb-lay-card[data-nb-w]'); if(!c) return; k=c.getAttribute('data-nbih');
        if(k==='plain'){ up('ipl'); mark('plain'); } else if(k===null||/^d\d+$/.test(k)){ up('ird'); mark('ready'); }
      }catch(x){} },true);
    function typed(e){ try{
        var t=e.target, f; if(!e.isTrusted||!t||!t.closest||!t.closest('#acc-body-summary')) return;
        f=/^(nbS7Full|quote(First|Last)Name)$/.test(t.id)?'name':t.id==='quoteEmail'?'email':t.id==='nbS7Need'?'date':t.closest('.email-form,.nb-s7m-in')&&!t.closest('.nb-s7e-slot')&&(t.tagName==='TEXTAREA'||t.type==='text')?'other':'';
        if(f){ F.ff=f; mark('type',f); window.removeEventListener('input',typed,true); }
      }catch(x){} }
    window.addEventListener('input',typed,true);
    window.__NB_INS__={ v:1, stop:function(c){ if(!pend) return; pend=false; var s=F.st||(F.st={}); s[c]=Math.min(999,(s[c]||0)+1); mark('stop',c); }, sent:function(){ pend=false; mark('sent'); } };
  }catch(e){}
})();
(function(){
  try{
    if(window.__NB_SH__) return;
    var api=window.__V2_FUNNEL__, BEAT=30000, IDLE=600000;
    if(!api||typeof api.snapshot!=='function') return;
    var EP=(typeof PROTECTED_PRICING_API==='string'?PROTECTED_PRICING_API:'')+'/funnel';
    var S={ beats:0, gone:0, idle:0, next:0, last:0 }, timer=null, act=Date.now();
    function vis(){ return document.visibilityState==='visible'; }
    function plan(){ clearTimeout(timer); timer=null; S.next=0; if(vis()){ S.next=Date.now()+BEAT; timer=setTimeout(beat,BEAT); } }
    function beat(){
      timer=null; S.next=0;
      if(!vis()) return;
      try{
        var f=api.snapshot();
        if(f&&f.sid){
          var o={}, k, still=Date.now()-act<IDLE; for(k in f) o[k]=f[k]; delete o.gone; delete o.beat; delete o.idle;
          if(still) o.beat=1; else { o.gone=1; o.idle=1; f.gone=1; S.idle++; }
          var body=JSON.stringify(o);
          if(still){ S.beats++; S.last=Date.now(); }
          fetch(EP,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:body,keepalive:true}).catch(function(){});
          if(!still) return;
        }
      }catch(e){}
      plan();
    }
    function on(e){ try{ if(e.type==='pagehide'||!vis()){ clearTimeout(timer); timer=null; S.next=0; var f=api.snapshot(); if(f&&f.gone!==1){ f.gone=1; S.gone++; } } }catch(x){} }
    function off(){ try{ var f=api.snapshot(); if(f) delete f.gone; }catch(x){} }
    function back(){ act=Date.now(); off(); if(!timer){ if(Date.now()-S.last<1000) plan(); else beat(); } }
    function poke(){ act=Date.now(); if(!timer&&document.visibilityState==='visible') back(); }
    ['input','pointerdown','keydown','wheel','scroll','touchstart'].forEach(function(n){ document.addEventListener(n,poke,{capture:true,passive:true}); });
    window.addEventListener('visibilitychange',on,true);
    window.addEventListener('pagehide',on,true);
    document.addEventListener('visibilitychange',function(){ if(vis()) back(); });
    window.addEventListener('pageshow',function(e){ if(e&&e.persisted&&vis()) back(); });
    window.__NB_SH__={ v:1, state:function(){ return { beats:S.beats, gone:S.gone, idle:S.idle, next:S.next, planned:!!timer, act:act }; } };
    plan();
  }catch(e){}
})();
(function(){
  window.__NB_NET__='We could not reach our system. Your choices are kept. Please try again.';
  var X=window.__NB_HC__; if(!X||X.send||typeof X.fetch!=='function') return;
  var TS='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit', nf=X.fetch, S=X.state;
  var H={ q:{}, p:{}, pass:null, pexp:0, pp:null, ld:null, want:null, mo:null };
  function hc(){ var s=null; try{ s=SERVICES; }catch(e){} var h=s&&s.human_check; return (h&&h.enabled===true&&typeof h.site_key==='string'&&h.site_key)?h:null; }
  function tx(k){ var h=hc(), t=h&&h.texts&&h.texts[k]; return (typeof t==='string'&&t.trim())?t:''; }
  function num(v,d){ v=Number(v); return (isFinite(v)&&v>0)?v:d; }
  function $(id){ return document.getElementById(id); }
  function box(id,cls){ var e=$(id); if(!e){ e=document.createElement('div'); e.id=id; e.className=cls; } return e; }
  var css=document.createElement('style'); css.id='nbHcCss';
  css.textContent='.nb-hc-host{position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147483000;visibility:hidden}.nb-hc-host .nb-hc-on{visibility:visible}.nb-hc.nb-hc-on{margin:8px 0}#nbHcQuote.nb-hc-on{display:flex;flex-direction:column;align-items:center}.nb-hc-msg{margin:6px 0 0;font-size:14px;font-weight:600;color:#b42318;text-align:center}.nb-hc-msg:empty{display:none}.nb-hc-tap{margin:12px 0 0;font-size:15px;font-weight:700;line-height:1.35;text-align:center;color:inherit}#nbS7Send.nb-hc-ask::before{display:none}#nbS7Send.nb-hc-ask>span{display:none}#nbS7Send.nb-hc-ask::after{content:attr(data-nb-hc);animation:none;border:0;width:auto;height:auto;background:none;position:static;font:inherit;color:inherit}.nb-hc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}';
  (document.head||document.documentElement).appendChild(css);
  H.q.el=box('nbHcQuote','nb-hc'); H.p.el=box('nbHcPop','nb-hc');
  var M=box('nbHcMsg','nb-hc-msg'); M.setAttribute('aria-live','polite');
  function host(){ var h=$('nbHcHost'); if(!h){ h=box('nbHcHost','nb-hc-host'); document.body.appendChild(h); } return h; }
  function on(W,v){ if(W===H.q) tap(!!v);
    var e=W.el, t=tx('label'); e.classList.toggle('nb-hc-on',!!v);
    if(v&&t){ e.setAttribute('role','group'); e.setAttribute('aria-label',t); } else { e.removeAttribute('role'); e.removeAttribute('aria-label'); }
    var h=$('nbHcHost'); if(v&&h&&h.contains(e)) lift(h); }
  var TAP='Please tap the box to send your request.', TAP_BTN='Waiting for your tap\u2026', L=null, open=false, hand=false;
  function tap(v){
    open=v; var Q=H.q.el;
    if(v){ if(!L){ L=box('nbHcTap','nb-hc-tap'); L.setAttribute('role','status'); }
      if(L.nextSibling!==Q&&Q.parentNode) Q.parentNode.insertBefore(L,Q); if(L.textContent!==TAP) L.textContent=TAP; }
    else if(L&&L.parentNode) L.parentNode.removeChild(L);
    ask(); }
  function ask(){ var b=$('nbS7Send'), w=open&&!!H.ask; if(b){ b.classList.toggle('nb-hc-ask',w); if(w) b.setAttribute('data-nb-hc',TAP_BTN); else b.removeAttribute('data-nb-hc'); } if(w) look(); }
  function room(){ var t=0, b=window.innerHeight, bar=$('nbStepBar'), x=window.innerWidth;
    var vv=window.visualViewport; if(vv&&vv.height) b=Math.min(b,vv.offsetTop+vv.height);
    if(bar&&bar.getClientRects().length){ var r=bar.getBoundingClientRect(); if(r.top>b/2&&r.top<b) b=r.top; }
    var q=L.getBoundingClientRect(), cx=Math.min(x-2,Math.max(1,q.left+q.width/2));
    ['.v2-preview','.studio-preview','header'].forEach(function(s){ var e=document.querySelector(s), p=e&&e.getClientRects().length?getComputedStyle(e).position:''; if(p!=='sticky'&&p!=='fixed') return;
      var o=e.getBoundingClientRect(); if(o.left<=cx&&o.right>=cx&&o.top<=t+1&&o.bottom>t&&o.bottom<b*0.7) t=o.bottom; });
    return [t,b]; }
  function scroller(e){ for(e=e.parentElement;e&&e!==document.body&&e!==document.documentElement;e=e.parentElement){ if(e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY)) return e; } return null; }
  function look(){ hand=false; [0,250,700,1400].forEach(function(ms){ setTimeout(bring,ms); }); }
  function bring(){
    if(hand||!open||!H.ask||!L||!L.isConnected) return;
    var a=L.getBoundingClientRect(), z=H.q.el.getBoundingClientRect(); if(!a.height||z.height<1) return;
    var r=room(), top=a.top, bot=Math.max(z.bottom,a.bottom), gap=10; if(top>=r[0]+gap-1&&bot<=r[1]-gap+1) return;
    var d=Math.round((top+bot)/2-(r[0]+r[1])/2); if(bot-top>r[1]-r[0]-2*gap) d=Math.round(bot-r[1]+gap);
    var s=scroller(L); try{ (s||window).scrollBy({ top:d, left:0, behavior:'instant' }); }catch(e){ (s||window).scrollBy(0,d); } }
  ['touchmove','wheel'].forEach(function(k){ window.addEventListener(k,function(){ hand=true; },{ passive:true }); });
  window.addEventListener('click',function(ev){ var t=ev.target; if(!open||!H.ask||!t||!t.closest||!t.closest('#nbS7Send,#nbRdQuote')) return;
    if(t.closest('#nbRdQuote')){ ev.preventDefault(); ev.stopImmediatePropagation(); } setTimeout(look,0); },true);
  function lift(h){ var b=$('nbStepBar'), r=b&&b.getClientRects().length?b.getBoundingClientRect():null, y=12;
    if(r&&r.top<window.innerHeight&&r.bottom>0) y=Math.max(12,Math.round(window.innerHeight-r.top+12));
    h.style.bottom=Math.min(y,Math.max(12,window.innerHeight-80))+'px'; }
  function msg(t){ M.classList.remove('nb-hc-sr'); if(M.textContent!==t) M.textContent=t; }
  function place(){
    var b=$('quoteSubmitBtn'), s=b&&b.nextElementSibling, Q=H.q.el, was=Q.parentNode, gone=!document.contains(Q);
    if(!s){ if(!document.contains(Q)) host().appendChild(Q); }
    else if(Q.parentNode!==s.parentNode){ var a=s.nextElementSibling; if(a&&a.classList.contains('nb-next')) s=a; s.parentNode.insertBefore(Q,s.nextSibling); }
    if(Q.nextSibling!==M) Q.parentNode.insertBefore(M,Q.nextSibling);
    var q=H.q, t=window.turnstile, h=hc();
    if((gone||was!==Q.parentNode)&&q.id!=null){ if(t) try{ t.remove(q.id); }catch(e){} q.id=null; on(q,0); if(q.f&&t&&h) try{ q.arm(); draw(q,t,h); }catch(e){ q.f(''); } }
    if(open) tap(true);
  }
  function load(){
    if(!H.ld) H.ld=new Promise(function(ok){ if(window.turnstile) return ok(window.turnstile);
      var s=document.createElement('script'); s.src=TS; s.async=true; s.onload=function(){ ok(window.turnstile||null); }; s.onerror=function(){ ok(null); };
      (document.head||document.documentElement).appendChild(s); });
    if(window.turnstile) return Promise.resolve(window.turnstile);
    var h=hc(), ld=H.ld;
    return new Promise(function(ok){ var tm=setTimeout(function(){ ok(window.turnstile||null); },num(h&&h.wait_seconds,10)*1000); ld.then(function(t){ clearTimeout(tm); ok(t); }); });
  }
  function solve(W,action){
    if(W.pr) return W.pr;
    var h=hc(); if(!h) return Promise.resolve('unavailable');
    W.pr=load().then(function(t){ return new Promise(function(done){
      if(!t) return done('unavailable');
      var ms=num(h.wait_seconds,10)*1000;
      var fin=function(v){ if(W.f!==fin) return; W.f=null; clearTimeout(W.tm); on(W,0); done(typeof v==='string'&&v?v:'unavailable'); };
      W.arm=function(){ clearTimeout(W.tm); W.tm=setTimeout(function(){ fin('unavailable'); },ms); };
      W.f=fin; W.act=action; W.arm();
      try{ draw(W,t,h); }catch(e){ fin(''); }
    }); }).then(function(v){ W.pr=null; return v; });
    return W.pr;
  }
  function draw(W,t,h){
    if(W.id!=null&&W.at!==W.el.parentNode){ try{ t.remove(W.id); }catch(e){} W.id=null; }
    if(W.id==null){ W.at=W.el.parentNode; W.id=t.render(W.el,{ sitekey:h.site_key, action:W.act, appearance:'interaction-only', execution:'execute', 'refresh-expired':'auto', 'response-field':false,
      callback:function(k){ if(W.f) W.f(k); }, 'error-callback':function(){ if(W.f) W.f(''); return true; },
      'before-interactive-callback':function(){ clearTimeout(W.tm); on(W,1); if(W===H.p) W.tm=setTimeout(function(){ if(W.f) W.f(''); },120000); }    , 'after-interactive-callback':function(){ on(W,0); if(W.f) W.arm(); } }); }
    else t.reset(W.id);
    t.execute(W.id);
  }
  function quoteToken(force){
    var h=hc(), Q=H.q; if(!h) return Promise.resolve('unavailable');
    if(!force&&Q.tok&&!Q.used&&Date.now()-Q.t<num(h.token_max_age_seconds,270)*1000) return Promise.resolve(Q.tok);
    Q.tok=null; place();
    return solve(Q,'quote').then(function(v){ if(v!=='unavailable'){ Q.tok=v; Q.t=Date.now(); Q.used=false; } return v; });
  }
  function resetQ(){ var Q=H.q; Q.used=true; Q.tok=null; try{ if(Q.id!=null&&window.turnstile) turnstile.reset(Q.id); }catch(e){} }
  function seat(){ var P=H.p, to=S.pop||host(), t=window.turnstile, h=hc(); if(P.el.parentNode===to) return;
    try{ if(P.id!=null&&t) t.remove(P.id); }catch(e){} P.id=null; on(P,0); to.insertBefore(P.el,to.firstChild);
    if(P.f&&t&&h) try{ draw(P,t,h); }catch(e){ P.f(''); } }
  function pass(force){
    var h=hc(); if(!h||typeof h.pass_url!=='string'||!h.pass_url) return Promise.resolve(null);
    if(!force&&H.pass&&Date.now()<H.pexp) return Promise.resolve(H.pass);
    if(H.pp) return H.pp;
    H.pass=null; seat();
    var go=function(n){ return solve(H.p,'popup').then(function(k){
      var ac=null, tm=null; try{ ac=new AbortController(); }catch(e){}
      var late=new Promise(function(ok,no){ tm=setTimeout(function(){ no(new Error('timeout')); try{ if(ac) ac.abort(); }catch(e){} },num(h.wait_seconds,10)*1000); });
      return Promise.race([nf.call(window,h.pass_url,{ method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ human:k }), signal:ac?ac.signal:undefined }),late]).then(function(r){ clearTimeout(tm);
        return r.json().catch(function(){ return {}; }).then(function(j){ j=j||{};
          if(r.ok&&j.ok===true&&typeof j.pass==='string'&&j.pass&&j.pass.length<=1024){ H.pass=j.pass; H.pexp=Date.now()+Math.max(60,num(j.expiresIn,1800)-60)*1000; return j.pass; }
          if(r.status===403&&j.error==='human_check_failed'&&j.retry!==false&&!n) return go(1);
          return null; }); },function(){ return null; }); }); };
    H.pp=go(0).then(function(v){ H.pp=null; seat(); return v; });
    return H.pp;
  }
  function after(t){
    H.want=t||null; clearTimeout(H.wt); H.wt=setTimeout(function(){ H.want=null; },4000);
    var b=$('quoteSubmitBtn'), s=b&&b.nextElementSibling; if(!s||!t) return;
    if(!H.mo) H.mo=new MutationObserver(fix);
    H.mo.disconnect(); H.mo.observe(s,{ childList:true, characterData:true, subtree:true });
  }
  function fix(){ var b=$('quoteSubmitBtn'), s=b&&b.nextElementSibling, t=H.want; if(!s||!t||!s.textContent||s.textContent===t) return; H.want=null; H.mo.disconnect(); s.textContent=t; if(M.textContent===t) M.classList.add('nb-hc-sr'); }
  function fresh(){
    var old=null; try{ old=state.estimateToken; sendEstimateRequest(); }catch(e){ return Promise.resolve(null); }
    return new Promise(function(ok){ var n=0, iv=setInterval(function(){ var k=null; try{ k=state.estimateToken; }catch(e){} if((k&&k!==old)||++n>=100){ clearInterval(iv); ok(k&&k!==old?k:null); } },100); });
  }
  function send(self,input,init){
    if(!hc()) return nf.call(self,input,init);
    var body; try{ body=JSON.parse(init.body); }catch(e){ return nf.call(self,input,init); }
    var again=0, go=function(){ return nf.call(self,input,Object.assign({},init,{ body:JSON.stringify(body) })); };
    msg('');
    var step=function(r){
      if(!r||(!r.ok&&r.status!==409&&r.status!==403)) return r;
      return r.clone().json().catch(function(){ return {}; }).then(function(j){ j=j||{};
        if(r.ok) return r;
        if(r.status===409&&j.error==='estimate_needed'&&!again++) return fresh().then(function(k){ if(!k) return r; body.estimateToken=k; return go().then(step); });
        if(r.status===403&&j.error==='human_check_failed'){
          if(j.retry!==false&&!again++) return quoteToken(true).then(function(k){ body.human=k; return go().then(step); });
          var f=tx('failed'); msg(f); after(f);
        }
        return r; });
    };
    H.ask=true; ask();
    return quoteToken(false).then(function(k){ body.human=k; H.q.used=true; return go(); }).then(step).then(function(r){ H.ask=false; ask(); resetQ(); return r; },function(e){ H.ask=false; ask(); resetQ(); throw e; });
  }
  X.enabled=function(){ return !!hc(); };
  X.quoteToken=function(){ return quoteToken(false); };
  X.pass=pass;
  X.mount=function(el){ S.pop=el||null; seat(); };
  X.unmount=function(){ S.pop=null; seat(); };
  X.hc=H; X.send=send;
  var sum=$('acc-body-summary'), qt=null;
  function prime(){ if(qt) return; qt=setTimeout(function(){ qt=null; var s=null; try{ s=state; }catch(e){} if(!hc()||!$('quoteSubmitBtn')||(s&&s._quoteSubmitted)) return; place(); var Q=H.q; if(H.ask&&Q.used) return;
    if(!Q.pr&&!(Q.tok&&!Q.used)) quoteToken(false); },120); }
  if(sum&&window.MutationObserver) new MutationObserver(prime).observe(sum,{ childList:true });
  prime();
  if(S.pop) seat();
})();
if(typeof window.__nbLateReady==="function")window.__nbLateReady("data/redesign-inlays.js");
