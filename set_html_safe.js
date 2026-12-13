// src/set_html_safe.ts
var e = new Sanitizer({
	elements: /* @__PURE__ */ "html.head.body.title.meta.link.address.article.aside.footer.header.h1.h2.h3.h4.h5.h6.main.nav.section.blockquote.dd.div.dl.dt.hr.li.menu.ol.p.pre.ul.a.br.i.small.span.strong.img.iframe.caption.col.colgroup.table.tbody.td.tfoot.th.thead.tr.button.datalist.fieldset.form.input.label.legend.meter.optgroup.option.output.progress.select.textarea.details.dialog.summary.template".split("."),
	attributes: /* @__PURE__ */ "id.class.title.lang.dir.hidden.tabindex.role.style.draggable.contenteditable.href.target.rel.download.hreflang.type.src.srcset.sizes.alt.width.height.loading.crossorigin.name.value.placeholder.disabled.required.readonly.checked.selected.multiple.min.max.step.minlength.maxlength.pattern.autocomplete.autofocus.for.form.formaction.formenctype.formmethod.formtarget.rows.cols.wrap.accept.capture.list.size.colspan.rowspan.scope.headers.span.open.popover.popovertarget.popovertargetaction.command.commandfor".split("."),
	comments: !1,
	dataAttributes: !0
}), t = null;
function n() {
	return window.DOMPurify ? Promise.resolve() : (t ||= new Promise((e, t) => {
		let n = document.createElement("script");
		n.src = "@vp-common/libs/purify.min.js", n.onload = () => {
			window.DOMPurify ? e() : t(/* @__PURE__ */ Error("DOMPurify failed to initialize"));
		}, n.onerror = () => {
			t(/* @__PURE__ */ Error("Failed to load DOMPurify"));
		}, document.head.appendChild(n);
	}).catch((e) => {
		throw t = null, e;
	}), t);
}
async function r(t, r) {
	let i = t;
	if (typeof i?.setHTML == "function") i.setHTML(r, { sanitizer: e });
	else try {
		await n(), t.innerHTML = window.DOMPurify.sanitize(r);
	} catch (e) {
		console.error(e), t.textContent = r;
	}
}
export { e as sanitizer, r as set_html_safe };
