import { Dynamic as e, applyRef as t, claimElement as n, className as r, createComponent as i, delegateEvents as a, effect as o, getOwner as s, insert as c, memo as l, mergeProps as u, readShallow as d, ref as f, setAttribute as p, spread as m, template as h } from "@solidjs/web";
import { For as g, Show as _, createContext as v, createEffect as y, createSignal as b, createUniqueId as x, flush as S, omit as C, onSettled as w, useContext as T } from "solid-js";
// src/theme.tsx
var E = /* @__PURE__ */ h("<div>"), D = [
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
function O(e) {
	var t = E();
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
var k = /* @__PURE__ */ h("<button>");
function A(e) {
	let t = e, n = C(e, "variant", "accent", "size", "class", "children");
	var r = k();
	return m(r, [n, {
		get class() {
			return `plz-button plz-button--${t.variant ?? "solid"} plz-button--${t.size ?? "md"} ${t.class ?? ""}`;
		},
		get "data-plz-accent"() {
			return t.accent;
		}
	}], !0), c(r, () => t.children), r;
}
// src/components/LinkButton.tsx
var j = /* @__PURE__ */ h("<a>");
function M(e) {
	let t = e, n = C(e, "variant", "accent", "size", "class", "children");
	var r = j();
	return m(r, [n, {
		get class() {
			return `plz-button plz-button--${t.variant ?? "solid"} plz-button--${t.size ?? "md"} ${t.class ?? ""}`;
		},
		get "data-plz-accent"() {
			return t.accent;
		}
	}], !0), c(r, () => t.children), r;
}
// src/components/TextField.tsx
var N = /* @__PURE__ */ h("<div><label class=plz-field__label></label><input><!><!>"), ee = /* @__PURE__ */ h("<p class=plz-field__hint>"), te = /* @__PURE__ */ h("<p class=plz-field__error>");
function ne(e) {
	let t = x(), n = e, i = C(e, "label", "hint", "error", "id", "class", "aria-describedby", "aria-invalid"), a = () => typeof n.id == "string" ? n.id : t, s = () => `${a()}-hint`, u = () => `${a()}-error`, d = () => [
		n["aria-describedby"],
		n.hint ? s() : "",
		n.error ? u() : ""
	].filter(Boolean).join(" ") || void 0;
	var f = N(), h = f.firstChild, g = h.nextSibling, _ = g.nextSibling, v = _.nextSibling;
	return c(h, () => n.label), m(g, [i, {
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
			var e = ee();
			return c(e, () => n.hint), o(() => s(), (t) => {
				p(e, "id", t);
			}), e;
		})() : n.hint;
	})(), _), c(f, (() => {
		var e = l(() => !!n.error);
		return () => e() ? (() => {
			var e = te();
			return c(e, () => n.error), o(() => u(), (t) => {
				p(e, "id", t);
			}), e;
		})() : n.error;
	})(), v), o(() => ({
		e: `plz-field ${n.class ?? ""}`,
		t: a()
	}), ({ e, t }, n) => {
		r(f, e, n?.e), t !== n?.t && p(h, "for", t);
	}), f;
}
// src/components/Card.tsx
var re = /* @__PURE__ */ h("<section>");
function ie(e) {
	let t = e, n = C(e, "surface", "padding", "class", "children");
	var r = re();
	return m(r, [n, { get class() {
		return `plz-card plz-card--${t.surface ?? "base"} plz-card--${t.padding ?? "md"} ${t.class ?? ""}`;
	} }], !0), c(r, () => t.children), r;
}
// src/components/Icon.tsx
var P = /* @__PURE__ */ h("<svg viewBox=\"0 0 24 24\"><path>"), F = {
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
	settings: "M4 7h10M18 7h2M4 17h2M10 17h10M16 4v6M8 14v6"
}, I = Object.keys(F);
function L(e) {
	var t = P(), n = t.firstChild;
	return o(() => ({
		e: `plz-icon ${e.class ?? ""}`,
		t: e.size ?? 20,
		a: e.size ?? 20,
		o: e.label ? void 0 : "true",
		i: e.label ? "img" : void 0,
		n: e.label,
		s: F[e.name]
	}), ({ e, t: i, a, o, i: s, n: c, s: l }, u) => {
		r(t, e, u?.e), i !== u?.t && p(t, "width", i), a !== u?.a && p(t, "height", a), o !== u?.o && p(t, "aria-hidden", o), s !== u?.i && p(t, "role", s), c !== u?.n && p(t, "aria-label", c), l !== u?.s && p(n, "d", l);
	}), t;
}
// src/components/TopBar.tsx
var R = /* @__PURE__ */ h("<header><div class=plz-topbar__inner><div class=plz-topbar__start></div><div class=plz-topbar__end>");
function z(e) {
	let t = C(e, "start", "end", "class", "children");
	var n = R(), r = n.firstChild.firstChild, i = r.nextSibling;
	return m(n, [t, { get class() {
		return `plz-topbar ${e.class ?? ""}`;
	} }], !0), c(r, () => e.start), c(i, () => e.end), n;
}
// src/components/BottomNav.tsx
var B = /* @__PURE__ */ h("<nav><div class=plz-bottomnav__inner>"), V = /* @__PURE__ */ h("<a class=plz-bottomnav__item><span>");
function H(e) {
	var t = B(), a = t.firstChild;
	return c(a, i(g, {
		get each() {
			return e.items;
		},
		children: (e) => (() => {
			var t = V(), r = t.firstChild, a = s();
			return t._$$click = (t) => e.onClick?.(t), c(t, i(_, {
				get when() {
					return e.icon;
				},
				children: (e) => i(L, {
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
var U = /* @__PURE__ */ h("<header><div class=plz-pageheader__row><div class=plz-pageheader__text><h1 class=plz-pageheader__title></h1><!>"), W = /* @__PURE__ */ h("<p class=plz-eyebrow><span class=plz-eyebrow__dot aria-hidden=true>"), G = /* @__PURE__ */ h("<p class=plz-pageheader__description>"), K = /* @__PURE__ */ h("<div class=plz-pageheader__actions>");
function q(e) {
	var t = U(), n = t.firstChild, i = n.firstChild, a = i.firstChild, s = a.nextSibling;
	return c(t, () => e.back, n), c(i, (() => {
		var t = l(() => !!e.eyebrow);
		return () => t() ? (() => {
			var t = W();
			return c(t, () => e.eyebrow, null), t;
		})() : void 0;
	})(), a), c(a, () => e.title), c(i, (() => {
		var t = l(() => !!e.description);
		return () => t() ? (() => {
			var t = G();
			return c(t, () => e.description), t;
		})() : void 0;
	})(), s), c(n, (() => {
		var t = l(() => !!e.actions);
		return () => t() ? (() => {
			var t = K();
			return c(t, () => e.actions), t;
		})() : void 0;
	})(), null), o(() => `plz-pageheader ${e.class ?? ""}`, (e, n) => {
		r(t, e, n);
	}), t;
}
// src/components/CardHeader.tsx
var J = /* @__PURE__ */ h("<div><div class=plz-cardheader__text><!><!></div><!>"), Y = /* @__PURE__ */ h("<span class=plz-iconbox>"), ae = /* @__PURE__ */ h("<p class=plz-cardheader__description>"), oe = /* @__PURE__ */ h("<div class=plz-cardheader__aside>");
function se(t) {
	var n = J(), a = n.firstChild, s = a.firstChild, u = s.nextSibling, d = a.nextSibling;
	return c(n, i(_, {
		get when() {
			return t.icon;
		},
		children: (e) => (() => {
			var t = Y();
			return c(t, i(L, {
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
			var e = ae();
			return c(e, () => t.description), e;
		})() : void 0;
	})(), u), c(n, (() => {
		var e = l(() => !!t.aside);
		return () => e() ? (() => {
			var e = oe();
			return c(e, () => t.aside), e;
		})() : void 0;
	})(), d), o(() => `plz-cardheader ${t.class ?? ""}`, (e, t) => {
		r(n, e, t);
	}), n;
}
// src/components/SelectField.tsx
var ce = /* @__PURE__ */ h("<div><label class=plz-field__label></label><div class=plz-field__control><select></select></div><!><!>"), le = /* @__PURE__ */ h("<p class=plz-field__hint>"), ue = /* @__PURE__ */ h("<p class=plz-field__error>");
function de(e) {
	let t = x(), n = C(e, "label", "hint", "error", "variant", "id", "class", "aria-describedby", "aria-invalid", "children"), a = () => typeof e.id == "string" ? e.id : t, s = () => `${a()}-hint`, u = () => `${a()}-error`, d = () => [
		e["aria-describedby"],
		e.hint ? s() : "",
		e.error ? u() : ""
	].filter(Boolean).join(" ") || void 0;
	var f = ce(), h = f.firstChild, g = h.nextSibling, _ = g.firstChild, v = g.nextSibling, y = v.nextSibling;
	return c(h, () => e.label), m(_, [n, {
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
	}], !0), c(_, () => e.children), c(g, i(L, {
		name: "chevron-down",
		size: 16,
		class: "plz-field__chevron"
	}), null), c(f, (() => {
		var t = l(() => !!e.hint);
		return () => t() ? (() => {
			var t = le();
			return c(t, () => e.hint), o(() => s(), (e) => {
				p(t, "id", e);
			}), t;
		})() : e.hint;
	})(), v), c(f, (() => {
		var t = l(() => !!e.error);
		return () => t() ? (() => {
			var t = ue();
			return c(t, () => e.error), o(() => u(), (e) => {
				p(t, "id", e);
			}), t;
		})() : e.error;
	})(), y), o(() => ({
		e: `plz-field plz-field--${e.variant ?? "field"} ${e.class ?? ""}`,
		t: a()
	}), ({ e, t }, n) => {
		r(f, e, n?.e), t !== n?.t && p(h, "for", t);
	}), f;
}
// src/components/NumberStepper.tsx
var fe = /* @__PURE__ */ h("<div><label class=plz-field__label></label><div class=plz-stepper><button type=button class=plz-stepper__button><span aria-hidden=true>−</span></button><input><button type=button class=plz-stepper__button><span aria-hidden=true>+</span></button></div><!><!>"), pe = /* @__PURE__ */ h("<p class=plz-field__hint>"), me = /* @__PURE__ */ h("<p class=plz-field__error>");
function he(e) {
	let t = x(), n = C(e, "label", "decrementLabel", "incrementLabel", "value", "onValueChange", "min", "max", "step", "hint", "error", "id", "class", "aria-describedby", "aria-invalid", "onInput"), i = (t) => {
		let n = e.onInput;
		typeof n == "function" ? n(t) : Array.isArray(n) && n[0](n[1], t);
	}, a = () => typeof e.id == "string" ? e.id : t, s = () => `${a()}-hint`, u = () => `${a()}-error`, d = () => e.step ?? 1, f = () => [
		e["aria-describedby"],
		e.hint ? s() : "",
		e.error ? u() : ""
	].filter(Boolean).join(" ") || void 0, h = () => {
		let t = Number(e.value);
		return Number.isFinite(t) ? t : 0;
	}, g = (t) => Math.min(e.max ?? Infinity, Math.max(e.min ?? -Infinity, t)), _ = (e) => {
		let [t, n] = String(e).split("e");
		return Math.max(0, (t.split(".")[1]?.length ?? 0) - Number(n ?? 0));
	}, v = (t) => e.onValueChange?.(String(Number(g(h() + t * d()).toFixed(Math.min(20, Math.max(_(d()), _(h())))))));
	var y = fe(), b = y.firstChild, S = b.nextSibling, w = S.firstChild, T = w.nextSibling, E = T.nextSibling, D = S.nextSibling, O = D.nextSibling;
	return c(b, () => e.label), w._$$click = () => v(-1), m(T, [n, {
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
			var t = pe();
			return c(t, () => e.hint), o(() => s(), (e) => {
				p(t, "id", e);
			}), t;
		})() : e.hint;
	})(), D), c(y, (() => {
		var t = l(() => !!e.error);
		return () => t() ? (() => {
			var t = me();
			return c(t, () => e.error), o(() => u(), (e) => {
				p(t, "id", e);
			}), t;
		})() : e.error;
	})(), O), o(() => ({
		e: `plz-field ${e.class ?? ""}`,
		t: a(),
		a: e.error ? "true" : void 0,
		o: e.decrementLabel,
		i: e.disabled || e.min !== void 0 && h() <= e.min,
		n: e.incrementLabel,
		s: e.disabled || e.max !== void 0 && h() >= e.max
	}), ({ e, t, a: n, o: i, i: a, n: o, s }, c) => {
		r(y, e, c?.e), t !== c?.t && p(b, "for", t), n !== c?.a && p(S, "data-invalid", n), i !== c?.o && p(w, "aria-label", i), a !== c?.i && p(w, "disabled", a), o !== c?.n && p(E, "aria-label", o), s !== c?.s && p(E, "disabled", s);
	}), y;
}
a(["click"]);
// src/components/SegmentedControl.tsx
var ge = /* @__PURE__ */ h("<div role=group>"), _e = /* @__PURE__ */ h("<button type=button class=plz-segmented__option><!><!>"), ve = /* @__PURE__ */ h("<span class=plz-segmented__count>");
function ye(e) {
	var t = ge();
	return c(t, i(g, {
		get each() {
			return e.options;
		},
		children: (t) => (() => {
			var n = _e(), r = n.firstChild, i = r.nextSibling;
			return n._$$click = () => e.onChange(t.value), c(n, () => t.label, r), c(n, (() => {
				var e = l(() => t.count !== void 0);
				return () => e() ? (() => {
					var e = ve();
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
var be = /* @__PURE__ */ h("<ul>"), xe = /* @__PURE__ */ h("<span class=plz-row__leading>"), Se = /* @__PURE__ */ h("<span class=plz-row__text><span class=plz-row__title></span><!><!>"), Ce = /* @__PURE__ */ h("<span class=plz-row__trailing>"), we = /* @__PURE__ */ h("<li class=plz-list__item>"), X = /* @__PURE__ */ h("<span class=plz-row__description>"), Te = /* @__PURE__ */ h("<span class=\"plz-row__trailing plz-row__end\"><!><!>"), Ee = /* @__PURE__ */ h("<strong class=plz-row__value>"), De = /* @__PURE__ */ h("<span class=plz-row__caption>");
function Oe(e) {
	let t = C(e, "class", "children");
	var n = be();
	return m(n, [t, { get class() {
		return `plz-list ${e.class ?? ""}`;
	} }], !0), c(n, () => e.children), n;
}
function ke(t) {
	let n = () => t.href === void 0 ? t.onClick ? "button" : "div" : "a";
	var r = we();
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
				i(_, {
					get when() {
						return t.leading;
					},
					get children() {
						var e = xe();
						return c(e, () => t.leading), e;
					}
				}),
				(() => {
					var e = Se(), n = e.firstChild, r = n.nextSibling, i = r.nextSibling;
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
				i(_, {
					get when() {
						return t.trailing;
					},
					get fallback() {
						return i(_, {
							get when() {
								return t.value !== void 0 || t.caption;
							},
							get children() {
								var e = Te(), n = e.firstChild, r = n.nextSibling;
								return c(e, (() => {
									var e = l(() => t.value !== void 0);
									return () => e() ? (() => {
										var e = Ee();
										return c(e, () => t.value), e;
									})() : void 0;
								})(), n), c(e, (() => {
									var e = l(() => !!t.caption);
									return () => e() ? (() => {
										var e = De();
										return c(e, () => t.caption), e;
									})() : void 0;
								})(), r), e;
							}
						});
					},
					get children() {
						var e = Ce();
						return c(e, () => t.trailing), e;
					}
				})
			];
		}
	})), r;
}
// src/components/Badge.tsx
var Ae = /* @__PURE__ */ h("<span>");
function je(e) {
	let t = C(e, "tone", "class", "children");
	var n = Ae();
	return m(n, [t, { get class() {
		return `plz-badge plz-badge--${e.tone ?? "neutral"} ${e.class ?? ""}`;
	} }], !0), c(n, () => e.children), n;
}
// src/components/Avatar.tsx
var Me = /* @__PURE__ */ h("<span>");
function Z(e) {
	let t = e.trim();
	if (!t) return "?";
	let n = (t.includes("@") ? t.split("@")[0] : t).split(/[\s._-]+/).filter(Boolean);
	return (n.length > 1 ? n[0][0] + n[1][0] : (n[0] ?? t).slice(0, 2)).toUpperCase();
}
function Ne(e) {
	var t = Me();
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
var Pe = /* @__PURE__ */ h("<dialog class=plz-dialog>"), Fe = /* @__PURE__ */ h("<div class=plz-dialog__panel><h2 class=plz-dialog__title></h2><!><div class=plz-dialog__actions><!><!>"), Ie = /* @__PURE__ */ h("<p class=plz-dialog__description>"), Le = /* @__PURE__ */ h("<div class=plz-dialog__body>");
function Re(e) {
	let t = x(), n, r = null;
	y(() => e.open, (e) => {
		if (e) r = document.activeElement instanceof HTMLElement ? document.activeElement : null, typeof n.showModal == "function" ? n.open || n.showModal() : n.setAttribute("open", ""), n.querySelector("[data-plz-initial]")?.focus();
		else {
			typeof n.close == "function" && n.open ? n.close() : n.removeAttribute("open");
			let e = r;
			r = null, e?.isConnected && e.focus();
		}
	}), w(() => () => {
		n.open && typeof n.close == "function" && n.close();
	});
	var a = Pe();
	a._$$click = (t) => {
		t.target === n && !e.busy && e.onClose();
	}, a.addEventListener("cancel", (t) => {
		t.preventDefault(), e.busy || e.onClose();
	}), p(a, "aria-labelledby", `${t}-title`);
	var s = n;
	return typeof s == "function" || Array.isArray(s) ? f(() => s, a) : n = a, c(a, (() => {
		var n = l(() => !!e.open);
		return () => n() ? (() => {
			var n = Fe(), r = n.firstChild, a = r.nextSibling, o = a.nextSibling, s = o.firstChild, u = s.nextSibling;
			return p(r, "id", `${t}-title`), c(r, () => e.title), c(n, (() => {
				var n = l(() => !!e.description);
				return () => n() ? (() => {
					var n = Ie();
					return p(n, "id", `${t}-description`), c(n, () => e.description), n;
				})() : void 0;
			})(), a), c(n, (() => {
				var t = l(() => !!e.children);
				return () => t() ? (() => {
					var t = Le();
					return c(t, () => e.children), t;
				})() : void 0;
			})(), o), c(o, i(_, {
				get when() {
					return e.cancelLabel;
				},
				children: (t) => i(A, {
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
			}), s), c(o, i(A, {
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
			}), u), n;
		})() : void 0;
	})()), o(() => e.description ? `${t}-description` : void 0, (e) => {
		p(a, "aria-describedby", e);
	}), a;
}
a(["click"]);
// src/components/Alert.tsx
var ze = /* @__PURE__ */ h("<div><div class=plz-alert__body>"), Be = /* @__PURE__ */ h("<p class=plz-alert__title>");
function Ve(e) {
	let t = () => e.tone ?? "info", n = C(e, "tone", "title", "class", "children", "role");
	var r = ze(), i = r.firstChild;
	return m(r, [n, {
		get role() {
			return t() === "error" ? "alert" : "status";
		},
		get class() {
			return `plz-alert plz-alert--${t()} ${e.class ?? ""}`;
		}
	}], !0), c(r, (() => {
		var t = l(() => !!e.title);
		return () => t() ? (() => {
			var t = Be();
			return c(t, () => e.title), t;
		})() : void 0;
	})(), i), c(i, () => e.children), r;
}
// src/components/EmptyState.tsx
var He = /* @__PURE__ */ h("<div><!><div class=plz-empty__message></div><!>"), Q = /* @__PURE__ */ h("<span class=plz-iconbox>"), Ue = /* @__PURE__ */ h("<p class=plz-empty__title>"), We = /* @__PURE__ */ h("<div class=plz-empty__action>");
function Ge(e) {
	var t = He(), n = t.firstChild, a = n.nextSibling, s = a.nextSibling;
	return c(t, i(_, {
		get when() {
			return e.icon;
		},
		children: (e) => (() => {
			var t = Q();
			return c(t, i(L, {
				get name() {
					return e();
				},
				size: 20
			})), t;
		})()
	}), n), c(t, (() => {
		var t = l(() => !!e.title);
		return () => t() ? (() => {
			var t = Ue();
			return c(t, () => e.title), t;
		})() : void 0;
	})(), a), c(a, () => e.children), c(t, (() => {
		var t = l(() => !!e.action);
		return () => t() ? (() => {
			var t = We();
			return c(t, () => e.action), t;
		})() : void 0;
	})(), s), o(() => `plz-empty ${e.class ?? ""}`, (e, n) => {
		r(t, e, n);
	}), t;
}
// src/components/Menu.tsx
var Ke = /* @__PURE__ */ h("<span>"), qe = /* @__PURE__ */ h("<div><div role=menu>"), Je = /* @__PURE__ */ h("<span class=plz-menu__item-text>"), Ye = /* @__PURE__ */ h("<div role=separator class=plz-menu__separator>"), Xe = /* @__PURE__ */ h("<div role=group class=plz-menu__group><div role=presentation class=plz-menu__group-label>"), $ = v(), Ze = "[role=\"menuitem\"]:not(:disabled), [role=\"menuitemradio\"]:not(:disabled)";
function Qe(e) {
	let n = x(), [a, s] = b(!1), l, u, m, h = () => Array.from(m.querySelectorAll(Ze)), g = (e) => {
		let t = h();
		t[(e + t.length) % t.length]?.focus();
	}, v = (t) => {
		t !== a() && (s(t), e.onOpenChange?.(t));
	}, C = () => {
		m.style.removeProperty("--plz-menu-shift");
		let e = m.getBoundingClientRect(), t = e.left < 8 ? 8 - e.left : e.right > window.innerWidth - 8 ? window.innerWidth - 8 - e.right : 0;
		t && m.style.setProperty("--plz-menu-shift", `${t}px`);
	}, w = (e) => {
		v(!0), S(), C(), g(e === "first" ? 0 : -1);
	}, T = (e) => {
		v(!1), e && u.focus();
	};
	y(() => a(), (e) => {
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
	var D = qe(), O = D.firstChild;
	D._$$focusout = (e) => {
		let t = e.relatedTarget;
		a() && t && !l.contains(t) && T(!1);
	}, D._$$keydown = E;
	var k = l;
	typeof k == "function" || Array.isArray(k) ? f(() => k, D) : l = D, c(D, i(A, {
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
				i(_, {
					get when() {
						return e.icon;
					},
					children: (e) => i(L, { get name() {
						return e();
					} })
				}),
				(() => {
					var t = Ke();
					return c(t, () => e.label), o(() => d(e.collapseLabel ? "plz-menu__label plz-menu__label--collapse" : "plz-menu__label"), (e, n) => {
						r(t, e, n);
					}), t;
				})(),
				i(L, {
					name: "chevron-down",
					size: 16
				})
			];
		}
	}), O), p(O, "id", `${n}-panel`), p(O, "aria-labelledby", `${n}-trigger`);
	var j = m;
	return typeof j == "function" || Array.isArray(j) ? f(() => j, O) : m = O, c(O, i($, {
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
function $e(t) {
	let n = T($), r = C(t, "icon", "tone", "href", "onSelect", "keepOpen", "checked", "class", "children", "onClick");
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
				i(_, {
					get when() {
						return t.icon;
					},
					children: (e) => i(L, { get name() {
						return e();
					} })
				}),
				(() => {
					var e = Je();
					return c(e, () => t.children), e;
				})(),
				i(_, {
					get when() {
						return t.checked;
					},
					get children() {
						return i(L, {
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
function et() {
	return Ye();
}
function tt(e) {
	let t = x();
	var n = Xe(), r = n.firstChild;
	return p(n, "aria-labelledby", t), p(r, "id", t), c(r, () => e.label), c(n, () => e.children, null), n;
}
a(["keydown", "focusout"]);
export { Ve as Alert, Ne as Avatar, je as Badge, H as BottomNav, A as Button, ie as Card, se as CardHeader, Re as Dialog, Ge as EmptyState, L as Icon, M as LinkButton, Oe as List, ke as ListRow, Qe as Menu, tt as MenuGroup, $e as MenuItem, et as MenuSeparator, he as NumberStepper, q as PageHeader, ye as SegmentedControl, de as SelectField, ne as TextField, O as Theme, z as TopBar, D as accents, I as iconNames, Z as initials };
