import { Dynamic as e, applyRef as t, claimElement as n, className as r, createComponent as i, delegateEvents as a, effect as o, getOwner as s, insert as c, memo as l, mergeProps as u, readShallow as d, ref as f, setAttribute as p, setStyleProperty as m, spread as h, template as g } from "@solidjs/web";
import { For as _, Show as v, createContext as y, createEffect as b, createSignal as x, createUniqueId as S, flush as C, omit as w, onSettled as T, useContext as E } from "solid-js";
// src/theme.tsx
var D = /* @__PURE__ */ g("<div>"), O = [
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
function k(e) {
	var t = D();
	return c(t, () => e.children), o(() => ({
		e: `plz-theme ${e.class ?? ""}`,
		t: e.accent ?? "green",
		a: e.mode ?? "dark",
		o: e.shape ?? "square"
	}), ({ e, t: n, a: i, o: a }, o) => {
		r(t, e, o?.e), n !== o?.t && p(t, "data-plz-accent", n), i !== o?.a && p(t, "data-plz-mode", i), a !== o?.o && p(t, "data-plz-shape", a);
	}), t;
}
// src/components/Button.tsx
var A = /* @__PURE__ */ g("<button>");
function j(e) {
	let t = e, n = w(e, "variant", "accent", "size", "class", "children");
	var r = A();
	return h(r, [n, {
		get class() {
			return `plz-button plz-button--${t.variant ?? "solid"} plz-button--${t.size ?? "md"} ${t.class ?? ""}`;
		},
		get "data-plz-accent"() {
			return t.accent;
		}
	}], !0), c(r, () => t.children), r;
}
// src/components/LinkButton.tsx
var M = /* @__PURE__ */ g("<a>");
function N(e) {
	let t = e, n = w(e, "variant", "accent", "size", "class", "children");
	var r = M();
	return h(r, [n, {
		get class() {
			return `plz-button plz-button--${t.variant ?? "solid"} plz-button--${t.size ?? "md"} ${t.class ?? ""}`;
		},
		get "data-plz-accent"() {
			return t.accent;
		}
	}], !0), c(r, () => t.children), r;
}
// src/components/TextField.tsx
var ee = /* @__PURE__ */ g("<div><label class=plz-field__label></label><input><!><!>"), te = /* @__PURE__ */ g("<p class=plz-field__hint>"), ne = /* @__PURE__ */ g("<p class=plz-field__error>");
function re(e) {
	let t = S(), n = e, i = w(e, "label", "hint", "error", "id", "class", "aria-describedby", "aria-invalid"), a = () => typeof n.id == "string" ? n.id : t, s = () => `${a()}-hint`, u = () => `${a()}-error`, d = () => [
		n["aria-describedby"],
		n.hint ? s() : "",
		n.error ? u() : ""
	].filter(Boolean).join(" ") || void 0;
	var f = ee(), m = f.firstChild, g = m.nextSibling, _ = g.nextSibling, v = _.nextSibling;
	return c(m, () => n.label), h(g, [i, {
		get id() {
			return a();
		},
		class: "plz-field__input",
		get "aria-describedby"() {
			return d();
		},
		get "aria-invalid"() {
			return n.error ? "true" : n["aria-invalid"];
		}
	}], !1), c(f, (() => {
		var e = l(() => !!n.hint);
		return () => e() ? (() => {
			var e = te();
			return c(e, () => n.hint), o(() => s(), (t) => {
				p(e, "id", t);
			}), e;
		})() : n.hint;
	})(), _), c(f, (() => {
		var e = l(() => !!n.error);
		return () => e() ? (() => {
			var e = ne();
			return c(e, () => n.error), o(() => u(), (t) => {
				p(e, "id", t);
			}), e;
		})() : n.error;
	})(), v), o(() => ({
		e: `plz-field ${n.class ?? ""}`,
		t: a()
	}), ({ e, t }, n) => {
		r(f, e, n?.e), t !== n?.t && p(m, "for", t);
	}), f;
}
// src/components/Card.tsx
var ie = /* @__PURE__ */ g("<section>");
function P(e) {
	let t = e, n = w(e, "surface", "padding", "class", "children");
	var r = ie();
	return h(r, [n, { get class() {
		return `plz-card plz-card--${t.surface ?? "base"} plz-card--${t.padding ?? "md"} ${t.class ?? ""}`;
	} }], !0), c(r, () => t.children), r;
}
// src/components/Icon.tsx
var F = /* @__PURE__ */ g("<svg viewBox=\"0 0 24 24\"><path>"), I = {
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
	lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
	"sign-out": "M9 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h4M16 17l5-5-5-5M21 12H9",
	info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 11v5M12 8h.01",
	alert: "M12 4 3 20h18zM12 10v4M12 17h.01",
	x: "M6 6l12 12M18 6 6 18",
	file: "M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7zM14 3v4h4M9 13h6M9 17h6",
	"pull-request": "M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4M6 8v8M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 16V9a3 3 0 0 0-3-3h-3M14 3l-2 3 2 3",
	settings: "M4 7h10M18 7h2M4 17h2M10 17h10M16 4v6M8 14v6"
}, L = Object.keys(I);
function R(e) {
	var t = F(), n = t.firstChild;
	return o(() => ({
		e: `plz-icon ${e.class ?? ""}`,
		t: e.size ?? 20,
		a: e.size ?? 20,
		o: e.label ? void 0 : "true",
		i: e.label ? "img" : void 0,
		n: e.label,
		s: I[e.name]
	}), ({ e, t: i, a, o, i: s, n: c, s: l }, u) => {
		r(t, e, u?.e), i !== u?.t && p(t, "width", i), a !== u?.a && p(t, "height", a), o !== u?.o && p(t, "aria-hidden", o), s !== u?.i && p(t, "role", s), c !== u?.n && p(t, "aria-label", c), l !== u?.s && p(n, "d", l);
	}), t;
}
// src/components/TopBar.tsx
var z = /* @__PURE__ */ g("<header><div class=plz-topbar__inner><div class=plz-topbar__start></div><div class=plz-topbar__end>");
function B(e) {
	let t = w(e, "start", "end", "class", "children");
	var n = z(), r = n.firstChild.firstChild, i = r.nextSibling;
	return h(n, [t, { get class() {
		return `plz-topbar ${e.class ?? ""}`;
	} }], !0), c(r, () => e.start), c(i, () => e.end), n;
}
// src/components/BottomNav.tsx
var V = /* @__PURE__ */ g("<nav><div class=plz-bottomnav__inner>"), H = /* @__PURE__ */ g("<a class=plz-bottomnav__item><span>");
function U(e) {
	var t = V(), a = t.firstChild;
	return c(a, i(_, {
		get each() {
			return e.items;
		},
		children: (e) => (() => {
			var t = H(), r = t.firstChild, a = s();
			return t._$$click = (t) => e.onClick?.(t), c(t, i(v, {
				get when() {
					return e.icon;
				},
				children: (e) => i(R, {
					get name() {
						return e();
					},
					size: 20
				})
			}), r), c(r, () => e.label), o(() => ({
				e: e.href,
				t: e.current ? "page" : void 0
			}), ({ e, t: r }, i) => {
				e !== i?.e && p(t, "href", e), r !== i?.t && p(t, "aria-current", r), n(t, a);
			}), t;
		})()
	})), o(() => ({
		e: `plz-bottomnav ${e.class ?? ""}`,
		t: e.label
	}), ({ e, t: n }, i) => {
		r(t, e, i?.e), n !== i?.t && p(t, "aria-label", n);
	}), t;
}
a(["click"]);
// src/components/PageHeader.tsx
var W = /* @__PURE__ */ g("<header><div class=plz-pageheader__row><div class=plz-pageheader__text><h1 class=plz-pageheader__title></h1><!>"), G = /* @__PURE__ */ g("<p class=plz-eyebrow><span class=plz-eyebrow__dot aria-hidden=true>"), K = /* @__PURE__ */ g("<p class=plz-pageheader__description>"), q = /* @__PURE__ */ g("<div class=plz-pageheader__actions>");
function J(e) {
	var t = W(), n = t.firstChild, i = n.firstChild, a = i.firstChild, s = a.nextSibling;
	return c(t, () => e.back, n), c(i, (() => {
		var t = l(() => !!e.eyebrow);
		return () => t() ? (() => {
			var t = G();
			return c(t, () => e.eyebrow, null), t;
		})() : void 0;
	})(), a), c(a, () => e.title), c(i, (() => {
		var t = l(() => !!e.description);
		return () => t() ? (() => {
			var t = K();
			return c(t, () => e.description), t;
		})() : void 0;
	})(), s), c(n, (() => {
		var t = l(() => !!e.actions);
		return () => t() ? (() => {
			var t = q();
			return c(t, () => e.actions), t;
		})() : void 0;
	})(), null), o(() => `plz-pageheader ${e.class ?? ""}`, (e, n) => {
		r(t, e, n);
	}), t;
}
// src/components/CardHeader.tsx
var Y = /* @__PURE__ */ g("<div><div class=plz-cardheader__text><!><!></div><!>"), ae = /* @__PURE__ */ g("<span class=plz-iconbox>"), oe = /* @__PURE__ */ g("<p class=plz-cardheader__description>"), se = /* @__PURE__ */ g("<div class=plz-cardheader__aside>");
function ce(t) {
	var n = Y(), a = n.firstChild, s = a.firstChild, u = s.nextSibling, d = a.nextSibling;
	return c(n, i(v, {
		get when() {
			return t.icon;
		},
		children: (e) => (() => {
			var t = ae();
			return c(t, i(R, {
				get name() {
					return e();
				},
				size: 20
			})), t;
		})()
	}), a), c(a, i(e, {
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
	}), s), c(a, (() => {
		var e = l(() => !!t.description);
		return () => e() ? (() => {
			var e = oe();
			return c(e, () => t.description), e;
		})() : void 0;
	})(), u), c(n, (() => {
		var e = l(() => !!t.aside);
		return () => e() ? (() => {
			var e = se();
			return c(e, () => t.aside), e;
		})() : void 0;
	})(), d), o(() => `plz-cardheader ${t.class ?? ""}`, (e, t) => {
		r(n, e, t);
	}), n;
}
// src/components/SelectField.tsx
var le = /* @__PURE__ */ g("<div><label class=plz-field__label></label><div class=plz-field__control><select></select></div><!><!>"), ue = /* @__PURE__ */ g("<p class=plz-field__hint>"), de = /* @__PURE__ */ g("<p class=plz-field__error>");
function fe(e) {
	let t = S(), n = w(e, "label", "hint", "error", "variant", "id", "class", "aria-describedby", "aria-invalid", "children"), a = () => typeof e.id == "string" ? e.id : t, s = () => `${a()}-hint`, u = () => `${a()}-error`, d = () => [
		e["aria-describedby"],
		e.hint ? s() : "",
		e.error ? u() : ""
	].filter(Boolean).join(" ") || void 0;
	var f = le(), m = f.firstChild, g = m.nextSibling, _ = g.firstChild, v = g.nextSibling, y = v.nextSibling;
	return c(m, () => e.label), h(_, [n, {
		get id() {
			return a();
		},
		class: "plz-field__input plz-field__select",
		get "aria-describedby"() {
			return d();
		},
		get "aria-invalid"() {
			return e.error ? "true" : e["aria-invalid"];
		}
	}], !0), c(_, () => e.children), c(g, i(R, {
		name: "chevron-down",
		size: 16,
		class: "plz-field__chevron"
	}), null), c(f, (() => {
		var t = l(() => !!e.hint);
		return () => t() ? (() => {
			var t = ue();
			return c(t, () => e.hint), o(() => s(), (e) => {
				p(t, "id", e);
			}), t;
		})() : e.hint;
	})(), v), c(f, (() => {
		var t = l(() => !!e.error);
		return () => t() ? (() => {
			var t = de();
			return c(t, () => e.error), o(() => u(), (e) => {
				p(t, "id", e);
			}), t;
		})() : e.error;
	})(), y), o(() => ({
		e: `plz-field plz-field--${e.variant ?? "field"} ${e.class ?? ""}`,
		t: a()
	}), ({ e, t }, n) => {
		r(f, e, n?.e), t !== n?.t && p(m, "for", t);
	}), f;
}
// src/components/NumberStepper.tsx
var pe = /* @__PURE__ */ g("<div><label class=plz-field__label></label><div class=plz-stepper><button type=button class=plz-stepper__button><span aria-hidden=true>−</span></button><input><button type=button class=plz-stepper__button><span aria-hidden=true>+</span></button></div><!><!>"), me = /* @__PURE__ */ g("<p class=plz-field__hint>"), he = /* @__PURE__ */ g("<p class=plz-field__error>");
function ge(e) {
	let t = S(), n = w(e, "label", "decrementLabel", "incrementLabel", "value", "onValueChange", "min", "max", "step", "hint", "error", "id", "class", "aria-describedby", "aria-invalid", "onInput"), i = (t) => {
		let n = e.onInput;
		typeof n == "function" ? n(t) : Array.isArray(n) && n[0](n[1], t);
	}, a = () => typeof e.id == "string" ? e.id : t, s = () => `${a()}-hint`, u = () => `${a()}-error`, d = () => e.step ?? 1, f = () => [
		e["aria-describedby"],
		e.hint ? s() : "",
		e.error ? u() : ""
	].filter(Boolean).join(" ") || void 0, m = () => {
		let t = Number(e.value);
		return Number.isFinite(t) ? t : 0;
	}, g = (t) => Math.min(e.max ?? Infinity, Math.max(e.min ?? -Infinity, t)), _ = (e) => {
		let [t, n] = String(e).split("e");
		return Math.max(0, (t.split(".")[1]?.length ?? 0) - Number(n ?? 0));
	}, v = (t) => e.onValueChange?.(String(Number(g(m() + t * d()).toFixed(Math.min(20, Math.max(_(d()), _(m())))))));
	var y = pe(), b = y.firstChild, x = b.nextSibling, C = x.firstChild, T = C.nextSibling, E = T.nextSibling, D = x.nextSibling, O = D.nextSibling;
	return c(b, () => e.label), C._$$click = () => v(-1), h(T, [n, {
		get id() {
			return a();
		},
		class: "plz-stepper__input",
		type: "number",
		get inputmode() {
			return Number.isInteger(d()) ? "numeric" : "decimal";
		},
		get min() {
			return e.min;
		},
		get max() {
			return e.max;
		},
		get step() {
			return d();
		},
		get value() {
			return e.value;
		},
		get "aria-describedby"() {
			return f();
		},
		get "aria-invalid"() {
			return e.error ? "true" : e["aria-invalid"];
		},
		onInput: (t) => {
			i(t), e.onValueChange?.(t.currentTarget.value);
		}
	}], !1), E._$$click = () => v(1), c(y, (() => {
		var t = l(() => !!e.hint);
		return () => t() ? (() => {
			var t = me();
			return c(t, () => e.hint), o(() => s(), (e) => {
				p(t, "id", e);
			}), t;
		})() : e.hint;
	})(), D), c(y, (() => {
		var t = l(() => !!e.error);
		return () => t() ? (() => {
			var t = he();
			return c(t, () => e.error), o(() => u(), (e) => {
				p(t, "id", e);
			}), t;
		})() : e.error;
	})(), O), o(() => ({
		e: `plz-field ${e.class ?? ""}`,
		t: a(),
		a: e.error ? "true" : void 0,
		o: e.decrementLabel,
		i: e.disabled || e.min !== void 0 && m() <= e.min,
		n: e.incrementLabel,
		s: e.disabled || e.max !== void 0 && m() >= e.max
	}), ({ e, t, a: n, o: i, i: a, n: o, s }, c) => {
		r(y, e, c?.e), t !== c?.t && p(b, "for", t), n !== c?.a && p(x, "data-invalid", n), i !== c?.o && p(C, "aria-label", i), a !== c?.i && p(C, "disabled", a), o !== c?.n && p(E, "aria-label", o), s !== c?.s && p(E, "disabled", s);
	}), y;
}
a(["click"]);
// src/components/SegmentedControl.tsx
var _e = /* @__PURE__ */ g("<div role=group>"), ve = /* @__PURE__ */ g("<button type=button class=plz-segmented__option><!><!>"), ye = /* @__PURE__ */ g("<span class=plz-segmented__count>");
function be(e) {
	var t = _e();
	return c(t, i(_, {
		get each() {
			return e.options;
		},
		children: (t) => (() => {
			var n = ve(), r = n.firstChild, i = r.nextSibling;
			return n._$$click = () => e.onChange(t.value), c(n, () => t.label, r), c(n, (() => {
				var e = l(() => t.count !== void 0);
				return () => e() ? (() => {
					var e = ye();
					return c(e, () => t.count), e;
				})() : void 0;
			})(), i), o(() => t.value === e.value ? "true" : "false", (e) => {
				p(n, "aria-pressed", e);
			}), n;
		})()
	})), o(() => ({
		e: `plz-segmented ${e.class ?? ""}`,
		t: e.label
	}), ({ e, t: n }, i) => {
		r(t, e, i?.e), n !== i?.t && p(t, "aria-label", n);
	}), t;
}
a(["click"]);
// src/components/List.tsx
var xe = /* @__PURE__ */ g("<ul>"), Se = /* @__PURE__ */ g("<span class=plz-row__leading>"), Ce = /* @__PURE__ */ g("<span class=plz-row__text><span class=plz-row__title></span><!><!>"), we = /* @__PURE__ */ g("<span class=plz-row__trailing>"), Te = /* @__PURE__ */ g("<li class=plz-list__item>"), X = /* @__PURE__ */ g("<span class=plz-row__description>"), Ee = /* @__PURE__ */ g("<span class=\"plz-row__trailing plz-row__end\"><!><!>"), De = /* @__PURE__ */ g("<strong class=plz-row__value>"), Oe = /* @__PURE__ */ g("<span class=plz-row__caption>");
function ke(e) {
	let t = w(e, "class", "children");
	var n = xe();
	return h(n, [t, { get class() {
		return `plz-list ${e.class ?? ""}`;
	} }], !0), c(n, () => e.children), n;
}
function Ae(t) {
	let n = () => t.href === void 0 ? t.onClick ? "button" : "div" : "a";
	var r = Te();
	return c(r, i(e, {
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
				i(v, {
					get when() {
						return t.leading;
					},
					get children() {
						var e = Se();
						return c(e, () => t.leading), e;
					}
				}),
				(() => {
					var e = Ce(), n = e.firstChild, r = n.nextSibling, i = r.nextSibling;
					return c(n, () => t.title), c(e, (() => {
						var e = l(() => !!t.description);
						return () => e() ? (() => {
							var e = X();
							return c(e, () => t.description), e;
						})() : void 0;
					})(), r), c(e, (() => {
						var e = l(() => !!t.detail);
						return () => e() ? (() => {
							var e = X();
							return c(e, () => t.detail), e;
						})() : void 0;
					})(), i), e;
				})(),
				i(v, {
					get when() {
						return t.trailing;
					},
					get fallback() {
						return i(v, {
							get when() {
								return t.value !== void 0 || t.caption;
							},
							get children() {
								var e = Ee(), n = e.firstChild, r = n.nextSibling;
								return c(e, (() => {
									var e = l(() => t.value !== void 0);
									return () => e() ? (() => {
										var e = De();
										return c(e, () => t.value), e;
									})() : void 0;
								})(), n), c(e, (() => {
									var e = l(() => !!t.caption);
									return () => e() ? (() => {
										var e = Oe();
										return c(e, () => t.caption), e;
									})() : void 0;
								})(), r), e;
							}
						});
					},
					get children() {
						var e = we();
						return c(e, () => t.trailing), e;
					}
				})
			];
		}
	})), r;
}
// src/components/Badge.tsx
var je = /* @__PURE__ */ g("<span>");
function Me(e) {
	let t = w(e, "tone", "class", "children");
	var n = je();
	return h(n, [t, { get class() {
		return `plz-badge plz-badge--${e.tone ?? "neutral"} ${e.class ?? ""}`;
	} }], !0), c(n, () => e.children), n;
}
// src/components/Avatar.tsx
var Ne = /* @__PURE__ */ g("<span>");
function Z(e) {
	let t = e.trim();
	if (!t) return "?";
	let n = (t.includes("@") ? t.split("@")[0] : t).split(/[\s._-]+/).filter(Boolean);
	return (n.length > 1 ? n[0][0] + n[1][0] : (n[0] ?? t).slice(0, 2)).toUpperCase();
}
function Pe(e) {
	var t = Ne();
	return c(t, () => Z(e.name)), o(() => ({
		e: `plz-avatar plz-avatar--${e.size ?? "md"} ${e.class ?? ""}`,
		t: e.label ? void 0 : "true",
		a: e.label ? "img" : void 0,
		o: e.label
	}), ({ e, t: n, a: i, o: a }, o) => {
		r(t, e, o?.e), n !== o?.t && p(t, "aria-hidden", n), i !== o?.a && p(t, "role", i), a !== o?.o && p(t, "aria-label", a);
	}), t;
}
// src/components/Dialog.tsx
var Fe = /* @__PURE__ */ g("<dialog class=plz-dialog>"), Ie = /* @__PURE__ */ g("<div class=plz-dialog__panel><div class=plz-dialog__head><h2 class=plz-dialog__title></h2></div><!><div class=plz-dialog__actions><!><!>"), Le = /* @__PURE__ */ g("<button type=button class=plz-dialog__close>"), Re = /* @__PURE__ */ g("<p class=plz-dialog__description>"), ze = /* @__PURE__ */ g("<div class=plz-dialog__body>");
function Be(e) {
	let t = S(), n, r = null;
	b(() => e.open, (e) => {
		if (e) r = document.activeElement instanceof HTMLElement ? document.activeElement : null, typeof n.showModal == "function" ? n.open || n.showModal() : n.setAttribute("open", ""), n.querySelector("[data-plz-initial]")?.focus();
		else {
			typeof n.close == "function" && n.open ? n.close() : n.removeAttribute("open");
			let e = r;
			r = null, e?.isConnected && e.focus();
		}
	}), T(() => () => {
		n.open && typeof n.close == "function" && n.close();
	});
	var a = Fe();
	a._$$click = (t) => {
		t.target === n && !e.busy && e.onClose();
	}, a.addEventListener("cancel", (t) => {
		t.preventDefault(), e.busy || e.onClose();
	}), p(a, "aria-labelledby", `${t}-title`);
	var s = n;
	return typeof s == "function" || Array.isArray(s) ? f(() => s, a) : n = a, c(a, (() => {
		var n = l(() => !!e.open);
		return () => n() ? (() => {
			var n = Ie(), r = n.firstChild, a = r.firstChild, s = r.nextSibling, u = s.nextSibling, d = u.firstChild, f = d.nextSibling;
			return p(a, "id", `${t}-title`), c(a, () => e.title), c(r, i(v, {
				get when() {
					return e.closeLabel;
				},
				children: (t) => (() => {
					var n = Le();
					return n._$$click = () => e.onClose(), c(n, i(R, {
						name: "x",
						size: 18
					})), o(() => ({
						e: t(),
						t: e.busy
					}), ({ e, t }, r) => {
						e !== r?.e && p(n, "aria-label", e), t !== r?.t && p(n, "disabled", t);
					}), n;
				})()
			}), null), c(n, (() => {
				var n = l(() => !!e.description);
				return () => n() ? (() => {
					var n = Re();
					return p(n, "id", `${t}-description`), c(n, () => e.description), n;
				})() : void 0;
			})(), s), c(n, (() => {
				var t = l(() => !!e.children);
				return () => t() ? (() => {
					var t = ze();
					return c(t, () => e.children), t;
				})() : void 0;
			})(), u), c(u, i(v, {
				get when() {
					return e.cancelLabel;
				},
				children: (t) => i(j, {
					type: "button",
					variant: "outline",
					"data-plz-initial": !0,
					get disabled() {
						return e.busy;
					},
					onClick: () => e.onClose(),
					get children() {
						return t();
					}
				})
			}), d), c(u, i(j, {
				type: "button",
				variant: "solid",
				get "data-plz-initial"() {
					return e.cancelLabel ? void 0 : "";
				},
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
			}), f), n;
		})() : void 0;
	})()), o(() => ({
		e: e.variant ?? "centered",
		t: e.description ? `${t}-description` : void 0
	}), ({ e, t }, n) => {
		e !== n?.e && p(a, "data-plz-variant", e), t !== n?.t && p(a, "aria-describedby", t);
	}), a;
}
a(["click"]);
// src/components/Alert.tsx
var Ve = /* @__PURE__ */ g("<div><div class=plz-alert__content><div class=plz-alert__body></div></div><!>"), He = /* @__PURE__ */ g("<span class=plz-alert__icon>"), Ue = /* @__PURE__ */ g("<p class=plz-alert__title>"), We = /* @__PURE__ */ g("<div class=plz-alert__action>"), Ge = {
	info: "info",
	success: "check",
	warning: "alert",
	error: "alert"
};
function Ke(e) {
	let t = () => e.tone ?? "info", n = w(e, "tone", "title", "icon", "action", "class", "children", "role"), r = () => typeof e.icon == "string" && e.icon in I ? e.icon : e.icon ? Ge[t()] : void 0;
	var a = Ve(), o = a.firstChild, s = o.firstChild, u = o.nextSibling;
	return h(a, [n, {
		get role() {
			return e.role ?? (t() === "error" ? "alert" : "status");
		},
		get class() {
			return `plz-alert plz-alert--${t()} ${e.class ?? ""}`;
		}
	}], !0), c(a, i(v, {
		get when() {
			return r();
		},
		children: (e) => (() => {
			var t = He();
			return c(t, i(R, {
				get name() {
					return e();
				},
				size: 18
			})), t;
		})()
	}), o), c(o, (() => {
		var t = l(() => !!e.title);
		return () => t() ? (() => {
			var t = Ue();
			return c(t, () => e.title), t;
		})() : void 0;
	})(), s), c(s, () => e.children), c(a, (() => {
		var t = l(() => !!e.action);
		return () => t() ? (() => {
			var t = We();
			return c(t, () => e.action), t;
		})() : void 0;
	})(), u), a;
}
// src/components/EmptyState.tsx
var qe = /* @__PURE__ */ g("<div><!><div class=plz-empty__message></div><!>"), Je = /* @__PURE__ */ g("<span class=plz-iconbox>"), Ye = /* @__PURE__ */ g("<p class=plz-empty__title>"), Xe = /* @__PURE__ */ g("<div class=plz-empty__action>");
function Ze(e) {
	var t = qe(), n = t.firstChild, a = n.nextSibling, s = a.nextSibling;
	return c(t, i(v, {
		get when() {
			return e.icon;
		},
		children: (e) => (() => {
			var t = Je();
			return c(t, i(R, {
				get name() {
					return e();
				},
				size: 20
			})), t;
		})()
	}), n), c(t, (() => {
		var t = l(() => !!e.title);
		return () => t() ? (() => {
			var t = Ye();
			return c(t, () => e.title), t;
		})() : void 0;
	})(), a), c(a, () => e.children), c(t, (() => {
		var t = l(() => !!e.action);
		return () => t() ? (() => {
			var t = Xe();
			return c(t, () => e.action), t;
		})() : void 0;
	})(), s), o(() => `plz-empty ${e.class ?? ""}`, (e, n) => {
		r(t, e, n);
	}), t;
}
// src/components/Menu.tsx
var Qe = /* @__PURE__ */ g("<span>"), $e = /* @__PURE__ */ g("<div><div role=menu>"), et = /* @__PURE__ */ g("<span class=plz-menu__item-text>"), tt = /* @__PURE__ */ g("<div role=separator class=plz-menu__separator>"), nt = /* @__PURE__ */ g("<div role=group class=plz-menu__group><div role=presentation class=plz-menu__group-label>"), Q = y(), rt = "[role=\"menuitem\"]:not(:disabled), [role=\"menuitemradio\"]:not(:disabled)";
function it(e) {
	let n = S(), [a, s] = x(!1), l, u, m, h = () => Array.from(m.querySelectorAll(rt)), g = (e) => {
		let t = h();
		t[(e + t.length) % t.length]?.focus();
	}, _ = (t) => {
		t !== a() && (s(t), e.onOpenChange?.(t));
	}, y = () => {
		m.style.removeProperty("--plz-menu-shift");
		let e = m.getBoundingClientRect(), t = e.left < 8 ? 8 - e.left : e.right > window.innerWidth - 8 ? window.innerWidth - 8 - e.right : 0;
		t && m.style.setProperty("--plz-menu-shift", `${t}px`);
	}, w = (e) => {
		_(!0), C(), y(), g(e === "first" ? 0 : -1);
	}, T = (e) => {
		_(!1), e && u.focus();
	};
	b(() => a(), (e) => {
		if (!e) return;
		let t = (e) => {
			l.contains(e.target) || T(!1);
		};
		return document.addEventListener("pointerdown", t), () => document.removeEventListener("pointerdown", t);
	});
	let E = (e) => {
		let t = e.target, n = m.contains(t);
		if (e.key === "Escape" && a()) {
			e.preventDefault(), T(!0);
			return;
		}
		if (e.key === "Tab" && a()) {
			T(n);
			return;
		}
		if (!n) {
			(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), w(e.key === "ArrowDown" ? "first" : "last"));
			return;
		}
		let r = h().indexOf(t), i = {
			ArrowDown: r + 1,
			ArrowUp: r < 0 ? -1 : r - 1,
			Home: 0,
			End: -1
		};
		e.key in i && (e.preventDefault(), g(i[e.key]));
	};
	var D = $e(), O = D.firstChild;
	D._$$focusout = (e) => {
		let t = e.relatedTarget;
		a() && t && !l.contains(t) && T(!1);
	}, D._$$keydown = E;
	var k = l;
	typeof k == "function" || Array.isArray(k) ? f(() => k, D) : l = D, c(D, i(j, {
		ref(e) {
			var n = u;
			typeof n == "function" || Array.isArray(n) ? t(n, e) : u = e;
		},
		type: "button",
		id: `${n}-trigger`,
		get variant() {
			return e.variant ?? "ghost";
		},
		get accent() {
			return e.accent;
		},
		get size() {
			return e.size;
		},
		class: "plz-menu__trigger",
		"aria-haspopup": "menu",
		get "aria-expanded"() {
			return a() ? "true" : "false";
		},
		"aria-controls": `${n}-panel`,
		onClick: () => {
			a() ? T(!1) : w("first");
		},
		get children() {
			return [
				i(v, {
					get when() {
						return e.icon;
					},
					children: (e) => i(R, { get name() {
						return e();
					} })
				}),
				(() => {
					var t = Qe();
					return c(t, () => e.label), o(() => d(e.collapseLabel ? "plz-menu__label plz-menu__label--collapse" : "plz-menu__label"), (e, n) => {
						r(t, e, n);
					}), t;
				})(),
				i(R, {
					name: "chevron-down",
					size: 16
				})
			];
		}
	}), O), p(O, "id", `${n}-panel`), p(O, "aria-labelledby", `${n}-trigger`);
	var A = m;
	return typeof A == "function" || Array.isArray(A) ? f(() => A, O) : m = O, c(O, i(Q, {
		value: { close: () => T(!0) },
		get children() {
			return e.children;
		}
	})), o(() => ({
		e: `plz-menu ${e.class ?? ""}`,
		t: !a(),
		a: `plz-menu__panel plz-menu__panel--${e.align ?? "end"}`
	}), ({ e, t, a: n }, i) => {
		r(D, e, i?.e), t !== i?.t && p(O, "hidden", t), r(O, n, i?.a);
	}), D;
}
function at(t) {
	let n = E(Q), r = w(t, "icon", "tone", "href", "onSelect", "keepOpen", "checked", "class", "children", "onClick");
	return i(e, u({ get component() {
		return t.href === void 0 ? "button" : "a";
	} }, r, {
		get href() {
			return t.href;
		},
		get type() {
			return t.href === void 0 ? "button" : void 0;
		},
		get role() {
			return t.checked === void 0 ? "menuitem" : "menuitemradio";
		},
		get "aria-checked"() {
			return l(() => t.checked === void 0)() ? void 0 : t.checked ? "true" : "false";
		},
		tabindex: "-1",
		get class() {
			return `plz-menu__item plz-menu__item--${t.tone ?? "default"} ${t.class ?? ""}`;
		},
		onClick: (e) => {
			t.onClick?.(e), t.onSelect?.(), t.keepOpen || n.close();
		},
		get children() {
			return [
				i(v, {
					get when() {
						return t.icon;
					},
					children: (e) => i(R, { get name() {
						return e();
					} })
				}),
				(() => {
					var e = et();
					return c(e, () => t.children), e;
				})(),
				i(v, {
					get when() {
						return t.checked;
					},
					get children() {
						return i(R, {
							name: "check",
							size: 18,
							class: "plz-menu__check"
						});
					}
				})
			];
		}
	}));
}
function ot() {
	return tt();
}
function st(e) {
	let t = S();
	var n = nt(), r = n.firstChild;
	return p(n, "aria-labelledby", t), p(r, "id", t), c(r, () => e.label), c(n, () => e.children, null), n;
}
a(["keydown", "focusout"]);
// src/components/Toggle.tsx
var ct = /* @__PURE__ */ g("<button><span class=plz-toggle__track aria-hidden=true><span class=plz-toggle__thumb>"), lt = /* @__PURE__ */ g("<span class=plz-toggle__text aria-hidden=true>");
function ut(e) {
	let t = w(e, "label", "checked", "onChange", "stateLabel", "class", "type");
	var n = ct();
	return h(n, [t, {
		type: "button",
		role: "switch",
		get "aria-checked"() {
			return e.checked ? "true" : "false";
		},
		get "aria-label"() {
			return e.label;
		},
		get class() {
			return `plz-toggle ${e.class ?? ""}`;
		},
		onClick: () => e.onChange(!e.checked)
	}], !0), c(n, (() => {
		var t = l(() => !!e.stateLabel);
		return () => t() ? (() => {
			var t = lt();
			return c(t, () => e.stateLabel), t;
		})() : void 0;
	})(), null), n;
}
// src/components/Chip.tsx
var dt = /* @__PURE__ */ g("<span>"), ft = /* @__PURE__ */ g("<button><!><!>");
function $(e) {
	let t = w(e, "mono", "selected", "onSelectedChange", "disabled", "class", "children"), n = () => `plz-chip ${e.mono ? "plz-chip--mono" : ""} ${e.class ?? ""}`;
	return i(v, {
		get when() {
			return e.onSelectedChange;
		},
		get fallback() {
			var r = dt();
			return h(r, [t, { get class() {
				return n();
			} }], !0), c(r, () => e.children), r;
		},
		children: (r) => (() => {
			var a = ft(), o = a.firstChild, s = o.nextSibling;
			return h(a, [t, {
				type: "button",
				get class() {
					return `${n()} plz-chip--button`;
				},
				get "aria-pressed"() {
					return e.selected ? "true" : "false";
				},
				get disabled() {
					return e.disabled;
				},
				onClick: () => r()(!e.selected)
			}], !0), c(a, (() => {
				var t = l(() => !!e.selected);
				return () => t() ? i(R, {
					name: "check",
					size: 14
				}) : void 0;
			})(), o), c(a, () => e.children, s), a;
		})()
	});
}
// src/components/Kbd.tsx
var pt = /* @__PURE__ */ g("<kbd>");
function mt(e) {
	let t = w(e, "class", "children");
	var n = pt();
	return h(n, [t, { get class() {
		return `plz-kbd ${e.class ?? ""}`;
	} }], !0), c(n, () => e.children), n;
}
// src/components/Meter.tsx
var ht = /* @__PURE__ */ g("<div><div class=plz-meter__fill>");
function gt(e) {
	let t = w(e, "label", "value", "min", "max", "valueText", "tone", "class", "style"), n = () => e.min ?? 0, r = () => e.max ?? 100, i = () => Math.min(r(), Math.max(n(), e.value)), a = () => r() > n() ? (i() - n()) / (r() - n()) * 100 : 0;
	var s = ht(), c = s.firstChild;
	return h(s, [t, {
		role: "meter",
		get "aria-label"() {
			return e.label;
		},
		get "aria-valuemin"() {
			return n();
		},
		get "aria-valuemax"() {
			return r();
		},
		get "aria-valuenow"() {
			return i();
		},
		get "aria-valuetext"() {
			return e.valueText;
		},
		get class() {
			return `plz-meter plz-meter--${e.tone ?? "success"} ${e.class ?? ""}`;
		}
	}], !0), o(() => `${a()}%`, (e) => {
		m(c, "width", e);
	}), s;
}
// src/components/Steps.tsx
var _t = /* @__PURE__ */ g("<ol>"), vt = /* @__PURE__ */ g("<li class=plz-step><span class=plz-step__bar aria-hidden=true></span><span class=plz-step__label><!><!><!><!>"), yt = /* @__PURE__ */ g("<span class=plz-step__run>"), bt = /* @__PURE__ */ g("<span class=plz-sr>");
function xt(e) {
	var t = _t();
	return c(t, i(_, {
		get each() {
			return e.steps;
		},
		children: (e) => (() => {
			var t = vt(), n = t.firstChild, r = n.nextSibling, a = r.firstChild, s = a.nextSibling, u = s.nextSibling, d = u.nextSibling;
			return c(n, (() => {
				var t = l(() => e.state === "running");
				return () => t() ? yt() : void 0;
			})()), c(r, (() => {
				var t = l(() => e.state === "done");
				return () => t() ? i(R, {
					name: "check",
					size: 14
				}) : void 0;
			})(), a), c(r, (() => {
				var t = l(() => e.state === "failed");
				return () => t() ? i(R, {
					name: "x",
					size: 14
				}) : void 0;
			})(), s), c(r, () => e.label, u), c(r, (() => {
				var t = l(() => !!e.stateLabel);
				return () => t() ? (() => {
					var t = bt();
					return c(t, () => e.stateLabel), t;
				})() : void 0;
			})(), d), o(() => ({
				e: e.state,
				t: e.state === "current" || e.state === "running" ? "step" : void 0
			}), ({ e, t: n }, r) => {
				e !== r?.e && p(t, "data-state", e), n !== r?.t && p(t, "aria-current", n);
			}), t;
		})()
	})), o(() => ({
		e: `plz-steps ${e.class ?? ""}`,
		t: e.label
	}), ({ e, t: n }, i) => {
		r(t, e, i?.e), n !== i?.t && p(t, "aria-label", n);
	}), t;
}
// src/components/SearchField.tsx
var St = /* @__PURE__ */ g("<div><input><!>"), Ct = /* @__PURE__ */ g("<button type=button class=plz-search__clear>");
function wt(e) {
	let t, n = w(e, "label", "value", "onValueChange", "clearLabel", "class", "onKeyDown"), a = () => {
		e.onValueChange(""), t.focus();
	};
	var s = St(), u = s.firstChild, d = u.nextSibling;
	c(s, i(R, {
		name: "search",
		size: 18,
		class: "plz-search__icon"
	}), u), h(u, [n, {
		type: "search",
		class: "plz-field__input plz-search__input",
		get "aria-label"() {
			return e.label;
		},
		get value() {
			return e.value;
		},
		onInput: (t) => e.onValueChange(t.currentTarget.value),
		onKeyDown: (t) => {
			typeof e.onKeyDown == "function" && e.onKeyDown(t), t.key === "Escape" && e.value && !t.defaultPrevented && (t.preventDefault(), a());
		}
	}], !1);
	var m = t;
	return typeof m == "function" || Array.isArray(m) ? f(() => m, u) : t = u, c(s, (() => {
		var t = l(() => !!e.value);
		return () => t() ? (() => {
			var t = Ct();
			return t._$$click = a, c(t, i(R, {
				name: "x",
				size: 16
			})), o(() => e.clearLabel, (e) => {
				p(t, "aria-label", e);
			}), t;
		})() : void 0;
	})(), d), o(() => `plz-search ${e.class ?? ""}`, (e, t) => {
		r(s, e, t);
	}), s;
}
a(["click"]);
export { Ke as Alert, Pe as Avatar, Me as Badge, U as BottomNav, j as Button, P as Card, ce as CardHeader, $ as Chip, Be as Dialog, Ze as EmptyState, R as Icon, mt as Kbd, N as LinkButton, ke as List, Ae as ListRow, it as Menu, st as MenuGroup, at as MenuItem, ot as MenuSeparator, gt as Meter, ge as NumberStepper, J as PageHeader, wt as SearchField, be as SegmentedControl, fe as SelectField, xt as Steps, re as TextField, k as Theme, ut as Toggle, B as TopBar, O as accents, L as iconNames, Z as initials };
