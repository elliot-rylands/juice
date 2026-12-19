// node_modules/motion-utils/dist/es/array.mjs
function e(e, t) {
	e.indexOf(t) === -1 && e.push(t);
}
function t(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
// node_modules/motion-utils/dist/es/clamp.mjs
var n = (e, t, n) => n > t ? t : n < e ? e : n, r = {}, i = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), a = (e) => typeof e == "object" && !!e, o = (e) => /^0[^.\s]+$/u.test(e);
// node_modules/motion-utils/dist/es/memo.mjs
/*#__NO_SIDE_EFFECTS__*/
function s(e) {
	let t;
	return () => (t === void 0 && (t = e()), t);
}
// node_modules/motion-utils/dist/es/noop.mjs
var c = /* @__NO_SIDE_EFFECTS__ */ (e) => e, l = (...e) => e.reduce((e, t) => (n) => t(e(n))), u = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, d = class {
	constructor() {
		this.subscriptions = [];
	}
	add(n) {
		return e(this.subscriptions, n), () => t(this.subscriptions, n);
	}
	notify(e, t, n) {
		let r = this.subscriptions.length;
		if (r) {
			if (r === 1) this.subscriptions[0](e, t, n);
			else for (let i = 0; i < r; i++) {
				let r = this.subscriptions[i];
				r && r(e, t, n);
			}
		}
	}
	getSize() {
		return this.subscriptions.length;
	}
	clear() {
		this.subscriptions.length = 0;
	}
}, f = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, p = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, m = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? 1e3 / t * e : 0, h = (e, t, n) => {
	let r = t - e;
	return ((n - e) % r + r) % r + e;
}, g = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e, _ = 1e-7, v = 12;
function y(e, t, n, r, i) {
	let a, o, s = 0;
	do
		o = t + (n - t) / 2, (a = g(o, r, i) - e) > 0 ? n = o : t = o;
	while (Math.abs(a) > _ && ++s < v);
	return o;
}
/*#__NO_SIDE_EFFECTS__*/
function b(e, t, n, r) {
	if (e === t && n === r) return c;
	let i = (t) => y(t, 0, 1, e, n);
	return (e) => e === 0 || e === 1 ? e : g(i(e), t, r);
}
// node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var x = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, S = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), C = /*@__PURE__*/ b(.33, 1.53, .69, .99), w = /*@__PURE__*/ S(C), T = /*@__PURE__*/ x(w), E = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * w(e) : .5 * (2 - 2 ** (-10 * (e - 1))), D = (e) => 1 - Math.sin(Math.acos(e)), O = /* @__PURE__ */ S(D), ee = /* @__PURE__ */ x(D), te = /*@__PURE__*/ b(.42, 0, 1, 1), ne = /*@__PURE__*/ b(0, 0, .58, 1), re = /*@__PURE__*/ b(.42, 0, .58, 1), ie = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
/*#__NO_SIDE_EFFECTS__*/
function ae(e, t) {
	return /* @__PURE__ */ ie(e) ? e[h(0, e.length, t)] : e;
}
// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var oe = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", se = {
	linear: c,
	easeIn: te,
	easeInOut: re,
	easeOut: ne,
	circIn: D,
	circInOut: ee,
	circOut: O,
	backIn: w,
	backInOut: T,
	backOut: C,
	anticipate: E
}, ce = (e) => typeof e == "string", le = (e) => {
	if (/* @__PURE__ */ oe(e)) {
		e.length;
		let [t, n, r, i] = e;
		return /* @__PURE__ */ b(t, n, r, i);
	}
	return ce(e) ? (se[e], `${e}`, se[e]) : e;
}, ue = [
	"setup",
	"read",
	"resolveKeyframes",
	"preUpdate",
	"update",
	"preRender",
	"render",
	"postRender"
];
// node_modules/motion-dom/dist/es/frameloop/render-step.mjs
function de(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = !1, i = !1, a = /* @__PURE__ */ new WeakSet(), o = {
		delta: 0,
		timestamp: 0,
		isProcessing: !1
	};
	function s(t) {
		a.has(t) && (c.schedule(t), e()), t(o);
	}
	let c = {
		schedule: (e, i = !1, o = !1) => {
			let s = o && r ? t : n;
			return i && a.add(e), s.add(e), e;
		},
		cancel: (e) => {
			n.delete(e), a.delete(e);
		},
		process: (e) => {
			if (o = e, r) {
				i = !0;
				return;
			}
			r = !0;
			let a = t;
			t = n, n = a, t.forEach(s), t.clear(), r = !1, i && (i = !1, c.process(e));
		}
	};
	return c;
}
// node_modules/motion-dom/dist/es/frameloop/batcher.mjs
var fe = 40;
function pe(e, t) {
	let n = !1, i = !0, a = {
		delta: 0,
		timestamp: 0,
		isProcessing: !1
	}, o = () => n = !0, s = ue.reduce((e, t) => (e[t] = de(o), e), {}), { setup: c, read: l, resolveKeyframes: u, preUpdate: d, update: f, preRender: p, render: m, postRender: h } = s, g = () => {
		let o = r.useManualTiming, s = o ? a.timestamp : performance.now();
		n = !1, o || (a.delta = i ? 1e3 / 60 : Math.max(Math.min(s - a.timestamp, fe), 1)), a.timestamp = s, a.isProcessing = !0, c.process(a), l.process(a), u.process(a), d.process(a), f.process(a), p.process(a), m.process(a), h.process(a), a.isProcessing = !1, n && t && (i = !1, e(g));
	}, _ = () => {
		n = !0, i = !0, a.isProcessing || e(g);
	};
	return {
		schedule: ue.reduce((e, t) => {
			let r = s[t];
			return e[t] = (e, t = !1, i = !1) => (n || _(), r.schedule(e, t, i)), e;
		}, {}),
		cancel: (e) => {
			for (let t = 0; t < ue.length; t++) s[ue[t]].cancel(e);
		},
		state: a,
		steps: s
	};
}
// node_modules/motion-dom/dist/es/frameloop/frame.mjs
var { schedule: k, cancel: me, state: he, steps: ge } = /* @__PURE__ */ pe(typeof requestAnimationFrame < "u" ? requestAnimationFrame : c, !0), _e;
function et() {
	_e = void 0;
}
var A = {
	now: () => (_e === void 0 && A.set(he.isProcessing || r.useManualTiming ? he.timestamp : performance.now()), _e),
	set: (e) => {
		_e = e, queueMicrotask(et);
	}
}, tt = (e) => (t) => typeof t == "string" && t.startsWith(e), nt = /*@__PURE__*/ tt("--"), rt = /*@__PURE__*/ tt("var(--"), it = (e) => rt(e) ? at.test(e.split("/*")[0].trim()) : !1, at = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function ot(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
// node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var st = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => e
}, ct = {
	...st,
	transform: (e) => n(0, 1, e)
}, lt = {
	...st,
	default: 1
}, ut = (e) => Math.round(e * 1e5) / 1e5, dt = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu, ft = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, pt = (e, t) => (n) => !!(typeof n == "string" && ft.test(n) && n.startsWith(e) || t && n != null && Object.prototype.hasOwnProperty.call(n, t)), mt = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match(dt);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, ht = (e) => n(0, 255, e), gt = {
	...st,
	transform: (e) => Math.round(ht(e))
}, _t = {
	test: /*@__PURE__*/ pt("rgb", "red"),
	parse: /*@__PURE__*/ mt("red", "green", "blue"),
	transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + gt.transform(e) + ", " + gt.transform(t) + ", " + gt.transform(n) + ", " + ut(ct.transform(r)) + ")"
}, en = {
	test: /*@__PURE__*/ pt("#"),
	parse: 
	// node_modules/motion-dom/dist/es/value/types/color/hex.mjs
	function(e) {
		let t = "", n = "", r = "", i = "";
		return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), r = e.substring(5, 7), i = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), r = e.substring(3, 4), i = e.substring(4, 5), t += t, n += n, r += r, i += i), {
			red: parseInt(t, 16),
			green: parseInt(n, 16),
			blue: parseInt(r, 16),
			alpha: i ? parseInt(i, 16) / 255 : 1
		};
	},
	transform: _t.transform
}, tn = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), j = /*@__PURE__*/ tn("deg"), nn = /*@__PURE__*/ tn("%"), M = /*@__PURE__*/ tn("px"), rn = /*@__PURE__*/ tn("vh"), an = /*@__PURE__*/ tn("vw"), on = {
	...nn,
	parse: (e) => nn.parse(e) / 100,
	transform: (e) => nn.transform(e * 100)
}, sn = {
	test: /*@__PURE__*/ pt("hsl", "hue"),
	parse: /*@__PURE__*/ mt("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + nn.transform(ut(t)) + ", " + nn.transform(ut(n)) + ", " + ut(ct.transform(r)) + ")"
}, N = {
	test: (e) => _t.test(e) || en.test(e) || sn.test(e),
	parse: (e) => _t.test(e) ? _t.parse(e) : sn.test(e) ? sn.parse(e) : en.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? _t.transform(e) : sn.transform(e),
	getAnimatableNone: (e) => {
		let t = N.parse(e);
		return t.alpha = 0, N.transform(t);
	}
}, cn = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, ln = "number", un = "color", dn = "var", fn = "var(", pn = "${}", mn = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function hn(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(mn, (e) => (N.test(e) ? (r.color.push(a), i.push(un), n.push(N.parse(e))) : e.startsWith(fn) ? (r.var.push(a), i.push(dn), n.push(e)) : (r.number.push(a), i.push(ln), n.push(parseFloat(e))), ++a, pn)).split(pn),
		indexes: r,
		types: i
	};
}
function gn({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === ln ? ut(r[a]) : e === un ? N.transform(r[a]) : r[a];
		}
		return i;
	};
}
var _n = (e) => typeof e == "number" ? 0 : N.test(e) ? N.getAnimatableNone(e) : e, er = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : _n(e), P = {
	test: 
	// node_modules/motion-dom/dist/es/value/types/complex/index.mjs
	function(e) {
		return isNaN(e) && typeof e == "string" && (e.match(dt)?.length || 0) + (e.match(cn)?.length || 0) > 0;
	},
	parse: function(e) {
		return hn(e).values;
	},
	createTransformer: function(e) {
		return gn(hn(e));
	},
	getAnimatableNone: function(e) {
		let t = hn(e);
		return gn(t)(t.values.map((e, n) => er(e, t.split[n])));
	}
};
// node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function tr(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function nr({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = tr(s, r, e + 1 / 3), a = tr(s, r, e), o = tr(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
// node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function rr(e, t) {
	return (n) => n > 0 ? t : e;
}
// node_modules/motion-dom/dist/es/utils/mix/number.mjs
var ir = (e, t, n) => e + (t - e) * n, ar = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, or = [
	en,
	_t,
	sn
], sr = (e) => or.find((t) => t.test(e));
function cr(e) {
	let t = sr(e);
	if (`${e}`, !t) return !1;
	let n = t.parse(e);
	return t === sn && (n = nr(n)), n;
}
var lr = (e, t) => {
	let n = cr(e), r = cr(t);
	if (!n || !r) return rr(e, t);
	let i = { ...n };
	return (e) => (i.red = ar(n.red, r.red, e), i.green = ar(n.green, r.green, e), i.blue = ar(n.blue, r.blue, e), i.alpha = ir(n.alpha, r.alpha, e), _t.transform(i));
}, ur = /* @__PURE__ */ new Set(["none", "hidden"]);
// node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function dr(e, t) {
	return (n) => ir(e, t, n);
}
function fr(e) {
	return typeof e == "number" ? dr : typeof e == "string" ? it(e) ? rr : N.test(e) ? lr : gr : Array.isArray(e) ? pr : typeof e == "object" ? N.test(e) ? lr : mr : rr;
}
function pr(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => fr(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function mr(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = fr(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
function hr(e, t) {
	let n = [], r = {
		color: 0,
		var: 0,
		number: 0
	};
	for (let i = 0; i < t.values.length; i++) {
		let a = t.types[i], o = e.indexes[a][r[a]], s = e.values[o] ?? 0;
		n[i] = s, r[a]++;
	}
	return n;
}
var gr = (e, t) => {
	let n = P.createTransformer(t), r = hn(e), i = hn(t);
	return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? ur.has(e) && !i.values.length || ur.has(t) && !r.values.length ? function(e, t) {
		return ur.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
	}(e, t) : l(pr(hr(r, i), i.values), n) : (`${e}${t}`, rr(e, t));
};
// node_modules/motion-dom/dist/es/utils/mix/index.mjs
function _r(e, t, n) {
	return typeof e == "number" && typeof t == "number" && typeof n == "number" ? ir(e, t, n) : fr(e)(e, t);
}
// node_modules/motion-dom/dist/es/animation/drivers/frame.mjs
var ei = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => k.update(t, e),
		stop: () => me(t),
		now: () => he.isProcessing ? he.timestamp : A.now()
	};
}, ti = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, ni = 2e4;
function ri(e) {
	let t = 0, n = e.next(t);
	for (; !n.done && t < 2e4;) t += 50, n = e.next(t);
	return t >= 2e4 ? 1e400 : t;
}
// node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function ii(e, t = 100, n) {
	let r = n({
		...e,
		keyframes: [0, t]
	}), i = Math.min(ri(r), ni);
	return {
		type: "keyframes",
		ease: (e) => r.next(i * e).value / t,
		duration: /* @__PURE__ */ p(i)
	};
}
// node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var F = {
	stiffness: 100,
	damping: 10,
	mass: 1,
	velocity: 0,
	duration: 800,
	bounce: .3,
	visualDuration: .3,
	restSpeed: {
		granular: .01,
		default: 2
	},
	restDelta: {
		granular: .005,
		default: .5
	},
	minDuration: .01,
	maxDuration: 10,
	minDamping: .05,
	maxDamping: 1
};
function ai(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var oi = 12;
function si(e, t, n) {
	let r = n;
	for (let n = 1; n < oi; n++) r -= e(r) / t(r);
	return r;
}
var ci = .001;
function li({ duration: e = F.duration, bounce: t = F.bounce, velocity: r = F.velocity, mass: i = F.mass }) {
	let a, o;
	F.maxDuration;
	let s = 1 - t;
	s = n(F.minDamping, F.maxDamping, s), e = n(F.minDuration, F.maxDuration, /* @__PURE__ */ p(e)), s < 1 ? (a = (t) => {
		let n = t * s, i = n * e, a = n - r, o = ai(t, s), c = Math.exp(-i);
		return ci - a / o * c;
	}, o = (t) => {
		let n = t * s * e, i = n * r + r, o = s ** 2 * t ** 2 * e, c = Math.exp(-n), l = ai(t ** 2, s);
		return (-a(t) + ci > 0 ? -1 : 1) * ((i - o) * c) / l;
	}) : (a = (t) => -.001 + Math.exp(-t * e) * ((t - r) * e + 1), o = (t) => Math.exp(-t * e) * ((r - t) * (e * e)));
	let c = 5 / e, l = si(a, o, c);
	if (e = /* @__PURE__ */ f(e), isNaN(l)) return {
		stiffness: F.stiffness,
		damping: F.damping,
		duration: e
	};
	{
		let t = l ** 2 * i;
		return {
			stiffness: t,
			damping: s * 2 * Math.sqrt(i * t),
			duration: e
		};
	}
}
var ui = ["duration", "bounce"], di = [
	"stiffness",
	"damping",
	"mass"
];
function fi(e, t) {
	return t.some((t) => e[t] !== void 0);
}
function pi(e) {
	let t = {
		velocity: F.velocity,
		stiffness: F.stiffness,
		damping: F.damping,
		mass: F.mass,
		isResolvedFromDuration: !1,
		...e
	};
	if (!fi(e, di) && fi(e, ui)) {
		if (t.velocity = 0, e.visualDuration) {
			let r = e.visualDuration, i = 2 * Math.PI / (r * 1.2), a = i * i, o = 2 * n(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(a);
			t = {
				...t,
				mass: F.mass,
				stiffness: a,
				damping: o
			};
		} else {
			let n = li({
				...e,
				velocity: 0
			});
			t = {
				...t,
				...n,
				mass: F.mass
			}, t.isResolvedFromDuration = !0;
		}
	}
	return t;
}
function mi(e = F.visualDuration, t = F.bounce) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, { restSpeed: r, restDelta: i } = n, a = n.keyframes[0], o = n.keyframes[n.keyframes.length - 1], s = {
		done: !1,
		value: a
	}, { stiffness: c, damping: l, mass: u, duration: d, velocity: m, isResolvedFromDuration: h } = pi({
		...n,
		velocity: -/* @__PURE__ */ p(n.velocity || 0)
	}), g = m || 0, _ = l / (2 * Math.sqrt(c * u)), v = o - a, y = /* @__PURE__ */ p(Math.sqrt(c / u)), b = Math.abs(v) < 5;
	r ||= b ? F.restSpeed.granular : F.restSpeed.default, i ||= b ? F.restDelta.granular : F.restDelta.default;
	let x, S, C, w, T, E;
	if (_ < 1) C = ai(y, _), w = (g + _ * y * v) / C, x = (e) => {
		let t = Math.exp(-_ * y * e);
		return o - t * (w * Math.sin(C * e) + v * Math.cos(C * e));
	}, T = _ * y * w + v * C, E = _ * y * v - w * C, S = (e) => Math.exp(-_ * y * e) * (T * Math.sin(C * e) + E * Math.cos(C * e));
	else if (_ === 1) {
		x = (e) => o - Math.exp(-y * e) * (v + (g + y * v) * e);
		let e = g + y * v;
		S = (t) => Math.exp(-y * t) * (y * e * t - g);
	} else {
		let e = y * Math.sqrt(_ * _ - 1);
		x = (t) => {
			let n = Math.exp(-_ * y * t), r = Math.min(e * t, 300);
			return o - n * ((g + _ * y * v) * Math.sinh(r) + e * v * Math.cosh(r)) / e;
		};
		let t = (g + _ * y * v) / e, n = _ * y * t - v * e, r = _ * y * v - t * e;
		S = (t) => {
			let i = Math.exp(-_ * y * t), a = Math.min(e * t, 300);
			return i * (n * Math.sinh(a) + r * Math.cosh(a));
		};
	}
	let D = {
		calculatedDuration: h && d || null,
		velocity: (e) => /* @__PURE__ */ f(S(e)),
		next: (e) => {
			if (!h && _ < 1) {
				let t = Math.exp(-_ * y * e), n = Math.sin(C * e), a = Math.cos(C * e), c = o - t * (w * n + v * a), l = /* @__PURE__ */ f(t * (T * n + E * a));
				return s.done = Math.abs(l) <= r && Math.abs(o - c) <= i, s.value = s.done ? o : c, s;
			}
			let t = x(e);
			if (h) s.done = e >= d;
			else {
				let n = /* @__PURE__ */ f(S(e));
				s.done = Math.abs(n) <= r && Math.abs(o - t) <= i;
			}
			return s.value = s.done ? o : t, s;
		},
		toString: () => {
			let e = Math.min(ri(D), ni), t = ti((t) => D.next(e * t).value, e, 30);
			return e + "ms " + t;
		},
		toTransition: () => {}
	};
	return D;
}
mi.applyToOptions = (e) => {
	let t = ii(e, 100, mi);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ f(t.duration), e.type = "keyframes", e;
};
// node_modules/motion-dom/dist/es/animation/generators/utils/velocity.mjs
var hi = 5;
function gi(e, t, n) {
	let r = Math.max(t - hi, 0);
	return /* @__PURE__ */ m(n - e(r), t - r);
}
// node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function _i({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = (e) => s !== void 0 && e < s || c !== void 0 && e > c, m = (e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c, h = n * t, g = d + h, _ = o === void 0 ? g : o(g);
	_ !== g && (h = _ - d);
	let v = (e) => -h * Math.exp(-e / r), y = (e) => _ + v(e), b = (e) => {
		let t = v(e), n = y(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? _ : n;
	}, x, S, C = (e) => {
		p(f.value) && (x = e, S = mi({
			keyframes: [f.value, m(f.value)],
			velocity: gi(y, e, f.value),
			damping: i,
			stiffness: a,
			restDelta: l,
			restSpeed: u
		}));
	};
	return C(0), {
		calculatedDuration: null,
		next: (e) => {
			let t = !1;
			return !S && x === void 0 && (t = !0, b(e), C(e)), x !== void 0 && e >= x ? S.next(e - x) : (!t && b(e), f);
		}
	};
}
// node_modules/motion-dom/dist/es/utils/interpolate.mjs
function ea(e, t, n) {
	let i = [], a = n || r.mix || _r, o = e.length - 1;
	for (let n = 0; n < o; n++) {
		let r = a(e[n], e[n + 1]);
		t && (r = l(Array.isArray(t) ? t[n] || c : t, r)), i.push(r);
	}
	return i;
}
function ta(e, t, { clamp: r = !0, ease: i, mixer: a } = {}) {
	let o = e.length;
	if (t.length, o === 1) return () => t[0];
	if (o === 2 && t[0] === t[1]) return () => t[1];
	let s = e[0] === e[1];
	e[0] > e[o - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let c = ea(t, i, a), l = c.length, d = (n) => {
		if (s && n < e[0]) return t[0];
		let r = 0;
		if (l > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ u(e[r], e[r + 1], n);
		return c[r](i);
	};
	return r ? (t) => d(n(e[0], e[o - 1], t)) : d;
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/fill.mjs
function na(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ u(0, t, r);
		e.push(ir(n, 1, i));
	}
}
// node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function ra(e) {
	let t = [0];
	return na(t, e.length - 1), t;
}
function ia({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut" }) {
	let i = /* @__PURE__ */ ie(r) ? r.map(le) : le(r), a = {
		done: !1,
		value: t[0]
	}, o = ta(function(e, t) {
		return e.map((e) => e * t);
	}(n && n.length === t.length ? n : ra(t), e), t, { ease: Array.isArray(i) ? i : function(e, t) {
		return e.map(() => t || re).splice(0, e.length - 1);
	}(t, i) });
	return {
		calculatedDuration: e,
		next: (t) => (a.value = o(t), a.done = t >= e, a)
	};
}
// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
var aa = (e) => e !== null;
function oa(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a = e.filter(aa), o = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : a.length - 1;
	return !o || r === void 0 ? a[o] : r;
}
// node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var sa = {
	decay: _i,
	inertia: _i,
	tween: ia,
	keyframes: ia,
	spring: mi
};
function ca(e) {
	typeof e.type == "string" && (e.type = sa[e.type]);
}
// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var la = class {
	constructor() {
		this.updateFinished();
	}
	get finished() {
		return this._finished;
	}
	updateFinished() {
		this._finished = new Promise((e) => {
			this.resolve = e;
		});
	}
	notifyFinished() {
		this.resolve();
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
}, ua = (e) => e / 100, da = class extends la {
	constructor(e) {
		super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
			done: !1,
			value: void 0
		}, this.stop = () => {
			let { motionValue: e } = this.options;
			e && e.updatedAt !== A.now() && this.tick(A.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
		}, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause();
	}
	initAnimation() {
		let { options: e } = this;
		ca(e);
		let { type: t = ia, repeat: n = 0, repeatDelay: r = 0, repeatType: i, velocity: a = 0 } = e, { keyframes: o } = e, s = t || ia;
		s !== ia && typeof o[0] != "number" && (this.mixKeyframes = l(ua, _r(o[0], o[1])), o = [0, 100]);
		let c = s({
			...e,
			keyframes: o
		});
		i === "mirror" && (this.mirroredGenerator = s({
			...e,
			keyframes: [...o].reverse(),
			velocity: -a
		})), c.calculatedDuration === null && (c.calculatedDuration = ri(c));
		let { calculatedDuration: u } = c;
		this.calculatedDuration = u, this.resolvedDuration = u + r, this.totalDuration = this.resolvedDuration * (n + 1) - r, this.generator = c;
	}
	updateTime(e) {
		let t = Math.round(e - this.startTime) * this.playbackSpeed;
		this.currentTime = this.holdTime === null ? t : this.holdTime;
	}
	tick(e, t = !1) {
		let { generator: r, totalDuration: i, mixKeyframes: a, mirroredGenerator: o, resolvedDuration: s, calculatedDuration: c } = this;
		if (this.startTime === null) return r.next(0);
		let { delay: l = 0, keyframes: u, repeat: d, repeatType: f, repeatDelay: p, type: m, onUpdate: h, finalKeyframe: g } = this.options;
		this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - i / this.speed, this.startTime)), t ? this.currentTime = e : this.updateTime(e);
		let _ = this.currentTime - l * (this.playbackSpeed >= 0 ? 1 : -1), v = this.playbackSpeed >= 0 ? _ < 0 : _ > i;
		this.currentTime = Math.max(_, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = i);
		let y = this.currentTime, b = r, x;
		if (d) {
			let e = Math.min(this.currentTime, i) / s, t = Math.floor(e), r = e % 1;
			!r && e >= 1 && (r = 1), r === 1 && t--, (t = Math.min(t, d + 1)) % 2 && (f === "reverse" ? (r = 1 - r, p && (r -= p / s)) : f === "mirror" && (b = o)), y = n(0, 1, r) * s;
		}
		v ? (this.delayState.value = u[0], x = this.delayState) : x = b.next(y), a && !v && (x.value = a(x.value));
		let { done: S } = x;
		!v && c !== null && (S = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
		let C = this.holdTime === null && (this.state === "finished" || this.state === "running" && S);
		return C && m !== _i && (x.value = oa(u, this.options, g, this.speed)), h && h(x.value), C && this.finish(), x;
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
	get duration() {
		return /* @__PURE__ */ p(this.calculatedDuration);
	}
	get iterationDuration() {
		let { delay: e = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ p(e);
	}
	get time() {
		return /* @__PURE__ */ p(this.currentTime);
	}
	set time(e) {
		e = /* @__PURE__ */ f(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
	}
	getGeneratorVelocity() {
		let e = this.currentTime;
		return e <= 0 ? this.options.velocity || 0 : this.generator.velocity ? this.generator.velocity(e) : gi((e) => this.generator.next(e).value, e, this.generator.next(e).value);
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(e) {
		let t = this.playbackSpeed !== e;
		t && this.driver && this.updateTime(A.now()), this.playbackSpeed = e, t && this.driver && (this.time = /* @__PURE__ */ p(this.currentTime));
	}
	play() {
		if (this.isStopped) return;
		let { driver: e = ei, startTime: t } = this.options;
		this.driver ||= e((e) => this.tick(e)), this.options.onPlay?.();
		let n = this.driver.now();
		this.state === "finished" ? (this.updateFinished(), this.startTime = n) : this.holdTime === null ? this.startTime ||= t ?? n : this.startTime = n - this.holdTime, this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
	}
	pause() {
		this.state = "paused", this.updateTime(A.now()), this.holdTime = this.currentTime;
	}
	complete() {
		this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
	}
	finish() {
		this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
	}
	cancel() {
		this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
	}
	teardown() {
		this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
	}
	stopDriver() {
		this.driver &&= (this.driver.stop(), void 0);
	}
	sample(e) {
		return this.startTime = 0, this.tick(e, !0);
	}
	attachTimeline(e) {
		return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), e.observe(this);
	}
};
// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function fa(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
// node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
var pa = (e) => e * 180 / Math.PI, ma = (e) => ga(pa(Math.atan2(e[1], e[0]))), ha = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: ma,
	rotateZ: ma,
	skewX: (e) => pa(Math.atan(e[1])),
	skewY: (e) => pa(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, ga = (e) => ((e %= 360) < 0 && (e += 360), e), _a = ma, eo = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]), to = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]), no = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: eo,
	scaleY: to,
	scale: (e) => (eo(e) + to(e)) / 2,
	rotateX: (e) => ga(pa(Math.atan2(e[6], e[5]))),
	rotateY: (e) => ga(pa(Math.atan2(-e[2], e[0]))),
	rotateZ: _a,
	rotate: _a,
	skewX: (e) => pa(Math.atan(e[4])),
	skewY: (e) => pa(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function ro(e) {
	return +!!e.includes("scale");
}
function io(e, t) {
	if (!e || e === "none") return ro(t);
	let n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u), r, i;
	if (n) r = no, i = n;
	else {
		let t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
		r = ha, i = t;
	}
	if (!i) return ro(t);
	let a = r[t], o = i[1].split(",").map(oo);
	return typeof a == "function" ? a(o) : o[a];
}
var ao = (e, t) => {
	let { transform: n = "none" } = getComputedStyle(e);
	return io(n, t);
};
function oo(e) {
	return parseFloat(e.trim());
}
// node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs
var so = [
	"transformPerspective",
	"x",
	"y",
	"z",
	"translateX",
	"translateY",
	"translateZ",
	"scale",
	"scaleX",
	"scaleY",
	"rotate",
	"rotateX",
	"rotateY",
	"rotateZ",
	"skew",
	"skewX",
	"skewY"
], co = /* @__PURE__ */ new Set([...so, "pathRotation"]), lo = (e) => e === st || e === M, uo = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), fo = so.filter((e) => !uo.has(e));
function po(e) {
	let t = [];
	return fo.forEach((n) => {
		let r = e.getValue(n);
		r !== void 0 && (t.push([n, r.get()]), r.set(+!!n.startsWith("scale")));
	}), t;
}
var I = {
	width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }) => {
		let i = e.max - e.min;
		return r === "border-box" ? i : i - parseFloat(t) - parseFloat(n);
	},
	height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }) => {
		let i = e.max - e.min;
		return r === "border-box" ? i : i - parseFloat(t) - parseFloat(n);
	},
	top: (e, { top: t }) => parseFloat(t),
	left: (e, { left: t }) => parseFloat(t),
	bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
	right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
	x: (e, { transform: t }) => io(t, "x"),
	y: (e, { transform: t }) => io(t, "y")
};
I.translateX = I.x, I.translateY = I.y;
// node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs
var mo = /* @__PURE__ */ new Set(), ho = !1, go = !1, _o = !1;
function es() {
	if (go) {
		let e = Array.from(mo).filter((e) => e.needsMeasurement), t = new Set(e.map((e) => e.element)), n = /* @__PURE__ */ new Map();
		t.forEach((e) => {
			let t = po(e);
			t.length && (n.set(e, t), e.render());
		}), e.forEach((e) => e.measureInitialState()), t.forEach((e) => {
			e.render();
			let t = n.get(e);
			t && t.forEach(([t, n]) => {
				e.getValue(t)?.set(n);
			});
		}), e.forEach((e) => e.measureEndState()), e.forEach((e) => {
			e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY);
		});
	}
	ho = go = !1, mo.forEach((e) => e.complete(_o)), mo.clear();
}
function ts() {
	mo.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (go = !0);
	});
}
function ns() {
	_o = !0, ts(), es(), _o = !1;
}
var rs = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (mo.add(this), ho || (ho = !0, k.read(ts), k.resolveKeyframes(es))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = n.readValue(t, a);
				r != null && (e[0] = r);
			}
			e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]);
		}
		fa(e);
	}
	setFinalKeyframe() {}
	measureInitialState() {}
	renderEndStyles() {}
	measureEndState() {}
	complete(e = !1) {
		this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), mo.delete(this);
	}
	cancel() {
		this.state === "scheduled" && (mo.delete(this), this.state = "pending");
	}
	resume() {
		this.state === "pending" && this.scheduleResolve();
	}
}, is = (e) => e.startsWith("--");
// node_modules/motion-dom/dist/es/render/dom/style-set.mjs
function as(e, t, n) {
	is(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var os = {};
// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function ss(e, t) {
	let n = /* @__PURE__ */ s(e);
	return () => os[t] ?? n();
}
// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var cs = /* @__PURE__ */ ss(() => window.ScrollTimeline !== void 0, "scrollTimeline"), ls = /* @__PURE__ */ ss(() => window.ViewTimeline !== void 0, "viewTimeline"), us = /*@__PURE__*/ ss(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), ds = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, fs = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ ds([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ ds([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ ds([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ ds([
		.33,
		1.53,
		.69,
		.99
	])
};
// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function ps(e, t) {
	if (e) return typeof e == "function" ? us() ? ti(e, t) : "ease-out" : /* @__PURE__ */ oe(e) ? ds(e) : Array.isArray(e) ? e.map((e) => ps(e, t) || fs.easeOut) : fs[e];
}
// node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
function ms(e, t, n, { delay: r = 0, duration: i = 300, repeat: a = 0, repeatType: o = "loop", ease: s = "easeOut", times: c } = {}, l = void 0) {
	let u = { [t]: n };
	c && (u.offset = c);
	let d = ps(s, i);
	Array.isArray(d) && (u.easing = d);
	let f = {
		delay: r,
		duration: i,
		easing: Array.isArray(d) ? "linear" : d,
		fill: "both",
		iterations: a + 1,
		direction: o === "reverse" ? "alternate" : "normal"
	};
	return l && (f.pseudoElement = l), e.animate(u, f);
}
// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function hs(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/apply-generator.mjs
function gs({ type: e, ...t }) {
	return hs(e) && us() ? e.applyToOptions(t) : (t.duration ??= 300, t.ease ??= "easeOut", t);
}
// node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
var _s = class extends la {
	constructor(e) {
		if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e) return;
		let { element: t, name: n, keyframes: r, pseudoElement: i, allowFlatten: a = !1, finalKeyframe: o, onComplete: s } = e;
		this.isPseudoElement = !!i, this.allowFlatten = a, this.options = e, e.type;
		let c = gs(e);
		this.animation = ms(t, n, r, c, i), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
			if (this.finishedTime = this.time, !i) {
				let e = oa(r, this.options, o, this.speed);
				this.updateMotionValue && this.updateMotionValue(e), as(t, n, e), this.animation.cancel();
			}
			s?.(), this.notifyFinished();
		};
	}
	play() {
		this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
	}
	pause() {
		this.animation.pause();
	}
	complete() {
		this.animation.finish?.();
	}
	cancel() {
		try {
			this.animation.cancel();
		} catch {}
	}
	stop() {
		if (this.isStopped) return;
		this.isStopped = !0;
		let { state: e } = this;
		e !== "idle" && e !== "finished" && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
	}
	commitStyles() {
		let e = this.options?.element;
		!this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
	}
	get duration() {
		let e = this.animation.effect?.getComputedTiming?.().duration || 0;
		return /* @__PURE__ */ p(Number(e));
	}
	get iterationDuration() {
		let { delay: e = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ p(e);
	}
	get time() {
		return /* @__PURE__ */ p(Number(this.animation.currentTime) || 0);
	}
	set time(e) {
		let t = this.finishedTime !== null;
		this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ f(e), t && this.animation.pause();
	}
	get speed() {
		return this.animation.playbackRate;
	}
	set speed(e) {
		e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
	}
	get state() {
		return this.finishedTime === null ? this.animation.playState : "finished";
	}
	get startTime() {
		return this.manualStartTime ?? Number(this.animation.startTime);
	}
	set startTime(e) {
		this.manualStartTime = this.animation.startTime = e;
	}
	attachTimeline({ timeline: e, rangeStart: t, rangeEnd: n, observe: r }) {
		return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, e && cs() ? (this.animation.timeline = e, t && (this.animation.rangeStart = t), n && (this.animation.rangeEnd = n), c) : r(this);
	}
}, ec = {
	anticipate: E,
	backInOut: T,
	circInOut: ee
};
function tc(e) {
	typeof e.ease == "string" && e.ease in ec && (e.ease = ec[e.ease]);
}
// node_modules/motion-dom/dist/es/animation/NativeAnimationExtended.mjs
var nc = 10, rc = class extends _s {
	constructor(e) {
		tc(e), ca(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
	}
	updateMotionValue(e) {
		let { motionValue: t, onUpdate: r, onComplete: i, element: a, ...o } = this.options;
		if (!t) return;
		if (e !== void 0) {
			t.set(e);
			return;
		}
		let s = new da({
			...o,
			autoplay: !1
		}), c = Math.max(nc, A.now() - this.startTime), l = n(0, nc, c - nc), u = s.sample(c).value, { name: d } = this.options;
		a && d && as(a, d, u), t.setWithVelocity(s.sample(Math.max(0, c - l)).value, u, l), s.stop();
	}
}, ic = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (P.test(e) || e === "0") && !e.startsWith("url("));
// node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function ac(e) {
	let t = e[0];
	if (e.length === 1) return !0;
	for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function oc(e, t, n, r) {
	let i = e[0];
	if (i === null) return !1;
	if (t === "display" || t === "visibility") return !0;
	let a = e[e.length - 1], o = ic(i, t), s = ic(a, t);
	return `${t}${i}${a}${o ? a : i}`, !o || !s ? !1 : ac(e) || (n === "spring" || hs(n)) && r;
}
// node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function sc(e) {
	e.duration = 0, e.type = "keyframes";
}
// node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
var cc = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform",
	"backgroundColor"
]), lc = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function uc(e) {
	for (let t = 0; t < e.length; t++) if (typeof e[t] == "string" && lc.test(e[t])) return !0;
	return !1;
}
// node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs
var dc = /* @__PURE__ */ new Set([
	"color",
	"backgroundColor",
	"outlineColor",
	"fill",
	"stroke",
	"borderColor",
	"borderTopColor",
	"borderRightColor",
	"borderBottomColor",
	"borderLeftColor"
]), fc = /*@__PURE__*/ s(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function pc(e) {
	let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, type: o, keyframes: s } = e, c = t?.owner?.current;
	if (!(c instanceof HTMLElement) && !(c instanceof SVGElement)) return !1;
	let { onUpdate: l, transformTemplate: u } = t.owner.getProps();
	return fc() && n && (cc.has(n) || dc.has(n) && uc(s)) && (n !== "transform" || !u) && !l && !r && i !== "mirror" && a !== 0 && o !== "inertia";
}
// node_modules/motion-dom/dist/es/animation/AsyncMotionValueAnimation.mjs
var mc = 40, hc = class extends la {
	constructor({ autoplay: e = !0, delay: t = 0, type: n = "keyframes", repeat: r = 0, repeatDelay: i = 0, repeatType: a = "loop", keyframes: o, name: s, motionValue: c, element: l, ...u }) {
		super(), this.stop = () => {
			this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
		}, this.createdAt = A.now();
		let d = {
			autoplay: e,
			delay: t,
			type: n,
			repeat: r,
			repeatDelay: i,
			repeatType: a,
			name: s,
			motionValue: c,
			element: l,
			...u
		}, f = l?.KeyframeResolver || rs;
		this.keyframeResolver = new f(o, (e, t, n) => this.onKeyframesResolved(e, t, d, !n), s, c, l), this.keyframeResolver?.scheduleResolve();
	}
	onKeyframesResolved(e, t, n, i) {
		this.keyframeResolver = void 0;
		let { name: a, type: o, velocity: s, delay: l, isHandoff: u, onUpdate: d } = n;
		this.resolvedAt = A.now();
		let f = !0;
		oc(e, a, o, s) || (f = !1, (r.instantAnimations || !l) && d?.(oa(e, n, t)), e[0] = e[e.length - 1], sc(n), n.repeat = 0);
		let p = {
			startTime: i ? this.resolvedAt && this.resolvedAt - this.createdAt > mc ? this.resolvedAt : this.createdAt : void 0,
			finalKeyframe: t,
			...n,
			keyframes: e
		}, m = f && !u && pc(p), h = p.motionValue?.owner?.current, g;
		if (m) try {
			g = new rc({
				...p,
				element: h
			});
		} catch {
			g = new da(p);
		}
		else g = new da(p);
		g.finished.then(() => {
			this.notifyFinished();
		}).catch(c), this.pendingTimeline &&= (this.stopTimeline = g.attachTimeline(this.pendingTimeline), void 0), this._animation = g;
	}
	get finished() {
		return this._animation ? this.animation.finished : this._finished;
	}
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
	get animation() {
		return this._animation || (this.keyframeResolver?.resume(), ns()), this._animation;
	}
	get duration() {
		return this.animation.duration;
	}
	get iterationDuration() {
		return this.animation.iterationDuration;
	}
	get time() {
		return this.animation.time;
	}
	set time(e) {
		this.animation.time = e;
	}
	get speed() {
		return this.animation.speed;
	}
	get state() {
		return this.animation.state;
	}
	set speed(e) {
		this.animation.speed = e;
	}
	get startTime() {
		return this.animation.startTime;
	}
	attachTimeline(e) {
		return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop();
	}
	play() {
		this.animation.play();
	}
	pause() {
		this.animation.pause();
	}
	complete() {
		this.animation.complete();
	}
	cancel() {
		this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
	}
}, gc = class {
	constructor(e) {
		this.stop = () => this.runAll("stop"), this.animations = e.filter(Boolean);
	}
	get finished() {
		return Promise.all(this.animations.map((e) => e.finished));
	}
	getAll(e) {
		return this.animations[0][e];
	}
	setAll(e, t) {
		for (let n = 0; n < this.animations.length; n++) this.animations[n][e] = t;
	}
	attachTimeline(e) {
		let t = this.animations.map((t) => t.attachTimeline(e));
		return () => {
			t.forEach((e, t) => {
				e && e(), this.animations[t].stop();
			});
		};
	}
	get time() {
		return this.getAll("time");
	}
	set time(e) {
		this.setAll("time", e);
	}
	get speed() {
		return this.getAll("speed");
	}
	set speed(e) {
		this.setAll("speed", e);
	}
	get state() {
		return this.getAll("state");
	}
	get startTime() {
		return this.getAll("startTime");
	}
	get duration() {
		return _c(this.animations, "duration");
	}
	get iterationDuration() {
		return _c(this.animations, "iterationDuration");
	}
	runAll(e) {
		this.animations.forEach((t) => t[e]());
	}
	play() {
		this.runAll("play");
	}
	pause() {
		this.runAll("pause");
	}
	cancel() {
		this.runAll("cancel");
	}
	complete() {
		this.runAll("complete");
	}
};
function _c(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r][t];
		i !== null && i > n && (n = i);
	}
	return n;
}
// node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var el = class extends gc {
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
}, tl = 30, nl = (e) => !isNaN(parseFloat(e)), rl = { current: void 0 }, il = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (e) => {
			let t = A.now();
			if (this.updatedAt !== t && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(e), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents)) for (let e of this.dependents) e.dirty();
		}, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = A.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = nl(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return this.on("change", e);
	}
	on(e, t) {
		this.events[e] || (this.events[e] = new d());
		let n = this.events[e].add(t);
		return e === "change" ? () => {
			n(), k.read(() => {
				this.events.change.getSize() || this.stop();
			});
		} : n;
	}
	clearListeners() {
		for (let e in this.events) this.events[e].clear();
	}
	attach(e, t) {
		this.passiveEffect = e, this.stopPassiveEffect = t;
	}
	set(e) {
		this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
	}
	setWithVelocity(e, t, n) {
		this.set(t), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - n;
	}
	jump(e, t = !0) {
		this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, t && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
	}
	dirty() {
		this.events.change?.notify(this.current);
	}
	addDependent(e) {
		this.dependents ||= /* @__PURE__ */ new Set(), this.dependents.add(e);
	}
	removeDependent(e) {
		this.dependents && this.dependents.delete(e);
	}
	get() {
		return rl.current && rl.current.push(this), this.current;
	}
	getPrevious() {
		return this.prev;
	}
	getVelocity() {
		let e = A.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > tl) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, tl);
		return /* @__PURE__ */ m(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
	}
	start(e) {
		return this.stop(), new Promise((t) => {
			this.hasAnimated = !0, this.animation = e(t), this.events.animationStart && this.events.animationStart.notify();
		}).then(() => {
			this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
		});
	}
	stop() {
		this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
	}
	isAnimating() {
		return !!this.animation;
	}
	clearAnimation() {
		delete this.animation;
	}
	destroy() {
		this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
	}
};
function L(e, t) {
	return new il(e, t);
}
// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function al(e, t) {
	if (e?.inherit && t) {
		let { inherit: n, ...r } = e;
		return {
			...t,
			...r
		};
	}
	return e;
}
// node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
function ol(e, t) {
	let n = e?.[t] ?? e?.default ?? e;
	return n === e ? n : al(n, e);
}
// node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var sl = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, cl = (e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}), ll = {
	type: "keyframes",
	duration: .8
}, ul = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, dl = (e, { keyframes: t }) => t.length > 2 ? ll : co.has(e) ? e.startsWith("scale") ? cl(t[1]) : sl : ul, fl = /* @__PURE__ */ new Set([
	"when",
	"delay",
	"delayChildren",
	"staggerChildren",
	"staggerDirection",
	"repeat",
	"repeatType",
	"repeatDelay",
	"from",
	"elapsed"
]);
function pl(e) {
	for (let t in e) if (!fl.has(t)) return !0;
	return !1;
}
// node_modules/motion-dom/dist/es/animation/interfaces/motion-value.mjs
var ml = (e, t, n, i = {}, a, o) => (s) => {
	let c = ol(i, e) || {}, l = c.delay || i.delay || 0, { elapsed: u = 0 } = i;
	u -= /* @__PURE__ */ f(l);
	let d = {
		keyframes: Array.isArray(n) ? n : [null, n],
		ease: "easeOut",
		velocity: t.getVelocity(),
		...c,
		delay: -u,
		onUpdate: (e) => {
			t.set(e), c.onUpdate && c.onUpdate(e);
		},
		onComplete: () => {
			s(), c.onComplete && c.onComplete();
		},
		name: e,
		motionValue: t,
		element: o ? void 0 : a
	};
	pl(c) || Object.assign(d, dl(e, d)), d.duration &&= /* @__PURE__ */ f(d.duration), d.repeatDelay &&= /* @__PURE__ */ f(d.repeatDelay), d.from !== void 0 && (d.keyframes[0] = d.from);
	let p = !1;
	if ((d.type === !1 || d.duration === 0 && !d.repeatDelay) && (sc(d), d.delay === 0 && (p = !0)), (r.instantAnimations || r.skipAnimations || a?.shouldSkipAnimations || c.skipAnimations) && (p = !0, sc(d), d.delay = 0), d.allowFlatten = !c.type && !c.ease, p && !o && t.get() !== void 0) {
		let e = oa(d.keyframes, c);
		if (e !== void 0) {
			k.update(() => {
				d.onUpdate(e), d.onComplete();
			});
			return;
		}
	}
	return c.isSync ? new da(d) : new hc(d);
}, hl = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function gl(e) {
	let t = hl.exec(e);
	if (!t) return [,];
	let [, n, r, i] = t;
	return [`--${n ?? r}`, i];
}
function _l(e, t, n = 1) {
	`${e}`;
	let [r, a] = gl(e);
	if (!r) return;
	let o = window.getComputedStyle(t).getPropertyValue(r);
	if (o) {
		let e = o.trim();
		return i(e) ? parseFloat(e) : e;
	}
	return it(a) ? _l(a, t, n + 1) : a;
}
// node_modules/motion-dom/dist/es/render/utils/resolve-variants.mjs
function eu(e) {
	let t = [{}, {}];
	return e?.values.forEach((e, n) => {
		t[0][n] = e.get(), t[1][n] = e.getVelocity();
	}), t;
}
function tu(e, t, n, r) {
	if (typeof t == "function") {
		let [i, a] = eu(r);
		t = t(n === void 0 ? e.custom : n, i, a);
	}
	if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
		let [i, a] = eu(r);
		t = t(n === void 0 ? e.custom : n, i, a);
	}
	return t;
}
// node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var nu = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...so
]), ru = (e) => Array.isArray(e);
// node_modules/motion-dom/dist/es/render/utils/setters.mjs
function iu(e, t, n) {
	e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, L(n));
}
function au(e) {
	return ru(e) ? e[e.length - 1] || 0 : e;
}
function ou(e, t) {
	let { transitionEnd: n = {}, transition: r = {}, ...i } = function(e, t, n) {
		let r = e.getProps();
		return tu(r, t, r.custom, e);
	}(e, t) || {};
	i = {
		...i,
		...n
	};
	for (let t in i) iu(e, t, au(i[t]));
}
// node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs
var R = (e) => !!(e && e.getVelocity);
// node_modules/motion-dom/dist/es/value/will-change/add-will-change.mjs
function su(e, t) {
	let n = e.getValue("willChange");
	if (R(n) && n.add) return n.add(t);
	if (!n && r.WillChange) {
		let n = new r.WillChange("auto");
		e.addValue("willChange", n), n.add(t);
	}
}
// node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function cu(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
var lu = "data-" + cu("framerAppearId");
// node_modules/motion-dom/dist/es/animation/optimized-appear/get-appear-id.mjs
function uu(e) {
	return e.props[lu];
}
// node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs
function du({ protectedKeys: e, needsAnimating: t }, n) {
	let r = e.hasOwnProperty(n) && t[n] !== !0;
	return t[n] = !1, r;
}
function fu(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
	let { transition: a, transitionEnd: o, ...s } = t, c = e.getDefaultTransition();
	a = a ? al(a, c) : c;
	let l = a?.reduceMotion, u = a?.skipAnimations;
	r && (a = r);
	let d = [], f = i && e.animationState && e.animationState.getState()[i], p = a?.path;
	p && p.animateVisualElement(e, s, a, n, d);
	for (let t in s) {
		let r = e.getValue(t, e.latestValues[t] ?? null), i = s[t];
		if (i === void 0 || f && du(f, t)) continue;
		let o = {
			delay: n,
			...ol(a || {}, t)
		};
		u && (o.skipAnimations = !0);
		let c = r.get();
		if (c !== void 0 && !r.isAnimating() && !Array.isArray(i) && i === c && !o.velocity) {
			k.update(() => r.set(i));
			continue;
		}
		let p = !1;
		if (window.MotionHandoffAnimation) {
			let n = uu(e);
			if (n) {
				let e = window.MotionHandoffAnimation(n, t, k);
				e !== null && (o.startTime = e, p = !0);
			}
		}
		su(e, t);
		let m = l ?? e.shouldReduceMotion;
		r.start(ml(t, r, i, m && nu.has(t) ? { type: !1 } : o, e, p));
		let h = r.animation;
		h && d.push(h);
	}
	if (o) {
		let t = () => k.update(() => {
			o && ou(e, o);
		});
		d.length ? Promise.all(d).then(t) : t();
	}
	return d;
}
// node_modules/motion-dom/dist/es/value/types/auto.mjs
var pu = {
	test: (e) => e === "auto",
	parse: (e) => e
}, mu = (e) => (t) => t.test(e), hu = [
	st,
	M,
	nn,
	j,
	an,
	rn,
	pu
], gu = (e) => hu.find(mu(e));
// node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function _u(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || o(e);
}
// node_modules/motion-dom/dist/es/value/types/complex/filter.mjs
var ed = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function td(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match(dt) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!ed.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var nd = /\b([a-z-]*)\(.*?\)/gu, rd = {
	...P,
	getAnimatableNone: (e) => {
		let t = e.match(nd);
		return t ? t.map(td).join(" ") : e;
	}
}, id = {
	...P,
	getAnimatableNone: (e) => {
		let t = P.parse(e);
		return P.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
			...e,
			alpha: 1
		} : e));
	}
}, ad = {
	...st,
	transform: Math.round
}, od = {
	borderWidth: M,
	borderTopWidth: M,
	borderRightWidth: M,
	borderBottomWidth: M,
	borderLeftWidth: M,
	borderRadius: M,
	borderTopLeftRadius: M,
	borderTopRightRadius: M,
	borderBottomRightRadius: M,
	borderBottomLeftRadius: M,
	width: M,
	maxWidth: M,
	height: M,
	maxHeight: M,
	top: M,
	right: M,
	bottom: M,
	left: M,
	inset: M,
	insetBlock: M,
	insetBlockStart: M,
	insetBlockEnd: M,
	insetInline: M,
	insetInlineStart: M,
	insetInlineEnd: M,
	padding: M,
	paddingTop: M,
	paddingRight: M,
	paddingBottom: M,
	paddingLeft: M,
	paddingBlock: M,
	paddingBlockStart: M,
	paddingBlockEnd: M,
	paddingInline: M,
	paddingInlineStart: M,
	paddingInlineEnd: M,
	margin: M,
	marginTop: M,
	marginRight: M,
	marginBottom: M,
	marginLeft: M,
	marginBlock: M,
	marginBlockStart: M,
	marginBlockEnd: M,
	marginInline: M,
	marginInlineStart: M,
	marginInlineEnd: M,
	fontSize: M,
	backgroundPositionX: M,
	backgroundPositionY: M,
	rotate: j,
	pathRotation: j,
	rotateX: j,
	rotateY: j,
	rotateZ: j,
	scale: lt,
	scaleX: lt,
	scaleY: lt,
	scaleZ: lt,
	skew: j,
	skewX: j,
	skewY: j,
	distance: M,
	translateX: M,
	translateY: M,
	translateZ: M,
	x: M,
	y: M,
	z: M,
	perspective: M,
	transformPerspective: M,
	opacity: ct,
	originX: on,
	originY: on,
	originZ: M,
	zIndex: ad,
	fillOpacity: ct,
	strokeOpacity: ct,
	numOctaves: ad
}, sd = {
	...od,
	color: N,
	backgroundColor: N,
	outlineColor: N,
	fill: N,
	stroke: N,
	borderColor: N,
	borderTopColor: N,
	borderRightColor: N,
	borderBottomColor: N,
	borderLeftColor: N,
	filter: rd,
	WebkitFilter: rd,
	mask: id,
	WebkitMask: id
}, cd = (e) => sd[e], ld = /*@__PURE__*/ new Set([rd, id]);
function ud(e, t) {
	let n = cd(e);
	return ld.has(n) || (n = P), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0;
}
// node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var dd = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function fd(e, t, n) {
	let r = 0, i;
	for (; r < e.length && !i;) {
		let t = e[r];
		typeof t == "string" && !dd.has(t) && hn(t).values.length && (i = e[r]), r++;
	}
	if (i && n) for (let r of t) e[r] = ud(n, i);
}
// node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var pd = class extends rs {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i, !0);
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t || !t.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), it(r))) {
				let i = _l(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !nu.has(n) || e.length !== 2) return;
		let [r, i] = e, a = gu(r), o = gu(i);
		if (ot(r) !== ot(i) && I[n]) this.needsMeasurement = !0;
		else if (a !== o) {
			if (lo(a) && lo(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else I[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || _u(e[t])) && n.push(t);
		n.length && fd(e, n, t);
	}
	measureInitialState() {
		let { element: e, unresolvedKeyframes: t, name: n } = this;
		if (!e || !e.current) return;
		n === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = I[n](e.measureViewportBox(), window.getComputedStyle(e.current)), t[0] = this.measuredOrigin;
		let r = t[t.length - 1];
		r !== void 0 && e.getValue(n, r).jump(r, !1);
	}
	measureEndState() {
		let { element: e, name: t, unresolvedKeyframes: n } = this;
		if (!e || !e.current) return;
		let r = e.getValue(t);
		r && r.jump(this.measuredOrigin, !1);
		let i = n.length - 1, a = n[i];
		n[i] = I[t](e.measureViewportBox(), window.getComputedStyle(e.current)), a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a), this.removedTransforms?.length && this.removedTransforms.forEach(([t, n]) => {
			e.getValue(t).set(n);
		}), this.resolveNoneKeyframes();
	}
}, md = [
	"borderTopLeftRadius",
	"borderTopRightRadius",
	"borderBottomRightRadius",
	"borderBottomLeftRadius"
];
// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function hd(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = document;
		t && (r = t.current);
		let i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
// node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
var gd = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
// node_modules/motion-dom/dist/es/utils/is-html-element.mjs
function _d(e) {
	return a(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
// node_modules/motion-dom/dist/es/frameloop/microtask.mjs
var { schedule: ef, cancel: tf } = /* @__PURE__ */ pe(queueMicrotask, !1);
// node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function nf(e) {
	return a(e) && "ownerSVGElement" in e;
}
// node_modules/motion-dom/dist/es/resize/handle-element.mjs
var rf = /* @__PURE__ */ new WeakMap(), af, of = (e, t, n) => (r, i) => i && i[0] ? i[0][e + "Size"] : nf(r) && "getBBox" in r ? r.getBBox()[t] : r[n], sf = /*@__PURE__*/ of("inline", "width", "offsetWidth"), cf = /*@__PURE__*/ of("block", "height", "offsetHeight");
function lf({ target: e, borderBoxSize: t }) {
	rf.get(e)?.forEach((n) => {
		n(e, {
			get width() {
				return sf(e, t);
			},
			get height() {
				return cf(e, t);
			}
		});
	});
}
function uf(e) {
	e.forEach(lf);
}
function df(e, t) {
	af || typeof ResizeObserver < "u" && (af = new ResizeObserver(uf));
	let n = hd(e);
	return n.forEach((e) => {
		let n = rf.get(e);
		n || (n = /* @__PURE__ */ new Set(), rf.set(e, n)), n.add(t), af?.observe(e);
	}), () => {
		n.forEach((e) => {
			let n = rf.get(e);
			n?.delete(t), n?.size || af?.unobserve(e);
		});
	};
}
// node_modules/motion-dom/dist/es/resize/handle-window.mjs
var ff = /* @__PURE__ */ new Set(), pf;
function mf() {
	pf = () => {
		let e = {
			get width() {
				return window.innerWidth;
			},
			get height() {
				return window.innerHeight;
			}
		};
		ff.forEach((t) => t(e));
	}, window.addEventListener("resize", pf);
}
// node_modules/motion-dom/dist/es/scroll/observe.mjs
function hf(e, t) {
	let n, r = () => {
		let { currentTime: r } = t, i = (r === null ? 0 : r.value) / 100;
		n !== i && e(i), n = i;
	};
	return k.preUpdate(r, !0), () => me(r);
}
// node_modules/motion-dom/dist/es/utils/stagger.mjs
function gf(e, t) {
	if (e === "first") return 0;
	{
		let n = t - 1;
		return e === "last" ? n : n / 2;
	}
}
function _f(e = .1, { startDelay: t = 0, from: n = 0, ease: r } = {}) {
	return (i, a) => {
		let o = typeof n == "number" ? n : gf(n, a), s = e * Math.abs(o - i);
		if (r) {
			let t = a * e;
			s = le(r)(s / t) * t;
		}
		return t + s;
	};
}
// node_modules/motion-dom/dist/es/value/types/utils/find.mjs
var ep = [
	...hu,
	N,
	P
], tp = (e) => ep.find(mu(e)), np = () => ({
	min: 0,
	max: 0
}), rp = () => ({
	x: np(),
	y: np()
}), ip = /* @__PURE__ */ new WeakMap(), ap = [
	"initial",
	"animate",
	"whileInView",
	"whileFocus",
	"whileHover",
	"whileTap",
	"whileDrag",
	"exit"
];
// node_modules/motion-dom/dist/es/render/utils/is-controlling-variants.mjs
function op(e) {
	var t;
	return typeof (t = e.animate) == "object" && !!t && typeof t.start == "function" || ap.some((t) => {
		var n = e[t];
		return typeof n == "string" || Array.isArray(n);
	});
}
function sp(e) {
	return !!(op(e) || e.variants);
}
// node_modules/motion-dom/dist/es/render/utils/motion-values.mjs
function cp(e, t, n) {
	for (let r in t) {
		let i = t[r], a = n[r];
		if (R(i)) e.addValue(r, i);
		else if (R(a)) e.addValue(r, L(i, { owner: e }));
		else if (a !== i) {
			if (e.hasValue(r)) {
				let t = e.getValue(r);
				t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i);
			} else {
				let t = e.getStaticValue(r);
				e.addValue(r, L(t === void 0 ? i : t, { owner: e }));
			}
		}
	}
	for (let r in n) t[r] === void 0 && e.removeValue(r);
	return t;
}
// node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs
var lp = { current: null }, up = { current: !1 }, dp = typeof window < "u";
function fp() {
	if (up.current = !0, dp) {
		if (window.matchMedia) {
			let e = window.matchMedia("(prefers-reduced-motion)"), t = () => lp.current = e.matches;
			e.addEventListener("change", t), t();
		} else lp.current = !1;
	}
}
// node_modules/motion-dom/dist/es/render/VisualElement.mjs
var pp = [
	"AnimationStart",
	"AnimationComplete",
	"Update",
	"BeforeLayoutMeasure",
	"LayoutMeasure",
	"LayoutAnimationStart",
	"LayoutAnimationComplete"
], mp = {}, hp = class {
	scrapeMotionValuesFromProps(e, t, n) {
		return {};
	}
	constructor({ parent: e, props: t, presenceContext: n, reducedMotionConfig: r, skipAnimations: i, blockInitialAnimation: a, visualState: o }, s = {}) {
		this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = rs, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
			this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
		}, this.renderScheduledAt = 0, this.scheduleRender = () => {
			let e = A.now();
			this.renderScheduledAt < e && (this.renderScheduledAt = e, k.render(this.render, !1, !0));
		};
		let { latestValues: c, renderState: l } = o;
		this.latestValues = c, this.baseTarget = { ...c }, this.initialValues = t.initial ? { ...c } : {}, this.renderState = l, this.parent = e, this.props = t, this.presenceContext = n, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = r, this.skipAnimationsConfig = i, this.options = s, this.blockInitialAnimation = !!a, this.isControllingVariants = op(t), this.isVariantNode = sp(t), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
		let { willChange: u, ...d } = this.scrapeMotionValuesFromProps(t, {}, this);
		for (let e in d) {
			let t = d[e];
			c[e] !== void 0 && R(t) && t.set(c[e]);
		}
	}
	mount(e) {
		if (this.hasBeenMounted) for (let e in this.initialValues) this.values.get(e)?.jump(this.initialValues[e]), this.latestValues[e] = this.initialValues[e];
		this.current = e, ip.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((e, t) => this.bindToMotionValue(t, e)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (up.current || fp(), this.shouldReduceMotion = lp.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
	}
	unmount() {
		this.projection && this.projection.unmount(), me(this.notifyUpdate), me(this.render), this.valueSubscriptions.forEach((e) => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
		for (let e in this.events) this.events[e].clear();
		for (let e in this.features) {
			let t = this.features[e];
			t && (t.unmount(), t.isMounted = !1);
		}
		this.current = null;
	}
	addChild(e) {
		this.children.add(e), this.enteringChildren ??= /* @__PURE__ */ new Set(), this.enteringChildren.add(e);
	}
	removeChild(e) {
		this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e);
	}
	bindToMotionValue(e, t) {
		if (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(), t.accelerate && cc.has(e) && this.current instanceof HTMLElement) {
			let { factory: n, keyframes: r, times: i, ease: a, duration: o } = t.accelerate, s = new _s({
				element: this.current,
				name: e,
				keyframes: r,
				times: i,
				ease: a,
				duration: /* @__PURE__ */ f(o)
			}), c = n(s);
			this.valueSubscriptions.set(e, () => {
				c(), s.cancel();
			});
			return;
		}
		let n = co.has(e);
		n && this.onBindTransform && this.onBindTransform();
		let r = t.on("change", (t) => {
			this.latestValues[e] = t, this.props.onUpdate && k.preRender(this.notifyUpdate), n && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
		}), i;
		typeof window < "u" && window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, e, t)), this.valueSubscriptions.set(e, () => {
			r(), i && i();
		});
	}
	sortNodePosition(e) {
		return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current);
	}
	updateFeatures() {
		let e = "animation";
		for (e in mp) {
			let t = mp[e];
			if (!t) continue;
			let { isEnabled: n, Feature: r } = t;
			if (!this.features[e] && r && n(this.props) && (this.features[e] = new r(this)), this.features[e]) {
				let t = this.features[e];
				t.isMounted ? t.update() : (t.mount(), t.isMounted = !0);
			}
		}
	}
	triggerBuild() {
		this.build(this.renderState, this.latestValues, this.props);
	}
	measureViewportBox() {
		return this.current ? this.measureInstanceViewportBox(this.current, this.props) : rp();
	}
	getStaticValue(e) {
		return this.latestValues[e];
	}
	setStaticValue(e, t) {
		this.latestValues[e] = t;
	}
	update(e, t) {
		(e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = t;
		for (let t = 0; t < pp.length; t++) {
			let n = pp[t];
			this.propEventSubscriptions[n] && (this.propEventSubscriptions[n](), delete this.propEventSubscriptions[n]);
			let r = e["on" + n];
			r && (this.propEventSubscriptions[n] = this.on(n, r));
		}
		this.prevMotionValues = cp(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
	}
	getProps() {
		return this.props;
	}
	getVariant(e) {
		return this.props.variants ? this.props.variants[e] : void 0;
	}
	getDefaultTransition() {
		return this.props.transition;
	}
	getTransformPagePoint() {
		return this.props.transformPagePoint;
	}
	getClosestVariantNode() {
		return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
	}
	addVariantChild(e) {
		let t = this.getClosestVariantNode();
		if (t) return t.variantChildren && t.variantChildren.add(e), () => t.variantChildren.delete(e);
	}
	addValue(e, t) {
		let n = this.values.get(e);
		t !== n && (n && this.removeValue(e), this.bindToMotionValue(e, t), this.values.set(e, t), this.latestValues[e] = t.get());
	}
	removeValue(e) {
		this.values.delete(e);
		let t = this.valueSubscriptions.get(e);
		t && (t(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
	}
	hasValue(e) {
		return this.values.has(e);
	}
	getValue(e, t) {
		if (this.props.values && this.props.values[e]) return this.props.values[e];
		let n = this.values.get(e);
		return n === void 0 && t !== void 0 && (n = L(t === null ? void 0 : t, { owner: this }), this.addValue(e, n)), n;
	}
	readValue(e, t) {
		let n = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
		return n != null && (typeof n == "string" && (i(n) || o(n)) ? n = parseFloat(n) : !tp(n) && P.test(t) && (n = ud(e, t)), this.setBaseTarget(e, R(n) ? n.get() : n)), R(n) ? n.get() : n;
	}
	setBaseTarget(e, t) {
		this.baseTarget[e] = t;
	}
	getBaseTarget(e) {
		let { initial: t } = this.props, n;
		if (typeof t == "string" || typeof t == "object") {
			let r = tu(this.props, t, this.presenceContext?.custom);
			r && (n = r[e]);
		}
		if (t && n !== void 0) return n;
		let r = this.getBaseTargetFromProps(this.props, e);
		return r !== void 0 && !R(r) ? r : this.initialValues[e] !== void 0 && n === void 0 ? void 0 : this.baseTarget[e];
	}
	on(e, t) {
		return this.events[e] || (this.events[e] = new d()), this.events[e].add(t);
	}
	notify(e, ...t) {
		this.events[e] && this.events[e].notify(...t);
	}
	scheduleRenderMicrotask() {
		ef.render(this.render);
	}
}, gp = class extends hp {
	constructor() {
		super(...arguments), this.KeyframeResolver = pd;
	}
	sortInstanceNodePosition(e, t) {
		return e.compareDocumentPosition(t) & 2 ? 1 : -1;
	}
	getBaseTargetFromProps(e, t) {
		let n = e.style;
		return n ? n[t] : void 0;
	}
	removeValueFromRenderState(e, { vars: t, style: n }) {
		delete t[e], delete n[e];
	}
	handleChildMotionValue() {
		this.childSubscription && (this.childSubscription(), delete this.childSubscription);
		let { children: e } = this.props;
		R(e) && (this.childSubscription = e.on("change", (e) => {
			this.current && (this.current.textContent = `${e}`);
		}));
	}
};
// node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function _p({ top: e, left: t, right: n, bottom: r }) {
	return {
		x: {
			min: t,
			max: n
		},
		y: {
			min: e,
			max: r
		}
	};
}
function em(e, t) {
	if (!t) return e;
	let n = t({
		x: e.left,
		y: e.top
	}), r = t({
		x: e.right,
		y: e.bottom
	});
	return {
		top: n.y,
		left: n.x,
		bottom: r.y,
		right: r.x
	};
}
// node_modules/motion-dom/dist/es/projection/utils/measure.mjs
function tm(e, t) {
	return _p(em(e.getBoundingClientRect(), t));
}
// node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs
var nm = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, rm = so.length;
function im(e, t, n) {
	let r = "", i = !0;
	for (let a = 0; a < rm; a++) {
		let o = so[a], s = e[o];
		if (s === void 0) continue;
		let c = !0;
		if (typeof s == "number") c = s === +!!o.startsWith("scale");
		else {
			let e = parseFloat(s);
			c = o.startsWith("scale") ? e === 1 : e === 0;
		}
		if (!c || n) {
			let e = gd(s, od[o]);
			if (!c) {
				i = !1;
				let t = nm[o] || o;
				r += `${t}(${e}) `;
			}
			n && (t[o] = e);
		}
	}
	let a = e.pathRotation;
	return a && (i = !1, r += `rotate(${gd(a, od.pathRotation)}) `), r = r.trim(), n ? r = n(t, i ? "" : r) : i && (r = "none"), r;
}
// node_modules/motion-dom/dist/es/render/html/utils/build-styles.mjs
function am(e, t, n) {
	let { style: r, vars: i, transformOrigin: a } = e, o = !1, s = !1;
	for (let e in t) {
		let n = t[e];
		if (co.has(e)) o = !0;
		else if (nt(e)) i[e] = n;
		else {
			let t = gd(n, od[e]);
			e.startsWith("origin") ? (s = !0, a[e] = t) : r[e] = t;
		}
	}
	if (t.transform || (o || n ? r.transform = im(t, e.transform, n) : r.transform &&= "none"), s) {
		let { originX: e = "50%", originY: t = "50%", originZ: n = 0 } = a;
		r.transformOrigin = `${e} ${t} ${n}`;
	}
}
// node_modules/motion-dom/dist/es/render/html/utils/render.mjs
function om(e, { style: t, vars: n }, r, i) {
	let a = e.style, o;
	for (o in t) a[o] = t[o];
	for (o in i?.applyProjectionStyles(a, r), n) a.setProperty(o, n[o]);
}
// node_modules/motion-dom/dist/es/projection/styles/scale-border-radius.mjs
function sm(e, t) {
	return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
var cm = { correct: (e, t) => {
	if (!t.target) return e;
	if (typeof e == "string") {
		if (M.test(e)) e = parseFloat(e);
		else return e;
	}
	return `${sm(e, t.target.x)}% ${sm(e, t.target.y)}%`;
} }, lm = { correct: (e, { treeScale: t, projectionDelta: n }) => {
	let r = e, i = P.parse(e);
	if (i.length > 5) return r;
	let a = P.createTransformer(e), o = typeof i[0] == "number" ? 0 : 1, s = n.x.scale * t.x, c = n.y.scale * t.y;
	i[0 + o] /= s, i[1 + o] /= c;
	let l = ir(s, c, .5);
	return typeof i[2 + o] == "number" && (i[2 + o] /= l), typeof i[3 + o] == "number" && (i[3 + o] /= l), a(i);
} }, um = {
	borderRadius: {
		...cm,
		applyTo: [...md]
	},
	borderTopLeftRadius: cm,
	borderTopRightRadius: cm,
	borderBottomLeftRadius: cm,
	borderBottomRightRadius: cm,
	boxShadow: lm
};
// node_modules/motion-dom/dist/es/render/utils/is-forced-motion-value.mjs
function dm(e, { layout: t, layoutId: n }) {
	return co.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!um[e] || e === "opacity");
}
// node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs
function fm(e, t, n) {
	let r = e.style, i = t?.style, a = {};
	if (!r) return a;
	for (let t in r) (R(r[t]) || i && R(i[t]) || dm(t, e) || n?.getValue(t)?.liveStyle !== void 0) && (a[t] = r[t]);
	return a;
}
// node_modules/motion-dom/dist/es/render/html/HTMLVisualElement.mjs
function pm(e) {
	return window.getComputedStyle(e);
}
var mm = class extends gp {
	constructor() {
		super(...arguments), this.type = "html", this.renderInstance = om;
	}
	mount(e) {
		e.style, super.mount(e);
	}
	readValueFromInstance(e, t) {
		if (co.has(t)) return this.projection?.isProjecting ? ro(t) : ao(e, t);
		{
			let n = pm(e), r = (nt(t) ? n.getPropertyValue(t) : n[t]) || 0;
			return typeof r == "string" ? r.trim() : r;
		}
	}
	measureInstanceViewportBox(e, { transformPagePoint: t }) {
		return tm(e, t);
	}
	build(e, t, n) {
		am(e, t, n.transformTemplate);
	}
	scrapeMotionValuesFromProps(e, t, n) {
		return fm(e, t, n);
	}
};
// node_modules/motion-dom/dist/es/render/object/ObjectVisualElement.mjs
function hm(e, t) {
	return e in t;
}
var gm = class extends hp {
	constructor() {
		super(...arguments), this.type = "object";
	}
	readValueFromInstance(e, t) {
		if (hm(t, e)) {
			let n = e[t];
			if (typeof n == "string" || typeof n == "number") return n;
		}
	}
	getBaseTargetFromProps() {}
	removeValueFromRenderState(e, t) {
		delete t.output[e];
	}
	measureInstanceViewportBox() {
		return rp();
	}
	build(e, t) {
		Object.assign(e.output, t);
	}
	renderInstance(e, { output: t }) {
		Object.assign(e, t);
	}
	sortInstanceNodePosition() {
		return 0;
	}
}, _m = {
	offset: "stroke-dashoffset",
	array: "stroke-dasharray"
}, eh = {
	offset: "strokeDashoffset",
	array: "strokeDasharray"
};
function th(e, t, n = 1, r = 0, i = !0) {
	e.pathLength = 1;
	let a = i ? _m : eh;
	e[a.offset] = `${-r}`, e[a.array] = `${t} ${n}`;
}
// node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var nh = [
	"offsetDistance",
	"offsetPath",
	"offsetRotate",
	"offsetAnchor"
];
function rh(e, { attrX: t, attrY: n, attrScale: r, pathLength: i, pathSpacing: a = 1, pathOffset: o = 0, ...s }, c, l, u) {
	if (am(e, s, l), c) {
		e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
		return;
	}
	e.attrs = e.style, e.style = {};
	let { attrs: d, style: f } = e;
	d.transform && (f.transform = d.transform, delete d.transform), (f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%", delete d.transformOrigin), f.transform && (f.transformBox = u?.transformBox ?? "fill-box", delete d.transformBox);
	for (let e of nh) d[e] !== void 0 && (f[e] = d[e], delete d[e]);
	t !== void 0 && (d.x = t), n !== void 0 && (d.y = n), r !== void 0 && (d.scale = r), i !== void 0 && th(d, i, a, o, !1);
}
// node_modules/motion-dom/dist/es/render/svg/utils/camel-case-attrs.mjs
var ih = /* @__PURE__ */ new Set([
	"baseFrequency",
	"diffuseConstant",
	"kernelMatrix",
	"kernelUnitLength",
	"keySplines",
	"keyTimes",
	"limitingConeAngle",
	"markerHeight",
	"markerWidth",
	"numOctaves",
	"targetX",
	"targetY",
	"surfaceScale",
	"specularConstant",
	"specularExponent",
	"stdDeviation",
	"tableValues",
	"viewBox",
	"gradientTransform",
	"pathLength",
	"startOffset",
	"textLength",
	"lengthAdjust"
]), ah = (e) => typeof e == "string" && e.toLowerCase() === "svg";
// node_modules/motion-dom/dist/es/render/svg/utils/render.mjs
function oh(e, t, n, r) {
	om(e, t, void 0, r);
	for (let n in t.attrs) e.setAttribute(ih.has(n) ? n : cu(n), t.attrs[n]);
}
// node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs
function sh(e, t, n) {
	let r = fm(e, t, n);
	for (let n in e) if (R(e[n]) || R(t[n])) {
		let t = so.indexOf(n) === -1 ? n : "attr" + n.charAt(0).toUpperCase() + n.substring(1);
		r[t] = e[n];
	}
	return r;
}
// node_modules/motion-dom/dist/es/render/svg/SVGVisualElement.mjs
var ch = class extends gp {
	constructor() {
		super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = rp;
	}
	getBaseTargetFromProps(e, t) {
		return e[t];
	}
	readValueFromInstance(e, t) {
		if (co.has(t)) {
			let e = cd(t);
			return e && e.default || 0;
		}
		return t = ih.has(t) ? t : cu(t), e.getAttribute(t);
	}
	scrapeMotionValuesFromProps(e, t, n) {
		return sh(e, t, n);
	}
	build(e, t, n) {
		rh(e, t, this.isSVGTag, n.transformTemplate, n.style);
	}
	renderInstance(e, t, n, r) {
		oh(e, t, n, r);
	}
	mount(e) {
		this.isSVGTag = ah(e.tagName), super.mount(e);
	}
};
// node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
function lh(e) {
	return typeof e == "object" && !Array.isArray(e);
}
// node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
function uh(e, t, n, r) {
	return e == null ? [] : typeof e == "string" && lh(t) ? hd(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((e) => e != null) : [e];
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
function dh(e, t, n) {
	return e * (t + 1) + n * t;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
function fh(e, t, n, r) {
	return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : r.get(t) ?? e;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
function ph(e, n, r) {
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		a.at > n && a.at < r && (t(e, a), i--);
	}
}
function mh(e, t, n, r, i, a) {
	ph(e, i, a);
	for (let o = 0; o < t.length; o++) e.push({
		value: t[o],
		at: ir(i, a, r[o]),
		easing: /* @__PURE__ */ ae(n, o)
	});
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
function hh(e, t, n = 0) {
	let r = t + 1 + t * n;
	for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
// node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
function gh(e, t) {
	return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
// node_modules/framer-motion/dist/es/animation/sequence/create.mjs
var _h = "easeInOut", eg = 20;
function tg(e, { defaultTransition: t = {}, ...n } = {}, r, i) {
	let a = t.duration || .3, o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = {}, l = /* @__PURE__ */ new Map(), d = 0, p = 0, m = 0;
	for (let n = 0; n < e.length; n++) {
		let o = e[n];
		if (typeof o == "string") {
			l.set(o, p);
			continue;
		}
		if (!Array.isArray(o)) {
			l.set(o.name, fh(p, o.at, d, l));
			continue;
		}
		let [u, h, g = {}] = o;
		g.at !== void 0 && (p = fh(p, g.at, d, l));
		let _ = 0, v = (e, n, r, o = 0, s = 0) => {
			let c = ig(e), { delay: l = 0, times: u = ra(c), type: d = t.type || "keyframes", repeat: h, repeatType: g, repeatDelay: v = 0, ...y } = n, { ease: b = t.ease || "easeOut", duration: x } = n, C = typeof l == "function" ? l(o, s) : l, w = c.length, T = hs(d) ? d : i?.[d || "keyframes"];
			if (w <= 2 && T) {
				let e = 100;
				if (w === 2 && sg(c)) {
					let t = c[1] - c[0];
					e = Math.abs(t);
				}
				let n = {
					...t,
					...y
				};
				x !== void 0 && (n.duration = /* @__PURE__ */ f(x));
				let r = ii(n, e, T);
				b = r.ease, x = r.duration;
			}
			x ??= a;
			let E = p + C;
			u.length === 1 && u[0] === 0 && (u[1] = 1);
			let D = u.length - c.length;
			if (D > 0 && na(u, D), c.length === 1 && c.unshift(null), h && `${h}${eg}`, h && h < eg) {
				let e = x > 0 ? v / x : 0;
				x = dh(x, h, v);
				let t = [...c], n = [...u];
				b = Array.isArray(b) ? [...b] : [b];
				let r = [...b], i = g === "reverse" || g === "mirror", a = t, o = r;
				i && (a = [...t].reverse(), g === "reverse" && (o = [...r].reverse().map((e) => typeof e == "function" ? /* @__PURE__ */ S(e) : e)));
				for (let s = 0; s < h; s++) {
					let l = i && s % 2 == 0, d = l ? a : t, f = l ? o : r, p = (s + 1) * (1 + e);
					e > 0 && (c.push(c[c.length - 1]), u.push(p), b.push("linear")), c.push(...d);
					for (let e = 0; e < d.length; e++) u.push(n[e] + p), b.push(e === 0 ? "linear" : /* @__PURE__ */ ae(f, e - 1));
				}
				hh(u, h, e);
			}
			let O = E + x;
			mh(r, c, b, u, E, O), _ = Math.max(C + x, _), m = Math.max(O, m);
		};
		if (R(u)) {
			let e = ng(u, s);
			v(h, g, rg("default", e));
		} else {
			let e = uh(u, h, r, c), t = e.length;
			for (let n = 0; n < t; n++) {
				h = h, g = g;
				let r = ng(e[n], s);
				for (let e in h) v(h[e], ag(g, e), rg(e, r), n, t);
			}
		}
		d = p, p += _;
	}
	return s.forEach((e, r) => {
		for (let i in e) {
			let a = e[i];
			a.sort(gh);
			let s = [], c = [], l = [];
			for (let e = 0; e < a.length; e++) {
				let { at: t, value: n, easing: r } = a[e];
				s.push(n), c.push(/* @__PURE__ */ u(0, m, t)), l.push(r || "easeOut");
			}
			c[0] !== 0 && (c.unshift(0), s.unshift(s[0]), l.unshift(_h)), c[c.length - 1] !== 1 && (c.push(1), s.push(null)), o.has(r) || o.set(r, {
				keyframes: {},
				transition: {}
			});
			let d = o.get(r);
			d.keyframes[i] = s;
			let { type: f, ...p } = t;
			d.transition[i] = {
				...p,
				duration: m,
				ease: l,
				times: c,
				...n
			};
		}
	}), o;
}
function ng(e, t) {
	return !t.has(e) && t.set(e, {}), t.get(e);
}
function rg(e, t) {
	return t[e] || (t[e] = []), t[e];
}
function ig(e) {
	return Array.isArray(e) ? e : [e];
}
function ag(e, t) {
	return e && e[t] ? {
		...e,
		...e[t]
	} : { ...e };
}
var og = (e) => typeof e == "number", sg = (e) => e.every(og);
// node_modules/framer-motion/dist/es/animation/utils/create-visual-element.mjs
function cg(e) {
	let t = {
		presenceContext: null,
		props: {},
		visualState: {
			renderState: {
				transform: {},
				transformOrigin: {},
				style: {},
				vars: {},
				attrs: {}
			},
			latestValues: {}
		}
	}, n = nf(e) && !(nf(e) && e.tagName === "svg") ? new ch(t) : new mm(t);
	n.mount(e), ip.set(e, n);
}
function lg(e) {
	let t = new gm({
		presenceContext: null,
		props: {},
		visualState: {
			renderState: { output: {} },
			latestValues: {}
		}
	});
	t.mount(e), ip.set(e, t);
}
function ug(e, t, n, r) {
	let i = [];
	if (function(e, t) {
		return R(e) || typeof e == "number" || typeof e == "string" && !lh(t);
	}(e, t)) i.push(function(e, t, n) {
		let r = R(e) ? e : L(e);
		return r.start(ml("", r, t, n)), r.animation;
	}(e, lh(t) && t.default || t, n && (n.default || n)));
	else {
		if (e == null) return i;
		let a = uh(e, t, r), o = a.length;
		for (let e = 0; e < o; e++) {
			let r = a[e], s = r instanceof Element ? cg : lg;
			ip.has(r) || s(r);
			let c = ip.get(r), l = { ...n };
			"delay" in l && typeof l.delay == "function" && (l.delay = l.delay(e, o)), i.push(...fu(c, {
				...t,
				transition: l
			}, {}));
		}
	}
	return i;
}
// node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
function dg(e, t, n) {
	let r = [];
	return tg(e.map((e) => {
		if (Array.isArray(e) && typeof e[0] == "function") {
			let t = e[0], n = L(0);
			return n.on("change", t), e.length === 1 ? [n, [0, 1]] : e.length === 2 ? [
				n,
				[0, 1],
				e[1]
			] : [
				n,
				e[1],
				e[2]
			];
		}
		return e;
	}), t, n, { spring: mi }).forEach(({ keyframes: e, transition: t }, n) => {
		r.push(...ug(n, e, t));
	}), r;
}
var z = function(e = {}) {
	let { scope: n, reduceMotion: r, skipAnimations: i } = e;
	return function(e, a, o) {
		let s = [], c, l = {};
		if (r !== void 0 && (l.reduceMotion = r), i !== void 0 && (l.skipAnimations = i), Array.isArray(e) && e.some(Array.isArray)) {
			let { onComplete: t, ...r } = a || {};
			typeof t == "function" && (c = t), s = dg(e, {
				...l,
				...r
			}, n);
		} else {
			let { onComplete: t, ...r } = o || {};
			typeof t == "function" && (c = t), s = ug(e, a, {
				...l,
				...r
			}, n);
		}
		let u = new el(s);
		return c && u.finished.then(c), n && (n.animations.push(u), u.finished.then(() => {
			t(n.animations, u);
		})), u;
	};
}();
// node_modules/framer-motion/dist/es/render/dom/scroll/utils/can-use-native-timeline.mjs
function fg(e) {
	return typeof window > "u" ? !1 : e ? ls() : cs();
}
// node_modules/framer-motion/dist/es/render/dom/scroll/info.mjs
var pg = 50, mg = () => ({
	current: 0,
	offset: [],
	progress: 0,
	scrollLength: 0,
	targetOffset: 0,
	targetLength: 0,
	containerLength: 0,
	velocity: 0
}), hg = () => ({
	time: 0,
	x: mg(),
	y: mg()
}), gg = {
	x: {
		length: "Width",
		position: "Left"
	},
	y: {
		length: "Height",
		position: "Top"
	}
};
function _g(e, t, n, r) {
	let i = n[t], { length: a, position: o } = gg[t], s = i.current, c = n.time;
	i.current = Math.abs(e[`scroll${o}`]), i.scrollLength = e[`scroll${a}`] - e[`client${a}`], i.offset.length = 0, i.offset[0] = 0, i.offset[1] = i.scrollLength, i.progress = /* @__PURE__ */ u(0, i.scrollLength, i.current);
	let l = r - c;
	i.velocity = l > pg ? 0 : /* @__PURE__ */ m(i.current - s, l);
}
// node_modules/framer-motion/dist/es/render/dom/scroll/offsets/inset.mjs
function e_(e, t) {
	let n = {
		x: 0,
		y: 0
	}, r = e;
	for (; r && r !== t;) if (_d(r)) n.x += r.offsetLeft, n.y += r.offsetTop, r = r.offsetParent;
	else if (r.tagName === "svg") {
		let e = r.getBoundingClientRect();
		r = r.parentElement;
		let t = r.getBoundingClientRect();
		n.x += e.left - t.left, n.y += e.top - t.top;
	} else if (r instanceof SVGGraphicsElement) {
		let { x: e, y: t } = r.getBBox();
		n.x += e, n.y += t;
		let i = null, a = r.parentNode;
		for (; !i;) a.tagName === "svg" && (i = a), a = r.parentNode;
		r = i;
	} else break;
	return n;
}
// node_modules/framer-motion/dist/es/render/dom/scroll/offsets/edge.mjs
var t_ = {
	start: 0,
	center: .5,
	end: 1
};
function n_(e, t, n = 0) {
	let r = 0;
	if (e in t_ && (e = t_[e]), typeof e == "string") {
		let t = parseFloat(e);
		e.endsWith("px") ? r = t : e.endsWith("%") ? e = t / 100 : e.endsWith("vw") ? r = t / 100 * document.documentElement.clientWidth : e.endsWith("vh") ? r = t / 100 * document.documentElement.clientHeight : e = t;
	}
	return typeof e == "number" && (r = t * e), n + r;
}
// node_modules/framer-motion/dist/es/render/dom/scroll/offsets/offset.mjs
var r_ = [0, 0];
function i_(e, t, n, r) {
	let i = Array.isArray(e) ? e : r_, a = 0, o = 0;
	return typeof e == "number" ? i = [e, e] : typeof e == "string" && (e = e.trim(), i = e.includes(" ") ? e.split(" ") : [e, t_[e] ? e : "0"]), a = n_(i[0], n, r), o = n_(i[1], t), a - o;
}
// node_modules/framer-motion/dist/es/render/dom/scroll/offsets/presets.mjs
var a_ = {
	Enter: [[0, 1], [1, 1]],
	Exit: [[0, 0], [1, 0]],
	Any: [[1, 0], [0, 1]],
	All: [[0, 0], [1, 1]]
}, o_ = {
	x: 0,
	y: 0
};
function s_(e, t, r) {
	var i;
	let { offset: a = a_.All } = r, { target: o = e, axis: s = "y" } = r, c = s === "y" ? "height" : "width", l = o === e ? o_ : e_(o, e), u = o === e ? {
		width: e.scrollWidth,
		height: e.scrollHeight
	} : (i = o, "getBBox" in i && i.tagName !== "svg" ? i.getBBox() : {
		width: i.clientWidth,
		height: i.clientHeight
	}), d = {
		width: e.clientWidth,
		height: e.clientHeight
	};
	t[s].offset.length = 0;
	let f = !t[s].interpolate, p = a.length;
	for (let e = 0; e < p; e++) {
		let n = i_(a[e], d[c], u[c], l[s]);
		!f && n !== t[s].interpolatorOffsets[e] && (f = !0), t[s].offset[e] = n;
	}
	f && (t[s].interpolate = ta(t[s].offset, ra(a), { clamp: !1 }), t[s].interpolatorOffsets = [...t[s].offset]), t[s].progress = n(0, 1, t[s].interpolate(t[s].current));
}
// node_modules/framer-motion/dist/es/render/dom/scroll/on-scroll-handler.mjs
function c_(e, t = e, n) {
	if (n.x.targetOffset = 0, n.y.targetOffset = 0, t !== e) {
		let r = t;
		for (; r && r !== e;) n.x.targetOffset += r.offsetLeft, n.y.targetOffset += r.offsetTop, r = r.offsetParent;
	}
	n.x.targetLength = t === e ? t.scrollWidth : t.clientWidth, n.y.targetLength = t === e ? t.scrollHeight : t.clientHeight, n.x.containerLength = e.clientWidth, n.y.containerLength = e.clientHeight;
}
function l_(e, t, n, r = {}) {
	return {
		measure: (t) => {
			c_(e, r.target, n), function(e, t, n) {
				_g(e, "x", t, n), _g(e, "y", t, n), t.time = n;
			}(e, n, t), (r.offset || r.target) && s_(e, n, r);
		},
		notify: () => t(n)
	};
}
// node_modules/framer-motion/dist/es/render/dom/scroll/track.mjs
var u_ = /* @__PURE__ */ new WeakMap(), d_ = /* @__PURE__ */ new WeakMap(), f_ = /* @__PURE__ */ new WeakMap(), p_ = /* @__PURE__ */ new WeakMap(), m_ = /* @__PURE__ */ new WeakMap(), h_ = (e) => e === document.scrollingElement ? window : e;
function g_(e, { container: t = document.scrollingElement, trackContentSize: n = !1, ...r } = {}) {
	if (!t) return c;
	let i = f_.get(t);
	i || (i = /* @__PURE__ */ new Set(), f_.set(t, i));
	let a = l_(t, e, hg(), r);
	if (i.add(a), !u_.has(t)) {
		let e = () => {
			for (let e of i) e.measure(he.timestamp);
			k.preUpdate(n);
		}, n = () => {
			for (let e of i) e.notify();
		}, r = () => k.read(e);
		u_.set(t, r);
		let a = h_(t);
		window.addEventListener("resize", r), t !== document.documentElement && d_.set(t, function(e, t) {
			return typeof e == "function" ? function(e) {
				return ff.add(e), pf || mf(), () => {
					ff.delete(e), !ff.size && typeof pf == "function" && (window.removeEventListener("resize", pf), pf = void 0);
				};
			}(e) : df(e, t);
		}(t, r)), a.addEventListener("scroll", r), r();
	}
	if (n && !m_.has(t)) {
		let e = u_.get(t), n = {
			width: t.scrollWidth,
			height: t.scrollHeight
		};
		p_.set(t, n);
		let r = k.read(() => {
			let r = t.scrollWidth, i = t.scrollHeight;
			(n.width !== r || n.height !== i) && (e(), n.width = r, n.height = i);
		}, !0);
		m_.set(t, r);
	}
	let o = u_.get(t);
	return k.read(o, !1, !0), () => {
		me(o);
		let e = f_.get(t);
		if (!e || (e.delete(a), e.size)) return;
		let n = u_.get(t);
		u_.delete(t), n && (h_(t).removeEventListener("scroll", n), d_.get(t)?.(), window.removeEventListener("resize", n));
		let r = m_.get(t);
		r && (me(r), m_.delete(t)), p_.delete(t);
	};
}
// node_modules/framer-motion/dist/es/render/dom/scroll/utils/offset-to-range.mjs
var __ = [
	[a_.Enter, "entry"],
	[a_.Exit, "exit"],
	[a_.Any, "cover"],
	[a_.All, "contain"]
], e1 = {
	start: 0,
	end: 1
};
function t1(e) {
	let t = e.trim().split(/\s+/);
	if (t.length !== 2) return;
	let n = e1[t[0]], r = e1[t[1]];
	if (n !== void 0 && r !== void 0) return [n, r];
}
function n1(e) {
	if (e.length !== 2) return;
	let t = [];
	for (let n of e) if (Array.isArray(n)) t.push(n);
	else if (typeof n == "string") {
		let e = t1(n);
		if (!e) return;
		t.push(e);
	} else return;
	return t;
}
function r1(e, t) {
	let n = n1(e);
	if (!n) return !1;
	for (let e = 0; e < 2; e++) {
		let r = n[e], i = t[e];
		if (r[0] !== i[0] || r[1] !== i[1]) return !1;
	}
	return !0;
}
function i1(e) {
	if (!e) return {
		rangeStart: "contain 0%",
		rangeEnd: "contain 100%"
	};
	for (let [t, n] of __) if (r1(e, t)) return {
		rangeStart: `${n} 0%`,
		rangeEnd: `${n} 100%`
	};
}
// node_modules/framer-motion/dist/es/render/dom/scroll/utils/get-timeline.mjs
var a1 = /* @__PURE__ */ new Map();
function o1(e) {
	let t = { value: 0 };
	return {
		currentTime: t,
		cancel: g_((n) => {
			t.value = n[e.axis].progress * 100;
		}, e)
	};
}
function s1({ source: e, container: t, ...n }) {
	let { axis: r } = n;
	e && (t = e);
	let i = a1.get(t);
	i || (i = /* @__PURE__ */ new Map(), a1.set(t, i));
	let a = n.target ?? "self", o = i.get(a);
	o || (o = {}, i.set(a, o));
	let s = r + (n.offset ?? []).join(",");
	return o[s] || (n.target && fg(n.target) ? i1(n.offset) ? o[s] = new ViewTimeline({
		subject: n.target,
		axis: r
	}) : o[s] = o1({
		container: t,
		...n
	}) : fg() ? o[s] = new ScrollTimeline({
		source: t,
		axis: r
	}) : o[s] = o1({
		container: t,
		...n
	})), o[s];
}
// node_modules/framer-motion/dist/es/render/dom/scroll/index.mjs
function c1(e, { axis: t = "y", container: n = document.scrollingElement, ...r } = {}) {
	if (!n) return c;
	let i = {
		axis: t,
		container: n,
		...r
	};
	return typeof e == "function" ? function(e, t) {
		return e.length === 2 || t && (t.target || t.offset) ? g_((n) => {
			e(n[t.axis].progress, n);
		}, t) : hf(e, s1(t));
	}(e, i) : function(e, t) {
		let n = s1(t), r = t.target ? i1(t.offset) : void 0, i = t.target ? fg(t.target) && !!r : fg();
		return e.attachTimeline({
			timeline: i ? n : void 0,
			...r && i && {
				rangeStart: r.rangeStart,
				rangeEnd: r.rangeEnd
			},
			observe: (e) => (e.pause(), hf((t) => {
				e.time = e.iterationDuration * t;
			}, n))
		});
	}(e, i);
}
// node_modules/framer-motion/dist/es/render/dom/viewport/index.mjs
var l1 = {
	some: 0,
	all: 1
};
function u1(e, t, { root: n, margin: r, amount: i = "some" } = {}) {
	let a = hd(e), o = /* @__PURE__ */ new WeakMap(), s = new IntersectionObserver((e) => {
		e.forEach((e) => {
			let n = o.get(e.target);
			if (e.isIntersecting !== !!n) {
				if (e.isIntersecting) {
					let n = t(e.target, e);
					typeof n == "function" ? o.set(e.target, n) : s.unobserve(e.target);
				} else typeof n == "function" && (n(e), o.delete(e.target));
			}
		});
	}, {
		root: n,
		rootMargin: r,
		threshold: typeof i == "number" ? i : l1[i]
	});
	return a.forEach((e) => s.observe(e)), () => s.disconnect();
}
// src/juice/tokens.ts
var B = {
	instant: .1,
	quick: .18,
	base: .28,
	slow: .5,
	lazy: .9
}, V = {
	standard: [
		.2,
		0,
		0,
		1
	],
	enter: [
		0,
		0,
		.2,
		1
	],
	exit: [
		.4,
		0,
		1,
		1
	],
	emphasised: [
		.3,
		0,
		0,
		1.2
	]
}, H = {
	snappy: {
		type: "spring",
		stiffness: 520,
		damping: 32,
		mass: .8
	},
	gentle: {
		type: "spring",
		stiffness: 220,
		damping: 26
	},
	bouncy: {
		type: "spring",
		stiffness: 420,
		damping: 14
	},
	heavy: {
		type: "spring",
		stiffness: 160,
		damping: 30,
		mass: 1.6
	}
}, d1 = {
	nudge: 2,
	small: 6,
	medium: 16,
	large: 40
}, U = {
	blackcurrant: "#000000",
	dragonfruit: "#D525D9",
	guava: "#F53688",
	tangerine: "#FF923D",
	lemon: "#FFD43B"
};
`${U.lemon}${U.tangerine}${U.guava}${U.dragonfruit}`;
// src/juice/effects.ts
var W = (e) => getComputedStyle(e).getPropertyValue("--juice-accent").trim() || U.guava, G = (e) => e.hasAttribute("data-juice-self") ? e : e.firstElementChild ?? e, K = (e) => {
	getComputedStyle(e).position === "static" && (e.style.position = "relative");
};
function q(e, t, n) {
	return e.addEventListener(t, n), () => e.removeEventListener(t, n);
}
function J(e, t = 2) {
	let n = G(e), r = document.createElement("div");
	return r.setAttribute("aria-hidden", "true"), Object.assign(r.style, {
		position: "absolute",
		inset: "0",
		pointerEvents: "none",
		overflow: "hidden",
		zIndex: String(t),
		borderRadius: getComputedStyle(n).borderRadius
	}), K(e), e.appendChild(r), r;
}
var Y = (e) => {
	let t = document.createElement("div");
	return t.setAttribute("aria-hidden", "true"), Object.assign(t.style, {
		position: "absolute",
		inset: "0",
		pointerEvents: "none",
		overflow: "visible",
		zIndex: "3"
	}), K(e), e.appendChild(t), t;
}, X = (e, t) => {
	let n = e.getBoundingClientRect();
	return {
		x: t.clientX - n.left,
		y: t.clientY - n.top,
		w: n.width,
		h: n.height
	};
}, f1 = (e) => {
	let t = J(e), n = document.createElement("div");
	Object.assign(n.style, {
		position: "absolute",
		top: "-20%",
		bottom: "-20%",
		width: "45%",
		left: "0",
		background: "linear-gradient(100deg, transparent, rgb(255 255 255 / 0.55), transparent)",
		transform: "translateX(-160%) skewX(-12deg)"
	}), t.appendChild(n);
	let r = q(e, "pointerenter", () => {
		z(n, { transform: ["translateX(-160%) skewX(-12deg)", "translateX(330%) skewX(-12deg)"] }, {
			duration: .8,
			ease: [
				.2,
				0,
				0,
				1
			]
		});
	});
	return () => {
		r(), t.remove();
	};
}, p1 = (e) => {
	let t = J(e), n = W(e);
	t.style.opacity = "0", t.style.transition = "opacity 200ms";
	let r = q(e, "pointermove", (r) => {
		let i = X(e, r);
		t.style.background = `radial-gradient(240px circle at ${i.x}px ${i.y}px, color-mix(in srgb, ${n} 22%, transparent), transparent 70%)`;
	}), i = q(e, "pointerenter", () => t.style.opacity = "1"), a = q(e, "pointerleave", () => t.style.opacity = "0");
	return () => {
		r(), i(), a(), t.remove();
	};
}, m1 = (e) => {
	let t = J(e);
	Object.assign(t.style, {
		opacity: "0",
		transition: "opacity 250ms",
		mixBlendMode: "color-dodge",
		background: "linear-gradient(115deg, transparent 20%, #ff8ad8 32%, #7cf9ff 42%, #ffe27a 52%, #a78bfa 62%, transparent 75%)",
		backgroundSize: "250% 250%"
	});
	let n = document.createElement("div");
	Object.assign(n.style, {
		position: "absolute",
		inset: "0",
		mixBlendMode: "overlay"
	}), t.appendChild(n);
	let r = q(e, "pointermove", (r) => {
		let i = X(e, r), a = i.x / i.w * 100, o = i.y / i.h * 100;
		t.style.backgroundPosition = `${a}% ${o}%`, n.style.background = `radial-gradient(circle at ${a}% ${o}%, rgb(255 255 255 / 0.7), transparent 45%)`;
	}), i = q(e, "pointerenter", () => t.style.opacity = "0.75"), a = q(e, "pointerleave", () => t.style.opacity = "0");
	return () => {
		r(), i(), a(), t.remove();
	};
}, h1 = (e) => {
	let t = G(e), n = parseFloat(getComputedStyle(t).borderTopLeftRadius) || 0, r = document.createElement("div");
	r.setAttribute("aria-hidden", "true"), Object.assign(r.style, {
		position: "absolute",
		inset: "-1.5px",
		padding: "1.5px",
		borderRadius: `${n + 1.5}px`,
		pointerEvents: "none",
		zIndex: "2",
		overflow: "hidden",
		opacity: "0",
		transition: "opacity 250ms",
		WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
		WebkitMaskComposite: "xor",
		mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"
	});
	let i = document.createElement("div");
	Object.assign(i.style, {
		position: "absolute",
		left: "50%",
		top: "50%",
		width: "200%",
		aspectRatio: "1",
		translate: "-50% -50%",
		background: `conic-gradient(from 0deg, transparent 0 65%, ${U.dragonfruit}, ${U.guava}, ${U.tangerine}, ${U.lemon}, transparent 92%)`
	}), r.appendChild(i), K(e), e.appendChild(r);
	let a = z(i, { rotate: [0, 360] }, {
		duration: 2.4,
		ease: "linear",
		repeat: 1e400
	}), o = q(e, "pointerenter", () => r.style.opacity = "1"), s = q(e, "pointerleave", () => r.style.opacity = "0");
	return () => {
		a.stop(), o(), s(), r.remove();
	};
}, g1 = (e) => {
	let t = document.createElement("span");
	t.setAttribute("aria-hidden", "true"), Object.assign(t.style, {
		position: "absolute",
		left: "0",
		right: "0",
		bottom: "-2px",
		height: "2px",
		borderRadius: "2px",
		background: W(e),
		transform: "scaleX(0)",
		transformOrigin: "left",
		pointerEvents: "none"
	}), K(e), e.appendChild(t);
	let n = q(e, "pointerenter", () => {
		t.style.transformOrigin = "left", z(t, { transform: "scaleX(1)" }, {
			duration: .3,
			ease: [
				.2,
				0,
				0,
				1
			]
		});
	}), r = q(e, "pointerleave", () => {
		t.style.transformOrigin = "right", z(t, { transform: "scaleX(0)" }, { duration: .25 });
	});
	return () => {
		n(), r(), t.remove();
	};
}, _1 = (e) => (t) => {
	let n = G(t), r = getComputedStyle(n).borderRadius, i = q(t, "pointerenter", () => {
		z(n, { borderRadius: `${e(parseFloat(r) || 0, n.offsetHeight)}px` }, H.gentle);
	}), a = q(t, "pointerleave", () => z(n, { borderRadius: r }, H.gentle));
	return () => {
		i(), a(), n.style.borderRadius = "";
	};
}, e0 = (e) => {
	let t = e.querySelector("svg") ?? G(e).lastElementChild;
	if (!t) return () => {};
	let n = q(e, "pointerenter", () => z(t, { x: 4 }, H.snappy)), r = q(e, "pointerleave", () => z(t, { x: 0 }, H.snappy));
	return () => {
		n(), r();
	};
}, t0 = (e, t) => `<svg width="${e}" height="${e}" viewBox="0 0 24 24"><path fill="${t}" d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z"/></svg>`, n0 = (e) => {
	let t = Y(e), n, r = [
		U.lemon,
		"#ffffff",
		U.tangerine,
		W(e)
	], i = () => {
		let n = e.getBoundingClientRect(), i = document.createElement("span"), a = 8 + Math.random() * 10;
		i.innerHTML = t0(a, r[Math.floor(Math.random() * r.length)]), Object.assign(i.style, {
			position: "absolute",
			left: `${Math.random() * n.width - a / 2}px`,
			top: `${Math.random() * n.height - a / 2}px`,
			display: "block",
			lineHeight: "0"
		}), t.appendChild(i), z(i, {
			scale: [
				0,
				1,
				0
			],
			rotate: [0, 90]
		}, {
			duration: .8,
			ease: "easeInOut"
		}).then(() => i.remove());
	}, a = q(e, "pointerenter", () => {
		i(), n = window.setInterval(i, 140);
	}), o = q(e, "pointerleave", () => window.clearInterval(n));
	return () => {
		window.clearInterval(n), a(), o(), t.remove();
	};
}, r0 = (e) => {
	let t = Y(e), n = [
		U.dragonfruit,
		U.guava,
		U.tangerine,
		U.lemon,
		"#ffffff"
	], r = q(e, "pointerdown", (r) => {
		let i = X(e, r);
		for (let e = 0; e < 18; e++) {
			let r = document.createElement("span"), a = Math.random() * Math.PI * 2, o = 40 + Math.random() * 70;
			Object.assign(r.style, {
				position: "absolute",
				left: `${i.x}px`,
				top: `${i.y}px`,
				width: "6px",
				height: "9px",
				borderRadius: "2px",
				background: n[e % n.length]
			}), t.appendChild(r);
			let s = Math.cos(a) * o, c = Math.sin(a) * o;
			z(r, {
				x: [
					0,
					s,
					s * 1.1
				],
				y: [
					0,
					c,
					c + 60
				],
				rotate: [0, 360 * (Math.random() > .5 ? 1 : -1)],
				opacity: [
					1,
					1,
					0
				]
			}, {
				duration: .9,
				ease: [
					.2,
					.6,
					.4,
					1
				]
			}).then(() => r.remove());
		}
	});
	return () => {
		r(), t.remove();
	};
}, i0 = (e) => {
	let t = J(e), n = q(e, "pointerdown", (n) => {
		let r = X(e, n), i = Math.max(r.w, r.h) * 2.4, a = document.createElement("span");
		Object.assign(a.style, {
			position: "absolute",
			left: `${r.x - i / 2}px`,
			top: `${r.y - i / 2}px`,
			width: `${i}px`,
			height: `${i}px`,
			borderRadius: "50%",
			background: "currentColor",
			opacity: "0.25"
		}), t.appendChild(a), z(a, {
			scale: [0, 1],
			opacity: [.28, 0]
		}, {
			duration: .6,
			ease: [
				.2,
				0,
				0,
				1
			]
		}).then(() => a.remove());
	});
	return () => {
		n(), t.remove();
	};
}, a0 = (e) => {
	let t = G(e), n = q(e, "pointerdown", () => {
		let n = document.createElement("span");
		Object.assign(n.style, {
			position: "absolute",
			inset: "0",
			borderRadius: getComputedStyle(t).borderRadius,
			pointerEvents: "none",
			boxShadow: `0 0 0 2px ${W(e)}`
		}), K(e), e.appendChild(n), z(n, {
			scale: [1, 1.25],
			opacity: [.9, 0]
		}, {
			duration: .55,
			ease: [
				.2,
				0,
				0,
				1
			]
		}).then(() => n.remove());
	});
	return () => n();
}, o0 = (e) => {
	let t = q(e, "pointerdown", () => z(e, { x: [
		0,
		-6,
		6,
		-4,
		4,
		0
	] }, { duration: .4 }));
	return () => t();
}, s0 = (e) => {
	let t = J(e), n = document.createElement("div");
	Object.assign(n.style, {
		position: "absolute",
		inset: "0",
		background: "linear-gradient(100deg, transparent 30%, rgb(255 255 255 / 0.5) 50%, transparent 70%)",
		transform: "translateX(-100%)"
	}), t.appendChild(n);
	let r = z(n, { transform: ["translateX(-100%)", "translateX(100%)"] }, {
		duration: 1.6,
		ease: "easeInOut",
		repeat: 1e400,
		repeatDelay: .6
	});
	return () => {
		r.stop(), t.remove();
	};
}, c0 = (e) => {
	let t = e.querySelector("input,textarea,select") ?? G(e), n = W(e), r = q(e, "focusin", () => z(t, { boxShadow: [
		`0 0 0 0px ${n}55`,
		`0 0 0 6px ${n}33`,
		`0 0 0 4px ${n}33`
	] }, { duration: .45 })), i = q(e, "focusout", () => z(t, { boxShadow: `0 0 0 0px ${n}00` }, { duration: .2 }));
	return () => {
		r(), i(), t.style.boxShadow = "";
	};
}, l0 = (e) => {
	let t = q(e, "focusin", () => z(e, { y: -3 }, H.snappy)), n = q(e, "focusout", () => z(e, { y: 0 }, H.snappy));
	return () => {
		t(), n();
	};
}, u0 = (e) => {
	let t = G(e);
	return [...(t.children.length >= 2 ? t : e).children].filter((e) => e.getAttribute("aria-hidden") !== "true");
}, d0 = (e) => {
	let t = u0(e);
	t.forEach((e) => e.style.opacity = "0");
	let n = z(t, {
		opacity: [0, 1],
		y: [14, 0]
	}, {
		delay: _f(.06),
		type: "spring",
		stiffness: 260,
		damping: 24
	});
	return () => {
		n.stop(), t.forEach((e) => {
			e.style.opacity = "", e.style.transform = "";
		});
	};
}, f0 = (e) => {
	let t = u0(e);
	t.forEach((e) => e.style.opacity = "0");
	let n = new IntersectionObserver((e) => {
		e.some((e) => e.isIntersecting) && (z(t, {
			opacity: [0, 1],
			y: [28, 0]
		}, {
			delay: _f(.08),
			type: "spring",
			stiffness: 220,
			damping: 24
		}), n.disconnect());
	}, { threshold: .3 });
	return n.observe(e), () => {
		n.disconnect(), t.forEach((e) => {
			e.style.opacity = "", e.style.transform = "";
		});
	};
};
function p0(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, { acceptNode: (e) => e.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
	for (; n.nextNode();) t.push(n.currentNode);
	return t;
}
function m0(e) {
	let t = [], n = [];
	for (let r of p0(e)) {
		let e = document.createElement("span");
		e.setAttribute("aria-label", r.textContent ?? "");
		for (let t of r.textContent ?? "") {
			let r = document.createElement("span");
			r.setAttribute("aria-hidden", "true"), r.textContent = t, r.style.display = "inline-block", r.style.whiteSpace = "pre", e.appendChild(r), n.push(r);
		}
		r.replaceWith(e), t.push({
			node: r,
			wrap: e
		});
	}
	return {
		letters: n,
		restore: () => t.forEach(({ node: e, wrap: t }) => t.replaceWith(e))
	};
}
var h0 = (e) => {
	let { letters: t, restore: n } = m0(G(e)), r = q(e, "pointerenter", () => z(t, { y: [
		0,
		-6,
		0
	] }, {
		delay: _f(.025),
		duration: .45
	}));
	return () => {
		r(), n();
	};
}, g0 = (e) => {
	let { letters: t, restore: n } = m0(G(e));
	t.forEach((e) => e.style.opacity = "0");
	let r = z(t, { opacity: [0, 1] }, {
		delay: _f(.028),
		duration: .01
	});
	return () => {
		r.stop(), n();
	};
}, _0 = (e) => {
	let t = p0(G(e)), n = t.map((e) => e.textContent ?? ""), r = 0, i = 0, a = () => {
		r++, t.forEach((e, t) => {
			let i = n[t], a = Math.floor(r / 22 * i.length);
			e.textContent = i.split("").map((e, t) => t < a || e === " " ? e : "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*"[Math.floor(Math.random() * 40)]).join("");
		}), r < 22 ? i = requestAnimationFrame(a) : t.forEach((e, t) => e.textContent = n[t]);
	}, o = () => {
		cancelAnimationFrame(i), r = 0, a();
	};
	o();
	let s = q(e, "pointerenter", o);
	return () => {
		cancelAnimationFrame(i), s(), t.forEach((e, t) => e.textContent = n[t]);
	};
}, ev = (e) => {
	let t = p0(G(e)).filter((e) => /\d/.test(e.textContent ?? "")), n = t.map((e) => e.textContent ?? ""), r = [], i = new IntersectionObserver((e) => {
		e.some((e) => e.isIntersecting) && (i.disconnect(), t.forEach((e, t) => {
			let i = n[t], a = i.match(/[\d,]+(\.\d+)?/);
			if (!a) return;
			let o = parseFloat(a[0].replace(/,/g, "")), s = a[1] ? a[1].length - 1 : 0, c = z(0, o, {
				duration: 1.2,
				ease: [
					.2,
					0,
					0,
					1
				],
				onUpdate: (t) => {
					e.textContent = i.replace(a[0], t.toLocaleString(void 0, {
						minimumFractionDigits: s,
						maximumFractionDigits: s
					}));
				}
			});
			r.push(() => c.stop());
		}));
	}, { threshold: .4 });
	return i.observe(e), () => {
		i.disconnect(), r.forEach((e) => e()), t.forEach((e, t) => e.textContent = n[t]);
	};
}, Z = [
	U.lemon,
	U.tangerine,
	U.guava,
	U.dragonfruit
], tv = `linear-gradient(135deg, ${U.lemon}, ${U.tangerine} 30%, ${U.guava} 65%, ${U.dragonfruit})`, nv = "http://www.w3.org/2000/svg", rv = (e) => e[Math.floor(Math.random() * e.length)], iv = 0, av = (e, t, n, r = {}) => z(t, n, {
	...r,
	onUpdate: (t) => {
		e.style.strokeDashoffset = `${t}`;
	}
}), Q = (e, t) => {
	let n = document.createElementNS(nv, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
};
function ov(e, t = 0) {
	K(e);
	let n = e.getBoundingClientRect(), r = Q("svg", {
		width: n.width + t * 2,
		height: n.height + t * 2,
		viewBox: `${-t} ${-t} ${n.width + t * 2} ${n.height + t * 2}`,
		"aria-hidden": "true"
	});
	return Object.assign(r.style, {
		position: "absolute",
		left: `${-t}px`,
		top: `${-t}px`,
		overflow: "visible",
		pointerEvents: "none",
		zIndex: "4"
	}), e.appendChild(r), {
		svg: r,
		w: n.width,
		h: n.height
	};
}
var sv = (e) => {
	let t = `juice-g${++iv}`, n = Q("linearGradient", {
		id: t,
		x1: 0,
		y1: 0,
		x2: 1,
		y2: 1
	});
	Z.forEach((e, t) => n.appendChild(Q("stop", {
		offset: t / 3,
		"stop-color": e
	})));
	let r = Q("defs", {});
	return r.appendChild(n), e.appendChild(r), `url(#${t})`;
}, cv = (e, t, n, r = 0) => (n = Math.min(n, e / 2, t / 2), `M${r + n},${r} H${e - r - n} A${n},${n} 0 0 1 ${e - r},${r + n} V${t - r - n} A${n},${n} 0 0 1 ${e - r - n},${t - r} H${r + n} A${n},${n} 0 0 1 ${r},${t - r - n} V${r + n} A${n},${n} 0 0 1 ${r + n},${r} Z`);
function lv(e, t = 40) {
	let n = Q("path", { d: e }), r = Q("svg", {});
	r.style.position = "absolute", r.style.visibility = "hidden", r.appendChild(n), document.body.appendChild(r);
	let i = n.getTotalLength(), a = n.getPointAtLength(i), o = [], s = [];
	for (let e = 0; e <= t; e++) {
		let r = n.getPointAtLength(e / t * i);
		o.push(r.x - a.x), s.push(r.y - a.y);
	}
	return r.remove(), {
		x: o,
		y: s
	};
}
var uv = (e) => {
	let t = G(e), n = [...t.querySelectorAll("path, line, polyline, polygon, circle, rect, ellipse")], r = null, i = n.filter((e) => typeof e.getTotalLength == "function"), a = i.map((e) => [
		e.style.strokeDasharray,
		e.style.strokeDashoffset,
		e.style.fillOpacity
	]);
	if (!i.length) {
		let { svg: n, w: a, h: o } = ov(e, 2);
		r = n;
		let s = Q("path", {
			d: cv(a, o, parseFloat(getComputedStyle(t).borderTopLeftRadius) || 12),
			fill: "none",
			stroke: sv(n),
			"stroke-width": 2.5,
			"stroke-linecap": "round"
		});
		n.appendChild(s), i = [s];
	}
	i.forEach((e) => {
		let t = e.getTotalLength();
		e.style.strokeDasharray = `${t}`, e.style.strokeDashoffset = `${t}`, n.length && (e.style.fillOpacity = "0");
	});
	let o = i.map((e, t) => av(e, e.getTotalLength(), 0, {
		duration: 1.4,
		ease: [
			.65,
			0,
			.35,
			1
		],
		delay: t * .12
	})), s = { stop: () => o.forEach((e) => e.stop()) }, c = n.length ? z(0, 1, {
		duration: .5,
		delay: 1.1,
		onUpdate: (e) => i.forEach((t) => t.style.fillOpacity = `${e}`)
	}) : null;
	return () => {
		s.stop(), c?.stop(), r?.remove(), n.length && i.forEach((e, t) => {
			e.style.strokeDasharray = a[t][0], e.style.strokeDashoffset = a[t][1], e.style.fillOpacity = a[t][2];
		});
	};
}, dv = (e) => {
	let t = G(e), n = [...t.querySelectorAll("path, line, polyline, polygon, circle, rect, ellipse")], r = null;
	if (!n.length) {
		let { svg: i, w: a, h: o } = ov(e, 2);
		r = i;
		let s = Q("path", {
			d: cv(a, o, parseFloat(getComputedStyle(t).borderTopLeftRadius) || 12),
			fill: "none",
			stroke: sv(i),
			"stroke-width": 2.5
		});
		i.appendChild(s), n = [s];
	}
	let i = n.map((e) => e.getTotalLength());
	n.forEach((e, t) => {
		e.style.strokeDasharray = `${i[t]}`, e.style.strokeDashoffset = `${i[t]}`;
	});
	let a = c1((e) => n.forEach((t, n) => t.style.strokeDashoffset = `${i[n] * (1 - e)}`), {
		target: e,
		offset: ["start end", "center center"]
	});
	return () => {
		a(), r?.remove(), r || n.forEach((e) => {
			e.style.strokeDasharray = "", e.style.strokeDashoffset = "";
		});
	};
}, fv = (e) => {
	let t = G(e), { svg: n, w: r, h: i } = ov(e, 1), a = Q("path", {
		d: cv(r, i, parseFloat(getComputedStyle(t).borderTopLeftRadius) || 12),
		fill: "none",
		stroke: sv(n),
		"stroke-width": 3,
		"stroke-linecap": "round"
	});
	n.appendChild(a);
	let o = a.getTotalLength();
	a.style.strokeDasharray = `${o * .18} ${o}`, a.style.opacity = "0", a.style.filter = "drop-shadow(0 0 6px rgba(245,54,136,.8))";
	let s = null, c = q(e, "pointerenter", () => {
		a.style.opacity = "1", s = av(a, 0, -o * 1.18, {
			duration: 1.6,
			ease: "linear",
			repeat: 1e400
		});
	}), l = q(e, "pointerleave", () => {
		s?.stop(), a.style.opacity = "0";
	});
	return () => {
		s?.stop(), c(), l(), n.remove();
	};
}, pv = (e) => {
	let { svg: t, w: n, h: r } = ov(e, 14), i = n / 2, a = r / 2, o = n / 2 + 10, s = r / 2 + 8, c = "";
	for (let e = 0; e <= 56; e++) {
		let t = e / 48 * Math.PI * 2 - .4, n = 1 + Math.sin(e * 1.7) * .04;
		c += `${e ? "L" : "M"}${(i + Math.cos(t) * o * n).toFixed(1)},${(a + Math.sin(t) * s * n).toFixed(1)} `;
	}
	let l = Q("path", {
		d: c,
		fill: "none",
		stroke: W(e),
		"stroke-width": 3,
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	});
	t.appendChild(l);
	let u = l.getTotalLength();
	l.style.strokeDasharray = `${u}`, l.style.strokeDashoffset = `${u}`;
	let d = () => parseFloat(l.style.strokeDashoffset) || 0, f = q(e, "pointerenter", () => av(l, d(), 0, {
		duration: .55,
		ease: [
			.3,
			0,
			.2,
			1
		]
	})), p = q(e, "pointerleave", () => av(l, d(), u, { duration: .3 }));
	return () => {
		f(), p(), t.remove();
	};
}, mv = (e, t, n) => (r) => {
	let i = G(r), a = lv(e), o = null, s = () => {
		o?.stop(), o = z(i, {
			x: a.x,
			y: a.y
		}, {
			duration: t,
			ease: "easeInOut"
		});
	};
	if (n === "enter") return i.style.transform = `translate(${a.x[0]}px, ${a.y[0]}px)`, s(), () => {
		o?.stop(), i.style.transform = "";
	};
	let c = q(r, n, s);
	return () => {
		c(), o?.stop();
	};
}, hv = mv("M -260 -120 C -120 -200, -60 60, 40 -20 S 30 10, 0 0", 1.1, "enter"), gv = mv("M 0 0 C 30 0, 60 -10, 60 -40 C 60 -80, 10 -80, 10 -50 C 10 -20, 40 -10, 0 0", .9, "pointerenter"), _v = mv("M 0 0 Q 24 -70, 48 0 Q 24 -40, 0 0", .7, "pointerdown"), ey = (e) => mv(G(e).getAttribute("data-juice-path") ?? e.getAttribute("data-juice-path") ?? "M -200 60 C -100 -120, 100 120, 0 0", 1.4, "enter")(e), ty = (e) => {
	let t = Y(e), n = e.getBoundingClientRect(), r = n.width / 2 + 18, i = n.height / 2 + 14, a = [
		0,
		1,
		2
	].map((e) => {
		let a = document.createElement("span"), o = 10 - e * 2;
		Object.assign(a.style, {
			position: "absolute",
			left: `${n.width / 2 - o / 2}px`,
			top: `${n.height / 2 - o / 2}px`,
			width: `${o}px`,
			height: `${o}px`,
			borderRadius: "50%",
			background: Z[e + 1],
			boxShadow: `0 0 12px ${Z[e + 1]}`
		}), t.appendChild(a);
		let s = [], c = [];
		for (let t = 0; t <= 36; t++) {
			let n = t / 36 * Math.PI * 2 + e * 2.1;
			s.push(Math.cos(n) * r), c.push(Math.sin(n) * i * (e === 1 ? -1 : 1));
		}
		return z(a, {
			x: s,
			y: c
		}, {
			duration: 3.2 + e * .9,
			ease: "linear",
			repeat: 1e400
		});
	});
	return () => {
		a.forEach((e) => e.stop()), t.remove();
	};
}, ny = (e, t, n, r, i) => z(e, {
	x: [
		0,
		t * .6,
		t
	],
	y: [
		0,
		n,
		n + r
	],
	opacity: [
		1,
		1,
		0
	],
	scale: [
		1,
		1,
		.6
	]
}, {
	duration: i,
	ease: [
		.2,
		.6,
		.4,
		1
	]
}), ry = (e, t, n, r, i) => {
	let a = document.createElement("span");
	return Object.assign(a.style, {
		position: "absolute",
		left: `${t - r / 2}px`,
		top: `${n - r / 2}px`,
		width: `${r}px`,
		height: `${r * 1.25}px`,
		borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
		background: i,
		boxShadow: `0 0 10px ${i}88`
	}), e.appendChild(a), a;
}, iy = (e) => {
	let t = Y(e), n, r = () => {
		let n = e.getBoundingClientRect(), r = ry(t, 12 + Math.random() * (n.width - 24), n.height - 4, 6 + Math.random() * 6, rv(Z));
		z(r, {
			y: [
				0,
				6,
				60 + Math.random() * 30
			],
			scaleY: [
				.4,
				1.2,
				1.4
			],
			opacity: [
				0,
				1,
				0
			]
		}, {
			duration: 1.1,
			ease: [
				.5,
				0,
				.9,
				.6
			]
		}).then(() => r.remove());
	}, i = q(e, "pointerenter", () => {
		r(), n = window.setInterval(r, 220);
	}), a = q(e, "pointerleave", () => window.clearInterval(n));
	return () => {
		window.clearInterval(n), i(), a(), t.remove();
	};
}, ay = (e) => {
	let t = Y(e), n = q(e, "pointerdown", (n) => {
		let r = X(e, n);
		for (let e = 0; e < 14; e++) {
			let e = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.3, n = 40 + Math.random() * 60, i = ry(t, r.x, r.y, 5 + Math.random() * 7, rv(Z));
			ny(i, Math.cos(e) * n, Math.sin(e) * n, 70, .9 + Math.random() * .3).then(() => i.remove());
		}
	});
	return () => {
		n(), t.remove();
	};
}, oy = (e) => {
	let t = J(e), n, r = () => {
		let n = e.getBoundingClientRect(), r = document.createElement("span"), i = 4 + Math.random() * 8;
		Object.assign(r.style, {
			position: "absolute",
			left: `${Math.random() * n.width}px`,
			top: `${n.height}px`,
			width: `${i}px`,
			height: `${i}px`,
			borderRadius: "50%",
			border: "1.5px solid rgb(255 255 255 / .75)",
			background: "rgb(255 255 255 / .15)"
		}), t.appendChild(r), z(r, {
			y: [0, -n.height - 20],
			x: [
				0,
				(Math.random() - .5) * 24,
				(Math.random() - .5) * 12
			],
			opacity: [
				0,
				1,
				.8,
				0
			]
		}, {
			duration: 1.2 + Math.random() * .8,
			ease: "easeOut"
		}).then(() => r.remove());
	}, i = q(e, "pointerenter", () => {
		for (let e = 0; e < 4; e++) r();
		n = window.setInterval(r, 90);
	}), a = q(e, "pointerleave", () => window.clearInterval(n));
	return () => {
		window.clearInterval(n), i(), a(), t.remove();
	};
}, sy = (e, t, n, r, i = 8) => {
	let a = t * (1 - n), o = `M 0 ${t} L 0 ${a}`;
	for (let t = 0; t <= e; t += 8) o += ` L ${t} ${(a + Math.sin(t / 28 + r) * i).toFixed(1)}`;
	return `${o} L ${e} ${t} Z`;
}, cy = (e) => {
	let t = G(e), n = J(e, 5), r = e.getBoundingClientRect(), i = Q("svg", {
		width: r.width,
		height: r.height,
		viewBox: `0 0 ${r.width} ${r.height}`
	});
	Object.assign(i.style, {
		position: "absolute",
		inset: "0"
	});
	let a = Q("path", { fill: sv(i) });
	i.appendChild(a), n.appendChild(i), t.style.opacity = "0";
	let o = 0, s = performance.now(), c = (e) => {
		let i = (e - s) / 1e3, l = Math.min(1.15, i / .9);
		a.setAttribute("d", sy(r.width, r.height, l, i * 6, 10 * (1 - Math.min(1, i / 1.4)))), i > .95 && t.style.opacity === "0" && (t.style.opacity = "1", z(n, { opacity: [1, 0] }, {
			duration: .6,
			ease: "easeOut"
		})), i < 1.8 && (o = requestAnimationFrame(c));
	};
	return o = requestAnimationFrame(c), () => {
		cancelAnimationFrame(o), n.remove(), t.style.opacity = "";
	};
}, ly = (e) => {
	let t = J(e), n = e.getBoundingClientRect(), r = Q("svg", {
		width: n.width,
		height: n.height,
		viewBox: `0 0 ${n.width} ${n.height}`
	});
	Object.assign(r.style, {
		position: "absolute",
		inset: "0",
		mixBlendMode: "screen",
		opacity: "0.55"
	});
	let i = Q("path", { fill: "rgb(255 255 255 / .35)" }), a = Q("path", { fill: "rgb(255 255 255 / .2)" });
	r.append(i, a), t.appendChild(r);
	let o = 0, s = (e) => {
		let t = e / 1e3;
		i.setAttribute("d", sy(n.width, n.height, .42, t * 2.2, 5)), a.setAttribute("d", sy(n.width, n.height, .36, -t * 1.6 + 2, 6)), o = requestAnimationFrame(s);
	};
	return o = requestAnimationFrame(s), () => {
		cancelAnimationFrame(o), t.remove();
	};
}, uy = (e) => {
	let t = q(e, "pointerdown", (t) => {
		let n = X(e, t), { svg: r } = ov(e, 0), i = n.x + 30, a = -90, o = `M ${i} ${a}`;
		for (; a < n.y;) a = Math.min(n.y, a + 18 + Math.random() * 14), i += (Math.random() - .5) * 26, a >= n.y && (i = n.x), o += ` L ${i.toFixed(1)} ${a.toFixed(1)}`;
		let s = Q("path", {
			d: o,
			fill: "none",
			stroke: U.lemon,
			"stroke-width": 3,
			"stroke-linejoin": "round",
			"stroke-linecap": "round"
		});
		s.style.filter = `drop-shadow(0 0 8px ${U.lemon}) drop-shadow(0 0 16px ${U.tangerine})`, r.appendChild(s);
		let c = s.getTotalLength();
		s.style.strokeDasharray = `${c}`, s.style.strokeDashoffset = `${c}`, av(s, c, 0, {
			duration: .14,
			ease: "linear"
		}), z(G(e), { filter: [
			"brightness(1)",
			"brightness(1.6)",
			"brightness(1)"
		] }, {
			duration: .35,
			delay: .12
		}), z(r, { opacity: [
			1,
			1,
			0
		] }, { duration: .55 }).then(() => r.remove());
	});
	return () => t();
}, dy = (e) => {
	let t = Y(e), n = 0, r = q(e, "pointermove", (r) => {
		let i = performance.now();
		if (i - n < 24) return;
		n = i;
		let a = X(e, r), o = document.createElement("span"), s = 6 + Math.random() * 6;
		Object.assign(o.style, {
			position: "absolute",
			left: `${a.x - s / 2}px`,
			top: `${a.y - s / 2}px`,
			width: `${s}px`,
			height: `${s}px`,
			borderRadius: "50%",
			background: rv(Z),
			pointerEvents: "none"
		}), t.appendChild(o), z(o, {
			scale: [1, 0],
			y: [0, 14],
			opacity: [.9, 0]
		}, { duration: .6 }).then(() => o.remove());
	});
	return () => {
		r(), t.remove();
	};
}, fy = 0, py = (e) => {
	let t = G(e), n = `juice-warp-${++fy}`, r = Q("svg", {
		width: 0,
		height: 0,
		"aria-hidden": "true"
	});
	r.style.position = "absolute";
	let i = Q("filter", {
		id: n,
		x: "-10%",
		y: "-10%",
		width: "120%",
		height: "120%"
	}), a = Q("feTurbulence", {
		type: "fractalNoise",
		baseFrequency: "0.012 0.03",
		numOctaves: 2,
		seed: 3,
		result: "n"
	}), o = Q("feDisplacementMap", {
		in: "SourceGraphic",
		in2: "n",
		scale: 0,
		xChannelSelector: "R",
		yChannelSelector: "G"
	});
	i.append(a, o), r.appendChild(i), document.body.appendChild(r);
	let s = t.style.filter, c = 0, l = 0, u = 0, d = (e) => {
		l += (u - l) * .12, o.setAttribute("scale", l.toFixed(2)), a.setAttribute("baseFrequency", `${(.012 + Math.sin(e / 900) * .003).toFixed(4)} ${(.03 + Math.cos(e / 700) * .006).toFixed(4)}`), Math.abs(u - l) > .05 || u > 0 ? c = requestAnimationFrame(d) : t.style.filter = s;
	}, f = q(e, "pointerenter", () => {
		t.style.filter = `url(#${n})`, u = 16, cancelAnimationFrame(c), c = requestAnimationFrame(d);
	}), p = q(e, "pointerleave", () => {
		u = 0;
	});
	return () => {
		cancelAnimationFrame(c), f(), p(), r.remove(), t.style.filter = s;
	};
}, my = (e) => {
	let t = J(e);
	Object.assign(t.style, {
		background: tv,
		mixBlendMode: "color",
		clipPath: "circle(0px at 50% 50%)"
	});
	let n = 0, r = q(e, "pointermove", (r) => {
		let i = X(e, r);
		t.style.clipPath = `circle(${n}px at ${i.x}px ${i.y}px)`;
	}), i = q(e, "pointerenter", () => {
		z(0, 70, {
			duration: .35,
			onUpdate: (e) => {
				n = e;
			}
		});
	}), a = q(e, "pointerleave", () => {
		z(n, 0, {
			duration: .25,
			onUpdate: (e) => {
				n = e, t.style.clipPath = t.style.clipPath.replace(/circle\([\d.]+px/, `circle(${e}px`);
			}
		});
	});
	return () => {
		r(), i(), a(), t.remove();
	};
}, hy = (e) => {
	let t = J(e), n = document.createElement("span");
	Object.assign(n.style, {
		position: "absolute",
		left: "0",
		top: "0",
		width: "160px",
		height: "160px",
		borderRadius: "50%",
		background: tv,
		filter: "blur(28px)",
		opacity: "0",
		mixBlendMode: "screen"
	}), t.appendChild(n);
	let r = q(e, "pointermove", (t) => {
		let r = X(e, t);
		z(n, {
			x: r.x - 80,
			y: r.y - 80
		}, H.heavy);
	}), i = q(e, "pointerenter", () => z(n, { opacity: .7 }, { duration: .3 })), a = q(e, "pointerleave", () => z(n, { opacity: 0 }, { duration: .4 }));
	return () => {
		r(), i(), a(), t.remove();
	};
}, gy = (e) => {
	let t = G(e), n = !1, r = q(e, "pointerdown", () => {
		if (n) return;
		n = !0;
		let r = Y(e), i = e.getBoundingClientRect(), a = i.width / 8, o = i.height / 5, s = [];
		for (let e = 0; e < 40; e++) {
			let t = document.createElement("span");
			Object.assign(t.style, {
				position: "absolute",
				left: `${e % 8 * a}px`,
				top: `${Math.floor(e / 8) * o}px`,
				width: `${a - 1}px`,
				height: `${o - 1}px`,
				borderRadius: "3px",
				background: Z[(e + Math.floor(e / 8)) % 4]
			}), r.appendChild(t), s.push(t);
		}
		t.style.opacity = "0", Promise.all(s.map((e) => {
			let t = (Math.random() - .5) * i.width * 1.4, n = (Math.random() - .5) * i.height * 2.2;
			return z(e, {
				x: [
					0,
					t,
					0
				],
				y: [
					0,
					n,
					0
				],
				rotate: [
					0,
					(Math.random() - .5) * 300,
					0
				],
				scale: [
					1,
					.6,
					1
				]
			}, {
				duration: 1.1,
				ease: [
					.3,
					0,
					.2,
					1
				],
				times: [
					0,
					.45,
					1
				]
			});
		})).then(() => {
			t.style.opacity = "", z(r, { opacity: 0 }, { duration: .2 }).then(() => r.remove()), n = !1;
		});
	});
	return () => {
		r(), t.style.opacity = "";
	};
}, _y = (e) => {
	let t = J(e, 5), n = e.getBoundingClientRect(), r = Math.max(14, Math.round(Math.min(n.width, n.height) / 6)), i = Math.ceil(n.width / r), a = Math.ceil(n.height / r), o = [];
	for (let e = 0; e < i * a; e++) {
		let n = document.createElement("span");
		Object.assign(n.style, {
			position: "absolute",
			left: `${e % i * r}px`,
			top: `${Math.floor(e / i) * r}px`,
			width: `${r + 1}px`,
			height: `${r + 1}px`,
			background: Z[e % 4]
		}), t.appendChild(n), o.push(n);
	}
	o.sort(() => Math.random() - .5);
	let s = z(o, {
		opacity: [1, 0],
		scale: [1, .4]
	}, {
		duration: .25,
		delay: _f(.9 / o.length)
	});
	return s.then(() => t.remove()), () => {
		s.stop(), t.remove();
	};
}, e2 = (e) => {
	let t = G(e), n = () => z(t, {
		x: [
			0,
			-3,
			3,
			-2,
			2,
			0
		],
		filter: [
			"none",
			"drop-shadow(-3px 0 0 #00e5ff) drop-shadow(3px 0 0 #ff2bd6)",
			"drop-shadow(3px 0 0 #00e5ff) drop-shadow(-3px 0 0 #ff2bd6)",
			"drop-shadow(-1px 0 0 #00e5ff) drop-shadow(1px 0 0 #ff2bd6)",
			"none"
		]
	}, {
		duration: .35,
		ease: "linear"
	}), r, i = q(e, "pointerenter", () => {
		n(), r = window.setInterval(() => Math.random() > .5 && n(), 900);
	}), a = q(e, "pointerleave", () => window.clearInterval(r));
	return () => {
		window.clearInterval(r), i(), a(), t.style.filter = "", t.style.transform = "";
	};
}, t2 = (e) => {
	let t = G(e), n = W(e), r = `drop-shadow(0 0 6px ${n}) drop-shadow(0 0 18px ${n})`, i = q(e, "pointerenter", () => z(t, { filter: [
		"none",
		r,
		"none",
		r,
		"none",
		r
	] }, {
		duration: .5,
		times: [
			0,
			.1,
			.2,
			.35,
			.45,
			1
		]
	})), a = q(e, "pointerleave", () => z(t, { filter: "none" }, { duration: .3 }));
	return () => {
		i(), a(), t.style.filter = "";
	};
}, n2 = (e) => {
	let t = [...G(e).querySelectorAll(":scope > *, :scope > * > *")].slice(0, 8), n = q(e, "pointermove", (n) => {
		let r = X(e, n), i = (r.x / r.w - .5) * 2, a = (r.y / r.h - .5) * 2;
		t.forEach((e, t) => z(e, {
			x: i * (t + 1) * 3,
			y: a * (t + 1) * 3
		}, H.gentle));
	}), r = q(e, "pointerleave", () => t.forEach((e) => z(e, {
		x: 0,
		y: 0
	}, H.gentle)));
	return () => {
		n(), r(), t.forEach((e) => e.style.transform = "");
	};
}, r2 = (e) => {
	let t = G(e), n = q(e, "pointerenter", () => z(t, {
		scaleX: [
			1,
			1.12,
			.92,
			1.05,
			.98,
			1
		],
		scaleY: [
			1,
			.88,
			1.08,
			.96,
			1.02,
			1
		]
	}, { duration: .7 }));
	return () => n();
}, i2 = (e) => {
	let t = G(e);
	t.style.transformOrigin = "50% 100%";
	let n = q(e, "pointerdown", () => z(t, {
		y: [
			0,
			0,
			-34,
			0,
			-8,
			0
		],
		scaleY: [
			1,
			.8,
			1.1,
			.88,
			1.02,
			1
		],
		scaleX: [
			1,
			1.15,
			.92,
			1.1,
			.99,
			1
		]
	}, {
		duration: .8,
		ease: "easeOut"
	}));
	return () => {
		n(), t.style.transformOrigin = "";
	};
}, a2 = (e) => {
	let t = G(e), n = q(e, "pointerdown", () => {
		z(t, {
			scale: [
				1,
				1.08,
				.9,
				1
			],
			rotate: [
				0,
				-2,
				1,
				0
			]
		}, { duration: .4 });
		let n = document.createElement("span");
		Object.assign(n.style, {
			position: "absolute",
			inset: "0",
			borderRadius: getComputedStyle(t).borderRadius,
			border: `3px solid ${W(e)}`,
			pointerEvents: "none"
		}), K(e), e.appendChild(n), z(n, {
			scale: [.9, 1.35],
			opacity: [.8, 0]
		}, {
			duration: .6,
			delay: .12
		}).then(() => n.remove());
	});
	return () => n();
}, o2 = (e) => {
	let { letters: t, restore: n } = m0(G(e)), r = q(e, "pointermove", (e) => {
		t.forEach((t) => {
			let n = t.getBoundingClientRect(), r = n.left + n.width / 2 - e.clientX, i = n.top + n.height / 2 - e.clientY, a = Math.hypot(r, i), o = Math.max(0, 1 - a / 90);
			z(t, {
				x: r / (a || 1) * o * 22,
				y: i / (a || 1) * o * 22,
				rotate: o * (r > 0 ? 12 : -12)
			}, H.snappy);
		});
	}), i = q(e, "pointerleave", () => z(t, {
		x: 0,
		y: 0,
		rotate: 0
	}, H.gentle));
	return () => {
		r(), i(), n();
	};
}, s2 = (e) => {
	let { letters: t, restore: n } = m0(G(e)), r = t.map((e) => e.textContent ?? ""), i = [];
	return t.forEach((e, t) => {
		if (r[t] === " ") return;
		let n = 0, a = 6 + t, o = window.setInterval(() => {
			n++, e.textContent = n >= a ? r[t] : "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random() * 36)], z(e, { rotateX: [90, 0] }, { duration: .08 }), n >= a && window.clearInterval(o);
		}, 55);
		i.push(o);
	}), () => {
		i.forEach((e) => window.clearInterval(e)), t.forEach((e, t) => e.textContent = r[t]), n();
	};
}, c2 = (e) => {
	let { letters: t, restore: n } = m0(G(e)), r = t.map((e, t) => z(e, {
		x: [(Math.random() - .5) * 300, 0],
		y: [(Math.random() - .5) * 200, 0],
		rotate: [(Math.random() - .5) * 180, 0],
		opacity: [0, 1]
	}, {
		...H.gentle,
		delay: t * .02
	}));
	return () => {
		r.forEach((e) => e.stop()), n();
	};
}, l2 = (e) => {
	let t = G(e), n = {
		bg: t.style.backgroundImage,
		clip: t.style.backgroundClip,
		color: t.style.color,
		size: t.style.backgroundSize
	};
	Object.assign(t.style, {
		backgroundImage: `linear-gradient(90deg, ${Z.join(", ")}, ${U.lemon})`,
		backgroundSize: "300% 100%",
		webkitBackgroundClip: "text",
		backgroundClip: "text",
		color: "transparent"
	});
	let r = z(t, { backgroundPositionX: ["0%", "100%"] }, {
		duration: 3,
		ease: "linear",
		repeat: 1e400,
		repeatType: "reverse"
	});
	return () => {
		r.stop(), Object.assign(t.style, {
			backgroundImage: n.bg,
			backgroundClip: n.clip,
			webkitBackgroundClip: n.clip,
			color: n.color,
			backgroundSize: n.size
		});
	};
}, u2 = (e) => {
	let t = G(e), n = document.createElement("span");
	n.setAttribute("aria-hidden", "true"), Object.assign(n.style, {
		position: "absolute",
		left: "-4px",
		right: "-4px",
		bottom: "8%",
		height: "42%",
		borderRadius: "4px",
		background: tv,
		opacity: "0.45",
		zIndex: "-1",
		transform: "scaleX(0)",
		transformOrigin: "left"
	}), K(e), e.style.isolation = "isolate", e.appendChild(n);
	let r = new IntersectionObserver((e) => {
		e.some((e) => e.isIntersecting) && (z(n, { transform: "scaleX(1)" }, {
			duration: .7,
			ease: [
				.65,
				0,
				.35,
				1
			]
		}), r.disconnect());
	}, { threshold: .6 });
	return r.observe(t), () => {
		r.disconnect(), n.remove();
	};
}, d2 = (e) => {
	let t = G(e), n = window.scrollY, r = performance.now(), i = 0, a = 0, o = () => {
		let e = performance.now(), s = (window.scrollY - n) / Math.max(1, e - r);
		n = window.scrollY, r = e, a += (Math.max(-10, Math.min(10, s * 6)) - a) * .18, t.style.transform = `skewY(${a.toFixed(2)}deg)`, i = requestAnimationFrame(o);
	};
	return i = requestAnimationFrame(o), () => {
		cancelAnimationFrame(i), t.style.transform = "";
	};
}, f2 = (e) => {
	let t = G(e), n = c1((e) => {
		t.style.clipPath = `inset(${(1 - e) * 100}% 0 0 0 round 12px)`;
	}, {
		target: e,
		offset: ["start end", "center center"]
	});
	return () => {
		n(), t.style.clipPath = "";
	};
};
function p2(e, t, n) {
	let r = G(e);
	r.style.touchAction = "none", r.style.cursor = "grab";
	let i = 0, a = 0, o = 0, s = 0, c = 0, l = 0, u = 0, d = !1, f = q(r, "pointerdown", (e) => {
		d = !0, i = o = e.clientX, a = s = e.clientY, c = performance.now(), r.setPointerCapture(e.pointerId), r.style.cursor = "grabbing";
	}), p = q(r, "pointermove", (e) => {
		if (!d) return;
		let n = performance.now();
		l = (e.clientX - o) / Math.max(1, n - c), u = (e.clientY - s) / Math.max(1, n - c), o = e.clientX, s = e.clientY, c = n, t(e.clientX - i, e.clientY - a);
	}), m = q(r, "pointerup", (e) => {
		d && (d = !1, r.style.cursor = "grab", n(e.clientX - i, e.clientY - a, l, u));
	});
	return () => {
		f(), p(), m(), r.style.cursor = "", r.style.touchAction = "";
	};
}
var m2 = (e) => {
	let t = G(e), n = p2(e, (e, n) => {
		let r = Math.min(.35, Math.hypot(e, n) / 400), i = 180 / Math.PI * Math.atan2(n, e);
		t.style.transform = `translate(${e * .45}px, ${n * .45}px) rotate(${i}deg) scaleX(${1 + r}) scaleY(${1 - r * .6}) rotate(${-i}deg)`;
	}, () => {
		t.style.transform = "", z(t, {
			scaleX: [
				1.15,
				.92,
				1.04,
				1
			],
			scaleY: [
				.88,
				1.08,
				.97,
				1
			]
		}, { duration: .5 });
	});
	return () => {
		n(), t.style.transform = "";
	};
}, h2 = (e) => {
	let t = G(e), n = 0, r = 0, i = p2(e, (e, i) => {
		t.style.transform = `translate(${n + e}px, ${r + i}px) rotate(${e * .05}deg)`;
	}, (i, a, o, s) => {
		let c = (e.parentElement ?? document.body).getBoundingClientRect(), l = e.getBoundingClientRect(), u = c.left - l.left, d = c.right - l.right, f = c.top - l.top, p = c.bottom - l.bottom, m = Math.max(u, Math.min(d, n + i + o * 220)), h = Math.max(f, Math.min(p, r + a + s * 220)), g = n + i, _ = r + a;
		n = m, r = h, z(0, 1, {
			...H.bouncy,
			onUpdate: (e) => {
				t.style.transform = `translate(${g + (m - g) * e}px, ${_ + (h - _) * e}px)`;
			}
		});
	});
	return () => {
		i(), t.style.transform = "";
	};
}, g2 = (e) => {
	let t = G(e), n = t.style.borderRadius, r = z(t, { borderRadius: [
		"30% 70% 70% 30% / 30% 30% 70% 70%",
		"58% 42% 34% 66% / 55% 38% 62% 45%",
		"42% 58% 63% 37% / 41% 62% 38% 59%",
		"30% 70% 70% 30% / 30% 30% 70% 70%"
	] }, {
		duration: 6,
		ease: "easeInOut",
		repeat: 1e400
	});
	return () => {
		r.stop(), t.style.borderRadius = n;
	};
}, _2 = (e) => {
	let t = G(e);
	K(e), e.style.isolation = "isolate";
	let n = document.createElement("span");
	n.setAttribute("aria-hidden", "true"), Object.assign(n.style, {
		position: "absolute",
		inset: "-12px",
		borderRadius: getComputedStyle(t).borderRadius,
		background: `conic-gradient(from 0deg, ${Z.join(", ")}, ${U.lemon})`,
		filter: "blur(22px)",
		opacity: "0.55",
		zIndex: "-1",
		pointerEvents: "none"
	}), e.appendChild(n);
	let r = z(n, { rotate: [0, 360] }, {
		duration: 8,
		ease: "linear",
		repeat: 1e400
	});
	return () => {
		r.stop(), n.remove();
	};
}, e4 = (e) => {
	let t = z(G(e), { scale: [
		1,
		1.14,
		1,
		1.1,
		1
	] }, {
		duration: 1.2,
		times: [
			0,
			.15,
			.3,
			.45,
			.7
		],
		repeat: 1e400,
		repeatDelay: .6
	});
	return () => t.stop();
}, t4 = (e) => {
	let t = e.querySelector("input, textarea") ?? G(e), n = Y(e), r = document.createElement("canvas").getContext("2d"), i = q(t, "input", () => {
		let i = getComputedStyle(t);
		r.font = i.font;
		let a = t.getBoundingClientRect(), o = e.getBoundingClientRect(), s = Math.min(a.width - 8, parseFloat(i.paddingLeft) + r.measureText(t.value ?? "").width) + a.left - o.left, c = a.top - o.top + a.height / 2;
		for (let e = 0; e < 4; e++) {
			let e = document.createElement("span");
			Object.assign(e.style, {
				position: "absolute",
				left: `${s}px`,
				top: `${c}px`,
				width: "4px",
				height: "4px",
				borderRadius: "50%",
				background: rv(Z)
			}), n.appendChild(e), z(e, {
				x: (Math.random() - .2) * 30,
				y: [
					0,
					-14 - Math.random() * 16,
					6
				],
				opacity: [
					1,
					1,
					0
				]
			}, { duration: .6 }).then(() => e.remove());
		}
	});
	return () => {
		i(), n.remove();
	};
}, n4 = (e) => {
	let t = G(e), n = Y(e), r = document.createElement("span");
	Object.assign(r.style, {
		position: "absolute",
		left: "0",
		top: "0",
		width: "34px",
		height: "34px",
		marginLeft: "-17px",
		marginTop: "-17px",
		borderRadius: "50%",
		border: `2px solid ${W(e)}`,
		opacity: "0",
		mixBlendMode: "difference"
	}), n.appendChild(r);
	let i = t.style.cursor, a = q(e, "pointermove", (t) => {
		let n = X(e, t);
		z(r, {
			x: n.x,
			y: n.y
		}, H.snappy);
	}), o = q(e, "pointerenter", () => {
		t.style.cursor = "none", z(r, {
			opacity: 1,
			scale: [.4, 1]
		}, H.bouncy);
	}), s = q(e, "pointerleave", () => {
		t.style.cursor = i, z(r, { opacity: 0 }, { duration: .2 });
	}), c = q(e, "pointerdown", () => z(r, { scale: [
		1,
		.6,
		1.3,
		1
	] }, { duration: .35 }));
	return () => {
		a(), o(), s(), c(), n.remove(), t.style.cursor = i;
	};
}, r4 = [
	"card",
	"media",
	"block"
], i4 = [
	"button",
	"card",
	"icon",
	"media",
	"block"
], a4 = "drop-shadow(0 0 0 rgb(0 0 0 / 0))", o4 = "drop-shadow(0 10px 22px var(--juice-glow, rgb(245 54 136 / 0.5)))", s4 = "drop-shadow(0 1px 2px rgb(16 24 40 / 0.06))", c4 = "drop-shadow(0 22px 28px rgb(16 24 40 / 0.18))", l4 = (e) => {
	for (let t of [
		e.x,
		e.y,
		e.rotateX,
		e.rotateY
	]) z(t, 0, H.gentle);
}, u4 = (e) => {
	let t = e.currentTarget.getBoundingClientRect();
	return {
		dx: (e.clientX - (t.left + t.width / 2)) / (t.width / 2),
		dy: (e.clientY - (t.top + t.height / 2)) / (t.height / 2),
		w: t.width,
		h: t.height
	};
}, d4 = (e) => (t) => ({
	style: {
		rotateX: t.rotateX,
		rotateY: t.rotateY,
		transformPerspective: 800,
		transformStyle: "preserve-3d"
	},
	onPointerMove: (n) => {
		let { dx: r, dy: i } = u4(n);
		z(t.rotateY, r * e, H.snappy), z(t.rotateX, -i * e, H.snappy);
	},
	onPointerLeave: () => l4(t)
}), f4 = [
	{
		id: "hover:lift",
		category: "hover",
		label: "Lift",
		tier: "tame",
		fits: [
			"button",
			"card",
			"media",
			"icon",
			"block"
		],
		pointer: !0,
		description: "Rises a few pixels.",
		build: () => ({ whileHover: {
			y: -d1.small,
			transition: H.snappy
		} })
	},
	{
		id: "hover:grow",
		category: "hover",
		label: "Grow",
		tier: "tame",
		fits: [
			"button",
			"card",
			"media",
			"icon"
		],
		pointer: !0,
		description: "Scales up slightly.",
		build: () => ({ whileHover: {
			scale: 1.04,
			transition: H.snappy
		} })
	},
	{
		id: "hover:shadow",
		category: "hover",
		label: "Deepen",
		tier: "tame",
		fits: r4,
		pointer: !0,
		safeWhenReduced: !0,
		description: "The shadow deepens, as if it is lifting off the page.",
		build: () => ({
			style: { filter: s4 },
			whileHover: {
				filter: c4,
				transition: {
					duration: B.base,
					ease: V.standard
				}
			}
		})
	},
	{
		id: "hover:glow",
		category: "hover",
		label: "Glow",
		tier: "lively",
		fits: [
			"button",
			"card",
			"icon",
			"media"
		],
		pointer: !0,
		safeWhenReduced: !0,
		description: "A soft brand glow that follows the shape. Set --juice-glow for the colour.",
		build: () => ({
			style: { filter: a4 },
			whileHover: {
				filter: o4,
				transition: {
					duration: B.base,
					ease: V.standard
				}
			}
		})
	},
	{
		id: "hover:radius",
		category: "hover",
		label: "Soften corners",
		tier: "tame",
		fits: [
			"button",
			"card",
			"media"
		],
		pointer: !0,
		description: "Corners round off a little more.",
		effect: _1((e, t) => Math.min(e + 12, t / 2))
	},
	{
		id: "hover:pill",
		category: "hover",
		label: "Pill",
		tier: "lively",
		fits: ["button"],
		pointer: !0,
		description: "Square button melts into a pill.",
		effect: _1((e, t) => t / 2)
	},
	{
		id: "hover:nudge",
		category: "hover",
		label: "Nudge arrow",
		tier: "tame",
		fits: [
			"button",
			"text",
			"card"
		],
		pointer: !0,
		description: "The icon or arrow slides forward.",
		effect: e0
	},
	{
		id: "hover:underline",
		category: "hover",
		label: "Underline",
		tier: "tame",
		fits: ["text", "button"],
		pointer: !0,
		safeWhenReduced: !0,
		description: "An underline draws in from the left.",
		effect: g1
	},
	{
		id: "hover:spin",
		category: "hover",
		label: "Spin",
		tier: "lively",
		fits: ["icon"],
		pointer: !0,
		description: "Icons do a quarter turn.",
		build: () => ({ whileHover: {
			rotate: 90,
			transition: H.bouncy
		} })
	},
	{
		id: "hover:tilt",
		category: "hover",
		label: "3D tilt",
		tier: "lively",
		fits: r4,
		pointer: !0,
		description: "Tilts towards the pointer like a card in your hand.",
		build: d4(8)
	},
	{
		id: "hover:magnetic",
		category: "hover",
		label: "Magnetic",
		tier: "lively",
		fits: ["button", "icon"],
		pointer: !0,
		description: "Leans towards the pointer, then springs back.",
		build: (e) => ({
			style: {
				x: e.x,
				y: e.y
			},
			onPointerMove: (t) => {
				let { dx: n, dy: r, w: i, h: a } = u4(t);
				z(e.x, n * Math.min(12, i * .12), H.snappy), z(e.y, r * Math.min(10, a * .2), H.snappy);
			},
			onPointerLeave: () => l4(e)
		})
	},
	{
		id: "hover:shine",
		category: "hover",
		label: "Shine",
		tier: "lively",
		fits: [
			"button",
			"card",
			"media"
		],
		pointer: !0,
		description: "A sheen sweeps across once.",
		effect: f1
	},
	{
		id: "hover:spotlight",
		category: "hover",
		label: "Spotlight",
		tier: "lively",
		fits: r4,
		pointer: !0,
		description: "A soft light follows the pointer across the surface.",
		effect: p1
	},
	{
		id: "hover:beam",
		category: "hover",
		label: "Border beam",
		tier: "bold",
		fits: [
			"card",
			"button",
			"media"
		],
		pointer: !0,
		description: "A light runs round the edge.",
		effect: h1
	},
	{
		id: "hover:holo",
		category: "hover",
		label: "Holo card",
		tier: "bold",
		fits: ["card", "media"],
		pointer: !0,
		description: "Shiny foil and glare that move as it tilts, like a rare trading card.",
		build: d4(12),
		effect: m1
	},
	{
		id: "hover:sparkle",
		category: "hover",
		label: "Sparkle",
		tier: "bold",
		fits: [
			"button",
			"card",
			"icon",
			"media",
			"text"
		],
		pointer: !0,
		description: "Little stars twinkle around it.",
		effect: n0
	},
	{
		id: "press:sink",
		category: "press",
		label: "Sink",
		tier: "tame",
		fits: i4,
		description: "Presses down a touch, like a key.",
		build: () => ({ whileTap: {
			scale: .97,
			y: 1,
			transition: H.snappy
		} })
	},
	{
		id: "press:pop",
		category: "press",
		label: "Pop",
		tier: "lively",
		fits: i4,
		description: "A bouncy squeeze and release.",
		build: () => ({ whileTap: {
			scale: .9,
			transition: H.bouncy
		} })
	},
	{
		id: "press:squish",
		category: "press",
		label: "Squish",
		tier: "lively",
		fits: ["button", "icon"],
		description: "Squashes wide and short, then springs back.",
		build: () => ({ whileTap: {
			scaleX: 1.06,
			scaleY: .9,
			transition: H.bouncy
		} })
	},
	{
		id: "press:ripple",
		category: "press",
		label: "Ripple",
		tier: "tame",
		fits: [
			"button",
			"card",
			"block"
		],
		safeWhenReduced: !0,
		description: "A ripple spreads from where you clicked.",
		effect: i0
	},
	{
		id: "press:ring",
		category: "press",
		label: "Ring",
		tier: "lively",
		fits: ["button", "icon"],
		description: "A ring pulses out from the edge.",
		effect: a0
	},
	{
		id: "press:shake",
		category: "press",
		label: "Shake",
		tier: "lively",
		fits: [
			"button",
			"input",
			"card"
		],
		description: "A quick \"no\". Good for errors and locked actions.",
		effect: o0
	},
	{
		id: "press:confetti",
		category: "press",
		label: "Confetti",
		tier: "bold",
		fits: [
			"button",
			"icon",
			"card"
		],
		description: "Confetti bursts from the click. Save it for real wins.",
		effect: r0
	},
	{
		id: "enter:fade",
		category: "enter",
		label: "Fade",
		tier: "tame",
		fits: "any",
		safeWhenReduced: !0,
		description: "Fades in.",
		build: () => ({
			initial: { opacity: 0 },
			animate: {
				opacity: 1,
				transition: {
					duration: B.slow,
					ease: V.enter
				}
			}
		})
	},
	{
		id: "enter:rise",
		category: "enter",
		label: "Rise",
		tier: "tame",
		fits: "any",
		description: "Fades in while rising into place.",
		build: () => ({
			initial: {
				opacity: 0,
				y: d1.medium
			},
			animate: {
				opacity: 1,
				y: 0,
				transition: H.gentle
			}
		})
	},
	{
		id: "enter:slide",
		category: "enter",
		label: "Slide in",
		tier: "tame",
		fits: "any",
		description: "Slides in from the left.",
		build: () => ({
			initial: {
				opacity: 0,
				x: -d1.large
			},
			animate: {
				opacity: 1,
				x: 0,
				transition: H.gentle
			}
		})
	},
	{
		id: "enter:zoom",
		category: "enter",
		label: "Zoom",
		tier: "lively",
		fits: "any",
		description: "Grows in from slightly smaller.",
		build: () => ({
			initial: {
				opacity: 0,
				scale: .9
			},
			animate: {
				opacity: 1,
				scale: 1,
				transition: H.bouncy
			}
		})
	},
	{
		id: "enter:blur",
		category: "enter",
		label: "Focus in",
		tier: "lively",
		fits: "any",
		description: "Comes into focus from a blur.",
		build: () => ({
			initial: {
				opacity: 0,
				filter: "blur(10px)"
			},
			animate: {
				opacity: 1,
				filter: "blur(0px)",
				transition: {
					duration: B.slow,
					ease: V.enter
				}
			}
		})
	},
	{
		id: "enter:drop",
		category: "enter",
		label: "Drop",
		tier: "lively",
		fits: [
			"button",
			"icon",
			"card",
			"block",
			"media"
		],
		description: "Drops in from above with a bounce.",
		build: () => ({
			initial: {
				opacity: 0,
				y: -d1.large
			},
			animate: {
				opacity: 1,
				y: 0,
				transition: H.bouncy
			}
		})
	},
	{
		id: "enter:flip",
		category: "enter",
		label: "Flip",
		tier: "bold",
		fits: r4,
		description: "Flips up into place in 3D.",
		build: () => ({
			initial: {
				opacity: 0,
				rotateX: -70,
				transformPerspective: 800
			},
			animate: {
				opacity: 1,
				rotateX: 0,
				transition: H.gentle
			}
		})
	},
	{
		id: "enter:wipe",
		category: "enter",
		label: "Wipe",
		tier: "lively",
		fits: [
			"media",
			"card",
			"text",
			"block"
		],
		description: "Revealed by a wipe from the left.",
		build: () => ({
			initial: { clipPath: "inset(0 100% 0 0)" },
			animate: {
				clipPath: "inset(0 0% 0 0)",
				transition: {
					duration: .8,
					ease: V.standard
				}
			}
		})
	},
	{
		id: "enter:stagger",
		category: "enter",
		label: "Stagger",
		tier: "tame",
		fits: [
			"list",
			"block",
			"card"
		],
		description: "Each item arrives one after another.",
		effect: d0
	},
	{
		id: "scroll:reveal",
		category: "scroll",
		label: "Reveal",
		tier: "tame",
		fits: "any",
		description: "Rises into view the first time it scrolls on screen.",
		build: () => ({
			initial: {
				opacity: 0,
				y: d1.large
			},
			whileInView: {
				opacity: 1,
				y: 0,
				transition: H.gentle
			},
			viewport: {
				once: !0,
				amount: .4
			}
		})
	},
	{
		id: "scroll:stagger",
		category: "scroll",
		label: "Stagger reveal",
		tier: "tame",
		fits: ["list", "block"],
		description: "Items reveal one by one as the list scrolls in.",
		effect: f0
	},
	{
		id: "scroll:parallax",
		category: "scroll",
		label: "Parallax",
		tier: "lively",
		fits: [
			"media",
			"card",
			"block",
			"text",
			"icon"
		],
		description: "Drifts at a different speed to the page.",
		build: (e) => ({ style: { y: e.parallaxY } })
	},
	{
		id: "scroll:scale",
		category: "scroll",
		label: "Scale up",
		tier: "lively",
		fits: r4,
		description: "Grows to full size as it scrolls into the middle.",
		build: (e) => ({ style: { scale: e.scrubScale } })
	},
	{
		id: "scroll:fade",
		category: "scroll",
		label: "Fade scrub",
		tier: "tame",
		fits: "any",
		safeWhenReduced: !0,
		description: "Opacity follows the scroll, in and out.",
		build: (e) => ({ style: { opacity: e.scrubOpacity } })
	},
	{
		id: "scroll:rotate",
		category: "scroll",
		label: "Rotate",
		tier: "bold",
		fits: [
			"media",
			"icon",
			"card"
		],
		description: "Turns slightly as the page moves.",
		build: (e) => ({ style: { rotate: e.scrubRotate } })
	},
	{
		id: "scroll:drift",
		category: "scroll",
		label: "Drift sideways",
		tier: "lively",
		fits: [
			"text",
			"media",
			"block"
		],
		description: "Slides sideways with the scroll. Lovely for big headlines.",
		build: (e) => ({ style: { x: e.scrubX } })
	},
	{
		id: "scroll:focus",
		category: "scroll",
		label: "Focus scrub",
		tier: "lively",
		fits: [
			"media",
			"text",
			"card"
		],
		description: "Sharp in the middle of the screen, blurred at the edges.",
		build: (e) => ({ style: { filter: e.scrubBlur } })
	},
	{
		id: "drag:free",
		category: "drag",
		label: "Free drag",
		tier: "lively",
		fits: [
			"card",
			"media",
			"icon",
			"block"
		],
		description: "Pick it up and put it anywhere.",
		build: () => ({
			drag: !0,
			dragMomentum: !0,
			whileDrag: {
				scale: 1.04,
				cursor: "grabbing"
			},
			style: {
				cursor: "grab",
				touchAction: "none"
			}
		})
	},
	{
		id: "drag:snap",
		category: "drag",
		label: "Snap back",
		tier: "lively",
		fits: [
			"card",
			"media",
			"icon",
			"button",
			"block"
		],
		description: "Stretch it out and it springs home.",
		build: () => ({
			drag: !0,
			dragSnapToOrigin: !0,
			dragElastic: .5,
			dragTransition: {
				bounceStiffness: 500,
				bounceDamping: 18
			},
			whileDrag: {
				scale: 1.04,
				cursor: "grabbing"
			},
			style: {
				cursor: "grab",
				touchAction: "none"
			}
		})
	},
	{
		id: "drag:x",
		category: "drag",
		label: "Slide on X",
		tier: "tame",
		fits: [
			"card",
			"media",
			"block"
		],
		description: "Drags sideways only, with a rubber-band edge.",
		build: () => ({
			drag: "x",
			dragConstraints: {
				left: -80,
				right: 80
			},
			dragElastic: .2,
			style: {
				cursor: "grab",
				touchAction: "pan-y"
			}
		})
	},
	{
		id: "swipe:dismiss",
		category: "swipe",
		label: "Swipe away",
		tier: "lively",
		fits: [
			"card",
			"block",
			"media"
		],
		description: "Flick it left or right to dismiss. It comes back in the Lookbook so you can try again.",
		build: (e) => ({
			drag: "x",
			style: {
				x: e.x,
				opacity: e.opacity,
				cursor: "grab",
				touchAction: "pan-y"
			},
			onDragEnd: (t, n) => {
				if (Math.abs(n.offset.x) < 110 && Math.abs(n.velocity.x) < 600) {
					z(e.x, 0, H.snappy);
					return;
				}
				let r = Math.sign(n.offset.x || n.velocity.x) || 1;
				z(e.x, r * 420, {
					duration: B.base,
					ease: V.exit
				}), z(e.opacity, 0, { duration: B.base }).then(() => {
					e.x.set(0), z(e.opacity, 1, {
						duration: B.slow,
						delay: .4
					});
				});
			}
		})
	},
	{
		id: "swipe:up",
		category: "swipe",
		label: "Flick up",
		tier: "lively",
		fits: [
			"card",
			"block",
			"media"
		],
		description: "Flick it up and away, like a notification.",
		build: (e) => ({
			drag: "y",
			style: {
				y: e.y,
				opacity: e.opacity,
				cursor: "grab",
				touchAction: "pan-x"
			},
			onDragEnd: (t, n) => {
				n.offset.y > -70 && n.velocity.y > -500 ? z(e.y, 0, H.snappy) : (z(e.y, -260, {
					duration: B.base,
					ease: V.exit
				}), z(e.opacity, 0, { duration: B.base }).then(() => {
					e.y.set(0), z(e.opacity, 1, {
						duration: B.slow,
						delay: .4
					});
				}));
			}
		})
	},
	{
		id: "loop:float",
		category: "loop",
		label: "Float",
		tier: "lively",
		fits: [
			"icon",
			"media",
			"card",
			"button",
			"block"
		],
		description: "Bobs gently, forever.",
		build: () => ({ animate: {
			y: [
				0,
				-6,
				0
			],
			transition: {
				duration: 3,
				ease: "easeInOut",
				repeat: 1e400
			}
		} })
	},
	{
		id: "loop:pulse",
		category: "loop",
		label: "Pulse",
		tier: "lively",
		fits: ["button", "icon"],
		description: "Breathes in and out to draw the eye.",
		build: () => ({ animate: {
			scale: [
				1,
				1.05,
				1
			],
			transition: {
				duration: 1.8,
				ease: "easeInOut",
				repeat: 1e400
			}
		} })
	},
	{
		id: "loop:wiggle",
		category: "loop",
		label: "Wiggle",
		tier: "lively",
		fits: ["icon", "button"],
		description: "A little nudge every few seconds.",
		build: () => ({ animate: {
			rotate: [
				0,
				-4,
				4,
				-3,
				3,
				0
			],
			transition: {
				duration: .6,
				repeat: 1e400,
				repeatDelay: 2.4
			}
		} })
	},
	{
		id: "loop:spin",
		category: "loop",
		label: "Slow spin",
		tier: "tame",
		fits: ["icon"],
		description: "A slow, steady turn. Loaders and badges.",
		build: () => ({ animate: {
			rotate: 360,
			transition: {
				duration: 8,
				ease: "linear",
				repeat: 1e400
			}
		} })
	},
	{
		id: "loop:shimmer",
		category: "loop",
		label: "Shimmer",
		tier: "tame",
		fits: [
			"card",
			"media",
			"block",
			"button"
		],
		description: "A light sweep on repeat. Great for skeletons and \"new\" things.",
		effect: s0
	},
	{
		id: "loop:breathe",
		category: "loop",
		label: "Breathe glow",
		tier: "bold",
		fits: [
			"button",
			"card",
			"icon"
		],
		safeWhenReduced: !0,
		description: "The glow swells and fades on a loop.",
		build: () => ({
			style: { filter: a4 },
			animate: {
				filter: [
					a4,
					o4,
					a4
				],
				transition: {
					duration: 2.6,
					ease: "easeInOut",
					repeat: 1e400
				}
			}
		})
	},
	{
		id: "focus:ring",
		category: "focus",
		label: "Ring",
		tier: "tame",
		fits: ["input", "button"],
		safeWhenReduced: !0,
		description: "A soft brand ring blooms when it takes focus.",
		effect: c0
	},
	{
		id: "focus:lift",
		category: "focus",
		label: "Lift",
		tier: "tame",
		fits: ["input", "card"],
		description: "Rises slightly while you are typing in it.",
		effect: l0
	},
	{
		id: "text:wave",
		category: "text",
		label: "Wave",
		tier: "lively",
		fits: ["text", "button"],
		pointer: !0,
		description: "Letters ripple on hover.",
		effect: h0
	},
	{
		id: "text:type",
		category: "text",
		label: "Typewriter",
		tier: "lively",
		fits: ["text"],
		description: "Types itself out on arrival.",
		effect: g0
	},
	{
		id: "text:scramble",
		category: "text",
		label: "Scramble",
		tier: "bold",
		fits: ["text", "button"],
		description: "Decodes from random characters, and again on hover.",
		effect: _0
	},
	{
		id: "text:count",
		category: "text",
		label: "Count up",
		tier: "tame",
		fits: [
			"text",
			"card",
			"block"
		],
		safeWhenReduced: !1,
		description: "Numbers count up from zero when they come into view.",
		effect: ev
	},
	{
		id: "path:draw",
		category: "path",
		label: "Draw",
		tier: "lively",
		fits: [
			"icon",
			"media",
			"card",
			"button",
			"block",
			"text"
		],
		safeWhenReduced: !1,
		description: "Draws its SVG strokes like a pen. No SVG inside? It draws an outline round the element.",
		effect: uv
	},
	{
		id: "path:scroll-draw",
		category: "path",
		label: "Scroll draw",
		tier: "lively",
		fits: [
			"icon",
			"media",
			"card",
			"block"
		],
		description: "The scroll position holds the pen: scroll down and it draws itself.",
		effect: dv
	},
	{
		id: "path:trace",
		category: "path",
		label: "Trace",
		tier: "bold",
		fits: [
			"button",
			"card",
			"media"
		],
		pointer: !0,
		description: "A comet of light races round the edge while hovered.",
		effect: fv
	},
	{
		id: "path:scribble",
		category: "path",
		label: "Scribble",
		tier: "lively",
		fits: [
			"button",
			"text",
			"icon",
			"card"
		],
		pointer: !0,
		description: "A hand-drawn marker circle scribbles round it.",
		effect: pv
	},
	{
		id: "path:swoop",
		category: "path",
		label: "Swoop in",
		tier: "bold",
		fits: [
			"button",
			"icon",
			"card",
			"media",
			"block"
		],
		description: "Arrives along a curved flight path and lands home.",
		effect: hv
	},
	{
		id: "path:follow",
		category: "path",
		label: "Follow path",
		tier: "bold",
		fits: "any",
		description: "Travels along any SVG path you give it in data-juice-path.",
		effect: ey
	},
	{
		id: "path:loop",
		category: "path",
		label: "Loop the loop",
		tier: "bold",
		fits: ["icon", "button"],
		pointer: !0,
		description: "Does a loop-the-loop on hover.",
		effect: gv
	},
	{
		id: "path:hop",
		category: "path",
		label: "Hop",
		tier: "lively",
		fits: [
			"icon",
			"button",
			"media"
		],
		description: "A happy little hop along an arc when pressed.",
		effect: _v
	},
	{
		id: "path:orbit",
		category: "path",
		label: "Orbit",
		tier: "bold",
		fits: [
			"icon",
			"button",
			"media",
			"card"
		],
		description: "Little satellites orbit it forever.",
		effect: ty
	},
	{
		id: "juice:drip",
		category: "juice",
		label: "Drip",
		tier: "bold",
		fits: [
			"button",
			"card",
			"media",
			"text",
			"icon"
		],
		pointer: !0,
		description: "Juice drips off the bottom edge while hovered.",
		effect: iy
	},
	{
		id: "juice:splash",
		category: "juice",
		label: "Splash",
		tier: "bold",
		fits: [
			"button",
			"card",
			"icon",
			"media"
		],
		description: "A juicy splash bursts from the click and falls with gravity.",
		effect: ay
	},
	{
		id: "juice:fizz",
		category: "juice",
		label: "Fizz",
		tier: "lively",
		fits: [
			"button",
			"card",
			"media"
		],
		pointer: !0,
		description: "Bubbles fizz up from the bottom while hovered.",
		effect: oy
	},
	{
		id: "juice:pour",
		category: "juice",
		label: "Pour",
		tier: "bold",
		fits: [
			"card",
			"button",
			"media",
			"block"
		],
		description: "Juice pours in, fills it to the brim, then drains to reveal it.",
		effect: cy
	},
	{
		id: "juice:slosh",
		category: "juice",
		label: "Slosh",
		tier: "lively",
		fits: [
			"button",
			"card",
			"block"
		],
		description: "A gentle wave sloshes inside it, forever. Great for progress bars.",
		effect: ly
	},
	{
		id: "juice:thunder",
		category: "juice",
		label: "Thunder",
		tier: "bold",
		fits: [
			"button",
			"card",
			"icon",
			"media"
		],
		description: "A lightning bolt strikes where you click.",
		effect: uy
	},
	{
		id: "juice:trail",
		category: "juice",
		label: "Trail",
		tier: "lively",
		fits: [
			"card",
			"media",
			"block",
			"button"
		],
		pointer: !0,
		description: "A trail of juice dots follows the pointer.",
		effect: dy
	},
	{
		id: "hover:liquid",
		category: "hover",
		label: "Liquid warp",
		tier: "bold",
		fits: [
			"media",
			"card",
			"text",
			"button"
		],
		pointer: !0,
		description: "Ripples like it is under water.",
		effect: py
	},
	{
		id: "hover:xray",
		category: "hover",
		label: "X-ray",
		tier: "bold",
		fits: ["media", "card"],
		pointer: !0,
		description: "A circle of juice follows the pointer and shows it in another light.",
		effect: my
	},
	{
		id: "hover:blob",
		category: "hover",
		label: "Goo blob",
		tier: "lively",
		fits: [
			"card",
			"media",
			"block",
			"button"
		],
		pointer: !0,
		description: "A soft, gooey blob of colour trails the pointer inside it.",
		effect: hy
	},
	{
		id: "hover:glitch",
		category: "hover",
		label: "Glitch",
		tier: "bold",
		fits: [
			"text",
			"media",
			"button",
			"icon"
		],
		pointer: !0,
		description: "A quick RGB-split glitch, and the odd twitch while hovered.",
		effect: e2
	},
	{
		id: "hover:neon",
		category: "hover",
		label: "Neon",
		tier: "bold",
		fits: [
			"text",
			"button",
			"icon"
		],
		pointer: !0,
		safeWhenReduced: !1,
		description: "Flickers into a neon glow, like a sign warming up.",
		effect: t2
	},
	{
		id: "hover:depth",
		category: "hover",
		label: "Depth",
		tier: "lively",
		fits: ["card", "block"],
		pointer: !0,
		description: "The layers inside move at different depths with the pointer.",
		effect: n2
	},
	{
		id: "hover:jelly",
		category: "hover",
		label: "Jelly",
		tier: "lively",
		fits: [
			"button",
			"icon",
			"card"
		],
		pointer: !0,
		description: "Wobbles like jelly when the pointer arrives.",
		effect: r2
	},
	{
		id: "hover:twirl",
		category: "hover",
		label: "Twirl",
		tier: "bold",
		fits: [
			"icon",
			"media",
			"button"
		],
		pointer: !0,
		description: "Spins all the way round on its Y axis.",
		build: () => ({
			whileHover: {
				rotateY: 360,
				transition: {
					...H.gentle,
					stiffness: 120
				}
			},
			style: { transformPerspective: 800 }
		})
	},
	{
		id: "hover:cursor",
		category: "hover",
		label: "Cursor ring",
		tier: "lively",
		fits: [
			"card",
			"media",
			"block",
			"button"
		],
		pointer: !0,
		description: "Swaps the cursor for a springy ring that chases the pointer.",
		effect: n4
	},
	{
		id: "press:explode",
		category: "press",
		label: "Explode",
		tier: "bold",
		fits: [
			"button",
			"icon",
			"card",
			"media"
		],
		description: "Bursts into juicy pixels, then pulls itself back together.",
		effect: gy
	},
	{
		id: "press:boing",
		category: "press",
		label: "Boing",
		tier: "lively",
		fits: [
			"button",
			"icon",
			"media"
		],
		description: "Squashes, jumps and lands with a boing.",
		effect: i2
	},
	{
		id: "press:stamp",
		category: "press",
		label: "Stamp",
		tier: "lively",
		fits: [
			"button",
			"icon",
			"card"
		],
		description: "A heavy rubber stamp: thunk, with an ink ring.",
		effect: a2
	},
	{
		id: "enter:ink",
		category: "enter",
		label: "Ink",
		tier: "lively",
		fits: "any",
		description: "Spreads open from the middle like a drop of ink.",
		build: () => ({
			initial: { clipPath: "circle(0% at 50% 50%)" },
			animate: {
				clipPath: "circle(80% at 50% 50%)",
				transition: {
					duration: .9,
					ease: V.standard
				}
			}
		})
	},
	{
		id: "enter:unfold",
		category: "enter",
		label: "Unfold",
		tier: "lively",
		fits: [
			"card",
			"block",
			"media",
			"list"
		],
		description: "Unfolds downwards like a paper card.",
		build: () => ({
			initial: {
				scaleY: 0,
				opacity: 0,
				originY: 0
			},
			animate: {
				scaleY: 1,
				opacity: 1,
				transition: H.gentle
			}
		})
	},
	{
		id: "enter:pixel",
		category: "enter",
		label: "Pixelate",
		tier: "bold",
		fits: [
			"media",
			"card",
			"block",
			"button"
		],
		description: "Revealed tile by tile, like it is loading in from another dimension.",
		effect: _y
	},
	{
		id: "scroll:skew",
		category: "scroll",
		label: "Velocity skew",
		tier: "bold",
		fits: [
			"media",
			"text",
			"card",
			"block"
		],
		description: "Skews with the speed of your scroll, then snaps straight.",
		effect: d2
	},
	{
		id: "scroll:unmask",
		category: "scroll",
		label: "Unmask",
		tier: "lively",
		fits: [
			"media",
			"card",
			"block"
		],
		description: "Unmasked from the bottom up as you scroll.",
		effect: f2
	},
	{
		id: "drag:rubber",
		category: "drag",
		label: "Rubber",
		tier: "bold",
		fits: [
			"icon",
			"button",
			"card",
			"media"
		],
		description: "Stretches like rubber towards your pull, then snaps back.",
		effect: m2
	},
	{
		id: "drag:throw",
		category: "drag",
		label: "Throw",
		tier: "bold",
		fits: [
			"icon",
			"card",
			"media",
			"block"
		],
		description: "Throw it: it flies with momentum and bounces off the edges of its container.",
		effect: h2
	},
	{
		id: "loop:morph",
		category: "loop",
		label: "Blob morph",
		tier: "bold",
		fits: [
			"media",
			"icon",
			"block"
		],
		description: "Corners morph like a living blob, forever.",
		effect: g2
	},
	{
		id: "loop:aurora",
		category: "loop",
		label: "Aurora",
		tier: "bold",
		fits: [
			"button",
			"card",
			"media",
			"icon"
		],
		description: "A slow aurora of juice colours glows behind it.",
		effect: _2
	},
	{
		id: "loop:heartbeat",
		category: "loop",
		label: "Heartbeat",
		tier: "lively",
		fits: ["icon", "button"],
		description: "Beats like a heart. Lovely for favourites and likes.",
		effect: e4
	},
	{
		id: "focus:sparks",
		category: "focus",
		label: "Type sparks",
		tier: "lively",
		fits: ["input"],
		description: "Sparks fly from the caret as you type.",
		effect: t4
	},
	{
		id: "text:repel",
		category: "text",
		label: "Repel",
		tier: "bold",
		fits: ["text"],
		pointer: !0,
		description: "Letters scatter away from the pointer, then settle.",
		effect: o2
	},
	{
		id: "text:flap",
		category: "text",
		label: "Split-flap",
		tier: "bold",
		fits: ["text", "button"],
		description: "An airport board: each letter flips through characters and lands.",
		effect: s2
	},
	{
		id: "text:assemble",
		category: "text",
		label: "Assemble",
		tier: "bold",
		fits: ["text"],
		description: "Letters fly in from everywhere and build the word.",
		effect: c2
	},
	{
		id: "text:juicy",
		category: "text",
		label: "Juicy gradient",
		tier: "lively",
		fits: ["text"],
		safeWhenReduced: !1,
		description: "A juicy gradient sweeps through the text, on repeat.",
		effect: l2
	},
	{
		id: "text:highlight",
		category: "text",
		label: "Highlight",
		tier: "tame",
		fits: ["text"],
		description: "A marker highlight swipes in behind the text as it scrolls into view.",
		effect: u2
	}
], p4 = Object.fromEntries(f4.map((e) => [e.id, e])), m4 = [
	{
		id: "hover",
		label: "Hover",
		hint: "Pointer over it"
	},
	{
		id: "press",
		label: "Press",
		hint: "Clicked or tapped"
	},
	{
		id: "enter",
		label: "Enter",
		hint: "When it appears"
	},
	{
		id: "scroll",
		label: "Scroll",
		hint: "As the page moves"
	},
	{
		id: "path",
		label: "Path",
		hint: "Drawn and flown along curves"
	},
	{
		id: "juice",
		label: "Juice",
		hint: "Our signature set"
	},
	{
		id: "drag",
		label: "Drag",
		hint: "Pick it up"
	},
	{
		id: "swipe",
		label: "Swipe",
		hint: "Flick it away"
	},
	{
		id: "loop",
		label: "Loop",
		hint: "Always moving"
	},
	{
		id: "focus",
		label: "Focus",
		hint: "Keyboard and typing"
	},
	{
		id: "text",
		label: "Text",
		hint: "Letters and numbers"
	}
], h4 = [
	{
		id: "tame",
		label: "Tame",
		hint: "Product UI, every day"
	},
	{
		id: "lively",
		label: "Lively",
		hint: "Delight with restraint"
	},
	{
		id: "bold",
		label: "Bold",
		hint: "Marketing moments"
	}
], g4 = (e, t) => !t || e.fits === "any" || e.fits.includes(t), _4 = /* @__PURE__ */ new Set([
	"P",
	"H1",
	"H2",
	"H3",
	"H4",
	"H5",
	"H6",
	"SPAN",
	"STRONG",
	"EM",
	"LABEL",
	"BLOCKQUOTE",
	"SMALL"
]), e3 = /* @__PURE__ */ new Set([
	"IMG",
	"PICTURE",
	"VIDEO",
	"CANVAS",
	"IFRAME"
]);
function t3(e) {
	let t = e?.hasAttribute("data-juice-self") ? e : e?.firstElementChild;
	if (!t) return "block";
	let n = t.tagName, r = t.getAttribute("role"), i = t.getBoundingClientRect();
	return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || t.querySelector("input,textarea,select") && i.height < 140 ? "input" : (n === "BUTTON" || n === "A" || r === "button" || r === "link" || r === "switch") && i.width <= 56 && i.height <= 56 && !t.textContent?.trim() ? "icon" : n === "BUTTON" || n === "A" || r === "button" || r === "link" || r === "switch" || t.querySelector(":scope > button, :scope > a") && t.children.length === 1 ? "button" : e3.has(n) ? "media" : n === "svg" || n === "SVG" || i.width <= 64 && i.height <= 64 ? "icon" : n === "UL" || n === "OL" || n3(t) ? "list" : _4.has(n) && t.children.length <= 2 ? "text" : i.width >= 200 && i.height >= 120 ? "card" : t.querySelector("label") && t.querySelector("input") ? "input" : "block";
}
function n3(e) {
	let t = [...e.children];
	if (t.length < 3) return !1;
	let n = (e) => `${e.tagName}.${e.className}`, r = n(t[0]);
	return t.filter((e) => n(e) === r).length >= t.length - 1;
}
// src/juice/rules.ts
var r3 = [
	"onPointerMove",
	"onPointerLeave",
	"onDragEnd"
], i3 = [
	"whileHover",
	"whileTap",
	"whileDrag",
	"whileInView",
	"initial",
	"animate",
	"style"
], a3 = {
	tame: 0,
	lively: 1,
	bold: 2
}, o3 = [
	[
		"enter:",
		"loop:float",
		"loop:pulse",
		"loop:wiggle",
		"loop:spin",
		"loop:breathe",
		"scroll:reveal"
	],
	[
		"drag:",
		"swipe:",
		"hover:magnetic"
	],
	["hover:tilt", "hover:holo"],
	["hover:radius", "hover:pill"],
	[
		"text:wave",
		"text:type",
		"text:scramble",
		"text:repel",
		"text:flap",
		"text:assemble"
	],
	[
		"drag:rubber",
		"drag:throw",
		"drag:",
		"swipe:"
	],
	[
		"path:swoop",
		"path:follow",
		"juice:pour",
		"enter:pixel"
	],
	[
		"hover:liquid",
		"hover:glitch",
		"hover:neon"
	],
	[
		"hover:glow",
		"hover:shadow",
		"loop:breathe"
	]
];
function s3(e) {
	let t = e.split(/\s+/).filter((e) => e && p4[e]), n = [];
	for (let e of t) {
		let t = o3.find((t) => t.some((t) => e.startsWith(t)));
		if (t) for (let e = n.length - 1; e >= 0; e--) t.some((t) => n[e].startsWith(t)) && n.splice(e, 1);
		n.includes(e) || n.push(e);
	}
	return n;
}
function c3(e, t) {
	return t.force ? null : t.reduced && !e.safeWhenReduced ? "reduced motion is on" : t.touch && e.pointer ? "needs a mouse, this is a touch screen" : a3[e.tier] > a3[t.maxTier] ? `${e.tier} is above the ${t.maxTier} limit` : g4(e, t.kind) ? null : `made for ${e.fits === "any" ? "anything" : e.fits.join(", ")}`;
}
function l3(e) {
	let t = {}, n = {};
	for (let r of e) for (let [e, i] of Object.entries(r)) r3.includes(e) ? (n[e] ??= []).push(i) : t[e] = i3.includes(e) && i && typeof i == "object" && !Array.isArray(i) ? {
		...t[e],
		...i
	} : i;
	for (let [e, r] of Object.entries(n)) t[e] = (...e) => r.forEach((t) => t(...e));
	return t;
}
// src/juice/vanilla.ts
var u3 = "0.2.0", d3 = {
	x: 0,
	y: 0,
	rotate: 0,
	rotateX: 0,
	rotateY: 0,
	scale: 1,
	scaleX: 1,
	scaleY: 1,
	opacity: 1
}, f3 = /* @__PURE__ */ new Set([
	"IMG",
	"INPUT",
	"TEXTAREA",
	"SELECT",
	"VIDEO",
	"CANVAS",
	"IFRAME",
	"HR",
	"BR",
	"svg",
	"SVG"
]), p3 = (e) => !!e && typeof e == "object" && "get" in e && "on" in e, m3 = (e) => {
	if (!e) return {
		values: {},
		transition: void 0
	};
	let { transition: t, ...n } = e;
	return {
		values: n,
		transition: t
	};
}, $ = (e, t, n) => Object.keys(t).length ? z(e, t, n ?? {
	type: "spring",
	stiffness: 500,
	damping: 32
}) : null;
function h3(e) {
	if (!f3.has(e.tagName)) return e.setAttribute("data-juice-self", ""), {
		node: e,
		unwrap: () => e.removeAttribute("data-juice-self")
	};
	let t = document.createElement("span");
	t.setAttribute("data-juice-wrap", "");
	let n = getComputedStyle(e);
	return Object.assign(t.style, {
		display: n.display === "block" ? "block" : "inline-block",
		position: "relative",
		lineHeight: "0",
		verticalAlign: n.verticalAlign
	}), e.replaceWith(t), t.appendChild(e), {
		node: t,
		unwrap: () => {
			t.parentNode && t.replaceWith(e);
		}
	};
}
function g3(e, t, n = {}) {
	let { node: r, unwrap: i } = h3(e), a = n.kind ?? t3(r), o = matchMedia("(prefers-reduced-motion: reduce)").matches, s = matchMedia("(hover: none)").matches, c = n.maxTier ?? "bold", l = [], u = [];
	for (let e of s3(t)) {
		let t = p4[e], r = c3(t, {
			kind: a,
			reduced: o,
			touch: s,
			maxTier: c,
			force: n.force
		});
		r ? u.push({
			id: e,
			reason: r
		}) : l.push(t);
	}
	let d = [], f = (e, t, n) => {
		e.addEventListener(t, n), d.push(() => e.removeEventListener(t, n));
	}, p = (e) => L(e), m = p(0), h = (e, t, n) => {
		for (let r = 1; r < t.length; r++) if (e <= t[r]) {
			let i = (e - t[r - 1]) / (t[r] - t[r - 1]);
			return n[r - 1] + (n[r] - n[r - 1]) * i;
		}
		return n[n.length - 1];
	}, g = Number(e.getAttribute("data-juice-parallax") ?? 60), _ = {
		x: p(0),
		y: p(0),
		rotateX: p(0),
		rotateY: p(0),
		opacity: p(1),
		parallaxY: p(0),
		scrubScale: p(1),
		scrubOpacity: p(1),
		scrubRotate: p(0),
		scrubX: p(0),
		scrubBlur: L("blur(0px)")
	};
	l.some((e) => e.id.startsWith("scroll:") && e.build) && d.push(c1((e) => {
		m.set(e), _.parallaxY.set(h(e, [0, 1], [g, -g])), _.scrubScale.set(h(e, [
			0,
			.45,
			1
		], [
			.82,
			1,
			1
		])), _.scrubOpacity.set(h(e, [
			0,
			.3,
			.7,
			1
		], [
			0,
			1,
			1,
			0
		])), _.scrubRotate.set(h(e, [0, 1], [-8, 8])), _.scrubX.set(h(e, [0, 1], [-80, 80])), _.scrubBlur.set(`blur(${h(e, [
			0,
			.35,
			.65,
			1
		], [
			8,
			0,
			0,
			8
		]).toFixed(2)}px)`);
	}, {
		target: r,
		offset: ["start end", "end start"]
	}));
	let v = l3(l.filter((e) => e.build).map((e) => e.build(_))), y = e, b = v.style ?? {}, x = {}, S = /* @__PURE__ */ new Set(), C = (e, t) => {
		if (S.has(e)) return;
		S.add(e);
		let n = (t) => $(y, { [e]: t }, { duration: 0 });
		n(t.get()), d.push(t.on("change", n));
	};
	for (let [e, t] of Object.entries(b)) p3(t) ? C(e, t) : e in d3 || e === "transformPerspective" || e === "originY" ? $(y, { [e]: t }, { duration: 0 }) : (x[e] = t, y.style[e] = t);
	let w = (e) => {
		let t = {}, n = m3(v.animate).values;
		for (let r of e) {
			if (S.has(r)) continue;
			let e = n[r];
			t[r] = e !== void 0 && !Array.isArray(e) ? e : x[r] ?? d3[r] ?? (r === "filter" ? "none" : void 0), t[r] === void 0 && delete t[r];
		}
		return t;
	}, T = m3(v.initial).values;
	Object.keys(T).length && $(y, T, { duration: 0 });
	let E = m3(v.animate);
	if (Object.keys(E.values).length && $(y, E.values, E.transition), v.whileInView) {
		let e = m3(v.whileInView), t = v.viewport ?? {};
		d.push(u1(y, () => ($(y, e.values, e.transition), t.once ? void 0 : () => $(y, T, { duration: .2 })), { amount: t.amount ?? .3 }));
	}
	let D = m3(v.whileHover), O = m3(v.whileTap), ee = !1;
	if (v.whileHover && (f(y, "pointerenter", () => {
		ee = !0, $(y, D.values, D.transition);
	}), f(y, "pointerleave", () => {
		ee = !1, $(y, w(Object.keys(D.values)), D.transition);
	})), v.whileTap) {
		let e = () => $(y, ee ? {
			...w(Object.keys(O.values)),
			...D.values
		} : w(Object.keys(O.values)), O.transition);
		f(y, "pointerdown", () => $(y, O.values, O.transition)), f(y, "pointerup", e), f(y, "pointercancel", e), f(y, "pointerleave", () => {
			ee || e();
		});
	}
	for (let e of ["onPointerMove", "onPointerLeave"]) {
		let t = v[e];
		t && f(y, e === "onPointerMove" ? "pointermove" : "pointerleave", (e) => t({
			clientX: e.clientX,
			clientY: e.clientY,
			pointerType: e.pointerType,
			currentTarget: y
		}));
	}
	if (v.drag) {
		let e = v.drag === !0 ? "both" : String(v.drag), t = v.dragConstraints, n = Number(v.dragElastic ?? .35), r = m3(v.whileDrag);
		C("x", _.x), C("y", _.y);
		let i = 0, a = 0, o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, p = 0, m = !1, h = (e, t, r) => t !== void 0 && e < t ? t + (e - t) * n : r !== void 0 && e > r ? r + (e - r) * n : e;
		f(y, "pointerdown", (e) => {
			m = !0, i = e.clientX, a = e.clientY, o = _.x.get(), s = _.y.get(), c = i, l = a, u = performance.now(), y.setPointerCapture(e.pointerId), Object.keys(r.values).length && $(y, r.values, r.transition);
		}), f(y, "pointermove", (n) => {
			if (!m) return;
			let r = performance.now(), f = Math.max(1, r - u);
			d = (n.clientX - c) / f * 1e3, p = (n.clientY - l) / f * 1e3, c = n.clientX, l = n.clientY, u = r, e !== "y" && _.x.set(h(o + n.clientX - i, t?.left, t?.right)), e !== "x" && _.y.set(h(s + n.clientY - a, t?.top, t?.bottom));
		});
		let g = (e) => {
			if (!m) return;
			m = !1, Object.keys(r.values).length && $(y, w(Object.keys(r.values)), r.transition);
			let n = {
				offset: {
					x: e.clientX - i,
					y: e.clientY - a
				},
				velocity: {
					x: d,
					y: p
				}
			};
			v.onDragEnd ? v.onDragEnd(e, n) : v.dragSnapToOrigin ? (z(_.x, 0, {
				type: "spring",
				stiffness: 500,
				damping: 18
			}), z(_.y, 0, {
				type: "spring",
				stiffness: 500,
				damping: 18
			})) : t && z(_.x, Math.max(t.left ?? -1e400, Math.min(t.right ?? 1e400, _.x.get())), {
				type: "spring",
				stiffness: 400,
				damping: 30
			});
		};
		f(y, "pointerup", g), f(y, "pointercancel", g);
	}
	for (let e of l) e.effect && d.push(e.effect(r));
	return r.setAttribute("data-juice-active", l.map((e) => e.id).join(" ")), r.setAttribute("data-juice-kind", a), {
		on: t,
		kind: a,
		active: l.map((e) => e.id),
		skipped: u,
		destroy: () => {
			d.forEach((e) => e()), r.removeAttribute("data-juice-active"), r.removeAttribute("data-juice-kind"), y.style.transform = "", i();
		}
	};
}
var _3 = /* @__PURE__ */ new WeakMap(), e6 = {};
function t6(e) {
	return [e.getAttribute("data-juice") ?? "", ...[...e.classList].filter((e) => e.startsWith("juice-") && e !== "juice-force").map((e) => {
		let t = e.slice(6), n = t.indexOf("-");
		return n > 0 ? `${t.slice(0, n)}:${t.slice(n + 1)}` : "";
	}).filter((e) => p4[e])].join(" ").trim();
}
var n6 = (e) => ({
	maxTier: e.getAttribute("data-juice-tier") || e6.maxTier,
	force: e.hasAttribute("data-juice-force") || e.classList.contains("juice-force") || e6.force,
	kind: e.getAttribute("data-juice-kind") || void 0
});
function r6(e = document) {
	e.querySelectorAll("[data-juice], [class*=\"juice-\"]").forEach((e) => {
		if (e.hasAttribute("data-juice-wrap")) return;
		let t = t6(e), n = _3.get(e);
		n && n.on === t || (n?.destroy(), t ? _3.set(e, g3(e, t, n6(e))) : _3.delete(e));
	});
}
var i6 = null, a6 = !1;
function o6(e = {}) {
	e6 = {
		...e6,
		...e
	}, r6(), i6 || (i6 = new MutationObserver(() => {
		a6 || (a6 = !0, requestAnimationFrame(() => {
			a6 = !1, r6();
		}));
	})).observe(document.body, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: [
			"data-juice",
			"class",
			"data-juice-tier"
		]
	});
}
var s6 = () => r6();
if (typeof document < "u") {
	let e = document.currentScript;
	if (e && !e.hasAttribute("data-manual")) {
		let t = {
			maxTier: e.getAttribute("data-tier") || void 0,
			force: e.hasAttribute("data-force")
		}, n = () => o6(t);
		document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", n) : n();
	}
}
export { g3 as apply, f4 as behaviours, m4 as categories, o6 as init, t6 as readBehaviours, s6 as refresh, h4 as tiers, u3 as version };
