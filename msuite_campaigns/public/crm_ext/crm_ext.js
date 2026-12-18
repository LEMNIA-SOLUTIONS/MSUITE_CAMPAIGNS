//#region \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
};
//#endregion
//#region ../../crm/frontend/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function n(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var r = {}, i = [], a = () => {}, o = () => !1, s = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), c = (e) => e.startsWith("onUpdate:"), l = Object.assign, u = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, d = Object.prototype.hasOwnProperty, f = (e, t) => d.call(e, t), p = Array.isArray, m = (e) => w(e) === "[object Map]", h = (e) => w(e) === "[object Set]", g = (e) => w(e) === "[object Date]", _ = (e) => w(e) === "[object RegExp]", v = (e) => typeof e == "function", y = (e) => typeof e == "string", b = (e) => typeof e == "symbol", x = (e) => typeof e == "object" && !!e, S = (e) => (x(e) || v(e)) && v(e.then) && v(e.catch), C = Object.prototype.toString, w = (e) => C.call(e), T = (e) => w(e).slice(8, -1), E = (e) => w(e) === "[object Object]", D = (e) => y(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ee = /* @__PURE__ */ n(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), O = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, k = /-\w/g, A = O((e) => e.replace(k, (e) => e.slice(1).toUpperCase())), te = /\B([A-Z])/g, ne = O((e) => e.replace(te, "-$1").toLowerCase()), re = O((e) => e.charAt(0).toUpperCase() + e.slice(1)), ie = O((e) => e ? `on${re(e)}` : ""), j = (e, t) => !Object.is(e, t), ae = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, oe = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, se = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ce = (e) => {
	let t = y(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, le, ue = () => le ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}, de = /* @__PURE__ */ n("Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol");
function fe(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = y(r) ? ge(r) : fe(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (y(e) || x(e)) return e;
}
var pe = /;(?![^(]*\))/g, me = /:([^]+)/, he = /\/\*[^]*?\*\//g;
function ge(e) {
	let t = {};
	return e.replace(he, "").split(pe).forEach((e) => {
		if (e) {
			let n = e.split(me);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function M(e) {
	let t = "";
	if (y(e)) t = e;
	else if (p(e)) for (let n = 0; n < e.length; n++) {
		let r = M(e[n]);
		r && (t += r + " ");
	}
	else if (x(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function N(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !y(t) && (e.class = M(t)), n && (e.style = fe(n)), e;
}
var _e = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ve = /* @__PURE__ */ n(_e);
_e + "";
function ye(e) {
	return !!e || e === "";
}
function be(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = xe(e[r], t[r]);
	return n;
}
function xe(e, t) {
	if (e === t) return !0;
	let n = g(e), r = g(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = b(e), r = b(t), n || r) return e === t;
	if (n = p(e), r = p(t), n || r) return n && r ? be(e, t) : !1;
	if (n = x(e), r = x(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !xe(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function Se(e, t) {
	return e.findIndex((e) => xe(e, t));
}
var Ce = (e) => !!(e && e.__v_isRef === !0), P = (e) => y(e) ? e : e == null ? "" : p(e) || x(e) && (e.toString === C || !v(e.toString)) ? Ce(e) ? P(e.value) : JSON.stringify(e, we, 2) : String(e), we = (e, t) => Ce(t) ? we(e, t.value) : m(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Te(t, r) + " =>"] = n, e), {}) } : h(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Te(e)) } : b(t) ? Te(t) : x(t) && !p(t) && !E(t) ? String(t) : t, Te = (e, t = "") => b(e) ? `Symbol(${e.description ?? t})` : e;
function Ee(e) {
	return e == null ? "initial" : typeof e == "string" ? e === "" ? " " : e : String(e);
}
//#endregion
//#region ../../crm/frontend/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var De, Oe = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = De, !e && De && (this.index = (De.scopes || (De.scopes = [])).push(this) - 1);
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].pause();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].resume();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = De;
			try {
				return De = this, e();
			} finally {
				De = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = De, De = this);
	}
	off() {
		this._on > 0 && --this._on === 0 && (De = this.prevScope, this.prevScope = void 0);
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function ke(e) {
	return new Oe(e);
}
function Ae() {
	return De;
}
function je(e, t = !1) {
	De && De.cleanups.push(e);
}
var Me, Ne = /* @__PURE__ */ new WeakSet(), Pe = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, De && De.active && De.effects.push(this);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ne.has(this) && (Ne.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Re(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, $e(this), Ve(this);
		let e = Me, t = Ye;
		Me = this, Ye = !0;
		try {
			return this.fn();
		} finally {
			He(this), Me = e, Ye = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ge(e);
			this.deps = this.depsTail = void 0, $e(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ne.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Ue(this) && this.run();
	}
	get dirty() {
		return Ue(this);
	}
}, Fe = 0, Ie, Le;
function Re(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Le, Le = e;
		return;
	}
	e.next = Ie, Ie = e;
}
function ze() {
	Fe++;
}
function Be() {
	if (--Fe > 0) return;
	if (Le) {
		let e = Le;
		for (Le = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Ie;) {
		let t = Ie;
		for (Ie = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Ve(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function He(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ge(r), Ke(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Ue(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (We(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function We(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === et) || (e.globalVersion = et, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ue(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Me, r = Ye;
	Me = e, Ye = !0;
	try {
		Ve(e);
		let n = e.fn(e._value);
		(t.version === 0 || j(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Me = n, Ye = r, He(e), e.flags &= -3;
	}
}
function Ge(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ge(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ke(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
function qe(e, t) {
	e.effect instanceof Pe && (e = e.effect.fn);
	let n = new Pe(e);
	t && l(n, t);
	try {
		n.run();
	} catch (e) {
		throw n.stop(), e;
	}
	let r = n.run.bind(n);
	return r.effect = n, r;
}
function Je(e) {
	e.effect.stop();
}
var Ye = !0, Xe = [];
function Ze() {
	Xe.push(Ye), Ye = !1;
}
function Qe() {
	let e = Xe.pop();
	Ye = e === void 0 || e;
}
function $e(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = Me;
		Me = void 0;
		try {
			t();
		} finally {
			Me = e;
		}
	}
}
var et = 0, tt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, nt = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Me || !Ye || Me === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Me) t = this.activeLink = new tt(Me, this), Me.deps ? (t.prevDep = Me.depsTail, Me.depsTail.nextDep = t, Me.depsTail = t) : Me.deps = Me.depsTail = t, rt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Me.depsTail, t.nextDep = void 0, Me.depsTail.nextDep = t, Me.depsTail = t, Me.deps === t && (Me.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, et++, this.notify(e);
	}
	notify(e) {
		ze();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Be();
		}
	}
};
function rt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) rt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var it = /* @__PURE__ */ new WeakMap(), at = /* @__PURE__ */ Symbol(""), ot = /* @__PURE__ */ Symbol(""), st = /* @__PURE__ */ Symbol("");
function ct(e, t, n) {
	if (Ye && Me) {
		let t = it.get(e);
		t || it.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new nt()), r.map = t, r.key = n), r.track();
	}
}
function lt(e, t, n, r, i, a) {
	let o = it.get(e);
	if (!o) {
		et++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (ze(), t === "clear") o.forEach(s);
	else {
		let i = p(e), a = i && D(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === st || !b(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(st)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(at)), m(e) && s(o.get(ot)));
				break;
			case "delete":
				i || (s(o.get(at)), m(e) && s(o.get(ot)));
				break;
			case "set": m(e) && s(o.get(at));
		}
	}
	Be();
}
function ut(e, t) {
	let n = it.get(e);
	return n && n.get(t);
}
function dt(e) {
	let t = /* @__PURE__ */ nn(e);
	return t === e ? t : (ct(t, "iterate", st), /* @__PURE__ */ en(e) ? t : t.map(an));
}
function ft(e) {
	return ct(e = /* @__PURE__ */ nn(e), "iterate", st), e;
}
function pt(e, t) {
	return /* @__PURE__ */ $t(e) ? on(/* @__PURE__ */ Qt(e) ? an(t) : t) : an(t);
}
var mt = {
	__proto__: null,
	[Symbol.iterator]() {
		return ht(this, Symbol.iterator, (e) => pt(this, e));
	},
	concat(...e) {
		return dt(this).concat(...e.map((e) => p(e) ? dt(e) : e));
	},
	entries() {
		return ht(this, "entries", (e) => (e[1] = pt(this, e[1]), e));
	},
	every(e, t) {
		return _t(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return _t(this, "filter", e, t, (e) => e.map((e) => pt(this, e)), arguments);
	},
	find(e, t) {
		return _t(this, "find", e, t, (e) => pt(this, e), arguments);
	},
	findIndex(e, t) {
		return _t(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return _t(this, "findLast", e, t, (e) => pt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return _t(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return _t(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return yt(this, "includes", e);
	},
	indexOf(...e) {
		return yt(this, "indexOf", e);
	},
	join(e) {
		return dt(this).join(e);
	},
	lastIndexOf(...e) {
		return yt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return _t(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return bt(this, "pop");
	},
	push(...e) {
		return bt(this, "push", e);
	},
	reduce(e, ...t) {
		return vt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return vt(this, "reduceRight", e, t);
	},
	shift() {
		return bt(this, "shift");
	},
	some(e, t) {
		return _t(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return bt(this, "splice", e);
	},
	toReversed() {
		return dt(this).toReversed();
	},
	toSorted(e) {
		return dt(this).toSorted(e);
	},
	toSpliced(...e) {
		return dt(this).toSpliced(...e);
	},
	unshift(...e) {
		return bt(this, "unshift", e);
	},
	values() {
		return ht(this, "values", (e) => pt(this, e));
	}
};
function ht(e, t, n) {
	let r = ft(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ en(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var gt = Array.prototype;
function _t(e, t, n, r, i, a) {
	let o = ft(e), s = o !== e && !/* @__PURE__ */ en(e), c = o[t];
	if (c !== gt[t]) {
		let t = c.apply(e, a);
		return s ? an(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, pt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function vt(e, t, n, r) {
	let i = ft(e), a = i !== e && !/* @__PURE__ */ en(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = pt(e, t)), n.call(this, t, pt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? pt(e, c) : c;
}
function yt(e, t, n) {
	let r = /* @__PURE__ */ nn(e);
	ct(r, "iterate", st);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ tn(n[0]) ? (n[0] = /* @__PURE__ */ nn(n[0]), r[t](...n)) : i;
}
function bt(e, t, n = []) {
	Ze(), ze();
	let r = (/* @__PURE__ */ nn(e))[t].apply(e, n);
	return Be(), Qe(), r;
}
var xt = /* @__PURE__ */ n("__proto__,__v_isRef,__isVue"), St = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(b));
function Ct(e) {
	b(e) || (e = String(e));
	let t = /* @__PURE__ */ nn(this);
	return ct(t, "has", e), t.hasOwnProperty(e);
}
var wt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Wt : Ut : i ? Ht : Vt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = p(e);
		if (!r) {
			let e;
			if (a && (e = mt[t])) return e;
			if (t === "hasOwnProperty") return Ct;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ sn(e) ? e : n);
		if ((b(t) ? St.has(t) : xt(t)) || (r || ct(e, "get", t), i)) return o;
		if (/* @__PURE__ */ sn(o)) {
			let e = a && D(t) ? o : o.value;
			return r && x(e) ? /* @__PURE__ */ Yt(e) : e;
		}
		return x(o) ? r ? /* @__PURE__ */ Yt(o) : /* @__PURE__ */ qt(o) : o;
	}
}, Tt = class extends wt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = p(e) && D(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ $t(i);
			if (!/* @__PURE__ */ en(n) && !/* @__PURE__ */ $t(n) && (i = /* @__PURE__ */ nn(i), n = /* @__PURE__ */ nn(n)), !a && /* @__PURE__ */ sn(i) && !/* @__PURE__ */ sn(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : f(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ sn(e) ? e : r);
		return e === /* @__PURE__ */ nn(r) && (o ? j(n, i) && lt(e, "set", t, n, i) : lt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = f(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && lt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!b(t) || !St.has(t)) && ct(e, "has", t), n;
	}
	ownKeys(e) {
		return ct(e, "iterate", p(e) ? "length" : at), Reflect.ownKeys(e);
	}
}, Et = class extends wt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Dt = /* @__PURE__ */ new Tt(), Ot = /* @__PURE__ */ new Et(), kt = /* @__PURE__ */ new Tt(!0), At = /* @__PURE__ */ new Et(!0), jt = (e) => e, Mt = (e) => Reflect.getPrototypeOf(e);
function Nt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ nn(i), o = m(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, u = i[e](...r), d = n ? jt : t ? on : an;
		return !t && ct(a, "iterate", c ? ot : at), l(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Pt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Ft(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ nn(r), a = /* @__PURE__ */ nn(n);
			e || (j(n, a) && ct(i, "get", n), ct(i, "get", a));
			let { has: o } = Mt(i), s = t ? jt : e ? on : an;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && ct(/* @__PURE__ */ nn(t), "iterate", at), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ nn(n), i = /* @__PURE__ */ nn(t);
			return e || (j(t, i) && ct(r, "has", t), ct(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ nn(a), s = t ? jt : e ? on : an;
			return !e && ct(o, "iterate", at), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return l(n, e ? {
		add: Pt("add"),
		set: Pt("set"),
		delete: Pt("delete"),
		clear: Pt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ nn(this), r = Mt(n), i = /* @__PURE__ */ nn(e), a = !t && !/* @__PURE__ */ en(e) && !/* @__PURE__ */ $t(e) ? i : e;
			return r.has.call(n, a) || j(e, a) && r.has.call(n, e) || j(i, a) && r.has.call(n, i) || (n.add(a), lt(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ en(n) && !/* @__PURE__ */ $t(n) && (n = /* @__PURE__ */ nn(n));
			let r = /* @__PURE__ */ nn(this), { has: i, get: a } = Mt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ nn(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? j(n, s) && lt(r, "set", e, n, s) : lt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ nn(this), { has: n, get: r } = Mt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ nn(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && lt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ nn(this), t = e.size !== 0, n = e.clear();
			return t && lt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Nt(r, e, t);
	}), n;
}
function It(e, t) {
	let n = Ft(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(f(n, r) && r in t ? n : t, r, i);
}
var Lt = { get: /* @__PURE__ */ It(!1, !1) }, Rt = { get: /* @__PURE__ */ It(!1, !0) }, zt = { get: /* @__PURE__ */ It(!0, !1) }, Bt = { get: /* @__PURE__ */ It(!0, !0) }, Vt = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new WeakMap(), Ut = /* @__PURE__ */ new WeakMap(), Wt = /* @__PURE__ */ new WeakMap();
function Gt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
function Kt(e) {
	return e.__v_skip || !Object.isExtensible(e) ? 0 : Gt(T(e));
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return /* @__PURE__ */ $t(e) ? e : Zt(e, !1, Dt, Lt, Vt);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return Zt(e, !1, kt, Rt, Ht);
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return Zt(e, !0, Ot, zt, Ut);
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return Zt(e, !0, At, Bt, Wt);
}
function Zt(e, t, n, r, i) {
	if (!x(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
	let a = Kt(e);
	if (a === 0) return e;
	let o = i.get(e);
	if (o) return o;
	let s = new Proxy(e, a === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	return /* @__PURE__ */ $t(e) ? /* @__PURE__ */ Qt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function $t(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function en(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function tn(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function nn(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ nn(t) : e;
}
function rn(e) {
	return !f(e, "__v_skip") && Object.isExtensible(e) && oe(e, "__v_skip", !0), e;
}
var an = (e) => x(e) ? /* @__PURE__ */ qt(e) : e, on = (e) => x(e) ? /* @__PURE__ */ Yt(e) : e;
// @__NO_SIDE_EFFECTS__
function sn(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function F(e) {
	return ln(e, !1);
}
// @__NO_SIDE_EFFECTS__
function cn(e) {
	return ln(e, !0);
}
function ln(e, t) {
	return /* @__PURE__ */ sn(e) ? e : new un(e, t);
}
var un = class {
	constructor(e, t) {
		this.dep = new nt(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ nn(e), this._value = t ? e : an(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ en(e) || /* @__PURE__ */ $t(e);
		e = n ? e : /* @__PURE__ */ nn(e), j(e, t) && (this._rawValue = e, this._value = n ? e : an(e), this.dep.trigger());
	}
};
function dn(e) {
	e.dep && e.dep.trigger();
}
function I(e) {
	return /* @__PURE__ */ sn(e) ? e.value : e;
}
function fn(e) {
	return v(e) ? e() : I(e);
}
var pn = {
	get: (e, t, n) => t === "__v_raw" ? e : I(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ sn(i) && !/* @__PURE__ */ sn(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function mn(e) {
	return /* @__PURE__ */ Qt(e) ? e : new Proxy(e, pn);
}
var hn = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new nt(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function gn(e) {
	return new hn(e);
}
// @__NO_SIDE_EFFECTS__
function _n(e) {
	let t = p(e) ? Array(e.length) : {};
	for (let n in e) t[n] = xn(e, n);
	return t;
}
var vn = class {
	constructor(e, t, n) {
		this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = b(t) ? t : String(t), this._raw = /* @__PURE__ */ nn(e);
		let r = !0, i = e;
		if (!p(e) || b(this._key) || !D(this._key)) do
			r = !/* @__PURE__ */ tn(i) || /* @__PURE__ */ en(i);
		while (r && (i = i.__v_raw));
		this._shallow = r;
	}
	get value() {
		let e = this._object[this._key];
		return this._shallow && (e = I(e)), this._value = e === void 0 ? this._defaultValue : e;
	}
	set value(e) {
		if (this._shallow && /* @__PURE__ */ sn(this._raw[this._key])) {
			let t = this._object[this._key];
			if (/* @__PURE__ */ sn(t)) {
				t.value = e;
				return;
			}
		}
		this._object[this._key] = e;
	}
	get dep() {
		return ut(this._raw, this._key);
	}
}, yn = class {
	constructor(e) {
		this._getter = e, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
	}
	get value() {
		return this._value = this._getter();
	}
};
// @__NO_SIDE_EFFECTS__
function bn(e, t, n) {
	return /* @__PURE__ */ sn(e) ? e : v(e) ? new yn(e) : x(e) && arguments.length > 1 ? xn(e, t, n) : /* @__PURE__ */ F(e);
}
function xn(e, t, n) {
	return new vn(e, t, n);
}
var Sn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new nt(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = et - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && Me !== this) return Re(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return We(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Cn(e, t, n = !1) {
	let r, i;
	return v(e) ? r = e : (r = e.get, i = e.set), new Sn(r, i, n);
}
var wn = {
	GET: "get",
	HAS: "has",
	ITERATE: "iterate"
}, Tn = {
	SET: "set",
	ADD: "add",
	DELETE: "delete",
	CLEAR: "clear"
}, En = {}, Dn = /* @__PURE__ */ new WeakMap(), On = void 0;
function kn() {
	return On;
}
function An(e, t = !1, n = On) {
	if (n) {
		let t = Dn.get(n);
		t || Dn.set(n, t = []), t.push(e);
	}
}
function jn(e, t, n = r) {
	let { immediate: i, deep: o, once: s, scheduler: c, augmentJob: l, call: d } = n, f = (e) => o ? e : /* @__PURE__ */ en(e) || o === !1 || o === 0 ? Mn(e, 1) : Mn(e), m, h, g, _, y = !1, b = !1;
	if (/* @__PURE__ */ sn(e) ? (h = () => e.value, y = /* @__PURE__ */ en(e)) : /* @__PURE__ */ Qt(e) ? (h = () => f(e), y = !0) : p(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Qt(e) || /* @__PURE__ */ en(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ sn(e)) return e.value;
		if (/* @__PURE__ */ Qt(e)) return f(e);
		if (v(e)) return d ? d(e, 2) : e();
	})) : h = v(e) ? t ? d ? () => d(e, 2) : e : () => {
		if (g) {
			Ze();
			try {
				g();
			} finally {
				Qe();
			}
		}
		let t = On;
		On = m;
		try {
			return d ? d(e, 3, [_]) : e(_);
		} finally {
			On = t;
		}
	} : a, t && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => Mn(e(), t);
	}
	let x = Ae(), S = () => {
		m.stop(), x && x.active && u(x.effects, m);
	};
	if (s && t) {
		let e = t;
		t = (...t) => {
			e(...t), S();
		};
	}
	let C = b ? Array(e.length).fill(En) : En, w = (e) => {
		if (!(!(m.flags & 1) || !m.dirty && !e)) if (t) {
			let e = m.run();
			if (o || y || (b ? e.some((e, t) => j(e, C[t])) : j(e, C))) {
				g && g();
				let n = On;
				On = m;
				try {
					let n = [
						e,
						C === En ? void 0 : b && C[0] === En ? [] : C,
						_
					];
					C = e, d ? d(t, 3, n) : t(...n);
				} finally {
					On = n;
				}
			}
		} else m.run();
	};
	return l && l(w), m = new Pe(h), m.scheduler = c ? () => c(w, !1) : w, _ = (e) => An(e, !1, m), g = m.onStop = () => {
		let e = Dn.get(m);
		if (e) {
			if (d) d(e, 4);
			else for (let t of e) t();
			Dn.delete(m);
		}
	}, t ? i ? w(!0) : C = m.run() : c ? c(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function Mn(e, t = Infinity, n) {
	if (t <= 0 || !x(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ sn(e)) Mn(e.value, t, n);
	else if (p(e)) for (let r = 0; r < e.length; r++) Mn(e[r], t, n);
	else if (h(e) || m(e)) e.forEach((e) => {
		Mn(e, t, n);
	});
	else if (E(e)) {
		for (let r in e) Mn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Mn(e[r], t, n);
	}
	return e;
}
//#endregion
//#region ../../crm/frontend/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var Nn = [];
function Pn(e) {
	Nn.push(e);
}
function Fn() {
	Nn.pop();
}
function In(e, t) {}
var Ln = {
	SETUP_FUNCTION: 0,
	0: "SETUP_FUNCTION",
	RENDER_FUNCTION: 1,
	1: "RENDER_FUNCTION",
	NATIVE_EVENT_HANDLER: 5,
	5: "NATIVE_EVENT_HANDLER",
	COMPONENT_EVENT_HANDLER: 6,
	6: "COMPONENT_EVENT_HANDLER",
	VNODE_HOOK: 7,
	7: "VNODE_HOOK",
	DIRECTIVE_HOOK: 8,
	8: "DIRECTIVE_HOOK",
	TRANSITION_HOOK: 9,
	9: "TRANSITION_HOOK",
	APP_ERROR_HANDLER: 10,
	10: "APP_ERROR_HANDLER",
	APP_WARN_HANDLER: 11,
	11: "APP_WARN_HANDLER",
	FUNCTION_REF: 12,
	12: "FUNCTION_REF",
	ASYNC_COMPONENT_LOADER: 13,
	13: "ASYNC_COMPONENT_LOADER",
	SCHEDULER: 14,
	14: "SCHEDULER",
	COMPONENT_UPDATE: 15,
	15: "COMPONENT_UPDATE",
	APP_UNMOUNT_CLEANUP: 16,
	16: "APP_UNMOUNT_CLEANUP"
}, Rn = {
	sp: "serverPrefetch hook",
	bc: "beforeCreate hook",
	c: "created hook",
	bm: "beforeMount hook",
	m: "mounted hook",
	bu: "beforeUpdate hook",
	u: "updated",
	bum: "beforeUnmount hook",
	um: "unmounted hook",
	a: "activated hook",
	da: "deactivated hook",
	ec: "errorCaptured hook",
	rtc: "renderTracked hook",
	rtg: "renderTriggered hook",
	0: "setup function",
	1: "render function",
	2: "watcher getter",
	3: "watcher callback",
	4: "watcher cleanup function",
	5: "native event handler",
	6: "component event handler",
	7: "vnode hook",
	8: "directive hook",
	9: "transition hook",
	10: "app errorHandler",
	11: "app warnHandler",
	12: "ref function",
	13: "async component loader",
	14: "scheduler flush",
	15: "component update",
	16: "app unmount cleanup function"
};
function zn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Vn(e, t, n);
	}
}
function Bn(e, t, n, r) {
	if (v(e)) {
		let i = zn(e, t, n, r);
		return i && S(i) && i.catch((e) => {
			Vn(e, t, n);
		}), i;
	}
	if (p(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Bn(e[a], t, n, r));
		return i;
	}
}
function Vn(e, t, n, i = !0) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || r;
	if (t) {
		let r = t.parent, i = t.proxy, a = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t) {
				for (let n = 0; n < t.length; n++) if (t[n](e, i, a) === !1) return;
			}
			r = r.parent;
		}
		if (o) {
			Ze(), zn(o, null, 10, [
				e,
				i,
				a
			]), Qe();
			return;
		}
	}
	Hn(e, n, a, i, s);
}
function Hn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var Un = [], Wn = -1, Gn = [], Kn = null, qn = 0, Jn = /* @__PURE__ */ Promise.resolve(), Yn = null;
function L(e) {
	let t = Yn || Jn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Xn(e) {
	let t = Wn + 1, n = Un.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Un[r], a = nr(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Zn(e) {
	if (!(e.flags & 1)) {
		let t = nr(e), n = Un[Un.length - 1];
		!n || !(e.flags & 2) && t >= nr(n) ? Un.push(e) : Un.splice(Xn(t), 0, e), e.flags |= 1, Qn();
	}
}
function Qn() {
	Yn ||= Jn.then(rr);
}
function $n(e) {
	p(e) ? Gn.push(...e) : Kn && e.id === -1 ? Kn.splice(qn + 1, 0, e) : e.flags & 1 || (Gn.push(e), e.flags |= 1), Qn();
}
function er(e, t, n = Wn + 1) {
	for (; n < Un.length; n++) {
		let t = Un[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			Un.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function tr(e) {
	if (Gn.length) {
		let e = [...new Set(Gn)].sort((e, t) => nr(e) - nr(t));
		if (Gn.length = 0, Kn) {
			Kn.push(...e);
			return;
		}
		for (Kn = e, qn = 0; qn < Kn.length; qn++) {
			let e = Kn[qn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Kn = null, qn = 0;
	}
}
var nr = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function rr(e) {
	try {
		for (Wn = 0; Wn < Un.length; Wn++) {
			let e = Un[Wn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), zn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Wn < Un.length; Wn++) {
			let e = Un[Wn];
			e && (e.flags &= -2);
		}
		Wn = -1, Un.length = 0, tr(e), Yn = null, (Un.length || Gn.length) && rr(e);
	}
}
var ir, ar = [];
function or(e, t) {
	ir = e, ir ? (ir.enabled = !0, ar.forEach(({ event: e, args: t }) => ir.emit(e, ...t)), ar = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		or(e, t);
	}), setTimeout(() => {
		ir || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, ar = []);
	}, 3e3)) : ar = [];
}
var sr = null, cr = null;
function lr(e) {
	let t = sr;
	return sr = e, cr = e && e.type.__scopeId || null, t;
}
function ur(e) {
	cr = e;
}
function dr() {
	cr = null;
}
var fr = (e) => R;
function R(e, t = sr, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && is(-1);
		let i = lr(t), a;
		try {
			a = e(...n);
		} finally {
			lr(i), r._d && is(1);
		}
		return a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function pr(e, t) {
	if (sr === null) return e;
	let n = Bs(sr), i = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [a, o, s, c = r] = t[e];
		a && (v(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && Mn(o), i.push({
			dir: a,
			instance: n,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function mr(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Ze(), Bn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Qe());
	}
}
function hr(e, t) {
	if (Ss) {
		let n = Ss.provides, r = Ss.parent && Ss.parent.provides;
		r === n && (n = Ss.provides = Object.create(r)), n[e] = t;
	}
}
function gr(e, t, n = !1) {
	let r = Cs();
	if (r || Ka) {
		let i = Ka ? Ka._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && v(t) ? t.call(r && r.proxy) : t;
	}
}
function _r() {
	return !!(Cs() || Ka);
}
var vr = /* @__PURE__ */ Symbol.for("v-scx"), yr = () => gr(vr);
function br(e, t) {
	return Cr(e, null, t);
}
function xr(e, t) {
	return Cr(e, null, { flush: "post" });
}
function Sr(e, t) {
	return Cr(e, null, { flush: "sync" });
}
function z(e, t, n) {
	return Cr(e, t, n);
}
function Cr(e, t, n = r) {
	let { immediate: i, deep: o, flush: s, once: c } = n, u = l({}, n), d = t && i || !t && s !== "post", f;
	if (ks) {
		if (s === "sync") {
			let e = yr();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = a, e.resume = a, e.pause = a, e;
		}
	}
	let p = Ss;
	u.call = (e, t, n) => Bn(e, p, t, n);
	let m = !1;
	s === "post" ? u.scheduler = (e) => {
		Eo(e, p && p.suspense);
	} : s !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : Zn(e);
	}), u.augmentJob = (e) => {
		t && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = jn(e, t, u);
	return ks && (f ? f.push(h) : d && h()), h;
}
function wr(e, t, n) {
	let r = this.proxy, i = y(e) ? e.includes(".") ? Tr(r, e) : () => r[e] : e.bind(r, r), a;
	v(t) ? a = t : (a = t.handler, n = t);
	let o = Es(this), s = Cr(i, a.bind(r), n);
	return o(), s;
}
function Tr(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Er = /* @__PURE__ */ new WeakMap(), Dr = /* @__PURE__ */ Symbol("_vte"), Or = (e) => e.__isTeleport, kr = (e) => e && (e.disabled || e.disabled === ""), Ar = (e) => e && (e.defer || e.defer === ""), jr = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Mr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Nr = (e, t) => {
	let n = e && e.to;
	return y(n) ? t ? t(n) : null : n;
}, Pr = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g } } = l, _ = kr(t.props), { dynamicChildren: v } = t, y = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, b = (e = t) => {
			let n = kr(e.props), r = e.target = Nr(e.props, m), a = zr(r, e, h, p);
			r && (o !== "svg" && jr(r) ? o = "svg" : o !== "mathml" && Mr(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (y(e, r, a), Rr(e, !1)));
		}, x = (e) => {
			let t = () => {
				Er.get(e) === t && (Er.delete(e), kr(e.props) && (y(e, n, e.anchor), Rr(e, !0)), b(e));
			};
			Er.set(e, t), Eo(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), Ar(t.props) || a && a.pendingBranch) {
				x(t);
				return;
			}
			_ && (y(t, n, i), Rr(t, !0)), b();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = Er.get(e);
			if (u) {
				u.flags |= 8, Er.delete(e), x(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = kr(e.props), y = g ? n : p, b = g ? r : h;
			if (o === "svg" || jr(p) ? o = "svg" : (o === "mathml" || Mr(p)) && (o = "mathml"), v ? (f(e.dynamicChildren, v, y, i, a, o, s), No(e, t, !0)) : c || d(e, t, y, b, i, a, o, s, !1), _) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Fr(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = t.target = Nr(t.props, m);
				e && Fr(t, e, null, l, 0);
			} else g && Fr(t, p, h, l, 1);
			Rr(t, _);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = a || !kr(f), m = Er.get(e);
		if (m && (m.flags |= 8, Er.delete(e), p = !1), d && (i(l), i(u)), a && i(c), o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, p, !!i.dynamicChildren);
		}
	},
	move: Fr,
	hydrate: Ir
};
function Fr(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && r(e.targetAnchor, t, n);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), (!d || kr(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function Ir(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
	function f(e, n) {
		let r = n;
		for (; r;) {
			if (r && r.nodeType === 8) {
				if (r.data === "teleport start anchor") t.targetStart = r;
				else if (r.data === "teleport anchor") {
					t.targetAnchor = r, e._lpa = t.targetAnchor && o(t.targetAnchor);
					break;
				}
			}
			r = o(r);
		}
	}
	function p(e, t) {
		t.anchor = d(o(e), t, s(e), n, r, i, a);
	}
	let m = t.target = Nr(t.props, c), h = kr(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || zr(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || zr(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), Rr(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var Lr = Pr;
function Rr(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function zr(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[Dr] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var Br = /* @__PURE__ */ Symbol("_leaveCb"), Vr = /* @__PURE__ */ Symbol("_enterCb");
function Hr() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return Vi(() => {
		e.isMounted = !0;
	}), Wi(() => {
		e.isUnmounting = !0;
	}), e;
}
var Ur = [Function, Array], Wr = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: Ur,
	onEnter: Ur,
	onAfterEnter: Ur,
	onEnterCancelled: Ur,
	onBeforeLeave: Ur,
	onLeave: Ur,
	onAfterLeave: Ur,
	onLeaveCancelled: Ur,
	onBeforeAppear: Ur,
	onAppear: Ur,
	onAfterAppear: Ur,
	onAppearCancelled: Ur
}, Gr = (e) => {
	let t = e.subTree;
	return t.component ? Gr(t.component) : t;
}, Kr = {
	name: "BaseTransition",
	props: Wr,
	setup(e, { slots: t }) {
		let n = Cs(), r = Hr();
		return () => {
			let i = t.default && ei(t.default(), !0);
			if (!i || !i.length) return;
			let a = qr(i), o = /* @__PURE__ */ nn(e), { mode: s } = o;
			if (r.isLeaving) return Zr(a);
			let c = Qr(a);
			if (!c) return Zr(a);
			let l = Xr(c, o, r, n, (e) => l = e);
			c.type !== Qo && $r(c, l);
			let u = n.subTree && Qr(n.subTree);
			if (u && u.type !== Qo && !ss(u, c) && Gr(n).type !== Qo) {
				let e = Xr(u, o, r, n);
				if ($r(u, e), s === "out-in" && c.type !== Qo) return r.isLeaving = !0, e.afterLeave = () => {
					r.isLeaving = !1, n.job.flags & 8 || n.update(), delete e.afterLeave, u = void 0;
				}, Zr(a);
				s === "in-out" && c.type !== Qo ? e.delayLeave = (e, t, n) => {
					let i = Yr(r, u);
					i[String(u.key)] = u, e[Br] = () => {
						t(), e[Br] = void 0, delete l.delayedLeave, u = void 0;
					}, l.delayedLeave = () => {
						n(), delete l.delayedLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function qr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Qo) {
			t = n;
			break;
		}
	}
	return t;
}
var Jr = Kr;
function Yr(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function Xr(e, t, n, r, i) {
	let { appear: a, mode: o, persisted: s = !1, onBeforeEnter: c, onEnter: l, onAfterEnter: u, onEnterCancelled: d, onBeforeLeave: f, onLeave: m, onAfterLeave: h, onLeaveCancelled: g, onBeforeAppear: _, onAppear: v, onAfterAppear: y, onAppearCancelled: b } = t, x = String(e.key), S = Yr(n, e), C = (e, t) => {
		e && Bn(e, r, 9, t);
	}, w = (e, t) => {
		let n = t[1];
		C(e, t), p(e) ? e.every((e) => e.length <= 1) && n() : e.length <= 1 && n();
	}, T = {
		mode: o,
		persisted: s,
		beforeEnter(t) {
			let r = c;
			if (!n.isMounted) if (a) r = _ || c;
			else return;
			t[Br] && t[Br](!0);
			let i = S[x];
			i && ss(e, i) && i.el[Br] && i.el[Br](), C(r, [t]);
		},
		enter(t) {
			if (S[x] === e) return;
			let r = l, i = u, o = d;
			if (!n.isMounted) if (a) r = v || l, i = y || u, o = b || d;
			else return;
			let s = !1;
			t[Vr] = (e) => {
				s || (s = !0, C(e ? o : i, [t]), T.delayedLeave && T.delayedLeave(), t[Vr] = void 0);
			};
			let c = t[Vr].bind(null, !1);
			r ? w(r, [t, c]) : c();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[Vr] && t[Vr](!0), n.isUnmounting) return r();
			C(f, [t]);
			let a = !1;
			t[Br] = (n) => {
				a || (a = !0, r(), C(n ? g : h, [t]), t[Br] = void 0, S[i] === e && delete S[i]);
			};
			let o = t[Br].bind(null, !1);
			S[i] = e, m ? w(m, [t, o]) : o();
		},
		clone(e) {
			let a = Xr(e, t, n, r, i);
			return i && i(a), a;
		}
	};
	return T;
}
function Zr(e) {
	if (ki(e)) return e = fs(e), e.children = null, e;
}
function Qr(e) {
	if (!ki(e)) return Or(e.type) && e.children ? qr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && v(n.default)) return n.default();
	}
}
function $r(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, $r(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function ei(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === H ? (o.patchFlag & 128 && i++, r = r.concat(ei(o.children, t, s))) : (t || o.type !== Qo) && r.push(s == null ? o : fs(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
// @__NO_SIDE_EFFECTS__
function B(e, t) {
	return v(e) ? /* @__PURE__ */ l({ name: e.name }, t, { setup: e }) : e;
}
function ti() {
	let e = Cs();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ni(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function ri(e) {
	let t = Cs(), n = /* @__PURE__ */ cn(null);
	if (t) {
		let i = t.refs === r ? t.refs = {} : t.refs;
		Object.defineProperty(i, e, {
			enumerable: !0,
			get: () => n.value,
			set: (e) => n.value = e
		});
	}
	return n;
}
function ii(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var ai = /* @__PURE__ */ new WeakMap();
function oi(e, t, n, i, a = !1) {
	if (p(e)) {
		e.forEach((e, r) => oi(e, t && (p(t) ? t[r] : t), n, i, a));
		return;
	}
	if (Ei(i) && !a) {
		i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && oi(e, t, n, i.component.subTree);
		return;
	}
	let s = i.shapeFlag & 4 ? Bs(i.component) : i.el, c = a ? null : s, { i: l, r: d } = e, m = t && t.r, h = l.refs === r ? l.refs = {} : l.refs, g = l.setupState, _ = /* @__PURE__ */ nn(g), b = g === r ? o : (e) => !ii(h, e) && f(_, e), x = (e, t) => !(t && ii(h, t));
	if (m != null && m !== d) {
		if (si(t), y(m)) h[m] = null, b(m) && (g[m] = null);
		else if (/* @__PURE__ */ sn(m)) {
			let e = t;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (v(d)) zn(d, l, 12, [c, h]);
	else {
		let t = y(d), r = /* @__PURE__ */ sn(d);
		if (t || r) {
			let i = () => {
				if (e.f) {
					let n = t ? b(d) ? g[d] : h[d] : x(d) || !e.k ? d.value : h[e.k];
					if (a) p(n) && u(n, s);
					else if (p(n)) n.includes(s) || n.push(s);
					else if (t) h[d] = [s], b(d) && (g[d] = h[d]);
					else {
						let t = [s];
						x(d, e.k) && (d.value = t), e.k && (h[e.k] = t);
					}
				} else t ? (h[d] = c, b(d) && (g[d] = c)) : r && (x(d, e.k) && (d.value = c), e.k && (h[e.k] = c));
			};
			if (c) {
				let t = () => {
					i(), ai.delete(e);
				};
				t.id = -1, ai.set(e, t), Eo(t, n);
			} else si(e), i();
		}
	}
}
function si(e) {
	let t = ai.get(e);
	t && (t.flags |= 8, ai.delete(e));
}
var ci = !1, li = () => {
	ci ||= (console.error("Hydration completed but contains mismatches."), !0);
}, ui = (e) => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject", di = (e) => e.namespaceURI.includes("MathML"), fi = (e) => {
	if (e.nodeType === 1) {
		if (ui(e)) return "svg";
		if (di(e)) return "mathml";
	}
}, pi = (e) => e.nodeType === 8;
function mi(e) {
	let { mt: t, p: n, o: { patchProp: r, createText: i, nextSibling: a, parentNode: o, remove: c, insert: l, createComment: u } } = e, d = (e, t) => {
		if (!t.hasChildNodes()) {
			n(null, e, t), tr(), t._vnode = e;
			return;
		}
		f(t.firstChild, e, null, null, null), tr(), t._vnode = e;
	}, f = (n, r, s, c, u, d = !1) => {
		d ||= !!r.dynamicChildren;
		let b = pi(n) && n.data === "[", x = () => g(n, r, s, c, u, b), { type: S, ref: C, shapeFlag: w, patchFlag: T } = r, E = n.nodeType;
		r.el = n, T === -2 && (d = !1, r.dynamicChildren = null);
		let D = null;
		switch (S) {
			case Zo:
				E === 3 ? (n.data !== r.children && (li(), n.data = r.children), D = a(n)) : r.children === "" ? (l(r.el = i(""), o(n), n), D = n) : D = x();
				break;
			case Qo:
				y(n) ? (D = a(n), v(r.el = n.content.firstChild, n, s)) : D = E !== 8 || b ? x() : a(n);
				break;
			case $o:
				if (b && (n = a(n), E = n.nodeType), E === 1 || E === 3) {
					D = n;
					let e = !r.children.length;
					for (let t = 0; t < r.staticCount; t++) e && (r.children += D.nodeType === 1 ? D.outerHTML : D.data), t === r.staticCount - 1 && (r.anchor = D), D = a(D);
					return b ? a(D) : D;
				}
				x();
				break;
			case H:
				D = b ? h(n, r, s, c, u, d) : x();
				break;
			default: if (w & 1) D = (E !== 1 || r.type.toLowerCase() !== n.tagName.toLowerCase()) && !y(n) ? x() : p(n, r, s, c, u, d);
			else if (w & 6) {
				r.slotScopeIds = u;
				let e = o(n);
				if (D = b ? _(n) : pi(n) && n.data === "teleport start" ? _(n, n.data, "teleport end") : a(n), t(r, e, null, s, c, fi(e), d), Ei(r) && !r.type.__asyncResolved) {
					let t;
					b ? (t = q(H), t.anchor = D ? D.previousSibling : e.lastChild) : t = n.nodeType === 3 ? ps("") : q("div"), t.el = n, r.component.subTree = t;
				}
			} else w & 64 ? D = E === 8 ? r.type.hydrate(n, r, s, c, u, d, e, m) : x() : w & 128 && (D = r.type.hydrate(n, r, s, c, fi(o(n)), u, d, e, f));
		}
		return C != null && oi(C, null, c, r), D;
	}, p = (e, t, n, i, a, o) => {
		o ||= !!t.dynamicChildren;
		let { type: l, props: u, patchFlag: d, shapeFlag: f, dirs: p, transition: h } = t, g = l === "input" || l === "option";
		if (g || d !== -1) {
			p && mr(t, null, n, "created");
			let l = !1;
			if (y(e)) {
				l = Mo(null, h) && n && n.vnode.props && n.vnode.props.appear;
				let r = e.content.firstChild;
				if (l) {
					let e = r.getAttribute("class");
					e && (r.$cls = e), h.beforeEnter(r);
				}
				v(r, e, n), t.el = e = r;
			}
			if (f & 16 && !(u && (u.innerHTML || u.textContent))) {
				let r = m(e.firstChild, t, e, n, i, a, o);
				for (; r;) {
					_i(e, 1) || li();
					let t = r;
					r = r.nextSibling, c(t);
				}
			} else if (f & 8) {
				let n = t.children;
				n[0] === "\n" && (e.tagName === "PRE" || e.tagName === "TEXTAREA") && (n = n.slice(1));
				let { textContent: r } = e;
				r !== n && r !== n.replace(/\r\n|\r/g, "\n") && (_i(e, 0) || li(), e.textContent = t.children);
			}
			if (u) {
				if (g || !o || d & 48) {
					let t = e.tagName.includes("-");
					for (let i in u) (g && (i.endsWith("value") || i === "indeterminate") || s(i) && !ee(i) || i[0] === "." || t && !ee(i)) && r(e, i, null, u[i], void 0, n);
				} else if (u.onClick) r(e, "onClick", null, u.onClick, void 0, n);
				else if (d & 4 && /* @__PURE__ */ Qt(u.style)) for (let e in u.style) u.style[e];
			}
			let _;
			(_ = u && u.onVnodeBeforeMount) && vs(_, n, t), p && mr(t, null, n, "beforeMount"), ((_ = u && u.onVnodeMounted) || p || l) && Jo(() => {
				_ && vs(_, n, t), l && h.enter(e), p && mr(t, null, n, "mounted");
			}, i);
		}
		return e.nextSibling;
	}, m = (e, t, r, o, s, c, u) => {
		u ||= !!t.dynamicChildren;
		let d = t.children, p = d.length;
		for (let t = 0; t < p; t++) {
			let m = u ? d[t] : d[t] = hs(d[t]), h = m.type === Zo;
			e ? (h && !u && t + 1 < p && hs(d[t + 1]).type === Zo && (l(i(e.data.slice(m.children.length)), r, a(e)), e.data = m.children), e = f(e, m, o, s, c, u)) : h && !m.children ? l(m.el = i(""), r) : (_i(r, 1) || li(), n(null, m, r, null, o, s, fi(r), c));
		}
		return e;
	}, h = (e, t, n, r, i, s) => {
		let { slotScopeIds: c } = t;
		c && (i = i ? i.concat(c) : c);
		let d = o(e), f = m(a(e), t, d, n, r, i, s);
		return f && pi(f) && f.data === "]" ? a(t.anchor = f) : (li(), l(t.anchor = u("]"), d, f), f);
	}, g = (e, t, r, i, s, l) => {
		if (_i(e.parentElement, 1) || li(), t.el = null, l) {
			let t = _(e);
			for (;;) {
				let n = a(e);
				if (n && n !== t) c(n);
				else break;
			}
		}
		let u = a(e), d = o(e);
		return c(e), n(null, t, d, u, r, i, fi(d), s), r && (r.vnode.el = t.el, oo(r, t.el)), u;
	}, _ = (e, t = "[", n = "]") => {
		let r = 0;
		for (; e;) if (e = a(e), e && pi(e) && (e.data === t && r++, e.data === n)) {
			if (r === 0) return a(e);
			r--;
		}
		return e;
	}, v = (e, t, n) => {
		let r = t.parentNode;
		r && r.replaceChild(e, t);
		let i = n;
		for (; i;) i.vnode.el === t && (i.vnode.el = i.subTree.el = e), i = i.parent;
	}, y = (e) => e.nodeType === 1 && e.tagName === "TEMPLATE";
	return [d, f];
}
var hi = "data-allow-mismatch", gi = {
	0: "text",
	1: "children",
	2: "class",
	3: "style",
	4: "attribute"
};
function _i(e, t) {
	if (t === 0 || t === 1) for (; e && !e.hasAttribute(hi);) e = e.parentElement;
	let n = e && e.getAttribute(hi);
	if (n == null) return !1;
	if (n === "") return !0;
	{
		let e = n.split(",");
		return t === 0 && e.includes("children") ? !0 : e.includes(gi[t]);
	}
}
var vi = ue().requestIdleCallback || ((e) => setTimeout(e, 1)), yi = ue().cancelIdleCallback || ((e) => clearTimeout(e)), bi = (e = 1e4) => (t) => {
	let n = vi(t, { timeout: e });
	return () => yi(n);
};
function xi(e) {
	let { top: t, left: n, bottom: r, right: i } = e.getBoundingClientRect(), { innerHeight: a, innerWidth: o } = window;
	return (t > 0 && t < a || r > 0 && r < a) && (n > 0 && n < o || i > 0 && i < o);
}
var Si = (e) => (t, n) => {
	let r = new IntersectionObserver((e) => {
		for (let n of e) if (n.isIntersecting) {
			r.disconnect(), t();
			break;
		}
	}, e);
	return n((e) => {
		if (e instanceof Element) {
			if (xi(e)) return t(), r.disconnect(), !1;
			r.observe(e);
		}
	}), () => r.disconnect();
}, Ci = (e) => (t) => {
	if (e) {
		let n = matchMedia(e);
		if (n.matches) t();
		else return n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t);
	}
}, wi = (e = []) => (t, n) => {
	y(e) && (e = [e]);
	let r = !1, i = (e) => {
		r || (r = !0, a(), t(), e.target.dispatchEvent(new e.constructor(e.type, e)));
	}, a = () => {
		n((t) => {
			for (let n of e) t.removeEventListener(n, i);
		});
	};
	return n((t) => {
		for (let n of e) t.addEventListener(n, i, { once: !0 });
	}), a;
};
function Ti(e, t) {
	if (pi(e) && e.data === "[") {
		let n = 1, r = e.nextSibling;
		for (; r;) {
			if (r.nodeType === 1) {
				if (t(r) === !1) break;
			} else if (pi(r)) if (r.data === "]") {
				if (--n === 0) break;
			} else r.data === "[" && n++;
			r = r.nextSibling;
		}
	} else t(e);
}
var Ei = (e) => !!e.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function Di(e) {
	v(e) && (e = { loader: e });
	let { loader: t, loadingComponent: n, errorComponent: r, delay: i = 200, hydrate: a, timeout: o, suspensible: s = !0, onError: c } = e, l = null, u, d = 0, f = () => (d++, l = null, p()), p = () => {
		let e;
		return l || (e = l = t().catch((e) => {
			if (e = e instanceof Error ? e : Error(String(e)), c) return new Promise((t, n) => {
				c(e, () => t(f()), () => n(e), d + 1);
			});
			throw e;
		}).then((t) => e !== l && l ? l : (t && (t.__esModule || t[Symbol.toStringTag] === "Module") && (t = t.default), u = t, t)));
	};
	return /* @__PURE__ */ B({
		name: "AsyncComponentWrapper",
		__asyncLoader: p,
		__asyncHydrate(e, t, n) {
			let r = !1;
			(t.bu ||= []).push(() => r = !0);
			let i = () => {
				r || n();
			}, o = a ? () => {
				let n = a(i, (t) => Ti(e, t));
				n && (t.bum ||= []).push(n);
			} : i;
			u ? o() : p().then(() => !t.isUnmounted && o());
		},
		get __asyncResolved() {
			return u;
		},
		setup() {
			let e = Ss;
			if (ni(e), u) return () => Oi(u, e);
			let t = (t) => {
				l = null, Vn(t, e, 13, !r);
			};
			if (s && e.suspense || ks) return p().then((t) => () => Oi(t, e)).catch((e) => (t(e), () => r ? q(r, { error: e }) : null));
			let a = /* @__PURE__ */ F(!1), c = /* @__PURE__ */ F(), d = /* @__PURE__ */ F(!!i);
			return i && setTimeout(() => {
				d.value = !1;
			}, i), o != null && setTimeout(() => {
				if (!a.value && !c.value) {
					let e = /* @__PURE__ */ Error(`Async component timed out after ${o}ms.`);
					t(e), c.value = e;
				}
			}, o), p().then(() => {
				a.value = !0, e.parent && ki(e.parent.vnode) && e.parent.update();
			}).catch((e) => {
				t(e), c.value = e;
			}), () => {
				if (a.value && u) return Oi(u, e);
				if (c.value && r) return q(r, { error: c.value });
				if (n && !d.value) return Oi(n, e);
			};
		}
	});
}
function Oi(e, t) {
	let { ref: n, props: r, children: i, ce: a } = t.vnode, o = q(e, r, i);
	return o.ref = n, o.ce = a, delete t.vnode.ce, o;
}
var ki = (e) => e.type.__isKeepAlive, Ai = {
	name: "KeepAlive",
	__isKeepAlive: !0,
	props: {
		include: [
			String,
			RegExp,
			Array
		],
		exclude: [
			String,
			RegExp,
			Array
		],
		max: [String, Number]
	},
	setup(e, { slots: t }) {
		let n = Cs(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), Eo(() => {
				a.isDeactivated = !1, a.a && ae(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && vs(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			Io(t.m), Io(t.a), l(e, f, null, 1, s), Eo(() => {
				t.da && ae(t.da);
				let n = e.props && e.props.onVnodeUnmounted;
				n && vs(n, t.parent, e), t.isDeactivated = !0;
			}, s);
		};
		function p(e) {
			Ii(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = Vs(Ei(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !ss(t, o)) ? p(t) : o && Ii(o), i.delete(e), a.delete(e);
		}
		z(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => ji(e, t)), t && m((e) => !ji(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			g != null && (Ro(n.subTree.type) ? Eo(() => {
				i.set(g, Li(n.subTree));
			}, n.subTree.suspense) : i.set(g, Li(n.subTree)));
		};
		return Vi(_), Ui(_), Wi(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = Li(t);
				if (e.type === i.type && e.key === i.key) {
					Ii(i);
					let e = i.component.da;
					e && Eo(e, r);
					return;
				}
				p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!os(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = Li(r);
			if (s.type === Qo) return o = null, s;
			let c = s.type, l = Vs(Ei(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !ji(u, l)) || d && l && ji(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = fs(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && $r(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, Ro(r.type) ? r : s;
		};
	}
};
function ji(e, t) {
	return p(e) ? e.some((e) => ji(e, t)) : y(e) ? e.split(",").includes(t) : _(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function Mi(e, t) {
	Pi(e, "a", t);
}
function Ni(e, t) {
	Pi(e, "da", t);
}
function Pi(e, t, n = Ss) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Ri(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) ki(e.parent.vnode) && Fi(r, t, n, e), e = e.parent;
	}
}
function Fi(e, t, n, r) {
	let i = Ri(t, e, r, !0);
	Gi(() => {
		u(r[t], i);
	}, n);
}
function Ii(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function Li(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function Ri(e, t, n = Ss, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ze();
			let i = Es(n), a = Bn(t, n, e, r);
			return i(), Qe(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var zi = (e) => (t, n = Ss) => {
	(!ks || e === "sp") && Ri(e, (...e) => t(...e), n);
}, Bi = zi("bm"), Vi = zi("m"), Hi = zi("bu"), Ui = zi("u"), Wi = zi("bum"), Gi = zi("um"), Ki = zi("sp"), qi = zi("rtg"), Ji = zi("rtc");
function Yi(e, t = Ss) {
	Ri("ec", e, t);
}
var Xi = "components", Zi = "directives";
function Qi(e, t) {
	return na(Xi, e, !0, t) || e;
}
var $i = /* @__PURE__ */ Symbol.for("v-ndc");
function ea(e) {
	return y(e) ? na(Xi, e, !1) || e : e || $i;
}
function ta(e) {
	return na(Zi, e);
}
function na(e, t, n = !0, r = !1) {
	let i = sr || Ss;
	if (i) {
		let n = i.type;
		if (e === Xi) {
			let e = Vs(n, !1);
			if (e && (e === t || e === A(t) || e === re(A(t)))) return n;
		}
		let a = ra(i[e] || n[e], t) || ra(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function ra(e, t) {
	return e && (e[t] || e[A(t)] || e[re(A(t))]);
}
function ia(e, t, n, r) {
	let i, a = n && n[r], o = p(e);
	if (o || y(e)) {
		let n = o && /* @__PURE__ */ Qt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ en(e), s = /* @__PURE__ */ $t(e), e = ft(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? on(an(e[n])) : an(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		i = Array(e);
		for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
	} else if (x(e)) if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
	else {
		let n = Object.keys(e);
		i = Array(n.length);
		for (let r = 0, o = n.length; r < o; r++) {
			let o = n[r];
			i[r] = t(e[o], o, r, a && a[r]);
		}
	}
	else i = [];
	return n && (n[r] = i), i;
}
function aa(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (p(r)) for (let t = 0; t < r.length; t++) e[r[t].name] = r[t].fn;
		else r && (e[r.name] = r.key ? (...e) => {
			let t = r.fn(...e);
			return t && (t.key = r.key), t;
		} : r.fn);
	}
	return e;
}
function V(e, t, n = {}, r, i) {
	if (sr.ce || sr.parent && Ei(sr.parent) && sr.parent.ce) {
		let e = Object.keys(n).length > 0;
		return t !== "default" && (n.name = t), U(), G(H, null, [q("slot", n, r && r())], e ? -2 : 64);
	}
	let a = e[t];
	a && a._c && (a._d = !1), U();
	let o = a && oa(a(n)), s = n.key || o && o.key, c = G(H, { key: (s && !b(s) ? s : `_${t}`) + (!o && r ? "_fb" : "") }, o || (r ? r() : []), o && e._ === 1 ? 64 : -2);
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), a && a._c && (a._d = !0), c;
}
function oa(e) {
	return e.some((e) => !os(e) || !(e.type === Qo || e.type === H && !oa(e.children))) ? e : null;
}
function sa(e, t) {
	let n = {};
	for (let r in e) n[t && /[A-Z]/.test(r) ? `on:${r}` : ie(r)] = e[r];
	return n;
}
var ca = (e) => e ? Os(e) ? Bs(e) : ca(e.parent) : null, la = /* @__PURE__ */ l(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => ca(e.parent),
	$root: (e) => ca(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Na(e),
	$forceUpdate: (e) => e.f ||= () => {
		Zn(e.update);
	},
	$nextTick: (e) => e.n ||= L.bind(e.proxy),
	$watch: (e) => wr.bind(e)
}), ua = (e, t) => e !== r && !e.__isScriptSetup && f(e, t), da = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (t[0] !== "$") {
			let e = s[t];
			if (e !== void 0) switch (e) {
				case 1: return i[t];
				case 2: return a[t];
				case 4: return n[t];
				case 3: return o[t];
			}
			else if (ua(i, t)) return s[t] = 1, i[t];
			else if (a !== r && f(a, t)) return s[t] = 2, a[t];
			else if (f(o, t)) return s[t] = 3, o[t];
			else if (n !== r && f(n, t)) return s[t] = 4, n[t];
			else Oa && (s[t] = 0);
		}
		let u = la[t], d, p;
		if (u) return t === "$attrs" && ct(e.attrs, "get", ""), u(e);
		if ((d = c.__cssModules) && (d = d[t])) return d;
		if (n !== r && f(n, t)) return s[t] = 4, n[t];
		if (p = l.config.globalProperties, f(p, t)) return p[t];
	},
	set({ _: e }, t, n) {
		let { data: i, setupState: a, ctx: o } = e;
		return ua(a, t) ? (a[t] = n, !0) : i !== r && f(i, t) ? (i[t] = n, !0) : f(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(n[c] || e !== r && c[0] !== "$" && f(e, c) || ua(t, c) || f(o, c) || f(i, c) || f(la, c) || f(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? f(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
}, fa = /* @__PURE__ */ l({}, da, {
	get(e, t) {
		if (t !== Symbol.unscopables) return da.get(e, t, e);
	},
	has(e, t) {
		return t[0] !== "_" && !de(t);
	}
});
function pa() {
	return null;
}
function ma() {
	return null;
}
function ha(e) {}
function ga(e) {}
function _a() {
	return null;
}
function va() {}
function ya(e, t) {
	return null;
}
function ba() {
	return Sa("useSlots").slots;
}
function xa() {
	return Sa("useAttrs").attrs;
}
function Sa(e) {
	let t = Cs();
	return t.setupContext ||= zs(t);
}
function Ca(e) {
	return p(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function wa(e, t) {
	let n = Ca(e);
	for (let e in t) {
		if (e.startsWith("__skip")) continue;
		let r = n[e];
		r ? p(r) || v(r) ? r = n[e] = {
			type: r,
			default: t[e]
		} : r.default = t[e] : r === null && (r = n[e] = { default: t[e] }), r && t[`__skip_${e}`] && (r.skipFactory = !0);
	}
	return n;
}
function Ta(e, t) {
	return !e || !t ? e || t : p(e) && p(t) ? e.concat(t) : l({}, Ca(e), Ca(t));
}
function Ea(e, t) {
	let n = {};
	for (let r in e) t.includes(r) || Object.defineProperty(n, r, {
		enumerable: !0,
		get: () => e[r]
	});
	return n;
}
function Da(e) {
	let t = Cs(), n = ks, r = e();
	Ds(), n && Ts(!1);
	let i = () => {
		Es(t), n && Ts(!0);
	}, a = () => {
		Cs() !== t && t.scope.off(), Ds(), n && Ts(!1);
	};
	return S(r) && (r = r.catch((e) => {
		throw i(), Promise.resolve().then(() => Promise.resolve().then(a)), e;
	})), [r, () => {
		i(), Promise.resolve().then(a);
	}];
}
var Oa = !0;
function ka(e) {
	let t = Na(e), n = e.proxy, r = e.ctx;
	Oa = !1, t.beforeCreate && ja(t.beforeCreate, e, "bc");
	let { data: i, computed: o, methods: s, watch: c, provide: l, inject: u, created: d, beforeMount: f, mounted: m, beforeUpdate: h, updated: g, activated: _, deactivated: y, beforeDestroy: b, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: D, errorCaptured: ee, serverPrefetch: O, expose: k, inheritAttrs: A, components: te, directives: ne, filters: re } = t;
	if (u && Aa(u, r, null), s) for (let e in s) {
		let t = s[e];
		v(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		x(t) && (e.data = /* @__PURE__ */ qt(t));
	}
	if (Oa = !0, o) for (let e in o) {
		let t = o[e], i = Z({
			get: v(t) ? t.bind(n, n) : v(t.get) ? t.get.bind(n, n) : a,
			set: !v(t) && v(t.set) ? t.set.bind(n) : a
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (c) for (let e in c) Ma(c[e], r, n, e);
	if (l) {
		let e = v(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			hr(t, e[t]);
		});
	}
	d && ja(d, e, "c");
	function ie(e, t) {
		p(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (ie(Bi, f), ie(Vi, m), ie(Hi, h), ie(Ui, g), ie(Mi, _), ie(Ni, y), ie(Yi, ee), ie(Ji, E), ie(qi, D), ie(Wi, S), ie(Gi, w), ie(Ki, O), p(k)) if (k.length) {
		let t = e.exposed ||= {};
		k.forEach((e) => {
			Object.defineProperty(t, e, {
				get: () => n[e],
				set: (t) => n[e] = t,
				enumerable: !0
			});
		});
	} else e.exposed ||= {};
	T && e.render === a && (e.render = T), A != null && (e.inheritAttrs = A), te && (e.components = te), ne && (e.directives = ne), O && ni(e);
}
function Aa(e, t, n = a) {
	p(e) && (e = Ra(e));
	for (let n in e) {
		let r = e[n], i;
		i = x(r) ? "default" in r ? gr(r.from || n, r.default, !0) : gr(r.from || n) : gr(r), /* @__PURE__ */ sn(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function ja(e, t, n) {
	Bn(p(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ma(e, t, n, r) {
	let i = r.includes(".") ? Tr(n, r) : () => n[r];
	if (y(e)) {
		let n = t[e];
		v(n) && z(i, n);
	} else if (v(e)) z(i, e.bind(n));
	else if (x(e)) if (p(e)) e.forEach((e) => Ma(e, t, n, r));
	else {
		let r = v(e.handler) ? e.handler.bind(n) : t[e.handler];
		v(r) && z(i, r, e);
	}
}
function Na(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Pa(c, e, o, !0)), Pa(c, t, o)), x(t) && a.set(t, c), c;
}
function Pa(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Pa(e, a, n, !0), i && i.forEach((t) => Pa(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Fa[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Fa = {
	data: Ia,
	props: Va,
	emits: Va,
	methods: Ba,
	computed: Ba,
	beforeCreate: za,
	created: za,
	beforeMount: za,
	mounted: za,
	beforeUpdate: za,
	updated: za,
	beforeDestroy: za,
	beforeUnmount: za,
	destroyed: za,
	unmounted: za,
	activated: za,
	deactivated: za,
	errorCaptured: za,
	serverPrefetch: za,
	components: Ba,
	directives: Ba,
	watch: Ha,
	provide: Ia,
	inject: La
};
function Ia(e, t) {
	return t ? e ? function() {
		return l(v(e) ? e.call(this, this) : e, v(t) ? t.call(this, this) : t);
	} : t : e;
}
function La(e, t) {
	return Ba(Ra(e), Ra(t));
}
function Ra(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function za(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Ba(e, t) {
	return e ? l(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Va(e, t) {
	return e ? p(e) && p(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : l(/* @__PURE__ */ Object.create(null), Ca(e), Ca(t ?? {})) : t;
}
function Ha(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = l(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = za(e[r], t[r]);
	return n;
}
function Ua() {
	return {
		app: null,
		config: {
			isNativeTag: o,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Wa = 0;
function Ga(e, t) {
	return function(n, r = null) {
		v(n) || (n = l({}, n)), r != null && !x(r) && (r = null);
		let i = Ua(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Wa++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Ks,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && v(e.install) ? (a.add(e), e.install(c, ...t)) : v(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || q(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Bs(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Bn(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = Ka;
				Ka = c;
				try {
					return e();
				} finally {
					Ka = t;
				}
			}
		};
		return c;
	};
}
var Ka = null;
function qa(e, t, n = r) {
	let i = Cs(), a = A(t), o = ne(t), s = Ja(e, a), c = gn((s, c) => {
		let l, u = r, d;
		return Sr(() => {
			let t = e[a];
			j(l, t) && (l = t, c());
		}), {
			get() {
				return s(), n.get ? n.get(l) : l;
			},
			set(e) {
				let s = n.set ? n.set(e) : e;
				if (!j(s, l) && !(u !== r && j(e, u))) return;
				let f = i.vnode.props;
				f && (t in f || a in f || o in f) && (`onUpdate:${t}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f) || (l = e, c()), i.emit(`update:${t}`, s), j(e, s) && j(e, u) && !j(s, d) && c(), u = e, d = s;
			}
		};
	});
	return c[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? s || r : c,
				done: !1
			} : { done: !0 };
		} };
	}, c;
}
var Ja = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${A(t)}Modifiers`] || e[`${ne(t)}Modifiers`];
function Ya(e, t, ...n) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || r, a = n, o = t.startsWith("update:"), s = o && Ja(i, t.slice(7));
	s && (s.trim && (a = n.map((e) => y(e) ? e.trim() : e)), s.number && (a = n.map(se)));
	let c, l = i[c = ie(t)] || i[c = ie(A(t))];
	!l && o && (l = i[c = ie(ne(t))]), l && Bn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, Bn(u, e, 6, a);
	}
}
var Xa = /* @__PURE__ */ new WeakMap();
function Za(e, t, n = !1) {
	let r = n ? Xa : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!v(e)) {
		let r = (e) => {
			let n = Za(e, t, !0);
			n && (s = !0, l(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (x(e) && r.set(e, null), null) : (p(a) ? a.forEach((e) => o[e] = null) : l(o, a), x(e) && r.set(e, o), o);
}
function Qa(e, t) {
	return !e || !s(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), f(e, t[0].toLowerCase() + t.slice(1)) || f(e, ne(t)) || f(e, t));
}
function $a(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = lr(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = hs(u.call(t, e, d, f, m, p, h)), y = s;
		} else {
			let e = t;
			v = hs(e.length > 1 ? e(f, {
				attrs: s,
				slots: o,
				emit: l
			}) : e(f, null)), y = t.props ? s : to(s);
		}
	} catch (t) {
		es.length = 0, Vn(t, e, 1), v = q(Qo);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(c) && (y = no(y, a)), b = fs(b, y, !1, !0));
	}
	return n.dirs && (b = fs(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && $r(b, n.transition), v = b, lr(_), v;
}
function eo(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (os(r)) {
			if (r.type !== Qo || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var to = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || s(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, no = (e, t) => {
	let n = {};
	for (let r in e) (!c(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function ro(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? io(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (ao(o, r, n) && !Qa(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || io(r, o, l) : !!o;
	return !1;
}
function io(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (ao(t, e, a) && !Qa(n, a)) return !0;
	}
	return !1;
}
function ao(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && x(r) && x(i) ? !xe(r, i) : r !== i;
}
function oo({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var so = {}, co = () => Object.create(so), lo = (e) => Object.getPrototypeOf(e) === so;
function uo(e, t, n, r = !1) {
	let i = {}, a = co();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), po(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Jt(i) : e.type.props ? i : a, e.attrs = a;
}
function fo(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ nn(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Qa(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) if (f(a, o)) u !== a[o] && (a[o] = u, l = !0);
				else {
					let t = A(o);
					i[t] = mo(c, s, t, u, e, !1);
				}
				else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		po(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !f(t, a) && ((r = ne(a)) === a || !f(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = mo(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !f(t, e)) && (delete a[e], l = !0);
	}
	l && lt(e.attrs, "set", "");
}
function po(e, t, n, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (t) for (let r in t) {
		if (ee(r)) continue;
		let l = t[r], u;
		a && f(a, u = A(r)) ? !o || !o.includes(u) ? n[u] = l : (c ||= {})[u] = l : Qa(e.emitsOptions, r) || (!(r in i) || l !== i[r]) && (i[r] = l, s = !0);
	}
	if (o) {
		let t = /* @__PURE__ */ nn(n), i = c || r;
		for (let r = 0; r < o.length; r++) {
			let s = o[r];
			n[s] = mo(a, t, s, i[s], e, !f(i, s));
		}
	}
	return s;
}
function mo(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = f(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && v(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Es(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === ne(n)) && (r = !0));
	}
	return r;
}
var ho = /* @__PURE__ */ new WeakMap();
function go(e, t, n = !1) {
	let a = n ? ho : t.propsCache, o = a.get(e);
	if (o) return o;
	let s = e.props, c = {}, u = [], d = !1;
	if (!v(e)) {
		let r = (e) => {
			d = !0;
			let [n, r] = go(e, t, !0);
			l(c, n), r && u.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!s && !d) return x(e) && a.set(e, i), i;
	if (p(s)) for (let e = 0; e < s.length; e++) {
		let t = A(s[e]);
		_o(t) && (c[t] = r);
	}
	else if (s) for (let e in s) {
		let t = A(e);
		if (_o(t)) {
			let n = s[e], r = c[t] = p(n) || v(n) ? { type: n } : l({}, n), i = r.type, a = !1, o = !0;
			if (p(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = v(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = v(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || f(r, "default")) && u.push(t);
		}
	}
	let m = [c, u];
	return x(e) && a.set(e, m), m;
}
function _o(e) {
	return e[0] !== "$" && !ee(e);
}
var vo = (e) => e === "_" || e === "_ctx" || e === "$stable", yo = (e) => p(e) ? e.map(hs) : [hs(e)], bo = (e, t, n) => {
	if (t._n) return t;
	let r = R((...e) => yo(t(...e)), n);
	return r._c = !1, r;
}, xo = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (vo(n)) continue;
		let i = e[n];
		if (v(i)) t[n] = bo(n, i, r);
		else if (i != null) {
			let e = yo(i);
			t[n] = () => e;
		}
	}
}, So = (e, t) => {
	let n = yo(t);
	e.slots.default = () => n;
}, Co = (e, t, n) => {
	for (let r in t) (n || !vo(r)) && (e[r] = t[r]);
}, wo = (e, t, n) => {
	let r = e.slots = co();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Co(r, t, n), n && oe(r, "_", e, !0)) : xo(t, r);
	} else t && So(e, t);
}, To = (e, t, n) => {
	let { vnode: i, slots: a } = e, o = !0, s = r;
	if (i.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? o = !1 : Co(a, t, n) : (o = !t.$stable, xo(t, a)), s = t;
	} else t && (So(e, t), s = { default: 1 });
	if (o) for (let e in a) !vo(e) && s[e] == null && delete a[e];
}, Eo = Jo;
function Do(e) {
	return ko(e);
}
function Oo(e) {
	return ko(e, mi);
}
function ko(e, t) {
	let n = ue();
	n.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = a, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !ss(e, t) && (r = M(e), fe(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Zo:
				y(e, t, n, r);
				break;
			case Qo:
				b(e, t, n, r);
				break;
			case $o:
				e ?? x(t, n, r, o);
				break;
			case H:
				te(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? ne(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ve);
		}
		u != null && i ? oi(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && oi(e.ref, null, a, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) T(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), O(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, T = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && D(e.children, d, null, r, i, Ao(e, a), s, u), _ && mr(e, null, r, "created"), E(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !ee(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && vs(f, r, e);
		}
		_ && mr(e, null, r, "beforeMount");
		let v = Mo(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && Eo(() => {
			try {
				f && vs(f, r, e), v && g.enter(d), _ && mr(e, null, r, "mounted");
			} finally {}
		}, i);
	}, E = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Ro(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				E(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, D = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? gs(e[l]) : hs(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, O = (e, t, n, i, a, o, s) => {
		let l = t.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = t;
		u |= e.patchFlag & 16;
		let m = e.props || r, h = t.props || r, g;
		if (n && jo(n, !1), (g = h.onVnodeBeforeUpdate) && vs(g, n, t, e), f && mr(t, e, n, "beforeUpdate"), n && jo(n, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? k(e.dynamicChildren, d, l, n, i, Ao(t, a), o) : s || se(e, t, l, null, n, i, Ao(t, a), o, !1), u > 0) {
			if (u & 16) A(l, m, h, n, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], i = m[r], o = h[r];
					(o !== i || r === "value") && c(l, r, i, o, a, n);
				}
			}
			u & 1 && e.children !== t.children && p(l, t.children);
		} else !s && d == null && A(l, m, h, n, a);
		((g = h.onVnodeUpdated) || f) && Eo(() => {
			g && vs(g, n, t, e), f && mr(t, e, n, "updated");
		}, i);
	}, k = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === H || !ss(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
			v(c, l, u, null, r, i, a, o, !0);
		}
	}, A = (e, t, n, i, a) => {
		if (t !== n) {
			if (t !== r) for (let r in t) !ee(r) && !(r in n) && c(e, r, t[r], null, a, i);
			for (let r in n) {
				if (ee(r)) continue;
				let o = n[r], s = t[r];
				o !== s && r !== "value" && c(e, r, s, o, a, i);
			}
			"value" in n && c(e, "value", t.value, n.value, a);
		}
	}, te = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), D(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (k(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && No(e, t, !0)) : se(e, t, n, f, i, a, s, c, l);
	}, ne = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : re(t, n, r, i, a, o, c) : ie(e, t, c);
	}, re = (e, t, n, r, i, a, o) => {
		let s = e.component = xs(e, r, i);
		if (ki(e) && (s.ctx.renderer = ve), As(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, j, o), !e.el) {
				let r = s.subTree = q(Qo);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else j(s, e, t, n, i, a, o);
	}, ie = (e, t, n) => {
		let r = t.component = e.component;
		if (ro(e, t, n)) if (r.asyncDep && !r.asyncResolved) {
			oe(r, t, n);
			return;
		} else r.next = t, r.update();
		else t.el = e.el, r.vnode = t;
	}, j = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Fo(e);
					if (n) {
						t && (t.el = c.el, oe(e, t, o)), n.asyncDep.then(() => {
							Eo(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				jo(e, !1), t ? (t.el = c.el, oe(e, t, o)) : t = c, n && ae(n), (d = t.props && t.props.onVnodeBeforeUpdate) && vs(d, s, t, c), jo(e, !0);
				let f = $a(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), M(p), e, i, a), t.el = f.el, u === null && oo(e, f.el), r && Eo(r, i), (d = t.props && t.props.onVnodeUpdated) && Eo(() => vs(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Ei(t);
				if (jo(e, !1), l && ae(l), !m && (o = c && c.onVnodeBeforeMount) && vs(o, d, t), jo(e, !0), s && be) {
					let t = () => {
						e.subTree = $a(e), be(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = $a(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Eo(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Eo(() => vs(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Ei(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Eo(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Pe(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Zn(u), jo(e, !0), l();
	}, oe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, fo(e, t.props, r, n), To(e, t.children, n), Ze(), er(e), Qe();
	}, se = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				le(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				ce(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && ge(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? le(l, d, n, r, i, a, o, s, c) : ge(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && D(d, n, r, i, a, o, s, c));
	}, ce = (e, t, n, r, a, o, s, c, l) => {
		e ||= i, t ||= i;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let r = t[p] = l ? gs(t[p]) : hs(t[p]);
			v(e[p], r, n, null, a, o, s, c, l);
		}
		u > d ? ge(e, a, o, !0, !1, f) : D(t, n, r, a, o, s, c, l, f);
	}, le = (e, t, n, r, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let r = e[u], i = t[u] = l ? gs(t[u]) : hs(t[u]);
			if (ss(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let r = e[f], i = t[p] = l ? gs(t[p]) : hs(t[p]);
			if (ss(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, i = e < d ? t[e].el : r;
				for (; u <= p;) v(null, t[u] = l ? gs(t[u]) : hs(t[u]), n, i, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) fe(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? gs(t[u]) : hs(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let r = e[u];
				if (y >= b) {
					fe(r, a, o, !0);
					continue;
				}
				let i;
				if (r.key != null) i = g.get(r.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && ss(r, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? fe(r, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(r, t[i], n, null, a, o, s, c, l), y++);
			}
			let w = x ? Po(C) : i;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, i = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Lo(f) : r;
				C[u] === 0 ? v(null, i, n, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? de(i, n, p, 2) : _--);
			}
		}
	}, de = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			de(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, ve);
			return;
		}
		if (c === H) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) de(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === $o) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) if (r === 0) l.beforeEnter(a), o(a, t, n), Eo(() => l.enter(a), i);
		else {
			let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
				e.ctx.isUnmounted ? s(a) : o(a, t, n);
			}, d = () => {
				a._isLeaving && a[Br](!0), r(a, () => {
					u(), c && c();
				});
			};
			i ? i(a, u, d) : d();
		}
		else o(a, t, n);
	}, fe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (Ze(), oi(s, null, n, e, !0), Qe()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !Ei(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && vs(_, t, e), u & 6) he(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && mr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ve, r) : l && !l.hasOnce && (a !== H || d > 0 && d & 64) ? ge(l, t, n, !1, !0) : (a === H && d & 384 || !i && u & 16) && ge(c, t, n), r && pe(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Eo(() => {
			_ && vs(_, t, e), h && mr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, pe = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === H) {
			me(n, r);
			return;
		}
		if (t === $o) {
			C(e);
			return;
		}
		let a = () => {
			s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (e.shapeFlag & 1 && i && !i.persisted) {
			let { leave: t, delayLeave: r } = i, o = () => t(n, a);
			r ? r(e.el, a, o) : o();
		} else a();
	}, me = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, he = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Io(c), Io(l), r && ae(r), i.stop(), a && (a.flags |= 8, fe(o, e, t, n)), s && Eo(s, t), Eo(() => {
			e.isUnmounted = !0;
		}, t);
	}, ge = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) fe(e[o], t, n, r, i);
	}, M = (e) => {
		if (e.shapeFlag & 6) return M(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Dr];
		return n ? h(n) : t;
	}, N = !1, _e = (e, t, n) => {
		let r;
		e == null ? t._vnode && (fe(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, N ||= (N = !0, er(r), tr(), !1);
	}, ve = {
		p: v,
		um: fe,
		m: de,
		r: pe,
		mt: re,
		mc: D,
		pc: se,
		pbc: k,
		n: M,
		o: e
	}, ye, be;
	return t && ([ye, be] = t(ve)), {
		render: _e,
		hydrate: ye,
		createApp: Ga(_e, ye)
	};
}
function Ao({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function jo({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Mo(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function No(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (p(r) && p(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = gs(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && No(t, a)), a.type === Zo && (a.patchFlag === -1 && (a = i[e] = gs(a)), a.el = t.el), a.type === Qo && !a.el && (a.el = t.el);
	}
}
function Po(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function Fo(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Fo(t);
}
function Io(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Lo(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? Lo(t.subTree) : null;
}
var Ro = (e) => e.__isSuspense, zo = 0, Bo = {
	name: "Suspense",
	__isSuspense: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		if (e == null) Ho(t, n, r, i, a, o, s, c, l);
		else {
			if (a && a.deps > 0 && !e.suspense.isInFallback) {
				t.suspense = e.suspense, t.suspense.vnode = t, t.el = e.el;
				return;
			}
			Uo(e, t, n, r, i, o, s, c, l);
		}
	},
	hydrate: Go,
	normalize: Ko
};
function Vo(e, t) {
	let n = e.props && e.props[t];
	v(n) && n();
}
function Ho(e, t, n, r, i, a, o, s, c) {
	let { p: l, o: { createElement: u } } = c, d = u("div"), f = e.suspense = Wo(e, i, r, t, d, n, a, o, s, c);
	l(null, f.pendingBranch = e.ssContent, d, null, r, f, a, o), f.deps > 0 ? (Vo(e, "onPending"), Vo(e, "onFallback"), l(null, e.ssFallback, t, n, r, null, a, o), Yo(f, e.ssFallback)) : f.resolve(!1, !0);
}
function Uo(e, t, n, r, i, a, o, s, { p: c, um: l, o: { createElement: u } }) {
	let d = t.suspense = e.suspense;
	d.vnode = t, t.el = e.el;
	let f = t.ssContent, p = t.ssFallback, { activeBranch: m, pendingBranch: h, isInFallback: g, isHydrating: _ } = d;
	if (h) d.pendingBranch = f, ss(h, f) ? (c(h, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 ? d.resolve() : g && (_ || (c(m, p, n, r, i, null, a, o, s), Yo(d, p)))) : (d.pendingId = zo++, _ ? (d.isHydrating = !1, d.activeBranch = h) : l(h, i, d), d.deps = 0, d.effects.length = 0, d.hiddenContainer = u("div"), g ? (c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 ? d.resolve() : (c(m, p, n, r, i, null, a, o, s), Yo(d, p))) : m && ss(m, f) ? (c(m, f, n, r, i, d, a, o, s), d.resolve(!0)) : (c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 && d.resolve()));
	else if (m && ss(m, f)) c(m, f, n, r, i, d, a, o, s), Yo(d, f);
	else if (Vo(t, "onPending"), d.pendingBranch = f, d.pendingId = f.shapeFlag & 512 ? f.component.suspenseId : zo++, c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0) d.resolve();
	else {
		let { timeout: e, pendingId: t } = d;
		e > 0 ? setTimeout(() => {
			d.pendingId === t && d.fallback(p);
		}, e) : e === 0 && d.fallback(p);
	}
}
function Wo(e, t, n, r, i, a, o, s, c, l, u = !1) {
	let { p: d, m: f, um: p, n: m, o: { parentNode: h, remove: g } } = l, _, v = Xo(e);
	v && t && t.pendingBranch && (_ = t.pendingId, t.deps++);
	let y = e.props ? ce(e.props.timeout) : void 0, b = a, x = {
		vnode: e,
		parent: t,
		parentComponent: n,
		namespace: o,
		container: r,
		hiddenContainer: i,
		deps: 0,
		pendingId: zo++,
		timeout: typeof y == "number" ? y : -1,
		activeBranch: null,
		isFallbackMountPending: !1,
		pendingBranch: null,
		isInFallback: !u,
		isHydrating: u,
		isUnmounted: !1,
		effects: [],
		resolve(e = !1, n = !1) {
			let { vnode: r, activeBranch: i, pendingBranch: o, pendingId: s, effects: c, parentComponent: l, container: u, isInFallback: d } = x, g = !1;
			x.isHydrating ? x.isHydrating = !1 : e || (g = i && o.transition && o.transition.mode === "out-in", g && (i.transition.afterLeave = () => {
				s === x.pendingId && (f(o, u, a === b ? m(i) : a, 0), $n(c), d && r.ssFallback && (r.ssFallback.el = null));
			}), i && !x.isFallbackMountPending && (h(i.el) === u && (a = m(i)), p(i, l, x, !0), !g && d && r.ssFallback && Eo(() => r.ssFallback.el = null, x)), g || f(o, u, a, 0)), x.isFallbackMountPending = !1, Yo(x, o), x.pendingBranch = null, x.isInFallback = !1;
			let y = x.parent, S = !1;
			for (; y;) {
				if (y.pendingBranch) {
					y.effects.push(...c), S = !0;
					break;
				}
				y = y.parent;
			}
			!S && !g && $n(c), x.effects = [], v && t && t.pendingBranch && _ === t.pendingId && (t.deps--, t.deps === 0 && !n && t.resolve()), Vo(r, "onResolve");
		},
		fallback(e) {
			if (!x.pendingBranch) return;
			let { vnode: t, activeBranch: n, parentComponent: r, container: i, namespace: a } = x;
			Vo(t, "onFallback");
			let o = m(n), l = () => {
				x.isFallbackMountPending = !1, x.isInFallback && (d(null, e, i, o, r, null, a, s, c), Yo(x, e));
			}, u = e.transition && e.transition.mode === "out-in";
			u && (x.isFallbackMountPending = !0, n.transition.afterLeave = l), x.isInFallback = !0, p(n, r, null, !0), u || l();
		},
		move(e, t, n) {
			x.activeBranch && f(x.activeBranch, e, t, n), x.container = e;
		},
		next() {
			return x.activeBranch && m(x.activeBranch);
		},
		registerDep(e, t, n) {
			let r = !!x.pendingBranch;
			r && x.deps++;
			let i = e.vnode.el;
			e.asyncDep.catch((t) => {
				Vn(t, e, 0);
			}).then((a) => {
				if (e.isUnmounted || x.isUnmounted || x.pendingId !== e.suspenseId) return;
				Ds(), e.asyncResolved = !0;
				let { vnode: s } = e;
				Ms(e, a, !1), i && (s.el = i);
				let c = !i && e.subTree.el;
				t(e, s, h(i || e.subTree.el), i ? null : m(e.subTree), x, o, n), c && (s.placeholder = null, g(c)), oo(e, s.el), r && --x.deps === 0 && x.resolve();
			});
		},
		unmount(e, t) {
			x.isUnmounted = !0, x.activeBranch && p(x.activeBranch, n, e, t), x.pendingBranch && p(x.pendingBranch, n, e, t);
		}
	};
	return x;
}
function Go(e, t, n, r, i, a, o, s, c) {
	let l = t.suspense = Wo(t, r, n, e.parentNode, document.createElement("div"), null, i, a, o, s, !0), u = c(e, l.pendingBranch = t.ssContent, n, l, a, o);
	return l.deps === 0 && l.resolve(!1, !0), u;
}
function Ko(e) {
	let { shapeFlag: t, children: n } = e, r = t & 32;
	e.ssContent = qo(r ? n.default : n), e.ssFallback = r ? qo(n.fallback) : q(Qo);
}
function qo(e) {
	let t;
	if (v(e)) {
		let n = rs && e._c;
		n && (e._d = !1, U()), e = e(), n && (e._d = !0, t = ts, ns());
	}
	return p(e) && (e = eo(e)), e = hs(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter((t) => t !== e)), e;
}
function Jo(e, t) {
	t && t.pendingBranch ? p(e) ? t.effects.push(...e) : t.effects.push(e) : $n(e);
}
function Yo(e, t) {
	e.activeBranch = t;
	let { vnode: n, parentComponent: r } = e, i = t.el;
	for (; !i && t.component;) t = t.component.subTree, i = t.el;
	n.el = i, r && r.subTree === n && (r.vnode.el = i, oo(r, i));
}
function Xo(e) {
	let t = e.props && e.props.suspensible;
	return t != null && t !== !1;
}
var H = /* @__PURE__ */ Symbol.for("v-fgt"), Zo = /* @__PURE__ */ Symbol.for("v-txt"), Qo = /* @__PURE__ */ Symbol.for("v-cmt"), $o = /* @__PURE__ */ Symbol.for("v-stc"), es = [], ts = null;
function U(e = !1) {
	es.push(ts = e ? null : []);
}
function ns() {
	es.pop(), ts = es[es.length - 1] || null;
}
var rs = 1;
function is(e, t = !1) {
	rs += e, e < 0 && ts && t && (ts.hasOnce = !0);
}
function as(e) {
	return e.dynamicChildren = rs > 0 ? ts || i : null, ns(), rs > 0 && ts && ts.push(e), e;
}
function W(e, t, n, r, i, a) {
	return as(K(e, t, n, r, i, a, !0));
}
function G(e, t, n, r, i) {
	return as(q(e, t, n, r, i, !0));
}
function os(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function ss(e, t) {
	return e.type === t.type && e.key === t.key;
}
function cs(e) {}
var ls = ({ key: e }) => e ?? null, us = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : y(e) || /* @__PURE__ */ sn(e) || v(e) ? {
	i: sr,
	r: e,
	k: t,
	f: !!n
} : e);
function K(e, t = null, n = null, r = 0, i = null, a = e === H ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && ls(t),
		ref: t && us(t),
		scopeId: cr,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: sr
	};
	return s ? (_s(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= y(n) ? 8 : 16), rs > 0 && !o && ts && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && ts.push(c), c;
}
var q = ds;
function ds(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === $i) && (e = Qo), os(e)) {
		let r = fs(e, t, !0);
		return n && _s(r, n), rs > 0 && !a && ts && (r.shapeFlag & 6 ? ts[ts.indexOf(e)] = r : ts.push(r)), r.patchFlag = -2, r;
	}
	if (Hs(e) && (e = e.__vccOpts), t) {
		t = J(t);
		let { class: e, style: n } = t;
		e && !y(e) && (t.class = M(e)), x(n) && (/* @__PURE__ */ tn(n) && !p(n) && (n = l({}, n)), t.style = fe(n));
	}
	let o = y(e) ? 1 : Ro(e) ? 128 : Or(e) ? 64 : x(e) ? 4 : v(e) ? 2 : 0;
	return K(e, t, n, r, i, o, a, !0);
}
function J(e) {
	return e ? /* @__PURE__ */ tn(e) || lo(e) ? l({}, e) : e : null;
}
function fs(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? X(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && ls(l),
		ref: t && t.ref ? n && a ? p(a) ? a.concat(us(t)) : [a, us(t)] : us(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== H ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && fs(e.ssContent),
		ssFallback: e.ssFallback && fs(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && $r(u, c.clone(u)), u;
}
function ps(e = " ", t = 0) {
	return q(Zo, null, e, t);
}
function ms(e, t) {
	let n = q($o, null, e);
	return n.staticCount = t, n;
}
function Y(e = "", t = !1) {
	return t ? (U(), G(Qo, null, e)) : q(Qo, null, e);
}
function hs(e) {
	return e == null || typeof e == "boolean" ? q(Qo) : p(e) ? q(H, null, e.slice()) : os(e) ? gs(e) : q(Zo, null, String(e));
}
function gs(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : fs(e);
}
function _s(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (p(t)) n = 16;
	else if (typeof t == "object") if (r & 65) {
		let n = t.default;
		n && (n._c && (n._d = !1), _s(e, n()), n._c && (n._d = !0));
		return;
	} else {
		n = 32;
		let r = t._;
		!r && !lo(t) ? t._ctx = sr : r === 3 && sr && (sr.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
	}
	else v(t) ? (t = {
		default: t,
		_ctx: sr
	}, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [ps(t)]) : n = 8);
	e.children = t, e.shapeFlag |= n;
}
function X(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = M([t.class, r.class]));
		else if (e === "style") t.style = fe([t.style, r.style]);
		else if (s(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(p(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !c(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function vs(e, t, n, r = null) {
	Bn(e, t, 7, [n, r]);
}
var ys = Ua(), bs = 0;
function xs(e, t, n) {
	let i = e.type, a = (t ? t.appContext : e.appContext) || ys, o = {
		uid: bs++,
		vnode: e,
		type: i,
		parent: t,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Oe(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(a.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: go(i, a),
		emitsOptions: Za(i, a),
		emit: null,
		emitted: null,
		propsDefaults: r,
		inheritAttrs: i.inheritAttrs,
		ctx: r,
		data: r,
		props: r,
		attrs: r,
		slots: r,
		refs: r,
		setupState: r,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Ya.bind(null, o), e.ce && e.ce(o), o;
}
var Ss = null, Cs = () => Ss || sr, ws, Ts;
{
	let e = ue(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ws = t("__VUE_INSTANCE_SETTERS__", (e) => Ss = e), Ts = t("__VUE_SSR_SETTERS__", (e) => ks = e);
}
var Es = (e) => {
	let t = Ss;
	return ws(e), e.scope.on(), () => {
		e.scope.off(), ws(t);
	};
}, Ds = () => {
	Ss && Ss.scope.off(), ws(null);
};
function Os(e) {
	return e.vnode.shapeFlag & 4;
}
var ks = !1;
function As(e, t = !1, n = !1) {
	t && Ts(t);
	let { props: r, children: i } = e.vnode, a = Os(e);
	uo(e, r, a, t), wo(e, i, n || t);
	let o = a ? js(e, t) : void 0;
	return t && Ts(!1), o;
}
function js(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, da);
	let { setup: r } = n;
	if (r) {
		Ze();
		let n = e.setupContext = r.length > 1 ? zs(e) : null, i = Es(e), a = zn(r, e, 0, [e.props, n]), o = S(a);
		if (Qe(), i(), (o || e.sp) && !Ei(e) && ni(e), o) {
			if (a.then(Ds, Ds), t) return a.then((n) => {
				Ms(e, n, t);
			}).catch((t) => {
				Vn(t, e, 0);
			});
			e.asyncDep = a;
		} else Ms(e, a, t);
	} else Ls(e, t);
}
function Ms(e, t, n) {
	v(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : x(t) && (e.setupState = mn(t)), Ls(e, n);
}
var Ns, Ps;
function Fs(e) {
	Ns = e, Ps = (e) => {
		e.render._rc && (e.withProxy = new Proxy(e.ctx, fa));
	};
}
var Is = () => !Ns;
function Ls(e, t, n) {
	let r = e.type;
	if (!e.render) {
		if (!t && Ns && !r.render) {
			let t = r.template || Na(e).template;
			if (t) {
				let { isCustomElement: n, compilerOptions: i } = e.appContext.config, { delimiters: a, compilerOptions: o } = r, s = l(l({
					isCustomElement: n,
					delimiters: a
				}, i), o);
				r.render = Ns(t, s);
			}
		}
		e.render = r.render || a, Ps && Ps(e);
	}
	{
		let t = Es(e);
		Ze();
		try {
			ka(e);
		} finally {
			Qe(), t();
		}
	}
}
var Rs = { get(e, t) {
	return ct(e, "get", ""), e[t];
} };
function zs(e) {
	return {
		attrs: new Proxy(e.attrs, Rs),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Bs(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(mn(rn(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in la) return la[n](e);
		},
		has(e, t) {
			return t in e || t in la;
		}
	}) : e.proxy;
}
function Vs(e, t = !0) {
	return v(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Hs(e) {
	return v(e) && "__vccOpts" in e;
}
var Z = (e, t) => /* @__PURE__ */ Cn(e, t, ks);
function Q(e, t, n) {
	try {
		is(-1);
		let r = arguments.length;
		return r === 2 ? x(t) && !p(t) ? os(t) ? q(e, null, [t]) : q(e, t) : q(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && os(n) && (n = [n]), q(e, t, n));
	} finally {
		is(1);
	}
}
function Us() {}
function Ws(e, t, n, r) {
	let i = n[r];
	if (i && Gs(i, e)) return i;
	let a = t();
	return a.memo = e.slice(), a.cacheIndex = r, n[r] = a;
}
function Gs(e, t) {
	let n = e.memo;
	if (n.length != t.length) return !1;
	for (let e = 0; e < n.length; e++) if (j(n[e], t[e])) return !1;
	return rs > 0 && ts && ts.push(e), !0;
}
var Ks = "3.5.32", qs = a, Js = Rn, Ys = ir, Xs = or, Zs = {
	createComponentInstance: xs,
	setupComponent: As,
	renderComponentRoot: $a,
	setCurrentRenderingInstance: lr,
	isVNode: os,
	normalizeVNode: hs,
	getComponentPublicInstance: Bs,
	ensureValidVNode: oa,
	pushWarningContext: Pn,
	popWarningContext: Fn
}, Qs = void 0, $s = typeof window < "u" && window.trustedTypes;
if ($s) try {
	Qs = /* @__PURE__ */ $s.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var ec = Qs ? (e) => Qs.createHTML(e) : (e) => e, tc = "http://www.w3.org/2000/svg", nc = "http://www.w3.org/1998/Math/MathML", rc = typeof document < "u" ? document : null, ic = rc && /* @__PURE__ */ rc.createElement("template"), ac = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? rc.createElementNS(tc, e) : t === "mathml" ? rc.createElementNS(nc, e) : n ? rc.createElement(e, { is: n }) : rc.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => rc.createTextNode(e),
	createComment: (e) => rc.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => rc.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), !(i === a || !(i = i.nextSibling)););
		else {
			ic.innerHTML = ec(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ic.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, oc = "transition", sc = "animation", cc = /* @__PURE__ */ Symbol("_vtc"), lc = {
	name: String,
	type: String,
	css: {
		type: Boolean,
		default: !0
	},
	duration: [
		String,
		Number,
		Object
	],
	enterFromClass: String,
	enterActiveClass: String,
	enterToClass: String,
	appearFromClass: String,
	appearActiveClass: String,
	appearToClass: String,
	leaveFromClass: String,
	leaveActiveClass: String,
	leaveToClass: String
}, uc = /* @__PURE__ */ l({}, Wr, lc), dc = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = uc, e))((e, { slots: t }) => Q(Jr, mc(e), t)), fc = (e, t = []) => {
	p(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, pc = (e) => e ? p(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function mc(e) {
	let t = {};
	for (let n in e) n in lc || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: s = `${n}-enter-to`, appearFromClass: c = a, appearActiveClass: u = o, appearToClass: d = s, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = hc(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterCancelled = r, vc(e, t ? d : s), vc(e, t ? u : o), n && n();
	}, D = (e, t) => {
		e._isLeaving = !1, vc(e, f), vc(e, m), vc(e, p), t && t();
	}, ee = (e) => (t, n) => {
		let i = e ? w : y, o = () => E(t, e, n);
		fc(i, [t, o]), yc(() => {
			vc(t, e ? c : a), _c(t, e ? d : s), pc(i) || xc(t, r, g, o);
		});
	};
	return l(t, {
		onBeforeEnter(e) {
			fc(v, [e]), _c(e, a), _c(e, o);
		},
		onBeforeAppear(e) {
			fc(C, [e]), _c(e, c), _c(e, u);
		},
		onEnter: ee(!1),
		onAppear: ee(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => D(e, t);
			_c(e, f), e._enterCancelled ? (_c(e, p), Tc(e)) : (Tc(e), _c(e, p)), yc(() => {
				e._isLeaving && (vc(e, f), _c(e, m), pc(x) || xc(e, r, _, n));
			}), fc(x, [e, n]);
		},
		onEnterCancelled(e) {
			E(e, !1, void 0, !0), fc(b, [e]);
		},
		onAppearCancelled(e) {
			E(e, !0, void 0, !0), fc(T, [e]);
		},
		onLeaveCancelled(e) {
			D(e), fc(S, [e]);
		}
	});
}
function hc(e) {
	if (e == null) return null;
	if (x(e)) return [gc(e.enter), gc(e.leave)];
	{
		let t = gc(e);
		return [t, t];
	}
}
function gc(e) {
	return ce(e);
}
function _c(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[cc] || (e[cc] = /* @__PURE__ */ new Set())).add(t);
}
function vc(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[cc];
	n && (n.delete(t), n.size || (e[cc] = void 0));
}
function yc(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var bc = 0;
function xc(e, t, n, r) {
	let i = e._endId = ++bc, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = Sc(e, t);
	if (!o) return r();
	let l = o + "end", u = 0, d = () => {
		e.removeEventListener(l, f), a();
	}, f = (t) => {
		t.target === e && ++u >= c && d();
	};
	setTimeout(() => {
		u < c && d();
	}, s + 1), e.addEventListener(l, f);
}
function Sc(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${oc}Delay`), a = r(`${oc}Duration`), o = Cc(i, a), s = r(`${sc}Delay`), c = r(`${sc}Duration`), l = Cc(s, c), u = null, d = 0, f = 0;
	t === oc ? o > 0 && (u = oc, d = o, f = a.length) : t === sc ? l > 0 && (u = sc, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? oc : sc : null, f = u ? u === oc ? a.length : c.length : 0);
	let p = u === oc && /\b(?:transform|all)(?:,|$)/.test(r(`${oc}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function Cc(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => wc(t) + wc(e[n])));
}
function wc(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Tc(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Ec(e, t, n) {
	let r = e[cc];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Dc = /* @__PURE__ */ Symbol("_vod"), Oc = /* @__PURE__ */ Symbol("_vsh"), kc = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[Dc] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ac(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), Ac(e, !0), r.enter(e)) : r.leave(e, () => {
			Ac(e, !1);
		}) : Ac(e, t));
	},
	beforeUnmount(e, { value: t }) {
		Ac(e, t);
	}
};
function Ac(e, t) {
	e.style.display = t ? e[Dc] : "none", e[Oc] = !t;
}
function jc() {
	kc.getSSRProps = ({ value: e }) => {
		if (!e) return { style: { display: "none" } };
	};
}
var Mc = /* @__PURE__ */ Symbol("");
function Nc(e) {
	let t = Cs();
	if (!t) return;
	let n = t.ut = (n = e(t.proxy)) => {
		Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach((e) => Fc(e, n));
	}, r = () => {
		let r = e(t.proxy);
		t.ce ? Fc(t.ce, r) : Pc(t.subTree, r), n(r);
	};
	Hi(() => {
		$n(r);
	}), Vi(() => {
		z(r, a, { flush: "post" });
		let e = new MutationObserver(r);
		e.observe(t.subTree.el.parentNode, { childList: !0 }), Gi(() => e.disconnect());
	});
}
function Pc(e, t) {
	if (e.shapeFlag & 128) {
		let n = e.suspense;
		e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
			Pc(n.activeBranch, t);
		});
	}
	for (; e.component;) e = e.component.subTree;
	if (e.shapeFlag & 1 && e.el) Fc(e.el, t);
	else if (e.type === H) e.children.forEach((e) => Pc(e, t));
	else if (e.type === $o) {
		let { el: n, anchor: r } = e;
		for (; n && (Fc(n, t), n !== r);) n = n.nextSibling;
	}
}
function Fc(e, t) {
	if (e.nodeType === 1) {
		let n = e.style, r = "";
		for (let e in t) {
			let i = Ee(t[e]);
			n.setProperty(`--${e}`, i), r += `--${e}: ${i};`;
		}
		n[Mc] = r;
	}
}
var Ic = /(?:^|;)\s*display\s*:/;
function Lc(e, t, n) {
	let r = e.style, i = y(n), a = !1;
	if (n && !i) {
		if (t) if (y(t)) for (let e of t.split(";")) {
			let t = e.slice(0, e.indexOf(":")).trim();
			n[t] ?? zc(r, t, "");
		}
		else for (let e in t) n[e] ?? zc(r, e, "");
		for (let e in n) e === "display" && (a = !0), zc(r, e, n[e]);
	} else if (i) {
		if (t !== n) {
			let e = r[Mc];
			e && (n += ";" + e), r.cssText = n, a = Ic.test(n);
		}
	} else t && e.removeAttribute("style");
	Dc in e && (e[Dc] = a ? r.display : "", e[Oc] && (r.display = "none"));
}
var Rc = /\s*!important$/;
function zc(e, t, n) {
	if (p(n)) n.forEach((n) => zc(e, t, n));
	else if (n ??= "", t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = Hc(e, t);
		Rc.test(n) ? e.setProperty(ne(r), n.replace(Rc, ""), "important") : e[r] = n;
	}
}
var Bc = [
	"Webkit",
	"Moz",
	"ms"
], Vc = {};
function Hc(e, t) {
	let n = Vc[t];
	if (n) return n;
	let r = A(t);
	if (r !== "filter" && r in e) return Vc[t] = r;
	r = re(r);
	for (let n = 0; n < Bc.length; n++) {
		let i = Bc[n] + r;
		if (i in e) return Vc[t] = i;
	}
	return t;
}
var Uc = "http://www.w3.org/1999/xlink";
function Wc(e, t, n, r, i, a = ve(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Uc, t.slice(6, t.length)) : e.setAttributeNS(Uc, t, n) : n == null || a && !ye(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : b(n) ? String(n) : n);
}
function Gc(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ec(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		(r !== i || !("_value" in e)) && (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = ye(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Kc(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function qc(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Jc = /* @__PURE__ */ Symbol("_vei");
function Yc(e, t, n, r, i = null) {
	let a = e[Jc] || (e[Jc] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Zc(t);
		r ? Kc(e, n, a[t] = tl(r, i), s) : o && (qc(e, n, o, s), a[t] = void 0);
	}
}
var Xc = /(?:Once|Passive|Capture)$/;
function Zc(e) {
	let t;
	if (Xc.test(e)) {
		t = {};
		let n;
		for (; n = e.match(Xc);) e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
	}
	return [e[2] === ":" ? e.slice(3) : ne(e.slice(2)), t];
}
var Qc = 0, $c = /* @__PURE__ */ Promise.resolve(), el = () => Qc ||= ($c.then(() => Qc = 0), Date.now());
function tl(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		Bn(nl(e, n.value), t, 5, [e]);
	};
	return n.value = e, n.attached = el(), n;
}
function nl(e, t) {
	if (p(t)) {
		let n = e.stopImmediatePropagation;
		return e.stopImmediatePropagation = () => {
			n.call(e), e._stopped = !0;
		}, t.map((e) => (t) => !t._stopped && e && e(t));
	}
	return t;
}
var rl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, il = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Ec(e, r, o) : t === "style" ? Lc(e, n, r) : s(t) ? c(t) || Yc(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : al(e, t, r, o)) ? (Gc(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Wc(e, t, r, o, a, t !== "value")) : e._isVueCE && (ol(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !y(r))) ? Gc(e, A(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Wc(e, t, r, o));
};
function al(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && rl(t) && v(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return rl(t) && y(n) ? !1 : t in e;
}
function ol(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = A(t);
	return Array.isArray(n) ? n.some((e) => A(e) === r) : Object.keys(n).some((e) => A(e) === r);
}
var sl = {};
// @__NO_SIDE_EFFECTS__
function cl(e, t, n) {
	let r = /* @__PURE__ */ B(e, t);
	E(r) && (r = l({}, r, t));
	class i extends dl {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var ll = /* @__NO_SIDE_EFFECTS__ */ ((e, t) => /* @__PURE__ */ cl(e, t, tu)), ul = typeof HTMLElement < "u" ? HTMLElement : class {}, dl = class e extends ul {
	constructor(e, t = {}, n = eu) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== eu ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(l({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let t = this;
		for (; t &&= t.assignedSlot || t.parentNode || t.host;) if (t instanceof e) {
			this._parent = t;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
			this._pendingResolve = void 0, this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(e = this._parent) {
		e && (this._instance.parent = e._instance, this._inheritParentContext(e));
	}
	_inheritParentContext(e = this._parent) {
		e && this._app && Object.setPrototypeOf(this._app._context.provides, e._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, L(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(e) {
		for (let t of e) this._setAttr(t.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let e = (e, t = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props: n, styles: r } = e, i;
			if (n && !p(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = ce(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[A(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot && this._applyStyles(r), this._mount(e);
		}, t = this._def.__asyncLoader;
		t ? this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}) : e(this._def);
	}
	_mount(e) {
		this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) f(this, e) || Object.defineProperty(this, e, { get: () => I(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = p(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(A)) Object.defineProperty(this, e, {
			get() {
				return this._getProp(e);
			},
			set(t) {
				this._setProp(e, t, !0, !this._patching);
			}
		});
	}
	_setAttr(e) {
		if (e.startsWith("data-v-")) return;
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : sl, r = A(e);
		t && this._numberProps && this._numberProps[r] && (n = ce(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === sl ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(ne(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(ne(e), t + "") : t || this.removeAttribute(ne(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), Ql(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = q(this._def, l(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, E(t[0]) ? l({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), ne(e) !== e && t(ne(e), n);
			}, this._setParent();
		}), t;
	}
	_applyStyles(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce, i = this.shadowRoot, a = n ? this._getStyleAnchor(n) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i), o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let c = document.createElement("style");
			r && c.setAttribute("nonce", r), c.textContent = e[s], i.insertBefore(c, o || a), o = c, s === 0 && (n || this._styleAnchors.set(this._def, c), t && this._styleAnchors.set(t, c));
		}
	}
	_getStyleAnchor(e) {
		if (!e) return null;
		let t = this._styleAnchors.get(e);
		return t && t.parentNode === this.shadowRoot ? t : (t && this._styleAnchors.delete(e), null);
	}
	_getRootStyleInsertionAnchor(e) {
		for (let t = 0; t < e.childNodes.length; t++) {
			let n = e.childNodes[t];
			if (!(n instanceof HTMLStyleElement)) return n;
		}
		return null;
	}
	_parseSlots() {
		let e = this._slots = {}, t;
		for (; t = this.firstChild;) {
			let n = t.nodeType === 1 && t.getAttribute("slot") || "default";
			(e[n] || (e[n] = [])).push(t), this.removeChild(t);
		}
	}
	_renderSlots() {
		let e = this._getSlots(), t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.getAttribute("name") || "default", a = this._slots[i], o = r.parentNode;
			if (a) for (let e of a) {
				if (t && e.nodeType === 1) {
					let n = t + "-s", r = document.createTreeWalker(e, 1);
					e.setAttribute(n, "");
					let i;
					for (; i = r.nextNode();) i.setAttribute(n, "");
				}
				o.insertBefore(e, r);
			}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	}
	_getSlots() {
		let e = [this];
		this._teleportTargets && e.push(...this._teleportTargets);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.querySelectorAll("slot");
			for (let n = 0; n < e.length; n++) t.add(e[n]);
		}
		return Array.from(t);
	}
	_injectChildStyle(e, t) {
		this._applyStyles(e.styles, e, t);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(e) {}
};
function fl(e) {
	let t = Cs();
	return t && t.ce || null;
}
function pl() {
	let e = fl();
	return e && e.shadowRoot;
}
function ml(e = "$style") {
	{
		let t = Cs();
		if (!t) return r;
		let n = t.type.__cssModules;
		return n && n[e] || r;
	}
}
var hl = /* @__PURE__ */ new WeakMap(), gl = /* @__PURE__ */ new WeakMap(), _l = /* @__PURE__ */ Symbol("_moveCb"), vl = /* @__PURE__ */ Symbol("_enterCb"), yl = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ l({}, uc, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = Cs(), r = Hr(), i, a;
		return Ui(() => {
			if (!i.length) return;
			let t = e.moveClass || `${e.name || "v"}-move`;
			if (!wl(i[0].el, n.vnode.el, t)) {
				i = [];
				return;
			}
			i.forEach(bl), i.forEach(xl);
			let r = i.filter(Sl);
			Tc(n.vnode.el), r.forEach((e) => {
				let n = e.el, r = n.style;
				_c(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[_l] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[_l] = null, vc(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let o = /* @__PURE__ */ nn(e), s = mc(o), c = o.tag || H;
			if (i = [], a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && (i.push(t), $r(t, Xr(t, s, r, n)), hl.set(t, Cl(t.el)));
			}
			a = t.default ? ei(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && $r(t, Xr(t, s, r, n));
			}
			return q(c, null, a);
		};
	}
});
function bl(e) {
	let t = e.el;
	t[_l] && t[_l](), t[vl] && t[vl]();
}
function xl(e) {
	gl.set(e, Cl(e.el));
}
function Sl(e) {
	let t = hl.get(e), n = gl.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), (!Number.isFinite(o) || o === 0) && (o = 1), (!Number.isFinite(s) || s === 0) && (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function Cl(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top
	};
}
function wl(e, t, n) {
	let r = e.cloneNode(), i = e[cc];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = Sc(r);
	return a.removeChild(r), o;
}
var Tl = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return p(t) ? (e) => ae(t, e) : t;
};
function El(e) {
	e.target.composing = !0;
}
function Dl(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Ol = /* @__PURE__ */ Symbol("_assign");
function kl(e, t, n) {
	return t && (e = e.trim()), n && (e = se(e)), e;
}
var Al = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e[Ol] = Tl(i);
		let a = r || i.props && i.props.type === "number";
		Kc(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Ol](kl(e.value, n, a));
		}), (n || a) && Kc(e, "change", () => {
			e.value = kl(e.value, n, a);
		}), t || (Kc(e, "compositionstart", El), Kc(e, "compositionend", Dl), Kc(e, "change", Dl));
	},
	mounted(e, { value: t }) {
		e.value = t ?? "";
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Ol] = Tl(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? se(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, jl = {
	deep: !0,
	created(e, t, n) {
		e[Ol] = Tl(n), Kc(e, "change", () => {
			let t = e._modelValue, n = Il(e), r = e.checked, i = e[Ol];
			if (p(t)) {
				let e = Se(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (h(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Ll(e, r));
		});
	},
	mounted: Ml,
	beforeUpdate(e, t, n) {
		e[Ol] = Tl(n), Ml(e, t, n);
	}
};
function Ml(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (p(t)) i = Se(t, r.props.value) > -1;
	else if (h(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = xe(t, Ll(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Nl = {
	created(e, { value: t }, n) {
		e.checked = xe(t, n.props.value), e[Ol] = Tl(n), Kc(e, "change", () => {
			e[Ol](Il(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[Ol] = Tl(r), t !== n && (e.checked = xe(t, r.props.value));
	}
}, Pl = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		let i = h(t);
		Kc(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? se(Il(e)) : Il(e));
			e[Ol](e.multiple ? i ? new Set(t) : t : t[0]), e._assigning = !0, L(() => {
				e._assigning = !1;
			});
		}), e[Ol] = Tl(r);
	},
	mounted(e, { value: t }) {
		Fl(e, t);
	},
	beforeUpdate(e, t, n) {
		e[Ol] = Tl(n);
	},
	updated(e, { value: t }) {
		e._assigning || Fl(e, t);
	}
};
function Fl(e, t) {
	let n = e.multiple, r = p(t);
	if (!(n && !r && !h(t))) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Il(a);
			if (n) if (r) {
				let e = typeof o;
				a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : Se(t, o) > -1;
			} else a.selected = t.has(o);
			else if (xe(Il(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Il(e) {
	return "_value" in e ? e._value : e.value;
}
function Ll(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var Rl = {
	created(e, t, n) {
		Bl(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		Bl(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		Bl(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		Bl(e, t, n, r, "updated");
	}
};
function zl(e, t) {
	switch (e) {
		case "SELECT": return Pl;
		case "TEXTAREA": return Al;
		default: switch (t) {
			case "checkbox": return jl;
			case "radio": return Nl;
			default: return Al;
		}
	}
}
function Bl(e, t, n, r, i) {
	let a = zl(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
function Vl() {
	Al.getSSRProps = ({ value: e }) => ({ value: e }), Nl.getSSRProps = ({ value: e }, t) => {
		if (t.props && xe(t.props.value, e)) return { checked: !0 };
	}, jl.getSSRProps = ({ value: e }, t) => {
		if (p(e)) {
			if (t.props && Se(e, t.props.value) > -1) return { checked: !0 };
		} else if (h(e)) {
			if (t.props && e.has(t.props.value)) return { checked: !0 };
		} else if (e) return { checked: !0 };
	}, Rl.getSSRProps = (e, t) => {
		if (typeof t.type != "string") return;
		let n = zl(t.type.toUpperCase(), t.props && t.props.type);
		if (n.getSSRProps) return n.getSSRProps(e, t);
	};
}
var Hl = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Ul = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => Hl.some((n) => e[`${n}Key`] && !t.includes(n))
}, Wl = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Ul[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Gl = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, Kl = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = ne(n.key);
		if (t.some((e) => e === r || Gl[e] === r)) return e(n);
	}));
}, ql = /* @__PURE__ */ l({ patchProp: il }, ac), Jl, Yl = !1;
function Xl() {
	return Jl ||= Do(ql);
}
function Zl() {
	return Jl = Yl ? Jl : Oo(ql), Yl = !0, Jl;
}
var Ql = ((...e) => {
	Xl().render(...e);
}), $l = ((...e) => {
	Zl().hydrate(...e);
}), eu = ((...e) => {
	let t = Xl().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = ru(e);
		if (!r) return;
		let i = t._component;
		!v(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, nu(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
}), tu = ((...e) => {
	let t = Zl().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let t = ru(e);
		if (t) return n(t, !0, nu(t));
	}, t;
});
function nu(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function ru(e) {
	return y(e) ? document.querySelector(e) : e;
}
var iu = !1, au = () => {
	iu || (iu = !0, Vl(), jc());
}, ou = /* @__PURE__ */ t({
	BaseTransition: () => Jr,
	BaseTransitionPropsValidators: () => Wr,
	Comment: () => Qo,
	DeprecationTypes: () => null,
	EffectScope: () => Oe,
	ErrorCodes: () => Ln,
	ErrorTypeStrings: () => Js,
	Fragment: () => H,
	KeepAlive: () => Ai,
	ReactiveEffect: () => Pe,
	Static: () => $o,
	Suspense: () => Bo,
	Teleport: () => Lr,
	Text: () => Zo,
	TrackOpTypes: () => wn,
	Transition: () => dc,
	TransitionGroup: () => yl,
	TriggerOpTypes: () => Tn,
	VueElement: () => dl,
	assertNumber: () => In,
	callWithAsyncErrorHandling: () => Bn,
	callWithErrorHandling: () => zn,
	camelize: () => A,
	capitalize: () => re,
	cloneVNode: () => fs,
	compatUtils: () => null,
	compile: () => su,
	computed: () => Z,
	createApp: () => eu,
	createBlock: () => G,
	createCommentVNode: () => Y,
	createElementBlock: () => W,
	createElementVNode: () => K,
	createHydrationRenderer: () => Oo,
	createPropsRestProxy: () => Ea,
	createRenderer: () => Do,
	createSSRApp: () => tu,
	createSlots: () => aa,
	createStaticVNode: () => ms,
	createTextVNode: () => ps,
	createVNode: () => q,
	customRef: () => gn,
	defineAsyncComponent: () => Di,
	defineComponent: () => B,
	defineCustomElement: () => cl,
	defineEmits: () => ma,
	defineExpose: () => ha,
	defineModel: () => va,
	defineOptions: () => ga,
	defineProps: () => pa,
	defineSSRCustomElement: () => ll,
	defineSlots: () => _a,
	devtools: () => Ys,
	effect: () => qe,
	effectScope: () => ke,
	getCurrentInstance: () => Cs,
	getCurrentScope: () => Ae,
	getCurrentWatcher: () => kn,
	getTransitionRawChildren: () => ei,
	guardReactiveProps: () => J,
	h: () => Q,
	handleError: () => Vn,
	hasInjectionContext: () => _r,
	hydrate: () => $l,
	hydrateOnIdle: () => bi,
	hydrateOnInteraction: () => wi,
	hydrateOnMediaQuery: () => Ci,
	hydrateOnVisible: () => Si,
	initCustomFormatter: () => Us,
	initDirectivesForSSR: () => au,
	inject: () => gr,
	isMemoSame: () => Gs,
	isProxy: () => tn,
	isReactive: () => Qt,
	isReadonly: () => $t,
	isRef: () => sn,
	isRuntimeOnly: () => Is,
	isShallow: () => en,
	isVNode: () => os,
	markRaw: () => rn,
	mergeDefaults: () => wa,
	mergeModels: () => Ta,
	mergeProps: () => X,
	nextTick: () => L,
	nodeOps: () => ac,
	normalizeClass: () => M,
	normalizeProps: () => N,
	normalizeStyle: () => fe,
	onActivated: () => Mi,
	onBeforeMount: () => Bi,
	onBeforeUnmount: () => Wi,
	onBeforeUpdate: () => Hi,
	onDeactivated: () => Ni,
	onErrorCaptured: () => Yi,
	onMounted: () => Vi,
	onRenderTracked: () => Ji,
	onRenderTriggered: () => qi,
	onScopeDispose: () => je,
	onServerPrefetch: () => Ki,
	onUnmounted: () => Gi,
	onUpdated: () => Ui,
	onWatcherCleanup: () => An,
	openBlock: () => U,
	patchProp: () => il,
	popScopeId: () => dr,
	provide: () => hr,
	proxyRefs: () => mn,
	pushScopeId: () => ur,
	queuePostFlushCb: () => $n,
	reactive: () => qt,
	readonly: () => Yt,
	ref: () => F,
	registerRuntimeCompiler: () => Fs,
	render: () => Ql,
	renderList: () => ia,
	renderSlot: () => V,
	resolveComponent: () => Qi,
	resolveDirective: () => ta,
	resolveDynamicComponent: () => ea,
	resolveFilter: () => null,
	resolveTransitionHooks: () => Xr,
	setBlockTracking: () => is,
	setDevtoolsHook: () => Xs,
	setTransitionHooks: () => $r,
	shallowReactive: () => Jt,
	shallowReadonly: () => Xt,
	shallowRef: () => cn,
	ssrContextKey: () => vr,
	ssrUtils: () => Zs,
	stop: () => Je,
	toDisplayString: () => P,
	toHandlerKey: () => ie,
	toHandlers: () => sa,
	toRaw: () => nn,
	toRef: () => bn,
	toRefs: () => _n,
	toValue: () => fn,
	transformVNodeArgs: () => cs,
	triggerRef: () => dn,
	unref: () => I,
	useAttrs: () => xa,
	useCssModule: () => ml,
	useCssVars: () => Nc,
	useHost: () => fl,
	useId: () => ti,
	useModel: () => qa,
	useSSRContext: () => yr,
	useShadowRoot: () => pl,
	useSlots: () => ba,
	useTemplateRef: () => ri,
	useTransitionState: () => Hr,
	vModelCheckbox: () => jl,
	vModelDynamic: () => Rl,
	vModelRadio: () => Nl,
	vModelSelect: () => Pl,
	vModelText: () => Al,
	vShow: () => kc,
	version: () => Ks,
	warn: () => qs,
	watch: () => z,
	watchEffect: () => br,
	watchPostEffect: () => xr,
	watchSyncEffect: () => Sr,
	withAsyncContext: () => Da,
	withCtx: () => R,
	withDefaults: () => ya,
	withDirectives: () => pr,
	withKeys: () => Kl,
	withMemo: () => Ws,
	withModifiers: () => Wl,
	withScopeId: () => fr
}), su = () => {}, cu = { class: "flex h-10.5 items-center justify-between py-[7px] sm:pl-5 pl-2" }, lu = { class: "flex items-center gap-2" }, uu = { class: "flex items-center gap-2" }, du = {
	__name: "LayoutHeader",
	setup(e) {
		let t = /* @__PURE__ */ F(!1);
		return L(() => {
			t.value = !0;
		}), (e, n) => t.value ? (U(), G(Lr, {
			key: 0,
			to: "#app-header"
		}, [V(e.$slots, "default", {}, () => [K("header", cu, [K("div", lu, [V(e.$slots, "left-header")]), K("div", uu, [V(e.$slots, "right-header", { class: "flex items-center gap-2" })])])])])) : Y("", !0);
	}
}, fu = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />"
		});
	}
}, pu = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />"
		});
	}
};
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/debounce.ts
function mu(e, t, n) {
	let r, i = function(...i) {
		let a = this, o = function() {
			r = void 0, n || e.apply(a, i);
		}, s = n && !r;
		clearTimeout(r), r = window.setTimeout(o, t), s && e.apply(a, i);
	};
	return i.cancel = () => {
		clearTimeout(r), r = void 0;
	}, i;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/request.ts
function hu(e) {
	let t = Object.assign({}, e);
	if (!t.url) throw Error("[request] options.url is required");
	t.transformRequest && (t = t.transformRequest(e)), t.responseType || (t.responseType = "json"), t.method || (t.method = "GET");
	let n = t.url, r;
	if (t.params) if (t.method === "GET") {
		let e = new URLSearchParams();
		for (let n in t.params) e.append(n, String(t.params[n]));
		n = t.url + "?" + e.toString();
	} else r = JSON.stringify(t.params);
	return fetch(n, {
		method: t.method || "GET",
		headers: t.headers,
		body: r,
		signal: t.signal,
		...t.credentials ? { credentials: t.credentials } : {}
	}).then((e) => {
		if (t.transformResponse) return t.transformResponse(e, t);
		if (e.status >= 200 && e.status < 300) return t.responseType === "json" ? e.json() : e;
		{
			let t = Error(e.statusText);
			throw t.response = e, t;
		}
	}).catch((e) => {
		if (t.transformError) return t.transformError(e);
		throw e;
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/idb-keyval/dist/index.js
function gu(e) {
	return new Promise((t, n) => {
		e.oncomplete = e.onsuccess = () => t(e.result), e.onabort = e.onerror = () => n(e.error);
	});
}
function _u(e, t) {
	let n, r = () => {
		if (n) return n;
		let r = indexedDB.open(e);
		return r.onupgradeneeded = () => r.result.createObjectStore(t), n = gu(r), n.then((e) => {
			e.onclose = () => n = void 0;
		}, () => {}), n;
	};
	return (e, n) => r().then((r) => n(r.transaction(t, e).objectStore(t)));
}
var vu;
function yu() {
	return vu ||= _u("keyval-store", "keyval"), vu;
}
function bu(e, t = yu()) {
	return t("readonly", (t) => gu(t.get(e)));
}
function xu(e, t, n = yu()) {
	return n("readwrite", (n) => (n.put(t, e), gu(n.transaction)));
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/resources/local.ts
function Su(e, t) {
	return typeof indexedDB > "u" ? Promise.resolve(null) : e ? xu(e, JSON.stringify(t)) : Promise.resolve();
}
function Cu(e) {
	return typeof indexedDB > "u" ? Promise.resolve(null) : bu(e).then((e) => e && JSON.parse(e));
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/moduleSingleton.ts
function wu(e, t) {
	let n = Symbol.for(`frappe-ui.${e}`), r = globalThis;
	return n in r || (r[n] = t()), r[n];
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/config.ts
var Tu = wu("config", () => ({}));
function Eu(e, t) {
	Tu[e] = t;
}
function Du(e) {
	return Tu[e] ?? null;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/resources/resources.js
var Ou = {};
function ku(e, t) {
	let n = null;
	if (e.cache) {
		n = Au(e.cache);
		let t = Ou[n];
		if (t) return t.auto && t.reload(), t;
	}
	typeof e == "string" && (e = {
		url: e,
		auto: !0
	});
	let r = e.debounce ? mu(o, e.debounce) : o, i = new AbortController(), a = /* @__PURE__ */ qt({
		method: e.method,
		url: e.url,
		data: e.initialData || null,
		previousData: null,
		loading: !1,
		fetched: !1,
		error: null,
		promise: null,
		auto: e.auto,
		params: null,
		fetch: r,
		reload: r,
		submit: r,
		abort: () => i.abort(),
		reset: c,
		update: s,
		setData: u
	});
	async function o(r, o = {}) {
		let s = e.resourceFetcher || Du("resourceFetcher") || hu;
		r instanceof Event && (r = null), r ||= a.params, e.makeParams && (r = e.makeParams.call(t, r)), a.params = r, a.previousData = a.data ? JSON.parse(JSON.stringify(a.data)) : null, a.loading = !0, a.error = null, e.onFetch && e.onFetch.call(t, a.params);
		let c = [e.beforeSubmit, o.beforeSubmit];
		for (let e of c) e && e.call(t, a.params);
		let u = o.validate || e.validate, f = [e.onError, o.onError], p = [e.onSuccess, o.onSuccess], m = [e.onData, o.onData];
		if (u) {
			let e;
			try {
				if (e = await u.call(t, a.params), e && typeof e == "string") throw Error(e);
			} catch (e) {
				l(e, f);
				return;
			}
		}
		i = new AbortController(), e.signal = i.signal;
		try {
			a.promise = s({
				...e,
				onError: void 0,
				params: r || e.params
			});
			let i = await a.promise;
			Su(n, i), a.data = d(i), a.fetched = !0;
			for (let e of p) e && e.call(t, i);
			for (let e of m) e && e.call(t, i);
		} catch (e) {
			e?.name !== "AbortError" && l(e, f);
		}
		return a.loading = !1, a.data;
	}
	function s({ method: t, url: n, params: r, auto: i }) {
		t && t !== e.method && (a.method = t), n && n !== e.url && (a.url = n), r && r !== e.params && (a.params = r), i !== void 0 && i !== a.auto && (a.auto = i);
	}
	function c() {
		a.data = e.initialData || null, a.previousData = null, a.loading = !1, a.fetched = !1, a.error = null, a.params = null, a.auto = e.auto;
	}
	function l(e, n) {
		a.loading = !1, a.previousData && (a.data = a.previousData), a.error = e;
		for (let r of n) r && r.call(t, e);
		if (n.every((e) => e == null)) {
			let t = Du("fallbackErrorHandler");
			if (t) try {
				t(e);
			} catch (e) {
				console.warn("Error in fallbackErrorHandler", e);
			}
		}
		throw e;
	}
	function u(e) {
		typeof e == "function" && (e = e.call(t, a.data)), a.data = d(e);
	}
	function d(n) {
		if (e.transform) {
			let r = e.transform.call(t, n);
			if (r != null) return r;
		}
		return n;
	}
	return n && !Ou[n] && (Ou[n] = a, Cu(n).then((n) => {
		(a.loading || !a.fetched) && n && (u(n), e.onData?.call(t, n));
	})), e.auto && a.fetch(), a;
}
function Au(e) {
	return e ? (typeof e == "string" && (e = [e]), JSON.stringify(e)) : null;
}
//#endregion
//#region ../../crm/frontend/node_modules/ohash/dist/shared/ohash.D__AXeF1.mjs
function ju(e) {
	return typeof e == "string" ? `'${e}'` : new Mu().serialize(e);
}
var Mu = /*@__PURE__*/ function() {
	class e {
		#e = /* @__PURE__ */ new Map();
		compare(e, t) {
			let n = typeof e, r = typeof t;
			return n === "string" && r === "string" ? e.localeCompare(t) : n === "number" && r === "number" ? e - t : String.prototype.localeCompare.call(this.serialize(e, !0), this.serialize(t, !0));
		}
		serialize(e, t) {
			if (e === null) return "null";
			switch (typeof e) {
				case "string": return t ? e : `'${e}'`;
				case "bigint": return `${e}n`;
				case "object": return this.$object(e);
				case "function": return this.$function(e);
			}
			return String(e);
		}
		serializeObject(e) {
			let t = Object.prototype.toString.call(e);
			if (t !== "[object Object]") return this.serializeBuiltInType(t.length < 10 ? `unknown:${t}` : t.slice(8, -1), e);
			let n = e.constructor, r = n === Object || n === void 0 ? "" : n.name;
			if (r !== "" && globalThis[r] === n) return this.serializeBuiltInType(r, e);
			if (typeof e.toJSON == "function") {
				let t = e.toJSON();
				return r + (typeof t == "object" && t ? this.$object(t) : `(${this.serialize(t)})`);
			}
			return this.serializeObjectEntries(r, Object.entries(e));
		}
		serializeBuiltInType(e, t) {
			let n = this["$" + e];
			if (n) return n.call(this, t);
			if (typeof t?.entries == "function") return this.serializeObjectEntries(e, t.entries());
			throw Error(`Cannot serialize ${e}`);
		}
		serializeObjectEntries(e, t) {
			let n = Array.from(t).sort((e, t) => this.compare(e[0], t[0])), r = `${e}{`;
			for (let e = 0; e < n.length; e++) {
				let [t, i] = n[e];
				r += `${this.serialize(t, !0)}:${this.serialize(i)}`, e < n.length - 1 && (r += ",");
			}
			return r + "}";
		}
		$object(e) {
			let t = this.#e.get(e);
			return t === void 0 && (this.#e.set(e, `#${this.#e.size}`), t = this.serializeObject(e), this.#e.set(e, t)), t;
		}
		$function(e) {
			let t = Function.prototype.toString.call(e);
			return t.slice(-15) === "[native code] }" ? `${e.name || ""}()[native]` : `${e.name}(${e.length})${t.replace(/\s*\n\s*/g, "")}`;
		}
		$Array(e) {
			let t = "[";
			for (let n = 0; n < e.length; n++) t += this.serialize(e[n]), n < e.length - 1 && (t += ",");
			return t + "]";
		}
		$Date(e) {
			try {
				return `Date(${e.toISOString()})`;
			} catch {
				return "Date(null)";
			}
		}
		$ArrayBuffer(e) {
			return `ArrayBuffer[${new Uint8Array(e).join(",")}]`;
		}
		$Set(e) {
			return `Set${this.$Array(Array.from(e).sort((e, t) => this.compare(e, t)))}`;
		}
		$Map(e) {
			return this.serializeObjectEntries("Map", e.entries());
		}
	}
	for (let t of [
		"Error",
		"RegExp",
		"URL"
	]) e.prototype["$" + t] = function(e) {
		return `${t}(${e})`;
	};
	for (let t of [
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Uint16Array",
		"Int32Array",
		"Uint32Array",
		"Float32Array",
		"Float64Array"
	]) e.prototype["$" + t] = function(e) {
		return `${t}[${e.join(",")}]`;
	};
	for (let t of ["BigInt64Array", "BigUint64Array"]) e.prototype["$" + t] = function(e) {
		return `${t}[${e.join("n,")}${e.length > 0 ? "n" : ""}]`;
	};
	return e;
}();
function Nu(e, t) {
	return e === t || ju(e) === ju(t);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/arrays.js
function Pu(e, t, n) {
	let r = e.findIndex((e) => Nu(e, t)), i = e.findIndex((e) => Nu(e, n));
	if (r === -1 || i === -1) return [];
	let [a, o] = [r, i].sort((e, t) => e - t);
	return e.slice(a, o + 1);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/clamp.js
function Fu(e, t = -Infinity, n = Infinity) {
	return Math.min(n, Math.max(t, e));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/createContext.js
function Iu(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = gr(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (hr(r, e), e)];
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/getActiveElement.js
function Lu() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/handleAndDispatchCustomEvent.js
function Ru(e, t, n) {
	let r = n.originalEvent.target, i = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/nullish.js
function zu(e) {
	return e == null;
}
//#endregion
//#region ../../crm/frontend/node_modules/@vueuse/shared/dist/index.js
function Bu(e, t) {
	return Ae() ? (je(e, t), !0) : !1;
}
function Vu() {
	let e = /* @__PURE__ */ new Set(), t = (t) => {
		e.delete(t);
	};
	return {
		on: (n) => {
			e.add(n);
			let r = () => t(n);
			return Bu(r), { off: r };
		},
		off: t,
		trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
		clear: () => {
			e.clear();
		}
	};
}
function Hu(e) {
	let t = !1, n, r = ke(!0);
	return ((...i) => (t ||= (n = r.run(() => e(...i)), !0), n));
}
var Uu = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var Wu = (e) => e !== void 0, Gu = Object.prototype.toString, Ku = (e) => Gu.call(e) === "[object Object]", qu = () => {}, Ju = /* @__PURE__ */ Yu();
function Yu() {
	var e, t;
	return Uu && !!((e = window) != null && (e = e.navigator) != null && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) == null || (t = t.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function Xu(e, t) {
	function n(...n) {
		return new Promise((r, i) => {
			Promise.resolve(e(() => t.apply(this, n), {
				fn: t,
				thisArg: this,
				args: n
			})).then(r).catch(i);
		});
	}
	return n;
}
var Zu = (e) => e();
function Qu(e, t = {}) {
	let n, r, i = qu, a = (e) => {
		clearTimeout(e), i(), i = qu;
	}, o;
	return (s) => {
		let c = fn(e), l = fn(t.maxWait);
		return n && a(n), c <= 0 || l !== void 0 && l <= 0 ? (r &&= (a(r), void 0), Promise.resolve(s())) : new Promise((e, u) => {
			i = t.rejectOnCancel ? u : e, o = s, l && !r && (r = setTimeout(() => {
				n && a(n), r = void 0, e(o());
			}, l)), n = setTimeout(() => {
				r && a(r), r = void 0, e(s());
			}, c);
		});
	};
}
function $u(e) {
	return Array.isArray(e) ? e : [e];
}
function ed(e) {
	return e || Cs();
}
function td(e) {
	if (!Uu) return e;
	let t = 0, n, r, i = () => {
		--t, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
	};
	return ((...a) => (t += 1, r || (r = ke(!0), n = r.run(() => e(...a))), Bu(i), n));
}
function nd(e) {
	return /* @__PURE__ */ qt(/* @__PURE__ */ sn(e) ? new Proxy({}, {
		get(t, n, r) {
			return I(Reflect.get(e.value, n, r));
		},
		set(t, n, r) {
			return /* @__PURE__ */ sn(e.value[n]) && !/* @__PURE__ */ sn(r) ? e.value[n].value = r : e.value[n] = r, !0;
		},
		deleteProperty(t, n) {
			return Reflect.deleteProperty(e.value, n);
		},
		has(t, n) {
			return Reflect.has(e.value, n);
		},
		ownKeys() {
			return Object.keys(e.value);
		},
		getOwnPropertyDescriptor() {
			return {
				enumerable: !0,
				configurable: !0
			};
		}
	}) : e);
}
function rd(e) {
	return nd(Z(e));
}
function id(e, ...t) {
	let n = t.flat(), r = n[0];
	return rd(() => Object.fromEntries(typeof r == "function" ? Object.entries(/* @__PURE__ */ _n(e)).filter(([e, t]) => !r(fn(t), e)) : Object.entries(/* @__PURE__ */ _n(e)).filter((e) => !n.includes(e[0]))));
}
function ad(e, t = 1e4) {
	return gn((n, r) => {
		let i = fn(e), a, o = () => setTimeout(() => {
			i = fn(e), r();
		}, fn(t));
		return Bu(() => {
			clearTimeout(a);
		}), {
			get() {
				return n(), i;
			},
			set(e) {
				i = e, r(), clearTimeout(a), a = o();
			}
		};
	});
}
function od(e, t, n = {}) {
	let { eventFilter: r = Zu, ...i } = n;
	return z(e, Xu(r, t), i);
}
function sd(e, t) {
	ed(t) && Wi(e, t);
}
function cd(e, t, n = {}) {
	let { immediate: r = !0, immediateCallback: i = !1 } = n, a = /* @__PURE__ */ cn(!1), o;
	function s() {
		o &&= (clearTimeout(o), void 0);
	}
	function c() {
		a.value = !1, s();
	}
	function l(...n) {
		i && e(), s(), a.value = !0, o = setTimeout(() => {
			a.value = !1, o = void 0, e(...n);
		}, fn(t));
	}
	return r && (a.value = !0, Uu && l()), Bu(c), {
		isPending: /* @__PURE__ */ Xt(a),
		start: l,
		stop: c
	};
}
function ld(e, t, n = {}) {
	let { debounce: r = 0, maxWait: i = void 0, ...a } = n;
	return od(e, t, {
		...a,
		eventFilter: Qu(r, { maxWait: i })
	});
}
function ud(e, t, n) {
	return z(e, t, {
		...n,
		immediate: !0
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@vueuse/core/dist/index.js
var dd = Uu ? window : void 0;
Uu && window.document, Uu && window.navigator, Uu && window.location;
function fd(e) {
	let t = fn(e);
	return t?.$el ?? t;
}
function pd(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = Z(() => {
		let t = $u(fn(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return ud(() => [
		n.value?.map((e) => fd(e)) ?? [dd].filter((e) => e != null),
		$u(fn(n.value ? e[1] : e[0])),
		$u(I(n.value ? e[2] : e[1])),
		fn(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = Ku(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
function md() {
	let e = /* @__PURE__ */ cn(!1), t = Cs();
	return t && Vi(() => {
		e.value = !0;
	}, t), e;
}
/* @__NO_SIDE_EFFECTS__ */
function hd(e) {
	let t = md();
	return Z(() => (t.value, !!e()));
}
function gd(e) {
	return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function _d(...e) {
	let t, n, r = {};
	e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
	let { target: i = dd, eventName: a = "keydown", passive: o = !1, dedupe: s = !1 } = r, c = gd(t);
	return pd(i, a, (e) => {
		e.repeat && fn(s) || c(e) && n(e);
	}, o);
}
function vd(e) {
	return JSON.parse(JSON.stringify(e));
}
function yd(e, t, n = {}) {
	let { window: r = dd, ...i } = n, a, o = /* @__PURE__ */ hd(() => r && "ResizeObserver" in r), s = () => {
		a &&= (a.disconnect(), void 0);
	}, c = z(Z(() => {
		let t = fn(e);
		return Array.isArray(t) ? t.map((e) => fd(e)) : [fd(t)];
	}), (e) => {
		if (s(), o.value && r) {
			a = new ResizeObserver(t);
			for (let t of e) t && a.observe(t, i);
		}
	}, {
		immediate: !0,
		flush: "post"
	}), l = () => {
		s(), c();
	};
	return Bu(l), {
		isSupported: o,
		stop: l
	};
}
function bd(e, t, n, r = {}) {
	var i, a;
	let { clone: o = !1, passive: s = !1, eventName: c, deep: l = !1, defaultValue: u, shouldEmit: d } = r, f = Cs(), p = n || f?.emit || (f == null || (i = f.$emit) == null ? void 0 : i.bind(f)) || (f == null || (a = f.proxy) == null || (a = a.$emit) == null ? void 0 : a.bind(f?.proxy)), m = c;
	t ||= "modelValue", m ||= `update:${t.toString()}`;
	let h = (e) => o ? typeof o == "function" ? o(e) : vd(e) : e, g = () => Wu(e[t]) ? h(e[t]) : u, _ = (e) => {
		d ? d(e) && p(m, e) : p(m, e);
	};
	if (s) {
		let n = /* @__PURE__ */ F(g()), r = !1;
		return z(() => e[t], (e) => {
			r || (r = !0, n.value = h(e), L(() => r = !1));
		}), z(n, (n) => {
			!r && (n !== e[t] || l) && _(n);
		}, { deep: l }), n;
	}
	return Z({
		get() {
			return g();
		},
		set(e) {
			_(e);
		}
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/renderSlotFragments.js
function xd(e) {
	return e ? e.flatMap((e) => e.type === H ? xd(e.children) : [e]) : [];
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useArrowNavigation.js
var Sd = ["INPUT", "TEXTAREA"];
function Cd(e, t, n, r = {}) {
	if (!t || r.enableIgnoredElement && Sd.includes(t.nodeName)) return null;
	let { arrowKeyOptions: i = "both", attributeName: a = "[data-reka-collection-item]", itemsArray: o = [], loop: s = !0, dir: c = "ltr", preventScroll: l = !0, focus: u = !1 } = r, [d, f, p, m, h, g] = [
		e.key === "ArrowRight",
		e.key === "ArrowLeft",
		e.key === "ArrowUp",
		e.key === "ArrowDown",
		e.key === "Home",
		e.key === "End"
	], _ = p || m, v = d || f;
	if (!h && !g && (!_ && !v || i === "vertical" && v || i === "horizontal" && _)) return null;
	let y = n ? Array.from(n.querySelectorAll(a)) : o;
	if (!y.length) return null;
	l && e.preventDefault();
	let b = null;
	return v || _ ? b = wd(y, t, {
		goForward: _ ? m : c === "ltr" ? d : f,
		loop: s
	}) : h ? b = y.at(0) || null : g && (b = y.at(-1) || null), u && b?.focus(), b;
}
function wd(e, t, n, r = e.includes(t) ? e.length : e.length + 1) {
	if (--r === 0) return null;
	let i = e.indexOf(t), a;
	if (a = i === -1 ? n.goForward ? 0 : e.length - 1 : n.goForward ? i + 1 : i - 1, !n.loop && (a < 0 || a >= e.length)) return null;
	let o = e[(a + e.length) % e.length];
	return o ? o.hasAttribute("disabled") && o.getAttribute("disabled") !== "false" ? wd(e, o, n, r) : o : null;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/ConfigProvider/ConfigProvider.js
var [Td, Ed] = /*#__PURE__*/ Iu("ConfigProvider");
//#endregion
//#region ../../crm/frontend/node_modules/defu/dist/defu.mjs
function Dd(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function Od(e, t, n = ".", r) {
	if (!Dd(t)) return Od(e, {}, n, r);
	let i = { ...t };
	for (let t of Object.keys(e)) {
		if (t === "__proto__" || t === "constructor") continue;
		let a = e[t];
		a != null && (r && r(i, t, a, n) || (i[t] = Array.isArray(a) && Array.isArray(i[t]) ? [...a, ...i[t]] : Dd(a) && Dd(i[t]) ? Od(a, i[t], (n ? `${n}.` : "") + t.toString(), r) : a));
	}
	return i;
}
function kd(e) {
	return (...t) => t.reduce((t, n) => Od(t, n, "", e), {});
}
var Ad = kd(), jd = td(() => {
	let e = /* @__PURE__ */ F(/* @__PURE__ */ new Map()), t = /* @__PURE__ */ F(), n = Z(() => {
		for (let t of e.value.values()) if (t) return !0;
		return !1;
	}), r = Td({ scrollBody: /* @__PURE__ */ F(!0) }), i = null, a = () => {
		document.body.style.paddingRight = "", document.body.style.marginRight = "", document.body.style.pointerEvents = "", document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", Ju && i?.(), t.value = void 0;
	};
	return z(n, (e, o) => {
		if (!Uu) return;
		if (!e) {
			o && a();
			return;
		}
		t.value === void 0 && (t.value = document.body.style.overflow);
		let s = window.innerWidth - document.documentElement.clientWidth, c = {
			padding: s,
			margin: 0
		}, l = r.scrollBody?.value ? typeof r.scrollBody.value == "object" ? Ad({
			padding: r.scrollBody.value.padding === !0 ? s : r.scrollBody.value.padding,
			margin: r.scrollBody.value.margin === !0 ? s : r.scrollBody.value.margin
		}, c) : c : {
			padding: 0,
			margin: 0
		};
		s > 0 && (document.body.style.paddingRight = typeof l.padding == "number" ? `${l.padding}px` : String(l.padding), document.body.style.marginRight = typeof l.margin == "number" ? `${l.margin}px` : String(l.margin), document.documentElement.style.setProperty("--scrollbar-width", `${s}px`), document.body.style.overflow = "hidden"), Ju && (i = pd(document, "touchmove", (e) => Pd(e), { passive: !1 })), L(() => {
			n.value && (document.body.style.pointerEvents = "none", document.body.style.overflow = "hidden");
		});
	}, {
		immediate: !0,
		flush: "sync"
	}), e;
});
function Md(e) {
	let t = Math.random().toString(36).substring(2, 7), n = jd();
	n.value.set(t, e ?? !1);
	let r = Z({
		get: () => n.value.get(t) ?? !1,
		set: (e) => n.value.set(t, e)
	});
	return sd(() => {
		n.value.delete(t);
	}), r;
}
function Nd(e) {
	let t = window.getComputedStyle(e);
	if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
	{
		let t = e.parentNode;
		return !(t instanceof Element) || t.tagName === "BODY" ? !1 : Nd(t);
	}
}
function Pd(e) {
	let t = e || window.event, n = t.target;
	return n instanceof Element && Nd(n) ? !1 : t.touches.length > 1 || (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useComposing.js
function Fd(e) {
	let t = /* @__PURE__ */ F(!1);
	function n() {
		t.value = !0;
	}
	function r(n) {
		L(() => {
			t.value = !1, e?.(n);
		});
	}
	return {
		isComposing: t,
		handleCompositionStart: n,
		handleCompositionEnd: r
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useDirection.js
function Id(e) {
	let t = Td({ dir: /* @__PURE__ */ F("ltr") });
	return Z(() => e?.value || t.dir?.value || "ltr");
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useEmitAsProps.js
function Ld(e) {
	let t = Cs(), n = t?.type.emits, r = {};
	return n?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), n?.forEach((t) => {
		r[ie(A(t))] = (...n) => e(t, ...n);
	}), r;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useFilter.js
function Rd(e) {
	let t = Z(() => I(e)), n = Z(() => new Intl.Collator("en", {
		usage: "search",
		...t.value
	}));
	return {
		startsWith: (e, t) => t.length === 0 || (e = e.normalize("NFC"), t = t.normalize("NFC"), n.value.compare(e.slice(0, t.length), t) === 0),
		endsWith: (e, t) => t.length === 0 || (e = e.normalize("NFC"), t = t.normalize("NFC"), n.value.compare(e.slice(-t.length), t) === 0),
		contains: (e, t) => {
			if (t.length === 0) return !0;
			e = e.normalize("NFC"), t = t.normalize("NFC");
			let r = 0, i = t.length;
			for (; r + i <= e.length; r++) {
				let a = e.slice(r, r + i);
				if (n.value.compare(t, a) === 0) return !0;
			}
			return !1;
		}
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useFocusGuards.js
var zd = 0;
function Bd() {
	br((e) => {
		if (!Uu) return;
		let t = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", t[0] ?? Vd()), document.body.insertAdjacentElement("beforeend", t[1] ?? Vd()), zd++, e(() => {
			zd === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((e) => e.remove()), zd--;
		});
	});
}
function Vd() {
	let e = document.createElement("span");
	return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useFormControl.js
function Hd(e) {
	return Z(() => !fn(e) || !!fd(e)?.closest("form"));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useForwardExpose.js
function $() {
	let e = Cs(), t = /* @__PURE__ */ F(), n = Z(() => r());
	Ui(() => {
		n.value !== r() && dn(t);
	});
	function r() {
		return t.value && "$el" in t.value && ["#text", "#comment"].includes(t.value.$el.nodeName) ? t.value.$el.nextElementSibling : fd(t);
	}
	let i = Object.assign({}, e.exposed), a = {};
	for (let t in e.props) Object.defineProperty(a, t, {
		enumerable: !0,
		configurable: !0,
		get: () => e.props[t]
	});
	if (Object.keys(i).length > 0) for (let e in i) Object.defineProperty(a, e, {
		enumerable: !0,
		configurable: !0,
		get: () => i[e]
	});
	Object.defineProperty(a, "$el", {
		enumerable: !0,
		configurable: !0,
		get: () => e.vnode.el
	}), e.exposed = a;
	function o(n) {
		if (t.value = n, n && (Object.defineProperty(a, "$el", {
			enumerable: !0,
			configurable: !0,
			get: () => n instanceof Element ? n : n.$el
		}), !(n instanceof Element) && !Object.hasOwn(n, "$el"))) {
			let t = n.$.exposed, r = Object.assign({}, a);
			for (let e in t) Object.defineProperty(r, e, {
				enumerable: !0,
				configurable: !0,
				get: () => t[e]
			});
			e.exposed = r;
		}
	}
	return {
		forwardRef: o,
		currentRef: t,
		currentElement: n
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useForwardProps.js
function Ud(e) {
	let t = Cs(), n = Object.keys(t?.type.props ?? {}).reduce((e, n) => {
		let r = (t?.type.props[n]).default;
		return r !== void 0 && (e[n] = r), e;
	}, {}), r = /* @__PURE__ */ bn(e);
	return Z(() => {
		let e = {}, i = t?.vnode.props ?? {};
		return Object.keys(i).forEach((t) => {
			e[A(t)] = i[t];
		}), Object.keys({
			...n,
			...e
		}).reduce((e, t) => (r.value[t] !== void 0 && (e[t] = r.value[t]), e), {});
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useForwardPropsEmits.js
function Wd(e, t) {
	let n = Ud(e), r = t ? Ld(t) : {};
	return Z(() => ({
		...n.value,
		...r
	}));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useForwardScopeId.js
function Gd() {
	let e = Cs()?.vnode?.scopeId;
	return e ? { [e]: "" } : {};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useGraceArea.js
function Kd(e, t) {
	let n = ad(!1, 300);
	Bu(() => {
		n.value = !1;
	});
	let r = /* @__PURE__ */ F(null), i = Vu();
	function a() {
		r.value = null, n.value = !1;
	}
	function o(e, t) {
		if (!t) return;
		let i = e.currentTarget, a = {
			x: e.clientX,
			y: e.clientY
		}, o = Jd(a, qd(a, i.getBoundingClientRect()), 1), s = Yd(t.getBoundingClientRect()), c = Zd([...o, ...s]);
		r.value = c, n.value = !0;
	}
	return br((n) => {
		if (e.value && t.value) {
			let r = (e) => o(e, t.value), i = (t) => o(t, e.value);
			e.value.addEventListener("pointerleave", r), t.value.addEventListener("pointerleave", i), n(() => {
				e.value?.removeEventListener("pointerleave", r), t.value?.removeEventListener("pointerleave", i);
			});
		}
	}), br((n) => {
		if (r.value) {
			let o = (n) => {
				if (!r.value || !(n.target instanceof Element)) return;
				let o = n.target, s = {
					x: n.clientX,
					y: n.clientY
				}, c = e.value?.contains(o) || t.value?.contains(o), l = !Xd(s, r.value), u = !!o.closest("[data-grace-area-trigger]");
				c ? a() : (l || u) && (a(), i.trigger());
			};
			e.value?.ownerDocument.addEventListener("pointermove", o), n(() => e.value?.ownerDocument.removeEventListener("pointermove", o));
		}
	}), {
		isPointerInTransit: n,
		onPointerExit: i.on
	};
}
function qd(e, t) {
	let n = Math.abs(t.top - e.y), r = Math.abs(t.bottom - e.y), i = Math.abs(t.right - e.x), a = Math.abs(t.left - e.x);
	switch (Math.min(n, r, i, a)) {
		case a: return "left";
		case i: return "right";
		case n: return "top";
		case r: return "bottom";
		default: throw Error("unreachable");
	}
}
function Jd(e, t, n = 5) {
	let r = [];
	switch (t) {
		case "top":
			r.push({
				x: e.x - n,
				y: e.y + n
			}, {
				x: e.x + n,
				y: e.y + n
			});
			break;
		case "bottom":
			r.push({
				x: e.x - n,
				y: e.y - n
			}, {
				x: e.x + n,
				y: e.y - n
			});
			break;
		case "left":
			r.push({
				x: e.x + n,
				y: e.y - n
			}, {
				x: e.x + n,
				y: e.y + n
			});
			break;
		case "right": r.push({
			x: e.x - n,
			y: e.y - n
		}, {
			x: e.x - n,
			y: e.y + n
		});
	}
	return r;
}
function Yd(e) {
	let { top: t, right: n, bottom: r, left: i } = e;
	return [
		{
			x: i,
			y: t
		},
		{
			x: n,
			y: t
		},
		{
			x: n,
			y: r
		},
		{
			x: i,
			y: r
		}
	];
}
function Xd(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function Zd(e) {
	let t = e.slice();
	return t.sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y)), Qd(t);
}
function Qd(e) {
	if (e.length <= 1) return e.slice();
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (; t.length >= 2;) {
			let e = t.at(-1), n = t[t.length - 2];
			if ((e.x - n.x) * (r.y - n.y) >= (e.y - n.y) * (r.x - n.x)) t.pop();
			else break;
		}
		t.push(r);
	}
	t.pop();
	let n = [];
	for (let t = e.length - 1; t >= 0; t--) {
		let r = e[t];
		for (; n.length >= 2;) {
			let e = n.at(-1), t = n[n.length - 2];
			if ((e.x - t.x) * (r.y - t.y) >= (e.y - t.y) * (r.x - t.x)) n.pop();
			else break;
		}
		n.push(r);
	}
	return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n);
}
//#endregion
//#region ../../crm/frontend/node_modules/aria-hidden/dist/es2015/index.js
var $d = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, ef = /* @__PURE__ */ new WeakMap(), tf = /* @__PURE__ */ new WeakMap(), nf = {}, rf = 0, af = function(e) {
	return e && (e.host || af(e.parentNode));
}, of = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = af(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, sf = function(e, t, n, r) {
	var i = of(t, Array.isArray(e) ? e : [e]);
	nf[n] || (nf[n] = /* @__PURE__ */ new WeakMap());
	var a = nf[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		!e || s.has(e) || (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		!e || c.has(e) || Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (ef.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				ef.set(e, c), a.set(e, l), o.push(e), c === 1 && i && tf.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), rf++, function() {
		o.forEach(function(e) {
			var t = ef.get(e) - 1, i = a.get(e) - 1;
			ef.set(e, t), a.set(e, i), t || (tf.has(e) || e.removeAttribute(r), tf.delete(e)), i || e.removeAttribute(n);
		}), rf--, rf || (ef = /* @__PURE__ */ new WeakMap(), ef = /* @__PURE__ */ new WeakMap(), tf = /* @__PURE__ */ new WeakMap(), nf = {});
	};
}, cf = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || $d(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), sf(r, i, n, "aria-hidden")) : function() {
		return null;
	};
};
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useHideOthers.js
function lf(e) {
	let t;
	z(() => fd(e), (e) => {
		let n = !1;
		try {
			n = !!e?.closest("[popover]:not(:popover-open)");
		} catch {}
		e && !n ? t = cf(e) : t && t();
	}), Gi(() => {
		t && t();
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useId.js
var uf = 0;
function df(e, t = "reka") {
	if (e) return e;
	let n, r = Td({ useId: void 0 });
	return n = r.useId ? r.useId() : "useId" in ou ? ti?.() : `${++uf}`, t ? `${t}-${n}` : n;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useKbd.js
function ff() {
	return {
		ALT: "Alt",
		ARROW_DOWN: "ArrowDown",
		ARROW_LEFT: "ArrowLeft",
		ARROW_RIGHT: "ArrowRight",
		ARROW_UP: "ArrowUp",
		BACKSPACE: "Backspace",
		CAPS_LOCK: "CapsLock",
		CONTROL: "Control",
		DELETE: "Delete",
		END: "End",
		ENTER: "Enter",
		ESCAPE: "Escape",
		F1: "F1",
		F10: "F10",
		F11: "F11",
		F12: "F12",
		F2: "F2",
		F3: "F3",
		F4: "F4",
		F5: "F5",
		F6: "F6",
		F7: "F7",
		F8: "F8",
		F9: "F9",
		HOME: "Home",
		META: "Meta",
		PAGE_DOWN: "PageDown",
		PAGE_UP: "PageUp",
		SHIFT: "Shift",
		SPACE: " ",
		TAB: "Tab",
		CTRL: "Control",
		ASTERISK: "*",
		SPACE_CODE: "Space"
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useSize.js
function pf(e) {
	let t = /* @__PURE__ */ F(), n = Z(() => t.value?.width ?? 0), r = Z(() => t.value?.height ?? 0), i;
	return Vi(() => {
		let n = fd(e);
		n ? (t.value = {
			width: n.offsetWidth,
			height: n.offsetHeight
		}, i = new ResizeObserver((e) => {
			if (!Array.isArray(e) || !e.length) return;
			let r = e[0], i, a;
			if ("borderBoxSize" in r) {
				let e = r.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
				i = t.inlineSize, a = t.blockSize;
			} else i = n.offsetWidth, a = n.offsetHeight;
			t.value = {
				width: i,
				height: a
			};
		}), i.observe(n, { box: "border-box" })) : t.value = void 0;
	}), Gi(() => {
		i?.disconnect(), i = void 0;
	}), {
		width: n,
		height: r
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useStateMachine.js
function mf(e, t) {
	let n = /* @__PURE__ */ F(e);
	function r(e) {
		return t[n.value][e] ?? n.value;
	}
	return {
		state: n,
		dispatch: (e) => {
			n.value = r(e);
		}
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useTypeahead.js
function hf(e) {
	let t = ad("", 1e3);
	return {
		search: t,
		handleTypeaheadSearch: (n, r) => {
			if (t.value += n, e) e(n);
			else {
				let e = Lu(), n = r.map((e) => ({
					...e,
					textValue: e.value?.textValue ?? e.ref.textContent?.trim() ?? ""
				})), i = n.find((t) => t.ref === e), a = _f(n.map((e) => e.textValue), t.value, i?.textValue), o = n.find((e) => e.textValue === a);
				return o && o.ref.focus(), o?.ref;
			}
		},
		resetTypeahead: () => {
			t.value = "";
		}
	};
}
function gf(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
function _f(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = gf(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Presence/usePresence.js
function vf(e, t) {
	let n = /* @__PURE__ */ F({}), r = /* @__PURE__ */ F("none"), i = /* @__PURE__ */ F(e), a = e.value ? "mounted" : "unmounted", o, s = t.value?.ownerDocument.defaultView ?? dd, { state: c, dispatch: l } = mf(a, {
		mounted: {
			UNMOUNT: "unmounted",
			ANIMATION_OUT: "unmountSuspended"
		},
		unmountSuspended: {
			MOUNT: "mounted",
			ANIMATION_END: "unmounted"
		},
		unmounted: { MOUNT: "mounted" }
	}), u = (e) => {
		if (Uu) {
			let n = new CustomEvent(e, {
				bubbles: !1,
				cancelable: !1
			});
			t.value?.dispatchEvent(n);
		}
	};
	z(e, async (e, i) => {
		let a = i !== e;
		if (await L(), a) {
			let a = r.value, o = yf(t.value);
			e ? (l("MOUNT"), u("enter"), o === "none" && u("after-enter")) : o === "none" || o === "undefined" || n.value?.display === "none" ? (l("UNMOUNT"), u("leave"), u("after-leave")) : i && a !== o ? (l("ANIMATION_OUT"), u("leave")) : (l("UNMOUNT"), u("after-leave"));
		}
	}, { immediate: !0 });
	let d = (e) => {
		let n = yf(t.value), r = n.includes(CSS.escape(e.animationName)), a = c.value === "mounted" ? "enter" : "leave";
		if (e.target === t.value && r && (u(`after-${a}`), l("ANIMATION_END"), !i.value)) {
			let e = t.value.style.animationFillMode;
			t.value.style.animationFillMode = "forwards", o = s?.setTimeout(() => {
				t.value?.style.animationFillMode === "forwards" && (t.value.style.animationFillMode = e);
			});
		}
		e.target === t.value && n === "none" && l("ANIMATION_END");
	}, f = (e) => {
		e.target === t.value && (r.value = yf(t.value));
	}, p = z(t, (e, t) => {
		e ? (n.value = getComputedStyle(e), e.addEventListener("animationstart", f), e.addEventListener("animationcancel", d), e.addEventListener("animationend", d)) : (l("ANIMATION_END"), o !== void 0 && s?.clearTimeout(o), t?.removeEventListener("animationstart", f), t?.removeEventListener("animationcancel", d), t?.removeEventListener("animationend", d));
	}, { immediate: !0 }), m = z(c, () => {
		let e = yf(t.value);
		r.value = c.value === "mounted" ? e : "none";
	});
	return Gi(() => {
		p(), m(), t.value && (t.value.removeEventListener("animationstart", f), t.value.removeEventListener("animationcancel", d), t.value.removeEventListener("animationend", d)), o !== void 0 && s?.clearTimeout(o);
	}), { isPresent: Z(() => ["mounted", "unmountSuspended"].includes(c.value)) };
}
function yf(e) {
	return e && getComputedStyle(e).animationName || "none";
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Presence/Presence.js
var bf = /*#__PURE__*/ B({
	name: "Presence",
	props: {
		present: {
			type: Boolean,
			required: !0
		},
		forceMount: { type: Boolean }
	},
	slots: {},
	setup(e, { slots: t, expose: n }) {
		let { present: r, forceMount: i } = /* @__PURE__ */ _n(e), a = /* @__PURE__ */ F(), { isPresent: o } = vf(r, a);
		n({ present: o });
		let s = t.default({ present: o.value });
		s = xd(s || []);
		let c = Cs();
		if (s && s?.length > 1) {
			let e = c?.parent?.type.name ? `<${c.parent.type.name} />` : "component";
			throw Error([
				`Detected an invalid children for \`${e}\` for  \`Presence\` component.`,
				"",
				"Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
				"You can apply a few solutions:",
				["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((e) => `  - ${e}`).join("\n")
			].join("\n"));
		}
		return () => i.value || r.value || o.value ? Q(t.default({ present: o.value })[0], { ref: (e) => {
			let t = fd(e);
			return t?.hasAttribute === void 0 || (t?.hasAttribute("data-reka-popper-content-wrapper") ? a.value = t.firstElementChild : a.value = t), t;
		} }) : null;
	}
}), xf = /*#__PURE__*/ B({
	name: "PrimitiveSlot",
	inheritAttrs: !1,
	setup(e, { attrs: t, slots: n }) {
		return () => {
			if (!n.default) return null;
			let e = xd(n.default()), r = e.findIndex((e) => e.type !== Qo);
			if (r === -1) return e;
			let i = e[r];
			delete i.props?.ref;
			let a = i.props ? X(t, i.props) : t, o = fs({
				...i,
				props: {}
			}, a);
			return e.length === 1 ? o : (e[r] = o, e);
		};
	}
}), Sf = [
	"area",
	"img",
	"input"
], Cf = /*#__PURE__*/ B({
	name: "Primitive",
	inheritAttrs: !1,
	props: {
		asChild: {
			type: Boolean,
			default: !1
		},
		as: {
			type: [String, Object],
			default: "div"
		}
	},
	setup(e, { attrs: t, slots: n }) {
		let r = e.asChild ? "template" : e.as;
		return typeof r == "string" && Sf.includes(r) ? () => Q(r, t) : r === "template" ? () => Q(xf, t, { default: n.default }) : () => Q(e.as, t, { default: n.default });
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Primitive/usePrimitiveElement.js
function wf() {
	let e = /* @__PURE__ */ F();
	return {
		primitiveElement: e,
		currentElement: Z(() => ["#text", "#comment"].includes(e.value?.$el.nodeName) ? e.value?.$el.nextElementSibling : fd(e))
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Dialog/DialogRoot.js
var [Tf, Ef] = /*#__PURE__*/ Iu("DialogRoot"), Df = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "DialogRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = bd(n, "open", t, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), i = /* @__PURE__ */ F(), a = /* @__PURE__ */ F(), { modal: o, unmountOnHide: s } = /* @__PURE__ */ _n(n);
		return Ef({
			open: r,
			modal: o,
			unmountOnHide: s,
			openModal: () => {
				r.value = !0;
			},
			onOpenChange: (e) => {
				r.value = e;
			},
			onOpenToggle: () => {
				r.value = !r.value;
			},
			contentId: "",
			titleId: "",
			descriptionId: "",
			triggerElement: i,
			contentElement: a
		}), (e, t) => V(e.$slots, "default", {
			open: I(r),
			close: () => r.value = !1
		});
	}
}), Of = /* @__PURE__ */ B({
	__name: "DialogClose",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e;
		$();
		let n = Tf();
		return (e, r) => (U(), G(I(Cf), X(t, {
			type: e.as === "button" ? "button" : void 0,
			onClick: r[0] ||= (e) => I(n).onOpenChange(!1)
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["type"]));
	}
}), kf = "dismissableLayer.pointerDownOutside", Af = "dismissableLayer.focusOutside";
function jf(e, t) {
	if (!(t instanceof Element)) return !1;
	let n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]"), i = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
	return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function Mf(e, t, n = !0) {
	let r = t?.value?.ownerDocument ?? globalThis?.document, i = /* @__PURE__ */ F(!1), a = /* @__PURE__ */ F(() => {});
	return br((o) => {
		if (!Uu || !fn(n)) return;
		let s = async (n) => {
			let o = n.target;
			if (!(!t?.value || !o)) {
				if (jf(t.value, o)) {
					i.value = !1;
					return;
				}
				if (n.target && !i.value) {
					let t = { originalEvent: n };
					function i() {
						Ru(kf, e, t);
					}
					n.pointerType === "touch" ? (r.removeEventListener("click", a.value), a.value = i, r.addEventListener("click", a.value, { once: !0 })) : i();
				} else r.removeEventListener("click", a.value);
				i.value = !1;
			}
		}, c = window.setTimeout(() => {
			r.addEventListener("pointerdown", s);
		}, 0);
		o(() => {
			window.clearTimeout(c), r.removeEventListener("pointerdown", s), r.removeEventListener("click", a.value);
		});
	}), { onPointerDownCapture: () => {
		fn(n) && (i.value = !0);
	} };
}
function Nf(e, t, n = !0) {
	let r = t?.value?.ownerDocument ?? globalThis?.document, i = /* @__PURE__ */ F(!1);
	return br((a) => {
		if (!Uu || !fn(n)) return;
		let o = async (n) => {
			if (!t?.value) return;
			await L(), await L();
			let r = n.target;
			!t.value || !r || jf(t.value, r) || n.target && !i.value && Ru(Af, e, { originalEvent: n });
		};
		r.addEventListener("focusin", o), a(() => r.removeEventListener("focusin", o));
	}), {
		onFocusCapture: () => {
			fn(n) && (i.value = !0);
		},
		onBlurCapture: () => {
			fn(n) && (i.value = !1);
		}
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/DismissableLayer/DismissableLayer.js
var Pf = /*#__PURE__*/ qt({
	layersRoot: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	originalBodyPointerEvents: void 0,
	branches: /* @__PURE__ */ new Set()
}), Ff = /* @__PURE__ */ B({
	__name: "DismissableLayer",
	props: {
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"dismiss"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { forwardRef: i, currentElement: a } = $(), o = Z(() => a.value?.ownerDocument ?? globalThis.document), s = Z(() => Pf.layersRoot), c = Z(() => a.value ? Array.from(s.value).indexOf(a.value) : -1), l = Z(() => Pf.layersWithOutsidePointerEventsDisabled.size > 0), u = Z(() => {
			let e = Array.from(s.value), [t] = [...Pf.layersWithOutsidePointerEventsDisabled].slice(-1), n = e.indexOf(t);
			return c.value >= n;
		}), d = Mf(async (e) => {
			let t = [...Pf.branches].some((t) => t?.contains(e.target));
			!n.present || !u.value || t || (r("pointerDownOutside", e), r("interactOutside", e), await L(), e.defaultPrevented || r("dismiss"));
		}, a), f = Nf((e) => {
			let t = [...Pf.branches].some((t) => t?.contains(e.target));
			!n.present || t || (r("focusOutside", e), r("interactOutside", e), e.defaultPrevented || r("dismiss"));
		}, a);
		return _d("Escape", (e) => {
			n.present && c.value === s.value.size - 1 && (r("escapeKeyDown", e), e.defaultPrevented || r("dismiss"));
		}), z([
			a,
			() => n.disableOutsidePointerEvents,
			() => n.present
		], ([e, t, n], r, i) => {
			!e || !n || t && (Pf.layersWithOutsidePointerEventsDisabled.size === 0 && (Pf.originalBodyPointerEvents = o.value.body.style.pointerEvents, o.value.body.style.pointerEvents = "none"), Pf.layersWithOutsidePointerEventsDisabled.add(e), i(() => {
				Pf.layersWithOutsidePointerEventsDisabled.delete(e), Pf.layersWithOutsidePointerEventsDisabled.size === 0 && !zu(Pf.originalBodyPointerEvents) && (o.value.body.style.pointerEvents = Pf.originalBodyPointerEvents);
			}));
		}, { immediate: !0 }), z([a, () => n.present], ([e, t], n, r) => {
			!e || !t || (s.value.add(e), r(() => {
				s.value.delete(e);
			}));
		}, { immediate: !0 }), br((e) => {
			e(() => {
				a.value && (s.value.delete(a.value), Pf.layersWithOutsidePointerEventsDisabled.delete(a.value));
			});
		}), (e, t) => (U(), G(I(Cf), {
			ref: I(i),
			"as-child": e.asChild,
			as: e.as,
			"data-dismissable-layer": "",
			style: fe({ pointerEvents: l.value ? u.value ? "auto" : "none" : void 0 }),
			onFocusCapture: I(f).onFocusCapture,
			onBlurCapture: I(f).onBlurCapture,
			onPointerdownCapture: I(d).onPointerDownCapture
		}, {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 8, [
			"as-child",
			"as",
			"style",
			"onFocusCapture",
			"onBlurCapture",
			"onPointerdownCapture"
		]));
	}
}), If = Hu(() => /* @__PURE__ */ F([]));
function Lf() {
	let e = If();
	return {
		add(t) {
			let n = e.value[0];
			t !== n && n?.pause(), e.value = Rf(e.value, t), e.value.unshift(t);
		},
		remove(t) {
			e.value = Rf(e.value, t), e.value[0]?.resume();
		}
	};
}
function Rf(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/FocusScope/utils.js
var zf = "focusScope.autoFocusOnMount", Bf = "focusScope.autoFocusOnUnmount", Vf = {
	bubbles: !1,
	cancelable: !0
};
function Hf(e, { select: t = !1 } = {}) {
	let n = Lu();
	for (let r of e) if (Jf(r, { select: t }), Lu() !== n) return !0;
}
function Uf(e) {
	let t = Wf(e);
	return [Gf(t, e), Gf(t.reverse(), e)];
}
function Wf(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return t;
}
function Gf(e, t) {
	for (let n of e) if (!Kf(n, { upTo: t })) return n;
}
function Kf(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function qf(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function Jf(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = Lu();
		e.focus({ preventScroll: !0 }), e !== n && qf(e) && t && e.select();
	}
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/FocusScope/FocusScope.js
var Yf = /* @__PURE__ */ B({
	__name: "FocusScope",
	props: {
		loop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		trapped: {
			type: Boolean,
			required: !1,
			default: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["mountAutoFocus", "unmountAutoFocus"],
	setup(e, { emit: t }) {
		let n = e, r = t, { currentRef: i, currentElement: a } = $(), o = /* @__PURE__ */ F(null), s = Lf(), c = /*#__PURE__*/ qt({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1;
			}
		});
		br((e) => {
			if (!Uu) return;
			let t = a.value;
			if (!n.trapped) return;
			function r(e) {
				if (c.paused || !t) return;
				let n = e.target;
				t.contains(n) ? o.value = n : Jf(o.value, { select: !0 });
			}
			function i(e) {
				if (c.paused || !t) return;
				let n = e.relatedTarget;
				n !== null && (t.contains(n) || Jf(o.value, { select: !0 }));
			}
			function s(e) {
				let n = o.value;
				n !== null && e.some((e) => e.removedNodes.length > 0) && (t.contains(n) || Jf(t));
			}
			document.addEventListener("focusin", r), document.addEventListener("focusout", i);
			let l = new MutationObserver(s);
			t && l.observe(t, {
				childList: !0,
				subtree: !0
			}), e(() => {
				document.removeEventListener("focusin", r), document.removeEventListener("focusout", i), l.disconnect();
			});
		});
		function l(e, t) {
			let n = new CustomEvent(zf, Vf), i = (e) => r("mountAutoFocus", e);
			e.addEventListener(zf, i), e.dispatchEvent(n), e.removeEventListener(zf, i), n.defaultPrevented || (Hf(Wf(e), { select: !0 }), Lu() === t && Jf(e));
		}
		br(async (e) => {
			let t = a.value;
			if (await L(), !t) return;
			n.present !== !1 && s.add(c);
			let i = Lu();
			!t.contains(i) && n.present !== !1 && l(t, i), e(() => {
				let e = new CustomEvent(Bf, Vf), n = (e) => {
					r("unmountAutoFocus", e);
				};
				t.addEventListener(Bf, n), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					e.defaultPrevented || Jf(i ?? document.body, { select: !0 }), t.removeEventListener(Bf, n), s.remove(c), t.removeAttribute("data-focus-scope-unmounting");
				}, 0);
			});
		}), z(() => n.present, async (e, t) => {
			if (!Uu) return;
			if (e === !1 && t === !0) {
				s.remove(c);
				return;
			}
			if (e !== !0 || t !== !1) return;
			s.add(c), await L();
			let n = a.value;
			if (!n) return;
			let r = Lu();
			n.contains(r) || l(n, r);
		});
		function u(e) {
			if (!n.loop && !n.trapped || c.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, r = Lu();
			if (t && r) {
				let t = e.currentTarget, [i, a] = Uf(t);
				i && a ? !e.shiftKey && r === a ? (e.preventDefault(), n.loop && Jf(i, { select: !0 })) : e.shiftKey && r === i && (e.preventDefault(), n.loop && Jf(a, { select: !0 })) : r === t && e.preventDefault();
			}
		}
		return (e, t) => (U(), G(I(Cf), {
			ref_key: "currentRef",
			ref: i,
			tabindex: "-1",
			"as-child": e.asChild,
			as: e.as,
			onKeydown: u
		}, {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), Xf = "menu.itemSelect", Zf = ["Enter", " "], Qf = [
	"ArrowDown",
	"PageUp",
	"Home"
], $f = [
	"ArrowUp",
	"PageDown",
	"End"
], ep = [...Qf, ...$f], tp = {
	ltr: [...Zf, "ArrowRight"],
	rtl: [...Zf, "ArrowLeft"]
}, np = {
	ltr: ["ArrowLeft"],
	rtl: ["ArrowRight"]
};
function rp(e) {
	return e ? "open" : "closed";
}
function ip(e) {
	let t = Lu();
	for (let n of e) if (n === t || (n.focus(), Lu() !== t)) return;
}
function ap(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function op(e, t) {
	return t ? ap({
		x: e.clientX,
		y: e.clientY
	}, t) : !1;
}
function sp(e) {
	return e.pointerType === "mouse";
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Dialog/DialogContentImpl.js
var cp = /* @__PURE__ */ B({
	__name: "DialogContentImpl",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Tf(), { forwardRef: a, currentElement: o } = $();
		return i.titleId ||= df(void 0, "reka-dialog-title"), i.descriptionId ||= df(void 0, "reka-dialog-description"), Vi(() => {
			i.contentElement = o, Lu() !== document.body && (i.triggerElement.value = Lu());
		}), (e, t) => (U(), G(I(Yf), {
			"as-child": "",
			loop: "",
			trapped: n.trapFocus,
			present: n.present,
			onMountAutoFocus: t[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: t[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: R(() => [q(I(Ff), X({
				id: I(i).contentId,
				ref: I(a),
				as: e.as,
				"as-child": e.asChild,
				present: n.present,
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				role: "dialog",
				"aria-describedby": I(i).descriptionId,
				"aria-labelledby": I(i).titleId,
				"data-state": I(rp)(I(i).open.value)
			}, e.$attrs, {
				onDismiss: t[0] ||= (e) => I(i).onOpenChange(!1),
				onEscapeKeyDown: t[1] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: t[2] ||= (e) => r("focusOutside", e),
				onInteractOutside: t[3] ||= (e) => r("interactOutside", e),
				onPointerDownOutside: t[4] ||= (e) => r("pointerDownOutside", e)
			}), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16, [
				"id",
				"as",
				"as-child",
				"present",
				"disable-outside-pointer-events",
				"aria-describedby",
				"aria-labelledby",
				"data-state"
			])]),
			_: 3
		}, 8, ["trapped", "present"]));
	}
}), lp = /* @__PURE__ */ B({
	__name: "DialogContentModal",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Tf(), a = Ld(r), { forwardRef: o, currentElement: s } = $();
		lf(Z(() => n.present ? s.value : void 0));
		let c = Z(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return z(() => n.present, (e, t) => {
			!e && t && i.triggerElement.value?.focus();
		}), (e, t) => (U(), G(cp, X({
			...c.value,
			...I(a)
		}, {
			ref: I(o),
			present: e.present,
			"trap-focus": I(i).open.value,
			"disable-outside-pointer-events": n.disableOutsidePointerEvents,
			onCloseAutoFocus: t[0] ||= (e) => {
				e.defaultPrevented || (e.preventDefault(), I(i).triggerElement.value?.focus());
			},
			onPointerDownOutside: t[1] ||= (e) => {
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
				(t.button === 2 || n) && e.preventDefault();
			},
			onFocusOutside: t[2] ||= (e) => {
				e.preventDefault();
			}
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, [
			"present",
			"trap-focus",
			"disable-outside-pointer-events"
		]));
	}
}), up = /* @__PURE__ */ B({
	__name: "DialogContentNonModal",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = Ld(t);
		$();
		let i = Tf(), a = /* @__PURE__ */ F(!1), o = /* @__PURE__ */ F(!1), s = Z(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return z(() => n.present, (e, t) => {
			!e && t && (a.value || i.triggerElement.value?.focus(), a.value = !1, o.value = !1);
		}), (e, t) => (U(), G(cp, X({
			...s.value,
			...I(r)
		}, {
			present: e.present,
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: t[0] ||= (e) => {
				e.defaultPrevented || (a.value || I(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, o.value = !1;
			},
			onInteractOutside: t[1] ||= (e) => {
				e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (o.value = !0));
				let t = e.target;
				I(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && o.value && e.preventDefault();
			}
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["present"]));
	}
}), dp = /* @__PURE__ */ B({
	__name: "DialogContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Tf(), a = Ld(r), { forwardRef: o } = $();
		return (e, t) => (U(), G(I(bf), {
			present: e.forceMount || I(i).open.value,
			"force-mount": e.forceMount || !I(i).unmountOnHide.value
		}, {
			default: R(({ present: t }) => [I(i).modal.value ? pr((U(), G(lp, X({
				key: 0,
				ref: I(o),
				present: I(i).unmountOnHide.value || t
			}, {
				...n,
				...I(a),
				...e.$attrs
			}), {
				default: R(() => [V(e.$slots, "default")]),
				_: 2
			}, 1040, ["present"])), [[kc, I(i).unmountOnHide.value || t]]) : pr((U(), G(up, X({
				key: 1,
				ref: I(o),
				present: I(i).unmountOnHide.value || t
			}, {
				...n,
				...I(a),
				...e.$attrs
			}), {
				default: R(() => [V(e.$slots, "default")]),
				_: 2
			}, 1040, ["present"])), [[kc, I(i).unmountOnHide.value || t]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), fp = /* @__PURE__ */ B({
	__name: "DialogDescription",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "p"
		}
	},
	setup(e) {
		let t = e;
		$();
		let n = Tf();
		return (e, r) => (U(), G(I(Cf), X(t, { id: I(n).descriptionId }), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), pp = /* @__PURE__ */ B({
	__name: "DialogOverlayImpl",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	setup(e) {
		let t = e, n = Tf(), r = Md(t.present);
		return z(() => t.present, (e) => r.value = e), $(), (e, t) => (U(), G(I(Cf), {
			as: e.as,
			"as-child": e.asChild,
			"data-state": I(n).open.value ? "open" : "closed",
			style: { "pointer-events": "auto" },
			onPointerdown: t[0] ||= Wl(() => {}, [
				"left",
				"self",
				"prevent"
			])
		}, {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-state"
		]));
	}
}), mp = /* @__PURE__ */ B({
	__name: "DialogOverlay",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = Tf(), { forwardRef: n } = $();
		return (e, r) => I(t)?.modal.value ? (U(), G(I(bf), {
			key: 0,
			present: e.forceMount || I(t).open.value,
			"force-mount": e.forceMount || !I(t).unmountOnHide.value
		}, {
			default: R(({ present: r }) => [pr(q(pp, X(e.$attrs, {
				ref: I(n),
				as: e.as,
				"as-child": e.asChild,
				present: I(t).unmountOnHide.value || r
			}), {
				default: R(() => [V(e.$slots, "default")]),
				_: 2
			}, 1040, [
				"as",
				"as-child",
				"present"
			]), [[kc, I(t).unmountOnHide.value || r]])]),
			_: 3
		}, 8, ["present", "force-mount"])) : Y("v-if", !0);
	}
}), hp = /* @__PURE__ */ B({
	__name: "Teleport",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = Td({}), r = Z(() => t.to ?? n.teleportTo?.value ?? "body"), i = md();
		return (e, t) => I(i) || e.forceMount ? (U(), G(Lr, {
			key: 0,
			to: r.value,
			disabled: e.disabled,
			defer: e.defer
		}, [V(e.$slots, "default")], 8, [
			"to",
			"disabled",
			"defer"
		])) : Y("v-if", !0);
	}
}), gp = /* @__PURE__ */ B({
	__name: "DialogPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (U(), G(I(hp), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), _p = /* @__PURE__ */ B({
	__name: "DialogTitle",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "h2"
		}
	},
	setup(e) {
		let t = e, n = Tf();
		return $(), (e, r) => (U(), G(I(Cf), X(t, { id: I(n).titleId }), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), vp = "data-reka-collection-item";
function yp(e = {}) {
	let { key: t = "", isProvider: n = !1 } = e, r = `${t}CollectionProvider`, i;
	n ? (i = {
		collectionRef: /* @__PURE__ */ F(),
		itemMap: /* @__PURE__ */ F(/* @__PURE__ */ new Map())
	}, hr(r, i)) : i = gr(r);
	let a = (e = !1) => {
		let t = i.collectionRef.value;
		if (!t) return [];
		let n = Array.from(t.querySelectorAll(`[${vp}]`)), r = new Map(n.map((e, t) => [e, t])), a = Array.from(i.itemMap.value.values()).sort((e, t) => (r.get(e.ref) ?? -1) - (r.get(t.ref) ?? -1));
		return e ? a : a.filter((e) => e.ref.dataset.disabled !== "");
	}, o = /*#__PURE__*/ B({
		name: "CollectionSlot",
		inheritAttrs: !1,
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = wf();
			return z(a, () => {
				i.collectionRef.value = a.value;
			}), () => Q(xf, {
				ref: r,
				...n
			}, t);
		}
	}), s = /*#__PURE__*/ B({
		name: "CollectionItem",
		inheritAttrs: !1,
		props: { value: { validator: () => !0 } },
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = wf();
			return br((t) => {
				if (a.value) {
					let n = rn(a.value);
					i.itemMap.value.set(n, {
						ref: a.value,
						value: e.value
					}), t(() => i.itemMap.value.delete(n));
				}
			}), () => Q(xf, {
				...n,
				[vp]: "",
				ref: r
			}, t);
		}
	});
	return {
		getItems: a,
		reactiveItems: Z(() => Array.from(i.itemMap.value.values())),
		itemMapSize: Z(() => i.itemMap.value.size),
		CollectionSlot: o,
		CollectionItem: s
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/VisuallyHidden/VisuallyHidden.js
var bp = /* @__PURE__ */ B({
	__name: "VisuallyHidden",
	props: {
		feature: {
			type: String,
			required: !1,
			default: "focusable"
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		return (e, t) => (U(), G(I(Cf), {
			as: e.as,
			"as-child": e.asChild,
			"aria-hidden": e.feature === "focusable" || e.feature === "fully-hidden" ? "true" : void 0,
			"data-hidden": e.feature === "fully-hidden" ? "" : void 0,
			tabindex: e.feature === "fully-hidden" ? "-1" : void 0,
			style: {
				position: "absolute",
				border: 0,
				width: "1px",
				height: "1px",
				padding: 0,
				margin: "-1px",
				overflow: "hidden",
				clip: "rect(0, 0, 0, 0)",
				clipPath: "inset(50%)",
				whiteSpace: "nowrap",
				wordWrap: "normal",
				top: "-1px",
				left: "-1px"
			}
		}, {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-hidden",
			"data-hidden",
			"tabindex"
		]));
	}
}), xp = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "VisuallyHiddenInputBubble",
	props: {
		name: {
			type: String,
			required: !0
		},
		value: {
			type: null,
			required: !0
		},
		checked: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		feature: {
			type: String,
			required: !1,
			default: "fully-hidden"
		}
	},
	setup(e) {
		let t = e, { primitiveElement: n, currentElement: r } = wf();
		return z(Z(() => t.checked ?? t.value), (e, t) => {
			if (!r.value) return;
			let n = r.value, i = window.HTMLInputElement.prototype, a = Object.getOwnPropertyDescriptor(i, "value").set;
			if (a && e !== t) {
				let t = new Event("input", { bubbles: !0 }), r = new Event("change", { bubbles: !0 });
				a.call(n, e), n.dispatchEvent(t), n.dispatchEvent(r);
			}
		}), (e, r) => (U(), G(bp, X({
			ref_key: "primitiveElement",
			ref: n
		}, {
			...t,
			...e.$attrs
		}, { as: "input" }), null, 16));
	}
}), Sp = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "VisuallyHiddenInput",
	props: {
		name: {
			type: String,
			required: !0
		},
		value: {
			type: null,
			required: !0
		},
		checked: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		feature: {
			type: String,
			required: !1,
			default: "fully-hidden"
		}
	},
	setup(e) {
		let t = e, n = Z(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), r = Z(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
			name: t.name,
			value: t.value
		}] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((e, n) => typeof e == "object" ? Object.entries(e).map(([e, r]) => ({
			name: `${t.name}[${n}][${e}]`,
			value: r
		})) : {
			name: `${t.name}[${n}]`,
			value: e
		}) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([e, n]) => ({
			name: `${t.name}[${e}]`,
			value: n
		})) : []);
		return (e, i) => (U(), W(H, null, [Y(" We render single input if it's required "), n.value ? (U(), G(xp, X({ key: e.name }, {
			...t,
			...e.$attrs
		}, {
			name: e.name,
			value: e.value
		}), null, 16, ["name", "value"])) : (U(!0), W(H, { key: 1 }, ia(r.value, (n) => (U(), G(xp, X({ key: n.name }, { ref_for: !0 }, {
			...t,
			...e.$attrs
		}, {
			name: n.name,
			value: n.value
		}), null, 16, ["name", "value"]))), 128))], 2112));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Listbox/utils.js
function Cp(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => wp(e, t, n)) : wp(e, t, n);
}
function wp(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : Nu(e, t);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/RovingFocus/utils.js
var Tp = "rovingFocusGroup.onEntryFocus", Ep = {
	bubbles: !1,
	cancelable: !0
}, Dp = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function Op(e, t) {
	return t === "rtl" ? e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e : e;
}
function kp(e, t, n) {
	let r = Op(e.key, n);
	if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return Dp[r];
}
function Ap(e, t = !1) {
	let n = Lu();
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), Lu() !== n)) return;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Listbox/ListboxRoot.js
var [jp, Mp] = /*#__PURE__*/ Iu("ListboxRoot"), Np = /* @__PURE__ */ B({
	__name: "ListboxRoot",
	props: {
		modelValue: {
			type: null,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		orientation: {
			type: String,
			required: !1,
			default: "vertical"
		},
		dir: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		selectionBehavior: {
			type: String,
			required: !1,
			default: "toggle"
		},
		highlightOnHover: {
			type: Boolean,
			required: !1
		},
		by: {
			type: [String, Function],
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"update:modelValue",
		"highlight",
		"entryFocus",
		"leave"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { multiple: a, highlightOnHover: o, orientation: s, disabled: c, selectionBehavior: l, dir: u } = /* @__PURE__ */ _n(r), { getItems: d } = yp({ isProvider: !0 }), { handleTypeaheadSearch: f } = hf(), { primitiveElement: p, currentElement: m } = wf(), h = ff(), g = Id(u), _ = Hd(m), v = /* @__PURE__ */ F(), y = /* @__PURE__ */ F(!1), b = /* @__PURE__ */ F(!0), x = bd(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (a.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		});
		function S(e) {
			if (y.value = !0, r.multiple) {
				let t = Array.isArray(x.value) ? [...x.value] : [], n = t.findIndex((t) => wp(t, e, r.by));
				r.selectionBehavior === "toggle" ? (n === -1 ? t.push(e) : t.splice(n, 1), x.value = t) : (x.value = [e], v.value = e);
			} else r.selectionBehavior === "toggle" && wp(x.value, e, r.by) ? x.value = void 0 : x.value = e;
			setTimeout(() => {
				y.value = !1;
			}, 1);
		}
		let C = /* @__PURE__ */ F(null), w = /* @__PURE__ */ F(null), T = /* @__PURE__ */ F(!1), E = /* @__PURE__ */ F(!1), D = Vu(), ee = Vu(), O = Vu();
		function k() {
			return d().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
		}
		function A(e, t = !0, n) {
			if (!e) return;
			C.value = e, (n ?? b.value) && C.value.focus(), t && C.value.scrollIntoView({ block: "nearest" });
			let r = d().find((t) => t.ref === e);
			i("highlight", r);
		}
		function te(e) {
			if (T.value) O.trigger(e);
			else {
				let t = d().find((t) => wp(t.value, e, r.by));
				t && (C.value = t.ref, A(t.ref));
			}
		}
		function ne(e) {
			if (C.value && C.value.isConnected) {
				if (e.ctrlKey || e.metaKey || e.altKey) return;
				e.preventDefault(), e.stopPropagation(), E.value || C.value.click();
			}
		}
		function re(e) {
			if (b.value) {
				if (y.value = !0, T.value) ee.trigger(e);
				else {
					let t = e.altKey || e.ctrlKey || e.metaKey;
					if (t && e.key === "a" && a.value) {
						let t = d(), n = t.map((e) => e.value);
						x.value = [...n], e.preventDefault();
						let r = t.at(-1);
						r && A(r.ref);
					} else if (!t) {
						let t = f(e.key, d());
						t && A(t);
					}
				}
				setTimeout(() => {
					y.value = !1;
				}, 1);
			}
		}
		function ie() {
			E.value = !0;
		}
		function j() {
			L(() => {
				E.value = !1;
			});
		}
		function ae() {
			L(() => {
				ce(new KeyboardEvent("keydown", { key: "PageUp" }));
			});
		}
		function oe(e) {
			let t = C.value;
			t?.isConnected && (w.value = t), C.value = null, i("leave", e);
		}
		function se(e) {
			let t = new CustomEvent("listbox.entryFocus", {
				bubbles: !1,
				cancelable: !0
			});
			if (e.currentTarget?.dispatchEvent(t), i("entryFocus", t), !t.defaultPrevented) if (w.value) A(w.value);
			else {
				let e = k()?.[0];
				A(e);
			}
		}
		function ce(e) {
			let t = kp(e, s.value, g.value);
			if (!t) return;
			let n = k();
			if (C.value) {
				if (t === "last") n.reverse();
				else if (t === "prev" || t === "next") {
					t === "prev" && n.reverse();
					let e = n.indexOf(C.value);
					n = n.slice(e + 1);
				}
				le(e, n[0]);
			}
			if (n.length) {
				let e = !C.value && t === "prev" ? n.length - 1 : 0;
				A(n[e]);
			}
			if (T.value) return ee.trigger(e);
		}
		function le(e, t) {
			if (!(T.value || r.selectionBehavior !== "replace" || !a.value || !Array.isArray(x.value)) && !((e.altKey || e.ctrlKey || e.metaKey) && !e.shiftKey) && e.shiftKey) {
				let n = d().filter((e) => e.ref.dataset.disabled !== ""), r = n.find((e) => e.ref === t)?.value;
				if (e.key === h.END ? r = n.at(-1)?.value : e.key === h.HOME && (r = n[0]?.value), !r || !v.value) return;
				let i = Pu(n.map((e) => e.value), v.value, r);
				x.value = i;
			}
		}
		async function ue(e, t = !0) {
			if (Uu) if (await L(), T.value) D.trigger({
				event: e,
				scroll: t
			});
			else {
				let e = k(), n = e.find((e) => e.dataset.state === "checked"), r = t ? void 0 : !1;
				n ? A(n, t, r) : e.length && A(e[0], t, r);
			}
		}
		let de = !1;
		return z(x, () => {
			if (!y.value) {
				let e = de;
				de = !0, L(() => {
					ue(void 0, e);
				});
			}
		}, {
			immediate: !0,
			deep: !0
		}), t({
			highlightedElement: C,
			highlightItem: te,
			highlightFirstItem: ae,
			highlightSelected: ue,
			getItems: d
		}), Mp({
			modelValue: x,
			onValueChange: S,
			multiple: a,
			orientation: s,
			dir: g,
			disabled: c,
			highlightOnHover: o,
			highlightedElement: C,
			isVirtual: T,
			virtualFocusHook: D,
			virtualKeydownHook: ee,
			virtualHighlightHook: O,
			by: r.by,
			firstValue: v,
			selectionBehavior: l,
			focusable: b,
			onLeave: oe,
			onEnter: se,
			changeHighlight: A,
			onKeydownEnter: ne,
			onKeydownNavigation: ce,
			onKeydownTypeAhead: re,
			onCompositionStart: ie,
			onCompositionEnd: j,
			highlightFirstItem: ae
		}), (e, t) => (U(), G(I(Cf), {
			ref_key: "primitiveElement",
			ref: p,
			as: e.as,
			"as-child": e.asChild,
			dir: I(g),
			"data-disabled": I(c) ? "" : void 0,
			onPointerleave: oe,
			onFocusout: t[0] ||= async (e) => {
				let t = e.relatedTarget || e.target;
				await L(), C.value && I(m) && !I(m).contains(t) && oe(e);
			}
		}, {
			default: R(() => [V(e.$slots, "default", { modelValue: I(x) }), I(_) && e.name ? (U(), G(I(Sp), {
				key: 0,
				name: e.name,
				value: I(x),
				disabled: I(c),
				required: e.required
			}, null, 8, [
				"name",
				"value",
				"disabled",
				"required"
			])) : Y("v-if", !0)]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"dir",
			"data-disabled"
		]));
	}
}), Pp = /* @__PURE__ */ B({
	__name: "ListboxContent",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let { CollectionSlot: t } = yp(), n = jp(), r = ad(!1, 10);
		return (e, i) => (U(), G(I(t), null, {
			default: R(() => [q(I(Cf), {
				role: "listbox",
				as: e.as,
				"as-child": e.asChild,
				tabindex: I(n).focusable.value ? I(n).highlightedElement.value ? "-1" : "0" : "-1",
				"aria-orientation": I(n).orientation.value,
				"aria-multiselectable": !!I(n).multiple.value,
				"data-orientation": I(n).orientation.value,
				onMousedown: i[0] ||= Wl((e) => r.value = !0, ["left"]),
				onFocus: i[1] ||= (e) => {
					I(r) || I(n).onEnter(e);
				},
				onKeydown: [
					i[2] ||= Kl((e) => {
						(I(n).orientation.value !== "vertical" || e.key !== "ArrowLeft" && e.key !== "ArrowRight") && (I(n).orientation.value !== "horizontal" || e.key !== "ArrowUp" && e.key !== "ArrowDown") && (e.preventDefault(), I(n).focusable.value && I(n).onKeydownNavigation(e));
					}, [
						"down",
						"up",
						"left",
						"right",
						"home",
						"end"
					]),
					Kl(I(n).onKeydownEnter, ["enter"]),
					I(n).onKeydownTypeAhead
				]
			}, {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 8, [
				"as",
				"as-child",
				"tabindex",
				"aria-orientation",
				"aria-multiselectable",
				"data-orientation",
				"onKeydown"
			])]),
			_: 3
		}));
	}
}), Fp = /* @__PURE__ */ B({
	__name: "ListboxFilter",
	props: {
		modelValue: {
			type: String,
			required: !1
		},
		autoFocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "input"
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = bd(n, "modelValue", t, {
			defaultValue: "",
			passive: n.modelValue === void 0
		}), i = jp(), { primitiveElement: a, currentElement: o } = wf(), s = Z(() => n.disabled || i.disabled.value || !1), c = /* @__PURE__ */ F();
		Sr(() => c.value = i.highlightedElement.value?.id), Vi(() => {
			i.focusable.value = !1, setTimeout(() => {
				n.autoFocus && o.value?.focus();
			}, 1);
		}), Gi(() => {
			i.focusable.value = !0;
		});
		let { isComposing: l, handleCompositionStart: u, handleCompositionEnd: d } = Fd((e) => {
			r.value = e.target.value, i.onCompositionEnd(), i.highlightFirstItem();
		});
		function f() {
			i.onCompositionStart(), u();
		}
		function p(e) {
			l.value || (r.value = e.target.value, i.highlightFirstItem());
		}
		function m(e) {
			l.value || (e.preventDefault(), i.onKeydownNavigation(e));
		}
		function h(e) {
			l.value || i.onKeydownEnter(e);
		}
		return (e, t) => (U(), G(I(Cf), {
			ref_key: "primitiveElement",
			ref: a,
			as: e.as,
			"as-child": e.asChild,
			value: I(r),
			disabled: s.value ? "" : void 0,
			"data-disabled": s.value ? "" : void 0,
			"aria-disabled": s.value ?? void 0,
			"aria-activedescendant": c.value,
			type: "text",
			onKeydown: [Kl(m, [
				"down",
				"up",
				"home",
				"end"
			]), Kl(h, ["enter"])],
			onInput: p,
			onCompositionstart: f,
			onCompositionend: I(d)
		}, {
			default: R(() => [V(e.$slots, "default", { modelValue: I(r) })]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"value",
			"disabled",
			"data-disabled",
			"aria-disabled",
			"aria-activedescendant",
			"onCompositionend"
		]));
	}
}), [Ip, Lp] = /*#__PURE__*/ Iu("ListboxGroup"), Rp = /* @__PURE__ */ B({
	__name: "ListboxGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = df(void 0, "reka-listbox-group");
		return Lp({ id: n }), (e, r) => (U(), G(I(Cf), X({ role: "group" }, t, { "aria-labelledby": I(n) }), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), zp = "listbox.select", [Bp, Vp] = /*#__PURE__*/ Iu("ListboxItem"), Hp = /* @__PURE__ */ B({
	__name: "ListboxItem",
	props: {
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = df(void 0, "reka-listbox-item"), { CollectionItem: a } = yp(), { forwardRef: o, currentElement: s } = $(), c = jp(), l = Z(() => s.value != null && s.value === c.highlightedElement.value), u = Z(() => Cp(c.modelValue.value, n.value, c.by)), d = Z(() => c.disabled.value || n.disabled);
		async function f(e) {
			r("select", e), !e?.defaultPrevented && !d.value && e && (c.onValueChange(n.value), c.changeHighlight(s.value));
		}
		function p(e) {
			Ru(zp, f, {
				originalEvent: e,
				value: n.value
			});
		}
		return Vp({ isSelected: u }), (e, t) => (U(), G(I(a), { value: e.value }, {
			default: R(() => [Ws([
				l.value,
				u.value,
				d.value,
				I(c).focusable.value
			], () => q(I(Cf), X({ id: I(i) }, e.$attrs, {
				ref: I(o),
				role: "option",
				tabindex: I(c).focusable.value ? l.value ? "0" : "-1" : -1,
				"aria-selected": u.value,
				as: e.as,
				"as-child": e.asChild,
				disabled: d.value ? "" : void 0,
				"data-disabled": d.value ? "" : void 0,
				"data-highlighted": l.value ? "" : void 0,
				"data-state": u.value ? "checked" : "unchecked",
				onClick: p,
				onKeydown: Kl(Wl(p, ["prevent"]), ["space"]),
				onPointermove: t[0] ||= () => {
					I(c).highlightedElement.value !== I(s) && I(c).highlightOnHover.value && I(c).changeHighlight(I(s), !1, !1);
				}
			}), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16, [
				"id",
				"tabindex",
				"aria-selected",
				"as",
				"as-child",
				"disabled",
				"data-disabled",
				"data-highlighted",
				"data-state",
				"onKeydown"
			]), t, 1)]),
			_: 3
		}, 8, ["value"]));
	}
}), Up = /* @__PURE__ */ B({
	__name: "ListboxItemIndicator",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e;
		$();
		let n = Bp();
		return (e, r) => I(n).isSelected.value ? (U(), G(I(Cf), X({
			key: 0,
			"aria-hidden": "true"
		}, t), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16)) : Y("v-if", !0);
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/@tanstack/virtual-core/dist/esm/utils.js
function Wp(e, t, n) {
	let r = n.initialDeps ?? [], i, a = !0;
	function o() {
		let o;
		n.key && n.debug?.call(n) && (o = Date.now());
		let s = e();
		if (!(s.length !== r.length || s.some((e, t) => r[t] !== e))) return i;
		r = s;
		let c;
		if (n.key && n.debug?.call(n) && (c = Date.now()), i = t(...s), n.key && n.debug?.call(n)) {
			let e = Math.round((Date.now() - o) * 100) / 100, t = Math.round((Date.now() - c) * 100) / 100, r = t / 16, i = (e, t) => {
				for (e = String(e); e.length < t;) e = " " + e;
				return e;
			};
			console.info(`%c⏱ ${i(t, 5)} /${i(e, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * r, 120))}deg 100% 31%);`, n?.key);
		}
		return n?.onChange && !(a && n.skipInitialOnChange) && n.onChange(i), a = !1, i;
	}
	return o.updateDeps = (e) => {
		r = e;
	}, o;
}
function Gp(e, t) {
	if (e === void 0) throw Error(`Unexpected undefined${t ? `: ${t}` : ""}`);
	return e;
}
var Kp = (e, t) => Math.abs(e - t) < 1.01, qp = (e, t, n) => {
	let r;
	return function(...i) {
		e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, i), n);
	};
}, Jp = (e) => {
	let { offsetWidth: t, offsetHeight: n } = e;
	return {
		width: t,
		height: n
	};
}, Yp = (e) => e, Xp = (e) => {
	let t = Math.max(e.startIndex - e.overscan, 0), n = Math.min(e.endIndex + e.overscan, e.count - 1), r = [];
	for (let e = t; e <= n; e++) r.push(e);
	return r;
}, Zp = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = e.targetWindow;
	if (!r) return;
	let i = (e) => {
		let { width: n, height: r } = e;
		t({
			width: Math.round(n),
			height: Math.round(r)
		});
	};
	if (i(Jp(n)), !r.ResizeObserver) return () => {};
	let a = new r.ResizeObserver((t) => {
		let r = () => {
			let e = t[0];
			if (e?.borderBoxSize) {
				let t = e.borderBoxSize[0];
				if (t) {
					i({
						width: t.inlineSize,
						height: t.blockSize
					});
					return;
				}
			}
			i(Jp(n));
		};
		e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(r) : r();
	});
	return a.observe(n, { box: "border-box" }), () => {
		a.unobserve(n);
	};
}, Qp = { passive: !0 }, $p = typeof window > "u" || "onscrollend" in window, em = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = e.targetWindow;
	if (!r) return;
	let i = 0, a = e.options.useScrollendEvent && $p ? () => void 0 : qp(r, () => {
		t(i, !1);
	}, e.options.isScrollingResetDelay), o = (r) => () => {
		let { horizontal: o, isRtl: s } = e.options;
		i = o ? n.scrollLeft * (s && -1 || 1) : n.scrollTop, a(), t(i, r);
	}, s = o(!0), c = o(!1);
	n.addEventListener("scroll", s, Qp);
	let l = e.options.useScrollendEvent && $p;
	return l && n.addEventListener("scrollend", c, Qp), () => {
		n.removeEventListener("scroll", s), l && n.removeEventListener("scrollend", c);
	};
}, tm = (e, t, n) => {
	if (t?.borderBoxSize) {
		let e = t.borderBoxSize[0];
		if (e) return Math.round(e[n.options.horizontal ? "inlineSize" : "blockSize"]);
	}
	return e[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
}, nm = (e, { adjustments: t = 0, behavior: n }, r) => {
	var i, a;
	let o = e + t;
	(a = (i = r.scrollElement)?.scrollTo) == null || a.call(i, {
		[r.options.horizontal ? "left" : "top"]: o,
		behavior: n
	});
}, rm = class {
	constructor(e) {
		this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this.itemSizeCache = /* @__PURE__ */ new Map(), this.laneAssignments = /* @__PURE__ */ new Map(), this.pendingMeasuredCacheIndexes = [], this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this.elementsCache = /* @__PURE__ */ new Map(), this.now = () => {
			var e;
			return ((e = this.targetWindow?.performance)?.now)?.call(e) ?? Date.now();
		}, this.observer = /* @__PURE__ */ (() => {
			let e = null, t = () => e || (!this.targetWindow || !this.targetWindow.ResizeObserver ? null : e = new this.targetWindow.ResizeObserver((e) => {
				e.forEach((e) => {
					let t = () => {
						let t = e.target, n = this.indexFromElement(t);
						if (!t.isConnected) {
							this.observer.unobserve(t);
							return;
						}
						this.shouldMeasureDuringScroll(n) && this.resizeItem(n, this.options.measureElement(t, e, this));
					};
					this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(t) : t();
				});
			}));
			return {
				disconnect: () => {
					var n;
					(n = t()) == null || n.disconnect(), e = null;
				},
				observe: (e) => t()?.observe(e, { box: "border-box" }),
				unobserve: (e) => t()?.unobserve(e)
			};
		})(), this.range = null, this.setOptions = (e) => {
			Object.entries(e).forEach(([t, n]) => {
				n === void 0 && delete e[t];
			}), this.options = {
				debug: !1,
				initialOffset: 0,
				overscan: 1,
				paddingStart: 0,
				paddingEnd: 0,
				scrollPaddingStart: 0,
				scrollPaddingEnd: 0,
				horizontal: !1,
				getItemKey: Yp,
				rangeExtractor: Xp,
				onChange: () => {},
				measureElement: tm,
				initialRect: {
					width: 0,
					height: 0
				},
				scrollMargin: 0,
				gap: 0,
				indexAttribute: "data-index",
				initialMeasurementsCache: [],
				lanes: 1,
				isScrollingResetDelay: 150,
				enabled: !0,
				isRtl: !1,
				useScrollendEvent: !1,
				useAnimationFrameWithResizeObserver: !1,
				...e
			};
		}, this.notify = (e) => {
			var t, n;
			(n = (t = this.options).onChange) == null || n.call(t, this, e);
		}, this.maybeNotify = Wp(() => (this.calculateRange(), [
			this.isScrolling,
			this.range ? this.range.startIndex : null,
			this.range ? this.range.endIndex : null
		]), (e) => {
			this.notify(e);
		}, {
			key: !1,
			debug: () => this.options.debug,
			initialDeps: [
				this.isScrolling,
				this.range ? this.range.startIndex : null,
				this.range ? this.range.endIndex : null
			]
		}), this.cleanup = () => {
			this.unsubs.filter(Boolean).forEach((e) => e()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, this.scrollElement = null, this.targetWindow = null;
		}, this._didMount = () => () => {
			this.cleanup();
		}, this._willUpdate = () => {
			let e = this.options.enabled ? this.options.getScrollElement() : null;
			if (this.scrollElement !== e) {
				if (this.cleanup(), !e) {
					this.maybeNotify();
					return;
				}
				this.scrollElement = e, this.targetWindow = this.scrollElement && "ownerDocument" in this.scrollElement ? this.scrollElement.ownerDocument.defaultView : this.scrollElement?.window ?? null, this.elementsCache.forEach((e) => {
					this.observer.observe(e);
				}), this.unsubs.push(this.options.observeElementRect(this, (e) => {
					this.scrollRect = e, this.maybeNotify();
				})), this.unsubs.push(this.options.observeElementOffset(this, (e, t) => {
					this.scrollAdjustments = 0, this.scrollDirection = t ? this.getScrollOffset() < e ? "forward" : "backward" : null, this.scrollOffset = e, this.isScrolling = t, this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify();
				})), this._scrollToOffset(this.getScrollOffset(), {
					adjustments: void 0,
					behavior: void 0
				});
			}
		}, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getFurthestMeasurement = (e, t) => {
			let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
			for (let i = t - 1; i >= 0; i--) {
				let t = e[i];
				if (n.has(t.lane)) continue;
				let a = r.get(t.lane);
				if (a == null || t.end > a.end ? r.set(t.lane, t) : t.end < a.end && n.set(t.lane, !0), n.size === this.options.lanes) break;
			}
			return r.size === this.options.lanes ? Array.from(r.values()).sort((e, t) => e.end === t.end ? e.index - t.index : e.end - t.end)[0] : void 0;
		}, this.getMeasurementOptions = Wp(() => [
			this.options.count,
			this.options.paddingStart,
			this.options.scrollMargin,
			this.options.getItemKey,
			this.options.enabled,
			this.options.lanes
		], (e, t, n, r, i, a) => (this.prevLanes !== void 0 && this.prevLanes !== a && (this.lanesChangedFlag = !0), this.prevLanes = a, this.pendingMeasuredCacheIndexes = [], {
			count: e,
			paddingStart: t,
			scrollMargin: n,
			getItemKey: r,
			enabled: i,
			lanes: a
		}), { key: !1 }), this.getMeasurements = Wp(() => [this.getMeasurementOptions(), this.itemSizeCache], ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: r, enabled: i, lanes: a }, o) => {
			if (!i) return this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), [];
			if (this.laneAssignments.size > e) for (let t of this.laneAssignments.keys()) t >= e && this.laneAssignments.delete(t);
			this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMeasuredCacheIndexes = []), this.measurementsCache.length === 0 && !this.lanesSettling && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach((e) => {
				this.itemSizeCache.set(e.key, e.size);
			}));
			let s = this.lanesSettling ? 0 : this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
			this.pendingMeasuredCacheIndexes = [], this.lanesSettling && this.measurementsCache.length === e && (this.lanesSettling = !1);
			let c = this.measurementsCache.slice(0, s), l = Array(a).fill(void 0);
			for (let e = 0; e < s; e++) {
				let t = c[e];
				t && (l[t.lane] = e);
			}
			for (let i = s; i < e; i++) {
				let e = r(i), a = this.laneAssignments.get(i), s, u;
				if (a !== void 0 && this.options.lanes > 1) {
					s = a;
					let e = l[s], r = e === void 0 ? void 0 : c[e];
					u = r ? r.end + this.options.gap : t + n;
				} else {
					let e = this.options.lanes === 1 ? c[i - 1] : this.getFurthestMeasurement(c, i);
					u = e ? e.end + this.options.gap : t + n, s = e ? e.lane : i % this.options.lanes, this.options.lanes > 1 && this.laneAssignments.set(i, s);
				}
				let d = o.get(e), f = typeof d == "number" ? d : this.options.estimateSize(i), p = u + f;
				c[i] = {
					index: i,
					start: u,
					size: f,
					end: p,
					key: e,
					lane: s
				}, l[s] = i;
			}
			return this.measurementsCache = c, c;
		}, {
			key: !1,
			debug: () => this.options.debug
		}), this.calculateRange = Wp(() => [
			this.getMeasurements(),
			this.getSize(),
			this.getScrollOffset(),
			this.options.lanes
		], (e, t, n, r) => this.range = e.length > 0 && t > 0 ? am({
			measurements: e,
			outerSize: t,
			scrollOffset: n,
			lanes: r
		}) : null, {
			key: !1,
			debug: () => this.options.debug
		}), this.getVirtualIndexes = Wp(() => {
			let e = null, t = null, n = this.calculateRange();
			return n && (e = n.startIndex, t = n.endIndex), this.maybeNotify.updateDeps([
				this.isScrolling,
				e,
				t
			]), [
				this.options.rangeExtractor,
				this.options.overscan,
				this.options.count,
				e,
				t
			];
		}, (e, t, n, r, i) => r === null || i === null ? [] : e({
			startIndex: r,
			endIndex: i,
			overscan: t,
			count: n
		}), {
			key: !1,
			debug: () => this.options.debug
		}), this.indexFromElement = (e) => {
			let t = this.options.indexAttribute, n = e.getAttribute(t);
			return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
		}, this.shouldMeasureDuringScroll = (e) => {
			if (!this.scrollState || this.scrollState.behavior !== "smooth") return !0;
			let t = this.scrollState.index ?? this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;
			if (t !== void 0 && this.range) {
				let n = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2)), r = Math.max(0, t - n), i = Math.min(this.options.count - 1, t + n);
				return e >= r && e <= i;
			}
			return !0;
		}, this.measureElement = (e) => {
			if (!e) {
				this.elementsCache.forEach((e, t) => {
					e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
				});
				return;
			}
			let t = this.indexFromElement(e), n = this.options.getItemKey(t), r = this.elementsCache.get(n);
			r !== e && (r && this.observer.unobserve(r), this.observer.observe(e), this.elementsCache.set(n, e)), (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(t) && this.resizeItem(t, this.options.measureElement(e, void 0, this));
		}, this.resizeItem = (e, t) => {
			let n = this.measurementsCache[e];
			if (!n) return;
			let r = t - (this.itemSizeCache.get(n.key) ?? n.size);
			r !== 0 && (this.scrollState?.behavior !== "smooth" && (this.shouldAdjustScrollPositionOnItemSizeChange === void 0 ? n.start < this.getScrollOffset() + this.scrollAdjustments : this.shouldAdjustScrollPositionOnItemSizeChange(n, r, this)) && this._scrollToOffset(this.getScrollOffset(), {
				adjustments: this.scrollAdjustments += r,
				behavior: void 0
			}), this.pendingMeasuredCacheIndexes.push(n.index), this.itemSizeCache = new Map(this.itemSizeCache.set(n.key, t)), this.notify(!1));
		}, this.getVirtualItems = Wp(() => [this.getVirtualIndexes(), this.getMeasurements()], (e, t) => {
			let n = [];
			for (let r = 0, i = e.length; r < i; r++) {
				let i = t[e[r]];
				n.push(i);
			}
			return n;
		}, {
			key: !1,
			debug: () => this.options.debug
		}), this.getVirtualItemForOffset = (e) => {
			let t = this.getMeasurements();
			if (t.length !== 0) return Gp(t[im(0, t.length - 1, (e) => Gp(t[e]).start, e)]);
		}, this.getMaxScrollOffset = () => {
			if (!this.scrollElement) return 0;
			if ("scrollHeight" in this.scrollElement) return this.options.horizontal ? this.scrollElement.scrollWidth - this.scrollElement.clientWidth : this.scrollElement.scrollHeight - this.scrollElement.clientHeight;
			{
				let e = this.scrollElement.document.documentElement;
				return this.options.horizontal ? e.scrollWidth - this.scrollElement.innerWidth : e.scrollHeight - this.scrollElement.innerHeight;
			}
		}, this.getOffsetForAlignment = (e, t, n = 0) => {
			if (!this.scrollElement) return 0;
			let r = this.getSize(), i = this.getScrollOffset();
			t === "auto" && (t = e >= i + r ? "end" : "start"), t === "center" ? e += (n - r) / 2 : t === "end" && (e -= r);
			let a = this.getMaxScrollOffset();
			return Math.max(Math.min(a, e), 0);
		}, this.getOffsetForIndex = (e, t = "auto") => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let n = this.getSize(), r = this.getScrollOffset(), i = this.measurementsCache[e];
			if (!i) return;
			if (t === "auto") if (i.end >= r + n - this.options.scrollPaddingEnd) t = "end";
			else if (i.start <= r + this.options.scrollPaddingStart) t = "start";
			else return [r, t];
			if (t === "end" && e === this.options.count - 1) return [this.getMaxScrollOffset(), t];
			let a = t === "end" ? i.end + this.options.scrollPaddingEnd : i.start - this.options.scrollPaddingStart;
			return [this.getOffsetForAlignment(a, t, i.size), t];
		}, this.scrollToOffset = (e, { align: t = "start", behavior: n = "auto" } = {}) => {
			let r = this.getOffsetForAlignment(e, t), i = this.now();
			this.scrollState = {
				index: null,
				align: t,
				behavior: n,
				startedAt: i,
				lastTargetOffset: r,
				stableFrames: 0
			}, this._scrollToOffset(r, {
				adjustments: void 0,
				behavior: n
			}), this.scheduleScrollReconcile();
		}, this.scrollToIndex = (e, { align: t = "auto", behavior: n = "auto" } = {}) => {
			e = Math.max(0, Math.min(e, this.options.count - 1));
			let r = this.getOffsetForIndex(e, t);
			if (!r) return;
			let [i, a] = r, o = this.now();
			this.scrollState = {
				index: e,
				align: a,
				behavior: n,
				startedAt: o,
				lastTargetOffset: i,
				stableFrames: 0
			}, this._scrollToOffset(i, {
				adjustments: void 0,
				behavior: n
			}), this.scheduleScrollReconcile();
		}, this.scrollBy = (e, { behavior: t = "auto" } = {}) => {
			let n = this.getScrollOffset() + e, r = this.now();
			this.scrollState = {
				index: null,
				align: "start",
				behavior: t,
				startedAt: r,
				lastTargetOffset: n,
				stableFrames: 0
			}, this._scrollToOffset(n, {
				adjustments: void 0,
				behavior: t
			}), this.scheduleScrollReconcile();
		}, this.getTotalSize = () => {
			let e = this.getMeasurements(), t;
			if (e.length === 0) t = this.options.paddingStart;
			else if (this.options.lanes === 1) t = e[e.length - 1]?.end ?? 0;
			else {
				let n = Array(this.options.lanes).fill(null), r = e.length - 1;
				for (; r >= 0 && n.some((e) => e === null);) {
					let t = e[r];
					n[t.lane] === null && (n[t.lane] = t.end), r--;
				}
				t = Math.max(...n.filter((e) => e !== null));
			}
			return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
		}, this._scrollToOffset = (e, { adjustments: t, behavior: n }) => {
			this.options.scrollToFn(e, {
				behavior: n,
				adjustments: t
			}, this);
		}, this.measure = () => {
			this.itemSizeCache = /* @__PURE__ */ new Map(), this.laneAssignments = /* @__PURE__ */ new Map(), this.notify(!1);
		}, this.setOptions(e);
	}
	scheduleScrollReconcile() {
		if (!this.targetWindow) {
			this.scrollState = null;
			return;
		}
		this.rafId ??= this.targetWindow.requestAnimationFrame(() => {
			this.rafId = null, this.reconcileScroll();
		});
	}
	reconcileScroll() {
		if (!this.scrollState || !this.scrollElement) return;
		if (this.now() - this.scrollState.startedAt > 5e3) {
			this.scrollState = null;
			return;
		}
		let e = this.scrollState.index == null ? void 0 : this.getOffsetForIndex(this.scrollState.index, this.scrollState.align), t = e ? e[0] : this.scrollState.lastTargetOffset, n = t !== this.scrollState.lastTargetOffset;
		if (!n && Kp(t, this.getScrollOffset())) {
			if (this.scrollState.stableFrames++, this.scrollState.stableFrames >= 1) {
				this.scrollState = null;
				return;
			}
		} else this.scrollState.stableFrames = 0, n && (this.scrollState.lastTargetOffset = t, this.scrollState.behavior = "auto", this._scrollToOffset(t, {
			adjustments: void 0,
			behavior: "auto"
		}));
		this.scheduleScrollReconcile();
	}
}, im = (e, t, n, r) => {
	for (; e <= t;) {
		let i = (e + t) / 2 | 0, a = n(i);
		if (a < r) e = i + 1;
		else if (a > r) t = i - 1;
		else return i;
	}
	return e > 0 ? e - 1 : 0;
};
function am({ measurements: e, outerSize: t, scrollOffset: n, lanes: r }) {
	let i = e.length - 1, a = (t) => e[t].start;
	if (e.length <= r) return {
		startIndex: 0,
		endIndex: i
	};
	let o = im(0, i, a, n), s = o;
	if (r === 1) for (; s < i && e[s].end < n + t;) s++;
	else if (r > 1) {
		let a = Array(r).fill(0);
		for (; s < i && a.some((e) => e < n + t);) {
			let t = e[s];
			a[t.lane] = t.end, s++;
		}
		let c = Array(r).fill(n + t);
		for (; o >= 0 && c.some((e) => e >= n);) {
			let t = e[o];
			c[t.lane] = t.start, o--;
		}
		o = Math.max(0, o - o % r), s = Math.min(i, s + (r - 1 - s % r));
	}
	return {
		startIndex: o,
		endIndex: s
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/@tanstack/vue-virtual/dist/esm/index.js
function om(e) {
	let t = new rm(I(e)), n = /* @__PURE__ */ cn(t), r = t._didMount();
	return z(() => I(e).getScrollElement(), (e) => {
		e && t._willUpdate();
	}, { immediate: !0 }), z(() => I(e), (e) => {
		t.setOptions({
			...e,
			onChange: (t, r) => {
				var i;
				dn(n), (i = e.onChange) == null || i.call(e, t, r);
			}
		}), t._willUpdate(), dn(n);
	}, { immediate: !0 }), je(r), n;
}
function sm(e) {
	return om(Z(() => ({
		observeElementRect: Zp,
		observeElementOffset: em,
		scrollToFn: nm,
		...I(e)
	})));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Popper/PopperRoot.js
var [cm, lm] = /*#__PURE__*/ Iu("PopperRoot"), um = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "PopperRoot",
	setup(e) {
		let t = /* @__PURE__ */ F();
		return lm({
			anchor: t,
			onAnchorChange: (e) => t.value = e
		}), (e, t) => V(e.$slots, "default");
	}
}), dm = /* @__PURE__ */ B({
	__name: "PopperAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, { forwardRef: n, currentElement: r } = $(), i = cm();
		return xr(() => {
			i.onAnchorChange(t.reference ?? r.value);
		}), (e, t) => (U(), G(I(Cf), {
			ref: I(n),
			as: e.as,
			"as-child": e.asChild
		}, {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
}), fm = {
	key: 0,
	d: "M0 0L6 6L12 0"
}, pm = {
	key: 1,
	d: "M0 0L4.58579 4.58579C5.36683 5.36683 6.63316 5.36684 7.41421 4.58579L12 0"
}, mm = /* @__PURE__ */ B({
	__name: "Arrow",
	props: {
		width: {
			type: Number,
			required: !1,
			default: 10
		},
		height: {
			type: Number,
			required: !1,
			default: 5
		},
		rounded: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "svg"
		}
	},
	setup(e) {
		let t = e;
		return $(), (e, n) => (U(), G(I(Cf), X(t, {
			width: e.width,
			height: e.height,
			viewBox: e.asChild ? void 0 : "0 0 12 6",
			preserveAspectRatio: e.asChild ? void 0 : "none"
		}), {
			default: R(() => [V(e.$slots, "default", {}, () => [e.rounded ? (U(), W("path", pm)) : (U(), W("path", fm))])]),
			_: 3
		}, 16, [
			"width",
			"height",
			"viewBox",
			"preserveAspectRatio"
		]));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Popper/utils.js
function hm(e) {
	return e !== null;
}
function gm(e) {
	return {
		name: "transformOrigin",
		options: e,
		fn(t) {
			let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = _m(n), u = {
				start: e.dir === "rtl" ? "100%" : "0%",
				center: "50%",
				end: e.dir === "rtl" ? "0%" : "100%"
			}[l], d = {
				start: "0%",
				center: "50%",
				end: "100%"
			}[l], f = (i.arrow?.x ?? 0) + o / 2, p = (i.arrow?.y ?? 0) + s / 2, m = "", h = "";
			return c === "bottom" ? (m = a ? u : `${f}px`, h = `${-s}px`) : c === "top" ? (m = a ? u : `${f}px`, h = `${r.floating.height + s}px`) : c === "right" ? (m = `${-s}px`, h = a ? d : `${p}px`) : c === "left" && (m = `${r.floating.width + s}px`, h = a ? d : `${p}px`), { data: {
				x: m,
				y: h
			} };
		}
	};
}
function _m(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
//#endregion
//#region ../../crm/frontend/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var vm = [
	"top",
	"right",
	"bottom",
	"left"
], ym = Math.min, bm = Math.max, xm = Math.round, Sm = Math.floor, Cm = (e) => ({
	x: e,
	y: e
}), wm = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Tm(e, t, n) {
	return bm(e, ym(t, n));
}
function Em(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Dm(e) {
	return e.split("-")[0];
}
function Om(e) {
	return e.split("-")[1];
}
function km(e) {
	return e === "x" ? "y" : "x";
}
function Am(e) {
	return e === "y" ? "height" : "width";
}
function jm(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Mm(e) {
	return km(jm(e));
}
function Nm(e, t, n) {
	n === void 0 && (n = !1);
	let r = Om(e), i = Mm(e), a = Am(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Hm(o)), [o, Hm(o)];
}
function Pm(e) {
	let t = Hm(e);
	return [
		Fm(e),
		t,
		Fm(t)
	];
}
function Fm(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var Im = ["left", "right"], Lm = ["right", "left"], Rm = ["top", "bottom"], zm = ["bottom", "top"];
function Bm(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Lm : Im : t ? Im : Lm;
		case "left":
		case "right": return t ? Rm : zm;
		default: return [];
	}
}
function Vm(e, t, n, r) {
	let i = Om(e), a = Bm(Dm(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Fm)))), a;
}
function Hm(e) {
	let t = Dm(e);
	return wm[t] + e.slice(t.length);
}
function Um(e) {
	return {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...e
	};
}
function Wm(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : Um(e);
}
function Gm(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function Km(e, t, n) {
	let { reference: r, floating: i } = e, a = jm(t), o = Mm(t), s = Am(o), c = Dm(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	switch (Om(t)) {
		case "start":
			p[o] -= f * (n && l ? -1 : 1);
			break;
		case "end": p[o] += f * (n && l ? -1 : 1);
	}
	return p;
}
async function qm(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = Em(t, e), p = Wm(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Gm(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = Gm(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var Jm = 50, Ym = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: qm
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Km(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < Jm && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Km(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Xm = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = Em(e, t) || {};
		if (l == null) return {};
		let d = Wm(u), f = {
			x: n,
			y: r
		}, p = Mm(i), m = Am(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		(!C || !await (o.isElement == null ? void 0 : o.isElement(S))) && (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = ym(d[_], T), D = ym(d[v], T), ee = E, O = C - h[m] - D, k = C / 2 - h[m] / 2 + w, A = Tm(ee, k, O), te = !c.arrow && Om(i) != null && k !== A && a.reference[m] / 2 - (k < ee ? E : D) - h[m] / 2 < 0, ne = te ? k < ee ? k - ee : k - O : 0;
		return {
			[p]: f[p] + ne,
			data: {
				[p]: A,
				centerOffset: k - A - ne,
				...te && { alignmentOffset: ne }
			},
			reset: te
		};
	}
}), Zm = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = Em(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Dm(r), _ = jm(o), v = Dm(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Hm(o)] : Pm(o)), x = p !== "none";
			!d && x && b.push(...Vm(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Nm(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === jm(t) || T.every((e) => jm(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = jm(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
};
function Qm(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function $m(e) {
	return vm.some((t) => e[t] >= 0);
}
var eh = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = Em(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = Qm(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: $m(e)
					} };
				}
				case "escaped": {
					let e = Qm(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: $m(e)
					} };
				}
				default: return {};
			}
		}
	};
}, th = /*#__PURE__*/ new Set(["left", "top"]);
async function nh(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Dm(n), s = Om(n), c = jm(n) === "y", l = th.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = Em(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var rh = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await nh(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, ih = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = Em(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = jm(Dm(i)), p = km(f), m = u[p], h = u[f];
			if (o) {
				let e = p === "y" ? "top" : "left", t = p === "y" ? "bottom" : "right", n = m + d[e], r = m - d[t];
				m = Tm(n, m, r);
			}
			if (s) {
				let e = f === "y" ? "top" : "left", t = f === "y" ? "bottom" : "right", n = h + d[e], r = h - d[t];
				h = Tm(n, h, r);
			}
			let g = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				...g,
				data: {
					x: g.x - n,
					y: g.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, ah = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = Em(e, t), u = {
				x: n,
				y: r
			}, d = jm(i), f = km(d), p = u[f], m = u[d], h = Em(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: 0,
				crossAxis: 0,
				...h
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = th.has(Dm(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, oh = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			var n, r;
			let { placement: i, rects: a, platform: o, elements: s } = t, { apply: c = () => {}, ...l } = Em(e, t), u = await o.detectOverflow(t, l), d = Dm(i), f = Om(i), p = jm(i) === "y", { width: m, height: h } = a.floating, g, _;
			d === "top" || d === "bottom" ? (g = d, _ = f === (await (o.isRTL == null ? void 0 : o.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (_ = d, g = f === "end" ? "top" : "bottom");
			let v = h - u.top - u.bottom, y = m - u.left - u.right, b = ym(h - u[g], v), x = ym(m - u[_], y), S = !t.middlewareData.shift, C = b, w = x;
			if ((n = t.middlewareData.shift) != null && n.enabled.x && (w = y), (r = t.middlewareData.shift) != null && r.enabled.y && (C = v), S && !f) {
				let e = bm(u.left, 0), t = bm(u.right, 0), n = bm(u.top, 0), r = bm(u.bottom, 0);
				p ? w = m - 2 * (e !== 0 || t !== 0 ? e + t : bm(u.left, u.right)) : C = h - 2 * (n !== 0 || r !== 0 ? n + r : bm(u.top, u.bottom));
			}
			await c({
				...t,
				availableWidth: w,
				availableHeight: C
			});
			let T = await o.getDimensions(s.floating);
			return m !== T.width || h !== T.height ? { reset: { rects: !0 } } : {};
		}
	};
};
//#endregion
//#region ../../crm/frontend/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function sh() {
	return typeof window < "u";
}
function ch(e) {
	return dh(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function lh(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function uh(e) {
	return ((dh(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function dh(e) {
	return sh() ? e instanceof Node || e instanceof lh(e).Node : !1;
}
function fh(e) {
	return sh() ? e instanceof Element || e instanceof lh(e).Element : !1;
}
function ph(e) {
	return sh() ? e instanceof HTMLElement || e instanceof lh(e).HTMLElement : !1;
}
function mh(e) {
	return !sh() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof lh(e).ShadowRoot;
}
function hh(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Eh(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function gh(e) {
	return /^(table|td|th)$/.test(ch(e));
}
function _h(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var vh = /transform|translate|scale|rotate|perspective|filter/, yh = /paint|layout|strict|content/, bh = (e) => !!e && e !== "none", xh;
function Sh(e) {
	let t = fh(e) ? Eh(e) : e;
	return bh(t.transform) || bh(t.translate) || bh(t.scale) || bh(t.rotate) || bh(t.perspective) || !wh() && (bh(t.backdropFilter) || bh(t.filter)) || vh.test(t.willChange || "") || yh.test(t.contain || "");
}
function Ch(e) {
	let t = Oh(e);
	for (; ph(t) && !Th(t);) {
		if (Sh(t)) return t;
		if (_h(t)) return null;
		t = Oh(t);
	}
	return null;
}
function wh() {
	return xh ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), xh;
}
function Th(e) {
	return /^(html|body|#document)$/.test(ch(e));
}
function Eh(e) {
	return lh(e).getComputedStyle(e);
}
function Dh(e) {
	return fh(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Oh(e) {
	if (ch(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || mh(e) && e.host || uh(e);
	return mh(t) ? t.host : t;
}
function kh(e) {
	let t = Oh(e);
	return Th(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : ph(t) && hh(t) ? t : kh(t);
}
function Ah(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = kh(e), i = r === e.ownerDocument?.body, a = lh(r);
	if (i) {
		let e = jh(a);
		return t.concat(a, a.visualViewport || [], hh(r) ? r : [], e && n ? Ah(e) : []);
	}
	return t.concat(r, Ah(r, [], n));
}
function jh(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
//#endregion
//#region ../../crm/frontend/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function Mh(e) {
	let t = Eh(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = ph(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = xm(n) !== a || xm(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Nh(e) {
	return fh(e) ? e : e.contextElement;
}
function Ph(e) {
	let t = Nh(e);
	if (!ph(t)) return Cm(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = Mh(t), o = (a ? xm(n.width) : n.width) / r, s = (a ? xm(n.height) : n.height) / i;
	return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
		x: o,
		y: s
	};
}
var Fh = /*#__PURE__*/ Cm(0);
function Ih(e) {
	let t = lh(e);
	return !wh() || !t.visualViewport ? Fh : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function Lh(e, t, n) {
	return t === void 0 && (t = !1), !n || t && n !== lh(e) ? !1 : t;
}
function Rh(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Nh(e), o = Cm(1);
	t && (r ? fh(r) && (o = Ph(r)) : o = Ph(e));
	let s = Lh(a, n, r) ? Ih(a) : Cm(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a) {
		let e = lh(a), t = r && fh(r) ? lh(r) : r, n = e, i = jh(n);
		for (; i && r && t !== n;) {
			let e = Ph(i), t = i.getBoundingClientRect(), r = Eh(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = lh(i), i = jh(n);
		}
	}
	return Gm({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function zh(e, t) {
	let n = Dh(e).scrollLeft;
	return t ? t.left + n : Rh(uh(e)).left + n;
}
function Bh(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - zh(e, n),
		y: n.top + t.scrollTop
	};
}
function Vh(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = uh(r), s = t ? _h(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = Cm(1), u = Cm(0), d = ph(r);
	if ((d || !d && !a) && ((ch(r) !== "body" || hh(o)) && (c = Dh(r)), d)) {
		let e = Rh(r);
		l = Ph(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Bh(o, c) : Cm(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Hh(e) {
	return Array.from(e.getClientRects());
}
function Uh(e) {
	let t = uh(e), n = Dh(e), r = e.ownerDocument.body, i = bm(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), a = bm(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight), o = -n.scrollLeft + zh(e), s = -n.scrollTop;
	return Eh(r).direction === "rtl" && (o += bm(t.clientWidth, r.clientWidth) - i), {
		width: i,
		height: a,
		x: o,
		y: s
	};
}
var Wh = 25;
function Gh(e, t) {
	let n = lh(e), r = uh(e), i = n.visualViewport, a = r.clientWidth, o = r.clientHeight, s = 0, c = 0;
	if (i) {
		a = i.width, o = i.height;
		let e = wh();
		(!e || e && t === "fixed") && (s = i.offsetLeft, c = i.offsetTop);
	}
	let l = zh(r);
	if (l <= 0) {
		let e = r.ownerDocument, t = e.body, n = getComputedStyle(t), i = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, o = Math.abs(r.clientWidth - t.clientWidth - i);
		o <= Wh && (a -= o);
	} else l <= Wh && (a += l);
	return {
		width: a,
		height: o,
		x: s,
		y: c
	};
}
function Kh(e, t) {
	let n = Rh(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = ph(e) ? Ph(e) : Cm(1);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function qh(e, t, n) {
	let r;
	if (t === "viewport") r = Gh(e, n);
	else if (t === "document") r = Uh(uh(e));
	else if (fh(t)) r = Kh(t, n);
	else {
		let n = Ih(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Gm(r);
}
function Jh(e, t) {
	let n = Oh(e);
	return n === t || !fh(n) || Th(n) ? !1 : Eh(n).position === "fixed" || Jh(n, t);
}
function Yh(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Ah(e, [], !1).filter((e) => fh(e) && ch(e) !== "body"), i = null, a = Eh(e).position === "fixed", o = a ? Oh(e) : e;
	for (; fh(o) && !Th(o);) {
		let t = Eh(o), n = Sh(o);
		!n && t.position === "fixed" && (i = null), (a ? !n && !i : !n && t.position === "static" && i && (i.position === "absolute" || i.position === "fixed") || hh(o) && !n && Jh(e, o)) ? r = r.filter((e) => e !== o) : i = t, o = Oh(o);
	}
	return t.set(e, r), r;
}
function Xh(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? _h(t) ? [] : Yh(t, this._c) : [].concat(n), r], o = qh(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = qh(t, a[e], i);
		s = bm(n.top, s), c = ym(n.right, c), l = ym(n.bottom, l), u = bm(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Zh(e) {
	let { width: t, height: n } = Mh(e);
	return {
		width: t,
		height: n
	};
}
function Qh(e, t, n) {
	let r = ph(t), i = uh(t), a = n === "fixed", o = Rh(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = Cm(0);
	function l() {
		c.x = zh(i);
	}
	if (r || !r && !a) if ((ch(t) !== "body" || hh(i)) && (s = Dh(t)), r) {
		let e = Rh(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	} else i && l();
	a && !r && i && l();
	let u = i && !r && !a ? Bh(i, s) : Cm(0);
	return {
		x: o.left + s.scrollLeft - c.x - u.x,
		y: o.top + s.scrollTop - c.y - u.y,
		width: o.width,
		height: o.height
	};
}
function $h(e) {
	return Eh(e).position === "static";
}
function eg(e, t) {
	if (!ph(e) || Eh(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return uh(e) === n && (n = n.ownerDocument.body), n;
}
function tg(e, t) {
	let n = lh(e);
	if (_h(e)) return n;
	if (!ph(e)) {
		let t = Oh(e);
		for (; t && !Th(t);) {
			if (fh(t) && !$h(t)) return t;
			t = Oh(t);
		}
		return n;
	}
	let r = eg(e, t);
	for (; r && gh(r) && $h(r);) r = eg(r, t);
	return r && Th(r) && $h(r) && !Sh(r) ? n : r || Ch(e) || n;
}
var ng = async function(e) {
	let t = this.getOffsetParent || tg, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: Qh(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function rg(e) {
	return Eh(e).direction === "rtl";
}
var ig = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Vh,
	getDocumentElement: uh,
	getClippingRect: Xh,
	getOffsetParent: tg,
	getElementRects: ng,
	getClientRects: Hh,
	getDimensions: Zh,
	getScale: Ph,
	isElement: fh,
	isRTL: rg
};
function ag(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function og(e, t) {
	let n = null, r, i = uh(e);
	function a() {
		var e;
		clearTimeout(r), (e = n) == null || e.disconnect(), n = null;
	}
	function o(s, c) {
		s === void 0 && (s = !1), c === void 0 && (c = 1), a();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (s || t(), !f || !p) return;
		let m = Sm(d), h = Sm(i.clientWidth - (u + f)), g = Sm(i.clientHeight - (d + p)), _ = Sm(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: bm(0, ym(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (n !== c) {
				if (!y) return o();
				n ? o(!1, n) : r = setTimeout(() => {
					o(!1, 1e-7);
				}, 1e3);
			}
			n === 1 && !ag(l, e.getBoundingClientRect()) && o(), y = !1;
		}
		try {
			n = new IntersectionObserver(b, {
				...v,
				root: i.ownerDocument
			});
		} catch {
			n = new IntersectionObserver(b, v);
		}
		n.observe(e);
	}
	return o(!0), a;
}
function sg(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = Nh(e), u = i || a ? [...l ? Ah(l) : [], ...t ? Ah(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n, { passive: !0 }), a && e.addEventListener("resize", n);
	});
	let d = l && s ? og(l, n) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Rh(e) : null;
	c && g();
	function g() {
		let t = Rh(e);
		h && !ag(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var cg = rh, lg = ih, ug = Zm, dg = oh, fg = eh, pg = Xm, mg = ah, hg = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = {
		platform: ig,
		...n
	}, a = {
		...i.platform,
		_c: r
	};
	return Ym(e, t, {
		...i,
		platform: a
	});
};
//#endregion
//#region ../../crm/frontend/node_modules/@floating-ui/vue/dist/floating-ui.vue.mjs
function gg(e) {
	return typeof e == "object" && !!e && "$el" in e;
}
function _g(e) {
	if (gg(e)) {
		let t = e.$el;
		return dh(t) && ch(t) === "#comment" ? null : t;
	}
	return e;
}
function vg(e) {
	return typeof e == "function" ? e() : I(e);
}
function yg(e) {
	return {
		name: "arrow",
		options: e,
		fn(t) {
			let n = _g(vg(e.element));
			return n == null ? {} : pg({
				element: n,
				padding: e.padding
			}).fn(t);
		}
	};
}
function bg(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function xg(e, t) {
	let n = bg(e);
	return Math.round(t * n) / n;
}
function Sg(e, t, n) {
	n === void 0 && (n = {});
	let r = n.whileElementsMounted, i = Z(() => vg(n.open) ?? !0), a = Z(() => vg(n.middleware)), o = Z(() => vg(n.placement) ?? "bottom"), s = Z(() => vg(n.strategy) ?? "absolute"), c = Z(() => vg(n.transform) ?? !0), l = Z(() => _g(e.value)), u = Z(() => _g(t.value)), d = /* @__PURE__ */ F(0), f = /* @__PURE__ */ F(0), p = /* @__PURE__ */ F(s.value), m = /* @__PURE__ */ F(o.value), h = /* @__PURE__ */ cn({}), g = /* @__PURE__ */ F(!1), _ = Z(() => {
		let e = {
			position: p.value,
			left: "0",
			top: "0"
		};
		if (!u.value) return e;
		let t = xg(u.value, d.value), n = xg(u.value, f.value);
		return c.value ? {
			...e,
			transform: "translate(" + t + "px, " + n + "px)",
			...bg(u.value) >= 1.5 && { willChange: "transform" }
		} : {
			position: p.value,
			left: t + "px",
			top: n + "px"
		};
	}), v;
	function y() {
		if (l.value == null || u.value == null) return;
		let e = i.value;
		hg(l.value, u.value, {
			middleware: a.value,
			placement: o.value,
			strategy: s.value
		}).then((t) => {
			d.value = t.x, f.value = t.y, p.value = t.strategy, m.value = t.placement, h.value = t.middlewareData, g.value = e !== !1;
		});
	}
	function b() {
		typeof v == "function" && (v(), v = void 0);
	}
	function x() {
		if (b(), r === void 0) {
			y();
			return;
		}
		if (l.value != null && u.value != null) {
			v = r(l.value, u.value, y);
			return;
		}
	}
	function S() {
		i.value || (g.value = !1);
	}
	return z([
		a,
		o,
		s,
		i
	], y, { flush: "sync" }), z([l, u], x, { flush: "sync" }), z(i, S, { flush: "sync" }), Ae() && je(b), {
		x: /* @__PURE__ */ Xt(d),
		y: /* @__PURE__ */ Xt(f),
		strategy: /* @__PURE__ */ Xt(p),
		placement: /* @__PURE__ */ Xt(m),
		middlewareData: /* @__PURE__ */ Xt(h),
		isPositioned: /* @__PURE__ */ Xt(g),
		floatingStyles: _,
		update: y
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Popper/PopperContent.js
var Cg = ["dir"], wg = {
	side: "bottom",
	sideOffset: 0,
	sideFlip: !0,
	align: "center",
	alignOffset: 0,
	alignFlip: !0,
	arrowPadding: 0,
	hideShiftedArrow: !0,
	avoidCollisions: !0,
	collisionBoundary: () => [],
	collisionPadding: 0,
	sticky: "partial",
	hideWhenDetached: !1,
	positionStrategy: "fixed",
	updatePositionStrategy: "optimized",
	prioritizePosition: !1
}, [Tg, Eg] = /*#__PURE__*/ Iu("PopperContent"), Dg = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "PopperContent",
	props: /* @__PURE__ */ wa({
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	}, { ...wg }),
	emits: ["placed"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = cm(), { forwardRef: a, currentElement: o } = $(), s = Id(Z(() => n.dir)), c = /* @__PURE__ */ F(), l = /* @__PURE__ */ F(), { width: u, height: d } = pf(l), f = Z(() => n.side + (n.align === "center" ? "" : `-${n.align}`)), p = Z(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			...n.collisionPadding
		}), m = Z(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), h = Z(() => ({
			padding: p.value,
			boundary: m.value.filter(hm),
			altBoundary: m.value.length > 0
		})), g = Z(() => ({
			mainAxis: n.sideFlip,
			crossAxis: n.alignFlip
		})), _ = Z(() => [
			cg({
				mainAxis: n.sideOffset + d.value,
				alignmentAxis: n.alignOffset
			}),
			n.prioritizePosition && n.avoidCollisions && ug({
				...h.value,
				...g.value
			}),
			n.avoidCollisions && lg({
				mainAxis: !0,
				crossAxis: !!n.prioritizePosition,
				limiter: n.sticky === "partial" ? mg() : void 0,
				...h.value
			}),
			!n.prioritizePosition && n.avoidCollisions && ug({
				...h.value,
				...g.value
			}),
			dg({
				...h.value,
				apply: ({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
					let { width: i, height: a } = t.reference, o = e.floating.style;
					o.setProperty("--reka-popper-available-width", `${n}px`), o.setProperty("--reka-popper-available-height", `${r}px`), o.setProperty("--reka-popper-anchor-width", `${i}px`), o.setProperty("--reka-popper-anchor-height", `${a}px`);
				}
			}),
			l.value && yg({
				element: l.value,
				padding: n.arrowPadding
			}),
			gm({
				arrowWidth: u.value,
				arrowHeight: d.value,
				dir: s.value
			}),
			n.hideWhenDetached && fg({
				strategy: "referenceHidden",
				...h.value
			})
		]), { floatingStyles: v, placement: y, isPositioned: b, middlewareData: x, update: S } = Sg(Z(() => n.reference ?? i.anchor.value), c, {
			strategy: n.positionStrategy,
			placement: f,
			whileElementsMounted: (...e) => sg(...e, {
				layoutShift: !n.disableUpdateOnLayoutShift,
				animationFrame: n.updatePositionStrategy === "always"
			}),
			middleware: _
		}), C = Z(() => _m(y.value)[0]), w = Z(() => _m(y.value)[1]);
		xr(() => {
			b.value && r("placed");
		});
		let T = Z(() => {
			let e = x.value.arrow?.centerOffset !== 0;
			return n.hideShiftedArrow && e;
		}), E = /* @__PURE__ */ F("");
		return br(() => {
			o.value && (E.value = window.getComputedStyle(o.value).zIndex);
		}), Eg({
			placedSide: C,
			onArrowChange: (e) => l.value = e,
			arrowX: Z(() => x.value.arrow?.x ?? 0),
			arrowY: Z(() => x.value.arrow?.y ?? 0),
			shouldHideArrow: T
		}), (e, t) => (U(), W("div", {
			ref_key: "floatingRef",
			ref: c,
			"data-reka-popper-content-wrapper": "",
			dir: I(s),
			style: fe({
				...I(v),
				transform: I(b) ? I(v).transform : "translate(0, -200%)",
				minWidth: "max-content",
				zIndex: E.value,
				"--reka-popper-transform-origin": [I(x).transformOrigin?.x, I(x).transformOrigin?.y].join(" "),
				...I(x).hide?.referenceHidden && {
					visibility: "hidden",
					pointerEvents: "none"
				}
			})
		}, [n.memoDependencies ? Ws([
			n.asChild,
			n.as,
			C.value,
			w.value,
			I(b),
			...Object.values(e.$attrs),
			...n.memoDependencies
		], () => (U(), G(I(Cf), X({
			key: 0,
			ref: I(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": C.value,
			"data-align": w.value,
			style: { animation: I(b) ? void 0 : "none" }
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"style"
		])), t, 0) : (U(), G(I(Cf), X({
			key: 1,
			ref: I(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": C.value,
			"data-align": w.value,
			dir: I(s),
			style: { animation: I(b) ? void 0 : "none" }
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"dir",
			"style"
		]))], 12, Cg));
	}
}), Og = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, kg = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "PopperArrow",
	props: {
		width: {
			type: Number,
			required: !1
		},
		height: {
			type: Number,
			required: !1
		},
		rounded: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "svg"
		}
	},
	setup(e) {
		let { forwardRef: t } = $(), n = Tg(), r = Z(() => Og[n.placedSide.value]);
		return (e, i) => (U(), W("span", {
			ref: (e) => {
				I(n).onArrowChange(e ?? void 0);
			},
			style: fe({
				position: "absolute",
				left: I(n).arrowX?.value ? `${I(n).arrowX?.value}px` : void 0,
				top: I(n).arrowY?.value ? `${I(n).arrowY?.value}px` : void 0,
				[r.value]: 0,
				transformOrigin: {
					top: "",
					right: "0 0",
					bottom: "center 0",
					left: "100% 0"
				}[I(n).placedSide.value],
				transform: {
					top: "translateY(100%)",
					right: "translateY(50%) rotate(90deg) translateX(-50%)",
					bottom: "rotate(180deg)",
					left: "translateY(50%) rotate(-90deg) translateX(50%)"
				}[I(n).placedSide.value],
				visibility: I(n).shouldHideArrow.value ? "hidden" : void 0
			})
		}, [q(mm, X(e.$attrs, {
			ref: I(t),
			style: { display: "block" },
			as: e.as,
			"as-child": e.asChild,
			rounded: e.rounded,
			width: e.width,
			height: e.height
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as",
			"as-child",
			"rounded",
			"width",
			"height"
		])], 4));
	}
}), [Ag, jg] = /*#__PURE__*/ Iu("ComboboxRoot"), Mg = /* @__PURE__ */ B({
	__name: "ComboboxRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		resetSearchTermOnBlur: {
			type: Boolean,
			required: !1,
			default: !0
		},
		resetSearchTermOnSelect: {
			type: Boolean,
			required: !1,
			default: !0
		},
		openOnFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		openOnClick: {
			type: Boolean,
			required: !1,
			default: !1
		},
		ignoreFilter: {
			type: Boolean,
			required: !1
		},
		resetModelValueOnClear: {
			type: Boolean,
			required: !1,
			default: !1
		},
		modelValue: {
			type: null,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		highlightOnHover: {
			type: Boolean,
			required: !1,
			default: !0
		},
		by: {
			type: [String, Function],
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"update:modelValue",
		"highlight",
		"update:open"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { primitiveElement: a, currentElement: o } = wf(), { multiple: s, disabled: c, ignoreFilter: l, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: f, dir: p, resetModelValueOnClear: m, highlightOnHover: h } = /* @__PURE__ */ _n(r), g = Id(p), _ = bd(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (s.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		}), v = bd(r, "open", i, {
			defaultValue: r.defaultOpen,
			passive: r.open === void 0
		});
		async function y(e) {
			v.value = e, O.value = "", e ? (await L(), a.value?.highlightSelected(), x.value = !0, C.value?.focus()) : (x.value = !1, setTimeout(() => {
				!e && r.resetSearchTermOnBlur && b.trigger();
			}, 1));
		}
		let b = Vu(), x = /* @__PURE__ */ F(!1), S = /* @__PURE__ */ F(!1), C = /* @__PURE__ */ F(), w = /* @__PURE__ */ F(), T = Z(() => a.value?.highlightedElement ?? void 0), E = /* @__PURE__ */ F(/* @__PURE__ */ new Map()), D = /* @__PURE__ */ F(/* @__PURE__ */ new Map()), { contains: ee } = Rd({ sensitivity: "base" }), O = /* @__PURE__ */ F(""), k = Z((e) => {
			if (!O.value || r.ignoreFilter || S.value) return {
				count: E.value.size,
				items: e?.items ?? /* @__PURE__ */ new Map(),
				groups: e?.groups ?? new Set(D.value.keys())
			};
			let t = 0, n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
			for (let [e, r] of E.value) {
				let i = ee(r, O.value);
				n.set(e, +!!i), i && t++;
			}
			for (let [e, t] of D.value) for (let r of t) if (n.get(r) > 0) {
				i.add(e);
				break;
			}
			return {
				count: t,
				items: n,
				groups: i
			};
		}), A = Cs();
		return Vi(() => {
			A?.exposed && (A.exposed.highlightItem = a.value?.highlightItem, A.exposed.highlightFirstItem = a.value?.highlightFirstItem, A.exposed.highlightSelected = a.value?.highlightSelected);
		}), t({
			filtered: k,
			highlightedElement: T,
			highlightItem: a.value?.highlightItem,
			highlightFirstItem: a.value?.highlightFirstItem,
			highlightSelected: a.value?.highlightSelected
		}), jg({
			modelValue: _,
			multiple: s,
			disabled: c,
			open: v,
			onOpenChange: y,
			contentId: "",
			isUserInputted: x,
			isVirtual: S,
			inputElement: C,
			highlightedElement: T,
			onInputElementChange: (e) => C.value = e,
			triggerElement: w,
			onTriggerElementChange: (e) => w.value = e,
			parentElement: o,
			resetSearchTermOnSelect: u,
			onResetSearchTerm: b.on,
			allItems: E,
			allGroups: D,
			filterSearch: O,
			filterState: k,
			ignoreFilter: l,
			openOnFocus: d,
			openOnClick: f,
			resetModelValueOnClear: m
		}), (e, t) => (U(), G(I(um), null, {
			default: R(() => [q(I(Np), X({
				ref_key: "primitiveElement",
				ref: a
			}, e.$attrs, {
				modelValue: I(_),
				"onUpdate:modelValue": t[0] ||= (e) => /* @__PURE__ */ sn(_) ? _.value = e : null,
				style: { pointerEvents: I(v) ? "auto" : void 0 },
				as: e.as,
				"as-child": e.asChild,
				dir: I(g),
				multiple: I(s),
				name: e.name,
				required: e.required,
				disabled: I(c),
				"highlight-on-hover": I(h),
				by: r.by,
				onHighlight: t[1] ||= (e) => i("highlight", e)
			}), {
				default: R(() => [V(e.$slots, "default", {
					open: I(v),
					modelValue: I(_)
				})]),
				_: 3
			}, 16, [
				"modelValue",
				"style",
				"as",
				"as-child",
				"dir",
				"multiple",
				"name",
				"required",
				"disabled",
				"highlight-on-hover",
				"by"
			])]),
			_: 3
		}));
	}
}), Ng = /* @__PURE__ */ B({
	__name: "ComboboxAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let { forwardRef: t } = $();
		return (e, n) => (U(), G(I(dm), {
			"as-child": "",
			reference: e.reference
		}, {
			default: R(() => [q(I(Cf), X({
				ref: I(t),
				"as-child": e.asChild,
				as: e.as
			}, e.$attrs), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16, ["as-child", "as"])]),
			_: 3
		}, 8, ["reference"]));
	}
}), [Pg, Fg] = /*#__PURE__*/ Iu("ComboboxContent"), Ig = /* @__PURE__ */ B({
	__name: "ComboboxContentImpl",
	props: {
		position: {
			type: String,
			required: !1,
			default: "inline"
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		hideWhenEmpty: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { position: i } = /* @__PURE__ */ _n(n), a = Ag(), o = Z(() => a.ignoreFilter.value ? a.allItems.value.size === 0 : a.filterState.value.count === 0), { forwardRef: s, currentElement: c } = $();
		Md(n.bodyLock), Bd(), lf(a.parentElement);
		let l = Ud(Z(() => n.position === "popper" ? n : {}).value), u = {
			boxSizing: "border-box",
			"--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
			"--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
			"--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
		};
		Fg({ position: i });
		let d = /* @__PURE__ */ F(!1);
		Vi(() => {
			a.inputElement.value && (d.value = c.value.contains(a.inputElement.value), d.value && a.inputElement.value.focus());
		}), Gi(() => {
			let e = Lu();
			d.value && (!e || e === document.body) && a.triggerElement.value?.focus();
		});
		function f(e) {
			if (a.parentElement.value?.contains(e)) return !0;
			let t = (e instanceof Element ? e.closest("label") : null)?.control;
			return !!t && !!a.parentElement.value?.contains(t);
		}
		return (e, t) => (U(), G(I(Pp), { "as-child": "" }, {
			default: R(() => [q(I(Yf), {
				"as-child": "",
				onMountAutoFocus: t[5] ||= Wl(() => {}, ["prevent"]),
				onUnmountAutoFocus: t[6] ||= Wl(() => {}, ["prevent"])
			}, {
				default: R(() => [q(I(Ff), {
					"as-child": "",
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onDismiss: t[0] ||= (e) => I(a).onOpenChange(!1),
					onFocusOutside: t[1] ||= (e) => {
						f(e.target) && e.preventDefault(), r("focusOutside", e);
					},
					onInteractOutside: t[2] ||= (e) => r("interactOutside", e),
					onEscapeKeyDown: t[3] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: t[4] ||= (e) => {
						f(e.target) && e.preventDefault(), r("pointerDownOutside", e);
					}
				}, {
					default: R(() => [(U(), G(ea(I(i) === "popper" ? I(Dg) : I(Cf)), X({
						...e.$attrs,
						...I(l)
					}, {
						id: I(a).contentId,
						ref: I(s),
						"memo-dependencies": I(i) === "popper" ? [I(a).filterSearch.value, I(a).filterState.value] : void 0,
						"data-state": I(a).open.value ? "open" : "closed",
						"data-empty": o.value ? "" : void 0,
						style: {
							display: n.hideWhenEmpty && o.value ? "none" : "flex",
							flexDirection: "column",
							outline: "none",
							...I(i) === "popper" ? u : {}
						}
					}), {
						default: R(() => [V(e.$slots, "default")]),
						_: 3
					}, 16, [
						"id",
						"memo-dependencies",
						"data-state",
						"data-empty",
						"style"
					]))]),
					_: 3
				}, 8, ["disable-outside-pointer-events"])]),
				_: 3
			})]),
			_: 3
		}));
	}
}), Lg = /* @__PURE__ */ B({
	__name: "ComboboxContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		position: {
			type: String,
			required: !1
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		hideWhenEmpty: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(e, { emit: t }) {
		let n = Wd(e, t), { forwardRef: r } = $(), i = Ag();
		return i.contentId ||= df(void 0, "reka-combobox-content"), (e, t) => (U(), G(I(bf), { present: e.forceMount || I(i).open.value }, {
			default: R(() => [q(Ig, X({
				...I(n),
				...e.$attrs
			}, { ref: I(r) }), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"]));
	}
}), [Rg, zg] = /*#__PURE__*/ Iu("ComboboxGroup"), Bg = /* @__PURE__ */ B({
	__name: "ComboboxGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = df(void 0, "reka-combobox-group"), r = Ag(), i = Z(() => r.ignoreFilter.value ? !0 : !r.filterSearch.value || r.filterState.value.groups.has(n)), a = zg({
			id: n,
			labelId: ""
		});
		return Vi(() => {
			r.allGroups.value.has(n) || r.allGroups.value.set(n, /* @__PURE__ */ new Set());
		}), Gi(() => {
			r.allGroups.value.delete(n);
		}), (e, r) => (U(), G(I(Rp), X({
			id: I(n),
			"aria-labelledby": I(a).labelId
		}, t, { hidden: !i.value || void 0 }), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, [
			"id",
			"aria-labelledby",
			"hidden"
		]));
	}
}), Vg = /* @__PURE__ */ B({
	__name: "ComboboxInput",
	props: {
		displayValue: {
			type: Function,
			required: !1
		},
		modelValue: {
			type: String,
			required: !1
		},
		autoFocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "input"
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Ag(), a = jp(), { primitiveElement: o, currentElement: s } = wf(), c = bd(n, "modelValue", r, { passive: n.modelValue === void 0 });
		Vi(() => {
			s.value && i.onInputElementChange(s.value);
		});
		let { isComposing: l, handleCompositionStart: u, handleCompositionEnd: d } = Fd((e) => {
			let t = e.target;
			t && p(t.value);
		});
		function f(e) {
			l.value || (e.preventDefault(), i.open.value || i.onOpenChange(!0));
		}
		function p(e) {
			i.open.value ? i.filterSearch.value = e : (i.onOpenChange(!0), L(() => {
				e && (i.filterSearch.value = e, a.highlightFirstItem());
			}));
		}
		function m(e) {
			l.value || p(e.target.value);
		}
		function h() {
			i.openOnFocus.value && !i.open.value && i.onOpenChange(!0);
		}
		function g(e) {
			if (!i.open.value) return;
			let t = e.relatedTarget;
			if (!t) return;
			let n = i.parentElement.value?.contains(t), r = document.getElementById(i.contentId)?.contains(t);
			!n && !r && requestAnimationFrame(() => {
				if (!i.open.value) return;
				let e = document.activeElement;
				!i.parentElement.value?.contains(e) && !document.getElementById(i.contentId)?.contains(e) && i.onOpenChange(!1);
			});
		}
		function _() {
			i.openOnClick.value && !i.open.value && i.onOpenChange(!0);
		}
		function v() {
			let e = i.modelValue.value;
			n.displayValue ? c.value = n.displayValue(e) : !i.multiple.value && e && !Array.isArray(e) ? typeof e == "object" ? c.value = "" : c.value = e.toString() : c.value = "", L(() => {
				c.value = c.value;
			});
		}
		return i.onResetSearchTerm(() => {
			v();
		}), z(i.modelValue, async () => {
			!i.isUserInputted.value && i.resetSearchTermOnSelect.value && v();
		}, {
			immediate: !0,
			deep: !0
		}), z(i.filterState, (e, t) => {
			!i.isVirtual.value && t.count === 0 && a.highlightFirstItem();
		}), (e, t) => (U(), G(I(Fp), {
			ref_key: "primitiveElement",
			ref: o,
			modelValue: I(c),
			"onUpdate:modelValue": t[0] ||= (e) => /* @__PURE__ */ sn(c) ? c.value = e : null,
			as: e.as,
			"as-child": e.asChild,
			"auto-focus": e.autoFocus,
			disabled: e.disabled,
			"aria-expanded": I(i).open.value,
			"aria-controls": I(i).contentId,
			"aria-autocomplete": "list",
			role: "combobox",
			autocomplete: "off",
			onClick: _,
			onInput: m,
			onKeydown: Kl(f, ["down", "up"]),
			onFocus: h,
			onBlur: g,
			onCompositionstart: I(u),
			onCompositionend: I(d)
		}, {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 8, [
			"modelValue",
			"as",
			"as-child",
			"auto-focus",
			"disabled",
			"aria-expanded",
			"aria-controls",
			"onCompositionstart",
			"onCompositionend"
		]));
	}
}), Hg = /* @__PURE__ */ B({
	__name: "ComboboxItem",
	props: {
		textValue: {
			type: String,
			required: !1
		},
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = df(void 0, "reka-combobox-item"), a = Ag(), o = Rg(null), { primitiveElement: s, currentElement: c } = wf();
		if (n.value === "") throw Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
		let l = Z(() => {
			if (a.isVirtual.value || a.ignoreFilter.value || !a.filterSearch.value) return !0;
			{
				let e = a.filterState.value.items.get(i);
				return e === void 0 || e > 0;
			}
		});
		return Vi(() => {
			a.allItems.value.set(i, n.textValue || c.value.textContent || c.value.innerText);
			let e = o?.id;
			e && (a.allGroups.value.has(e) ? a.allGroups.value.get(e)?.add(i) : a.allGroups.value.set(e, /* @__PURE__ */ new Set([i])));
		}), Gi(() => {
			a.allItems.value.delete(i);
		}), (e, t) => l.value ? Ws([
			l.value,
			I(a).filterSearch.value,
			I(a).disabled.value,
			e.disabled,
			n.value,
			n.as,
			n.asChild,
			...Object.values(e.$attrs)
		], () => (U(), G(I(Hp), X({ key: 0 }, n, {
			id: I(i),
			ref_key: "primitiveElement",
			ref: s,
			disabled: I(a).disabled.value || e.disabled,
			onSelect: t[0] ||= (t) => {
				r("select", t), !t.defaultPrevented && (!I(a).multiple.value && !e.disabled && !I(a).disabled.value ? (t.preventDefault(), I(a).onOpenChange(!1), I(a).modelValue.value = n.value) : I(a).multiple.value && I(a).inputElement.value?.focus());
			}
		}), {
			default: R(() => [V(e.$slots, "default", {}, () => [ps(P(e.value), 1)])]),
			_: 3
		}, 16, ["id", "disabled"])), t, 1) : Y("v-if", !0);
	}
}), Ug = /* @__PURE__ */ B({
	__name: "ComboboxItemIndicator",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (U(), G(I(Up), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Wg = /* @__PURE__ */ B({
	__name: "ComboboxLabel",
	props: {
		for: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e;
		$();
		let n = Rg({
			id: "",
			labelId: ""
		});
		return n.labelId ||= df(void 0, "reka-combobox-group-label"), (e, r) => (U(), G(I(Cf), X(t, { id: I(n).labelId }), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), Gg = /* @__PURE__ */ B({
	__name: "ComboboxPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (U(), G(I(hp), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Kg = /* @__PURE__ */ B({
	__name: "ComboboxTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, { forwardRef: n, currentElement: r } = $(), i = Ag(), a = Z(() => t.disabled || i.disabled.value || !1);
		return Vi(() => {
			r.value && i.onTriggerElementChange(r.value);
		}), (e, r) => (U(), G(I(Cf), X(t, {
			ref: I(n),
			type: e.as === "button" ? "button" : void 0,
			tabindex: "-1",
			"aria-label": "Show popup",
			"aria-haspopup": "listbox",
			"aria-expanded": I(i).open.value,
			"aria-controls": I(i).contentId,
			"data-state": I(i).open.value ? "open" : "closed",
			disabled: a.value,
			"data-disabled": a.value ? "" : void 0,
			"aria-disabled": a.value ?? void 0,
			onClick: r[0] ||= (e) => I(i).onOpenChange(!I(i).open.value)
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, [
			"type",
			"aria-expanded",
			"aria-controls",
			"data-state",
			"disabled",
			"data-disabled",
			"aria-disabled"
		]));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useNonce.js
function qg(e) {
	let t = Td({ nonce: /* @__PURE__ */ F() });
	return Z(() => e?.value || t.nonce?.value);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Combobox/ComboboxViewport.js
var Jg = /* @__PURE__ */ B({
	__name: "ComboboxViewport",
	props: {
		nonce: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, { forwardRef: n } = $(), { nonce: r } = /* @__PURE__ */ _n(t), i = qg(r), a = Ag();
		return (e, r) => (U(), W(H, null, [q(I(Cf), X({
			...e.$attrs,
			...t
		}, {
			ref: I(n),
			"data-reka-combobox-viewport": "",
			role: "presentation",
			style: {
				position: "relative",
				flex: I(a).isVirtual.value ? void 0 : 1,
				overflow: "auto"
			}
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["style"]), q(I(Cf), {
			as: "style",
			nonce: I(i)
		}, {
			default: R(() => r[0] ||= [ps(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ")]),
			_: 1,
			__: [0]
		}, 8, ["nonce"])], 64));
	}
}), [Yg, Xg] = /*#__PURE__*/ Iu("RovingFocusGroup"), Zg = /* @__PURE__ */ B({
	__name: "RovingFocusGroup",
	props: {
		orientation: {
			type: String,
			required: !1,
			default: void 0
		},
		dir: {
			type: String,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		currentTabStopId: {
			type: [String, null],
			required: !1
		},
		defaultCurrentTabStopId: {
			type: String,
			required: !1
		},
		preventScrollOnEntryFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["entryFocus", "update:currentTabStopId"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { loop: a, orientation: o, dir: s } = /* @__PURE__ */ _n(r), c = Id(s), l = bd(r, "currentTabStopId", i, {
			defaultValue: r.defaultCurrentTabStopId,
			passive: r.currentTabStopId === void 0
		}), u = /* @__PURE__ */ F(!1), d = /* @__PURE__ */ F(!1), f = /* @__PURE__ */ F(0), { getItems: p, CollectionSlot: m } = yp({ isProvider: !0 });
		function h(e) {
			let t = !d.value;
			if (e.currentTarget && e.target === e.currentTarget && t && !u.value) {
				let t = new CustomEvent(Tp, Ep);
				if (e.currentTarget.dispatchEvent(t), i("entryFocus", t), !t.defaultPrevented) {
					let e = p().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
					Ap([
						e.find((e) => e.getAttribute("data-active") === ""),
						e.find((e) => e.getAttribute("data-highlighted") === ""),
						e.find((e) => e.id === l.value),
						...e
					].filter(Boolean), r.preventScrollOnEntryFocus);
				}
			}
			d.value = !1;
		}
		function g() {
			setTimeout(() => {
				d.value = !1;
			}, 1);
		}
		return t({ getItems: p }), Xg({
			loop: a,
			dir: c,
			orientation: o,
			currentTabStopId: l,
			onItemFocus: (e) => {
				l.value = e;
			},
			onItemShiftTab: () => {
				u.value = !0;
			},
			onFocusableItemAdd: () => {
				f.value++;
			},
			onFocusableItemRemove: () => {
				f.value--;
			}
		}), (e, t) => (U(), G(I(m), null, {
			default: R(() => [q(I(Cf), {
				tabindex: u.value || f.value === 0 ? -1 : 0,
				"data-orientation": I(o),
				as: e.as,
				"as-child": e.asChild,
				dir: I(c),
				style: { outline: "none" },
				onMousedown: t[0] ||= (e) => d.value = !0,
				onMouseup: g,
				onFocus: h,
				onBlur: t[1] ||= (e) => u.value = !1
			}, {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 8, [
				"tabindex",
				"data-orientation",
				"as",
				"as-child",
				"dir"
			])]),
			_: 3
		}));
	}
}), Qg = /* @__PURE__ */ B({
	__name: "MenuAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (U(), G(I(dm), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useIsUsingKeyboard.js
function $g() {
	let e = /* @__PURE__ */ F(!1);
	return Vi(() => {
		pd("keydown", () => {
			e.value = !0;
		}, {
			capture: !0,
			passive: !0
		}), pd(["pointerdown", "pointermove"], () => {
			e.value = !1;
		}, {
			capture: !0,
			passive: !0
		});
	}), e;
}
var e_ = td($g), [t_, n_] = /*#__PURE__*/ Iu(["MenuRoot", "MenuSub"], "MenuContext"), [r_, i_] = /*#__PURE__*/ Iu("MenuRoot"), a_ = /* @__PURE__ */ B({
	__name: "MenuRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: !1
		},
		dir: {
			type: String,
			required: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, { modal: i, dir: a } = /* @__PURE__ */ _n(n), o = Id(a), s = bd(n, "open", r), c = /* @__PURE__ */ F(), l = e_();
		return n_({
			open: s,
			onOpenChange: (e) => {
				s.value = e;
			},
			content: c,
			onContentChange: (e) => {
				c.value = e;
			}
		}), i_({
			onClose: () => {
				s.value = !1;
			},
			isUsingKeyboardRef: l,
			dir: o,
			modal: i
		}), (e, t) => (U(), G(I(um), null, {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}));
	}
}), [o_, s_] = /*#__PURE__*/ Iu("MenuContent"), c_ = /* @__PURE__ */ B({
	__name: "MenuContentImpl",
	props: /* @__PURE__ */ wa({
		loop: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		disableOutsideScroll: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	}, { ...wg }),
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus",
		"dismiss"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = t_(), a = r_(), { trapFocus: o, disableOutsidePointerEvents: s, loop: c } = /* @__PURE__ */ _n(n);
		Bd(), Md(s.value);
		let l = /* @__PURE__ */ F(""), u = /* @__PURE__ */ F(0), d = /* @__PURE__ */ F(0), f = /* @__PURE__ */ F(null), p = /* @__PURE__ */ F("right"), m = /* @__PURE__ */ F(0), h = /* @__PURE__ */ F(null), g = /* @__PURE__ */ F(), { forwardRef: _, currentElement: v } = $(), { handleTypeaheadSearch: y } = hf(), b = /* @__PURE__ */ F();
		function x(e) {
			let t = Cd(e, b.value || Lu(), v.value, {
				loop: c.value,
				arrowKeyOptions: "vertical",
				dir: a?.dir.value,
				focus: !1,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			t && (b.value = t, t.scrollIntoView({ block: "nearest" }));
		}
		function S() {
			b.value && b.value.click();
		}
		let C = /* @__PURE__ */ F(), w = /* @__PURE__ */ F();
		z(b, (e) => {
			if (w.value && (e === void 0 || e !== w.value.trigger.value)) {
				if (e === void 0) return;
				w.value.onOpenChange(!1), w.value = void 0;
			}
		}), z(v, (e) => {
			i.onContentChange(e);
		}), Gi(() => {
			window.clearTimeout(u.value);
		});
		function T(e) {
			return p.value === f.value?.side && op(e, f.value?.area);
		}
		async function E(e) {
			r("openAutoFocus", e), !e.defaultPrevented && (e.preventDefault(), v.value?.focus({ preventScroll: !0 }));
		}
		function D(e) {
			if (e.defaultPrevented) return;
			let t = e.target, n = t.closest("[data-reka-menu-content]") === e.currentTarget, r = ["input", "textarea"].includes(t.tagName.toLowerCase()), i = e.ctrlKey || e.altKey || e.metaKey, o = e.key.length === 1, s = Cd(e, Lu(), v.value, {
				loop: c.value,
				arrowKeyOptions: "vertical",
				dir: a?.dir.value,
				focus: !0,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			if (s) return s?.focus();
			if (e.code === "Space") return;
			let l = g.value?.getItems() ?? [];
			if (n && (e.key === "Tab" && a.modal.value && e.preventDefault(), !i && o && !r && y(e.key, l)), e.target !== v.value || !ep.includes(e.key)) return;
			e.preventDefault();
			let u = [...l.map((e) => e.ref)];
			$f.includes(e.key) && u.reverse(), ip(u);
		}
		function ee(e) {
			e?.currentTarget?.contains?.(e.target) || (window.clearTimeout(u.value), l.value = "");
		}
		function O(e) {
			if (!sp(e)) return;
			let t = e.target, n = m.value !== e.clientX;
			if ((e?.currentTarget)?.contains(t) && n) {
				let t = e.clientX > m.value ? "right" : "left";
				p.value = t, m.value = e.clientX;
			}
		}
		function k(e) {
			sp(e) && C.value && C.value.focus();
		}
		return s_({
			onItemEnter: (e) => !!T(e),
			onItemLeave: (e) => T(e) ? !0 : (["INPUT", "TEXTAREA"].includes(Lu()?.tagName || "") || v.value?.focus(), h.value = null, !1),
			onTriggerLeave: (e) => !!T(e),
			searchRef: l,
			highlightedElement: b,
			onKeydownNavigation: x,
			onKeydownEnter: S,
			filterElement: C,
			onFilterElementChange: (e) => {
				C.value = e;
			},
			activeSubmenuContext: w,
			pointerGraceTimerRef: d,
			onPointerGraceIntentChange: (e) => {
				f.value = e;
			}
		}), (e, t) => (U(), G(I(Yf), {
			"as-child": "",
			trapped: I(o),
			onMountAutoFocus: E,
			onUnmountAutoFocus: t[7] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: R(() => [q(I(Ff), {
				"as-child": "",
				"disable-outside-pointer-events": I(s),
				onEscapeKeyDown: t[2] ||= (e) => r("escapeKeyDown", e),
				onPointerDownOutside: t[3] ||= (e) => r("pointerDownOutside", e),
				onFocusOutside: t[4] ||= (e) => r("focusOutside", e),
				onInteractOutside: t[5] ||= (e) => r("interactOutside", e),
				onDismiss: t[6] ||= (e) => r("dismiss")
			}, {
				default: R(() => [q(I(Zg), {
					ref_key: "rovingFocusGroupRef",
					ref: g,
					"current-tab-stop-id": h.value,
					"onUpdate:currentTabStopId": t[0] ||= (e) => h.value = e,
					"as-child": "",
					orientation: "vertical",
					dir: I(a).dir.value,
					loop: I(c),
					onEntryFocus: t[1] ||= (e) => {
						r("entryFocus", e), I(a).isUsingKeyboardRef.value || e.preventDefault();
					}
				}, {
					default: R(() => [q(I(Dg), {
						ref: I(_),
						role: "menu",
						as: e.as,
						"as-child": e.asChild,
						"aria-orientation": "vertical",
						"data-reka-menu-content": "",
						"data-state": I(rp)(I(i).open.value),
						dir: I(a).dir.value,
						side: e.side,
						"side-offset": e.sideOffset,
						align: e.align,
						"align-offset": e.alignOffset,
						"avoid-collisions": e.avoidCollisions,
						"collision-boundary": e.collisionBoundary,
						"collision-padding": e.collisionPadding,
						"arrow-padding": e.arrowPadding,
						"prioritize-position": e.prioritizePosition,
						"position-strategy": e.positionStrategy,
						"update-position-strategy": e.updatePositionStrategy,
						sticky: e.sticky,
						"hide-when-detached": e.hideWhenDetached,
						reference: e.reference,
						onKeydown: D,
						onBlur: ee,
						onPointermove: O,
						onPointerenter: k
					}, {
						default: R(() => [V(e.$slots, "default")]),
						_: 3
					}, 8, [
						"as",
						"as-child",
						"data-state",
						"dir",
						"side",
						"side-offset",
						"align",
						"align-offset",
						"avoid-collisions",
						"collision-boundary",
						"collision-padding",
						"arrow-padding",
						"prioritize-position",
						"position-strategy",
						"update-position-strategy",
						"sticky",
						"hide-when-detached",
						"reference"
					])]),
					_: 3
				}, 8, [
					"current-tab-stop-id",
					"dir",
					"loop"
				])]),
				_: 3
			}, 8, ["disable-outside-pointer-events"])]),
			_: 3
		}, 8, ["trapped"]));
	}
}), l_ = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "MenuItemImpl",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = o_(), { forwardRef: r, currentElement: i } = $(), { CollectionItem: a } = yp(), o = /* @__PURE__ */ F(!1), s = Z(() => o.value || i.value != null && n.highlightedElement.value === i.value);
		async function c(e) {
			if (!(e.defaultPrevented || !sp(e))) {
				if (t.disabled) n.onItemLeave(e);
				else if (!n.onItemEnter(e)) {
					let t = e.currentTarget;
					n.highlightedElement.value = t, ["INPUT", "TEXTAREA"].includes(Lu()?.tagName || "") || t.focus({ preventScroll: !0 });
				}
			}
		}
		async function l(e) {
			await L(), !e.defaultPrevented && sp(e) && n.highlightedElement.value === i.value && !n.onItemLeave(e) && n.highlightedElement.value === i.value && (n.highlightedElement.value = void 0);
		}
		return (e, t) => (U(), G(I(a), { value: { textValue: e.textValue } }, {
			default: R(() => [q(I(Cf), X({
				ref: I(r),
				role: "menuitem",
				tabindex: "-1"
			}, e.$attrs, {
				as: e.as,
				"as-child": e.asChild,
				"aria-disabled": e.disabled || void 0,
				"data-disabled": e.disabled ? "" : void 0,
				"data-highlighted": s.value ? "" : void 0,
				onPointermove: c,
				onPointerleave: l,
				onFocus: t[0] ||= async (t) => {
					await L(), !(t.defaultPrevented || e.disabled) && (o.value = !0, I(n).highlightedElement.value = t.currentTarget);
				},
				onBlur: t[1] ||= async (e) => {
					await L(), !e.defaultPrevented && (o.value = !1);
				}
			}), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16, [
				"as",
				"as-child",
				"aria-disabled",
				"data-disabled",
				"data-highlighted"
			])]),
			_: 3
		}, 8, ["value"]));
	}
}), u_ = /* @__PURE__ */ B({
	__name: "MenuItem",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, { forwardRef: i, currentElement: a } = $(), o = r_(), s = o_(), c = /* @__PURE__ */ F(!1);
		async function l() {
			let e = a.value;
			if (!n.disabled && e) {
				let e = new CustomEvent(Xf, {
					bubbles: !0,
					cancelable: !0
				});
				r("select", e), await L(), e.defaultPrevented ? c.value = !1 : o.onClose();
			}
		}
		return (e, t) => (U(), G(l_, X(n, {
			ref: I(i),
			onClick: l,
			onPointerdown: t[0] ||= () => {
				c.value = !0;
			},
			onPointerup: t[1] ||= async (e) => {
				await L(), !e.defaultPrevented && (c.value || e.currentTarget?.click());
			},
			onKeydown: t[2] ||= async (t) => {
				let n = I(s).searchRef.value !== "";
				e.disabled || n && t.key === " " || I(Zf).includes(t.key) && (t.currentTarget?.click(), t.preventDefault());
			}
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), d_ = /* @__PURE__ */ B({
	__name: "MenuRootContentModal",
	props: {
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Wd(n, r), a = t_(), { forwardRef: o, currentElement: s } = $();
		return lf(s), (e, t) => (U(), G(c_, X(I(i), {
			ref: I(o),
			"trap-focus": I(a).open.value,
			"disable-outside-pointer-events": I(a).open.value,
			"disable-outside-scroll": !0,
			onDismiss: t[0] ||= (e) => I(a).onOpenChange(!1),
			onFocusOutside: t[1] ||= Wl((e) => r("focusOutside", e), ["prevent"])
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus", "disable-outside-pointer-events"]));
	}
}), f_ = /* @__PURE__ */ B({
	__name: "MenuRootContentNonModal",
	props: {
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = Wd(e, t), r = t_();
		return (e, t) => (U(), G(c_, X(I(n), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			"disable-outside-scroll": !1,
			onDismiss: t[0] ||= (e) => I(r).onOpenChange(!1)
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), p_ = /* @__PURE__ */ B({
	__name: "MenuContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = Wd(e, t), r = t_(), i = r_();
		return (e, t) => (U(), G(I(bf), { present: e.forceMount || I(r).open.value }, {
			default: R(() => [I(i).modal.value ? (U(), G(d_, N(X({ key: 0 }, {
				...e.$attrs,
				...I(n)
			})), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16)) : (U(), G(f_, N(X({ key: 1 }, {
				...e.$attrs,
				...I(n)
			})), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), [m_, h_] = /*#__PURE__*/ Iu("MenuGroup"), g_ = /* @__PURE__ */ B({
	__name: "MenuLabel",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e, n = m_({ id: "" });
		return (e, r) => (U(), G(I(Cf), X(t, { id: I(n).id || void 0 }), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), v_ = /* @__PURE__ */ B({
	__name: "MenuPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (U(), G(I(hp), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [y_, b_] = /*#__PURE__*/ Iu("MenuSub"), x_ = /* @__PURE__ */ B({
	__name: "MenuSub",
	props: { open: {
		type: Boolean,
		required: !1,
		default: void 0
	} },
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = bd(n, "open", t, {
			defaultValue: !1,
			passive: n.open === void 0
		}), i = t_(), a = /* @__PURE__ */ F(), o = /* @__PURE__ */ F();
		return br((e) => {
			i?.open.value === !1 && (r.value = !1), e(() => r.value = !1);
		}), n_({
			open: r,
			onOpenChange: (e) => {
				r.value = e;
			},
			content: o,
			onContentChange: (e) => {
				o.value = e;
			}
		}), b_({
			triggerId: "",
			contentId: "",
			trigger: a,
			onTriggerChange: (e) => {
				a.value = e;
			}
		}), (e, t) => (U(), G(I(um), null, {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}));
	}
}), S_ = /* @__PURE__ */ B({
	__name: "MenuSubContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1,
			default: !0
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = Wd(e, t), r = t_(), i = r_(), a = y_(), o = o_(), { forwardRef: s, currentElement: c } = $();
		return a.contentId ||= df(void 0, "reka-menu-sub-content"), (e, t) => (U(), G(I(bf), { present: e.forceMount || I(r).open.value }, {
			default: R(() => [q(c_, X(I(n), {
				id: I(a).contentId,
				ref: I(s),
				"aria-labelledby": I(a).triggerId,
				align: "start",
				side: I(i).dir.value === "rtl" ? "left" : "right",
				"disable-outside-pointer-events": !1,
				"disable-outside-scroll": !1,
				"trap-focus": !1,
				onOpenAutoFocus: t[0] ||= Wl((e) => {
					I(i).isUsingKeyboardRef.value && I(c)?.focus();
				}, ["prevent"]),
				onCloseAutoFocus: t[1] ||= Wl(() => {}, ["prevent"]),
				onFocusOutside: t[2] ||= (e) => {
					if (e.defaultPrevented) return;
					let t = I(o).filterElement.value?.contains(e.target);
					e.target !== I(a).trigger.value && !t && I(r).onOpenChange(!1);
				},
				onEscapeKeyDown: t[3] ||= (e) => {
					I(i).onClose(), e.preventDefault();
				},
				onKeydown: t[4] ||= (e) => {
					let t = e.currentTarget?.contains(e.target), n = I(np)[I(i).dir.value].includes(e.key);
					t && n && (I(r).onOpenChange(!1), I(o).filterElement.value ? (I(o).filterElement.value.focus(), I(o).highlightedElement.value = I(a).trigger.value, I(a).trigger.value?.scrollIntoView({ block: "nearest" })) : I(a).trigger.value?.focus(), e.preventDefault());
				}
			}), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16, [
				"id",
				"aria-labelledby",
				"side"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), C_ = /* @__PURE__ */ B({
	__name: "MenuSubTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = t_(), r = r_(), i = y_(), a = o_();
		z(n.open, (e) => {
			e ? a.activeSubmenuContext.value = {
				onOpenChange: n.onOpenChange,
				trigger: i.trigger
			} : a.activeSubmenuContext.value?.trigger.value === i.trigger.value && (a.activeSubmenuContext.value = void 0);
		});
		let o = /* @__PURE__ */ F(null);
		i.triggerId ||= df(void 0, "reka-menu-sub-trigger");
		function s() {
			o.value && window.clearTimeout(o.value), o.value = null;
		}
		Gi(() => {
			s();
		});
		function c(e) {
			sp(e) && (a.onItemEnter(e) || !t.disabled && !n.open.value && !o.value && (a.onPointerGraceIntentChange(null), o.value = window.setTimeout(() => {
				n.onOpenChange(!0), s();
			}, 100)));
		}
		async function l(e) {
			if (!sp(e)) return;
			s();
			let t = n.content.value?.getBoundingClientRect();
			if (t?.width) {
				let r = n.content.value?.dataset.side, i = r === "right", o = i ? -5 : 5, s = t[i ? "left" : "right"], c = t[i ? "right" : "left"];
				a.onPointerGraceIntentChange({
					area: [
						{
							x: e.clientX + o,
							y: e.clientY
						},
						{
							x: s,
							y: t.top
						},
						{
							x: c,
							y: t.top
						},
						{
							x: c,
							y: t.bottom
						},
						{
							x: s,
							y: t.bottom
						}
					],
					side: r
				}), window.clearTimeout(a.pointerGraceTimerRef.value), a.pointerGraceTimerRef.value = window.setTimeout(() => a.onPointerGraceIntentChange(null), 300);
			} else {
				if (a.onTriggerLeave(e)) return;
				a.onPointerGraceIntentChange(null);
			}
		}
		async function u(e) {
			let i = a.searchRef.value !== "";
			t.disabled || i && e.key === " " || tp[r.dir.value].includes(e.key) && (n.onOpenChange(!0), await L(), n.content.value?.focus(), e.preventDefault());
		}
		return (e, r) => (U(), G(Qg, { "as-child": "" }, {
			default: R(() => [q(l_, X(t, {
				id: I(i).triggerId,
				ref: (e) => {
					e && I(i)?.onTriggerChange(e?.$el);
				},
				"aria-haspopup": "menu",
				"aria-expanded": I(n).open.value,
				"aria-controls": I(i).contentId,
				"data-state": I(rp)(I(n).open.value),
				onClick: r[0] ||= async (e) => {
					t.disabled || e.defaultPrevented || (e.currentTarget?.focus(), I(n).open.value || I(n).onOpenChange(!0));
				},
				onPointermove: c,
				onPointerleave: l,
				onKeydown: u
			}), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16, [
				"id",
				"aria-expanded",
				"aria-controls",
				"data-state"
			])]),
			_: 3
		}));
	}
}), [w_, T_] = /*#__PURE__*/ Iu("PopoverRoot"), E_ = /* @__PURE__ */ B({
	__name: "PopoverRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, { modal: i } = /* @__PURE__ */ _n(n), a = bd(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		});
		return T_({
			contentId: "",
			triggerId: "",
			modal: i,
			open: a,
			onOpenChange: (e) => {
				a.value = e;
			},
			onOpenToggle: () => {
				a.value = !a.value;
			},
			triggerElement: /* @__PURE__ */ F(),
			hasCustomAnchor: /* @__PURE__ */ F(!1)
		}), (e, t) => (U(), G(I(um), null, {
			default: R(() => [V(e.$slots, "default", {
				open: I(a),
				close: () => a.value = !1
			})]),
			_: 3
		}));
	}
}), D_ = /* @__PURE__ */ B({
	__name: "PopoverAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		$();
		let n = w_();
		return Bi(() => {
			n.hasCustomAnchor.value = !0;
		}), Gi(() => {
			n.hasCustomAnchor.value = !1;
		}), (e, n) => (U(), G(I(dm), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), O_ = /* @__PURE__ */ B({
	__name: "PopoverArrow",
	props: {
		width: {
			type: Number,
			required: !1,
			default: 10
		},
		height: {
			type: Number,
			required: !1,
			default: 5
		},
		rounded: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "svg"
		}
	},
	setup(e) {
		let t = e;
		return $(), (e, n) => (U(), G(I(kg), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), k_ = /* @__PURE__ */ B({
	__name: "PopoverContentImpl",
	props: {
		trapFocus: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Ud(id(n, "trapFocus", "disableOutsidePointerEvents")), { forwardRef: a } = $(), o = w_();
		return Bd(), (e, t) => (U(), G(I(Yf), {
			"as-child": "",
			loop: "",
			trapped: e.trapFocus,
			onMountAutoFocus: t[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: t[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: R(() => [q(I(Ff), {
				"as-child": "",
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				onPointerDownOutside: t[0] ||= (e) => r("pointerDownOutside", e),
				onInteractOutside: t[1] ||= (e) => r("interactOutside", e),
				onEscapeKeyDown: t[2] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: t[3] ||= (e) => r("focusOutside", e),
				onDismiss: t[4] ||= (e) => I(o).onOpenChange(!1)
			}, {
				default: R(() => [q(I(Dg), X(I(i), {
					id: I(o).contentId,
					ref: I(a),
					"data-state": I(o).open.value ? "open" : "closed",
					"aria-labelledby": I(o).triggerId,
					style: {
						"--reka-popover-content-transform-origin": "var(--reka-popper-transform-origin)",
						"--reka-popover-content-available-width": "var(--reka-popper-available-width)",
						"--reka-popover-content-available-height": "var(--reka-popper-available-height)",
						"--reka-popover-trigger-width": "var(--reka-popper-anchor-width)",
						"--reka-popover-trigger-height": "var(--reka-popper-anchor-height)"
					},
					role: "dialog"
				}), {
					default: R(() => [V(e.$slots, "default")]),
					_: 3
				}, 16, [
					"id",
					"data-state",
					"aria-labelledby"
				])]),
				_: 3
			}, 8, ["disable-outside-pointer-events"])]),
			_: 3
		}, 8, ["trapped"]));
	}
}), A_ = /* @__PURE__ */ B({
	__name: "PopoverContentModal",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = w_(), a = /* @__PURE__ */ F(!1);
		Md(!0);
		let o = Wd(n, r), { forwardRef: s, currentElement: c } = $();
		return lf(c), (e, t) => (U(), G(k_, X(I(o), {
			ref: I(s),
			"trap-focus": I(i).open.value,
			"disable-outside-pointer-events": "",
			onCloseAutoFocus: t[0] ||= Wl((e) => {
				r("closeAutoFocus", e), a.value || I(i).triggerElement.value?.focus();
			}, ["prevent"]),
			onPointerDownOutside: t[1] ||= (e) => {
				r("pointerDownOutside", e);
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, i = t.button === 2 || n;
				a.value = i;
			},
			onFocusOutside: t[2] ||= Wl(() => {}, ["prevent"])
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus"]));
	}
}), j_ = /* @__PURE__ */ B({
	__name: "PopoverContentNonModal",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = w_(), a = /* @__PURE__ */ F(!1), o = /* @__PURE__ */ F(!1), s = Wd(n, r);
		return (e, t) => (U(), G(k_, X(I(s), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: t[0] ||= (e) => {
				r("closeAutoFocus", e), e.defaultPrevented || (a.value || I(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, o.value = !1;
			},
			onInteractOutside: t[1] ||= async (e) => {
				r("interactOutside", e), e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (o.value = !0));
				let t = e.target;
				I(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && o.value && e.preventDefault();
			}
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), M_ = /* @__PURE__ */ B({
	__name: "PopoverContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = w_(), a = Wd(n, r), { forwardRef: o } = $();
		return i.contentId ||= df(void 0, "reka-popover-content"), (e, t) => (U(), G(I(bf), { present: e.forceMount || I(i).open.value }, {
			default: R(() => [I(i).modal.value ? (U(), G(A_, X({ key: 0 }, I(a), { ref: I(o) }), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16)) : (U(), G(j_, X({ key: 1 }, I(a), { ref: I(o) }), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), N_ = /* @__PURE__ */ B({
	__name: "PopoverPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (U(), G(I(hp), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), P_ = /* @__PURE__ */ B({
	__name: "PopoverTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = w_(), { forwardRef: r, currentElement: i } = $();
		return n.triggerId ||= df(void 0, "reka-popover-trigger"), Vi(() => {
			n.triggerElement.value = i.value;
		}), (e, i) => (U(), G(ea(I(n).hasCustomAnchor.value ? I(Cf) : I(dm)), { "as-child": "" }, {
			default: R(() => [q(I(Cf), {
				id: I(n).triggerId,
				ref: I(r),
				type: e.as === "button" ? "button" : void 0,
				"aria-haspopup": "dialog",
				"aria-expanded": I(n).open.value,
				"aria-controls": I(n).contentId,
				"data-state": I(n).open.value ? "open" : "closed",
				as: e.as,
				"as-child": t.asChild,
				onClick: I(n).onOpenToggle
			}, {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 8, [
				"id",
				"type",
				"aria-expanded",
				"aria-controls",
				"data-state",
				"as",
				"as-child",
				"onClick"
			])]),
			_: 3
		}));
	}
}), [F_, I_] = /*#__PURE__*/ Iu("DropdownMenuRoot"), L_ = /* @__PURE__ */ B({
	__name: "DropdownMenuRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		dir: {
			type: String,
			required: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t;
		$();
		let i = bd(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), a = /* @__PURE__ */ F(), { modal: o, dir: s } = /* @__PURE__ */ _n(n), c = Id(s);
		return I_({
			open: i,
			onOpenChange: (e) => {
				i.value = e;
			},
			onOpenToggle: () => {
				i.value = !i.value;
			},
			triggerId: "",
			triggerElement: a,
			contentId: "",
			modal: o,
			dir: c
		}), (e, t) => (U(), G(I(a_), {
			open: I(i),
			"onUpdate:open": t[0] ||= (e) => /* @__PURE__ */ sn(i) ? i.value = e : null,
			dir: I(c),
			modal: I(o)
		}, {
			default: R(() => [V(e.$slots, "default", { open: I(i) })]),
			_: 3
		}, 8, [
			"open",
			"dir",
			"modal"
		]));
	}
}), R_ = /* @__PURE__ */ B({
	__name: "DropdownMenuContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = Wd(e, t);
		$();
		let r = F_(), i = /* @__PURE__ */ F(!1);
		function a(e) {
			e.defaultPrevented || (i.value || setTimeout(() => {
				r.triggerElement.value?.focus();
			}, 0), i.value = !1, e.preventDefault());
		}
		return r.contentId ||= df(void 0, "reka-dropdown-menu-content"), (e, t) => (U(), G(I(p_), X(I(n), {
			id: I(r).contentId,
			"aria-labelledby": I(r)?.triggerId,
			style: {
				"--reka-dropdown-menu-content-transform-origin": "var(--reka-popper-transform-origin)",
				"--reka-dropdown-menu-content-available-width": "var(--reka-popper-available-width)",
				"--reka-dropdown-menu-content-available-height": "var(--reka-popper-available-height)",
				"--reka-dropdown-menu-trigger-width": "var(--reka-popper-anchor-width)",
				"--reka-dropdown-menu-trigger-height": "var(--reka-popper-anchor-height)"
			},
			onCloseAutoFocus: a,
			onInteractOutside: t[0] ||= (e) => {
				if (e.defaultPrevented) return;
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, a = t.button === 2 || n;
				(!I(r).modal.value || a) && (i.value = !0), I(r).triggerElement.value?.contains(e.target) && e.preventDefault();
			}
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["id", "aria-labelledby"]));
	}
}), z_ = /* @__PURE__ */ B({
	__name: "DropdownMenuItem",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = Ld(t);
		return $(), (e, t) => (U(), G(I(u_), N(J({
			...n,
			...I(r)
		})), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), B_ = /* @__PURE__ */ B({
	__name: "DropdownMenuLabel",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return $(), (e, n) => (U(), G(I(g_), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), V_ = /* @__PURE__ */ B({
	__name: "DropdownMenuPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (U(), G(I(v_), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), H_ = /* @__PURE__ */ B({
	__name: "DropdownMenuSub",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = bd(n, "open", t, {
			passive: n.open === void 0,
			defaultValue: n.defaultOpen ?? !1
		});
		return $(), (e, t) => (U(), G(I(x_), {
			open: I(r),
			"onUpdate:open": t[0] ||= (e) => /* @__PURE__ */ sn(r) ? r.value = e : null
		}, {
			default: R(() => [V(e.$slots, "default", { open: I(r) })]),
			_: 3
		}, 8, ["open"]));
	}
}), U_ = /* @__PURE__ */ B({
	__name: "DropdownMenuSubContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = Wd(e, t);
		return $(), (e, t) => (U(), G(I(S_), X(I(n), { style: {
			"--reka-dropdown-menu-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-dropdown-menu-content-available-width": "var(--reka-popper-available-width)",
			"--reka-dropdown-menu-content-available-height": "var(--reka-popper-available-height)",
			"--reka-dropdown-menu-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-dropdown-menu-trigger-height": "var(--reka-popper-anchor-height)"
		} }), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), W_ = /* @__PURE__ */ B({
	__name: "DropdownMenuSubTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return $(), (e, n) => (U(), G(I(C_), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), G_ = /* @__PURE__ */ B({
	__name: "DropdownMenuTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = F_(), { forwardRef: r, currentElement: i } = $();
		return Vi(() => {
			n.triggerElement = i;
		}), n.triggerId ||= df(void 0, "reka-dropdown-menu-trigger"), (e, i) => (U(), G(I(Qg), { "as-child": "" }, {
			default: R(() => [q(I(Cf), {
				id: I(n).triggerId,
				ref: I(r),
				type: e.as === "button" ? "button" : void 0,
				"as-child": t.asChild,
				as: e.as,
				"aria-haspopup": "menu",
				"aria-expanded": I(n).open.value,
				"aria-controls": I(n).open.value ? I(n).contentId : void 0,
				"data-disabled": e.disabled ? "" : void 0,
				disabled: e.disabled,
				"data-state": I(n).open.value ? "open" : "closed",
				onClick: i[0] ||= async (t) => {
					!e.disabled && t.button === 0 && t.ctrlKey === !1 && (I(n)?.onOpenToggle(), await L(), I(n).open.value && t.preventDefault());
				},
				onKeydown: i[1] ||= Kl((t) => {
					e.disabled || (["Enter", " "].includes(t.key) && I(n).onOpenToggle(), t.key === "ArrowDown" && I(n).onOpenChange(!0), [
						"Enter",
						" ",
						"ArrowDown"
					].includes(t.key) && t.preventDefault());
				}, [
					"enter",
					"space",
					"arrow-down"
				])
			}, {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 8, [
				"id",
				"type",
				"as-child",
				"as",
				"aria-expanded",
				"aria-controls",
				"data-disabled",
				"disabled",
				"data-state"
			])]),
			_: 3
		}));
	}
}), K_ = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], q_ = [" ", "Enter"];
function J_(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => Y_(e, t, n)) : Y_(e, t, n);
}
function Y_(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : Nu(e, t);
}
function X_(e) {
	return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Select/SelectRoot.js
var Z_ = ["value"], [Q_, $_] = /*#__PURE__*/ Iu("SelectRoot"), ev = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "SelectRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1,
			default: void 0
		},
		nullableValue: {
			type: String,
			required: !1,
			default: ""
		},
		by: {
			type: [String, Function],
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		autocomplete: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue", "update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, { required: i, disabled: a, multiple: o, dir: s } = /* @__PURE__ */ _n(n), c = bd(n, "modelValue", r, {
			defaultValue: n.defaultValue ?? (o.value ? [] : void 0),
			passive: n.modelValue === void 0,
			deep: !0
		}), l = bd(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), u = /* @__PURE__ */ F(), d = /* @__PURE__ */ F(), f = /* @__PURE__ */ F({
			x: 0,
			y: 0
		}), p = Z(() => o.value && Array.isArray(c.value) ? c.value?.length === 0 : zu(c.value));
		yp({ isProvider: !0 });
		let m = Id(s), h = Hd(u), g = /* @__PURE__ */ F(/* @__PURE__ */ new Set()), _ = Z(() => Array.from(g.value).map((e) => e.value).join(";"));
		function v(e) {
			if (o.value) {
				let t = Array.isArray(c.value) ? [...c.value] : [], r = t.findIndex((t) => Y_(t, e, n.by));
				r === -1 ? t.push(e) : t.splice(r, 1), c.value = [...t];
			} else c.value = e;
		}
		function y(e) {
			return Array.from(g.value).find((t) => J_(e, t.value, n.by));
		}
		return $_({
			triggerElement: u,
			onTriggerChange: (e) => {
				u.value = e;
			},
			valueElement: d,
			onValueElementChange: (e) => {
				d.value = e;
			},
			contentId: "",
			modelValue: c,
			onValueChange: v,
			by: n.by,
			open: l,
			multiple: o,
			required: i,
			onOpenChange: (e) => {
				l.value = e;
			},
			dir: m,
			triggerPointerDownPosRef: f,
			disabled: a,
			isEmptyModelValue: p,
			optionsSet: g,
			onOptionAdd: (e) => {
				let t = y(e.value);
				t && g.value.delete(t), g.value.add(e);
			},
			onOptionRemove: (e) => {
				let t = y(e.value);
				t && g.value.delete(t);
			}
		}), (e, t) => (U(), G(I(um), null, {
			default: R(() => [V(e.$slots, "default", {
				modelValue: I(c),
				open: I(l)
			}), I(h) && e.name ? (U(), G(tv, {
				key: _.value,
				"aria-hidden": "true",
				tabindex: "-1",
				multiple: I(o),
				required: I(i),
				name: e.name,
				autocomplete: e.autocomplete,
				disabled: I(a),
				value: I(c)
			}, {
				default: R(() => [I(zu)(I(c)) ? (U(), W("option", {
					key: 0,
					value: e.nullableValue
				}, null, 8, Z_)) : Y("v-if", !0), (U(!0), W(H, null, ia(Array.from(g.value), (e) => (U(), W("option", X({ key: e.value ?? "" }, { ref_for: !0 }, e), null, 16))), 128))]),
				_: 1
			}, 8, [
				"multiple",
				"required",
				"name",
				"autocomplete",
				"disabled",
				"value"
			])) : Y("v-if", !0)]),
			_: 3
		}));
	}
}), tv = /* @__PURE__ */ B({
	__name: "BubbleSelect",
	props: {
		autocomplete: {
			type: String,
			required: !1
		},
		autofocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		form: {
			type: String,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		},
		size: {
			type: Number,
			required: !1
		},
		value: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ F(), r = Q_();
		z(() => t.value, (e, t) => {
			let r = window.HTMLSelectElement.prototype, i = Object.getOwnPropertyDescriptor(r, "value").set;
			if (e !== t && i && n.value) {
				let t = new Event("change", { bubbles: !0 });
				i.call(n.value, e), n.value.dispatchEvent(t);
			}
		});
		function i(e) {
			r.onValueChange(e.target.value);
		}
		return (e, r) => (U(), G(I(bp), { "as-child": "" }, {
			default: R(() => [K("select", X({
				ref_key: "selectElement",
				ref: n
			}, t, { onInput: i }), [V(e.$slots, "default")], 16)]),
			_: 3
		}));
	}
}), nv = /* @__PURE__ */ B({
	__name: "SelectPopperPosition",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1,
			default: "start"
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1,
			default: 10
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = Ud(e);
		return (e, n) => (U(), G(I(Dg), X(I(t), { style: {
			boxSizing: "border-box",
			"--reka-select-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-select-content-available-width": "var(--reka-popper-available-width)",
			"--reka-select-content-available-height": "var(--reka-popper-available-height)",
			"--reka-select-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-select-trigger-height": "var(--reka-popper-anchor-height)"
		} }), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), rv = {
	onViewportChange: () => {},
	itemTextRefCallback: () => {},
	itemRefCallback: () => {}
}, [iv, av] = /*#__PURE__*/ Iu("SelectContent"), ov = /* @__PURE__ */ B({
	__name: "SelectContentImpl",
	props: {
		position: {
			type: String,
			required: !1,
			default: "item-aligned"
		},
		bodyLock: {
			type: Boolean,
			required: !1,
			default: !0
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1,
			default: "start"
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: [
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Q_();
		Bd(), Md(n.bodyLock);
		let { CollectionSlot: a, getItems: o } = yp(), s = /* @__PURE__ */ F();
		lf(s);
		let { search: c, handleTypeaheadSearch: l } = hf(), u = /* @__PURE__ */ F(), d = /* @__PURE__ */ F(), f = /* @__PURE__ */ F(), p = /* @__PURE__ */ F(!1), m = /* @__PURE__ */ F(!1), h = /* @__PURE__ */ F(!1);
		function g() {
			d.value && s.value && ip([d.value, s.value]);
		}
		z(p, () => {
			g();
		});
		let { onOpenChange: _, triggerPointerDownPosRef: v } = i;
		br((e) => {
			if (!s.value) return;
			let t = {
				x: 0,
				y: 0
			}, n = (e) => {
				t = {
					x: Math.abs(Math.round(e.pageX) - (v.value?.x ?? 0)),
					y: Math.abs(Math.round(e.pageY) - (v.value?.y ?? 0))
				};
			}, r = (e) => {
				e.pointerType !== "touch" && (t.x <= 10 && t.y <= 10 ? e.preventDefault() : s.value?.contains(e.target) || _(!1), document.removeEventListener("pointermove", n), v.value = null);
			};
			v.value !== null && (document.addEventListener("pointermove", n), document.addEventListener("pointerup", r, {
				capture: !0,
				once: !0
			})), e(() => {
				document.removeEventListener("pointermove", n), document.removeEventListener("pointerup", r, { capture: !0 });
			});
		});
		function y(e) {
			let t = e.ctrlKey || e.altKey || e.metaKey;
			if (e.key === "Tab" && e.preventDefault(), !t && e.key.length === 1 && l(e.key, o()), [
				"ArrowUp",
				"ArrowDown",
				"Home",
				"End"
			].includes(e.key)) {
				let t = [...o().map((e) => e.ref)];
				if (["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key)) {
					let n = e.target, r = t.indexOf(n);
					t = t.slice(r + 1);
				}
				setTimeout(() => ip(t)), e.preventDefault();
			}
		}
		let b = Ud(Z(() => n.position === "popper" ? n : {}).value);
		return av({
			content: s,
			viewport: u,
			onViewportChange: (e) => {
				u.value = e;
			},
			itemRefCallback: (e, t, n) => {
				let r = !m.value && !n, a = J_(i.modelValue.value, t, i.by);
				if (i.multiple.value) {
					if (h.value) return;
					(a || r) && (d.value = e, a && (h.value = !0));
				} else (a || r) && (d.value = e);
				r && (m.value = !0);
			},
			selectedItem: d,
			selectedItemText: f,
			onItemLeave: () => {
				s.value?.focus();
			},
			itemTextRefCallback: (e, t, n) => {
				let r = !m.value && !n;
				(J_(i.modelValue.value, t, i.by) || r) && (f.value = e);
			},
			focusSelectedItem: g,
			position: n.position,
			isPositioned: p,
			searchRef: c
		}), (e, t) => (U(), G(I(a), null, {
			default: R(() => [q(I(Yf), {
				"as-child": "",
				onMountAutoFocus: t[6] ||= Wl(() => {}, ["prevent"]),
				onUnmountAutoFocus: t[7] ||= (e) => {
					r("closeAutoFocus", e), !e.defaultPrevented && (I(i).triggerElement.value?.focus({ preventScroll: !0 }), e.preventDefault());
				}
			}, {
				default: R(() => [q(I(Ff), {
					"as-child": "",
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onFocusOutside: t[2] ||= Wl(() => {}, ["prevent"]),
					onDismiss: t[3] ||= (e) => I(i).onOpenChange(!1),
					onEscapeKeyDown: t[4] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: t[5] ||= (e) => r("pointerDownOutside", e)
				}, {
					default: R(() => [(U(), G(ea(e.position === "popper" ? nv : lv), X({
						...e.$attrs,
						...I(b)
					}, {
						id: I(i).contentId,
						ref: (e) => {
							if (!e) return;
							let t = I(fd)(e);
							t?.hasAttribute("data-reka-popper-content-wrapper") ? s.value = t.firstElementChild : s.value = t;
						},
						role: "listbox",
						"data-state": I(i).open.value ? "open" : "closed",
						dir: I(i).dir.value,
						style: {
							display: "flex",
							flexDirection: "column",
							outline: "none"
						},
						onContextmenu: t[0] ||= Wl(() => {}, ["prevent"]),
						onPlaced: t[1] ||= (e) => p.value = !0,
						onKeydown: y
					}), {
						default: R(() => [V(e.$slots, "default")]),
						_: 3
					}, 16, [
						"id",
						"data-state",
						"dir",
						"onKeydown"
					]))]),
					_: 3
				}, 8, ["disable-outside-pointer-events"])]),
				_: 3
			})]),
			_: 3
		}));
	}
}), [sv, cv] = /*#__PURE__*/ Iu("SelectItemAlignedPosition"), lv = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "SelectItemAlignedPosition",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["placed"],
	setup(e, { emit: t }) {
		let n = e, r = t, { getItems: i } = yp(), a = Q_(), o = iv(), s = /* @__PURE__ */ F(!1), c = /* @__PURE__ */ F(!0), l = /* @__PURE__ */ F(), { forwardRef: u, currentElement: d } = $(), { viewport: f, selectedItem: p, selectedItemText: m, focusSelectedItem: h } = o;
		function g() {
			if (a.triggerElement.value && a.valueElement.value && l.value && d.value && f?.value && p?.value && m?.value) {
				let e = a.triggerElement.value.getBoundingClientRect(), t = d.value.getBoundingClientRect(), n = a.valueElement.value.getBoundingClientRect(), o = m.value.getBoundingClientRect();
				if (a.dir.value !== "rtl") {
					let r = o.left - t.left, i = n.left - r, a = e.left - i, s = e.width + a, c = Math.max(s, t.width), u = window.innerWidth - 10, d = Fu(i, 10, Math.max(10, u - c));
					l.value.style.minWidth = `${s}px`, l.value.style.left = `${d}px`;
				} else {
					let r = t.right - o.right, i = window.innerWidth - n.right - r, a = window.innerWidth - e.right - i, s = e.width + a, c = Math.max(s, t.width), u = window.innerWidth - 10, d = Fu(i, 10, Math.max(10, u - c));
					l.value.style.minWidth = `${s}px`, l.value.style.right = `${d}px`;
				}
				let c = i().map((e) => e.ref), u = window.innerHeight - 20, h = f.value.scrollHeight, g = window.getComputedStyle(d.value), _ = Number.parseInt(g.borderTopWidth, 10), v = Number.parseInt(g.paddingTop, 10), y = Number.parseInt(g.borderBottomWidth, 10), b = Number.parseInt(g.paddingBottom, 10), x = _ + v + h + b + y, S = Math.min(p.value.offsetHeight * 5, x), C = window.getComputedStyle(f.value), w = Number.parseInt(C.paddingTop, 10), T = Number.parseInt(C.paddingBottom, 10), E = e.top + e.height / 2 - 10, D = u - E, ee = p.value.offsetHeight / 2, O = p.value.offsetTop + ee, k = _ + v + O, A = x - k;
				if (k <= E) {
					let e = p.value === c.at(-1);
					l.value.style.bottom = "0px";
					let t = d.value.clientHeight - f.value.offsetTop - f.value.offsetHeight, n = k + Math.max(D, ee + (e ? T : 0) + t + y);
					l.value.style.height = `${n}px`;
				} else {
					let e = p.value === c[0];
					l.value.style.top = "0px";
					let t = Math.max(E, _ + f.value.offsetTop + (e ? w : 0) + ee) + A;
					l.value.style.height = `${t}px`, f.value.scrollTop = k - E + f.value.offsetTop;
				}
				l.value.style.margin = "10px 0", l.value.style.minHeight = `${S}px`, l.value.style.maxHeight = `${u}px`, r("placed"), requestAnimationFrame(() => s.value = !0);
			}
		}
		let _ = /* @__PURE__ */ F("");
		Vi(async () => {
			await L(), g(), d.value && (_.value = window.getComputedStyle(d.value).zIndex);
		});
		function v(e) {
			e && c.value === !0 && (g(), h?.(), c.value = !1);
		}
		return yd(a.triggerElement, () => {
			g();
		}), cv({
			contentWrapper: l,
			shouldExpandOnScrollRef: s,
			onScrollButtonChange: v
		}), (e, t) => (U(), W("div", {
			ref_key: "contentWrapperElement",
			ref: l,
			style: fe({
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: _.value
			})
		}, [q(I(Cf), X({
			ref: I(u),
			style: {
				boxSizing: "border-box",
				maxHeight: "100%"
			}
		}, {
			...e.$attrs,
			...n
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16)], 4));
	}
}), uv = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "SelectProvider",
	props: { context: {
		type: Object,
		required: !0
	} },
	setup(e) {
		return $_(e.context), av(rv), (e, t) => V(e.$slots, "default");
	}
}), dv = { key: 1 }, fv = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "SelectContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		position: {
			type: String,
			required: !1
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = Wd(n, t), i = Q_(), a = /* @__PURE__ */ F();
		Vi(() => {
			a.value = new DocumentFragment();
		});
		let o = /* @__PURE__ */ F(), s = Z(() => n.forceMount || i.open.value), c = /* @__PURE__ */ F(s.value), l;
		function u() {
			l &&= (clearTimeout(l), void 0);
		}
		return z(s, (e, t, n) => {
			u(), l = setTimeout(() => {
				c.value = s.value, l = void 0;
			}), n(u);
		}), Gi(u), (e, t) => s.value || c.value || o.value?.present ? (U(), G(I(bf), {
			key: 0,
			ref_key: "presenceRef",
			ref: o,
			present: s.value
		}, {
			default: R(() => [q(ov, N(J({
				...I(r),
				...e.$attrs
			})), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"])) : a.value ? (U(), W("div", dv, [(U(), G(Lr, { to: a.value }, [q(uv, { context: I(i) }, {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 8, ["context"])], 8, ["to"]))])) : Y("v-if", !0);
	}
}), [pv, mv] = /*#__PURE__*/ Iu("SelectItem"), hv = /* @__PURE__ */ B({
	__name: "SelectItem",
	props: {
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, { disabled: i } = /* @__PURE__ */ _n(n), a = Q_(), o = iv(), { forwardRef: s, currentElement: c } = $(), { CollectionItem: l } = yp(), u = Z(() => J_(a.modelValue?.value, n.value, a.by)), d = /* @__PURE__ */ F(!1), f = /* @__PURE__ */ F(n.textValue ?? ""), p = df(void 0, "reka-select-item-text");
		async function m(e) {
			e.defaultPrevented || Ru("select.select", h, {
				originalEvent: e,
				value: n.value
			});
		}
		async function h(e) {
			await L(), r("select", e), !e.defaultPrevented && (i.value || (a.onValueChange(n.value), a.multiple.value || a.onOpenChange(!1)));
		}
		async function g(e) {
			await L(), !e.defaultPrevented && (i.value ? o.onItemLeave?.() : e.currentTarget?.focus({ preventScroll: !0 }));
		}
		async function _(e) {
			await L(), !e.defaultPrevented && e.currentTarget === Lu() && o.onItemLeave?.();
		}
		async function v(e) {
			await L(), !e.defaultPrevented && (o.searchRef?.value === "" || e.key !== " ") && (q_.includes(e.key) && m(e), e.key === " " && e.preventDefault());
		}
		if (n.value === "") throw Error("A <SelectItem /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
		return Vi(() => {
			c.value && o.itemRefCallback(c.value, n.value, n.disabled);
		}), mv({
			value: n.value,
			disabled: i,
			textId: p,
			isSelected: u,
			onItemTextChange: (e) => {
				f.value = ((f.value || e?.textContent) ?? "").trim();
			}
		}), (e, t) => (U(), G(I(l), { value: { textValue: f.value } }, {
			default: R(() => [q(I(Cf), {
				ref: I(s),
				role: "option",
				"aria-labelledby": I(p),
				"data-highlighted": d.value ? "" : void 0,
				"aria-selected": u.value,
				"data-state": u.value ? "checked" : "unchecked",
				"aria-disabled": I(i) || void 0,
				"data-disabled": I(i) ? "" : void 0,
				tabindex: I(i) ? void 0 : -1,
				as: e.as,
				"as-child": e.asChild,
				onFocus: t[0] ||= (e) => d.value = !0,
				onBlur: t[1] ||= (e) => d.value = !1,
				onPointerup: m,
				onPointerdown: t[2] ||= (e) => {
					e.currentTarget.focus({ preventScroll: !0 });
				},
				onTouchend: t[3] ||= Wl(() => {}, ["prevent", "stop"]),
				onPointermove: g,
				onPointerleave: _,
				onKeydown: v
			}, {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 8, [
				"aria-labelledby",
				"data-highlighted",
				"aria-selected",
				"data-state",
				"aria-disabled",
				"data-disabled",
				"tabindex",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["value"]));
	}
}), gv = /* @__PURE__ */ B({
	__name: "SelectItemIndicator",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e, n = pv();
		return (e, r) => I(n).isSelected.value ? (U(), G(I(Cf), X({
			key: 0,
			"aria-hidden": "true"
		}, t), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16)) : Y("v-if", !0);
	}
}), _v = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "SelectItemText",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e, n = Q_(), r = iv(), i = pv(), { forwardRef: a, currentElement: o } = $(), s = Z(() => ({
			value: i.value,
			disabled: i.disabled.value,
			textContent: o.value?.textContent ?? i.value?.toString() ?? ""
		}));
		return Vi(() => {
			o.value && (i.onItemTextChange(o.value), r.itemTextRefCallback(o.value, i.value, i.disabled.value), n.onOptionAdd(s.value));
		}), Gi(() => {
			n.onOptionRemove(s.value);
		}), (e, n) => (U(), G(I(Cf), X({
			id: I(i).textId,
			ref: I(a)
		}, {
			...t,
			...e.$attrs
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), vv = /* @__PURE__ */ B({
	__name: "SelectPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (U(), G(I(hp), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), yv = /* @__PURE__ */ B({
	__name: "SelectTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = Q_(), { forwardRef: r, currentElement: i } = $(), a = Z(() => n.disabled?.value || t.disabled);
		n.contentId ||= df(void 0, "reka-select-content"), Vi(() => {
			n.onTriggerChange(i.value);
		});
		let { getItems: o } = yp(), { search: s, handleTypeaheadSearch: c, resetTypeahead: l } = hf();
		function u() {
			a.value || (n.onOpenChange(!0), l());
		}
		function d(e) {
			u(), n.triggerPointerDownPosRef.value = {
				x: Math.round(e.pageX),
				y: Math.round(e.pageY)
			};
		}
		function f(e) {
			return e.button === 0 && e.ctrlKey === !1;
		}
		let p = !1;
		function m(e) {
			if (e.pointerType === "touch") return e.preventDefault();
			let t = e.target;
			t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), f(e) && (d(e), p = !0);
		}
		function h(e) {
			f(e) && e.preventDefault();
		}
		function g(e) {
			p || e.currentTarget?.focus(), p = !1;
		}
		return (e, t) => (U(), G(I(dm), {
			"as-child": "",
			reference: e.reference
		}, {
			default: R(() => [q(I(Cf), {
				ref: I(r),
				role: "combobox",
				type: e.as === "button" ? "button" : void 0,
				"aria-controls": I(n).contentId,
				"aria-expanded": I(n).open.value || !1,
				"aria-required": I(n).required?.value,
				"aria-autocomplete": "none",
				disabled: a.value,
				dir: I(n)?.dir.value,
				"data-state": I(n)?.open.value ? "open" : "closed",
				"data-disabled": a.value ? "" : void 0,
				"data-placeholder": I(X_)(I(n).modelValue?.value) ? "" : void 0,
				"as-child": e.asChild,
				as: e.as,
				onClick: g,
				onPointerdown: m,
				onMousedown: h,
				onPointerup: t[0] ||= Wl((e) => {
					e.pointerType === "touch" && d(e);
				}, ["prevent"]),
				onKeydown: t[1] ||= (e) => {
					let t = I(s) !== "";
					!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && t && e.key === " " || (I(c)(e.key, I(o)()), I(K_).includes(e.key) && (u(), e.preventDefault()));
				}
			}, {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 8, [
				"type",
				"aria-controls",
				"aria-expanded",
				"aria-required",
				"disabled",
				"dir",
				"data-state",
				"data-disabled",
				"data-placeholder",
				"as-child",
				"as"
			])]),
			_: 3
		}, 8, ["reference"]));
	}
}), bv = /* @__PURE__ */ B({
	__name: "SelectValue",
	props: {
		placeholder: {
			type: String,
			required: !1,
			default: ""
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e, { forwardRef: n, currentElement: r } = $(), i = Q_();
		Vi(() => {
			i.valueElement = r;
		});
		let a = Z(() => {
			let e = [], t = Array.from(i.optionsSet.value), n = (e) => t.find((t) => J_(e, t.value, i.by));
			return e = Array.isArray(i.modelValue.value) ? i.modelValue.value.map((e) => n(e)?.textContent ?? "") : [n(i.modelValue.value)?.textContent ?? ""], e.filter(Boolean);
		}), o = Z(() => a.value.length ? a.value.join(", ") : t.placeholder);
		return (e, r) => (U(), G(I(Cf), {
			ref: I(n),
			as: e.as,
			"as-child": e.asChild,
			style: { pointerEvents: "none" },
			"data-placeholder": a.value.length ? void 0 : t.placeholder
		}, {
			default: R(() => [V(e.$slots, "default", {
				selectedLabel: a.value,
				modelValue: I(i).modelValue.value
			}, () => [ps(P(o.value), 1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-placeholder"
		]));
	}
}), xv = /* @__PURE__ */ B({
	__name: "SelectViewport",
	props: {
		nonce: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, { nonce: n } = /* @__PURE__ */ _n(t), r = qg(n), i = iv(), a = i.position === "item-aligned" ? sv() : void 0, { forwardRef: o, currentElement: s } = $();
		Vi(() => {
			i?.onViewportChange(s.value);
		});
		let c = /* @__PURE__ */ F(0);
		function l(e) {
			let t = e.currentTarget, { shouldExpandOnScrollRef: n, contentWrapper: r } = a ?? {};
			if (n?.value && r?.value) {
				let e = Math.abs(c.value - t.scrollTop);
				if (e > 0) {
					let n = window.innerHeight - 20, i = Number.parseFloat(r.value.style.minHeight), a = Number.parseFloat(r.value.style.height), o = Math.max(i, a);
					if (o < n) {
						let i = o + e, a = Math.min(n, i), s = i - a;
						r.value.style.height = `${a}px`, r.value.style.bottom === "0px" && (t.scrollTop = s > 0 ? s : 0, r.value.style.justifyContent = "flex-end");
					}
				}
			}
			c.value = t.scrollTop;
		}
		return (e, n) => (U(), W(H, null, [q(I(Cf), X({
			ref: I(o),
			"data-reka-select-viewport": "",
			role: "presentation"
		}, {
			...e.$attrs,
			...t
		}, {
			style: {
				position: "relative",
				flex: 1,
				overflow: "hidden auto"
			},
			onScroll: l
		}), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16), q(I(Cf), {
			as: "style",
			nonce: I(r)
		}, {
			default: R(() => n[0] ||= [ps(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-select-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-select-viewport]::-webkit-scrollbar { display: none; } ")]),
			_: 1,
			__: [0]
		}, 8, ["nonce"])], 64));
	}
}), [Sv, Cv] = /*#__PURE__*/ Iu("SwitchRoot"), wv = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "SwitchRoot",
	props: {
		defaultValue: {
			type: null,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		id: {
			type: String,
			required: !1
		},
		value: {
			type: String,
			required: !1,
			default: "on"
		},
		trueValue: {
			type: null,
			required: !1,
			default: () => !0
		},
		falseValue: {
			type: null,
			required: !1,
			default: () => !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, { disabled: i } = /* @__PURE__ */ _n(n), a = bd(n, "modelValue", r, {
			defaultValue: n.defaultValue ?? n.falseValue,
			passive: n.modelValue === void 0
		}), o = Z(() => a.value === n.trueValue);
		function s() {
			i.value || (a.value = o.value ? n.falseValue : n.trueValue);
		}
		let { forwardRef: c, currentElement: l } = $(), u = Hd(l), d = Gd(), f = Z(() => n.id && l.value ? document.querySelector(`[for="${n.id}"]`)?.innerText : void 0);
		return Cv({
			checked: o,
			toggleCheck: s,
			disabled: i
		}), (e, t) => (U(), W(H, null, [q(I(Cf), X({
			id: e.id,
			ref: I(c),
			role: "switch",
			type: e.as === "button" ? "button" : void 0,
			value: e.value,
			"aria-label": e.$attrs["aria-label"] || f.value,
			"aria-checked": o.value,
			"aria-required": e.required,
			"data-state": o.value ? "checked" : "unchecked",
			"data-disabled": I(i) ? "" : void 0,
			"as-child": e.asChild,
			as: e.as,
			disabled: I(i)
		}, {
			...I(d),
			...e.$attrs
		}, {
			onClick: s,
			onKeydown: Kl(Wl(s, ["prevent"]), ["enter"])
		}), {
			default: R(() => [V(e.$slots, "default", {
				modelValue: I(a),
				checked: o.value
			})]),
			_: 3
		}, 16, [
			"id",
			"type",
			"value",
			"aria-label",
			"aria-checked",
			"aria-required",
			"data-state",
			"data-disabled",
			"as-child",
			"as",
			"disabled",
			"onKeydown"
		]), I(u) && e.name ? (U(), G(I(Sp), X({
			key: 0,
			type: "checkbox",
			name: e.name,
			disabled: I(i),
			required: e.required,
			value: e.value,
			checked: o.value
		}, I(d)), null, 16, [
			"name",
			"disabled",
			"required",
			"value",
			"checked"
		])) : Y("v-if", !0)], 64));
	}
}), Tv = /* @__PURE__ */ B({
	__name: "SwitchThumb",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = Sv();
		return $(), (e, n) => (U(), G(I(Cf), {
			"data-state": I(t).checked.value ? "checked" : "unchecked",
			"data-disabled": I(t).disabled.value ? "" : void 0,
			"as-child": e.asChild,
			as: e.as
		}, {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 8, [
			"data-state",
			"data-disabled",
			"as-child",
			"as"
		]));
	}
}), Ev = /* @__PURE__ */ B({
	__name: "TooltipArrow",
	props: {
		width: {
			type: Number,
			required: !1,
			default: 10
		},
		height: {
			type: Number,
			required: !1,
			default: 5
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "svg"
		}
	},
	setup(e) {
		let t = e;
		return $(), (e, n) => (U(), G(I(kg), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [Dv, Ov] = /*#__PURE__*/ Iu("TooltipProvider"), kv = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "TooltipProvider",
	props: {
		delayDuration: {
			type: Number,
			required: !1,
			default: 700
		},
		skipDelayDuration: {
			type: Number,
			required: !1,
			default: 300
		},
		disableHoverableContent: {
			type: Boolean,
			required: !1,
			default: !1
		},
		disableClosingTrigger: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		ignoreNonKeyboardFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		content: {
			type: Object,
			required: !1
		}
	},
	setup(e) {
		let { delayDuration: t, skipDelayDuration: n, disableHoverableContent: r, disableClosingTrigger: i, ignoreNonKeyboardFocus: a, disabled: o, content: s } = /* @__PURE__ */ _n(e);
		$();
		let c = /* @__PURE__ */ F(!0), l = /* @__PURE__ */ F(!1), { start: u, stop: d } = cd(() => {
			c.value = !0;
		}, n, { immediate: !1 });
		return Ov({
			isOpenDelayed: c,
			delayDuration: t,
			onOpen() {
				d(), c.value = !1;
			},
			onClose() {
				u();
			},
			isPointerInTransitRef: l,
			disableHoverableContent: r,
			disableClosingTrigger: i,
			disabled: o,
			ignoreNonKeyboardFocus: a,
			content: s
		}), (e, t) => V(e.$slots, "default");
	}
}), Av = "tooltip.open", [jv, Mv] = /*#__PURE__*/ Iu("TooltipRoot"), Nv = /* @__PURE__ */ B({
	__name: "TooltipRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		delayDuration: {
			type: Number,
			required: !1,
			default: void 0
		},
		disableHoverableContent: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		disableClosingTrigger: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		ignoreNonKeyboardFocus: {
			type: Boolean,
			required: !1,
			default: void 0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t;
		$();
		let i = Dv(), a = Z(() => n.disableHoverableContent ?? i.disableHoverableContent.value), o = Z(() => n.disableClosingTrigger ?? i.disableClosingTrigger.value), s = Z(() => n.disabled ?? i.disabled.value), c = Z(() => n.delayDuration ?? i.delayDuration.value), l = Z(() => n.ignoreNonKeyboardFocus ?? i.ignoreNonKeyboardFocus.value), u = bd(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		});
		z(u, (e) => {
			i.onClose && (e ? (i.onOpen(), document.dispatchEvent(new CustomEvent(Av))) : i.onClose());
		});
		let d = /* @__PURE__ */ F(!1), f = /* @__PURE__ */ F(), p = Z(() => u.value ? d.value ? "delayed-open" : "instant-open" : "closed"), { start: m, stop: h } = cd(() => {
			d.value = !0, u.value = !0;
		}, c, { immediate: !1 });
		function g() {
			h(), d.value = !1, u.value = !0;
		}
		function _() {
			h(), u.value = !1;
		}
		function v() {
			m();
		}
		return Mv({
			contentId: "",
			open: u,
			stateAttribute: p,
			trigger: f,
			onTriggerChange(e) {
				f.value = e;
			},
			onTriggerEnter() {
				i.isOpenDelayed.value ? v() : g();
			},
			onTriggerLeave() {
				a.value ? _() : h();
			},
			onOpen: g,
			onClose: _,
			disableHoverableContent: a,
			disableClosingTrigger: o,
			disabled: s,
			ignoreNonKeyboardFocus: l
		}), (e, t) => (U(), G(I(um), null, {
			default: R(() => [V(e.$slots, "default", { open: I(u) })]),
			_: 3
		}));
	}
}), Pv = /* @__PURE__ */ B({
	__name: "TooltipContentImpl",
	props: {
		ariaLabel: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		as: {
			type: null,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		}
	},
	emits: ["escapeKeyDown", "pointerDownOutside"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = jv(), a = Dv(), { forwardRef: o, currentElement: s } = $(), c = Z(() => n.ariaLabel || s.value?.textContent), l = Z(() => {
			let { ariaLabel: e, ...t } = n;
			return Ad(t, a.content.value ?? {}, {
				side: "top",
				sideOffset: 0,
				align: "center",
				avoidCollisions: !0,
				collisionBoundary: [],
				collisionPadding: 0,
				arrowPadding: 0,
				sticky: "partial",
				hideWhenDetached: !1
			});
		});
		return Vi(() => {
			pd(window, "scroll", (e) => {
				e.target?.contains(i.trigger.value) && i.onClose();
			}, { capture: !0 }), pd(window, Av, i.onClose);
		}), (e, t) => (U(), G(I(Ff), {
			"as-child": "",
			"disable-outside-pointer-events": !1,
			onEscapeKeyDown: t[0] ||= (e) => r("escapeKeyDown", e),
			onPointerDownOutside: t[1] ||= (e) => {
				I(i).disableClosingTrigger.value && I(i).trigger.value?.contains(e.target) && e.preventDefault(), r("pointerDownOutside", e);
			},
			onFocusOutside: t[2] ||= Wl(() => {}, ["prevent"]),
			onDismiss: t[3] ||= (e) => I(i).onClose()
		}, {
			default: R(() => [q(I(Dg), X({
				ref: I(o),
				"data-state": I(i).stateAttribute.value
			}, {
				...e.$attrs,
				...l.value
			}, { style: {
				"--reka-tooltip-content-transform-origin": "var(--reka-popper-transform-origin)",
				"--reka-tooltip-content-available-width": "var(--reka-popper-available-width)",
				"--reka-tooltip-content-available-height": "var(--reka-popper-available-height)",
				"--reka-tooltip-trigger-width": "var(--reka-popper-anchor-width)",
				"--reka-tooltip-trigger-height": "var(--reka-popper-anchor-height)"
			} }), {
				default: R(() => [V(e.$slots, "default"), q(I(bp), {
					id: I(i).contentId,
					role: "tooltip"
				}, {
					default: R(() => [ps(P(c.value), 1)]),
					_: 1
				}, 8, ["id"])]),
				_: 3
			}, 16, ["data-state"])]),
			_: 3
		}));
	}
}), Fv = /* @__PURE__ */ B({
	__name: "TooltipContentHoverable",
	props: {
		ariaLabel: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		}
	},
	setup(e) {
		let t = Ud(e), { forwardRef: n, currentElement: r } = $(), { trigger: i, onClose: a } = jv(), o = Dv(), { isPointerInTransit: s, onPointerExit: c } = Kd(i, r);
		return o.isPointerInTransitRef = s, c(() => {
			a();
		}), (e, r) => (U(), G(Pv, X({ ref: I(n) }, I(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Iv = /* @__PURE__ */ B({
	__name: "TooltipContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		ariaLabel: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		}
	},
	emits: ["escapeKeyDown", "pointerDownOutside"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = jv(), a = Wd(n, r), { forwardRef: o } = $();
		return (e, t) => (U(), G(I(bf), { present: e.forceMount || I(i).open.value }, {
			default: R(() => [(U(), G(ea(I(i).disableHoverableContent.value ? Pv : Fv), X({ ref: I(o) }, I(a)), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), Lv = /* @__PURE__ */ B({
	__name: "TooltipPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (U(), G(I(hp), N(J(t)), {
			default: R(() => [V(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Rv = /* @__PURE__ */ B({
	__name: "TooltipTrigger",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = jv(), r = Dv();
		n.contentId ||= df(void 0, "reka-tooltip-content");
		let { forwardRef: i, currentElement: a } = $(), o = /* @__PURE__ */ F(!1), s = /* @__PURE__ */ F(!1), c = Z(() => n.disabled.value ? {} : {
			click: h,
			focus: p,
			pointermove: d,
			pointerleave: f,
			pointerdown: u,
			blur: m
		});
		Vi(() => {
			n.onTriggerChange(a.value);
		});
		function l() {
			setTimeout(() => {
				o.value = !1;
			}, 1);
		}
		function u() {
			n.open && !n.disableClosingTrigger.value && n.onClose(), o.value = !0, document.addEventListener("pointerup", l, { once: !0 });
		}
		function d(e) {
			e.pointerType !== "touch" && !s.value && !r.isPointerInTransitRef.value && (n.onTriggerEnter(), s.value = !0);
		}
		function f() {
			n.onTriggerLeave(), s.value = !1;
		}
		function p(e) {
			o.value || n.ignoreNonKeyboardFocus.value && !e.target.matches?.(":focus-visible") || n.onOpen();
		}
		function m() {
			n.onClose();
		}
		function h() {
			n.disableClosingTrigger.value || n.onClose();
		}
		return (e, r) => (U(), G(I(dm), {
			"as-child": "",
			reference: e.reference
		}, {
			default: R(() => [q(I(Cf), X({
				ref: I(i),
				"aria-describedby": I(n).open.value ? I(n).contentId : void 0,
				"data-state": I(n).stateAttribute.value,
				as: e.as,
				"as-child": t.asChild,
				"data-grace-area-trigger": ""
			}, sa(c.value)), {
				default: R(() => [V(e.$slots, "default")]),
				_: 3
			}, 16, [
				"aria-describedby",
				"data-state",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["reference"]));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/composables/useAutofocusOnOpen.ts
function zv(e, t) {
	typeof window > "u" || z(() => fn(e), async (e) => {
		e && (await L(), requestAnimationFrame(() => {
			let e = t();
			if (!e) return;
			let n = e.querySelector("[autofocus]");
			if (!n) return;
			let r = n.matches(Bv) ? n : n.querySelector(Bv);
			if (r && (r.focus(), r instanceof HTMLInputElement || r instanceof HTMLTextAreaElement)) try {
				r.select();
			} catch {}
		}));
	}, { immediate: !0 });
}
var Bv = [
	"input:not([disabled]):not([type=\"hidden\"])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"button:not([disabled])",
	"a[href]",
	"[tabindex]:not([tabindex=\"-1\"])",
	"[contenteditable=\"true\"]",
	"[contenteditable=\"\"]"
].join(","), Vv = Symbol.for("frappe-ui:portal-target");
function Hv(e) {
	let t = gr(Vv, void 0);
	return Z(() => fn(e) ?? fn(t));
}
//#endregion
//#region src/shims/vue-router.js
var Uv = null;
function Wv(e) {
	Uv = e;
}
function Gv() {
	return Uv;
}
function Kv(e) {
	return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}
function qv(e) {
	let t = Z(() => Uv.resolve(e.to));
	return {
		route: t,
		href: Z(() => t.value.href),
		isActive: Z(() => !1),
		isExactActive: Z(() => !1),
		navigate(t) {
			if (!(t && Kv(t))) return t?.preventDefault(), Uv[e.replace ? "replace" : "push"](e.to);
		}
	};
}
var Jv = /* @__PURE__ */ B({
	name: "RouterLink",
	props: {
		to: {
			type: [String, Object],
			required: !0
		},
		replace: Boolean
	},
	setup(e, { slots: t, attrs: n }) {
		let r = qv(e);
		return () => Q("a", {
			...n,
			href: r.href.value,
			onClick: r.navigate
		}, t.default?.());
	}
});
function Yv(e) {
	let t = Uv.beforeEach((t, n) => e(t, n));
	return Cs() && Gi(t), t;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Spinner/Spinner.vue?vue&type=script&setup=true&lang.ts
var Xv = /*@__PURE__*/ B({
	__name: "Spinner",
	props: {
		size: {},
		theme: {},
		track: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, n = {
			xs: {
				px: 12,
				thickness: 1.5,
				inset: .9
			},
			sm: {
				px: 14,
				thickness: 2,
				inset: 1.05
			},
			md: {
				px: 16,
				thickness: 2,
				inset: 1.2
			},
			lg: {
				px: 20,
				thickness: 2,
				inset: 1.5
			}
		}, r = Z(() => t.theme == null ? null : {
			gray: "text-ink-gray-8",
			red: "text-ink-red-7"
		}[t.theme]), i = Z(() => {
			let e = t.size == null ? void 0 : n[t.size];
			if (e) return {
				width: `${e.px}px`,
				height: `${e.px}px`,
				"--fui-spinner-thickness": `${e.thickness}px`,
				"--fui-spinner-mask-thickness": `${e.thickness}px`,
				"--fui-spinner-inset": `${e.inset}px`
			};
		});
		return (t, n) => (U(), W("svg", {
			class: M(["fui-spinner inline-block shrink-0", [r.value, { "fui-spinner--track": e.track }]]),
			width: "16",
			height: "16",
			role: "status",
			"aria-label": "Loading",
			style: fe(i.value)
		}, null, 6));
	}
}), Zv = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Qv = /*#__PURE__*/ Zv(Xv, [["__scopeId", "data-v-5510a585"]]), $v = {
	key: 1,
	"data-slot": "bubble",
	class: "rounded-4 bg-surface-gray-10 px-2 py-1 text-xs text-ink-base shadow-xl"
}, ey = /* @__PURE__ */ B({
	__name: "TooltipBubble",
	props: {
		side: { default: "top" },
		offset: { default: 4 },
		text: {},
		bare: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = Hv();
		return (n, r) => (U(), G(I(Lv), { to: I(t) }, {
			default: R(() => [q(I(Iv), {
				"data-slot": "content",
				side: e.side,
				"side-offset": e.offset,
				class: "z-[100]"
			}, {
				default: R(() => [e.bare ? V(n.$slots, "content", { key: 0 }) : (U(), W("div", $v, [V(n.$slots, "content", {}, () => [ps(P(e.text), 1)])])), q(I(Ev), {
					"data-slot": "arrow",
					class: "fill-surface-gray-10",
					width: 8,
					height: 4
				})]),
				_: 3
			}, 8, ["side", "side-offset"])]),
			_: 3
		}, 8, ["to"]));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/iconString.ts
function ty(e) {
	return typeof e == "string" && e.startsWith("lucide-");
}
function ny(e) {
	return typeof e != "string" || !e || e.startsWith("lucide-") ? !1 : !/[a-zA-Z0-9]/.test(e);
}
function ry(e, t, n) {
	typeof n != "string" || !n || ty(n) || ny(n);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/composables/useSlotTick.ts
var iy = /* @__PURE__ */ new WeakMap();
function ay() {
	let e = Cs();
	if (!e) return /* @__PURE__ */ cn(0);
	let t = iy.get(e);
	if (t) return t;
	let n = /* @__PURE__ */ cn(0);
	return Hi(() => {
		n.value++;
	}), iy.set(e, n), n;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/composables/useReactiveSlots.ts
function oy() {
	let e = ba(), t = ay();
	return new Proxy(e, {
		get(e, n, r) {
			return t.value, Reflect.get(e, n, r);
		},
		has(e, n) {
			return t.value, Reflect.has(e, n);
		},
		ownKeys(e) {
			return t.value, Reflect.ownKeys(e);
		}
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Button/types.ts
var sy = {
	type: [
		String,
		Object,
		Function
	],
	default: void 0
}, cy = /* @__PURE__ */ B({
	name: "Button",
	inheritAttrs: !1,
	props: {
		theme: {
			type: String,
			default: "gray"
		},
		size: {
			type: String,
			default: "sm"
		},
		variant: {
			type: String,
			default: "subtle"
		},
		label: {
			type: String,
			default: void 0
		},
		icon: sy,
		iconLeft: sy,
		iconRight: sy,
		tooltip: {
			type: String,
			default: void 0
		},
		loading: {
			type: Boolean,
			default: !1
		},
		loadingText: {
			type: String,
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		route: {
			type: [String, Object],
			default: void 0
		},
		href: {
			type: String,
			default: void 0
		},
		type: {
			type: String,
			default: "button"
		}
	},
	slots: Object,
	setup(e, { attrs: t, slots: n }) {
		let r = oy();
		br(() => {
			ry("Button", "icon", e.icon), ry("Button", "iconLeft", e.iconLeft), ry("Button", "iconRight", e.iconRight);
		});
		let i = Z(() => e.disabled || e.loading), a = Z(() => !!e.tooltip?.length), o = Dv(null), s = Z(() => r.default), c = Z(() => {
			let e = s.value?.();
			if (!Array.isArray(e)) return !1;
			let t = e[0]?.type?.name;
			return typeof t == "string" && t.startsWith("lucide-");
		}), l = Z(() => !!e.icon || !!r.icon || c.value), u = Z(() => ({
			xs: "h-3.5",
			sm: "h-4",
			md: "h-4.5",
			lg: "h-5"
		})[e.size]), d = Z(() => ({
			xs: "size-3.5",
			sm: "size-4",
			md: "size-4.5",
			lg: "size-5"
		})[e.size]), f = Z(() => {
			let e = t["data-state"];
			return e === "open" || e === "active";
		}), p = Z(() => {
			let t = {
				gray: "text-ink-base bg-surface-gray-10 hover:bg-surface-gray-9 active:bg-surface-gray-8",
				blue: "text-ink-base bg-surface-blue-6 hover:bg-surface-blue-7 active:bg-surface-blue-8",
				green: "text-ink-base bg-surface-green-7 hover:bg-surface-green-8 active:bg-surface-green-9",
				red: "text-ink-base dark:text-ink-red-9 bg-surface-red-7 hover:bg-surface-red-8 active:bg-surface-red-9"
			}[e.theme], n = {
				gray: "text-ink-gray-8 bg-surface-gray-2 hover:bg-surface-gray-3 active:bg-surface-gray-4",
				blue: "text-ink-blue-5 bg-surface-blue-2 hover:bg-surface-blue-3 active:bg-surface-blue-4",
				green: "text-ink-green-8 bg-surface-green-2 hover:bg-surface-green-3 active:bg-surface-green-4",
				red: "text-ink-red-7 bg-surface-red-2 hover:bg-surface-red-3 active:bg-surface-red-4"
			}[e.theme], r = {
				gray: "text-ink-gray-8 bg-surface-base border border-outline-gray-2 hover:border-outline-gray-3 active:border-outline-gray-3 active:bg-surface-gray-4",
				blue: "text-ink-blue-5 bg-surface-base border border-outline-blue-1 hover:border-outline-blue-4 active:border-outline-blue-4 active:bg-surface-blue-4",
				green: "text-ink-green-8 bg-surface-base border border-outline-green-3 hover:border-outline-green-5 active:border-outline-green-5 active:bg-surface-green-4",
				red: "text-ink-red-7 bg-surface-base border border-outline-red-1 hover:border-outline-red-3 active:border-outline-red-3 active:bg-surface-red-3"
			}[e.theme], i = {
				gray: "text-ink-gray-8 bg-transparent hover:bg-surface-gray-3 active:bg-surface-gray-4",
				blue: "text-ink-blue-5 bg-transparent hover:bg-surface-blue-3 active:bg-surface-blue-4",
				green: "text-ink-green-8 bg-transparent hover:bg-surface-green-3 active:bg-surface-green-4",
				red: "text-ink-red-7 bg-transparent hover:bg-surface-red-3 active:bg-surface-red-4"
			}[e.theme], a = {
				gray: "",
				blue: "focus-visible:focus-ring-blue",
				green: "focus-visible:focus-ring-green",
				red: "focus-visible:focus-ring-red"
			}[e.theme], o = {
				subtle: n,
				solid: t,
				outline: r,
				ghost: i
			}[e.variant], s = `${e.theme}-${e.variant}`, c = {
				"gray-solid": "bg-surface-gray-2 text-ink-gray-4",
				"gray-subtle": "bg-surface-gray-2 text-ink-gray-4",
				"gray-outline": "bg-surface-gray-2 text-ink-gray-4 border border-outline-gray-2",
				"gray-ghost": "text-ink-gray-4",
				"blue-solid": "bg-surface-blue-4 text-ink-base",
				"blue-subtle": "bg-surface-blue-2 text-ink-blue-link",
				"blue-outline": "bg-surface-blue-2 text-ink-blue-link border border-outline-blue-1",
				"blue-ghost": "text-ink-blue-link",
				"green-solid": "bg-surface-green-2 text-ink-green-4",
				"green-subtle": "bg-surface-green-2 text-ink-green-4",
				"green-outline": "bg-surface-green-2 text-ink-green-4 border border-outline-green-3",
				"green-ghost": "text-ink-green-4",
				"red-solid": "bg-surface-red-2 text-ink-red-4",
				"red-subtle": "bg-surface-red-2 text-ink-red-4",
				"red-outline": "bg-surface-red-2 text-ink-red-4 border border-outline-red-1",
				"red-ghost": "text-ink-red-4"
			}[s], u = {
				"gray-solid": "text-ink-base bg-surface-gray-8",
				"gray-subtle": "text-ink-gray-8 bg-surface-gray-4",
				"gray-outline": "text-ink-gray-8 bg-surface-gray-4 border border-outline-gray-3",
				"gray-ghost": "text-ink-gray-8 bg-surface-gray-4",
				"blue-solid": "text-ink-base bg-surface-blue-8",
				"blue-subtle": "text-ink-blue-5 bg-surface-blue-4",
				"blue-outline": "text-ink-blue-5 bg-surface-blue-4 border border-outline-blue-4",
				"blue-ghost": "text-ink-blue-5 bg-surface-blue-4",
				"green-solid": "text-ink-base bg-surface-green-9",
				"green-subtle": "text-ink-green-8 bg-surface-green-4",
				"green-outline": "text-ink-green-8 bg-surface-green-4 border border-outline-green-5",
				"green-ghost": "text-ink-green-8 bg-surface-green-4",
				"red-solid": "text-ink-base bg-surface-red-9",
				"red-subtle": "text-ink-red-7 bg-surface-red-4",
				"red-outline": "text-ink-red-7 bg-surface-red-3 border border-outline-red-3",
				"red-ghost": "text-ink-red-7 bg-surface-red-4"
			}[s], d = e.disabled ? c : f.value ? u : o, p = l.value ? {
				xs: "h-6 w-6 rounded-3",
				sm: "h-7 w-7 rounded-4",
				md: "h-8 w-8 rounded-4",
				lg: "h-10 w-10 rounded-5"
			}[e.size] : {
				xs: "h-6 text-xs px-1.5 rounded-3",
				sm: "h-7 text-base px-2 rounded-4",
				md: "h-8 text-base-medium px-2.5 rounded-4",
				lg: "h-10 text-lg-medium px-3 rounded-5"
			}[e.size];
			return [
				"inline-flex items-center justify-center gap-2 transition-colors shrink-0",
				d,
				e.loading && !e.disabled ? "pointer-events-none" : "",
				a,
				p
			];
		}), m = Z(() => !i.value && e.route ? {
			is: Jv,
			props: { to: e.route }
		} : !i.value && e.href ? {
			is: "a",
			props: {
				href: e.href,
				target: "_blank",
				rel: "noreferrer noopener"
			}
		} : {
			is: "button",
			props: {
				type: e.type,
				disabled: i.value
			}
		});
		function h(e, t) {
			return e ? typeof e == "string" ? e.startsWith("lucide-") ? Q("span", {
				class: [e, d.value],
				"aria-hidden": "true"
			}) : null : Q(e, { class: u.value }) : null;
		}
		function g() {
			return e.loading ? Q(Qv, { class: {
				"size-3.5": e.size === "xs",
				"size-4": e.size === "sm",
				"size-4.5": e.size === "md",
				"size-5": e.size === "lg"
			} }) : r.prefix ? r.prefix() : h(e.iconLeft, "iconLeft");
		}
		function _() {
			return e.loading && e.loadingText ? e.loadingText : l.value && !e.loading ? e.icon ? h(e.icon, "icon") : r.icon ? r.icon() : c.value ? Q("div", { class: u.value }, r.default?.() ?? e.label) : null : Q("span", { class: ["truncate leading-tighter", { "sr-only": l.value }] }, r.default?.() ?? e.label);
		}
		function v() {
			return r.suffix ? r.suffix() : h(e.iconRight, "iconRight");
		}
		return () => {
			let { class: n, ...r } = t, { is: i, props: s } = m.value, c = [
				g(),
				_(),
				v()
			], l = {
				...s,
				...r,
				class: [n, p.value],
				"aria-label": e.label ?? r["aria-label"],
				"aria-busy": e.loading || void 0
			}, u = typeof i == "string" ? Q(i, l, c) : Q(i, l, { default: () => c });
			if (!a.value) return u;
			let d = Q(Nv, null, { default: () => [Q(Rv, { asChild: !0 }, { default: () => u }), Q(ey, { text: e.tooltip })] });
			return o ? d : Q(kv, null, { default: () => d });
		};
	}
}), ly = ["data-position"], uy = { class: "bg-surface-elevation-1 px-4 pb-6 pt-5 sm:px-6" }, dy = { class: "flex" }, fy = { class: "w-full flex-1" }, py = {
	key: 0,
	class: "mb-6 flex items-center justify-between"
}, my = { class: "flex items-center space-x-2 flex-1" }, hy = {
	key: 0,
	class: "text-2xl-semibold leading-6 text-ink-gray-8"
}, gy = { class: "text-p-base text-ink-gray-7" }, _y = {
	key: 0,
	"data-slot": "actions",
	class: "px-4 pb-7 pt-4 sm:px-6"
}, vy = /*#__PURE__*/ Zv(/* @__PURE__ */ B({
	__name: "Dialog",
	props: {
		open: {
			type: Boolean,
			default: void 0
		},
		modelValue: {
			type: Boolean,
			default: void 0
		},
		title: {},
		message: {},
		icon: {},
		theme: {},
		size: { default: "lg" },
		position: { default: "center" },
		paddingTop: {},
		actions: {},
		dismissible: {
			type: Boolean,
			default: !0
		},
		showCloseButton: {
			type: Boolean,
			default: !0
		},
		bare: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"update:open",
		"update:modelValue",
		"close",
		"after-leave"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Hv(), a = oy(), o = Z(() => n.dismissible !== !1), s = Z(() => ({
			xs: "max-w-xs",
			sm: "max-w-sm",
			md: "max-w-md",
			lg: "max-w-lg",
			xl: "max-w-xl",
			"2xl": "max-w-2xl",
			"3xl": "max-w-3xl",
			"4xl": "max-w-4xl",
			"5xl": "max-w-5xl",
			"6xl": "max-w-6xl",
			"7xl": "max-w-7xl"
		})[n.size] || "max-w-lg"), c = Z({
			get() {
				return n.open === void 0 ? !!n.modelValue : !!n.open;
			},
			set(e) {
				r("update:open", e), r("update:modelValue", e), e || r("close");
			}
		});
		function l() {
			c.value = !1;
		}
		let u = Z(() => typeof n.icon == "string" && ty(n.icon) ? n.icon : null), d = Z(() => n.icon && typeof n.icon != "string" ? n.icon : null), f = Z(() => !!(u.value || d.value));
		br(() => {
			typeof n.icon == "string" ? ry("Dialog", "icon", n.icon) : n.icon && n.icon;
		});
		let p = Z(() => n.theme ?? null), m = Z(() => {
			let e = p.value;
			return e ? {
				amber: "bg-surface-amber-2",
				blue: "bg-surface-blue-2",
				red: "bg-surface-red-2",
				green: "bg-surface-green-2"
			}[e] : "bg-surface-gray-2";
		}), h = Z(() => {
			let e = p.value;
			return e ? {
				amber: "text-ink-amber-5",
				blue: "text-ink-blue-5",
				red: "text-ink-red-7",
				green: "text-ink-green-5"
			}[e] : "text-ink-gray-5";
		}), g = Z(() => n.paddingTop ? "" : {
			center: "justify-center",
			top: "pt-[20vh]"
		}[n.position] || "justify-center"), _ = Z(() => n.paddingTop ? { paddingTop: typeof n.paddingTop == "number" ? `${n.paddingTop}px` : n.paddingTop } : {}), v = Z(() => {
			if (n.bare) return [];
			let e = n.actions;
			return e?.length ? e.map((e) => {
				let t = /* @__PURE__ */ qt({
					...e,
					loading: !1,
					onClick: e.onClick ? async () => {
						t.loading = !0;
						try {
							await e.onClick({ close: l });
						} finally {
							t.loading = !1;
						}
					} : l
				});
				return t;
			}) : [];
		}), y = Z(() => v.value.length === 1 && [
			"xs",
			"sm",
			"md"
		].includes(n.size)), b = Z(() => !n.bare && !!(a.title || n.title)), x = /* @__PURE__ */ F(null);
		zv(c, () => x.value?.$el);
		function S(e) {
			e.target?.querySelector("[autofocus]") && e.preventDefault();
		}
		return (e, t) => (U(), G(I(Df), {
			open: c.value,
			"onUpdate:open": t[3] ||= (e) => c.value = e
		}, {
			default: R(() => [q(I(gp), { to: I(i) }, {
				default: R(() => [q(I(mp), {
					class: "fixed inset-0 z-50 bg-black-overlay-200 dark:bg-black-overlay-700 dialog-overlay outline-none",
					"data-dialog": n.title,
					onAfterLeave: t[0] ||= (t) => e.$emit("after-leave")
				}, null, 8, ["data-dialog"]), K("div", { class: M(["fixed inset-0 z-50 overflow-y-auto dialog-scroll-container", { "pointer-events-none": !c.value }]) }, [K("div", {
					class: M(["flex min-h-screen flex-col items-center px-4 py-4 text-center", g.value]),
					style: fe(_.value),
					"data-position": n.position
				}, [q(I(dp), {
					ref_key: "contentRef",
					ref: x,
					"data-slot": "content",
					class: M(["my-8 inline-block w-full transform overflow-hidden rounded-7 bg-surface-elevation-1 text-start align-middle shadow-xl dialog-content focus-visible:outline-none", s.value]),
					onOpenAutoFocus: S,
					onEscapeKeyDown: t[1] ||= (e) => {
						o.value || e.preventDefault();
					},
					onInteractOutside: t[2] ||= (e) => {
						o.value || e.preventDefault();
					}
				}, {
					default: R(() => [n.bare ? V(e.$slots, "default", {
						key: 0,
						close: l
					}, void 0, !0) : (U(), W(H, { key: 1 }, [K("div", uy, [K("div", dy, [K("div", fy, [b.value ? (U(), W("div", py, [K("div", my, [f.value ? (U(), W("div", {
						key: 0,
						"data-slot": "icon",
						class: M(["flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full", m.value])
					}, [u.value ? (U(), W("span", {
						key: 0,
						class: M([
							u.value,
							"size-4",
							h.value
						]),
						"aria-hidden": "true"
					}, null, 2)) : (U(), G(ea(d.value), {
						key: 1,
						class: M(["size-4", h.value]),
						"aria-hidden": "true"
					}, null, 8, ["class"]))], 2)) : Y("", !0), q(I(_p), {
						as: "header",
						class: "flex-1"
					}, {
						default: R(() => [V(e.$slots, "title", { close: l }, () => [n.title ? (U(), W("h3", hy, P(n.title), 1)) : Y("", !0)], !0)]),
						_: 3
					})]), n.showCloseButton ? (U(), G(I(Of), {
						key: 0,
						"as-child": ""
					}, {
						default: R(() => [q(I(cy), {
							variant: "ghost",
							label: "Close"
						}, {
							icon: R(() => [...t[4] ||= [K("span", { class: "lucide-x size-4 text-ink-gray-9" }, null, -1)]]),
							_: 1
						})]),
						_: 1
					})) : Y("", !0)])) : Y("", !0), V(e.$slots, "default", { close: l }, () => [n.message ? (U(), G(I(fp), {
						key: 0,
						"as-child": ""
					}, {
						default: R(() => [K("p", gy, P(n.message), 1)]),
						_: 1
					})) : Y("", !0)], !0)])])]), v.value.length || e.$slots.actions ? (U(), W("div", _y, [V(e.$slots, "actions", N(J({
						close: l,
						actions: v.value
					})), () => [K("div", { class: M(y.value ? "" : "flex justify-end gap-2") }, [(U(!0), W(H, null, ia(v.value, (e) => (U(), G(I(cy), X({
						key: e.label,
						class: y.value ? "w-full" : "",
						disabled: e.disabled
					}, { ref_for: !0 }, e), {
						default: R(() => [ps(P(e.label), 1)]),
						_: 2
					}, 1040, ["class", "disabled"]))), 128))], 2)], !0)])) : Y("", !0)], 64)), n.showCloseButton && !b.value && !n.bare ? (U(), G(I(Of), {
						key: 2,
						"as-child": ""
					}, {
						default: R(() => [q(I(cy), {
							class: "absolute right-4 top-4 z-10",
							variant: "ghost",
							label: "Close"
						}, {
							icon: R(() => [...t[5] ||= [K("span", { class: "lucide-x size-4 text-ink-gray-9" }, null, -1)]]),
							_: 1
						})]),
						_: 1
					})) : Y("", !0)]),
					_: 3
				}, 8, ["class"])], 14, ly)], 2)]),
				_: 3
			}, 8, ["to"])]),
			_: 3
		}, 8, ["open"]));
	}
}), [["__scopeId", "data-v-83aeaf30"]]);
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/useId.ts
function yy() {
	return "frappe-ui-" + ti();
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/resolvePropValue.ts
function by(e, t, n, r) {
	return t !== void 0 && Object.prototype.hasOwnProperty.call(e, t) ? e[t] : (xy(e, t, n, r), e[n]);
}
function xy(e, t, n, { component: r, prop: i }) {}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/errorLines.ts
function Sy(e) {
	if (!e) return [];
	if (typeof e == "string") return [e];
	if (Array.isArray(e)) return e.filter(Boolean).map(String);
	let t = e.messages;
	if (Array.isArray(t) && t.length) {
		let e = t.filter(Boolean).map(String);
		if (e.length) return e;
	} else if (typeof t == "string" && t) return [t];
	return e.message ? [e.message] : [];
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/composables/useInputLabeling.ts
function Cy(e, t = {}) {
	let n = yy(), r = Z(() => e.id ?? n), i = Z(() => `${r.value}-label`), a = Z(() => `${r.value}-description`), o = Z(() => `${r.value}-error`), s = Z(() => Sy(e.error)), c = Z(() => s.value.length > 0), l = Z(() => !!e.description && !c.value), u = ay(), d = Z(() => (u.value, l.value || !!t.hasDescriptionSlot?.())), f = Z(() => {
		let e = [];
		return d.value && e.push(a.value), c.value && e.push(o.value), e.length ? e.join(" ") : void 0;
	});
	return {
		inputId: r,
		labelId: i,
		descriptionId: a,
		errorMessageId: o,
		labelledBy: Z(() => (u.value, e.label || t.hasLabelSlot?.() ? i.value : void 0)),
		describedBy: f,
		hasError: c,
		errorLines: s,
		showDescription: l,
		rendersDescription: d,
		dataAttrs: Z(() => {
			let n = t.size?.(), r = t.variant?.(), i = t.disabled?.(), a = t.state?.(), o = { "data-state": c.value ? "invalid" : a ?? "valid" };
			return n && (o["data-size"] = n), r && (o["data-variant"] = r), i && (o["data-disabled"] = "true"), e.required && (o["data-required"] = "true"), o;
		})
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/InputLabeling/RequiredIndicator.vue
var wy = /* @__PURE__ */ B({
	__name: "RequiredIndicator",
	props: { required: { type: Boolean } },
	setup(e) {
		return (t, n) => e.required ? (U(), W(H, { key: 0 }, [n[0] ||= K("span", {
			class: "text-ink-red-5 select-none",
			"aria-hidden": "true"
		}, "*", -1), n[1] ||= K("span", { class: "sr-only" }, "(required)", -1)], 64)) : Y("", !0);
	}
}), Ty = ["id", "for"], Ey = /* @__PURE__ */ B({
	__name: "InputLabel",
	props: {
		id: {},
		forId: {},
		label: {},
		required: { type: Boolean },
		color: { default: "gray-6" },
		disabled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = Z(() => ["block text-sm leading-tighter", t.disabled ? "text-ink-gray-4" : t.color === "gray-7" ? "text-ink-gray-7" : "text-ink-gray-6"]);
		return (t, r) => e.label || t.$slots.default ? (U(), W("label", {
			key: 0,
			id: e.id,
			for: e.forId,
			"data-slot": "label",
			class: M(n.value)
		}, [t.$slots.default ? V(t.$slots, "default", {
			key: 0,
			required: !!e.required
		}) : (U(), W(H, { key: 1 }, [ps(P(e.label) + " ", 1), q(wy, { required: e.required }, null, 8, ["required"])], 64))], 10, Ty)) : Y("", !0);
	}
}), Dy = ["id"], Oy = /* @__PURE__ */ B({
	__name: "InputDescription",
	props: {
		id: {},
		description: {},
		disabled: { type: Boolean }
	},
	setup(e) {
		return (t, n) => t.$slots.default || e.description ? (U(), W("p", {
			key: 0,
			id: e.id,
			"data-slot": "description",
			class: M(["text-p-sm", e.disabled ? "text-ink-gray-4" : "text-ink-gray-6"])
		}, [V(t.$slots, "default", {}, () => [ps(P(e.description), 1)])], 10, Dy)) : Y("", !0);
	}
}), ky = ["id"], Ay = /* @__PURE__ */ B({
	__name: "InputError",
	props: {
		id: {},
		lines: {}
	},
	setup(e) {
		return (t, n) => e.lines.length ? (U(), W("div", {
			key: 0,
			id: e.id,
			"data-slot": "error",
			role: "alert",
			class: "text-p-sm whitespace-pre-line text-ink-red-5"
		}, P(e.lines.join("\n")), 9, ky)) : Y("", !0);
	}
}), jy = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "LabelingWrapper",
	props: {
		enabled: { type: Boolean },
		wrapperClass: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		wrapperStyle: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		return (t, n) => e.enabled ? (U(), W("div", {
			key: 0,
			class: M(e.wrapperClass),
			style: fe(e.wrapperStyle)
		}, [V(t.$slots, "default")], 6)) : V(t.$slots, "default", { key: 1 });
	}
}), My = [
	"type",
	"placeholder",
	"disabled",
	"id",
	"value",
	"required",
	"aria-required",
	"aria-invalid",
	"aria-errormessage",
	"aria-describedby"
], Ny = "sm", Py = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "TextInput",
	props: {
		type: { default: "text" },
		size: { default: "sm" },
		variant: { default: "subtle" },
		placeholder: {},
		disabled: { type: Boolean },
		modelValue: {},
		debounce: {},
		label: {},
		description: {},
		error: {},
		required: { type: Boolean },
		id: {}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = {
			component: "TextInput",
			prop: "size"
		}, a = {
			xs: "text-xs rounded-3 h-6",
			sm: "text-base rounded-4 h-7",
			md: "text-base rounded-4 h-8",
			lg: "text-lg rounded-5 h-10"
		}, o = {
			xs: "ps-1.5",
			sm: "ps-2",
			md: "ps-2.5",
			lg: "ps-3"
		}, s = {
			xs: "pe-1.5",
			sm: "pe-2",
			md: "pe-2.5",
			lg: "pe-3"
		}, c = n, l = oy();
		ba();
		let u = xa(), d = Z(() => Object.fromEntries(Object.entries(u).filter(([e]) => e !== "class" && e !== "style"))), { inputId: f, labelId: p, descriptionId: m, errorMessageId: h, describedBy: g, hasError: _, errorLines: v, showDescription: y, dataAttrs: b } = Cy(r, {
			size: () => r.size,
			variant: () => r.variant,
			disabled: () => r.disabled,
			hasLabelSlot: () => !!l.label,
			hasDescriptionSlot: () => !!l.description
		}), x = Z(() => !!(r.label || r.description || _.value || l.label || l.description)), S = /* @__PURE__ */ F(null);
		function C(e) {
			S.value?.focus(e);
		}
		t({
			focus: C,
			get inputElement() {
				return S.value;
			}
		});
		let w = Z(() => r.disabled ? "text-ink-gray-5" : "text-ink-gray-8"), T = Z(() => {
			let e = {
				xs: [
					"py-1",
					l.prefix ? "ps-7" : "ps-1.5",
					l.suffix ? "pe-7" : "pe-1.5"
				],
				sm: [
					"py-1.5",
					l.prefix ? "ps-8" : "ps-2",
					l.suffix ? "pe-8" : "pe-2"
				],
				md: [
					"py-1.5",
					l.prefix ? "ps-9" : "ps-2.5",
					l.suffix ? "pe-9" : "pe-2.5"
				],
				lg: [
					"py-1.5",
					l.prefix ? "ps-10" : "ps-3",
					l.suffix ? "pe-10" : "pe-3"
				]
			}, t = by(a, r.size, Ny, i), n = by(e, r.size, Ny, i), o = r.disabled ? "disabled" : r.variant;
			return [
				t,
				n,
				{
					subtle: "border border-[--surface-gray-2] bg-surface-gray-2 placeholder-ink-gray-4 hover:border-outline-elevation-2 hover:bg-surface-gray-3 focus:bg-surface-base focus:border-outline-gray-4 focus:shadow-sm focus:ring-0",
					outline: "border border-outline-gray-2 bg-surface-base placeholder-ink-gray-4 hover:border-outline-gray-3 hover:shadow-sm focus:bg-surface-base focus:border-outline-gray-4 focus:shadow-sm focus:ring-0",
					disabled: ["border bg-surface-gray-1 placeholder-ink-gray-3", r.variant === "outline" ? "border-outline-gray-2" : "border-transparent"],
					ghost: "border-0 bg-transparent focus:ring-0 focus-visible:outline-none"
				}[o],
				w.value,
				"leading-tighter transition-colors w-full dark:[color-scheme:dark]"
			];
		}), E = Z(() => by(o, r.size, Ny, i)), D = Z(() => by(s, r.size, Ny, i)), ee = (e) => {
			c("update:modelValue", e);
		};
		r.debounce && (ee = mu(ee, r.debounce));
		let O = (e) => {
			ee(e.target.value);
		};
		return (t, n) => (U(), G(jy, {
			enabled: x.value,
			"wrapper-class": ["space-y-1.5", I(u).class],
			"wrapper-style": I(u).style
		}, {
			default: R(() => [
				r.label || t.$slots.label ? (U(), G(Ey, {
					key: 0,
					id: I(p),
					"for-id": I(f),
					label: r.label,
					required: r.required
				}, aa({ _: 2 }, [t.$slots.label ? {
					name: "default",
					fn: R((e) => [V(t.$slots, "label", N(J(e)))]),
					key: "0"
				} : void 0]), 1032, [
					"id",
					"for-id",
					"label",
					"required"
				])) : Y("", !0),
				K("div", {
					class: M(["relative flex items-center", x.value ? null : I(u).class]),
					style: fe(x.value ? null : I(u).style)
				}, [
					t.$slots.prefix ? (U(), W("div", {
						key: 0,
						class: M([
							"absolute inset-y-0 start-0 flex items-center",
							w.value,
							I(E)
						])
					}, [V(t.$slots, "prefix")], 2)) : Y("", !0),
					K("input", X({
						ref_key: "inputRef",
						ref: S,
						type: e.type,
						placeholder: e.placeholder,
						class: T.value,
						disabled: e.disabled,
						id: I(f),
						value: e.modelValue,
						required: e.required,
						"aria-required": e.required || void 0,
						"aria-invalid": I(_) || void 0,
						"aria-errormessage": I(_) ? I(h) : void 0,
						"aria-describedby": I(g),
						"data-slot": "control",
						autocomplete: "off"
					}, {
						...I(b),
						...d.value
					}, {
						onInput: n[0] ||= (...e) => I(O) && I(O)(...e),
						onChange: n[1] ||= (...e) => I(O) && I(O)(...e)
					}), null, 16, My),
					t.$slots.suffix ? (U(), W("div", {
						key: 1,
						class: M([
							"absolute inset-y-0 end-0 flex items-center",
							w.value,
							I(D)
						])
					}, [V(t.$slots, "suffix")], 2)) : Y("", !0)
				], 6),
				I(y) || t.$slots.description ? (U(), G(Oy, {
					key: 1,
					id: I(m),
					description: r.description
				}, {
					default: R(() => [t.$slots.description ? V(t.$slots, "description", { key: 0 }) : Y("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : Y("", !0),
				I(_) ? (U(), G(Ay, {
					key: 2,
					id: I(h),
					lines: I(v)
				}, null, 8, ["id", "lines"])) : Y("", !0)
			]),
			_: 3
		}, 8, [
			"enabled",
			"wrapper-class",
			"wrapper-style"
		]));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/shared/selection/useEmptyValueMapping.ts
function Fy(e, t) {
	function n(n) {
		return n.value === "" ? `${t}${fn(e).indexOf(n)}` : n.value;
	}
	function r(t) {
		return fn(e).find((e) => n(e) === t)?.value ?? t;
	}
	return {
		toInternal: n,
		toExternal: r
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/vnode.ts
function Iy(e) {
	return e == null || typeof e == "boolean" ? [] : Array.isArray(e) ? e : [e];
}
function Ly(e) {
	return Iy(e).some((e) => e == null || typeof e == "boolean" ? !1 : Array.isArray(e) ? Ly(e) : typeof e == "string" ? e.trim().length > 0 : typeof e == "number" ? !0 : !os(e) || e.type === Qo ? !1 : e.type === Zo ? String(e.children ?? "").trim().length > 0 : e.type !== H || Ly(e.children));
}
function Ry(e) {
	for (let t of Iy(e)) {
		if (Array.isArray(t)) {
			let e = Ry(t);
			if (e) return e;
			continue;
		}
		if (os(t) && t.type !== Qo) {
			if (t.type === Zo) {
				if (String(t.children ?? "").trim().length > 0) return t;
				continue;
			}
			if (t.type === H) {
				let e = Ry(t.children);
				if (e) return e;
				continue;
			}
			return t;
		}
	}
	return null;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/ItemListRow/ItemListRow.vue?vue&type=script&setup=true&lang.ts
var zy = {
	key: 0,
	"data-slot": "item-prefix",
	class: "flex shrink-0 items-center justify-center"
}, By = {
	"data-slot": "item-label",
	class: "min-w-0 flex-1 leading-tighter"
}, Vy = {
	key: 1,
	"data-slot": "item-suffix",
	class: "flex shrink-0 items-center justify-center"
}, Hy = /* @__PURE__ */ B({
	__name: "ItemListRow",
	props: {
		as: { default: "div" },
		size: { default: "sm" },
		active: {
			type: Boolean,
			default: !1
		},
		selected: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, n = Z(() => t.active || t.selected), r = {
			xs: "min-h-6 px-1.5 py-1 text-xs",
			sm: "min-h-7 px-2 py-1.5 text-base",
			md: "min-h-8 px-2.5 py-1.5 text-base",
			lg: "min-h-10 px-3 py-2 text-lg"
		}, i = Z(() => by(r, t.size, "sm", {
			component: "ItemListRow",
			prop: "size"
		})), a = Z(() => t.disabled ? "cursor-not-allowed text-ink-gray-4" : n.value ? "bg-surface-gray-3 text-ink-gray-8" : "text-ink-gray-7");
		return (t, r) => (U(), G(ea(e.as), {
			"data-slot": "item-list-row",
			"data-size": e.size,
			"data-state": n.value ? "active" : "inactive",
			"data-disabled": e.disabled ? "" : void 0,
			class: M([
				"flex w-full items-center gap-2 rounded-4 transition-colors",
				i.value,
				a.value
			])
		}, {
			default: R(() => [
				I(Ly)(t.$slots.prefix?.()) ? (U(), W("div", zy, [V(t.$slots, "prefix")])) : Y("", !0),
				K("div", By, [V(t.$slots, "label", {}, () => [V(t.$slots, "default")])]),
				I(Ly)(t.$slots.suffix?.()) ? (U(), W("div", Vy, [V(t.$slots, "suffix")])) : Y("", !0)
			]),
			_: 3
		}, 8, [
			"data-size",
			"data-state",
			"data-disabled",
			"class"
		]));
	}
}), Uy = {
	key: 1,
	class: "inline-flex size-4 shrink-0 items-center justify-center text-base leading-none",
	"aria-hidden": "true"
}, Wy = /* @__PURE__ */ B({
	__name: "OptionIcon",
	props: { icon: {} },
	setup(e) {
		return (t, n) => I(ty)(e.icon) ? (U(), W("span", {
			key: 0,
			class: M([e.icon, "size-4 shrink-0 text-ink-gray-6"]),
			"aria-hidden": "true"
		}, null, 2)) : I(ny)(e.icon) ? (U(), W("span", Uy, P(e.icon), 1)) : e.icon && typeof e.icon != "string" ? (U(), G(ea(e.icon), {
			key: 2,
			class: "size-4 shrink-0 text-ink-gray-6",
			"aria-hidden": "true"
		})) : Y("", !0);
	}
}), Gy = ["data-state"], Ky = "overflow-hidden rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5 will-change-[opacity]", qy = /* @__PURE__ */ B({
	__name: "PopoverPanel",
	props: { state: {} },
	setup(e) {
		return (t, n) => (U(), W("div", {
			"data-slot": "content-body",
			"data-panel": "",
			"data-motion": "instant",
			"data-state": e.state,
			class: M(Ky)
		}, [V(t.$slots, "default")], 8, Gy));
	}
}), Jy = "sm", Yy = {
	component: "Select / Combobox / MultiSelect",
	prop: "size"
}, Xy = {
	xs: "min-h-6 rounded-3 px-1.5",
	sm: "min-h-7 rounded-4 px-2",
	md: "min-h-8 rounded-4 px-2.5",
	lg: "min-h-10 rounded-5 px-3"
}, Zy = {
	xs: "text-xs",
	sm: "text-base",
	md: "text-base",
	lg: "text-lg"
}, Qy = {
	xs: "min-h-6",
	sm: "min-h-7",
	md: "min-h-8",
	lg: "min-h-10"
};
function $y(e) {
	return by(Xy, e, Jy, Yy);
}
function eb(e) {
	return by(Zy, e, Jy, Yy);
}
function tb(e) {
	return by(Qy, e, Jy, Yy);
}
function nb(e) {
	return by(rb, e, Jy, Yy);
}
var rb = {
	xs: "xs",
	sm: "sm",
	md: "md",
	lg: "lg"
};
function ib(e, t) {
	return t ? [
		"cursor-not-allowed border text-ink-gray-4",
		e === "ghost" ? "" : "bg-surface-gray-1",
		e === "outline" ? "border-outline-gray-2" : "border-transparent"
	].join(" ") : {
		subtle: "border border-[--surface-gray-2] bg-surface-gray-2 hover:border-outline-elevation-2 hover:bg-surface-gray-3",
		outline: "border border-outline-gray-2 bg-surface-base hover:border-outline-gray-3",
		ghost: "border border-transparent bg-transparent hover:bg-surface-gray-3 focus-within:bg-surface-gray-3"
	}[e];
}
var ab = "relative inline-flex items-center gap-2 text-left text-ink-gray-7 transition-[background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[state=open]:focus-ring", ob = "relative inline-flex items-center gap-2 text-left text-ink-gray-7 outline-none transition-[background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-within:focus-ring data-[state=open]:focus-ring", sb = "select-none rounded-4 border-0 text-base text-ink-gray-9 transition-colors duration-100 ease-out data-[disabled]:text-ink-gray-4 data-[highlighted]:bg-surface-alpha-gray-2 data-[state=checked]:bg-surface-gray-3 data-[highlighted]:data-[state=checked]:bg-surface-gray-4";
function cb(e, t) {
	let n = t.toLowerCase();
	return !n || e.label.toLowerCase().includes(n) || String(e.value).toLowerCase().includes(n);
}
function lb(e, t) {
	if (Array.isArray(e.options)) return e.options;
	let n = Array.isArray(e.items) ? "uses `items`. That key was renamed to `options` when `Autocomplete` was removed in 1.0.0 — rename it: `{ group, items }` → `{ group, options }`." : "needs an `options` array.";
	throw TypeError(`[${t}] grouped option "${e.group}" ${n}`);
}
function ub(e, t) {
	return { ...e ?? {} };
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Select/utils.ts
var db = "__frappe_ui_select_empty__", fb = {
	xs: "px-1.5",
	sm: "px-2",
	md: "px-2.5",
	lg: "px-3"
};
function pb(e) {
	return by(fb, e, "sm", {
		component: "Select",
		prop: "size"
	});
}
function mb(e, t) {
	return t ? [
		"cursor-not-allowed border",
		e === "ghost" ? "" : "bg-surface-gray-1",
		e === "outline" ? "border-outline-gray-2" : "border-transparent"
	].join(" ") : {
		subtle: "border border-[--surface-gray-2] bg-surface-gray-2 hover:border-outline-elevation-2 hover:bg-surface-gray-3",
		outline: "border border-outline-gray-2 bg-surface-base hover:border-outline-gray-3",
		ghost: "border border-transparent bg-transparent hover:bg-surface-gray-3 focus:bg-surface-gray-3"
	}[e];
}
var hb = "relative inline-flex items-center gap-2 text-left transition-[background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[state=open]:outline-none text-ink-gray-7 data-[placeholder]:text-ink-gray-4 data-[disabled]:text-ink-gray-4", gb = { class: "grid min-w-0 text-left truncate" }, _b = ["data-width-text"], vb = {
	key: 0,
	"data-slot": "empty",
	class: "px-2 py-1.5 text-base text-ink-gray-5"
}, yb = { class: "truncate leading-tighter" }, bb = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, xb = {
	key: 0,
	"data-slot": "footer"
}, Sb = /*#__PURE__*/ Zv(/* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "Select",
	props: /*@__PURE__*/ Ta({
		size: { default: "sm" },
		variant: { default: "subtle" },
		placeholder: { default: "Select option" },
		disabled: { type: Boolean },
		modelValue: {},
		open: { type: Boolean },
		options: { default: () => [] },
		emptyText: { default: "No options" },
		side: {},
		align: {},
		offset: {},
		portalTo: {},
		label: {},
		description: {},
		error: {},
		required: { type: Boolean },
		id: {}
	}, {
		modelValue: {},
		modelModifiers: {},
		open: {
			type: Boolean,
			default: !1
		},
		openModifiers: {}
	}),
	emits: ["update:modelValue", "update:open"],
	setup(e, { expose: t }) {
		let n = qa(e, "modelValue"), r = qa(e, "open"), i = e, a = Hv(() => i.portalTo), o = xa(), s = oy(), c = ri("trigger"), l = Z(() => i.side !== void 0 || i.align !== void 0 || i.offset !== void 0), u = Z(() => i.side ?? "bottom"), d = Z(() => i.align ?? "start"), f = Z(() => i.offset ?? 4), { inputId: p, labelId: m, descriptionId: h, errorMessageId: g, describedBy: _, hasError: v, errorLines: y, showDescription: b } = Cy(i, {
			size: () => i.size,
			variant: () => i.variant,
			disabled: () => i.disabled,
			hasLabelSlot: () => !!s.label,
			hasDescriptionSlot: () => !!s.description
		}), x = Z(() => !!(i.label || i.description || v.value || s.label || s.description)), S = ["name", "autocomplete"], C = Z(() => {
			let e = Object.fromEntries(S.filter((e) => e in o).map((e) => [e, o[e]]));
			return i.required && (e.required = !0), e;
		}), w = Z(() => {
			let { class: e, style: t, name: n, autocomplete: r, ...i } = o;
			return i;
		}), T = Z(() => nb(i.size)), E = Z(() => tb(i.size)), D = Z(() => pb(i.size)), ee = Z(() => [
			hb,
			$y(i.size),
			eb(i.size),
			mb(i.variant, !!i.disabled)
		]);
		function O(e) {
			if (!e) return null;
			let t = typeof e == "string" ? {
				label: e,
				value: e
			} : e;
			return t.value === void 0 || t.value === null ? null : t;
		}
		let k = Z(() => (i.options || []).map(O).filter((e) => !!e)), { toInternal: A, toExternal: te } = Fy(k, db), ne = Z(() => k.value.map((e) => ({
			option: e,
			internalValue: A(e)
		})));
		function re(e) {
			if (e === null) return;
			if (e !== "") return e;
			let t = k.value.find((e) => e.value === "");
			return t ? A(t) : e;
		}
		function ie(e) {
			return e === void 0 ? null : te(e);
		}
		let j = Z(() => n.value ?? null), ae = Z({
			get: () => re(j.value),
			set: (e) => {
				n.value = ie(e);
			}
		}), oe = Z(() => k.value.find((e) => e.value === j.value) ?? null);
		function se() {
			n.value = null;
		}
		function ce(e) {
			i.disabled && e || (r.value = e);
		}
		function le() {
			ce(!1);
		}
		function ue(e) {
			c.value?.$el?.focus(e);
		}
		let de = Z(() => ({
			open: r.value,
			disabled: !!i.disabled,
			selectedOption: oe.value,
			clear: se,
			setOpen: ce,
			close: le
		}));
		function fe(e) {
			return e === "" || e == null;
		}
		let pe = Z(() => oe.value ? fe(oe.value.value) && fe(oe.value.label) : !1), me = Z(() => pe.value ? i.placeholder : oe.value?.label || ""), he = Z(() => me.value || i.placeholder);
		function ge(e) {
			return e.slot ? `item-${e.slot}` : void 0;
		}
		function _e(e) {
			let t = ge(e);
			return !!(t && s[t]);
		}
		function ve(e) {
			return {
				item: e,
				selected: e.value === j.value
			};
		}
		function ye(e, t) {
			return `${t}:${typeof e.value}:${String(e.value)}`;
		}
		return t({
			clear: se,
			focus: ue
		}), (t, n) => (U(), G(I(jy), {
			enabled: x.value,
			"wrapper-class": ["space-y-1.5", I(o).class],
			"wrapper-style": I(o).style
		}, {
			default: R(() => [
				e.label || t.$slots.label ? (U(), G(I(Ey), {
					key: 0,
					id: I(m),
					"for-id": I(p),
					label: e.label,
					required: e.required
				}, aa({ _: 2 }, [t.$slots.label ? {
					name: "default",
					fn: R((e) => [V(t.$slots, "label", N(J(e)), void 0, !0)]),
					key: "0"
				} : void 0]), 1032, [
					"id",
					"for-id",
					"label",
					"required"
				])) : Y("", !0),
				q(I(ev), X({
					modelValue: ae.value,
					"onUpdate:modelValue": n[0] ||= (e) => ae.value = e,
					open: r.value,
					"onUpdate:open": n[1] ||= (e) => r.value = e
				}, C.value), {
					default: R(() => [q(I(yv), X({
						id: I(p),
						ref: "trigger",
						"data-slot": "trigger"
					}, w.value, {
						class: [
							ee.value,
							x.value ? "w-full" : null,
							x.value ? null : I(o).class
						],
						style: x.value ? null : I(o).style,
						disabled: e.disabled,
						"aria-invalid": I(v) || void 0,
						"aria-errormessage": I(v) ? I(g) : void 0,
						"aria-describedby": I(_),
						"aria-required": e.required || void 0,
						"data-invalid": I(v) ? "true" : void 0,
						"data-required": e.required ? "true" : void 0
					}), {
						default: R(() => [t.$slots.trigger ? (U(), W(H, { key: 0 }, [V(t.$slots, "trigger", N(J(de.value)), void 0, !0), K("div", {
							class: M(["pointer-events-none absolute inset-0 flex items-center overflow-hidden", D.value]),
							"aria-hidden": "true"
						}, [q(I(bv), {
							placeholder: e.placeholder,
							class: M(["max-w-full truncate leading-tighter opacity-0", { "text-ink-gray-4": pe.value }])
						}, {
							default: R(() => [oe.value ? (U(), W(H, { key: 0 }, [ps(P(pe.value ? e.placeholder : oe.value.label), 1)], 64)) : Y("", !0)]),
							_: 1
						}, 8, ["placeholder", "class"])], 2)], 64)) : (U(), W(H, { key: 1 }, [
							oe.value && I(s)["item-prefix"] ? V(t.$slots, "item-prefix", N(X({ key: 0 }, ve(oe.value))), void 0, !0) : oe.value?.icon ? (U(), G(Wy, {
								key: 1,
								icon: oe.value.icon
							}, null, 8, ["icon"])) : V(t.$slots, "prefix", N(X({ key: 2 }, de.value)), void 0, !0),
							K("div", gb, [q(I(bv), {
								placeholder: e.placeholder,
								class: M(["col-start-1 row-start-1 max-w-full truncate leading-tighter", { "text-ink-gray-4": pe.value }])
							}, {
								default: R(() => [oe.value ? (U(), W(H, { key: 0 }, [ps(P(pe.value ? e.placeholder : oe.value.label), 1)], 64)) : Y("", !0)]),
								_: 1
							}, 8, ["placeholder", "class"]), K("span", {
								"aria-hidden": "true",
								class: "select-trigger-sizer col-start-1 row-start-1",
								"data-width-text": he.value
							}, null, 8, _b)]),
							V(t.$slots, "suffix", N(J(de.value)), () => [n[2] ||= K("span", {
								"data-slot": "chevron",
								class: "lucide-chevron-down ml-auto size-4 shrink-0 text-ink-gray-4"
							}, null, -1)], !0)
						], 64))]),
						_: 3
					}, 16, [
						"id",
						"class",
						"style",
						"disabled",
						"aria-invalid",
						"aria-errormessage",
						"aria-describedby",
						"aria-required",
						"data-invalid",
						"data-required"
					]), q(I(vv), { to: I(a) }, {
						default: R(() => [q(I(fv), {
							"data-slot": "content",
							class: M(["z-[100] origin-[var(--reka-select-content-transform-origin)]", l.value ? "min-w-[--reka-select-trigger-width]" : null]),
							position: l.value ? "popper" : "item-aligned",
							side: u.value,
							align: d.value,
							"side-offset": f.value
						}, {
							default: R(() => [q(qy, { class: "flex flex-col" }, {
								default: R(() => [q(I(xv), { class: "flex min-h-0 flex-col p-1" }, {
									default: R(() => [k.value.length ? (U(!0), W(H, { key: 1 }, ia(ne.value, (e, r) => (U(), G(I(hv), {
										key: ye(e.option, r),
										disabled: e.option.disabled,
										value: e.internalValue,
										"data-slot": "item",
										class: M([I(sb), E.value])
									}, {
										default: R(() => [I(s).item && !_e(e.option) ? (U(), G(I(_v), {
											key: 0,
											as: "div",
											class: "w-full min-w-0"
										}, {
											default: R(() => [V(t.$slots, "item", X({ ref_for: !0 }, ve(e.option)), void 0, !0)]),
											_: 2
										}, 1024)) : (U(), G(Hy, {
											key: 1,
											size: T.value,
											selected: e.option.value === j.value,
											disabled: e.option.disabled
										}, {
											prefix: R(() => [I(s)["item-prefix"] ? V(t.$slots, "item-prefix", X({
												key: 0,
												ref_for: !0
											}, ve(e.option)), void 0, !0) : e.option.icon ? (U(), G(Wy, {
												key: 1,
												icon: e.option.icon
											}, null, 8, ["icon"])) : Y("", !0)]),
											label: R(() => [q(I(_v), {
												as: "div",
												class: "min-w-0"
											}, {
												default: R(() => [_e(e.option) ? V(t.$slots, ge(e.option), X({
													key: 0,
													ref_for: !0
												}, ve(e.option)), void 0, !0) : V(t.$slots, "item-label", X({
													key: 1,
													ref_for: !0
												}, ve(e.option)), () => [K("div", yb, P(e.option.label), 1), e.option.description ? (U(), W("div", bb, P(e.option.description), 1)) : Y("", !0)], !0)]),
												_: 2
											}, 1024)]),
											suffix: R(() => [V(t.$slots, "item-suffix", X({ ref_for: !0 }, ve(e.option)), void 0, !0), q(I(gv), { class: "ml-1 inline-flex items-center justify-center" }, {
												default: R(() => [...n[3] ||= [K("span", { class: "lucide-check size-4 text-ink-gray-6" }, null, -1)]]),
												_: 1
											})]),
											_: 2
										}, 1032, [
											"size",
											"selected",
											"disabled"
										]))]),
										_: 2
									}, 1032, [
										"disabled",
										"value",
										"class"
									]))), 128)) : (U(), W("div", vb, [V(t.$slots, "empty", {}, () => [ps(P(e.emptyText), 1)], !0)]))]),
									_: 3
								}), t.$slots.footer ? (U(), W("div", xb, [V(t.$slots, "footer", N(J(de.value)), void 0, !0)])) : Y("", !0)]),
								_: 3
							})]),
							_: 3
						}, 8, [
							"class",
							"position",
							"side",
							"align",
							"side-offset"
						])]),
						_: 3
					}, 8, ["to"])]),
					_: 3
				}, 16, ["modelValue", "open"]),
				I(b) || t.$slots.description ? (U(), G(I(Oy), {
					key: 1,
					id: I(h),
					description: e.description
				}, {
					default: R(() => [t.$slots.description ? V(t.$slots, "description", { key: 0 }, void 0, !0) : Y("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : Y("", !0),
				I(v) ? (U(), G(I(Ay), {
					key: 2,
					id: I(g),
					lines: I(y)
				}, null, 8, ["id", "lines"])) : Y("", !0)
			]),
			_: 3
		}, 8, [
			"enabled",
			"wrapper-class",
			"wrapper-style"
		]));
	}
}), [["__scopeId", "data-v-0c2baf67"]]), Cb = [
	"placeholder",
	"disabled",
	"id",
	"value",
	"rows",
	"required",
	"aria-required",
	"aria-invalid",
	"aria-errormessage",
	"aria-describedby"
], wb = "sm", Tb = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "Textarea",
	props: {
		size: { default: "sm" },
		variant: { default: "subtle" },
		placeholder: {},
		disabled: { type: Boolean },
		modelValue: {},
		debounce: {},
		rows: { default: 3 },
		label: {},
		description: {},
		error: {},
		required: { type: Boolean },
		id: {}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = {
			component: "Textarea",
			prop: "size"
		}, a = {
			xs: "text-p-sm rounded-3 min-h-8",
			sm: "text-p-sm rounded-4 min-h-9",
			md: "text-p-sm rounded-4 min-h-10",
			lg: "text-p-sm rounded-5 min-h-11"
		}, o = {
			xs: ["py-1 px-1.5"],
			sm: ["py-1.5 px-2"],
			md: ["py-1.5 px-2.5"],
			lg: ["py-1.5 px-3"]
		}, s = n, c = xa(), l = oy(), u = /* @__PURE__ */ F(null);
		ba();
		let { inputId: d, labelId: f, descriptionId: p, errorMessageId: m, describedBy: h, hasError: g, errorLines: _, showDescription: v, rendersDescription: y, dataAttrs: b } = Cy(r, {
			size: () => r.size,
			variant: () => r.variant,
			disabled: () => r.disabled,
			hasLabelSlot: () => !!l.label,
			hasDescriptionSlot: () => !!l.description
		}), x = Z(() => !!(r.label || l.label || y.value || g.value)), S = Z(() => Object.fromEntries(Object.entries(c).filter(([e]) => e !== "class" && e !== "style"))), C = Z(() => {
			let e = by(a, r.size, wb, i), t = by(o, r.size, wb, i), n = r.disabled ? "disabled" : r.variant;
			return [
				e,
				t,
				{
					subtle: "border border-[--surface-gray-2] bg-surface-gray-2 placeholder-ink-gray-4 hover:border-outline-elevation-2 hover:bg-surface-gray-3 focus:bg-surface-base focus:border-outline-gray-4 focus:shadow-sm focus:ring-0",
					outline: "border border-outline-gray-2 bg-surface-base placeholder-ink-gray-4 hover:border-outline-gray-3 hover:shadow-sm focus:bg-surface-base focus:border-outline-gray-4 focus:shadow-sm focus:ring-0",
					disabled: ["border bg-surface-gray-1 placeholder-ink-gray-3", r.variant === "outline" ? "border-outline-gray-2" : "border-transparent"],
					ghost: "border-0 bg-transparent focus:ring-0 focus-visible:outline-none"
				}[n],
				r.disabled ? "text-ink-gray-5" : "text-ink-gray-8",
				"transition-colors w-full block"
			];
		}), w = (e) => {
			s("update:modelValue", e);
		};
		r.debounce && (w = mu(w, r.debounce));
		let T = (e) => {
			w(e.target.value);
		};
		function E(e) {
			u.value?.focus(e);
		}
		return t({
			focus: E,
			get inputElement() {
				return u.value;
			}
		}), (t, n) => (U(), G(jy, {
			enabled: x.value,
			"wrapper-class": ["space-y-1.5", I(c).class],
			"wrapper-style": I(c).style
		}, {
			default: R(() => [
				r.label || t.$slots.label ? (U(), G(Ey, {
					key: 0,
					id: I(f),
					"for-id": I(d),
					label: r.label,
					required: r.required
				}, aa({ _: 2 }, [t.$slots.label ? {
					name: "default",
					fn: R((e) => [V(t.$slots, "label", N(J(e)))]),
					key: "0"
				} : void 0]), 1032, [
					"id",
					"for-id",
					"label",
					"required"
				])) : Y("", !0),
				K("textarea", X({
					ref_key: "textareaRef",
					ref: u,
					placeholder: e.placeholder,
					class: [C.value, x.value ? null : I(c).class],
					style: x.value ? null : I(c).style,
					disabled: e.disabled,
					id: I(d),
					value: e.modelValue,
					rows: e.rows,
					required: e.required,
					"aria-required": e.required || void 0,
					"aria-invalid": I(g) || void 0,
					"aria-errormessage": I(g) ? I(m) : void 0,
					"aria-describedby": I(h),
					"data-slot": "control"
				}, {
					...I(b),
					...S.value
				}, {
					onInput: n[0] ||= (...e) => I(T) && I(T)(...e),
					onChange: n[1] ||= (...e) => I(T) && I(T)(...e)
				}), null, 16, Cb),
				I(v) || t.$slots.description ? (U(), G(Oy, {
					key: 1,
					id: I(p),
					description: r.description
				}, {
					default: R(() => [t.$slots.description ? V(t.$slots, "description", { key: 0 }) : Y("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : Y("", !0),
				I(g) ? (U(), G(Ay, {
					key: 2,
					id: I(m),
					lines: I(_)
				}, null, 8, ["id", "lines"])) : Y("", !0)
			]),
			_: 3
		}, 8, [
			"enabled",
			"wrapper-class",
			"wrapper-style"
		]));
	}
}), Eb = { class: "inline-flex items-center gap-2 rounded-4 transition" }, Db = [
	"disabled",
	"id",
	"checked",
	"indeterminate",
	"required",
	"aria-required",
	"aria-invalid",
	"aria-errormessage",
	"aria-describedby"
], Ob = {
	key: 0,
	class: "ps-[1.35rem] mt-1"
}, kb = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "Checkbox",
	props: /*@__PURE__*/ Ta({
		size: { default: "sm" },
		padded: {
			type: Boolean,
			default: !1
		},
		disabled: { type: Boolean },
		indeterminate: {
			type: Boolean,
			default: !1
		},
		label: {},
		description: {},
		error: {},
		required: { type: Boolean },
		id: {}
	}, {
		modelValue: { type: [Boolean, Number] },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e, { expose: t }) {
		let n = e, r = qa(e, "modelValue"), i = xa(), a = Z(() => Object.fromEntries(Object.entries(i).filter(([e]) => e !== "class" && e !== "style"))), o = Z(() => !!r.value), s = /* @__PURE__ */ F(null);
		br(() => {
			s.value && (s.value.indeterminate = n.indeterminate);
		});
		function c(e) {
			r.value = e.target.checked;
		}
		t({ focus: (e) => s.value?.focus(e) }), ba();
		let l = oy(), { inputId: u, labelId: d, descriptionId: f, errorMessageId: p, describedBy: m, hasError: h, errorLines: g, showDescription: _, rendersDescription: v, dataAttrs: y } = Cy(n, {
			size: () => n.size,
			disabled: () => n.disabled,
			state: () => n.indeterminate ? "indeterminate" : o.value ? "checked" : "unchecked",
			hasLabelSlot: () => !!l.label,
			hasDescriptionSlot: () => !!l.description
		}), b = Z(() => ["select-none", n.disabled ? "cursor-not-allowed" : "cursor-pointer"]), x = Z(() => {
			if (!n.padded) return;
			let e = v.value || h.value, t = ["group rounded-4 transition-colors", e ? n.size === "md" ? "px-3 py-2" : "px-1.5 py-1.5" : n.size === "md" ? "h-8 px-3" : n.size === "sm" ? "h-7 px-1.5" : "h-6 px-1.5"];
			return e || t.push("justify-center"), t.push(n.disabled ? "cursor-not-allowed" : "cursor-pointer hover:bg-surface-gray-3 active:bg-surface-gray-4 [&:has(:focus-visible)]:ring-2 [&:has(:focus-visible)]:ring-outline-gray-3"), t;
		}), S = (e) => {
			if (!n.padded || n.disabled) return;
			let t = e.target;
			t.closest("[data-slot=\"control\"]") || t.closest("[data-slot=\"label\"]") || (r.value = !o.value);
		}, C = Z(() => {
			let e = n.size === "md" ? "w-4 h-4" : n.size === "sm" ? "w-3.5 h-3.5" : "w-[13px] h-[13px]";
			return n.disabled ? [
				e,
				"cursor-not-allowed bg-surface-base border-outline-gray-3",
				"text-[color:var(--surface-gray-5)]",
				"hover:shadow-none focus:ring-0 focus:ring-offset-0"
			] : [
				e,
				"cursor-pointer transition focus:ring-0 focus:ring-offset-0",
				"bg-surface-base border-outline-gray-4",
				"text-[color:var(--surface-gray-10)]",
				n.padded ? "group-hover:border-outline-gray-5 checked:group-hover:text-[color:var(--surface-gray-9)]" : "hover:border-outline-gray-5 hover:shadow-sm active:border-outline-gray-6 focus-visible:focus-ring checked:hover:text-[color:var(--surface-gray-9)] checked:active:text-[color:var(--surface-gray-8)]"
			];
		});
		return (t, r) => (U(), W("div", {
			class: M(["flex-col", [
				n.padded ? "flex" : "inline-flex",
				x.value,
				I(i).class
			]]),
			style: fe(I(i).style),
			onClick: S
		}, [K("div", Eb, [K("input", X({
			ref_key: "inputRef",
			ref: s,
			class: ["rounded-1 mt-[1px]", C.value],
			type: "checkbox",
			disabled: e.disabled,
			id: I(u),
			checked: o.value,
			indeterminate: e.indeterminate,
			required: e.required,
			"aria-required": e.required || void 0,
			"aria-invalid": I(h) || void 0,
			"aria-errormessage": I(h) ? I(p) : void 0,
			"aria-describedby": I(m),
			"data-slot": "control"
		}, {
			...I(y),
			...a.value
		}, { onChange: c }), null, 16, Db), n.label || t.$slots.label ? (U(), G(Ey, {
			key: 0,
			id: I(d),
			"for-id": I(u),
			label: n.label,
			required: n.required,
			color: "gray-7",
			disabled: n.disabled,
			class: M(b.value)
		}, aa({ _: 2 }, [t.$slots.label ? {
			name: "default",
			fn: R((e) => [V(t.$slots, "label", N(J(e)))]),
			key: "0"
		} : void 0]), 1032, [
			"id",
			"for-id",
			"label",
			"required",
			"disabled",
			"class"
		])) : Y("", !0)]), I(_) || I(h) || t.$slots.description ? (U(), W("div", Ob, [I(_) || t.$slots.description ? (U(), G(Oy, {
			key: 0,
			id: I(f),
			description: n.description,
			disabled: n.disabled
		}, {
			default: R(() => [t.$slots.description ? V(t.$slots, "description", { key: 0 }) : Y("", !0)]),
			_: 3
		}, 8, [
			"id",
			"description",
			"disabled"
		])) : Y("", !0), I(h) ? (U(), G(Ay, {
			key: 1,
			id: I(p),
			lines: I(g)
		}, null, 8, ["id", "lines"])) : Y("", !0)])) : Y("", !0)], 6));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/shared/selection/createItemSlotRender.ts
function Ab(e) {
	return /* @__PURE__ */ B({
		name: e,
		props: {
			render: {
				type: Function,
				required: !0
			},
			slotProps: {
				type: Object,
				required: !0
			}
		},
		setup(e) {
			return () => e.render(e.slotProps);
		}
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Combobox/utils.ts
var jb = "__frappe_ui_combobox_empty__:";
function Mb(e) {
	return typeof e == "object" && !!e && "group" in e;
}
function Nb(e) {
	return e.type === "custom";
}
function Pb(e) {
	return e.type === "option";
}
function Fb(e) {
	return e ? typeof e == "string" ? {
		type: "option",
		label: e,
		value: e,
		resolvedSlots: {}
	} : e.type === "custom" ? {
		...e,
		type: "custom",
		resolvedSlots: ub(e.slots, "Combobox")
	} : e.value === void 0 || e.value === null ? null : {
		...e,
		type: "option",
		resolvedSlots: ub(e.slots, "Combobox")
	} : null;
}
function Ib(e) {
	let t = [], n = [], r = () => {
		n.length && (t.push({
			key: `__ungrouped__${t.length}`,
			group: "",
			hideLabel: !0,
			options: n
		}), n = []);
	};
	return e.forEach((e, i) => {
		if (Mb(e)) {
			r();
			let n = lb(e, "Combobox").map(Fb).filter((e) => !!e);
			if (!n.length) return;
			t.push({
				key: e.key ?? `group-${i}`,
				group: e.group,
				hideLabel: e.hideLabel,
				options: n
			});
			return;
		}
		let a = Fb(e);
		a && n.push(a);
	}), r(), t;
}
function Lb(e, t) {
	return cb(e, t);
}
function Rb(e, t) {
	return !e.condition || e.condition(Bb(t));
}
function zb(e, t) {
	return e.condition || !t ? !0 : e.label.toLowerCase().includes(t.toLowerCase());
}
function Bb(e) {
	return { query: e };
}
var Vb = "min-w-0 flex-1 border-0 bg-transparent p-0 text-ink-gray-8 outline-none ring-0 placeholder:text-ink-gray-4 focus:border-0 focus:outline-none focus:ring-0", Hb = {
	key: 0,
	"data-slot": "loading",
	class: "flex items-center gap-2 px-2 py-1.5 text-base text-ink-gray-5"
}, Ub = {
	key: 0,
	"data-slot": "empty",
	class: "px-2 py-1.5 text-base text-ink-gray-5"
}, Wb = {
	key: 3,
	class: "min-w-0"
}, Gb = { class: "truncate leading-tighter" }, Kb = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, qb = /*#__PURE__*/ Zv(/* @__PURE__ */ B({
	__name: "ComboboxResults",
	props: {
		groups: {},
		size: {},
		query: {},
		model: {},
		loading: { type: Boolean },
		emptyText: {},
		showEmpty: { type: Boolean },
		slotFns: {},
		allSelectableOptions: {}
	},
	emits: ["selectCustom"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Ab("ComboboxItemSlotRender");
		function a(e) {
			return Pb(e) && e.value === n.model;
		}
		function o(e) {
			return {
				item: e,
				query: n.query,
				selected: a(e)
			};
		}
		function s(e) {
			return e.slot ? `item-${e.slot}` : void 0;
		}
		function c(e) {
			let t = s(e);
			return !!(t && n.slotFns[t]);
		}
		function l(e, t) {
			return e.key ?? `${e.group || "group"}-${t}`;
		}
		function u(e) {
			return Pb(e) ? e.value : e.key;
		}
		let { toInternal: d } = Fy(() => n.allSelectableOptions, jb);
		function f(e) {
			return Pb(e) ? d(e) : e.key;
		}
		function p(e) {
			return Pb(e) ? `${e.label} ${e.value}`.trim() : e.label;
		}
		function m(e, t) {
			Nb(e) && r("selectCustom", e, t);
		}
		return (t, n) => (U(), G(I(Jg), { class: "flex max-h-60 flex-col overflow-auto p-1" }, {
			default: R(() => [e.loading ? (U(), W("div", Hb, [q(I(Qv), { class: "size-4" }), n[0] ||= K("span", null, "Loading...", -1)])) : (U(), W(H, { key: 1 }, [e.showEmpty ? (U(), W("div", Ub, [e.slotFns.empty ? (U(), G(ea(I(i)), {
				key: 0,
				render: e.slotFns.empty,
				"slot-props": { query: e.query }
			}, null, 8, ["render", "slot-props"])) : (U(), W(H, { key: 1 }, [ps(P(e.emptyText), 1)], 64))])) : (U(!0), W(H, { key: 1 }, ia(e.groups, (t, r) => (U(), G(I(Bg), {
				key: l(t, r),
				"data-slot": "group",
				class: "flex flex-col"
			}, {
				default: R(() => [t.group && !t.hideLabel ? (U(), G(I(Wg), {
					key: 0,
					"data-slot": "group-label",
					class: "flex h-7 items-center px-2 text-sm-medium leading-tighter text-ink-gray-4"
				}, {
					default: R(() => [e.slotFns["group-label"] ? (U(), G(ea(I(i)), {
						key: 0,
						render: e.slotFns["group-label"],
						"slot-props": { group: t }
					}, null, 8, ["render", "slot-props"])) : (U(), W(H, { key: 1 }, [ps(P(t.group), 1)], 64))]),
					_: 2
				}, 1024)) : Y("", !0), (U(!0), W(H, null, ia(t.options, (t) => (U(), G(I(Hg), {
					key: u(t),
					value: f(t),
					disabled: t.disabled,
					"text-value": p(t),
					"data-slot": "item",
					"data-size": e.size,
					"data-state": I(Pb)(t) ? a(t) ? "checked" : "unchecked" : void 0,
					class: M([I(sb), I(tb)(e.size)]),
					onSelect: (e) => m(t, e)
				}, {
					default: R(() => [e.slotFns.item && !c(t) ? (U(), G(ea(I(i)), {
						key: 0,
						render: e.slotFns.item,
						"slot-props": o(t)
					}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.item ? (U(), G(ea(I(i)), {
						key: 1,
						render: t.resolvedSlots.item,
						"slot-props": o(t)
					}, null, 8, ["render", "slot-props"])) : (U(), G(Hy, {
						key: 2,
						size: I(nb)(e.size),
						selected: a(t),
						disabled: t.disabled
					}, {
						prefix: R(() => [e.slotFns["item-prefix"] ? (U(), G(ea(I(i)), {
							key: 0,
							render: e.slotFns["item-prefix"],
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.prefix ? (U(), G(ea(I(i)), {
							key: 1,
							render: t.resolvedSlots.prefix,
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : t.icon ? (U(), G(Wy, {
							key: 2,
							icon: t.icon
						}, null, 8, ["icon"])) : Y("", !0)]),
						label: R(() => [c(t) ? (U(), G(ea(I(i)), {
							key: 0,
							render: e.slotFns[s(t)],
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : e.slotFns["item-label"] ? (U(), G(ea(I(i)), {
							key: 1,
							render: e.slotFns["item-label"],
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.label ? (U(), G(ea(I(i)), {
							key: 2,
							render: t.resolvedSlots.label,
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : (U(), W("div", Wb, [K("div", Gb, P(t.label), 1), t.description ? (U(), W("div", Kb, P(t.description), 1)) : Y("", !0)]))]),
						suffix: R(() => [e.slotFns["item-suffix"] ? (U(), G(ea(I(i)), {
							key: 0,
							render: e.slotFns["item-suffix"],
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.suffix ? (U(), G(ea(I(i)), {
							key: 1,
							render: t.resolvedSlots.suffix,
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : Y("", !0), I(Pb)(t) ? (U(), G(I(Ug), {
							key: 2,
							class: "ml-1 inline-flex items-center justify-center"
						}, {
							default: R(() => [...n[1] ||= [K("span", { class: "lucide-check size-4 text-ink-gray-6" }, null, -1)]]),
							_: 1
						})) : Y("", !0)]),
						_: 2
					}, 1032, [
						"size",
						"selected",
						"disabled"
					]))]),
					_: 2
				}, 1032, [
					"value",
					"disabled",
					"text-value",
					"data-size",
					"data-state",
					"class",
					"onSelect"
				]))), 128))]),
				_: 2
			}, 1024))), 128))], 64))]),
			_: 1
		}));
	}
}), [["__scopeId", "data-v-e8183a22"]]);
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/shared/selection/useFilteredGroups.ts
function Jb(e) {
	return Z(() => {
		let t = e.alwaysMatch ?? (() => !0), n = (fn(e.filterable) ?? !0) && e.open.value && e.hasTypedSinceOpen.value;
		return e.groups.value.map((r) => ({
			...r,
			options: r.options.filter((r) => t(r) ? !n || e.matches(r, e.query.value) : !1)
		})).filter((e) => e.options.length > 0);
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/shared/selection/useIsModelBound.ts
function Yb(e) {
	let t = Cs(), n = `onUpdate:${e}`;
	return () => {
		let r = t?.vnode.props;
		return r ? e in r || n in r : !1;
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Combobox/Combobox.vue?vue&type=script&setup=true&lang.ts
var Xb = [
	"disabled",
	"data-state",
	"data-variant",
	"data-size",
	"data-invalid",
	"data-required",
	"id",
	"aria-expanded"
], Zb = {
	key: 0,
	"data-slot": "search",
	class: "flex items-center gap-2 border-b border-outline-gray-1 px-3"
}, Qb = {
	key: 1,
	"data-slot": "footer"
}, $b = /*#__PURE__*/ Zv(/* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "Combobox",
	props: /*@__PURE__*/ Ta({
		modelValue: {},
		options: { default: () => [] },
		trigger: { default: "input" },
		variant: { default: "subtle" },
		size: { default: "sm" },
		placeholder: { default: "Select option" },
		disabled: {
			type: Boolean,
			default: !1
		},
		open: { type: Boolean },
		query: {},
		openOnFocus: {
			type: Boolean,
			default: !1
		},
		openOnClick: {
			type: Boolean,
			default: !0
		},
		side: { default: "bottom" },
		align: { default: "start" },
		offset: { default: 4 },
		portalTo: {},
		loading: {
			type: Boolean,
			default: !1
		},
		emptyText: { default: "No results" },
		hideSearch: {
			type: Boolean,
			default: !1
		},
		filterable: {
			type: Boolean,
			default: !0
		},
		label: {},
		description: {},
		error: {},
		required: { type: Boolean },
		id: {}
	}, {
		modelValue: {},
		modelModifiers: {},
		open: {
			type: Boolean,
			default: !1
		},
		openModifiers: {},
		query: { default: "" },
		queryModifiers: {}
	}),
	emits: /*@__PURE__*/ Ta([
		"update:selectedOption",
		"focus",
		"blur"
	], [
		"update:modelValue",
		"update:open",
		"update:query"
	]),
	setup(e, { expose: t, emit: n }) {
		let r = e, i = Hv(() => r.portalTo), a = n, o = xa(), s = oy(), c = s, l = qa(e, "modelValue"), u = qa(e, "open"), d = qa(e, "query"), f = Yb("query"), p = /* @__PURE__ */ F(null), m = ri("inputRef"), h = ri("searchInputRef"), g = ri("triggerButtonRef"), _ = ri("anchorRef"), v = /* @__PURE__ */ F(!1), { inputId: y, labelId: b, descriptionId: x, errorMessageId: S, describedBy: C, hasError: w, errorLines: T, showDescription: E } = Cy(r, {
			size: () => r.size,
			variant: () => r.variant,
			disabled: () => r.disabled,
			hasLabelSlot: () => !!s.label,
			hasDescriptionSlot: () => !!s.description
		}), D = Z(() => !!(r.label || r.description || w.value || s.label || s.description)), ee = Z(() => ({
			"aria-invalid": w.value || void 0,
			"aria-errormessage": w.value ? S.value : void 0,
			"aria-describedby": C.value,
			"aria-required": r.required || void 0
		})), O = Z(() => {
			let { class: e, style: t, autocomplete: n, ...r } = o;
			return {
				autocomplete: n ?? "off",
				...r
			};
		}), k = Z(() => Ib(r.options)), A = Z(() => k.value.flatMap((e) => e.options.filter(Pb))), { toInternal: te, toExternal: ne } = Fy(A, jb), re = Z(() => l.value ?? null), ie = Z(() => {
			if (re.value === null) return;
			let e = A.value.find((e) => e.value === re.value);
			return e ? te(e) : re.value;
		}), j = Z(() => re.value === null ? null : A.value.find((e) => e.value === re.value) ?? null), ae = Z(() => j.value ? j.value.label : re.value === null ? "" : String(re.value)), oe = Z(() => [
			ob,
			$y(r.size),
			eb(r.size),
			ib(r.variant, !!r.disabled)
		]), se = Z(() => [Vb, eb(r.size)]), ce = Z(() => v.value ? d.value : ""), le = Z(() => !!s.trigger || r.trigger === "button"), ue = Jb({
			groups: k,
			open: u,
			hasTypedSinceOpen: v,
			query: d,
			filterable: () => r.filterable ?? !0,
			matches: (e, t) => e.type === "custom" ? zb(e, t) : Lb(e, t),
			alwaysMatch: (e) => e.type !== "custom" || Rb(e, ce.value)
		}), de = Z(() => ue.value.length > 0);
		z(ue, () => {
			!u.value || !v.value || L(() => p.value?.highlightFirstItem?.());
		});
		let pe = Z(() => !r.loading && !de.value);
		function me() {
			l.value = null, a("update:selectedOption", null);
		}
		function he() {
			ge(!u.value);
		}
		function ge(e) {
			r.disabled && e || (u.value = e);
		}
		function _e() {
			ge(!1);
		}
		function ve(e) {
			r.disabled || (d.value = e, v.value = e !== "");
		}
		let ye = Z(() => ({
			open: u.value,
			disabled: !!r.disabled,
			query: ce.value,
			selectedOption: j.value,
			displayValue: ae.value,
			clear: me,
			setOpen: ge,
			close: _e
		})), be = Z(() => ({
			query: ce.value,
			setQuery: ve,
			disabled: !!r.disabled,
			focus: Oe
		}));
		function xe(e) {
			let t = A.value.find((t) => t.value === e) ?? null;
			l.value = e, a("update:selectedOption", t), d.value = t?.label ?? String(e), v.value = !1;
		}
		function Se(e) {
			if (e == null) {
				me();
				return;
			}
			let t = ne(e), n = A.value.find((e) => e.value === t);
			n && xe(n.value);
		}
		function Ce(e) {
			u.value = e;
		}
		function we(e) {
			let t = e.target.value;
			d.value = t, v.value = !0, t === "" && !le.value && me(), L(() => p.value?.highlightFirstItem?.());
		}
		function Te(e, t) {
			t.preventDefault(), !e.disabled && (e.onClick(Bb(ce.value)), e.keepOpen || (u.value = !1));
		}
		function Ee(e) {
			le.value || e.preventDefault();
		}
		function De(e) {
			if (!e) return null;
			if (e instanceof HTMLElement) return e;
			let t = e.$el;
			return t instanceof HTMLElement ? t : null;
		}
		function Oe(e) {
			De(h.value)?.focus(e);
		}
		function ke(e) {
			(le.value ? De(h.value) ?? De(g.value) ?? De(_.value) : De(m.value))?.focus(e);
		}
		let Ae = d.value !== "";
		return z(() => ae.value, (e) => {
			let t = Ae;
			Ae = !1, !(le.value || t) && (!u.value || !v.value) && (d.value = e);
		}, { immediate: !0 }), z(u, (e, t) => {
			if (e !== t) {
				if (e) {
					if (!le.value) return;
					f() ? v.value = d.value !== "" : d.value = "";
					return;
				}
				v.value = !1, le.value ? f() || (d.value = "") : d.value = ae.value;
			}
		}), le.value && f() && d.value !== "" && (v.value = !0), t({
			clear: me,
			focus: ke
		}), (t, n) => (U(), G(I(jy), {
			enabled: D.value,
			"wrapper-class": ["space-y-1.5", I(o).class],
			"wrapper-style": I(o).style
		}, {
			default: R(() => [
				e.label || t.$slots.label ? (U(), G(I(Ey), {
					key: 0,
					id: I(b),
					"for-id": I(y),
					label: e.label,
					required: e.required
				}, aa({ _: 2 }, [t.$slots.label ? {
					name: "default",
					fn: R((e) => [V(t.$slots, "label", N(J(e)), void 0, !0)]),
					key: "0"
				} : void 0]), 1032, [
					"id",
					"for-id",
					"label",
					"required"
				])) : Y("", !0),
				K("div", { class: M(D.value ? null : "contents") }, [q(I(Mg), {
					ref_key: "rootRef",
					ref: p,
					class: "contents",
					"model-value": ie.value,
					open: u.value,
					disabled: e.disabled,
					"ignore-filter": !0,
					"open-on-focus": e.openOnFocus,
					"open-on-click": e.openOnClick,
					"onUpdate:modelValue": Se,
					"onUpdate:open": Ce
				}, {
					default: R(() => [le.value ? (U(), G(I(Ng), {
						key: 0,
						ref_key: "anchorRef",
						ref: _,
						"as-child": "",
						onClick: he
					}, {
						default: R(() => [t.$slots.trigger ? V(t.$slots, "trigger", N(X({ key: 0 }, ye.value)), void 0, !0) : (U(), W("button", X({
							key: 1,
							ref_key: "triggerButtonRef",
							ref: g,
							type: "button",
							class: [
								oe.value,
								"justify-between",
								e.disabled && "cursor-not-allowed",
								D.value ? "w-full" : null,
								D.value ? null : I(o).class
							],
							style: D.value ? null : I(o).style,
							disabled: e.disabled,
							"data-slot": "trigger",
							"data-state": u.value ? "open" : "closed",
							"data-variant": e.variant,
							"data-size": e.size,
							"data-invalid": I(w) ? "true" : void 0,
							"data-required": e.required ? "true" : void 0,
							id: I(y),
							"aria-haspopup": "listbox",
							"aria-expanded": u.value
						}, ee.value), [
							j.value && t.$slots["item-prefix"] ? V(t.$slots, "item-prefix", N(X({ key: 0 }, {
								item: j.value,
								query: "",
								selected: !0
							})), void 0, !0) : j.value?.icon ? (U(), G(Wy, {
								key: 1,
								icon: j.value.icon
							}, null, 8, ["icon"])) : !j.value && t.$slots.prefix ? V(t.$slots, "prefix", N(X({ key: 2 }, ye.value)), void 0, !0) : Y("", !0),
							K("span", { class: M(["min-w-0 flex-1 truncate text-left font-normal leading-tighter", !j.value && "text-ink-gray-4"]) }, P(j.value?.label ?? e.placeholder), 3),
							V(t.$slots, "suffix", N(J(ye.value)), () => [K("span", {
								"data-slot": "chevron",
								class: M(["lucide-chevron-down size-4 shrink-0 text-ink-gray-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]", u.value && "rotate-180"])
							}, null, 2)], !0)
						], 16, Xb))]),
						_: 3
					}, 512)) : (U(), G(I(Ng), {
						key: 1,
						"data-slot": "trigger",
						"data-state": u.value ? "open" : "closed",
						"data-disabled": e.disabled ? "" : void 0,
						"data-variant": e.variant,
						"data-size": e.size,
						"data-invalid": I(w) ? "true" : void 0,
						"data-required": e.required ? "true" : void 0,
						class: M([
							oe.value,
							D.value ? "w-full" : null,
							D.value ? null : I(o).class
						]),
						style: fe(D.value ? null : I(o).style)
					}, {
						default: R(() => [
							j.value && t.$slots["item-prefix"] ? V(t.$slots, "item-prefix", N(X({ key: 0 }, {
								item: j.value,
								query: "",
								selected: !0
							})), void 0, !0) : j.value?.icon ? (U(), G(Wy, {
								key: 1,
								icon: j.value.icon
							}, null, 8, ["icon"])) : V(t.$slots, "prefix", N(X({ key: 2 }, ye.value)), void 0, !0),
							q(I(Vg), X({
								id: I(y),
								ref_key: "inputRef",
								ref: m
							}, {
								...O.value,
								...ee.value
							}, {
								"data-slot": "input",
								"data-variant": e.variant,
								"data-size": e.size,
								value: d.value,
								disabled: e.disabled,
								placeholder: e.placeholder,
								class: se.value,
								onInput: we,
								onFocus: n[0] ||= (e) => a("focus", e),
								onBlur: n[1] ||= (e) => a("blur", e)
							}), null, 16, [
								"id",
								"data-variant",
								"data-size",
								"value",
								"disabled",
								"placeholder",
								"class"
							]),
							V(t.$slots, "suffix", N(J(ye.value)), () => [q(I(Kg), {
								disabled: e.disabled,
								"data-slot": "chevron",
								class: "inline-flex shrink-0 items-center justify-center text-ink-gray-4 outline-none transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-[state=open]:rotate-180"
							}, {
								default: R(() => [...n[5] ||= [K("span", { class: "lucide-chevron-down size-4 text-ink-gray-6" }, null, -1)]]),
								_: 1
							}, 8, ["disabled"])], !0)
						]),
						_: 3
					}, 8, [
						"data-state",
						"data-disabled",
						"data-variant",
						"data-size",
						"data-invalid",
						"data-required",
						"class",
						"style"
					])), q(I(Gg), { to: I(i) }, {
						default: R(() => [q(I(Lg), {
							"data-slot": "content",
							"data-selection": "",
							"data-variant": e.variant,
							"data-size": e.size,
							"data-loading": e.loading ? "" : void 0,
							class: M(["z-[100]", !le.value && "min-w-[--reka-combobox-trigger-width]"]),
							position: "popper",
							side: e.side,
							align: e.align,
							"side-offset": e.offset
						}, {
							default: R(() => [q(I(Yf), {
								"as-child": "",
								onMountAutoFocus: Ee,
								onUnmountAutoFocus: n[4] ||= Wl(() => {}, ["prevent"])
							}, {
								default: R(() => [q(qy, null, {
									default: R(() => [
										le.value && !e.hideSearch ? (U(), W("div", Zb, [
											t.$slots["search-prefix"] ? V(t.$slots, "search-prefix", N(X({ key: 0 }, be.value)), void 0, !0) : Y("", !0),
											q(I(Vg), X({
												id: `${I(y)}-search-input`,
												ref_key: "searchInputRef",
												ref: h
											}, O.value, {
												"data-slot": "input",
												value: d.value,
												disabled: e.disabled,
												placeholder: e.placeholder,
												class: "min-w-0 flex-1 px-0 border-0 bg-transparent py-2 text-base text-ink-gray-8 outline-none placeholder:text-ink-gray-4 focus:ring-0",
												onInput: we,
												onFocus: n[2] ||= (e) => a("focus", e),
												onBlur: n[3] ||= (e) => a("blur", e)
											}), null, 16, [
												"id",
												"value",
												"disabled",
												"placeholder"
											]),
											t.$slots["search-suffix"] ? V(t.$slots, "search-suffix", N(X({ key: 1 }, be.value)), void 0, !0) : Y("", !0)
										])) : Y("", !0),
										q(qb, {
											groups: I(ue),
											size: e.size,
											query: ce.value,
											model: re.value,
											loading: e.loading,
											"empty-text": e.emptyText,
											"show-empty": pe.value,
											"slot-fns": I(c),
											"all-selectable-options": A.value,
											onSelectCustom: Te
										}, null, 8, [
											"groups",
											"size",
											"query",
											"model",
											"loading",
											"empty-text",
											"show-empty",
											"slot-fns",
											"all-selectable-options"
										]),
										t.$slots.footer ? (U(), W("div", Qb, [V(t.$slots, "footer", N(J(ye.value)), void 0, !0)])) : Y("", !0)
									]),
									_: 3
								})]),
								_: 3
							})]),
							_: 3
						}, 8, [
							"data-variant",
							"data-size",
							"data-loading",
							"class",
							"side",
							"align",
							"side-offset"
						])]),
						_: 3
					}, 8, ["to"])]),
					_: 3
				}, 8, [
					"model-value",
					"open",
					"disabled",
					"open-on-focus",
					"open-on-click"
				])], 2),
				I(E) || t.$slots.description ? (U(), G(I(Oy), {
					key: 1,
					id: I(x),
					description: e.description
				}, {
					default: R(() => [t.$slots.description ? V(t.$slots, "description", { key: 0 }, void 0, !0) : Y("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : Y("", !0),
				I(w) ? (U(), G(I(Ay), {
					key: 2,
					id: I(S),
					lines: I(T)
				}, null, 8, ["id", "lines"])) : Y("", !0)
			]),
			_: 3
		}, 8, [
			"enabled",
			"wrapper-class",
			"wrapper-style"
		]));
	}
}), [["__scopeId", "data-v-36ad99b4"]]), ex = "__frappe_ui_multiselect_empty__:";
function tx(e) {
	return typeof e == "object" && !!e && "group" in e;
}
function nx(e) {
	return !e || e.value === void 0 || e.value === null ? null : {
		...e,
		resolvedSlots: ub(e.slots, "MultiSelect")
	};
}
function rx(e) {
	let t = [], n = [], r = () => {
		n.length && (t.push({
			key: `__ungrouped__${t.length}`,
			group: "",
			hideLabel: !0,
			options: n
		}), n = []);
	};
	return e.forEach((e, i) => {
		if (!e) return;
		if (tx(e)) {
			r();
			let n = lb(e, "MultiSelect").map(nx).filter((e) => !!e);
			if (!n.length) return;
			t.push({
				key: e.key ?? `group-${i}`,
				group: e.group,
				hideLabel: e.hideLabel,
				options: n
			});
			return;
		}
		let a = nx(e);
		a && n.push(a);
	}), r(), t;
}
function ix(e, t) {
	return cb(e, t);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/MultiSelect/MultiSelectResults.vue?vue&type=script&setup=true&lang.ts
var ax = {
	key: 0,
	"data-slot": "loading",
	class: "flex items-center gap-2 px-2 py-1.5 text-base text-ink-gray-5"
}, ox = {
	key: 0,
	"data-slot": "empty",
	class: "px-2 py-1.5 text-base text-ink-gray-5"
}, sx = { class: "flex items-center gap-2" }, cx = {
	key: 3,
	class: "min-w-0"
}, lx = { class: "truncate" }, ux = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, dx = /*#__PURE__*/ Zv(/* @__PURE__ */ B({
	__name: "MultiSelectResults",
	props: {
		groups: {},
		size: {},
		query: {},
		selectedValues: {},
		loading: { type: Boolean },
		hideSearch: { type: Boolean },
		emptyText: {},
		showEmpty: { type: Boolean },
		slotFns: {},
		allOptions: {}
	},
	setup(e) {
		let t = e, n = Ab("MultiSelectItemSlotRender");
		function r(e) {
			return t.selectedValues.includes(e.value);
		}
		function i(e) {
			return {
				item: e,
				query: t.query,
				selected: r(e)
			};
		}
		function a(e) {
			return e.slot ? `item-${e.slot}` : void 0;
		}
		function o(e) {
			let n = a(e);
			return !!(n && t.slotFns[n]);
		}
		function s(e, t) {
			return e.key ?? `${e.group || "group"}-${t}`;
		}
		let { toInternal: c } = Fy(() => t.allOptions, ex);
		function l(e) {
			return `${e.label} ${e.value}`.trim();
		}
		return (t, u) => (U(), G(I(Jg), { class: "flex max-h-60 flex-col overflow-auto p-1" }, {
			default: R(() => [e.loading && e.hideSearch ? (U(), W("div", ax, [q(I(Qv), { class: "size-4" }), u[0] ||= K("span", null, "Loading...", -1)])) : (U(), W(H, { key: 1 }, [e.showEmpty ? (U(), W("div", ox, [e.slotFns.empty ? (U(), G(ea(I(n)), {
				key: 0,
				render: e.slotFns.empty,
				"slot-props": { query: e.query }
			}, null, 8, ["render", "slot-props"])) : (U(), W(H, { key: 1 }, [ps(P(e.emptyText), 1)], 64))])) : (U(!0), W(H, { key: 1 }, ia(e.groups, (t, u) => (U(), G(I(Bg), {
				key: s(t, u),
				"data-slot": "group",
				class: "flex flex-col"
			}, {
				default: R(() => [t.group && !t.hideLabel ? (U(), G(I(Wg), {
					key: 0,
					"data-slot": "group-label",
					class: "flex h-7 items-center px-2 text-sm-medium leading-tighter text-ink-gray-4"
				}, {
					default: R(() => [e.slotFns["group-label"] ? (U(), G(ea(I(n)), {
						key: 0,
						render: e.slotFns["group-label"],
						"slot-props": { group: t }
					}, null, 8, ["render", "slot-props"])) : (U(), W(H, { key: 1 }, [ps(P(t.group), 1)], 64))]),
					_: 2
				}, 1024)) : Y("", !0), (U(!0), W(H, null, ia(t.options, (t) => (U(), G(I(Hg), {
					key: t.value,
					value: I(c)(t),
					disabled: t.disabled,
					"text-value": l(t),
					"data-slot": "item",
					"data-size": e.size,
					"data-state": r(t) ? "checked" : "unchecked",
					class: M([I(sb), I(tb)(e.size)])
				}, {
					default: R(() => [e.slotFns.item && !o(t) ? (U(), G(ea(I(n)), {
						key: 0,
						render: e.slotFns.item,
						"slot-props": i(t)
					}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.item ? (U(), G(ea(I(n)), {
						key: 1,
						render: t.resolvedSlots.item,
						"slot-props": i(t)
					}, null, 8, ["render", "slot-props"])) : (U(), G(Hy, {
						key: 2,
						size: I(nb)(e.size),
						selected: r(t),
						disabled: t.disabled
					}, {
						prefix: R(() => [K("span", sx, [q(kb, {
							"model-value": r(t),
							disabled: t.disabled,
							size: "sm",
							tabindex: "-1",
							"aria-hidden": "true",
							class: "pointer-events-none"
						}, null, 8, ["model-value", "disabled"]), e.slotFns["item-prefix"] ? (U(), G(ea(I(n)), {
							key: 0,
							render: e.slotFns["item-prefix"],
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.prefix ? (U(), G(ea(I(n)), {
							key: 1,
							render: t.resolvedSlots.prefix,
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : t.icon ? (U(), G(Wy, {
							key: 2,
							icon: t.icon
						}, null, 8, ["icon"])) : Y("", !0)])]),
						label: R(() => [o(t) ? (U(), G(ea(I(n)), {
							key: 0,
							render: e.slotFns[a(t)],
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : e.slotFns["item-label"] ? (U(), G(ea(I(n)), {
							key: 1,
							render: e.slotFns["item-label"],
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.label ? (U(), G(ea(I(n)), {
							key: 2,
							render: t.resolvedSlots.label,
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : (U(), W("div", cx, [K("div", lx, P(t.label), 1), t.description ? (U(), W("div", ux, P(t.description), 1)) : Y("", !0)]))]),
						suffix: R(() => [e.slotFns["item-suffix"] ? (U(), G(ea(I(n)), {
							key: 0,
							render: e.slotFns["item-suffix"],
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.suffix ? (U(), G(ea(I(n)), {
							key: 1,
							render: t.resolvedSlots.suffix,
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : Y("", !0)]),
						_: 2
					}, 1032, [
						"size",
						"selected",
						"disabled"
					]))]),
					_: 2
				}, 1032, [
					"value",
					"disabled",
					"text-value",
					"data-size",
					"data-state",
					"class"
				]))), 128))]),
				_: 2
			}, 1024))), 128))], 64))]),
			_: 1
		}));
	}
}), [["__scopeId", "data-v-a655442b"]]), fx = [
	"disabled",
	"data-state",
	"data-variant",
	"data-size",
	"data-disabled",
	"data-invalid",
	"data-required",
	"id",
	"aria-expanded",
	"aria-invalid",
	"aria-errormessage",
	"aria-describedby",
	"aria-required"
], px = { class: "grid min-w-0 flex-1 text-left font-normal" }, mx = ["data-width-text"], hx = {
	"data-slot": "content-body",
	"data-motion": "instant",
	class: "overflow-hidden rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5"
}, gx = {
	key: 0,
	"data-slot": "search",
	class: "flex items-center gap-2 border-b border-outline-gray-1 px-3"
}, _x = {
	key: 1,
	"data-slot": "footer"
}, vx = {
	key: 2,
	"data-slot": "footer",
	class: "flex items-center justify-between gap-2 border-t border-outline-gray-1 px-2 py-1.5"
}, yx = /*#__PURE__*/ Zv(/* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "MultiSelect",
	props: /*@__PURE__*/ Ta({
		modelValue: {},
		options: { default: () => [] },
		variant: { default: "subtle" },
		size: { default: "sm" },
		placeholder: { default: "Select option" },
		disabled: {
			type: Boolean,
			default: !1
		},
		open: { type: Boolean },
		query: {},
		hideSearch: {
			type: Boolean,
			default: !1
		},
		loading: {
			type: Boolean,
			default: !1
		},
		filterable: {
			type: Boolean,
			default: !0
		},
		emptyText: { default: "No results" },
		side: { default: "bottom" },
		align: { default: "start" },
		offset: { default: 4 },
		portalTo: {},
		label: {},
		description: {},
		error: {},
		required: { type: Boolean },
		id: {}
	}, {
		modelValue: { default: () => [] },
		modelModifiers: {},
		open: {
			type: Boolean,
			default: !1
		},
		openModifiers: {},
		query: { default: "" },
		queryModifiers: {}
	}),
	emits: /*@__PURE__*/ Ta(["update:selectedOptions"], [
		"update:modelValue",
		"update:open",
		"update:query"
	]),
	setup(e, { expose: t, emit: n }) {
		let r = e, i = Hv(() => r.portalTo), a = n, o = xa(), s = oy(), c = s, l = qa(e, "modelValue"), u = qa(e, "open"), d = qa(e, "query"), f = Yb("query"), p = /* @__PURE__ */ F(!1), m = ri("searchInput"), h = ri("trigger"), { inputId: g, labelId: _, descriptionId: v, errorMessageId: y, describedBy: b, hasError: x, errorLines: S, showDescription: C } = Cy(r, {
			size: () => r.size,
			variant: () => r.variant,
			disabled: () => r.disabled,
			hasLabelSlot: () => !!s.label,
			hasDescriptionSlot: () => !!s.description
		}), w = Z(() => !!(r.label || r.description || x.value || s.label || s.description)), T = Z(() => rx(r.options)), E = Z(() => T.value.flatMap((e) => e.options)), D = Z(() => (r.options ?? []).flatMap((e) => e ? tx(e) ? e.options : [e] : [])), { toInternal: ee, toExternal: O } = Fy(E, ex), k = Z(() => Array.isArray(l.value) ? l.value : []), A = Z(() => k.value.map((e) => {
			let t = E.value.find((t) => t.value === e);
			return t ? ee(t) : e;
		})), te = Z(() => k.value.map((e) => E.value.find((t) => t.value === e) ?? null).filter((e) => !!e)), ne = Z(() => te.value.length === 0 ? r.placeholder : te.value.length === 1 ? te.value[0].label : `${te.value.length} selected`), re = Z(() => te.value.length === 1 ? te.value[0] : null), ie = Z(() => {
			let e = Math.max(E.value.length, 1);
			return [r.placeholder, `${e} selected`].join("\n");
		}), j = Z(() => p.value ? d.value : ""), ae = Jb({
			groups: T,
			open: u,
			hasTypedSinceOpen: p,
			query: d,
			matches: ix,
			filterable: () => r.filterable ?? !0
		}), oe = Z(() => ae.value.some((e) => e.options.length > 0)), se = Z(() => !r.loading && !oe.value), ce = Z(() => {
			let e = E.value.filter((e) => !e.disabled);
			if (e.length === 0) return !1;
			let t = new Set(k.value);
			return e.every((e) => t.has(e.value));
		});
		function le(e) {
			l.value = e, a("update:selectedOptions", e.map((e) => D.value.find((t) => t.value === e) ?? null).filter((e) => !!e));
		}
		function ue() {
			le([]);
		}
		function de() {
			le(E.value.filter((e) => !e.disabled).map((e) => e.value));
		}
		function pe() {
			me(!u.value);
		}
		function me(e) {
			r.disabled && e || (u.value = e);
		}
		function he() {
			me(!1);
		}
		function ge(e) {
			r.disabled || (d.value = e);
		}
		function _e(e) {
			let t = m.value;
			(t?.$el ?? t)?.focus(e);
		}
		function ve(e) {
			let t = h.value;
			if (t) {
				t.focus(e);
				return;
			}
			_e(e);
		}
		let ye = Z(() => ({
			open: u.value,
			disabled: !!r.disabled,
			query: j.value,
			selectedOptions: te.value,
			clear: ue,
			setOpen: me,
			close: he
		})), be = Z(() => ({
			query: j.value,
			setQuery: ge,
			disabled: !!r.disabled,
			focus: _e
		}));
		function xe(e) {
			le((Array.isArray(e) ? e : e == null ? [] : [e]).map((e) => O(e)));
		}
		function Se(e) {
			u.value = e;
		}
		function Ce(e) {
			ge(e.target.value);
		}
		let we = Z(() => [
			ab,
			$y(r.size),
			eb(r.size),
			ib(r.variant, !!r.disabled)
		]);
		return z(d, (e) => {
			p.value = e !== "";
		}, { immediate: !0 }), z(u, (e, t) => {
			if (e !== t) {
				if (f()) {
					p.value = d.value !== "";
					return;
				}
				d.value !== "" && (d.value = ""), p.value = !1;
			}
		}), t({
			clear: ue,
			focus: ve
		}), (t, n) => (U(), G(I(jy), {
			enabled: w.value,
			"wrapper-class": ["space-y-1.5", I(o).class],
			"wrapper-style": I(o).style
		}, {
			default: R(() => [
				e.label || t.$slots.label ? (U(), G(I(Ey), {
					key: 0,
					id: I(_),
					"for-id": I(g),
					label: e.label,
					required: e.required
				}, aa({ _: 2 }, [t.$slots.label ? {
					name: "default",
					fn: R((e) => [V(t.$slots, "label", N(J(e)), void 0, !0)]),
					key: "0"
				} : void 0]), 1032, [
					"id",
					"for-id",
					"label",
					"required"
				])) : Y("", !0),
				q(I(Mg), {
					multiple: "",
					"model-value": A.value,
					open: u.value,
					disabled: e.disabled,
					"ignore-filter": !0,
					"onUpdate:modelValue": xe,
					"onUpdate:open": Se
				}, {
					default: R(() => [q(I(Ng), {
						"as-child": "",
						onClick: pe
					}, {
						default: R(() => [t.$slots.trigger ? V(t.$slots, "trigger", N(X({ key: 0 }, ye.value)), void 0, !0) : (U(), W("button", {
							key: 1,
							ref: "trigger",
							type: "button",
							class: M([
								we.value,
								"justify-between",
								e.disabled && "cursor-not-allowed",
								w.value ? "w-full" : null,
								w.value ? null : I(o).class
							]),
							style: fe(w.value ? null : I(o).style),
							disabled: e.disabled,
							"data-slot": "trigger",
							"data-state": u.value ? "open" : "closed",
							"data-variant": e.variant,
							"data-size": e.size,
							"data-disabled": e.disabled ? "" : void 0,
							"data-invalid": I(x) ? "true" : void 0,
							"data-required": e.required ? "true" : void 0,
							id: I(g),
							"aria-haspopup": "listbox",
							"aria-expanded": u.value,
							"aria-invalid": I(x) || void 0,
							"aria-errormessage": I(x) ? I(y) : void 0,
							"aria-describedby": I(b),
							"aria-required": e.required || void 0
						}, [
							t.$slots.prefix ? V(t.$slots, "prefix", N(X({ key: 0 }, ye.value)), void 0, !0) : re.value && t.$slots["item-prefix"] ? V(t.$slots, "item-prefix", N(X({ key: 1 }, {
								item: re.value,
								query: "",
								selected: !0
							})), void 0, !0) : re.value?.icon ? (U(), G(Wy, {
								key: 2,
								icon: re.value.icon
							}, null, 8, ["icon"])) : Y("", !0),
							K("span", px, [K("span", { class: M(["col-start-1 row-start-1 max-w-full truncate", !te.value.length && "text-ink-gray-4"]) }, [V(t.$slots, "summary", N(J({
								...ye.value,
								summary: ne.value
							})), () => [ps(P(ne.value), 1)], !0)], 2), t.$slots.summary ? Y("", !0) : (U(), W("span", {
								key: 0,
								"aria-hidden": "true",
								class: "multi-select-trigger-sizer col-start-1 row-start-1",
								"data-width-text": ie.value
							}, null, 8, mx))]),
							V(t.$slots, "suffix", N(J(ye.value)), () => [K("span", {
								"data-slot": "chevron",
								class: M(["lucide-chevron-down size-4 shrink-0 text-ink-gray-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]", u.value && "rotate-180"])
							}, null, 2)], !0)
						], 14, fx))]),
						_: 3
					}), q(I(Gg), { to: I(i) }, {
						default: R(() => [q(I(Lg), {
							"data-slot": "content",
							"data-selection": "",
							"data-variant": e.variant,
							"data-size": e.size,
							"data-loading": e.loading ? "" : void 0,
							class: "z-[100] min-w-[--reka-combobox-trigger-width]",
							position: "popper",
							side: e.side,
							align: e.align,
							"side-offset": e.offset
						}, {
							default: R(() => [q(I(Yf), {
								"as-child": "",
								onUnmountAutoFocus: n[0] ||= Wl(() => {}, ["prevent"])
							}, {
								default: R(() => [K("div", hx, [
									e.hideSearch ? Y("", !0) : (U(), W("div", gx, [
										t.$slots["search-prefix"] ? V(t.$slots, "search-prefix", N(X({ key: 0 }, be.value)), void 0, !0) : Y("", !0),
										q(I(Vg), {
											ref: "searchInput",
											id: `${I(g)}-search-input`,
											"data-slot": "input",
											value: d.value,
											disabled: e.disabled,
											placeholder: e.placeholder,
											autocomplete: "off",
											class: "min-w-0 flex-1 border-0 bg-transparent px-0 py-2 text-base text-ink-gray-8 outline-none placeholder:text-ink-gray-4 focus:ring-0",
											onInput: Ce
										}, null, 8, [
											"id",
											"value",
											"disabled",
											"placeholder"
										]),
										e.loading ? (U(), G(I(Qv), {
											key: 1,
											class: "size-4 shrink-0 text-ink-gray-5"
										})) : Y("", !0),
										t.$slots["search-suffix"] ? V(t.$slots, "search-suffix", N(X({ key: 2 }, be.value)), void 0, !0) : Y("", !0)
									])),
									q(dx, {
										groups: I(ae),
										size: e.size,
										query: j.value,
										"selected-values": k.value,
										loading: e.loading,
										"hide-search": e.hideSearch,
										"empty-text": e.emptyText,
										"show-empty": se.value,
										"slot-fns": I(c),
										"all-options": E.value
									}, null, 8, [
										"groups",
										"size",
										"query",
										"selected-values",
										"loading",
										"hide-search",
										"empty-text",
										"show-empty",
										"slot-fns",
										"all-options"
									]),
									t.$slots.footer ? (U(), W("div", _x, [V(t.$slots, "footer", N(J({
										...ye.value,
										selectAll: de
									})), void 0, !0)])) : (U(), W("div", vx, [k.value.length > 0 ? (U(), G(cy, {
										key: 0,
										variant: "ghost",
										size: "sm",
										onClick: ue
									}, {
										default: R(() => [...n[1] ||= [ps(" Clear All ", -1)]]),
										_: 1
									})) : Y("", !0), ce.value ? Y("", !0) : (U(), G(cy, {
										key: 1,
										variant: "ghost",
										size: "sm",
										class: "ml-auto",
										onClick: de
									}, {
										default: R(() => [...n[2] ||= [ps(" Select All ", -1)]]),
										_: 1
									}))]))
								])]),
								_: 3
							})]),
							_: 3
						}, 8, [
							"data-variant",
							"data-size",
							"data-loading",
							"side",
							"align",
							"side-offset"
						])]),
						_: 3
					}, 8, ["to"])]),
					_: 3
				}, 8, [
					"model-value",
					"open",
					"disabled"
				]),
				I(C) || t.$slots.description ? (U(), G(I(Oy), {
					key: 1,
					id: I(v),
					description: e.description
				}, {
					default: R(() => [t.$slots.description ? V(t.$slots, "description", { key: 0 }, void 0, !0) : Y("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : Y("", !0),
				I(x) ? (U(), G(I(Ay), {
					key: 2,
					id: I(y),
					lines: I(S)
				}, null, 8, ["id", "lines"])) : Y("", !0)
			]),
			_: 3
		}, 8, [
			"enabled",
			"wrapper-class",
			"wrapper-style"
		]));
	}
}), [["__scopeId", "data-v-42e9e847"]]), bx = 3600, xx = bx * 24, Sx = xx * 7, Cx = 1e3, wx = 60 * Cx, Tx = bx * Cx, Ex = xx * Cx, Dx = Sx * Cx, Ox = "millisecond", kx = "second", Ax = "minute", jx = "hour", Mx = "week", Nx = "month", Px = "quarter", Fx = "year", Ix = "date", Lx = "YYYY-MM-DDTHH:mm:ssZ", Rx = "Invalid Date", zx = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, Bx = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, Vx = {
	name: "en",
	weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
	months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
	ordinal: function(e) {
		var t = [
			"th",
			"st",
			"nd",
			"rd"
		], n = e % 100;
		return "[" + e + (t[(n - 20) % 10] || t[n] || t[0]) + "]";
	}
}, Hx = function(e, t, n) {
	var r = String(e);
	return !r || r.length >= t ? e : "" + Array(t + 1 - r.length).join(n) + e;
}, Ux = {
	s: Hx,
	z: function(e) {
		var t = -e.utcOffset(), n = Math.abs(t), r = Math.floor(n / 60), i = n % 60;
		return (t <= 0 ? "+" : "-") + Hx(r, 2, "0") + ":" + Hx(i, 2, "0");
	},
	m: function e(t, n) {
		if (t.date() < n.date()) return -e(n, t);
		var r = (n.year() - t.year()) * 12 + (n.month() - t.month()), i = t.clone().add(r, Nx), a = n - i < 0, o = t.clone().add(r + (a ? -1 : 1), Nx);
		return +(-(r + (n - i) / (a ? i - o : o - i)) || 0);
	},
	a: function(e) {
		return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
	},
	p: function(e) {
		return {
			M: "month",
			y: "year",
			w: "week",
			d: "day",
			D: "date",
			h: "hour",
			m: "minute",
			s: "second",
			ms: "millisecond",
			Q: "quarter"
		}[e] || String(e || "").toLowerCase().replace(/s$/, "");
	},
	u: function(e) {
		return e === void 0;
	}
}, Wx = "en", Gx = {};
Gx[Wx] = Vx;
var Kx = "$isDayjsObject", qx = function(e) {
	return e instanceof $x || !!(e && e[Kx]);
}, Jx = function e(t, n, r) {
	var i;
	if (!t) return Wx;
	if (typeof t == "string") {
		var a = t.toLowerCase();
		Gx[a] && (i = a), n && (Gx[a] = n, i = a);
		var o = t.split("-");
		if (!i && o.length > 1) return e(o[0]);
	} else {
		var s = t.name;
		Gx[s] = t, i = s;
	}
	return !r && i && (Wx = i), i || !r && Wx;
}, Yx = function(e, t) {
	if (qx(e)) return e.clone();
	var n = typeof t == "object" ? t : {};
	return n.date = e, n.args = arguments, new $x(n);
}, Xx = function(e, t) {
	return Yx(e, {
		locale: t.$L,
		utc: t.$u,
		x: t.$x,
		$offset: t.$offset
	});
}, Zx = Ux;
Zx.l = Jx, Zx.i = qx, Zx.w = Xx;
var Qx = function(e) {
	var t = e.date, n = e.utc;
	if (t === null) return /* @__PURE__ */ new Date(NaN);
	if (Zx.u(t)) return /* @__PURE__ */ new Date();
	if (t instanceof Date) return new Date(t);
	if (typeof t == "string" && !/Z$/i.test(t)) {
		var r = t.match(zx);
		if (r) {
			var i = r[2] - 1 || 0, a = (r[7] || "0").substring(0, 3);
			return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a);
		}
	}
	return new Date(t);
}, $x = /*#__PURE__*/ function() {
	function e(e) {
		this.$L = Jx(e.locale, null, !0), this.parse(e), this.$x = this.$x || e.x || {}, this[Kx] = !0;
	}
	var t = e.prototype;
	return t.parse = function(e) {
		this.$d = Qx(e), this.init();
	}, t.init = function() {
		var e = this.$d;
		this.$y = e.getFullYear(), this.$M = e.getMonth(), this.$D = e.getDate(), this.$W = e.getDay(), this.$H = e.getHours(), this.$m = e.getMinutes(), this.$s = e.getSeconds(), this.$ms = e.getMilliseconds();
	}, t.$utils = function() {
		return Zx;
	}, t.isValid = function() {
		return this.$d.toString() !== Rx;
	}, t.isSame = function(e, t) {
		var n = Yx(e);
		return this.startOf(t) <= n && n <= this.endOf(t);
	}, t.isAfter = function(e, t) {
		return Yx(e) < this.startOf(t);
	}, t.isBefore = function(e, t) {
		return this.endOf(t) < Yx(e);
	}, t.$g = function(e, t, n) {
		return Zx.u(e) ? this[t] : this.set(n, e);
	}, t.unix = function() {
		return Math.floor(this.valueOf() / 1e3);
	}, t.valueOf = function() {
		return this.$d.getTime();
	}, t.startOf = function(e, t) {
		var n = this, r = Zx.u(t) ? !0 : t, i = Zx.p(e), a = function(e, t) {
			var i = Zx.w(n.$u ? Date.UTC(n.$y, t, e) : new Date(n.$y, t, e), n);
			return r ? i : i.endOf("day");
		}, o = function(e, t) {
			return Zx.w(n.toDate()[e].apply(n.toDate("s"), (r ? [
				0,
				0,
				0,
				0
			] : [
				23,
				59,
				59,
				999
			]).slice(t)), n);
		}, s = this.$W, c = this.$M, l = this.$D, u = "set" + (this.$u ? "UTC" : "");
		switch (i) {
			case Fx: return r ? a(1, 0) : a(31, 11);
			case Nx: return r ? a(1, c) : a(0, c + 1);
			case Mx:
				var d = this.$locale().weekStart || 0, f = (s < d ? s + 7 : s) - d;
				return a(r ? l - f : l + (6 - f), c);
			case "day":
			case Ix: return o(u + "Hours", 0);
			case jx: return o(u + "Minutes", 1);
			case Ax: return o(u + "Seconds", 2);
			case kx: return o(u + "Milliseconds", 3);
			default: return this.clone();
		}
	}, t.endOf = function(e) {
		return this.startOf(e, !1);
	}, t.$set = function(e, t) {
		var n, r = Zx.p(e), i = "set" + (this.$u ? "UTC" : ""), a = (n = {}, n.day = i + "Date", n[Ix] = i + "Date", n[Nx] = i + "Month", n[Fx] = i + "FullYear", n[jx] = i + "Hours", n[Ax] = i + "Minutes", n[kx] = i + "Seconds", n[Ox] = i + "Milliseconds", n)[r], o = r === "day" ? this.$D + (t - this.$W) : t;
		if (r === "month" || r === "year") {
			var s = this.clone().set(Ix, 1);
			s.$d[a](o), s.init(), this.$d = s.set(Ix, Math.min(this.$D, s.daysInMonth())).$d;
		} else a && this.$d[a](o);
		return this.init(), this;
	}, t.set = function(e, t) {
		return this.clone().$set(e, t);
	}, t.get = function(e) {
		return this[Zx.p(e)]();
	}, t.add = function(e, t) {
		var n = this, r;
		e = Number(e);
		var i = Zx.p(t), a = function(t) {
			var r = Yx(n);
			return Zx.w(r.date(r.date() + Math.round(t * e)), n);
		};
		if (i === "month") return this.set(Nx, this.$M + e);
		if (i === "year") return this.set(Fx, this.$y + e);
		if (i === "day") return a(1);
		if (i === "week") return a(7);
		var o = (r = {}, r.minute = 6e4, r.hour = 36e5, r.second = 1e3, r)[i] || 1, s = this.$d.getTime() + e * o;
		return Zx.w(s, this);
	}, t.subtract = function(e, t) {
		return this.add(e * -1, t);
	}, t.format = function(e) {
		var t = this, n = this.$locale();
		if (!this.isValid()) return n.invalidDate || "Invalid Date";
		var r = e || "YYYY-MM-DDTHH:mm:ssZ", i = Zx.z(this), a = this.$H, o = this.$m, s = this.$M, c = n.weekdays, l = n.months, u = n.meridiem, d = function(e, n, i, a) {
			return e && (e[n] || e(t, r)) || i[n].slice(0, a);
		}, f = function(e) {
			return Zx.s(a % 12 || 12, e, "0");
		}, p = u || function(e, t, n) {
			var r = e < 12 ? "AM" : "PM";
			return n ? r.toLowerCase() : r;
		}, m = function(e) {
			switch (e) {
				case "YY": return String(t.$y).slice(-2);
				case "YYYY": return Zx.s(t.$y, 4, "0");
				case "M": return s + 1;
				case "MM": return Zx.s(s + 1, 2, "0");
				case "MMM": return d(n.monthsShort, s, l, 3);
				case "MMMM": return d(l, s);
				case "D": return t.$D;
				case "DD": return Zx.s(t.$D, 2, "0");
				case "d": return String(t.$W);
				case "dd": return d(n.weekdaysMin, t.$W, c, 2);
				case "ddd": return d(n.weekdaysShort, t.$W, c, 3);
				case "dddd": return c[t.$W];
				case "H": return String(a);
				case "HH": return Zx.s(a, 2, "0");
				case "h": return f(1);
				case "hh": return f(2);
				case "a": return p(a, o, !0);
				case "A": return p(a, o, !1);
				case "m": return String(o);
				case "mm": return Zx.s(o, 2, "0");
				case "s": return String(t.$s);
				case "ss": return Zx.s(t.$s, 2, "0");
				case "SSS": return Zx.s(t.$ms, 3, "0");
				case "Z": return i;
			}
			return null;
		};
		return r.replace(Bx, function(e, t) {
			return t || m(e) || i.replace(":", "");
		});
	}, t.utcOffset = function() {
		return -Math.round(this.$d.getTimezoneOffset() / 15) * 15;
	}, t.diff = function(e, t, n) {
		var r = this, i = Zx.p(t), a = Yx(e), o = (a.utcOffset() - this.utcOffset()) * wx, s = this - a, c = function() {
			return Zx.m(r, a);
		}, l;
		switch (i) {
			case Fx:
				l = c() / 12;
				break;
			case Nx:
				l = c();
				break;
			case Px:
				l = c() / 3;
				break;
			case Mx:
				l = (s - o) / Dx;
				break;
			case "day":
				l = (s - o) / Ex;
				break;
			case jx:
				l = s / Tx;
				break;
			case Ax:
				l = s / wx;
				break;
			case kx:
				l = s / Cx;
				break;
			default: l = s;
		}
		return n ? l : Zx.a(l);
	}, t.daysInMonth = function() {
		return this.endOf(Nx).$D;
	}, t.$locale = function() {
		return Gx[this.$L];
	}, t.locale = function(e, t) {
		if (!e) return this.$L;
		var n = this.clone(), r = Jx(e, t, !0);
		return r && (n.$L = r), n;
	}, t.clone = function() {
		return Zx.w(this.$d, this);
	}, t.toDate = function() {
		return new Date(this.valueOf());
	}, t.toJSON = function() {
		return this.isValid() ? this.toISOString() : null;
	}, t.toISOString = function() {
		return this.$d.toISOString();
	}, t.toString = function() {
		return this.$d.toUTCString();
	}, e;
}(), eS = $x.prototype;
Yx.prototype = eS, [
	["$ms", Ox],
	["$s", kx],
	["$m", Ax],
	["$H", jx],
	["$W", "day"],
	["$M", Nx],
	["$y", Fx],
	["$D", Ix]
].forEach(function(e) {
	eS[e[1]] = function(t) {
		return this.$g(t, e[0], e[1]);
	};
}), Yx.extend = function(e, t) {
	return e.$i ||= (e(t, $x, Yx), !0), Yx;
}, Yx.locale = Jx, Yx.isDayjs = qx, Yx.unix = function(e) {
	return Yx(e * 1e3);
}, Yx.en = Gx[Wx], Yx.Ls = Gx, Yx.p = {};
//#endregion
//#region ../../crm/frontend/node_modules/dayjs/esm/plugin/relativeTime/index.js
var tS = (function(e, t, n) {
	e ||= {};
	var r = t.prototype, i = {
		future: "in %s",
		past: "%s ago",
		s: "a few seconds",
		m: "a minute",
		mm: "%d minutes",
		h: "an hour",
		hh: "%d hours",
		d: "a day",
		dd: "%d days",
		M: "a month",
		MM: "%d months",
		y: "a year",
		yy: "%d years"
	};
	n.en.relativeTime = i, r.fromToBase = function(t, r, a, o, s) {
		for (var c = a.$locale().relativeTime || i, l = e.thresholds || [
			{
				l: "s",
				r: 44,
				d: "second"
			},
			{
				l: "m",
				r: 89
			},
			{
				l: "mm",
				r: 44,
				d: "minute"
			},
			{
				l: "h",
				r: 89
			},
			{
				l: "hh",
				r: 21,
				d: "hour"
			},
			{
				l: "d",
				r: 35
			},
			{
				l: "dd",
				r: 25,
				d: "day"
			},
			{
				l: "M",
				r: 45
			},
			{
				l: "MM",
				r: 10,
				d: "month"
			},
			{
				l: "y",
				r: 17
			},
			{
				l: "yy",
				d: "year"
			}
		], u = l.length, d, f, p, m = 0; m < u; m += 1) {
			var h = l[m];
			h.d && (d = o ? n(t).diff(a, h.d, !0) : a.diff(t, h.d, !0));
			var g = (e.rounding || Math.round)(Math.abs(d));
			if (p = d > 0, g <= h.r || !h.r) {
				g <= 1 && m > 0 && (h = l[m - 1]);
				var _ = c[h.l];
				s && (g = s("" + g)), f = typeof _ == "string" ? _.replace("%d", g) : _(g, r, h.l, p);
				break;
			}
		}
		if (r) return f;
		var v = p ? c.future : c.past;
		return typeof v == "function" ? v(f) : v.replace("%s", f);
	};
	function a(e, t, n, i) {
		return r.fromToBase(e, t, n, i);
	}
	r.to = function(e, t) {
		return a(e, t, this, !0);
	}, r.from = function(e, t) {
		return a(e, t, this);
	};
	var o = function(e) {
		return e.$u ? n.utc() : n();
	};
	r.toNow = function(e) {
		return this.to(o(this), e);
	}, r.fromNow = function(e) {
		return this.from(o(this), e);
	};
}), nS = function(e) {
	return e.replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g, function(e, t, n) {
		return t || n.slice(1);
	});
}, rS = {
	LTS: "h:mm:ss A",
	LT: "h:mm A",
	L: "MM/DD/YYYY",
	LL: "MMMM D, YYYY",
	LLL: "MMMM D, YYYY h:mm A",
	LLLL: "dddd, MMMM D, YYYY h:mm A"
}, iS = function(e, t) {
	return e.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g, function(e, n, r) {
		var i = r && r.toUpperCase();
		return n || t[r] || rS[r] || nS(t[i]);
	});
}, aS = (function(e, t, n) {
	var r = t.prototype, i = r.format;
	n.en.formats = rS, r.format = function(e) {
		e === void 0 && (e = Lx);
		var t = this.$locale().formats, n = iS(e, t === void 0 ? {} : t);
		return i.call(this, n);
	};
});
//#endregion
//#region ../../crm/frontend/node_modules/dayjs/esm/plugin/updateLocale/index.js
function oS() {
	return oS = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, oS.apply(this, arguments);
}
var sS = (function(e, t, n) {
	n.updateLocale = function(e, t) {
		var r = n.Ls[e];
		if (r) return (t ? Object.keys(t) : []).forEach(function(e) {
			r[e] = r[e] && t[e] && typeof r[e] == "object" && typeof t[e] == "object" && !Array.isArray(r[e]) ? oS({}, r[e], t[e]) : t[e];
		}), r;
	};
}), cS = (function(e, t, n) {
	var r = t.prototype;
	r.isToday = function() {
		var e = "YYYY-MM-DD", t = n();
		return this.format(e) === t.format(e);
	};
}), lS = Ex * 365, uS = lS / 12, dS = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/, fS = {
	years: lS,
	months: uS,
	days: Ex,
	hours: Tx,
	minutes: wx,
	seconds: Cx,
	milliseconds: 1,
	weeks: Dx
}, pS = function(e) {
	return e instanceof SS;
}, mS, hS, gS = function(e, t, n) {
	return new SS(e, n, t.$l);
}, _S = function(e) {
	return hS.p(e) + "s";
}, vS = function(e) {
	return e < 0;
}, yS = function(e) {
	return vS(e) ? Math.ceil(e) : Math.floor(e);
}, bS = function(e) {
	return Math.abs(e);
}, xS = function(e, t) {
	return e ? vS(e) ? {
		negative: !0,
		format: "" + bS(e) + t
	} : {
		negative: !1,
		format: "" + e + t
	} : {
		negative: !1,
		format: ""
	};
}, SS = /*#__PURE__*/ function() {
	function e(e, t, n) {
		var r = this;
		if (this.$d = {}, this.$l = n, e === void 0 && (this.$ms = 0, this.parseFromMilliseconds()), t) return gS(e * fS[_S(t)], this);
		if (typeof e == "number") return this.$ms = e, this.parseFromMilliseconds(), this;
		if (typeof e == "object") return Object.keys(e).forEach(function(t) {
			r.$d[_S(t)] = e[t];
		}), this.calMilliseconds(), this;
		if (typeof e == "string") {
			var i = e.match(dS);
			if (i) {
				var a = i.slice(2).map(function(e) {
					return e == null ? 0 : Number(e);
				});
				return this.$d.years = a[0], this.$d.months = a[1], this.$d.weeks = a[2], this.$d.days = a[3], this.$d.hours = a[4], this.$d.minutes = a[5], this.$d.seconds = a[6], this.calMilliseconds(), this;
			}
		}
		return this;
	}
	var t = e.prototype;
	return t.calMilliseconds = function() {
		var e = this;
		this.$ms = Object.keys(this.$d).reduce(function(t, n) {
			return t + (e.$d[n] || 0) * fS[n];
		}, 0);
	}, t.parseFromMilliseconds = function() {
		var e = this.$ms;
		this.$d.years = yS(e / lS), e %= lS, this.$d.months = yS(e / uS), e %= uS, this.$d.days = yS(e / Ex), e %= Ex, this.$d.hours = yS(e / Tx), e %= Tx, this.$d.minutes = yS(e / wx), e %= wx, this.$d.seconds = yS(e / Cx), e %= Cx, this.$d.milliseconds = e;
	}, t.toISOString = function() {
		var e = xS(this.$d.years, "Y"), t = xS(this.$d.months, "M"), n = +this.$d.days || 0;
		this.$d.weeks && (n += this.$d.weeks * 7);
		var r = xS(n, "D"), i = xS(this.$d.hours, "H"), a = xS(this.$d.minutes, "M"), o = this.$d.seconds || 0;
		this.$d.milliseconds && (o += this.$d.milliseconds / 1e3, o = Math.round(o * 1e3) / 1e3);
		var s = xS(o, "S"), c = e.negative || t.negative || r.negative || i.negative || a.negative || s.negative, l = i.format || a.format || s.format ? "T" : "", u = (c ? "-" : "") + "P" + e.format + t.format + r.format + l + i.format + a.format + s.format;
		return u === "P" || u === "-P" ? "P0D" : u;
	}, t.toJSON = function() {
		return this.toISOString();
	}, t.format = function(e) {
		var t = e || "YYYY-MM-DDTHH:mm:ss", n = {
			Y: this.$d.years,
			YY: hS.s(this.$d.years, 2, "0"),
			YYYY: hS.s(this.$d.years, 4, "0"),
			M: this.$d.months,
			MM: hS.s(this.$d.months, 2, "0"),
			D: this.$d.days,
			DD: hS.s(this.$d.days, 2, "0"),
			H: this.$d.hours,
			HH: hS.s(this.$d.hours, 2, "0"),
			m: this.$d.minutes,
			mm: hS.s(this.$d.minutes, 2, "0"),
			s: this.$d.seconds,
			ss: hS.s(this.$d.seconds, 2, "0"),
			SSS: hS.s(this.$d.milliseconds, 3, "0")
		};
		return t.replace(Bx, function(e, t) {
			return t || String(n[e]);
		});
	}, t.as = function(e) {
		return this.$ms / fS[_S(e)];
	}, t.get = function(e) {
		var t = this.$ms, n = _S(e);
		return n === "milliseconds" ? t %= 1e3 : t = n === "weeks" ? yS(t / fS[n]) : this.$d[n], t || 0;
	}, t.add = function(e, t, n) {
		var r = t ? e * fS[_S(t)] : pS(e) ? e.$ms : gS(e, this).$ms;
		return gS(this.$ms + r * (n ? -1 : 1), this);
	}, t.subtract = function(e, t) {
		return this.add(e, t, !0);
	}, t.locale = function(e) {
		var t = this.clone();
		return t.$l = e, t;
	}, t.clone = function() {
		return gS(this.$ms, this);
	}, t.humanize = function(e) {
		return mS().add(this.$ms, "ms").locale(this.$l).fromNow(!e);
	}, t.valueOf = function() {
		return this.asMilliseconds();
	}, t.milliseconds = function() {
		return this.get("milliseconds");
	}, t.asMilliseconds = function() {
		return this.as("milliseconds");
	}, t.seconds = function() {
		return this.get("seconds");
	}, t.asSeconds = function() {
		return this.as("seconds");
	}, t.minutes = function() {
		return this.get("minutes");
	}, t.asMinutes = function() {
		return this.as("minutes");
	}, t.hours = function() {
		return this.get("hours");
	}, t.asHours = function() {
		return this.as("hours");
	}, t.days = function() {
		return this.get("days");
	}, t.asDays = function() {
		return this.as("days");
	}, t.weeks = function() {
		return this.get("weeks");
	}, t.asWeeks = function() {
		return this.as("weeks");
	}, t.months = function() {
		return this.get("months");
	}, t.asMonths = function() {
		return this.as("months");
	}, t.years = function() {
		return this.get("years");
	}, t.asYears = function() {
		return this.as("years");
	}, e;
}(), CS = function(e, t, n) {
	return e.add(t.years() * n, "y").add(t.months() * n, "M").add(t.days() * n, "d").add(t.hours() * n, "h").add(t.minutes() * n, "m").add(t.seconds() * n, "s").add(t.milliseconds() * n, "ms");
}, wS = (function(e, t, n) {
	mS = n, hS = n().$utils(), n.duration = function(e, t) {
		return gS(e, { $l: n.locale() }, t);
	}, n.isDuration = pS;
	var r = t.prototype.add, i = t.prototype.subtract;
	t.prototype.add = function(e, t) {
		return pS(e) ? CS(this, e, 1) : r.bind(this)(e, t);
	}, t.prototype.subtract = function(e, t) {
		return pS(e) ? CS(this, e, -1) : i.bind(this)(e, t);
	};
}), TS = /[+-]\d\d(?::?\d\d)?/g, ES = /([+-]|\d\d)/g;
function DS(e) {
	e === void 0 && (e = "");
	var t = e.match(TS);
	if (!t) return null;
	var n = ("" + t[0]).match(ES) || [
		"-",
		0,
		0
	], r = n[0], i = n[1], a = n[2], o = i * 60 + +a;
	return o === 0 ? 0 : r === "+" ? o : -o;
}
var OS = (function(e, t, n) {
	var r = t.prototype;
	n.utc = function(e) {
		return new t({
			date: e,
			utc: !0,
			args: arguments
		});
	}, r.utc = function(e) {
		var t = n(this.toDate(), {
			locale: this.$L,
			utc: !0
		});
		return e ? t.add(this.utcOffset(), Ax) : t;
	}, r.local = function() {
		return n(this.toDate(), {
			locale: this.$L,
			utc: !1
		});
	};
	var i = r.parse;
	r.parse = function(e) {
		e.utc && (this.$u = !0), this.$utils().u(e.$offset) || (this.$offset = e.$offset), i.call(this, e);
	};
	var a = r.init;
	r.init = function() {
		if (this.$u) {
			var e = this.$d;
			this.$y = e.getUTCFullYear(), this.$M = e.getUTCMonth(), this.$D = e.getUTCDate(), this.$W = e.getUTCDay(), this.$H = e.getUTCHours(), this.$m = e.getUTCMinutes(), this.$s = e.getUTCSeconds(), this.$ms = e.getUTCMilliseconds();
		} else a.call(this);
	};
	var o = r.utcOffset;
	r.utcOffset = function(e, t) {
		var n = this.$utils().u;
		if (n(e)) return this.$u ? 0 : n(this.$offset) ? o.call(this) : this.$offset;
		if (typeof e == "string" && (e = DS(e), e === null)) return this;
		var r = Math.abs(e) <= 16 ? e * 60 : e;
		if (r === 0) return this.utc(t);
		var i = this.clone();
		if (t) return i.$offset = r, i.$u = !1, i;
		var a = this.$u ? this.toDate().getTimezoneOffset() : -1 * this.utcOffset();
		return i = this.local().add(r + a, Ax), i.$offset = r, i.$x.$localOffset = a, i;
	};
	var s = r.format, c = "YYYY-MM-DDTHH:mm:ss[Z]";
	r.format = function(e) {
		var t = e || (this.$u ? c : "");
		return s.call(this, t);
	}, r.valueOf = function() {
		var e = this.$utils().u(this.$offset) ? 0 : this.$offset + (this.$x.$localOffset || this.$d.getTimezoneOffset());
		return this.$d.valueOf() - e * wx;
	}, r.isUTC = function() {
		return !!this.$u;
	}, r.toISOString = function() {
		return this.toDate().toISOString();
	}, r.toString = function() {
		return this.toDate().toUTCString();
	};
	var l = r.toDate;
	r.toDate = function(e) {
		return e === "s" && this.$offset ? n(this.format("YYYY-MM-DD HH:mm:ss:SSS")).toDate() : l.call(this);
	};
	var u = r.diff;
	r.diff = function(e, t, r) {
		if (e && this.$u === e.$u) return u.call(this, e, t, r);
		var i = this.local(), a = n(e).local();
		return u.call(i, a, t, r);
	};
}), kS = {
	year: 0,
	month: 1,
	day: 2,
	hour: 3,
	minute: 4,
	second: 5
}, AS = {}, jS = function(e, t) {
	t === void 0 && (t = {});
	var n = t.timeZoneName || "short", r = e + "|" + n, i = AS[r];
	return i || (i = new Intl.DateTimeFormat("en-US", {
		hour12: !1,
		timeZone: e,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		timeZoneName: n
	}), AS[r] = i), i;
}, MS = (function(e, t, n) {
	var r, i = function(e, t, n) {
		n === void 0 && (n = {});
		var r = new Date(e);
		return jS(t, n).formatToParts(r);
	}, a = function(e, t) {
		for (var r = i(e, t), a = [], o = 0; o < r.length; o += 1) {
			var s = r[o], c = s.type, l = s.value, u = kS[c];
			u >= 0 && (a[u] = parseInt(l, 10));
		}
		var d = a[3], f = d === 24 ? 0 : d, p = a[0] + "-" + a[1] + "-" + a[2] + " " + f + ":" + a[4] + ":" + a[5] + ":000", m = n.utc(p).valueOf(), h = +e, g = h % 1e3;
		return h -= g, (m - h) / 6e4;
	}, o = function(e, t, n) {
		var r = e - t * 60 * 1e3, i = a(r, n);
		if (t === i) return [r, t];
		r -= (i - t) * 60 * 1e3;
		var o = a(r, n);
		return i === o ? [r, i] : [e - Math.min(i, o) * 60 * 1e3, Math.max(i, o)];
	}, s = t.prototype;
	s.tz = function(e, t) {
		e === void 0 && (e = r);
		var i = this.utcOffset(), a = this.toDate(), o = a.toLocaleString("en-US", { timeZone: e }), s = Math.round((a - new Date(o)) / 1e3 / 60), c = -Math.round(a.getTimezoneOffset() / 15) * 15 - s, l = !Number(c), u;
		if (l) u = this.utcOffset(0, t);
		else if (u = n(o, { locale: this.$L }).$set(Ox, this.$ms).utcOffset(c, !0), t) {
			var d = u.utcOffset();
			u = u.add(i - d, Ax);
		}
		return u.$x.$timezone = e, u;
	}, s.offsetName = function(e) {
		var t = this.$x.$timezone || n.tz.guess(), r = i(this.valueOf(), t, { timeZoneName: e }).find(function(e) {
			return e.type.toLowerCase() === "timezonename";
		});
		return r && r.value;
	};
	var c = s.startOf;
	s.startOf = function(e, t) {
		if (!this.$x || !this.$x.$timezone) return c.call(this, e, t);
		var r = n(this.format("YYYY-MM-DD HH:mm:ss:SSS"), { locale: this.$L });
		return c.call(r, e, t).tz(this.$x.$timezone, !0);
	}, n.tz = function(e, t, i) {
		var s = i && t, c = i || t || r, l = a(+n(), c);
		if (typeof e != "string") return n(e).tz(c);
		var u = o(n.utc(e, s).valueOf(), l, c), d = u[0], f = u[1], p = n(d).utcOffset(f);
		return p.$x.$timezone = c, p;
	}, n.tz.guess = function() {
		return Intl.DateTimeFormat().resolvedOptions().timeZone;
	}, n.tz.setDefault = function(e) {
		r = e;
	};
}), NS = (function(e, t) {
	var n = t.prototype, r = n.format;
	n.format = function(e) {
		var t = this, n = this.$locale();
		if (!this.isValid()) return r.bind(this)(e);
		var i = this.$utils(), a = (e || "YYYY-MM-DDTHH:mm:ssZ").replace(/\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g, function(e) {
			switch (e) {
				case "Q": return Math.ceil((t.$M + 1) / 3);
				case "Do": return n.ordinal(t.$D);
				case "gggg": return t.weekYear();
				case "GGGG": return t.isoWeekYear();
				case "wo": return n.ordinal(t.week(), "W");
				case "w":
				case "ww": return i.s(t.week(), e === "w" ? 1 : 2, "0");
				case "W":
				case "WW": return i.s(t.isoWeek(), e === "W" ? 1 : 2, "0");
				case "k":
				case "kk": return i.s(String(t.$H === 0 ? 24 : t.$H), e === "k" ? 1 : 2, "0");
				case "X": return Math.floor(t.$d.getTime() / 1e3);
				case "x": return t.$d.getTime();
				case "z": return "[" + t.offsetName() + "]";
				case "zzz": return "[" + t.offsetName("long") + "]";
				default: return e;
			}
		});
		return r.bind(this)(a);
	};
}), PS = /(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g, FS = /\d/, IS = /\d\d/, LS = /\d{3}/, RS = /\d{4}/, zS = /\d\d?/, BS = /[+-]?\d+/, VS = /[+-]\d\d:?(\d\d)?|Z/, HS = /\d*[^-_:/,()\s\d]+/, US = {}, WS = function(e) {
	return e = +e, e + (e > 68 ? 1900 : 2e3);
};
function GS(e) {
	if (!e || e === "Z") return 0;
	var t = e.match(/([+-]|\d\d)/g), n = +(t[1] * 60) + (+t[2] || 0);
	return n === 0 ? 0 : t[0] === "+" ? -n : n;
}
var KS = function(e) {
	return function(t) {
		this[e] = +t;
	};
}, qS = [VS, function(e) {
	var t = this.zone ||= {};
	t.offset = GS(e);
}], JS = function(e) {
	var t = US[e];
	return t && (t.indexOf ? t : t.s.concat(t.f));
}, YS = function(e, t) {
	var n, r = US.meridiem;
	if (!r) n = e === (t ? "pm" : "PM");
	else for (var i = 1; i <= 24; i += 1) if (e.indexOf(r(i, 0, t)) > -1) {
		n = i > 12;
		break;
	}
	return n;
}, XS = {
	A: [HS, function(e) {
		this.afternoon = YS(e, !1);
	}],
	a: [HS, function(e) {
		this.afternoon = YS(e, !0);
	}],
	Q: [FS, function(e) {
		this.month = (e - 1) * 3 + 1;
	}],
	S: [FS, function(e) {
		this.milliseconds = e * 100;
	}],
	SS: [IS, function(e) {
		this.milliseconds = e * 10;
	}],
	SSS: [LS, function(e) {
		this.milliseconds = +e;
	}],
	s: [zS, KS("seconds")],
	ss: [zS, KS("seconds")],
	m: [zS, KS("minutes")],
	mm: [zS, KS("minutes")],
	H: [zS, KS("hours")],
	h: [zS, KS("hours")],
	HH: [zS, KS("hours")],
	hh: [zS, KS("hours")],
	D: [zS, KS("day")],
	DD: [IS, KS("day")],
	Do: [HS, function(e) {
		var t = US.ordinal, n = e.match(/\d+/);
		if (this.day = n[0], t) for (var r = 1; r <= 31; r += 1) t(r).replace(/\[|\]/g, "") === e && (this.day = r);
	}],
	w: [zS, KS("week")],
	ww: [IS, KS("week")],
	M: [zS, KS("month")],
	MM: [IS, KS("month")],
	MMM: [HS, function(e) {
		var t = JS("months"), n = (JS("monthsShort") || t.map(function(e) {
			return e.slice(0, 3);
		})).indexOf(e) + 1;
		if (n < 1) throw Error();
		this.month = n % 12 || n;
	}],
	MMMM: [HS, function(e) {
		var t = JS("months").indexOf(e) + 1;
		if (t < 1) throw Error();
		this.month = t % 12 || t;
	}],
	Y: [BS, KS("year")],
	YY: [IS, function(e) {
		this.year = WS(e);
	}],
	YYYY: [RS, KS("year")],
	Z: qS,
	ZZ: qS
};
function ZS(e) {
	var t = e.afternoon;
	if (t !== void 0) {
		var n = e.hours;
		t ? n < 12 && (e.hours += 12) : n === 12 && (e.hours = 0), delete e.afternoon;
	}
}
function QS(e) {
	e = iS(e, US && US.formats);
	for (var t = e.match(PS), n = t.length, r = 0; r < n; r += 1) {
		var i = t[r], a = XS[i], o = a && a[0], s = a && a[1];
		s ? t[r] = {
			regex: o,
			parser: s
		} : t[r] = i.replace(/^\[|\]$/g, "");
	}
	return function(e) {
		for (var r = {}, i = 0, a = 0; i < n; i += 1) {
			var o = t[i];
			if (typeof o == "string") a += o.length;
			else {
				var s = o.regex, c = o.parser, l = e.slice(a), u = s.exec(l)[0];
				c.call(r, u), e = e.replace(u, "");
			}
		}
		return ZS(r), r;
	};
}
var $S = function(e, t, n, r) {
	try {
		if (["x", "X"].indexOf(t) > -1) return /* @__PURE__ */ new Date((t === "X" ? 1e3 : 1) * e);
		var i = QS(t)(e), a = i.year, o = i.month, s = i.day, c = i.hours, l = i.minutes, u = i.seconds, d = i.milliseconds, f = i.zone, p = i.week, m = /* @__PURE__ */ new Date(), h = s || (!a && !o ? m.getDate() : 1), g = a || m.getFullYear(), _ = 0;
		a && !o || (_ = o > 0 ? o - 1 : m.getMonth());
		var v = c || 0, y = l || 0, b = u || 0, x = d || 0;
		if (f) return new Date(Date.UTC(g, _, h, v, y, b, x + f.offset * 60 * 1e3));
		if (n) return new Date(Date.UTC(g, _, h, v, y, b, x));
		var S = new Date(g, _, h, v, y, b, x);
		return p && (S = r(S).week(p).toDate()), S;
	} catch {
		return /* @__PURE__ */ new Date("");
	}
};
Yx.extend(sS), Yx.extend(tS), Yx.extend(aS), Yx.extend(cS), Yx.extend(wS), Yx.extend(OS), Yx.extend(MS), Yx.extend(NS), Yx.extend((function(e, t, n) {
	n.p.customParseFormat = !0, e && e.parseTwoDigitYear && (WS = e.parseTwoDigitYear);
	var r = t.prototype, i = r.parse;
	r.parse = function(e) {
		var t = e.date, r = e.utc, a = e.args;
		this.$u = r;
		var o = a[1];
		if (typeof o == "string") {
			var s = a[2] === !0, c = a[3] === !0, l = s || c, u = a[2];
			c && (u = a[2]), US = this.$locale(), !s && u && (US = n.Ls[u]), this.$d = $S(t, o, r, n), this.init(), u && u !== !0 && (this.$L = this.locale(u).$L), l && t != this.format(o) && (this.$d = /* @__PURE__ */ new Date("")), US = {};
		} else if (o instanceof Array) for (var d = o.length, f = 1; f <= d; f += 1) {
			a[1] = o[f - 1];
			var p = n.apply(this, a);
			if (p.isValid()) {
				this.$d = p.$d, this.$L = p.$L, this.init();
				break;
			}
			f === d && (this.$d = /* @__PURE__ */ new Date(""));
		}
		else i.call(this, e);
	};
}));
function eC() {
	return Intl.DateTimeFormat().resolvedOptions().timeZone;
}
function tC(e) {
	let t = Du("systemTimezone"), n = Du("localTimezone") || eC();
	return t ? e ? Yx.tz(e, t).tz(n) : Yx().tz(n) : Yx(e);
}
function nC(e) {
	let t = Du("systemTimezone"), n = Du("localTimezone") || eC();
	return t ? e ? Yx.tz(e, n).tz(t) : Yx().tz(t) : Yx(e);
}
var rC = Yx, iC = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
function aC(e, t) {
	return rC(`${e}-${t + 1}-01`);
}
function oC(e, t, n) {
	let r = aC(e, t).startOf("week"), i = [], a = r, o = rC(n), s = tC().format("YYYY-MM-DD");
	for (let e = 0; e < 42; e++) i.push({
		date: a,
		key: a.format("YYYY-MM-DD"),
		inMonth: a.month() === t,
		isToday: a.isSame(s, "day"),
		isSelected: o.isValid() && a.isSame(o, "day")
	}), a = a.add(1, "day");
	let c = [];
	for (let e = 0; e < i.length; e += 7) c.push(i.slice(e, e + 7));
	return c;
}
function sC(e) {
	return !e || e.toString() === "Invalid Date" ? "" : rC(e).set("hour", 0).set("minute", 0).set("second", 0).set("millisecond", 0).format("YYYY-MM-DD");
}
function cC(e) {
	let { year: t, monthIndex: n, from: r, to: i, preview: a, isUnavailable: o } = e, s = oC(t, n, ""), c = r ? rC(r) : null, l = i ? rC(i) : null, u = !l && c && a ? a : null, d = u && u.isAfter(c, "day") ? u : null, f = u && u.isBefore(c, "day") ? u : null;
	return s.map((e) => e.map((e) => {
		let t = !!(c && e.date.isSame(c, "day")), n = !!(l && e.date.isSame(l, "day")), r = !1;
		return c && l ? r = e.date.isAfter(c, "day") && e.date.isBefore(l, "day") : d && c ? r = e.date.isAfter(c, "day") && !e.date.isAfter(d, "day") : f && c && (r = !e.date.isBefore(f, "day") && e.date.isBefore(c, "day")), {
			...e,
			isSelected: !1,
			isUnavailable: o(e.date),
			isRangeStart: t,
			isRangeEnd: n,
			inRange: r
		};
	}));
}
function lC(e) {
	let [t, n] = e;
	return t && n && t > n ? [n, t] : [t, n];
}
function uC(e) {
	return `${e[0] ?? ""},${e[1] ?? ""}`;
}
function dC(e, t) {
	let [n, r] = e, i = t.format("YYYY-MM-DD");
	return !n || r ? [i, ""] : lC([n, i]);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/DatePicker/CalendarPanel.vue?vue&type=script&setup=true&lang.ts
var fC = { class: "select-none text-base text-ink-gray-9" }, pC = {
	key: 0,
	class: "flex items-center justify-between p-2 pb-0 gap-1"
}, mC = { class: "text-sm-medium text-ink-gray-7" }, hC = {
	key: 1,
	class: "flex items-center justify-between p-2 pb-0 gap-1"
}, gC = {
	key: 0,
	class: "flex items-center"
}, _C = { class: "p-2" }, vC = { class: "flex items-center text-xs-medium uppercase text-ink-gray-4 mb-1 gap-0.5" }, yC = { class: "flex flex-col gap-0.5" }, bC = {
	key: 0,
	class: "size-7",
	"aria-hidden": "true"
}, xC = [
	"aria-selected",
	"aria-disabled",
	"aria-label",
	"disabled",
	"data-value",
	"data-outside-view",
	"data-disabled",
	"tabindex",
	"onMouseenter",
	"onClick",
	"onKeydown"
], SC = {
	key: 1,
	class: "flex h-52 w-52",
	"aria-label": "Select month and year"
}, CC = [
	"data-selected",
	"aria-selected",
	"onClick"
], wC = [
	"data-selected",
	"aria-selected",
	"onClick"
], TC = 366, EC = /* @__PURE__ */ B({
	__name: "CalendarPanel",
	props: {
		view: {},
		currentYear: {},
		currentMonth: {},
		weeks: {},
		todayLabel: { default: "" },
		hidePrev: {
			type: Boolean,
			default: !1
		},
		hideNext: {
			type: Boolean,
			default: !1
		},
		hideToday: {
			type: Boolean,
			default: !1
		},
		hideOutOfMonth: {
			type: Boolean,
			default: !1
		},
		centerHeader: {
			type: Boolean,
			default: !1
		},
		min: {},
		max: {},
		focusedDate: {}
	},
	emits: [
		"prev",
		"next",
		"today",
		"cycleView",
		"selectMonth",
		"selectYear",
		"selectDate",
		"hoverCell",
		"navigate",
		"update:focusedDate"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Z(() => {
			let e = r.currentYear, t = r.min ? Number(r.min.slice(0, 4)) : e - 100, n = r.max ? Number(r.max.slice(0, 4)) : e + 10, i = Math.min(t, e), a = Math.max(n, e);
			return Array.from({ length: a - i + 1 }, (e, t) => i + t);
		}), o = /* @__PURE__ */ F(null), s = /* @__PURE__ */ F(null);
		function c(e) {
			let t = e?.querySelector("[data-selected]");
			!e || !t || (e.scrollTop = t.offsetTop - e.clientHeight / 2 + t.clientHeight / 2);
		}
		z(() => r.view, (e) => {
			e === "monthYear" && L(() => {
				c(o.value), c(s.value);
			});
		});
		let l = /* @__PURE__ */ F(null);
		function u(e) {
			return !!r.focusedDate && e.date.isSame(r.focusedDate, "day");
		}
		function d(e) {
			let t = e.flat(), n = t.find((e) => (e.isSelected || e.isRangeStart || e.isRangeEnd) && !e.isUnavailable && e.inMonth);
			if (n) return n.date;
			let r = t.find((e) => e.isToday && e.inMonth && !e.isUnavailable);
			return r ? r.date : t.find((e) => e.inMonth && !e.isUnavailable)?.date ?? null;
		}
		z(() => r.focusedDate, (e) => {
			e && L(() => {
				let t = e.format("YYYY-MM-DD"), n = l.value?.querySelector(`[data-value='${t}']:not([data-outside-view])`);
				n && document.activeElement?.hasAttribute("data-value") && n.focus();
			});
		});
		function f(e, t, n = !1, a = 0) {
			if (r.min && e.isBefore(r.min, "day") || r.max && e.isAfter(r.max, "day") || a > TC) return;
			let o = e.format("YYYY-MM-DD"), s = l.value?.querySelector(`[data-value='${o}']:not([data-outside-view])`);
			if (!s) {
				if (n) return;
				i("navigate", e), L(() => f(e, t, !0, a));
				return;
			}
			if (s.hasAttribute("data-disabled")) {
				f(e.add(t, "day"), t, !1, a + 1);
				return;
			}
			i("update:focusedDate", e), s.focus();
		}
		function p() {
			let e = r.focusedDate ?? d(r.weeks);
			e && (i("update:focusedDate", e), L(() => {
				let t = e.format("YYYY-MM-DD");
				(l.value?.querySelector(`[data-value='${t}']:not([data-outside-view])`))?.focus();
			}));
		}
		t({ focusInitialCell: p });
		let m = [
			"S",
			"M",
			"T",
			"W",
			"T",
			"F",
			"S"
		];
		function h(e) {
			return e.isSelected || e.isRangeStart || e.isRangeEnd ? "true" : "false";
		}
		function g(e) {
			return e.date.format("YYYY-MM-DD") + (e.isToday ? " (Today)" : "");
		}
		function _(e) {
			let t = e.isToday ? "font-semibold" : "", n = [e.inMonth ? "text-ink-gray-8" : "text-ink-gray-3", e.isToday ? "text-ink-gray-9" : ""];
			return e.isUnavailable ? [
				"rounded-4",
				...n,
				t,
				"opacity-30 cursor-not-allowed"
			] : e.isRangeStart || e.isRangeEnd || e.isSelected ? [
				"rounded-4",
				t,
				"bg-surface-gray-9 text-ink-base hover:bg-surface-gray-9 cursor-pointer"
			] : e.inRange ? [
				"rounded-4",
				...n,
				t,
				"bg-surface-gray-3 hover:bg-surface-gray-3 cursor-pointer"
			] : [
				"rounded-4",
				...n,
				t,
				"hover:bg-surface-gray-2 cursor-pointer"
			];
		}
		return (t, n) => (U(), W("div", fC, [e.centerHeader ? (U(), W("div", pC, [
			q(I(cy), {
				class: M({ invisible: e.hidePrev }),
				label: "previous",
				variant: "ghost",
				icon: "lucide-chevron-left",
				onClick: n[0] ||= (e) => i("prev")
			}, null, 8, ["class"]),
			K("span", mC, P(I(iC)[e.currentMonth]) + " " + P(e.currentYear), 1),
			q(I(cy), {
				class: M({ invisible: e.hideNext }),
				label: "next",
				variant: "ghost",
				icon: "lucide-chevron-right",
				onClick: n[1] ||= (e) => i("next")
			}, null, 8, ["class"])
		])) : (U(), W("div", hC, [q(I(cy), {
			variant: "ghost",
			size: "sm",
			class: "text-sm-medium text-ink-gray-7",
			label: "cycle-calendar-view",
			onClick: n[2] ||= (e) => i("cycleView")
		}, {
			default: R(() => [ps(P(I(iC)[e.currentMonth]) + " " + P(e.currentYear), 1)]),
			_: 1
		}), e.view === "date" ? (U(), W("div", gC, [
			e.hidePrev ? Y("", !0) : (U(), G(I(cy), {
				key: 0,
				label: "previous",
				variant: "ghost",
				icon: "lucide-chevron-left",
				onClick: n[3] ||= (e) => i("prev")
			})),
			e.todayLabel && !e.hideToday ? (U(), G(I(cy), {
				key: 1,
				label: e.todayLabel,
				variant: "ghost",
				class: "text-xs",
				onClick: n[4] ||= (e) => i("today")
			}, null, 8, ["label"])) : Y("", !0),
			e.hideNext ? Y("", !0) : (U(), G(I(cy), {
				key: 2,
				label: "next",
				variant: "ghost",
				icon: "lucide-chevron-right",
				onClick: n[5] ||= (e) => i("next")
			}))
		])) : Y("", !0)])), K("div", _C, [e.view === "date" ? (U(), W("div", {
			key: 0,
			ref_key: "gridRef",
			ref: l,
			role: "grid",
			"aria-label": "Calendar dates",
			onMouseleave: n[6] ||= (e) => i("hoverCell", null)
		}, [K("div", vC, [(U(), W(H, null, ia(m, (e, t) => K("div", {
			key: t,
			class: "flex size-7 items-center justify-center"
		}, P(e), 1)), 64))]), K("div", yC, [(U(!0), W(H, null, ia(e.weeks, (t, n) => (U(), W("div", {
			key: n,
			class: "flex gap-0.5",
			role: "row"
		}, [(U(!0), W(H, null, ia(t, (t) => (U(), W(H, { key: t.key }, [e.hideOutOfMonth && !t.inMonth ? (U(), W("div", bC)) : (U(), W("button", {
			key: 1,
			type: "button",
			class: M(["flex size-7 items-center justify-center text-sm transition-colors duration-100", _(t)]),
			role: "gridcell",
			"aria-selected": h(t),
			"aria-disabled": t.isUnavailable ? "true" : void 0,
			"aria-label": g(t),
			disabled: t.isUnavailable,
			"data-value": t.key,
			"data-outside-view": t.inMonth ? void 0 : "",
			"data-disabled": t.isUnavailable ? "" : void 0,
			tabindex: u(t) ? 0 : -1,
			onMouseenter: (e) => i("hoverCell", t.date),
			onClick: (e) => !t.isUnavailable && i("selectDate", t.date),
			onKeydown: [
				Kl(Wl((e) => f(t.date.subtract(1, "day"), -1), ["prevent"]), ["left"]),
				Kl(Wl((e) => f(t.date.add(1, "day"), 1), ["prevent"]), ["right"]),
				Kl(Wl((e) => f(t.date.subtract(7, "day"), -1), ["prevent"]), ["up"]),
				Kl(Wl((e) => f(t.date.add(7, "day"), 1), ["prevent"]), ["down"]),
				Kl(Wl((e) => f(t.date.subtract(t.date.day(), "day"), -1), ["prevent"]), ["home"]),
				Kl(Wl((e) => f(t.date.add(6 - t.date.day(), "day"), 1), ["prevent"]), ["end"]),
				Kl(Wl((e) => f(e.shiftKey ? t.date.subtract(1, "year") : t.date.subtract(1, "month"), -1), ["prevent"]), ["page-up"]),
				Kl(Wl((e) => f(e.shiftKey ? t.date.add(1, "year") : t.date.add(1, "month"), 1), ["prevent"]), ["page-down"]),
				Kl(Wl((e) => !t.isUnavailable && i("selectDate", t.date), ["prevent"]), ["enter"]),
				Kl(Wl((e) => !t.isUnavailable && i("selectDate", t.date), ["prevent"]), ["space"])
			]
		}, P(t.date.date()), 43, xC))], 64))), 128))]))), 128))])], 544)) : (U(), W("div", SC, [K("div", {
			ref_key: "yearListRef",
			ref: o,
			class: "relative flex w-1/2 flex-col gap-0.5 overflow-y-auto",
			role: "listbox",
			"aria-label": "Select year"
		}, [(U(!0), W(H, null, ia(a.value, (t) => (U(), W("button", {
			type: "button",
			key: t,
			class: M(["w-full text-ink-gray-8 h-7 shrink-0 rounded-4 py-1 text-sm leading-tighter text-center cursor-pointer transition-colors duration-100", t === e.currentYear ? "bg-surface-gray-2 hover:bg-surface-gray-3" : " hover:bg-surface-gray-1"]),
			"data-selected": t === e.currentYear ? "" : void 0,
			"aria-selected": t === e.currentYear ? "true" : "false",
			onClick: (e) => i("selectYear", t)
		}, P(t), 11, CC))), 128))], 512), K("div", {
			ref_key: "monthListRef",
			ref: s,
			class: "relative flex w-1/2 flex-col gap-0.5 overflow-y-auto pl-1.5",
			role: "listbox",
			"aria-label": "Select month"
		}, [(U(!0), W(H, null, ia(I(iC), (t, n) => (U(), W("button", {
			type: "button",
			key: t,
			class: M(["w-full text-ink-gray-8 shrink-0 h-7 rounded-4 py-1 text-sm leading-tighter text-center cursor-pointer transition-colors duration-100", n === e.currentMonth ? "bg-surface-gray-2 hover:bg-surface-gray-3" : " hover:bg-surface-gray-1"]),
			"data-selected": n === e.currentMonth ? "" : void 0,
			"aria-selected": n === e.currentMonth ? "true" : "false",
			onClick: (e) => i("selectMonth", n)
		}, P(t), 11, wC))), 128))], 512)]))])]));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/DatePicker/composables.ts
function DC() {
	let e = /* @__PURE__ */ F("date"), t = /* @__PURE__ */ F(rC().year()), n = /* @__PURE__ */ F(rC().month());
	function r() {
		let e = aC(t.value, n.value).subtract(1, "month");
		t.value = e.year(), n.value = e.month();
	}
	function i() {
		let e = aC(t.value, n.value).add(1, "month");
		t.value = e.year(), n.value = e.month();
	}
	function a() {
		e.value = e.value === "date" ? "monthYear" : "date";
	}
	function o(t) {
		n.value = t, e.value = "date";
	}
	function s(e) {
		t.value = e;
	}
	function c(e) {
		t.value = e.year(), n.value = e.month();
	}
	function l() {
		e.value = "date";
	}
	return {
		view: e,
		currentYear: t,
		currentMonth: n,
		prev: r,
		next: i,
		cycleView: a,
		selectMonth: o,
		selectYear: s,
		focusOn: c,
		resetView: l
	};
}
function OC(e) {
	return {
		resolvedSide: Z(() => e.side ?? "bottom"),
		resolvedAlign: Z(() => e.align ?? "start"),
		resolvedOffset: Z(() => e.offset ?? 4)
	};
}
function kC(e) {
	return Z(() => e.typeable === !1);
}
function AC(e) {
	return Z(() => e.keepOpen === !0);
}
function jC(e) {
	return function(t) {
		if (!t) return null;
		let n = String(t).trim();
		if (!n) return null;
		let r = e();
		if (r) {
			let e = rC(n, r, !0);
			if (e.isValid()) return e;
		}
		let i = rC(n);
		if (i.isValid()) return i;
		let a = sC(n);
		if (a) {
			let e = rC(a);
			if (e.isValid()) return e;
		}
		return null;
	};
}
function MC(e, t, n) {
	return function(r) {
		let i = e(), a = t(), o = n();
		return !!(i && r.isBefore(rC(i), "day") || a && r.isAfter(rC(a), "day") || o?.(r));
	};
}
function NC(e) {
	let t = /* @__PURE__ */ F(null), n = null;
	function r() {
		let n = e.anchor();
		if (n?.isValid() && !e.isUnavailable(n)) {
			t.value = n;
			return;
		}
		let r = e.months().flatMap(({ year: e, month: t }) => oC(e, t, "").flat()).filter((t) => t.inMonth && !e.isUnavailable(t.date)), i = r.find((e) => e.isToday) ?? r[0];
		i && (t.value = i.date);
	}
	z(e.key, (t) => {
		if (t === n) return;
		e.resetView();
		let i = e.anchor();
		i?.isValid() && e.focusOn(i), r();
	}, { immediate: !0 });
	function i(e) {
		n = e;
	}
	function a() {
		for (let t of e.panels()) t?.focusInitialCell();
	}
	return {
		focusedDate: t,
		markOwnCommit: i,
		focus: a
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/DatePicker/DateCalendar.vue?vue&type=script&setup=true&lang.ts
var PC = "YYYY-MM-DD", FC = /* @__PURE__ */ B({
	__name: "DateCalendar",
	props: /*@__PURE__*/ Ta({
		min: {},
		max: {},
		isDateUnavailable: {},
		todayLabel: { default: "Today" }
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ Ta(["select", "today"], ["update:modelValue"]),
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = qa(e, "modelValue"), { view: o, currentYear: s, currentMonth: c, prev: l, next: u, cycleView: d, selectMonth: f, selectYear: p, focusOn: m, resetView: h } = DC(), g = MC(() => r.min, () => r.max, () => r.isDateUnavailable), _ = Z(() => oC(s.value, c.value, a.value).map((e) => e.map((e) => ({
			...e,
			isUnavailable: g(e.date)
		})))), v = /* @__PURE__ */ F(null), { focusedDate: y, markOwnCommit: b, focus: x } = NC({
			key: () => a.value,
			anchor: () => a.value ? rC(a.value) : null,
			months: () => [{
				year: s.value,
				month: c.value
			}],
			isUnavailable: g,
			focusOn: m,
			resetView: h,
			panels: () => [v.value]
		});
		function S(e) {
			b(e), a.value = e;
		}
		function C(e) {
			if (g(e)) return;
			let t = e.format(PC);
			S(t), i("select", t);
		}
		function w() {
			let e = tC();
			if (g(e)) return;
			let t = e.format(PC);
			S(t), i("today", t);
		}
		return t({ focus: x }), (e, t) => (U(), G(EC, {
			ref_key: "panelRef",
			ref: v,
			view: I(o),
			"current-year": I(s),
			"current-month": I(c),
			weeks: _.value,
			"today-label": r.todayLabel,
			min: r.min,
			max: r.max,
			"focused-date": I(y),
			"onUpdate:focusedDate": t[0] ||= (e) => /* @__PURE__ */ sn(y) ? y.value = e : null,
			onPrev: I(l),
			onNext: I(u),
			onToday: w,
			onCycleView: I(d),
			onSelectMonth: I(f),
			onSelectYear: I(p),
			onSelectDate: C,
			onNavigate: I(m)
		}, null, 8, [
			"view",
			"current-year",
			"current-month",
			"weeks",
			"today-label",
			"min",
			"max",
			"focused-date",
			"onPrev",
			"onNext",
			"onCycleView",
			"onSelectMonth",
			"onSelectYear",
			"onNavigate"
		]));
	}
}), IC = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "Popover",
	props: {
		open: {
			type: Boolean,
			default: void 0
		},
		side: { default: "bottom" },
		align: { default: "start" },
		offset: { default: 4 },
		portalTo: {},
		collisionPadding: { default: 10 },
		dismissible: {
			type: Boolean,
			default: !0
		},
		autoFocus: {
			type: Boolean,
			default: !0
		},
		trigger: { default: "click" },
		reference: {},
		matchTriggerWidth: {
			type: Boolean,
			default: !1
		},
		bare: {
			type: Boolean,
			default: !1
		},
		arrow: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"update:open",
		"open",
		"close"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = Hv(() => r.portalTo), a = n, o = Z(() => r.open !== void 0), s = /* @__PURE__ */ F(!1), c = /* @__PURE__ */ F(null), l = /* @__PURE__ */ F(null), u = Z({
			get: () => o.value ? !!r.open : s.value,
			set: (e) => {
				o.value || (s.value = e), a("update:open", e);
			}
		});
		z(u, (e) => a(e ? "open" : "close"));
		function d() {
			let e = l.value?.$el;
			return e instanceof HTMLElement ? e.querySelector("[data-slot=\"content\"]") : null;
		}
		function f() {
			u.value ||= !0;
		}
		function p() {
			u.value &&= !1;
		}
		function m(e) {
			e ? f() : p();
		}
		t({
			open: f,
			close: p,
			get contentEl() {
				return d();
			}
		});
		let h = Z(() => ({
			open: u.value,
			setOpen: m,
			close: p
		}));
		function g(e) {
			r.autoFocus || e.preventDefault();
		}
		function _(e) {
			r.dismissible || e.preventDefault();
		}
		function v(e) {
			if (!r.dismissible) {
				e.preventDefault();
				return;
			}
			let t = e.target, n = c.value?.$el;
			n && (n.contains(t) || n === t) && e.preventDefault();
		}
		return (t, n) => (U(), G(I(E_), {
			open: u.value,
			"onUpdate:open": n[0] ||= (e) => u.value = e
		}, {
			default: R(() => [q(I(D_), {
				reference: e.reference,
				"as-child": ""
			}, {
				default: R(() => [(U(), G(ea(e.trigger === "manual" ? I(Cf) : I(P_)), {
					ref_key: "triggerRef",
					ref: c,
					"as-child": "",
					"data-slot": "trigger"
				}, {
					default: R(() => [V(t.$slots, "trigger", N(J(h.value)))]),
					_: 3
				}, 512))]),
				_: 3
			}, 8, ["reference"]), q(I(N_), { to: I(i) }, {
				default: R(() => [q(I(M_), {
					ref_key: "contentRef",
					ref: l,
					"data-slot": "content",
					class: "z-[100]",
					side: e.side,
					align: e.align,
					"side-offset": e.offset,
					"collision-padding": e.collisionPadding,
					style: fe({ minWidth: e.matchTriggerWidth ? "var(--reka-popover-trigger-width)" : void 0 }),
					onInteractOutside: v,
					onEscapeKeyDown: _,
					onOpenAutoFocus: g
				}, {
					default: R(() => [e.bare ? V(t.$slots, "default", N(X({ key: 0 }, h.value))) : (U(), G(qy, { key: 1 }, {
						default: R(() => [V(t.$slots, "default", N(J(h.value)))]),
						_: 3
					})), e.arrow ? (U(), G(I(O_), {
						key: 2,
						"data-slot": "arrow",
						class: "fill-surface-elevation-2"
					})) : Y("", !0)]),
					_: 3
				}, 8, [
					"side",
					"align",
					"side-offset",
					"collision-padding",
					"style"
				])]),
				_: 3
			}, 8, ["to"])]),
			_: 3
		}, 8, ["open"]));
	}
}), LC = ["onKeydown"], RC = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "PickerShell",
	props: /*@__PURE__*/ Ta({
		side: {},
		align: {},
		offset: {},
		openOnFocus: {
			type: Boolean,
			default: !1
		},
		openOnClick: {
			type: Boolean,
			default: !0
		},
		id: {},
		label: {},
		description: {},
		error: {},
		required: {
			type: Boolean,
			default: !1
		},
		size: {},
		variant: {},
		placeholder: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		displayLabel: { default: "" }
	}, {
		open: {
			type: Boolean,
			default: !1
		},
		openModifiers: {},
		inputValue: { default: "" },
		inputValueModifiers: {},
		typing: {
			type: Boolean,
			default: !1
		},
		typingModifiers: {}
	}),
	emits: /*@__PURE__*/ Ta([
		"focus",
		"click",
		"blur",
		"enter",
		"open",
		"close",
		"requestFocus"
	], [
		"update:open",
		"update:inputValue",
		"update:typing"
	]),
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = oy(), o = qa(e, "open"), s = qa(e, "inputValue"), c = qa(e, "typing"), l = /* @__PURE__ */ F(null), u = /* @__PURE__ */ F(null), d = /* @__PURE__ */ F(null), f = /* @__PURE__ */ F(), p = Z(() => {
			if (!a.trigger) return l.value?.inputElement ?? void 0;
		});
		function m(e) {
			r.disabled && e || (o.value = e);
		}
		function h() {
			m(!1);
		}
		function g() {
			c.value = !0, r.openOnFocus && !o.value && (o.value = !0), i("focus");
		}
		function _(e) {
			c.value = !0, r.openOnClick && !o.value && (o.value = !0), i("click", e);
		}
		function v(e) {
			let t = e.relatedTarget;
			t && d.value?.contentEl?.contains(t) || (i("blur"), c.value = !1);
		}
		function y() {
			i("enter"), c.value = !1;
		}
		function b() {
			o.value ||= !0, i("requestFocus");
		}
		let x = Z(() => ({
			open: o.value,
			disabled: !!r.disabled,
			setOpen: m,
			close: h,
			displayLabel: r.displayLabel,
			inputValue: s.value
		})), S = Z(() => !!a.trigger);
		function C(e = !0) {
			i("open"), L(() => {
				f.value = d.value?.contentEl?.id || void 0;
			}), e && S.value && i("requestFocus");
		}
		return z(o, (e, t) => {
			if (e !== t) if (e) C();
			else {
				let e = d.value?.contentEl?.contains(document.activeElement);
				i("close"), f.value = void 0, e && L(() => l.value?.focus());
			}
		}), Vi(() => {
			o.value && C(!1);
		}), t({
			open: () => m(!0),
			close: h,
			focus: (e) => {
				if (l.value) {
					l.value.focus(e);
					return;
				}
				u.value?.querySelector("input, button, select, textarea, [tabindex]:not([tabindex=\"-1\"])")?.focus(e);
			}
		}), (t, n) => (U(), G(IC, {
			ref_key: "popoverRef",
			ref: d,
			open: o.value,
			"onUpdate:open": n[2] ||= (e) => o.value = e,
			trigger: "manual",
			"auto-focus": !1,
			side: e.side,
			align: e.align,
			offset: e.offset,
			reference: p.value
		}, {
			trigger: R(() => [K("div", X({
				ref_key: "triggerWrapperRef",
				ref: u
			}, t.$attrs, { onKeydown: Kl(Wl(b, ["prevent"]), ["down"]) }), [V(t.$slots, "trigger", N(J(x.value)), () => [q(I(Py), {
				ref_key: "textInputRef",
				ref: l,
				modelValue: s.value,
				"onUpdate:modelValue": n[1] ||= (e) => s.value = e,
				type: "text",
				id: e.id,
				label: e.label,
				description: e.description,
				error: e.error,
				required: e.required,
				size: e.size,
				variant: e.variant,
				placeholder: e.placeholder,
				disabled: e.disabled,
				readonly: e.readonly,
				role: "combobox",
				"aria-haspopup": "dialog",
				"aria-expanded": o.value,
				"aria-controls": f.value,
				onFocus: g,
				onClick: _,
				onBlur: v,
				onKeydown: Kl(Wl(y, ["prevent"]), ["enter"])
			}, aa({
				suffix: R(() => [V(t.$slots, "suffix", N(J(x.value)), () => [K("span", {
					"data-slot": "chevron",
					class: "lucide-chevron-down h-4 w-4 cursor-pointer",
					onMousedown: n[0] ||= Wl((e) => m(!o.value), ["prevent"])
				}, null, 32)])]),
				_: 2
			}, [t.$slots.prefix ? {
				name: "prefix",
				fn: R(() => [V(t.$slots, "prefix", N(J(x.value)))]),
				key: "0"
			} : void 0]), 1032, [
				"modelValue",
				"id",
				"label",
				"description",
				"error",
				"required",
				"size",
				"variant",
				"placeholder",
				"disabled",
				"readonly",
				"aria-expanded",
				"aria-controls",
				"onKeydown"
			])])], 16, LC)]),
			default: R(() => [V(t.$slots, "default", N(J(x.value)))]),
			_: 3
		}, 8, [
			"open",
			"side",
			"align",
			"offset",
			"reference"
		]));
	}
}), zC = {
	key: 0,
	"data-slot": "actions",
	"aria-label": "Shortcuts",
	class: "flex flex-col p-2 gap-0.5"
}, BC = "YYYY-MM-DD", VC = /* @__PURE__ */ B({
	__name: "DatePicker",
	props: {
		modelValue: { default: "" },
		side: {},
		align: {},
		offset: {},
		format: {},
		size: {},
		variant: { default: "subtle" },
		placeholder: { default: "Select date" },
		open: { type: Boolean },
		openOnFocus: {
			type: Boolean,
			default: !1
		},
		openOnClick: {
			type: Boolean,
			default: !0
		},
		typeable: {
			type: Boolean,
			default: !0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		clearable: {
			type: Boolean,
			default: !0
		},
		keepOpen: { type: Boolean },
		min: {},
		max: {},
		isDateUnavailable: {},
		label: {},
		description: {},
		error: {},
		required: { type: Boolean },
		id: {}
	},
	emits: [
		"update:modelValue",
		"update:open",
		"change"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = /* @__PURE__ */ F(null), o = /* @__PURE__ */ F(r.open === !0);
		z(() => r.open, (e) => {
			typeof e == "boolean" && e !== o.value && (o.value = e);
		}), z(o, (e) => {
			i("update:open", e);
		});
		function s() {
			x();
		}
		function c() {
			T.value &&= (D(), !1);
		}
		let l = /* @__PURE__ */ F(null);
		function u() {
			L(() => l.value?.focus());
		}
		t({
			open: () => a.value?.open(),
			close: () => a.value?.close(),
			focus: (e) => a.value?.focus(e)
		});
		let { resolvedSide: d, resolvedAlign: f, resolvedOffset: p } = OC(r), m = AC(r), h = kC(r), g = /* @__PURE__ */ F(""), _ = /* @__PURE__ */ F(r.modelValue || ""), v = MC(() => r.min, () => r.max, () => r.isDateUnavailable), y = jC(() => r.format);
		function b(e) {
			if (!e) {
				r.clearable ? g.value = "" : g.value = tC().format(BC);
				return;
			}
			let t = y(e);
			if (!t) {
				g.value = "";
				return;
			}
			g.value = t.format(BC);
		}
		b(_.value);
		function x() {
			b(r.modelValue);
		}
		z(() => r.modelValue, (e) => {
			b(e);
		});
		let S = Z(() => r.format ? C(g.value, r.format) : g.value);
		function C(e, t) {
			let n = rC(e);
			return n.isValid() ? n.format(t) : e;
		}
		let w = /* @__PURE__ */ F(S.value), T = /* @__PURE__ */ F(!1);
		z(S, (e) => {
			T.value || (w.value = e);
		});
		function E() {
			g.value && (g.value = "", i("update:modelValue", ""), i("change", ""), _.value = "", w.value = "");
		}
		function D(e = !1) {
			let t = w.value.trim();
			if (!t) {
				r.clearable ? (E(), e && !m.value && (o.value = !1)) : (ee(tC()), e && !m.value && (o.value = !1));
				return;
			}
			let n = y(t);
			n && !v(n) ? (ee(n), e && !m.value && (o.value = !1)) : w.value = S.value;
		}
		function ee(e) {
			let t = rC(e);
			if (!t.isValid() || v(t)) return;
			let n = g.value;
			g.value = t.format(BC), g.value !== _.value && (i("update:modelValue", g.value), g.value !== n && i("change", g.value), _.value = g.value), T.value || (w.value = r.format ? C(g.value, r.format) : g.value);
		}
		function O(e) {
			ee(e), m.value || (o.value = !1), T.value = !1;
		}
		function k() {
			E(), m.value || (o.value = !1), T.value = !1;
		}
		return (e, t) => (U(), G(RC, {
			ref_key: "shellRef",
			ref: a,
			open: o.value,
			"onUpdate:open": t[0] ||= (e) => o.value = e,
			"input-value": w.value,
			"onUpdate:inputValue": t[1] ||= (e) => w.value = e,
			typing: T.value,
			"onUpdate:typing": t[2] ||= (e) => T.value = e,
			side: I(d),
			align: I(f),
			offset: I(p),
			"open-on-focus": r.openOnFocus,
			"open-on-click": r.openOnClick,
			id: r.id,
			label: r.label,
			description: r.description,
			error: r.error,
			required: r.required,
			size: r.size,
			variant: r.variant,
			placeholder: r.placeholder,
			disabled: r.disabled,
			readonly: I(h),
			"display-label": S.value,
			onBlur: t[3] ||= (e) => D(),
			onEnter: t[4] ||= (e) => D(!0),
			onOpen: s,
			onClose: c,
			onRequestFocus: u
		}, aa({
			default: R(({ close: t, open: n, disabled: i, setOpen: a }) => [K("div", { class: M(["flex", e.$slots.actions ? "w-fit divide-x divide-outline-gray-2" : "w-56"]) }, [e.$slots.actions ? (U(), W("aside", zC, [V(e.$slots, "actions", N(J({
				selected: g.value,
				setDate: O,
				clear: k,
				close: t,
				open: n,
				disabled: i,
				setOpen: a
			})))])) : Y("", !0), q(FC, {
				ref_key: "calendarRef",
				ref: l,
				"model-value": g.value,
				"today-label": "Today",
				min: r.min,
				max: r.max,
				"is-date-unavailable": r.isDateUnavailable,
				onSelect: O,
				onToday: O
			}, null, 8, [
				"model-value",
				"min",
				"max",
				"is-date-unavailable"
			])], 2)]),
			_: 2
		}, [
			e.$slots.trigger ? {
				name: "trigger",
				fn: R((t) => [V(e.$slots, "trigger", N(J(t)))]),
				key: "0"
			} : void 0,
			e.$slots.prefix ? {
				name: "prefix",
				fn: R((t) => [V(e.$slots, "prefix", N(J(t)))]),
				key: "1"
			} : void 0,
			e.$slots.suffix ? {
				name: "suffix",
				fn: R((t) => [V(e.$slots, "suffix", N(J(t)))]),
				key: "2"
			} : void 0
		]), 1032, [
			"open",
			"input-value",
			"typing",
			"side",
			"align",
			"offset",
			"open-on-focus",
			"open-on-click",
			"id",
			"label",
			"description",
			"error",
			"required",
			"size",
			"variant",
			"placeholder",
			"disabled",
			"readonly",
			"display-label"
		]));
	}
}), HC = "YYYY-MM-DD", UC = /* @__PURE__ */ B({
	__name: "DateRangeCalendar",
	props: /*@__PURE__*/ Ta({
		min: {},
		max: {},
		isDateUnavailable: {},
		todayLabel: { default: "Today" },
		dualPane: {
			type: Boolean,
			default: !1
		}
	}, {
		modelValue: { default: () => [] },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ Ta(["select", "today"], ["update:modelValue"]),
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = qa(e, "modelValue"), o = Z(() => a.value[0] ?? ""), s = Z(() => a.value[1] ?? ""), { view: c, currentYear: l, currentMonth: u, prev: d, next: f, cycleView: p, selectMonth: m, selectYear: h, focusOn: g, resetView: _ } = DC(), v = MC(() => r.min, () => r.max, () => r.isDateUnavailable), y = /* @__PURE__ */ F(null);
		function b(e, t) {
			return cC({
				year: e,
				monthIndex: t,
				from: o.value,
				to: s.value,
				preview: y.value ?? O.value,
				isUnavailable: v
			});
		}
		let x = Z(() => b(l.value, u.value)), S = Z(() => r.dualPane && c.value === "date"), C = Z(() => rC().year(l.value).month(u.value).add(1, "month")), w = Z(() => C.value.year()), T = Z(() => C.value.month()), E = Z(() => b(w.value, T.value)), D = /* @__PURE__ */ F(null), ee = /* @__PURE__ */ F(null), { focusedDate: O, markOwnCommit: k, focus: A } = NC({
			key: () => uC(a.value),
			anchor: () => o.value ? rC(o.value) : null,
			months: () => S.value ? [{
				year: l.value,
				month: u.value
			}, {
				year: w.value,
				month: T.value
			}] : [{
				year: l.value,
				month: u.value
			}],
			isUnavailable: v,
			focusOn: g,
			resetView: _,
			panels: () => [D.value, ee.value]
		});
		function te(e) {
			if (S.value) {
				let t = e.month() === u.value && e.year() === l.value, n = e.month() === T.value && e.year() === w.value;
				if (t || n) {
					O.value = e;
					return;
				}
			}
			g(e);
		}
		function ne(e) {
			e[0] && e[1] && (y.value = null), k(uC(e)), a.value = e;
		}
		function re(e) {
			if (v(e)) return;
			let t = dC([o.value, s.value], e);
			ne(t), i("select", t);
		}
		function ie() {
			let e = tC().startOf("day");
			if (v(e)) return;
			let t = e.format(HC), n = [t, t];
			ne(n), i("today", n);
		}
		function j(e) {
			y.value = o.value && !s.value ? e : null;
		}
		return t({ focus: A }), (e, t) => (U(), W("div", { class: M(["flex", S.value ? "divide-x divide-outline-gray-2" : ""]) }, [q(EC, {
			ref_key: "leftPanelRef",
			ref: D,
			view: I(c),
			"current-year": I(l),
			"current-month": I(u),
			weeks: x.value,
			"today-label": S.value ? "" : r.todayLabel,
			"hide-next": S.value,
			"hide-out-of-month": S.value,
			"center-header": S.value,
			min: r.min,
			max: r.max,
			"focused-date": I(O),
			"onUpdate:focusedDate": t[0] ||= (e) => /* @__PURE__ */ sn(O) ? O.value = e : null,
			onPrev: I(d),
			onNext: I(f),
			onToday: ie,
			onCycleView: I(p),
			onSelectMonth: I(m),
			onSelectYear: I(h),
			onSelectDate: re,
			onHoverCell: j,
			onNavigate: te
		}, null, 8, [
			"view",
			"current-year",
			"current-month",
			"weeks",
			"today-label",
			"hide-next",
			"hide-out-of-month",
			"center-header",
			"min",
			"max",
			"focused-date",
			"onPrev",
			"onNext",
			"onCycleView",
			"onSelectMonth",
			"onSelectYear"
		]), S.value ? (U(), G(EC, {
			key: 0,
			ref_key: "rightPanelRef",
			ref: ee,
			view: I(c),
			"current-year": w.value,
			"current-month": T.value,
			weeks: E.value,
			"hide-prev": "",
			"hide-today": "",
			"hide-out-of-month": "",
			"center-header": "",
			min: r.min,
			max: r.max,
			"focused-date": I(O),
			"onUpdate:focusedDate": t[1] ||= (e) => /* @__PURE__ */ sn(O) ? O.value = e : null,
			onNext: I(f),
			onCycleView: I(p),
			onSelectDate: re,
			onHoverCell: j,
			onNavigate: te
		}, null, 8, [
			"view",
			"current-year",
			"current-month",
			"weeks",
			"min",
			"max",
			"focused-date",
			"onNext",
			"onCycleView"
		])) : Y("", !0)], 2));
	}
}), WC = {
	key: 0,
	"data-slot": "actions",
	"aria-label": "Shortcuts",
	class: "flex flex-col p-2 gap-0.5"
}, GC = "YYYY-MM-DD", KC = /* @__PURE__ */ B({
	__name: "DateRangePicker",
	props: {
		modelValue: { default: () => [] },
		dualPane: {
			type: Boolean,
			default: !1
		},
		side: {},
		align: {},
		offset: {},
		format: {},
		size: {},
		variant: { default: "subtle" },
		placeholder: { default: "Select range" },
		open: { type: Boolean },
		openOnFocus: {
			type: Boolean,
			default: !1
		},
		openOnClick: {
			type: Boolean,
			default: !0
		},
		typeable: {
			type: Boolean,
			default: !0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		clearable: {
			type: Boolean,
			default: !0
		},
		keepOpen: { type: Boolean },
		min: {},
		max: {},
		isDateUnavailable: {},
		label: {},
		description: {},
		error: {},
		required: { type: Boolean },
		id: {}
	},
	emits: [
		"update:modelValue",
		"update:open",
		"change"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = /* @__PURE__ */ F(null), o = /* @__PURE__ */ F(r.open === !0);
		z(() => r.open, (e) => {
			typeof e == "boolean" && e !== o.value && (o.value = e);
		}), z(o, (e) => {
			i("update:open", e);
		});
		function s() {
			T();
		}
		function c() {
			k.value &&= (A(), !1);
		}
		let l = /* @__PURE__ */ F(null);
		function u() {
			L(() => l.value?.focus());
		}
		t({
			open: () => a.value?.open(),
			close: () => a.value?.close(),
			focus: (e) => a.value?.focus(e)
		});
		let { resolvedSide: d, resolvedAlign: f, resolvedOffset: p } = OC(r), m = AC(r), h = kC(r), g = /* @__PURE__ */ F(""), _ = /* @__PURE__ */ F(""), v = MC(() => r.min, () => r.max, () => r.isDateUnavailable), y = jC(() => r.format);
		function b(e) {
			if (!e || !e.length) return ["", ""];
			let t = y(e[0] || ""), n = y(e[1] || "");
			return [t?.format(GC) || "", n?.format(GC) || ""];
		}
		function x(e) {
			if (!e.trim()) return [null, null];
			let t = e.replace(/\s+to\s+/i, ",").replace(/\s+-\s+/g, ",").split(",").map((e) => e.trim()).filter(Boolean);
			return t.length ? [y(t[0]), y(t[1])] : [null, null];
		}
		function S() {
			return r.modelValue && r.modelValue.length ? r.modelValue : [];
		}
		function C(e) {
			let [t, n] = b(e);
			g.value = t, _.value = n;
		}
		let w = /* @__PURE__ */ F("");
		C(S()), w.value = uC([g.value, _.value]);
		function T() {
			C(S());
		}
		z(() => r.modelValue, () => {
			C(S());
		});
		let E = Z(() => ee(g.value, _.value));
		function D(e) {
			if (!e) return "";
			let t = rC(e);
			return t.isValid() && r.format ? t.format(r.format) : e;
		}
		function ee(e, t) {
			return !e && !t ? "" : e && !t ? D(e) : `${D(e)} to ${D(t)}`;
		}
		let O = /* @__PURE__ */ F(E.value), k = /* @__PURE__ */ F(!1);
		z(E, (e) => {
			k.value || (O.value = e);
		});
		function A(e = !1) {
			let t = O.value.trim();
			if (!t) {
				j(), e && !m.value && (o.value = !1);
				return;
			}
			let [n, r] = x(t);
			n && !v(n) && (g.value = n.format(GC)), r && !v(r) ? _.value = r.format(GC) : r || (_.value = ""), re([g.value, _.value]), ie(), O.value = E.value, e && !m.value && g.value && _.value && (o.value = !1);
		}
		function te(e) {
			g.value = e[0] ?? "", _.value = e[1] ?? "", g.value && _.value && (ie(), m.value || (o.value = !1)), k.value = !1;
		}
		function ne(e) {
			let t = rC(e);
			!t.isValid() || v(t) || te(dC([g.value, _.value], t));
		}
		function re(e) {
			let [t, n] = lC(e);
			g.value = t, _.value = n;
		}
		function ie() {
			let e = uC([g.value, _.value]);
			if (e === w.value) return;
			let t = g.value && _.value ? [g.value, _.value] : [];
			i("update:modelValue", t), i("change", t), w.value = e;
		}
		function j() {
			!g.value && !_.value || (g.value = "", _.value = "", ie(), O.value = "");
		}
		function ae() {
			j(), m.value || (o.value = !1), k.value = !1;
		}
		function oe(e) {
			let t = rC(e[0]), n = rC(e[1]);
			!t.isValid() || !n.isValid() || v(t) || v(n) || (re([t.format(GC), n.format(GC)]), ie(), k.value = !1);
		}
		return (e, t) => (U(), G(RC, {
			ref_key: "shellRef",
			ref: a,
			open: o.value,
			"onUpdate:open": t[0] ||= (e) => o.value = e,
			"input-value": O.value,
			"onUpdate:inputValue": t[1] ||= (e) => O.value = e,
			typing: k.value,
			"onUpdate:typing": t[2] ||= (e) => k.value = e,
			side: I(d),
			align: I(f),
			offset: I(p),
			"open-on-focus": r.openOnFocus,
			"open-on-click": r.openOnClick,
			id: r.id,
			label: r.label,
			description: r.description,
			error: r.error,
			required: r.required,
			size: r.size,
			variant: r.variant,
			placeholder: r.placeholder,
			disabled: r.disabled,
			readonly: I(h),
			"display-label": E.value,
			onBlur: t[3] ||= (e) => A(),
			onEnter: t[4] ||= (e) => A(!0),
			onOpen: s,
			onClose: c,
			onRequestFocus: u
		}, aa({
			default: R(({ close: t, open: n, disabled: i, setOpen: a }) => [K("div", { class: M(["flex w-fit", e.$slots.actions ? "divide-x divide-outline-gray-2" : ""]) }, [e.$slots.actions ? (U(), W("aside", WC, [V(e.$slots, "actions", N(J({
				fromDate: g.value,
				toDate: _.value,
				setDate: ne,
				setRange: oe,
				clear: ae,
				close: t,
				open: n,
				disabled: i,
				setOpen: a
			})))])) : Y("", !0), q(UC, {
				ref_key: "calendarRef",
				ref: l,
				"model-value": [g.value, _.value],
				"dual-pane": r.dualPane,
				"today-label": "Today",
				min: r.min,
				max: r.max,
				"is-date-unavailable": r.isDateUnavailable,
				onSelect: te,
				onToday: te
			}, null, 8, [
				"model-value",
				"dual-pane",
				"min",
				"max",
				"is-date-unavailable"
			])], 2)]),
			_: 2
		}, [
			e.$slots.trigger ? {
				name: "trigger",
				fn: R((t) => [V(e.$slots, "trigger", N(J(t)))]),
				key: "0"
			} : void 0,
			e.$slots.prefix ? {
				name: "prefix",
				fn: R((t) => [V(e.$slots, "prefix", N(J(t)))]),
				key: "1"
			} : void 0,
			e.$slots.suffix ? {
				name: "suffix",
				fn: R((t) => [V(e.$slots, "suffix", N(J(t)))]),
				key: "2"
			} : void 0
		]), 1032, [
			"open",
			"input-value",
			"typing",
			"side",
			"align",
			"offset",
			"open-on-focus",
			"open-on-click",
			"id",
			"label",
			"description",
			"error",
			"required",
			"size",
			"variant",
			"placeholder",
			"disabled",
			"readonly",
			"display-label"
		]));
	}
}), qC = "HH:mm", JC = "2000-01-01", YC = "YYYY-MM-DD";
function XC(e) {
	if (e.replace(/\[[^\]]*]/g, "").includes("s")) return !0;
	let t = rC(`${JC} 20:02:18`, `${YC} HH:mm:ss`, !0), n = t.second(0);
	return t.format(e) !== n.format(e);
}
function ZC(e, t, n) {
	let r = parseInt(e, 10), i = parseInt(t, 10);
	return {
		valid: !0,
		hh24: e,
		mm: t,
		ss: n,
		total: r * 60 + i
	};
}
function QC(e, t) {
	let n = t || qC, r = e.trim(), i = [rC(r, n, !0), rC(`${JC} ${r}`, `${YC} ${n}`, !0)].find((e) => e.isValid());
	return i ? ZC(i.format("HH"), i.format("mm"), XC(n) ? i.format("ss") : void 0) : { valid: !1 };
}
function $C(e, t = qC) {
	if (!e) return { valid: !1 };
	let n = QC(e, t);
	if (n.valid) return n;
	let r = e.trim().toLowerCase();
	r = r.replace(/\./g, ""), r = r.replace(/(\d)(am|pm)$/, "$1 $2");
	let i = r.match(/^(\d{3,4})\s*([ap]m)?$/);
	if (i) {
		let e = i[1], t = i[2], n = e.length === 3 ? e.slice(0, 1) : e.slice(0, 2), a = e.slice(-2);
		r = t ? `${n}:${a} ${t}` : `${n}:${a}`;
	}
	let a = r.match(/^(\d{1,2})(?::(\d{1,2}))?(?::(\d{1,2}))?\s*([ap]m)?$/);
	if (!a) return { valid: !1 };
	let [, o, s, c, l] = a, u = parseInt(o, 10);
	if (isNaN(u) || u < 0 || u > 23 || c && !s) return { valid: !1 };
	let d = s != null && s !== "" ? parseInt(s, 10) : 0;
	if (isNaN(d) || d < 0 || d > 59) return { valid: !1 };
	let f;
	if (c && (f = parseInt(c, 10), isNaN(f) || f < 0 || f > 59)) return { valid: !1 };
	if (l) {
		if (u < 1 || u > 12) return { valid: !1 };
		u === 12 && l === "am" ? u = 0 : u < 12 && l === "pm" && (u += 12);
	}
	return {
		valid: !0,
		hh24: u.toString().padStart(2, "0"),
		mm: d.toString().padStart(2, "0"),
		ss: f?.toString().padStart(2, "0"),
		total: u * 60 + d
	};
}
function ew(e, t = qC) {
	if (!e) return "";
	if (/^\d{2}:\d{2}$/.test(e) || /^\d{2}:\d{2}:\d{2}$/.test(e)) return e;
	let n = $C(e, t);
	return n.valid ? n.ss ? `${n.hh24}:${n.mm}:${n.ss}` : `${n.hh24}:${n.mm}` : "";
}
function tw(e, t = qC) {
	if (!e) return "";
	let n = e.length === 8 ? "HH:mm:ss" : "HH:mm", r = rC(`${JC} ${e}`, `${YC} ${n}`, !0);
	return r.isValid() ? r.format(t || qC) : e;
}
function nw(e) {
	if (!e || !/^\d{2}:\d{2}(:\d{2})?$/.test(e)) return null;
	let [t, n] = e.split(":").map((e) => parseInt(e, 10));
	return t > 23 || n > 59 ? null : t * 60 + n;
}
function rw(e, t, n) {
	return t != null && e < t || n != null && e > n;
}
function iw({ interval: e, format: t, minMinutes: n, maxMinutes: r }) {
	let i = [];
	for (let a = 0; a < 1440; a += e) {
		if (rw(a, n, r)) continue;
		let e = `${Math.floor(a / 60).toString().padStart(2, "0")}:${(a % 60).toString().padStart(2, "0")}`;
		i.push({
			value: e,
			label: tw(e, t)
		});
	}
	return i;
}
function aw(e, t) {
	if (!t.length) return -1;
	let n = t.map((e) => {
		let [t, n] = e.value.split(":").map(Number);
		return t * 60 + n;
	}), r = 0, i = n.length - 1;
	for (; r <= i;) {
		let t = r + i >> 1;
		if (n[t] === e) return t;
		n[t] < e ? r = t + 1 : i = t - 1;
	}
	let a = [];
	return r < n.length && a.push(r), r - 1 >= 0 && a.push(r - 1), a.length ? a.sort((t, r) => Math.abs(n[t] - e) - Math.abs(n[r] - e))[0] : -1;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/TimePicker/TimePicker.vue?vue&type=script&setup=true&lang.ts
var ow = [
	"data-value",
	"id",
	"aria-selected",
	"onClick",
	"onMouseenter"
], sw = { class: "truncate" }, cw = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "TimePicker",
	props: {
		modelValue: { default: "" },
		interval: { default: 15 },
		options: { default: () => [] },
		side: {},
		align: {},
		offset: {},
		placeholder: { default: "Select time" },
		variant: { default: "subtle" },
		size: {},
		typeable: {
			type: Boolean,
			default: !0
		},
		keepOpen: { type: Boolean },
		format: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		open: { type: Boolean },
		openOnFocus: {
			type: Boolean,
			default: !1
		},
		openOnClick: {
			type: Boolean,
			default: !0
		},
		min: {},
		max: {},
		label: {},
		description: {},
		error: {},
		required: { type: Boolean },
		id: {}
	},
	emits: [
		"update:modelValue",
		"update:open",
		"change"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Hv(), o = Z(() => r.side ?? "bottom"), s = Z(() => r.align ?? "start"), c = Z(() => r.offset ?? 4), l = Z(() => r.keepOpen === !0), u = Z(() => r.format ?? "HH:mm"), d = Z(() => r.typeable === !1), f = /* @__PURE__ */ F(null), p = Z(() => f.value?.inputElement ?? void 0), m = /* @__PURE__ */ F(null);
		function h(e) {
			let t = e.target, n = f.value?.inputElement?.parentElement;
			t && n?.contains(t) && e.preventDefault();
		}
		let g = Math.random().toString(36).slice(2, 9), _ = /* @__PURE__ */ F(r.open === !0), v = /* @__PURE__ */ F(ew(r.modelValue || "", u.value)), y = /* @__PURE__ */ F(tw(v.value, u.value)), b = /* @__PURE__ */ F(!1), x = /* @__PURE__ */ F(-1), S = `tp-${g}-listbox`;
		function C(e) {
			return `tp-${g}-${e}`;
		}
		let w = Z(() => x.value > -1 ? C(x.value) : void 0), T = Z(() => nw(r.min ?? "")), E = Z(() => nw(r.max ?? "")), D = Z(() => r.options?.length ? r.options.map((e) => {
			let t = ew(e.value) || e.value;
			return {
				value: t,
				label: e.label || tw(t, u.value)
			};
		}) : iw({
			interval: r.interval,
			format: u.value,
			minMinutes: T.value,
			maxMinutes: E.value
		})), ee = Z(() => {
			let e = D.value;
			if (!e.length) return {
				exact: null,
				nearest: null
			};
			let t = $C(y.value, u.value);
			if (!t.valid) return {
				exact: null,
				nearest: null
			};
			let n = t.ss ? `${t.hh24}:${t.mm}:${t.ss}` : `${t.hh24}:${t.mm}`, r = n.length === 8 ? n.slice(0, 5) : n, i = e.find((e) => e.value === r) ?? null;
			if (i) return {
				exact: i,
				nearest: null
			};
			let a = aw(t.total, e);
			return {
				exact: null,
				nearest: a > -1 ? e[a] : null
			};
		});
		function O(e, t) {
			if (t === x.value) return "bg-surface-gray-3 text-ink-gray-8";
			if (b.value) {
				let { exact: t, nearest: n } = ee.value;
				return t && t.value === e.value ? "bg-surface-gray-3 text-ink-gray-8" : n && n.value === e.value ? "bg-surface-gray-2 italic text-ink-gray-7" : "text-ink-gray-6 hover:bg-surface-gray-2 hover:text-ink-gray-8";
			}
			return v.value && e.value === k(v.value) ? "bg-surface-gray-3 text-ink-gray-8" : "text-ink-gray-6 hover:bg-surface-gray-2 hover:text-ink-gray-8";
		}
		function k(e) {
			return e.length === 8 ? e.slice(0, 5) : e;
		}
		z(() => r.modelValue, (e) => {
			let t = ew(e || "", u.value);
			t !== v.value && (v.value = t, b.value || (y.value = tw(t, u.value)));
		}), z(() => u.value, () => {
			b.value || (y.value = tw(v.value, u.value));
		}), z(y, () => {
			if (!_.value) return;
			let e = tw(v.value, u.value);
			y.value !== e && (b.value = !0, x.value = -1);
		});
		function A(e) {
			let t = v.value;
			v.value = e, y.value = tw(e, u.value), b.value = !1, i("update:modelValue", e), e !== t && i("change", e);
		}
		function te(e) {
			if (!e) {
				A("");
				return;
			}
			let t = tw(v.value, u.value);
			if (e === t) {
				y.value = t, b.value = !1;
				return;
			}
			let n = $C(e, u.value);
			if (!n.valid || rw(n.total, T.value, E.value)) {
				y.value = tw(v.value, u.value), b.value = !1;
				return;
			}
			let r = n.ss ? `${n.hh24}:${n.mm}:${n.ss}` : `${n.hh24}:${n.mm}`;
			if (d.value && !D.value.some((e) => e.value === k(r))) {
				let e = aw(n.total, D.value);
				if (e > -1) {
					let t = D.value[e].value;
					A(r.length === 8 && t.length === 5 ? `${t}${r.slice(5)}` : t);
					return;
				}
			}
			A(r);
		}
		function ne(e) {
			A(e), l.value || (_.value = !1, pe());
		}
		function re(e) {
			r.disabled && e || (_.value = e);
		}
		function ie() {
			re(!1);
		}
		function j() {
			r.openOnClick && !_.value && (_.value = !0), d.value || fe();
		}
		function ae() {
			r.openOnFocus && !_.value && (_.value = !0), d.value || fe();
		}
		function oe(e) {
			let t = e.relatedTarget;
			t && m.value?.contains(t) || (te(y.value), _.value = !1);
		}
		function se() {
			if (_.value && x.value > -1 && !b.value) {
				ne(D.value[x.value].value);
				return;
			}
			te(y.value), l.value || (_.value = !1, pe());
		}
		function ce() {
			if (!_.value) {
				_.value = !0;
				return;
			}
			ue(1);
		}
		function le() {
			if (!_.value) {
				_.value = !0;
				return;
			}
			ue(-1);
		}
		function ue(e) {
			let t = D.value;
			if (t.length) {
				if (x.value === -1) {
					let e = b.value ? (ee.value.exact ?? ee.value.nearest)?.value : k(v.value), n = e ? t.findIndex((t) => t.value === e) : -1;
					x.value = n > -1 ? n : 0;
				} else x.value = (x.value + e + t.length) % t.length;
				b.value = !1, me();
			}
		}
		function de(e) {
			_.value && (e.preventDefault(), _.value = !1, pe());
		}
		function fe() {
			L(() => {
				let e = f.value?.inputElement;
				e && (e.querySelector?.("input"))?.select?.();
			});
		}
		function pe() {
			L(() => {
				let e = f.value?.inputElement;
				e && (e.querySelector?.("input"))?.blur?.();
			});
		}
		function me() {
			L(() => {
				let e = m.value;
				e && e.querySelector(`[data-value="${D.value[x.value]?.value}"]`)?.scrollIntoView({ block: "nearest" });
			});
		}
		function he() {
			L(() => {
				let e = m.value;
				if (!e) return;
				let t = ee.value.exact?.value ?? ee.value.nearest?.value ?? (v.value ? k(v.value) : null);
				t && e.querySelector(`[data-value="${t}"]`)?.scrollIntoView({ block: "center" });
			});
		}
		function ge() {
			x.value = -1, he();
		}
		return z(_, (e) => {
			i("update:open", e), e ? ge() : b.value = !1;
		}), Vi(() => {
			_.value && ge();
		}), z(() => r.open, (e) => {
			typeof e == "boolean" && e !== _.value && (_.value = e);
		}), t({
			open: () => re(!0),
			close: ie,
			focus: (e) => {
				f.value?.focus(e);
			}
		}), (t, n) => (U(), G(I(E_), {
			open: _.value,
			"onUpdate:open": n[3] ||= (e) => _.value = e
		}, {
			default: R(() => [q(I(D_), {
				reference: p.value,
				"as-child": ""
			}, {
				default: R(() => [K("div", N(J(t.$attrs)), [q(I(Py), {
					ref_key: "inputRef",
					ref: f,
					modelValue: y.value,
					"onUpdate:modelValue": n[1] ||= (e) => y.value = e,
					type: "text",
					class: "w-full cursor-text text-sm",
					id: e.id,
					label: e.label,
					description: e.description,
					error: e.error,
					required: e.required,
					variant: e.variant,
					size: e.size,
					placeholder: e.placeholder,
					disabled: e.disabled,
					readonly: d.value,
					role: "combobox",
					"aria-haspopup": "listbox",
					"aria-expanded": _.value,
					"aria-controls": _.value ? S : void 0,
					"aria-activedescendant": _.value ? w.value : void 0,
					onFocus: ae,
					onClick: j,
					onBlur: oe,
					onKeydown: [
						Kl(Wl(se, ["prevent"]), ["enter"]),
						Kl(Wl(ce, ["prevent"]), ["down"]),
						Kl(Wl(le, ["prevent"]), ["up"]),
						Kl(de, ["esc"])
					]
				}, aa({
					suffix: R(() => [V(t.$slots, "suffix", N(J({
						open: _.value,
						disabled: e.disabled,
						setOpen: re,
						close: ie
					})), () => [K("span", {
						"data-slot": "chevron",
						class: "lucide-chevron-down size-4 cursor-pointer",
						"aria-hidden": "true",
						onMousedown: n[0] ||= Wl((e) => re(!_.value), ["prevent"])
					}, null, 32)])]),
					_: 2
				}, [
					t.$slots.label ? {
						name: "label",
						fn: R((e) => [V(t.$slots, "label", N(J(e)))]),
						key: "0"
					} : void 0,
					t.$slots.description ? {
						name: "description",
						fn: R(() => [V(t.$slots, "description")]),
						key: "1"
					} : void 0,
					t.$slots.prefix ? {
						name: "prefix",
						fn: R(() => [V(t.$slots, "prefix")]),
						key: "2"
					} : void 0
				]), 1032, [
					"modelValue",
					"id",
					"label",
					"description",
					"error",
					"required",
					"variant",
					"size",
					"placeholder",
					"disabled",
					"readonly",
					"aria-expanded",
					"aria-controls",
					"aria-activedescendant",
					"onKeydown"
				])], 16)]),
				_: 3
			}, 8, ["reference"]), q(I(N_), { to: I(a) }, {
				default: R(() => [q(I(M_), {
					"data-slot": "content",
					"data-selection": "",
					class: "z-[100]",
					side: o.value,
					align: s.value,
					"side-offset": c.value,
					onOpenAutoFocus: n[2] ||= Wl(() => {}, ["prevent"]),
					onInteractOutside: h
				}, {
					default: R(() => [K("div", {
						ref_key: "panelRef",
						ref: m,
						id: S,
						"data-slot": "content-body",
						"data-motion": "instant",
						class: "time-picker-panel max-h-48 w-44 overflow-y-auto rounded-6 bg-surface-elevation-2 p-1 text-base shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none",
						role: "listbox"
					}, [(U(!0), W(H, null, ia(D.value, (e, t) => (U(), W("button", {
						key: e.value,
						"data-value": e.value,
						id: C(t),
						type: "button",
						role: "option",
						class: M(["group flex h-7 w-full items-center rounded-4 px-2 text-left leading-tighter tabular-nums", O(e, t)]),
						"aria-selected": v.value === e.value || void 0,
						onClick: (t) => ne(e.value),
						onMouseenter: (e) => x.value = t
					}, [K("span", sw, P(e.label), 1)], 42, ow))), 128))], 512)]),
					_: 1
				}, 8, [
					"side",
					"align",
					"side-offset"
				])]),
				_: 1
			}, 8, ["to"])]),
			_: 3
		}, 8, ["open"]));
	}
}), lw = {
	key: 0,
	"data-slot": "actions",
	"aria-label": "Shortcuts",
	class: "flex flex-col p-2 gap-0.5"
}, uw = { class: "flex flex-col" }, dw = { class: "flex flex-col gap-2 p-2 pt-0" }, fw = "YYYY-MM-DD", pw = "YYYY-MM-DD HH:mm:ss", mw = /* @__PURE__ */ B({
	__name: "DateTimePicker",
	props: {
		modelValue: { default: "" },
		side: {},
		align: {},
		offset: {},
		format: {},
		size: {},
		variant: { default: "subtle" },
		placeholder: { default: "Select date & time" },
		open: { type: Boolean },
		openOnFocus: {
			type: Boolean,
			default: !1
		},
		openOnClick: {
			type: Boolean,
			default: !0
		},
		typeable: {
			type: Boolean,
			default: !0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		clearable: {
			type: Boolean,
			default: !0
		},
		keepOpen: { type: Boolean },
		min: {},
		max: {},
		isDateUnavailable: {},
		label: {},
		description: {},
		error: {},
		required: { type: Boolean },
		id: {}
	},
	emits: [
		"update:modelValue",
		"update:open",
		"change"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = /* @__PURE__ */ F(null), o = /* @__PURE__ */ F(r.open === !0);
		z(() => r.open, (e) => {
			typeof e == "boolean" && e !== o.value && (o.value = e);
		}), z(o, (e) => {
			i("update:open", e);
		});
		function s() {
			D();
		}
		function c() {
			A.value &&= (re(), !1);
		}
		t({
			open: () => a.value?.open(),
			close: () => a.value?.close(),
			focus: (e) => a.value?.focus(e)
		});
		let l = /* @__PURE__ */ F(null), u = /* @__PURE__ */ F(null);
		function d() {
			L(() => l.value?.focus());
		}
		let { resolvedSide: f, resolvedAlign: p, resolvedOffset: m } = OC(r), h = AC(r), g = kC(r), _ = /* @__PURE__ */ F(""), v = /* @__PURE__ */ F(""), y = /* @__PURE__ */ F(r.modelValue || ""), b = jC(() => r.format), x = Z(() => r.min), S = Z(() => r.max), C = Z(() => x.value ? b(x.value) : null), w = Z(() => S.value ? b(S.value) : null);
		function T(e) {
			return !!(r.isDateUnavailable?.(e) || C.value && e.endOf("day").isBefore(C.value) || w.value && e.startOf("day").isAfter(w.value));
		}
		function E(e) {
			if (!e) {
				if (r.clearable) _.value = "", v.value = "";
				else {
					let e = tC();
					_.value = e.format(fw), v.value = e.format("HH:mm:ss");
				}
				return;
			}
			let t = b(e);
			if (!t) {
				_.value = "", v.value = "";
				return;
			}
			_.value = t.format(fw), v.value = t.format("HH:mm:ss");
		}
		E(y.value);
		function D() {
			E(r.modelValue);
		}
		z(() => r.modelValue, (e) => {
			E(e);
		});
		let ee = Z(() => {
			if (!_.value) return "";
			let e = rC(`${_.value} ${v.value || "00:00:00"}`);
			return e.isValid() ? e.format(pw) : "";
		}), O = Z(() => ee.value ? r.format ? rC(ee.value).format(r.format) : ee.value : ""), k = /* @__PURE__ */ F(O.value), A = /* @__PURE__ */ F(!1);
		z(O, (e) => {
			A.value || (k.value = e);
		});
		let te = Z(() => !C.value || !_.value ? "" : rC(_.value).isSame(C.value, "day") ? C.value.format("HH:mm:ss") : ""), ne = Z(() => !w.value || !_.value ? "" : rC(_.value).isSame(w.value, "day") ? w.value.format("HH:mm:ss") : "");
		z([
			te,
			ne,
			v,
			_
		], () => {
			if (!_.value || !v.value) return;
			let e = rC(`${_.value} ${v.value}`);
			C.value && e.isBefore(C.value) && (v.value = te.value || v.value), w.value && e.isAfter(w.value) && (v.value = ne.value || v.value);
		});
		function re(e = !1) {
			let t = k.value.trim();
			if (!t) {
				if (r.clearable) se();
				else {
					let e = tC();
					ie(e), v.value = e.format("HH:mm:ss"), oe();
				}
				e && !h.value && (o.value = !1);
				return;
			}
			let n = b(t);
			n && !T(n) ? (ie(n), v.value = n.format("HH:mm:ss"), oe(), e && !h.value && (o.value = !1)) : k.value = O.value;
		}
		function ie(e) {
			let t = rC(e);
			!t.isValid() || T(t) || (_.value = t.format(fw));
		}
		function j(e) {
			ie(e), oe(), A.value = !1, L(() => u.value?.focus?.());
		}
		function ae(e) {
			v.value = e, A.value = !1, _.value && oe();
		}
		function oe() {
			if (!_.value) {
				se();
				return;
			}
			let e = ee.value, t = nC(e).format(pw);
			t !== y.value && (i("update:modelValue", t), i("change", t), y.value = t), A.value || (k.value = O.value);
		}
		function se() {
			!_.value && !v.value || (_.value = "", v.value = "", i("update:modelValue", ""), i("change", ""), y.value = "", k.value = "");
		}
		function ce(e) {
			ie(e), v.value = tC().format("HH:mm:ss"), oe(), A.value = !1, h.value || (o.value = !1);
		}
		function le() {
			se(), h.value || (o.value = !1), A.value = !1;
		}
		return (e, t) => (U(), G(RC, {
			ref_key: "shellRef",
			ref: a,
			open: o.value,
			"onUpdate:open": t[0] ||= (e) => o.value = e,
			"input-value": k.value,
			"onUpdate:inputValue": t[1] ||= (e) => k.value = e,
			typing: A.value,
			"onUpdate:typing": t[2] ||= (e) => A.value = e,
			side: I(f),
			align: I(p),
			offset: I(m),
			"open-on-focus": r.openOnFocus,
			"open-on-click": r.openOnClick,
			id: r.id,
			label: r.label,
			description: r.description,
			error: r.error,
			required: r.required,
			size: r.size,
			variant: r.variant,
			placeholder: r.placeholder,
			disabled: r.disabled,
			readonly: I(g),
			"display-label": O.value,
			onBlur: t[3] ||= (e) => re(),
			onEnter: t[4] ||= (e) => re(!0),
			onOpen: s,
			onClose: c,
			onRequestFocus: d
		}, aa({
			default: R(({ close: t, open: n, disabled: i, setOpen: a }) => [K("div", { class: M(["flex", e.$slots.actions ? "w-fit divide-x divide-outline-gray-2" : "w-56"]) }, [e.$slots.actions ? (U(), W("aside", lw, [V(e.$slots, "actions", N(J({
				selected: _.value,
				time: v.value,
				setDate: j,
				clear: le,
				close: t,
				open: n,
				disabled: i,
				setOpen: a
			})))])) : Y("", !0), K("div", uw, [q(FC, {
				ref_key: "calendarRef",
				ref: l,
				"model-value": _.value,
				"today-label": "Now",
				min: x.value,
				max: S.value,
				"is-date-unavailable": r.isDateUnavailable,
				onSelect: j,
				onToday: ce
			}, null, 8, [
				"model-value",
				"min",
				"max",
				"is-date-unavailable"
			]), K("div", dw, [q(cw, {
				ref_key: "timePickerRef",
				ref: u,
				modelValue: v.value,
				typeable: r.typeable,
				side: "bottom",
				align: "start",
				placeholder: "Select time",
				min: te.value,
				max: ne.value,
				onChange: ae
			}, null, 8, [
				"modelValue",
				"typeable",
				"min",
				"max"
			])])])], 2)]),
			_: 2
		}, [
			e.$slots.trigger ? {
				name: "trigger",
				fn: R((t) => [V(e.$slots, "trigger", N(J(t)))]),
				key: "0"
			} : void 0,
			e.$slots.prefix ? {
				name: "prefix",
				fn: R((t) => [V(e.$slots, "prefix", N(J(t)))]),
				key: "1"
			} : void 0,
			e.$slots.suffix ? {
				name: "suffix",
				fn: R((t) => [V(e.$slots, "suffix", N(J(t)))]),
				key: "2"
			} : void 0
		]), 1032, [
			"open",
			"input-value",
			"typing",
			"side",
			"align",
			"offset",
			"open-on-focus",
			"open-on-click",
			"id",
			"label",
			"description",
			"error",
			"required",
			"size",
			"variant",
			"placeholder",
			"disabled",
			"readonly",
			"display-label"
		]));
	}
}), hw = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "FormControl",
	props: {
		label: {},
		description: {},
		error: {},
		type: { default: "text" },
		size: { default: "sm" },
		variant: { default: "subtle" },
		required: { type: Boolean }
	},
	setup(e, { expose: t }) {
		let n = yy(), r = e, i = xa(), a = Z(() => (/* @__PURE__ */ new Set([
			"select",
			"combobox",
			"multiselect",
			"date",
			"daterange",
			"datetime",
			"time"
		])).has(r.type)), o = Z(() => {
			switch (r.type) {
				case "select": return Sb;
				case "combobox": return $b;
				case "multiselect": return yx;
				case "textarea": return Tb;
				case "checkbox": return kb;
				case "date": return VC;
				case "daterange": return KC;
				case "datetime": return mw;
				case "time": return cw;
				default: return Py;
			}
		}), s = Z(() => {
			let e = {};
			for (let t in i) t !== "class" && t !== "style" && (e[t] = i[t]);
			return e.size = r.type === "checkbox" && r.size === "lg" ? "md" : r.size, r.type !== "checkbox" && (e.variant = r.variant), r.label !== void 0 && (e.label = r.label), r.description !== void 0 && (e.description = r.description), r.error !== void 0 && (e.error = r.error), r.required !== void 0 && (e.required = r.required), (/* @__PURE__ */ new Set([
				"select",
				"combobox",
				"multiselect",
				"textarea",
				"checkbox",
				"date",
				"daterange",
				"datetime",
				"time"
			])).has(r.type) || (e.type = r.type), e;
		}), c = /* @__PURE__ */ F(null);
		return t({ focus: (e) => c.value?.focus(e) }), (e, t) => (U(), G(ea(o.value), X({
			ref_key: "controlRef",
			ref: c,
			id: I(n)
		}, s.value, {
			class: [a.value ? "w-full" : null, I(i).class],
			style: I(i).style
		}), aa({ _: 2 }, [ia(Object.keys(e.$slots), (t) => ({
			name: t,
			fn: R((n) => [V(e.$slots, t, N(J(n)))])
		}))]), 1040, [
			"id",
			"class",
			"style"
		]));
	}
}), { entries: gw, setPrototypeOf: _w, isFrozen: vw, getPrototypeOf: yw, getOwnPropertyDescriptor: bw } = Object, { freeze: xw, seal: Sw, create: Cw } = Object, { apply: ww, construct: Tw } = typeof Reflect < "u" && Reflect;
xw ||= function(e) {
	return e;
}, Sw ||= function(e) {
	return e;
}, ww ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, Tw ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var Ew = Bw(Array.prototype.forEach), Dw = Bw(Array.prototype.lastIndexOf), Ow = Bw(Array.prototype.pop), kw = Bw(Array.prototype.push), Aw = Bw(Array.prototype.splice), jw = Bw(String.prototype.toLowerCase), Mw = Bw(String.prototype.toString), Nw = Bw(String.prototype.match), Pw = Bw(String.prototype.replace), Fw = Bw(String.prototype.indexOf), Iw = Bw(String.prototype.trim), Lw = Bw(Object.prototype.hasOwnProperty), Rw = Bw(RegExp.prototype.test), zw = Vw(TypeError);
function Bw(e) {
	return function(t) {
		t instanceof RegExp && (t.lastIndex = 0);
		var n = [...arguments].slice(1);
		return ww(e, t, n);
	};
}
function Vw(e) {
	return function() {
		return Tw(e, [...arguments]);
	};
}
function Hw(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : jw;
	_w && _w(e, null);
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (vw(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function Uw(e) {
	for (let t = 0; t < e.length; t++) Lw(e, t) || (e[t] = null);
	return e;
}
function Ww(e) {
	let t = Cw(null);
	for (let [n, r] of gw(e)) Lw(e, n) && (t[n] = Array.isArray(r) ? Uw(r) : r && typeof r == "object" && r.constructor === Object ? Ww(r) : r);
	return t;
}
function Gw(e, t) {
	for (; e !== null;) {
		let n = bw(e, t);
		if (n) {
			if (n.get) return Bw(n.get);
			if (typeof n.value == "function") return Bw(n.value);
		}
		e = yw(e);
	}
	function n() {
		return null;
	}
	return n;
}
var Kw = xw(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), qw = xw(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.enterkeyhint.exportparts.filter.font.g.glyph.glyphref.hkern.image.inputmode.line.lineargradient.marker.mask.metadata.mpath.part.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), Jw = xw([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), Yw = xw([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), Xw = xw(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), Zw = xw([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]), Qw = xw(["#text"]), $w = xw(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns.slot".split(".")), eT = xw(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-rendering.textlength.type.u1.u2.unicode.values.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), tT = xw(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), nT = xw([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), rT = Sw(/\{\{[\w\W]*|[\w\W]*\}\}/gm), iT = Sw(/<%[\w\W]*|[\w\W]*%>/gm), aT = Sw(/\$\{[\w\W]*/gm), oT = Sw(/^data-[\-\w.\u00B7-\uFFFF]+$/), sT = Sw(/^aria-[\-\w]+$/), cT = Sw(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), lT = Sw(/^(?:\w+script|data):/i), uT = Sw(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), dT = Sw(/^html$/i), fT = Sw(/^[a-z][.\w]*(-[.\w]+)+$/i), pT = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	ARIA_ATTR: sT,
	ATTR_WHITESPACE: uT,
	CUSTOM_ELEMENT: fT,
	DATA_ATTR: oT,
	DOCTYPE_NAME: dT,
	ERB_EXPR: iT,
	IS_ALLOWED_URI: cT,
	IS_SCRIPT_OR_DATA: lT,
	MUSTACHE_EXPR: rT,
	TMPLIT_EXPR: aT
}), mT = {
	element: 1,
	text: 3,
	progressingInstruction: 7,
	comment: 8,
	document: 9
}, hT = function() {
	return typeof window > "u" ? null : window;
}, gT = function(e, t) {
	if (typeof e != "object" || typeof e.createPolicy != "function") return null;
	let n = null, r = "data-tt-policy-suffix";
	t && t.hasAttribute(r) && (n = t.getAttribute(r));
	let i = "dompurify" + (n ? "#" + n : "");
	try {
		return e.createPolicy(i, {
			createHTML(e) {
				return e;
			},
			createScriptURL(e) {
				return e;
			}
		});
	} catch {
		return console.warn("TrustedTypes policy " + i + " could not be created."), null;
	}
}, _T = function() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
};
function vT() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : hT(), t = (e) => vT(e);
	if (t.version = "3.4.0", t.removed = [], !e || !e.document || e.document.nodeType !== mT.document || !e.Element) return t.isSupported = !1, t;
	let { document: n } = e, r = n, i = r.currentScript, { DocumentFragment: a, HTMLTemplateElement: o, Node: s, Element: c, NodeFilter: l, NamedNodeMap: u = e.NamedNodeMap || e.MozNamedAttrMap, HTMLFormElement: d, DOMParser: f, trustedTypes: p } = e, m = c.prototype, h = Gw(m, "cloneNode"), g = Gw(m, "remove"), _ = Gw(m, "nextSibling"), v = Gw(m, "childNodes"), y = Gw(m, "parentNode");
	if (typeof o == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let b, x = "", { implementation: S, createNodeIterator: C, createDocumentFragment: w, getElementsByTagName: T } = n, { importNode: E } = r, D = _T();
	t.isSupported = typeof gw == "function" && typeof y == "function" && S && S.createHTMLDocument !== void 0;
	let { MUSTACHE_EXPR: ee, ERB_EXPR: O, TMPLIT_EXPR: k, DATA_ATTR: A, ARIA_ATTR: te, IS_SCRIPT_OR_DATA: ne, ATTR_WHITESPACE: re, CUSTOM_ELEMENT: ie } = pT, { IS_ALLOWED_URI: j } = pT, ae = null, oe = Hw({}, [
		...Kw,
		...qw,
		...Jw,
		...Xw,
		...Qw
	]), se = null, ce = Hw({}, [
		...$w,
		...eT,
		...tT,
		...nT
	]), le = Object.seal(Cw(null, {
		tagNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		allowCustomizedBuiltInElements: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: !1
		}
	})), ue = null, de = null, fe = Object.seal(Cw(null, {
		tagCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		}
	})), pe = !0, me = !0, he = !1, ge = !0, M = !1, N = !0, _e = !1, ve = !1, ye = !1, be = !1, xe = !1, Se = !1, Ce = !0, P = !1, we = !0, Te = !1, Ee = {}, De = null, Oe = Hw({}, [
		"annotation-xml",
		"audio",
		"colgroup",
		"desc",
		"foreignobject",
		"head",
		"iframe",
		"math",
		"mi",
		"mn",
		"mo",
		"ms",
		"mtext",
		"noembed",
		"noframes",
		"noscript",
		"plaintext",
		"script",
		"style",
		"svg",
		"template",
		"thead",
		"title",
		"video",
		"xmp"
	]), ke = null, Ae = Hw({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), je = null, Me = Hw({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), Ne = "http://www.w3.org/1998/Math/MathML", Pe = "http://www.w3.org/2000/svg", Fe = "http://www.w3.org/1999/xhtml", Ie = Fe, Le = !1, Re = null, ze = Hw({}, [
		Ne,
		Pe,
		Fe
	], Mw), Be = Hw({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]), Ve = Hw({}, ["annotation-xml"]), He = Hw({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), Ue = null, We = ["application/xhtml+xml", "text/html"], Ge = null, Ke = null, qe = n.createElement("form"), Je = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, Ye = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (!(Ke && Ke === e)) {
			if ((!e || typeof e != "object") && (e = {}), e = Ww(e), Ue = We.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, Ge = Ue === "application/xhtml+xml" ? Mw : jw, ae = Lw(e, "ALLOWED_TAGS") ? Hw({}, e.ALLOWED_TAGS, Ge) : oe, se = Lw(e, "ALLOWED_ATTR") ? Hw({}, e.ALLOWED_ATTR, Ge) : ce, Re = Lw(e, "ALLOWED_NAMESPACES") ? Hw({}, e.ALLOWED_NAMESPACES, Mw) : ze, je = Lw(e, "ADD_URI_SAFE_ATTR") ? Hw(Ww(Me), e.ADD_URI_SAFE_ATTR, Ge) : Me, ke = Lw(e, "ADD_DATA_URI_TAGS") ? Hw(Ww(Ae), e.ADD_DATA_URI_TAGS, Ge) : Ae, De = Lw(e, "FORBID_CONTENTS") ? Hw({}, e.FORBID_CONTENTS, Ge) : Oe, ue = Lw(e, "FORBID_TAGS") ? Hw({}, e.FORBID_TAGS, Ge) : Ww({}), de = Lw(e, "FORBID_ATTR") ? Hw({}, e.FORBID_ATTR, Ge) : Ww({}), Ee = Lw(e, "USE_PROFILES") ? e.USE_PROFILES : !1, pe = e.ALLOW_ARIA_ATTR !== !1, me = e.ALLOW_DATA_ATTR !== !1, he = e.ALLOW_UNKNOWN_PROTOCOLS || !1, ge = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, M = e.SAFE_FOR_TEMPLATES || !1, N = e.SAFE_FOR_XML !== !1, _e = e.WHOLE_DOCUMENT || !1, be = e.RETURN_DOM || !1, xe = e.RETURN_DOM_FRAGMENT || !1, Se = e.RETURN_TRUSTED_TYPE || !1, ye = e.FORCE_BODY || !1, Ce = e.SANITIZE_DOM !== !1, P = e.SANITIZE_NAMED_PROPS || !1, we = e.KEEP_CONTENT !== !1, Te = e.IN_PLACE || !1, j = e.ALLOWED_URI_REGEXP || cT, Ie = e.NAMESPACE || Fe, Be = e.MATHML_TEXT_INTEGRATION_POINTS || Be, Ve = e.HTML_INTEGRATION_POINTS || Ve, le = e.CUSTOM_ELEMENT_HANDLING || Cw(null), e.CUSTOM_ELEMENT_HANDLING && Je(e.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (le.tagNameCheck = e.CUSTOM_ELEMENT_HANDLING.tagNameCheck), e.CUSTOM_ELEMENT_HANDLING && Je(e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (le.attributeNameCheck = e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), e.CUSTOM_ELEMENT_HANDLING && typeof e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (le.allowCustomizedBuiltInElements = e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), M && (me = !1), xe && (be = !0), Ee && (ae = Hw({}, Qw), se = Cw(null), Ee.html === !0 && (Hw(ae, Kw), Hw(se, $w)), Ee.svg === !0 && (Hw(ae, qw), Hw(se, eT), Hw(se, nT)), Ee.svgFilters === !0 && (Hw(ae, Jw), Hw(se, eT), Hw(se, nT)), Ee.mathMl === !0 && (Hw(ae, Xw), Hw(se, tT), Hw(se, nT))), fe.tagCheck = null, fe.attributeCheck = null, e.ADD_TAGS && (typeof e.ADD_TAGS == "function" ? fe.tagCheck = e.ADD_TAGS : (ae === oe && (ae = Ww(ae)), Hw(ae, e.ADD_TAGS, Ge))), e.ADD_ATTR && (typeof e.ADD_ATTR == "function" ? fe.attributeCheck = e.ADD_ATTR : (se === ce && (se = Ww(se)), Hw(se, e.ADD_ATTR, Ge))), e.ADD_URI_SAFE_ATTR && Hw(je, e.ADD_URI_SAFE_ATTR, Ge), e.FORBID_CONTENTS && (De === Oe && (De = Ww(De)), Hw(De, e.FORBID_CONTENTS, Ge)), e.ADD_FORBID_CONTENTS && (De === Oe && (De = Ww(De)), Hw(De, e.ADD_FORBID_CONTENTS, Ge)), we && (ae["#text"] = !0), _e && Hw(ae, [
				"html",
				"head",
				"body"
			]), ae.table && (Hw(ae, ["tbody"]), delete ue.tbody), e.TRUSTED_TYPES_POLICY) {
				if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw zw("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
				if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw zw("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
				b = e.TRUSTED_TYPES_POLICY, x = b.createHTML("");
			} else b === void 0 && (b = gT(p, i)), b !== null && typeof x == "string" && (x = b.createHTML(""));
			xw && xw(e), Ke = e;
		}
	}, Xe = Hw({}, [
		...qw,
		...Jw,
		...Yw
	]), Ze = Hw({}, [...Xw, ...Zw]), Qe = function(e) {
		let t = y(e);
		(!t || !t.tagName) && (t = {
			namespaceURI: Ie,
			tagName: "template"
		});
		let n = jw(e.tagName), r = jw(t.tagName);
		return Re[e.namespaceURI] ? e.namespaceURI === Pe ? t.namespaceURI === Fe ? n === "svg" : t.namespaceURI === Ne ? n === "svg" && (r === "annotation-xml" || Be[r]) : !!Xe[n] : e.namespaceURI === Ne ? t.namespaceURI === Fe ? n === "math" : t.namespaceURI === Pe ? n === "math" && Ve[r] : !!Ze[n] : e.namespaceURI === Fe ? t.namespaceURI === Pe && !Ve[r] || t.namespaceURI === Ne && !Be[r] ? !1 : !Ze[n] && (He[n] || !Xe[n]) : !!(Ue === "application/xhtml+xml" && Re[e.namespaceURI]) : !1;
	}, $e = function(e) {
		kw(t.removed, { element: e });
		try {
			y(e).removeChild(e);
		} catch {
			g(e);
		}
	}, et = function(e, n) {
		try {
			kw(t.removed, {
				attribute: n.getAttributeNode(e),
				from: n
			});
		} catch {
			kw(t.removed, {
				attribute: null,
				from: n
			});
		}
		if (n.removeAttribute(e), e === "is") if (be || xe) try {
			$e(n);
		} catch {}
		else try {
			n.setAttribute(e, "");
		} catch {}
	}, tt = function(e) {
		let t = null, r = null;
		if (ye) e = "<remove></remove>" + e;
		else {
			let t = Nw(e, /^[\r\n\t ]+/);
			r = t && t[0];
		}
		Ue === "application/xhtml+xml" && Ie === Fe && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = b ? b.createHTML(e) : e;
		if (Ie === Fe) try {
			t = new f().parseFromString(i, Ue);
		} catch {}
		if (!t || !t.documentElement) {
			t = S.createDocument(Ie, "template", null);
			try {
				t.documentElement.innerHTML = Le ? x : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), Ie === Fe ? T.call(t, _e ? "html" : "body")[0] : _e ? t.documentElement : a;
	}, nt = function(e) {
		return C.call(e.ownerDocument || e, e, l.SHOW_ELEMENT | l.SHOW_COMMENT | l.SHOW_TEXT | l.SHOW_PROCESSING_INSTRUCTION | l.SHOW_CDATA_SECTION, null);
	}, rt = function(e) {
		return e instanceof d && (typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || !(e.attributes instanceof u) || typeof e.removeAttribute != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function");
	}, it = function(e) {
		return typeof s == "function" && e instanceof s;
	};
	function at(e, n, r) {
		Ew(e, (e) => {
			e.call(t, n, r, Ke);
		});
	}
	let ot = function(e) {
		let n = null;
		if (at(D.beforeSanitizeElements, e, null), rt(e)) return $e(e), !0;
		let r = Ge(e.nodeName);
		if (at(D.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: ae
		}), N && e.hasChildNodes() && !it(e.firstElementChild) && Rw(/<[/\w!]/g, e.innerHTML) && Rw(/<[/\w!]/g, e.textContent) || N && e.namespaceURI === Fe && r === "style" && it(e.firstElementChild) || e.nodeType === mT.progressingInstruction || N && e.nodeType === mT.comment && Rw(/<[/\w]/g, e.data)) return $e(e), !0;
		if (ue[r] || !(fe.tagCheck instanceof Function && fe.tagCheck(r)) && !ae[r]) {
			if (!ue[r] && ct(r) && (le.tagNameCheck instanceof RegExp && Rw(le.tagNameCheck, r) || le.tagNameCheck instanceof Function && le.tagNameCheck(r))) return !1;
			if (we && !De[r]) {
				let t = y(e) || e.parentNode, n = v(e) || e.childNodes;
				if (n && t) {
					let r = n.length;
					for (let i = r - 1; i >= 0; --i) {
						let r = h(n[i], !0);
						r.__removalCount = (e.__removalCount || 0) + 1, t.insertBefore(r, _(e));
					}
				}
			}
			return $e(e), !0;
		}
		return e instanceof c && !Qe(e) || (r === "noscript" || r === "noembed" || r === "noframes") && Rw(/<\/no(script|embed|frames)/i, e.innerHTML) ? ($e(e), !0) : (M && e.nodeType === mT.text && (n = e.textContent, Ew([
			ee,
			O,
			k
		], (e) => {
			n = Pw(n, e, " ");
		}), e.textContent !== n && (kw(t.removed, { element: e.cloneNode() }), e.textContent = n)), at(D.afterSanitizeElements, e, null), !1);
	}, st = function(e, t, r) {
		if (de[t] || Ce && (t === "id" || t === "name") && (r in n || r in qe)) return !1;
		if (!(me && !de[t] && Rw(A, t)) && !(pe && Rw(te, t)) && !(fe.attributeCheck instanceof Function && fe.attributeCheck(t, e))) {
			if (!se[t] || de[t]) {
				if (!(ct(e) && (le.tagNameCheck instanceof RegExp && Rw(le.tagNameCheck, e) || le.tagNameCheck instanceof Function && le.tagNameCheck(e)) && (le.attributeNameCheck instanceof RegExp && Rw(le.attributeNameCheck, t) || le.attributeNameCheck instanceof Function && le.attributeNameCheck(t, e)) || t === "is" && le.allowCustomizedBuiltInElements && (le.tagNameCheck instanceof RegExp && Rw(le.tagNameCheck, r) || le.tagNameCheck instanceof Function && le.tagNameCheck(r)))) return !1;
			} else if (!je[t] && !Rw(j, Pw(r, re, "")) && !((t === "src" || t === "xlink:href" || t === "href") && e !== "script" && Fw(r, "data:") === 0 && ke[e]) && !(he && !Rw(ne, Pw(r, re, ""))) && r) return !1;
		}
		return !0;
	}, ct = function(e) {
		return e !== "annotation-xml" && Nw(e, ie);
	}, lt = function(e) {
		at(D.beforeSanitizeAttributes, e, null);
		let { attributes: n } = e;
		if (!n || rt(e)) return;
		let r = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: se,
			forceKeepAttr: void 0
		}, i = n.length;
		for (; i--;) {
			let { name: a, namespaceURI: o, value: s } = n[i], c = Ge(a), l = s, u = a === "value" ? l : Iw(l);
			if (r.attrName = c, r.attrValue = u, r.keepAttr = !0, r.forceKeepAttr = void 0, at(D.uponSanitizeAttribute, e, r), u = r.attrValue, P && (c === "id" || c === "name") && (et(a, e), u = "user-content-" + u), N && Rw(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, u)) {
				et(a, e);
				continue;
			}
			if (c === "attributename" && Nw(u, "href")) {
				et(a, e);
				continue;
			}
			if (r.forceKeepAttr) continue;
			if (!r.keepAttr) {
				et(a, e);
				continue;
			}
			if (!ge && Rw(/\/>/i, u)) {
				et(a, e);
				continue;
			}
			M && Ew([
				ee,
				O,
				k
			], (e) => {
				u = Pw(u, e, " ");
			});
			let d = Ge(e.nodeName);
			if (!st(d, c, u)) {
				et(a, e);
				continue;
			}
			if (b && typeof p == "object" && typeof p.getAttributeType == "function" && !o) switch (p.getAttributeType(d, c)) {
				case "TrustedHTML":
					u = b.createHTML(u);
					break;
				case "TrustedScriptURL": u = b.createScriptURL(u);
			}
			if (u !== l) try {
				o ? e.setAttributeNS(o, a, u) : e.setAttribute(a, u), rt(e) ? $e(e) : Ow(t.removed);
			} catch {
				et(a, e);
			}
		}
		at(D.afterSanitizeAttributes, e, null);
	}, ut = function(e) {
		let t = null, n = nt(e);
		for (at(D.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) at(D.uponSanitizeShadowNode, t, null), ot(t), lt(t), t.content instanceof a && ut(t.content);
		at(D.afterSanitizeShadowDOM, e, null);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, o = null, c = null, l = null;
		if (Le = !e, Le && (e = "<!-->"), typeof e != "string" && !it(e)) if (typeof e.toString == "function") {
			if (e = e.toString(), typeof e != "string") throw zw("dirty is not a string, aborting");
		} else throw zw("toString is not a function");
		if (!t.isSupported) return e;
		if (ve || Ye(n), t.removed = [], typeof e == "string" && (Te = !1), Te) {
			if (e.nodeName) {
				let t = Ge(e.nodeName);
				if (!ae[t] || ue[t]) throw zw("root node is forbidden and cannot be sanitized in-place");
			}
		} else if (e instanceof s) i = tt("<!---->"), o = i.ownerDocument.importNode(e, !0), o.nodeType === mT.element && o.nodeName === "BODY" || o.nodeName === "HTML" ? i = o : i.appendChild(o);
		else {
			if (!be && !M && !_e && e.indexOf("<") === -1) return b && Se ? b.createHTML(e) : e;
			if (i = tt(e), !i) return be ? null : Se ? x : "";
		}
		i && ye && $e(i.firstChild);
		let u = nt(Te ? e : i);
		for (; c = u.nextNode();) ot(c), lt(c), c.content instanceof a && ut(c.content);
		if (Te) return e;
		if (be) {
			if (M) {
				i.normalize();
				let e = i.innerHTML;
				Ew([
					ee,
					O,
					k
				], (t) => {
					e = Pw(e, t, " ");
				}), i.innerHTML = e;
			}
			if (xe) for (l = w.call(i.ownerDocument); i.firstChild;) l.appendChild(i.firstChild);
			else l = i;
			return (se.shadowroot || se.shadowrootmode) && (l = E.call(r, l, !0)), l;
		}
		let d = _e ? i.outerHTML : i.innerHTML;
		return _e && ae["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && Rw(dT, i.ownerDocument.doctype.name) && (d = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + d), M && Ew([
			ee,
			O,
			k
		], (e) => {
			d = Pw(d, e, " ");
		}), b && Se ? b.createHTML(d) : d;
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		Ye(e), ve = !0;
	}, t.clearConfig = function() {
		Ke = null, ve = !1;
	}, t.isValidAttribute = function(e, t, n) {
		Ke || Ye({});
		let r = Ge(e), i = Ge(t);
		return st(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && kw(D[e], t);
	}, t.removeHook = function(e, t) {
		if (t !== void 0) {
			let n = Dw(D[e], t);
			return n === -1 ? void 0 : Aw(D[e], n, 1)[0];
		}
		return Ow(D[e]);
	}, t.removeHooks = function(e) {
		D[e] = [];
	}, t.removeAllHooks = function() {
		D = _T();
	}, t;
}
var yT = vT(), bT = ["innerHTML"], xT = /* @__PURE__ */ B({
	__name: "ErrorMessage",
	props: { message: {} },
	setup(e) {
		let t = e, n = {
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			"\"": "&quot;",
			"'": "&#39;"
		}, r = Z(() => Sy(t.message));
		function i(e) {
			return yT.isSupported ? yT.sanitize(e) : e.replace(/[&<>"']/g, (e) => n[e]);
		}
		let a = Z(() => r.value.map(i).join("\n"));
		return (e, t) => r.value.length ? (U(), W("div", {
			key: 0,
			class: "whitespace-pre-line text-sm text-ink-red-7",
			role: "alert",
			innerHTML: a.value
		}, null, 8, bT)) : Y("", !0);
	}
}), ST = wu("dialog-stack", () => ({
	dialogs: /* @__PURE__ */ F([]),
	nextId: 0
})).dialogs, CT = { key: 0 }, wT = /* @__PURE__ */ cn([]), TT = /* @__PURE__ */ B({
	__name: "Dialogs",
	setup(e) {
		let t = Symbol.for("frappe-ui.dialogs-host"), n = gr(t, !1);
		hr(t, !0);
		let r = Symbol("dialogs-host");
		function i() {
			n || (wT.value.includes(r) || (wT.value = [...wT.value, r]), wT.value.length);
		}
		function a() {
			wT.value = wT.value.filter((e) => e !== r);
		}
		Vi(i), Gi(a), Mi(i), Ni(a);
		let o = Z(() => wT.value[0] === r);
		return (e, t) => o.value ? (U(), W("div", CT, [(U(!0), W(H, null, ia(I(ST), (e) => (U(), G(ea(e.component), { key: e.id }))), 128))])) : Y("", !0);
	}
}), ET = 1, DT = new class {
	subscribers;
	toasts;
	dismissedToasts;
	constructor() {
		this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
	}
	subscribe = (e) => (this.subscribers.push(e), () => {
		let t = this.subscribers.indexOf(e);
		this.subscribers.splice(t, 1);
	});
	publish = (e) => {
		this.subscribers.forEach((t) => t(e));
	};
	addToast = (e) => {
		this.publish(e), this.toasts = [...this.toasts, e];
	};
	create = (e) => {
		let { message: t, ...n } = e, r = typeof e.id == "number" || e.id && e.id?.length > 0 ? e.id : ET++, i = this.toasts.find((e) => e.id === r), a = e.dismissible === void 0 || e.dismissible;
		return this.dismissedToasts.has(r) && this.dismissedToasts.delete(r), i ? this.toasts = this.toasts.map((n) => n.id === r ? (this.publish({
			...n,
			...e,
			id: r,
			title: t
		}), {
			...n,
			...e,
			id: r,
			dismissible: a,
			title: t
		}) : n) : this.addToast({
			title: t,
			...n,
			dismissible: a,
			id: r
		}), r;
	};
	dismiss = (e) => (e ? (this.dismissedToasts.add(e), requestAnimationFrame(() => this.subscribers.forEach((t) => t({
		id: e,
		dismiss: !0
	})))) : this.toasts.forEach((e) => {
		this.subscribers.forEach((t) => t({
			id: e.id,
			dismiss: !0
		}));
	}), e);
	message = (e, t) => this.create({
		...t,
		message: e,
		type: "default"
	});
	error = (e, t) => this.create({
		...t,
		type: "error",
		message: e
	});
	success = (e, t) => this.create({
		...t,
		type: "success",
		message: e
	});
	info = (e, t) => this.create({
		...t,
		type: "info",
		message: e
	});
	warning = (e, t) => this.create({
		...t,
		type: "warning",
		message: e
	});
	loading = (e, t) => this.create({
		...t,
		type: "loading",
		message: e
	});
	promise = (e, t) => {
		if (!t) return;
		let n;
		t.loading !== void 0 && (n = this.create({
			...t,
			promise: e,
			type: "loading",
			message: t.loading,
			description: typeof t.description == "function" ? void 0 : t.description
		}));
		let r = Promise.resolve(e instanceof Function ? e() : e), i = n !== void 0, a, o = r.then(async (e) => {
			if (a = ["resolve", e], os(e)) i = !1, this.create({
				id: n,
				type: "default",
				message: e
			});
			else if (kT(e) && !e.ok) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(`HTTP error! status: ${e.status}`) : t.error, a = typeof t.description == "function" ? await t.description(`HTTP error! status: ${e.status}`) : t.description, o = typeof r == "object" && !os(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "error",
					description: a,
					...o
				});
			} else if (e instanceof Error) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !os(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "error",
					description: a,
					...o
				});
			} else if (t.success !== void 0) {
				i = !1;
				let r = typeof t.success == "function" ? await t.success(e) : t.success, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !os(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "success",
					description: a,
					...o
				});
			}
		}).catch(async (e) => {
			if (a = ["reject", e], t.error !== void 0) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !os(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "error",
					description: a,
					...o
				});
			}
		}).finally(() => {
			i && (this.dismiss(n), n = void 0), t.finally?.();
		}), s = () => new Promise((e, t) => o.then(() => a[0] === "reject" ? t(a[1]) : e(a[1])).catch(t));
		return typeof n != "string" && typeof n != "number" ? { unwrap: s } : Object.assign(n, { unwrap: s });
	};
	custom = (e, t) => {
		let n = t?.id || ET++, r = this.toasts.find((e) => e.id === n), i = t?.dismissible === void 0 || t.dismissible;
		return this.dismissedToasts.has(n) && this.dismissedToasts.delete(n), r ? this.toasts = this.toasts.map((r) => r.id === n ? (this.publish({
			...r,
			component: e,
			dismissible: i,
			id: n,
			...t
		}), {
			...r,
			component: e,
			dismissible: i,
			id: n,
			...t
		}) : r) : this.addToast({
			component: e,
			dismissible: i,
			id: n,
			...t
		}), n;
	};
	getActiveToasts = () => this.toasts.filter((e) => !this.dismissedToasts.has(e.id));
}();
function OT(e, t) {
	let n = t?.id || ET++;
	return DT.create({
		message: e,
		id: n,
		type: "default",
		...t
	}), n;
}
var kT = (e) => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number", AT = Object.assign(OT, {
	success: DT.success,
	info: DT.info,
	warning: DT.warning,
	error: DT.error,
	custom: DT.custom,
	message: DT.message,
	promise: DT.promise,
	dismiss: DT.dismiss,
	loading: DT.loading
}, {
	getHistory: () => DT.toasts,
	getToasts: () => DT.getActiveToasts()
});
function jT(e) {
	return e.label !== void 0;
}
var MT = 3, NT = "24px", PT = "16px", FT = 4e3, IT = 356, LT = 14, RT = 45, zT = 200;
function BT() {
	let e = /* @__PURE__ */ F(!1);
	return br(() => {
		let t = () => {
			e.value = document.hidden;
		};
		return document.addEventListener("visibilitychange", t), () => window.removeEventListener("visibilitychange", t);
	}), { isDocumentHidden: e };
}
function VT(...e) {
	return e.filter(Boolean).join(" ");
}
function HT(e) {
	let [t, n] = e.split("-"), r = [];
	return t && r.push(t), n && r.push(n), r;
}
function UT(e, t) {
	let n = {};
	return [e, t].forEach((e, t) => {
		let r = t === 1, i = r ? "--mobile-offset" : "--offset", a = r ? PT : NT;
		function o(e) {
			[
				"top",
				"right",
				"bottom",
				"left"
			].forEach((t) => {
				n[`${i}-${t}`] = typeof e == "number" ? `${e}px` : e;
			});
		}
		typeof e == "number" || typeof e == "string" ? o(e) : typeof e == "object" ? [
			"top",
			"right",
			"bottom",
			"left"
		].forEach((t) => {
			e[t] === void 0 ? n[`${i}-${t}`] = a : n[`${i}-${t}`] = typeof e[t] == "number" ? `${e[t]}px` : e[t];
		}) : o(a);
	}), n;
}
var WT = [
	"data-rich-colors",
	"data-styled",
	"data-mounted",
	"data-promise",
	"data-swiped",
	"data-removed",
	"data-visible",
	"data-y-position",
	"data-x-position",
	"data-index",
	"data-front",
	"data-swiping",
	"data-dismissible",
	"data-type",
	"data-invert",
	"data-swipe-out",
	"data-swipe-direction",
	"data-expanded",
	"data-testid"
], GT = [
	"aria-label",
	"data-disabled",
	"data-close-button-position"
], KT = /* @__PURE__ */ B({
	__name: "Toast",
	props: {
		toast: {},
		toasts: {},
		index: {},
		swipeDirections: {},
		expanded: { type: Boolean },
		invert: { type: Boolean },
		heights: {},
		gap: {},
		position: {},
		closeButtonPosition: {},
		visibleToasts: {},
		expandByDefault: { type: Boolean },
		closeButton: { type: Boolean },
		interacting: { type: Boolean },
		style: {},
		cancelButtonStyle: {},
		actionButtonStyle: {},
		duration: {},
		class: {},
		unstyled: { type: Boolean },
		descriptionClass: {},
		loadingIcon: {},
		classes: {},
		icons: {},
		closeButtonAriaLabel: {},
		defaultRichColors: { type: Boolean }
	},
	emits: [
		"update:heights",
		"update:height",
		"removeToast"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ F(null), a = /* @__PURE__ */ F(null), o = /* @__PURE__ */ F(!1), s = /* @__PURE__ */ F(!1), c = /* @__PURE__ */ F(!1), l = /* @__PURE__ */ F(!1), u = /* @__PURE__ */ F(!1), d = /* @__PURE__ */ F(0), f = /* @__PURE__ */ F(0), p = /* @__PURE__ */ F(n.toast.duration || n.duration || FT), m = /* @__PURE__ */ F(null), h = /* @__PURE__ */ F(null), g = Z(() => n.index === 0), _ = Z(() => n.index + 1 <= n.visibleToasts), v = Z(() => n.toast.type), y = Z(() => n.toast.dismissible !== !1), b = Z(() => n.toast.class || ""), x = Z(() => n.descriptionClass || ""), S = Z(() => {
			let e = n.toast.position || n.position, t = n.heights.filter((t) => t.position === e).findIndex((e) => e.toastId === n.toast.id);
			return t >= 0 ? t : 0;
		}), C = Z(() => {
			let e = n.toast.position || n.position;
			return n.heights.filter((t) => t.position === e).reduce((e, t, n) => n >= S.value ? e : e + t.height, 0);
		}), w = Z(() => S.value * n.gap + C.value || 0), T = Z(() => n.toast.closeButton ?? n.closeButton), E = Z(() => n.toast.duration || n.duration || FT), D = /* @__PURE__ */ F(0), ee = /* @__PURE__ */ F(0), O = /* @__PURE__ */ F(null), k = Z(() => n.position.split("-")), A = Z(() => k.value[0]), te = Z(() => k.value[1]), ne = Z(() => typeof n.toast.title != "string"), re = Z(() => typeof n.toast.description != "string"), { isDocumentHidden: ie } = BT(), j = Z(() => v.value && v.value === "loading");
		Vi(() => {
			o.value = !0, p.value = E.value;
		}), br(async () => {
			if (!o.value || !h.value) return;
			await L();
			let e = h.value, t = e.style.height;
			e.style.height = "auto";
			let i = e.getBoundingClientRect().height;
			e.style.height = t, f.value = i, r("update:height", {
				toastId: n.toast.id,
				height: i,
				position: n.toast.position || n.position
			});
		});
		function ae() {
			s.value = !0, d.value = w.value, setTimeout(() => {
				r("removeToast", n.toast);
			}, zT);
		}
		function oe() {
			if (j.value || !y.value) return {};
			ae(), n.toast.onDismiss?.(n.toast);
		}
		function se(e) {
			e.button !== 2 && (j.value || !y.value || (m.value = /* @__PURE__ */ new Date(), d.value = w.value, e.target.setPointerCapture(e.pointerId), e.target.tagName !== "BUTTON" && (c.value = !0, O.value = {
				x: e.clientX,
				y: e.clientY
			})));
		}
		function ce() {
			if (l.value || !y.value) return;
			O.value = null;
			let e = Number(h.value?.style.getPropertyValue("--swipe-amount-x").replace("px", "") || 0), t = Number(h.value?.style.getPropertyValue("--swipe-amount-y").replace("px", "") || 0), r = (/* @__PURE__ */ new Date()).getTime() - (m.value?.getTime() || 0), o = i.value === "x" ? e : t, s = Math.abs(o) / r;
			if (Math.abs(o) >= RT || s > .11) {
				d.value = w.value, n.toast.onDismiss?.(n.toast), i.value === "x" ? a.value = e > 0 ? "right" : "left" : a.value = t > 0 ? "down" : "up", ae(), l.value = !0;
				return;
			}
			h.value?.style.setProperty("--swipe-amount-x", "0px"), h.value?.style.setProperty("--swipe-amount-y", "0px"), u.value = !1, c.value = !1, i.value = null;
		}
		function le(e) {
			if (!O.value || !y.value || (window?.getSelection()?.toString()?.length ?? !1)) return;
			let t = e.clientY - O.value.y, r = e.clientX - O.value.x, a = n.swipeDirections ?? HT(n.position);
			!i.value && (Math.abs(r) > 1 || Math.abs(t) > 1) && (i.value = Math.abs(r) > Math.abs(t) ? "x" : "y");
			let o = {
				x: 0,
				y: 0
			}, s = (e) => 1 / (1.5 + Math.abs(e) / 20);
			if (i.value === "y") {
				if (a.includes("top") || a.includes("bottom")) if (a.includes("top") && t < 0 || a.includes("bottom") && t > 0) o.y = t;
				else {
					let e = t * s(t);
					o.y = Math.abs(e) < Math.abs(t) ? e : t;
				}
			} else if (i.value === "x" && (a.includes("left") || a.includes("right"))) if (a.includes("left") && r < 0 || a.includes("right") && r > 0) o.x = r;
			else {
				let e = r * s(r);
				o.x = Math.abs(e) < Math.abs(r) ? e : r;
			}
			(Math.abs(o.x) > 0 || Math.abs(o.y) > 0) && (u.value = !0), h.value?.style.setProperty("--swipe-amount-x", `${o.x}px`), h.value?.style.setProperty("--swipe-amount-y", `${o.y}px`);
		}
		Vi(() => {
			if (o.value = !0, !h.value) return;
			let e = h.value.getBoundingClientRect().height;
			f.value = e;
			let t = [{
				toastId: n.toast.id,
				height: e,
				position: n.toast.position
			}, ...n.heights];
			r("update:heights", t);
		}), Wi(() => {
			h.value && r("removeToast", n.toast);
		}), br((e) => {
			if (n.toast.promise && v.value === "loading" || n.toast.duration === Infinity || n.toast.type === "loading") return;
			let t;
			n.expanded || n.interacting || ie.value ? (() => {
				if (ee.value < D.value) {
					let e = (/* @__PURE__ */ new Date()).getTime() - D.value;
					p.value -= e;
				}
				ee.value = (/* @__PURE__ */ new Date()).getTime();
			})() : p.value !== Infinity && (D.value = (/* @__PURE__ */ new Date()).getTime(), t = setTimeout(() => {
				n.toast.onAutoClose?.(n.toast), ae();
			}, p.value)), e(() => {
				clearTimeout(t);
			});
		}), z(() => n.toast.delete, (e) => {
			e !== void 0 && e && (ae(), n.toast.onDismiss?.(n.toast));
		}, { deep: !0 });
		function ue() {
			c.value = !1, i.value = null, O.value = null;
		}
		return (e, t) => (U(), W("li", {
			tabindex: "0",
			ref_key: "toastRef",
			ref: h,
			class: M(I(VT)(n.class, b.value, e.classes?.toast, e.toast.classes?.toast, e.classes?.[v.value], e.toast?.classes?.[v.value])),
			"data-sonner-toast": "",
			"data-rich-colors": e.toast.richColors ?? e.defaultRichColors,
			"data-styled": !(e.toast.component || e.toast?.unstyled || e.unstyled),
			"data-mounted": o.value,
			"data-promise": !!e.toast.promise,
			"data-swiped": u.value,
			"data-removed": s.value,
			"data-visible": _.value,
			"data-y-position": A.value,
			"data-x-position": te.value,
			"data-index": e.index,
			"data-front": g.value,
			"data-swiping": c.value,
			"data-dismissible": y.value,
			"data-type": v.value,
			"data-invert": e.toast.invert || e.invert,
			"data-swipe-out": l.value,
			"data-swipe-direction": a.value,
			"data-expanded": !!(e.expanded || e.expandByDefault && o.value),
			"data-testid": e.toast.testId,
			style: fe({
				"--index": e.index,
				"--toasts-before": e.index,
				"--z-index": e.toasts.length - e.index,
				"--offset": `${s.value ? d.value : w.value}px`,
				"--initial-height": e.expandByDefault ? "auto" : `${f.value}px`,
				...e.style,
				...n.toast.style
			}),
			onDragend: ue,
			onPointerdown: se,
			onPointerup: ce,
			onPointermove: le
		}, [T.value && !e.toast.component && v.value !== "loading" ? (U(), W("button", {
			key: 0,
			"aria-label": e.closeButtonAriaLabel || "Close toast",
			"data-disabled": j.value,
			"data-close-button": "true",
			"data-close-button-position": e.closeButtonPosition,
			class: M(I(VT)(e.classes?.closeButton, e.toast?.classes?.closeButton)),
			onClick: oe
		}, [e.icons?.close ? (U(), G(ea(e.icons?.close), { key: 0 })) : V(e.$slots, "close-icon", { key: 1 })], 10, GT)) : Y("v-if", !0), e.toast.component ? (U(), G(ea(e.toast.component), X({ key: 1 }, e.toast.componentProps, {
			onCloseToast: oe,
			isPaused: e.$props.expanded || e.$props.interacting || I(ie)
		}), null, 16, ["isPaused"])) : (U(), W(H, { key: 2 }, [
			v.value !== "default" || e.toast.icon || e.toast.promise ? (U(), W("div", {
				key: 0,
				"data-icon": "",
				class: M(I(VT)(e.classes?.icon, e.toast?.classes?.icon))
			}, [e.toast.icon ? (U(), G(ea(e.toast.icon), { key: 0 })) : (U(), W(H, { key: 1 }, [v.value === "loading" ? V(e.$slots, "loading-icon", { key: 0 }) : v.value === "success" ? V(e.$slots, "success-icon", { key: 1 }) : v.value === "error" ? V(e.$slots, "error-icon", { key: 2 }) : v.value === "warning" ? V(e.$slots, "warning-icon", { key: 3 }) : v.value === "info" ? V(e.$slots, "info-icon", { key: 4 }) : Y("v-if", !0)], 64))], 2)) : Y("v-if", !0),
			K("div", {
				"data-content": "",
				class: M(I(VT)(e.classes?.content, e.toast?.classes?.content))
			}, [K("div", {
				"data-title": "",
				class: M(I(VT)(e.classes?.title, e.toast.classes?.title))
			}, [ne.value ? (U(), G(ea(e.toast.title), N(X({ key: 0 }, e.toast.componentProps)), null, 16)) : (U(), W(H, { key: 1 }, [ps(P(e.toast.title), 1)], 64))], 2), e.toast.description ? (U(), W("div", {
				key: 0,
				"data-description": "",
				class: M(I(VT)(e.descriptionClass, x.value, e.classes?.description, e.toast.classes?.description))
			}, [re.value ? (U(), G(ea(e.toast.description), N(X({ key: 0 }, e.toast.componentProps)), null, 16)) : (U(), W(H, { key: 1 }, [ps(P(e.toast.description), 1)], 64))], 2)) : Y("v-if", !0)], 2),
			e.toast.cancel ? (U(), W("button", {
				key: 1,
				style: fe(e.toast.cancelButtonStyle || e.cancelButtonStyle),
				class: M(I(VT)(e.classes?.cancelButton, e.toast.classes?.cancelButton)),
				"data-button": "",
				"data-cancel": "",
				onClick: t[0] ||= (t) => {
					I(jT)(e.toast.cancel) && y.value && (e.toast.cancel.onClick?.(t), ae());
				}
			}, P(I(jT)(e.toast.cancel) ? e.toast.cancel?.label : e.toast.cancel), 7)) : Y("v-if", !0),
			e.toast.action ? (U(), W("button", {
				key: 2,
				style: fe(e.toast.actionButtonStyle || e.actionButtonStyle),
				class: M(I(VT)(e.classes?.actionButton, e.toast.classes?.actionButton)),
				"data-button": "",
				"data-action": "",
				onClick: t[1] ||= (t) => {
					I(jT)(e.toast.action) && (e.toast.action.onClick?.(t), !t.defaultPrevented && ae());
				}
			}, P(I(jT)(e.toast.action) ? e.toast.action?.label : e.toast.action), 7)) : Y("v-if", !0)
		], 64))], 46, WT));
	}
}), qT = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, JT = {}, YT = {
	xmlns: "http://www.w3.org/2000/svg",
	width: "12",
	height: "12",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stoke-width": "1.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
function XT(e, t) {
	return U(), W("svg", YT, t[0] ||= [K("line", {
		x1: "18",
		y1: "6",
		x2: "6",
		y2: "18"
	}, null, -1), K("line", {
		x1: "6",
		y1: "6",
		x2: "18",
		y2: "18"
	}, null, -1)]);
}
var ZT = /* @__PURE__ */ qT(JT, [["render", XT]]), QT = ["data-visible"], $T = { class: "sonner-spinner" }, eE = /* @__PURE__ */ B({
	__name: "Loader",
	props: { visible: { type: Boolean } },
	setup(e) {
		let t = Array(12).fill(0);
		return (e, n) => (U(), W("div", {
			class: "sonner-loading-wrapper",
			"data-visible": e.visible
		}, [K("div", $T, [(U(!0), W(H, null, ia(I(t), (e) => (U(), W("div", {
			key: `spinner-bar-${e}`,
			class: "sonner-loading-bar"
		}))), 128))])], 8, QT));
	}
}), tE = {}, nE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function rE(e, t) {
	return U(), W("svg", nE, t[0] ||= [K("path", {
		"fill-rule": "evenodd",
		d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var iE = /* @__PURE__ */ qT(tE, [["render", rE]]), aE = {}, oE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function sE(e, t) {
	return U(), W("svg", oE, t[0] ||= [K("path", {
		"fill-rule": "evenodd",
		d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var cE = /* @__PURE__ */ qT(aE, [["render", sE]]), lE = {}, uE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function dE(e, t) {
	return U(), W("svg", uE, t[0] ||= [K("path", {
		"fill-rule": "evenodd",
		d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var fE = /* @__PURE__ */ qT(lE, [["render", dE]]), pE = {}, mE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function hE(e, t) {
	return U(), W("svg", mE, t[0] ||= [K("path", {
		"fill-rule": "evenodd",
		d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var gE = /* @__PURE__ */ qT(pE, [["render", hE]]), _E = ["aria-label"], vE = [
	"data-sonner-theme",
	"dir",
	"data-theme",
	"data-rich-colors",
	"data-y-position",
	"data-x-position"
], yE = typeof window < "u" && typeof document < "u";
function bE() {
	if (typeof window > "u" || typeof document > "u") return "ltr";
	let e = document.documentElement.getAttribute("dir");
	return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e;
}
var xE = /* @__PURE__ */ B({
	name: "Toaster",
	inheritAttrs: !1,
	__name: "Toaster",
	props: {
		id: {},
		invert: {
			type: Boolean,
			default: !1
		},
		theme: { default: "light" },
		position: { default: "bottom-right" },
		closeButtonPosition: { default: "top-left" },
		hotkey: { default: () => ["altKey", "KeyT"] },
		richColors: {
			type: Boolean,
			default: !1
		},
		expand: {
			type: Boolean,
			default: !1
		},
		duration: {},
		gap: { default: LT },
		visibleToasts: { default: MT },
		closeButton: {
			type: Boolean,
			default: !1
		},
		toastOptions: { default: () => ({}) },
		class: { default: "" },
		style: {},
		offset: { default: NT },
		mobileOffset: { default: PT },
		dir: { default: "auto" },
		swipeDirections: {},
		icons: {},
		containerAriaLabel: { default: "Notifications" }
	},
	setup(e) {
		let t = e, n = xa(), r = /* @__PURE__ */ F([]), i = Z(() => t.id ? r.value.filter((e) => e.toasterId === t.id) : r.value.filter((e) => !e.toasterId));
		function a(e, t) {
			return i.value.filter((n) => !n.position && t === 0 || n.position === e);
		}
		let o = Z(() => {
			let e = i.value.filter((e) => e.position).map((e) => e.position);
			return e.length > 0 ? Array.from(new Set([t.position].concat(e))) : [t.position];
		}), s = Z(() => {
			let e = {};
			return o.value.forEach((t) => {
				e[t] = r.value.filter((e) => e.position === t);
			}), e;
		}), c = /* @__PURE__ */ F([]), l = /* @__PURE__ */ F({}), u = /* @__PURE__ */ F(!1);
		br(() => {
			o.value.forEach((e) => {
				e in l.value || (l.value[e] = !1);
			});
		});
		let d = /* @__PURE__ */ F(t.theme === "system" ? typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : t.theme), f = /* @__PURE__ */ F(null), p = /* @__PURE__ */ F(null), m = /* @__PURE__ */ F(!1), h = t.hotkey.join("+").replace(/Key/g, "").replace(/Digit/g, "");
		function g(e) {
			r.value.find((t) => t.id === e.id)?.delete || DT.dismiss(e.id), r.value = r.value.filter(({ id: t }) => t !== e.id), setTimeout(() => {
				r.value.find((t) => t.id === e.id) || (c.value = c.value.filter((t) => t.toastId !== e.id));
			}, 250);
		}
		function _(e) {
			m.value && !e.currentTarget?.contains?.(e.relatedTarget) && (m.value = !1, p.value &&= (p.value.focus({ preventScroll: !0 }), null));
		}
		function v(e) {
			e.target instanceof HTMLElement && e.target.dataset.dismissible === "false" || m.value || (m.value = !0, p.value = e.relatedTarget);
		}
		function y(e) {
			e.target && e.target instanceof HTMLElement && e.target.dataset.dismissible === "false" || (u.value = !0);
		}
		br((e) => {
			e(DT.subscribe((e) => {
				if (e.dismiss) {
					requestAnimationFrame(() => {
						r.value = r.value.map((t) => t.id === e.id ? {
							...t,
							delete: !0
						} : t);
					});
					return;
				}
				L(() => {
					let t = r.value.findIndex((t) => t.id === e.id);
					t === -1 ? r.value = [e, ...r.value] : r.value = [
						...r.value.slice(0, t),
						{
							...r.value[t],
							...e
						},
						...r.value.slice(t + 1)
					];
				});
			}));
		}), br((e) => {
			if (typeof window > "u") return;
			if (t.theme !== "system") {
				d.value = t.theme;
				return;
			}
			let n = window.matchMedia("(prefers-color-scheme: dark)"), r = (e) => {
				d.value = e ? "dark" : "light";
			};
			r(n.matches);
			let i = (e) => {
				r(e.matches);
			};
			try {
				n.addEventListener("change", i);
			} catch {
				n.addListener(i);
			}
			e(() => {
				try {
					n.removeEventListener("change", i);
				} catch {
					n.removeListener(i);
				}
			});
		}), br(() => {
			f.value && p.value && (p.value.focus({ preventScroll: !0 }), p.value = null, m.value = !1);
		}), br(() => {
			r.value.length <= 1 && Object.keys(l.value).forEach((e) => {
				l.value[e] = !1;
			});
		}), br((e) => {
			function n(e) {
				let n = t.hotkey.every((t) => e[t] || e.code === t), r = Array.isArray(f.value) ? f.value[0] : f.value;
				n && (o.value.forEach((e) => {
					l.value[e] = !0;
				}), r?.focus());
				let i = document.activeElement === f.value || r?.contains(document.activeElement);
				e.code === "Escape" && i && o.value.forEach((e) => {
					l.value[e] = !1;
				});
			}
			yE && (document.addEventListener("keydown", n), e(() => {
				document.removeEventListener("keydown", n);
			}));
		});
		function b(e) {
			let t = e.currentTarget, n = t.getAttribute("data-y-position") + "-" + t.getAttribute("data-x-position");
			l.value[n] = !0;
		}
		function x(e) {
			if (!u.value) {
				let t = e.currentTarget, n = t.getAttribute("data-y-position") + "-" + t.getAttribute("data-x-position");
				l.value[n] = !1;
			}
		}
		function S() {
			Object.keys(l.value).forEach((e) => {
				l.value[e] = !1;
			});
		}
		function C() {
			u.value = !1;
		}
		function w(e) {
			c.value = e;
		}
		function T(e) {
			let t = c.value.findIndex((t) => t.toastId === e.toastId);
			if (t !== -1) c.value[t] = e;
			else {
				let t = c.value.findIndex((t) => t.position === e.position);
				t === -1 ? c.value.unshift(e) : c.value.splice(t, 0, e);
			}
		}
		return (e, r) => (U(), W(H, null, [Y(" Remove item from normal navigation flow, only available via hotkey "), K("section", {
			"aria-label": `${e.containerAriaLabel} ${I(h)}`,
			tabIndex: -1,
			"aria-live": "polite",
			"aria-relevant": "additions text",
			"aria-atomic": "false"
		}, [(U(!0), W(H, null, ia(o.value, (r, i) => (U(), W("ol", X({
			key: r,
			ref_for: !0,
			ref_key: "listRef",
			ref: f,
			"data-sonner-toaster": "",
			"data-sonner-theme": d.value,
			class: t.class,
			dir: e.dir === "auto" ? bE() : e.dir,
			tabIndex: -1,
			"data-theme": e.theme,
			"data-rich-colors": e.richColors,
			"data-y-position": r.split("-")[0],
			"data-x-position": r.split("-")[1],
			style: {
				"--front-toast-height": `${c.value[0]?.height || 0}px`,
				"--width": `${I(IT)}px`,
				"--gap": `${e.gap}px`,
				...e.style,
				...I(n).style,
				...I(UT)(e.offset, e.mobileOffset)
			}
		}, { ref_for: !0 }, e.$attrs, {
			onBlur: _,
			onFocus: v,
			onMouseenter: b,
			onMousemove: b,
			onMouseleave: x,
			onDragend: S,
			onPointerdown: y,
			onPointerup: C
		}), [(U(!0), W(H, null, ia(a(r, i), (n, i) => (U(), G(KT, {
			key: n.id,
			heights: c.value,
			icons: e.icons,
			index: i,
			toast: n,
			defaultRichColors: e.richColors,
			duration: e.toastOptions?.duration ?? e.duration,
			class: M(e.toastOptions?.class ?? ""),
			descriptionClass: e.toastOptions?.descriptionClass,
			invert: e.invert,
			visibleToasts: e.visibleToasts,
			closeButton: e.toastOptions?.closeButton ?? e.closeButton,
			interacting: u.value,
			position: r,
			closeButtonPosition: e.toastOptions?.closeButtonPosition ?? e.closeButtonPosition,
			style: fe(e.toastOptions?.style),
			unstyled: e.toastOptions?.unstyled,
			classes: e.toastOptions?.classes,
			cancelButtonStyle: e.toastOptions?.cancelButtonStyle,
			actionButtonStyle: e.toastOptions?.actionButtonStyle,
			"close-button-aria-label": e.toastOptions?.closeButtonAriaLabel,
			toasts: s.value[r],
			expandByDefault: e.expand,
			gap: e.gap,
			expanded: l.value[r] || !1,
			swipeDirections: t.swipeDirections,
			"onUpdate:heights": w,
			"onUpdate:height": T,
			onRemoveToast: g
		}, {
			"close-icon": R(() => [V(e.$slots, "close-icon", {}, () => [q(ZT)])]),
			"loading-icon": R(() => [V(e.$slots, "loading-icon", {}, () => [q(eE, { visible: n.type === "loading" }, null, 8, ["visible"])])]),
			"success-icon": R(() => [V(e.$slots, "success-icon", {}, () => [q(iE)])]),
			"error-icon": R(() => [V(e.$slots, "error-icon", {}, () => [q(gE)])]),
			"warning-icon": R(() => [V(e.$slots, "warning-icon", {}, () => [q(fE)])]),
			"info-icon": R(() => [V(e.$slots, "info-icon", {}, () => [q(cE)])]),
			_: 2
		}, 1032, [
			"heights",
			"icons",
			"index",
			"toast",
			"defaultRichColors",
			"duration",
			"class",
			"descriptionClass",
			"invert",
			"visibleToasts",
			"closeButton",
			"interacting",
			"position",
			"closeButtonPosition",
			"style",
			"unstyled",
			"classes",
			"cancelButtonStyle",
			"actionButtonStyle",
			"close-button-aria-label",
			"toasts",
			"expandByDefault",
			"gap",
			"expanded",
			"swipeDirections"
		]))), 128))], 16, vE))), 128))], 8, _E)], 2112));
	}
}), SE = /* @__PURE__ */ B({
	__name: "ToastProvider",
	setup(e) {
		return (e, t) => (U(), G(I(xE), {
			position: "bottom-right",
			"close-button": !0,
			expand: !1,
			"rich-colors": !1,
			"visible-toasts": 3,
			"toast-options": {
				unstyled: !0,
				classes: {
					toast: "group py-2.5 flex items-center px-4 bg-surface-gray-9 rounded-5 shadow-xl w-[360px] after:bg-transparent",
					title: "text-p-base font-medium text-ink-base",
					description: "text-p-base text-ink-base",
					icon: "mr-2 text-ink-base [&_svg]:size-4",
					closeButton: "order-1 ml-auto group-has-[[data-action]]:ml-0 grid place-items-center rounded-1 text-ink-base hover:bg-surface-gray-8 size-5 !transition-colors [&_svg]:size-4",
					actionButton: "flex shrink-0 text-ink-blue-link font-medium py-1.5 px-2 h-7 text-base mr-2 ml-auto bg-transparent hover:bg-surface-gray-8 rounded-4 !transition-colors",
					cancelButton: "flex text-ink-blue-link font-medium py-1.5 px-2 text-base hover:bg-surface-gray-8 transition-colors",
					error: "[&_[data-icon]]:text-ink-red-4",
					warning: "[&_[data-icon]]:text-ink-amber-4"
				}
			}
		}));
	}
}), CE = /* @__PURE__ */ B({
	__name: "FrappeUIProvider",
	setup(e) {
		return (e, t) => (U(), W(H, null, [
			q(SE),
			V(e.$slots, "default"),
			q(TT)
		], 64));
	}
}), wE = Symbol("frappe-ui.onErrorReported");
function TE(e, t) {
	if (t) {
		if (e && typeof e == "object") {
			let t = e;
			if (t[wE]) return;
			t[wE] = !0;
		}
		t(e);
	}
}
function EE(e) {
	if (!e) return !1;
	let t = e.split(/[?#]/)[0].replace(/\/+$/, "");
	return t === "/api/method/login" || t.endsWith("/api/method/login");
}
function DE(e) {
	let t = e;
	return hu({
		...e,
		transformRequest: (e) => {
			if (!e.url) throw Error("[frappeRequest] options.url is required");
			let t = Du("requestHeaders") || {};
			typeof t == "function" && (t = t());
			let n = Object.assign({
				Accept: "application/json",
				"Content-Type": "application/json; charset=utf-8",
				"X-Frappe-Site-Name": window.location.hostname
			}, t, e.headers || {});
			window.csrf_token && window.csrf_token !== "{{ csrf_token }}" && (n["X-Frappe-CSRF-Token"] = window.csrf_token), !e.url.startsWith("/") && !/^https?:\/\//i.test(e.url) && (e.url = "/api/method/" + e.url);
			let r = Du("requestBaseUrl"), i = e.credentials;
			return r && e.url.startsWith("/") && (e.url = r.replace(/\/$/, "") + e.url, i ||= "include"), {
				...e,
				method: e.method || "POST",
				headers: n,
				credentials: i
			};
		},
		transformResponse: async (e, n) => {
			let r = n.url;
			if (e.ok) {
				let i = await e.json();
				if (i.docs || EE(r)) return i;
				if (i.exc) try {
					console.groupCollapsed(r), console.log(n);
					let e = JSON.parse(i.exc);
					for (let t of e) console.log(t);
					console.groupEnd();
				} catch (e) {
					console.warn("Error printing debug messages", e);
				}
				if (i._server_messages) {
					let e = Du("serverMessagesHandler") || t.onServerMessages || null;
					e && e(JSON.parse(i?._server_messages) || []);
				}
				return i.message;
			}
			{
				let r = await e.text(), i = {}, a;
				try {
					i = JSON.parse(r);
				} catch {}
				let o = [[
					n.url,
					i?.exc_type,
					i?._error_message
				].filter(Boolean).join(" ")];
				if (i.exc) {
					a = i.exc;
					try {
						a = JSON.parse(a)[0], console.log(a);
					} catch {}
				}
				let s = Error(o.join("\n"));
				throw s.exc_type = i.exc_type, s.exc = a, s.response = e, s.status = e.status, s.messages = i._server_messages ? JSON.parse(i._server_messages) : [], i.message !== void 0 && (s.messages = s.messages.concat(i.message)), s.messages = s.messages.map((e) => {
					try {
						return JSON.parse(e).message;
					} catch {
						return e;
					}
				}), s.messages = s.messages.filter(Boolean), s.messages.length || (s.messages = i._error_message ? [i._error_message] : ["Internal Server Error"]), TE(s, t.onError), s;
			}
		},
		transformError: (e) => {
			throw TE(e, t.onError), e;
		}
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/call.ts
function OE(e, t = {}, n = {}) {
	return DE({
		url: e,
		method: "POST",
		params: t ?? {},
		headers: n.headers,
		onError: (e) => {
			n.onError && e.response && n.onError({
				response: e.response,
				status: e.status ?? e.response.status,
				error: e
			});
		}
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/shared/action.ts
function kE(e, t) {
	let { onClick: n, ...r } = t;
	return {
		...e,
		...r
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/icons/AlertCircleSolidIcon.vue
var AE = {}, jE = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function ME(e, t) {
	return U(), W("svg", jE, [...t[0] ||= [K("path", {
		d: "M8 1C11.866 1 15 4.13401 15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1ZM8 6.93652C7.72386 6.93652 7.5 7.16038 7.5 7.43652V11.1436C7.50005 11.4197 7.72389 11.6436 8 11.6436C8.27611 11.6436 8.49995 11.4197 8.5 11.1436V7.43652C8.5 7.16038 8.27614 6.93652 8 6.93652ZM8 4C7.51675 4 7.125 4.39175 7.125 4.875C7.125 5.35825 7.51675 5.75 8 5.75C8.48325 5.75 8.875 5.35825 8.875 4.875C8.875 4.39175 8.48325 4 8 4Z",
		fill: "currentColor"
	}, null, -1)]]);
}
var NE = /*#__PURE__*/ Zv(AE, [["render", ME]]), PE = {}, FE = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function IE(e, t) {
	return U(), W("svg", FE, [...t[0] ||= [K("path", {
		d: "M8 1C11.866 1 15 4.13401 15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1ZM11.1055 5.28125C10.8924 5.10562 10.5771 5.13567 10.4014 5.34863L6.95215 9.53223L5.61035 7.79883C5.44143 7.58051 5.12757 7.54022 4.90918 7.70898C4.69088 7.8779 4.65061 8.19177 4.81934 8.41016L6.54395 10.6396C6.63696 10.7598 6.77972 10.8306 6.93164 10.833C7.08364 10.8354 7.22849 10.7687 7.3252 10.6514L11.1729 5.98438C11.3481 5.77144 11.3181 5.45689 11.1055 5.28125Z",
		fill: "currentColor"
	}, null, -1)]]);
}
var LE = /*#__PURE__*/ Zv(PE, [["render", IE]]), RE = {}, zE = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function BE(e, t) {
	return U(), W("svg", zE, [...t[0] ||= [K("path", {
		"fill-rule": "evenodd",
		"clip-rule": "evenodd",
		d: "M7.35174 1.97129C7.64143 1.47669 8.35697 1.47669 8.64666 1.97129L15.0519 12.9078C15.3447 13.4077 14.9847 14.0365 14.4055 14.0367H1.59295C1.0138 14.0364 0.653701 13.4077 0.946469 12.9078L7.35174 1.97129ZM7.9992 10.4117C7.51609 10.4118 7.12433 10.8036 7.1242 11.2867C7.1242 11.7699 7.51601 12.1617 7.9992 12.1617C8.48245 12.1617 8.8742 11.77 8.8742 11.2867C8.87408 10.8036 8.48238 10.4117 7.9992 10.4117ZM8.00018 5.50742C7.72411 5.50742 7.5003 5.73139 7.50018 6.00742V9.25742C7.50018 9.53356 7.72404 9.75742 8.00018 9.75742C8.27615 9.75723 8.50018 9.53344 8.50018 9.25742V6.00742C8.50006 5.73151 8.27608 5.50762 8.00018 5.50742Z",
		fill: "currentColor"
	}, null, -1)]]);
}
var VE = /*#__PURE__*/ Zv(RE, [["render", BE]]), HE = {}, UE = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function WE(e, t) {
	return U(), W("svg", UE, [...t[0] ||= [K("path", {
		d: "M8 1C11.866 1 15 4.13401 15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1ZM10.8535 5.14648C10.6583 4.95122 10.3417 4.95122 10.1465 5.14648L8 7.29297L5.85352 5.14648C5.65825 4.95122 5.34175 4.95122 5.14648 5.14648C4.95122 5.34175 4.95122 5.65825 5.14648 5.85352L7.29297 8L5.14648 10.1465C4.95122 10.3417 4.95122 10.6583 5.14648 10.8535C5.34175 11.0488 5.65825 11.0488 5.85352 10.8535L8 8.70703L10.1465 10.8535C10.3417 11.0488 10.6583 11.0488 10.8535 10.8535C11.0488 10.6583 11.0488 10.3417 10.8535 10.1465L8.70703 8L10.8535 5.85352C11.0488 5.65825 11.0488 5.34175 10.8535 5.14648Z",
		fill: "currentColor"
	}, null, -1)]]);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/shared/statusIcon.ts
var GE = {
	gray: NE,
	blue: NE,
	green: LE,
	amber: VE,
	red: /* @__PURE__ */ Zv(HE, [["render", WE]])
};
function KE(e) {
	let t = Z(() => {
		let t = fn(e.icon), n = fn(e.theme);
		return t === !1 ? null : t === !0 || t === void 0 ? e.icons[n] : t;
	});
	return {
		resolvedIcon: t,
		lucideIcon: Z(() => ty(t.value) ? t.value : null),
		componentIcon: Z(() => t.value && typeof t.value != "string" ? t.value : null)
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Alert/types.ts
var qE = {
	title: {
		type: String,
		default: void 0
	},
	description: {
		type: String,
		default: void 0
	},
	theme: {
		type: String,
		default: "gray"
	},
	icon: {
		type: [
			Boolean,
			String,
			Object,
			Function
		],
		default: void 0
	},
	primaryAction: {
		type: Object,
		default: void 0
	},
	secondaryAction: {
		type: Object,
		default: void 0
	},
	dismissible: {
		type: Boolean,
		default: !1
	}
}, JE = [
	"role",
	"data-layout",
	"data-color"
], YE = {
	key: 0,
	"data-slot": "prefix",
	class: "mr-2 flex size-4 shrink-0 items-center justify-center"
}, XE = {
	key: 1,
	"data-slot": "title",
	class: "min-w-0 flex-1 truncate text-base-medium text-ink-gray-8"
}, ZE = {
	key: 2,
	"data-slot": "actions",
	class: "ml-1.5 flex shrink-0 items-center gap-1"
}, QE = {
	key: 0,
	"data-slot": "prefix",
	class: "flex size-4 shrink-0 items-center justify-center"
}, $E = {
	key: 1,
	"data-slot": "title",
	class: "min-w-0 text-base-medium text-ink-gray-8"
}, eD = {
	key: 0,
	class: "mt-1 flex flex-col items-start gap-3"
}, tD = {
	key: 0,
	"data-slot": "description",
	class: "text-p-base text-ink-gray-6"
}, nD = {
	key: 1,
	"data-slot": "actions",
	class: "flex items-center gap-1"
}, rD = /* @__PURE__ */ B({
	__name: "Alert",
	props: qE,
	emits: ["dismiss"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = oy();
		br(() => {
			typeof n.icon == "string" && ry("Alert", "icon", n.icon);
		});
		let a = Z(() => n.description || i.description || n.secondaryAction ? "banner" : "row"), o = Z(() => n.theme === "red" || n.theme === "amber" ? "alert" : "status"), s = {
			gray: "text-ink-gray-7",
			blue: "text-ink-blue-5",
			green: "text-ink-green-5",
			amber: "text-ink-amber-5",
			red: "text-ink-red-5"
		}, { lucideIcon: c, componentIcon: l } = KE({
			icon: () => n.icon,
			theme: () => n.theme,
			icons: GE
		}), u = Z(() => !!(i.prefix || c.value || l.value)), d = Z(() => s[n.theme]), f = Z(() => !!(n.title || i.title)), p = Z(() => !!(n.description || i.description)), m = Z(() => !!(i.actions || n.primaryAction || n.secondaryAction));
		function h() {
			r("dismiss");
		}
		let g = /* @__PURE__ */ qt({
			primary: !1,
			secondary: !1
		});
		async function _(e, t) {
			if (!(!t?.onClick || g[e])) {
				g[e] = !0;
				try {
					await t.onClick({ dismiss: h });
				} finally {
					g[e] = !1;
				}
			}
		}
		let v = Z(() => n.primaryAction?.loading ?? g.primary), y = Z(() => n.secondaryAction?.loading ?? g.secondary), b = Z(() => n.primaryAction ? kE({
			variant: "ghost",
			size: "sm"
		}, n.primaryAction) : void 0), x = {
			gray: "!text-ink-gray-7",
			blue: "!text-ink-blue-6",
			green: "!text-ink-green-6",
			amber: "!text-ink-amber-6",
			red: "!text-ink-red-6"
		}, S = Z(() => n.primaryAction && !n.primaryAction.variant && !n.primaryAction.theme ? x[n.theme] : void 0), C = Z(() => n.primaryAction ? kE({
			variant: "outline",
			theme: "gray",
			size: "md"
		}, n.primaryAction) : void 0), w = Z(() => n.primaryAction && !n.primaryAction.variant ? "shadow-sm !border-transparent" : void 0), T = Z(() => n.secondaryAction ? kE({
			variant: "ghost",
			theme: "gray",
			size: "md"
		}, n.secondaryAction) : void 0), E = Z(() => n.secondaryAction && !n.secondaryAction.variant && !n.secondaryAction.theme ? "!text-ink-gray-7" : void 0);
		return (e, t) => (U(), W("div", {
			role: o.value,
			"data-layout": a.value,
			"data-color": n.theme,
			class: M(["rounded-6 bg-surface-gray-1", a.value === "row" ? "flex h-10 items-center py-1.5 pl-3.5 pr-1.5" : "relative p-3"])
		}, [a.value === "row" ? (U(), W(H, { key: 0 }, [
			u.value ? (U(), W("div", YE, [V(e.$slots, "prefix", {}, () => [I(c) ? (U(), W("span", {
				key: 0,
				class: M(["size-4", [I(c), d.value]]),
				"aria-hidden": "true"
			}, null, 2)) : I(l) ? (U(), G(ea(I(l)), {
				key: 1,
				class: M(["size-4", d.value])
			}, null, 8, ["class"])) : Y("", !0)])])) : Y("", !0),
			f.value ? (U(), W("div", XE, [V(e.$slots, "title", {}, () => [ps(P(n.title), 1)])])) : Y("", !0),
			e.$slots.actions || n.primaryAction ? (U(), W("div", ZE, [V(e.$slots, "actions", { dismiss: h }, () => [n.primaryAction ? (U(), G(cy, X({
				key: 0,
				"data-slot": "action"
			}, b.value, {
				loading: v.value,
				class: S.value,
				onClick: t[0] ||= (e) => _("primary", n.primaryAction)
			}), null, 16, ["loading", "class"])) : Y("", !0)])])) : Y("", !0),
			n.dismissible ? (U(), G(cy, {
				key: 3,
				"data-slot": "dismiss",
				class: M(["shrink-0", e.$slots.actions || n.primaryAction ? "ml-1" : "ml-1.5"]),
				variant: "ghost",
				theme: "gray",
				size: "sm",
				icon: "lucide-x",
				"aria-label": "Dismiss",
				onClick: h
			}, null, 8, ["class"])) : Y("", !0)
		], 64)) : (U(), W(H, { key: 1 }, [
			K("div", { class: M(["flex items-center gap-1.5", n.dismissible ? "pr-8" : ""]) }, [u.value ? (U(), W("div", QE, [V(e.$slots, "prefix", {}, () => [I(c) ? (U(), W("span", {
				key: 0,
				class: M(["size-4", [I(c), d.value]]),
				"aria-hidden": "true"
			}, null, 2)) : I(l) ? (U(), G(ea(I(l)), {
				key: 1,
				class: M(["size-4", d.value])
			}, null, 8, ["class"])) : Y("", !0)])])) : Y("", !0), f.value ? (U(), W("div", $E, [V(e.$slots, "title", {}, () => [ps(P(n.title), 1)])])) : Y("", !0)], 2),
			p.value || m.value ? (U(), W("div", eD, [p.value ? (U(), W("p", tD, [V(e.$slots, "description", {}, () => [ps(P(n.description), 1)])])) : Y("", !0), m.value ? (U(), W("div", nD, [V(e.$slots, "actions", { dismiss: h }, () => [n.primaryAction ? (U(), G(cy, X({
				key: 0,
				"data-slot": "action"
			}, C.value, {
				loading: v.value,
				class: w.value,
				onClick: t[1] ||= (e) => _("primary", n.primaryAction)
			}), null, 16, ["loading", "class"])) : Y("", !0), n.secondaryAction ? (U(), G(cy, X({
				key: 1,
				"data-slot": "action"
			}, T.value, {
				loading: y.value,
				class: E.value,
				onClick: t[2] ||= (e) => _("secondary", n.secondaryAction)
			}), null, 16, ["loading", "class"])) : Y("", !0)])])) : Y("", !0)])) : Y("", !0),
			n.dismissible ? (U(), G(cy, {
				key: 1,
				"data-slot": "dismiss",
				class: "absolute right-1.5 top-1.5",
				variant: "ghost",
				theme: "gray",
				size: "xs",
				icon: "lucide-x",
				"aria-label": "Dismiss",
				onClick: h
			})) : Y("", !0)
		], 64))], 10, JE));
	}
}), iD = /* @__PURE__ */ B({
	__name: "Badge",
	props: {
		theme: { default: "gray" },
		size: { default: "md" },
		variant: { default: "subtle" },
		label: {}
	},
	setup(e) {
		let t = e, n = {
			gray: {
				solid: "text-ink-base bg-surface-gray-10",
				subtle: "text-ink-gray-6 bg-surface-gray-2",
				outline: "text-ink-gray-6 border border-outline-gray-2",
				ghost: "text-ink-gray-6"
			},
			blue: {
				solid: "text-white bg-surface-blue-7",
				subtle: "text-ink-blue-7 bg-surface-blue-2",
				outline: "text-ink-blue-7 border border-outline-blue-3",
				ghost: "text-ink-blue-7"
			},
			green: {
				solid: "text-white bg-surface-green-7",
				subtle: "text-ink-green-7 bg-surface-green-2",
				outline: "text-ink-green-7 border border-outline-green-3",
				ghost: "text-ink-green-7"
			},
			amber: {
				solid: "text-white bg-surface-amber-7",
				subtle: "text-ink-amber-7 bg-surface-amber-2",
				outline: "text-ink-amber-7 border border-outline-amber-3",
				ghost: "text-ink-amber-7"
			},
			red: {
				solid: "text-white bg-surface-red-7",
				subtle: "text-ink-red-7 bg-surface-red-2",
				outline: "text-ink-red-7 border border-outline-red-3",
				ghost: "text-ink-red-7"
			},
			violet: {
				solid: "text-white bg-surface-violet-7",
				subtle: "text-ink-violet-7 bg-surface-violet-2",
				outline: "text-ink-violet-7 border border-outline-violet-3",
				ghost: "text-ink-violet-7"
			}
		}, r = {
			sm: "h-4 px-1.5 text-xs",
			md: "h-5 px-1.5 text-xs",
			lg: "h-6 px-2 text-[13px] tracking-[0.02em]"
		}, i = Z(() => [by(by(n, t.theme, "gray", {
			component: "Badge",
			prop: "theme"
		}), t.variant, "subtle", {
			component: "Badge",
			prop: "variant"
		}), by(r, t.size, "md", {
			component: "Badge",
			prop: "size"
		})]), a = Z(() => t.size === "lg" ? "size-3" : "size-2.5");
		return (e, n) => (U(), W("div", { class: M(["inline-flex select-none items-center gap-1 overflow-clip rounded-full leading-tighter whitespace-nowrap", i.value]) }, [
			e.$slots.prefix ? (U(), W("div", {
				key: 0,
				class: M(["inline-flex shrink-0 items-center justify-center", a.value])
			}, [V(e.$slots, "prefix")], 2)) : Y("", !0),
			V(e.$slots, "default", {}, () => [ps(P(t.label?.toString()), 1)]),
			e.$slots.suffix ? (U(), W("div", {
				key: 1,
				class: M(["inline-flex shrink-0 items-center justify-center", a.value])
			}, [V(e.$slots, "suffix")], 2)) : Y("", !0)
		], 2));
	}
}), aD = { class: "flex flex-col gap-1" }, oD = { class: "flex items-center" }, sD = "me-2 size-4 flex-shrink-0 text-ink-gray-6", cD = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "Switch",
	props: /*@__PURE__*/ Ta({
		size: { default: "sm" },
		padded: {
			type: Boolean,
			default: !1
		},
		controlPosition: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		icon: {},
		label: {},
		description: {},
		error: {},
		required: { type: Boolean },
		id: {}
	}, {
		modelValue: {
			type: Boolean,
			default: !1
		},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e, { expose: t }) {
		let n = e, r = qa(e, "modelValue"), i = xa(), a = /* @__PURE__ */ F(null), o = Z(() => Object.fromEntries(Object.entries(i).filter(([e]) => e !== "class" && e !== "style")));
		t({ focus: (e) => a.value?.$el?.focus(e) });
		let s = oy();
		ba();
		let { inputId: c, labelId: l, descriptionId: u, errorMessageId: d, describedBy: f, hasError: p, errorLines: m, showDescription: h, rendersDescription: g, dataAttrs: _ } = Cy(n, {
			size: () => n.size,
			disabled: () => n.disabled,
			state: () => r.value ? "checked" : "unchecked",
			hasLabelSlot: () => !!s.label,
			hasDescriptionSlot: () => !!s.description
		}), v = Z(() => [
			"relative inline-flex flex-shrink-0 cursor-pointer rounded-full border-transparent transition-colors duration-100 ease-in-out items-center",
			n.padded ? "focus:outline-none focus:ring-0" : "",
			"disabled:cursor-not-allowed disabled:bg-surface-gray-3",
			r.value ? "bg-surface-gray-10 enabled:hover:bg-surface-gray-9 active:bg-surface-gray-8 group-hover:enabled:bg-surface-gray-9" : "bg-surface-gray-4 enabled:hover:bg-surface-gray-5 active:bg-surface-gray-6 group-hover:enabled:bg-surface-gray-5",
			n.size === "md" ? "h-5 w-8 border-[3px]" : n.size === "sm" ? "h-4 w-[26px] border-2" : "h-3.5 w-[24px] border-2"
		]), y = Z(() => [
			"pointer-events-none inline-block transform rounded-full bg-surface-base shadow ring-0 transition duration-100 ease-in-out",
			n.size === "md" ? "h-3.5 w-3.5" : n.size === "sm" ? "h-3 w-3" : "h-2.5 w-2.5",
			n.size === "md" ? r.value ? "translate-x-3 rtl:-translate-x-3" : "translate-x-0" : (n.size, r.value ? "translate-x-2.5 rtl:-translate-x-2.5" : "translate-x-0")
		]), b = Z(() => ["leading-tight select-none", n.disabled ? "cursor-not-allowed" : "cursor-pointer"]), x = Z(() => n.controlPosition ?? "end"), S = Z(() => {
			let e = n.label || s.label, t = n.description || s.description;
			if (!e && !t) return "flex";
			let r = x.value === "start";
			if (t) return [
				"flex items-center",
				r ? "flex-row-reverse justify-end" : "justify-between",
				n.size === "md" ? "gap-x-3.5" : "gap-x-2.5"
			];
			let i = ["flex group items-center", r ? "flex-row-reverse justify-end gap-x-2.5" : "justify-between gap-x-3"];
			return n.padded || (i.push("py-1.5 cursor-pointer rounded-4"), n.disabled && i.push("cursor-not-allowed")), i;
		}), C = Z(() => {
			if (x.value === "start") return n.size === "md" ? "ps-[42px]" : n.size === "sm" ? "ps-9" : "ps-8";
		}), w = Z(() => n.description || s.description ? "mt-0.5" : n.padded ? "mt-1" : "-mt-0.5"), T = Z(() => {
			if (!n.padded) return;
			let e = g.value || p.value, t = ["group rounded-4 transition-colors", e ? n.size === "md" ? "px-3 py-2" : n.size === "sm" ? "px-2 py-1.5" : "px-1.5 py-1.5" : n.size === "md" ? "h-8 px-3" : n.size === "sm" ? "h-7 px-2" : "h-6 px-1.5"];
			return e || t.push("justify-center"), t.push(x.value === "start" ? "w-fit" : "w-full"), t.push(n.disabled ? "cursor-not-allowed" : "cursor-pointer hover:bg-surface-gray-3 active:bg-surface-gray-4 [&:has(:focus-visible)]:ring-2 [&:has(:focus-visible)]:ring-outline-gray-3"), t;
		}), E = (e) => {
			if (!n.padded || n.disabled) return;
			let t = e.target;
			t.closest("[data-slot=\"control\"]") || t.closest("[data-slot=\"label\"]") || (r.value = !r.value);
		};
		return (e, t) => (U(), W("div", {
			class: M(["flex flex-col", [T.value, I(i).class]]),
			style: fe(I(i).style),
			onClick: E
		}, [K("div", { class: M(S.value) }, [K("div", aD, [K("div", oD, [n.icon && typeof n.icon == "string" ? (U(), W("span", {
			key: 0,
			class: M([n.icon, sD]),
			"aria-hidden": "true"
		}, null, 2)) : n.icon ? (U(), G(ea(n.icon), {
			key: 1,
			class: M(sD)
		})) : Y("", !0), n.label || e.$slots.label ? (U(), G(Ey, {
			key: 2,
			id: I(l),
			"for-id": I(c),
			label: n.label,
			required: n.required,
			color: "gray-7",
			disabled: n.disabled,
			class: M(b.value)
		}, aa({ _: 2 }, [e.$slots.label ? {
			name: "default",
			fn: R((t) => [V(e.$slots, "label", N(J(t)))]),
			key: "0"
		} : void 0]), 1032, [
			"id",
			"for-id",
			"label",
			"required",
			"disabled",
			"class"
		])) : Y("", !0)])]), q(I(wv), X({
			ref_key: "switchRef",
			ref: a,
			id: I(c),
			modelValue: r.value,
			"onUpdate:modelValue": t[0] ||= (e) => r.value = e,
			class: v.value,
			disabled: n.disabled,
			"aria-required": n.required || void 0,
			"aria-invalid": I(p) || void 0,
			"aria-errormessage": I(p) ? I(d) : void 0,
			"aria-describedby": I(f),
			"data-slot": "control"
		}, {
			...I(_),
			...o.value
		}), {
			default: R(() => [q(I(Tv), { class: M(y.value) }, null, 8, ["class"])]),
			_: 1
		}, 16, [
			"id",
			"modelValue",
			"class",
			"disabled",
			"aria-required",
			"aria-invalid",
			"aria-errormessage",
			"aria-describedby"
		])], 2), I(h) || I(p) || e.$slots.description ? (U(), W("div", {
			key: 0,
			class: M([w.value, C.value])
		}, [I(h) || e.$slots.description ? (U(), G(Oy, {
			key: 0,
			id: I(u),
			description: n.description,
			disabled: n.disabled
		}, {
			default: R(() => [e.$slots.description ? V(e.$slots, "description", { key: 0 }) : Y("", !0)]),
			_: 3
		}, 8, [
			"id",
			"description",
			"disabled"
		])) : Y("", !0), I(p) ? (U(), G(Ay, {
			key: 1,
			id: I(d),
			lines: I(m)
		}, null, 8, ["id", "lines"])) : Y("", !0)], 2)) : Y("", !0)], 6));
	}
}), lD = /* @__PURE__ */ B({
	__name: "MenuRenderContent",
	props: { content: { type: [
		Object,
		String,
		Number,
		Boolean,
		null,
		Array
	] } },
	setup(e) {
		let t = /* @__PURE__ */ B({
			name: "MenuRenderContentRenderer",
			props: { content: {
				type: [
					Object,
					Array,
					String,
					Number
				],
				default: void 0
			} },
			setup(e) {
				return () => e.content ?? null;
			}
		});
		return (n, r) => (U(), G(I(t), { content: e.content }, null, 8, ["content"]));
	}
}), uD = {
	content: "menu-content z-[100] min-w-40 divide-y divide-outline-elevation-2 rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none",
	group: "p-1.5",
	groupLabel: "flex h-7 items-center px-2 text-sm font-medium leading-tighter text-ink-gray-4",
	itemIcon: "size-4 shrink-0",
	itemIconPlaceholder: "size-4 shrink-0",
	chevronIcon: "size-4 shrink-0",
	menuItem: "cursor-pointer rounded-4 outline-none data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed"
};
function dD(e) {
	return "group" in e && ("options" in e || "items" in e);
}
function fD(e) {
	return !e.options && e.items, e.options ?? [];
}
function pD(e) {
	return e.switch === !0;
}
function mD(e) {
	return Array.isArray(e.submenu);
}
function hD(e) {
	return "component" in e && e.component, !e.condition || e.condition();
}
function gD(e) {
	return e ?? "gray";
}
function _D(e) {
	return {
		...e,
		theme: gD(e.theme),
		selected: !!e.selected
	};
}
function vD(e) {
	return (e || []).filter(Boolean).filter(hD).map(_D);
}
function yD(e = []) {
	let t = [], n = null, r = 0;
	function i() {
		if (!n || !n.options.length) {
			n = null;
			return;
		}
		t.push(n), n = null;
	}
	for (let [a, o] of e.entries()) if (o) {
		if (dD(o)) {
			i();
			let e = vD(fD(o));
			if (!e.length) continue;
			let { items: n, ...r } = o;
			t.push({
				...r,
				key: o.key ?? a,
				options: e
			});
			continue;
		}
		hD(o) && (n ||= {
			key: `implicit-${r++}`,
			group: "",
			hideLabel: !0,
			options: []
		}, n.options.push(_D(o)));
	}
	return i(), t;
}
function bD(e) {
	return e.options.some((e) => !!e.icon);
}
function xD(e) {
	return e.disabled ? "text-ink-gray-4" : e.theme === "red" ? "text-ink-red-7" : "text-ink-gray-6";
}
function SD(e) {
	return e.disabled ? "text-ink-gray-4" : e.theme === "red" ? "text-ink-red-7" : "text-ink-gray-7";
}
function CD(e) {
	return e.theme === "red" ? "focus:bg-surface-red-3 data-[highlighted]:bg-surface-red-3 data-[state=open]:bg-surface-red-3" : [
		"focus:bg-surface-alpha-gray-2 data-[highlighted]:bg-surface-alpha-gray-2 data-[state=open]:bg-surface-alpha-gray-2",
		"data-[state=checked]:bg-surface-gray-3",
		"data-[highlighted]:data-[state=checked]:bg-surface-gray-4"
	].join(" ");
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Menu/MenuItemContent.vue?vue&type=script&setup=true&lang.ts
var wD = {
	key: 3,
	class: "min-w-0"
}, TD = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, ED = /*#__PURE__*/ Zv(/* @__PURE__ */ B({
	__name: "MenuItemContent",
	props: {
		item: {},
		close: {},
		reserveIconSpace: {
			type: Boolean,
			default: !1
		},
		trailing: { default: "none" },
		slotFns: {}
	},
	setup(e) {
		let t = e, n = Z(() => t.item.slot ? `item-${t.item.slot}` : void 0), r = Z(() => !!t.item.selected);
		br(() => {
			ry("Dropdown", "item.icon", t.item.icon);
		});
		let i = Z(() => t.slotFns?.["item-prefix"]?.({
			item: t.item,
			close: t.close,
			selected: r.value
		})), a = Z(() => t.slotFns?.["item-label"]?.({
			item: t.item,
			close: t.close,
			selected: r.value
		})), o = Z(() => {
			if (n.value) return t.slotFns?.[n.value]?.({
				item: t.item,
				close: t.close,
				selected: r.value
			});
		}), s = Z(() => t.slotFns?.["item-suffix"]?.({
			item: t.item,
			close: t.close,
			selected: r.value
		})), c = Z(() => ({
			item: t.item,
			close: t.close,
			selected: r.value
		})), l = Z(() => t.item.slots?.prefix?.(c.value)), u = Z(() => t.item.slots?.label?.(c.value)), d = Z(() => t.item.slots?.suffix?.(c.value)), f = Z(() => Ly(i.value)), p = Z(() => Ly(l.value)), m = Z(() => Ly(o.value)), h = Z(() => Ly(a.value)), g = Z(() => Ly(u.value)), _ = Z(() => Ly(s.value)), v = Z(() => Ly(d.value));
		function y(e) {
			t.item.onClick?.(e);
		}
		return (t, n) => (U(), G(Hy, {
			selected: r.value,
			disabled: e.item.disabled
		}, {
			prefix: R(() => [f.value ? (U(), G(lD, {
				key: 0,
				content: i.value
			}, null, 8, ["content"])) : p.value ? (U(), G(lD, {
				key: 1,
				content: l.value
			}, null, 8, ["content"])) : I(ty)(e.item.icon) ? (U(), W("span", {
				key: 2,
				class: M([
					e.item.icon,
					I(uD).itemIcon,
					I(xD)(e.item)
				]),
				"aria-hidden": "true"
			}, null, 2)) : I(ny)(e.item.icon) ? (U(), W("span", {
				key: 3,
				class: M([I(uD).itemIcon, "inline-flex items-center justify-center text-base leading-none"]),
				"aria-hidden": "true"
			}, P(e.item.icon), 3)) : e.item.icon && typeof e.item.icon != "string" ? (U(), G(ea(e.item.icon), {
				key: 4,
				class: M([I(uD).itemIcon, I(xD)(e.item)])
			}, null, 8, ["class"])) : e.reserveIconSpace ? (U(), W("div", {
				key: 5,
				class: M(I(uD).itemIconPlaceholder)
			}, null, 2)) : Y("", !0)]),
			label: R(() => [m.value ? (U(), G(lD, {
				key: 0,
				content: o.value
			}, null, 8, ["content"])) : h.value ? (U(), G(lD, {
				key: 1,
				content: a.value
			}, null, 8, ["content"])) : g.value ? (U(), G(lD, {
				key: 2,
				content: u.value
			}, null, 8, ["content"])) : (U(), W("div", wD, [K("div", { class: M(["truncate leading-tighter", I(SD)(e.item)]) }, P(e.item.label), 3), e.item.description ? (U(), W("div", TD, P(e.item.description), 1)) : Y("", !0)]))]),
			suffix: R(() => [_.value ? (U(), G(lD, {
				key: 0,
				content: s.value
			}, null, 8, ["content"])) : v.value ? (U(), G(lD, {
				key: 1,
				content: d.value
			}, null, 8, ["content"])) : e.trailing === "switch" ? (U(), G(cD, {
				key: 2,
				class: "ml-auto",
				disabled: e.item.disabled,
				"model-value": e.item.switchValue || !1,
				"onUpdate:modelValue": y
			}, null, 8, ["disabled", "model-value"])) : e.trailing === "submenu" ? (U(), W("span", {
				key: 3,
				class: M([
					"lucide-chevron-right",
					I(uD).chevronIcon,
					I(xD)(e.item)
				]),
				"aria-hidden": "true"
			}, null, 2)) : Y("", !0)]),
			_: 1
		}, 8, ["selected", "disabled"]));
	}
}), [["__scopeId", "data-v-10432782"]]), DD = /* @__PURE__ */ B({
	__name: "MenuRenderContentAsChild",
	props: { content: { type: [
		Object,
		String,
		Number,
		Boolean,
		null,
		Array
	] } },
	setup(e) {
		let t = e, n = xa();
		function r() {
			let e = Ry(t.content);
			return e ? fs(e, n) : null;
		}
		return (e, t) => (U(), G(ea({ render: r })));
	}
}), OD = ["data-disabled"], kD = {
	key: 1,
	"data-slot": "empty",
	class: "p-1.5 text-base text-ink-gray-5"
}, AD = /*#__PURE__*/ Zv(/* @__PURE__ */ B({
	name: "Menu",
	__name: "Menu",
	props: {
		groups: { default: () => [] },
		close: {},
		slotFns: {},
		portalTo: {},
		primitives: {}
	},
	setup(e) {
		let t = e, n = Hv(() => t.portalTo), r = Gv(), i = Z(() => t.groups.some((e) => e.options.length));
		async function a(e, t) {
			if (e.route && r) {
				await r.push(e.route);
				return;
			}
			!pD(e) && !mD(e) && e.onClick?.(t);
		}
		return (t, r) => {
			let o = Qi("Menu", !0);
			return i.value ? (U(!0), W(H, { key: 0 }, ia(e.groups, (t, r) => (U(), W("div", {
				key: t.key ?? t.group ?? r,
				"data-slot": "group",
				class: M(I(uD).group)
			}, [t.group && !t.hideLabel ? (U(), G(ea(e.primitives.Label), {
				key: 0,
				"data-slot": "group-label",
				class: M(I(uD).groupLabel)
			}, {
				default: R(() => [e.slotFns?.["group-label"] ? (U(), G(lD, {
					key: 0,
					content: e.slotFns["group-label"]?.({ group: t })
				}, null, 8, ["content"])) : (U(), W(H, { key: 1 }, [ps(P(t.group), 1)], 64))]),
				_: 2
			}, 1032, ["class"])) : Y("", !0), (U(!0), W(H, null, ia(t.options, (r, i) => (U(), W(H, { key: r.value ?? r.label ?? i }, [I(mD)(r) ? (U(), G(ea(e.primitives.Sub), { key: 0 }, {
				default: R(() => [(U(), G(ea(e.primitives.SubTrigger), {
					"data-slot": "item",
					"data-disabled": r.disabled ? "" : void 0,
					disabled: r.disabled,
					class: M([
						I(uD).menuItem,
						I(CD)(r),
						"data-[disabled]:cursor-not-allowed"
					])
				}, {
					default: R(() => [q(ED, {
						item: r,
						close: e.close,
						"reserve-icon-space": I(bD)(t),
						"slot-fns": e.slotFns,
						trailing: "submenu"
					}, null, 8, [
						"item",
						"close",
						"reserve-icon-space",
						"slot-fns"
					])]),
					_: 2
				}, 1032, [
					"data-disabled",
					"disabled",
					"class"
				])), (U(), G(ea(e.primitives.Portal), { to: I(n) }, {
					default: R(() => [(U(), G(ea(e.primitives.SubContent), {
						"data-slot": "content",
						class: M(I(uD).content),
						"side-offset": 4
					}, {
						default: R(() => [q(o, {
							groups: I(yD)(r.submenu),
							close: e.close,
							"slot-fns": e.slotFns,
							"portal-to": e.portalTo,
							primitives: e.primitives
						}, null, 8, [
							"groups",
							"close",
							"slot-fns",
							"portal-to",
							"primitives"
						])]),
						_: 2
					}, 1032, ["class"]))]),
					_: 2
				}, 1032, ["to"]))]),
				_: 2
			}, 1024)) : I(pD)(r) ? (U(), W("div", {
				key: 1,
				"data-slot": "item",
				"data-disabled": r.disabled ? "" : void 0,
				class: "rounded-4"
			}, [q(ED, {
				item: r,
				close: e.close,
				"reserve-icon-space": I(bD)(t),
				"slot-fns": e.slotFns,
				trailing: "switch"
			}, null, 8, [
				"item",
				"close",
				"reserve-icon-space",
				"slot-fns"
			])], 8, OD)) : e.slotFns?.item ? (U(), G(ea(e.primitives.Item), {
				key: 2,
				"as-child": "",
				"data-slot": "item",
				"data-disabled": r.disabled ? "" : void 0,
				disabled: r.disabled,
				class: "data-[disabled]:cursor-not-allowed",
				onSelect: (e) => a(r, e)
			}, {
				default: R(() => [q(DD, { content: e.slotFns.item?.({
					item: r,
					close: e.close,
					selected: !!r.selected
				}) }, null, 8, ["content"])]),
				_: 2
			}, 1064, [
				"data-disabled",
				"disabled",
				"onSelect"
			])) : r.slots?.item ? (U(), G(ea(e.primitives.Item), {
				key: 3,
				"as-child": "",
				"data-slot": "item",
				"data-disabled": r.disabled ? "" : void 0,
				disabled: r.disabled,
				class: "data-[disabled]:cursor-not-allowed",
				onSelect: (e) => a(r, e)
			}, {
				default: R(() => [q(DD, { content: r.slots.item({
					item: r,
					close: e.close,
					selected: !!r.selected
				}) }, null, 8, ["content"])]),
				_: 2
			}, 1064, [
				"data-disabled",
				"disabled",
				"onSelect"
			])) : (U(), G(ea(e.primitives.Item), {
				key: 4,
				"data-slot": "item",
				"data-disabled": r.disabled ? "" : void 0,
				"data-state": r.selected ? "checked" : void 0,
				disabled: r.disabled,
				class: M(["data-[disabled]:cursor-not-allowed", [I(uD).menuItem, I(CD)(r)]]),
				onSelect: (e) => a(r, e)
			}, {
				default: R(() => [q(ED, {
					item: r,
					close: e.close,
					"reserve-icon-space": I(bD)(t),
					"slot-fns": e.slotFns
				}, null, 8, [
					"item",
					"close",
					"reserve-icon-space",
					"slot-fns"
				])]),
				_: 2
			}, 1064, [
				"data-disabled",
				"data-state",
				"disabled",
				"class",
				"onSelect"
			]))], 64))), 128))], 2))), 128)) : (U(), W("div", kD, [e.slotFns?.empty ? (U(), G(lD, {
				key: 0,
				content: e.slotFns.empty?.()
			}, null, 8, ["content"])) : (U(), W(H, { key: 1 }, [ps("No options")], 64))]));
		};
	}
}), [["__scopeId", "data-v-461154d3"]]), jD = /* @__PURE__ */ B({
	inheritAttrs: !1,
	__name: "Dropdown",
	props: /*@__PURE__*/ Ta({
		button: {},
		options: { default: () => [] },
		open: { type: Boolean },
		align: { default: "start" },
		side: { default: "bottom" },
		offset: { default: 4 },
		matchTriggerWidth: { type: Boolean },
		portalTo: {}
	}, {
		open: {
			type: Boolean,
			default: !1
		},
		openModifiers: {}
	}),
	emits: ["update:open"],
	setup(e) {
		let t = qa(e, "open"), n = xa(), r = oy(), i = e, a = Hv(() => i.portalTo);
		function o() {
			t.value = !1;
		}
		function s(e) {
			u.value && e || (t.value = e);
		}
		let c = {
			Item: z_,
			Label: B_,
			Portal: V_,
			Sub: H_,
			SubContent: U_,
			SubTrigger: W_
		}, l = Z(() => yD(i.options)), u = Z(() => i.button?.disabled === !0 || n.disabled !== void 0 && n.disabled !== !1), d = null;
		function f(e) {
			e.pointerType !== "touch" && (e.button !== 0 || e.ctrlKey || u.value || t.value || (t.value = !0, d = e.currentTarget, window.addEventListener("click", p, {
				capture: !0,
				once: !0
			}), window.addEventListener("pointerdown", m, {
				capture: !0,
				once: !0
			})));
		}
		function p(e) {
			let t = d;
			m(), !(!t || !(e.target instanceof Node)) && e.detail !== 0 && t.contains(e.target) && e.stopPropagation();
		}
		function m() {
			d = null, window.removeEventListener("click", p, { capture: !0 }), window.removeEventListener("pointerdown", m, { capture: !0 });
		}
		return je(m), (i, d) => (U(), G(I(L_), {
			open: t.value,
			"onUpdate:open": d[0] ||= (e) => t.value = e
		}, {
			default: R(({ open: t }) => [q(I(G_), {
				"as-child": "",
				"data-slot": "trigger",
				disabled: u.value,
				onPointerdown: f
			}, {
				default: R(() => [i.$slots.trigger ? V(i.$slots, "trigger", N(X({ key: 0 }, {
					...I(n),
					open: t,
					setOpen: s,
					close: o,
					disabled: u.value
				}))) : i.$slots.default ? V(i.$slots, "default", N(X({ key: 1 }, {
					...I(n),
					open: t,
					setOpen: s,
					close: o,
					disabled: u.value
				}))) : (U(), G(I(cy), N(X({ key: 2 }, {
					...e.button,
					...I(n)
				})), {
					default: R(() => [ps(P(e.button?.label || "Options"), 1)]),
					_: 1
				}, 16))]),
				_: 2
			}, 1032, ["disabled"]), q(I(V_), { to: I(a) }, {
				default: R(() => [q(I(R_), {
					"data-slot": "content",
					"data-motion": "instant",
					class: M(I(uD).content),
					side: e.side,
					align: e.align,
					"side-offset": e.offset,
					style: fe({ width: e.matchTriggerWidth ? "var(--reka-dropdown-menu-trigger-width)" : void 0 })
				}, {
					default: R(() => [q(AD, {
						groups: l.value,
						"portal-to": e.portalTo,
						close: o,
						"slot-fns": I(r),
						primitives: c
					}, null, 8, [
						"groups",
						"portal-to",
						"slot-fns"
					])]),
					_: 1
				}, 8, [
					"class",
					"side",
					"align",
					"side-offset",
					"style"
				])]),
				_: 1
			}, 8, ["to"])]),
			_: 3
		}, 8, ["open"]));
	}
}), MD = {
	class: "flex min-w-0 items-center",
	ref: "crumbsRef"
}, ND = { class: "flex min-w-0 items-center text-ellipsis whitespace-nowrap leading-tighter" }, PD = ["title"], FD = ["href", "onClick"], ID = ["title"], LD = ["onClick"], RD = ["title"], zD = {
	key: 3,
	class: "mx-0.5 text-base text-ink-gray-4",
	"aria-hidden": "true"
}, BD = /* @__PURE__ */ B({
	__name: "Breadcrumbs",
	props: { items: {} },
	setup(e) {
		let t = ri("crumbsRef"), n = e, r = Gv(), i = /* @__PURE__ */ F(!1), a = Z(() => (n.items || []).filter(Boolean));
		yd(t, () => {
			t.value && (i.value = !1, L(() => {
				let e = t.value?.scrollWidth || 0, n = t.value?.clientWidth || 0;
				i.value = e > n;
			}));
		});
		let o = Z(() => a.value.slice(0, -2).map((e) => {
			let t = () => {
				e.onClick && e.onClick(), e.route && r.push(e.route);
			};
			return {
				...e,
				icon: null,
				label: e.label,
				onClick: t
			};
		})), s = Z(() => a.value.slice(i.value ? -2 : 0));
		function c(e) {
			return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
		}
		function l(e, t) {
			e.onClick && (c(t) || (t.preventDefault(), e.onClick(t)));
		}
		return (e, t) => {
			let n = Qi("router-link");
			return U(), W("div", MD, [i.value && a.value.length > 2 ? (U(), W(H, { key: 0 }, [q(I(jD), {
				class: "h-7",
				options: o.value
			}, {
				default: R(() => [q(I(cy), { variant: "ghost" }, {
					icon: R(() => [...t[0] ||= [K("span", { class: "lucide-ellipsis size-4 text-ink-gray-5" }, null, -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["options"]), t[1] ||= K("span", {
				class: "ml-1 mr-0.5 text-base text-ink-gray-4",
				"aria-hidden": "true"
			}, " / ", -1)], 64)) : Y("", !0), K("div", ND, [(U(!0), W(H, null, ia(s.value, (t, r) => (U(), W(H, { key: t.label }, [t.route ? (U(), G(n, {
				key: 0,
				to: t.route,
				onClick: (e) => t.onClick?.(e),
				class: M(["flex items-center rounded-4 px-0.5 py-1 text-lg-medium leading-tighter", [r == s.value.length - 1 ? "min-w-0 text-ink-gray-9" : "text-ink-gray-5 hover:text-ink-gray-7"]])
			}, {
				default: R(() => [
					V(e.$slots, "prefix", { item: t }),
					K("span", {
						class: M(r == s.value.length - 1 && "min-w-0 truncate"),
						title: r == s.value.length - 1 ? t.label : void 0
					}, P(t.label), 11, PD),
					V(e.$slots, "suffix", { item: t })
				]),
				_: 2
			}, 1032, [
				"to",
				"onClick",
				"class"
			])) : t.href ? (U(), W("a", {
				key: 1,
				href: t.href,
				onClick: (e) => l(t, e),
				class: M(["flex items-center rounded-4 px-0.5 py-1 text-lg-medium leading-tighter", [r == s.value.length - 1 ? "min-w-0 text-ink-gray-9" : "text-ink-gray-5 hover:text-ink-gray-7"]])
			}, [
				V(e.$slots, "prefix", { item: t }),
				K("span", {
					class: M(r == s.value.length - 1 && "min-w-0 truncate"),
					title: r == s.value.length - 1 ? t.label : void 0
				}, P(t.label), 11, ID),
				V(e.$slots, "suffix", { item: t })
			], 10, FD)) : (U(), W("button", {
				key: 2,
				onClick: (e) => t.onClick?.(e),
				class: M(["flex items-center rounded-4 px-0.5 py-1 text-lg-medium leading-tighter", [r == s.value.length - 1 ? "min-w-0 text-ink-gray-9" : "text-ink-gray-5 hover:text-ink-gray-7"]])
			}, [
				V(e.$slots, "prefix", { item: t }),
				K("span", {
					class: M(r == s.value.length - 1 && "min-w-0 truncate"),
					title: r == s.value.length - 1 ? t.label : void 0
				}, P(t.label), 11, RD),
				V(e.$slots, "suffix", { item: t })
			], 10, LD)), r == s.value.length - 1 ? Y("", !0) : (U(), W("span", zD, " / "))], 64))), 128))])], 512);
		};
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/fileSize.ts
function VD() {
	let e = Number(Du("maxFileSize"));
	return Number.isFinite(e) && e > 0 ? e : null;
}
function HD(e) {
	if (e >= 1048576) {
		let t = e / 1024 / 1024;
		return `${Number.isInteger(t) ? t : t.toFixed(1)} MB`;
	}
	return e >= 1024 ? `${Math.round(e / 1024)} KB` : `${e} B`;
}
function UD(e) {
	if (!e) return null;
	let t = VD();
	return !t || e.size <= t ? null : `This file is ${HD(e.size)}; the limit is ${HD(t)}.`;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/useFileUpload.ts
function WD(e = {}) {
	return e.private ?? !0;
}
var GD = class extends Error {
	kind;
	status;
	messages;
	response;
	constructor(e, t) {
		super(e), this.name = "UploadError", this.kind = t.kind, this.status = t.status, this.messages = t.messages ?? [], this.response = t.response;
	}
};
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/fileUploadHandler.ts
function KD(e) {
	if (!e?._server_messages) return [];
	try {
		return JSON.parse(e._server_messages).map((e) => {
			try {
				return JSON.parse(e).message;
			} catch {
				return e;
			}
		}).filter(Boolean);
	} catch {
		return [];
	}
}
function qD(e) {
	let t = KD(e);
	if (t.length) return t.join("\n");
	if (e?.message) return e.message;
	if (e?._error_message) return e._error_message;
	if (e?.exc_type === "MaxFileSizeReachedError") {
		let e = VD();
		return e ? `File size exceeded the maximum allowed size of ${HD(e)}.` : "File size exceeds the maximum allowed limit.";
	}
	return "Error Uploading File";
}
var JD = class {
	listeners;
	failed;
	constructor() {
		this.listeners = {}, this.failed = !1;
	}
	on(e, t) {
		this.listeners[e] = this.listeners[e] || [], this.listeners[e].push(t);
	}
	trigger(e, t) {
		(this.listeners[e] || []).forEach((e) => {
			e.call(this, t);
		});
	}
	upload(e, t) {
		return new Promise((n, r) => {
			let i = UD(e);
			if (i) {
				r(new GD(i, { kind: "file-size" }));
				return;
			}
			let a = new XMLHttpRequest();
			a.upload.addEventListener("loadstart", () => {
				this.trigger("start");
			}), a.upload.addEventListener("progress", (e) => {
				e.lengthComputable && this.trigger("progress", {
					uploaded: e.loaded,
					total: e.total
				});
			}), a.addEventListener("error", () => {
				this.trigger("error"), r(new GD("Upload failed", { kind: "network" }));
			}), a.addEventListener("abort", () => {
				this.trigger("error"), r(new GD("Upload cancelled", { kind: "abort" }));
			}), a.onreadystatechange = () => {
				if (a.readyState == XMLHttpRequest.DONE) if (a.status === 200) {
					let e = null;
					try {
						e = JSON.parse(a.responseText);
					} catch {
						e = a.responseText;
					}
					let t = e.message || e;
					this.trigger("finish"), n(t);
				} else {
					this.failed = !0;
					let e = {};
					if (a.status === 413 || a.status === 0) e = {
						message: VD() == null ? "File size exceeds the maximum allowed limit" : `File size exceeded the maximum allowed size of ${HD(VD())}.`,
						httpStatus: 413
					};
					else try {
						e = JSON.parse(a.responseText);
					} catch {}
					e && e.exc && console.error(JSON.parse(e.exc)[0]), this.trigger("error", e), r(new GD(qD(e), {
						kind: "server",
						status: a.status,
						messages: KD(e),
						response: e
					}));
				}
			};
			let o = t.upload_endpoint || "/api/method/upload_file";
			a.open("POST", o, !0), a.setRequestHeader("Accept", "application/json"), window.csrf_token && window.csrf_token !== "{{ csrf_token }}" && a.setRequestHeader("X-Frappe-CSRF-Token", window.csrf_token);
			let s = new FormData();
			e && s.append("file", e, e.name), s.append("is_private", WD(t) ? "1" : "0"), s.append("folder", t.folder || "Home"), t.file_url && s.append("file_url", t.file_url), t.doctype && s.append("doctype", t.doctype), t.docname && s.append("docname", t.docname), t.fieldname && s.append("fieldname", t.fieldname), t.method && s.append("method", t.method), t.type && s.append("type", t.type), t.optimize && (s.append("optimize", "1"), t.max_width && s.append("max_width", t.max_width.toString()), t.max_height && s.append("max_height", t.max_height.toString())), a.send(s);
		});
	}
}, YD = ["data-state"], XD = ["accept"], ZD = /* @__PURE__ */ B({
	name: "FileUploader",
	__name: "FileUploader",
	props: {
		fileTypes: {},
		private: {
			type: Boolean,
			default: !0
		},
		folder: {},
		doctype: {},
		docname: {},
		fieldname: {},
		uploadEndpoint: {},
		optimize: { type: Boolean },
		validateFile: {
			type: Function,
			default: void 0
		}
	},
	emits: ["success", "failure"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ F(null), a = /* @__PURE__ */ F(null), o = /* @__PURE__ */ F(!1), s = /* @__PURE__ */ F(0), c = /* @__PURE__ */ F(0), l = /* @__PURE__ */ F(null), u = /* @__PURE__ */ F(""), d = /* @__PURE__ */ F(null), f = /* @__PURE__ */ F(!1), p = Z(() => Array.isArray(n.fileTypes) ? n.fileTypes.join(",") : n.fileTypes), m = Z(() => {
			let e = Math.floor(s.value / c.value * 100);
			return Number.isNaN(e) ? 0 : e;
		}), h = Z(() => f.value && !l.value), g = Z(() => o.value ? "uploading" : h.value ? "success" : l.value ? "error" : "idle"), _ = Z(() => ({
			private: n.private,
			folder: n.folder,
			doctype: n.doctype,
			docname: n.docname,
			fieldname: n.fieldname,
			upload_endpoint: n.uploadEndpoint,
			optimize: n.optimize
		}));
		function v() {
			i.value?.click();
		}
		async function y(e) {
			l.value = null;
			let t = e.target.files?.[0] || null;
			if (d.value = t, !t) return;
			let n = await b(t);
			if (n) {
				l.value = n instanceof Error ? n.message : n, r("failure", n);
				return;
			}
			await x(t);
		}
		async function b(e) {
			if (!n.validateFile) return null;
			try {
				return await n.validateFile(e);
			} catch (e) {
				return e;
			}
		}
		async function x(e) {
			l.value = null, s.value = 0, c.value = 0, f.value = !1, a.value = new JD(), a.value.on("start", () => {
				o.value = !0;
			}), a.value.on("progress", (e) => {
				s.value = e.uploaded, c.value = e.total;
			}), a.value.on("error", () => {
				o.value = !1, l.value = "Error Uploading File";
			}), a.value.on("finish", () => {
				o.value = !1, f.value = !0;
			});
			try {
				let t = await a.value.upload(e, _.value);
				r("success", t);
			} catch (e) {
				o.value = !1, l.value = S(e), r("failure", e);
			}
		}
		function S(e) {
			if (e instanceof Error && e.message) return e.message;
			let t = e;
			return t?.message ? t.message : t?._server_messages ? JSON.parse(JSON.parse(t._server_messages)[0]).message : t?.exc ? JSON.parse(t.exc)[0].split("\n").slice(-2, -1)[0] : "Error Uploading File";
		}
		return (e, t) => (U(), W("div", {
			"data-slot": "root",
			"data-state": g.value
		}, [K("input", {
			ref_key: "input",
			ref: i,
			type: "file",
			accept: p.value,
			class: "hidden",
			onChange: y
		}, null, 40, XD), V(e.$slots, "default", N(J({
			file: d.value,
			uploading: o.value,
			progress: m.value,
			uploaded: s.value,
			message: u.value,
			error: l.value,
			total: c.value,
			success: h.value,
			openFileSelector: v
		})), () => [K("div", null, [q(I(cy), {
			onClick: v,
			loading: o.value
		}, {
			default: R(() => [ps(P(o.value ? `Uploading ${m.value}%` : "Upload File"), 1)]),
			_: 1
		}, 8, ["loading"]), q(I(xT), {
			message: l.value ?? void 0,
			class: "mt-1"
		}, null, 8, ["message"])])])], 8, YD));
	}
}), QD = vy;
QD.Title = _p, QD.Description = fp, QD.Close = Of;
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Toast/toast.ts
var $D = [
	"a",
	"em",
	"strong",
	"i",
	"b",
	"u"
];
function eO(e) {
	if (typeof e != "string") return e;
	let t = yT.sanitize(e, { ALLOWED_TAGS: $D });
	return () => Q("span", { innerHTML: t });
}
function tO(e) {
	return !e || e.description == null ? e : {
		...e,
		description: eO(e.description)
	};
}
function nO(e, t, n) {
	let r = eO(t);
	switch (n = tO(n), e) {
		case "success": return AT.success(r, n);
		case "error": return AT.error(r, n);
		case "warning": return AT.warning(r, n);
		case "info": return AT.info(r, n);
		default: return AT(r, n);
	}
}
function rO(e, t) {
	return AT(eO(e), tO(t));
}
var iO = Object.assign(rO, AT, {
	success: (e, t) => nO("success", e, t),
	error: (e, t) => nO("error", e, t),
	warning: (e, t) => nO("warning", e, t),
	info: (e, t) => nO("info", e, t),
	message: (e, t) => AT.message(eO(e), tO(t)),
	loading: (e, t) => AT.loading(eO(e), tO(t)),
	custom: ((e, t) => AT.custom(e, tO(t))),
	promise: ((e, t) => AT.promise(e, tO(t)))
}), aO = { class: "flex min-h-0 flex-1 flex-col" }, oO = { class: "flex items-center gap-2 px-5 py-3" }, sO = { class: "ml-auto text-sm text-ink-gray-5" }, cO = { class: "min-h-0 flex-1 overflow-y-auto px-5 pb-5" }, lO = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, uO = {
	key: 1,
	class: "flex flex-col items-center gap-3 py-20 text-center"
}, dO = { class: "text-base font-medium text-ink-gray-8" }, fO = {
	key: 2,
	class: "overflow-hidden rounded-lg border border-outline-gray-2"
}, pO = ["href", "onClick"], mO = 20, hO = {
	__name: "RecordList",
	props: { section: {
		type: Object,
		required: !0
	} },
	setup(e) {
		let t = e, n = {
			Draft: "gray",
			Scheduled: "blue",
			Queued: "blue",
			"In Progress": "orange",
			Paused: "orange",
			Completed: "green",
			"Partially Failed": "orange",
			Failed: "red",
			Cancelled: "gray"
		}, r = Gv(), i = /* @__PURE__ */ F([]), a = /* @__PURE__ */ F(null), o = /* @__PURE__ */ F(""), s = /* @__PURE__ */ F(!1), c = Z(() => ({ gridTemplateColumns: t.section.columns.map((e) => `minmax(0,${e.width})`).join(" ") }));
		function l() {
			let e = o.value.trim();
			return e ? [[
				t.section.searchField,
				"like",
				`%${e}%`
			]] : [];
		}
		async function u(e = !1) {
			s.value = !0;
			let n = o.value;
			try {
				let r = {
					doctype: t.section.doctype,
					fields: ["name", ...t.section.columns.map((e) => e.key)],
					filters: l(),
					order_by: "modified desc",
					limit_start: e ? i.value.length : 0,
					limit_page_length: mO
				}, [s, c] = await Promise.all([OE("frappe.client.get_list", r), e ? a.value : OE("frappe.client.get_count", {
					doctype: t.section.doctype,
					filters: l()
				})]);
				if (n !== o.value) return;
				i.value = e ? [...i.value, ...s] : s, a.value = c;
			} catch (e) {
				iO.error(e.messages?.[0] || __("Could not load the list"));
			} finally {
				s.value = !1;
			}
		}
		let d = null;
		z(o, () => {
			clearTimeout(d), d = setTimeout(() => u(), 300);
		}), u();
		function f(e, t) {
			let n = e[t.key];
			return n == null || n === "" ? "—" : t.type === "datetime" ? rC(n).format("D MMM YYYY, h:mm a") : n;
		}
		function p(e) {
			return {
				name: t.section.recordRoute,
				params: { docname: e }
			};
		}
		function m(e) {
			return r.resolve(p(e)).href;
		}
		function h(e) {
			r.push(p(e));
		}
		function g(e, t) {
			e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || (e.preventDefault(), h(t));
		}
		return (t, r) => {
			let l = Qi("Button");
			return U(), W(H, null, [q(du, null, {
				"left-header": R(() => [q(I(BD), { items: [{ label: t.__(e.section.label) }] }, null, 8, ["items"])]),
				"right-header": R(() => [q(l, {
					variant: "solid",
					label: t.__("Create"),
					onClick: r[0] ||= (e) => h("new")
				}, {
					prefix: R(() => [q(I(fu), { class: "size-4" })]),
					_: 1
				}, 8, ["label"])]),
				_: 1
			}), K("div", aO, [K("div", oO, [q(I(Py), {
				modelValue: o.value,
				"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
				class: "w-72",
				placeholder: t.__("Search")
			}, {
				prefix: R(() => [q(I(pu), { class: "size-4 text-ink-gray-5" })]),
				_: 1
			}, 8, ["modelValue", "placeholder"]), K("span", sO, P(a.value === null ? "" : t.__("{0} records", [a.value])), 1)]), K("div", cO, [s.value && !i.value.length ? (U(), W("div", lO, [q(I(Qv), { class: "size-5" })])) : i.value.length ? (U(), W("div", fO, [
				K("div", {
					class: "grid gap-3 border-b border-outline-gray-2 bg-surface-gray-1 px-4 py-2 text-sm text-ink-gray-6",
					style: fe(c.value)
				}, [(U(!0), W(H, null, ia(e.section.columns, (e) => (U(), W("span", {
					key: e.key,
					class: "truncate"
				}, P(t.__(e.label)), 1))), 128))], 4),
				(U(!0), W(H, null, ia(i.value, (r) => (U(), W("a", {
					key: r.name,
					href: m(r.name),
					class: "grid cursor-pointer items-center gap-3 border-b border-outline-gray-1 px-4 py-2.5 text-base text-ink-gray-8 last:border-b-0 hover:bg-surface-gray-1",
					style: fe(c.value),
					onClick: (e) => g(e, r.name)
				}, [(U(!0), W(H, null, ia(e.section.columns, (e, i) => (U(), W("span", {
					key: e.key,
					class: M(["truncate", i === 0 && "font-medium text-ink-gray-9"])
				}, [e.type === "status" && r[e.key] ? (U(), G(I(iD), {
					key: 0,
					variant: "subtle",
					theme: n[r[e.key]] || "gray",
					label: t.__(r[e.key])
				}, null, 8, ["theme", "label"])) : (U(), W(H, { key: 1 }, [ps(P(f(r, e)), 1)], 64))], 2))), 128))], 12, pO))), 128)),
				i.value.length < a.value ? (U(), W("button", {
					key: 0,
					type: "button",
					class: "w-full py-2 text-sm text-ink-gray-7 hover:bg-surface-gray-1",
					onClick: r[3] ||= (e) => u(!0)
				}, P(t.__("Show more ({0} left)", [a.value - i.value.length])), 1)) : Y("", !0)
			])) : (U(), W("div", uO, [K("span", dO, P(o.value ? t.__("Nothing matches your search") : t.__("No {0} yet", [t.__(e.section.label).toLowerCase()])), 1), o.value ? Y("", !0) : (U(), G(l, {
				key: 0,
				label: t.__("Create"),
				onClick: r[2] ||= (e) => h("new")
			}, {
				prefix: R(() => [q(I(fu), { class: "size-4" })]),
				_: 1
			}, 8, ["label"]))]))])])], 64);
		};
	}
}, gO = { class: "flex flex-col gap-4" }, _O = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, vO = {
	key: 1,
	class: "rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4"
}, yO = { class: "grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-base" }, bO = { class: "text-ink-gray-5" }, xO = { class: "truncate text-ink-gray-8" }, SO = {
	key: 0,
	class: "text-ink-gray-5"
}, CO = { class: "text-ink-gray-5" }, wO = { class: "truncate text-ink-gray-8" }, TO = {
	key: 1,
	class: "text-ink-gray-5"
}, EO = { class: "text-ink-gray-5" }, DO = { class: "font-medium text-ink-gray-9" }, OO = ["srcdoc", "title"], kO = {
	key: 0,
	class: "text-sm text-ink-gray-5"
}, AO = {
	__name: "EmailPreviewDialog",
	props: /*@__PURE__*/ Ta({
		title: {
			type: String,
			required: !0
		},
		email: {
			type: Object,
			default: null
		},
		loading: {
			type: Boolean,
			default: !1
		},
		error: {
			type: String,
			default: ""
		},
		note: {
			type: String,
			default: ""
		}
	}, {
		open: {
			type: Boolean,
			default: !1
		},
		openModifiers: {}
	}),
	emits: ["update:open"],
	setup(e) {
		let t = qa(e, "open"), n = e, r = Z(() => `<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><style>body{margin:16px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px;line-height:1.5;color:#171717}img{max-width:100%}</style></head><body>${n.email?.html || ""}</body></html>`);
		return (n, i) => (U(), G(I(QD), {
			open: t.value,
			"onUpdate:open": i[0] ||= (e) => t.value = e,
			title: e.title,
			size: "3xl"
		}, {
			default: R(() => [K("div", gO, [V(n.$slots, "header-extra"), e.loading ? (U(), W("div", _O, [q(I(Qv), { class: "size-5" })])) : e.error ? (U(), W("p", vO, P(e.error), 1)) : e.email ? (U(), W(H, { key: 2 }, [
				V(n.$slots, "before"),
				K("dl", yO, [
					K("dt", bO, P(n.__("From")), 1),
					K("dd", xO, [ps(P(e.email.from_name) + " ", 1), e.email.from_email ? (U(), W("span", SO, "<" + P(e.email.from_email) + ">", 1)) : Y("", !0)]),
					K("dt", CO, P(n.__("To")), 1),
					K("dd", wO, [e.email.to ? (U(), W(H, { key: 0 }, [ps(P(e.email.recipient_name) + " ", 1), K("span", { class: M(e.email.recipient_name && "text-ink-gray-5") }, P(e.email.recipient_name ? `<${e.email.to}>` : e.email.to), 3)], 64)) : (U(), W("span", TO, P(n.__("No recipient yet")), 1))]),
					K("dt", EO, P(n.__("Subject")), 1),
					K("dd", DO, P(e.email.subject || n.__("(No subject)")), 1)
				]),
				K("iframe", {
					srcdoc: r.value,
					sandbox: "allow-popups allow-popups-to-escape-sandbox",
					title: n.__("Email body"),
					class: "h-[55vh] w-full rounded-lg border border-outline-gray-2 bg-white"
				}, null, 8, OO),
				e.note ? (U(), W("p", kO, P(e.note), 1)) : Y("", !0)
			], 64)) : Y("", !0)])]),
			_: 3
		}, 8, ["open", "title"]));
	}
};
//#endregion
//#region src/utils/index.js
function jO(e) {
	return (window.translated_doctypes || []).includes(e);
}
function MO() {
	let e = window.timezone?.system || void 0, t = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
		timeZone: e,
		hourCycle: "h23",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit"
	}).formatToParts(/* @__PURE__ */ new Date()).map((e) => [e.type, e.value]));
	return `${t.year}-${t.month}-${t.day} ${t.hour}:${t.minute}:${t.second}`;
}
//#endregion
//#region virtual:frappe-ui-lucide/calendar-clock
var NO = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"M16 14v2.2l1.6 1\" /><path d=\"M16 2v3\" /><path d=\"M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338\" /><path d=\"M3 9h5.859\" /><path d=\"M8 2v3\" /><circle cx=\"16\" cy=\"16\" r=\"6\" />"
		});
	}
}, PO = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />"
		});
	}
}, FO = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6l4 2\" />"
		});
	}
}, IO = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />"
		});
	}
}, LO = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"M12 15V3\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><path d=\"m7 10 5 5 5-5\" />"
		});
	}
}, RO = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<circle cx=\"12\" cy=\"12\" r=\"1\" /><circle cx=\"19\" cy=\"12\" r=\"1\" /><circle cx=\"5\" cy=\"12\" r=\"1\" />"
		});
	}
}, zO = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />"
		});
	}
}, BO = /* @__PURE__ */ qt([]);
function VO(e) {
	let t = /* @__PURE__ */ qt({
		...e,
		show: !1
	});
	BO.push(t), setTimeout(() => t.show = !0, 0);
}
var HO = /* @__PURE__ */ B({
	name: "MsuiteDialogs",
	setup() {
		return () => BO.map((e, t) => Q(QD, {
			key: t,
			title: e.title,
			size: e.size,
			actions: e.actions,
			open: e.show,
			"onUpdate:open": (t) => {
				e.show = t, t || e.onClose?.();
			}
		}, { default: () => [e.message && Q("p", { class: "text-p-base text-ink-gray-7" }, e.message), e.html && Q("div", { innerHTML: e.html })] }));
	}
});
function UO() {
	return { $dialog: VO };
}
//#endregion
//#region src/components/BroadcastReport.vue
var WO = { class: "flex-1 overflow-y-auto" }, GO = { class: "flex flex-col gap-4 px-6 py-5" }, KO = { class: "flex flex-col gap-2" }, qO = { class: "flex flex-wrap items-center gap-3" }, JO = { class: "text-2xl font-semibold text-ink-gray-9" }, YO = { class: "flex flex-wrap items-center gap-x-5 gap-y-1 text-base text-ink-gray-6" }, XO = {
	key: 0,
	class: "flex items-center gap-1.5"
}, ZO = {
	key: 0,
	class: "rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4"
}, QO = { class: "rounded-xl border border-outline-gray-2" }, $O = { class: "flex items-center justify-between border-b border-outline-gray-2 px-5 py-3.5" }, ek = { class: "text-base font-semibold text-ink-gray-9" }, tk = { class: "truncate text-sm text-ink-gray-6" }, nk = { class: "text-2xl font-semibold text-ink-gray-9" }, rk = ["title"], ik = { class: "mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-gray-3" }, ak = { class: "grid grid-cols-1 items-start gap-4 xl:grid-cols-3" }, ok = { class: "rounded-xl border border-outline-gray-2 xl:col-span-2" }, sk = { class: "flex flex-wrap items-center justify-between gap-3 border-b border-outline-gray-2 px-5 py-3" }, ck = { class: "text-base font-semibold text-ink-gray-9" }, lk = { class: "font-normal text-ink-gray-5" }, uk = { class: "flex min-w-0 items-center gap-3" }, dk = { class: "flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-gray-3 text-sm font-medium text-ink-gray-8" }, fk = { class: "block truncate font-medium text-ink-gray-9 group-hover:underline" }, pk = { class: "block truncate text-sm text-ink-gray-5" }, mk = {
	key: 0,
	class: "mt-0.5 inline-flex items-center gap-1 text-sm text-ink-blue-3 group-hover:underline"
}, hk = { class: "min-w-0" }, gk = ["title"], _k = {
	key: 0,
	class: "px-5 py-6 text-base text-ink-gray-5"
}, vk = {
	key: 1,
	class: "px-5 py-3"
}, yk = { class: "rounded-xl border border-outline-gray-2" }, bk = { class: "flex items-center justify-between border-b border-outline-gray-2 px-5 py-3.5" }, xk = { class: "text-base font-semibold text-ink-gray-9" }, Sk = { class: "flex flex-col px-5 py-2" }, Ck = {
	key: 0,
	class: "pt-3 text-sm font-medium text-ink-gray-7"
}, wk = { class: "shrink-0 text-ink-gray-6" }, Tk = ["href"], Ek = {
	key: 2,
	class: "truncate text-right text-ink-gray-9"
}, Dk = { class: "px-5 pb-4 pt-1" }, Ok = {
	key: 0,
	class: "flex flex-col gap-2"
}, kk = { class: "flex justify-end gap-2" }, Ak = ["title"], jk = { class: "flex flex-col gap-2" }, Mk = { class: "text-base text-ink-gray-7" }, Nk = { class: "flex justify-end gap-2" }, Pk = { class: "flex flex-wrap gap-2" }, Fk = "msuite_campaigns.broadcast.api.v1.broadcast", Ik = 50, Lk = 5e3, Rk = {
	__name: "BroadcastReport",
	props: { broadcast: {
		type: Object,
		required: !0
	} },
	emits: ["reload"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = ["Queued", "In Progress"], a = {
			Draft: "gray",
			Scheduled: "blue",
			Queued: "blue",
			"In Progress": "orange",
			Paused: "orange",
			Completed: "green",
			"Partially Failed": "orange",
			Failed: "red",
			Cancelled: "gray",
			Sent: "blue",
			Delivered: "green",
			Read: "green",
			Bounced: "red",
			Unsubscribed: "gray",
			Retrying: "orange",
			Sending: "orange"
		}, o = "grid-cols-[minmax(0,2.5fr)_minmax(0,1.2fr)_minmax(0,1fr)]", s = [
			["recipient_name", "Name"],
			["address", "Address"],
			["channel", "Channel"],
			["status", "Status"],
			["sent_at", "Sent at"],
			["delivered_at", "Delivered at"],
			["opened_at", "Opened at"],
			["read_at", "Read at"],
			["clicked_at", "Clicked at"],
			["failure_label", "Failure reason"],
			["failure_reason", "Failure details"]
		], c = Gv(), { $dialog: l } = UO(), u = /* @__PURE__ */ F(""), d = Z(() => n.broadcast.channels || []), f = Z(() => n.broadcast.name), p = Z(() => [{
			label: __("Broadcasts"),
			route: { name: "Broadcasts" }
		}, {
			label: n.broadcast.title || f.value,
			route: {
				name: "Broadcast",
				params: { docname: f.value }
			}
		}]);
		function m(e) {
			return a[e] || "gray";
		}
		let h = /* @__PURE__ */ F({
			open: !1,
			loading: !1,
			error: "",
			email: null,
			person: null
		});
		async function g(e) {
			h.value = {
				open: !0,
				loading: !0,
				error: "",
				email: null,
				person: e
			};
			try {
				let t = await OE(`${Fk}.get_sent_email`, {
					name: f.value,
					recipient: e.name
				});
				h.value = {
					...h.value,
					email: {
						recipient_name: e.recipient_name,
						...t
					}
				};
			} catch (e) {
				h.value = {
					...h.value,
					error: e.messages?.[0] || __("Could not load the email")
				};
			} finally {
				h.value = {
					...h.value,
					loading: !1
				};
			}
		}
		let _ = Z(() => {
			let e = h.value.email;
			if (!e) return [];
			let t = (e, t) => ({
				label: e,
				at: t,
				text: t ? v(t) : "—"
			}), n = [
				t(__("Sent"), e.sent_at),
				t(__("Delivered"), e.delivered_at),
				t(__("Opened"), e.opened_at)
			];
			return ["Failed", "Bounced"].includes(e.status) ? n.push({
				label: __(e.status),
				failed: !0,
				at: !0,
				text: e.failure_label || e.failure_reason || __(e.status)
			}) : e.sent_at || n.unshift({
				label: __("Status"),
				at: !0,
				text: __(e.status)
			}), n;
		});
		function v(e) {
			return e ? rC(e).format("D MMM YYYY, h:mm a") : "";
		}
		function y(e) {
			return d.value.reduce((t, n) => t + (n[e] || 0), 0);
		}
		function b(e, t) {
			return t ? Math.round(e / t * 100) : 0;
		}
		let x = Z(() => {
			let e = n.broadcast;
			if (e.status !== "Scheduled") return v(e.launched_at || e.scheduled_time);
			let t = v(d.value.filter((e) => e.status === "Scheduled" && e.scheduled_time).map((e) => e.scheduled_time).sort()[0] || e.scheduled_time);
			return t ? __("Scheduled for {0}", [t]) : "";
		}), S = Z(() => d.value.some((e) => e.channel === "Email")), C = Z(() => S.value ? __("Opened") : __("Read")), w = Z(() => {
			let e = y("recipient_count"), t = y("sent_count"), n = y("delivered_count"), r = d.value.reduce((e, t) => e + (t.channel === "Email" ? t.opened_count || 0 : t.read_count || 0), 0), i = n || t;
			return y("clicked_count"), [
				{
					label: __("Sent"),
					value: t,
					pct: b(t, e),
					note: __("{0}% of recipients", [b(t, e)])
				},
				{
					label: __("Delivered"),
					value: n,
					pct: b(n, t),
					warn: t > 0 && n === 0,
					note: t > 0 && n === 0 ? __("No delivery receipts yet") : __("{0}% of sent", [b(n, t)])
				},
				{
					label: C.value,
					value: r,
					pct: b(r, i),
					note: n ? __("{0}% of delivered", [b(r, i)]) : __("{0}% of sent", [b(r, i)])
				}
			];
		}), T = Z(() => {
			let e = y("sent_count"), t = (t) => ({
				pct: b(t, e),
				note: __("{0}% of sent", [b(t, e)])
			});
			return [
				{
					label: __("Failed"),
					value: y("failed_count"),
					bad: !0,
					...t(y("failed_count"))
				},
				{
					label: __("Bounced"),
					value: y("bounced_count"),
					bad: !0,
					...t(y("bounced_count"))
				},
				{
					label: __("Unsubscribed"),
					value: y("unsubscribed_count"),
					bad: !0,
					...t(y("unsubscribed_count"))
				},
				{
					label: __("Retries"),
					value: y("retry_count"),
					pct: 0,
					note: __("extra attempts")
				}
			];
		}), E = Z(() => [...w.value, ...T.value]);
		function D(e, t) {
			return t ? `/desk/${e.toLowerCase().replace(/ /g, "-")}/${encodeURIComponent(t)}` : "";
		}
		function ee(e) {
			return e.channel === "Email" ? [
				{
					label: __("Send from"),
					value: e.email_account || "—"
				},
				{
					label: __("Template"),
					value: e.email_template || "—",
					href: D("Email Template", e.email_template)
				},
				{
					label: __("Subject"),
					value: e.subject_override || __("From template")
				},
				{
					label: __("Sender name"),
					value: e.from_name || __("Account default")
				}
			] : e.channel === "WhatsApp" ? [
				{
					label: __("Send from"),
					value: e.whatsapp_account || "—"
				},
				{
					label: __("Template"),
					value: e.whatsapp_template || "—",
					href: D("WhatsApp Templates", e.whatsapp_template)
				},
				...e.from_number ? [{
					label: __("From number"),
					value: e.from_number
				}] : []
			] : [{
				label: __("Send from"),
				value: e.sms_account || "—"
			}, {
				label: __("Template"),
				value: e.sms_template || "—"
			}];
		}
		function O(e) {
			let t = [];
			return e.delivery_engine && e.delivery_engine !== "Standard" && t.push(e.delivery_engine), e.use_batched_enqueue && t.push(__("in batches")), t.length ? t.join(", ") : __("Default settings");
		}
		let k = Z(() => {
			let e = n.broadcast, t = (e.template_variable_map || []).length, r = d.value.map((e) => ({
				title: __(e.channel),
				items: [...ee(e), {
					label: __("Delivery"),
					value: O(e)
				}]
			}));
			return r.push({
				title: __("Broadcast"),
				items: [e.recipient_source === "Recipient List" && e.recipient_list ? {
					label: __("Audience"),
					value: e.recipient_list,
					to: {
						name: "Recipient List",
						params: { docname: e.recipient_list }
					}
				} : {
					label: __("Audience"),
					value: __("Added by hand")
				}, {
					label: __("Variables"),
					value: t ? __("{0} from {1}", [t, __(e.reference_doctype || "records")]) : __("Not used")
				}]
			}), r;
		}), A = /* @__PURE__ */ F([]), te = /* @__PURE__ */ F(0), ne = /* @__PURE__ */ F("");
		async function re(e = !1) {
			e && (u.value = "more");
			let t = ne.value;
			try {
				let n = await OE(`${Fk}.get_broadcast_recipients`, {
					name: f.value,
					search: t,
					start: e ? A.value.length : 0,
					length: Ik
				});
				if (t !== ne.value) return;
				A.value = e ? [...A.value, ...n?.rows || []] : n?.rows || [], te.value = n?.total || 0;
			} catch (e) {
				iO.error(e.messages?.[0] || __("Could not load the recipients"));
			} finally {
				e && (u.value = "");
			}
		}
		let ie = null;
		z(() => [n.broadcast.status, n.broadcast.modified], () => re()), z(ne, () => {
			clearTimeout(ie), ie = setTimeout(() => re(), 300);
		}), re();
		let j = Z(() => d.value.some((e) => i.includes(e.status))), ae = null;
		z(j, (e) => {
			clearInterval(ae), e && (ae = setInterval(() => {
				r("reload"), ne.value || re();
			}, Lk));
		}, { immediate: !0 }), Wi(() => {
			clearInterval(ae), clearTimeout(ie);
		});
		async function oe() {
			u.value = "duplicate";
			try {
				let e = await OE(`${Fk}.clone_broadcast`, { name: f.value });
				iO.success(__("Copied to a new draft")), c.push({
					name: "Broadcast",
					params: { docname: e.name }
				});
			} catch (e) {
				iO.error(e.messages?.[0] || __("Could not duplicate the broadcast"));
			} finally {
				u.value = "";
			}
		}
		function se(e) {
			let t = e == null ? "" : String(e);
			return /[",\n]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
		}
		async function ce() {
			u.value = "export";
			try {
				let e = await OE(`${Fk}.get_broadcast_recipients`, {
					name: f.value,
					export: 1
				}), t = [s.map(([, e]) => se(__(e))).join(","), ...(e?.rows || []).map((e) => s.map(([t]) => se(e[t])).join(","))], r = new Blob([t.join("\n")], { type: "text/csv;charset=utf-8" }), i = document.createElement("a");
				i.href = URL.createObjectURL(r), i.download = `${n.broadcast.title || f.value} - report.csv`, i.click(), URL.revokeObjectURL(i.href), e?.truncated && iO.warning(__("The report holds the first rows only; the list is too long for one file."));
			} catch (e) {
				iO.error(e.messages?.[0] || __("Could not export the report"));
			} finally {
				u.value = "";
			}
		}
		async function le(e, t) {
			u.value = "menu";
			try {
				await OE(`${Fk}.${e}`, { name: f.value }), iO.success(t), r("reload");
			} catch (e) {
				iO.error(e.messages?.[0] || __("That did not work"));
			} finally {
				u.value = "";
			}
		}
		let ue = Z(() => n.broadcast.status === "Scheduled"), de = /* @__PURE__ */ F({
			open: !1,
			time: "",
			min: "",
			error: ""
		});
		function pe() {
			let e = me();
			de.value = {
				open: !0,
				time: e,
				min: MO(),
				error: ""
			};
		}
		function me() {
			return d.value.filter((e) => e.status === "Scheduled" && e.scheduled_time).map((e) => e.scheduled_time).sort()[0] || n.broadcast.scheduled_time || "";
		}
		async function he() {
			let e = de.value.time;
			if (!e || e <= MO()) {
				de.value.error = __("Pick a time in the future");
				return;
			}
			u.value = "reschedule";
			try {
				await OE(`${Fk}.reschedule_broadcast`, {
					name: f.value,
					scheduled_time: e
				}), de.value.open = !1, iO.success(__("Broadcast rescheduled")), r("reload");
			} catch (e) {
				de.value.error = e.messages?.[0] || __("Could not reschedule the broadcast");
			} finally {
				u.value = "";
			}
		}
		function ge() {
			l({
				title: ue.value ? __("Cancel the scheduled send?") : __("Cancel this broadcast?"),
				message: ue.value ? __("Nothing will go out. This cannot be undone; you can duplicate the broadcast to send it later.") : __("Messages not sent yet will not go out. This cannot be undone."),
				size: "sm",
				actions: [{
					label: __("Keep it"),
					onClick: ({ close: e }) => e()
				}, {
					label: __("Cancel broadcast"),
					variant: "solid",
					theme: "red",
					onClick: ({ close: e }) => {
						e(), le("cancel_broadcast", __("Broadcast cancelled"));
					}
				}]
			});
		}
		let N = Z(() => {
			let e = d.value.map((e) => e.status), t = [];
			return e.some((e) => i.includes(e)) && t.push({
				label: __("Pause"),
				icon: "pause",
				onClick: () => le("pause_broadcast", __("Broadcast paused"))
			}), e.includes("Paused") && t.push({
				label: __("Resume"),
				icon: "play",
				onClick: () => le("resume_broadcast", __("Broadcast resumed"))
			}), y("failed_count") > 0 && t.push({
				label: __("Retry failed"),
				icon: "rotate-cw",
				onClick: () => le("retry_failed_broadcast", __("Retrying the failed messages"))
			}), !ue.value && e.some((e) => [
				"Scheduled",
				"Queued",
				"In Progress",
				"Paused"
			].includes(e)) && t.push({
				label: __("Cancel broadcast"),
				icon: "x",
				onClick: ge
			}), t.push({
				label: __("Open in Desk"),
				icon: "external-link",
				onClick: () => window.open(D("Broadcast", f.value), "_blank")
			}), t;
		}), _e = /* @__PURE__ */ F(!1), ve = /* @__PURE__ */ F("");
		function ye() {
			ve.value = n.broadcast.description || "", _e.value = !0;
		}
		async function be() {
			u.value = "note";
			try {
				await OE("frappe.client.set_value", {
					doctype: "Broadcast",
					name: f.value,
					fieldname: "description",
					value: ve.value.trim()
				}), _e.value = !1, r("reload");
			} catch (e) {
				iO.error(e.messages?.[0] || __("Could not save the note"));
			} finally {
				u.value = "";
			}
		}
		function xe(e) {
			return (e.recipient_name || e.address || "?").trim().charAt(0).toUpperCase();
		}
		return (t, n) => {
			let r = Qi("Button"), i = Qi("router-link");
			return U(), W(H, null, [
				q(du, null, {
					"left-header": R(() => [q(I(BD), { items: p.value }, null, 8, ["items"])]),
					"right-header": R(() => [
						ue.value ? (U(), W(H, { key: 0 }, [q(r, {
							label: t.__("Reschedule"),
							disabled: !!u.value,
							onClick: pe
						}, {
							prefix: R(() => [q(I(NO), { class: "size-4" })]),
							_: 1
						}, 8, ["label", "disabled"]), q(r, {
							label: t.__("Cancel schedule"),
							theme: "red",
							disabled: !!u.value,
							onClick: ge
						}, {
							prefix: R(() => [q(I(PO), { class: "size-4" })]),
							_: 1
						}, 8, ["label", "disabled"])], 64)) : Y("", !0),
						q(r, {
							label: t.__("Duplicate"),
							loading: u.value === "duplicate",
							onClick: oe
						}, {
							prefix: R(() => [q(I(IO), { class: "size-4" })]),
							_: 1
						}, 8, ["label", "loading"]),
						q(r, {
							label: t.__("Export report"),
							loading: u.value === "export",
							onClick: ce
						}, {
							prefix: R(() => [q(I(LO), { class: "size-4" })]),
							_: 1
						}, 8, ["label", "loading"]),
						N.value.length ? (U(), G(I(jD), {
							key: 1,
							options: N.value,
							placement: "right"
						}, {
							default: R(() => [q(r, { loading: u.value === "menu" }, {
								default: R(() => [q(I(RO), { class: "size-4" })]),
								_: 1
							}, 8, ["loading"])]),
							_: 1
						}, 8, ["options"])) : Y("", !0)
					]),
					_: 1
				}),
				K("div", WO, [K("div", GO, [
					K("div", KO, [K("div", qO, [K("h1", JO, P(e.broadcast.title), 1), q(I(iD), {
						variant: "subtle",
						size: "lg",
						theme: m(e.broadcast.status),
						label: t.__(e.broadcast.status)
					}, null, 8, ["theme", "label"])]), K("div", YO, [x.value ? (U(), W("span", XO, [q(I(FO), { class: "size-4" }), ps(" " + P(x.value), 1)])) : Y("", !0)])]),
					e.broadcast.launch_error ? (U(), W("div", ZO, P(e.broadcast.launch_error), 1)) : Y("", !0),
					K("div", QO, [K("div", $O, [K("span", ek, P(t.__("Performance")), 1)]), K("div", { class: M(["grid", "grid-cols-7"]) }, [(U(!0), W(H, null, ia(E.value, (e, t) => (U(), W("div", {
						key: e.label,
						class: M(["flex min-w-0 flex-col gap-1 border-outline-gray-2 px-4 py-3.5", t > 0 && "border-l"])
					}, [
						K("span", tk, P(e.label), 1),
						K("span", nk, P(e.value), 1),
						K("span", {
							class: M(["truncate text-sm", e.warn ? "text-ink-amber-3" : "text-ink-gray-6"]),
							title: e.note
						}, P(e.note), 11, rk),
						K("div", ik, [K("div", {
							class: M(["h-full rounded-full", e.bad ? "bg-surface-red-5" : "bg-surface-blue-3"]),
							style: fe({ width: `${e.pct}%` })
						}, null, 6)])
					], 2))), 128))], 2)]),
					K("div", ak, [K("div", ok, [
						K("div", sk, [K("span", ck, [ps(P(t.__("Recipients")) + " ", 1), K("span", lk, "· " + P(te.value), 1)]), q(I(Py), {
							modelValue: ne.value,
							"onUpdate:modelValue": n[0] ||= (e) => ne.value = e,
							class: "w-full sm:w-60",
							placeholder: t.__("Search recipients")
						}, {
							prefix: R(() => [q(I(pu), { class: "size-4 text-ink-gray-5" })]),
							_: 1
						}, 8, ["modelValue", "placeholder"])]),
						K("div", { class: M(["grid gap-3 border-b border-outline-gray-2 px-5 py-2 text-sm text-ink-gray-6", I(o)]) }, [
							K("span", null, P(t.__("Contact")), 1),
							K("span", null, P(t.__("Status")), 1),
							K("span", null, P(C.value), 1),
							Y("", !0)
						], 2),
						(U(!0), W(H, null, ia(A.value, (e) => (U(), W("div", {
							key: e.name,
							class: M([I(o), "grid items-center gap-3 border-b border-outline-gray-1 px-5 py-2.5 text-base last:border-b-0"])
						}, [
							K("span", uk, [K("span", dk, P(xe(e)), 1), (U(), G(ea(e.channel === "Email" ? "button" : "span"), {
								class: M(["min-w-0 text-left", e.channel === "Email" && "group rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-outline-gray-4"]),
								type: e.channel === "Email" ? "button" : void 0,
								title: e.channel === "Email" ? t.__("View the email sent to {0}", [e.address]) : void 0,
								onClick: (t) => e.channel === "Email" && g(e)
							}, {
								default: R(() => [
									K("span", fk, P(e.recipient_name || e.address), 1),
									K("span", pk, [ps(P(e.address), 1), d.value.length > 1 ? (U(), W(H, { key: 0 }, [ps(" · " + P(t.__(e.channel)), 1)], 64)) : Y("", !0)]),
									e.channel === "Email" ? (U(), W("span", mk, [q(I(zO), { class: "size-3.5" }), ps(" " + P(t.__("View email and delivery")), 1)])) : Y("", !0)
								]),
								_: 2
							}, 1032, [
								"class",
								"type",
								"title",
								"onClick"
							]))]),
							K("span", hk, [q(I(iD), {
								variant: "subtle",
								theme: m(e.status),
								label: t.__(e.status)
							}, null, 8, ["theme", "label"]), e.failure_label || e.failure_reason ? (U(), W("span", {
								key: 0,
								class: M(["mt-0.5 block line-clamp-2 text-sm", ["Failed", "Bounced"].includes(e.status) ? "text-ink-red-4" : "text-ink-gray-5"]),
								title: e.failure_reason || void 0
							}, P(e.failure_label || e.failure_reason), 11, gk)) : Y("", !0)]),
							K("span", { class: M(e.opened_at || e.read_at ? "text-ink-gray-9" : "text-ink-gray-5") }, P(e.opened_at || e.read_at ? t.__("Yes") : "—"), 3),
							Y("", !0)
						], 2))), 128)),
						A.value.length ? Y("", !0) : (U(), W("p", _k, P(ne.value ? t.__("No one matches your search.") : t.__("No recipients yet.")), 1)),
						A.value.length < te.value ? (U(), W("div", vk, [q(r, {
							label: t.__("Show more"),
							loading: u.value === "more",
							onClick: n[1] ||= (e) => re(!0)
						}, null, 8, ["label", "loading"])])) : Y("", !0)
					]), K("div", yk, [
						K("div", bk, [K("span", xk, P(t.__("Setup")), 1)]),
						K("div", Sk, [(U(!0), W(H, null, ia(k.value, (e) => (U(), W(H, { key: e.title }, [k.value.length > 1 && e.title ? (U(), W("div", Ck, P(e.title), 1)) : Y("", !0), (U(!0), W(H, null, ia(e.items, (e) => (U(), W("div", {
							key: e.label,
							class: "flex items-center justify-between gap-4 border-b border-outline-gray-1 py-2.5 text-base last:border-b-0"
						}, [K("span", wk, P(e.label), 1), e.to ? (U(), G(i, {
							key: 0,
							to: e.to,
							class: "truncate text-right text-ink-gray-9 underline underline-offset-2"
						}, {
							default: R(() => [ps(P(e.value), 1)]),
							_: 2
						}, 1032, ["to"])) : e.href ? (U(), W("a", {
							key: 1,
							href: e.href,
							target: "_blank",
							class: "truncate text-right text-ink-gray-9 underline underline-offset-2"
						}, P(e.value), 9, Tk)) : (U(), W("span", Ek, P(e.value), 1))]))), 128))], 64))), 128))]),
						K("div", Dk, [_e.value ? (U(), W("div", Ok, [q(I(hw), {
							modelValue: ve.value,
							"onUpdate:modelValue": n[2] ||= (e) => ve.value = e,
							type: "textarea",
							rows: 3,
							placeholder: t.__("Add a note")
						}, null, 8, ["modelValue", "placeholder"]), K("div", kk, [q(r, {
							label: t.__("Cancel"),
							onClick: n[3] ||= (e) => _e.value = !1
						}, null, 8, ["label"]), q(r, {
							variant: "solid",
							label: t.__("Save"),
							loading: u.value === "note",
							onClick: be
						}, null, 8, ["label", "loading"])])])) : e.broadcast.description ? (U(), W("button", {
							key: 1,
							class: "w-full whitespace-pre-wrap rounded-lg bg-surface-gray-2 px-3 py-2 text-left text-base text-ink-gray-8",
							title: t.__("Edit note"),
							onClick: ye
						}, P(e.broadcast.description), 9, Ak)) : (U(), W("button", {
							key: 2,
							class: "w-full rounded-lg border border-dashed border-outline-gray-3 py-2 text-base text-ink-gray-6 hover:bg-surface-gray-2",
							onClick: ye
						}, " + " + P(t.__("Add a note")), 1))])
					])])
				])]),
				q(I(QD), {
					open: de.value.open,
					"onUpdate:open": n[6] ||= (e) => de.value.open = e,
					title: t.__("Reschedule"),
					size: "sm"
				}, {
					default: R(() => [K("div", jk, [K("span", Mk, P(t.__("Send it at")), 1), q(I(mw), {
						modelValue: de.value.time,
						"onUpdate:modelValue": n[4] ||= (e) => de.value.time = e,
						placeholder: t.__("Pick date and time"),
						min: de.value.min,
						error: de.value.error || void 0
					}, null, 8, [
						"modelValue",
						"placeholder",
						"min",
						"error"
					])])]),
					actions: R(() => [K("div", Nk, [q(r, {
						label: t.__("Keep current time"),
						onClick: n[5] ||= (e) => de.value.open = !1
					}, null, 8, ["label"]), q(r, {
						variant: "solid",
						label: t.__("Reschedule"),
						loading: u.value === "reschedule",
						onClick: he
					}, null, 8, ["label", "loading"])])]),
					_: 1
				}, 8, ["open", "title"]),
				q(AO, {
					open: h.value.open,
					"onUpdate:open": n[7] ||= (e) => h.value.open = e,
					title: t.__("Email sent to {0}", [h.value.person?.recipient_name || h.value.person?.address || ""]),
					email: h.value.email,
					loading: h.value.loading,
					error: h.value.error,
					note: h.value.email?.rebuilt ? t.__("Rebuilt from the template: no copy was kept when it was sent, and the template may have changed since.") : ""
				}, {
					before: R(() => [K("ol", Pk, [(U(!0), W(H, null, ia(_.value, (e) => (U(), W("li", {
						key: e.label,
						class: M(["min-w-[9rem] flex-1 rounded-lg border px-3 py-2", e.failed ? "border-outline-red-2 bg-surface-red-1" : e.at ? "border-outline-gray-2" : "border-dashed border-outline-gray-2"])
					}, [K("span", { class: M(["block text-sm", e.failed ? "text-ink-red-4" : "text-ink-gray-5"]) }, P(e.label), 3), K("span", { class: M(["block text-base", e.failed ? "text-ink-red-4" : e.at ? "text-ink-gray-9" : "text-ink-gray-4"]) }, P(e.text), 3)], 2))), 128))])]),
					_: 1
				}, 8, [
					"open",
					"title",
					"email",
					"loading",
					"error",
					"note"
				])
			], 64);
		};
	}
}, zk = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"m15 18-6-6 6-6\" />"
		});
	}
}, Bk = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />"
		});
	}
};
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-controllable.js
function Vk(e, t, n) {
	let r = /* @__PURE__ */ F(n?.value), i = Z(() => e.value !== void 0);
	return [Z(() => i.value ? e.value : r.value), function(e) {
		return i.value || (r.value = e), t?.(e);
	}];
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/micro-task.js
function Hk(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : Promise.resolve().then(e).catch((e) => setTimeout(() => {
		throw e;
	}));
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/disposables.js
function Uk() {
	let e = [], t = {
		addEventListener(e, n, r, i) {
			return e.addEventListener(n, r, i), t.add(() => e.removeEventListener(n, r, i));
		},
		requestAnimationFrame(...e) {
			let n = requestAnimationFrame(...e);
			t.add(() => cancelAnimationFrame(n));
		},
		nextFrame(...e) {
			t.requestAnimationFrame(() => {
				t.requestAnimationFrame(...e);
			});
		},
		setTimeout(...e) {
			let n = setTimeout(...e);
			t.add(() => clearTimeout(n));
		},
		microTask(...e) {
			let n = { current: !0 };
			return Hk(() => {
				n.current && e[0]();
			}), t.add(() => {
				n.current = !1;
			});
		},
		style(e, t, n) {
			let r = e.style.getPropertyValue(t);
			return Object.assign(e.style, { [t]: n }), this.add(() => {
				Object.assign(e.style, { [t]: r });
			});
		},
		group(e) {
			let t = Uk();
			return e(t), this.add(() => t.dispose());
		},
		add(t) {
			return e.push(t), () => {
				let n = e.indexOf(t);
				if (n >= 0) for (let t of e.splice(n, 1)) t();
			};
		},
		dispose() {
			for (let t of e.splice(0)) t();
		}
	};
	return t;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-disposables.js
function Wk() {
	let e = Uk();
	return Gi(() => e.dispose()), e;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-frame-debounce.js
function Gk() {
	let e = Wk();
	return (t) => {
		e.dispose(), e.nextFrame(t);
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-id.js
var Kk = Symbol("headlessui.useid"), qk = 0, Jk = ti ?? function() {
	return gr(Kk, () => `${++qk}`)();
};
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/dom.js
function Yk(e) {
	if (e == null || e.value == null) return null;
	let t = e.value.$el ?? e.value;
	return t instanceof Node ? t : null;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/match.js
function Xk(e, t, ...n) {
	if (e in t) {
		let r = t[e];
		return typeof r == "function" ? r(...n) : r;
	}
	let r = /* @__PURE__ */ Error(`Tried to handle "${e}" but there is no handler defined. Only defined handlers are: ${Object.keys(t).map((e) => `"${e}"`).join(", ")}.`);
	throw Error.captureStackTrace && Error.captureStackTrace(r, Xk), r;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/env.js
var Zk = Object.defineProperty, Qk = (e, t, n) => t in e ? Zk(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, $k = (e, t, n) => (Qk(e, typeof t == "symbol" ? t : t + "", n), n), eA = new class {
	constructor() {
		$k(this, "current", this.detect()), $k(this, "currentId", 0);
	}
	set(e) {
		this.current !== e && (this.currentId = 0, this.current = e);
	}
	reset() {
		this.set(this.detect());
	}
	nextId() {
		return ++this.currentId;
	}
	get isServer() {
		return this.current === "server";
	}
	get isClient() {
		return this.current === "client";
	}
	detect() {
		return typeof window > "u" || typeof document > "u" ? "server" : "client";
	}
}();
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/owner.js
function tA(e) {
	if (eA.isServer) return null;
	if (e instanceof Node) return e.ownerDocument;
	if (e != null && e.hasOwnProperty("value")) {
		let t = Yk(e);
		if (t) return t.ownerDocument;
	}
	return document;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/focus-management.js
var nA = [
	"[contentEditable=true]",
	"[tabindex]",
	"a[href]",
	"area[href]",
	"button:not([disabled])",
	"iframe",
	"input:not([disabled])",
	"select:not([disabled])",
	"textarea:not([disabled])"
].map((e) => `${e}:not([tabindex='-1'])`).join(","), rA = ((e) => (e[e.First = 1] = "First", e[e.Previous = 2] = "Previous", e[e.Next = 4] = "Next", e[e.Last = 8] = "Last", e[e.WrapAround = 16] = "WrapAround", e[e.NoScroll = 32] = "NoScroll", e))(rA || {}), iA = ((e) => (e[e.Error = 0] = "Error", e[e.Overflow = 1] = "Overflow", e[e.Success = 2] = "Success", e[e.Underflow = 3] = "Underflow", e))(iA || {}), aA = ((e) => (e[e.Previous = -1] = "Previous", e[e.Next = 1] = "Next", e))(aA || {}), oA = ((e) => (e[e.Strict = 0] = "Strict", e[e.Loose = 1] = "Loose", e))(oA || {});
function sA(e, t = 0) {
	return e !== tA(e)?.body && Xk(t, {
		0() {
			return e.matches(nA);
		},
		1() {
			let t = e;
			for (; t !== null;) {
				if (t.matches(nA)) return !0;
				t = t.parentElement;
			}
			return !1;
		}
	});
}
var cA = ((e) => (e[e.Keyboard = 0] = "Keyboard", e[e.Mouse = 1] = "Mouse", e))(cA || {});
typeof window < "u" && typeof document < "u" && (document.addEventListener("keydown", (e) => {
	e.metaKey || e.altKey || e.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0), document.addEventListener("click", (e) => {
	e.detail === 1 ? delete document.documentElement.dataset.headlessuiFocusVisible : e.detail === 0 && (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0)), ["textarea", "input"].join(",");
function lA(e, t = (e) => e) {
	return e.slice().sort((e, n) => {
		let r = t(e), i = t(n);
		if (r === null || i === null) return 0;
		let a = r.compareDocumentPosition(i);
		return a & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : a & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/platform.js
function uA() {
	return /iPhone/gi.test(window.navigator.platform) || /Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0;
}
function dA() {
	return /Android/gi.test(window.navigator.userAgent);
}
function fA() {
	return uA() || dA();
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-document-event.js
function pA(e, t, n) {
	eA.isServer || br((r) => {
		document.addEventListener(e, t, n), r(() => document.removeEventListener(e, t, n));
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-window-event.js
function mA(e, t, n) {
	eA.isServer || br((r) => {
		window.addEventListener(e, t, n), r(() => window.removeEventListener(e, t, n));
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-outside-click.js
function hA(e, t, n = Z(() => !0)) {
	function r(r, i) {
		if (!n.value || r.defaultPrevented) return;
		let a = i(r);
		if (a === null || !a.getRootNode().contains(a)) return;
		let o = function e(t) {
			return typeof t == "function" ? e(t()) : Array.isArray(t) || t instanceof Set ? t : [t];
		}(e);
		for (let e of o) {
			if (e === null) continue;
			let t = e instanceof HTMLElement ? e : Yk(e);
			if (t != null && t.contains(a) || r.composed && r.composedPath().includes(t)) return;
		}
		return !sA(a, oA.Loose) && a.tabIndex !== -1 && r.preventDefault(), t(r, a);
	}
	let i = /* @__PURE__ */ F(null);
	pA("pointerdown", (e) => {
		n.value && (i.value = e.composedPath?.call(e)?.[0] || e.target);
	}, !0), pA("mousedown", (e) => {
		n.value && (i.value = e.composedPath?.call(e)?.[0] || e.target);
	}, !0), pA("click", (e) => {
		fA() || (i.value &&= (r(e, () => i.value), null));
	}, !0), pA("touchend", (e) => r(e, () => e.target instanceof HTMLElement ? e.target : null), !0), mA("blur", (e) => r(e, () => window.document.activeElement instanceof HTMLIFrameElement ? window.document.activeElement : null), !0);
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-tracked-pointer.js
function gA(e) {
	return [e.screenX, e.screenY];
}
function _A() {
	let e = /* @__PURE__ */ F([-1, -1]);
	return {
		wasMoved(t) {
			let n = gA(t);
			return e.value[0] === n[0] && e.value[1] === n[1] ? !1 : (e.value = n, !0);
		},
		update(t) {
			e.value = gA(t);
		}
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-tree-walker.js
function vA({ container: e, accept: t, walk: n, enabled: r }) {
	br(() => {
		let i = e.value;
		if (!i || r !== void 0 && !r.value) return;
		let a = tA(e);
		if (!a) return;
		let o = Object.assign((e) => t(e), { acceptNode: t }), s = a.createTreeWalker(i, NodeFilter.SHOW_ELEMENT, o, !1);
		for (; s.nextNode();) n(s.currentNode);
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/render.js
var yA = ((e) => (e[e.None = 0] = "None", e[e.RenderStrategy = 1] = "RenderStrategy", e[e.Static = 2] = "Static", e))(yA || {}), bA = ((e) => (e[e.Unmount = 0] = "Unmount", e[e.Hidden = 1] = "Hidden", e))(bA || {});
function xA({ visible: e = !0, features: t = 0, ourProps: n, theirProps: r, ...i }) {
	var a;
	let o = wA(r, n), s = Object.assign(i, { props: o });
	return e || t & 2 && o.static ? SA(s) : t & 1 ? Xk((a = o.unmount) == null || a ? 0 : 1, {
		0() {
			return null;
		},
		1() {
			return SA({
				...i,
				props: {
					...o,
					hidden: !0,
					style: { display: "none" }
				}
			});
		}
	}) : SA(s);
}
function SA({ props: e, attrs: t, slots: n, slot: r, name: i }) {
	let { as: a, ...o } = EA(e, ["unmount", "static"]), s = n.default?.call(n, r), c = {};
	if (r) {
		let e = !1, t = [];
		for (let [n, i] of Object.entries(r)) typeof i == "boolean" && (e = !0), i === !0 && t.push(n);
		e && (c["data-headlessui-state"] = t.join(" "));
	}
	if (a === "template") {
		if (s = CA(s ?? []), Object.keys(o).length > 0 || Object.keys(t).length > 0) {
			let [e, ...n] = s ?? [];
			if (!DA(e) || n.length > 0) throw Error([
				"Passing props on \"template\"!",
				"",
				`The current component <${i} /> is rendering a "template".`,
				"However we need to passthrough the following props:",
				Object.keys(o).concat(Object.keys(t)).map((e) => e.trim()).filter((e, t, n) => n.indexOf(e) === t).sort((e, t) => e.localeCompare(t)).map((e) => `  - ${e}`).join("\n"),
				"",
				"You can apply a few solutions:",
				["Add an `as=\"...\"` prop, to ensure that we render an actual element instead of a \"template\".", "Render a single element as the child so that we can forward the props onto that element."].map((e) => `  - ${e}`).join("\n")
			].join("\n"));
			let r = wA(e.props ?? {}, o, c), a = fs(e, r, !0);
			for (let e in r) e.startsWith("on") && (a.props ||= {}, a.props[e] = r[e]);
			return a;
		}
		return Array.isArray(s) && s.length === 1 ? s[0] : s;
	}
	return Q(a, Object.assign({}, o, c), { default: () => s });
}
function CA(e) {
	return e.flatMap((e) => e.type === H ? CA(e.children) : [e]);
}
function wA(...e) {
	if (e.length === 0) return {};
	if (e.length === 1) return e[0];
	let t = {}, n = {};
	for (let r of e) for (let e in r) e.startsWith("on") && typeof r[e] == "function" ? (n[e] ?? (n[e] = []), n[e].push(r[e])) : t[e] = r[e];
	if (t.disabled || t["aria-disabled"]) return Object.assign(t, Object.fromEntries(Object.keys(n).map((e) => [e, void 0])));
	for (let e in n) Object.assign(t, { [e](t, ...r) {
		let i = n[e];
		for (let e of i) {
			if (t instanceof Event && t.defaultPrevented) return;
			e(t, ...r);
		}
	} });
	return t;
}
function TA(e) {
	let t = Object.assign({}, e);
	for (let e in t) t[e] === void 0 && delete t[e];
	return t;
}
function EA(e, t = []) {
	let n = Object.assign({}, e);
	for (let e of t) e in n && delete n[e];
	return n;
}
function DA(e) {
	return e == null ? !1 : typeof e.type == "string" || typeof e.type == "object" || typeof e.type == "function";
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/internal/hidden.js
var OA = ((e) => (e[e.None = 1] = "None", e[e.Focusable = 2] = "Focusable", e[e.Hidden = 4] = "Hidden", e))(OA || {}), kA = /* @__PURE__ */ B({
	name: "Hidden",
	props: {
		as: {
			type: [Object, String],
			default: "div"
		},
		features: {
			type: Number,
			default: 1
		}
	},
	setup(e, { slots: t, attrs: n }) {
		return () => {
			let { features: r, ...i } = e;
			return xA({
				ourProps: {
					"aria-hidden": (r & 2) == 2 ? !0 : i["aria-hidden"] ?? void 0,
					hidden: (r & 4) == 4 || void 0,
					style: {
						position: "fixed",
						top: 1,
						left: 1,
						width: 1,
						height: 0,
						padding: 0,
						margin: -1,
						overflow: "hidden",
						clip: "rect(0, 0, 0, 0)",
						whiteSpace: "nowrap",
						borderWidth: "0",
						...(r & 4) == 4 && (r & 2) != 2 && { display: "none" }
					}
				},
				theirProps: i,
				slot: {},
				attrs: n,
				slots: t,
				name: "Hidden"
			});
		};
	}
}), AA = Symbol("Context"), jA = ((e) => (e[e.Open = 1] = "Open", e[e.Closed = 2] = "Closed", e[e.Closing = 4] = "Closing", e[e.Opening = 8] = "Opening", e))(jA || {});
function MA() {
	return gr(AA, null);
}
function NA(e) {
	hr(AA, e);
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/keyboard.js
var PA = ((e) => (e.Space = " ", e.Enter = "Enter", e.Escape = "Escape", e.Backspace = "Backspace", e.Delete = "Delete", e.ArrowLeft = "ArrowLeft", e.ArrowUp = "ArrowUp", e.ArrowRight = "ArrowRight", e.ArrowDown = "ArrowDown", e.Home = "Home", e.End = "End", e.PageUp = "PageUp", e.PageDown = "PageDown", e.Tab = "Tab", e))(PA || {}), FA = ((e) => (e[e.Left = 0] = "Left", e[e.Right = 2] = "Right", e))(FA || {});
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/document-ready.js
function IA(e) {
	function t() {
		document.readyState !== "loading" && (e(), document.removeEventListener("DOMContentLoaded", t));
	}
	typeof window < "u" && typeof document < "u" && (document.addEventListener("DOMContentLoaded", t), t());
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/active-element-history.js
var LA = [];
IA(() => {
	function e(e) {
		e.target instanceof HTMLElement && e.target !== document.body && LA[0] !== e.target && (LA.unshift(e.target), LA = LA.filter((e) => e != null && e.isConnected), LA.splice(10));
	}
	window.addEventListener("click", e, { capture: !0 }), window.addEventListener("mousedown", e, { capture: !0 }), window.addEventListener("focus", e, { capture: !0 }), document.body.addEventListener("click", e, { capture: !0 }), document.body.addEventListener("mousedown", e, { capture: !0 }), document.body.addEventListener("focus", e, { capture: !0 });
});
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/calculate-active-index.js
function RA(e) {
	throw Error("Unexpected object: " + e);
}
var zA = ((e) => (e[e.First = 0] = "First", e[e.Previous = 1] = "Previous", e[e.Next = 2] = "Next", e[e.Last = 3] = "Last", e[e.Specific = 4] = "Specific", e[e.Nothing = 5] = "Nothing", e))(zA || {});
function BA(e, t) {
	let n = t.resolveItems();
	if (n.length <= 0) return null;
	let r = t.resolveActiveIndex(), i = r ?? -1;
	switch (e.focus) {
		case 0:
			for (let e = 0; e < n.length; ++e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 1:
			i === -1 && (i = n.length);
			for (let e = i - 1; e >= 0; --e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 2:
			for (let e = i + 1; e < n.length; ++e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 3:
			for (let e = n.length - 1; e >= 0; --e) if (!t.resolveDisabled(n[e], e, n)) return e;
			return r;
		case 4:
			for (let r = 0; r < n.length; ++r) if (t.resolveId(n[r], r, n) === e.id) return r;
			return r;
		case 5: return null;
		default: RA(e);
	}
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/form.js
function VA(e = {}, t = null, n = []) {
	for (let [r, i] of Object.entries(e)) UA(n, HA(t, r), i);
	return n;
}
function HA(e, t) {
	return e ? e + "[" + t + "]" : t;
}
function UA(e, t, n) {
	if (Array.isArray(n)) for (let [r, i] of n.entries()) UA(e, HA(t, r.toString()), i);
	else n instanceof Date ? e.push([t, n.toISOString()]) : typeof n == "boolean" ? e.push([t, n ? "1" : "0"]) : typeof n == "string" ? e.push([t, n]) : typeof n == "number" ? e.push([t, `${n}`]) : n == null ? e.push([t, ""]) : VA(n, t, e);
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/components/combobox/combobox.js
function WA(e, t) {
	return e === t;
}
var GA = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(GA || {}), KA = ((e) => (e[e.Single = 0] = "Single", e[e.Multi = 1] = "Multi", e))(KA || {}), qA = ((e) => (e[e.Pointer = 0] = "Pointer", e[e.Focus = 1] = "Focus", e[e.Other = 2] = "Other", e))(qA || {}), JA = Symbol("ComboboxContext");
function YA(e) {
	let t = gr(JA, null);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Combobox /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, YA), t;
	}
	return t;
}
var XA = Symbol("VirtualContext"), ZA = /* @__PURE__ */ B({
	name: "VirtualProvider",
	setup(e, { slots: t }) {
		let n = YA("VirtualProvider"), r = Z(() => {
			let e = Yk(n.optionsRef);
			if (!e) return {
				start: 0,
				end: 0
			};
			let t = window.getComputedStyle(e);
			return {
				start: parseFloat(t.paddingBlockStart || t.paddingTop),
				end: parseFloat(t.paddingBlockEnd || t.paddingBottom)
			};
		}), i = sm(Z(() => ({
			scrollPaddingStart: r.value.start,
			scrollPaddingEnd: r.value.end,
			count: n.virtual.value.options.length,
			estimateSize() {
				return 40;
			},
			getScrollElement() {
				return Yk(n.optionsRef);
			},
			overscan: 12
		}))), a = Z(() => n.virtual.value?.options), o = /* @__PURE__ */ F(0);
		return z([a], () => {
			o.value += 1;
		}), hr(XA, n.virtual.value ? i : null), () => [Q("div", {
			style: {
				position: "relative",
				width: "100%",
				height: `${i.value.getTotalSize()}px`
			},
			ref: (e) => {
				if (e) {
					if (typeof process < "u" && process.env.JEST_WORKER_ID !== void 0 || n.activationTrigger.value === 0) return;
					n.activeOptionIndex.value !== null && n.virtual.value.options.length > n.activeOptionIndex.value && i.value.scrollToIndex(n.activeOptionIndex.value);
				}
			}
		}, i.value.getVirtualItems().map((e) => fs(t.default({
			option: n.virtual.value.options[e.index],
			open: n.comboboxState.value === 0
		})[0], {
			key: `${o.value}-${e.index}`,
			"data-index": e.index,
			"aria-setsize": n.virtual.value.options.length,
			"aria-posinset": e.index + 1,
			style: {
				position: "absolute",
				top: 0,
				left: 0,
				transform: `translateY(${e.start}px)`,
				overflowAnchor: "none"
			}
		})))];
	}
}), QA = /* @__PURE__ */ B({
	name: "Combobox",
	emits: { "update:modelValue": (e) => !0 },
	props: {
		as: {
			type: [Object, String],
			default: "template"
		},
		disabled: {
			type: [Boolean],
			default: !1
		},
		by: {
			type: [String, Function],
			nullable: !0,
			default: null
		},
		modelValue: {
			type: [
				Object,
				String,
				Number,
				Boolean
			],
			default: void 0
		},
		defaultValue: {
			type: [
				Object,
				String,
				Number,
				Boolean
			],
			default: void 0
		},
		form: {
			type: String,
			optional: !0
		},
		name: {
			type: String,
			optional: !0
		},
		nullable: {
			type: Boolean,
			default: !1
		},
		multiple: {
			type: [Boolean],
			default: !1
		},
		immediate: {
			type: [Boolean],
			default: !1
		},
		virtual: {
			type: Object,
			default: null
		}
	},
	inheritAttrs: !1,
	setup(e, { slots: t, attrs: n, emit: r }) {
		let i = /* @__PURE__ */ F(1), a = /* @__PURE__ */ F(null), o = /* @__PURE__ */ F(null), s = /* @__PURE__ */ F(null), c = /* @__PURE__ */ F(null), l = /* @__PURE__ */ F({
			static: !1,
			hold: !1
		}), u = /* @__PURE__ */ F([]), d = /* @__PURE__ */ F(null), f = /* @__PURE__ */ F(2), p = /* @__PURE__ */ F(!1);
		function m(e = (e) => e) {
			let t = d.value === null ? null : u.value[d.value], n = e(u.value.slice()), r = n.length > 0 && n[0].dataRef.order.value !== null ? n.sort((e, t) => e.dataRef.order.value - t.dataRef.order.value) : lA(n, (e) => Yk(e.dataRef.domRef)), i = t ? r.indexOf(t) : null;
			return i === -1 && (i = null), {
				options: r,
				activeOptionIndex: i
			};
		}
		let h = Z(() => +!!e.multiple), g = Z(() => e.nullable), [_, v] = Vk(Z(() => e.modelValue), (e) => r("update:modelValue", e), Z(() => e.defaultValue)), y = Z(() => _.value === void 0 ? Xk(h.value, {
			1: [],
			0: void 0
		}) : _.value), b = null, x = null;
		function S(e) {
			return Xk(h.value, {
				0() {
					return v?.(e);
				},
				1: () => {
					let t = (/* @__PURE__ */ nn(C.value.value)).slice(), n = /* @__PURE__ */ nn(e), r = t.findIndex((e) => C.compare(n, /* @__PURE__ */ nn(e)));
					return r === -1 ? t.push(n) : t.splice(r, 1), v?.(t);
				}
			});
		}
		z([Z(() => {})], ([e], [t]) => {
			if (C.virtual.value && e && t && d.value !== null) {
				let n = e.indexOf(t[d.value]);
				n === -1 ? d.value = null : d.value = n;
			}
		});
		let C = {
			comboboxState: i,
			value: y,
			mode: h,
			compare(t, n) {
				if (typeof e.by == "string") {
					let r = e.by;
					return t?.[r] === n?.[r];
				}
				return e.by === null ? WA(t, n) : e.by(t, n);
			},
			calculateIndex(t) {
				return C.virtual.value ? e.by === null ? C.virtual.value.options.indexOf(t) : C.virtual.value.options.findIndex((e) => C.compare(e, t)) : u.value.findIndex((e) => C.compare(e.dataRef.value, t));
			},
			defaultValue: Z(() => e.defaultValue),
			nullable: g,
			immediate: Z(() => !1),
			virtual: Z(() => null),
			inputRef: o,
			labelRef: a,
			buttonRef: s,
			optionsRef: c,
			disabled: Z(() => e.disabled),
			options: u,
			change(e) {
				v(e);
			},
			activeOptionIndex: Z(() => {
				if (p.value && d.value === null && (C.virtual.value ? C.virtual.value.options.length > 0 : u.value.length > 0)) {
					if (C.virtual.value) {
						let e = C.virtual.value.options.findIndex((e) => {
							var t;
							return !((t = C.virtual.value) != null && t.disabled(e));
						});
						if (e !== -1) return e;
					}
					let e = u.value.findIndex((e) => !e.dataRef.disabled);
					if (e !== -1) return e;
				}
				return d.value;
			}),
			activationTrigger: f,
			optionsPropsRef: l,
			closeCombobox() {
				p.value = !1, !e.disabled && i.value !== 1 && (i.value = 1, d.value = null);
			},
			openCombobox() {
				if (p.value = !0, !e.disabled && i.value !== 0) {
					if (C.value.value) {
						let e = C.calculateIndex(C.value.value);
						e !== -1 && (d.value = e);
					}
					i.value = 0;
				}
			},
			setActivationTrigger(e) {
				f.value = e;
			},
			goToOption(t, n, r) {
				p.value = !1, b !== null && cancelAnimationFrame(b), b = requestAnimationFrame(() => {
					if (e.disabled || c.value && !l.value.static && i.value === 1) return;
					if (C.virtual.value) {
						d.value = t === zA.Specific ? n : BA({ focus: t }, {
							resolveItems: () => C.virtual.value.options,
							resolveActiveIndex: () => C.activeOptionIndex.value ?? C.virtual.value.options.findIndex((e) => {
								var t;
								return !((t = C.virtual.value) != null && t.disabled(e));
							}) ?? null,
							resolveDisabled: (e) => C.virtual.value.disabled(e),
							resolveId() {
								throw Error("Function not implemented.");
							}
						}), f.value = r ?? 2;
						return;
					}
					let a = m();
					if (a.activeOptionIndex === null) {
						let e = a.options.findIndex((e) => !e.dataRef.disabled);
						e !== -1 && (a.activeOptionIndex = e);
					}
					let o = t === zA.Specific ? n : BA({ focus: t }, {
						resolveItems: () => a.options,
						resolveActiveIndex: () => a.activeOptionIndex,
						resolveId: (e) => e.id,
						resolveDisabled: (e) => e.dataRef.disabled
					});
					d.value = o, f.value = r ?? 2, u.value = a.options;
				});
			},
			selectOption(e) {
				let t = u.value.find((t) => t.id === e);
				if (!t) return;
				let { dataRef: n } = t;
				S(n.value);
			},
			selectActiveOption() {
				if (C.activeOptionIndex.value !== null) {
					if (C.virtual.value) S(C.virtual.value.options[C.activeOptionIndex.value]);
					else {
						let { dataRef: e } = u.value[C.activeOptionIndex.value];
						S(e.value);
					}
					C.goToOption(zA.Specific, C.activeOptionIndex.value);
				}
			},
			registerOption(e, t) {
				let n = /* @__PURE__ */ qt({
					id: e,
					dataRef: t
				});
				if (C.virtual.value) {
					u.value.push(n);
					return;
				}
				x && cancelAnimationFrame(x);
				let r = m((e) => (e.push(n), e));
				d.value === null && C.isSelected(t.value.value) && (r.activeOptionIndex = r.options.indexOf(n)), u.value = r.options, d.value = r.activeOptionIndex, f.value = 2, r.options.some((e) => !Yk(e.dataRef.domRef)) && (x = requestAnimationFrame(() => {
					let e = m();
					u.value = e.options, d.value = e.activeOptionIndex;
				}));
			},
			unregisterOption(e, t) {
				if (b !== null && cancelAnimationFrame(b), t && (p.value = !0), C.virtual.value) {
					u.value = u.value.filter((t) => t.id !== e);
					return;
				}
				let n = m((t) => {
					let n = t.findIndex((t) => t.id === e);
					return n !== -1 && t.splice(n, 1), t;
				});
				u.value = n.options, d.value = n.activeOptionIndex, f.value = 2;
			},
			isSelected(e) {
				return Xk(h.value, {
					0: () => C.compare(/* @__PURE__ */ nn(C.value.value), /* @__PURE__ */ nn(e)),
					1: () => (/* @__PURE__ */ nn(C.value.value)).some((t) => C.compare(/* @__PURE__ */ nn(t), /* @__PURE__ */ nn(e)))
				});
			},
			isActive(e) {
				return d.value === C.calculateIndex(e);
			}
		};
		hA([
			o,
			s,
			c
		], () => C.closeCombobox(), Z(() => i.value === 0)), hr(JA, C), NA(Z(() => Xk(i.value, {
			0: jA.Open,
			1: jA.Closed
		})));
		let w = Z(() => Yk(o)?.closest("form"));
		return Vi(() => {
			z([w], () => {
				if (!w.value || e.defaultValue === void 0) return;
				function t() {
					C.change(e.defaultValue);
				}
				return w.value.addEventListener("reset", t), () => {
					var e;
					(e = w.value) == null || e.removeEventListener("reset", t);
				};
			}, { immediate: !0 });
		}), () => {
			let { name: r, disabled: a, form: o, ...s } = e, c = {
				open: i.value === 0,
				disabled: a,
				activeIndex: C.activeOptionIndex.value,
				activeOption: C.activeOptionIndex.value === null ? null : C.virtual.value ? C.virtual.value.options[C.activeOptionIndex.value ?? 0] : C.options.value[C.activeOptionIndex.value]?.dataRef.value ?? null,
				value: y.value
			};
			return Q(H, [...r != null && y.value != null ? VA({ [r]: y.value }).map(([e, t]) => Q(kA, TA({
				features: OA.Hidden,
				key: e,
				as: "input",
				type: "hidden",
				hidden: !0,
				readOnly: !0,
				form: o,
				disabled: a,
				name: e,
				value: t
			}))) : [], xA({
				theirProps: {
					...n,
					...EA(s, [
						"by",
						"defaultValue",
						"immediate",
						"modelValue",
						"multiple",
						"nullable",
						"onUpdate:modelValue",
						"virtual"
					])
				},
				ourProps: {},
				slot: c,
				slots: t,
				attrs: n,
				name: "Combobox"
			})]);
		};
	}
}), $A = /* @__PURE__ */ B({
	name: "ComboboxInput",
	props: {
		as: {
			type: [Object, String],
			default: "input"
		},
		static: {
			type: Boolean,
			default: !1
		},
		unmount: {
			type: Boolean,
			default: !0
		},
		displayValue: { type: Function },
		defaultValue: {
			type: String,
			default: void 0
		},
		id: {
			type: String,
			default: null
		}
	},
	emits: { change: (e) => !0 },
	setup(e, { emit: t, attrs: n, slots: r, expose: i }) {
		let a = e.id ?? `headlessui-combobox-input-${Jk()}`, o = YA("ComboboxInput"), s = Z(() => tA(Yk(o.inputRef))), c = { value: !1 };
		i({
			el: o.inputRef,
			$el: o.inputRef
		});
		function l() {
			o.change(null);
			let e = Yk(o.optionsRef);
			e && (e.scrollTop = 0), o.goToOption(zA.Nothing);
		}
		let u = Z(() => {
			let t = o.value.value;
			return Yk(o.inputRef) ? e.displayValue !== void 0 && t !== void 0 ? e.displayValue(t) ?? "" : typeof t == "string" ? t : "" : "";
		});
		Vi(() => {
			z([
				u,
				o.comboboxState,
				s
			], ([e, t], [n, r]) => {
				if (c.value) return;
				let i = Yk(o.inputRef);
				i && ((r === 0 && t === 1 || e !== n) && (i.value = e), requestAnimationFrame(() => {
					if (c.value || !i || s.value?.activeElement !== i) return;
					let { selectionStart: e, selectionEnd: t } = i;
					Math.abs((t ?? 0) - (e ?? 0)) === 0 && e === 0 && i.setSelectionRange(i.value.length, i.value.length);
				}));
			}, { immediate: !0 }), z([o.comboboxState], ([e], [t]) => {
				if (e === 0 && t === 1) {
					if (c.value) return;
					let e = Yk(o.inputRef);
					if (!e) return;
					let t = e.value, { selectionStart: n, selectionEnd: r, selectionDirection: i } = e;
					e.value = "", e.value = t, i === null ? e.setSelectionRange(n, r) : e.setSelectionRange(n, r, i);
				}
			});
		});
		let d = /* @__PURE__ */ F(!1);
		function f() {
			d.value = !0;
		}
		function p() {
			Uk().nextFrame(() => {
				d.value = !1;
			});
		}
		let m = Gk();
		function h(e) {
			switch (c.value = !0, m(() => {
				c.value = !1;
			}), e.key) {
				case PA.Enter:
					if (c.value = !1, o.comboboxState.value !== 0 || d.value) return;
					if (e.preventDefault(), e.stopPropagation(), o.activeOptionIndex.value === null) {
						o.closeCombobox();
						return;
					}
					o.selectActiveOption(), o.mode.value === 0 && o.closeCombobox();
					break;
				case PA.ArrowDown: return c.value = !1, e.preventDefault(), e.stopPropagation(), Xk(o.comboboxState.value, {
					0: () => o.goToOption(zA.Next),
					1: () => o.openCombobox()
				});
				case PA.ArrowUp: return c.value = !1, e.preventDefault(), e.stopPropagation(), Xk(o.comboboxState.value, {
					0: () => o.goToOption(zA.Previous),
					1: () => {
						o.openCombobox(), L(() => {
							o.value.value || o.goToOption(zA.Last);
						});
					}
				});
				case PA.Home:
					if (e.shiftKey) break;
					return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(zA.First);
				case PA.PageUp: return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(zA.First);
				case PA.End:
					if (e.shiftKey) break;
					return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(zA.Last);
				case PA.PageDown: return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(zA.Last);
				case PA.Escape:
					if (c.value = !1, o.comboboxState.value !== 0) return;
					e.preventDefault(), o.optionsRef.value && !o.optionsPropsRef.value.static && e.stopPropagation(), o.nullable.value && o.mode.value === 0 && o.value.value === null && l(), o.closeCombobox();
					break;
				case PA.Tab:
					if (c.value = !1, o.comboboxState.value !== 0) return;
					o.mode.value === 0 && o.activationTrigger.value !== 1 && o.selectActiveOption(), o.closeCombobox();
			}
		}
		function g(e) {
			t("change", e), o.nullable.value && o.mode.value === 0 && e.target.value === "" && l(), o.openCombobox();
		}
		function _(e) {
			var t, n;
			let r = e.relatedTarget ?? LA.find((t) => t !== e.currentTarget);
			if (c.value = !1, !((t = Yk(o.optionsRef)) != null && t.contains(r)) && !((n = Yk(o.buttonRef)) != null && n.contains(r)) && o.comboboxState.value === 0) return e.preventDefault(), o.mode.value === 0 && (o.nullable.value && o.value.value === null ? l() : o.activationTrigger.value !== 1 && o.selectActiveOption()), o.closeCombobox();
		}
		function v(e) {
			var t, n;
			let r = e.relatedTarget ?? LA.find((t) => t !== e.currentTarget);
			(t = Yk(o.buttonRef)) != null && t.contains(r) || (n = Yk(o.optionsRef)) != null && n.contains(r) || o.disabled.value || o.immediate.value && o.comboboxState.value !== 0 && (o.openCombobox(), Uk().nextFrame(() => {
				o.setActivationTrigger(1);
			}));
		}
		let y = Z(() => e.defaultValue ?? (o.defaultValue.value === void 0 ? null : e.displayValue?.call(e, o.defaultValue.value)) ?? o.defaultValue.value ?? "");
		return () => {
			let t = { open: o.comboboxState.value === 0 }, { displayValue: i, onChange: s, ...c } = e;
			return xA({
				ourProps: {
					"aria-controls": o.optionsRef.value?.id,
					"aria-expanded": o.comboboxState.value === 0,
					"aria-activedescendant": o.activeOptionIndex.value === null ? void 0 : o.virtual.value ? o.options.value.find((e) => !o.virtual.value.disabled(e.dataRef.value) && o.compare(e.dataRef.value, o.virtual.value.options[o.activeOptionIndex.value]))?.id : o.options.value[o.activeOptionIndex.value]?.id,
					"aria-labelledby": Yk(o.labelRef)?.id ?? Yk(o.buttonRef)?.id,
					"aria-autocomplete": "list",
					id: a,
					onCompositionstart: f,
					onCompositionend: p,
					onKeydown: h,
					onInput: g,
					onFocus: v,
					onBlur: _,
					role: "combobox",
					type: n.type ?? "text",
					tabIndex: 0,
					ref: o.inputRef,
					defaultValue: y.value,
					disabled: o.disabled.value === !0 || void 0
				},
				theirProps: c,
				slot: t,
				attrs: n,
				slots: r,
				features: yA.RenderStrategy | yA.Static,
				name: "ComboboxInput"
			});
		};
	}
}), ej = /* @__PURE__ */ B({
	name: "ComboboxOptions",
	props: {
		as: {
			type: [Object, String],
			default: "ul"
		},
		static: {
			type: Boolean,
			default: !1
		},
		unmount: {
			type: Boolean,
			default: !0
		},
		hold: {
			type: [Boolean],
			default: !1
		}
	},
	setup(e, { attrs: t, slots: n, expose: r }) {
		let i = YA("ComboboxOptions"), a = `headlessui-combobox-options-${Jk()}`;
		r({
			el: i.optionsRef,
			$el: i.optionsRef
		}), br(() => {
			i.optionsPropsRef.value.static = e.static;
		}), br(() => {
			i.optionsPropsRef.value.hold = e.hold;
		});
		let o = MA(), s = Z(() => o === null ? i.comboboxState.value === 0 : (o.value & jA.Open) === jA.Open);
		vA({
			container: Z(() => Yk(i.optionsRef)),
			enabled: Z(() => i.comboboxState.value === 0),
			accept(e) {
				return e.getAttribute("role") === "option" ? NodeFilter.FILTER_REJECT : e.hasAttribute("role") ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT;
			},
			walk(e) {
				e.setAttribute("role", "none");
			}
		});
		function c(e) {
			e.preventDefault();
		}
		return () => {
			let r = { open: i.comboboxState.value === 0 };
			return xA({
				ourProps: {
					"aria-labelledby": Yk(i.labelRef)?.id ?? Yk(i.buttonRef)?.id,
					id: a,
					ref: i.optionsRef,
					role: "listbox",
					"aria-multiselectable": i.mode.value === 1 || void 0,
					onMousedown: c
				},
				theirProps: EA(e, ["hold"]),
				slot: r,
				attrs: t,
				slots: i.virtual.value && i.comboboxState.value === 0 ? {
					...n,
					default: () => [Q(ZA, {}, n.default)]
				} : n,
				features: yA.RenderStrategy | yA.Static,
				visible: s.value,
				name: "ComboboxOptions"
			});
		};
	}
}), tj = /* @__PURE__ */ B({
	name: "ComboboxOption",
	props: {
		as: {
			type: [Object, String],
			default: "li"
		},
		value: { type: [
			Object,
			String,
			Number,
			Boolean
		] },
		disabled: {
			type: Boolean,
			default: !1
		},
		order: {
			type: [Number],
			default: null
		}
	},
	setup(e, { slots: t, attrs: n, expose: r }) {
		let i = YA("ComboboxOption"), a = `headlessui-combobox-option-${Jk()}`, o = /* @__PURE__ */ F(null), s = Z(() => e.disabled);
		r({
			el: o,
			$el: o
		});
		let c = Z(() => i.virtual.value ? i.activeOptionIndex.value === i.calculateIndex(e.value) : i.activeOptionIndex.value !== null && i.options.value[i.activeOptionIndex.value]?.id === a), l = Z(() => i.isSelected(e.value)), u = gr(XA, null), d = Z(() => ({
			disabled: e.disabled,
			value: e.value,
			domRef: o,
			order: Z(() => e.order)
		}));
		Vi(() => i.registerOption(a, d)), Gi(() => i.unregisterOption(a, c.value)), br(() => {
			let e = Yk(o);
			e && u?.value.measureElement(e);
		}), br(() => {
			i.comboboxState.value === 0 && c.value && (i.virtual.value || i.activationTrigger.value !== 0 && L(() => {
				var e;
				return ((e = Yk(o))?.scrollIntoView)?.call(e, { block: "nearest" });
			}));
		});
		function f(e) {
			e.preventDefault(), e.button === FA.Left && (s.value || (i.selectOption(a), fA() || requestAnimationFrame(() => Yk(i.inputRef)?.focus({ preventScroll: !0 })), i.mode.value === 0 && i.closeCombobox()));
		}
		function p() {
			var t;
			if (e.disabled || (t = i.virtual.value) != null && t.disabled(e.value)) return i.goToOption(zA.Nothing);
			let n = i.calculateIndex(e.value);
			i.goToOption(zA.Specific, n);
		}
		let m = _A();
		function h(e) {
			m.update(e);
		}
		function g(t) {
			var n;
			if (!m.wasMoved(t) || e.disabled || (n = i.virtual.value) != null && n.disabled(e.value) || c.value) return;
			let r = i.calculateIndex(e.value);
			i.goToOption(zA.Specific, r, 0);
		}
		function _(t) {
			var n;
			m.wasMoved(t) && (e.disabled || (n = i.virtual.value) != null && n.disabled(e.value) || c.value && (i.optionsPropsRef.value.hold || i.goToOption(zA.Nothing)));
		}
		return () => {
			let { disabled: r } = e, i = {
				active: c.value,
				selected: l.value,
				disabled: r
			};
			return xA({
				ourProps: {
					id: a,
					ref: o,
					role: "option",
					tabIndex: r === !0 ? void 0 : -1,
					"aria-disabled": r === !0 || void 0,
					"aria-selected": l.value,
					disabled: void 0,
					onMousedown: f,
					onFocus: p,
					onPointerenter: h,
					onMouseenter: h,
					onPointermove: g,
					onMousemove: g,
					onPointerleave: _,
					onMouseleave: _
				},
				theirProps: EA(e, ["order", "value"]),
				slot: i,
				attrs: n,
				slots: t,
				name: "ComboboxOption"
			});
		};
	}
}), nj = { class: "w-full" }, rj = ["id"], ij = {
	key: 0,
	class: "flex text-base leading-5 items-center truncate"
}, aj = { class: "truncate" }, oj = {
	key: 1,
	class: "absolute text-ink-gray-4 text-left truncate w-full pr-7"
}, sj = {
	key: 2,
	class: "lucide-chevron-down absolute h-4 w-4 text-ink-gray-5 right-2",
	"aria-hidden": "true"
}, cj = { class: "relative mt-1 rounded-6 bg-surface-elevation-2 text-base shadow-2xl max-w-[350px]" }, lj = { class: "relative px-1.5 pt-1.5" }, uj = {
	key: 0,
	class: "truncate bg-surface-elevation-2 px-2.5 py-1.5 text-sm-medium text-ink-gray-5"
}, dj = { class: "flex-1 truncate text-ink-gray-7" }, fj = {
	key: 0,
	class: "my-1.5 rounded-5 px-2.5 py-1.5 text-base text-ink-gray-5"
}, pj = {
	key: 0,
	class: "border-t border-outline-elevation-2 p-1.5"
}, mj = {
	__name: "Autocomplete",
	props: {
		modelValue: {
			type: String,
			default: ""
		},
		options: {
			type: Array,
			default: () => []
		},
		size: {
			type: String,
			default: "sm"
		},
		variant: {
			type: String,
			default: "subtle"
		},
		placeholder: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		filterable: {
			type: Boolean,
			default: !0
		},
		placement: {
			type: String,
			default: "bottom-start"
		},
		maxOptions: {
			type: Number,
			default: 20
		},
		buttonId: {
			type: String,
			default: void 0
		}
	},
	emits: [
		"update:modelValue",
		"update:query",
		"change"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = /* @__PURE__ */ F(""), o = /* @__PURE__ */ F(!1), s = /* @__PURE__ */ F(null), c = xa(), l = ba(), u = Z(() => "value" in c), d = Z({
			get() {
				return u.value ? c.value : r.modelValue;
			},
			set(e) {
				a.value = "", e && (o.value = !1), i(u.value ? "change" : "update:modelValue", e);
			}
		});
		function f() {
			o.value = !0;
		}
		function p() {
			o.value = !o.value;
		}
		function m() {
			o.value = !1;
		}
		let h = Z(() => r.placement.split("-")[0]), g = Z(() => r.placement.split("-")[1] || "center"), _ = Z(() => !r.options || r.options.length == 0 ? [] : (r.options[0]?.group ? r.options : [{
			group: "",
			items: r.options
		}]).map((e, t) => ({
			key: t,
			group: e.group,
			hideLabel: e.hideLabel || !1,
			items: r.filterable ? v(e.items) : e.items
		})).filter((e) => e.items.length > 0));
		function v(e) {
			return a.value ? e.filter((e) => [e.label, e.value].some((e) => (e || "").toString().toLowerCase().includes(a.value.toLowerCase()))) : e;
		}
		function y(e) {
			return typeof e == "string" ? _.value.flatMap((e) => e.items).find((t) => t.value === e)?.label || e : e?.label;
		}
		z(a, (e) => {
			i("update:query", e);
		}), z(o, (e) => {
			e && L(() => {
				s.value.el.focus();
			});
		});
		let b = Z(() => r.disabled ? "text-ink-gray-5" : "text-ink-gray-8"), x = Z(() => {
			let e = {
				sm: "text-base rounded-4 h-7",
				md: "text-base rounded-4 h-8",
				lg: "text-md rounded-5 h-10",
				xl: "text-xl rounded-5 h-10"
			}[r.size], t = {
				sm: "py-1.5 px-2",
				md: "py-1.5 px-2.5",
				lg: "py-1.5 px-3",
				xl: "py-1.5 px-3"
			}[r.size], n = r.disabled ? "disabled" : r.variant;
			return [
				e,
				t,
				{
					subtle: "border border-[--surface-gray-2] bg-surface-gray-2 placeholder-ink-gray-4 hover:border-outline-elevation-2 hover:bg-surface-gray-3 focus:bg-surface-base focus:border-outline-gray-4 focus:ring-0 focus-visible:ring-2 focus-visible:ring-outline-gray-3",
					outline: "border border-outline-gray-2 bg-surface-base placeholder-ink-gray-4 hover:border-outline-gray-3 hover:shadow-sm focus:bg-surface-base focus:border-outline-gray-4 focus:ring-0 focus-visible:ring-2 focus-visible:ring-outline-gray-3",
					disabled: ["border bg-surface-sidebar placeholder-ink-gray-3", r.variant === "outline" ? "border-outline-gray-2" : "border-transparent"]
				}[n],
				b.value,
				"transition-colors w-full"
			];
		});
		return t({ query: a }), (t, n) => (U(), G(I(QA), {
			modelValue: d.value,
			"onUpdate:modelValue": n[4] ||= (e) => d.value = e,
			nullable: ""
		}, {
			default: R(() => [q(I(IC), {
				open: o.value,
				"onUpdate:open": n[3] ||= (e) => o.value = e,
				trigger: "manual",
				side: h.value,
				align: g.value,
				bare: ""
			}, {
				trigger: R(() => [V(t.$slots, "target", N(J({
					open: f,
					togglePopover: p,
					isOpen: o.value,
					selectedValue: d.value,
					displayValue: y
				})), () => [K("div", nj, [K("button", {
					id: e.buttonId,
					class: M(["relative flex h-7 w-full items-center justify-between gap-2 rounded-4 px-2 py-1 transition-colors pr-7", x.value]),
					onClick: n[0] ||= () => !e.disabled && p()
				}, [d.value ? (U(), W("div", ij, [V(t.$slots, "prefix"), K("span", aj, P(y(d.value)), 1)])) : (U(), W("div", oj, P(e.placeholder || ""), 1)), e.disabled ? Y("", !0) : (U(), W("span", sj))], 10, rj)])])]),
				default: R(() => [K("div", null, [K("div", cj, [
					K("div", lj, [q(I($A), {
						ref_key: "search",
						ref: s,
						class: "form-input w-full focus:bg-surface-gray-3 hover:bg-surface-gray-4 text-ink-gray-8",
						type: "text",
						value: a.value,
						autocomplete: "off",
						placeholder: t.__("Search"),
						onChange: n[1] ||= (e) => {
							a.value = e.target.value;
						}
					}, null, 8, ["value", "placeholder"]), K("button", {
						class: "absolute right-1.5 inline-flex h-7 w-7 items-center justify-center",
						onClick: n[2] ||= (e) => d.value = null
					}, [...n[5] ||= [K("span", {
						class: "lucide-x w-4 text-ink-gray-8",
						"aria-hidden": "true"
					}, null, -1)]])]),
					q(I(ej), {
						class: "my-1 max-h-[12rem] overflow-y-auto p-1.5 pt-0",
						static: ""
					}, {
						default: R(() => [(U(!0), W(H, null, ia(_.value, (e) => pr((U(), W("div", {
							key: e.key,
							class: "mt-1.5"
						}, [e.group && !e.hideLabel ? (U(), W("div", uj, P(e.group), 1)) : Y("", !0), (U(!0), W(H, null, ia(e.items.slice(0, r.maxOptions), (e) => (U(), G(I(tj), {
							key: e.value,
							as: "template",
							value: e
						}, {
							default: R(({ active: n, selected: r }) => [K("li", { class: M(["flex cursor-pointer items-center rounded-4 px-2.5 py-1.5 text-base", { "bg-surface-gray-3": n }]) }, [V(t.$slots, "item-prefix", X({ ref_for: !0 }, {
								active: n,
								selected: r,
								option: e
							})), V(t.$slots, "item-label", X({ ref_for: !0 }, {
								active: n,
								selected: r,
								option: e
							}), () => [K("div", dj, P(e.label), 1)])], 2)]),
							_: 2
						}, 1032, ["value"]))), 128))])), [[kc, e.items.length > 0]])), 128)), _.value.length == 0 ? (U(), W("li", fj, P(t.__("No results found")), 1)) : Y("", !0)]),
						_: 3
					}),
					I(l).footer ? (U(), W("div", pj, [V(t.$slots, "footer", N(J({
						value: s.value?.el._value,
						close: m
					})))])) : Y("", !0)
				])])]),
				_: 3
			}, 8, [
				"open",
				"side",
				"align"
			])]),
			_: 3
		}, 8, ["modelValue"]));
	}
}, hj = { class: "-mx-[2px] space-y-1.5 px-[2px]" }, gj = ["for"], _j = { class: "sr-only" }, vj = {
	key: 0,
	class: "flex flex-col gap-1"
}, yj = { class: "flex-1 font-semibold truncate text-ink-gray-7" }, bj = { class: "flex-1 text-sm truncate text-ink-gray-5" }, xj = {
	key: 1,
	class: "flex-1 truncate text-ink-gray-7"
}, Sj = {
	key: 0,
	class: "px-2.5 pb-1 pt-1.5 text-sm text-ink-gray-5"
}, Cj = { key: 1 }, wj = 50, Tj = {
	__name: "Link",
	props: {
		doctype: {
			type: String,
			required: !0
		},
		filters: {
			type: [
				Array,
				Object,
				String
			],
			default: () => []
		},
		query: {
			type: String,
			default: ""
		},
		modelValue: {
			type: String,
			default: ""
		},
		hideMe: {
			type: Boolean,
			default: !1
		},
		variant: {
			type: String,
			default: "subtle"
		},
		required: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:modelValue", "change"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = xa(), o = ti(), s = Z(() => "value" in a), c = /* @__PURE__ */ F(null), l = Z({
			get: () => {
				let e = s.value ? a.value : r.modelValue;
				return jO(r.doctype) ? __(e) : e;
			},
			set: (e) => {
				e?.value && (c.value = e, i(s.value ? "change" : "update:modelValue", e.value));
			}
		}), u = /* @__PURE__ */ F(null), d = /* @__PURE__ */ F(""), f = Z(() => JSON.stringify([r.doctype, r.filters]));
		ld(() => [u.value?.query || "", f.value], ([e, t], [, n] = []) => {
			d.value = e, _(e, t !== n);
		}, {
			debounce: 300,
			immediate: !0
		});
		let p = /* @__PURE__ */ F(!1), m = ku({
			url: "frappe.desk.search.search_link",
			cache: [
				r.doctype,
				d.value,
				r.hideMe,
				r.filters
			],
			method: "GET",
			params: v(d.value, r.filters),
			transform: (e) => {
				p.value = e.length >= wj;
				let t = e.map((e) => ({
					label: e.label || e.value,
					value: e.value,
					description: h(e.description)
				}));
				return g(t), !r.hideMe && r.doctype == "User" && t.unshift({
					label: "@me",
					value: "@me"
				}), t;
			}
		});
		function h(e) {
			return e ? e.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim() : "";
		}
		function g(e) {
			let t = c.value;
			!t || e.some((e) => e.value === t.value) || e.unshift(t);
		}
		function _(e, t = !1) {
			r.doctype && (!t && m.data?.length && e === m.params?.txt && r.doctype === m.params?.doctype || (m.update({ params: v(e, r.filters) }), m.reload()));
		}
		function v(e, t) {
			let n = {
				txt: e,
				doctype: r.doctype,
				page_length: wj
			};
			return r.query && (n.query = r.query), t && (n.filters = typeof t == "string" ? t : JSON.stringify(t)), n;
		}
		function y(e) {
			c.value = null, i(s.value ? "change" : "update:modelValue", ""), e();
		}
		let b = Z(() => [{
			sm: "text-base",
			md: "text-base"
		}[a.size || "sm"], "text-ink-gray-5"]);
		return t({ reload: _ }), (t, n) => {
			let i = Qi("Button");
			return U(), W("div", hj, [I(a).label ? (U(), W("label", {
				key: 0,
				class: M(["block", b.value]),
				for: I(o)
			}, [ps(P(t.__(I(a).label)) + " ", 1), e.required ? (U(), W(H, { key: 0 }, [n[1] ||= K("span", {
				class: "select-none text-ink-red-5",
				"aria-hidden": "true"
			}, "*", -1), K("span", _j, P(t.__("(required)")), 1)], 64)) : Y("", !0)], 10, gj)) : Y("", !0), q(mj, {
				ref_key: "autocomplete",
				ref: u,
				"button-id": I(o),
				modelValue: l.value,
				"onUpdate:modelValue": n[0] ||= (e) => l.value = e,
				options: I(m).data,
				size: I(a).size || "sm",
				variant: r.variant,
				placeholder: I(a).placeholder,
				disabled: I(a).disabled,
				placement: I(a).placement,
				filterable: !1
			}, {
				target: R(({ open: e, togglePopover: n }) => [V(t.$slots, "target", N(J({
					open: e,
					togglePopover: n
				})))]),
				prefix: R(() => [V(t.$slots, "prefix")]),
				"item-prefix": R(({ active: e, selected: n, option: r }) => [V(t.$slots, "item-prefix", N(J({
					active: e,
					selected: n,
					option: r
				})))]),
				"item-label": R(({ active: e, selected: n, option: r }) => [V(t.$slots, "item-label", N(J({
					active: e,
					selected: n,
					option: r
				})), () => [r.description ? (U(), W("div", vj, [K("div", yj, P(r.label), 1), K("div", bj, P(r.description), 1)])) : (U(), W("div", xj, P(r.label), 1))])]),
				footer: R(({ value: e, close: n }) => [
					p.value ? (U(), W("p", Sj, P(t.__("Showing the first {0}. Type to find more.", [wj])), 1)) : Y("", !0),
					I(a).onCreate ? (U(), W("div", Cj, [q(i, {
						variant: "ghost",
						class: "w-full !justify-start",
						label: t.__("Create New"),
						iconLeft: "lucide-plus",
						onClick: () => I(a).onCreate(e, n)
					}, null, 8, ["label", "onClick"])])) : Y("", !0),
					K("div", null, [q(i, {
						variant: "ghost",
						class: "w-full !justify-start",
						label: t.__("Clear"),
						iconLeft: "lucide-x",
						onClick: () => y(n)
					}, null, 8, ["label", "onClick"])])
				]),
				_: 3
			}, 8, [
				"button-id",
				"modelValue",
				"options",
				"size",
				"variant",
				"placeholder",
				"disabled",
				"placement"
			])]);
		};
	}
}, Ej = /* @__PURE__ */ B({
	props: {
		step: Number,
		title: String,
		subtitle: String,
		flush: Boolean
	},
	setup(e, { slots: t }) {
		return () => Q("div", { class: "rounded-xl border border-outline-gray-2" }, [Q("div", { class: "flex items-center gap-3 border-b border-outline-gray-2 px-5 py-3.5" }, [
			e.step && Q("span", { class: "flex size-7 shrink-0 items-center justify-center rounded-full border border-outline-gray-4 text-sm font-medium text-ink-gray-8" }, String(e.step)),
			Q("div", { class: "min-w-0 flex-1" }, [Q("div", { class: "text-lg font-semibold text-ink-gray-9" }, [e.title, t.badge?.()]), e.subtitle && Q("div", { class: "text-sm text-ink-gray-6" }, e.subtitle)]),
			t.aside?.()
		]), Q("div", { class: e.flush ? "" : "flex flex-col gap-4 px-5 py-4" }, t.default?.())]);
	}
}), Dj = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"m9 18 6-6-6-6\" />"
		});
	}
}, Oj = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />"
		});
	}
}, kj = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /><path d=\"M12 18h.01\" />"
		});
	}
}, Aj = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"M10 11v6\" /><path d=\"M14 11v6\" /><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /><path d=\"M3 6h18\" /><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />"
		});
	}
};
//#endregion
//#region src/composables/useLeaveGuard.js
function jj(e) {
	let { $dialog: t } = UO();
	Yv((n, r) => !e() || n.fullPath === r.fullPath || new Promise((e) => {
		let n = !1, r = (t) => {
			n || (n = !0, e(t));
		};
		t({
			title: __("Leave this page?"),
			message: __("You have unsaved changes. Leave anyway?"),
			size: "sm",
			onClose: () => r(!1),
			actions: [{
				label: __("Stay"),
				onClick: ({ close: e }) => e()
			}, {
				label: __("Leave"),
				variant: "solid",
				theme: "red",
				onClick: ({ close: e }) => {
					r(!0), e();
				}
			}]
		});
	}));
	let n = (t) => {
		e() && (t.preventDefault(), t.returnValue = "");
	};
	window.addEventListener("beforeunload", n), Gi(() => window.removeEventListener("beforeunload", n));
}
//#endregion
//#region src/components/BroadcastForm.vue
var Mj = { class: "flex items-center gap-2" }, Nj = { class: "flex-1 overflow-y-auto" }, Pj = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, Fj = {
	key: 1,
	class: "flex flex-col gap-4 px-6 py-5"
}, Ij = { class: "flex flex-col gap-4" }, Lj = {
	key: 0,
	class: "rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4"
}, Rj = { class: "flex flex-col gap-1.5" }, zj = { class: "text-sm text-ink-gray-6" }, Bj = { class: "shrink-0 text-base text-ink-gray-6" }, Vj = { class: "grid grid-cols-1 gap-4 sm:grid-cols-2" }, Hj = {
	key: 0,
	class: "flex flex-col gap-2"
}, Uj = { class: "overflow-hidden rounded-lg border border-outline-gray-2" }, Wj = { class: "grid grid-cols-[minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,2fr)] gap-3 bg-surface-gray-2 px-3 py-2 text-sm text-ink-gray-6" }, Gj = { class: "max-h-64 overflow-y-auto" }, Kj = { class: "truncate" }, qj = { class: "truncate" }, Jj = { class: "truncate" }, Yj = {
	key: 0,
	class: "text-sm text-ink-gray-6"
}, Xj = {
	key: 1,
	class: "flex flex-col gap-3"
}, Zj = {
	key: 0,
	class: "grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto]"
}, Qj = {
	key: 1,
	class: "divide-y divide-outline-gray-1 rounded-lg border border-outline-gray-2"
}, $j = { class: "flex-1 truncate text-ink-gray-8" }, eM = {
	key: 0,
	class: "text-ink-gray-5"
}, tM = { class: "text-sm text-ink-gray-6" }, nM = {
	key: 0,
	class: "rounded-lg border border-dashed border-outline-gray-2 px-4 py-3 text-base text-ink-gray-5"
}, rM = {
	key: 1,
	class: "rounded-lg border border-dashed border-outline-gray-2 px-4 py-3 text-base text-ink-gray-5"
}, iM = { class: "flex items-center gap-3 border-b border-outline-gray-2 px-4 py-3" }, aM = { class: "flex size-9 items-center justify-center rounded-lg bg-surface-gray-3" }, oM = { class: "flex-1 text-base font-medium text-ink-gray-9" }, sM = { class: "flex flex-col gap-4 px-4 py-4" }, cM = {
	key: 0,
	class: "flex flex-col gap-3 rounded-lg border border-dashed border-outline-gray-3 px-4 py-3"
}, lM = { class: "flex flex-wrap gap-2" }, uM = {
	key: 1,
	class: "flex flex-col gap-4 rounded-lg bg-surface-gray-1 px-4 py-3"
}, dM = {
	key: 0,
	class: "flex flex-col gap-2"
}, fM = { class: "text-sm text-ink-gray-6" }, pM = { class: "flex flex-wrap gap-2" }, mM = {
	key: 0,
	class: "flex gap-2"
}, hM = {
	key: 2,
	class: "rounded-lg bg-surface-gray-1 px-4 py-3"
}, gM = {
	key: 0,
	class: "grid grid-cols-1 gap-3 sm:grid-cols-2"
}, _M = ["disabled", "onClick"], vM = {
	key: 0,
	class: "size-2 rounded-full bg-surface-gray-7"
}, yM = { class: "block text-base font-medium text-ink-gray-9" }, bM = { class: "block text-sm text-ink-gray-6" }, xM = {
	key: 2,
	class: "text-sm text-ink-gray-6"
}, SM = {
	key: 1,
	class: "text-sm text-ink-gray-6"
}, CM = { class: "-mx-1 flex max-h-[65vh] flex-col gap-5 overflow-y-auto px-1" }, wM = {
	key: 0,
	class: "border-b border-outline-gray-2 pb-1.5"
}, TM = { class: "text-base font-semibold text-ink-gray-9" }, EM = {
	key: 0,
	class: "text-sm text-ink-gray-5"
}, DM = {
	key: 0,
	class: "text-sm text-ink-red-4"
}, OM = {
	key: 0,
	class: "rounded-lg border border-outline-amber-1 bg-surface-amber-1 px-4 py-3 text-base text-ink-gray-8"
}, kM = {
	key: 0,
	class: "flex items-center justify-end gap-2 text-sm text-ink-gray-6"
}, AM = "Broadcast", jM = "msuite_campaigns.broadcast.api.v1.broadcast.launch_broadcast", MM = "Field", NM = "Fixed text", PM = "__fixed_text__", FM = "Same for all channels", IM = "Per channel", LM = "msuite_campaigns.broadcast.api.v1.broadcast.get_broadcast_recipients", RM = "msuite_campaigns.broadcast.api.v1.broadcast.get_available_channels", zM = 100, BM = "{{", VM = "}}", HM = {
	__name: "BroadcastForm",
	props: { docname: {
		type: String,
		required: !0
	} },
	setup(e) {
		let t = e, n = [
			"CRM Lead",
			"CRM Deal",
			"Contact",
			"CRM Organization"
		], r = ["Recipient List", "Individual"], i = ["Draft"], a = [
			"",
			"Awareness",
			"Traffic",
			"Engagement",
			"Re-engagement",
			"Leads",
			"Sales",
			"App Promotion",
			"Custom"
		], o = [
			"Draft",
			"Scheduled",
			"In Progress",
			"Active",
			"Paused",
			"Completed",
			"Partially Failed",
			"Failed",
			"Cancelled",
			"Archived"
		], s = (e) => !!e.recurrence_pattern, c = [
			{
				title: "",
				fields: [
					{
						fieldname: "campaign_name",
						label: "Campaign name",
						type: "data",
						required: !0,
						placeholder: "e.g. Diwali 2026"
					},
					{
						fieldname: "status",
						label: "Status",
						type: "select",
						options: o
					},
					{
						fieldname: "objective",
						label: "Objective",
						type: "select",
						options: a,
						description: "Inherited by every Social Post and Ad Campaign under this campaign."
					},
					{
						fieldname: "start_date",
						label: "Start date",
						type: "datetime",
						required: !0
					},
					{
						fieldname: "goal",
						label: "Goal",
						type: "textarea",
						wide: !0,
						placeholder: "What this campaign is for"
					},
					{
						fieldname: "end_date",
						label: "End date",
						type: "datetime",
						required: !0
					}
				]
			},
			{
				title: "Budget",
				fields: [{
					fieldname: "budget",
					label: "Budget",
					type: "number"
				}, {
					fieldname: "lead_goal",
					label: "Lead goal",
					type: "number",
					description: "Target number of leads for this campaign."
				}]
			},
			{
				title: "UTM tracking",
				hint: "Added to every link in this campaign’s social posts. Leave any of them empty to skip it.",
				fields: [
					{
						fieldname: "utm_source",
						label: "UTM source",
						type: "data",
						placeholder: "Platform name per post"
					},
					{
						fieldname: "utm_medium",
						label: "UTM medium",
						type: "data"
					},
					{
						fieldname: "utm_campaign",
						label: "UTM campaign",
						type: "data",
						placeholder: "Campaign name, URL-safe"
					},
					{
						fieldname: "utm_term",
						label: "UTM term",
						type: "data"
					}
				]
			},
			{
				title: "First comment",
				fields: [{
					fieldname: "first_comment_template",
					label: "First-comment template",
					type: "textarea",
					wide: !0,
					description: "Posted as the first comment on each social post (Meta only). Variables: {hashtags}, {campaign_name}, {link}."
				}]
			},
			{
				title: "Recurrence",
				fields: [
					{
						fieldname: "recurrence_pattern",
						label: "Repeat every",
						type: "select",
						options: [
							"",
							"Daily",
							"Weekly",
							"Monthly"
						]
					},
					{
						fieldname: "recurrence_interval",
						label: "Interval",
						type: "number",
						showIf: s,
						description: "e.g. 2 with Weekly is every other week."
					},
					{
						fieldname: "recurrence_end_at",
						label: "Repeat until",
						type: "datetime",
						showIf: s
					}
				]
			}
		], l = [{
			later: !1,
			label: "Send now",
			hint: "Starts as soon as you launch"
		}, {
			later: !0,
			label: "Schedule for later",
			hint: "Pick a date and time"
		}], u = [
			{
				fieldname: "recipient_count",
				label: "Recipients"
			},
			{
				fieldname: "sent_count",
				label: "Sent"
			},
			{
				fieldname: "delivered_count",
				label: "Delivered"
			},
			{
				fieldname: "failed_count",
				label: "Failed"
			},
			{
				fieldname: "retry_count",
				label: "Retries"
			}
		], d = [{
			fieldname: "delivery_engine",
			label: "Delivery engine",
			type: "select",
			options: ["Standard", "AWS"]
		}, {
			fieldname: "use_batched_enqueue",
			label: "Send in batches",
			type: "check"
		}], f = [
			{
				channel: "WhatsApp",
				hint: "Approved WhatsApp template message",
				icon: Oj,
				fields: [
					{
						fieldname: "whatsapp_account",
						label: "Send from",
						type: "link",
						doctype: "WhatsApp Account",
						required: !0
					},
					{
						fieldname: "whatsapp_template",
						label: "Template",
						type: "link",
						doctype: "WhatsApp Templates",
						required: !0
					},
					{
						fieldname: "variable_type",
						label: "Variables",
						type: "select",
						options: [
							"",
							"Common",
							"Unique"
						]
					},
					{
						fieldname: "from_number",
						label: "From number · optional",
						type: "data"
					}
				],
				more: [
					{
						fieldname: "attach",
						label: "Attachment URL",
						type: "data"
					},
					{
						fieldname: "offer_expires_at",
						label: "Offer expires at",
						type: "datetime"
					},
					{
						fieldname: "coupon_code",
						label: "Coupon code",
						type: "data"
					},
					{
						fieldname: "tap_target_url",
						label: "Tap link URL",
						type: "data"
					},
					{
						fieldname: "tap_target_title",
						label: "Tap link title",
						type: "data"
					},
					{
						fieldname: "is_mpm",
						label: "Multi-product message",
						type: "check"
					},
					{
						fieldname: "mpm_header",
						label: "Product message header",
						type: "data",
						showIf: (e) => e.is_mpm
					},
					{
						fieldname: "thumbnail_product_retailer_id",
						label: "Thumbnail product ID",
						type: "data",
						showIf: (e) => e.is_mpm
					},
					{
						fieldname: "is_carousel_template",
						label: "Carousel template",
						type: "check"
					},
					{
						fieldname: "carousel_catalog",
						label: "Carousel catalog",
						type: "link",
						doctype: "Meta Product Catalog",
						showIf: (e) => e.is_carousel_template
					},
					{
						fieldname: "is_lead_automation_broadcast",
						label: "Lead automation broadcast",
						type: "check"
					},
					{
						fieldname: "lead_automation_rule",
						label: "Lead automation rule",
						type: "link",
						doctype: "Messaging Automation",
						showIf: (e) => e.is_lead_automation_broadcast
					}
				],
				stats: [...u, {
					fieldname: "read_count",
					label: "Read"
				}]
			},
			{
				channel: "Email",
				hint: "Email from one of your mail accounts",
				icon: zO,
				fields: [
					{
						fieldname: "email_account",
						label: "Send from",
						type: "link",
						doctype: "Email Account",
						query: "msuite_campaigns.broadcast.api.v1.broadcast.sending_email_accounts",
						required: !0
					},
					{
						fieldname: "email_template",
						label: "Template",
						type: "link",
						doctype: "Email Template",
						filters: { enabled: 1 },
						required: !0
					},
					{
						fieldname: "subject_override",
						label: "Subject · optional",
						type: "data",
						placeholder: "Uses the template subject"
					},
					{
						fieldname: "from_name",
						label: "Sender name · optional",
						type: "data",
						placeholder: "Account default"
					}
				],
				stats: [
					...u,
					{
						fieldname: "opened_count",
						label: "Opened"
					},
					{
						fieldname: "clicked_count",
						label: "Clicked"
					},
					{
						fieldname: "bounced_count",
						label: "Bounced"
					},
					{
						fieldname: "unsubscribed_count",
						label: "Unsubscribed"
					}
				]
			},
			{
				channel: "SMS",
				hint: "Text message",
				icon: kj,
				fields: [{
					fieldname: "sms_account",
					label: "Send from",
					type: "link",
					doctype: "SMS Account",
					required: !0
				}, {
					fieldname: "sms_template",
					label: "Template",
					type: "link",
					doctype: "SMS Template",
					required: !0
				}],
				stats: [
					...u,
					{
						fieldname: "estimated_credits",
						label: "Estimated credits"
					},
					{
						fieldname: "actual_credits",
						label: "Credits used"
					}
				]
			}
		], p = {
			Draft: "gray",
			Scheduled: "blue",
			Queued: "blue",
			"In Progress": "orange",
			Paused: "orange",
			Completed: "green",
			"Partially Failed": "orange",
			Failed: "red",
			Cancelled: "gray"
		}, m = /* @__PURE__ */ B({
			props: {
				fields: Array,
				row: Object,
				disabled: Boolean
			},
			setup(e) {
				function t(t) {
					let n = {
						label: __(t.label),
						disabled: e.disabled,
						placeholder: t.placeholder ? __(t.placeholder) : void 0,
						required: t.required,
						description: t.description ? __(t.description) : void 0
					}, r = (n) => e.row[t.fieldname] = n, i = e.row[t.fieldname];
					switch (t.type) {
						case "link": return Q(Tj, {
							...n,
							doctype: t.doctype,
							query: t.query,
							filters: t.filters,
							modelValue: i || "",
							placeholder: __("Select {0}", [__(t.doctype)]),
							"onUpdate:modelValue": r
						});
						case "select": return Q(hw, {
							...n,
							type: "select",
							options: t.options,
							modelValue: i || "",
							"onUpdate:modelValue": r
						});
						case "check": return Q("div", { class: "flex h-full items-end pb-1.5" }, [Q(kb, {
							label: n.label,
							disabled: e.disabled,
							modelValue: !!i,
							"onUpdate:modelValue": (e) => r(+!!e)
						})]);
						case "datetime": return Q("div", { class: "flex flex-col gap-1.5" }, [
							Q("label", { class: "text-xs text-ink-gray-5" }, [n.label, t.required && Q("span", { class: "text-ink-red-3" }, " *")]),
							Q(mw, {
								modelValue: i || "",
								disabled: e.disabled,
								placeholder: __("Pick date and time"),
								min: Se.value,
								error: !e.disabled && we(i) ? __("Pick a time in the future") : void 0,
								"onUpdate:modelValue": r
							}),
							n.description && Q("p", { class: "text-xs text-ink-gray-5" }, n.description)
						]);
						case "textarea": return Q(hw, {
							...n,
							type: "textarea",
							rows: t.rows || 3,
							modelValue: i || "",
							"onUpdate:modelValue": r
						});
						case "number": return Q(hw, {
							...n,
							type: "number",
							modelValue: i ?? "",
							"onUpdate:modelValue": (e) => r(e === "" || e === null ? null : Number(e))
						});
						default: return Q(hw, {
							...n,
							modelValue: i || "",
							"onUpdate:modelValue": r
						});
					}
				}
				return () => Q("div", { class: "grid grid-cols-1 gap-4 sm:grid-cols-2" }, e.fields.filter((t) => !t.showIf || t.showIf(e.row)).map((e) => e.wide ? Q("div", { class: "sm:col-span-2" }, [t(e)]) : t(e)));
			}
		}), h = Gv(), { $dialog: g } = UO(), _ = Z(() => t.docname === "new"), v = /* @__PURE__ */ F(!0), y = /* @__PURE__ */ F(""), b = /* @__PURE__ */ F(!1), x = /* @__PURE__ */ F(null), S = /* @__PURE__ */ F([]), C = /* @__PURE__ */ F(""), w = null, T = /* @__PURE__ */ F(null), E = /* @__PURE__ */ qt({
			title: "",
			campaign: "",
			description: "",
			status: "Draft",
			recipient_source: "Recipient List",
			recipient_list: "",
			reference_doctype: "",
			schedule_mode: FM,
			scheduled_time: "",
			launched_at: "",
			total_recipients: 0,
			launch_error: "",
			template_variable_map: [],
			products: [],
			legacy_doctype: "",
			legacy_name: ""
		}), D = /* @__PURE__ */ qt(Object.fromEntries(f.map((e) => [e.channel, {
			enabled: !1,
			channel: e.channel,
			status: "Draft",
			delivery_engine: "Standard"
		}]))), ee = /* @__PURE__ */ F(null), O = Z(() => f.filter((e) => D[e.channel].enabled || ee.value?.includes(e.channel.toLowerCase()))), k = Z(() => O.value.length === 1);
		z(() => [k.value, v.value], () => {
			if (!k.value || v.value) return;
			let e = D[O.value[0].channel];
			!e.enabled && be.value && (e.enabled = !0);
		});
		let A = /* @__PURE__ */ F([]), te = /* @__PURE__ */ qt({
			name: "",
			address: ""
		}), ne = Z(() => {
			let e = ke().map((e) => e.channel);
			return e.length === 1 && e[0] === "Email" ? __("Email address") : e.length && !e.includes("Email") ? __("Phone number") : __("Email or phone number");
		});
		function re() {
			let e = te.address.trim();
			if (e) {
				if (A.value.some((t) => t.address.toLowerCase() === e.toLowerCase())) {
					iO.error(__("{0} is already added.", [e]));
					return;
				}
				A.value.push({
					recipient_name: te.name.trim(),
					address: e
				}), te.name = "", te.address = "";
			}
		}
		let ie = /* @__PURE__ */ F([]), j = /* @__PURE__ */ F(0), ae = /* @__PURE__ */ F(!1);
		async function oe() {
			let e = !_.value && ke().some((e) => D[e.channel].status !== "Draft");
			ae.value = e, ie.value = [], j.value = 0;
			try {
				if (e) {
					let e = await OE(LM, {
						name: t.docname,
						length: zM
					});
					ie.value = (e?.rows || []).map((e) => ({
						name: e.recipient_name,
						address: e.address,
						channel: e.channel,
						status: e.status,
						failure_reason: e.failure_reason,
						opened_at: e.opened_at || e.read_at
					})), j.value = e?.total || ie.value.length;
					return;
				}
				if (E.recipient_source !== "Recipient List" || !E.recipient_list) return;
				let n = E.recipient_list, r = await OE("frappe.client.get_list", {
					doctype: "Recipient Contact",
					parent: "Recipient List",
					filters: {
						parent: n,
						parenttype: "Recipient List"
					},
					fields: [
						"full_name",
						"phone_e164",
						"raw_phone",
						"email_normalized",
						"raw_email"
					],
					order_by: "idx asc",
					limit_page_length: zM
				});
				if (n !== E.recipient_list) return;
				ie.value = (r || []).map((e) => ({
					name: e.full_name,
					phone: e.phone_e164 || e.raw_phone,
					email: e.email_normalized || e.raw_email
				})), j.value = x.value ?? ie.value.length;
			} catch {
				ie.value = [];
			}
		}
		let se = Z(() => O.value.filter((e) => !D[e.channel].enabled)), ce = Z(() => se.value.map((e) => ({
			label: __(e.channel),
			onClick: () => D[e.channel].enabled = !0
		}))), le = /* @__PURE__ */ qt({});
		function ue(e, t) {
			return !!le[`${e}:${t}`];
		}
		function de(e, t) {
			le[`${e}:${t}`] = !ue(e, t);
		}
		function fe(e) {
			E.schedule_mode = e ? IM : FM;
		}
		let pe = /* @__PURE__ */ qt({
			open: !1,
			saving: !1,
			error: "",
			values: {}
		});
		async function me() {
			let e = pe.values;
			if (!e.campaign_name?.trim()) {
				pe.error = __("Give the campaign a name.");
				return;
			}
			pe.saving = !0, pe.error = "";
			try {
				let t = await OE("frappe.client.insert", { doc: {
					doctype: "Marketing Campaign",
					...Object.fromEntries(Object.entries(e).map(([e, t]) => [e, t === "" ? null : t])),
					campaign_name: e.campaign_name.trim()
				} });
				E.campaign = t.name, pe.open = !1, iO.success(__("Campaign {0} created", [t.campaign_name]));
			} catch (e) {
				pe.error = e.messages?.[0] || __("Could not create the campaign");
			} finally {
				pe.saving = !1;
			}
		}
		let he = Z(() => {
			if (E.recipient_source === "Individual") {
				let e = A.value.length;
				return e ? e === 1 ? __("1 person") : __("{0} people", [e]) : __("No one yet");
			}
			return E.recipient_list ? x.value === null ? E.recipient_list : x.value === 1 ? __("1 contact") : __("{0} contacts", [x.value]) : __("No one yet");
		}), ge = /* @__PURE__ */ F(!1);
		jj(() => ge.value && be.value);
		let N = !1;
		z([
			E,
			D,
			A,
			b
		], () => {
			N && (ge.value = !0);
		}, { deep: !0 });
		function _e() {
			N = !1, ge.value = !1, L(() => N = !0);
		}
		async function ve() {
			try {
				let e = await OE(RM);
				ee.value = e?.channels || [];
			} catch {
				ee.value = [];
			}
		}
		ve();
		let ye = Z(() => !_.value && !v.value && T.value && !be.value), be = Z(() => _.value || i.includes(E.status)), xe = Z(() => E.schedule_mode === IM ? [{
			fieldname: "scheduled_time",
			label: "Send at (empty: right away)",
			type: "datetime"
		}] : []), Se = /* @__PURE__ */ F(MO()), Ce = setInterval(() => Se.value = MO(), 6e4);
		Wi(() => clearInterval(Ce));
		function we(e) {
			return e ? String(e).replace("T", " ").slice(0, 19).padEnd(19, ":00") <= MO() : !1;
		}
		let Te = Z(() => E.schedule_mode === IM ? ke().some((e) => D[e.channel].scheduled_time) : b.value), Ee = Z(() => __("Launch Broadcast")), De = Z(() => [{
			label: __("Broadcasts"),
			route: { name: "Broadcasts" }
		}, { label: _.value ? __("New Broadcast") : E.title || t.docname }]);
		function Oe(e) {
			return p[e] || "gray";
		}
		function ke() {
			return f.filter((e) => D[e.channel].enabled);
		}
		function Ae(e) {
			let t = D[e].status;
			return be.value && (!t || i.includes(t));
		}
		function je(e) {
			return !!D[e].name && !Ae(e);
		}
		function Me(e) {
			b.value = e, e || (E.scheduled_time = "");
		}
		function Ne(e) {
			E.reference_doctype = e || "", E.template_variable_map = E.template_variable_map.filter((e) => e.fill_type === NM);
		}
		let Pe = Z(() => [
			{
				label: "",
				value: ""
			},
			{
				label: __("Fixed text"),
				value: PM
			},
			...S.value.filter((e) => e.value)
		]);
		function Fe(e, t) {
			t === PM ? (e.fill_type = NM, e.field = "") : (e.fill_type = MM, e.field = t, e.value = "");
		}
		function Ie(e) {
			return e.fill_type === NM ? !!(e.value || "").trim() : !!e.field;
		}
		function Le() {
			let e = C.value.trim();
			e && (E.products.some((t) => t.item_code === e) || E.products.push({ item_code: e }), C.value = "");
		}
		function Re(e) {
			return {
				enabled: !1,
				channel: e,
				status: "Draft",
				delivery_engine: "Standard"
			};
		}
		function ze(e) {
			w = e, T.value = e;
			for (let t of Object.keys(E)) e[t] !== void 0 && e[t] !== null && (E[t] = e[t]);
			E.template_variable_map = (e.template_variable_map || []).map(({ variable: e, fill_type: t, field: n, value: r }) => ({
				variable: e,
				fill_type: t || MM,
				field: n || "",
				value: r || ""
			})), E.products = (e.products || []).map(({ item_code: e }) => ({ item_code: e }));
			for (let t of f) {
				let n = (e.channels || []).find((e) => e.channel === t.channel);
				D[t.channel] = n ? {
					...n,
					enabled: !0
				} : Re(t.channel);
			}
			b.value = !!E.scheduled_time, _e();
		}
		async function Be({ silent: e = !1 } = {}) {
			if (_.value) {
				v.value = !1;
				return;
			}
			e || (v.value = !0);
			try {
				ze(await OE("frappe.client.get", {
					doctype: AM,
					name: t.docname
				}));
			} catch (e) {
				iO.error(e.messages?.[0] || __("Could not load the broadcast"));
			} finally {
				v.value = !1;
			}
		}
		Be().then(() => _.value && _e()), z(() => [E.recipient_source, E.recipient_list], async ([e, t]) => {
			if (x.value = null, e !== "Recipient List" || !t) return;
			let n = await OE("frappe.client.get_value", {
				doctype: "Recipient List",
				filters: { name: t },
				fieldname: "total_contacts"
			});
			x.value = n?.total_contacts ?? null, !ae.value && t === E.recipient_list && (j.value = x.value ?? j.value);
		}, { immediate: !0 }), z(() => [
			v.value,
			E.recipient_source,
			E.recipient_list,
			E.status
		], () => {
			v.value || oe();
		}, { immediate: !0 }), z(() => E.reference_doctype, async (e) => {
			if (S.value = [], !e) return;
			let t = await OE("crm.api.doc.get_fields", { doctype: e });
			S.value = [
				{
					label: "",
					value: ""
				},
				{
					label: __("ID (name)"),
					value: "name"
				},
				...t.map((e) => ({
					label: `${__(e.label || e.fieldname)} (${e.fieldname})`,
					value: e.fieldname
				}))
			];
		}, { immediate: !0 });
		let Ve = /* @__PURE__ */ F(!1);
		function He(e) {
			let t = (e.variable || "").trim(), n = e.fill_type === NM;
			return t && n && !(e.value || "").trim() ? "value" : t && !n && !e.field ? "field" : !t && (n || e.field) ? "variable" : "";
		}
		function Ue() {
			for (let e of E.template_variable_map) {
				let t = He(e);
				if (t === "field") return __("Pick a field for {0}.", [e.variable.trim()]);
				if (t === "value") return __("Enter the text for {0}.", [e.variable.trim()]);
				if (t === "variable") return __("Name the variable in each Template variables row.");
			}
			return "";
		}
		let We = /* @__PURE__ */ qt({
			open: !1,
			loading: !1,
			error: "",
			email: null,
			sample: 0,
			total: 0
		});
		function Ge() {
			We.open = !0, qe(0);
		}
		function Ke(e) {
			let t = e.map((e) => `${BM} ${e} ${VM}`).join(", ");
			return __("Not filled for this recipient, so it shows as written: {0}. Fill it under Template variables, or add a column with this name to the recipient list.", [t]);
		}
		async function qe(e) {
			We.loading = !0, We.error = "";
			try {
				let t = await OE("msuite_campaigns.broadcast.api.v1.broadcast.preview_email", {
					doc: JSON.stringify(Ye()),
					individual_rows: JSON.stringify(E.recipient_source === "Individual" ? A.value : []),
					sample: e
				});
				We.email = t, We.sample = t.sample, We.total = t.total;
			} catch (e) {
				We.error = e.messages?.[0] || __("Could not build the preview");
			} finally {
				We.loading = !1;
			}
		}
		function Je() {
			if (!E.title?.trim()) return __("Give the broadcast a title.");
			if (E.recipient_source === "Recipient List" && !E.recipient_list) return __("Pick a recipient list.");
			let e = ke();
			if (!e.length) return __("Turn on at least one channel.");
			for (let t of e) for (let e of t.fields.filter((e) => e.required)) if (!D[t.channel][e.fieldname]) return __("{0}: fill in {1}.", [__(t.channel), __(e.label)]);
			let t = Ue();
			if (t) return Ve.value = !0, t;
			if (E.schedule_mode === FM && b.value && !E.scheduled_time) return __("Pick when to send it, or choose Send now.");
			if (E.schedule_mode === FM && b.value && we(E.scheduled_time)) return __("Pick a time in the future");
			if (E.schedule_mode === IM) {
				let t = e.find((e) => Ae(e.channel) && we(D[e.channel].scheduled_time));
				if (t) return __("{0}: pick a time in the future.", [__(t.channel)]);
			}
			return "";
		}
		function Ye() {
			let e = E.schedule_mode === FM, t = ke().map((t, n) => {
				let { enabled: r, ...i } = D[t.channel];
				return {
					...i,
					doctype: "Broadcast Channel",
					idx: n + 1,
					scheduled_time: e ? null : i.scheduled_time || null
				};
			});
			return {
				...w || {},
				doctype: AM,
				title: E.title,
				campaign: E.campaign || null,
				description: E.description,
				recipient_source: E.recipient_source,
				recipient_list: E.recipient_source === "Recipient List" ? E.recipient_list : null,
				reference_doctype: E.reference_doctype || null,
				schedule_mode: E.schedule_mode,
				scheduled_time: e ? b.value ? E.scheduled_time : null : E.scheduled_time,
				template_variable_map: E.template_variable_map.filter((e) => e.variable?.trim() && Ie(e)).map((e) => ({
					...e,
					doctype: "Broadcast Template Variable"
				})),
				products: E.products.map((e) => ({
					...e,
					doctype: "Broadcast Product"
				})),
				channels: t,
				..._.value && { status: "Draft" }
			};
		}
		function Xe() {
			if (!E.title?.trim()) return __("Give the broadcast a title.");
			let e = Ue();
			return e && (Ve.value = !0), e;
		}
		async function Ze(e = Je) {
			let t = e();
			if (t) return iO.error(t), "";
			let n = await OE(_.value ? "frappe.client.insert" : "frappe.client.save", { doc: Ye() });
			return ze(n), n.name;
		}
		function Qe(e) {
			_.value && h.replace({
				name: "Broadcast",
				params: { docname: e }
			});
		}
		async function $e() {
			y.value = "save";
			try {
				let e = await Ze(Xe);
				if (!e) return;
				iO.success(__("Draft saved")), Qe(e);
			} catch (e) {
				iO.error(e.messages?.[0] || __("Could not save the broadcast"));
			} finally {
				y.value = "";
			}
		}
		async function et() {
			y.value = "launch";
			try {
				let e = await Ze();
				if (!e) return;
				try {
					await OE(jM, {
						name: e,
						individual_rows: E.recipient_source === "Individual" ? JSON.stringify(A.value) : "[]"
					});
				} catch (t) {
					iO.error(t.messages?.[0] || __("Saved, but could not launch the broadcast")), Qe(e);
					return;
				}
				let t = await OE("frappe.client.get", {
					doctype: AM,
					name: e
				});
				ze(t), t.launch_error ? iO.error(t.launch_error) : (t.channels || []).some((e) => e.status === "Draft") ? iO.warning(__("No reachable recipients were found for one or more channels, so they stay in Draft.")) : iO.success(__("Broadcast launched to {0} recipients", [t.total_recipients || 0])), Qe(e);
			} catch (e) {
				iO.error(e.messages?.[0] || __("Could not save the broadcast"));
			} finally {
				y.value = "";
			}
		}
		function tt() {
			let e = Je() || (E.recipient_source === "Individual" && !A.value.length ? __("Add at least one person to send to.") : "");
			if (e) {
				iO.error(e);
				return;
			}
			let t = E.recipient_source === "Recipient List" ? x.value ? x.value === 1 ? __("It goes to the 1 contact in {0}.", [E.recipient_list]) : __("It goes to the {0} contacts in {1}.", [x.value, E.recipient_list]) : __("It goes to everyone in {0}.", [E.recipient_list]) : A.value.length === 1 ? __("It goes to the 1 person you added.") : __("It goes to the {0} people you added.", [A.value.length]);
			g({
				title: __("Launch this broadcast?"),
				message: Te.value ? `${t} ${__("It goes out at the scheduled time.")}` : `${t} ${__("It goes out right away.")}`,
				size: "sm",
				actions: [{
					label: __("Cancel"),
					onClick: ({ close: e }) => e()
				}, {
					label: __("Launch"),
					variant: "solid",
					onClick: ({ close: e }) => {
						e(), et();
					}
				}]
			});
		}
		return (e, t) => {
			let i = Qi("Button");
			return ye.value ? (U(), G(Rk, {
				key: 0,
				broadcast: T.value,
				onReload: t[0] ||= (e) => Be({ silent: !0 })
			}, null, 8, ["broadcast"])) : (U(), W(H, { key: 1 }, [
				q(du, null, {
					"left-header": R(() => [K("div", Mj, [q(I(BD), { items: De.value }, null, 8, ["items"]), _.value || ge.value ? (U(), G(I(iD), {
						key: 0,
						variant: "subtle",
						label: e.__("Not saved")
					}, null, 8, ["label"])) : (U(), G(I(iD), {
						key: 1,
						variant: "subtle",
						theme: Oe(E.status),
						label: e.__(E.status)
					}, null, 8, ["theme", "label"]))])]),
					"right-header": R(() => [be.value ? (U(), W(H, { key: 0 }, [q(i, {
						label: e.__("Save Draft"),
						loading: y.value === "save",
						disabled: !!y.value,
						onClick: t[1] ||= (e) => $e()
					}, null, 8, [
						"label",
						"loading",
						"disabled"
					]), q(i, {
						variant: "solid",
						label: Ee.value,
						loading: y.value === "launch",
						disabled: !!y.value,
						onClick: tt
					}, null, 8, [
						"label",
						"loading",
						"disabled"
					])], 64)) : Y("", !0)]),
					_: 1
				}),
				K("div", Nj, [v.value ? (U(), W("div", Pj, [q(I(Qv), { class: "size-5" })])) : (U(), W("div", Fj, [K("div", Ij, [
					E.launch_error ? (U(), W("div", Lj, P(E.launch_error), 1)) : Y("", !0),
					K("div", Rj, [K("label", zj, [ps(P(e.__("Broadcast title")) + " ", 1), t[14] ||= K("span", { class: "text-ink-red-3" }, "*", -1)]), q(I(Py), {
						modelValue: E.title,
						"onUpdate:modelValue": t[2] ||= (e) => E.title = e,
						size: "xl",
						class: "text-xl",
						placeholder: e.__("e.g. Diwali offer"),
						disabled: !be.value
					}, null, 8, [
						"modelValue",
						"placeholder",
						"disabled"
					])]),
					q(I(Ej), {
						step: 1,
						title: e.__("Recipients")
					}, {
						aside: R(() => [K("span", Bj, P(he.value), 1)]),
						default: R(() => [
							K("div", Vj, [q(I(hw), {
								modelValue: E.recipient_source,
								"onUpdate:modelValue": t[3] ||= (e) => E.recipient_source = e,
								type: "select",
								label: e.__("Recipients from"),
								options: r,
								disabled: !be.value
							}, null, 8, [
								"modelValue",
								"label",
								"disabled"
							]), E.recipient_source === "Recipient List" ? (U(), G(Tj, {
								key: 0,
								modelValue: E.recipient_list,
								"onUpdate:modelValue": t[4] ||= (e) => E.recipient_list = e,
								doctype: "Recipient List",
								label: e.__("Recipient List"),
								placeholder: e.__("Select a list"),
								disabled: !be.value,
								required: ""
							}, null, 8, [
								"modelValue",
								"label",
								"placeholder",
								"disabled"
							])) : Y("", !0)]),
							E.recipient_source === "Recipient List" && ie.value.length ? (U(), W("div", Hj, [K("div", Uj, [K("div", Wj, [
								K("span", null, P(e.__("Name")), 1),
								K("span", null, P(e.__("Phone")), 1),
								K("span", null, P(e.__("Email")), 1)
							]), K("div", Gj, [(U(!0), W(H, null, ia(ie.value, (e, t) => (U(), W("div", {
								key: t,
								class: "grid grid-cols-[minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,2fr)] items-center gap-3 border-t border-outline-gray-1 px-3 py-2 text-base text-ink-gray-8"
							}, [
								K("span", Kj, P(e.name || "—"), 1),
								K("span", qj, P(e.phone || "—"), 1),
								K("span", Jj, P(e.email || "—"), 1)
							]))), 128))])]), j.value > ie.value.length ? (U(), W("p", Yj, P(e.__("Showing the first {0} of {1}.", [ie.value.length, j.value])), 1)) : Y("", !0)])) : Y("", !0),
							E.recipient_source === "Individual" ? (U(), W("div", Xj, [
								be.value ? (U(), W("div", Zj, [
									q(I(hw), {
										modelValue: te.name,
										"onUpdate:modelValue": t[5] ||= (e) => te.name = e,
										placeholder: e.__("Name (optional)"),
										onKeydown: Kl(Wl(re, ["prevent"]), ["enter"])
									}, null, 8, [
										"modelValue",
										"placeholder",
										"onKeydown"
									]),
									q(I(hw), {
										modelValue: te.address,
										"onUpdate:modelValue": t[6] ||= (e) => te.address = e,
										placeholder: ne.value,
										onKeydown: Kl(Wl(re, ["prevent"]), ["enter"])
									}, null, 8, [
										"modelValue",
										"placeholder",
										"onKeydown"
									]),
									q(i, {
										label: e.__("Add"),
										onClick: re
									}, null, 8, ["label"])
								])) : Y("", !0),
								A.value.length ? (U(), W("div", Qj, [(U(!0), W(H, null, ia(A.value, (e, t) => (U(), W("div", {
									key: e.address,
									class: "flex items-center gap-3 px-3 py-2 text-base"
								}, [K("span", $j, [ps(P(e.recipient_name || e.address) + " ", 1), e.recipient_name ? (U(), W("span", eM, " · " + P(e.address), 1)) : Y("", !0)]), be.value ? (U(), G(i, {
									key: 0,
									variant: "ghost",
									icon: "x",
									onClick: (e) => A.value.splice(t, 1)
								}, null, 8, ["onClick"])) : Y("", !0)]))), 128))])) : Y("", !0),
								K("p", tM, P(e.__("They are sent with the launch and are not saved with the draft.")), 1)
							])) : Y("", !0)
						]),
						_: 1
					}, 8, ["title"]),
					q(I(Ej), {
						step: 2,
						title: e.__("Channels")
					}, {
						aside: R(() => [be.value && se.value.length ? (U(), G(I(jD), {
							key: 0,
							options: ce.value
						}, {
							default: R(() => [q(i, { label: e.__("Add channel") }, {
								prefix: R(() => [q(I(fu), { class: "size-4" })]),
								_: 1
							}, 8, ["label"])]),
							_: 1
						}, 8, ["options"])) : Y("", !0)]),
						default: R(() => [ee.value && !O.value.length ? (U(), W("p", nM, P(e.__("No broadcast channel is included in your plan.")), 1)) : ke().length ? Y("", !0) : (U(), W("p", rM, P(e.__("Add a channel to choose what people get.")), 1)), (U(!0), W(H, null, ia(ke(), (r, a) => (U(), W("div", {
							key: r.channel,
							class: "rounded-lg border border-outline-gray-2"
						}, [K("div", iM, [
							K("span", aM, [(U(), G(ea(r.icon), { class: "size-4 text-ink-gray-8" }))]),
							K("span", oM, P(e.__(r.channel)), 1),
							r.channel === "Email" ? (U(), G(i, {
								key: 0,
								label: e.__("Preview"),
								disabled: !D.Email.email_template,
								tooltip: D.Email.email_template ? "" : e.__("Pick a template first"),
								onClick: Ge
							}, {
								prefix: R(() => [q(I(Bk), { class: "size-4" })]),
								_: 1
							}, 8, [
								"label",
								"disabled",
								"tooltip"
							])) : Y("", !0),
							!k.value && !je(r.channel) && be.value ? (U(), G(i, {
								key: 1,
								variant: "ghost",
								"aria-label": e.__("Remove {0}", [e.__(r.channel)]),
								onClick: (e) => D[r.channel].enabled = !1
							}, {
								default: R(() => [q(I(Aj), { class: "size-4" })]),
								_: 1
							}, 8, ["aria-label", "onClick"])) : Y("", !0)
						]), K("div", sM, [
							q(I(m), {
								fields: r.fields,
								row: D[r.channel],
								disabled: !Ae(r.channel)
							}, null, 8, [
								"fields",
								"row",
								"disabled"
							]),
							q(I(m), {
								fields: xe.value,
								row: D[r.channel],
								disabled: !Ae(r.channel)
							}, null, 8, [
								"fields",
								"row",
								"disabled"
							]),
							a === 0 ? (U(), W("div", cM, [
								q(Tj, {
									modelValue: E.reference_doctype,
									doctype: "DocType",
									filters: { name: ["in", n] },
									label: e.__("Fill template variables from records · optional"),
									placeholder: e.__("e.g. CRM Lead"),
									disabled: !be.value,
									"onUpdate:modelValue": Ne
								}, null, 8, [
									"modelValue",
									"filters",
									"label",
									"placeholder",
									"disabled"
								]),
								(U(!0), W(H, null, ia(E.template_variable_map, (t, n) => (U(), W("div", {
									key: n,
									class: "flex items-start gap-2"
								}, [
									q(I(hw), {
										modelValue: t.variable,
										"onUpdate:modelValue": (e) => t.variable = e,
										class: "flex-1",
										label: n === 0 ? e.__("Variable") : "",
										placeholder: e.__("e.g. 1"),
										disabled: !be.value,
										error: Ve.value && He(t) === "variable" ? e.__("Name the variable") : void 0
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"label",
										"placeholder",
										"disabled",
										"error"
									]),
									q(I(hw), {
										modelValue: t.fill_type === NM ? PM : t.field,
										class: "flex-1",
										type: "select",
										label: n === 0 ? e.__("Fill with") : "",
										options: Pe.value,
										disabled: !be.value,
										error: Ve.value && He(t) === "field" ? e.__("Pick a field or Fixed text") : void 0,
										"onUpdate:modelValue": (e) => Fe(t, e)
									}, null, 8, [
										"modelValue",
										"label",
										"options",
										"disabled",
										"error",
										"onUpdate:modelValue"
									]),
									t.fill_type === NM ? (U(), G(I(hw), {
										key: 0,
										modelValue: t.value,
										"onUpdate:modelValue": (e) => t.value = e,
										class: "flex-1",
										label: n === 0 ? e.__("Text") : "",
										placeholder: e.__("Same for everyone"),
										disabled: !be.value,
										error: Ve.value && He(t) === "value" ? e.__("Enter the text") : void 0
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"label",
										"placeholder",
										"disabled",
										"error"
									])) : Y("", !0),
									be.value ? (U(), G(i, {
										key: 1,
										variant: "ghost",
										class: M(n === 0 && "mt-[22px]"),
										"aria-label": e.__("Remove"),
										onClick: (e) => E.template_variable_map.splice(n, 1)
									}, {
										default: R(() => [q(I(PO), { class: "size-4" })]),
										_: 1
									}, 8, [
										"class",
										"aria-label",
										"onClick"
									])) : Y("", !0)
								]))), 128)),
								be.value ? (U(), G(i, {
									key: 0,
									class: "self-start",
									label: e.__("Add variable"),
									onClick: t[7] ||= (e) => E.template_variable_map.push({
										variable: "",
										fill_type: MM,
										field: "",
										value: ""
									})
								}, {
									prefix: R(() => [q(I(fu), { class: "size-4" })]),
									_: 1
								}, 8, ["label"])) : Y("", !0)
							])) : Y("", !0),
							K("div", lM, [r.more ? (U(), G(i, {
								key: 0,
								label: e.__("More options"),
								onClick: (e) => de(r.channel, "more")
							}, {
								prefix: R(() => [q(I(Dj), { class: M(["size-4 transition-transform", ue(r.channel, "more") && "rotate-90"]) }, null, 8, ["class"])]),
								_: 2
							}, 1032, ["label", "onClick"])) : Y("", !0), q(i, {
								label: e.__("Delivery settings"),
								onClick: (e) => de(r.channel, "delivery")
							}, {
								prefix: R(() => [q(I(Dj), { class: M(["size-4 transition-transform", ue(r.channel, "delivery") && "rotate-90"]) }, null, 8, ["class"])]),
								_: 2
							}, 1032, ["label", "onClick"])]),
							r.more && ue(r.channel, "more") ? (U(), W("div", uM, [q(I(m), {
								fields: r.more,
								row: D[r.channel],
								disabled: !Ae(r.channel)
							}, null, 8, [
								"fields",
								"row",
								"disabled"
							]), r.channel === "WhatsApp" ? (U(), W("div", dM, [
								K("span", fM, P(e.__("Products · optional")), 1),
								K("div", pM, [(U(!0), W(H, null, ia(E.products, (t, n) => (U(), W("span", {
									key: n,
									class: "flex items-center gap-1 rounded-full bg-surface-gray-3 py-1 pl-3 pr-1 text-sm text-ink-gray-8"
								}, [ps(P(t.item_code) + " ", 1), be.value ? (U(), G(i, {
									key: 0,
									variant: "ghost",
									size: "sm",
									"aria-label": e.__("Remove"),
									onClick: (e) => E.products.splice(n, 1)
								}, {
									default: R(() => [q(I(PO), { class: "size-3" })]),
									_: 1
								}, 8, ["aria-label", "onClick"])) : Y("", !0)]))), 128))]),
								be.value ? (U(), W("div", mM, [q(I(hw), {
									modelValue: C.value,
									"onUpdate:modelValue": t[8] ||= (e) => C.value = e,
									class: "flex-1",
									placeholder: e.__("Product Retailer ID"),
									onKeydown: Kl(Wl(Le, ["prevent"]), ["enter"])
								}, null, 8, [
									"modelValue",
									"placeholder",
									"onKeydown"
								]), q(i, {
									label: e.__("Add"),
									onClick: Le
								}, null, 8, ["label"])])) : Y("", !0)
							])) : Y("", !0)])) : Y("", !0),
							ue(r.channel, "delivery") ? (U(), W("div", hM, [q(I(m), {
								fields: d,
								row: D[r.channel],
								disabled: !Ae(r.channel)
							}, null, 8, ["row", "disabled"])])) : Y("", !0)
						])]))), 128))]),
						_: 1
					}, 8, ["title"]),
					q(I(Ej), {
						step: 3,
						title: e.__("Schedule")
					}, {
						default: R(() => [
							E.schedule_mode === FM ? (U(), W("div", gM, [(U(), W(H, null, ia(l, (t) => K("button", {
								key: t.later,
								type: "button",
								class: M(["flex items-start gap-3 rounded-lg border px-4 py-3 text-left", b.value === t.later ? "border-outline-gray-5 bg-surface-gray-1" : "border-outline-gray-2 hover:bg-surface-gray-1"]),
								disabled: !be.value,
								onClick: (e) => Me(t.later)
							}, [K("span", { class: M(["mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border", b.value === t.later ? "border-outline-gray-5" : "border-outline-gray-4"]) }, [b.value === t.later ? (U(), W("span", vM)) : Y("", !0)], 2), K("span", null, [K("span", yM, P(e.__(t.label)), 1), K("span", bM, P(e.__(t.hint)), 1)])], 10, _M)), 64))])) : Y("", !0),
							E.schedule_mode === FM && b.value ? (U(), G(I(mw), {
								key: 1,
								modelValue: E.scheduled_time,
								"onUpdate:modelValue": t[9] ||= (e) => E.scheduled_time = e,
								placeholder: e.__("Pick date and time"),
								disabled: !be.value,
								min: Se.value,
								error: be.value && we(E.scheduled_time) ? e.__("Pick a time in the future") : void 0
							}, null, 8, [
								"modelValue",
								"placeholder",
								"disabled",
								"min",
								"error"
							])) : Y("", !0),
							E.schedule_mode === IM ? (U(), W("p", xM, P(e.__("Each channel above has its own send time. Leave one empty to send it right away.")), 1)) : Y("", !0),
							q(I(kb), {
								modelValue: E.schedule_mode === IM,
								label: e.__("Set a different time for each channel"),
								disabled: !be.value,
								"onUpdate:modelValue": fe
							}, null, 8, [
								"modelValue",
								"label",
								"disabled"
							])
						]),
						_: 1
					}, 8, ["title"]),
					E.legacy_doctype || E.legacy_name ? (U(), W("div", SM, P(e.__("Migrated from {0} {1}", [E.legacy_doctype, E.legacy_name])), 1)) : Y("", !0)
				])]))]),
				q(I(QD), {
					open: pe.open,
					"onUpdate:open": t[10] ||= (e) => pe.open = e,
					title: e.__("New campaign"),
					size: "2xl"
				}, {
					default: R(() => [K("div", CM, [(U(), W(H, null, ia(c, (t) => K("div", {
						key: t.title,
						class: "flex flex-col gap-3"
					}, [t.title ? (U(), W("div", wM, [K("div", TM, P(e.__(t.title)), 1), t.hint ? (U(), W("div", EM, P(e.__(t.hint)), 1)) : Y("", !0)])) : Y("", !0), q(I(m), {
						fields: t.fields,
						row: pe.values
					}, null, 8, ["fields", "row"])])), 64)), pe.error ? (U(), W("p", DM, P(pe.error), 1)) : Y("", !0)])]),
					actions: R(() => [q(i, {
						class: "w-full",
						variant: "solid",
						label: e.__("Create"),
						loading: pe.saving,
						onClick: me
					}, null, 8, ["label", "loading"])]),
					_: 1
				}, 8, ["open", "title"]),
				q(AO, {
					open: We.open,
					"onUpdate:open": t[13] ||= (e) => We.open = e,
					title: e.__("Email preview"),
					email: We.email,
					loading: We.loading,
					error: We.error,
					note: We.email && !We.total ? E.recipient_source === "Individual" ? e.__("Add people under Recipients to preview the email as one of them would get it.") : e.__("Pick a recipient list under Recipients to preview the email as one of them would get it.") : ""
				}, {
					before: R(() => [We.email?.unfilled?.length ? (U(), W("div", OM, P(Ke(We.email.unfilled)), 1)) : Y("", !0)]),
					"header-extra": R(() => [We.total > 1 ? (U(), W("div", kM, [
						K("span", null, P(e.__("Recipient {0} of {1}", [We.sample + 1, We.total])), 1),
						q(i, {
							variant: "ghost",
							"aria-label": e.__("Previous recipient"),
							onClick: t[11] ||= (e) => qe(We.sample - 1 + We.total)
						}, {
							default: R(() => [q(I(zk), { class: "size-4" })]),
							_: 1
						}, 8, ["aria-label"]),
						q(i, {
							variant: "ghost",
							"aria-label": e.__("Next recipient"),
							onClick: t[12] ||= (e) => qe(We.sample + 1)
						}, {
							default: R(() => [q(I(Dj), { class: "size-4" })]),
							_: 1
						}, 8, ["aria-label"])
					])) : Y("", !0)]),
					_: 1
				}, 8, [
					"open",
					"title",
					"email",
					"loading",
					"error",
					"note"
				])
			], 64));
		};
	}
}, UM = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" /><path d=\"M3 5V19A9 3 0 0 0 21 19V5\" /><path d=\"M3 12A9 3 0 0 0 21 12\" />"
		});
	}
}, WM = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /><path d=\"M8 13h2\" /><path d=\"M14 13h2\" /><path d=\"M8 17h2\" /><path d=\"M14 17h2\" />"
		});
	}
}, GM = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"M12 3v12\" /><path d=\"m17 8-5-5-5 5\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />"
		});
	}
}, KM = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\" /><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\" />"
		});
	}
}, qM = {
	inheritAttrs: !1,
	render() {
		return Q("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.5",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			...this.$attrs,
			innerHTML: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><circle cx=\"9\" cy=\"7\" r=\"4\" />"
		});
	}
}, JM = { class: "flex items-center gap-2" }, YM = { class: "flex-1 overflow-y-auto" }, XM = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, ZM = {
	key: 1,
	class: "flex flex-col gap-4 px-6 py-5"
}, QM = { class: "flex flex-col gap-4" }, $M = { class: "flex flex-col gap-1.5" }, eN = { class: "text-sm text-ink-gray-6" }, tN = { class: "flex gap-1 rounded-lg bg-surface-gray-2 p-1" }, nN = ["onClick"], rN = { class: "grid grid-cols-1 gap-4 md:grid-cols-2" }, iN = {
	key: 0,
	class: "flex flex-col gap-2"
}, aN = { class: "text-base font-medium text-ink-gray-8" }, oN = { class: "grid grid-cols-1 gap-4 md:grid-cols-3" }, sN = {
	key: 0,
	class: "rounded-lg bg-surface-amber-1 px-3 py-2 text-sm text-ink-amber-3"
}, cN = { class: "flex flex-col gap-2 border-t border-outline-gray-2 pt-4" }, lN = { class: "text-base font-medium text-ink-gray-8" }, uN = { key: 0 }, dN = { class: "flex items-center gap-3" }, fN = {
	key: 0,
	class: "text-base text-ink-gray-6"
}, pN = { class: "flex flex-col gap-2" }, mN = { class: "text-base font-medium text-ink-gray-8" }, hN = { class: "font-normal text-ink-gray-5" }, gN = {
	key: 0,
	class: "flex flex-wrap gap-2"
}, _N = { class: "flex items-center justify-between gap-3 rounded-lg border border-outline-gray-2 bg-surface-gray-1 px-4 py-3" }, vN = { class: "text-base text-ink-gray-7" }, yN = { class: "font-semibold text-ink-gray-9" }, bN = ["onClick"], xN = { key: 0 }, SN = { key: 1 }, CN = { key: 2 }, wN = { class: "text-sm text-ink-gray-5" }, TN = { class: "text-base font-medium text-ink-gray-8" }, EN = { class: "grid grid-cols-1 gap-4 md:grid-cols-3" }, DN = { class: "flex items-center justify-between gap-3 rounded-lg border border-outline-gray-2 bg-surface-gray-1 px-4 py-3" }, ON = { class: "text-base text-ink-gray-7" }, kN = { class: "font-semibold text-ink-gray-9" }, AN = {
	key: 2,
	class: "grid grid-cols-1 items-end gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
}, jN = { class: "ml-1 text-base font-normal text-ink-gray-5" }, MN = { class: "grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" }, NN = { class: "ml-1 font-normal text-ink-gray-5" }, PN = {
	key: 0,
	class: "flex flex-col items-center gap-3 px-5 py-10"
}, FN = { class: "flex size-11 items-center justify-center rounded-full bg-surface-gray-3" }, IN = { class: "text-base font-medium text-ink-gray-9" }, LN = { class: "grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,2fr)_auto] gap-3 border-b border-outline-gray-2 px-5 py-2 text-sm text-ink-gray-6" }, RN = { class: "truncate" }, zN = { class: "flex min-w-0 items-center gap-2" }, BN = { class: "truncate" }, VN = ["title"], HN = { class: "flex min-w-0 items-center gap-2" }, UN = { class: "truncate" }, WN = {
	key: 0,
	class: "px-5 py-4 text-base text-ink-gray-5"
}, GN = "Recipient List", KN = "msuite_campaigns.audience.api.v1.recipient_list", qN = "DocType Import", JN = "CSV Upload", YN = "Manual", XN = 50, ZN = [{
	label: "Recipients",
	icon: "users",
	doctype: "Recipient List",
	listRoute: "Recipient Lists",
	recordRoute: "Recipient List",
	path: "/recipient-lists",
	newLabel: "New Recipient List",
	form: {
		__name: "RecipientListForm",
		props: { docname: {
			type: String,
			required: !0
		} },
		setup(e) {
			let t = e, n = [
				{
					source: qN,
					label: "From records",
					icon: UM
				},
				{
					source: JN,
					label: "Upload a file",
					icon: WM
				},
				{
					source: YN,
					label: "Add by hand",
					icon: KM
				}
			], r = [
				{
					label: "equals",
					value: "="
				},
				{
					label: "not equals",
					value: "!="
				},
				{
					label: "contains",
					value: "like"
				},
				{
					label: "does not contain",
					value: "not like"
				},
				{
					label: "greater than",
					value: ">"
				},
				{
					label: "less than",
					value: "<"
				},
				{
					label: "is set",
					value: "is set"
				},
				{
					label: "is not set",
					value: "is not set"
				}
			], i = {
				Valid: "green",
				Invalid: "red",
				Unparseable: "red",
				Pending: "gray"
			}, a = {
				ok: {
					label: "Valid",
					theme: "green"
				},
				catch_all: {
					label: "Catch-all",
					theme: "orange"
				},
				unknown: {
					label: "Unknown",
					theme: "gray"
				},
				disposable: {
					label: "Disposable",
					theme: "red"
				},
				invalid: {
					label: "Invalid",
					theme: "red"
				},
				error: {
					label: "Not checked",
					theme: "gray"
				},
				Pending: {
					label: "Pending",
					theme: "gray"
				}
			};
			function o(e) {
				let t = a[e.email_status] || {
					label: e.email_status,
					theme: "gray"
				}, n = e.email_status === "error" ? __("The email check service did not answer. Validate again later.") : e.validation_error || "";
				return {
					label: __(t.label),
					theme: t.theme,
					hint: n
				};
			}
			let s = Gv(), c = Z(() => t.docname === "new"), l = /* @__PURE__ */ F(!0), u = /* @__PURE__ */ F(""), d = /* @__PURE__ */ F(!1);
			jj(() => d.value);
			let f = /* @__PURE__ */ F(""), p = /* @__PURE__ */ F(XN), m = /* @__PURE__ */ F([]), h = /* @__PURE__ */ F([]), g = /* @__PURE__ */ F(null), _ = /* @__PURE__ */ F(null), v = /* @__PURE__ */ qt({
				name_column: "",
				phone_column: "",
				email_column: ""
			}), y = /* @__PURE__ */ qt({
				full_name: "",
				raw_phone: "",
				raw_email: ""
			}), b = /* @__PURE__ */ F("");
			z(() => y.raw_email, () => b.value = "");
			let x = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>".]{2,}$/;
			function S(e) {
				return x.test(e);
			}
			let C = /* @__PURE__ */ F([]), w = /* @__PURE__ */ F([]), T = null, E = 0, D = /* @__PURE__ */ qt({
				list_name: "",
				description: "",
				source: qN,
				default_region: "",
				total_contacts: 0,
				valid_phone_count: 0,
				valid_email_count: 0,
				last_validated_at: "",
				doctype_to_import: "CRM Lead",
				phone_field: "",
				email_field: "",
				name_field: "",
				contacts: []
			}), ee = Z(() => [{
				label: __("Recipients"),
				route: { name: "Recipient Lists" }
			}, { label: c.value ? __("New Recipient List") : D.list_name || t.docname }]), O = Z(() => [{
				label: __("None"),
				value: ""
			}, ...(_.value?.columns || []).map((e) => ({
				label: e,
				value: e
			}))]), k = Z(() => {
				let e = f.value.trim().toLowerCase();
				return e ? D.contacts.filter((t) => [
					t.full_name,
					t.raw_phone,
					t.phone_e164,
					t.raw_email,
					t.email_normalized
				].filter(Boolean).some((t) => String(t).toLowerCase().includes(e))) : D.contacts;
			}), A = Z(() => k.value.slice(0, p.value)), te = Z(() => c.value ? __("Create list") : __("Save list")), ne = /* @__PURE__ */ F(null), re = null;
			z(() => [
				D.source,
				D.doctype_to_import,
				JSON.stringify(C.value)
			], () => {
				clearTimeout(re), ne.value = null, !(D.source !== qN || !D.doctype_to_import) && (re = setTimeout(ie, 400));
			}, { immediate: !0 });
			async function ie() {
				let e = D.doctype_to_import, t = JSON.stringify(C.value);
				try {
					let n = await OE("frappe.client.get_count", {
						doctype: e,
						filters: ce().map(([, t, n, r]) => [
							e,
							t,
							n,
							r
						])
					});
					e === D.doctype_to_import && t === JSON.stringify(C.value) && (ne.value = n);
				} catch {
					ne.value = null;
				}
			}
			z(() => [
				D.list_name,
				D.description,
				D.default_region
			], () => {
				if (l.value) return;
				let e = T || {};
				[
					"list_name",
					"description",
					"default_region"
				].some((t) => (D[t] || "") !== (e[t] || "")) && (d.value = !0);
			}), z(f, () => p.value = XN);
			function j(e) {
				return m.value.find((t) => t.value === e)?.label || e;
			}
			function ae(e) {
				return {
					...e,
					_key: e.name || `new-${E++}`
				};
			}
			function oe(e, t) {
				if (!e) return t;
				if (typeof e != "string") return e;
				try {
					return JSON.parse(e);
				} catch {
					return t;
				}
			}
			function se(e) {
				let t = oe(e, []);
				return Array.isArray(t) ? t.filter((e) => Array.isArray(e) && e.length >= 3).map((e) => {
					let [t, n, r] = e.length >= 4 ? e.slice(1) : e;
					return {
						field: t,
						operator: n,
						value: r ?? ""
					};
				}) : Object.entries(t).map(([e, t]) => Array.isArray(t) ? {
					field: e,
					operator: t[0],
					value: t[1] ?? ""
				} : {
					field: e,
					operator: "=",
					value: t
				});
			}
			function ce() {
				return C.value.filter((e) => e.field && e.operator).map((e) => {
					if (e.operator === "is set") return [
						D.doctype_to_import,
						e.field,
						"is",
						"set"
					];
					if (e.operator === "is not set") return [
						D.doctype_to_import,
						e.field,
						"is",
						"not set"
					];
					let t = e.operator.includes("like") && !String(e.value).includes("%") ? `%${e.value}%` : e.value;
					return [
						D.doctype_to_import,
						e.field,
						e.operator,
						t
					];
				});
			}
			function le(e) {
				T = e;
				for (let t of Object.keys(D)) e[t] !== void 0 && e[t] !== null && (D[t] = e[t]);
				D.contacts = (e.contacts || []).map(ae), (!D.source || D.source === "Segment") && (D.source = YN), C.value = se(e.import_filters).map((e) => e.operator === "is" ? {
					...e,
					operator: e.value === "set" ? "is set" : "is not set",
					value: ""
				} : e), w.value = oe(e.data_fields, []), d.value = !1;
			}
			async function ue() {
				if (!c.value) try {
					le(await OE("frappe.client.get", {
						doctype: GN,
						name: t.docname
					}));
				} catch (e) {
					iO.error(e.messages?.[0] || __("Could not load the list"));
				}
				l.value = !1;
			}
			ue(), z(() => D.doctype_to_import, async (e) => {
				if (m.value = [], h.value = [], !e) return;
				let t = await OE("crm.api.doc.get_fields", { doctype: e });
				e === D.doctype_to_import && (h.value = t, m.value = [
					{
						label: "",
						value: ""
					},
					{
						label: __("ID (name)"),
						value: "name"
					},
					...t.map((e) => ({
						label: `${__(e.label || e.fieldname)} (${e.fieldname})`,
						value: e.fieldname
					}))
				], pe(t));
			}, { immediate: !0 });
			let de = {
				phone_field: {
					test: (e) => e.fieldtype === "Phone" || e.options === "Phone",
					names: [
						"mobile_no",
						"phone",
						"mobile",
						"phone_no",
						"whatsapp_no"
					],
					words: [
						"mobile",
						"phone",
						"whatsapp",
						"contact_no"
					]
				},
				email_field: {
					test: (e) => e.options === "Email",
					names: [
						"email_id",
						"email",
						"email_address"
					],
					words: ["email"]
				},
				name_field: {
					test: () => !1,
					names: [
						"lead_name",
						"full_name",
						"contact_name",
						"customer_name",
						"first_name",
						"title"
					],
					words: ["name", "title"]
				}
			}, fe = [
				"Data",
				"Small Text",
				"Text",
				"Phone",
				"Link",
				"Dynamic Link"
			];
			function pe(e) {
				let t = e.map((e) => e.fieldname), n = e.filter((e) => fe.includes(e.fieldtype));
				for (let [e, r] of Object.entries(de)) D[e] && (D[e] === "name" || t.includes(D[e])) || (D[e] = n.find(r.test)?.fieldname || r.names.find((e) => t.includes(e)) || n.find((e) => r.words.some((t) => e.fieldname.includes(t)))?.fieldname || "");
			}
			let me = Z(() => D.source === qN && h.value.length > 0 && !D.phone_field && !D.email_field);
			function he(e) {
				return h.value.find((t) => t.fieldname === e);
			}
			let ge = ["like", "not like"], N = [">", "<"];
			function _e(e) {
				let t = he(e)?.fieldtype;
				return r.filter((e) => [
					"Select",
					"Check",
					"Link"
				].includes(t) ? !N.includes(e.value) && !ge.includes(e.value) : [
					"Int",
					"Float",
					"Currency",
					"Percent",
					"Date",
					"Datetime"
				].includes(t) ? !ge.includes(e.value) : !N.includes(e.value));
			}
			function ve(e) {
				let t = he(e);
				return t?.fieldtype === "Check" ? [{
					label: __("Yes"),
					value: "1"
				}, {
					label: __("No"),
					value: "0"
				}] : t?.fieldtype === "Select" && t.options ? t.options.split("\n").filter(Boolean).map((e) => ({
					label: __(e),
					value: e
				})) : null;
			}
			function ye(e, t) {
				e.field = t, e.value = "", _e(t).some((t) => t.value === e.operator) || (e.operator = "=");
			}
			function be(e) {
				D.doctype_to_import = e || "", D.phone_field = "", D.email_field = "", D.name_field = "", C.value = [], w.value = [];
			}
			function xe() {
				return {
					...T || {},
					...D,
					doctype: GN,
					import_filters: JSON.stringify(ce()),
					data_fields: JSON.stringify(w.value),
					contacts: D.contacts.map(({ _key: e, ...t }) => t)
				};
			}
			function Se({ contacts: e = [], skipped: t = 0 }) {
				D.contacts.push(...e.map(ae)), e.length && (d.value = !0);
				let n = __("{0} contact(s) added", [e.length]) + (t ? ` · ${__("{0} skipped (empty or already in the list)", [t])}` : "");
				e.length ? iO.success(n) : iO.warning(n);
			}
			async function Ce() {
				if (!D.doctype_to_import) return iO.error(__("Pick the records to import from."));
				if (!D.phone_field && !D.email_field) return iO.error(__("Pick a phone field or an email field."));
				u.value = "import";
				try {
					Se(await OE(`${KN}.preview_doctype_import`, { doc: JSON.stringify(xe()) }));
				} catch (e) {
					iO.error(e.messages?.[0] || __("Could not import contacts"));
				} finally {
					u.value = "";
				}
			}
			async function we(e) {
				g.value = e, _.value = null;
				try {
					let t = await OE(`${KN}.preview_file`, { file_url: e.file_url });
					_.value = t, v.name_column = t.name_column, v.phone_column = t.phone_column, v.email_column = t.email_column;
				} catch (e) {
					iO.error(e.messages?.[0] || __("Could not read the file"));
				}
			}
			async function Te() {
				if (!v.phone_column && !v.email_column) return iO.error(__("Pick a phone column or an email column."));
				u.value = "import";
				try {
					Se(await OE(`${KN}.preview_file_import`, {
						doc: JSON.stringify(xe()),
						file_url: g.value.file_url,
						...v,
						data_columns: JSON.stringify(_.value.columns || [])
					}));
				} catch (e) {
					iO.error(e.messages?.[0] || __("Could not import contacts"));
				} finally {
					u.value = "";
				}
			}
			function Ee() {
				let e = {
					full_name: y.full_name.trim(),
					raw_phone: y.raw_phone.trim(),
					raw_email: y.raw_email.trim()
				};
				if (!e.raw_phone && !e.raw_email) return iO.error(__("Enter a phone number or an email."));
				if (e.raw_email && !S(e.raw_email)) {
					b.value = __("Enter a valid email address");
					return;
				}
				if (D.contacts.some((t) => e.raw_phone && [t.raw_phone, t.phone_e164].includes(e.raw_phone) || e.raw_email && [t.raw_email, t.email_normalized].includes(e.raw_email.toLowerCase()))) return iO.warning(__("This contact is already in the list."));
				D.contacts.push(ae({
					...e,
					phone_status: "Pending",
					email_status: "Pending"
				})), Object.assign(y, {
					full_name: "",
					raw_phone: "",
					raw_email: ""
				}), d.value = !0;
			}
			function De(e) {
				D.contacts.splice(D.contacts.indexOf(e), 1), d.value = !0;
			}
			function Oe() {
				return {
					...T || {},
					doctype: GN,
					list_name: D.list_name,
					description: D.description,
					source: D.source,
					default_region: D.default_region,
					doctype_to_import: D.doctype_to_import,
					phone_field: D.phone_field,
					email_field: D.email_field,
					name_field: D.name_field,
					import_filters: JSON.stringify(ce()),
					data_fields: JSON.stringify(w.value),
					contacts: D.contacts.map(({ _key: e, ...t }, n) => ({
						...t,
						doctype: "Recipient Contact",
						idx: n + 1
					}))
				};
			}
			async function ke() {
				if (!D.list_name?.trim()) return iO.error(__("Give the list a name."));
				if (c.value && !D.contacts.length) return iO.error(__("Add at least one contact."));
				u.value = "save";
				try {
					let e = await OE(c.value ? "frappe.client.insert" : "frappe.client.save", { doc: Oe() });
					le(e), iO.success(c.value ? __("List created") : __("List saved")), c.value && s.replace({
						name: "Recipient List",
						params: { docname: e.name }
					});
				} catch (e) {
					iO.error(e.messages?.[0] || __("Could not save the list"));
				} finally {
					u.value = "";
				}
			}
			async function Ae() {
				u.value = "validate";
				try {
					let e = await OE(`${KN}.validate_recipient_list`, {
						recipient_list: t.docname,
						force: 1
					});
					if (e.queued) iO.info(__("Checking {0} contacts in the background.", [e.total]));
					else {
						le(await OE("frappe.client.get", {
							doctype: GN,
							name: t.docname
						}));
						let n = e.summary?.email || {}, r = Object.values(n).reduce((e, t) => e + t, 0);
						r && n.error === r ? iO.warning(__("The email check service is not available. Emails were not checked.")) : iO.success(__("Contacts checked"));
					}
				} catch (e) {
					iO.error(e.messages?.[0] || __("Could not check the contacts"));
				} finally {
					u.value = "";
				}
			}
			return (e, t) => {
				let r = Qi("Button");
				return U(), W(H, null, [q(du, null, {
					"left-header": R(() => [K("div", JM, [q(I(BD), { items: ee.value }, null, 8, ["items"]), c.value || d.value ? (U(), G(I(iD), {
						key: 0,
						variant: "subtle",
						label: e.__("Not saved")
					}, null, 8, ["label"])) : Y("", !0)])]),
					"right-header": R(() => [c.value ? Y("", !0) : (U(), G(r, {
						key: 0,
						label: e.__("Validate contacts"),
						loading: u.value === "validate",
						disabled: !!u.value || d.value,
						tooltip: d.value ? e.__("Save first") : "",
						onClick: Ae
					}, null, 8, [
						"label",
						"loading",
						"disabled",
						"tooltip"
					])), q(r, {
						variant: "solid",
						label: te.value,
						loading: u.value === "save",
						disabled: !!u.value,
						onClick: ke
					}, null, 8, [
						"label",
						"loading",
						"disabled"
					])]),
					_: 1
				}), K("div", YM, [l.value ? (U(), W("div", XM, [q(I(Qv), { class: "size-5" })])) : (U(), W("div", ZM, [K("div", QM, [
					K("div", $M, [K("label", eN, [ps(P(e.__("List name")) + " ", 1), t[16] ||= K("span", { class: "text-ink-red-3" }, "*", -1)]), q(I(Py), {
						modelValue: D.list_name,
						"onUpdate:modelValue": t[0] ||= (e) => D.list_name = e,
						size: "xl",
						placeholder: e.__("e.g. Diwali leads")
					}, null, 8, ["modelValue", "placeholder"])]),
					q(I(Ej), {
						step: 1,
						title: e.__("Add contacts")
					}, {
						default: R(() => [K("div", tN, [(U(), W(H, null, ia(n, (t) => K("button", {
							key: t.source,
							type: "button",
							class: M(["flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-1.5 text-base", D.source === t.source ? "bg-surface-gray-5 font-medium text-ink-gray-9 shadow-sm" : "text-ink-gray-6 hover:bg-surface-gray-3 hover:text-ink-gray-8"]),
							onClick: (e) => D.source = t.source
						}, [(U(), G(ea(t.icon), { class: "size-4" })), ps(" " + P(e.__(t.label)), 1)], 10, nN)), 64))]), D.source === qN ? (U(), W(H, { key: 0 }, [
							K("div", rN, [q(Tj, {
								modelValue: D.doctype_to_import,
								doctype: "DocType",
								label: e.__("Records"),
								placeholder: e.__("e.g. CRM Lead"),
								"onUpdate:modelValue": be
							}, null, 8, [
								"modelValue",
								"label",
								"placeholder"
							])]),
							D.doctype_to_import ? (U(), W("div", iN, [
								K("div", aN, P(e.__("Which field holds…")), 1),
								K("div", oN, [
									q(I(hw), {
										modelValue: D.name_field,
										"onUpdate:modelValue": t[1] ||= (e) => D.name_field = e,
										type: "select",
										label: e.__("Name"),
										options: m.value
									}, null, 8, [
										"modelValue",
										"label",
										"options"
									]),
									q(I(hw), {
										modelValue: D.email_field,
										"onUpdate:modelValue": t[2] ||= (e) => D.email_field = e,
										type: "select",
										label: e.__("Email"),
										options: m.value
									}, null, 8, [
										"modelValue",
										"label",
										"options"
									]),
									q(I(hw), {
										modelValue: D.phone_field,
										"onUpdate:modelValue": t[3] ||= (e) => D.phone_field = e,
										type: "select",
										label: e.__("Phone"),
										options: m.value
									}, null, 8, [
										"modelValue",
										"label",
										"options"
									])
								]),
								me.value ? (U(), W("div", sN, P(e.__("No phone or email field was found on {0}. Pick one above, or choose records that have one, like CRM Lead or Contact.", [e.__(D.doctype_to_import)])), 1)) : Y("", !0)
							])) : Y("", !0),
							D.doctype_to_import ? (U(), W(H, { key: 1 }, [
								K("div", cN, [
									K("div", lN, P(e.__("Only records where")), 1),
									(U(!0), W(H, null, ia(C.value, (t, n) => (U(), W("div", {
										key: n,
										class: "grid grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_minmax(0,2fr)_auto] items-center gap-2"
									}, [
										q(I(hw), {
											modelValue: t.field,
											type: "select",
											options: m.value,
											"onUpdate:modelValue": (e) => ye(t, e)
										}, null, 8, [
											"modelValue",
											"options",
											"onUpdate:modelValue"
										]),
										q(I(hw), {
											modelValue: t.operator,
											"onUpdate:modelValue": (e) => t.operator = e,
											type: "select",
											options: _e(t.field)
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"options"
										]),
										["is set", "is not set"].includes(t.operator) ? (U(), W("div", uN)) : ve(t.field) ? (U(), G(I(hw), {
											key: 1,
											modelValue: t.value,
											"onUpdate:modelValue": (e) => t.value = e,
											type: "select",
											options: ve(t.field)
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"options"
										])) : he(t.field)?.fieldtype === "Link" ? (U(), G(Tj, {
											key: 2,
											modelValue: t.value,
											"onUpdate:modelValue": (e) => t.value = e,
											doctype: he(t.field).options,
											placeholder: e.__("Value")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"doctype",
											"placeholder"
										])) : ["Date", "Datetime"].includes(he(t.field)?.fieldtype) ? (U(), G(I(hw), {
											key: 3,
											modelValue: t.value,
											"onUpdate:modelValue": (e) => t.value = e,
											type: "date"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])) : (U(), G(I(hw), {
											key: 4,
											modelValue: t.value,
											"onUpdate:modelValue": (e) => t.value = e,
											placeholder: e.__("Value")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"placeholder"
										])),
										q(r, {
											variant: "ghost",
											"aria-label": e.__("Remove"),
											onClick: (e) => C.value.splice(n, 1)
										}, {
											default: R(() => [q(I(PO), { class: "size-4" })]),
											_: 1
										}, 8, ["aria-label", "onClick"])
									]))), 128)),
									K("div", dN, [K("button", {
										type: "button",
										class: "flex items-center gap-1.5 rounded-lg border border-dashed border-outline-gray-3 px-3 py-1.5 text-base text-ink-gray-8 hover:bg-surface-gray-2",
										onClick: t[4] ||= (e) => C.value.push({
											field: "",
											operator: "=",
											value: ""
										})
									}, [q(I(fu), { class: "size-4" }), ps(" " + P(e.__("Add filter")), 1)]), C.value.length ? Y("", !0) : (U(), W("span", fN, P(e.__("No filter, so every {0} is included", [e.__(D.doctype_to_import)])), 1))])
								]),
								K("div", pN, [
									K("div", mN, [ps(P(e.__("Extra data to keep")) + " ", 1), K("span", hN, "· " + P(e.__("optional, for template variables")), 1)]),
									w.value.length ? (U(), W("div", gN, [(U(!0), W(H, null, ia(w.value, (t) => (U(), W("span", {
										key: t,
										class: "flex items-center gap-1 rounded-full bg-surface-gray-3 py-1 pl-3 pr-1 text-sm text-ink-gray-8"
									}, [ps(P(j(t)) + " ", 1), q(r, {
										variant: "ghost",
										size: "sm",
										"aria-label": e.__("Remove"),
										onClick: (e) => w.value.splice(w.value.indexOf(t), 1)
									}, {
										default: R(() => [q(I(PO), { class: "size-3" })]),
										_: 1
									}, 8, ["aria-label", "onClick"])]))), 128))])) : Y("", !0),
									q(I(hw), {
										type: "select",
										modelValue: "",
										options: [{
											label: e.__("+ Add field"),
											value: ""
										}, ...m.value.filter((e) => e.value && !w.value.includes(e.value))],
										"onUpdate:modelValue": t[5] ||= (e) => e && w.value.push(e)
									}, null, 8, ["options"])
								]),
								K("div", _N, [K("span", vN, [ps(P(e.__("Matching records")) + ": ", 1), K("span", yN, P(ne.value ?? "…"), 1)]), q(r, {
									variant: "solid",
									label: e.__("Add to list"),
									loading: u.value === "import",
									disabled: !!u.value || ne.value === 0,
									onClick: Ce
								}, {
									prefix: R(() => [q(I(LO), { class: "size-4" })]),
									_: 1
								}, 8, [
									"label",
									"loading",
									"disabled"
								])])
							], 64)) : Y("", !0)
						], 64)) : D.source === JN ? (U(), W(H, { key: 1 }, [q(I(ZD), {
							fileTypes: [
								".csv",
								".xlsx",
								".xls"
							],
							onSuccess: we
						}, {
							default: R(({ openFileSelector: t, uploading: n, progress: r }) => [K("button", {
								type: "button",
								class: "flex w-full flex-col items-center gap-1 rounded-lg border border-dashed border-outline-gray-3 px-4 py-6 text-base text-ink-gray-7 hover:bg-surface-gray-1",
								onClick: (e) => t()
							}, [
								q(I(GM), { class: "size-5" }),
								n ? (U(), W("span", xN, P(e.__("Uploading {0}%", [r])), 1)) : g.value ? (U(), W("span", SN, P(g.value.file_name), 1)) : (U(), W("span", CN, P(e.__("Choose a CSV or Excel file")), 1)),
								K("span", wN, P(e.__("First row must be column names, like name, mobile, email")), 1)
							], 8, bN)]),
							_: 1
						}), _.value ? (U(), W(H, { key: 0 }, [
							K("div", TN, P(e.__("Which column holds…")), 1),
							K("div", EN, [
								q(I(hw), {
									modelValue: v.name_column,
									"onUpdate:modelValue": t[6] ||= (e) => v.name_column = e,
									type: "select",
									label: e.__("Name"),
									options: O.value
								}, null, 8, [
									"modelValue",
									"label",
									"options"
								]),
								q(I(hw), {
									modelValue: v.email_column,
									"onUpdate:modelValue": t[7] ||= (e) => v.email_column = e,
									type: "select",
									label: e.__("Email"),
									options: O.value
								}, null, 8, [
									"modelValue",
									"label",
									"options"
								]),
								q(I(hw), {
									modelValue: v.phone_column,
									"onUpdate:modelValue": t[8] ||= (e) => v.phone_column = e,
									type: "select",
									label: e.__("Phone"),
									options: O.value
								}, null, 8, [
									"modelValue",
									"label",
									"options"
								])
							]),
							K("div", DN, [K("span", ON, [ps(P(e.__("Rows in file")) + ": ", 1), K("span", kN, P(_.value.total_rows), 1)]), q(r, {
								variant: "solid",
								label: e.__("Add to list"),
								loading: u.value === "import",
								disabled: !!u.value,
								onClick: Te
							}, {
								prefix: R(() => [q(I(LO), { class: "size-4" })]),
								_: 1
							}, 8, [
								"label",
								"loading",
								"disabled"
							])])
						], 64)) : Y("", !0)], 64)) : (U(), W("div", AN, [
							q(I(hw), {
								modelValue: y.full_name,
								"onUpdate:modelValue": t[9] ||= (e) => y.full_name = e,
								label: e.__("Name"),
								onKeydown: Kl(Wl(Ee, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"label",
								"onKeydown"
							]),
							q(I(hw), {
								modelValue: y.raw_email,
								"onUpdate:modelValue": t[10] ||= (e) => y.raw_email = e,
								type: "email",
								label: e.__("Email"),
								error: b.value,
								onKeydown: Kl(Wl(Ee, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"label",
								"error",
								"onKeydown"
							]),
							q(I(hw), {
								modelValue: y.raw_phone,
								"onUpdate:modelValue": t[11] ||= (e) => y.raw_phone = e,
								label: e.__("Phone"),
								onKeydown: Kl(Wl(Ee, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"label",
								"onKeydown"
							]),
							q(r, {
								label: e.__("Add to list"),
								onClick: Ee
							}, {
								prefix: R(() => [q(I(fu), { class: "size-4" })]),
								_: 1
							}, 8, ["label"])
						]))]),
						_: 1
					}, 8, ["title"]),
					q(I(Ej), { title: e.__("Details") }, {
						badge: R(() => [K("span", jN, "· " + P(e.__("optional")), 1)]),
						default: R(() => [K("div", MN, [q(I(hw), {
							modelValue: D.description,
							"onUpdate:modelValue": t[12] ||= (e) => D.description = e,
							type: "textarea",
							rows: 3,
							label: e.__("Description"),
							placeholder: e.__("Who is in this list and why")
						}, null, 8, [
							"modelValue",
							"label",
							"placeholder"
						]), q(I(hw), {
							modelValue: D.default_region,
							"onUpdate:modelValue": t[13] ||= (e) => D.default_region = e,
							label: e.__("Default phone country"),
							placeholder: e.__("e.g. IN")
						}, null, 8, [
							"modelValue",
							"label",
							"placeholder"
						])])]),
						_: 1
					}, 8, ["title"]),
					q(I(Ej), {
						step: 2,
						title: e.__("Contacts in this list"),
						flush: ""
					}, {
						badge: R(() => [K("span", NN, "· " + P(D.contacts.length), 1)]),
						aside: R(() => [D.contacts.length ? (U(), G(I(Py), {
							key: 0,
							modelValue: f.value,
							"onUpdate:modelValue": t[14] ||= (e) => f.value = e,
							class: "w-60",
							placeholder: e.__("Search contacts")
						}, {
							prefix: R(() => [q(I(pu), { class: "size-4 text-ink-gray-5" })]),
							_: 1
						}, 8, ["modelValue", "placeholder"])) : Y("", !0)]),
						default: R(() => [D.contacts.length ? (U(), W(H, { key: 1 }, [
							K("div", LN, [
								K("span", null, P(e.__("Name")), 1),
								K("span", null, P(e.__("Email")), 1),
								K("span", null, P(e.__("Phone")), 1),
								t[17] ||= K("span", { class: "w-7" }, null, -1)
							]),
							(U(!0), W(H, null, ia(A.value, (t) => (U(), W("div", {
								key: t._key,
								class: "grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,2fr)_auto] items-center gap-3 border-b border-outline-gray-1 px-5 py-2 text-base text-ink-gray-8 last:border-b-0"
							}, [
								K("span", RN, P(t.full_name || "—"), 1),
								K("span", zN, [K("span", BN, P(t.email_normalized || t.raw_email || "—"), 1), t.raw_email && t.email_status ? (U(), W("span", {
									key: 0,
									class: "shrink-0",
									title: o(t).hint
								}, [q(I(iD), {
									variant: "subtle",
									size: "sm",
									theme: o(t).theme,
									label: o(t).label
								}, null, 8, ["theme", "label"])], 8, VN)) : Y("", !0)]),
								K("span", HN, [K("span", UN, P(t.phone_e164 || t.raw_phone || "—"), 1), t.raw_phone && t.phone_status ? (U(), G(I(iD), {
									key: 0,
									variant: "subtle",
									size: "sm",
									theme: i[t.phone_status] || "gray",
									label: e.__(t.phone_status)
								}, null, 8, ["theme", "label"])) : Y("", !0)]),
								q(r, {
									variant: "ghost",
									"aria-label": e.__("Remove"),
									onClick: (e) => De(t)
								}, {
									default: R(() => [q(I(Aj), { class: "size-4" })]),
									_: 1
								}, 8, ["aria-label", "onClick"])
							]))), 128)),
							k.value.length ? Y("", !0) : (U(), W("p", WN, P(e.__("No one matches your search.")), 1)),
							k.value.length > A.value.length ? (U(), W("button", {
								key: 1,
								type: "button",
								class: "w-full border-t border-outline-gray-1 py-2 text-sm text-ink-gray-7 hover:bg-surface-gray-1",
								onClick: t[15] ||= (e) => p.value += XN
							}, P(e.__("Show more ({0} left)", [k.value.length - A.value.length])), 1)) : Y("", !0)
						], 64)) : (U(), W("div", PN, [K("span", FN, [q(I(qM), { class: "size-5 text-ink-gray-7" })]), K("span", IN, P(e.__("No contacts yet")), 1)]))]),
						_: 1
					}, 8, ["title"])
				])]))])], 64);
			};
		}
	},
	columns: [
		{
			key: "list_name",
			label: "List name",
			width: "2fr"
		},
		{
			key: "source",
			label: "Source",
			width: "1fr"
		},
		{
			key: "total_contacts",
			label: "Contacts",
			width: "1fr",
			type: "number"
		},
		{
			key: "valid_phone_count",
			label: "Valid phones",
			width: "1fr",
			type: "number"
		},
		{
			key: "valid_email_count",
			label: "Valid emails",
			width: "1fr",
			type: "number"
		},
		{
			key: "modified",
			label: "Last modified",
			width: "1.4fr",
			type: "datetime"
		}
	],
	searchField: "list_name"
}, {
	label: "Broadcasts",
	icon: "send",
	doctype: "Broadcast",
	listRoute: "Broadcasts",
	recordRoute: "Broadcast",
	path: "/broadcasts",
	newLabel: "New Broadcast",
	form: HM,
	columns: [
		{
			key: "title",
			label: "Title",
			width: "2fr"
		},
		{
			key: "status",
			label: "Status",
			width: "1.2fr",
			type: "status"
		},
		{
			key: "recipient_list",
			label: "Recipient list",
			width: "1.5fr"
		},
		{
			key: "total_recipients",
			label: "Recipients",
			width: "1fr",
			type: "number"
		},
		{
			key: "scheduled_time",
			label: "Scheduled",
			width: "1.4fr",
			type: "datetime"
		},
		{
			key: "modified",
			label: "Last modified",
			width: "1.4fr",
			type: "datetime"
		}
	],
	searchField: "title"
}], QN = ZN.flatMap((e) => [{
	name: e.listRoute,
	path: e.path,
	section: e,
	kind: "list"
}, {
	name: e.recordRoute,
	path: `${e.path}/:docname`,
	section: e,
	kind: "record"
}]);
function $N(e) {
	return QN.find((t) => t.name === e);
}
//#endregion
//#region src/App.vue
var eP = {
	__name: "App",
	props: { state: {
		type: Object,
		required: !0
	} },
	setup(e) {
		let t = e, n = Z(() => t.state.route && $N(t.state.route.name)), r = Z(() => t.state.route?.params?.docname);
		return (e, t) => (U(), G(I(CE), null, {
			default: R(() => [n.value ? (U(), W(H, { key: 0 }, [n.value.kind === "list" ? (U(), G(hO, {
				key: n.value.name,
				section: n.value.section
			}, null, 8, ["section"])) : (U(), G(ea(n.value.section.form), {
				key: r.value,
				docname: r.value
			}, null, 8, ["docname"]))], 64)) : Y("", !0), q(I(HO))]),
			_: 1
		}));
	}
}, tP = {
	users: qM,
	send: {
		inheritAttrs: !1,
		render() {
			return Q("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				width: "24",
				height: "24",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "1.5",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				...this.$attrs,
				innerHTML: "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /><path d=\"m21.854 2.147-10.94 10.939\" />"
			});
		}
	}
}, nP = "Call Logs", rP = "data-msuite-item", iP = [
	"bg-surface-elevation-3",
	"text-ink-gray-8",
	"shadow-sm"
], aP = ["text-ink-gray-6", "hover:bg-surface-gray-2"], oP = (e) => window.__ ? window.__(e) : e;
function sP(e) {
	let t = !1, n = () => {
		t || (t = !0, requestAnimationFrame(() => {
			t = !1, uP(e);
		}));
	};
	new MutationObserver((e) => {
		e.every((e) => cP(e.target)) || n();
	}).observe(document.body, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["class", "data-state"]
	}), e.afterEach(n), n();
}
function cP(e) {
	return !!(e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement)?.closest(`[${rP}]`);
}
function lP() {
	return [...document.querySelectorAll("[data-slot=\"sidebar-item\"]")].filter((e) => !e.hasAttribute(rP));
}
function uP(e) {
	let t = lP(), n = t.find((e) => e.textContent.trim() === oP(nP)), r = [...document.querySelectorAll(`[${rP}]`)];
	if (!n) {
		r.forEach((e) => e.remove());
		return;
	}
	let i = t.map((e) => e.textContent.trim()), a = ZN.filter((e) => !i.includes(oP(e.label))), o = dP(n);
	if (!(r.length === a.length && r.every((e, t) => e.getAttribute(rP) === a[t].listRoute) && (r.length === 0 || n.nextElementSibling === r[0]) && r.every((e) => e.dataset.shape === o))) {
		r.forEach((e) => e.remove());
		let t = n;
		for (let r of a) {
			let i = fP(n, r, e, o);
			t.after(i), t = i;
		}
	}
	let s = e.currentRoute.value.name;
	for (let e of document.querySelectorAll(`[${rP}]`)) {
		let t = ZN.find((t) => t.listRoute === e.getAttribute(rP));
		pP(e, [t.listRoute, t.recordRoute].includes(s));
	}
}
function dP(e) {
	return e.querySelector("span.flex-1")?.className || "";
}
function fP(e, t, n, r) {
	let i = e.cloneNode(!0);
	i.setAttribute(rP, t.listRoute), i.dataset.shape = r;
	for (let e of [i, ...i.querySelectorAll("*")]) for (let t of [
		"id",
		"aria-describedby",
		"aria-controls",
		"aria-current",
		"accesskey"
	]) e.removeAttribute(t);
	(i.querySelector("a") || i).setAttribute("href", n.resolve({ name: t.listRoute }).href);
	let a = i.querySelector("span.truncate");
	a && (a.textContent = oP(t.label));
	let o = i.querySelector("span.grid") || i.querySelector("svg")?.parentElement;
	return o && (o.textContent = "", Ql(Q(tP[t.icon], { class: "size-4 text-ink-gray-7" }), o)), i.addEventListener("click", (e) => {
		e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || (e.preventDefault(), n.push({ name: t.listRoute }));
	}), i;
}
function pP(e, t) {
	let n = t ? "active" : "inactive";
	if (e.dataset.state === n) return;
	e.dataset.state = n, e.classList.remove(...t ? aP : iP), e.classList.add(...t ? iP : aP);
	let r = e.querySelector("a");
	t ? r?.setAttribute("aria-current", "page") : r?.removeAttribute("aria-current");
}
//#endregion
//#region src/main.js
var mP = {
	Alert: rD,
	Badge: iD,
	Button: cy,
	Dialog: QD,
	ErrorMessage: xT,
	FormControl: hw,
	TextInput: Py
}, hP = {
	name: "MsuiteCampaignsPage",
	render: () => null
}, gP = /* @__PURE__ */ qt({ route: null }), _P = null;
vP(() => document.getElementById("app")?.__vue_app__?.config.globalProperties.$router).then(yP);
function vP(e, t = 6e4) {
	return new Promise((n) => {
		let r = Date.now();
		(function i() {
			let a = e();
			if (a) return n(a);
			Date.now() - r < t && setTimeout(i, 100);
		})();
	});
}
function yP(e) {
	Wv(e);
	for (let t of QN) e.hasRoute(t.name) || (e.addRoute({
		path: t.path,
		name: t.name,
		component: hP,
		meta: { msuite: !0 }
	}), t.kind === "list" && e.addRoute({
		path: `${t.path}/view/:viewType?`,
		name: `${t.name} View`,
		redirect: { name: t.name },
		meta: { msuite: !0 }
	}));
	e.afterEach((e, t, n) => {
		n || bP(e);
	});
	let t = window.location.pathname.replace(/^\/crm/, "") || "/", n = e.resolve(t + window.location.search + window.location.hash);
	n.meta?.msuite && e.currentRoute.value.name !== n.name ? e.replace(n.fullPath).catch(() => {}) : bP(e.currentRoute.value), sP(e);
}
function bP(e) {
	if (document.documentElement.toggleAttribute("data-msuite-page", !!e.meta?.msuite), !e.meta?.msuite) {
		gP.route = null, _P && (_P.style.display = "none");
		return;
	}
	gP.route = {
		name: e.name,
		params: { ...e.params },
		fullPath: e.fullPath
	}, vP(xP, 1e4).then(SP);
}
function xP() {
	return document.getElementById("app-header")?.parentElement?.parentElement;
}
function SP(e) {
	_P || (_P = document.createElement("div"), _P.className = "flex min-h-0 flex-1 flex-col", _P.setAttribute("data-msuite-pages", ""), CP().mount(_P)), _P.parentElement !== e && e.appendChild(_P), _P.style.display = gP.route ? "" : "none";
}
function CP() {
	Eu("resourceFetcher", DE);
	let e = eu(eP, { state: gP });
	for (let [t, n] of Object.entries(mP)) e.component(t, n);
	return e.component("RouterLink", Jv), e.config.globalProperties.__ = (...e) => window.__ ? window.__(...e) : e[0], e;
}
//#endregion
