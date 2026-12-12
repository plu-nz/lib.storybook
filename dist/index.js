import { Dynamic as e, claimElement as t, className as n, createComponent as r, delegateEvents as i, effect as a, getOwner as o, insert as s, memo as c, ref as l, setAttribute as u, spread as d, template as f } from "@solidjs/web";
import { For as p, Show as m, createEffect as h, createUniqueId as g, omit as _, onSettled as v } from "solid-js";
// src/theme.tsx
var y = /* @__PURE__ */ f("<div>"), b = [
	"rosewater",
	"flamingo",
	"pink",
	"mauve",
	"red",
	"maroon",
	"orange",
	"yellow",
	"green",
	"teal",
	"sky",
	"sapphire",
	"blue",
	"lavender"
];
function x(e) {
	var t = y();
	return s(t, () => e.children), a(() => ({
		e: `plz-theme ${e.class ?? ""}`,
		t: e.accent ?? "green",
		a: e.mode ?? "dark",
		o: e.shape ?? "square"
	}), ({ e, t: r, a: i, o: a }, o) => {
		n(t, e, o?.e), r !== o?.t && u(t, "data-plz-accent", r), i !== o?.a && u(t, "data-plz-mode", i), a !== o?.o && u(t, "data-plz-shape", a);
	}), t;
}
// src/components/Button.tsx
var S = /* @__PURE__ */ f("<button>");
function C(e) {
	let t = e, n = _(e, "variant", "accent", "size", "class", "children");
	var r = S();
	return d(r, [n, {
		get class() {
			return `plz-button plz-button--${t.variant ?? "solid"} plz-button--${t.size ?? "md"} ${t.class ?? ""}`;
		},
		get "data-plz-accent"() {
			return t.accent;
		}
	}], !0), s(r, () => t.children), r;
}
// src/components/LinkButton.tsx
var w = /* @__PURE__ */ f("<a>");
function T(e) {
	let t = e, n = _(e, "variant", "accent", "size", "class", "children");
	var r = w();
	return d(r, [n, {
		get class() {
			return `plz-button plz-button--${t.variant ?? "solid"} plz-button--${t.size ?? "md"} ${t.class ?? ""}`;
		},
		get "data-plz-accent"() {
			return t.accent;
		}
	}], !0), s(r, () => t.children), r;
}
// src/components/TextField.tsx
var E = /* @__PURE__ */ f("<div><label class=plz-field__label></label><input><!><!>"), D = /* @__PURE__ */ f("<p class=plz-field__hint>"), O = /* @__PURE__ */ f("<p class=plz-field__error>");
function ee(e) {
	let t = g(), r = e, i = _(e, "label", "hint", "error", "id", "class", "aria-describedby", "aria-invalid"), o = () => typeof r.id == "string" ? r.id : t, l = () => `${o()}-hint`, f = () => `${o()}-error`, p = () => [
		r["aria-describedby"],
		r.hint ? l() : "",
		r.error ? f() : ""
	].filter(Boolean).join(" ") || void 0;
	var m = E(), h = m.firstChild, v = h.nextSibling, y = v.nextSibling, b = y.nextSibling;
	return s(h, () => r.label), d(v, [i, {
		get id() {
			return o();
		},
		class: "plz-field__input",
		get "aria-describedby"() {
			return p();
		},
		get "aria-invalid"() {
			return r.error ? "true" : r["aria-invalid"];
		}
	}], !1), s(m, (() => {
		var e = c(() => !!r.hint);
		return () => e() ? (() => {
			var e = D();
			return s(e, () => r.hint), a(() => l(), (t) => {
				u(e, "id", t);
			}), e;
		})() : r.hint;
	})(), y), s(m, (() => {
		var e = c(() => !!r.error);
		return () => e() ? (() => {
			var e = O();
			return s(e, () => r.error), a(() => f(), (t) => {
				u(e, "id", t);
			}), e;
		})() : r.error;
	})(), b), a(() => ({
		e: `plz-field ${r.class ?? ""}`,
		t: o()
	}), ({ e, t }, r) => {
		n(m, e, r?.e), t !== r?.t && u(h, "for", t);
	}), m;
}
// src/components/Card.tsx
var k = /* @__PURE__ */ f("<section>");
function te(e) {
	let t = e, n = _(e, "surface", "padding", "class", "children");
	var r = k();
	return d(r, [n, { get class() {
		return `plz-card plz-card--${t.surface ?? "base"} plz-card--${t.padding ?? "md"} ${t.class ?? ""}`;
	} }], !0), s(r, () => t.children), r;
}
// src/components/Icon.tsx
var ne = /* @__PURE__ */ f("<svg viewBox=\"0 0 24 24\"><path>"), A = {
	move: "M7 7h13m-3-3 3 3-3 3M17 17H4m3-3-3 3 3 3",
	products: "M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4",
	product: "m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
	history: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2",
	people: "M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M20 20v-1.5a3.5 3.5 0 0 0-2.5-3.3M15.5 4.2a3.5 3.5 0 0 1 0 6.6",
	import: "M12 16V4m-4 4 4-4 4 4M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4",
	scan: "M3 7V4h4M17 4h4v3M21 17v3h-4M7 20H3v-3M7 8v8M10 8v8M14 8v8M17 8v8",
	"chevron-down": "m6 9 6 6 6-6",
	"chevron-right": "m9 6 6 6-6 6",
	back: "m15 6-6 6 6 6",
	"arrow-up": "M12 19V5m-6 6 6-6 6 6",
	"arrow-down": "M12 5v14m-6-6 6 6 6-6",
	plus: "M12 5v14M5 12h14",
	minus: "M5 12h14",
	search: "m21 21-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14",
	account: "M20 21a8 8 0 0 0-16 0M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
	check: "m5 12 5 5 9-10",
	settings: "M4 7h10M18 7h2M4 17h2M10 17h10M16 4v6M8 14v6"
}, re = Object.keys(A);
function j(e) {
	var t = ne(), r = t.firstChild;
	return a(() => ({
		e: `plz-icon ${e.class ?? ""}`,
		t: e.size ?? 20,
		a: e.size ?? 20,
		o: e.label ? void 0 : "true",
		i: e.label ? "img" : void 0,
		n: e.label,
		s: A[e.name]
	}), ({ e, t: i, a, o, i: s, n: c, s: l }, d) => {
		n(t, e, d?.e), i !== d?.t && u(t, "width", i), a !== d?.a && u(t, "height", a), o !== d?.o && u(t, "aria-hidden", o), s !== d?.i && u(t, "role", s), c !== d?.n && u(t, "aria-label", c), l !== d?.s && u(r, "d", l);
	}), t;
}
// src/components/TopBar.tsx
var M = /* @__PURE__ */ f("<header><div class=plz-topbar__inner><div class=plz-topbar__start></div><div class=plz-topbar__end>");
function N(e) {
	let t = _(e, "start", "end", "class", "children");
	var n = M(), r = n.firstChild.firstChild, i = r.nextSibling;
	return d(n, [t, { get class() {
		return `plz-topbar ${e.class ?? ""}`;
	} }], !0), s(r, () => e.start), s(i, () => e.end), n;
}
// src/components/BottomNav.tsx
var P = /* @__PURE__ */ f("<nav><div class=plz-bottomnav__inner>"), F = /* @__PURE__ */ f("<a class=plz-bottomnav__item><span>");
function I(e) {
	var i = P(), c = i.firstChild;
	return s(c, r(p, {
		get each() {
			return e.items;
		},
		children: (e) => (() => {
			var n = F(), i = n.firstChild, c = o();
			return n._$$click = (t) => e.onClick?.(t), s(n, r(m, {
				get when() {
					return e.icon;
				},
				children: (e) => r(j, {
					get name() {
						return e();
					},
					size: 20
				})
			}), i), s(i, () => e.label), a(() => ({
				e: e.href,
				t: e.current ? "page" : void 0
			}), ({ e, t: r }, i) => {
				e !== i?.e && u(n, "href", e), r !== i?.t && u(n, "aria-current", r), t(n, c);
			}), n;
		})()
	})), a(() => ({
		e: `plz-bottomnav ${e.class ?? ""}`,
		t: e.label
	}), ({ e, t }, r) => {
		n(i, e, r?.e), t !== r?.t && u(i, "aria-label", t);
	}), i;
}
i(["click"]);
// src/components/PageHeader.tsx
var L = /* @__PURE__ */ f("<header><div class=plz-pageheader__row><div class=plz-pageheader__text><h1 class=plz-pageheader__title></h1><!>"), R = /* @__PURE__ */ f("<p class=plz-eyebrow><span class=plz-eyebrow__dot aria-hidden=true>"), z = /* @__PURE__ */ f("<p class=plz-pageheader__description>"), B = /* @__PURE__ */ f("<div class=plz-pageheader__actions>");
function V(e) {
	var t = L(), r = t.firstChild, i = r.firstChild, o = i.firstChild, l = o.nextSibling;
	return s(t, () => e.back, r), s(i, (() => {
		var t = c(() => !!e.eyebrow);
		return () => t() ? (() => {
			var t = R();
			return s(t, () => e.eyebrow, null), t;
		})() : void 0;
	})(), o), s(o, () => e.title), s(i, (() => {
		var t = c(() => !!e.description);
		return () => t() ? (() => {
			var t = z();
			return s(t, () => e.description), t;
		})() : void 0;
	})(), l), s(r, (() => {
		var t = c(() => !!e.actions);
		return () => t() ? (() => {
			var t = B();
			return s(t, () => e.actions), t;
		})() : void 0;
	})(), null), a(() => `plz-pageheader ${e.class ?? ""}`, (e, r) => {
		n(t, e, r);
	}), t;
}
// src/components/CardHeader.tsx
var H = /* @__PURE__ */ f("<div><div class=plz-cardheader__text><!><!></div><!>"), U = /* @__PURE__ */ f("<span class=plz-iconbox>"), W = /* @__PURE__ */ f("<p class=plz-cardheader__description>"), G = /* @__PURE__ */ f("<div class=plz-cardheader__aside>");
function K(t) {
	var i = H(), o = i.firstChild, l = o.firstChild, u = l.nextSibling, d = o.nextSibling;
	return s(i, r(m, {
		get when() {
			return t.icon;
		},
		children: (e) => (() => {
			var t = U();
			return s(t, r(j, {
				get name() {
					return e();
				},
				size: 20
			})), t;
		})()
	}), o), s(o, r(e, {
		get component() {
			return `h${t.level ?? 2}`;
		},
		get id() {
			return t.id;
		},
		class: "plz-cardheader__title",
		get children() {
			return t.title;
		}
	}), l), s(o, (() => {
		var e = c(() => !!t.description);
		return () => e() ? (() => {
			var e = W();
			return s(e, () => t.description), e;
		})() : void 0;
	})(), u), s(i, (() => {
		var e = c(() => !!t.aside);
		return () => e() ? (() => {
			var e = G();
			return s(e, () => t.aside), e;
		})() : void 0;
	})(), d), a(() => `plz-cardheader ${t.class ?? ""}`, (e, t) => {
		n(i, e, t);
	}), i;
}
// src/components/SelectField.tsx
var q = /* @__PURE__ */ f("<div><label class=plz-field__label></label><div class=plz-field__control><select></select></div><!><!>"), J = /* @__PURE__ */ f("<p class=plz-field__hint>"), Y = /* @__PURE__ */ f("<p class=plz-field__error>");
function X(e) {
	let t = g(), i = _(e, "label", "hint", "error", "variant", "id", "class", "aria-describedby", "aria-invalid", "children"), o = () => typeof e.id == "string" ? e.id : t, l = () => `${o()}-hint`, f = () => `${o()}-error`, p = () => [
		e["aria-describedby"],
		e.hint ? l() : "",
		e.error ? f() : ""
	].filter(Boolean).join(" ") || void 0;
	var m = q(), h = m.firstChild, v = h.nextSibling, y = v.firstChild, b = v.nextSibling, x = b.nextSibling;
	return s(h, () => e.label), d(y, [i, {
		get id() {
			return o();
		},
		class: "plz-field__input plz-field__select",
		get "aria-describedby"() {
			return p();
		},
		get "aria-invalid"() {
			return e.error ? "true" : e["aria-invalid"];
		}
	}], !0), s(y, () => e.children), s(v, r(j, {
		name: "chevron-down",
		size: 16,
		class: "plz-field__chevron"
	}), null), s(m, (() => {
		var t = c(() => !!e.hint);
		return () => t() ? (() => {
			var t = J();
			return s(t, () => e.hint), a(() => l(), (e) => {
				u(t, "id", e);
			}), t;
		})() : e.hint;
	})(), b), s(m, (() => {
		var t = c(() => !!e.error);
		return () => t() ? (() => {
			var t = Y();
			return s(t, () => e.error), a(() => f(), (e) => {
				u(t, "id", e);
			}), t;
		})() : e.error;
	})(), x), a(() => ({
		e: `plz-field plz-field--${e.variant ?? "field"} ${e.class ?? ""}`,
		t: o()
	}), ({ e, t }, r) => {
		n(m, e, r?.e), t !== r?.t && u(h, "for", t);
	}), m;
}
// src/components/NumberStepper.tsx
var ie = /* @__PURE__ */ f("<div><label class=plz-field__label></label><div class=plz-stepper><button type=button class=plz-stepper__button><span aria-hidden=true>−</span></button><input><button type=button class=plz-stepper__button><span aria-hidden=true>+</span></button></div><!><!>"), ae = /* @__PURE__ */ f("<p class=plz-field__hint>"), oe = /* @__PURE__ */ f("<p class=plz-field__error>");
function se(e) {
	let t = g(), r = _(e, "label", "decrementLabel", "incrementLabel", "value", "onValueChange", "min", "max", "step", "hint", "error", "id", "class", "aria-describedby", "aria-invalid", "onInput"), i = (t) => {
		let n = e.onInput;
		typeof n == "function" ? n(t) : Array.isArray(n) && n[0](n[1], t);
	}, o = () => typeof e.id == "string" ? e.id : t, l = () => `${o()}-hint`, f = () => `${o()}-error`, p = () => e.step ?? 1, m = () => [
		e["aria-describedby"],
		e.hint ? l() : "",
		e.error ? f() : ""
	].filter(Boolean).join(" ") || void 0, h = () => {
		let t = Number(e.value);
		return Number.isFinite(t) ? t : 0;
	}, v = (t) => Math.min(e.max ?? Infinity, Math.max(e.min ?? -Infinity, t)), y = (e) => {
		let [t, n] = String(e).split("e");
		return Math.max(0, (t.split(".")[1]?.length ?? 0) - Number(n ?? 0));
	}, b = (t) => e.onValueChange?.(String(Number(v(h() + t * p()).toFixed(Math.min(20, Math.max(y(p()), y(h())))))));
	var x = ie(), S = x.firstChild, C = S.nextSibling, w = C.firstChild, T = w.nextSibling, E = T.nextSibling, D = C.nextSibling, O = D.nextSibling;
	return s(S, () => e.label), w._$$click = () => b(-1), d(T, [r, {
		get id() {
			return o();
		},
		class: "plz-stepper__input",
		type: "number",
		get inputmode() {
			return Number.isInteger(p()) ? "numeric" : "decimal";
		},
		get min() {
			return e.min;
		},
		get max() {
			return e.max;
		},
		get step() {
			return p();
		},
		get value() {
			return e.value;
		},
		get "aria-describedby"() {
			return m();
		},
		get "aria-invalid"() {
			return e.error ? "true" : e["aria-invalid"];
		},
		onInput: (t) => {
			i(t), e.onValueChange?.(t.currentTarget.value);
		}
	}], !1), E._$$click = () => b(1), s(x, (() => {
		var t = c(() => !!e.hint);
		return () => t() ? (() => {
			var t = ae();
			return s(t, () => e.hint), a(() => l(), (e) => {
				u(t, "id", e);
			}), t;
		})() : e.hint;
	})(), D), s(x, (() => {
		var t = c(() => !!e.error);
		return () => t() ? (() => {
			var t = oe();
			return s(t, () => e.error), a(() => f(), (e) => {
				u(t, "id", e);
			}), t;
		})() : e.error;
	})(), O), a(() => ({
		e: `plz-field ${e.class ?? ""}`,
		t: o(),
		a: e.error ? "true" : void 0,
		o: e.decrementLabel,
		i: e.disabled || e.min !== void 0 && h() <= e.min,
		n: e.incrementLabel,
		s: e.disabled || e.max !== void 0 && h() >= e.max
	}), ({ e, t, a: r, o: i, i: a, n: o, s }, c) => {
		n(x, e, c?.e), t !== c?.t && u(S, "for", t), r !== c?.a && u(C, "data-invalid", r), i !== c?.o && u(w, "aria-label", i), a !== c?.i && u(w, "disabled", a), o !== c?.n && u(E, "aria-label", o), s !== c?.s && u(E, "disabled", s);
	}), x;
}
i(["click"]);
// src/components/SegmentedControl.tsx
var ce = /* @__PURE__ */ f("<div role=group>"), le = /* @__PURE__ */ f("<button type=button class=plz-segmented__option><!><!>"), ue = /* @__PURE__ */ f("<span class=plz-segmented__count>");
function de(e) {
	var t = ce();
	return s(t, r(p, {
		get each() {
			return e.options;
		},
		children: (t) => (() => {
			var n = le(), r = n.firstChild, i = r.nextSibling;
			return n._$$click = () => e.onChange(t.value), s(n, () => t.label, r), s(n, (() => {
				var e = c(() => t.count !== void 0);
				return () => e() ? (() => {
					var e = ue();
					return s(e, () => t.count), e;
				})() : void 0;
			})(), i), a(() => t.value === e.value ? "true" : "false", (e) => {
				u(n, "aria-pressed", e);
			}), n;
		})()
	})), a(() => ({
		e: `plz-segmented ${e.class ?? ""}`,
		t: e.label
	}), ({ e, t: r }, i) => {
		n(t, e, i?.e), r !== i?.t && u(t, "aria-label", r);
	}), t;
}
i(["click"]);
// src/components/List.tsx
var fe = /* @__PURE__ */ f("<ul>"), pe = /* @__PURE__ */ f("<span class=plz-row__leading>"), me = /* @__PURE__ */ f("<span class=plz-row__text><span class=plz-row__title></span><!><!>"), he = /* @__PURE__ */ f("<span class=plz-row__trailing>"), ge = /* @__PURE__ */ f("<li class=plz-list__item>"), Z = /* @__PURE__ */ f("<span class=plz-row__description>"), _e = /* @__PURE__ */ f("<span class=\"plz-row__trailing plz-row__end\"><!><!>"), ve = /* @__PURE__ */ f("<strong class=plz-row__value>"), ye = /* @__PURE__ */ f("<span class=plz-row__caption>");
function be(e) {
	let t = _(e, "class", "children");
	var n = fe();
	return d(n, [t, { get class() {
		return `plz-list ${e.class ?? ""}`;
	} }], !0), s(n, () => e.children), n;
}
function xe(t) {
	let n = () => t.href === void 0 ? t.onClick ? "button" : "div" : "a";
	var i = ge();
	return s(i, r(e, {
		get component() {
			return n();
		},
		get class() {
			return `plz-row ${n() === "div" ? "" : "plz-row--interactive"} ${t.class ?? ""}`;
		},
		get href() {
			return t.href;
		},
		get type() {
			return n() === "button" ? "button" : void 0;
		},
		get onClick() {
			return t.onClick;
		},
		get children() {
			return [
				r(m, {
					get when() {
						return t.leading;
					},
					get children() {
						var e = pe();
						return s(e, () => t.leading), e;
					}
				}),
				(() => {
					var e = me(), n = e.firstChild, r = n.nextSibling, i = r.nextSibling;
					return s(n, () => t.title), s(e, (() => {
						var e = c(() => !!t.description);
						return () => e() ? (() => {
							var e = Z();
							return s(e, () => t.description), e;
						})() : void 0;
					})(), r), s(e, (() => {
						var e = c(() => !!t.detail);
						return () => e() ? (() => {
							var e = Z();
							return s(e, () => t.detail), e;
						})() : void 0;
					})(), i), e;
				})(),
				r(m, {
					get when() {
						return t.trailing;
					},
					get fallback() {
						return r(m, {
							get when() {
								return t.value !== void 0 || t.caption;
							},
							get children() {
								var e = _e(), n = e.firstChild, r = n.nextSibling;
								return s(e, (() => {
									var e = c(() => t.value !== void 0);
									return () => e() ? (() => {
										var e = ve();
										return s(e, () => t.value), e;
									})() : void 0;
								})(), n), s(e, (() => {
									var e = c(() => !!t.caption);
									return () => e() ? (() => {
										var e = ye();
										return s(e, () => t.caption), e;
									})() : void 0;
								})(), r), e;
							}
						});
					},
					get children() {
						var e = he();
						return s(e, () => t.trailing), e;
					}
				})
			];
		}
	})), i;
}
// src/components/Badge.tsx
var Se = /* @__PURE__ */ f("<span>");
function Ce(e) {
	let t = _(e, "tone", "class", "children");
	var n = Se();
	return d(n, [t, { get class() {
		return `plz-badge plz-badge--${e.tone ?? "neutral"} ${e.class ?? ""}`;
	} }], !0), s(n, () => e.children), n;
}
// src/components/Avatar.tsx
var we = /* @__PURE__ */ f("<span>");
function Q(e) {
	let t = e.trim();
	if (!t) return "?";
	let n = (t.includes("@") ? t.split("@")[0] : t).split(/[\s._-]+/).filter(Boolean);
	return (n.length > 1 ? n[0][0] + n[1][0] : (n[0] ?? t).slice(0, 2)).toUpperCase();
}
function Te(e) {
	var t = we();
	return s(t, () => Q(e.name)), a(() => ({
		e: `plz-avatar plz-avatar--${e.size ?? "md"} ${e.class ?? ""}`,
		t: e.label ? void 0 : "true",
		a: e.label ? "img" : void 0,
		o: e.label
	}), ({ e, t: r, a: i, o: a }, o) => {
		n(t, e, o?.e), r !== o?.t && u(t, "aria-hidden", r), i !== o?.a && u(t, "role", i), a !== o?.o && u(t, "aria-label", a);
	}), t;
}
// src/components/Dialog.tsx
var Ee = /* @__PURE__ */ f("<dialog class=plz-dialog>"), De = /* @__PURE__ */ f("<div class=plz-dialog__panel><h2 class=plz-dialog__title></h2><!><div class=plz-dialog__actions><!><!>"), Oe = /* @__PURE__ */ f("<p class=plz-dialog__description>"), ke = /* @__PURE__ */ f("<div class=plz-dialog__body>");
function Ae(e) {
	let t = g(), n, i = null;
	h(() => e.open, (e) => {
		if (e) i = document.activeElement instanceof HTMLElement ? document.activeElement : null, typeof n.showModal == "function" ? n.open || n.showModal() : n.setAttribute("open", ""), n.querySelector("[data-plz-initial]")?.focus();
		else {
			typeof n.close == "function" && n.open ? n.close() : n.removeAttribute("open");
			let e = i;
			i = null, e?.isConnected && e.focus();
		}
	}), v(() => () => {
		n.open && typeof n.close == "function" && n.close();
	});
	var o = Ee();
	o._$$click = (t) => {
		t.target === n && !e.busy && e.onClose();
	}, o.addEventListener("cancel", (t) => {
		t.preventDefault(), e.busy || e.onClose();
	}), u(o, "aria-labelledby", `${t}-title`);
	var d = n;
	return typeof d == "function" || Array.isArray(d) ? l(() => d, o) : n = o, s(o, (() => {
		var n = c(() => !!e.open);
		return () => n() ? (() => {
			var n = De(), i = n.firstChild, a = i.nextSibling, o = a.nextSibling, l = o.firstChild, d = l.nextSibling;
			return u(i, "id", `${t}-title`), s(i, () => e.title), s(n, (() => {
				var n = c(() => !!e.description);
				return () => n() ? (() => {
					var n = Oe();
					return u(n, "id", `${t}-description`), s(n, () => e.description), n;
				})() : void 0;
			})(), a), s(n, (() => {
				var t = c(() => !!e.children);
				return () => t() ? (() => {
					var t = ke();
					return s(t, () => e.children), t;
				})() : void 0;
			})(), o), s(o, r(C, {
				type: "button",
				variant: "outline",
				"data-plz-initial": !0,
				get disabled() {
					return e.busy;
				},
				onClick: () => e.onClose(),
				get children() {
					return e.cancelLabel;
				}
			}), l), s(o, r(C, {
				type: "button",
				variant: "solid",
				get accent() {
					return e.tone === "destructive" ? "red" : void 0;
				},
				get disabled() {
					return e.busy;
				},
				onClick: () => e.onConfirm(),
				get children() {
					return e.confirmLabel;
				}
			}), d), n;
		})() : void 0;
	})()), a(() => e.description ? `${t}-description` : void 0, (e) => {
		u(o, "aria-describedby", e);
	}), o;
}
i(["click"]);
// src/components/Alert.tsx
var $ = /* @__PURE__ */ f("<div><div class=plz-alert__body>"), je = /* @__PURE__ */ f("<p class=plz-alert__title>");
function Me(e) {
	let t = () => e.tone ?? "info", n = _(e, "tone", "title", "class", "children", "role");
	var r = $(), i = r.firstChild;
	return d(r, [n, {
		get role() {
			return t() === "error" ? "alert" : "status";
		},
		get class() {
			return `plz-alert plz-alert--${t()} ${e.class ?? ""}`;
		}
	}], !0), s(r, (() => {
		var t = c(() => !!e.title);
		return () => t() ? (() => {
			var t = je();
			return s(t, () => e.title), t;
		})() : void 0;
	})(), i), s(i, () => e.children), r;
}
// src/components/EmptyState.tsx
var Ne = /* @__PURE__ */ f("<div><!><div class=plz-empty__message></div><!>"), Pe = /* @__PURE__ */ f("<span class=plz-iconbox>"), Fe = /* @__PURE__ */ f("<p class=plz-empty__title>"), Ie = /* @__PURE__ */ f("<div class=plz-empty__action>");
function Le(e) {
	var t = Ne(), i = t.firstChild, o = i.nextSibling, l = o.nextSibling;
	return s(t, r(m, {
		get when() {
			return e.icon;
		},
		children: (e) => (() => {
			var t = Pe();
			return s(t, r(j, {
				get name() {
					return e();
				},
				size: 20
			})), t;
		})()
	}), i), s(t, (() => {
		var t = c(() => !!e.title);
		return () => t() ? (() => {
			var t = Fe();
			return s(t, () => e.title), t;
		})() : void 0;
	})(), o), s(o, () => e.children), s(t, (() => {
		var t = c(() => !!e.action);
		return () => t() ? (() => {
			var t = Ie();
			return s(t, () => e.action), t;
		})() : void 0;
	})(), l), a(() => `plz-empty ${e.class ?? ""}`, (e, r) => {
		n(t, e, r);
	}), t;
}
export { Me as Alert, Te as Avatar, Ce as Badge, I as BottomNav, C as Button, te as Card, K as CardHeader, Ae as Dialog, Le as EmptyState, j as Icon, T as LinkButton, be as List, xe as ListRow, se as NumberStepper, V as PageHeader, de as SegmentedControl, X as SelectField, ee as TextField, x as Theme, N as TopBar, b as accents, re as iconNames, Q as initials };
