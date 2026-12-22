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
}, d = Object.prototype.hasOwnProperty, f = (e, t) => d.call(e, t), p = Array.isArray, m = (e) => w(e) === "[object Map]", h = (e) => w(e) === "[object Set]", g = (e) => w(e) === "[object Date]", _ = (e) => w(e) === "[object RegExp]", v = (e) => typeof e == "function", y = (e) => typeof e == "string", b = (e) => typeof e == "symbol", x = (e) => typeof e == "object" && !!e, S = (e) => (x(e) || v(e)) && v(e.then) && v(e.catch), C = Object.prototype.toString, w = (e) => C.call(e), T = (e) => w(e).slice(8, -1), E = (e) => w(e) === "[object Object]", D = (e) => y(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, O = /* @__PURE__ */ n(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), k = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, A = /-\w/g, j = k((e) => e.replace(A, (e) => e.slice(1).toUpperCase())), M = /\B([A-Z])/g, ee = k((e) => e.replace(M, "-$1").toLowerCase()), te = k((e) => e.charAt(0).toUpperCase() + e.slice(1)), ne = k((e) => e ? `on${te(e)}` : ""), N = (e, t) => !Object.is(e, t), re = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ie = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ae = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, oe = (e) => {
	let t = y(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, se, ce = () => se ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}, le = /* @__PURE__ */ n("Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol");
function ue(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = y(r) ? me(r) : ue(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (y(e) || x(e)) return e;
}
var de = /;(?![^(]*\))/g, fe = /:([^]+)/, pe = /\/\*[^]*?\*\//g;
function me(e) {
	let t = {};
	return e.replace(pe, "").split(de).forEach((e) => {
		if (e) {
			let n = e.split(fe);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function P(e) {
	let t = "";
	if (y(e)) t = e;
	else if (p(e)) for (let n = 0; n < e.length; n++) {
		let r = P(e[n]);
		r && (t += r + " ");
	}
	else if (x(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function F(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !y(t) && (e.class = P(t)), n && (e.style = ue(n)), e;
}
var he = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ge = /* @__PURE__ */ n(he);
he + "";
function _e(e) {
	return !!e || e === "";
}
function ve(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = ye(e[r], t[r]);
	return n;
}
function ye(e, t) {
	if (e === t) return !0;
	let n = g(e), r = g(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = b(e), r = b(t), n || r) return e === t;
	if (n = p(e), r = p(t), n || r) return n && r ? ve(e, t) : !1;
	if (n = x(e), r = x(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !ye(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function be(e, t) {
	return e.findIndex((e) => ye(e, t));
}
var xe = (e) => !!(e && e.__v_isRef === !0), I = (e) => y(e) ? e : e == null ? "" : p(e) || x(e) && (e.toString === C || !v(e.toString)) ? xe(e) ? I(e.value) : JSON.stringify(e, Se, 2) : String(e), Se = (e, t) => xe(t) ? Se(e, t.value) : m(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ce(t, r) + " =>"] = n, e), {}) } : h(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ce(e)) } : b(t) ? Ce(t) : x(t) && !p(t) && !E(t) ? String(t) : t, Ce = (e, t = "") => b(e) ? `Symbol(${e.description ?? t})` : e;
function we(e) {
	return e == null ? "initial" : typeof e == "string" ? e === "" ? " " : e : String(e);
}
//#endregion
//#region ../../crm/frontend/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var Te, Ee = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = Te, !e && Te && (this.index = (Te.scopes || (Te.scopes = [])).push(this) - 1);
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
			let t = Te;
			try {
				return Te = this, e();
			} finally {
				Te = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = Te, Te = this);
	}
	off() {
		this._on > 0 && --this._on === 0 && (Te = this.prevScope, this.prevScope = void 0);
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
function De(e) {
	return new Ee(e);
}
function Oe() {
	return Te;
}
function ke(e, t = !1) {
	Te && Te.cleanups.push(e);
}
var Ae, je = /* @__PURE__ */ new WeakSet(), Me = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Te && Te.active && Te.effects.push(this);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, je.has(this) && (je.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ie(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Ze(this), ze(this);
		let e = Ae, t = qe;
		Ae = this, qe = !0;
		try {
			return this.fn();
		} finally {
			Be(this), Ae = e, qe = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ue(e);
			this.deps = this.depsTail = void 0, Ze(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? je.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Ve(this) && this.run();
	}
	get dirty() {
		return Ve(this);
	}
}, Ne = 0, Pe, Fe;
function Ie(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Fe, Fe = e;
		return;
	}
	e.next = Pe, Pe = e;
}
function Le() {
	Ne++;
}
function Re() {
	if (--Ne > 0) return;
	if (Fe) {
		let e = Fe;
		for (Fe = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Pe;) {
		let t = Pe;
		for (Pe = void 0; t;) {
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
function ze(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Be(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ue(r), We(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Ve(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (He(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function He(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Qe) || (e.globalVersion = Qe, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ve(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Ae, r = qe;
	Ae = e, qe = !0;
	try {
		ze(e);
		let n = e.fn(e._value);
		(t.version === 0 || N(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Ae = n, qe = r, Be(e), e.flags &= -3;
	}
}
function Ue(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ue(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function We(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
function Ge(e, t) {
	e.effect instanceof Me && (e = e.effect.fn);
	let n = new Me(e);
	t && l(n, t);
	try {
		n.run();
	} catch (e) {
		throw n.stop(), e;
	}
	let r = n.run.bind(n);
	return r.effect = n, r;
}
function Ke(e) {
	e.effect.stop();
}
var qe = !0, Je = [];
function Ye() {
	Je.push(qe), qe = !1;
}
function Xe() {
	let e = Je.pop();
	qe = e === void 0 || e;
}
function Ze(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = Ae;
		Ae = void 0;
		try {
			t();
		} finally {
			Ae = e;
		}
	}
}
var Qe = 0, $e = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, et = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Ae || !qe || Ae === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Ae) t = this.activeLink = new $e(Ae, this), Ae.deps ? (t.prevDep = Ae.depsTail, Ae.depsTail.nextDep = t, Ae.depsTail = t) : Ae.deps = Ae.depsTail = t, tt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Ae.depsTail, t.nextDep = void 0, Ae.depsTail.nextDep = t, Ae.depsTail = t, Ae.deps === t && (Ae.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Qe++, this.notify(e);
	}
	notify(e) {
		Le();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Re();
		}
	}
};
function tt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) tt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var nt = /* @__PURE__ */ new WeakMap(), rt = /* @__PURE__ */ Symbol(""), it = /* @__PURE__ */ Symbol(""), at = /* @__PURE__ */ Symbol("");
function ot(e, t, n) {
	if (qe && Ae) {
		let t = nt.get(e);
		t || nt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new et()), r.map = t, r.key = n), r.track();
	}
}
function st(e, t, n, r, i, a) {
	let o = nt.get(e);
	if (!o) {
		Qe++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Le(), t === "clear") o.forEach(s);
	else {
		let i = p(e), a = i && D(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === at || !b(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(at)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(rt)), m(e) && s(o.get(it)));
				break;
			case "delete":
				i || (s(o.get(rt)), m(e) && s(o.get(it)));
				break;
			case "set": m(e) && s(o.get(rt));
		}
	}
	Re();
}
function ct(e, t) {
	let n = nt.get(e);
	return n && n.get(t);
}
function lt(e) {
	let t = /* @__PURE__ */ en(e);
	return t === e ? t : (ot(t, "iterate", at), /* @__PURE__ */ Qt(e) ? t : t.map(nn));
}
function ut(e) {
	return ot(e = /* @__PURE__ */ en(e), "iterate", at), e;
}
function dt(e, t) {
	return /* @__PURE__ */ Zt(e) ? rn(/* @__PURE__ */ Xt(e) ? nn(t) : t) : nn(t);
}
var ft = {
	__proto__: null,
	[Symbol.iterator]() {
		return pt(this, Symbol.iterator, (e) => dt(this, e));
	},
	concat(...e) {
		return lt(this).concat(...e.map((e) => p(e) ? lt(e) : e));
	},
	entries() {
		return pt(this, "entries", (e) => (e[1] = dt(this, e[1]), e));
	},
	every(e, t) {
		return ht(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ht(this, "filter", e, t, (e) => e.map((e) => dt(this, e)), arguments);
	},
	find(e, t) {
		return ht(this, "find", e, t, (e) => dt(this, e), arguments);
	},
	findIndex(e, t) {
		return ht(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ht(this, "findLast", e, t, (e) => dt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ht(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ht(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return _t(this, "includes", e);
	},
	indexOf(...e) {
		return _t(this, "indexOf", e);
	},
	join(e) {
		return lt(this).join(e);
	},
	lastIndexOf(...e) {
		return _t(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ht(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return vt(this, "pop");
	},
	push(...e) {
		return vt(this, "push", e);
	},
	reduce(e, ...t) {
		return gt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return gt(this, "reduceRight", e, t);
	},
	shift() {
		return vt(this, "shift");
	},
	some(e, t) {
		return ht(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return vt(this, "splice", e);
	},
	toReversed() {
		return lt(this).toReversed();
	},
	toSorted(e) {
		return lt(this).toSorted(e);
	},
	toSpliced(...e) {
		return lt(this).toSpliced(...e);
	},
	unshift(...e) {
		return vt(this, "unshift", e);
	},
	values() {
		return pt(this, "values", (e) => dt(this, e));
	}
};
function pt(e, t, n) {
	let r = ut(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ Qt(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var mt = Array.prototype;
function ht(e, t, n, r, i, a) {
	let o = ut(e), s = o !== e && !/* @__PURE__ */ Qt(e), c = o[t];
	if (c !== mt[t]) {
		let t = c.apply(e, a);
		return s ? nn(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, dt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function gt(e, t, n, r) {
	let i = ut(e), a = i !== e && !/* @__PURE__ */ Qt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = dt(e, t)), n.call(this, t, dt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? dt(e, c) : c;
}
function _t(e, t, n) {
	let r = /* @__PURE__ */ en(e);
	ot(r, "iterate", at);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ $t(n[0]) ? (n[0] = /* @__PURE__ */ en(n[0]), r[t](...n)) : i;
}
function vt(e, t, n = []) {
	Ye(), Le();
	let r = (/* @__PURE__ */ en(e))[t].apply(e, n);
	return Re(), Xe(), r;
}
var yt = /* @__PURE__ */ n("__proto__,__v_isRef,__isVue"), bt = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(b));
function xt(e) {
	b(e) || (e = String(e));
	let t = /* @__PURE__ */ en(this);
	return ot(t, "has", e), t.hasOwnProperty(e);
}
var St = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Ht : Vt : i ? Bt : zt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = p(e);
		if (!r) {
			let e;
			if (a && (e = ft[t])) return e;
			if (t === "hasOwnProperty") return xt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ an(e) ? e : n);
		if ((b(t) ? bt.has(t) : yt(t)) || (r || ot(e, "get", t), i)) return o;
		if (/* @__PURE__ */ an(o)) {
			let e = a && D(t) ? o : o.value;
			return r && x(e) ? /* @__PURE__ */ qt(e) : e;
		}
		return x(o) ? r ? /* @__PURE__ */ qt(o) : /* @__PURE__ */ Gt(o) : o;
	}
}, Ct = class extends St {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = p(e) && D(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Zt(i);
			if (!/* @__PURE__ */ Qt(n) && !/* @__PURE__ */ Zt(n) && (i = /* @__PURE__ */ en(i), n = /* @__PURE__ */ en(n)), !a && /* @__PURE__ */ an(i) && !/* @__PURE__ */ an(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : f(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ an(e) ? e : r);
		return e === /* @__PURE__ */ en(r) && (o ? N(n, i) && st(e, "set", t, n, i) : st(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = f(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && st(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!b(t) || !bt.has(t)) && ot(e, "has", t), n;
	}
	ownKeys(e) {
		return ot(e, "iterate", p(e) ? "length" : rt), Reflect.ownKeys(e);
	}
}, wt = class extends St {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Tt = /* @__PURE__ */ new Ct(), Et = /* @__PURE__ */ new wt(), Dt = /* @__PURE__ */ new Ct(!0), Ot = /* @__PURE__ */ new wt(!0), kt = (e) => e, At = (e) => Reflect.getPrototypeOf(e);
function jt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ en(i), o = m(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, u = i[e](...r), d = n ? kt : t ? rn : nn;
		return !t && ot(a, "iterate", c ? it : rt), l(Object.create(u), { next() {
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
function Mt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Nt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ en(r), a = /* @__PURE__ */ en(n);
			e || (N(n, a) && ot(i, "get", n), ot(i, "get", a));
			let { has: o } = At(i), s = t ? kt : e ? rn : nn;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && ot(/* @__PURE__ */ en(t), "iterate", rt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ en(n), i = /* @__PURE__ */ en(t);
			return e || (N(t, i) && ot(r, "has", t), ot(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ en(a), s = t ? kt : e ? rn : nn;
			return !e && ot(o, "iterate", rt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return l(n, e ? {
		add: Mt("add"),
		set: Mt("set"),
		delete: Mt("delete"),
		clear: Mt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ en(this), r = At(n), i = /* @__PURE__ */ en(e), a = !t && !/* @__PURE__ */ Qt(e) && !/* @__PURE__ */ Zt(e) ? i : e;
			return r.has.call(n, a) || N(e, a) && r.has.call(n, e) || N(i, a) && r.has.call(n, i) || (n.add(a), st(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Qt(n) && !/* @__PURE__ */ Zt(n) && (n = /* @__PURE__ */ en(n));
			let r = /* @__PURE__ */ en(this), { has: i, get: a } = At(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ en(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? N(n, s) && st(r, "set", e, n, s) : st(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ en(this), { has: n, get: r } = At(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ en(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && st(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ en(this), t = e.size !== 0, n = e.clear();
			return t && st(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = jt(r, e, t);
	}), n;
}
function Pt(e, t) {
	let n = Nt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(f(n, r) && r in t ? n : t, r, i);
}
var Ft = { get: /* @__PURE__ */ Pt(!1, !1) }, It = { get: /* @__PURE__ */ Pt(!1, !0) }, Lt = { get: /* @__PURE__ */ Pt(!0, !1) }, Rt = { get: /* @__PURE__ */ Pt(!0, !0) }, zt = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new WeakMap();
function Ut(e) {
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
function Wt(e) {
	return e.__v_skip || !Object.isExtensible(e) ? 0 : Ut(T(e));
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	return /* @__PURE__ */ Zt(e) ? e : Yt(e, !1, Tt, Ft, zt);
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return Yt(e, !1, Dt, It, Bt);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return Yt(e, !0, Et, Lt, Vt);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return Yt(e, !0, Ot, Rt, Ht);
}
function Yt(e, t, n, r, i) {
	if (!x(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
	let a = Wt(e);
	if (a === 0) return e;
	let o = i.get(e);
	if (o) return o;
	let s = new Proxy(e, a === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return /* @__PURE__ */ Zt(e) ? /* @__PURE__ */ Xt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function $t(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function en(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ en(t) : e;
}
function tn(e) {
	return !f(e, "__v_skip") && Object.isExtensible(e) && ie(e, "__v_skip", !0), e;
}
var nn = (e) => x(e) ? /* @__PURE__ */ Gt(e) : e, rn = (e) => x(e) ? /* @__PURE__ */ qt(e) : e;
// @__NO_SIDE_EFFECTS__
function an(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	return sn(e, !1);
}
// @__NO_SIDE_EFFECTS__
function on(e) {
	return sn(e, !0);
}
function sn(e, t) {
	return /* @__PURE__ */ an(e) ? e : new cn(e, t);
}
var cn = class {
	constructor(e, t) {
		this.dep = new et(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ en(e), this._value = t ? e : nn(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Qt(e) || /* @__PURE__ */ Zt(e);
		e = n ? e : /* @__PURE__ */ en(e), N(e, t) && (this._rawValue = e, this._value = n ? e : nn(e), this.dep.trigger());
	}
};
function ln(e) {
	e.dep && e.dep.trigger();
}
function R(e) {
	return /* @__PURE__ */ an(e) ? e.value : e;
}
function un(e) {
	return v(e) ? e() : R(e);
}
var dn = {
	get: (e, t, n) => t === "__v_raw" ? e : R(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ an(i) && !/* @__PURE__ */ an(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function fn(e) {
	return /* @__PURE__ */ Xt(e) ? e : new Proxy(e, dn);
}
var pn = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new et(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function mn(e) {
	return new pn(e);
}
// @__NO_SIDE_EFFECTS__
function hn(e) {
	let t = p(e) ? Array(e.length) : {};
	for (let n in e) t[n] = yn(e, n);
	return t;
}
var gn = class {
	constructor(e, t, n) {
		this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = b(t) ? t : String(t), this._raw = /* @__PURE__ */ en(e);
		let r = !0, i = e;
		if (!p(e) || b(this._key) || !D(this._key)) do
			r = !/* @__PURE__ */ $t(i) || /* @__PURE__ */ Qt(i);
		while (r && (i = i.__v_raw));
		this._shallow = r;
	}
	get value() {
		let e = this._object[this._key];
		return this._shallow && (e = R(e)), this._value = e === void 0 ? this._defaultValue : e;
	}
	set value(e) {
		if (this._shallow && /* @__PURE__ */ an(this._raw[this._key])) {
			let t = this._object[this._key];
			if (/* @__PURE__ */ an(t)) {
				t.value = e;
				return;
			}
		}
		this._object[this._key] = e;
	}
	get dep() {
		return ct(this._raw, this._key);
	}
}, _n = class {
	constructor(e) {
		this._getter = e, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
	}
	get value() {
		return this._value = this._getter();
	}
};
// @__NO_SIDE_EFFECTS__
function vn(e, t, n) {
	return /* @__PURE__ */ an(e) ? e : v(e) ? new _n(e) : x(e) && arguments.length > 1 ? yn(e, t, n) : /* @__PURE__ */ L(e);
}
function yn(e, t, n) {
	return new gn(e, t, n);
}
var bn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new et(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Qe - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && Ae !== this) return Ie(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return He(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function xn(e, t, n = !1) {
	let r, i;
	return v(e) ? r = e : (r = e.get, i = e.set), new bn(r, i, n);
}
var Sn = {
	GET: "get",
	HAS: "has",
	ITERATE: "iterate"
}, Cn = {
	SET: "set",
	ADD: "add",
	DELETE: "delete",
	CLEAR: "clear"
}, wn = {}, Tn = /* @__PURE__ */ new WeakMap(), En = void 0;
function Dn() {
	return En;
}
function On(e, t = !1, n = En) {
	if (n) {
		let t = Tn.get(n);
		t || Tn.set(n, t = []), t.push(e);
	}
}
function kn(e, t, n = r) {
	let { immediate: i, deep: o, once: s, scheduler: c, augmentJob: l, call: d } = n, f = (e) => o ? e : /* @__PURE__ */ Qt(e) || o === !1 || o === 0 ? An(e, 1) : An(e), m, h, g, _, y = !1, b = !1;
	if (/* @__PURE__ */ an(e) ? (h = () => e.value, y = /* @__PURE__ */ Qt(e)) : /* @__PURE__ */ Xt(e) ? (h = () => f(e), y = !0) : p(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Xt(e) || /* @__PURE__ */ Qt(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ an(e)) return e.value;
		if (/* @__PURE__ */ Xt(e)) return f(e);
		if (v(e)) return d ? d(e, 2) : e();
	})) : h = v(e) ? t ? d ? () => d(e, 2) : e : () => {
		if (g) {
			Ye();
			try {
				g();
			} finally {
				Xe();
			}
		}
		let t = En;
		En = m;
		try {
			return d ? d(e, 3, [_]) : e(_);
		} finally {
			En = t;
		}
	} : a, t && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => An(e(), t);
	}
	let x = Oe(), S = () => {
		m.stop(), x && x.active && u(x.effects, m);
	};
	if (s && t) {
		let e = t;
		t = (...t) => {
			e(...t), S();
		};
	}
	let C = b ? Array(e.length).fill(wn) : wn, w = (e) => {
		if (!(!(m.flags & 1) || !m.dirty && !e)) if (t) {
			let e = m.run();
			if (o || y || (b ? e.some((e, t) => N(e, C[t])) : N(e, C))) {
				g && g();
				let n = En;
				En = m;
				try {
					let n = [
						e,
						C === wn ? void 0 : b && C[0] === wn ? [] : C,
						_
					];
					C = e, d ? d(t, 3, n) : t(...n);
				} finally {
					En = n;
				}
			}
		} else m.run();
	};
	return l && l(w), m = new Me(h), m.scheduler = c ? () => c(w, !1) : w, _ = (e) => On(e, !1, m), g = m.onStop = () => {
		let e = Tn.get(m);
		if (e) {
			if (d) d(e, 4);
			else for (let t of e) t();
			Tn.delete(m);
		}
	}, t ? i ? w(!0) : C = m.run() : c ? c(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function An(e, t = Infinity, n) {
	if (t <= 0 || !x(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ an(e)) An(e.value, t, n);
	else if (p(e)) for (let r = 0; r < e.length; r++) An(e[r], t, n);
	else if (h(e) || m(e)) e.forEach((e) => {
		An(e, t, n);
	});
	else if (E(e)) {
		for (let r in e) An(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && An(e[r], t, n);
	}
	return e;
}
//#endregion
//#region ../../crm/frontend/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var jn = [];
function Mn(e) {
	jn.push(e);
}
function Nn() {
	jn.pop();
}
function Pn(e, t) {}
var Fn = {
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
}, In = {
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
function Ln(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		zn(e, t, n);
	}
}
function Rn(e, t, n, r) {
	if (v(e)) {
		let i = Ln(e, t, n, r);
		return i && S(i) && i.catch((e) => {
			zn(e, t, n);
		}), i;
	}
	if (p(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Rn(e[a], t, n, r));
		return i;
	}
}
function zn(e, t, n, i = !0) {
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
			Ye(), Ln(o, null, 10, [
				e,
				i,
				a
			]), Xe();
			return;
		}
	}
	Bn(e, n, a, i, s);
}
function Bn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var Vn = [], Hn = -1, Un = [], Wn = null, Gn = 0, Kn = /* @__PURE__ */ Promise.resolve(), qn = null;
function Jn(e) {
	let t = qn || Kn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Yn(e) {
	let t = Hn + 1, n = Vn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Vn[r], a = tr(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Xn(e) {
	if (!(e.flags & 1)) {
		let t = tr(e), n = Vn[Vn.length - 1];
		!n || !(e.flags & 2) && t >= tr(n) ? Vn.push(e) : Vn.splice(Yn(t), 0, e), e.flags |= 1, Zn();
	}
}
function Zn() {
	qn ||= Kn.then(nr);
}
function Qn(e) {
	p(e) ? Un.push(...e) : Wn && e.id === -1 ? Wn.splice(Gn + 1, 0, e) : e.flags & 1 || (Un.push(e), e.flags |= 1), Zn();
}
function $n(e, t, n = Hn + 1) {
	for (; n < Vn.length; n++) {
		let t = Vn[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			Vn.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function er(e) {
	if (Un.length) {
		let e = [...new Set(Un)].sort((e, t) => tr(e) - tr(t));
		if (Un.length = 0, Wn) {
			Wn.push(...e);
			return;
		}
		for (Wn = e, Gn = 0; Gn < Wn.length; Gn++) {
			let e = Wn[Gn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Wn = null, Gn = 0;
	}
}
var tr = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function nr(e) {
	try {
		for (Hn = 0; Hn < Vn.length; Hn++) {
			let e = Vn[Hn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Ln(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Hn < Vn.length; Hn++) {
			let e = Vn[Hn];
			e && (e.flags &= -2);
		}
		Hn = -1, Vn.length = 0, er(e), qn = null, (Vn.length || Un.length) && nr(e);
	}
}
var rr, ir = [];
function ar(e, t) {
	rr = e, rr ? (rr.enabled = !0, ir.forEach(({ event: e, args: t }) => rr.emit(e, ...t)), ir = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		ar(e, t);
	}), setTimeout(() => {
		rr || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, ir = []);
	}, 3e3)) : ir = [];
}
var or = null, sr = null;
function cr(e) {
	let t = or;
	return or = e, sr = e && e.type.__scopeId || null, t;
}
function lr(e) {
	sr = e;
}
function ur() {
	sr = null;
}
var dr = (e) => z;
function z(e, t = or, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && rs(-1);
		let i = cr(t), a;
		try {
			a = e(...n);
		} finally {
			cr(i), r._d && rs(1);
		}
		return a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function fr(e, t) {
	if (or === null) return e;
	let n = zs(or), i = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [a, o, s, c = r] = t[e];
		a && (v(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && An(o), i.push({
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
function pr(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Ye(), Rn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Xe());
	}
}
function mr(e, t) {
	if (xs) {
		let n = xs.provides, r = xs.parent && xs.parent.provides;
		r === n && (n = xs.provides = Object.create(r)), n[e] = t;
	}
}
function hr(e, t, n = !1) {
	let r = Ss();
	if (r || Ga) {
		let i = Ga ? Ga._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && v(t) ? t.call(r && r.proxy) : t;
	}
}
function gr() {
	return !!(Ss() || Ga);
}
var _r = /* @__PURE__ */ Symbol.for("v-scx"), vr = () => hr(_r);
function yr(e, t) {
	return Sr(e, null, t);
}
function br(e, t) {
	return Sr(e, null, { flush: "post" });
}
function xr(e, t) {
	return Sr(e, null, { flush: "sync" });
}
function B(e, t, n) {
	return Sr(e, t, n);
}
function Sr(e, t, n = r) {
	let { immediate: i, deep: o, flush: s, once: c } = n, u = l({}, n), d = t && i || !t && s !== "post", f;
	if (Os) {
		if (s === "sync") {
			let e = vr();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = a, e.resume = a, e.pause = a, e;
		}
	}
	let p = xs;
	u.call = (e, t, n) => Rn(e, p, t, n);
	let m = !1;
	s === "post" ? u.scheduler = (e) => {
		To(e, p && p.suspense);
	} : s !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : Xn(e);
	}), u.augmentJob = (e) => {
		t && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = kn(e, t, u);
	return Os && (f ? f.push(h) : d && h()), h;
}
function Cr(e, t, n) {
	let r = this.proxy, i = y(e) ? e.includes(".") ? wr(r, e) : () => r[e] : e.bind(r, r), a;
	v(t) ? a = t : (a = t.handler, n = t);
	let o = Ts(this), s = Sr(i, a.bind(r), n);
	return o(), s;
}
function wr(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Tr = /* @__PURE__ */ new WeakMap(), Er = /* @__PURE__ */ Symbol("_vte"), Dr = (e) => e.__isTeleport, Or = (e) => e && (e.disabled || e.disabled === ""), kr = (e) => e && (e.defer || e.defer === ""), Ar = (e) => typeof SVGElement < "u" && e instanceof SVGElement, jr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Mr = (e, t) => {
	let n = e && e.to;
	return y(n) ? t ? t(n) : null : n;
}, Nr = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g } } = l, _ = Or(t.props), { dynamicChildren: v } = t, y = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, b = (e = t) => {
			let n = Or(e.props), r = e.target = Mr(e.props, m), a = Rr(r, e, h, p);
			r && (o !== "svg" && Ar(r) ? o = "svg" : o !== "mathml" && jr(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (y(e, r, a), Lr(e, !1)));
		}, x = (e) => {
			let t = () => {
				Tr.get(e) === t && (Tr.delete(e), Or(e.props) && (y(e, n, e.anchor), Lr(e, !0)), b(e));
			};
			Tr.set(e, t), To(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), kr(t.props) || a && a.pendingBranch) {
				x(t);
				return;
			}
			_ && (y(t, n, i), Lr(t, !0)), b();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = Tr.get(e);
			if (u) {
				u.flags |= 8, Tr.delete(e), x(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = Or(e.props), y = g ? n : p, b = g ? r : h;
			if (o === "svg" || Ar(p) ? o = "svg" : (o === "mathml" || jr(p)) && (o = "mathml"), v ? (f(e.dynamicChildren, v, y, i, a, o, s), Mo(e, t, !0)) : c || d(e, t, y, b, i, a, o, s, !1), _) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Pr(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = t.target = Mr(t.props, m);
				e && Pr(t, e, null, l, 0);
			} else g && Pr(t, p, h, l, 1);
			Lr(t, _);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = a || !Or(f), m = Tr.get(e);
		if (m && (m.flags |= 8, Tr.delete(e), p = !1), d && (i(l), i(u)), a && i(c), o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, p, !!i.dynamicChildren);
		}
	},
	move: Pr,
	hydrate: Fr
};
function Pr(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && r(e.targetAnchor, t, n);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), (!d || Or(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function Fr(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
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
	let m = t.target = Mr(t.props, c), h = Or(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || Rr(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || Rr(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), Lr(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var Ir = Nr;
function Lr(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function Rr(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[Er] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var zr = /* @__PURE__ */ Symbol("_leaveCb"), Br = /* @__PURE__ */ Symbol("_enterCb");
function Vr() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return Bi(() => {
		e.isMounted = !0;
	}), Ui(() => {
		e.isUnmounting = !0;
	}), e;
}
var Hr = [Function, Array], Ur = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: Hr,
	onEnter: Hr,
	onAfterEnter: Hr,
	onEnterCancelled: Hr,
	onBeforeLeave: Hr,
	onLeave: Hr,
	onAfterLeave: Hr,
	onLeaveCancelled: Hr,
	onBeforeAppear: Hr,
	onAppear: Hr,
	onAfterAppear: Hr,
	onAppearCancelled: Hr
}, Wr = (e) => {
	let t = e.subTree;
	return t.component ? Wr(t.component) : t;
}, Gr = {
	name: "BaseTransition",
	props: Ur,
	setup(e, { slots: t }) {
		let n = Ss(), r = Vr();
		return () => {
			let i = t.default && $r(t.default(), !0);
			if (!i || !i.length) return;
			let a = Kr(i), o = /* @__PURE__ */ en(e), { mode: s } = o;
			if (r.isLeaving) return Xr(a);
			let c = Zr(a);
			if (!c) return Xr(a);
			let l = Yr(c, o, r, n, (e) => l = e);
			c.type !== Zo && Qr(c, l);
			let u = n.subTree && Zr(n.subTree);
			if (u && u.type !== Zo && !os(u, c) && Wr(n).type !== Zo) {
				let e = Yr(u, o, r, n);
				if (Qr(u, e), s === "out-in" && c.type !== Zo) return r.isLeaving = !0, e.afterLeave = () => {
					r.isLeaving = !1, n.job.flags & 8 || n.update(), delete e.afterLeave, u = void 0;
				}, Xr(a);
				s === "in-out" && c.type !== Zo ? e.delayLeave = (e, t, n) => {
					let i = Jr(r, u);
					i[String(u.key)] = u, e[zr] = () => {
						t(), e[zr] = void 0, delete l.delayedLeave, u = void 0;
					}, l.delayedLeave = () => {
						n(), delete l.delayedLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function Kr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Zo) {
			t = n;
			break;
		}
	}
	return t;
}
var qr = Gr;
function Jr(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function Yr(e, t, n, r, i) {
	let { appear: a, mode: o, persisted: s = !1, onBeforeEnter: c, onEnter: l, onAfterEnter: u, onEnterCancelled: d, onBeforeLeave: f, onLeave: m, onAfterLeave: h, onLeaveCancelled: g, onBeforeAppear: _, onAppear: v, onAfterAppear: y, onAppearCancelled: b } = t, x = String(e.key), S = Jr(n, e), C = (e, t) => {
		e && Rn(e, r, 9, t);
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
			t[zr] && t[zr](!0);
			let i = S[x];
			i && os(e, i) && i.el[zr] && i.el[zr](), C(r, [t]);
		},
		enter(t) {
			if (S[x] === e) return;
			let r = l, i = u, o = d;
			if (!n.isMounted) if (a) r = v || l, i = y || u, o = b || d;
			else return;
			let s = !1;
			t[Br] = (e) => {
				s || (s = !0, C(e ? o : i, [t]), T.delayedLeave && T.delayedLeave(), t[Br] = void 0);
			};
			let c = t[Br].bind(null, !1);
			r ? w(r, [t, c]) : c();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[Br] && t[Br](!0), n.isUnmounting) return r();
			C(f, [t]);
			let a = !1;
			t[zr] = (n) => {
				a || (a = !0, r(), C(n ? g : h, [t]), t[zr] = void 0, S[i] === e && delete S[i]);
			};
			let o = t[zr].bind(null, !1);
			S[i] = e, m ? w(m, [t, o]) : o();
		},
		clone(e) {
			let a = Yr(e, t, n, r, i);
			return i && i(a), a;
		}
	};
	return T;
}
function Xr(e) {
	if (Oi(e)) return e = ds(e), e.children = null, e;
}
function Zr(e) {
	if (!Oi(e)) return Dr(e.type) && e.children ? Kr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && v(n.default)) return n.default();
	}
}
function Qr(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, Qr(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function $r(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === U ? (o.patchFlag & 128 && i++, r = r.concat($r(o.children, t, s))) : (t || o.type !== Zo) && r.push(s == null ? o : ds(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
// @__NO_SIDE_EFFECTS__
function V(e, t) {
	return v(e) ? /* @__PURE__ */ l({ name: e.name }, t, { setup: e }) : e;
}
function ei() {
	let e = Ss();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ti(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function ni(e) {
	let t = Ss(), n = /* @__PURE__ */ on(null);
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
function ri(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var ii = /* @__PURE__ */ new WeakMap();
function ai(e, t, n, i, a = !1) {
	if (p(e)) {
		e.forEach((e, r) => ai(e, t && (p(t) ? t[r] : t), n, i, a));
		return;
	}
	if (Ti(i) && !a) {
		i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && ai(e, t, n, i.component.subTree);
		return;
	}
	let s = i.shapeFlag & 4 ? zs(i.component) : i.el, c = a ? null : s, { i: l, r: d } = e, m = t && t.r, h = l.refs === r ? l.refs = {} : l.refs, g = l.setupState, _ = /* @__PURE__ */ en(g), b = g === r ? o : (e) => !ri(h, e) && f(_, e), x = (e, t) => !(t && ri(h, t));
	if (m != null && m !== d) {
		if (oi(t), y(m)) h[m] = null, b(m) && (g[m] = null);
		else if (/* @__PURE__ */ an(m)) {
			let e = t;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (v(d)) Ln(d, l, 12, [c, h]);
	else {
		let t = y(d), r = /* @__PURE__ */ an(d);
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
					i(), ii.delete(e);
				};
				t.id = -1, ii.set(e, t), To(t, n);
			} else oi(e), i();
		}
	}
}
function oi(e) {
	let t = ii.get(e);
	t && (t.flags |= 8, ii.delete(e));
}
var si = !1, ci = () => {
	si ||= (console.error("Hydration completed but contains mismatches."), !0);
}, li = (e) => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject", ui = (e) => e.namespaceURI.includes("MathML"), di = (e) => {
	if (e.nodeType === 1) {
		if (li(e)) return "svg";
		if (ui(e)) return "mathml";
	}
}, fi = (e) => e.nodeType === 8;
function pi(e) {
	let { mt: t, p: n, o: { patchProp: r, createText: i, nextSibling: a, parentNode: o, remove: c, insert: l, createComment: u } } = e, d = (e, t) => {
		if (!t.hasChildNodes()) {
			n(null, e, t), er(), t._vnode = e;
			return;
		}
		f(t.firstChild, e, null, null, null), er(), t._vnode = e;
	}, f = (n, r, s, c, u, d = !1) => {
		d ||= !!r.dynamicChildren;
		let b = fi(n) && n.data === "[", x = () => g(n, r, s, c, u, b), { type: S, ref: C, shapeFlag: w, patchFlag: T } = r, E = n.nodeType;
		r.el = n, T === -2 && (d = !1, r.dynamicChildren = null);
		let D = null;
		switch (S) {
			case Xo:
				E === 3 ? (n.data !== r.children && (ci(), n.data = r.children), D = a(n)) : r.children === "" ? (l(r.el = i(""), o(n), n), D = n) : D = x();
				break;
			case Zo:
				y(n) ? (D = a(n), v(r.el = n.content.firstChild, n, s)) : D = E !== 8 || b ? x() : a(n);
				break;
			case Qo:
				if (b && (n = a(n), E = n.nodeType), E === 1 || E === 3) {
					D = n;
					let e = !r.children.length;
					for (let t = 0; t < r.staticCount; t++) e && (r.children += D.nodeType === 1 ? D.outerHTML : D.data), t === r.staticCount - 1 && (r.anchor = D), D = a(D);
					return b ? a(D) : D;
				}
				x();
				break;
			case U:
				D = b ? h(n, r, s, c, u, d) : x();
				break;
			default: if (w & 1) D = (E !== 1 || r.type.toLowerCase() !== n.tagName.toLowerCase()) && !y(n) ? x() : p(n, r, s, c, u, d);
			else if (w & 6) {
				r.slotScopeIds = u;
				let e = o(n);
				if (D = b ? _(n) : fi(n) && n.data === "teleport start" ? _(n, n.data, "teleport end") : a(n), t(r, e, null, s, c, di(e), d), Ti(r) && !r.type.__asyncResolved) {
					let t;
					b ? (t = J(U), t.anchor = D ? D.previousSibling : e.lastChild) : t = n.nodeType === 3 ? fs("") : J("div"), t.el = n, r.component.subTree = t;
				}
			} else w & 64 ? D = E === 8 ? r.type.hydrate(n, r, s, c, u, d, e, m) : x() : w & 128 && (D = r.type.hydrate(n, r, s, c, di(o(n)), u, d, e, f));
		}
		return C != null && ai(C, null, c, r), D;
	}, p = (e, t, n, i, a, o) => {
		o ||= !!t.dynamicChildren;
		let { type: l, props: u, patchFlag: d, shapeFlag: f, dirs: p, transition: h } = t, g = l === "input" || l === "option";
		if (g || d !== -1) {
			p && pr(t, null, n, "created");
			let l = !1;
			if (y(e)) {
				l = jo(null, h) && n && n.vnode.props && n.vnode.props.appear;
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
					gi(e, 1) || ci();
					let t = r;
					r = r.nextSibling, c(t);
				}
			} else if (f & 8) {
				let n = t.children;
				n[0] === "\n" && (e.tagName === "PRE" || e.tagName === "TEXTAREA") && (n = n.slice(1));
				let { textContent: r } = e;
				r !== n && r !== n.replace(/\r\n|\r/g, "\n") && (gi(e, 0) || ci(), e.textContent = t.children);
			}
			if (u) {
				if (g || !o || d & 48) {
					let t = e.tagName.includes("-");
					for (let i in u) (g && (i.endsWith("value") || i === "indeterminate") || s(i) && !O(i) || i[0] === "." || t && !O(i)) && r(e, i, null, u[i], void 0, n);
				} else if (u.onClick) r(e, "onClick", null, u.onClick, void 0, n);
				else if (d & 4 && /* @__PURE__ */ Xt(u.style)) for (let e in u.style) u.style[e];
			}
			let _;
			(_ = u && u.onVnodeBeforeMount) && _s(_, n, t), p && pr(t, null, n, "beforeMount"), ((_ = u && u.onVnodeMounted) || p || l) && qo(() => {
				_ && _s(_, n, t), l && h.enter(e), p && pr(t, null, n, "mounted");
			}, i);
		}
		return e.nextSibling;
	}, m = (e, t, r, o, s, c, u) => {
		u ||= !!t.dynamicChildren;
		let d = t.children, p = d.length;
		for (let t = 0; t < p; t++) {
			let m = u ? d[t] : d[t] = ms(d[t]), h = m.type === Xo;
			e ? (h && !u && t + 1 < p && ms(d[t + 1]).type === Xo && (l(i(e.data.slice(m.children.length)), r, a(e)), e.data = m.children), e = f(e, m, o, s, c, u)) : h && !m.children ? l(m.el = i(""), r) : (gi(r, 1) || ci(), n(null, m, r, null, o, s, di(r), c));
		}
		return e;
	}, h = (e, t, n, r, i, s) => {
		let { slotScopeIds: c } = t;
		c && (i = i ? i.concat(c) : c);
		let d = o(e), f = m(a(e), t, d, n, r, i, s);
		return f && fi(f) && f.data === "]" ? a(t.anchor = f) : (ci(), l(t.anchor = u("]"), d, f), f);
	}, g = (e, t, r, i, s, l) => {
		if (gi(e.parentElement, 1) || ci(), t.el = null, l) {
			let t = _(e);
			for (;;) {
				let n = a(e);
				if (n && n !== t) c(n);
				else break;
			}
		}
		let u = a(e), d = o(e);
		return c(e), n(null, t, d, u, r, i, di(d), s), r && (r.vnode.el = t.el, ao(r, t.el)), u;
	}, _ = (e, t = "[", n = "]") => {
		let r = 0;
		for (; e;) if (e = a(e), e && fi(e) && (e.data === t && r++, e.data === n)) {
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
var mi = "data-allow-mismatch", hi = {
	0: "text",
	1: "children",
	2: "class",
	3: "style",
	4: "attribute"
};
function gi(e, t) {
	if (t === 0 || t === 1) for (; e && !e.hasAttribute(mi);) e = e.parentElement;
	let n = e && e.getAttribute(mi);
	if (n == null) return !1;
	if (n === "") return !0;
	{
		let e = n.split(",");
		return t === 0 && e.includes("children") ? !0 : e.includes(hi[t]);
	}
}
var _i = ce().requestIdleCallback || ((e) => setTimeout(e, 1)), vi = ce().cancelIdleCallback || ((e) => clearTimeout(e)), yi = (e = 1e4) => (t) => {
	let n = _i(t, { timeout: e });
	return () => vi(n);
};
function bi(e) {
	let { top: t, left: n, bottom: r, right: i } = e.getBoundingClientRect(), { innerHeight: a, innerWidth: o } = window;
	return (t > 0 && t < a || r > 0 && r < a) && (n > 0 && n < o || i > 0 && i < o);
}
var xi = (e) => (t, n) => {
	let r = new IntersectionObserver((e) => {
		for (let n of e) if (n.isIntersecting) {
			r.disconnect(), t();
			break;
		}
	}, e);
	return n((e) => {
		if (e instanceof Element) {
			if (bi(e)) return t(), r.disconnect(), !1;
			r.observe(e);
		}
	}), () => r.disconnect();
}, Si = (e) => (t) => {
	if (e) {
		let n = matchMedia(e);
		if (n.matches) t();
		else return n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t);
	}
}, Ci = (e = []) => (t, n) => {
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
function wi(e, t) {
	if (fi(e) && e.data === "[") {
		let n = 1, r = e.nextSibling;
		for (; r;) {
			if (r.nodeType === 1) {
				if (t(r) === !1) break;
			} else if (fi(r)) if (r.data === "]") {
				if (--n === 0) break;
			} else r.data === "[" && n++;
			r = r.nextSibling;
		}
	} else t(e);
}
var Ti = (e) => !!e.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function Ei(e) {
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
	return /* @__PURE__ */ V({
		name: "AsyncComponentWrapper",
		__asyncLoader: p,
		__asyncHydrate(e, t, n) {
			let r = !1;
			(t.bu ||= []).push(() => r = !0);
			let i = () => {
				r || n();
			}, o = a ? () => {
				let n = a(i, (t) => wi(e, t));
				n && (t.bum ||= []).push(n);
			} : i;
			u ? o() : p().then(() => !t.isUnmounted && o());
		},
		get __asyncResolved() {
			return u;
		},
		setup() {
			let e = xs;
			if (ti(e), u) return () => Di(u, e);
			let t = (t) => {
				l = null, zn(t, e, 13, !r);
			};
			if (s && e.suspense || Os) return p().then((t) => () => Di(t, e)).catch((e) => (t(e), () => r ? J(r, { error: e }) : null));
			let a = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(!!i);
			return i && setTimeout(() => {
				d.value = !1;
			}, i), o != null && setTimeout(() => {
				if (!a.value && !c.value) {
					let e = /* @__PURE__ */ Error(`Async component timed out after ${o}ms.`);
					t(e), c.value = e;
				}
			}, o), p().then(() => {
				a.value = !0, e.parent && Oi(e.parent.vnode) && e.parent.update();
			}).catch((e) => {
				t(e), c.value = e;
			}), () => {
				if (a.value && u) return Di(u, e);
				if (c.value && r) return J(r, { error: c.value });
				if (n && !d.value) return Di(n, e);
			};
		}
	});
}
function Di(e, t) {
	let { ref: n, props: r, children: i, ce: a } = t.vnode, o = J(e, r, i);
	return o.ref = n, o.ce = a, delete t.vnode.ce, o;
}
var Oi = (e) => e.type.__isKeepAlive, ki = {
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
		let n = Ss(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), To(() => {
				a.isDeactivated = !1, a.a && re(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && _s(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			Fo(t.m), Fo(t.a), l(e, f, null, 1, s), To(() => {
				t.da && re(t.da);
				let n = e.props && e.props.onVnodeUnmounted;
				n && _s(n, t.parent, e), t.isDeactivated = !0;
			}, s);
		};
		function p(e) {
			Fi(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = Bs(Ti(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !os(t, o)) ? p(t) : o && Fi(o), i.delete(e), a.delete(e);
		}
		B(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => Ai(e, t)), t && m((e) => !Ai(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			g != null && (Lo(n.subTree.type) ? To(() => {
				i.set(g, Ii(n.subTree));
			}, n.subTree.suspense) : i.set(g, Ii(n.subTree)));
		};
		return Bi(_), Hi(_), Ui(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = Ii(t);
				if (e.type === i.type && e.key === i.key) {
					Fi(i);
					let e = i.component.da;
					e && To(e, r);
					return;
				}
				p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!as(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = Ii(r);
			if (s.type === Zo) return o = null, s;
			let c = s.type, l = Bs(Ti(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !Ai(u, l)) || d && l && Ai(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = ds(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && Qr(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, Lo(r.type) ? r : s;
		};
	}
};
function Ai(e, t) {
	return p(e) ? e.some((e) => Ai(e, t)) : y(e) ? e.split(",").includes(t) : _(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function ji(e, t) {
	Ni(e, "a", t);
}
function Mi(e, t) {
	Ni(e, "da", t);
}
function Ni(e, t, n = xs) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Li(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Oi(e.parent.vnode) && Pi(r, t, n, e), e = e.parent;
	}
}
function Pi(e, t, n, r) {
	let i = Li(t, e, r, !0);
	Wi(() => {
		u(r[t], i);
	}, n);
}
function Fi(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function Ii(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function Li(e, t, n = xs, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ye();
			let i = Ts(n), a = Rn(t, n, e, r);
			return i(), Xe(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Ri = (e) => (t, n = xs) => {
	(!Os || e === "sp") && Li(e, (...e) => t(...e), n);
}, zi = Ri("bm"), Bi = Ri("m"), Vi = Ri("bu"), Hi = Ri("u"), Ui = Ri("bum"), Wi = Ri("um"), Gi = Ri("sp"), Ki = Ri("rtg"), qi = Ri("rtc");
function Ji(e, t = xs) {
	Li("ec", e, t);
}
var Yi = "components", Xi = "directives";
function Zi(e, t) {
	return ta(Yi, e, !0, t) || e;
}
var Qi = /* @__PURE__ */ Symbol.for("v-ndc");
function $i(e) {
	return y(e) ? ta(Yi, e, !1) || e : e || Qi;
}
function ea(e) {
	return ta(Xi, e);
}
function ta(e, t, n = !0, r = !1) {
	let i = or || xs;
	if (i) {
		let n = i.type;
		if (e === Yi) {
			let e = Bs(n, !1);
			if (e && (e === t || e === j(t) || e === te(j(t)))) return n;
		}
		let a = na(i[e] || n[e], t) || na(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function na(e, t) {
	return e && (e[t] || e[j(t)] || e[te(j(t))]);
}
function ra(e, t, n, r) {
	let i, a = n && n[r], o = p(e);
	if (o || y(e)) {
		let n = o && /* @__PURE__ */ Xt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Qt(e), s = /* @__PURE__ */ Zt(e), e = ut(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? rn(nn(e[n])) : nn(e[n]) : e[n], n, void 0, a && a[n]);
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
function ia(e, t) {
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
function H(e, t, n = {}, r, i) {
	if (or.ce || or.parent && Ti(or.parent) && or.parent.ce) {
		let e = Object.keys(n).length > 0;
		return t !== "default" && (n.name = t), W(), K(U, null, [J("slot", n, r && r())], e ? -2 : 64);
	}
	let a = e[t];
	a && a._c && (a._d = !1), W();
	let o = a && aa(a(n)), s = n.key || o && o.key, c = K(U, { key: (s && !b(s) ? s : `_${t}`) + (!o && r ? "_fb" : "") }, o || (r ? r() : []), o && e._ === 1 ? 64 : -2);
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), a && a._c && (a._d = !0), c;
}
function aa(e) {
	return e.some((e) => !as(e) || !(e.type === Zo || e.type === U && !aa(e.children))) ? e : null;
}
function oa(e, t) {
	let n = {};
	for (let r in e) n[t && /[A-Z]/.test(r) ? `on:${r}` : ne(r)] = e[r];
	return n;
}
var sa = (e) => e ? Ds(e) ? zs(e) : sa(e.parent) : null, ca = /* @__PURE__ */ l(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => sa(e.parent),
	$root: (e) => sa(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Ma(e),
	$forceUpdate: (e) => e.f ||= () => {
		Xn(e.update);
	},
	$nextTick: (e) => e.n ||= Jn.bind(e.proxy),
	$watch: (e) => Cr.bind(e)
}), la = (e, t) => e !== r && !e.__isScriptSetup && f(e, t), ua = {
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
			else if (la(i, t)) return s[t] = 1, i[t];
			else if (a !== r && f(a, t)) return s[t] = 2, a[t];
			else if (f(o, t)) return s[t] = 3, o[t];
			else if (n !== r && f(n, t)) return s[t] = 4, n[t];
			else Da && (s[t] = 0);
		}
		let u = ca[t], d, p;
		if (u) return t === "$attrs" && ot(e.attrs, "get", ""), u(e);
		if ((d = c.__cssModules) && (d = d[t])) return d;
		if (n !== r && f(n, t)) return s[t] = 4, n[t];
		if (p = l.config.globalProperties, f(p, t)) return p[t];
	},
	set({ _: e }, t, n) {
		let { data: i, setupState: a, ctx: o } = e;
		return la(a, t) ? (a[t] = n, !0) : i !== r && f(i, t) ? (i[t] = n, !0) : f(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(n[c] || e !== r && c[0] !== "$" && f(e, c) || la(t, c) || f(o, c) || f(i, c) || f(ca, c) || f(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? f(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
}, da = /* @__PURE__ */ l({}, ua, {
	get(e, t) {
		if (t !== Symbol.unscopables) return ua.get(e, t, e);
	},
	has(e, t) {
		return t[0] !== "_" && !le(t);
	}
});
function fa() {
	return null;
}
function pa() {
	return null;
}
function ma(e) {}
function ha(e) {}
function ga() {
	return null;
}
function _a() {}
function va(e, t) {
	return null;
}
function ya() {
	return xa("useSlots").slots;
}
function ba() {
	return xa("useAttrs").attrs;
}
function xa(e) {
	let t = Ss();
	return t.setupContext ||= Rs(t);
}
function Sa(e) {
	return p(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Ca(e, t) {
	let n = Sa(e);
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
function wa(e, t) {
	return !e || !t ? e || t : p(e) && p(t) ? e.concat(t) : l({}, Sa(e), Sa(t));
}
function Ta(e, t) {
	let n = {};
	for (let r in e) t.includes(r) || Object.defineProperty(n, r, {
		enumerable: !0,
		get: () => e[r]
	});
	return n;
}
function Ea(e) {
	let t = Ss(), n = Os, r = e();
	Es(), n && ws(!1);
	let i = () => {
		Ts(t), n && ws(!0);
	}, a = () => {
		Ss() !== t && t.scope.off(), Es(), n && ws(!1);
	};
	return S(r) && (r = r.catch((e) => {
		throw i(), Promise.resolve().then(() => Promise.resolve().then(a)), e;
	})), [r, () => {
		i(), Promise.resolve().then(a);
	}];
}
var Da = !0;
function Oa(e) {
	let t = Ma(e), n = e.proxy, r = e.ctx;
	Da = !1, t.beforeCreate && Aa(t.beforeCreate, e, "bc");
	let { data: i, computed: o, methods: s, watch: c, provide: l, inject: u, created: d, beforeMount: f, mounted: m, beforeUpdate: h, updated: g, activated: _, deactivated: y, beforeDestroy: b, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: D, errorCaptured: O, serverPrefetch: k, expose: A, inheritAttrs: j, components: M, directives: ee, filters: te } = t;
	if (u && ka(u, r, null), s) for (let e in s) {
		let t = s[e];
		v(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		x(t) && (e.data = /* @__PURE__ */ Gt(t));
	}
	if (Da = !0, o) for (let e in o) {
		let t = o[e], i = Q({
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
	if (c) for (let e in c) ja(c[e], r, n, e);
	if (l) {
		let e = v(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			mr(t, e[t]);
		});
	}
	d && Aa(d, e, "c");
	function ne(e, t) {
		p(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (ne(zi, f), ne(Bi, m), ne(Vi, h), ne(Hi, g), ne(ji, _), ne(Mi, y), ne(Ji, O), ne(qi, E), ne(Ki, D), ne(Ui, S), ne(Wi, w), ne(Gi, k), p(A)) if (A.length) {
		let t = e.exposed ||= {};
		A.forEach((e) => {
			Object.defineProperty(t, e, {
				get: () => n[e],
				set: (t) => n[e] = t,
				enumerable: !0
			});
		});
	} else e.exposed ||= {};
	T && e.render === a && (e.render = T), j != null && (e.inheritAttrs = j), M && (e.components = M), ee && (e.directives = ee), k && ti(e);
}
function ka(e, t, n = a) {
	p(e) && (e = La(e));
	for (let n in e) {
		let r = e[n], i;
		i = x(r) ? "default" in r ? hr(r.from || n, r.default, !0) : hr(r.from || n) : hr(r), /* @__PURE__ */ an(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Aa(e, t, n) {
	Rn(p(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ja(e, t, n, r) {
	let i = r.includes(".") ? wr(n, r) : () => n[r];
	if (y(e)) {
		let n = t[e];
		v(n) && B(i, n);
	} else if (v(e)) B(i, e.bind(n));
	else if (x(e)) if (p(e)) e.forEach((e) => ja(e, t, n, r));
	else {
		let r = v(e.handler) ? e.handler.bind(n) : t[e.handler];
		v(r) && B(i, r, e);
	}
}
function Ma(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Na(c, e, o, !0)), Na(c, t, o)), x(t) && a.set(t, c), c;
}
function Na(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Na(e, a, n, !0), i && i.forEach((t) => Na(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Pa[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Pa = {
	data: Fa,
	props: Ba,
	emits: Ba,
	methods: za,
	computed: za,
	beforeCreate: Ra,
	created: Ra,
	beforeMount: Ra,
	mounted: Ra,
	beforeUpdate: Ra,
	updated: Ra,
	beforeDestroy: Ra,
	beforeUnmount: Ra,
	destroyed: Ra,
	unmounted: Ra,
	activated: Ra,
	deactivated: Ra,
	errorCaptured: Ra,
	serverPrefetch: Ra,
	components: za,
	directives: za,
	watch: Va,
	provide: Fa,
	inject: Ia
};
function Fa(e, t) {
	return t ? e ? function() {
		return l(v(e) ? e.call(this, this) : e, v(t) ? t.call(this, this) : t);
	} : t : e;
}
function Ia(e, t) {
	return za(La(e), La(t));
}
function La(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function Ra(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function za(e, t) {
	return e ? l(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ba(e, t) {
	return e ? p(e) && p(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : l(/* @__PURE__ */ Object.create(null), Sa(e), Sa(t ?? {})) : t;
}
function Va(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = l(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = Ra(e[r], t[r]);
	return n;
}
function Ha() {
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
var Ua = 0;
function Wa(e, t) {
	return function(n, r = null) {
		v(n) || (n = l({}, n)), r != null && !x(r) && (r = null);
		let i = Ha(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Ua++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Gs,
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
					let u = c._ceVNode || J(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, zs(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Rn(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = Ga;
				Ga = c;
				try {
					return e();
				} finally {
					Ga = t;
				}
			}
		};
		return c;
	};
}
var Ga = null;
function Ka(e, t, n = r) {
	let i = Ss(), a = j(t), o = ee(t), s = qa(e, a), c = mn((s, c) => {
		let l, u = r, d;
		return xr(() => {
			let t = e[a];
			N(l, t) && (l = t, c());
		}), {
			get() {
				return s(), n.get ? n.get(l) : l;
			},
			set(e) {
				let s = n.set ? n.set(e) : e;
				if (!N(s, l) && !(u !== r && N(e, u))) return;
				let f = i.vnode.props;
				f && (t in f || a in f || o in f) && (`onUpdate:${t}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f) || (l = e, c()), i.emit(`update:${t}`, s), N(e, s) && N(e, u) && !N(s, d) && c(), u = e, d = s;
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
var qa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${j(t)}Modifiers`] || e[`${ee(t)}Modifiers`];
function Ja(e, t, ...n) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || r, a = n, o = t.startsWith("update:"), s = o && qa(i, t.slice(7));
	s && (s.trim && (a = n.map((e) => y(e) ? e.trim() : e)), s.number && (a = n.map(ae)));
	let c, l = i[c = ne(t)] || i[c = ne(j(t))];
	!l && o && (l = i[c = ne(ee(t))]), l && Rn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, Rn(u, e, 6, a);
	}
}
var Ya = /* @__PURE__ */ new WeakMap();
function Xa(e, t, n = !1) {
	let r = n ? Ya : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!v(e)) {
		let r = (e) => {
			let n = Xa(e, t, !0);
			n && (s = !0, l(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (x(e) && r.set(e, null), null) : (p(a) ? a.forEach((e) => o[e] = null) : l(o, a), x(e) && r.set(e, o), o);
}
function Za(e, t) {
	return !e || !s(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), f(e, t[0].toLowerCase() + t.slice(1)) || f(e, ee(t)) || f(e, t));
}
function Qa(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = cr(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ms(u.call(t, e, d, f, m, p, h)), y = s;
		} else {
			let e = t;
			v = ms(e.length > 1 ? e(f, {
				attrs: s,
				slots: o,
				emit: l
			}) : e(f, null)), y = t.props ? s : eo(s);
		}
	} catch (t) {
		$o.length = 0, zn(t, e, 1), v = J(Zo);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(c) && (y = to(y, a)), b = ds(b, y, !1, !0));
	}
	return n.dirs && (b = ds(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Qr(b, n.transition), v = b, cr(_), v;
}
function $a(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (as(r)) {
			if (r.type !== Zo || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var eo = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || s(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, to = (e, t) => {
	let n = {};
	for (let r in e) (!c(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function no(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ro(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (io(o, r, n) && !Za(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ro(r, o, l) : !!o;
	return !1;
}
function ro(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (io(t, e, a) && !Za(n, a)) return !0;
	}
	return !1;
}
function io(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && x(r) && x(i) ? !ye(r, i) : r !== i;
}
function ao({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var oo = {}, so = () => Object.create(oo), co = (e) => Object.getPrototypeOf(e) === oo;
function lo(e, t, n, r = !1) {
	let i = {}, a = so();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), fo(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Kt(i) : e.type.props ? i : a, e.attrs = a;
}
function uo(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ en(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Za(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) if (f(a, o)) u !== a[o] && (a[o] = u, l = !0);
				else {
					let t = j(o);
					i[t] = po(c, s, t, u, e, !1);
				}
				else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		fo(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !f(t, a) && ((r = ee(a)) === a || !f(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = po(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !f(t, e)) && (delete a[e], l = !0);
	}
	l && st(e.attrs, "set", "");
}
function fo(e, t, n, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (t) for (let r in t) {
		if (O(r)) continue;
		let l = t[r], u;
		a && f(a, u = j(r)) ? !o || !o.includes(u) ? n[u] = l : (c ||= {})[u] = l : Za(e.emitsOptions, r) || (!(r in i) || l !== i[r]) && (i[r] = l, s = !0);
	}
	if (o) {
		let t = /* @__PURE__ */ en(n), i = c || r;
		for (let r = 0; r < o.length; r++) {
			let s = o[r];
			n[s] = po(a, t, s, i[s], e, !f(i, s));
		}
	}
	return s;
}
function po(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = f(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && v(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Ts(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === ee(n)) && (r = !0));
	}
	return r;
}
var mo = /* @__PURE__ */ new WeakMap();
function ho(e, t, n = !1) {
	let a = n ? mo : t.propsCache, o = a.get(e);
	if (o) return o;
	let s = e.props, c = {}, u = [], d = !1;
	if (!v(e)) {
		let r = (e) => {
			d = !0;
			let [n, r] = ho(e, t, !0);
			l(c, n), r && u.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!s && !d) return x(e) && a.set(e, i), i;
	if (p(s)) for (let e = 0; e < s.length; e++) {
		let t = j(s[e]);
		go(t) && (c[t] = r);
	}
	else if (s) for (let e in s) {
		let t = j(e);
		if (go(t)) {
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
function go(e) {
	return e[0] !== "$" && !O(e);
}
var _o = (e) => e === "_" || e === "_ctx" || e === "$stable", vo = (e) => p(e) ? e.map(ms) : [ms(e)], yo = (e, t, n) => {
	if (t._n) return t;
	let r = z((...e) => vo(t(...e)), n);
	return r._c = !1, r;
}, bo = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (_o(n)) continue;
		let i = e[n];
		if (v(i)) t[n] = yo(n, i, r);
		else if (i != null) {
			let e = vo(i);
			t[n] = () => e;
		}
	}
}, xo = (e, t) => {
	let n = vo(t);
	e.slots.default = () => n;
}, So = (e, t, n) => {
	for (let r in t) (n || !_o(r)) && (e[r] = t[r]);
}, Co = (e, t, n) => {
	let r = e.slots = so();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (So(r, t, n), n && ie(r, "_", e, !0)) : bo(t, r);
	} else t && xo(e, t);
}, wo = (e, t, n) => {
	let { vnode: i, slots: a } = e, o = !0, s = r;
	if (i.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? o = !1 : So(a, t, n) : (o = !t.$stable, bo(t, a)), s = t;
	} else t && (xo(e, t), s = { default: 1 });
	if (o) for (let e in a) !_o(e) && s[e] == null && delete a[e];
}, To = qo;
function Eo(e) {
	return Oo(e);
}
function Do(e) {
	return Oo(e, pi);
}
function Oo(e, t) {
	let n = ce();
	n.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = a, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !os(e, t) && (r = P(e), ue(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Xo:
				y(e, t, n, r);
				break;
			case Zo:
				b(e, t, n, r);
				break;
			case Qo:
				e ?? x(t, n, r, o);
				break;
			case U:
				M(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? ee(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ge);
		}
		u != null && i ? ai(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && ai(e.ref, null, a, e, !0);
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
				n && n._beginPatch(), k(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, T = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && D(e.children, d, null, r, i, ko(e, a), s, u), _ && pr(e, null, r, "created"), E(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !O(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && _s(f, r, e);
		}
		_ && pr(e, null, r, "beforeMount");
		let v = jo(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && To(() => {
			try {
				f && _s(f, r, e), v && g.enter(d), _ && pr(e, null, r, "mounted");
			} finally {}
		}, i);
	}, E = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Lo(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				E(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, D = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? hs(e[l]) : ms(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, k = (e, t, n, i, a, o, s) => {
		let l = t.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = t;
		u |= e.patchFlag & 16;
		let m = e.props || r, h = t.props || r, g;
		if (n && Ao(n, !1), (g = h.onVnodeBeforeUpdate) && _s(g, n, t, e), f && pr(t, e, n, "beforeUpdate"), n && Ao(n, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? A(e.dynamicChildren, d, l, n, i, ko(t, a), o) : s || ae(e, t, l, null, n, i, ko(t, a), o, !1), u > 0) {
			if (u & 16) j(l, m, h, n, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], i = m[r], o = h[r];
					(o !== i || r === "value") && c(l, r, i, o, a, n);
				}
			}
			u & 1 && e.children !== t.children && p(l, t.children);
		} else !s && d == null && j(l, m, h, n, a);
		((g = h.onVnodeUpdated) || f) && To(() => {
			g && _s(g, n, t, e), f && pr(t, e, n, "updated");
		}, i);
	}, A = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === U || !os(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
			v(c, l, u, null, r, i, a, o, !0);
		}
	}, j = (e, t, n, i, a) => {
		if (t !== n) {
			if (t !== r) for (let r in t) !O(r) && !(r in n) && c(e, r, t[r], null, a, i);
			for (let r in n) {
				if (O(r)) continue;
				let o = n[r], s = t[r];
				o !== s && r !== "value" && c(e, r, s, o, a, i);
			}
			"value" in n && c(e, "value", t.value, n.value, a);
		}
	}, M = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), D(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (A(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Mo(e, t, !0)) : ae(e, t, n, f, i, a, s, c, l);
	}, ee = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : te(t, n, r, i, a, o, c) : ne(e, t, c);
	}, te = (e, t, n, r, i, a, o) => {
		let s = e.component = bs(e, r, i);
		if (Oi(e) && (s.ctx.renderer = ge), ks(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, N, o), !e.el) {
				let r = s.subTree = J(Zo);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else N(s, e, t, n, i, a, o);
	}, ne = (e, t, n) => {
		let r = t.component = e.component;
		if (no(e, t, n)) if (r.asyncDep && !r.asyncResolved) {
			ie(r, t, n);
			return;
		} else r.next = t, r.update();
		else t.el = e.el, r.vnode = t;
	}, N = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Po(e);
					if (n) {
						t && (t.el = c.el, ie(e, t, o)), n.asyncDep.then(() => {
							To(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Ao(e, !1), t ? (t.el = c.el, ie(e, t, o)) : t = c, n && re(n), (d = t.props && t.props.onVnodeBeforeUpdate) && _s(d, s, t, c), Ao(e, !0);
				let f = Qa(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), P(p), e, i, a), t.el = f.el, u === null && ao(e, f.el), r && To(r, i), (d = t.props && t.props.onVnodeUpdated) && To(() => _s(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Ti(t);
				if (Ao(e, !1), l && re(l), !m && (o = c && c.onVnodeBeforeMount) && _s(o, d, t), Ao(e, !0), s && ve) {
					let t = () => {
						e.subTree = Qa(e), ve(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Qa(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && To(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					To(() => _s(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Ti(d.vnode) && d.vnode.shapeFlag & 256) && e.a && To(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Me(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Xn(u), Ao(e, !0), l();
	}, ie = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, uo(e, t.props, r, n), wo(e, t.children, n), Ye(), $n(e), Xe();
	}, ae = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				se(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				oe(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && me(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? se(l, d, n, r, i, a, o, s, c) : me(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && D(d, n, r, i, a, o, s, c));
	}, oe = (e, t, n, r, a, o, s, c, l) => {
		e ||= i, t ||= i;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let r = t[p] = l ? hs(t[p]) : ms(t[p]);
			v(e[p], r, n, null, a, o, s, c, l);
		}
		u > d ? me(e, a, o, !0, !1, f) : D(t, n, r, a, o, s, c, l, f);
	}, se = (e, t, n, r, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let r = e[u], i = t[u] = l ? hs(t[u]) : ms(t[u]);
			if (os(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let r = e[f], i = t[p] = l ? hs(t[p]) : ms(t[p]);
			if (os(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, i = e < d ? t[e].el : r;
				for (; u <= p;) v(null, t[u] = l ? hs(t[u]) : ms(t[u]), n, i, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) ue(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? hs(t[u]) : ms(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let r = e[u];
				if (y >= b) {
					ue(r, a, o, !0);
					continue;
				}
				let i;
				if (r.key != null) i = g.get(r.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && os(r, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? ue(r, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(r, t[i], n, null, a, o, s, c, l), y++);
			}
			let w = x ? No(C) : i;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, i = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Io(f) : r;
				C[u] === 0 ? v(null, i, n, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? le(i, n, p, 2) : _--);
			}
		}
	}, le = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			le(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, ge);
			return;
		}
		if (c === U) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) le(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === Qo) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) if (r === 0) l.beforeEnter(a), o(a, t, n), To(() => l.enter(a), i);
		else {
			let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
				e.ctx.isUnmounted ? s(a) : o(a, t, n);
			}, d = () => {
				a._isLeaving && a[zr](!0), r(a, () => {
					u(), c && c();
				});
			};
			i ? i(a, u, d) : d();
		}
		else o(a, t, n);
	}, ue = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (Ye(), ai(s, null, n, e, !0), Xe()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !Ti(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && _s(_, t, e), u & 6) pe(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && pr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ge, r) : l && !l.hasOnce && (a !== U || d > 0 && d & 64) ? me(l, t, n, !1, !0) : (a === U && d & 384 || !i && u & 16) && me(c, t, n), r && de(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && To(() => {
			_ && _s(_, t, e), h && pr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, de = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === U) {
			fe(n, r);
			return;
		}
		if (t === Qo) {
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
	}, fe = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, pe = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Fo(c), Fo(l), r && re(r), i.stop(), a && (a.flags |= 8, ue(o, e, t, n)), s && To(s, t), To(() => {
			e.isUnmounted = !0;
		}, t);
	}, me = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ue(e[o], t, n, r, i);
	}, P = (e) => {
		if (e.shapeFlag & 6) return P(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Er];
		return n ? h(n) : t;
	}, F = !1, he = (e, t, n) => {
		let r;
		e == null ? t._vnode && (ue(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, F ||= (F = !0, $n(r), er(), !1);
	}, ge = {
		p: v,
		um: ue,
		m: le,
		r: de,
		mt: te,
		mc: D,
		pc: ae,
		pbc: A,
		n: P,
		o: e
	}, _e, ve;
	return t && ([_e, ve] = t(ge)), {
		render: he,
		hydrate: _e,
		createApp: Wa(he, _e)
	};
}
function ko({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ao({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function jo(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Mo(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (p(r) && p(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = hs(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Mo(t, a)), a.type === Xo && (a.patchFlag === -1 && (a = i[e] = hs(a)), a.el = t.el), a.type === Zo && !a.el && (a.el = t.el);
	}
}
function No(e) {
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
function Po(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Po(t);
}
function Fo(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Io(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? Io(t.subTree) : null;
}
var Lo = (e) => e.__isSuspense, Ro = 0, zo = {
	name: "Suspense",
	__isSuspense: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		if (e == null) Vo(t, n, r, i, a, o, s, c, l);
		else {
			if (a && a.deps > 0 && !e.suspense.isInFallback) {
				t.suspense = e.suspense, t.suspense.vnode = t, t.el = e.el;
				return;
			}
			Ho(e, t, n, r, i, o, s, c, l);
		}
	},
	hydrate: Wo,
	normalize: Go
};
function Bo(e, t) {
	let n = e.props && e.props[t];
	v(n) && n();
}
function Vo(e, t, n, r, i, a, o, s, c) {
	let { p: l, o: { createElement: u } } = c, d = u("div"), f = e.suspense = Uo(e, i, r, t, d, n, a, o, s, c);
	l(null, f.pendingBranch = e.ssContent, d, null, r, f, a, o), f.deps > 0 ? (Bo(e, "onPending"), Bo(e, "onFallback"), l(null, e.ssFallback, t, n, r, null, a, o), Jo(f, e.ssFallback)) : f.resolve(!1, !0);
}
function Ho(e, t, n, r, i, a, o, s, { p: c, um: l, o: { createElement: u } }) {
	let d = t.suspense = e.suspense;
	d.vnode = t, t.el = e.el;
	let f = t.ssContent, p = t.ssFallback, { activeBranch: m, pendingBranch: h, isInFallback: g, isHydrating: _ } = d;
	if (h) d.pendingBranch = f, os(h, f) ? (c(h, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 ? d.resolve() : g && (_ || (c(m, p, n, r, i, null, a, o, s), Jo(d, p)))) : (d.pendingId = Ro++, _ ? (d.isHydrating = !1, d.activeBranch = h) : l(h, i, d), d.deps = 0, d.effects.length = 0, d.hiddenContainer = u("div"), g ? (c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 ? d.resolve() : (c(m, p, n, r, i, null, a, o, s), Jo(d, p))) : m && os(m, f) ? (c(m, f, n, r, i, d, a, o, s), d.resolve(!0)) : (c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 && d.resolve()));
	else if (m && os(m, f)) c(m, f, n, r, i, d, a, o, s), Jo(d, f);
	else if (Bo(t, "onPending"), d.pendingBranch = f, d.pendingId = f.shapeFlag & 512 ? f.component.suspenseId : Ro++, c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0) d.resolve();
	else {
		let { timeout: e, pendingId: t } = d;
		e > 0 ? setTimeout(() => {
			d.pendingId === t && d.fallback(p);
		}, e) : e === 0 && d.fallback(p);
	}
}
function Uo(e, t, n, r, i, a, o, s, c, l, u = !1) {
	let { p: d, m: f, um: p, n: m, o: { parentNode: h, remove: g } } = l, _, v = Yo(e);
	v && t && t.pendingBranch && (_ = t.pendingId, t.deps++);
	let y = e.props ? oe(e.props.timeout) : void 0, b = a, x = {
		vnode: e,
		parent: t,
		parentComponent: n,
		namespace: o,
		container: r,
		hiddenContainer: i,
		deps: 0,
		pendingId: Ro++,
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
				s === x.pendingId && (f(o, u, a === b ? m(i) : a, 0), Qn(c), d && r.ssFallback && (r.ssFallback.el = null));
			}), i && !x.isFallbackMountPending && (h(i.el) === u && (a = m(i)), p(i, l, x, !0), !g && d && r.ssFallback && To(() => r.ssFallback.el = null, x)), g || f(o, u, a, 0)), x.isFallbackMountPending = !1, Jo(x, o), x.pendingBranch = null, x.isInFallback = !1;
			let y = x.parent, S = !1;
			for (; y;) {
				if (y.pendingBranch) {
					y.effects.push(...c), S = !0;
					break;
				}
				y = y.parent;
			}
			!S && !g && Qn(c), x.effects = [], v && t && t.pendingBranch && _ === t.pendingId && (t.deps--, t.deps === 0 && !n && t.resolve()), Bo(r, "onResolve");
		},
		fallback(e) {
			if (!x.pendingBranch) return;
			let { vnode: t, activeBranch: n, parentComponent: r, container: i, namespace: a } = x;
			Bo(t, "onFallback");
			let o = m(n), l = () => {
				x.isFallbackMountPending = !1, x.isInFallback && (d(null, e, i, o, r, null, a, s, c), Jo(x, e));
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
				zn(t, e, 0);
			}).then((a) => {
				if (e.isUnmounted || x.isUnmounted || x.pendingId !== e.suspenseId) return;
				Es(), e.asyncResolved = !0;
				let { vnode: s } = e;
				js(e, a, !1), i && (s.el = i);
				let c = !i && e.subTree.el;
				t(e, s, h(i || e.subTree.el), i ? null : m(e.subTree), x, o, n), c && (s.placeholder = null, g(c)), ao(e, s.el), r && --x.deps === 0 && x.resolve();
			});
		},
		unmount(e, t) {
			x.isUnmounted = !0, x.activeBranch && p(x.activeBranch, n, e, t), x.pendingBranch && p(x.pendingBranch, n, e, t);
		}
	};
	return x;
}
function Wo(e, t, n, r, i, a, o, s, c) {
	let l = t.suspense = Uo(t, r, n, e.parentNode, document.createElement("div"), null, i, a, o, s, !0), u = c(e, l.pendingBranch = t.ssContent, n, l, a, o);
	return l.deps === 0 && l.resolve(!1, !0), u;
}
function Go(e) {
	let { shapeFlag: t, children: n } = e, r = t & 32;
	e.ssContent = Ko(r ? n.default : n), e.ssFallback = r ? Ko(n.fallback) : J(Zo);
}
function Ko(e) {
	let t;
	if (v(e)) {
		let n = ns && e._c;
		n && (e._d = !1, W()), e = e(), n && (e._d = !0, t = es, ts());
	}
	return p(e) && (e = $a(e)), e = ms(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter((t) => t !== e)), e;
}
function qo(e, t) {
	t && t.pendingBranch ? p(e) ? t.effects.push(...e) : t.effects.push(e) : Qn(e);
}
function Jo(e, t) {
	e.activeBranch = t;
	let { vnode: n, parentComponent: r } = e, i = t.el;
	for (; !i && t.component;) t = t.component.subTree, i = t.el;
	n.el = i, r && r.subTree === n && (r.vnode.el = i, ao(r, i));
}
function Yo(e) {
	let t = e.props && e.props.suspensible;
	return t != null && t !== !1;
}
var U = /* @__PURE__ */ Symbol.for("v-fgt"), Xo = /* @__PURE__ */ Symbol.for("v-txt"), Zo = /* @__PURE__ */ Symbol.for("v-cmt"), Qo = /* @__PURE__ */ Symbol.for("v-stc"), $o = [], es = null;
function W(e = !1) {
	$o.push(es = e ? null : []);
}
function ts() {
	$o.pop(), es = $o[$o.length - 1] || null;
}
var ns = 1;
function rs(e, t = !1) {
	ns += e, e < 0 && es && t && (es.hasOnce = !0);
}
function is(e) {
	return e.dynamicChildren = ns > 0 ? es || i : null, ts(), ns > 0 && es && es.push(e), e;
}
function G(e, t, n, r, i, a) {
	return is(q(e, t, n, r, i, a, !0));
}
function K(e, t, n, r, i) {
	return is(J(e, t, n, r, i, !0));
}
function as(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function os(e, t) {
	return e.type === t.type && e.key === t.key;
}
function ss(e) {}
var cs = ({ key: e }) => e ?? null, ls = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : y(e) || /* @__PURE__ */ an(e) || v(e) ? {
	i: or,
	r: e,
	k: t,
	f: !!n
} : e);
function q(e, t = null, n = null, r = 0, i = null, a = e === U ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && cs(t),
		ref: t && ls(t),
		scopeId: sr,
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
		ctx: or
	};
	return s ? (gs(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= y(n) ? 8 : 16), ns > 0 && !o && es && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && es.push(c), c;
}
var J = us;
function us(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === Qi) && (e = Zo), as(e)) {
		let r = ds(e, t, !0);
		return n && gs(r, n), ns > 0 && !a && es && (r.shapeFlag & 6 ? es[es.indexOf(e)] = r : es.push(r)), r.patchFlag = -2, r;
	}
	if (Vs(e) && (e = e.__vccOpts), t) {
		t = Y(t);
		let { class: e, style: n } = t;
		e && !y(e) && (t.class = P(e)), x(n) && (/* @__PURE__ */ $t(n) && !p(n) && (n = l({}, n)), t.style = ue(n));
	}
	let o = y(e) ? 1 : Lo(e) ? 128 : Dr(e) ? 64 : x(e) ? 4 : v(e) ? 2 : 0;
	return q(e, t, n, r, i, o, a, !0);
}
function Y(e) {
	return e ? /* @__PURE__ */ $t(e) || co(e) ? l({}, e) : e : null;
}
function ds(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Z(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && cs(l),
		ref: t && t.ref ? n && a ? p(a) ? a.concat(ls(t)) : [a, ls(t)] : ls(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== U ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && ds(e.ssContent),
		ssFallback: e.ssFallback && ds(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && Qr(u, c.clone(u)), u;
}
function fs(e = " ", t = 0) {
	return J(Xo, null, e, t);
}
function ps(e, t) {
	let n = J(Qo, null, e);
	return n.staticCount = t, n;
}
function X(e = "", t = !1) {
	return t ? (W(), K(Zo, null, e)) : J(Zo, null, e);
}
function ms(e) {
	return e == null || typeof e == "boolean" ? J(Zo) : p(e) ? J(U, null, e.slice()) : as(e) ? hs(e) : J(Xo, null, String(e));
}
function hs(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : ds(e);
}
function gs(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (p(t)) n = 16;
	else if (typeof t == "object") if (r & 65) {
		let n = t.default;
		n && (n._c && (n._d = !1), gs(e, n()), n._c && (n._d = !0));
		return;
	} else {
		n = 32;
		let r = t._;
		!r && !co(t) ? t._ctx = or : r === 3 && or && (or.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
	}
	else v(t) ? (t = {
		default: t,
		_ctx: or
	}, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [fs(t)]) : n = 8);
	e.children = t, e.shapeFlag |= n;
}
function Z(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = P([t.class, r.class]));
		else if (e === "style") t.style = ue([t.style, r.style]);
		else if (s(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(p(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !c(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function _s(e, t, n, r = null) {
	Rn(e, t, 7, [n, r]);
}
var vs = Ha(), ys = 0;
function bs(e, t, n) {
	let i = e.type, a = (t ? t.appContext : e.appContext) || vs, o = {
		uid: ys++,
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
		scope: new Ee(!0),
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
		propsOptions: ho(i, a),
		emitsOptions: Xa(i, a),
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
	return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Ja.bind(null, o), e.ce && e.ce(o), o;
}
var xs = null, Ss = () => xs || or, Cs, ws;
{
	let e = ce(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Cs = t("__VUE_INSTANCE_SETTERS__", (e) => xs = e), ws = t("__VUE_SSR_SETTERS__", (e) => Os = e);
}
var Ts = (e) => {
	let t = xs;
	return Cs(e), e.scope.on(), () => {
		e.scope.off(), Cs(t);
	};
}, Es = () => {
	xs && xs.scope.off(), Cs(null);
};
function Ds(e) {
	return e.vnode.shapeFlag & 4;
}
var Os = !1;
function ks(e, t = !1, n = !1) {
	t && ws(t);
	let { props: r, children: i } = e.vnode, a = Ds(e);
	lo(e, r, a, t), Co(e, i, n || t);
	let o = a ? As(e, t) : void 0;
	return t && ws(!1), o;
}
function As(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ua);
	let { setup: r } = n;
	if (r) {
		Ye();
		let n = e.setupContext = r.length > 1 ? Rs(e) : null, i = Ts(e), a = Ln(r, e, 0, [e.props, n]), o = S(a);
		if (Xe(), i(), (o || e.sp) && !Ti(e) && ti(e), o) {
			if (a.then(Es, Es), t) return a.then((n) => {
				js(e, n, t);
			}).catch((t) => {
				zn(t, e, 0);
			});
			e.asyncDep = a;
		} else js(e, a, t);
	} else Is(e, t);
}
function js(e, t, n) {
	v(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : x(t) && (e.setupState = fn(t)), Is(e, n);
}
var Ms, Ns;
function Ps(e) {
	Ms = e, Ns = (e) => {
		e.render._rc && (e.withProxy = new Proxy(e.ctx, da));
	};
}
var Fs = () => !Ms;
function Is(e, t, n) {
	let r = e.type;
	if (!e.render) {
		if (!t && Ms && !r.render) {
			let t = r.template || Ma(e).template;
			if (t) {
				let { isCustomElement: n, compilerOptions: i } = e.appContext.config, { delimiters: a, compilerOptions: o } = r, s = l(l({
					isCustomElement: n,
					delimiters: a
				}, i), o);
				r.render = Ms(t, s);
			}
		}
		e.render = r.render || a, Ns && Ns(e);
	}
	{
		let t = Ts(e);
		Ye();
		try {
			Oa(e);
		} finally {
			Xe(), t();
		}
	}
}
var Ls = { get(e, t) {
	return ot(e, "get", ""), e[t];
} };
function Rs(e) {
	return {
		attrs: new Proxy(e.attrs, Ls),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function zs(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(fn(tn(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in ca) return ca[n](e);
		},
		has(e, t) {
			return t in e || t in ca;
		}
	}) : e.proxy;
}
function Bs(e, t = !0) {
	return v(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Vs(e) {
	return v(e) && "__vccOpts" in e;
}
var Q = (e, t) => /* @__PURE__ */ xn(e, t, Os);
function $(e, t, n) {
	try {
		rs(-1);
		let r = arguments.length;
		return r === 2 ? x(t) && !p(t) ? as(t) ? J(e, null, [t]) : J(e, t) : J(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && as(n) && (n = [n]), J(e, t, n));
	} finally {
		rs(1);
	}
}
function Hs() {}
function Us(e, t, n, r) {
	let i = n[r];
	if (i && Ws(i, e)) return i;
	let a = t();
	return a.memo = e.slice(), a.cacheIndex = r, n[r] = a;
}
function Ws(e, t) {
	let n = e.memo;
	if (n.length != t.length) return !1;
	for (let e = 0; e < n.length; e++) if (N(n[e], t[e])) return !1;
	return ns > 0 && es && es.push(e), !0;
}
var Gs = "3.5.32", Ks = a, qs = In, Js = rr, Ys = ar, Xs = {
	createComponentInstance: bs,
	setupComponent: ks,
	renderComponentRoot: Qa,
	setCurrentRenderingInstance: cr,
	isVNode: as,
	normalizeVNode: ms,
	getComponentPublicInstance: zs,
	ensureValidVNode: aa,
	pushWarningContext: Mn,
	popWarningContext: Nn
}, Zs = void 0, Qs = typeof window < "u" && window.trustedTypes;
if (Qs) try {
	Zs = /* @__PURE__ */ Qs.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var $s = Zs ? (e) => Zs.createHTML(e) : (e) => e, ec = "http://www.w3.org/2000/svg", tc = "http://www.w3.org/1998/Math/MathML", nc = typeof document < "u" ? document : null, rc = nc && /* @__PURE__ */ nc.createElement("template"), ic = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? nc.createElementNS(ec, e) : t === "mathml" ? nc.createElementNS(tc, e) : n ? nc.createElement(e, { is: n }) : nc.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => nc.createTextNode(e),
	createComment: (e) => nc.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => nc.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), !(i === a || !(i = i.nextSibling)););
		else {
			rc.innerHTML = $s(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = rc.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, ac = "transition", oc = "animation", sc = /* @__PURE__ */ Symbol("_vtc"), cc = {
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
}, lc = /* @__PURE__ */ l({}, Ur, cc), uc = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = lc, e))((e, { slots: t }) => $(qr, pc(e), t)), dc = (e, t = []) => {
	p(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, fc = (e) => e ? p(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function pc(e) {
	let t = {};
	for (let n in e) n in cc || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: s = `${n}-enter-to`, appearFromClass: c = a, appearActiveClass: u = o, appearToClass: d = s, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = mc(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterCancelled = r, _c(e, t ? d : s), _c(e, t ? u : o), n && n();
	}, D = (e, t) => {
		e._isLeaving = !1, _c(e, f), _c(e, m), _c(e, p), t && t();
	}, O = (e) => (t, n) => {
		let i = e ? w : y, o = () => E(t, e, n);
		dc(i, [t, o]), vc(() => {
			_c(t, e ? c : a), gc(t, e ? d : s), fc(i) || bc(t, r, g, o);
		});
	};
	return l(t, {
		onBeforeEnter(e) {
			dc(v, [e]), gc(e, a), gc(e, o);
		},
		onBeforeAppear(e) {
			dc(C, [e]), gc(e, c), gc(e, u);
		},
		onEnter: O(!1),
		onAppear: O(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => D(e, t);
			gc(e, f), e._enterCancelled ? (gc(e, p), wc(e)) : (wc(e), gc(e, p)), vc(() => {
				e._isLeaving && (_c(e, f), gc(e, m), fc(x) || bc(e, r, _, n));
			}), dc(x, [e, n]);
		},
		onEnterCancelled(e) {
			E(e, !1, void 0, !0), dc(b, [e]);
		},
		onAppearCancelled(e) {
			E(e, !0, void 0, !0), dc(T, [e]);
		},
		onLeaveCancelled(e) {
			D(e), dc(S, [e]);
		}
	});
}
function mc(e) {
	if (e == null) return null;
	if (x(e)) return [hc(e.enter), hc(e.leave)];
	{
		let t = hc(e);
		return [t, t];
	}
}
function hc(e) {
	return oe(e);
}
function gc(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[sc] || (e[sc] = /* @__PURE__ */ new Set())).add(t);
}
function _c(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[sc];
	n && (n.delete(t), n.size || (e[sc] = void 0));
}
function vc(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var yc = 0;
function bc(e, t, n, r) {
	let i = e._endId = ++yc, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = xc(e, t);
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
function xc(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${ac}Delay`), a = r(`${ac}Duration`), o = Sc(i, a), s = r(`${oc}Delay`), c = r(`${oc}Duration`), l = Sc(s, c), u = null, d = 0, f = 0;
	t === ac ? o > 0 && (u = ac, d = o, f = a.length) : t === oc ? l > 0 && (u = oc, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? ac : oc : null, f = u ? u === ac ? a.length : c.length : 0);
	let p = u === ac && /\b(?:transform|all)(?:,|$)/.test(r(`${ac}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function Sc(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => Cc(t) + Cc(e[n])));
}
function Cc(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function wc(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Tc(e, t, n) {
	let r = e[sc];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Ec = /* @__PURE__ */ Symbol("_vod"), Dc = /* @__PURE__ */ Symbol("_vsh"), Oc = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[Ec] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : kc(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), kc(e, !0), r.enter(e)) : r.leave(e, () => {
			kc(e, !1);
		}) : kc(e, t));
	},
	beforeUnmount(e, { value: t }) {
		kc(e, t);
	}
};
function kc(e, t) {
	e.style.display = t ? e[Ec] : "none", e[Dc] = !t;
}
function Ac() {
	Oc.getSSRProps = ({ value: e }) => {
		if (!e) return { style: { display: "none" } };
	};
}
var jc = /* @__PURE__ */ Symbol("");
function Mc(e) {
	let t = Ss();
	if (!t) return;
	let n = t.ut = (n = e(t.proxy)) => {
		Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach((e) => Pc(e, n));
	}, r = () => {
		let r = e(t.proxy);
		t.ce ? Pc(t.ce, r) : Nc(t.subTree, r), n(r);
	};
	Vi(() => {
		Qn(r);
	}), Bi(() => {
		B(r, a, { flush: "post" });
		let e = new MutationObserver(r);
		e.observe(t.subTree.el.parentNode, { childList: !0 }), Wi(() => e.disconnect());
	});
}
function Nc(e, t) {
	if (e.shapeFlag & 128) {
		let n = e.suspense;
		e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
			Nc(n.activeBranch, t);
		});
	}
	for (; e.component;) e = e.component.subTree;
	if (e.shapeFlag & 1 && e.el) Pc(e.el, t);
	else if (e.type === U) e.children.forEach((e) => Nc(e, t));
	else if (e.type === Qo) {
		let { el: n, anchor: r } = e;
		for (; n && (Pc(n, t), n !== r);) n = n.nextSibling;
	}
}
function Pc(e, t) {
	if (e.nodeType === 1) {
		let n = e.style, r = "";
		for (let e in t) {
			let i = we(t[e]);
			n.setProperty(`--${e}`, i), r += `--${e}: ${i};`;
		}
		n[jc] = r;
	}
}
var Fc = /(?:^|;)\s*display\s*:/;
function Ic(e, t, n) {
	let r = e.style, i = y(n), a = !1;
	if (n && !i) {
		if (t) if (y(t)) for (let e of t.split(";")) {
			let t = e.slice(0, e.indexOf(":")).trim();
			n[t] ?? Rc(r, t, "");
		}
		else for (let e in t) n[e] ?? Rc(r, e, "");
		for (let e in n) e === "display" && (a = !0), Rc(r, e, n[e]);
	} else if (i) {
		if (t !== n) {
			let e = r[jc];
			e && (n += ";" + e), r.cssText = n, a = Fc.test(n);
		}
	} else t && e.removeAttribute("style");
	Ec in e && (e[Ec] = a ? r.display : "", e[Dc] && (r.display = "none"));
}
var Lc = /\s*!important$/;
function Rc(e, t, n) {
	if (p(n)) n.forEach((n) => Rc(e, t, n));
	else if (n ??= "", t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = Vc(e, t);
		Lc.test(n) ? e.setProperty(ee(r), n.replace(Lc, ""), "important") : e[r] = n;
	}
}
var zc = [
	"Webkit",
	"Moz",
	"ms"
], Bc = {};
function Vc(e, t) {
	let n = Bc[t];
	if (n) return n;
	let r = j(t);
	if (r !== "filter" && r in e) return Bc[t] = r;
	r = te(r);
	for (let n = 0; n < zc.length; n++) {
		let i = zc[n] + r;
		if (i in e) return Bc[t] = i;
	}
	return t;
}
var Hc = "http://www.w3.org/1999/xlink";
function Uc(e, t, n, r, i, a = ge(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Hc, t.slice(6, t.length)) : e.setAttributeNS(Hc, t, n) : n == null || a && !_e(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : b(n) ? String(n) : n);
}
function Wc(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? $s(n) : n);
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
		r === "boolean" ? n = _e(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Gc(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Kc(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var qc = /* @__PURE__ */ Symbol("_vei");
function Jc(e, t, n, r, i = null) {
	let a = e[qc] || (e[qc] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Xc(t);
		r ? Gc(e, n, a[t] = el(r, i), s) : o && (Kc(e, n, o, s), a[t] = void 0);
	}
}
var Yc = /(?:Once|Passive|Capture)$/;
function Xc(e) {
	let t;
	if (Yc.test(e)) {
		t = {};
		let n;
		for (; n = e.match(Yc);) e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
	}
	return [e[2] === ":" ? e.slice(3) : ee(e.slice(2)), t];
}
var Zc = 0, Qc = /* @__PURE__ */ Promise.resolve(), $c = () => Zc ||= (Qc.then(() => Zc = 0), Date.now());
function el(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		Rn(tl(e, n.value), t, 5, [e]);
	};
	return n.value = e, n.attached = $c(), n;
}
function tl(e, t) {
	if (p(t)) {
		let n = e.stopImmediatePropagation;
		return e.stopImmediatePropagation = () => {
			n.call(e), e._stopped = !0;
		}, t.map((e) => (t) => !t._stopped && e && e(t));
	}
	return t;
}
var nl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, rl = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Tc(e, r, o) : t === "style" ? Ic(e, n, r) : s(t) ? c(t) || Jc(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : il(e, t, r, o)) ? (Wc(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Uc(e, t, r, o, a, t !== "value")) : e._isVueCE && (al(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !y(r))) ? Wc(e, j(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Uc(e, t, r, o));
};
function il(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && nl(t) && v(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return nl(t) && y(n) ? !1 : t in e;
}
function al(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = j(t);
	return Array.isArray(n) ? n.some((e) => j(e) === r) : Object.keys(n).some((e) => j(e) === r);
}
var ol = {};
// @__NO_SIDE_EFFECTS__
function sl(e, t, n) {
	let r = /* @__PURE__ */ V(e, t);
	E(r) && (r = l({}, r, t));
	class i extends ul {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var cl = /* @__NO_SIDE_EFFECTS__ */ ((e, t) => /* @__PURE__ */ sl(e, t, eu)), ll = typeof HTMLElement < "u" ? HTMLElement : class {}, ul = class e extends ll {
	constructor(e, t = {}, n = $l) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== $l ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(l({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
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
		this._connected = !1, Jn(() => {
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
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = oe(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[j(e)] = !0);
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
		if (t) for (let e in t) f(this, e) || Object.defineProperty(this, e, { get: () => R(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = p(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(j)) Object.defineProperty(this, e, {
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
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : ol, r = j(e);
		t && this._numberProps && this._numberProps[r] && (n = oe(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === ol ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(ee(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(ee(e), t + "") : t || this.removeAttribute(ee(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), Zl(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = J(this._def, l(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, E(t[0]) ? l({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), ee(e) !== e && t(ee(e), n);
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
function dl(e) {
	let t = Ss();
	return t && t.ce || null;
}
function fl() {
	let e = dl();
	return e && e.shadowRoot;
}
function pl(e = "$style") {
	{
		let t = Ss();
		if (!t) return r;
		let n = t.type.__cssModules;
		return n && n[e] || r;
	}
}
var ml = /* @__PURE__ */ new WeakMap(), hl = /* @__PURE__ */ new WeakMap(), gl = /* @__PURE__ */ Symbol("_moveCb"), _l = /* @__PURE__ */ Symbol("_enterCb"), vl = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ l({}, lc, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = Ss(), r = Vr(), i, a;
		return Hi(() => {
			if (!i.length) return;
			let t = e.moveClass || `${e.name || "v"}-move`;
			if (!Cl(i[0].el, n.vnode.el, t)) {
				i = [];
				return;
			}
			i.forEach(yl), i.forEach(bl);
			let r = i.filter(xl);
			wc(n.vnode.el), r.forEach((e) => {
				let n = e.el, r = n.style;
				gc(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[gl] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[gl] = null, _c(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let o = /* @__PURE__ */ en(e), s = pc(o), c = o.tag || U;
			if (i = [], a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && (i.push(t), Qr(t, Yr(t, s, r, n)), ml.set(t, Sl(t.el)));
			}
			a = t.default ? $r(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && Qr(t, Yr(t, s, r, n));
			}
			return J(c, null, a);
		};
	}
});
function yl(e) {
	let t = e.el;
	t[gl] && t[gl](), t[_l] && t[_l]();
}
function bl(e) {
	hl.set(e, Sl(e.el));
}
function xl(e) {
	let t = ml.get(e), n = hl.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), (!Number.isFinite(o) || o === 0) && (o = 1), (!Number.isFinite(s) || s === 0) && (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function Sl(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top
	};
}
function Cl(e, t, n) {
	let r = e.cloneNode(), i = e[sc];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = xc(r);
	return a.removeChild(r), o;
}
var wl = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return p(t) ? (e) => re(t, e) : t;
};
function Tl(e) {
	e.target.composing = !0;
}
function El(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Dl = /* @__PURE__ */ Symbol("_assign");
function Ol(e, t, n) {
	return t && (e = e.trim()), n && (e = ae(e)), e;
}
var kl = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e[Dl] = wl(i);
		let a = r || i.props && i.props.type === "number";
		Gc(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Dl](Ol(e.value, n, a));
		}), (n || a) && Gc(e, "change", () => {
			e.value = Ol(e.value, n, a);
		}), t || (Gc(e, "compositionstart", Tl), Gc(e, "compositionend", El), Gc(e, "change", El));
	},
	mounted(e, { value: t }) {
		e.value = t ?? "";
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Dl] = wl(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ae(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Al = {
	deep: !0,
	created(e, t, n) {
		e[Dl] = wl(n), Gc(e, "change", () => {
			let t = e._modelValue, n = Fl(e), r = e.checked, i = e[Dl];
			if (p(t)) {
				let e = be(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (h(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Il(e, r));
		});
	},
	mounted: jl,
	beforeUpdate(e, t, n) {
		e[Dl] = wl(n), jl(e, t, n);
	}
};
function jl(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (p(t)) i = be(t, r.props.value) > -1;
	else if (h(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = ye(t, Il(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Ml = {
	created(e, { value: t }, n) {
		e.checked = ye(t, n.props.value), e[Dl] = wl(n), Gc(e, "change", () => {
			e[Dl](Fl(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[Dl] = wl(r), t !== n && (e.checked = ye(t, r.props.value));
	}
}, Nl = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		let i = h(t);
		Gc(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? ae(Fl(e)) : Fl(e));
			e[Dl](e.multiple ? i ? new Set(t) : t : t[0]), e._assigning = !0, Jn(() => {
				e._assigning = !1;
			});
		}), e[Dl] = wl(r);
	},
	mounted(e, { value: t }) {
		Pl(e, t);
	},
	beforeUpdate(e, t, n) {
		e[Dl] = wl(n);
	},
	updated(e, { value: t }) {
		e._assigning || Pl(e, t);
	}
};
function Pl(e, t) {
	let n = e.multiple, r = p(t);
	if (!(n && !r && !h(t))) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Fl(a);
			if (n) if (r) {
				let e = typeof o;
				a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : be(t, o) > -1;
			} else a.selected = t.has(o);
			else if (ye(Fl(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Fl(e) {
	return "_value" in e ? e._value : e.value;
}
function Il(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var Ll = {
	created(e, t, n) {
		zl(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		zl(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		zl(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		zl(e, t, n, r, "updated");
	}
};
function Rl(e, t) {
	switch (e) {
		case "SELECT": return Nl;
		case "TEXTAREA": return kl;
		default: switch (t) {
			case "checkbox": return Al;
			case "radio": return Ml;
			default: return kl;
		}
	}
}
function zl(e, t, n, r, i) {
	let a = Rl(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
function Bl() {
	kl.getSSRProps = ({ value: e }) => ({ value: e }), Ml.getSSRProps = ({ value: e }, t) => {
		if (t.props && ye(t.props.value, e)) return { checked: !0 };
	}, Al.getSSRProps = ({ value: e }, t) => {
		if (p(e)) {
			if (t.props && be(e, t.props.value) > -1) return { checked: !0 };
		} else if (h(e)) {
			if (t.props && e.has(t.props.value)) return { checked: !0 };
		} else if (e) return { checked: !0 };
	}, Ll.getSSRProps = (e, t) => {
		if (typeof t.type != "string") return;
		let n = Rl(t.type.toUpperCase(), t.props && t.props.type);
		if (n.getSSRProps) return n.getSSRProps(e, t);
	};
}
var Vl = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Hl = {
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
	exact: (e, t) => Vl.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ul = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Hl[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Wl = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, Gl = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = ee(n.key);
		if (t.some((e) => e === r || Wl[e] === r)) return e(n);
	}));
}, Kl = /* @__PURE__ */ l({ patchProp: rl }, ic), ql, Jl = !1;
function Yl() {
	return ql ||= Eo(Kl);
}
function Xl() {
	return ql = Jl ? ql : Do(Kl), Jl = !0, ql;
}
var Zl = ((...e) => {
	Yl().render(...e);
}), Ql = ((...e) => {
	Xl().hydrate(...e);
}), $l = ((...e) => {
	let t = Yl().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = nu(e);
		if (!r) return;
		let i = t._component;
		!v(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, tu(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
}), eu = ((...e) => {
	let t = Xl().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let t = nu(e);
		if (t) return n(t, !0, tu(t));
	}, t;
});
function tu(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function nu(e) {
	return y(e) ? document.querySelector(e) : e;
}
var ru = !1, iu = () => {
	ru || (ru = !0, Bl(), Ac());
}, au = /* @__PURE__ */ t({
	BaseTransition: () => qr,
	BaseTransitionPropsValidators: () => Ur,
	Comment: () => Zo,
	DeprecationTypes: () => null,
	EffectScope: () => Ee,
	ErrorCodes: () => Fn,
	ErrorTypeStrings: () => qs,
	Fragment: () => U,
	KeepAlive: () => ki,
	ReactiveEffect: () => Me,
	Static: () => Qo,
	Suspense: () => zo,
	Teleport: () => Ir,
	Text: () => Xo,
	TrackOpTypes: () => Sn,
	Transition: () => uc,
	TransitionGroup: () => vl,
	TriggerOpTypes: () => Cn,
	VueElement: () => ul,
	assertNumber: () => Pn,
	callWithAsyncErrorHandling: () => Rn,
	callWithErrorHandling: () => Ln,
	camelize: () => j,
	capitalize: () => te,
	cloneVNode: () => ds,
	compatUtils: () => null,
	compile: () => ou,
	computed: () => Q,
	createApp: () => $l,
	createBlock: () => K,
	createCommentVNode: () => X,
	createElementBlock: () => G,
	createElementVNode: () => q,
	createHydrationRenderer: () => Do,
	createPropsRestProxy: () => Ta,
	createRenderer: () => Eo,
	createSSRApp: () => eu,
	createSlots: () => ia,
	createStaticVNode: () => ps,
	createTextVNode: () => fs,
	createVNode: () => J,
	customRef: () => mn,
	defineAsyncComponent: () => Ei,
	defineComponent: () => V,
	defineCustomElement: () => sl,
	defineEmits: () => pa,
	defineExpose: () => ma,
	defineModel: () => _a,
	defineOptions: () => ha,
	defineProps: () => fa,
	defineSSRCustomElement: () => cl,
	defineSlots: () => ga,
	devtools: () => Js,
	effect: () => Ge,
	effectScope: () => De,
	getCurrentInstance: () => Ss,
	getCurrentScope: () => Oe,
	getCurrentWatcher: () => Dn,
	getTransitionRawChildren: () => $r,
	guardReactiveProps: () => Y,
	h: () => $,
	handleError: () => zn,
	hasInjectionContext: () => gr,
	hydrate: () => Ql,
	hydrateOnIdle: () => yi,
	hydrateOnInteraction: () => Ci,
	hydrateOnMediaQuery: () => Si,
	hydrateOnVisible: () => xi,
	initCustomFormatter: () => Hs,
	initDirectivesForSSR: () => iu,
	inject: () => hr,
	isMemoSame: () => Ws,
	isProxy: () => $t,
	isReactive: () => Xt,
	isReadonly: () => Zt,
	isRef: () => an,
	isRuntimeOnly: () => Fs,
	isShallow: () => Qt,
	isVNode: () => as,
	markRaw: () => tn,
	mergeDefaults: () => Ca,
	mergeModels: () => wa,
	mergeProps: () => Z,
	nextTick: () => Jn,
	nodeOps: () => ic,
	normalizeClass: () => P,
	normalizeProps: () => F,
	normalizeStyle: () => ue,
	onActivated: () => ji,
	onBeforeMount: () => zi,
	onBeforeUnmount: () => Ui,
	onBeforeUpdate: () => Vi,
	onDeactivated: () => Mi,
	onErrorCaptured: () => Ji,
	onMounted: () => Bi,
	onRenderTracked: () => qi,
	onRenderTriggered: () => Ki,
	onScopeDispose: () => ke,
	onServerPrefetch: () => Gi,
	onUnmounted: () => Wi,
	onUpdated: () => Hi,
	onWatcherCleanup: () => On,
	openBlock: () => W,
	patchProp: () => rl,
	popScopeId: () => ur,
	provide: () => mr,
	proxyRefs: () => fn,
	pushScopeId: () => lr,
	queuePostFlushCb: () => Qn,
	reactive: () => Gt,
	readonly: () => qt,
	ref: () => L,
	registerRuntimeCompiler: () => Ps,
	render: () => Zl,
	renderList: () => ra,
	renderSlot: () => H,
	resolveComponent: () => Zi,
	resolveDirective: () => ea,
	resolveDynamicComponent: () => $i,
	resolveFilter: () => null,
	resolveTransitionHooks: () => Yr,
	setBlockTracking: () => rs,
	setDevtoolsHook: () => Ys,
	setTransitionHooks: () => Qr,
	shallowReactive: () => Kt,
	shallowReadonly: () => Jt,
	shallowRef: () => on,
	ssrContextKey: () => _r,
	ssrUtils: () => Xs,
	stop: () => Ke,
	toDisplayString: () => I,
	toHandlerKey: () => ne,
	toHandlers: () => oa,
	toRaw: () => en,
	toRef: () => vn,
	toRefs: () => hn,
	toValue: () => un,
	transformVNodeArgs: () => ss,
	triggerRef: () => ln,
	unref: () => R,
	useAttrs: () => ba,
	useCssModule: () => pl,
	useCssVars: () => Mc,
	useHost: () => dl,
	useId: () => ei,
	useModel: () => Ka,
	useSSRContext: () => vr,
	useShadowRoot: () => fl,
	useSlots: () => ya,
	useTemplateRef: () => ni,
	useTransitionState: () => Vr,
	vModelCheckbox: () => Al,
	vModelDynamic: () => Ll,
	vModelRadio: () => Ml,
	vModelSelect: () => Nl,
	vModelText: () => kl,
	vShow: () => Oc,
	version: () => Gs,
	warn: () => Ks,
	watch: () => B,
	watchEffect: () => yr,
	watchPostEffect: () => br,
	watchSyncEffect: () => xr,
	withAsyncContext: () => Ea,
	withCtx: () => z,
	withDefaults: () => va,
	withDirectives: () => fr,
	withKeys: () => Gl,
	withMemo: () => Us,
	withModifiers: () => Ul,
	withScopeId: () => dr
}), ou = () => {}, su = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
			innerHTML: "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />"
		});
	}
}, cu = { class: "flex flex-1 flex-col items-center justify-center gap-3 px-6 py-16 text-center" }, lu = { class: "grid size-12 place-items-center rounded-full bg-surface-gray-2" }, uu = { class: "text-lg font-semibold text-ink-gray-9" }, du = { class: "max-w-md text-base text-ink-gray-6" }, fu = {
	__name: "LockedPage",
	props: { label: {
		type: String,
		default: "Campaigns"
	} },
	setup(e) {
		return (t, n) => (W(), G("div", cu, [
			q("div", lu, [J(R(su), { class: "size-5 text-ink-gray-6" })]),
			q("div", uu, I(t.__("{0} is locked", [t.__(e.label)])), 1),
			q("p", du, I(t.__("Your subscription does not include Campaigns. Ask your administrator to add the Campaigns plan to use Recipients, Broadcasts and Unsubscribes.")), 1)
		]));
	}
}, pu = { class: "flex h-10.5 items-center justify-between py-[7px] sm:pl-5 pl-2" }, mu = { class: "flex items-center gap-2" }, hu = { class: "flex items-center gap-2" }, gu = {
	__name: "LayoutHeader",
	setup(e) {
		let t = /* @__PURE__ */ L(!1);
		return Jn(() => {
			t.value = !0;
		}), (e, n) => t.value ? (W(), K(Ir, {
			key: 0,
			to: "#app-header"
		}, [H(e.$slots, "default", {}, () => [q("header", pu, [q("div", mu, [H(e.$slots, "left-header")]), q("div", hu, [H(e.$slots, "right-header", { class: "flex items-center gap-2" })])])])])) : X("", !0);
	}
}, _u = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
			innerHTML: "<path d=\"m12 19-7-7 7-7\" /><path d=\"M19 12H5\" />"
		});
	}
}, vu = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
			innerHTML: "<path d=\"m5 12 7-7 7 7\" /><path d=\"M12 19V5\" />"
		});
	}
}, yu = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
			innerHTML: "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M12 3v18\" />"
		});
	}
}, bu = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, xu = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
			innerHTML: "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" />"
		});
	}
}, Su = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
};
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/debounce.ts
function Cu(e, t, n) {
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
function wu(e) {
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
function Tu(e) {
	return new Promise((t, n) => {
		e.oncomplete = e.onsuccess = () => t(e.result), e.onabort = e.onerror = () => n(e.error);
	});
}
function Eu(e, t) {
	let n, r = () => {
		if (n) return n;
		let r = indexedDB.open(e);
		return r.onupgradeneeded = () => r.result.createObjectStore(t), n = Tu(r), n.then((e) => {
			e.onclose = () => n = void 0;
		}, () => {}), n;
	};
	return (e, n) => r().then((r) => n(r.transaction(t, e).objectStore(t)));
}
var Du;
function Ou() {
	return Du ||= Eu("keyval-store", "keyval"), Du;
}
function ku(e, t = Ou()) {
	return t("readonly", (t) => Tu(t.get(e)));
}
function Au(e, t, n = Ou()) {
	return n("readwrite", (n) => (n.put(t, e), Tu(n.transaction)));
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/resources/local.ts
function ju(e, t) {
	return typeof indexedDB > "u" ? Promise.resolve(null) : e ? Au(e, JSON.stringify(t)) : Promise.resolve();
}
function Mu(e) {
	return typeof indexedDB > "u" ? Promise.resolve(null) : ku(e).then((e) => e && JSON.parse(e));
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/moduleSingleton.ts
function Nu(e, t) {
	let n = Symbol.for(`frappe-ui.${e}`), r = globalThis;
	return n in r || (r[n] = t()), r[n];
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/config.ts
var Pu = Nu("config", () => ({}));
function Fu(e, t) {
	Pu[e] = t;
}
function Iu(e) {
	return Pu[e] ?? null;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/resources/resources.js
var Lu = {};
function Ru(e, t) {
	let n = null;
	if (e.cache) {
		n = zu(e.cache);
		let t = Lu[n];
		if (t) return t.auto && t.reload(), t;
	}
	typeof e == "string" && (e = {
		url: e,
		auto: !0
	});
	let r = e.debounce ? Cu(o, e.debounce) : o, i = new AbortController(), a = /* @__PURE__ */ Gt({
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
		let s = e.resourceFetcher || Iu("resourceFetcher") || wu;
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
			ju(n, i), a.data = d(i), a.fetched = !0;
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
			let t = Iu("fallbackErrorHandler");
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
	return n && !Lu[n] && (Lu[n] = a, Mu(n).then((n) => {
		(a.loading || !a.fetched) && n && (u(n), e.onData?.call(t, n));
	})), e.auto && a.fetch(), a;
}
function zu(e) {
	return e ? (typeof e == "string" && (e = [e]), JSON.stringify(e)) : null;
}
//#endregion
//#region ../../crm/frontend/node_modules/ohash/dist/shared/ohash.D__AXeF1.mjs
function Bu(e) {
	return typeof e == "string" ? `'${e}'` : new Vu().serialize(e);
}
var Vu = /*@__PURE__*/ function() {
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
function Hu(e, t) {
	return e === t || Bu(e) === Bu(t);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/arrays.js
function Uu(e, t, n) {
	let r = e.findIndex((e) => Hu(e, t)), i = e.findIndex((e) => Hu(e, n));
	if (r === -1 || i === -1) return [];
	let [a, o] = [r, i].sort((e, t) => e - t);
	return e.slice(a, o + 1);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/clamp.js
function Wu(e, t = -Infinity, n = Infinity) {
	return Math.min(n, Math.max(t, e));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/createContext.js
function Gu(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = hr(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (mr(r, e), e)];
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/getActiveElement.js
function Ku() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/handleAndDispatchCustomEvent.js
function qu(e, t, n) {
	let r = n.originalEvent.target, i = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/nullish.js
function Ju(e) {
	return e == null;
}
//#endregion
//#region ../../crm/frontend/node_modules/@vueuse/shared/dist/index.js
function Yu(e, t) {
	return Oe() ? (ke(e, t), !0) : !1;
}
function Xu() {
	let e = /* @__PURE__ */ new Set(), t = (t) => {
		e.delete(t);
	};
	return {
		on: (n) => {
			e.add(n);
			let r = () => t(n);
			return Yu(r), { off: r };
		},
		off: t,
		trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
		clear: () => {
			e.clear();
		}
	};
}
function Zu(e) {
	let t = !1, n, r = De(!0);
	return ((...i) => (t ||= (n = r.run(() => e(...i)), !0), n));
}
var Qu = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var $u = (e) => e !== void 0, ed = Object.prototype.toString, td = (e) => ed.call(e) === "[object Object]", nd = () => {}, rd = /* @__PURE__ */ id();
function id() {
	var e, t;
	return Qu && !!((e = window) != null && (e = e.navigator) != null && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) == null || (t = t.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function ad(e, t) {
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
var od = (e) => e();
function sd(e, t = {}) {
	let n, r, i = nd, a = (e) => {
		clearTimeout(e), i(), i = nd;
	}, o;
	return (s) => {
		let c = un(e), l = un(t.maxWait);
		return n && a(n), c <= 0 || l !== void 0 && l <= 0 ? (r &&= (a(r), void 0), Promise.resolve(s())) : new Promise((e, u) => {
			i = t.rejectOnCancel ? u : e, o = s, l && !r && (r = setTimeout(() => {
				n && a(n), r = void 0, e(o());
			}, l)), n = setTimeout(() => {
				r && a(r), r = void 0, e(s());
			}, c);
		});
	};
}
function cd(e) {
	return Array.isArray(e) ? e : [e];
}
function ld(e) {
	return e || Ss();
}
function ud(e) {
	if (!Qu) return e;
	let t = 0, n, r, i = () => {
		--t, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
	};
	return ((...a) => (t += 1, r || (r = De(!0), n = r.run(() => e(...a))), Yu(i), n));
}
function dd(e) {
	return /* @__PURE__ */ Gt(/* @__PURE__ */ an(e) ? new Proxy({}, {
		get(t, n, r) {
			return R(Reflect.get(e.value, n, r));
		},
		set(t, n, r) {
			return /* @__PURE__ */ an(e.value[n]) && !/* @__PURE__ */ an(r) ? e.value[n].value = r : e.value[n] = r, !0;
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
function fd(e) {
	return dd(Q(e));
}
function pd(e, ...t) {
	let n = t.flat(), r = n[0];
	return fd(() => Object.fromEntries(typeof r == "function" ? Object.entries(/* @__PURE__ */ hn(e)).filter(([e, t]) => !r(un(t), e)) : Object.entries(/* @__PURE__ */ hn(e)).filter((e) => !n.includes(e[0]))));
}
function md(e, t = 1e4) {
	return mn((n, r) => {
		let i = un(e), a, o = () => setTimeout(() => {
			i = un(e), r();
		}, un(t));
		return Yu(() => {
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
function hd(e, t, n = {}) {
	let { eventFilter: r = od, ...i } = n;
	return B(e, ad(r, t), i);
}
function gd(e, t) {
	ld(t) && Ui(e, t);
}
function _d(e, t, n = {}) {
	let { immediate: r = !0, immediateCallback: i = !1 } = n, a = /* @__PURE__ */ on(!1), o;
	function s() {
		o &&= (clearTimeout(o), void 0);
	}
	function c() {
		a.value = !1, s();
	}
	function l(...n) {
		i && e(), s(), a.value = !0, o = setTimeout(() => {
			a.value = !1, o = void 0, e(...n);
		}, un(t));
	}
	return r && (a.value = !0, Qu && l()), Yu(c), {
		isPending: /* @__PURE__ */ Jt(a),
		start: l,
		stop: c
	};
}
function vd(e, t, n = {}) {
	let { debounce: r = 0, maxWait: i = void 0, ...a } = n;
	return hd(e, t, {
		...a,
		eventFilter: sd(r, { maxWait: i })
	});
}
function yd(e, t, n) {
	return B(e, t, {
		...n,
		immediate: !0
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@vueuse/core/dist/index.js
var bd = Qu ? window : void 0;
Qu && window.document, Qu && window.navigator, Qu && window.location;
function xd(e) {
	let t = un(e);
	return t?.$el ?? t;
}
function Sd(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = Q(() => {
		let t = cd(un(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return yd(() => [
		n.value?.map((e) => xd(e)) ?? [bd].filter((e) => e != null),
		cd(un(n.value ? e[1] : e[0])),
		cd(R(n.value ? e[2] : e[1])),
		un(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = td(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
function Cd() {
	let e = /* @__PURE__ */ on(!1), t = Ss();
	return t && Bi(() => {
		e.value = !0;
	}, t), e;
}
/* @__NO_SIDE_EFFECTS__ */
function wd(e) {
	let t = Cd();
	return Q(() => (t.value, !!e()));
}
function Td(e) {
	return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Ed(...e) {
	let t, n, r = {};
	e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
	let { target: i = bd, eventName: a = "keydown", passive: o = !1, dedupe: s = !1 } = r, c = Td(t);
	return Sd(i, a, (e) => {
		e.repeat && un(s) || c(e) && n(e);
	}, o);
}
function Dd(e) {
	return JSON.parse(JSON.stringify(e));
}
function Od(e, t, n = {}) {
	let { window: r = bd, ...i } = n, a, o = /* @__PURE__ */ wd(() => r && "ResizeObserver" in r), s = () => {
		a &&= (a.disconnect(), void 0);
	}, c = B(Q(() => {
		let t = un(e);
		return Array.isArray(t) ? t.map((e) => xd(e)) : [xd(t)];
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
	return Yu(l), {
		isSupported: o,
		stop: l
	};
}
function kd(e, t, n, r = {}) {
	var i, a;
	let { clone: o = !1, passive: s = !1, eventName: c, deep: l = !1, defaultValue: u, shouldEmit: d } = r, f = Ss(), p = n || f?.emit || (f == null || (i = f.$emit) == null ? void 0 : i.bind(f)) || (f == null || (a = f.proxy) == null || (a = a.$emit) == null ? void 0 : a.bind(f?.proxy)), m = c;
	t ||= "modelValue", m ||= `update:${t.toString()}`;
	let h = (e) => o ? typeof o == "function" ? o(e) : Dd(e) : e, g = () => $u(e[t]) ? h(e[t]) : u, _ = (e) => {
		d ? d(e) && p(m, e) : p(m, e);
	};
	if (s) {
		let n = /* @__PURE__ */ L(g()), r = !1;
		return B(() => e[t], (e) => {
			r || (r = !0, n.value = h(e), Jn(() => r = !1));
		}), B(n, (n) => {
			!r && (n !== e[t] || l) && _(n);
		}, { deep: l }), n;
	}
	return Q({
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
function Ad(e) {
	return e ? e.flatMap((e) => e.type === U ? Ad(e.children) : [e]) : [];
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useArrowNavigation.js
var jd = ["INPUT", "TEXTAREA"];
function Md(e, t, n, r = {}) {
	if (!t || r.enableIgnoredElement && jd.includes(t.nodeName)) return null;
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
	return v || _ ? b = Nd(y, t, {
		goForward: _ ? m : c === "ltr" ? d : f,
		loop: s
	}) : h ? b = y.at(0) || null : g && (b = y.at(-1) || null), u && b?.focus(), b;
}
function Nd(e, t, n, r = e.includes(t) ? e.length : e.length + 1) {
	if (--r === 0) return null;
	let i = e.indexOf(t), a;
	if (a = i === -1 ? n.goForward ? 0 : e.length - 1 : n.goForward ? i + 1 : i - 1, !n.loop && (a < 0 || a >= e.length)) return null;
	let o = e[(a + e.length) % e.length];
	return o ? o.hasAttribute("disabled") && o.getAttribute("disabled") !== "false" ? Nd(e, o, n, r) : o : null;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/ConfigProvider/ConfigProvider.js
var [Pd, Fd] = /*#__PURE__*/ Gu("ConfigProvider");
//#endregion
//#region ../../crm/frontend/node_modules/defu/dist/defu.mjs
function Id(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function Ld(e, t, n = ".", r) {
	if (!Id(t)) return Ld(e, {}, n, r);
	let i = { ...t };
	for (let t of Object.keys(e)) {
		if (t === "__proto__" || t === "constructor") continue;
		let a = e[t];
		a != null && (r && r(i, t, a, n) || (i[t] = Array.isArray(a) && Array.isArray(i[t]) ? [...a, ...i[t]] : Id(a) && Id(i[t]) ? Ld(a, i[t], (n ? `${n}.` : "") + t.toString(), r) : a));
	}
	return i;
}
function Rd(e) {
	return (...t) => t.reduce((t, n) => Ld(t, n, "", e), {});
}
var zd = Rd(), Bd = ud(() => {
	let e = /* @__PURE__ */ L(/* @__PURE__ */ new Map()), t = /* @__PURE__ */ L(), n = Q(() => {
		for (let t of e.value.values()) if (t) return !0;
		return !1;
	}), r = Pd({ scrollBody: /* @__PURE__ */ L(!0) }), i = null, a = () => {
		document.body.style.paddingRight = "", document.body.style.marginRight = "", document.body.style.pointerEvents = "", document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", rd && i?.(), t.value = void 0;
	};
	return B(n, (e, o) => {
		if (!Qu) return;
		if (!e) {
			o && a();
			return;
		}
		t.value === void 0 && (t.value = document.body.style.overflow);
		let s = window.innerWidth - document.documentElement.clientWidth, c = {
			padding: s,
			margin: 0
		}, l = r.scrollBody?.value ? typeof r.scrollBody.value == "object" ? zd({
			padding: r.scrollBody.value.padding === !0 ? s : r.scrollBody.value.padding,
			margin: r.scrollBody.value.margin === !0 ? s : r.scrollBody.value.margin
		}, c) : c : {
			padding: 0,
			margin: 0
		};
		s > 0 && (document.body.style.paddingRight = typeof l.padding == "number" ? `${l.padding}px` : String(l.padding), document.body.style.marginRight = typeof l.margin == "number" ? `${l.margin}px` : String(l.margin), document.documentElement.style.setProperty("--scrollbar-width", `${s}px`), document.body.style.overflow = "hidden"), rd && (i = Sd(document, "touchmove", (e) => Ud(e), { passive: !1 })), Jn(() => {
			n.value && (document.body.style.pointerEvents = "none", document.body.style.overflow = "hidden");
		});
	}, {
		immediate: !0,
		flush: "sync"
	}), e;
});
function Vd(e) {
	let t = Math.random().toString(36).substring(2, 7), n = Bd();
	n.value.set(t, e ?? !1);
	let r = Q({
		get: () => n.value.get(t) ?? !1,
		set: (e) => n.value.set(t, e)
	});
	return gd(() => {
		n.value.delete(t);
	}), r;
}
function Hd(e) {
	let t = window.getComputedStyle(e);
	if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
	{
		let t = e.parentNode;
		return !(t instanceof Element) || t.tagName === "BODY" ? !1 : Hd(t);
	}
}
function Ud(e) {
	let t = e || window.event, n = t.target;
	return n instanceof Element && Hd(n) ? !1 : t.touches.length > 1 || (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useComposing.js
function Wd(e) {
	let t = /* @__PURE__ */ L(!1);
	function n() {
		t.value = !0;
	}
	function r(n) {
		Jn(() => {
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
function Gd(e) {
	let t = Pd({ dir: /* @__PURE__ */ L("ltr") });
	return Q(() => e?.value || t.dir?.value || "ltr");
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useEmitAsProps.js
function Kd(e) {
	let t = Ss(), n = t?.type.emits, r = {};
	return n?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), n?.forEach((t) => {
		r[ne(j(t))] = (...n) => e(t, ...n);
	}), r;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useFilter.js
function qd(e) {
	let t = Q(() => R(e)), n = Q(() => new Intl.Collator("en", {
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
var Jd = 0;
function Yd() {
	yr((e) => {
		if (!Qu) return;
		let t = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", t[0] ?? Xd()), document.body.insertAdjacentElement("beforeend", t[1] ?? Xd()), Jd++, e(() => {
			Jd === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((e) => e.remove()), Jd--;
		});
	});
}
function Xd() {
	let e = document.createElement("span");
	return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useFormControl.js
function Zd(e) {
	return Q(() => !un(e) || !!xd(e)?.closest("form"));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useForwardExpose.js
function Qd() {
	let e = Ss(), t = /* @__PURE__ */ L(), n = Q(() => r());
	Hi(() => {
		n.value !== r() && ln(t);
	});
	function r() {
		return t.value && "$el" in t.value && ["#text", "#comment"].includes(t.value.$el.nodeName) ? t.value.$el.nextElementSibling : xd(t);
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
function $d(e) {
	let t = Ss(), n = Object.keys(t?.type.props ?? {}).reduce((e, n) => {
		let r = (t?.type.props[n]).default;
		return r !== void 0 && (e[n] = r), e;
	}, {}), r = /* @__PURE__ */ vn(e);
	return Q(() => {
		let e = {}, i = t?.vnode.props ?? {};
		return Object.keys(i).forEach((t) => {
			e[j(t)] = i[t];
		}), Object.keys({
			...n,
			...e
		}).reduce((e, t) => (r.value[t] !== void 0 && (e[t] = r.value[t]), e), {});
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useForwardPropsEmits.js
function ef(e, t) {
	let n = $d(e), r = t ? Kd(t) : {};
	return Q(() => ({
		...n.value,
		...r
	}));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useForwardScopeId.js
function tf() {
	let e = Ss()?.vnode?.scopeId;
	return e ? { [e]: "" } : {};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useGraceArea.js
function nf(e, t) {
	let n = md(!1, 300);
	Yu(() => {
		n.value = !1;
	});
	let r = /* @__PURE__ */ L(null), i = Xu();
	function a() {
		r.value = null, n.value = !1;
	}
	function o(e, t) {
		if (!t) return;
		let i = e.currentTarget, a = {
			x: e.clientX,
			y: e.clientY
		}, o = af(a, rf(a, i.getBoundingClientRect()), 1), s = of(t.getBoundingClientRect()), c = cf([...o, ...s]);
		r.value = c, n.value = !0;
	}
	return yr((n) => {
		if (e.value && t.value) {
			let r = (e) => o(e, t.value), i = (t) => o(t, e.value);
			e.value.addEventListener("pointerleave", r), t.value.addEventListener("pointerleave", i), n(() => {
				e.value?.removeEventListener("pointerleave", r), t.value?.removeEventListener("pointerleave", i);
			});
		}
	}), yr((n) => {
		if (r.value) {
			let o = (n) => {
				if (!r.value || !(n.target instanceof Element)) return;
				let o = n.target, s = {
					x: n.clientX,
					y: n.clientY
				}, c = e.value?.contains(o) || t.value?.contains(o), l = !sf(s, r.value), u = !!o.closest("[data-grace-area-trigger]");
				c ? a() : (l || u) && (a(), i.trigger());
			};
			e.value?.ownerDocument.addEventListener("pointermove", o), n(() => e.value?.ownerDocument.removeEventListener("pointermove", o));
		}
	}), {
		isPointerInTransit: n,
		onPointerExit: i.on
	};
}
function rf(e, t) {
	let n = Math.abs(t.top - e.y), r = Math.abs(t.bottom - e.y), i = Math.abs(t.right - e.x), a = Math.abs(t.left - e.x);
	switch (Math.min(n, r, i, a)) {
		case a: return "left";
		case i: return "right";
		case n: return "top";
		case r: return "bottom";
		default: throw Error("unreachable");
	}
}
function af(e, t, n = 5) {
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
function of(e) {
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
function sf(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function cf(e) {
	let t = e.slice();
	return t.sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y)), lf(t);
}
function lf(e) {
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
var uf = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, df = /* @__PURE__ */ new WeakMap(), ff = /* @__PURE__ */ new WeakMap(), pf = {}, mf = 0, hf = function(e) {
	return e && (e.host || hf(e.parentNode));
}, gf = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = hf(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, _f = function(e, t, n, r) {
	var i = gf(t, Array.isArray(e) ? e : [e]);
	pf[n] || (pf[n] = /* @__PURE__ */ new WeakMap());
	var a = pf[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		!e || s.has(e) || (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		!e || c.has(e) || Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (df.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				df.set(e, c), a.set(e, l), o.push(e), c === 1 && i && ff.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), mf++, function() {
		o.forEach(function(e) {
			var t = df.get(e) - 1, i = a.get(e) - 1;
			df.set(e, t), a.set(e, i), t || (ff.has(e) || e.removeAttribute(r), ff.delete(e)), i || e.removeAttribute(n);
		}), mf--, mf || (df = /* @__PURE__ */ new WeakMap(), df = /* @__PURE__ */ new WeakMap(), ff = /* @__PURE__ */ new WeakMap(), pf = {});
	};
}, vf = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || uf(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), _f(r, i, n, "aria-hidden")) : function() {
		return null;
	};
};
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useHideOthers.js
function yf(e) {
	let t;
	B(() => xd(e), (e) => {
		let n = !1;
		try {
			n = !!e?.closest("[popover]:not(:popover-open)");
		} catch {}
		e && !n ? t = vf(e) : t && t();
	}), Wi(() => {
		t && t();
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useId.js
var bf = 0;
function xf(e, t = "reka") {
	if (e) return e;
	let n, r = Pd({ useId: void 0 });
	return n = r.useId ? r.useId() : "useId" in au ? ei?.() : `${++bf}`, t ? `${t}-${n}` : n;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useKbd.js
function Sf() {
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
function Cf(e) {
	let t = /* @__PURE__ */ L(), n = Q(() => t.value?.width ?? 0), r = Q(() => t.value?.height ?? 0), i;
	return Bi(() => {
		let n = xd(e);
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
	}), Wi(() => {
		i?.disconnect(), i = void 0;
	}), {
		width: n,
		height: r
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useStateMachine.js
function wf(e, t) {
	let n = /* @__PURE__ */ L(e);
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
function Tf(e) {
	let t = md("", 1e3);
	return {
		search: t,
		handleTypeaheadSearch: (n, r) => {
			if (t.value += n, e) e(n);
			else {
				let e = Ku(), n = r.map((e) => ({
					...e,
					textValue: e.value?.textValue ?? e.ref.textContent?.trim() ?? ""
				})), i = n.find((t) => t.ref === e), a = Df(n.map((e) => e.textValue), t.value, i?.textValue), o = n.find((e) => e.textValue === a);
				return o && o.ref.focus(), o?.ref;
			}
		},
		resetTypeahead: () => {
			t.value = "";
		}
	};
}
function Ef(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
function Df(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = Ef(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Presence/usePresence.js
function Of(e, t) {
	let n = /* @__PURE__ */ L({}), r = /* @__PURE__ */ L("none"), i = /* @__PURE__ */ L(e), a = e.value ? "mounted" : "unmounted", o, s = t.value?.ownerDocument.defaultView ?? bd, { state: c, dispatch: l } = wf(a, {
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
		if (Qu) {
			let n = new CustomEvent(e, {
				bubbles: !1,
				cancelable: !1
			});
			t.value?.dispatchEvent(n);
		}
	};
	B(e, async (e, i) => {
		let a = i !== e;
		if (await Jn(), a) {
			let a = r.value, o = kf(t.value);
			e ? (l("MOUNT"), u("enter"), o === "none" && u("after-enter")) : o === "none" || o === "undefined" || n.value?.display === "none" ? (l("UNMOUNT"), u("leave"), u("after-leave")) : i && a !== o ? (l("ANIMATION_OUT"), u("leave")) : (l("UNMOUNT"), u("after-leave"));
		}
	}, { immediate: !0 });
	let d = (e) => {
		let n = kf(t.value), r = n.includes(CSS.escape(e.animationName)), a = c.value === "mounted" ? "enter" : "leave";
		if (e.target === t.value && r && (u(`after-${a}`), l("ANIMATION_END"), !i.value)) {
			let e = t.value.style.animationFillMode;
			t.value.style.animationFillMode = "forwards", o = s?.setTimeout(() => {
				t.value?.style.animationFillMode === "forwards" && (t.value.style.animationFillMode = e);
			});
		}
		e.target === t.value && n === "none" && l("ANIMATION_END");
	}, f = (e) => {
		e.target === t.value && (r.value = kf(t.value));
	}, p = B(t, (e, t) => {
		e ? (n.value = getComputedStyle(e), e.addEventListener("animationstart", f), e.addEventListener("animationcancel", d), e.addEventListener("animationend", d)) : (l("ANIMATION_END"), o !== void 0 && s?.clearTimeout(o), t?.removeEventListener("animationstart", f), t?.removeEventListener("animationcancel", d), t?.removeEventListener("animationend", d));
	}, { immediate: !0 }), m = B(c, () => {
		let e = kf(t.value);
		r.value = c.value === "mounted" ? e : "none";
	});
	return Wi(() => {
		p(), m(), t.value && (t.value.removeEventListener("animationstart", f), t.value.removeEventListener("animationcancel", d), t.value.removeEventListener("animationend", d)), o !== void 0 && s?.clearTimeout(o);
	}), { isPresent: Q(() => ["mounted", "unmountSuspended"].includes(c.value)) };
}
function kf(e) {
	return e && getComputedStyle(e).animationName || "none";
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Presence/Presence.js
var Af = /*#__PURE__*/ V({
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
		let { present: r, forceMount: i } = /* @__PURE__ */ hn(e), a = /* @__PURE__ */ L(), { isPresent: o } = Of(r, a);
		n({ present: o });
		let s = t.default({ present: o.value });
		s = Ad(s || []);
		let c = Ss();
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
		return () => i.value || r.value || o.value ? $(t.default({ present: o.value })[0], { ref: (e) => {
			let t = xd(e);
			return t?.hasAttribute === void 0 || (t?.hasAttribute("data-reka-popper-content-wrapper") ? a.value = t.firstElementChild : a.value = t), t;
		} }) : null;
	}
}), jf = /*#__PURE__*/ V({
	name: "PrimitiveSlot",
	inheritAttrs: !1,
	setup(e, { attrs: t, slots: n }) {
		return () => {
			if (!n.default) return null;
			let e = Ad(n.default()), r = e.findIndex((e) => e.type !== Zo);
			if (r === -1) return e;
			let i = e[r];
			delete i.props?.ref;
			let a = i.props ? Z(t, i.props) : t, o = ds({
				...i,
				props: {}
			}, a);
			return e.length === 1 ? o : (e[r] = o, e);
		};
	}
}), Mf = [
	"area",
	"img",
	"input"
], Nf = /*#__PURE__*/ V({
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
		return typeof r == "string" && Mf.includes(r) ? () => $(r, t) : r === "template" ? () => $(jf, t, { default: n.default }) : () => $(e.as, t, { default: n.default });
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Primitive/usePrimitiveElement.js
function Pf() {
	let e = /* @__PURE__ */ L();
	return {
		primitiveElement: e,
		currentElement: Q(() => ["#text", "#comment"].includes(e.value?.$el.nodeName) ? e.value?.$el.nextElementSibling : xd(e))
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Dialog/DialogRoot.js
var [Ff, If] = /*#__PURE__*/ Gu("DialogRoot"), Lf = /* @__PURE__ */ V({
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
		let n = e, r = kd(n, "open", t, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), i = /* @__PURE__ */ L(), a = /* @__PURE__ */ L(), { modal: o, unmountOnHide: s } = /* @__PURE__ */ hn(n);
		return If({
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
		}), (e, t) => H(e.$slots, "default", {
			open: R(r),
			close: () => r.value = !1
		});
	}
}), Rf = /* @__PURE__ */ V({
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
		Qd();
		let n = Ff();
		return (e, r) => (W(), K(R(Nf), Z(t, {
			type: e.as === "button" ? "button" : void 0,
			onClick: r[0] ||= (e) => R(n).onOpenChange(!1)
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["type"]));
	}
}), zf = "dismissableLayer.pointerDownOutside", Bf = "dismissableLayer.focusOutside";
function Vf(e, t) {
	if (!(t instanceof Element)) return !1;
	let n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]"), i = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
	return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function Hf(e, t, n = !0) {
	let r = t?.value?.ownerDocument ?? globalThis?.document, i = /* @__PURE__ */ L(!1), a = /* @__PURE__ */ L(() => {});
	return yr((o) => {
		if (!Qu || !un(n)) return;
		let s = async (n) => {
			let o = n.target;
			if (!(!t?.value || !o)) {
				if (Vf(t.value, o)) {
					i.value = !1;
					return;
				}
				if (n.target && !i.value) {
					let t = { originalEvent: n };
					function i() {
						qu(zf, e, t);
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
		un(n) && (i.value = !0);
	} };
}
function Uf(e, t, n = !0) {
	let r = t?.value?.ownerDocument ?? globalThis?.document, i = /* @__PURE__ */ L(!1);
	return yr((a) => {
		if (!Qu || !un(n)) return;
		let o = async (n) => {
			if (!t?.value) return;
			await Jn(), await Jn();
			let r = n.target;
			!t.value || !r || Vf(t.value, r) || n.target && !i.value && qu(Bf, e, { originalEvent: n });
		};
		r.addEventListener("focusin", o), a(() => r.removeEventListener("focusin", o));
	}), {
		onFocusCapture: () => {
			un(n) && (i.value = !0);
		},
		onBlurCapture: () => {
			un(n) && (i.value = !1);
		}
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/DismissableLayer/DismissableLayer.js
var Wf = /*#__PURE__*/ Gt({
	layersRoot: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	originalBodyPointerEvents: void 0,
	branches: /* @__PURE__ */ new Set()
}), Gf = /* @__PURE__ */ V({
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
		let n = e, r = t, { forwardRef: i, currentElement: a } = Qd(), o = Q(() => a.value?.ownerDocument ?? globalThis.document), s = Q(() => Wf.layersRoot), c = Q(() => a.value ? Array.from(s.value).indexOf(a.value) : -1), l = Q(() => Wf.layersWithOutsidePointerEventsDisabled.size > 0), u = Q(() => {
			let e = Array.from(s.value), [t] = [...Wf.layersWithOutsidePointerEventsDisabled].slice(-1), n = e.indexOf(t);
			return c.value >= n;
		}), d = Hf(async (e) => {
			let t = [...Wf.branches].some((t) => t?.contains(e.target));
			!n.present || !u.value || t || (r("pointerDownOutside", e), r("interactOutside", e), await Jn(), e.defaultPrevented || r("dismiss"));
		}, a), f = Uf((e) => {
			let t = [...Wf.branches].some((t) => t?.contains(e.target));
			!n.present || t || (r("focusOutside", e), r("interactOutside", e), e.defaultPrevented || r("dismiss"));
		}, a);
		return Ed("Escape", (e) => {
			n.present && c.value === s.value.size - 1 && (r("escapeKeyDown", e), e.defaultPrevented || r("dismiss"));
		}), B([
			a,
			() => n.disableOutsidePointerEvents,
			() => n.present
		], ([e, t, n], r, i) => {
			!e || !n || t && (Wf.layersWithOutsidePointerEventsDisabled.size === 0 && (Wf.originalBodyPointerEvents = o.value.body.style.pointerEvents, o.value.body.style.pointerEvents = "none"), Wf.layersWithOutsidePointerEventsDisabled.add(e), i(() => {
				Wf.layersWithOutsidePointerEventsDisabled.delete(e), Wf.layersWithOutsidePointerEventsDisabled.size === 0 && !Ju(Wf.originalBodyPointerEvents) && (o.value.body.style.pointerEvents = Wf.originalBodyPointerEvents);
			}));
		}, { immediate: !0 }), B([a, () => n.present], ([e, t], n, r) => {
			!e || !t || (s.value.add(e), r(() => {
				s.value.delete(e);
			}));
		}, { immediate: !0 }), yr((e) => {
			e(() => {
				a.value && (s.value.delete(a.value), Wf.layersWithOutsidePointerEventsDisabled.delete(a.value));
			});
		}), (e, t) => (W(), K(R(Nf), {
			ref: R(i),
			"as-child": e.asChild,
			as: e.as,
			"data-dismissable-layer": "",
			style: ue({ pointerEvents: l.value ? u.value ? "auto" : "none" : void 0 }),
			onFocusCapture: R(f).onFocusCapture,
			onBlurCapture: R(f).onBlurCapture,
			onPointerdownCapture: R(d).onPointerDownCapture
		}, {
			default: z(() => [H(e.$slots, "default")]),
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
}), Kf = Zu(() => /* @__PURE__ */ L([]));
function qf() {
	let e = Kf();
	return {
		add(t) {
			let n = e.value[0];
			t !== n && n?.pause(), e.value = Jf(e.value, t), e.value.unshift(t);
		},
		remove(t) {
			e.value = Jf(e.value, t), e.value[0]?.resume();
		}
	};
}
function Jf(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/FocusScope/utils.js
var Yf = "focusScope.autoFocusOnMount", Xf = "focusScope.autoFocusOnUnmount", Zf = {
	bubbles: !1,
	cancelable: !0
};
function Qf(e, { select: t = !1 } = {}) {
	let n = Ku();
	for (let r of e) if (ip(r, { select: t }), Ku() !== n) return !0;
}
function $f(e) {
	let t = ep(e);
	return [tp(t, e), tp(t.reverse(), e)];
}
function ep(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return t;
}
function tp(e, t) {
	for (let n of e) if (!np(n, { upTo: t })) return n;
}
function np(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function rp(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function ip(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = Ku();
		e.focus({ preventScroll: !0 }), e !== n && rp(e) && t && e.select();
	}
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/FocusScope/FocusScope.js
var ap = /* @__PURE__ */ V({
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
		let n = e, r = t, { currentRef: i, currentElement: a } = Qd(), o = /* @__PURE__ */ L(null), s = qf(), c = /*#__PURE__*/ Gt({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1;
			}
		});
		yr((e) => {
			if (!Qu) return;
			let t = a.value;
			if (!n.trapped) return;
			function r(e) {
				if (c.paused || !t) return;
				let n = e.target;
				t.contains(n) ? o.value = n : ip(o.value, { select: !0 });
			}
			function i(e) {
				if (c.paused || !t) return;
				let n = e.relatedTarget;
				n !== null && (t.contains(n) || ip(o.value, { select: !0 }));
			}
			function s(e) {
				let n = o.value;
				n !== null && e.some((e) => e.removedNodes.length > 0) && (t.contains(n) || ip(t));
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
			let n = new CustomEvent(Yf, Zf), i = (e) => r("mountAutoFocus", e);
			e.addEventListener(Yf, i), e.dispatchEvent(n), e.removeEventListener(Yf, i), n.defaultPrevented || (Qf(ep(e), { select: !0 }), Ku() === t && ip(e));
		}
		yr(async (e) => {
			let t = a.value;
			if (await Jn(), !t) return;
			n.present !== !1 && s.add(c);
			let i = Ku();
			!t.contains(i) && n.present !== !1 && l(t, i), e(() => {
				let e = new CustomEvent(Xf, Zf), n = (e) => {
					r("unmountAutoFocus", e);
				};
				t.addEventListener(Xf, n), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					e.defaultPrevented || ip(i ?? document.body, { select: !0 }), t.removeEventListener(Xf, n), s.remove(c), t.removeAttribute("data-focus-scope-unmounting");
				}, 0);
			});
		}), B(() => n.present, async (e, t) => {
			if (!Qu) return;
			if (e === !1 && t === !0) {
				s.remove(c);
				return;
			}
			if (e !== !0 || t !== !1) return;
			s.add(c), await Jn();
			let n = a.value;
			if (!n) return;
			let r = Ku();
			n.contains(r) || l(n, r);
		});
		function u(e) {
			if (!n.loop && !n.trapped || c.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, r = Ku();
			if (t && r) {
				let t = e.currentTarget, [i, a] = $f(t);
				i && a ? !e.shiftKey && r === a ? (e.preventDefault(), n.loop && ip(i, { select: !0 })) : e.shiftKey && r === i && (e.preventDefault(), n.loop && ip(a, { select: !0 })) : r === t && e.preventDefault();
			}
		}
		return (e, t) => (W(), K(R(Nf), {
			ref_key: "currentRef",
			ref: i,
			tabindex: "-1",
			"as-child": e.asChild,
			as: e.as,
			onKeydown: u
		}, {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), op = "menu.itemSelect", sp = ["Enter", " "], cp = [
	"ArrowDown",
	"PageUp",
	"Home"
], lp = [
	"ArrowUp",
	"PageDown",
	"End"
], up = [...cp, ...lp], dp = {
	ltr: [...sp, "ArrowRight"],
	rtl: [...sp, "ArrowLeft"]
}, fp = {
	ltr: ["ArrowLeft"],
	rtl: ["ArrowRight"]
};
function pp(e) {
	return e ? "open" : "closed";
}
function mp(e) {
	let t = Ku();
	for (let n of e) if (n === t || (n.focus(), Ku() !== t)) return;
}
function hp(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function gp(e, t) {
	return t ? hp({
		x: e.clientX,
		y: e.clientY
	}, t) : !1;
}
function _p(e) {
	return e.pointerType === "mouse";
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Dialog/DialogContentImpl.js
var vp = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Ff(), { forwardRef: a, currentElement: o } = Qd();
		return i.titleId ||= xf(void 0, "reka-dialog-title"), i.descriptionId ||= xf(void 0, "reka-dialog-description"), Bi(() => {
			i.contentElement = o, Ku() !== document.body && (i.triggerElement.value = Ku());
		}), (e, t) => (W(), K(R(ap), {
			"as-child": "",
			loop: "",
			trapped: n.trapFocus,
			present: n.present,
			onMountAutoFocus: t[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: t[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: z(() => [J(R(Gf), Z({
				id: R(i).contentId,
				ref: R(a),
				as: e.as,
				"as-child": e.asChild,
				present: n.present,
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				role: "dialog",
				"aria-describedby": R(i).descriptionId,
				"aria-labelledby": R(i).titleId,
				"data-state": R(pp)(R(i).open.value)
			}, e.$attrs, {
				onDismiss: t[0] ||= (e) => R(i).onOpenChange(!1),
				onEscapeKeyDown: t[1] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: t[2] ||= (e) => r("focusOutside", e),
				onInteractOutside: t[3] ||= (e) => r("interactOutside", e),
				onPointerDownOutside: t[4] ||= (e) => r("pointerDownOutside", e)
			}), {
				default: z(() => [H(e.$slots, "default")]),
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
}), yp = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Ff(), a = Kd(r), { forwardRef: o, currentElement: s } = Qd();
		yf(Q(() => n.present ? s.value : void 0));
		let c = Q(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return B(() => n.present, (e, t) => {
			!e && t && i.triggerElement.value?.focus();
		}), (e, t) => (W(), K(vp, Z({
			...c.value,
			...R(a)
		}, {
			ref: R(o),
			present: e.present,
			"trap-focus": R(i).open.value,
			"disable-outside-pointer-events": n.disableOutsidePointerEvents,
			onCloseAutoFocus: t[0] ||= (e) => {
				e.defaultPrevented || (e.preventDefault(), R(i).triggerElement.value?.focus());
			},
			onPointerDownOutside: t[1] ||= (e) => {
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
				(t.button === 2 || n) && e.preventDefault();
			},
			onFocusOutside: t[2] ||= (e) => {
				e.preventDefault();
			}
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, [
			"present",
			"trap-focus",
			"disable-outside-pointer-events"
		]));
	}
}), bp = /* @__PURE__ */ V({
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
		let n = e, r = Kd(t);
		Qd();
		let i = Ff(), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(!1), s = Q(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return B(() => n.present, (e, t) => {
			!e && t && (a.value || i.triggerElement.value?.focus(), a.value = !1, o.value = !1);
		}), (e, t) => (W(), K(vp, Z({
			...s.value,
			...R(r)
		}, {
			present: e.present,
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: t[0] ||= (e) => {
				e.defaultPrevented || (a.value || R(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, o.value = !1;
			},
			onInteractOutside: t[1] ||= (e) => {
				e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (o.value = !0));
				let t = e.target;
				R(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && o.value && e.preventDefault();
			}
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["present"]));
	}
}), xp = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Ff(), a = Kd(r), { forwardRef: o } = Qd();
		return (e, t) => (W(), K(R(Af), {
			present: e.forceMount || R(i).open.value,
			"force-mount": e.forceMount || !R(i).unmountOnHide.value
		}, {
			default: z(({ present: t }) => [R(i).modal.value ? fr((W(), K(yp, Z({
				key: 0,
				ref: R(o),
				present: R(i).unmountOnHide.value || t
			}, {
				...n,
				...R(a),
				...e.$attrs
			}), {
				default: z(() => [H(e.$slots, "default")]),
				_: 2
			}, 1040, ["present"])), [[Oc, R(i).unmountOnHide.value || t]]) : fr((W(), K(bp, Z({
				key: 1,
				ref: R(o),
				present: R(i).unmountOnHide.value || t
			}, {
				...n,
				...R(a),
				...e.$attrs
			}), {
				default: z(() => [H(e.$slots, "default")]),
				_: 2
			}, 1040, ["present"])), [[Oc, R(i).unmountOnHide.value || t]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), Sp = /* @__PURE__ */ V({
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
		Qd();
		let n = Ff();
		return (e, r) => (W(), K(R(Nf), Z(t, { id: R(n).descriptionId }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), Cp = /* @__PURE__ */ V({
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
		let t = e, n = Ff(), r = Vd(t.present);
		return B(() => t.present, (e) => r.value = e), Qd(), (e, t) => (W(), K(R(Nf), {
			as: e.as,
			"as-child": e.asChild,
			"data-state": R(n).open.value ? "open" : "closed",
			style: { "pointer-events": "auto" },
			onPointerdown: t[0] ||= Ul(() => {}, [
				"left",
				"self",
				"prevent"
			])
		}, {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-state"
		]));
	}
}), wp = /* @__PURE__ */ V({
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
		let t = Ff(), { forwardRef: n } = Qd();
		return (e, r) => R(t)?.modal.value ? (W(), K(R(Af), {
			key: 0,
			present: e.forceMount || R(t).open.value,
			"force-mount": e.forceMount || !R(t).unmountOnHide.value
		}, {
			default: z(({ present: r }) => [fr(J(Cp, Z(e.$attrs, {
				ref: R(n),
				as: e.as,
				"as-child": e.asChild,
				present: R(t).unmountOnHide.value || r
			}), {
				default: z(() => [H(e.$slots, "default")]),
				_: 2
			}, 1040, [
				"as",
				"as-child",
				"present"
			]), [[Oc, R(t).unmountOnHide.value || r]])]),
			_: 3
		}, 8, ["present", "force-mount"])) : X("v-if", !0);
	}
}), Tp = /* @__PURE__ */ V({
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
		let t = e, n = Pd({}), r = Q(() => t.to ?? n.teleportTo?.value ?? "body"), i = Cd();
		return (e, t) => R(i) || e.forceMount ? (W(), K(Ir, {
			key: 0,
			to: r.value,
			disabled: e.disabled,
			defer: e.defer
		}, [H(e.$slots, "default")], 8, [
			"to",
			"disabled",
			"defer"
		])) : X("v-if", !0);
	}
}), Ep = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(Tp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Dp = /* @__PURE__ */ V({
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
		let t = e, n = Ff();
		return Qd(), (e, r) => (W(), K(R(Nf), Z(t, { id: R(n).titleId }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), Op = "data-reka-collection-item";
function kp(e = {}) {
	let { key: t = "", isProvider: n = !1 } = e, r = `${t}CollectionProvider`, i;
	n ? (i = {
		collectionRef: /* @__PURE__ */ L(),
		itemMap: /* @__PURE__ */ L(/* @__PURE__ */ new Map())
	}, mr(r, i)) : i = hr(r);
	let a = (e = !1) => {
		let t = i.collectionRef.value;
		if (!t) return [];
		let n = Array.from(t.querySelectorAll(`[${Op}]`)), r = new Map(n.map((e, t) => [e, t])), a = Array.from(i.itemMap.value.values()).sort((e, t) => (r.get(e.ref) ?? -1) - (r.get(t.ref) ?? -1));
		return e ? a : a.filter((e) => e.ref.dataset.disabled !== "");
	}, o = /*#__PURE__*/ V({
		name: "CollectionSlot",
		inheritAttrs: !1,
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = Pf();
			return B(a, () => {
				i.collectionRef.value = a.value;
			}), () => $(jf, {
				ref: r,
				...n
			}, t);
		}
	}), s = /*#__PURE__*/ V({
		name: "CollectionItem",
		inheritAttrs: !1,
		props: { value: { validator: () => !0 } },
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = Pf();
			return yr((t) => {
				if (a.value) {
					let n = tn(a.value);
					i.itemMap.value.set(n, {
						ref: a.value,
						value: e.value
					}), t(() => i.itemMap.value.delete(n));
				}
			}), () => $(jf, {
				...n,
				[Op]: "",
				ref: r
			}, t);
		}
	});
	return {
		getItems: a,
		reactiveItems: Q(() => Array.from(i.itemMap.value.values())),
		itemMapSize: Q(() => i.itemMap.value.size),
		CollectionSlot: o,
		CollectionItem: s
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/VisuallyHidden/VisuallyHidden.js
var Ap = /* @__PURE__ */ V({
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
		return (e, t) => (W(), K(R(Nf), {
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
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-hidden",
			"data-hidden",
			"tabindex"
		]));
	}
}), jp = /* @__PURE__ */ V({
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
		let t = e, { primitiveElement: n, currentElement: r } = Pf();
		return B(Q(() => t.checked ?? t.value), (e, t) => {
			if (!r.value) return;
			let n = r.value, i = window.HTMLInputElement.prototype, a = Object.getOwnPropertyDescriptor(i, "value").set;
			if (a && e !== t) {
				let t = new Event("input", { bubbles: !0 }), r = new Event("change", { bubbles: !0 });
				a.call(n, e), n.dispatchEvent(t), n.dispatchEvent(r);
			}
		}), (e, r) => (W(), K(Ap, Z({
			ref_key: "primitiveElement",
			ref: n
		}, {
			...t,
			...e.$attrs
		}, { as: "input" }), null, 16));
	}
}), Mp = /* @__PURE__ */ V({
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
		let t = e, n = Q(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), r = Q(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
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
		return (e, i) => (W(), G(U, null, [X(" We render single input if it's required "), n.value ? (W(), K(jp, Z({ key: e.name }, {
			...t,
			...e.$attrs
		}, {
			name: e.name,
			value: e.value
		}), null, 16, ["name", "value"])) : (W(!0), G(U, { key: 1 }, ra(r.value, (n) => (W(), K(jp, Z({ key: n.name }, { ref_for: !0 }, {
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
function Np(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => Pp(e, t, n)) : Pp(e, t, n);
}
function Pp(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : Hu(e, t);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/RovingFocus/utils.js
var Fp = "rovingFocusGroup.onEntryFocus", Ip = {
	bubbles: !1,
	cancelable: !0
}, Lp = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function Rp(e, t) {
	return t === "rtl" ? e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e : e;
}
function zp(e, t, n) {
	let r = Rp(e.key, n);
	if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return Lp[r];
}
function Bp(e, t = !1) {
	let n = Ku();
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), Ku() !== n)) return;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Listbox/ListboxRoot.js
var [Vp, Hp] = /*#__PURE__*/ Gu("ListboxRoot"), Up = /* @__PURE__ */ V({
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
		let r = e, i = n, { multiple: a, highlightOnHover: o, orientation: s, disabled: c, selectionBehavior: l, dir: u } = /* @__PURE__ */ hn(r), { getItems: d } = kp({ isProvider: !0 }), { handleTypeaheadSearch: f } = Tf(), { primitiveElement: p, currentElement: m } = Pf(), h = Sf(), g = Gd(u), _ = Zd(m), v = /* @__PURE__ */ L(), y = /* @__PURE__ */ L(!1), b = /* @__PURE__ */ L(!0), x = kd(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (a.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		});
		function S(e) {
			if (y.value = !0, r.multiple) {
				let t = Array.isArray(x.value) ? [...x.value] : [], n = t.findIndex((t) => Pp(t, e, r.by));
				r.selectionBehavior === "toggle" ? (n === -1 ? t.push(e) : t.splice(n, 1), x.value = t) : (x.value = [e], v.value = e);
			} else r.selectionBehavior === "toggle" && Pp(x.value, e, r.by) ? x.value = void 0 : x.value = e;
			setTimeout(() => {
				y.value = !1;
			}, 1);
		}
		let C = /* @__PURE__ */ L(null), w = /* @__PURE__ */ L(null), T = /* @__PURE__ */ L(!1), E = /* @__PURE__ */ L(!1), D = Xu(), O = Xu(), k = Xu();
		function A() {
			return d().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
		}
		function j(e, t = !0, n) {
			if (!e) return;
			C.value = e, (n ?? b.value) && C.value.focus(), t && C.value.scrollIntoView({ block: "nearest" });
			let r = d().find((t) => t.ref === e);
			i("highlight", r);
		}
		function M(e) {
			if (T.value) k.trigger(e);
			else {
				let t = d().find((t) => Pp(t.value, e, r.by));
				t && (C.value = t.ref, j(t.ref));
			}
		}
		function ee(e) {
			if (C.value && C.value.isConnected) {
				if (e.ctrlKey || e.metaKey || e.altKey) return;
				e.preventDefault(), e.stopPropagation(), E.value || C.value.click();
			}
		}
		function te(e) {
			if (b.value) {
				if (y.value = !0, T.value) O.trigger(e);
				else {
					let t = e.altKey || e.ctrlKey || e.metaKey;
					if (t && e.key === "a" && a.value) {
						let t = d(), n = t.map((e) => e.value);
						x.value = [...n], e.preventDefault();
						let r = t.at(-1);
						r && j(r.ref);
					} else if (!t) {
						let t = f(e.key, d());
						t && j(t);
					}
				}
				setTimeout(() => {
					y.value = !1;
				}, 1);
			}
		}
		function ne() {
			E.value = !0;
		}
		function N() {
			Jn(() => {
				E.value = !1;
			});
		}
		function re() {
			Jn(() => {
				oe(new KeyboardEvent("keydown", { key: "PageUp" }));
			});
		}
		function ie(e) {
			let t = C.value;
			t?.isConnected && (w.value = t), C.value = null, i("leave", e);
		}
		function ae(e) {
			let t = new CustomEvent("listbox.entryFocus", {
				bubbles: !1,
				cancelable: !0
			});
			if (e.currentTarget?.dispatchEvent(t), i("entryFocus", t), !t.defaultPrevented) if (w.value) j(w.value);
			else {
				let e = A()?.[0];
				j(e);
			}
		}
		function oe(e) {
			let t = zp(e, s.value, g.value);
			if (!t) return;
			let n = A();
			if (C.value) {
				if (t === "last") n.reverse();
				else if (t === "prev" || t === "next") {
					t === "prev" && n.reverse();
					let e = n.indexOf(C.value);
					n = n.slice(e + 1);
				}
				se(e, n[0]);
			}
			if (n.length) {
				let e = !C.value && t === "prev" ? n.length - 1 : 0;
				j(n[e]);
			}
			if (T.value) return O.trigger(e);
		}
		function se(e, t) {
			if (!(T.value || r.selectionBehavior !== "replace" || !a.value || !Array.isArray(x.value)) && !((e.altKey || e.ctrlKey || e.metaKey) && !e.shiftKey) && e.shiftKey) {
				let n = d().filter((e) => e.ref.dataset.disabled !== ""), r = n.find((e) => e.ref === t)?.value;
				if (e.key === h.END ? r = n.at(-1)?.value : e.key === h.HOME && (r = n[0]?.value), !r || !v.value) return;
				let i = Uu(n.map((e) => e.value), v.value, r);
				x.value = i;
			}
		}
		async function ce(e, t = !0) {
			if (Qu) if (await Jn(), T.value) D.trigger({
				event: e,
				scroll: t
			});
			else {
				let e = A(), n = e.find((e) => e.dataset.state === "checked"), r = t ? void 0 : !1;
				n ? j(n, t, r) : e.length && j(e[0], t, r);
			}
		}
		let le = !1;
		return B(x, () => {
			if (!y.value) {
				let e = le;
				le = !0, Jn(() => {
					ce(void 0, e);
				});
			}
		}, {
			immediate: !0,
			deep: !0
		}), t({
			highlightedElement: C,
			highlightItem: M,
			highlightFirstItem: re,
			highlightSelected: ce,
			getItems: d
		}), Hp({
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
			virtualKeydownHook: O,
			virtualHighlightHook: k,
			by: r.by,
			firstValue: v,
			selectionBehavior: l,
			focusable: b,
			onLeave: ie,
			onEnter: ae,
			changeHighlight: j,
			onKeydownEnter: ee,
			onKeydownNavigation: oe,
			onKeydownTypeAhead: te,
			onCompositionStart: ne,
			onCompositionEnd: N,
			highlightFirstItem: re
		}), (e, t) => (W(), K(R(Nf), {
			ref_key: "primitiveElement",
			ref: p,
			as: e.as,
			"as-child": e.asChild,
			dir: R(g),
			"data-disabled": R(c) ? "" : void 0,
			onPointerleave: ie,
			onFocusout: t[0] ||= async (e) => {
				let t = e.relatedTarget || e.target;
				await Jn(), C.value && R(m) && !R(m).contains(t) && ie(e);
			}
		}, {
			default: z(() => [H(e.$slots, "default", { modelValue: R(x) }), R(_) && e.name ? (W(), K(R(Mp), {
				key: 0,
				name: e.name,
				value: R(x),
				disabled: R(c),
				required: e.required
			}, null, 8, [
				"name",
				"value",
				"disabled",
				"required"
			])) : X("v-if", !0)]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"dir",
			"data-disabled"
		]));
	}
}), Wp = /* @__PURE__ */ V({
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
		let { CollectionSlot: t } = kp(), n = Vp(), r = md(!1, 10);
		return (e, i) => (W(), K(R(t), null, {
			default: z(() => [J(R(Nf), {
				role: "listbox",
				as: e.as,
				"as-child": e.asChild,
				tabindex: R(n).focusable.value ? R(n).highlightedElement.value ? "-1" : "0" : "-1",
				"aria-orientation": R(n).orientation.value,
				"aria-multiselectable": !!R(n).multiple.value,
				"data-orientation": R(n).orientation.value,
				onMousedown: i[0] ||= Ul((e) => r.value = !0, ["left"]),
				onFocus: i[1] ||= (e) => {
					R(r) || R(n).onEnter(e);
				},
				onKeydown: [
					i[2] ||= Gl((e) => {
						(R(n).orientation.value !== "vertical" || e.key !== "ArrowLeft" && e.key !== "ArrowRight") && (R(n).orientation.value !== "horizontal" || e.key !== "ArrowUp" && e.key !== "ArrowDown") && (e.preventDefault(), R(n).focusable.value && R(n).onKeydownNavigation(e));
					}, [
						"down",
						"up",
						"left",
						"right",
						"home",
						"end"
					]),
					Gl(R(n).onKeydownEnter, ["enter"]),
					R(n).onKeydownTypeAhead
				]
			}, {
				default: z(() => [H(e.$slots, "default")]),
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
}), Gp = /* @__PURE__ */ V({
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
		let n = e, r = kd(n, "modelValue", t, {
			defaultValue: "",
			passive: n.modelValue === void 0
		}), i = Vp(), { primitiveElement: a, currentElement: o } = Pf(), s = Q(() => n.disabled || i.disabled.value || !1), c = /* @__PURE__ */ L();
		xr(() => c.value = i.highlightedElement.value?.id), Bi(() => {
			i.focusable.value = !1, setTimeout(() => {
				n.autoFocus && o.value?.focus();
			}, 1);
		}), Wi(() => {
			i.focusable.value = !0;
		});
		let { isComposing: l, handleCompositionStart: u, handleCompositionEnd: d } = Wd((e) => {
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
		return (e, t) => (W(), K(R(Nf), {
			ref_key: "primitiveElement",
			ref: a,
			as: e.as,
			"as-child": e.asChild,
			value: R(r),
			disabled: s.value ? "" : void 0,
			"data-disabled": s.value ? "" : void 0,
			"aria-disabled": s.value ?? void 0,
			"aria-activedescendant": c.value,
			type: "text",
			onKeydown: [Gl(m, [
				"down",
				"up",
				"home",
				"end"
			]), Gl(h, ["enter"])],
			onInput: p,
			onCompositionstart: f,
			onCompositionend: R(d)
		}, {
			default: z(() => [H(e.$slots, "default", { modelValue: R(r) })]),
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
}), [Kp, qp] = /*#__PURE__*/ Gu("ListboxGroup"), Jp = /* @__PURE__ */ V({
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
		let t = e, n = xf(void 0, "reka-listbox-group");
		return qp({ id: n }), (e, r) => (W(), K(R(Nf), Z({ role: "group" }, t, { "aria-labelledby": R(n) }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), Yp = "listbox.select", [Xp, Zp] = /*#__PURE__*/ Gu("ListboxItem"), Qp = /* @__PURE__ */ V({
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
		let n = e, r = t, i = xf(void 0, "reka-listbox-item"), { CollectionItem: a } = kp(), { forwardRef: o, currentElement: s } = Qd(), c = Vp(), l = Q(() => s.value != null && s.value === c.highlightedElement.value), u = Q(() => Np(c.modelValue.value, n.value, c.by)), d = Q(() => c.disabled.value || n.disabled);
		async function f(e) {
			r("select", e), !e?.defaultPrevented && !d.value && e && (c.onValueChange(n.value), c.changeHighlight(s.value));
		}
		function p(e) {
			qu(Yp, f, {
				originalEvent: e,
				value: n.value
			});
		}
		return Zp({ isSelected: u }), (e, t) => (W(), K(R(a), { value: e.value }, {
			default: z(() => [Us([
				l.value,
				u.value,
				d.value,
				R(c).focusable.value
			], () => J(R(Nf), Z({ id: R(i) }, e.$attrs, {
				ref: R(o),
				role: "option",
				tabindex: R(c).focusable.value ? l.value ? "0" : "-1" : -1,
				"aria-selected": u.value,
				as: e.as,
				"as-child": e.asChild,
				disabled: d.value ? "" : void 0,
				"data-disabled": d.value ? "" : void 0,
				"data-highlighted": l.value ? "" : void 0,
				"data-state": u.value ? "checked" : "unchecked",
				onClick: p,
				onKeydown: Gl(Ul(p, ["prevent"]), ["space"]),
				onPointermove: t[0] ||= () => {
					R(c).highlightedElement.value !== R(s) && R(c).highlightOnHover.value && R(c).changeHighlight(R(s), !1, !1);
				}
			}), {
				default: z(() => [H(e.$slots, "default")]),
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
}), $p = /* @__PURE__ */ V({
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
		Qd();
		let n = Xp();
		return (e, r) => R(n).isSelected.value ? (W(), K(R(Nf), Z({
			key: 0,
			"aria-hidden": "true"
		}, t), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16)) : X("v-if", !0);
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/@tanstack/virtual-core/dist/esm/utils.js
function em(e, t, n) {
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
function tm(e, t) {
	if (e === void 0) throw Error(`Unexpected undefined${t ? `: ${t}` : ""}`);
	return e;
}
var nm = (e, t) => Math.abs(e - t) < 1.01, rm = (e, t, n) => {
	let r;
	return function(...i) {
		e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, i), n);
	};
}, im = (e) => {
	let { offsetWidth: t, offsetHeight: n } = e;
	return {
		width: t,
		height: n
	};
}, am = (e) => e, om = (e) => {
	let t = Math.max(e.startIndex - e.overscan, 0), n = Math.min(e.endIndex + e.overscan, e.count - 1), r = [];
	for (let e = t; e <= n; e++) r.push(e);
	return r;
}, sm = (e, t) => {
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
	if (i(im(n)), !r.ResizeObserver) return () => {};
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
			i(im(n));
		};
		e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(r) : r();
	});
	return a.observe(n, { box: "border-box" }), () => {
		a.unobserve(n);
	};
}, cm = { passive: !0 }, lm = typeof window > "u" || "onscrollend" in window, um = (e, t) => {
	let n = e.scrollElement;
	if (!n) return;
	let r = e.targetWindow;
	if (!r) return;
	let i = 0, a = e.options.useScrollendEvent && lm ? () => void 0 : rm(r, () => {
		t(i, !1);
	}, e.options.isScrollingResetDelay), o = (r) => () => {
		let { horizontal: o, isRtl: s } = e.options;
		i = o ? n.scrollLeft * (s && -1 || 1) : n.scrollTop, a(), t(i, r);
	}, s = o(!0), c = o(!1);
	n.addEventListener("scroll", s, cm);
	let l = e.options.useScrollendEvent && lm;
	return l && n.addEventListener("scrollend", c, cm), () => {
		n.removeEventListener("scroll", s), l && n.removeEventListener("scrollend", c);
	};
}, dm = (e, t, n) => {
	if (t?.borderBoxSize) {
		let e = t.borderBoxSize[0];
		if (e) return Math.round(e[n.options.horizontal ? "inlineSize" : "blockSize"]);
	}
	return e[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
}, fm = (e, { adjustments: t = 0, behavior: n }, r) => {
	var i, a;
	let o = e + t;
	(a = (i = r.scrollElement)?.scrollTo) == null || a.call(i, {
		[r.options.horizontal ? "left" : "top"]: o,
		behavior: n
	});
}, pm = class {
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
				getItemKey: am,
				rangeExtractor: om,
				onChange: () => {},
				measureElement: dm,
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
		}, this.maybeNotify = em(() => (this.calculateRange(), [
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
		}, this.getMeasurementOptions = em(() => [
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
		}), { key: !1 }), this.getMeasurements = em(() => [this.getMeasurementOptions(), this.itemSizeCache], ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: r, enabled: i, lanes: a }, o) => {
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
		}), this.calculateRange = em(() => [
			this.getMeasurements(),
			this.getSize(),
			this.getScrollOffset(),
			this.options.lanes
		], (e, t, n, r) => this.range = e.length > 0 && t > 0 ? hm({
			measurements: e,
			outerSize: t,
			scrollOffset: n,
			lanes: r
		}) : null, {
			key: !1,
			debug: () => this.options.debug
		}), this.getVirtualIndexes = em(() => {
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
		}, this.getVirtualItems = em(() => [this.getVirtualIndexes(), this.getMeasurements()], (e, t) => {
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
			if (t.length !== 0) return tm(t[mm(0, t.length - 1, (e) => tm(t[e]).start, e)]);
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
		if (!n && nm(t, this.getScrollOffset())) {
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
}, mm = (e, t, n, r) => {
	for (; e <= t;) {
		let i = (e + t) / 2 | 0, a = n(i);
		if (a < r) e = i + 1;
		else if (a > r) t = i - 1;
		else return i;
	}
	return e > 0 ? e - 1 : 0;
};
function hm({ measurements: e, outerSize: t, scrollOffset: n, lanes: r }) {
	let i = e.length - 1, a = (t) => e[t].start;
	if (e.length <= r) return {
		startIndex: 0,
		endIndex: i
	};
	let o = mm(0, i, a, n), s = o;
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
function gm(e) {
	let t = new pm(R(e)), n = /* @__PURE__ */ on(t), r = t._didMount();
	return B(() => R(e).getScrollElement(), (e) => {
		e && t._willUpdate();
	}, { immediate: !0 }), B(() => R(e), (e) => {
		t.setOptions({
			...e,
			onChange: (t, r) => {
				var i;
				ln(n), (i = e.onChange) == null || i.call(e, t, r);
			}
		}), t._willUpdate(), ln(n);
	}, { immediate: !0 }), ke(r), n;
}
function _m(e) {
	return gm(Q(() => ({
		observeElementRect: sm,
		observeElementOffset: um,
		scrollToFn: fm,
		...R(e)
	})));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Popper/PopperRoot.js
var [vm, ym] = /*#__PURE__*/ Gu("PopperRoot"), bm = /* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "PopperRoot",
	setup(e) {
		let t = /* @__PURE__ */ L();
		return ym({
			anchor: t,
			onAnchorChange: (e) => t.value = e
		}), (e, t) => H(e.$slots, "default");
	}
}), xm = /* @__PURE__ */ V({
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
		let t = e, { forwardRef: n, currentElement: r } = Qd(), i = vm();
		return br(() => {
			i.onAnchorChange(t.reference ?? r.value);
		}), (e, t) => (W(), K(R(Nf), {
			ref: R(n),
			as: e.as,
			"as-child": e.asChild
		}, {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
}), Sm = {
	key: 0,
	d: "M0 0L6 6L12 0"
}, Cm = {
	key: 1,
	d: "M0 0L4.58579 4.58579C5.36683 5.36683 6.63316 5.36684 7.41421 4.58579L12 0"
}, wm = /* @__PURE__ */ V({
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
		return Qd(), (e, n) => (W(), K(R(Nf), Z(t, {
			width: e.width,
			height: e.height,
			viewBox: e.asChild ? void 0 : "0 0 12 6",
			preserveAspectRatio: e.asChild ? void 0 : "none"
		}), {
			default: z(() => [H(e.$slots, "default", {}, () => [e.rounded ? (W(), G("path", Cm)) : (W(), G("path", Sm))])]),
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
function Tm(e) {
	return e !== null;
}
function Em(e) {
	return {
		name: "transformOrigin",
		options: e,
		fn(t) {
			let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = Dm(n), u = {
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
function Dm(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
//#endregion
//#region ../../crm/frontend/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var Om = [
	"top",
	"right",
	"bottom",
	"left"
], km = Math.min, Am = Math.max, jm = Math.round, Mm = Math.floor, Nm = (e) => ({
	x: e,
	y: e
}), Pm = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Fm(e, t, n) {
	return Am(e, km(t, n));
}
function Im(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Lm(e) {
	return e.split("-")[0];
}
function Rm(e) {
	return e.split("-")[1];
}
function zm(e) {
	return e === "x" ? "y" : "x";
}
function Bm(e) {
	return e === "y" ? "height" : "width";
}
function Vm(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Hm(e) {
	return zm(Vm(e));
}
function Um(e, t, n) {
	n === void 0 && (n = !1);
	let r = Rm(e), i = Hm(e), a = Bm(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Qm(o)), [o, Qm(o)];
}
function Wm(e) {
	let t = Qm(e);
	return [
		Gm(e),
		t,
		Gm(t)
	];
}
function Gm(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var Km = ["left", "right"], qm = ["right", "left"], Jm = ["top", "bottom"], Ym = ["bottom", "top"];
function Xm(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? qm : Km : t ? Km : qm;
		case "left":
		case "right": return t ? Jm : Ym;
		default: return [];
	}
}
function Zm(e, t, n, r) {
	let i = Rm(e), a = Xm(Lm(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Gm)))), a;
}
function Qm(e) {
	let t = Lm(e);
	return Pm[t] + e.slice(t.length);
}
function $m(e) {
	return {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...e
	};
}
function eh(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : $m(e);
}
function th(e) {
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
function nh(e, t, n) {
	let { reference: r, floating: i } = e, a = Vm(t), o = Hm(t), s = Bm(o), c = Lm(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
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
	switch (Rm(t)) {
		case "start":
			p[o] -= f * (n && l ? -1 : 1);
			break;
		case "end": p[o] += f * (n && l ? -1 : 1);
	}
	return p;
}
async function rh(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = Im(t, e), p = eh(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = th(await i.getClippingRect({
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
	}, y = th(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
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
var ih = 50, ah = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: rh
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = nh(l, r, c), f = r, p = 0, m = {};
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
		}, x && p < ih && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = nh(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, oh = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = Im(e, t) || {};
		if (l == null) return {};
		let d = eh(u), f = {
			x: n,
			y: r
		}, p = Hm(i), m = Bm(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		(!C || !await (o.isElement == null ? void 0 : o.isElement(S))) && (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = km(d[_], T), D = km(d[v], T), O = E, k = C - h[m] - D, A = C / 2 - h[m] / 2 + w, j = Fm(O, A, k), M = !c.arrow && Rm(i) != null && A !== j && a.reference[m] / 2 - (A < O ? E : D) - h[m] / 2 < 0, ee = M ? A < O ? A - O : A - k : 0;
		return {
			[p]: f[p] + ee,
			data: {
				[p]: j,
				centerOffset: A - j - ee,
				...M && { alignmentOffset: ee }
			},
			reset: M
		};
	}
}), sh = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = Im(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Lm(r), _ = Vm(o), v = Lm(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Qm(o)] : Wm(o)), x = p !== "none";
			!d && x && b.push(...Zm(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Um(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === Vm(t) || T.every((e) => Vm(e.placement) !== _ || e.overflows[0] > 0))) return {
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
								let t = Vm(e.placement);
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
function ch(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function lh(e) {
	return Om.some((t) => e[t] >= 0);
}
var uh = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = Im(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = ch(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: lh(e)
					} };
				}
				case "escaped": {
					let e = ch(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: lh(e)
					} };
				}
				default: return {};
			}
		}
	};
}, dh = /*#__PURE__*/ new Set(["left", "top"]);
async function fh(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Lm(n), s = Rm(n), c = Vm(n) === "y", l = dh.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = Im(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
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
var ph = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await fh(t, e);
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
}, mh = function(e) {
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
			} }, ...l } = Im(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = Vm(Lm(i)), p = zm(f), m = u[p], h = u[f];
			if (o) {
				let e = p === "y" ? "top" : "left", t = p === "y" ? "bottom" : "right", n = m + d[e], r = m - d[t];
				m = Fm(n, m, r);
			}
			if (s) {
				let e = f === "y" ? "top" : "left", t = f === "y" ? "bottom" : "right", n = h + d[e], r = h - d[t];
				h = Fm(n, h, r);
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
}, hh = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = Im(e, t), u = {
				x: n,
				y: r
			}, d = Vm(i), f = zm(d), p = u[f], m = u[d], h = Im(s, t), g = typeof h == "number" ? {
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
				let e = f === "y" ? "width" : "height", t = dh.has(Lm(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, gh = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			var n, r;
			let { placement: i, rects: a, platform: o, elements: s } = t, { apply: c = () => {}, ...l } = Im(e, t), u = await o.detectOverflow(t, l), d = Lm(i), f = Rm(i), p = Vm(i) === "y", { width: m, height: h } = a.floating, g, _;
			d === "top" || d === "bottom" ? (g = d, _ = f === (await (o.isRTL == null ? void 0 : o.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (_ = d, g = f === "end" ? "top" : "bottom");
			let v = h - u.top - u.bottom, y = m - u.left - u.right, b = km(h - u[g], v), x = km(m - u[_], y), S = !t.middlewareData.shift, C = b, w = x;
			if ((n = t.middlewareData.shift) != null && n.enabled.x && (w = y), (r = t.middlewareData.shift) != null && r.enabled.y && (C = v), S && !f) {
				let e = Am(u.left, 0), t = Am(u.right, 0), n = Am(u.top, 0), r = Am(u.bottom, 0);
				p ? w = m - 2 * (e !== 0 || t !== 0 ? e + t : Am(u.left, u.right)) : C = h - 2 * (n !== 0 || r !== 0 ? n + r : Am(u.top, u.bottom));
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
function _h() {
	return typeof window < "u";
}
function vh(e) {
	return xh(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function yh(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function bh(e) {
	return ((xh(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function xh(e) {
	return _h() ? e instanceof Node || e instanceof yh(e).Node : !1;
}
function Sh(e) {
	return _h() ? e instanceof Element || e instanceof yh(e).Element : !1;
}
function Ch(e) {
	return _h() ? e instanceof HTMLElement || e instanceof yh(e).HTMLElement : !1;
}
function wh(e) {
	return !_h() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof yh(e).ShadowRoot;
}
function Th(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Ih(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function Eh(e) {
	return /^(table|td|th)$/.test(vh(e));
}
function Dh(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var Oh = /transform|translate|scale|rotate|perspective|filter/, kh = /paint|layout|strict|content/, Ah = (e) => !!e && e !== "none", jh;
function Mh(e) {
	let t = Sh(e) ? Ih(e) : e;
	return Ah(t.transform) || Ah(t.translate) || Ah(t.scale) || Ah(t.rotate) || Ah(t.perspective) || !Ph() && (Ah(t.backdropFilter) || Ah(t.filter)) || Oh.test(t.willChange || "") || kh.test(t.contain || "");
}
function Nh(e) {
	let t = Rh(e);
	for (; Ch(t) && !Fh(t);) {
		if (Mh(t)) return t;
		if (Dh(t)) return null;
		t = Rh(t);
	}
	return null;
}
function Ph() {
	return jh ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), jh;
}
function Fh(e) {
	return /^(html|body|#document)$/.test(vh(e));
}
function Ih(e) {
	return yh(e).getComputedStyle(e);
}
function Lh(e) {
	return Sh(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Rh(e) {
	if (vh(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || wh(e) && e.host || bh(e);
	return wh(t) ? t.host : t;
}
function zh(e) {
	let t = Rh(e);
	return Fh(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : Ch(t) && Th(t) ? t : zh(t);
}
function Bh(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = zh(e), i = r === e.ownerDocument?.body, a = yh(r);
	if (i) {
		let e = Vh(a);
		return t.concat(a, a.visualViewport || [], Th(r) ? r : [], e && n ? Bh(e) : []);
	}
	return t.concat(r, Bh(r, [], n));
}
function Vh(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
//#endregion
//#region ../../crm/frontend/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function Hh(e) {
	let t = Ih(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = Ch(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = jm(n) !== a || jm(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Uh(e) {
	return Sh(e) ? e : e.contextElement;
}
function Wh(e) {
	let t = Uh(e);
	if (!Ch(t)) return Nm(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = Hh(t), o = (a ? jm(n.width) : n.width) / r, s = (a ? jm(n.height) : n.height) / i;
	return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
		x: o,
		y: s
	};
}
var Gh = /*#__PURE__*/ Nm(0);
function Kh(e) {
	let t = yh(e);
	return !Ph() || !t.visualViewport ? Gh : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function qh(e, t, n) {
	return t === void 0 && (t = !1), !n || t && n !== yh(e) ? !1 : t;
}
function Jh(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Uh(e), o = Nm(1);
	t && (r ? Sh(r) && (o = Wh(r)) : o = Wh(e));
	let s = qh(a, n, r) ? Kh(a) : Nm(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a) {
		let e = yh(a), t = r && Sh(r) ? yh(r) : r, n = e, i = Vh(n);
		for (; i && r && t !== n;) {
			let e = Wh(i), t = i.getBoundingClientRect(), r = Ih(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = yh(i), i = Vh(n);
		}
	}
	return th({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Yh(e, t) {
	let n = Lh(e).scrollLeft;
	return t ? t.left + n : Jh(bh(e)).left + n;
}
function Xh(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Yh(e, n),
		y: n.top + t.scrollTop
	};
}
function Zh(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = bh(r), s = t ? Dh(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = Nm(1), u = Nm(0), d = Ch(r);
	if ((d || !d && !a) && ((vh(r) !== "body" || Th(o)) && (c = Lh(r)), d)) {
		let e = Jh(r);
		l = Wh(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Xh(o, c) : Nm(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Qh(e) {
	return Array.from(e.getClientRects());
}
function $h(e) {
	let t = bh(e), n = Lh(e), r = e.ownerDocument.body, i = Am(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), a = Am(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight), o = -n.scrollLeft + Yh(e), s = -n.scrollTop;
	return Ih(r).direction === "rtl" && (o += Am(t.clientWidth, r.clientWidth) - i), {
		width: i,
		height: a,
		x: o,
		y: s
	};
}
var eg = 25;
function tg(e, t) {
	let n = yh(e), r = bh(e), i = n.visualViewport, a = r.clientWidth, o = r.clientHeight, s = 0, c = 0;
	if (i) {
		a = i.width, o = i.height;
		let e = Ph();
		(!e || e && t === "fixed") && (s = i.offsetLeft, c = i.offsetTop);
	}
	let l = Yh(r);
	if (l <= 0) {
		let e = r.ownerDocument, t = e.body, n = getComputedStyle(t), i = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, o = Math.abs(r.clientWidth - t.clientWidth - i);
		o <= eg && (a -= o);
	} else l <= eg && (a += l);
	return {
		width: a,
		height: o,
		x: s,
		y: c
	};
}
function ng(e, t) {
	let n = Jh(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Ch(e) ? Wh(e) : Nm(1);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function rg(e, t, n) {
	let r;
	if (t === "viewport") r = tg(e, n);
	else if (t === "document") r = $h(bh(e));
	else if (Sh(t)) r = ng(t, n);
	else {
		let n = Kh(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return th(r);
}
function ig(e, t) {
	let n = Rh(e);
	return n === t || !Sh(n) || Fh(n) ? !1 : Ih(n).position === "fixed" || ig(n, t);
}
function ag(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Bh(e, [], !1).filter((e) => Sh(e) && vh(e) !== "body"), i = null, a = Ih(e).position === "fixed", o = a ? Rh(e) : e;
	for (; Sh(o) && !Fh(o);) {
		let t = Ih(o), n = Mh(o);
		!n && t.position === "fixed" && (i = null), (a ? !n && !i : !n && t.position === "static" && i && (i.position === "absolute" || i.position === "fixed") || Th(o) && !n && ig(e, o)) ? r = r.filter((e) => e !== o) : i = t, o = Rh(o);
	}
	return t.set(e, r), r;
}
function og(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? Dh(t) ? [] : ag(t, this._c) : [].concat(n), r], o = rg(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = rg(t, a[e], i);
		s = Am(n.top, s), c = km(n.right, c), l = km(n.bottom, l), u = Am(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function sg(e) {
	let { width: t, height: n } = Hh(e);
	return {
		width: t,
		height: n
	};
}
function cg(e, t, n) {
	let r = Ch(t), i = bh(t), a = n === "fixed", o = Jh(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = Nm(0);
	function l() {
		c.x = Yh(i);
	}
	if (r || !r && !a) if ((vh(t) !== "body" || Th(i)) && (s = Lh(t)), r) {
		let e = Jh(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	} else i && l();
	a && !r && i && l();
	let u = i && !r && !a ? Xh(i, s) : Nm(0);
	return {
		x: o.left + s.scrollLeft - c.x - u.x,
		y: o.top + s.scrollTop - c.y - u.y,
		width: o.width,
		height: o.height
	};
}
function lg(e) {
	return Ih(e).position === "static";
}
function ug(e, t) {
	if (!Ch(e) || Ih(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return bh(e) === n && (n = n.ownerDocument.body), n;
}
function dg(e, t) {
	let n = yh(e);
	if (Dh(e)) return n;
	if (!Ch(e)) {
		let t = Rh(e);
		for (; t && !Fh(t);) {
			if (Sh(t) && !lg(t)) return t;
			t = Rh(t);
		}
		return n;
	}
	let r = ug(e, t);
	for (; r && Eh(r) && lg(r);) r = ug(r, t);
	return r && Fh(r) && lg(r) && !Mh(r) ? n : r || Nh(e) || n;
}
var fg = async function(e) {
	let t = this.getOffsetParent || dg, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: cg(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function pg(e) {
	return Ih(e).direction === "rtl";
}
var mg = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Zh,
	getDocumentElement: bh,
	getClippingRect: og,
	getOffsetParent: dg,
	getElementRects: fg,
	getClientRects: Qh,
	getDimensions: sg,
	getScale: Wh,
	isElement: Sh,
	isRTL: pg
};
function hg(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function gg(e, t) {
	let n = null, r, i = bh(e);
	function a() {
		var e;
		clearTimeout(r), (e = n) == null || e.disconnect(), n = null;
	}
	function o(s, c) {
		s === void 0 && (s = !1), c === void 0 && (c = 1), a();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (s || t(), !f || !p) return;
		let m = Mm(d), h = Mm(i.clientWidth - (u + f)), g = Mm(i.clientHeight - (d + p)), _ = Mm(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: Am(0, km(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (n !== c) {
				if (!y) return o();
				n ? o(!1, n) : r = setTimeout(() => {
					o(!1, 1e-7);
				}, 1e3);
			}
			n === 1 && !hg(l, e.getBoundingClientRect()) && o(), y = !1;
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
function _g(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = Uh(e), u = i || a ? [...l ? Bh(l) : [], ...t ? Bh(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n, { passive: !0 }), a && e.addEventListener("resize", n);
	});
	let d = l && s ? gg(l, n) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Jh(e) : null;
	c && g();
	function g() {
		let t = Jh(e);
		h && !hg(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var vg = ph, yg = mh, bg = sh, xg = gh, Sg = uh, Cg = oh, wg = hh, Tg = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = {
		platform: mg,
		...n
	}, a = {
		...i.platform,
		_c: r
	};
	return ah(e, t, {
		...i,
		platform: a
	});
};
//#endregion
//#region ../../crm/frontend/node_modules/@floating-ui/vue/dist/floating-ui.vue.mjs
function Eg(e) {
	return typeof e == "object" && !!e && "$el" in e;
}
function Dg(e) {
	if (Eg(e)) {
		let t = e.$el;
		return xh(t) && vh(t) === "#comment" ? null : t;
	}
	return e;
}
function Og(e) {
	return typeof e == "function" ? e() : R(e);
}
function kg(e) {
	return {
		name: "arrow",
		options: e,
		fn(t) {
			let n = Dg(Og(e.element));
			return n == null ? {} : Cg({
				element: n,
				padding: e.padding
			}).fn(t);
		}
	};
}
function Ag(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function jg(e, t) {
	let n = Ag(e);
	return Math.round(t * n) / n;
}
function Mg(e, t, n) {
	n === void 0 && (n = {});
	let r = n.whileElementsMounted, i = Q(() => Og(n.open) ?? !0), a = Q(() => Og(n.middleware)), o = Q(() => Og(n.placement) ?? "bottom"), s = Q(() => Og(n.strategy) ?? "absolute"), c = Q(() => Og(n.transform) ?? !0), l = Q(() => Dg(e.value)), u = Q(() => Dg(t.value)), d = /* @__PURE__ */ L(0), f = /* @__PURE__ */ L(0), p = /* @__PURE__ */ L(s.value), m = /* @__PURE__ */ L(o.value), h = /* @__PURE__ */ on({}), g = /* @__PURE__ */ L(!1), _ = Q(() => {
		let e = {
			position: p.value,
			left: "0",
			top: "0"
		};
		if (!u.value) return e;
		let t = jg(u.value, d.value), n = jg(u.value, f.value);
		return c.value ? {
			...e,
			transform: "translate(" + t + "px, " + n + "px)",
			...Ag(u.value) >= 1.5 && { willChange: "transform" }
		} : {
			position: p.value,
			left: t + "px",
			top: n + "px"
		};
	}), v;
	function y() {
		if (l.value == null || u.value == null) return;
		let e = i.value;
		Tg(l.value, u.value, {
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
	return B([
		a,
		o,
		s,
		i
	], y, { flush: "sync" }), B([l, u], x, { flush: "sync" }), B(i, S, { flush: "sync" }), Oe() && ke(b), {
		x: /* @__PURE__ */ Jt(d),
		y: /* @__PURE__ */ Jt(f),
		strategy: /* @__PURE__ */ Jt(p),
		placement: /* @__PURE__ */ Jt(m),
		middlewareData: /* @__PURE__ */ Jt(h),
		isPositioned: /* @__PURE__ */ Jt(g),
		floatingStyles: _,
		update: y
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Popper/PopperContent.js
var Ng = ["dir"], Pg = {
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
}, [Fg, Ig] = /*#__PURE__*/ Gu("PopperContent"), Lg = /* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "PopperContent",
	props: /* @__PURE__ */ Ca({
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
	}, { ...Pg }),
	emits: ["placed"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = vm(), { forwardRef: a, currentElement: o } = Qd(), s = Gd(Q(() => n.dir)), c = /* @__PURE__ */ L(), l = /* @__PURE__ */ L(), { width: u, height: d } = Cf(l), f = Q(() => n.side + (n.align === "center" ? "" : `-${n.align}`)), p = Q(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			...n.collisionPadding
		}), m = Q(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), h = Q(() => ({
			padding: p.value,
			boundary: m.value.filter(Tm),
			altBoundary: m.value.length > 0
		})), g = Q(() => ({
			mainAxis: n.sideFlip,
			crossAxis: n.alignFlip
		})), _ = Q(() => [
			vg({
				mainAxis: n.sideOffset + d.value,
				alignmentAxis: n.alignOffset
			}),
			n.prioritizePosition && n.avoidCollisions && bg({
				...h.value,
				...g.value
			}),
			n.avoidCollisions && yg({
				mainAxis: !0,
				crossAxis: !!n.prioritizePosition,
				limiter: n.sticky === "partial" ? wg() : void 0,
				...h.value
			}),
			!n.prioritizePosition && n.avoidCollisions && bg({
				...h.value,
				...g.value
			}),
			xg({
				...h.value,
				apply: ({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
					let { width: i, height: a } = t.reference, o = e.floating.style;
					o.setProperty("--reka-popper-available-width", `${n}px`), o.setProperty("--reka-popper-available-height", `${r}px`), o.setProperty("--reka-popper-anchor-width", `${i}px`), o.setProperty("--reka-popper-anchor-height", `${a}px`);
				}
			}),
			l.value && kg({
				element: l.value,
				padding: n.arrowPadding
			}),
			Em({
				arrowWidth: u.value,
				arrowHeight: d.value,
				dir: s.value
			}),
			n.hideWhenDetached && Sg({
				strategy: "referenceHidden",
				...h.value
			})
		]), { floatingStyles: v, placement: y, isPositioned: b, middlewareData: x, update: S } = Mg(Q(() => n.reference ?? i.anchor.value), c, {
			strategy: n.positionStrategy,
			placement: f,
			whileElementsMounted: (...e) => _g(...e, {
				layoutShift: !n.disableUpdateOnLayoutShift,
				animationFrame: n.updatePositionStrategy === "always"
			}),
			middleware: _
		}), C = Q(() => Dm(y.value)[0]), w = Q(() => Dm(y.value)[1]);
		br(() => {
			b.value && r("placed");
		});
		let T = Q(() => {
			let e = x.value.arrow?.centerOffset !== 0;
			return n.hideShiftedArrow && e;
		}), E = /* @__PURE__ */ L("");
		return yr(() => {
			o.value && (E.value = window.getComputedStyle(o.value).zIndex);
		}), Ig({
			placedSide: C,
			onArrowChange: (e) => l.value = e,
			arrowX: Q(() => x.value.arrow?.x ?? 0),
			arrowY: Q(() => x.value.arrow?.y ?? 0),
			shouldHideArrow: T
		}), (e, t) => (W(), G("div", {
			ref_key: "floatingRef",
			ref: c,
			"data-reka-popper-content-wrapper": "",
			dir: R(s),
			style: ue({
				...R(v),
				transform: R(b) ? R(v).transform : "translate(0, -200%)",
				minWidth: "max-content",
				zIndex: E.value,
				"--reka-popper-transform-origin": [R(x).transformOrigin?.x, R(x).transformOrigin?.y].join(" "),
				...R(x).hide?.referenceHidden && {
					visibility: "hidden",
					pointerEvents: "none"
				}
			})
		}, [n.memoDependencies ? Us([
			n.asChild,
			n.as,
			C.value,
			w.value,
			R(b),
			...Object.values(e.$attrs),
			...n.memoDependencies
		], () => (W(), K(R(Nf), Z({
			key: 0,
			ref: R(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": C.value,
			"data-align": w.value,
			style: { animation: R(b) ? void 0 : "none" }
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"style"
		])), t, 0) : (W(), K(R(Nf), Z({
			key: 1,
			ref: R(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": C.value,
			"data-align": w.value,
			dir: R(s),
			style: { animation: R(b) ? void 0 : "none" }
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"dir",
			"style"
		]))], 12, Ng));
	}
}), Rg = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, zg = /* @__PURE__ */ V({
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
		let { forwardRef: t } = Qd(), n = Fg(), r = Q(() => Rg[n.placedSide.value]);
		return (e, i) => (W(), G("span", {
			ref: (e) => {
				R(n).onArrowChange(e ?? void 0);
			},
			style: ue({
				position: "absolute",
				left: R(n).arrowX?.value ? `${R(n).arrowX?.value}px` : void 0,
				top: R(n).arrowY?.value ? `${R(n).arrowY?.value}px` : void 0,
				[r.value]: 0,
				transformOrigin: {
					top: "",
					right: "0 0",
					bottom: "center 0",
					left: "100% 0"
				}[R(n).placedSide.value],
				transform: {
					top: "translateY(100%)",
					right: "translateY(50%) rotate(90deg) translateX(-50%)",
					bottom: "rotate(180deg)",
					left: "translateY(50%) rotate(-90deg) translateX(50%)"
				}[R(n).placedSide.value],
				visibility: R(n).shouldHideArrow.value ? "hidden" : void 0
			})
		}, [J(wm, Z(e.$attrs, {
			ref: R(t),
			style: { display: "block" },
			as: e.as,
			"as-child": e.asChild,
			rounded: e.rounded,
			width: e.width,
			height: e.height
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as",
			"as-child",
			"rounded",
			"width",
			"height"
		])], 4));
	}
}), [Bg, Vg] = /*#__PURE__*/ Gu("ComboboxRoot"), Hg = /* @__PURE__ */ V({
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
		let r = e, i = n, { primitiveElement: a, currentElement: o } = Pf(), { multiple: s, disabled: c, ignoreFilter: l, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: f, dir: p, resetModelValueOnClear: m, highlightOnHover: h } = /* @__PURE__ */ hn(r), g = Gd(p), _ = kd(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (s.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		}), v = kd(r, "open", i, {
			defaultValue: r.defaultOpen,
			passive: r.open === void 0
		});
		async function y(e) {
			v.value = e, k.value = "", e ? (await Jn(), a.value?.highlightSelected(), x.value = !0, C.value?.focus()) : (x.value = !1, setTimeout(() => {
				!e && r.resetSearchTermOnBlur && b.trigger();
			}, 1));
		}
		let b = Xu(), x = /* @__PURE__ */ L(!1), S = /* @__PURE__ */ L(!1), C = /* @__PURE__ */ L(), w = /* @__PURE__ */ L(), T = Q(() => a.value?.highlightedElement ?? void 0), E = /* @__PURE__ */ L(/* @__PURE__ */ new Map()), D = /* @__PURE__ */ L(/* @__PURE__ */ new Map()), { contains: O } = qd({ sensitivity: "base" }), k = /* @__PURE__ */ L(""), A = Q((e) => {
			if (!k.value || r.ignoreFilter || S.value) return {
				count: E.value.size,
				items: e?.items ?? /* @__PURE__ */ new Map(),
				groups: e?.groups ?? new Set(D.value.keys())
			};
			let t = 0, n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
			for (let [e, r] of E.value) {
				let i = O(r, k.value);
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
		}), j = Ss();
		return Bi(() => {
			j?.exposed && (j.exposed.highlightItem = a.value?.highlightItem, j.exposed.highlightFirstItem = a.value?.highlightFirstItem, j.exposed.highlightSelected = a.value?.highlightSelected);
		}), t({
			filtered: A,
			highlightedElement: T,
			highlightItem: a.value?.highlightItem,
			highlightFirstItem: a.value?.highlightFirstItem,
			highlightSelected: a.value?.highlightSelected
		}), Vg({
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
			filterSearch: k,
			filterState: A,
			ignoreFilter: l,
			openOnFocus: d,
			openOnClick: f,
			resetModelValueOnClear: m
		}), (e, t) => (W(), K(R(bm), null, {
			default: z(() => [J(R(Up), Z({
				ref_key: "primitiveElement",
				ref: a
			}, e.$attrs, {
				modelValue: R(_),
				"onUpdate:modelValue": t[0] ||= (e) => /* @__PURE__ */ an(_) ? _.value = e : null,
				style: { pointerEvents: R(v) ? "auto" : void 0 },
				as: e.as,
				"as-child": e.asChild,
				dir: R(g),
				multiple: R(s),
				name: e.name,
				required: e.required,
				disabled: R(c),
				"highlight-on-hover": R(h),
				by: r.by,
				onHighlight: t[1] ||= (e) => i("highlight", e)
			}), {
				default: z(() => [H(e.$slots, "default", {
					open: R(v),
					modelValue: R(_)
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
}), Ug = /* @__PURE__ */ V({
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
		let { forwardRef: t } = Qd();
		return (e, n) => (W(), K(R(xm), {
			"as-child": "",
			reference: e.reference
		}, {
			default: z(() => [J(R(Nf), Z({
				ref: R(t),
				"as-child": e.asChild,
				as: e.as
			}, e.$attrs), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16, ["as-child", "as"])]),
			_: 3
		}, 8, ["reference"]));
	}
}), [Wg, Gg] = /*#__PURE__*/ Gu("ComboboxContent"), Kg = /* @__PURE__ */ V({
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
		let n = e, r = t, { position: i } = /* @__PURE__ */ hn(n), a = Bg(), o = Q(() => a.ignoreFilter.value ? a.allItems.value.size === 0 : a.filterState.value.count === 0), { forwardRef: s, currentElement: c } = Qd();
		Vd(n.bodyLock), Yd(), yf(a.parentElement);
		let l = $d(Q(() => n.position === "popper" ? n : {}).value), u = {
			boxSizing: "border-box",
			"--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
			"--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
			"--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
		};
		Gg({ position: i });
		let d = /* @__PURE__ */ L(!1);
		Bi(() => {
			a.inputElement.value && (d.value = c.value.contains(a.inputElement.value), d.value && a.inputElement.value.focus());
		}), Wi(() => {
			let e = Ku();
			d.value && (!e || e === document.body) && a.triggerElement.value?.focus();
		});
		function f(e) {
			if (a.parentElement.value?.contains(e)) return !0;
			let t = (e instanceof Element ? e.closest("label") : null)?.control;
			return !!t && !!a.parentElement.value?.contains(t);
		}
		return (e, t) => (W(), K(R(Wp), { "as-child": "" }, {
			default: z(() => [J(R(ap), {
				"as-child": "",
				onMountAutoFocus: t[5] ||= Ul(() => {}, ["prevent"]),
				onUnmountAutoFocus: t[6] ||= Ul(() => {}, ["prevent"])
			}, {
				default: z(() => [J(R(Gf), {
					"as-child": "",
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onDismiss: t[0] ||= (e) => R(a).onOpenChange(!1),
					onFocusOutside: t[1] ||= (e) => {
						f(e.target) && e.preventDefault(), r("focusOutside", e);
					},
					onInteractOutside: t[2] ||= (e) => r("interactOutside", e),
					onEscapeKeyDown: t[3] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: t[4] ||= (e) => {
						f(e.target) && e.preventDefault(), r("pointerDownOutside", e);
					}
				}, {
					default: z(() => [(W(), K($i(R(i) === "popper" ? R(Lg) : R(Nf)), Z({
						...e.$attrs,
						...R(l)
					}, {
						id: R(a).contentId,
						ref: R(s),
						"memo-dependencies": R(i) === "popper" ? [R(a).filterSearch.value, R(a).filterState.value] : void 0,
						"data-state": R(a).open.value ? "open" : "closed",
						"data-empty": o.value ? "" : void 0,
						style: {
							display: n.hideWhenEmpty && o.value ? "none" : "flex",
							flexDirection: "column",
							outline: "none",
							...R(i) === "popper" ? u : {}
						}
					}), {
						default: z(() => [H(e.$slots, "default")]),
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
}), qg = /* @__PURE__ */ V({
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
		let n = ef(e, t), { forwardRef: r } = Qd(), i = Bg();
		return i.contentId ||= xf(void 0, "reka-combobox-content"), (e, t) => (W(), K(R(Af), { present: e.forceMount || R(i).open.value }, {
			default: z(() => [J(Kg, Z({
				...R(n),
				...e.$attrs
			}, { ref: R(r) }), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"]));
	}
}), [Jg, Yg] = /*#__PURE__*/ Gu("ComboboxGroup"), Xg = /* @__PURE__ */ V({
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
		let t = e, n = xf(void 0, "reka-combobox-group"), r = Bg(), i = Q(() => r.ignoreFilter.value ? !0 : !r.filterSearch.value || r.filterState.value.groups.has(n)), a = Yg({
			id: n,
			labelId: ""
		});
		return Bi(() => {
			r.allGroups.value.has(n) || r.allGroups.value.set(n, /* @__PURE__ */ new Set());
		}), Wi(() => {
			r.allGroups.value.delete(n);
		}), (e, r) => (W(), K(R(Jp), Z({
			id: R(n),
			"aria-labelledby": R(a).labelId
		}, t, { hidden: !i.value || void 0 }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, [
			"id",
			"aria-labelledby",
			"hidden"
		]));
	}
}), Zg = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Bg(), a = Vp(), { primitiveElement: o, currentElement: s } = Pf(), c = kd(n, "modelValue", r, { passive: n.modelValue === void 0 });
		Bi(() => {
			s.value && i.onInputElementChange(s.value);
		});
		let { isComposing: l, handleCompositionStart: u, handleCompositionEnd: d } = Wd((e) => {
			let t = e.target;
			t && p(t.value);
		});
		function f(e) {
			l.value || (e.preventDefault(), i.open.value || i.onOpenChange(!0));
		}
		function p(e) {
			i.open.value ? i.filterSearch.value = e : (i.onOpenChange(!0), Jn(() => {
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
			n.displayValue ? c.value = n.displayValue(e) : !i.multiple.value && e && !Array.isArray(e) ? typeof e == "object" ? c.value = "" : c.value = e.toString() : c.value = "", Jn(() => {
				c.value = c.value;
			});
		}
		return i.onResetSearchTerm(() => {
			v();
		}), B(i.modelValue, async () => {
			!i.isUserInputted.value && i.resetSearchTermOnSelect.value && v();
		}, {
			immediate: !0,
			deep: !0
		}), B(i.filterState, (e, t) => {
			!i.isVirtual.value && t.count === 0 && a.highlightFirstItem();
		}), (e, t) => (W(), K(R(Gp), {
			ref_key: "primitiveElement",
			ref: o,
			modelValue: R(c),
			"onUpdate:modelValue": t[0] ||= (e) => /* @__PURE__ */ an(c) ? c.value = e : null,
			as: e.as,
			"as-child": e.asChild,
			"auto-focus": e.autoFocus,
			disabled: e.disabled,
			"aria-expanded": R(i).open.value,
			"aria-controls": R(i).contentId,
			"aria-autocomplete": "list",
			role: "combobox",
			autocomplete: "off",
			onClick: _,
			onInput: m,
			onKeydown: Gl(f, ["down", "up"]),
			onFocus: h,
			onBlur: g,
			onCompositionstart: R(u),
			onCompositionend: R(d)
		}, {
			default: z(() => [H(e.$slots, "default")]),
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
}), Qg = /* @__PURE__ */ V({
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
		let n = e, r = t, i = xf(void 0, "reka-combobox-item"), a = Bg(), o = Jg(null), { primitiveElement: s, currentElement: c } = Pf();
		if (n.value === "") throw Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
		let l = Q(() => {
			if (a.isVirtual.value || a.ignoreFilter.value || !a.filterSearch.value) return !0;
			{
				let e = a.filterState.value.items.get(i);
				return e === void 0 || e > 0;
			}
		});
		return Bi(() => {
			a.allItems.value.set(i, n.textValue || c.value.textContent || c.value.innerText);
			let e = o?.id;
			e && (a.allGroups.value.has(e) ? a.allGroups.value.get(e)?.add(i) : a.allGroups.value.set(e, /* @__PURE__ */ new Set([i])));
		}), Wi(() => {
			a.allItems.value.delete(i);
		}), (e, t) => l.value ? Us([
			l.value,
			R(a).filterSearch.value,
			R(a).disabled.value,
			e.disabled,
			n.value,
			n.as,
			n.asChild,
			...Object.values(e.$attrs)
		], () => (W(), K(R(Qp), Z({ key: 0 }, n, {
			id: R(i),
			ref_key: "primitiveElement",
			ref: s,
			disabled: R(a).disabled.value || e.disabled,
			onSelect: t[0] ||= (t) => {
				r("select", t), !t.defaultPrevented && (!R(a).multiple.value && !e.disabled && !R(a).disabled.value ? (t.preventDefault(), R(a).onOpenChange(!1), R(a).modelValue.value = n.value) : R(a).multiple.value && R(a).inputElement.value?.focus());
			}
		}), {
			default: z(() => [H(e.$slots, "default", {}, () => [fs(I(e.value), 1)])]),
			_: 3
		}, 16, ["id", "disabled"])), t, 1) : X("v-if", !0);
	}
}), $g = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R($p), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), e_ = /* @__PURE__ */ V({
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
		Qd();
		let n = Jg({
			id: "",
			labelId: ""
		});
		return n.labelId ||= xf(void 0, "reka-combobox-group-label"), (e, r) => (W(), K(R(Nf), Z(t, { id: R(n).labelId }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), t_ = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(Tp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), n_ = /* @__PURE__ */ V({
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
		let t = e, { forwardRef: n, currentElement: r } = Qd(), i = Bg(), a = Q(() => t.disabled || i.disabled.value || !1);
		return Bi(() => {
			r.value && i.onTriggerElementChange(r.value);
		}), (e, r) => (W(), K(R(Nf), Z(t, {
			ref: R(n),
			type: e.as === "button" ? "button" : void 0,
			tabindex: "-1",
			"aria-label": "Show popup",
			"aria-haspopup": "listbox",
			"aria-expanded": R(i).open.value,
			"aria-controls": R(i).contentId,
			"data-state": R(i).open.value ? "open" : "closed",
			disabled: a.value,
			"data-disabled": a.value ? "" : void 0,
			"aria-disabled": a.value ?? void 0,
			onClick: r[0] ||= (e) => R(i).onOpenChange(!R(i).open.value)
		}), {
			default: z(() => [H(e.$slots, "default")]),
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
function r_(e) {
	let t = Pd({ nonce: /* @__PURE__ */ L() });
	return Q(() => e?.value || t.nonce?.value);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Combobox/ComboboxViewport.js
var i_ = /* @__PURE__ */ V({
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
		let t = e, { forwardRef: n } = Qd(), { nonce: r } = /* @__PURE__ */ hn(t), i = r_(r), a = Bg();
		return (e, r) => (W(), G(U, null, [J(R(Nf), Z({
			...e.$attrs,
			...t
		}, {
			ref: R(n),
			"data-reka-combobox-viewport": "",
			role: "presentation",
			style: {
				position: "relative",
				flex: R(a).isVirtual.value ? void 0 : 1,
				overflow: "auto"
			}
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["style"]), J(R(Nf), {
			as: "style",
			nonce: R(i)
		}, {
			default: z(() => r[0] ||= [fs(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ")]),
			_: 1,
			__: [0]
		}, 8, ["nonce"])], 64));
	}
}), [a_, o_] = /*#__PURE__*/ Gu("RovingFocusGroup"), s_ = /* @__PURE__ */ V({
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
		let r = e, i = n, { loop: a, orientation: o, dir: s } = /* @__PURE__ */ hn(r), c = Gd(s), l = kd(r, "currentTabStopId", i, {
			defaultValue: r.defaultCurrentTabStopId,
			passive: r.currentTabStopId === void 0
		}), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(0), { getItems: p, CollectionSlot: m } = kp({ isProvider: !0 });
		function h(e) {
			let t = !d.value;
			if (e.currentTarget && e.target === e.currentTarget && t && !u.value) {
				let t = new CustomEvent(Fp, Ip);
				if (e.currentTarget.dispatchEvent(t), i("entryFocus", t), !t.defaultPrevented) {
					let e = p().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
					Bp([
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
		return t({ getItems: p }), o_({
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
		}), (e, t) => (W(), K(R(m), null, {
			default: z(() => [J(R(Nf), {
				tabindex: u.value || f.value === 0 ? -1 : 0,
				"data-orientation": R(o),
				as: e.as,
				"as-child": e.asChild,
				dir: R(c),
				style: { outline: "none" },
				onMousedown: t[0] ||= (e) => d.value = !0,
				onMouseup: g,
				onFocus: h,
				onBlur: t[1] ||= (e) => u.value = !1
			}, {
				default: z(() => [H(e.$slots, "default")]),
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
}), c_ = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(xm), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useIsUsingKeyboard.js
function l_() {
	let e = /* @__PURE__ */ L(!1);
	return Bi(() => {
		Sd("keydown", () => {
			e.value = !0;
		}, {
			capture: !0,
			passive: !0
		}), Sd(["pointerdown", "pointermove"], () => {
			e.value = !1;
		}, {
			capture: !0,
			passive: !0
		});
	}), e;
}
var u_ = ud(l_), [d_, f_] = /*#__PURE__*/ Gu(["MenuRoot", "MenuSub"], "MenuContext"), [p_, m_] = /*#__PURE__*/ Gu("MenuRoot"), h_ = /* @__PURE__ */ V({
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
		let n = e, r = t, { modal: i, dir: a } = /* @__PURE__ */ hn(n), o = Gd(a), s = kd(n, "open", r), c = /* @__PURE__ */ L(), l = u_();
		return f_({
			open: s,
			onOpenChange: (e) => {
				s.value = e;
			},
			content: c,
			onContentChange: (e) => {
				c.value = e;
			}
		}), m_({
			onClose: () => {
				s.value = !1;
			},
			isUsingKeyboardRef: l,
			dir: o,
			modal: i
		}), (e, t) => (W(), K(R(bm), null, {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}));
	}
}), [g_, v_] = /*#__PURE__*/ Gu("MenuContent"), y_ = /* @__PURE__ */ V({
	__name: "MenuContentImpl",
	props: /* @__PURE__ */ Ca({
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
	}, { ...Pg }),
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
		let n = e, r = t, i = d_(), a = p_(), { trapFocus: o, disableOutsidePointerEvents: s, loop: c } = /* @__PURE__ */ hn(n);
		Yd(), Vd(s.value);
		let l = /* @__PURE__ */ L(""), u = /* @__PURE__ */ L(0), d = /* @__PURE__ */ L(0), f = /* @__PURE__ */ L(null), p = /* @__PURE__ */ L("right"), m = /* @__PURE__ */ L(0), h = /* @__PURE__ */ L(null), g = /* @__PURE__ */ L(), { forwardRef: _, currentElement: v } = Qd(), { handleTypeaheadSearch: y } = Tf(), b = /* @__PURE__ */ L();
		function x(e) {
			let t = Md(e, b.value || Ku(), v.value, {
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
		let C = /* @__PURE__ */ L(), w = /* @__PURE__ */ L();
		B(b, (e) => {
			if (w.value && (e === void 0 || e !== w.value.trigger.value)) {
				if (e === void 0) return;
				w.value.onOpenChange(!1), w.value = void 0;
			}
		}), B(v, (e) => {
			i.onContentChange(e);
		}), Wi(() => {
			window.clearTimeout(u.value);
		});
		function T(e) {
			return p.value === f.value?.side && gp(e, f.value?.area);
		}
		async function E(e) {
			r("openAutoFocus", e), !e.defaultPrevented && (e.preventDefault(), v.value?.focus({ preventScroll: !0 }));
		}
		function D(e) {
			if (e.defaultPrevented) return;
			let t = e.target, n = t.closest("[data-reka-menu-content]") === e.currentTarget, r = ["input", "textarea"].includes(t.tagName.toLowerCase()), i = e.ctrlKey || e.altKey || e.metaKey, o = e.key.length === 1, s = Md(e, Ku(), v.value, {
				loop: c.value,
				arrowKeyOptions: "vertical",
				dir: a?.dir.value,
				focus: !0,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			if (s) return s?.focus();
			if (e.code === "Space") return;
			let l = g.value?.getItems() ?? [];
			if (n && (e.key === "Tab" && a.modal.value && e.preventDefault(), !i && o && !r && y(e.key, l)), e.target !== v.value || !up.includes(e.key)) return;
			e.preventDefault();
			let u = [...l.map((e) => e.ref)];
			lp.includes(e.key) && u.reverse(), mp(u);
		}
		function O(e) {
			e?.currentTarget?.contains?.(e.target) || (window.clearTimeout(u.value), l.value = "");
		}
		function k(e) {
			if (!_p(e)) return;
			let t = e.target, n = m.value !== e.clientX;
			if ((e?.currentTarget)?.contains(t) && n) {
				let t = e.clientX > m.value ? "right" : "left";
				p.value = t, m.value = e.clientX;
			}
		}
		function A(e) {
			_p(e) && C.value && C.value.focus();
		}
		return v_({
			onItemEnter: (e) => !!T(e),
			onItemLeave: (e) => T(e) ? !0 : (["INPUT", "TEXTAREA"].includes(Ku()?.tagName || "") || v.value?.focus(), h.value = null, !1),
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
		}), (e, t) => (W(), K(R(ap), {
			"as-child": "",
			trapped: R(o),
			onMountAutoFocus: E,
			onUnmountAutoFocus: t[7] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: z(() => [J(R(Gf), {
				"as-child": "",
				"disable-outside-pointer-events": R(s),
				onEscapeKeyDown: t[2] ||= (e) => r("escapeKeyDown", e),
				onPointerDownOutside: t[3] ||= (e) => r("pointerDownOutside", e),
				onFocusOutside: t[4] ||= (e) => r("focusOutside", e),
				onInteractOutside: t[5] ||= (e) => r("interactOutside", e),
				onDismiss: t[6] ||= (e) => r("dismiss")
			}, {
				default: z(() => [J(R(s_), {
					ref_key: "rovingFocusGroupRef",
					ref: g,
					"current-tab-stop-id": h.value,
					"onUpdate:currentTabStopId": t[0] ||= (e) => h.value = e,
					"as-child": "",
					orientation: "vertical",
					dir: R(a).dir.value,
					loop: R(c),
					onEntryFocus: t[1] ||= (e) => {
						r("entryFocus", e), R(a).isUsingKeyboardRef.value || e.preventDefault();
					}
				}, {
					default: z(() => [J(R(Lg), {
						ref: R(_),
						role: "menu",
						as: e.as,
						"as-child": e.asChild,
						"aria-orientation": "vertical",
						"data-reka-menu-content": "",
						"data-state": R(pp)(R(i).open.value),
						dir: R(a).dir.value,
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
						onBlur: O,
						onPointermove: k,
						onPointerenter: A
					}, {
						default: z(() => [H(e.$slots, "default")]),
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
}), b_ = /* @__PURE__ */ V({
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
		let t = e, n = g_(), { forwardRef: r, currentElement: i } = Qd(), { CollectionItem: a } = kp(), o = /* @__PURE__ */ L(!1), s = Q(() => o.value || i.value != null && n.highlightedElement.value === i.value);
		async function c(e) {
			if (!(e.defaultPrevented || !_p(e))) {
				if (t.disabled) n.onItemLeave(e);
				else if (!n.onItemEnter(e)) {
					let t = e.currentTarget;
					n.highlightedElement.value = t, ["INPUT", "TEXTAREA"].includes(Ku()?.tagName || "") || t.focus({ preventScroll: !0 });
				}
			}
		}
		async function l(e) {
			await Jn(), !e.defaultPrevented && _p(e) && n.highlightedElement.value === i.value && !n.onItemLeave(e) && n.highlightedElement.value === i.value && (n.highlightedElement.value = void 0);
		}
		return (e, t) => (W(), K(R(a), { value: { textValue: e.textValue } }, {
			default: z(() => [J(R(Nf), Z({
				ref: R(r),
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
					await Jn(), !(t.defaultPrevented || e.disabled) && (o.value = !0, R(n).highlightedElement.value = t.currentTarget);
				},
				onBlur: t[1] ||= async (e) => {
					await Jn(), !e.defaultPrevented && (o.value = !1);
				}
			}), {
				default: z(() => [H(e.$slots, "default")]),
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
}), x_ = /* @__PURE__ */ V({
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
		let n = e, r = t, { forwardRef: i, currentElement: a } = Qd(), o = p_(), s = g_(), c = /* @__PURE__ */ L(!1);
		async function l() {
			let e = a.value;
			if (!n.disabled && e) {
				let e = new CustomEvent(op, {
					bubbles: !0,
					cancelable: !0
				});
				r("select", e), await Jn(), e.defaultPrevented ? c.value = !1 : o.onClose();
			}
		}
		return (e, t) => (W(), K(b_, Z(n, {
			ref: R(i),
			onClick: l,
			onPointerdown: t[0] ||= () => {
				c.value = !0;
			},
			onPointerup: t[1] ||= async (e) => {
				await Jn(), !e.defaultPrevented && (c.value || e.currentTarget?.click());
			},
			onKeydown: t[2] ||= async (t) => {
				let n = R(s).searchRef.value !== "";
				e.disabled || n && t.key === " " || R(sp).includes(t.key) && (t.currentTarget?.click(), t.preventDefault());
			}
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), S_ = /* @__PURE__ */ V({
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
		let n = e, r = t, i = ef(n, r), a = d_(), { forwardRef: o, currentElement: s } = Qd();
		return yf(s), (e, t) => (W(), K(y_, Z(R(i), {
			ref: R(o),
			"trap-focus": R(a).open.value,
			"disable-outside-pointer-events": R(a).open.value,
			"disable-outside-scroll": !0,
			onDismiss: t[0] ||= (e) => R(a).onOpenChange(!1),
			onFocusOutside: t[1] ||= Ul((e) => r("focusOutside", e), ["prevent"])
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus", "disable-outside-pointer-events"]));
	}
}), C_ = /* @__PURE__ */ V({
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
		let n = ef(e, t), r = d_();
		return (e, t) => (W(), K(y_, Z(R(n), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			"disable-outside-scroll": !1,
			onDismiss: t[0] ||= (e) => R(r).onOpenChange(!1)
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), w_ = /* @__PURE__ */ V({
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
		let n = ef(e, t), r = d_(), i = p_();
		return (e, t) => (W(), K(R(Af), { present: e.forceMount || R(r).open.value }, {
			default: z(() => [R(i).modal.value ? (W(), K(S_, F(Z({ key: 0 }, {
				...e.$attrs,
				...R(n)
			})), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16)) : (W(), K(C_, F(Z({ key: 1 }, {
				...e.$attrs,
				...R(n)
			})), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), [T_, E_] = /*#__PURE__*/ Gu("MenuGroup"), D_ = /* @__PURE__ */ V({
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
		let t = e, n = T_({ id: "" });
		return (e, r) => (W(), K(R(Nf), Z(t, { id: R(n).id || void 0 }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), O_ = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(Tp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [k_, A_] = /*#__PURE__*/ Gu("MenuSub"), j_ = /* @__PURE__ */ V({
	__name: "MenuSub",
	props: { open: {
		type: Boolean,
		required: !1,
		default: void 0
	} },
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = kd(n, "open", t, {
			defaultValue: !1,
			passive: n.open === void 0
		}), i = d_(), a = /* @__PURE__ */ L(), o = /* @__PURE__ */ L();
		return yr((e) => {
			i?.open.value === !1 && (r.value = !1), e(() => r.value = !1);
		}), f_({
			open: r,
			onOpenChange: (e) => {
				r.value = e;
			},
			content: o,
			onContentChange: (e) => {
				o.value = e;
			}
		}), A_({
			triggerId: "",
			contentId: "",
			trigger: a,
			onTriggerChange: (e) => {
				a.value = e;
			}
		}), (e, t) => (W(), K(R(bm), null, {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}));
	}
}), M_ = /* @__PURE__ */ V({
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
		let n = ef(e, t), r = d_(), i = p_(), a = k_(), o = g_(), { forwardRef: s, currentElement: c } = Qd();
		return a.contentId ||= xf(void 0, "reka-menu-sub-content"), (e, t) => (W(), K(R(Af), { present: e.forceMount || R(r).open.value }, {
			default: z(() => [J(y_, Z(R(n), {
				id: R(a).contentId,
				ref: R(s),
				"aria-labelledby": R(a).triggerId,
				align: "start",
				side: R(i).dir.value === "rtl" ? "left" : "right",
				"disable-outside-pointer-events": !1,
				"disable-outside-scroll": !1,
				"trap-focus": !1,
				onOpenAutoFocus: t[0] ||= Ul((e) => {
					R(i).isUsingKeyboardRef.value && R(c)?.focus();
				}, ["prevent"]),
				onCloseAutoFocus: t[1] ||= Ul(() => {}, ["prevent"]),
				onFocusOutside: t[2] ||= (e) => {
					if (e.defaultPrevented) return;
					let t = R(o).filterElement.value?.contains(e.target);
					e.target !== R(a).trigger.value && !t && R(r).onOpenChange(!1);
				},
				onEscapeKeyDown: t[3] ||= (e) => {
					R(i).onClose(), e.preventDefault();
				},
				onKeydown: t[4] ||= (e) => {
					let t = e.currentTarget?.contains(e.target), n = R(fp)[R(i).dir.value].includes(e.key);
					t && n && (R(r).onOpenChange(!1), R(o).filterElement.value ? (R(o).filterElement.value.focus(), R(o).highlightedElement.value = R(a).trigger.value, R(a).trigger.value?.scrollIntoView({ block: "nearest" })) : R(a).trigger.value?.focus(), e.preventDefault());
				}
			}), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16, [
				"id",
				"aria-labelledby",
				"side"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), N_ = /* @__PURE__ */ V({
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
		let t = e, n = d_(), r = p_(), i = k_(), a = g_();
		B(n.open, (e) => {
			e ? a.activeSubmenuContext.value = {
				onOpenChange: n.onOpenChange,
				trigger: i.trigger
			} : a.activeSubmenuContext.value?.trigger.value === i.trigger.value && (a.activeSubmenuContext.value = void 0);
		});
		let o = /* @__PURE__ */ L(null);
		i.triggerId ||= xf(void 0, "reka-menu-sub-trigger");
		function s() {
			o.value && window.clearTimeout(o.value), o.value = null;
		}
		Wi(() => {
			s();
		});
		function c(e) {
			_p(e) && (a.onItemEnter(e) || !t.disabled && !n.open.value && !o.value && (a.onPointerGraceIntentChange(null), o.value = window.setTimeout(() => {
				n.onOpenChange(!0), s();
			}, 100)));
		}
		async function l(e) {
			if (!_p(e)) return;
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
			t.disabled || i && e.key === " " || dp[r.dir.value].includes(e.key) && (n.onOpenChange(!0), await Jn(), n.content.value?.focus(), e.preventDefault());
		}
		return (e, r) => (W(), K(c_, { "as-child": "" }, {
			default: z(() => [J(b_, Z(t, {
				id: R(i).triggerId,
				ref: (e) => {
					e && R(i)?.onTriggerChange(e?.$el);
				},
				"aria-haspopup": "menu",
				"aria-expanded": R(n).open.value,
				"aria-controls": R(i).contentId,
				"data-state": R(pp)(R(n).open.value),
				onClick: r[0] ||= async (e) => {
					t.disabled || e.defaultPrevented || (e.currentTarget?.focus(), R(n).open.value || R(n).onOpenChange(!0));
				},
				onPointermove: c,
				onPointerleave: l,
				onKeydown: u
			}), {
				default: z(() => [H(e.$slots, "default")]),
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
}), [P_, F_] = /*#__PURE__*/ Gu("PopoverRoot"), I_ = /* @__PURE__ */ V({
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
		let n = e, r = t, { modal: i } = /* @__PURE__ */ hn(n), a = kd(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		});
		return F_({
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
			triggerElement: /* @__PURE__ */ L(),
			hasCustomAnchor: /* @__PURE__ */ L(!1)
		}), (e, t) => (W(), K(R(bm), null, {
			default: z(() => [H(e.$slots, "default", {
				open: R(a),
				close: () => a.value = !1
			})]),
			_: 3
		}));
	}
}), L_ = /* @__PURE__ */ V({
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
		Qd();
		let n = P_();
		return zi(() => {
			n.hasCustomAnchor.value = !0;
		}), Wi(() => {
			n.hasCustomAnchor.value = !1;
		}), (e, n) => (W(), K(R(xm), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), R_ = /* @__PURE__ */ V({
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
		return Qd(), (e, n) => (W(), K(R(zg), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), z_ = /* @__PURE__ */ V({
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
		let n = e, r = t, i = $d(pd(n, "trapFocus", "disableOutsidePointerEvents")), { forwardRef: a } = Qd(), o = P_();
		return Yd(), (e, t) => (W(), K(R(ap), {
			"as-child": "",
			loop: "",
			trapped: e.trapFocus,
			onMountAutoFocus: t[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: t[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: z(() => [J(R(Gf), {
				"as-child": "",
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				onPointerDownOutside: t[0] ||= (e) => r("pointerDownOutside", e),
				onInteractOutside: t[1] ||= (e) => r("interactOutside", e),
				onEscapeKeyDown: t[2] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: t[3] ||= (e) => r("focusOutside", e),
				onDismiss: t[4] ||= (e) => R(o).onOpenChange(!1)
			}, {
				default: z(() => [J(R(Lg), Z(R(i), {
					id: R(o).contentId,
					ref: R(a),
					"data-state": R(o).open.value ? "open" : "closed",
					"aria-labelledby": R(o).triggerId,
					style: {
						"--reka-popover-content-transform-origin": "var(--reka-popper-transform-origin)",
						"--reka-popover-content-available-width": "var(--reka-popper-available-width)",
						"--reka-popover-content-available-height": "var(--reka-popper-available-height)",
						"--reka-popover-trigger-width": "var(--reka-popper-anchor-width)",
						"--reka-popover-trigger-height": "var(--reka-popper-anchor-height)"
					},
					role: "dialog"
				}), {
					default: z(() => [H(e.$slots, "default")]),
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
}), B_ = /* @__PURE__ */ V({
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
		let n = e, r = t, i = P_(), a = /* @__PURE__ */ L(!1);
		Vd(!0);
		let o = ef(n, r), { forwardRef: s, currentElement: c } = Qd();
		return yf(c), (e, t) => (W(), K(z_, Z(R(o), {
			ref: R(s),
			"trap-focus": R(i).open.value,
			"disable-outside-pointer-events": "",
			onCloseAutoFocus: t[0] ||= Ul((e) => {
				r("closeAutoFocus", e), a.value || R(i).triggerElement.value?.focus();
			}, ["prevent"]),
			onPointerDownOutside: t[1] ||= (e) => {
				r("pointerDownOutside", e);
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, i = t.button === 2 || n;
				a.value = i;
			},
			onFocusOutside: t[2] ||= Ul(() => {}, ["prevent"])
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus"]));
	}
}), V_ = /* @__PURE__ */ V({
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
		let n = e, r = t, i = P_(), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(!1), s = ef(n, r);
		return (e, t) => (W(), K(z_, Z(R(s), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: t[0] ||= (e) => {
				r("closeAutoFocus", e), e.defaultPrevented || (a.value || R(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, o.value = !1;
			},
			onInteractOutside: t[1] ||= async (e) => {
				r("interactOutside", e), e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (o.value = !0));
				let t = e.target;
				R(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && o.value && e.preventDefault();
			}
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), H_ = /* @__PURE__ */ V({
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
		let n = e, r = t, i = P_(), a = ef(n, r), { forwardRef: o } = Qd();
		return i.contentId ||= xf(void 0, "reka-popover-content"), (e, t) => (W(), K(R(Af), { present: e.forceMount || R(i).open.value }, {
			default: z(() => [R(i).modal.value ? (W(), K(B_, Z({ key: 0 }, R(a), { ref: R(o) }), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16)) : (W(), K(V_, Z({ key: 1 }, R(a), { ref: R(o) }), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), U_ = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(Tp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), W_ = /* @__PURE__ */ V({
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
		let t = e, n = P_(), { forwardRef: r, currentElement: i } = Qd();
		return n.triggerId ||= xf(void 0, "reka-popover-trigger"), Bi(() => {
			n.triggerElement.value = i.value;
		}), (e, i) => (W(), K($i(R(n).hasCustomAnchor.value ? R(Nf) : R(xm)), { "as-child": "" }, {
			default: z(() => [J(R(Nf), {
				id: R(n).triggerId,
				ref: R(r),
				type: e.as === "button" ? "button" : void 0,
				"aria-haspopup": "dialog",
				"aria-expanded": R(n).open.value,
				"aria-controls": R(n).contentId,
				"data-state": R(n).open.value ? "open" : "closed",
				as: e.as,
				"as-child": t.asChild,
				onClick: R(n).onOpenToggle
			}, {
				default: z(() => [H(e.$slots, "default")]),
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
}), [G_, K_] = /*#__PURE__*/ Gu("DropdownMenuRoot"), q_ = /* @__PURE__ */ V({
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
		Qd();
		let i = kd(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), a = /* @__PURE__ */ L(), { modal: o, dir: s } = /* @__PURE__ */ hn(n), c = Gd(s);
		return K_({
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
		}), (e, t) => (W(), K(R(h_), {
			open: R(i),
			"onUpdate:open": t[0] ||= (e) => /* @__PURE__ */ an(i) ? i.value = e : null,
			dir: R(c),
			modal: R(o)
		}, {
			default: z(() => [H(e.$slots, "default", { open: R(i) })]),
			_: 3
		}, 8, [
			"open",
			"dir",
			"modal"
		]));
	}
}), J_ = /* @__PURE__ */ V({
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
		let n = ef(e, t);
		Qd();
		let r = G_(), i = /* @__PURE__ */ L(!1);
		function a(e) {
			e.defaultPrevented || (i.value || setTimeout(() => {
				r.triggerElement.value?.focus();
			}, 0), i.value = !1, e.preventDefault());
		}
		return r.contentId ||= xf(void 0, "reka-dropdown-menu-content"), (e, t) => (W(), K(R(w_), Z(R(n), {
			id: R(r).contentId,
			"aria-labelledby": R(r)?.triggerId,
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
				(!R(r).modal.value || a) && (i.value = !0), R(r).triggerElement.value?.contains(e.target) && e.preventDefault();
			}
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["id", "aria-labelledby"]));
	}
}), Y_ = /* @__PURE__ */ V({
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
		let n = e, r = Kd(t);
		return Qd(), (e, t) => (W(), K(R(x_), F(Y({
			...n,
			...R(r)
		})), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), X_ = /* @__PURE__ */ V({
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
		return Qd(), (e, n) => (W(), K(R(D_), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Z_ = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(O_), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Q_ = /* @__PURE__ */ V({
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
		let n = e, r = kd(n, "open", t, {
			passive: n.open === void 0,
			defaultValue: n.defaultOpen ?? !1
		});
		return Qd(), (e, t) => (W(), K(R(j_), {
			open: R(r),
			"onUpdate:open": t[0] ||= (e) => /* @__PURE__ */ an(r) ? r.value = e : null
		}, {
			default: z(() => [H(e.$slots, "default", { open: R(r) })]),
			_: 3
		}, 8, ["open"]));
	}
}), $_ = /* @__PURE__ */ V({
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
		let n = ef(e, t);
		return Qd(), (e, t) => (W(), K(R(M_), Z(R(n), { style: {
			"--reka-dropdown-menu-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-dropdown-menu-content-available-width": "var(--reka-popper-available-width)",
			"--reka-dropdown-menu-content-available-height": "var(--reka-popper-available-height)",
			"--reka-dropdown-menu-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-dropdown-menu-trigger-height": "var(--reka-popper-anchor-height)"
		} }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), ev = /* @__PURE__ */ V({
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
		return Qd(), (e, n) => (W(), K(R(N_), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), tv = /* @__PURE__ */ V({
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
		let t = e, n = G_(), { forwardRef: r, currentElement: i } = Qd();
		return Bi(() => {
			n.triggerElement = i;
		}), n.triggerId ||= xf(void 0, "reka-dropdown-menu-trigger"), (e, i) => (W(), K(R(c_), { "as-child": "" }, {
			default: z(() => [J(R(Nf), {
				id: R(n).triggerId,
				ref: R(r),
				type: e.as === "button" ? "button" : void 0,
				"as-child": t.asChild,
				as: e.as,
				"aria-haspopup": "menu",
				"aria-expanded": R(n).open.value,
				"aria-controls": R(n).open.value ? R(n).contentId : void 0,
				"data-disabled": e.disabled ? "" : void 0,
				disabled: e.disabled,
				"data-state": R(n).open.value ? "open" : "closed",
				onClick: i[0] ||= async (t) => {
					!e.disabled && t.button === 0 && t.ctrlKey === !1 && (R(n)?.onOpenToggle(), await Jn(), R(n).open.value && t.preventDefault());
				},
				onKeydown: i[1] ||= Gl((t) => {
					e.disabled || (["Enter", " "].includes(t.key) && R(n).onOpenToggle(), t.key === "ArrowDown" && R(n).onOpenChange(!0), [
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
				default: z(() => [H(e.$slots, "default")]),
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
}), nv = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], rv = [" ", "Enter"];
function iv(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => av(e, t, n)) : av(e, t, n);
}
function av(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : Hu(e, t);
}
function ov(e) {
	return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Select/SelectRoot.js
var sv = ["value"], [cv, lv] = /*#__PURE__*/ Gu("SelectRoot"), uv = /* @__PURE__ */ V({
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
		let n = e, r = t, { required: i, disabled: a, multiple: o, dir: s } = /* @__PURE__ */ hn(n), c = kd(n, "modelValue", r, {
			defaultValue: n.defaultValue ?? (o.value ? [] : void 0),
			passive: n.modelValue === void 0,
			deep: !0
		}), l = kd(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), u = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(), f = /* @__PURE__ */ L({
			x: 0,
			y: 0
		}), p = Q(() => o.value && Array.isArray(c.value) ? c.value?.length === 0 : Ju(c.value));
		kp({ isProvider: !0 });
		let m = Gd(s), h = Zd(u), g = /* @__PURE__ */ L(/* @__PURE__ */ new Set()), _ = Q(() => Array.from(g.value).map((e) => e.value).join(";"));
		function v(e) {
			if (o.value) {
				let t = Array.isArray(c.value) ? [...c.value] : [], r = t.findIndex((t) => av(t, e, n.by));
				r === -1 ? t.push(e) : t.splice(r, 1), c.value = [...t];
			} else c.value = e;
		}
		function y(e) {
			return Array.from(g.value).find((t) => iv(e, t.value, n.by));
		}
		return lv({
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
		}), (e, t) => (W(), K(R(bm), null, {
			default: z(() => [H(e.$slots, "default", {
				modelValue: R(c),
				open: R(l)
			}), R(h) && e.name ? (W(), K(dv, {
				key: _.value,
				"aria-hidden": "true",
				tabindex: "-1",
				multiple: R(o),
				required: R(i),
				name: e.name,
				autocomplete: e.autocomplete,
				disabled: R(a),
				value: R(c)
			}, {
				default: z(() => [R(Ju)(R(c)) ? (W(), G("option", {
					key: 0,
					value: e.nullableValue
				}, null, 8, sv)) : X("v-if", !0), (W(!0), G(U, null, ra(Array.from(g.value), (e) => (W(), G("option", Z({ key: e.value ?? "" }, { ref_for: !0 }, e), null, 16))), 128))]),
				_: 1
			}, 8, [
				"multiple",
				"required",
				"name",
				"autocomplete",
				"disabled",
				"value"
			])) : X("v-if", !0)]),
			_: 3
		}));
	}
}), dv = /* @__PURE__ */ V({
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
		let t = e, n = /* @__PURE__ */ L(), r = cv();
		B(() => t.value, (e, t) => {
			let r = window.HTMLSelectElement.prototype, i = Object.getOwnPropertyDescriptor(r, "value").set;
			if (e !== t && i && n.value) {
				let t = new Event("change", { bubbles: !0 });
				i.call(n.value, e), n.value.dispatchEvent(t);
			}
		});
		function i(e) {
			r.onValueChange(e.target.value);
		}
		return (e, r) => (W(), K(R(Ap), { "as-child": "" }, {
			default: z(() => [q("select", Z({
				ref_key: "selectElement",
				ref: n
			}, t, { onInput: i }), [H(e.$slots, "default")], 16)]),
			_: 3
		}));
	}
}), fv = /* @__PURE__ */ V({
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
		let t = $d(e);
		return (e, n) => (W(), K(R(Lg), Z(R(t), { style: {
			boxSizing: "border-box",
			"--reka-select-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-select-content-available-width": "var(--reka-popper-available-width)",
			"--reka-select-content-available-height": "var(--reka-popper-available-height)",
			"--reka-select-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-select-trigger-height": "var(--reka-popper-anchor-height)"
		} }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), pv = {
	onViewportChange: () => {},
	itemTextRefCallback: () => {},
	itemRefCallback: () => {}
}, [mv, hv] = /*#__PURE__*/ Gu("SelectContent"), gv = /* @__PURE__ */ V({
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
		let n = e, r = t, i = cv();
		Yd(), Vd(n.bodyLock);
		let { CollectionSlot: a, getItems: o } = kp(), s = /* @__PURE__ */ L();
		yf(s);
		let { search: c, handleTypeaheadSearch: l } = Tf(), u = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(), f = /* @__PURE__ */ L(), p = /* @__PURE__ */ L(!1), m = /* @__PURE__ */ L(!1), h = /* @__PURE__ */ L(!1);
		function g() {
			d.value && s.value && mp([d.value, s.value]);
		}
		B(p, () => {
			g();
		});
		let { onOpenChange: _, triggerPointerDownPosRef: v } = i;
		yr((e) => {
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
				setTimeout(() => mp(t)), e.preventDefault();
			}
		}
		let b = $d(Q(() => n.position === "popper" ? n : {}).value);
		return hv({
			content: s,
			viewport: u,
			onViewportChange: (e) => {
				u.value = e;
			},
			itemRefCallback: (e, t, n) => {
				let r = !m.value && !n, a = iv(i.modelValue.value, t, i.by);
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
				(iv(i.modelValue.value, t, i.by) || r) && (f.value = e);
			},
			focusSelectedItem: g,
			position: n.position,
			isPositioned: p,
			searchRef: c
		}), (e, t) => (W(), K(R(a), null, {
			default: z(() => [J(R(ap), {
				"as-child": "",
				onMountAutoFocus: t[6] ||= Ul(() => {}, ["prevent"]),
				onUnmountAutoFocus: t[7] ||= (e) => {
					r("closeAutoFocus", e), !e.defaultPrevented && (R(i).triggerElement.value?.focus({ preventScroll: !0 }), e.preventDefault());
				}
			}, {
				default: z(() => [J(R(Gf), {
					"as-child": "",
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onFocusOutside: t[2] ||= Ul(() => {}, ["prevent"]),
					onDismiss: t[3] ||= (e) => R(i).onOpenChange(!1),
					onEscapeKeyDown: t[4] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: t[5] ||= (e) => r("pointerDownOutside", e)
				}, {
					default: z(() => [(W(), K($i(e.position === "popper" ? fv : yv), Z({
						...e.$attrs,
						...R(b)
					}, {
						id: R(i).contentId,
						ref: (e) => {
							if (!e) return;
							let t = R(xd)(e);
							t?.hasAttribute("data-reka-popper-content-wrapper") ? s.value = t.firstElementChild : s.value = t;
						},
						role: "listbox",
						"data-state": R(i).open.value ? "open" : "closed",
						dir: R(i).dir.value,
						style: {
							display: "flex",
							flexDirection: "column",
							outline: "none"
						},
						onContextmenu: t[0] ||= Ul(() => {}, ["prevent"]),
						onPlaced: t[1] ||= (e) => p.value = !0,
						onKeydown: y
					}), {
						default: z(() => [H(e.$slots, "default")]),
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
}), [_v, vv] = /*#__PURE__*/ Gu("SelectItemAlignedPosition"), yv = /* @__PURE__ */ V({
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
		let n = e, r = t, { getItems: i } = kp(), a = cv(), o = mv(), s = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(!0), l = /* @__PURE__ */ L(), { forwardRef: u, currentElement: d } = Qd(), { viewport: f, selectedItem: p, selectedItemText: m, focusSelectedItem: h } = o;
		function g() {
			if (a.triggerElement.value && a.valueElement.value && l.value && d.value && f?.value && p?.value && m?.value) {
				let e = a.triggerElement.value.getBoundingClientRect(), t = d.value.getBoundingClientRect(), n = a.valueElement.value.getBoundingClientRect(), o = m.value.getBoundingClientRect();
				if (a.dir.value !== "rtl") {
					let r = o.left - t.left, i = n.left - r, a = e.left - i, s = e.width + a, c = Math.max(s, t.width), u = window.innerWidth - 10, d = Wu(i, 10, Math.max(10, u - c));
					l.value.style.minWidth = `${s}px`, l.value.style.left = `${d}px`;
				} else {
					let r = t.right - o.right, i = window.innerWidth - n.right - r, a = window.innerWidth - e.right - i, s = e.width + a, c = Math.max(s, t.width), u = window.innerWidth - 10, d = Wu(i, 10, Math.max(10, u - c));
					l.value.style.minWidth = `${s}px`, l.value.style.right = `${d}px`;
				}
				let c = i().map((e) => e.ref), u = window.innerHeight - 20, h = f.value.scrollHeight, g = window.getComputedStyle(d.value), _ = Number.parseInt(g.borderTopWidth, 10), v = Number.parseInt(g.paddingTop, 10), y = Number.parseInt(g.borderBottomWidth, 10), b = Number.parseInt(g.paddingBottom, 10), x = _ + v + h + b + y, S = Math.min(p.value.offsetHeight * 5, x), C = window.getComputedStyle(f.value), w = Number.parseInt(C.paddingTop, 10), T = Number.parseInt(C.paddingBottom, 10), E = e.top + e.height / 2 - 10, D = u - E, O = p.value.offsetHeight / 2, k = p.value.offsetTop + O, A = _ + v + k, j = x - A;
				if (A <= E) {
					let e = p.value === c.at(-1);
					l.value.style.bottom = "0px";
					let t = d.value.clientHeight - f.value.offsetTop - f.value.offsetHeight, n = A + Math.max(D, O + (e ? T : 0) + t + y);
					l.value.style.height = `${n}px`;
				} else {
					let e = p.value === c[0];
					l.value.style.top = "0px";
					let t = Math.max(E, _ + f.value.offsetTop + (e ? w : 0) + O) + j;
					l.value.style.height = `${t}px`, f.value.scrollTop = A - E + f.value.offsetTop;
				}
				l.value.style.margin = "10px 0", l.value.style.minHeight = `${S}px`, l.value.style.maxHeight = `${u}px`, r("placed"), requestAnimationFrame(() => s.value = !0);
			}
		}
		let _ = /* @__PURE__ */ L("");
		Bi(async () => {
			await Jn(), g(), d.value && (_.value = window.getComputedStyle(d.value).zIndex);
		});
		function v(e) {
			e && c.value === !0 && (g(), h?.(), c.value = !1);
		}
		return Od(a.triggerElement, () => {
			g();
		}), vv({
			contentWrapper: l,
			shouldExpandOnScrollRef: s,
			onScrollButtonChange: v
		}), (e, t) => (W(), G("div", {
			ref_key: "contentWrapperElement",
			ref: l,
			style: ue({
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: _.value
			})
		}, [J(R(Nf), Z({
			ref: R(u),
			style: {
				boxSizing: "border-box",
				maxHeight: "100%"
			}
		}, {
			...e.$attrs,
			...n
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16)], 4));
	}
}), bv = /* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "SelectProvider",
	props: { context: {
		type: Object,
		required: !0
	} },
	setup(e) {
		return lv(e.context), hv(pv), (e, t) => H(e.$slots, "default");
	}
}), xv = { key: 1 }, Sv = /* @__PURE__ */ V({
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
		let n = e, r = ef(n, t), i = cv(), a = /* @__PURE__ */ L();
		Bi(() => {
			a.value = new DocumentFragment();
		});
		let o = /* @__PURE__ */ L(), s = Q(() => n.forceMount || i.open.value), c = /* @__PURE__ */ L(s.value), l;
		function u() {
			l &&= (clearTimeout(l), void 0);
		}
		return B(s, (e, t, n) => {
			u(), l = setTimeout(() => {
				c.value = s.value, l = void 0;
			}), n(u);
		}), Wi(u), (e, t) => s.value || c.value || o.value?.present ? (W(), K(R(Af), {
			key: 0,
			ref_key: "presenceRef",
			ref: o,
			present: s.value
		}, {
			default: z(() => [J(gv, F(Y({
				...R(r),
				...e.$attrs
			})), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"])) : a.value ? (W(), G("div", xv, [(W(), K(Ir, { to: a.value }, [J(bv, { context: R(i) }, {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 8, ["context"])], 8, ["to"]))])) : X("v-if", !0);
	}
}), [Cv, wv] = /*#__PURE__*/ Gu("SelectItem"), Tv = /* @__PURE__ */ V({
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
		let n = e, r = t, { disabled: i } = /* @__PURE__ */ hn(n), a = cv(), o = mv(), { forwardRef: s, currentElement: c } = Qd(), { CollectionItem: l } = kp(), u = Q(() => iv(a.modelValue?.value, n.value, a.by)), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(n.textValue ?? ""), p = xf(void 0, "reka-select-item-text");
		async function m(e) {
			e.defaultPrevented || qu("select.select", h, {
				originalEvent: e,
				value: n.value
			});
		}
		async function h(e) {
			await Jn(), r("select", e), !e.defaultPrevented && (i.value || (a.onValueChange(n.value), a.multiple.value || a.onOpenChange(!1)));
		}
		async function g(e) {
			await Jn(), !e.defaultPrevented && (i.value ? o.onItemLeave?.() : e.currentTarget?.focus({ preventScroll: !0 }));
		}
		async function _(e) {
			await Jn(), !e.defaultPrevented && e.currentTarget === Ku() && o.onItemLeave?.();
		}
		async function v(e) {
			await Jn(), !e.defaultPrevented && (o.searchRef?.value === "" || e.key !== " ") && (rv.includes(e.key) && m(e), e.key === " " && e.preventDefault());
		}
		if (n.value === "") throw Error("A <SelectItem /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
		return Bi(() => {
			c.value && o.itemRefCallback(c.value, n.value, n.disabled);
		}), wv({
			value: n.value,
			disabled: i,
			textId: p,
			isSelected: u,
			onItemTextChange: (e) => {
				f.value = ((f.value || e?.textContent) ?? "").trim();
			}
		}), (e, t) => (W(), K(R(l), { value: { textValue: f.value } }, {
			default: z(() => [J(R(Nf), {
				ref: R(s),
				role: "option",
				"aria-labelledby": R(p),
				"data-highlighted": d.value ? "" : void 0,
				"aria-selected": u.value,
				"data-state": u.value ? "checked" : "unchecked",
				"aria-disabled": R(i) || void 0,
				"data-disabled": R(i) ? "" : void 0,
				tabindex: R(i) ? void 0 : -1,
				as: e.as,
				"as-child": e.asChild,
				onFocus: t[0] ||= (e) => d.value = !0,
				onBlur: t[1] ||= (e) => d.value = !1,
				onPointerup: m,
				onPointerdown: t[2] ||= (e) => {
					e.currentTarget.focus({ preventScroll: !0 });
				},
				onTouchend: t[3] ||= Ul(() => {}, ["prevent", "stop"]),
				onPointermove: g,
				onPointerleave: _,
				onKeydown: v
			}, {
				default: z(() => [H(e.$slots, "default")]),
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
}), Ev = /* @__PURE__ */ V({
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
		let t = e, n = Cv();
		return (e, r) => R(n).isSelected.value ? (W(), K(R(Nf), Z({
			key: 0,
			"aria-hidden": "true"
		}, t), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16)) : X("v-if", !0);
	}
}), Dv = /* @__PURE__ */ V({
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
		let t = e, n = cv(), r = mv(), i = Cv(), { forwardRef: a, currentElement: o } = Qd(), s = Q(() => ({
			value: i.value,
			disabled: i.disabled.value,
			textContent: o.value?.textContent ?? i.value?.toString() ?? ""
		}));
		return Bi(() => {
			o.value && (i.onItemTextChange(o.value), r.itemTextRefCallback(o.value, i.value, i.disabled.value), n.onOptionAdd(s.value));
		}), Wi(() => {
			n.onOptionRemove(s.value);
		}), (e, n) => (W(), K(R(Nf), Z({
			id: R(i).textId,
			ref: R(a)
		}, {
			...t,
			...e.$attrs
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), Ov = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(Tp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), kv = /* @__PURE__ */ V({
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
		let t = e, n = cv(), { forwardRef: r, currentElement: i } = Qd(), a = Q(() => n.disabled?.value || t.disabled);
		n.contentId ||= xf(void 0, "reka-select-content"), Bi(() => {
			n.onTriggerChange(i.value);
		});
		let { getItems: o } = kp(), { search: s, handleTypeaheadSearch: c, resetTypeahead: l } = Tf();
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
		return (e, t) => (W(), K(R(xm), {
			"as-child": "",
			reference: e.reference
		}, {
			default: z(() => [J(R(Nf), {
				ref: R(r),
				role: "combobox",
				type: e.as === "button" ? "button" : void 0,
				"aria-controls": R(n).contentId,
				"aria-expanded": R(n).open.value || !1,
				"aria-required": R(n).required?.value,
				"aria-autocomplete": "none",
				disabled: a.value,
				dir: R(n)?.dir.value,
				"data-state": R(n)?.open.value ? "open" : "closed",
				"data-disabled": a.value ? "" : void 0,
				"data-placeholder": R(ov)(R(n).modelValue?.value) ? "" : void 0,
				"as-child": e.asChild,
				as: e.as,
				onClick: g,
				onPointerdown: m,
				onMousedown: h,
				onPointerup: t[0] ||= Ul((e) => {
					e.pointerType === "touch" && d(e);
				}, ["prevent"]),
				onKeydown: t[1] ||= (e) => {
					let t = R(s) !== "";
					!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && t && e.key === " " || (R(c)(e.key, R(o)()), R(nv).includes(e.key) && (u(), e.preventDefault()));
				}
			}, {
				default: z(() => [H(e.$slots, "default")]),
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
}), Av = /* @__PURE__ */ V({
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
		let t = e, { forwardRef: n, currentElement: r } = Qd(), i = cv();
		Bi(() => {
			i.valueElement = r;
		});
		let a = Q(() => {
			let e = [], t = Array.from(i.optionsSet.value), n = (e) => t.find((t) => iv(e, t.value, i.by));
			return e = Array.isArray(i.modelValue.value) ? i.modelValue.value.map((e) => n(e)?.textContent ?? "") : [n(i.modelValue.value)?.textContent ?? ""], e.filter(Boolean);
		}), o = Q(() => a.value.length ? a.value.join(", ") : t.placeholder);
		return (e, r) => (W(), K(R(Nf), {
			ref: R(n),
			as: e.as,
			"as-child": e.asChild,
			style: { pointerEvents: "none" },
			"data-placeholder": a.value.length ? void 0 : t.placeholder
		}, {
			default: z(() => [H(e.$slots, "default", {
				selectedLabel: a.value,
				modelValue: R(i).modelValue.value
			}, () => [fs(I(o.value), 1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-placeholder"
		]));
	}
}), jv = /* @__PURE__ */ V({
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
		let t = e, { nonce: n } = /* @__PURE__ */ hn(t), r = r_(n), i = mv(), a = i.position === "item-aligned" ? _v() : void 0, { forwardRef: o, currentElement: s } = Qd();
		Bi(() => {
			i?.onViewportChange(s.value);
		});
		let c = /* @__PURE__ */ L(0);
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
		return (e, n) => (W(), G(U, null, [J(R(Nf), Z({
			ref: R(o),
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
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16), J(R(Nf), {
			as: "style",
			nonce: R(r)
		}, {
			default: z(() => n[0] ||= [fs(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-select-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-select-viewport]::-webkit-scrollbar { display: none; } ")]),
			_: 1,
			__: [0]
		}, 8, ["nonce"])], 64));
	}
}), [Mv, Nv] = /*#__PURE__*/ Gu("SwitchRoot"), Pv = /* @__PURE__ */ V({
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
		let n = e, r = t, { disabled: i } = /* @__PURE__ */ hn(n), a = kd(n, "modelValue", r, {
			defaultValue: n.defaultValue ?? n.falseValue,
			passive: n.modelValue === void 0
		}), o = Q(() => a.value === n.trueValue);
		function s() {
			i.value || (a.value = o.value ? n.falseValue : n.trueValue);
		}
		let { forwardRef: c, currentElement: l } = Qd(), u = Zd(l), d = tf(), f = Q(() => n.id && l.value ? document.querySelector(`[for="${n.id}"]`)?.innerText : void 0);
		return Nv({
			checked: o,
			toggleCheck: s,
			disabled: i
		}), (e, t) => (W(), G(U, null, [J(R(Nf), Z({
			id: e.id,
			ref: R(c),
			role: "switch",
			type: e.as === "button" ? "button" : void 0,
			value: e.value,
			"aria-label": e.$attrs["aria-label"] || f.value,
			"aria-checked": o.value,
			"aria-required": e.required,
			"data-state": o.value ? "checked" : "unchecked",
			"data-disabled": R(i) ? "" : void 0,
			"as-child": e.asChild,
			as: e.as,
			disabled: R(i)
		}, {
			...R(d),
			...e.$attrs
		}, {
			onClick: s,
			onKeydown: Gl(Ul(s, ["prevent"]), ["enter"])
		}), {
			default: z(() => [H(e.$slots, "default", {
				modelValue: R(a),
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
		]), R(u) && e.name ? (W(), K(R(Mp), Z({
			key: 0,
			type: "checkbox",
			name: e.name,
			disabled: R(i),
			required: e.required,
			value: e.value,
			checked: o.value
		}, R(d)), null, 16, [
			"name",
			"disabled",
			"required",
			"value",
			"checked"
		])) : X("v-if", !0)], 64));
	}
}), Fv = /* @__PURE__ */ V({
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
		let t = Mv();
		return Qd(), (e, n) => (W(), K(R(Nf), {
			"data-state": R(t).checked.value ? "checked" : "unchecked",
			"data-disabled": R(t).disabled.value ? "" : void 0,
			"as-child": e.asChild,
			as: e.as
		}, {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 8, [
			"data-state",
			"data-disabled",
			"as-child",
			"as"
		]));
	}
}), Iv = /* @__PURE__ */ V({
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
		return Qd(), (e, n) => (W(), K(R(zg), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [Lv, Rv] = /*#__PURE__*/ Gu("TooltipProvider"), zv = /* @__PURE__ */ V({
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
		let { delayDuration: t, skipDelayDuration: n, disableHoverableContent: r, disableClosingTrigger: i, ignoreNonKeyboardFocus: a, disabled: o, content: s } = /* @__PURE__ */ hn(e);
		Qd();
		let c = /* @__PURE__ */ L(!0), l = /* @__PURE__ */ L(!1), { start: u, stop: d } = _d(() => {
			c.value = !0;
		}, n, { immediate: !1 });
		return Rv({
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
		}), (e, t) => H(e.$slots, "default");
	}
}), Bv = "tooltip.open", [Vv, Hv] = /*#__PURE__*/ Gu("TooltipRoot"), Uv = /* @__PURE__ */ V({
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
		Qd();
		let i = Lv(), a = Q(() => n.disableHoverableContent ?? i.disableHoverableContent.value), o = Q(() => n.disableClosingTrigger ?? i.disableClosingTrigger.value), s = Q(() => n.disabled ?? i.disabled.value), c = Q(() => n.delayDuration ?? i.delayDuration.value), l = Q(() => n.ignoreNonKeyboardFocus ?? i.ignoreNonKeyboardFocus.value), u = kd(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		});
		B(u, (e) => {
			i.onClose && (e ? (i.onOpen(), document.dispatchEvent(new CustomEvent(Bv))) : i.onClose());
		});
		let d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(), p = Q(() => u.value ? d.value ? "delayed-open" : "instant-open" : "closed"), { start: m, stop: h } = _d(() => {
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
		return Hv({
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
		}), (e, t) => (W(), K(R(bm), null, {
			default: z(() => [H(e.$slots, "default", { open: R(u) })]),
			_: 3
		}));
	}
}), Wv = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Vv(), a = Lv(), { forwardRef: o, currentElement: s } = Qd(), c = Q(() => n.ariaLabel || s.value?.textContent), l = Q(() => {
			let { ariaLabel: e, ...t } = n;
			return zd(t, a.content.value ?? {}, {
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
		return Bi(() => {
			Sd(window, "scroll", (e) => {
				e.target?.contains(i.trigger.value) && i.onClose();
			}, { capture: !0 }), Sd(window, Bv, i.onClose);
		}), (e, t) => (W(), K(R(Gf), {
			"as-child": "",
			"disable-outside-pointer-events": !1,
			onEscapeKeyDown: t[0] ||= (e) => r("escapeKeyDown", e),
			onPointerDownOutside: t[1] ||= (e) => {
				R(i).disableClosingTrigger.value && R(i).trigger.value?.contains(e.target) && e.preventDefault(), r("pointerDownOutside", e);
			},
			onFocusOutside: t[2] ||= Ul(() => {}, ["prevent"]),
			onDismiss: t[3] ||= (e) => R(i).onClose()
		}, {
			default: z(() => [J(R(Lg), Z({
				ref: R(o),
				"data-state": R(i).stateAttribute.value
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
				default: z(() => [H(e.$slots, "default"), J(R(Ap), {
					id: R(i).contentId,
					role: "tooltip"
				}, {
					default: z(() => [fs(I(c.value), 1)]),
					_: 1
				}, 8, ["id"])]),
				_: 3
			}, 16, ["data-state"])]),
			_: 3
		}));
	}
}), Gv = /* @__PURE__ */ V({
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
		let t = $d(e), { forwardRef: n, currentElement: r } = Qd(), { trigger: i, onClose: a } = Vv(), o = Lv(), { isPointerInTransit: s, onPointerExit: c } = nf(i, r);
		return o.isPointerInTransitRef = s, c(() => {
			a();
		}), (e, r) => (W(), K(Wv, Z({ ref: R(n) }, R(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Kv = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Vv(), a = ef(n, r), { forwardRef: o } = Qd();
		return (e, t) => (W(), K(R(Af), { present: e.forceMount || R(i).open.value }, {
			default: z(() => [(W(), K($i(R(i).disableHoverableContent.value ? Wv : Gv), Z({ ref: R(o) }, R(a)), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), qv = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(Tp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Jv = /* @__PURE__ */ V({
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
		let t = e, n = Vv(), r = Lv();
		n.contentId ||= xf(void 0, "reka-tooltip-content");
		let { forwardRef: i, currentElement: a } = Qd(), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L(!1), c = Q(() => n.disabled.value ? {} : {
			click: h,
			focus: p,
			pointermove: d,
			pointerleave: f,
			pointerdown: u,
			blur: m
		});
		Bi(() => {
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
		return (e, r) => (W(), K(R(xm), {
			"as-child": "",
			reference: e.reference
		}, {
			default: z(() => [J(R(Nf), Z({
				ref: R(i),
				"aria-describedby": R(n).open.value ? R(n).contentId : void 0,
				"data-state": R(n).stateAttribute.value,
				as: e.as,
				"as-child": t.asChild,
				"data-grace-area-trigger": ""
			}, oa(c.value)), {
				default: z(() => [H(e.$slots, "default")]),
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
function Yv(e, t) {
	typeof window > "u" || B(() => un(e), async (e) => {
		e && (await Jn(), requestAnimationFrame(() => {
			let e = t();
			if (!e) return;
			let n = e.querySelector("[autofocus]");
			if (!n) return;
			let r = n.matches(Xv) ? n : n.querySelector(Xv);
			if (r && (r.focus(), r instanceof HTMLInputElement || r instanceof HTMLTextAreaElement)) try {
				r.select();
			} catch {}
		}));
	}, { immediate: !0 });
}
var Xv = [
	"input:not([disabled]):not([type=\"hidden\"])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"button:not([disabled])",
	"a[href]",
	"[tabindex]:not([tabindex=\"-1\"])",
	"[contenteditable=\"true\"]",
	"[contenteditable=\"\"]"
].join(","), Zv = Symbol.for("frappe-ui:portal-target");
function Qv(e) {
	let t = hr(Zv, void 0);
	return Q(() => un(e) ?? un(t));
}
//#endregion
//#region src/shims/vue-router.js
var $v = null;
function ey(e) {
	$v = e;
}
function ty() {
	return $v;
}
function ny(e) {
	return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}
function ry(e) {
	let t = Q(() => $v.resolve(e.to));
	return {
		route: t,
		href: Q(() => t.value.href),
		isActive: Q(() => !1),
		isExactActive: Q(() => !1),
		navigate(t) {
			if (!(t && ny(t))) return t?.preventDefault(), $v[e.replace ? "replace" : "push"](e.to);
		}
	};
}
var iy = /* @__PURE__ */ V({
	name: "RouterLink",
	props: {
		to: {
			type: [String, Object],
			required: !0
		},
		replace: Boolean
	},
	setup(e, { slots: t, attrs: n }) {
		let r = ry(e);
		return () => $("a", {
			...n,
			href: r.href.value,
			onClick: r.navigate
		}, t.default?.());
	}
});
function ay(e) {
	let t = $v.beforeEach((t, n) => e(t, n));
	return Ss() && Wi(t), t;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Spinner/Spinner.vue?vue&type=script&setup=true&lang.ts
var oy = /*@__PURE__*/ V({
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
		}, r = Q(() => t.theme == null ? null : {
			gray: "text-ink-gray-8",
			red: "text-ink-red-7"
		}[t.theme]), i = Q(() => {
			let e = t.size == null ? void 0 : n[t.size];
			if (e) return {
				width: `${e.px}px`,
				height: `${e.px}px`,
				"--fui-spinner-thickness": `${e.thickness}px`,
				"--fui-spinner-mask-thickness": `${e.thickness}px`,
				"--fui-spinner-inset": `${e.inset}px`
			};
		});
		return (t, n) => (W(), G("svg", {
			class: P(["fui-spinner inline-block shrink-0", [r.value, { "fui-spinner--track": e.track }]]),
			width: "16",
			height: "16",
			role: "status",
			"aria-label": "Loading",
			style: ue(i.value)
		}, null, 6));
	}
}), sy = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, cy = /*#__PURE__*/ sy(oy, [["__scopeId", "data-v-5510a585"]]), ly = {
	key: 1,
	"data-slot": "bubble",
	class: "rounded-4 bg-surface-gray-10 px-2 py-1 text-xs text-ink-base shadow-xl"
}, uy = /* @__PURE__ */ V({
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
		let t = Qv();
		return (n, r) => (W(), K(R(qv), { to: R(t) }, {
			default: z(() => [J(R(Kv), {
				"data-slot": "content",
				side: e.side,
				"side-offset": e.offset,
				class: "z-[100]"
			}, {
				default: z(() => [e.bare ? H(n.$slots, "content", { key: 0 }) : (W(), G("div", ly, [H(n.$slots, "content", {}, () => [fs(I(e.text), 1)])])), J(R(Iv), {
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
function dy(e) {
	return typeof e == "string" && e.startsWith("lucide-");
}
function fy(e) {
	return typeof e != "string" || !e || e.startsWith("lucide-") ? !1 : !/[a-zA-Z0-9]/.test(e);
}
function py(e, t, n) {
	typeof n != "string" || !n || dy(n) || fy(n);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/composables/useSlotTick.ts
var my = /* @__PURE__ */ new WeakMap();
function hy() {
	let e = Ss();
	if (!e) return /* @__PURE__ */ on(0);
	let t = my.get(e);
	if (t) return t;
	let n = /* @__PURE__ */ on(0);
	return Vi(() => {
		n.value++;
	}), my.set(e, n), n;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/composables/useReactiveSlots.ts
function gy() {
	let e = ya(), t = hy();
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
var _y = {
	type: [
		String,
		Object,
		Function
	],
	default: void 0
}, vy = /* @__PURE__ */ V({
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
		icon: _y,
		iconLeft: _y,
		iconRight: _y,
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
		let r = gy();
		yr(() => {
			py("Button", "icon", e.icon), py("Button", "iconLeft", e.iconLeft), py("Button", "iconRight", e.iconRight);
		});
		let i = Q(() => e.disabled || e.loading), a = Q(() => !!e.tooltip?.length), o = Lv(null), s = Q(() => r.default), c = Q(() => {
			let e = s.value?.();
			if (!Array.isArray(e)) return !1;
			let t = e[0]?.type?.name;
			return typeof t == "string" && t.startsWith("lucide-");
		}), l = Q(() => !!e.icon || !!r.icon || c.value), u = Q(() => ({
			xs: "h-3.5",
			sm: "h-4",
			md: "h-4.5",
			lg: "h-5"
		})[e.size]), d = Q(() => ({
			xs: "size-3.5",
			sm: "size-4",
			md: "size-4.5",
			lg: "size-5"
		})[e.size]), f = Q(() => {
			let e = t["data-state"];
			return e === "open" || e === "active";
		}), p = Q(() => {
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
		}), m = Q(() => !i.value && e.route ? {
			is: iy,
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
			return e ? typeof e == "string" ? e.startsWith("lucide-") ? $("span", {
				class: [e, d.value],
				"aria-hidden": "true"
			}) : null : $(e, { class: u.value }) : null;
		}
		function g() {
			return e.loading ? $(cy, { class: {
				"size-3.5": e.size === "xs",
				"size-4": e.size === "sm",
				"size-4.5": e.size === "md",
				"size-5": e.size === "lg"
			} }) : r.prefix ? r.prefix() : h(e.iconLeft, "iconLeft");
		}
		function _() {
			return e.loading && e.loadingText ? e.loadingText : l.value && !e.loading ? e.icon ? h(e.icon, "icon") : r.icon ? r.icon() : c.value ? $("div", { class: u.value }, r.default?.() ?? e.label) : null : $("span", { class: ["truncate leading-tighter", { "sr-only": l.value }] }, r.default?.() ?? e.label);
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
			}, u = typeof i == "string" ? $(i, l, c) : $(i, l, { default: () => c });
			if (!a.value) return u;
			let d = $(Uv, null, { default: () => [$(Jv, { asChild: !0 }, { default: () => u }), $(uy, { text: e.tooltip })] });
			return o ? d : $(zv, null, { default: () => d });
		};
	}
}), yy = ["data-position"], by = { class: "bg-surface-elevation-1 px-4 pb-6 pt-5 sm:px-6" }, xy = { class: "flex" }, Sy = { class: "w-full flex-1" }, Cy = {
	key: 0,
	class: "mb-6 flex items-center justify-between"
}, wy = { class: "flex items-center space-x-2 flex-1" }, Ty = {
	key: 0,
	class: "text-2xl-semibold leading-6 text-ink-gray-8"
}, Ey = { class: "text-p-base text-ink-gray-7" }, Dy = {
	key: 0,
	"data-slot": "actions",
	class: "px-4 pb-7 pt-4 sm:px-6"
}, Oy = /*#__PURE__*/ sy(/* @__PURE__ */ V({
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
		let n = e, r = t, i = Qv(), a = gy(), o = Q(() => n.dismissible !== !1), s = Q(() => ({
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
		})[n.size] || "max-w-lg"), c = Q({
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
		let u = Q(() => typeof n.icon == "string" && dy(n.icon) ? n.icon : null), d = Q(() => n.icon && typeof n.icon != "string" ? n.icon : null), f = Q(() => !!(u.value || d.value));
		yr(() => {
			typeof n.icon == "string" ? py("Dialog", "icon", n.icon) : n.icon && n.icon;
		});
		let p = Q(() => n.theme ?? null), m = Q(() => {
			let e = p.value;
			return e ? {
				amber: "bg-surface-amber-2",
				blue: "bg-surface-blue-2",
				red: "bg-surface-red-2",
				green: "bg-surface-green-2"
			}[e] : "bg-surface-gray-2";
		}), h = Q(() => {
			let e = p.value;
			return e ? {
				amber: "text-ink-amber-5",
				blue: "text-ink-blue-5",
				red: "text-ink-red-7",
				green: "text-ink-green-5"
			}[e] : "text-ink-gray-5";
		}), g = Q(() => n.paddingTop ? "" : {
			center: "justify-center",
			top: "pt-[20vh]"
		}[n.position] || "justify-center"), _ = Q(() => n.paddingTop ? { paddingTop: typeof n.paddingTop == "number" ? `${n.paddingTop}px` : n.paddingTop } : {}), v = Q(() => {
			if (n.bare) return [];
			let e = n.actions;
			return e?.length ? e.map((e) => {
				let t = /* @__PURE__ */ Gt({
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
		}), y = Q(() => v.value.length === 1 && [
			"xs",
			"sm",
			"md"
		].includes(n.size)), b = Q(() => !n.bare && !!(a.title || n.title)), x = /* @__PURE__ */ L(null);
		Yv(c, () => x.value?.$el);
		function S(e) {
			e.target?.querySelector("[autofocus]") && e.preventDefault();
		}
		return (e, t) => (W(), K(R(Lf), {
			open: c.value,
			"onUpdate:open": t[3] ||= (e) => c.value = e
		}, {
			default: z(() => [J(R(Ep), { to: R(i) }, {
				default: z(() => [J(R(wp), {
					class: "fixed inset-0 z-50 bg-black-overlay-200 dark:bg-black-overlay-700 dialog-overlay outline-none",
					"data-dialog": n.title,
					onAfterLeave: t[0] ||= (t) => e.$emit("after-leave")
				}, null, 8, ["data-dialog"]), q("div", { class: P(["fixed inset-0 z-50 overflow-y-auto dialog-scroll-container", { "pointer-events-none": !c.value }]) }, [q("div", {
					class: P(["flex min-h-screen flex-col items-center px-4 py-4 text-center", g.value]),
					style: ue(_.value),
					"data-position": n.position
				}, [J(R(xp), {
					ref_key: "contentRef",
					ref: x,
					"data-slot": "content",
					class: P(["my-8 inline-block w-full transform overflow-hidden rounded-7 bg-surface-elevation-1 text-start align-middle shadow-xl dialog-content focus-visible:outline-none", s.value]),
					onOpenAutoFocus: S,
					onEscapeKeyDown: t[1] ||= (e) => {
						o.value || e.preventDefault();
					},
					onInteractOutside: t[2] ||= (e) => {
						o.value || e.preventDefault();
					}
				}, {
					default: z(() => [n.bare ? H(e.$slots, "default", {
						key: 0,
						close: l
					}, void 0, !0) : (W(), G(U, { key: 1 }, [q("div", by, [q("div", xy, [q("div", Sy, [b.value ? (W(), G("div", Cy, [q("div", wy, [f.value ? (W(), G("div", {
						key: 0,
						"data-slot": "icon",
						class: P(["flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full", m.value])
					}, [u.value ? (W(), G("span", {
						key: 0,
						class: P([
							u.value,
							"size-4",
							h.value
						]),
						"aria-hidden": "true"
					}, null, 2)) : (W(), K($i(d.value), {
						key: 1,
						class: P(["size-4", h.value]),
						"aria-hidden": "true"
					}, null, 8, ["class"]))], 2)) : X("", !0), J(R(Dp), {
						as: "header",
						class: "flex-1"
					}, {
						default: z(() => [H(e.$slots, "title", { close: l }, () => [n.title ? (W(), G("h3", Ty, I(n.title), 1)) : X("", !0)], !0)]),
						_: 3
					})]), n.showCloseButton ? (W(), K(R(Rf), {
						key: 0,
						"as-child": ""
					}, {
						default: z(() => [J(R(vy), {
							variant: "ghost",
							label: "Close"
						}, {
							icon: z(() => [...t[4] ||= [q("span", { class: "lucide-x size-4 text-ink-gray-9" }, null, -1)]]),
							_: 1
						})]),
						_: 1
					})) : X("", !0)])) : X("", !0), H(e.$slots, "default", { close: l }, () => [n.message ? (W(), K(R(Sp), {
						key: 0,
						"as-child": ""
					}, {
						default: z(() => [q("p", Ey, I(n.message), 1)]),
						_: 1
					})) : X("", !0)], !0)])])]), v.value.length || e.$slots.actions ? (W(), G("div", Dy, [H(e.$slots, "actions", F(Y({
						close: l,
						actions: v.value
					})), () => [q("div", { class: P(y.value ? "" : "flex justify-end gap-2") }, [(W(!0), G(U, null, ra(v.value, (e) => (W(), K(R(vy), Z({
						key: e.label,
						class: y.value ? "w-full" : "",
						disabled: e.disabled
					}, { ref_for: !0 }, e), {
						default: z(() => [fs(I(e.label), 1)]),
						_: 2
					}, 1040, ["class", "disabled"]))), 128))], 2)], !0)])) : X("", !0)], 64)), n.showCloseButton && !b.value && !n.bare ? (W(), K(R(Rf), {
						key: 2,
						"as-child": ""
					}, {
						default: z(() => [J(R(vy), {
							class: "absolute right-4 top-4 z-10",
							variant: "ghost",
							label: "Close"
						}, {
							icon: z(() => [...t[5] ||= [q("span", { class: "lucide-x size-4 text-ink-gray-9" }, null, -1)]]),
							_: 1
						})]),
						_: 1
					})) : X("", !0)]),
					_: 3
				}, 8, ["class"])], 14, yy)], 2)]),
				_: 3
			}, 8, ["to"])]),
			_: 3
		}, 8, ["open"]));
	}
}), [["__scopeId", "data-v-83aeaf30"]]);
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/useId.ts
function ky() {
	return "frappe-ui-" + ei();
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/resolvePropValue.ts
function Ay(e, t, n, r) {
	return t !== void 0 && Object.prototype.hasOwnProperty.call(e, t) ? e[t] : (jy(e, t, n, r), e[n]);
}
function jy(e, t, n, { component: r, prop: i }) {}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/errorLines.ts
function My(e) {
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
function Ny(e, t = {}) {
	let n = ky(), r = Q(() => e.id ?? n), i = Q(() => `${r.value}-label`), a = Q(() => `${r.value}-description`), o = Q(() => `${r.value}-error`), s = Q(() => My(e.error)), c = Q(() => s.value.length > 0), l = Q(() => !!e.description && !c.value), u = hy(), d = Q(() => (u.value, l.value || !!t.hasDescriptionSlot?.())), f = Q(() => {
		let e = [];
		return d.value && e.push(a.value), c.value && e.push(o.value), e.length ? e.join(" ") : void 0;
	});
	return {
		inputId: r,
		labelId: i,
		descriptionId: a,
		errorMessageId: o,
		labelledBy: Q(() => (u.value, e.label || t.hasLabelSlot?.() ? i.value : void 0)),
		describedBy: f,
		hasError: c,
		errorLines: s,
		showDescription: l,
		rendersDescription: d,
		dataAttrs: Q(() => {
			let n = t.size?.(), r = t.variant?.(), i = t.disabled?.(), a = t.state?.(), o = { "data-state": c.value ? "invalid" : a ?? "valid" };
			return n && (o["data-size"] = n), r && (o["data-variant"] = r), i && (o["data-disabled"] = "true"), e.required && (o["data-required"] = "true"), o;
		})
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/InputLabeling/RequiredIndicator.vue
var Py = /* @__PURE__ */ V({
	__name: "RequiredIndicator",
	props: { required: { type: Boolean } },
	setup(e) {
		return (t, n) => e.required ? (W(), G(U, { key: 0 }, [n[0] ||= q("span", {
			class: "text-ink-red-5 select-none",
			"aria-hidden": "true"
		}, "*", -1), n[1] ||= q("span", { class: "sr-only" }, "(required)", -1)], 64)) : X("", !0);
	}
}), Fy = ["id", "for"], Iy = /* @__PURE__ */ V({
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
		let t = e, n = Q(() => ["block text-sm leading-tighter", t.disabled ? "text-ink-gray-4" : t.color === "gray-7" ? "text-ink-gray-7" : "text-ink-gray-6"]);
		return (t, r) => e.label || t.$slots.default ? (W(), G("label", {
			key: 0,
			id: e.id,
			for: e.forId,
			"data-slot": "label",
			class: P(n.value)
		}, [t.$slots.default ? H(t.$slots, "default", {
			key: 0,
			required: !!e.required
		}) : (W(), G(U, { key: 1 }, [fs(I(e.label) + " ", 1), J(Py, { required: e.required }, null, 8, ["required"])], 64))], 10, Fy)) : X("", !0);
	}
}), Ly = ["id"], Ry = /* @__PURE__ */ V({
	__name: "InputDescription",
	props: {
		id: {},
		description: {},
		disabled: { type: Boolean }
	},
	setup(e) {
		return (t, n) => t.$slots.default || e.description ? (W(), G("p", {
			key: 0,
			id: e.id,
			"data-slot": "description",
			class: P(["text-p-sm", e.disabled ? "text-ink-gray-4" : "text-ink-gray-6"])
		}, [H(t.$slots, "default", {}, () => [fs(I(e.description), 1)])], 10, Ly)) : X("", !0);
	}
}), zy = ["id"], By = /* @__PURE__ */ V({
	__name: "InputError",
	props: {
		id: {},
		lines: {}
	},
	setup(e) {
		return (t, n) => e.lines.length ? (W(), G("div", {
			key: 0,
			id: e.id,
			"data-slot": "error",
			role: "alert",
			class: "text-p-sm whitespace-pre-line text-ink-red-5"
		}, I(e.lines.join("\n")), 9, zy)) : X("", !0);
	}
}), Vy = /* @__PURE__ */ V({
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
		return (t, n) => e.enabled ? (W(), G("div", {
			key: 0,
			class: P(e.wrapperClass),
			style: ue(e.wrapperStyle)
		}, [H(t.$slots, "default")], 6)) : H(t.$slots, "default", { key: 1 });
	}
}), Hy = [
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
], Uy = "sm", Wy = /* @__PURE__ */ V({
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
		}, c = n, l = gy();
		ya();
		let u = ba(), d = Q(() => Object.fromEntries(Object.entries(u).filter(([e]) => e !== "class" && e !== "style"))), { inputId: f, labelId: p, descriptionId: m, errorMessageId: h, describedBy: g, hasError: _, errorLines: v, showDescription: y, dataAttrs: b } = Ny(r, {
			size: () => r.size,
			variant: () => r.variant,
			disabled: () => r.disabled,
			hasLabelSlot: () => !!l.label,
			hasDescriptionSlot: () => !!l.description
		}), x = Q(() => !!(r.label || r.description || _.value || l.label || l.description)), S = /* @__PURE__ */ L(null);
		function C(e) {
			S.value?.focus(e);
		}
		t({
			focus: C,
			get inputElement() {
				return S.value;
			}
		});
		let w = Q(() => r.disabled ? "text-ink-gray-5" : "text-ink-gray-8"), T = Q(() => {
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
			}, t = Ay(a, r.size, Uy, i), n = Ay(e, r.size, Uy, i), o = r.disabled ? "disabled" : r.variant;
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
		}), E = Q(() => Ay(o, r.size, Uy, i)), D = Q(() => Ay(s, r.size, Uy, i)), O = (e) => {
			c("update:modelValue", e);
		};
		r.debounce && (O = Cu(O, r.debounce));
		let k = (e) => {
			O(e.target.value);
		};
		return (t, n) => (W(), K(Vy, {
			enabled: x.value,
			"wrapper-class": ["space-y-1.5", R(u).class],
			"wrapper-style": R(u).style
		}, {
			default: z(() => [
				r.label || t.$slots.label ? (W(), K(Iy, {
					key: 0,
					id: R(p),
					"for-id": R(f),
					label: r.label,
					required: r.required
				}, ia({ _: 2 }, [t.$slots.label ? {
					name: "default",
					fn: z((e) => [H(t.$slots, "label", F(Y(e)))]),
					key: "0"
				} : void 0]), 1032, [
					"id",
					"for-id",
					"label",
					"required"
				])) : X("", !0),
				q("div", {
					class: P(["relative flex items-center", x.value ? null : R(u).class]),
					style: ue(x.value ? null : R(u).style)
				}, [
					t.$slots.prefix ? (W(), G("div", {
						key: 0,
						class: P([
							"absolute inset-y-0 start-0 flex items-center",
							w.value,
							R(E)
						])
					}, [H(t.$slots, "prefix")], 2)) : X("", !0),
					q("input", Z({
						ref_key: "inputRef",
						ref: S,
						type: e.type,
						placeholder: e.placeholder,
						class: T.value,
						disabled: e.disabled,
						id: R(f),
						value: e.modelValue,
						required: e.required,
						"aria-required": e.required || void 0,
						"aria-invalid": R(_) || void 0,
						"aria-errormessage": R(_) ? R(h) : void 0,
						"aria-describedby": R(g),
						"data-slot": "control",
						autocomplete: "off"
					}, {
						...R(b),
						...d.value
					}, {
						onInput: n[0] ||= (...e) => R(k) && R(k)(...e),
						onChange: n[1] ||= (...e) => R(k) && R(k)(...e)
					}), null, 16, Hy),
					t.$slots.suffix ? (W(), G("div", {
						key: 1,
						class: P([
							"absolute inset-y-0 end-0 flex items-center",
							w.value,
							R(D)
						])
					}, [H(t.$slots, "suffix")], 2)) : X("", !0)
				], 6),
				R(y) || t.$slots.description ? (W(), K(Ry, {
					key: 1,
					id: R(m),
					description: r.description
				}, {
					default: z(() => [t.$slots.description ? H(t.$slots, "description", { key: 0 }) : X("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : X("", !0),
				R(_) ? (W(), K(By, {
					key: 2,
					id: R(h),
					lines: R(v)
				}, null, 8, ["id", "lines"])) : X("", !0)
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
function Gy(e, t) {
	function n(n) {
		return n.value === "" ? `${t}${un(e).indexOf(n)}` : n.value;
	}
	function r(t) {
		return un(e).find((e) => n(e) === t)?.value ?? t;
	}
	return {
		toInternal: n,
		toExternal: r
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/vnode.ts
function Ky(e) {
	return e == null || typeof e == "boolean" ? [] : Array.isArray(e) ? e : [e];
}
function qy(e) {
	return Ky(e).some((e) => e == null || typeof e == "boolean" ? !1 : Array.isArray(e) ? qy(e) : typeof e == "string" ? e.trim().length > 0 : typeof e == "number" ? !0 : !as(e) || e.type === Zo ? !1 : e.type === Xo ? String(e.children ?? "").trim().length > 0 : e.type !== U || qy(e.children));
}
function Jy(e) {
	for (let t of Ky(e)) {
		if (Array.isArray(t)) {
			let e = Jy(t);
			if (e) return e;
			continue;
		}
		if (as(t) && t.type !== Zo) {
			if (t.type === Xo) {
				if (String(t.children ?? "").trim().length > 0) return t;
				continue;
			}
			if (t.type === U) {
				let e = Jy(t.children);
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
var Yy = {
	key: 0,
	"data-slot": "item-prefix",
	class: "flex shrink-0 items-center justify-center"
}, Xy = {
	"data-slot": "item-label",
	class: "min-w-0 flex-1 leading-tighter"
}, Zy = {
	key: 1,
	"data-slot": "item-suffix",
	class: "flex shrink-0 items-center justify-center"
}, Qy = /* @__PURE__ */ V({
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
		let t = e, n = Q(() => t.active || t.selected), r = {
			xs: "min-h-6 px-1.5 py-1 text-xs",
			sm: "min-h-7 px-2 py-1.5 text-base",
			md: "min-h-8 px-2.5 py-1.5 text-base",
			lg: "min-h-10 px-3 py-2 text-lg"
		}, i = Q(() => Ay(r, t.size, "sm", {
			component: "ItemListRow",
			prop: "size"
		})), a = Q(() => t.disabled ? "cursor-not-allowed text-ink-gray-4" : n.value ? "bg-surface-gray-3 text-ink-gray-8" : "text-ink-gray-7");
		return (t, r) => (W(), K($i(e.as), {
			"data-slot": "item-list-row",
			"data-size": e.size,
			"data-state": n.value ? "active" : "inactive",
			"data-disabled": e.disabled ? "" : void 0,
			class: P([
				"flex w-full items-center gap-2 rounded-4 transition-colors",
				i.value,
				a.value
			])
		}, {
			default: z(() => [
				R(qy)(t.$slots.prefix?.()) ? (W(), G("div", Yy, [H(t.$slots, "prefix")])) : X("", !0),
				q("div", Xy, [H(t.$slots, "label", {}, () => [H(t.$slots, "default")])]),
				R(qy)(t.$slots.suffix?.()) ? (W(), G("div", Zy, [H(t.$slots, "suffix")])) : X("", !0)
			]),
			_: 3
		}, 8, [
			"data-size",
			"data-state",
			"data-disabled",
			"class"
		]));
	}
}), $y = {
	key: 1,
	class: "inline-flex size-4 shrink-0 items-center justify-center text-base leading-none",
	"aria-hidden": "true"
}, eb = /* @__PURE__ */ V({
	__name: "OptionIcon",
	props: { icon: {} },
	setup(e) {
		return (t, n) => R(dy)(e.icon) ? (W(), G("span", {
			key: 0,
			class: P([e.icon, "size-4 shrink-0 text-ink-gray-6"]),
			"aria-hidden": "true"
		}, null, 2)) : R(fy)(e.icon) ? (W(), G("span", $y, I(e.icon), 1)) : e.icon && typeof e.icon != "string" ? (W(), K($i(e.icon), {
			key: 2,
			class: "size-4 shrink-0 text-ink-gray-6",
			"aria-hidden": "true"
		})) : X("", !0);
	}
}), tb = ["data-state"], nb = "overflow-hidden rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5 will-change-[opacity]", rb = /* @__PURE__ */ V({
	__name: "PopoverPanel",
	props: { state: {} },
	setup(e) {
		return (t, n) => (W(), G("div", {
			"data-slot": "content-body",
			"data-panel": "",
			"data-motion": "instant",
			"data-state": e.state,
			class: P(nb)
		}, [H(t.$slots, "default")], 8, tb));
	}
}), ib = "sm", ab = {
	component: "Select / Combobox / MultiSelect",
	prop: "size"
}, ob = {
	xs: "min-h-6 rounded-3 px-1.5",
	sm: "min-h-7 rounded-4 px-2",
	md: "min-h-8 rounded-4 px-2.5",
	lg: "min-h-10 rounded-5 px-3"
}, sb = {
	xs: "text-xs",
	sm: "text-base",
	md: "text-base",
	lg: "text-lg"
}, cb = {
	xs: "min-h-6",
	sm: "min-h-7",
	md: "min-h-8",
	lg: "min-h-10"
};
function lb(e) {
	return Ay(ob, e, ib, ab);
}
function ub(e) {
	return Ay(sb, e, ib, ab);
}
function db(e) {
	return Ay(cb, e, ib, ab);
}
function fb(e) {
	return Ay(pb, e, ib, ab);
}
var pb = {
	xs: "xs",
	sm: "sm",
	md: "md",
	lg: "lg"
};
function mb(e, t) {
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
var hb = "relative inline-flex items-center gap-2 text-left text-ink-gray-7 transition-[background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[state=open]:focus-ring", gb = "relative inline-flex items-center gap-2 text-left text-ink-gray-7 outline-none transition-[background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-within:focus-ring data-[state=open]:focus-ring", _b = "select-none rounded-4 border-0 text-base text-ink-gray-9 transition-colors duration-100 ease-out data-[disabled]:text-ink-gray-4 data-[highlighted]:bg-surface-alpha-gray-2 data-[state=checked]:bg-surface-gray-3 data-[highlighted]:data-[state=checked]:bg-surface-gray-4";
function vb(e, t) {
	let n = t.toLowerCase();
	return !n || e.label.toLowerCase().includes(n) || String(e.value).toLowerCase().includes(n);
}
function yb(e, t) {
	if (Array.isArray(e.options)) return e.options;
	let n = Array.isArray(e.items) ? "uses `items`. That key was renamed to `options` when `Autocomplete` was removed in 1.0.0 — rename it: `{ group, items }` → `{ group, options }`." : "needs an `options` array.";
	throw TypeError(`[${t}] grouped option "${e.group}" ${n}`);
}
function bb(e, t) {
	return { ...e ?? {} };
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Select/utils.ts
var xb = "__frappe_ui_select_empty__", Sb = {
	xs: "px-1.5",
	sm: "px-2",
	md: "px-2.5",
	lg: "px-3"
};
function Cb(e) {
	return Ay(Sb, e, "sm", {
		component: "Select",
		prop: "size"
	});
}
function wb(e, t) {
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
var Tb = "relative inline-flex items-center gap-2 text-left transition-[background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[state=open]:outline-none text-ink-gray-7 data-[placeholder]:text-ink-gray-4 data-[disabled]:text-ink-gray-4", Eb = { class: "grid min-w-0 text-left truncate" }, Db = ["data-width-text"], Ob = {
	key: 0,
	"data-slot": "empty",
	class: "px-2 py-1.5 text-base text-ink-gray-5"
}, kb = { class: "truncate leading-tighter" }, Ab = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, jb = {
	key: 0,
	"data-slot": "footer"
}, Mb = /*#__PURE__*/ sy(/* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "Select",
	props: /*@__PURE__*/ wa({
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
		let n = Ka(e, "modelValue"), r = Ka(e, "open"), i = e, a = Qv(() => i.portalTo), o = ba(), s = gy(), c = ni("trigger"), l = Q(() => i.side !== void 0 || i.align !== void 0 || i.offset !== void 0), u = Q(() => i.side ?? "bottom"), d = Q(() => i.align ?? "start"), f = Q(() => i.offset ?? 4), { inputId: p, labelId: m, descriptionId: h, errorMessageId: g, describedBy: _, hasError: v, errorLines: y, showDescription: b } = Ny(i, {
			size: () => i.size,
			variant: () => i.variant,
			disabled: () => i.disabled,
			hasLabelSlot: () => !!s.label,
			hasDescriptionSlot: () => !!s.description
		}), x = Q(() => !!(i.label || i.description || v.value || s.label || s.description)), S = ["name", "autocomplete"], C = Q(() => {
			let e = Object.fromEntries(S.filter((e) => e in o).map((e) => [e, o[e]]));
			return i.required && (e.required = !0), e;
		}), w = Q(() => {
			let { class: e, style: t, name: n, autocomplete: r, ...i } = o;
			return i;
		}), T = Q(() => fb(i.size)), E = Q(() => db(i.size)), D = Q(() => Cb(i.size)), O = Q(() => [
			Tb,
			lb(i.size),
			ub(i.size),
			wb(i.variant, !!i.disabled)
		]);
		function k(e) {
			if (!e) return null;
			let t = typeof e == "string" ? {
				label: e,
				value: e
			} : e;
			return t.value === void 0 || t.value === null ? null : t;
		}
		let A = Q(() => (i.options || []).map(k).filter((e) => !!e)), { toInternal: j, toExternal: M } = Gy(A, xb), ee = Q(() => A.value.map((e) => ({
			option: e,
			internalValue: j(e)
		})));
		function te(e) {
			if (e === null) return;
			if (e !== "") return e;
			let t = A.value.find((e) => e.value === "");
			return t ? j(t) : e;
		}
		function ne(e) {
			return e === void 0 ? null : M(e);
		}
		let N = Q(() => n.value ?? null), re = Q({
			get: () => te(N.value),
			set: (e) => {
				n.value = ne(e);
			}
		}), ie = Q(() => A.value.find((e) => e.value === N.value) ?? null);
		function ae() {
			n.value = null;
		}
		function oe(e) {
			i.disabled && e || (r.value = e);
		}
		function se() {
			oe(!1);
		}
		function ce(e) {
			c.value?.$el?.focus(e);
		}
		let le = Q(() => ({
			open: r.value,
			disabled: !!i.disabled,
			selectedOption: ie.value,
			clear: ae,
			setOpen: oe,
			close: se
		}));
		function ue(e) {
			return e === "" || e == null;
		}
		let de = Q(() => ie.value ? ue(ie.value.value) && ue(ie.value.label) : !1), fe = Q(() => de.value ? i.placeholder : ie.value?.label || ""), pe = Q(() => fe.value || i.placeholder);
		function me(e) {
			return e.slot ? `item-${e.slot}` : void 0;
		}
		function he(e) {
			let t = me(e);
			return !!(t && s[t]);
		}
		function ge(e) {
			return {
				item: e,
				selected: e.value === N.value
			};
		}
		function _e(e, t) {
			return `${t}:${typeof e.value}:${String(e.value)}`;
		}
		return t({
			clear: ae,
			focus: ce
		}), (t, n) => (W(), K(R(Vy), {
			enabled: x.value,
			"wrapper-class": ["space-y-1.5", R(o).class],
			"wrapper-style": R(o).style
		}, {
			default: z(() => [
				e.label || t.$slots.label ? (W(), K(R(Iy), {
					key: 0,
					id: R(m),
					"for-id": R(p),
					label: e.label,
					required: e.required
				}, ia({ _: 2 }, [t.$slots.label ? {
					name: "default",
					fn: z((e) => [H(t.$slots, "label", F(Y(e)), void 0, !0)]),
					key: "0"
				} : void 0]), 1032, [
					"id",
					"for-id",
					"label",
					"required"
				])) : X("", !0),
				J(R(uv), Z({
					modelValue: re.value,
					"onUpdate:modelValue": n[0] ||= (e) => re.value = e,
					open: r.value,
					"onUpdate:open": n[1] ||= (e) => r.value = e
				}, C.value), {
					default: z(() => [J(R(kv), Z({
						id: R(p),
						ref: "trigger",
						"data-slot": "trigger"
					}, w.value, {
						class: [
							O.value,
							x.value ? "w-full" : null,
							x.value ? null : R(o).class
						],
						style: x.value ? null : R(o).style,
						disabled: e.disabled,
						"aria-invalid": R(v) || void 0,
						"aria-errormessage": R(v) ? R(g) : void 0,
						"aria-describedby": R(_),
						"aria-required": e.required || void 0,
						"data-invalid": R(v) ? "true" : void 0,
						"data-required": e.required ? "true" : void 0
					}), {
						default: z(() => [t.$slots.trigger ? (W(), G(U, { key: 0 }, [H(t.$slots, "trigger", F(Y(le.value)), void 0, !0), q("div", {
							class: P(["pointer-events-none absolute inset-0 flex items-center overflow-hidden", D.value]),
							"aria-hidden": "true"
						}, [J(R(Av), {
							placeholder: e.placeholder,
							class: P(["max-w-full truncate leading-tighter opacity-0", { "text-ink-gray-4": de.value }])
						}, {
							default: z(() => [ie.value ? (W(), G(U, { key: 0 }, [fs(I(de.value ? e.placeholder : ie.value.label), 1)], 64)) : X("", !0)]),
							_: 1
						}, 8, ["placeholder", "class"])], 2)], 64)) : (W(), G(U, { key: 1 }, [
							ie.value && R(s)["item-prefix"] ? H(t.$slots, "item-prefix", F(Z({ key: 0 }, ge(ie.value))), void 0, !0) : ie.value?.icon ? (W(), K(eb, {
								key: 1,
								icon: ie.value.icon
							}, null, 8, ["icon"])) : H(t.$slots, "prefix", F(Z({ key: 2 }, le.value)), void 0, !0),
							q("div", Eb, [J(R(Av), {
								placeholder: e.placeholder,
								class: P(["col-start-1 row-start-1 max-w-full truncate leading-tighter", { "text-ink-gray-4": de.value }])
							}, {
								default: z(() => [ie.value ? (W(), G(U, { key: 0 }, [fs(I(de.value ? e.placeholder : ie.value.label), 1)], 64)) : X("", !0)]),
								_: 1
							}, 8, ["placeholder", "class"]), q("span", {
								"aria-hidden": "true",
								class: "select-trigger-sizer col-start-1 row-start-1",
								"data-width-text": pe.value
							}, null, 8, Db)]),
							H(t.$slots, "suffix", F(Y(le.value)), () => [n[2] ||= q("span", {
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
					]), J(R(Ov), { to: R(a) }, {
						default: z(() => [J(R(Sv), {
							"data-slot": "content",
							class: P(["z-[100] origin-[var(--reka-select-content-transform-origin)]", l.value ? "min-w-[--reka-select-trigger-width]" : null]),
							position: l.value ? "popper" : "item-aligned",
							side: u.value,
							align: d.value,
							"side-offset": f.value
						}, {
							default: z(() => [J(rb, { class: "flex flex-col" }, {
								default: z(() => [J(R(jv), { class: "flex min-h-0 flex-col p-1" }, {
									default: z(() => [A.value.length ? (W(!0), G(U, { key: 1 }, ra(ee.value, (e, r) => (W(), K(R(Tv), {
										key: _e(e.option, r),
										disabled: e.option.disabled,
										value: e.internalValue,
										"data-slot": "item",
										class: P([R(_b), E.value])
									}, {
										default: z(() => [R(s).item && !he(e.option) ? (W(), K(R(Dv), {
											key: 0,
											as: "div",
											class: "w-full min-w-0"
										}, {
											default: z(() => [H(t.$slots, "item", Z({ ref_for: !0 }, ge(e.option)), void 0, !0)]),
											_: 2
										}, 1024)) : (W(), K(Qy, {
											key: 1,
											size: T.value,
											selected: e.option.value === N.value,
											disabled: e.option.disabled
										}, {
											prefix: z(() => [R(s)["item-prefix"] ? H(t.$slots, "item-prefix", Z({
												key: 0,
												ref_for: !0
											}, ge(e.option)), void 0, !0) : e.option.icon ? (W(), K(eb, {
												key: 1,
												icon: e.option.icon
											}, null, 8, ["icon"])) : X("", !0)]),
											label: z(() => [J(R(Dv), {
												as: "div",
												class: "min-w-0"
											}, {
												default: z(() => [he(e.option) ? H(t.$slots, me(e.option), Z({
													key: 0,
													ref_for: !0
												}, ge(e.option)), void 0, !0) : H(t.$slots, "item-label", Z({
													key: 1,
													ref_for: !0
												}, ge(e.option)), () => [q("div", kb, I(e.option.label), 1), e.option.description ? (W(), G("div", Ab, I(e.option.description), 1)) : X("", !0)], !0)]),
												_: 2
											}, 1024)]),
											suffix: z(() => [H(t.$slots, "item-suffix", Z({ ref_for: !0 }, ge(e.option)), void 0, !0), J(R(Ev), { class: "ml-1 inline-flex items-center justify-center" }, {
												default: z(() => [...n[3] ||= [q("span", { class: "lucide-check size-4 text-ink-gray-6" }, null, -1)]]),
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
									]))), 128)) : (W(), G("div", Ob, [H(t.$slots, "empty", {}, () => [fs(I(e.emptyText), 1)], !0)]))]),
									_: 3
								}), t.$slots.footer ? (W(), G("div", jb, [H(t.$slots, "footer", F(Y(le.value)), void 0, !0)])) : X("", !0)]),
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
				R(b) || t.$slots.description ? (W(), K(R(Ry), {
					key: 1,
					id: R(h),
					description: e.description
				}, {
					default: z(() => [t.$slots.description ? H(t.$slots, "description", { key: 0 }, void 0, !0) : X("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : X("", !0),
				R(v) ? (W(), K(R(By), {
					key: 2,
					id: R(g),
					lines: R(y)
				}, null, 8, ["id", "lines"])) : X("", !0)
			]),
			_: 3
		}, 8, [
			"enabled",
			"wrapper-class",
			"wrapper-style"
		]));
	}
}), [["__scopeId", "data-v-0c2baf67"]]), Nb = [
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
], Pb = "sm", Fb = /* @__PURE__ */ V({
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
		}, s = n, c = ba(), l = gy(), u = /* @__PURE__ */ L(null);
		ya();
		let { inputId: d, labelId: f, descriptionId: p, errorMessageId: m, describedBy: h, hasError: g, errorLines: _, showDescription: v, rendersDescription: y, dataAttrs: b } = Ny(r, {
			size: () => r.size,
			variant: () => r.variant,
			disabled: () => r.disabled,
			hasLabelSlot: () => !!l.label,
			hasDescriptionSlot: () => !!l.description
		}), x = Q(() => !!(r.label || l.label || y.value || g.value)), S = Q(() => Object.fromEntries(Object.entries(c).filter(([e]) => e !== "class" && e !== "style"))), C = Q(() => {
			let e = Ay(a, r.size, Pb, i), t = Ay(o, r.size, Pb, i), n = r.disabled ? "disabled" : r.variant;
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
		r.debounce && (w = Cu(w, r.debounce));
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
		}), (t, n) => (W(), K(Vy, {
			enabled: x.value,
			"wrapper-class": ["space-y-1.5", R(c).class],
			"wrapper-style": R(c).style
		}, {
			default: z(() => [
				r.label || t.$slots.label ? (W(), K(Iy, {
					key: 0,
					id: R(f),
					"for-id": R(d),
					label: r.label,
					required: r.required
				}, ia({ _: 2 }, [t.$slots.label ? {
					name: "default",
					fn: z((e) => [H(t.$slots, "label", F(Y(e)))]),
					key: "0"
				} : void 0]), 1032, [
					"id",
					"for-id",
					"label",
					"required"
				])) : X("", !0),
				q("textarea", Z({
					ref_key: "textareaRef",
					ref: u,
					placeholder: e.placeholder,
					class: [C.value, x.value ? null : R(c).class],
					style: x.value ? null : R(c).style,
					disabled: e.disabled,
					id: R(d),
					value: e.modelValue,
					rows: e.rows,
					required: e.required,
					"aria-required": e.required || void 0,
					"aria-invalid": R(g) || void 0,
					"aria-errormessage": R(g) ? R(m) : void 0,
					"aria-describedby": R(h),
					"data-slot": "control"
				}, {
					...R(b),
					...S.value
				}, {
					onInput: n[0] ||= (...e) => R(T) && R(T)(...e),
					onChange: n[1] ||= (...e) => R(T) && R(T)(...e)
				}), null, 16, Nb),
				R(v) || t.$slots.description ? (W(), K(Ry, {
					key: 1,
					id: R(p),
					description: r.description
				}, {
					default: z(() => [t.$slots.description ? H(t.$slots, "description", { key: 0 }) : X("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : X("", !0),
				R(g) ? (W(), K(By, {
					key: 2,
					id: R(m),
					lines: R(_)
				}, null, 8, ["id", "lines"])) : X("", !0)
			]),
			_: 3
		}, 8, [
			"enabled",
			"wrapper-class",
			"wrapper-style"
		]));
	}
}), Ib = { class: "inline-flex items-center gap-2 rounded-4 transition" }, Lb = [
	"disabled",
	"id",
	"checked",
	"indeterminate",
	"required",
	"aria-required",
	"aria-invalid",
	"aria-errormessage",
	"aria-describedby"
], Rb = {
	key: 0,
	class: "ps-[1.35rem] mt-1"
}, zb = /* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "Checkbox",
	props: /*@__PURE__*/ wa({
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
		let n = e, r = Ka(e, "modelValue"), i = ba(), a = Q(() => Object.fromEntries(Object.entries(i).filter(([e]) => e !== "class" && e !== "style"))), o = Q(() => !!r.value), s = /* @__PURE__ */ L(null);
		yr(() => {
			s.value && (s.value.indeterminate = n.indeterminate);
		});
		function c(e) {
			r.value = e.target.checked;
		}
		t({ focus: (e) => s.value?.focus(e) }), ya();
		let l = gy(), { inputId: u, labelId: d, descriptionId: f, errorMessageId: p, describedBy: m, hasError: h, errorLines: g, showDescription: _, rendersDescription: v, dataAttrs: y } = Ny(n, {
			size: () => n.size,
			disabled: () => n.disabled,
			state: () => n.indeterminate ? "indeterminate" : o.value ? "checked" : "unchecked",
			hasLabelSlot: () => !!l.label,
			hasDescriptionSlot: () => !!l.description
		}), b = Q(() => ["select-none", n.disabled ? "cursor-not-allowed" : "cursor-pointer"]), x = Q(() => {
			if (!n.padded) return;
			let e = v.value || h.value, t = ["group rounded-4 transition-colors", e ? n.size === "md" ? "px-3 py-2" : "px-1.5 py-1.5" : n.size === "md" ? "h-8 px-3" : n.size === "sm" ? "h-7 px-1.5" : "h-6 px-1.5"];
			return e || t.push("justify-center"), t.push(n.disabled ? "cursor-not-allowed" : "cursor-pointer hover:bg-surface-gray-3 active:bg-surface-gray-4 [&:has(:focus-visible)]:ring-2 [&:has(:focus-visible)]:ring-outline-gray-3"), t;
		}), S = (e) => {
			if (!n.padded || n.disabled) return;
			let t = e.target;
			t.closest("[data-slot=\"control\"]") || t.closest("[data-slot=\"label\"]") || (r.value = !o.value);
		}, C = Q(() => {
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
		return (t, r) => (W(), G("div", {
			class: P(["flex-col", [
				n.padded ? "flex" : "inline-flex",
				x.value,
				R(i).class
			]]),
			style: ue(R(i).style),
			onClick: S
		}, [q("div", Ib, [q("input", Z({
			ref_key: "inputRef",
			ref: s,
			class: ["rounded-1 mt-[1px]", C.value],
			type: "checkbox",
			disabled: e.disabled,
			id: R(u),
			checked: o.value,
			indeterminate: e.indeterminate,
			required: e.required,
			"aria-required": e.required || void 0,
			"aria-invalid": R(h) || void 0,
			"aria-errormessage": R(h) ? R(p) : void 0,
			"aria-describedby": R(m),
			"data-slot": "control"
		}, {
			...R(y),
			...a.value
		}, { onChange: c }), null, 16, Lb), n.label || t.$slots.label ? (W(), K(Iy, {
			key: 0,
			id: R(d),
			"for-id": R(u),
			label: n.label,
			required: n.required,
			color: "gray-7",
			disabled: n.disabled,
			class: P(b.value)
		}, ia({ _: 2 }, [t.$slots.label ? {
			name: "default",
			fn: z((e) => [H(t.$slots, "label", F(Y(e)))]),
			key: "0"
		} : void 0]), 1032, [
			"id",
			"for-id",
			"label",
			"required",
			"disabled",
			"class"
		])) : X("", !0)]), R(_) || R(h) || t.$slots.description ? (W(), G("div", Rb, [R(_) || t.$slots.description ? (W(), K(Ry, {
			key: 0,
			id: R(f),
			description: n.description,
			disabled: n.disabled
		}, {
			default: z(() => [t.$slots.description ? H(t.$slots, "description", { key: 0 }) : X("", !0)]),
			_: 3
		}, 8, [
			"id",
			"description",
			"disabled"
		])) : X("", !0), R(h) ? (W(), K(By, {
			key: 1,
			id: R(p),
			lines: R(g)
		}, null, 8, ["id", "lines"])) : X("", !0)])) : X("", !0)], 6));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/shared/selection/createItemSlotRender.ts
function Bb(e) {
	return /* @__PURE__ */ V({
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
var Vb = "__frappe_ui_combobox_empty__:";
function Hb(e) {
	return typeof e == "object" && !!e && "group" in e;
}
function Ub(e) {
	return e.type === "custom";
}
function Wb(e) {
	return e.type === "option";
}
function Gb(e) {
	return e ? typeof e == "string" ? {
		type: "option",
		label: e,
		value: e,
		resolvedSlots: {}
	} : e.type === "custom" ? {
		...e,
		type: "custom",
		resolvedSlots: bb(e.slots, "Combobox")
	} : e.value === void 0 || e.value === null ? null : {
		...e,
		type: "option",
		resolvedSlots: bb(e.slots, "Combobox")
	} : null;
}
function Kb(e) {
	let t = [], n = [], r = () => {
		n.length && (t.push({
			key: `__ungrouped__${t.length}`,
			group: "",
			hideLabel: !0,
			options: n
		}), n = []);
	};
	return e.forEach((e, i) => {
		if (Hb(e)) {
			r();
			let n = yb(e, "Combobox").map(Gb).filter((e) => !!e);
			if (!n.length) return;
			t.push({
				key: e.key ?? `group-${i}`,
				group: e.group,
				hideLabel: e.hideLabel,
				options: n
			});
			return;
		}
		let a = Gb(e);
		a && n.push(a);
	}), r(), t;
}
function qb(e, t) {
	return vb(e, t);
}
function Jb(e, t) {
	return !e.condition || e.condition(Xb(t));
}
function Yb(e, t) {
	return e.condition || !t ? !0 : e.label.toLowerCase().includes(t.toLowerCase());
}
function Xb(e) {
	return { query: e };
}
var Zb = "min-w-0 flex-1 border-0 bg-transparent p-0 text-ink-gray-8 outline-none ring-0 placeholder:text-ink-gray-4 focus:border-0 focus:outline-none focus:ring-0", Qb = {
	key: 0,
	"data-slot": "loading",
	class: "flex items-center gap-2 px-2 py-1.5 text-base text-ink-gray-5"
}, $b = {
	key: 0,
	"data-slot": "empty",
	class: "px-2 py-1.5 text-base text-ink-gray-5"
}, ex = {
	key: 3,
	class: "min-w-0"
}, tx = { class: "truncate leading-tighter" }, nx = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, rx = /*#__PURE__*/ sy(/* @__PURE__ */ V({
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
		let n = e, r = t, i = Bb("ComboboxItemSlotRender");
		function a(e) {
			return Wb(e) && e.value === n.model;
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
			return Wb(e) ? e.value : e.key;
		}
		let { toInternal: d } = Gy(() => n.allSelectableOptions, Vb);
		function f(e) {
			return Wb(e) ? d(e) : e.key;
		}
		function p(e) {
			return Wb(e) ? `${e.label} ${e.value}`.trim() : e.label;
		}
		function m(e, t) {
			Ub(e) && r("selectCustom", e, t);
		}
		return (t, n) => (W(), K(R(i_), { class: "flex max-h-60 flex-col overflow-auto p-1" }, {
			default: z(() => [e.loading ? (W(), G("div", Qb, [J(R(cy), { class: "size-4" }), n[0] ||= q("span", null, "Loading...", -1)])) : (W(), G(U, { key: 1 }, [e.showEmpty ? (W(), G("div", $b, [e.slotFns.empty ? (W(), K($i(R(i)), {
				key: 0,
				render: e.slotFns.empty,
				"slot-props": { query: e.query }
			}, null, 8, ["render", "slot-props"])) : (W(), G(U, { key: 1 }, [fs(I(e.emptyText), 1)], 64))])) : (W(!0), G(U, { key: 1 }, ra(e.groups, (t, r) => (W(), K(R(Xg), {
				key: l(t, r),
				"data-slot": "group",
				class: "flex flex-col"
			}, {
				default: z(() => [t.group && !t.hideLabel ? (W(), K(R(e_), {
					key: 0,
					"data-slot": "group-label",
					class: "flex h-7 items-center px-2 text-sm-medium leading-tighter text-ink-gray-4"
				}, {
					default: z(() => [e.slotFns["group-label"] ? (W(), K($i(R(i)), {
						key: 0,
						render: e.slotFns["group-label"],
						"slot-props": { group: t }
					}, null, 8, ["render", "slot-props"])) : (W(), G(U, { key: 1 }, [fs(I(t.group), 1)], 64))]),
					_: 2
				}, 1024)) : X("", !0), (W(!0), G(U, null, ra(t.options, (t) => (W(), K(R(Qg), {
					key: u(t),
					value: f(t),
					disabled: t.disabled,
					"text-value": p(t),
					"data-slot": "item",
					"data-size": e.size,
					"data-state": R(Wb)(t) ? a(t) ? "checked" : "unchecked" : void 0,
					class: P([R(_b), R(db)(e.size)]),
					onSelect: (e) => m(t, e)
				}, {
					default: z(() => [e.slotFns.item && !c(t) ? (W(), K($i(R(i)), {
						key: 0,
						render: e.slotFns.item,
						"slot-props": o(t)
					}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.item ? (W(), K($i(R(i)), {
						key: 1,
						render: t.resolvedSlots.item,
						"slot-props": o(t)
					}, null, 8, ["render", "slot-props"])) : (W(), K(Qy, {
						key: 2,
						size: R(fb)(e.size),
						selected: a(t),
						disabled: t.disabled
					}, {
						prefix: z(() => [e.slotFns["item-prefix"] ? (W(), K($i(R(i)), {
							key: 0,
							render: e.slotFns["item-prefix"],
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.prefix ? (W(), K($i(R(i)), {
							key: 1,
							render: t.resolvedSlots.prefix,
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : t.icon ? (W(), K(eb, {
							key: 2,
							icon: t.icon
						}, null, 8, ["icon"])) : X("", !0)]),
						label: z(() => [c(t) ? (W(), K($i(R(i)), {
							key: 0,
							render: e.slotFns[s(t)],
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : e.slotFns["item-label"] ? (W(), K($i(R(i)), {
							key: 1,
							render: e.slotFns["item-label"],
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.label ? (W(), K($i(R(i)), {
							key: 2,
							render: t.resolvedSlots.label,
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : (W(), G("div", ex, [q("div", tx, I(t.label), 1), t.description ? (W(), G("div", nx, I(t.description), 1)) : X("", !0)]))]),
						suffix: z(() => [e.slotFns["item-suffix"] ? (W(), K($i(R(i)), {
							key: 0,
							render: e.slotFns["item-suffix"],
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.suffix ? (W(), K($i(R(i)), {
							key: 1,
							render: t.resolvedSlots.suffix,
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : X("", !0), R(Wb)(t) ? (W(), K(R($g), {
							key: 2,
							class: "ml-1 inline-flex items-center justify-center"
						}, {
							default: z(() => [...n[1] ||= [q("span", { class: "lucide-check size-4 text-ink-gray-6" }, null, -1)]]),
							_: 1
						})) : X("", !0)]),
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
function ix(e) {
	return Q(() => {
		let t = e.alwaysMatch ?? (() => !0), n = (un(e.filterable) ?? !0) && e.open.value && e.hasTypedSinceOpen.value;
		return e.groups.value.map((r) => ({
			...r,
			options: r.options.filter((r) => t(r) ? !n || e.matches(r, e.query.value) : !1)
		})).filter((e) => e.options.length > 0);
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/shared/selection/useIsModelBound.ts
function ax(e) {
	let t = Ss(), n = `onUpdate:${e}`;
	return () => {
		let r = t?.vnode.props;
		return r ? e in r || n in r : !1;
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Combobox/Combobox.vue?vue&type=script&setup=true&lang.ts
var ox = [
	"disabled",
	"data-state",
	"data-variant",
	"data-size",
	"data-invalid",
	"data-required",
	"id",
	"aria-expanded"
], sx = {
	key: 0,
	"data-slot": "search",
	class: "flex items-center gap-2 border-b border-outline-gray-1 px-3"
}, cx = {
	key: 1,
	"data-slot": "footer"
}, lx = /*#__PURE__*/ sy(/* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "Combobox",
	props: /*@__PURE__*/ wa({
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
	emits: /*@__PURE__*/ wa([
		"update:selectedOption",
		"focus",
		"blur"
	], [
		"update:modelValue",
		"update:open",
		"update:query"
	]),
	setup(e, { expose: t, emit: n }) {
		let r = e, i = Qv(() => r.portalTo), a = n, o = ba(), s = gy(), c = s, l = Ka(e, "modelValue"), u = Ka(e, "open"), d = Ka(e, "query"), f = ax("query"), p = /* @__PURE__ */ L(null), m = ni("inputRef"), h = ni("searchInputRef"), g = ni("triggerButtonRef"), _ = ni("anchorRef"), v = /* @__PURE__ */ L(!1), { inputId: y, labelId: b, descriptionId: x, errorMessageId: S, describedBy: C, hasError: w, errorLines: T, showDescription: E } = Ny(r, {
			size: () => r.size,
			variant: () => r.variant,
			disabled: () => r.disabled,
			hasLabelSlot: () => !!s.label,
			hasDescriptionSlot: () => !!s.description
		}), D = Q(() => !!(r.label || r.description || w.value || s.label || s.description)), O = Q(() => ({
			"aria-invalid": w.value || void 0,
			"aria-errormessage": w.value ? S.value : void 0,
			"aria-describedby": C.value,
			"aria-required": r.required || void 0
		})), k = Q(() => {
			let { class: e, style: t, autocomplete: n, ...r } = o;
			return {
				autocomplete: n ?? "off",
				...r
			};
		}), A = Q(() => Kb(r.options)), j = Q(() => A.value.flatMap((e) => e.options.filter(Wb))), { toInternal: M, toExternal: ee } = Gy(j, Vb), te = Q(() => l.value ?? null), ne = Q(() => {
			if (te.value === null) return;
			let e = j.value.find((e) => e.value === te.value);
			return e ? M(e) : te.value;
		}), N = Q(() => te.value === null ? null : j.value.find((e) => e.value === te.value) ?? null), re = Q(() => N.value ? N.value.label : te.value === null ? "" : String(te.value)), ie = Q(() => [
			gb,
			lb(r.size),
			ub(r.size),
			mb(r.variant, !!r.disabled)
		]), ae = Q(() => [Zb, ub(r.size)]), oe = Q(() => v.value ? d.value : ""), se = Q(() => !!s.trigger || r.trigger === "button"), ce = ix({
			groups: A,
			open: u,
			hasTypedSinceOpen: v,
			query: d,
			filterable: () => r.filterable ?? !0,
			matches: (e, t) => e.type === "custom" ? Yb(e, t) : qb(e, t),
			alwaysMatch: (e) => e.type !== "custom" || Jb(e, oe.value)
		}), le = Q(() => ce.value.length > 0);
		B(ce, () => {
			!u.value || !v.value || Jn(() => p.value?.highlightFirstItem?.());
		});
		let de = Q(() => !r.loading && !le.value);
		function fe() {
			l.value = null, a("update:selectedOption", null);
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
			r.disabled || (d.value = e, v.value = e !== "");
		}
		let _e = Q(() => ({
			open: u.value,
			disabled: !!r.disabled,
			query: oe.value,
			selectedOption: N.value,
			displayValue: re.value,
			clear: fe,
			setOpen: me,
			close: he
		})), ve = Q(() => ({
			query: oe.value,
			setQuery: ge,
			disabled: !!r.disabled,
			focus: Ee
		}));
		function ye(e) {
			let t = j.value.find((t) => t.value === e) ?? null;
			l.value = e, a("update:selectedOption", t), d.value = t?.label ?? String(e), v.value = !1;
		}
		function be(e) {
			if (e == null) {
				fe();
				return;
			}
			let t = ee(e), n = j.value.find((e) => e.value === t);
			n && ye(n.value);
		}
		function xe(e) {
			u.value = e;
		}
		function Se(e) {
			let t = e.target.value;
			d.value = t, v.value = !0, t === "" && !se.value && fe(), Jn(() => p.value?.highlightFirstItem?.());
		}
		function Ce(e, t) {
			t.preventDefault(), !e.disabled && (e.onClick(Xb(oe.value)), e.keepOpen || (u.value = !1));
		}
		function we(e) {
			se.value || e.preventDefault();
		}
		function Te(e) {
			if (!e) return null;
			if (e instanceof HTMLElement) return e;
			let t = e.$el;
			return t instanceof HTMLElement ? t : null;
		}
		function Ee(e) {
			Te(h.value)?.focus(e);
		}
		function De(e) {
			(se.value ? Te(h.value) ?? Te(g.value) ?? Te(_.value) : Te(m.value))?.focus(e);
		}
		let Oe = d.value !== "";
		return B(() => re.value, (e) => {
			let t = Oe;
			Oe = !1, !(se.value || t) && (!u.value || !v.value) && (d.value = e);
		}, { immediate: !0 }), B(u, (e, t) => {
			if (e !== t) {
				if (e) {
					if (!se.value) return;
					f() ? v.value = d.value !== "" : d.value = "";
					return;
				}
				v.value = !1, se.value ? f() || (d.value = "") : d.value = re.value;
			}
		}), se.value && f() && d.value !== "" && (v.value = !0), t({
			clear: fe,
			focus: De
		}), (t, n) => (W(), K(R(Vy), {
			enabled: D.value,
			"wrapper-class": ["space-y-1.5", R(o).class],
			"wrapper-style": R(o).style
		}, {
			default: z(() => [
				e.label || t.$slots.label ? (W(), K(R(Iy), {
					key: 0,
					id: R(b),
					"for-id": R(y),
					label: e.label,
					required: e.required
				}, ia({ _: 2 }, [t.$slots.label ? {
					name: "default",
					fn: z((e) => [H(t.$slots, "label", F(Y(e)), void 0, !0)]),
					key: "0"
				} : void 0]), 1032, [
					"id",
					"for-id",
					"label",
					"required"
				])) : X("", !0),
				q("div", { class: P(D.value ? null : "contents") }, [J(R(Hg), {
					ref_key: "rootRef",
					ref: p,
					class: "contents",
					"model-value": ne.value,
					open: u.value,
					disabled: e.disabled,
					"ignore-filter": !0,
					"open-on-focus": e.openOnFocus,
					"open-on-click": e.openOnClick,
					"onUpdate:modelValue": be,
					"onUpdate:open": xe
				}, {
					default: z(() => [se.value ? (W(), K(R(Ug), {
						key: 0,
						ref_key: "anchorRef",
						ref: _,
						"as-child": "",
						onClick: pe
					}, {
						default: z(() => [t.$slots.trigger ? H(t.$slots, "trigger", F(Z({ key: 0 }, _e.value)), void 0, !0) : (W(), G("button", Z({
							key: 1,
							ref_key: "triggerButtonRef",
							ref: g,
							type: "button",
							class: [
								ie.value,
								"justify-between",
								e.disabled && "cursor-not-allowed",
								D.value ? "w-full" : null,
								D.value ? null : R(o).class
							],
							style: D.value ? null : R(o).style,
							disabled: e.disabled,
							"data-slot": "trigger",
							"data-state": u.value ? "open" : "closed",
							"data-variant": e.variant,
							"data-size": e.size,
							"data-invalid": R(w) ? "true" : void 0,
							"data-required": e.required ? "true" : void 0,
							id: R(y),
							"aria-haspopup": "listbox",
							"aria-expanded": u.value
						}, O.value), [
							N.value && t.$slots["item-prefix"] ? H(t.$slots, "item-prefix", F(Z({ key: 0 }, {
								item: N.value,
								query: "",
								selected: !0
							})), void 0, !0) : N.value?.icon ? (W(), K(eb, {
								key: 1,
								icon: N.value.icon
							}, null, 8, ["icon"])) : !N.value && t.$slots.prefix ? H(t.$slots, "prefix", F(Z({ key: 2 }, _e.value)), void 0, !0) : X("", !0),
							q("span", { class: P(["min-w-0 flex-1 truncate text-left font-normal leading-tighter", !N.value && "text-ink-gray-4"]) }, I(N.value?.label ?? e.placeholder), 3),
							H(t.$slots, "suffix", F(Y(_e.value)), () => [q("span", {
								"data-slot": "chevron",
								class: P(["lucide-chevron-down size-4 shrink-0 text-ink-gray-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]", u.value && "rotate-180"])
							}, null, 2)], !0)
						], 16, ox))]),
						_: 3
					}, 512)) : (W(), K(R(Ug), {
						key: 1,
						"data-slot": "trigger",
						"data-state": u.value ? "open" : "closed",
						"data-disabled": e.disabled ? "" : void 0,
						"data-variant": e.variant,
						"data-size": e.size,
						"data-invalid": R(w) ? "true" : void 0,
						"data-required": e.required ? "true" : void 0,
						class: P([
							ie.value,
							D.value ? "w-full" : null,
							D.value ? null : R(o).class
						]),
						style: ue(D.value ? null : R(o).style)
					}, {
						default: z(() => [
							N.value && t.$slots["item-prefix"] ? H(t.$slots, "item-prefix", F(Z({ key: 0 }, {
								item: N.value,
								query: "",
								selected: !0
							})), void 0, !0) : N.value?.icon ? (W(), K(eb, {
								key: 1,
								icon: N.value.icon
							}, null, 8, ["icon"])) : H(t.$slots, "prefix", F(Z({ key: 2 }, _e.value)), void 0, !0),
							J(R(Zg), Z({
								id: R(y),
								ref_key: "inputRef",
								ref: m
							}, {
								...k.value,
								...O.value
							}, {
								"data-slot": "input",
								"data-variant": e.variant,
								"data-size": e.size,
								value: d.value,
								disabled: e.disabled,
								placeholder: e.placeholder,
								class: ae.value,
								onInput: Se,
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
							H(t.$slots, "suffix", F(Y(_e.value)), () => [J(R(n_), {
								disabled: e.disabled,
								"data-slot": "chevron",
								class: "inline-flex shrink-0 items-center justify-center text-ink-gray-4 outline-none transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] data-[state=open]:rotate-180"
							}, {
								default: z(() => [...n[5] ||= [q("span", { class: "lucide-chevron-down size-4 text-ink-gray-6" }, null, -1)]]),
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
					])), J(R(t_), { to: R(i) }, {
						default: z(() => [J(R(qg), {
							"data-slot": "content",
							"data-selection": "",
							"data-variant": e.variant,
							"data-size": e.size,
							"data-loading": e.loading ? "" : void 0,
							class: P(["z-[100]", !se.value && "min-w-[--reka-combobox-trigger-width]"]),
							position: "popper",
							side: e.side,
							align: e.align,
							"side-offset": e.offset
						}, {
							default: z(() => [J(R(ap), {
								"as-child": "",
								onMountAutoFocus: we,
								onUnmountAutoFocus: n[4] ||= Ul(() => {}, ["prevent"])
							}, {
								default: z(() => [J(rb, null, {
									default: z(() => [
										se.value && !e.hideSearch ? (W(), G("div", sx, [
											t.$slots["search-prefix"] ? H(t.$slots, "search-prefix", F(Z({ key: 0 }, ve.value)), void 0, !0) : X("", !0),
											J(R(Zg), Z({
												id: `${R(y)}-search-input`,
												ref_key: "searchInputRef",
												ref: h
											}, k.value, {
												"data-slot": "input",
												value: d.value,
												disabled: e.disabled,
												placeholder: e.placeholder,
												class: "min-w-0 flex-1 px-0 border-0 bg-transparent py-2 text-base text-ink-gray-8 outline-none placeholder:text-ink-gray-4 focus:ring-0",
												onInput: Se,
												onFocus: n[2] ||= (e) => a("focus", e),
												onBlur: n[3] ||= (e) => a("blur", e)
											}), null, 16, [
												"id",
												"value",
												"disabled",
												"placeholder"
											]),
											t.$slots["search-suffix"] ? H(t.$slots, "search-suffix", F(Z({ key: 1 }, ve.value)), void 0, !0) : X("", !0)
										])) : X("", !0),
										J(rx, {
											groups: R(ce),
											size: e.size,
											query: oe.value,
											model: te.value,
											loading: e.loading,
											"empty-text": e.emptyText,
											"show-empty": de.value,
											"slot-fns": R(c),
											"all-selectable-options": j.value,
											onSelectCustom: Ce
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
										t.$slots.footer ? (W(), G("div", cx, [H(t.$slots, "footer", F(Y(_e.value)), void 0, !0)])) : X("", !0)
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
				R(E) || t.$slots.description ? (W(), K(R(Ry), {
					key: 1,
					id: R(x),
					description: e.description
				}, {
					default: z(() => [t.$slots.description ? H(t.$slots, "description", { key: 0 }, void 0, !0) : X("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : X("", !0),
				R(w) ? (W(), K(R(By), {
					key: 2,
					id: R(S),
					lines: R(T)
				}, null, 8, ["id", "lines"])) : X("", !0)
			]),
			_: 3
		}, 8, [
			"enabled",
			"wrapper-class",
			"wrapper-style"
		]));
	}
}), [["__scopeId", "data-v-36ad99b4"]]), ux = "__frappe_ui_multiselect_empty__:";
function dx(e) {
	return typeof e == "object" && !!e && "group" in e;
}
function fx(e) {
	return !e || e.value === void 0 || e.value === null ? null : {
		...e,
		resolvedSlots: bb(e.slots, "MultiSelect")
	};
}
function px(e) {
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
		if (dx(e)) {
			r();
			let n = yb(e, "MultiSelect").map(fx).filter((e) => !!e);
			if (!n.length) return;
			t.push({
				key: e.key ?? `group-${i}`,
				group: e.group,
				hideLabel: e.hideLabel,
				options: n
			});
			return;
		}
		let a = fx(e);
		a && n.push(a);
	}), r(), t;
}
function mx(e, t) {
	return vb(e, t);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/MultiSelect/MultiSelectResults.vue?vue&type=script&setup=true&lang.ts
var hx = {
	key: 0,
	"data-slot": "loading",
	class: "flex items-center gap-2 px-2 py-1.5 text-base text-ink-gray-5"
}, gx = {
	key: 0,
	"data-slot": "empty",
	class: "px-2 py-1.5 text-base text-ink-gray-5"
}, _x = { class: "flex items-center gap-2" }, vx = {
	key: 3,
	class: "min-w-0"
}, yx = { class: "truncate" }, bx = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, xx = /*#__PURE__*/ sy(/* @__PURE__ */ V({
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
		let t = e, n = Bb("MultiSelectItemSlotRender");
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
		let { toInternal: c } = Gy(() => t.allOptions, ux);
		function l(e) {
			return `${e.label} ${e.value}`.trim();
		}
		return (t, u) => (W(), K(R(i_), { class: "flex max-h-60 flex-col overflow-auto p-1" }, {
			default: z(() => [e.loading && e.hideSearch ? (W(), G("div", hx, [J(R(cy), { class: "size-4" }), u[0] ||= q("span", null, "Loading...", -1)])) : (W(), G(U, { key: 1 }, [e.showEmpty ? (W(), G("div", gx, [e.slotFns.empty ? (W(), K($i(R(n)), {
				key: 0,
				render: e.slotFns.empty,
				"slot-props": { query: e.query }
			}, null, 8, ["render", "slot-props"])) : (W(), G(U, { key: 1 }, [fs(I(e.emptyText), 1)], 64))])) : (W(!0), G(U, { key: 1 }, ra(e.groups, (t, u) => (W(), K(R(Xg), {
				key: s(t, u),
				"data-slot": "group",
				class: "flex flex-col"
			}, {
				default: z(() => [t.group && !t.hideLabel ? (W(), K(R(e_), {
					key: 0,
					"data-slot": "group-label",
					class: "flex h-7 items-center px-2 text-sm-medium leading-tighter text-ink-gray-4"
				}, {
					default: z(() => [e.slotFns["group-label"] ? (W(), K($i(R(n)), {
						key: 0,
						render: e.slotFns["group-label"],
						"slot-props": { group: t }
					}, null, 8, ["render", "slot-props"])) : (W(), G(U, { key: 1 }, [fs(I(t.group), 1)], 64))]),
					_: 2
				}, 1024)) : X("", !0), (W(!0), G(U, null, ra(t.options, (t) => (W(), K(R(Qg), {
					key: t.value,
					value: R(c)(t),
					disabled: t.disabled,
					"text-value": l(t),
					"data-slot": "item",
					"data-size": e.size,
					"data-state": r(t) ? "checked" : "unchecked",
					class: P([R(_b), R(db)(e.size)])
				}, {
					default: z(() => [e.slotFns.item && !o(t) ? (W(), K($i(R(n)), {
						key: 0,
						render: e.slotFns.item,
						"slot-props": i(t)
					}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.item ? (W(), K($i(R(n)), {
						key: 1,
						render: t.resolvedSlots.item,
						"slot-props": i(t)
					}, null, 8, ["render", "slot-props"])) : (W(), K(Qy, {
						key: 2,
						size: R(fb)(e.size),
						selected: r(t),
						disabled: t.disabled
					}, {
						prefix: z(() => [q("span", _x, [J(zb, {
							"model-value": r(t),
							disabled: t.disabled,
							size: "sm",
							tabindex: "-1",
							"aria-hidden": "true",
							class: "pointer-events-none"
						}, null, 8, ["model-value", "disabled"]), e.slotFns["item-prefix"] ? (W(), K($i(R(n)), {
							key: 0,
							render: e.slotFns["item-prefix"],
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.prefix ? (W(), K($i(R(n)), {
							key: 1,
							render: t.resolvedSlots.prefix,
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : t.icon ? (W(), K(eb, {
							key: 2,
							icon: t.icon
						}, null, 8, ["icon"])) : X("", !0)])]),
						label: z(() => [o(t) ? (W(), K($i(R(n)), {
							key: 0,
							render: e.slotFns[a(t)],
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : e.slotFns["item-label"] ? (W(), K($i(R(n)), {
							key: 1,
							render: e.slotFns["item-label"],
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.label ? (W(), K($i(R(n)), {
							key: 2,
							render: t.resolvedSlots.label,
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : (W(), G("div", vx, [q("div", yx, I(t.label), 1), t.description ? (W(), G("div", bx, I(t.description), 1)) : X("", !0)]))]),
						suffix: z(() => [e.slotFns["item-suffix"] ? (W(), K($i(R(n)), {
							key: 0,
							render: e.slotFns["item-suffix"],
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.suffix ? (W(), K($i(R(n)), {
							key: 1,
							render: t.resolvedSlots.suffix,
							"slot-props": i(t)
						}, null, 8, ["render", "slot-props"])) : X("", !0)]),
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
}), [["__scopeId", "data-v-a655442b"]]), Sx = [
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
], Cx = { class: "grid min-w-0 flex-1 text-left font-normal" }, wx = ["data-width-text"], Tx = {
	"data-slot": "content-body",
	"data-motion": "instant",
	class: "overflow-hidden rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5"
}, Ex = {
	key: 0,
	"data-slot": "search",
	class: "flex items-center gap-2 border-b border-outline-gray-1 px-3"
}, Dx = {
	key: 1,
	"data-slot": "footer"
}, Ox = {
	key: 2,
	"data-slot": "footer",
	class: "flex items-center justify-between gap-2 border-t border-outline-gray-1 px-2 py-1.5"
}, kx = /*#__PURE__*/ sy(/* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "MultiSelect",
	props: /*@__PURE__*/ wa({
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
	emits: /*@__PURE__*/ wa(["update:selectedOptions"], [
		"update:modelValue",
		"update:open",
		"update:query"
	]),
	setup(e, { expose: t, emit: n }) {
		let r = e, i = Qv(() => r.portalTo), a = n, o = ba(), s = gy(), c = s, l = Ka(e, "modelValue"), u = Ka(e, "open"), d = Ka(e, "query"), f = ax("query"), p = /* @__PURE__ */ L(!1), m = ni("searchInput"), h = ni("trigger"), { inputId: g, labelId: _, descriptionId: v, errorMessageId: y, describedBy: b, hasError: x, errorLines: S, showDescription: C } = Ny(r, {
			size: () => r.size,
			variant: () => r.variant,
			disabled: () => r.disabled,
			hasLabelSlot: () => !!s.label,
			hasDescriptionSlot: () => !!s.description
		}), w = Q(() => !!(r.label || r.description || x.value || s.label || s.description)), T = Q(() => px(r.options)), E = Q(() => T.value.flatMap((e) => e.options)), D = Q(() => (r.options ?? []).flatMap((e) => e ? dx(e) ? e.options : [e] : [])), { toInternal: O, toExternal: k } = Gy(E, ux), A = Q(() => Array.isArray(l.value) ? l.value : []), j = Q(() => A.value.map((e) => {
			let t = E.value.find((t) => t.value === e);
			return t ? O(t) : e;
		})), M = Q(() => A.value.map((e) => E.value.find((t) => t.value === e) ?? null).filter((e) => !!e)), ee = Q(() => M.value.length === 0 ? r.placeholder : M.value.length === 1 ? M.value[0].label : `${M.value.length} selected`), te = Q(() => M.value.length === 1 ? M.value[0] : null), ne = Q(() => {
			let e = Math.max(E.value.length, 1);
			return [r.placeholder, `${e} selected`].join("\n");
		}), N = Q(() => p.value ? d.value : ""), re = ix({
			groups: T,
			open: u,
			hasTypedSinceOpen: p,
			query: d,
			matches: mx,
			filterable: () => r.filterable ?? !0
		}), ie = Q(() => re.value.some((e) => e.options.length > 0)), ae = Q(() => !r.loading && !ie.value), oe = Q(() => {
			let e = E.value.filter((e) => !e.disabled);
			if (e.length === 0) return !1;
			let t = new Set(A.value);
			return e.every((e) => t.has(e.value));
		});
		function se(e) {
			l.value = e, a("update:selectedOptions", e.map((e) => D.value.find((t) => t.value === e) ?? null).filter((e) => !!e));
		}
		function ce() {
			se([]);
		}
		function le() {
			se(E.value.filter((e) => !e.disabled).map((e) => e.value));
		}
		function de() {
			fe(!u.value);
		}
		function fe(e) {
			r.disabled && e || (u.value = e);
		}
		function pe() {
			fe(!1);
		}
		function me(e) {
			r.disabled || (d.value = e);
		}
		function he(e) {
			let t = m.value;
			(t?.$el ?? t)?.focus(e);
		}
		function ge(e) {
			let t = h.value;
			if (t) {
				t.focus(e);
				return;
			}
			he(e);
		}
		let _e = Q(() => ({
			open: u.value,
			disabled: !!r.disabled,
			query: N.value,
			selectedOptions: M.value,
			clear: ce,
			setOpen: fe,
			close: pe
		})), ve = Q(() => ({
			query: N.value,
			setQuery: me,
			disabled: !!r.disabled,
			focus: he
		}));
		function ye(e) {
			se((Array.isArray(e) ? e : e == null ? [] : [e]).map((e) => k(e)));
		}
		function be(e) {
			u.value = e;
		}
		function xe(e) {
			me(e.target.value);
		}
		let Se = Q(() => [
			hb,
			lb(r.size),
			ub(r.size),
			mb(r.variant, !!r.disabled)
		]);
		return B(d, (e) => {
			p.value = e !== "";
		}, { immediate: !0 }), B(u, (e, t) => {
			if (e !== t) {
				if (f()) {
					p.value = d.value !== "";
					return;
				}
				d.value !== "" && (d.value = ""), p.value = !1;
			}
		}), t({
			clear: ce,
			focus: ge
		}), (t, n) => (W(), K(R(Vy), {
			enabled: w.value,
			"wrapper-class": ["space-y-1.5", R(o).class],
			"wrapper-style": R(o).style
		}, {
			default: z(() => [
				e.label || t.$slots.label ? (W(), K(R(Iy), {
					key: 0,
					id: R(_),
					"for-id": R(g),
					label: e.label,
					required: e.required
				}, ia({ _: 2 }, [t.$slots.label ? {
					name: "default",
					fn: z((e) => [H(t.$slots, "label", F(Y(e)), void 0, !0)]),
					key: "0"
				} : void 0]), 1032, [
					"id",
					"for-id",
					"label",
					"required"
				])) : X("", !0),
				J(R(Hg), {
					multiple: "",
					"model-value": j.value,
					open: u.value,
					disabled: e.disabled,
					"ignore-filter": !0,
					"onUpdate:modelValue": ye,
					"onUpdate:open": be
				}, {
					default: z(() => [J(R(Ug), {
						"as-child": "",
						onClick: de
					}, {
						default: z(() => [t.$slots.trigger ? H(t.$slots, "trigger", F(Z({ key: 0 }, _e.value)), void 0, !0) : (W(), G("button", {
							key: 1,
							ref: "trigger",
							type: "button",
							class: P([
								Se.value,
								"justify-between",
								e.disabled && "cursor-not-allowed",
								w.value ? "w-full" : null,
								w.value ? null : R(o).class
							]),
							style: ue(w.value ? null : R(o).style),
							disabled: e.disabled,
							"data-slot": "trigger",
							"data-state": u.value ? "open" : "closed",
							"data-variant": e.variant,
							"data-size": e.size,
							"data-disabled": e.disabled ? "" : void 0,
							"data-invalid": R(x) ? "true" : void 0,
							"data-required": e.required ? "true" : void 0,
							id: R(g),
							"aria-haspopup": "listbox",
							"aria-expanded": u.value,
							"aria-invalid": R(x) || void 0,
							"aria-errormessage": R(x) ? R(y) : void 0,
							"aria-describedby": R(b),
							"aria-required": e.required || void 0
						}, [
							t.$slots.prefix ? H(t.$slots, "prefix", F(Z({ key: 0 }, _e.value)), void 0, !0) : te.value && t.$slots["item-prefix"] ? H(t.$slots, "item-prefix", F(Z({ key: 1 }, {
								item: te.value,
								query: "",
								selected: !0
							})), void 0, !0) : te.value?.icon ? (W(), K(eb, {
								key: 2,
								icon: te.value.icon
							}, null, 8, ["icon"])) : X("", !0),
							q("span", Cx, [q("span", { class: P(["col-start-1 row-start-1 max-w-full truncate", !M.value.length && "text-ink-gray-4"]) }, [H(t.$slots, "summary", F(Y({
								..._e.value,
								summary: ee.value
							})), () => [fs(I(ee.value), 1)], !0)], 2), t.$slots.summary ? X("", !0) : (W(), G("span", {
								key: 0,
								"aria-hidden": "true",
								class: "multi-select-trigger-sizer col-start-1 row-start-1",
								"data-width-text": ne.value
							}, null, 8, wx))]),
							H(t.$slots, "suffix", F(Y(_e.value)), () => [q("span", {
								"data-slot": "chevron",
								class: P(["lucide-chevron-down size-4 shrink-0 text-ink-gray-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]", u.value && "rotate-180"])
							}, null, 2)], !0)
						], 14, Sx))]),
						_: 3
					}), J(R(t_), { to: R(i) }, {
						default: z(() => [J(R(qg), {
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
							default: z(() => [J(R(ap), {
								"as-child": "",
								onUnmountAutoFocus: n[0] ||= Ul(() => {}, ["prevent"])
							}, {
								default: z(() => [q("div", Tx, [
									e.hideSearch ? X("", !0) : (W(), G("div", Ex, [
										t.$slots["search-prefix"] ? H(t.$slots, "search-prefix", F(Z({ key: 0 }, ve.value)), void 0, !0) : X("", !0),
										J(R(Zg), {
											ref: "searchInput",
											id: `${R(g)}-search-input`,
											"data-slot": "input",
											value: d.value,
											disabled: e.disabled,
											placeholder: e.placeholder,
											autocomplete: "off",
											class: "min-w-0 flex-1 border-0 bg-transparent px-0 py-2 text-base text-ink-gray-8 outline-none placeholder:text-ink-gray-4 focus:ring-0",
											onInput: xe
										}, null, 8, [
											"id",
											"value",
											"disabled",
											"placeholder"
										]),
										e.loading ? (W(), K(R(cy), {
											key: 1,
											class: "size-4 shrink-0 text-ink-gray-5"
										})) : X("", !0),
										t.$slots["search-suffix"] ? H(t.$slots, "search-suffix", F(Z({ key: 2 }, ve.value)), void 0, !0) : X("", !0)
									])),
									J(xx, {
										groups: R(re),
										size: e.size,
										query: N.value,
										"selected-values": A.value,
										loading: e.loading,
										"hide-search": e.hideSearch,
										"empty-text": e.emptyText,
										"show-empty": ae.value,
										"slot-fns": R(c),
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
									t.$slots.footer ? (W(), G("div", Dx, [H(t.$slots, "footer", F(Y({
										..._e.value,
										selectAll: le
									})), void 0, !0)])) : (W(), G("div", Ox, [A.value.length > 0 ? (W(), K(vy, {
										key: 0,
										variant: "ghost",
										size: "sm",
										onClick: ce
									}, {
										default: z(() => [...n[1] ||= [fs(" Clear All ", -1)]]),
										_: 1
									})) : X("", !0), oe.value ? X("", !0) : (W(), K(vy, {
										key: 1,
										variant: "ghost",
										size: "sm",
										class: "ml-auto",
										onClick: le
									}, {
										default: z(() => [...n[2] ||= [fs(" Select All ", -1)]]),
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
				R(C) || t.$slots.description ? (W(), K(R(Ry), {
					key: 1,
					id: R(v),
					description: e.description
				}, {
					default: z(() => [t.$slots.description ? H(t.$slots, "description", { key: 0 }, void 0, !0) : X("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : X("", !0),
				R(x) ? (W(), K(R(By), {
					key: 2,
					id: R(y),
					lines: R(S)
				}, null, 8, ["id", "lines"])) : X("", !0)
			]),
			_: 3
		}, 8, [
			"enabled",
			"wrapper-class",
			"wrapper-style"
		]));
	}
}), [["__scopeId", "data-v-42e9e847"]]), Ax = 3600, jx = Ax * 24, Mx = jx * 7, Nx = 1e3, Px = 60 * Nx, Fx = Ax * Nx, Ix = jx * Nx, Lx = Mx * Nx, Rx = "millisecond", zx = "second", Bx = "minute", Vx = "hour", Hx = "week", Ux = "month", Wx = "quarter", Gx = "year", Kx = "date", qx = "YYYY-MM-DDTHH:mm:ssZ", Jx = "Invalid Date", Yx = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, Xx = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, Zx = {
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
}, Qx = function(e, t, n) {
	var r = String(e);
	return !r || r.length >= t ? e : "" + Array(t + 1 - r.length).join(n) + e;
}, $x = {
	s: Qx,
	z: function(e) {
		var t = -e.utcOffset(), n = Math.abs(t), r = Math.floor(n / 60), i = n % 60;
		return (t <= 0 ? "+" : "-") + Qx(r, 2, "0") + ":" + Qx(i, 2, "0");
	},
	m: function e(t, n) {
		if (t.date() < n.date()) return -e(n, t);
		var r = (n.year() - t.year()) * 12 + (n.month() - t.month()), i = t.clone().add(r, Ux), a = n - i < 0, o = t.clone().add(r + (a ? -1 : 1), Ux);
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
}, eS = "en", tS = {};
tS[eS] = Zx;
var nS = "$isDayjsObject", rS = function(e) {
	return e instanceof lS || !!(e && e[nS]);
}, iS = function e(t, n, r) {
	var i;
	if (!t) return eS;
	if (typeof t == "string") {
		var a = t.toLowerCase();
		tS[a] && (i = a), n && (tS[a] = n, i = a);
		var o = t.split("-");
		if (!i && o.length > 1) return e(o[0]);
	} else {
		var s = t.name;
		tS[s] = t, i = s;
	}
	return !r && i && (eS = i), i || !r && eS;
}, aS = function(e, t) {
	if (rS(e)) return e.clone();
	var n = typeof t == "object" ? t : {};
	return n.date = e, n.args = arguments, new lS(n);
}, oS = function(e, t) {
	return aS(e, {
		locale: t.$L,
		utc: t.$u,
		x: t.$x,
		$offset: t.$offset
	});
}, sS = $x;
sS.l = iS, sS.i = rS, sS.w = oS;
var cS = function(e) {
	var t = e.date, n = e.utc;
	if (t === null) return /* @__PURE__ */ new Date(NaN);
	if (sS.u(t)) return /* @__PURE__ */ new Date();
	if (t instanceof Date) return new Date(t);
	if (typeof t == "string" && !/Z$/i.test(t)) {
		var r = t.match(Yx);
		if (r) {
			var i = r[2] - 1 || 0, a = (r[7] || "0").substring(0, 3);
			return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a);
		}
	}
	return new Date(t);
}, lS = /*#__PURE__*/ function() {
	function e(e) {
		this.$L = iS(e.locale, null, !0), this.parse(e), this.$x = this.$x || e.x || {}, this[nS] = !0;
	}
	var t = e.prototype;
	return t.parse = function(e) {
		this.$d = cS(e), this.init();
	}, t.init = function() {
		var e = this.$d;
		this.$y = e.getFullYear(), this.$M = e.getMonth(), this.$D = e.getDate(), this.$W = e.getDay(), this.$H = e.getHours(), this.$m = e.getMinutes(), this.$s = e.getSeconds(), this.$ms = e.getMilliseconds();
	}, t.$utils = function() {
		return sS;
	}, t.isValid = function() {
		return this.$d.toString() !== Jx;
	}, t.isSame = function(e, t) {
		var n = aS(e);
		return this.startOf(t) <= n && n <= this.endOf(t);
	}, t.isAfter = function(e, t) {
		return aS(e) < this.startOf(t);
	}, t.isBefore = function(e, t) {
		return this.endOf(t) < aS(e);
	}, t.$g = function(e, t, n) {
		return sS.u(e) ? this[t] : this.set(n, e);
	}, t.unix = function() {
		return Math.floor(this.valueOf() / 1e3);
	}, t.valueOf = function() {
		return this.$d.getTime();
	}, t.startOf = function(e, t) {
		var n = this, r = sS.u(t) ? !0 : t, i = sS.p(e), a = function(e, t) {
			var i = sS.w(n.$u ? Date.UTC(n.$y, t, e) : new Date(n.$y, t, e), n);
			return r ? i : i.endOf("day");
		}, o = function(e, t) {
			return sS.w(n.toDate()[e].apply(n.toDate("s"), (r ? [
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
			case Gx: return r ? a(1, 0) : a(31, 11);
			case Ux: return r ? a(1, c) : a(0, c + 1);
			case Hx:
				var d = this.$locale().weekStart || 0, f = (s < d ? s + 7 : s) - d;
				return a(r ? l - f : l + (6 - f), c);
			case "day":
			case Kx: return o(u + "Hours", 0);
			case Vx: return o(u + "Minutes", 1);
			case Bx: return o(u + "Seconds", 2);
			case zx: return o(u + "Milliseconds", 3);
			default: return this.clone();
		}
	}, t.endOf = function(e) {
		return this.startOf(e, !1);
	}, t.$set = function(e, t) {
		var n, r = sS.p(e), i = "set" + (this.$u ? "UTC" : ""), a = (n = {}, n.day = i + "Date", n[Kx] = i + "Date", n[Ux] = i + "Month", n[Gx] = i + "FullYear", n[Vx] = i + "Hours", n[Bx] = i + "Minutes", n[zx] = i + "Seconds", n[Rx] = i + "Milliseconds", n)[r], o = r === "day" ? this.$D + (t - this.$W) : t;
		if (r === "month" || r === "year") {
			var s = this.clone().set(Kx, 1);
			s.$d[a](o), s.init(), this.$d = s.set(Kx, Math.min(this.$D, s.daysInMonth())).$d;
		} else a && this.$d[a](o);
		return this.init(), this;
	}, t.set = function(e, t) {
		return this.clone().$set(e, t);
	}, t.get = function(e) {
		return this[sS.p(e)]();
	}, t.add = function(e, t) {
		var n = this, r;
		e = Number(e);
		var i = sS.p(t), a = function(t) {
			var r = aS(n);
			return sS.w(r.date(r.date() + Math.round(t * e)), n);
		};
		if (i === "month") return this.set(Ux, this.$M + e);
		if (i === "year") return this.set(Gx, this.$y + e);
		if (i === "day") return a(1);
		if (i === "week") return a(7);
		var o = (r = {}, r.minute = 6e4, r.hour = 36e5, r.second = 1e3, r)[i] || 1, s = this.$d.getTime() + e * o;
		return sS.w(s, this);
	}, t.subtract = function(e, t) {
		return this.add(e * -1, t);
	}, t.format = function(e) {
		var t = this, n = this.$locale();
		if (!this.isValid()) return n.invalidDate || "Invalid Date";
		var r = e || "YYYY-MM-DDTHH:mm:ssZ", i = sS.z(this), a = this.$H, o = this.$m, s = this.$M, c = n.weekdays, l = n.months, u = n.meridiem, d = function(e, n, i, a) {
			return e && (e[n] || e(t, r)) || i[n].slice(0, a);
		}, f = function(e) {
			return sS.s(a % 12 || 12, e, "0");
		}, p = u || function(e, t, n) {
			var r = e < 12 ? "AM" : "PM";
			return n ? r.toLowerCase() : r;
		}, m = function(e) {
			switch (e) {
				case "YY": return String(t.$y).slice(-2);
				case "YYYY": return sS.s(t.$y, 4, "0");
				case "M": return s + 1;
				case "MM": return sS.s(s + 1, 2, "0");
				case "MMM": return d(n.monthsShort, s, l, 3);
				case "MMMM": return d(l, s);
				case "D": return t.$D;
				case "DD": return sS.s(t.$D, 2, "0");
				case "d": return String(t.$W);
				case "dd": return d(n.weekdaysMin, t.$W, c, 2);
				case "ddd": return d(n.weekdaysShort, t.$W, c, 3);
				case "dddd": return c[t.$W];
				case "H": return String(a);
				case "HH": return sS.s(a, 2, "0");
				case "h": return f(1);
				case "hh": return f(2);
				case "a": return p(a, o, !0);
				case "A": return p(a, o, !1);
				case "m": return String(o);
				case "mm": return sS.s(o, 2, "0");
				case "s": return String(t.$s);
				case "ss": return sS.s(t.$s, 2, "0");
				case "SSS": return sS.s(t.$ms, 3, "0");
				case "Z": return i;
			}
			return null;
		};
		return r.replace(Xx, function(e, t) {
			return t || m(e) || i.replace(":", "");
		});
	}, t.utcOffset = function() {
		return -Math.round(this.$d.getTimezoneOffset() / 15) * 15;
	}, t.diff = function(e, t, n) {
		var r = this, i = sS.p(t), a = aS(e), o = (a.utcOffset() - this.utcOffset()) * Px, s = this - a, c = function() {
			return sS.m(r, a);
		}, l;
		switch (i) {
			case Gx:
				l = c() / 12;
				break;
			case Ux:
				l = c();
				break;
			case Wx:
				l = c() / 3;
				break;
			case Hx:
				l = (s - o) / Lx;
				break;
			case "day":
				l = (s - o) / Ix;
				break;
			case Vx:
				l = s / Fx;
				break;
			case Bx:
				l = s / Px;
				break;
			case zx:
				l = s / Nx;
				break;
			default: l = s;
		}
		return n ? l : sS.a(l);
	}, t.daysInMonth = function() {
		return this.endOf(Ux).$D;
	}, t.$locale = function() {
		return tS[this.$L];
	}, t.locale = function(e, t) {
		if (!e) return this.$L;
		var n = this.clone(), r = iS(e, t, !0);
		return r && (n.$L = r), n;
	}, t.clone = function() {
		return sS.w(this.$d, this);
	}, t.toDate = function() {
		return new Date(this.valueOf());
	}, t.toJSON = function() {
		return this.isValid() ? this.toISOString() : null;
	}, t.toISOString = function() {
		return this.$d.toISOString();
	}, t.toString = function() {
		return this.$d.toUTCString();
	}, e;
}(), uS = lS.prototype;
aS.prototype = uS, [
	["$ms", Rx],
	["$s", zx],
	["$m", Bx],
	["$H", Vx],
	["$W", "day"],
	["$M", Ux],
	["$y", Gx],
	["$D", Kx]
].forEach(function(e) {
	uS[e[1]] = function(t) {
		return this.$g(t, e[0], e[1]);
	};
}), aS.extend = function(e, t) {
	return e.$i ||= (e(t, lS, aS), !0), aS;
}, aS.locale = iS, aS.isDayjs = rS, aS.unix = function(e) {
	return aS(e * 1e3);
}, aS.en = tS[eS], aS.Ls = tS, aS.p = {};
//#endregion
//#region ../../crm/frontend/node_modules/dayjs/esm/plugin/relativeTime/index.js
var dS = (function(e, t, n) {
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
}), fS = function(e) {
	return e.replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g, function(e, t, n) {
		return t || n.slice(1);
	});
}, pS = {
	LTS: "h:mm:ss A",
	LT: "h:mm A",
	L: "MM/DD/YYYY",
	LL: "MMMM D, YYYY",
	LLL: "MMMM D, YYYY h:mm A",
	LLLL: "dddd, MMMM D, YYYY h:mm A"
}, mS = function(e, t) {
	return e.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g, function(e, n, r) {
		var i = r && r.toUpperCase();
		return n || t[r] || pS[r] || fS(t[i]);
	});
}, hS = (function(e, t, n) {
	var r = t.prototype, i = r.format;
	n.en.formats = pS, r.format = function(e) {
		e === void 0 && (e = qx);
		var t = this.$locale().formats, n = mS(e, t === void 0 ? {} : t);
		return i.call(this, n);
	};
});
//#endregion
//#region ../../crm/frontend/node_modules/dayjs/esm/plugin/updateLocale/index.js
function gS() {
	return gS = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, gS.apply(this, arguments);
}
var _S = (function(e, t, n) {
	n.updateLocale = function(e, t) {
		var r = n.Ls[e];
		if (r) return (t ? Object.keys(t) : []).forEach(function(e) {
			r[e] = r[e] && t[e] && typeof r[e] == "object" && typeof t[e] == "object" && !Array.isArray(r[e]) ? gS({}, r[e], t[e]) : t[e];
		}), r;
	};
}), vS = (function(e, t, n) {
	var r = t.prototype;
	r.isToday = function() {
		var e = "YYYY-MM-DD", t = n();
		return this.format(e) === t.format(e);
	};
}), yS = Ix * 365, bS = yS / 12, xS = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/, SS = {
	years: yS,
	months: bS,
	days: Ix,
	hours: Fx,
	minutes: Px,
	seconds: Nx,
	milliseconds: 1,
	weeks: Lx
}, CS = function(e) {
	return e instanceof MS;
}, wS, TS, ES = function(e, t, n) {
	return new MS(e, n, t.$l);
}, DS = function(e) {
	return TS.p(e) + "s";
}, OS = function(e) {
	return e < 0;
}, kS = function(e) {
	return OS(e) ? Math.ceil(e) : Math.floor(e);
}, AS = function(e) {
	return Math.abs(e);
}, jS = function(e, t) {
	return e ? OS(e) ? {
		negative: !0,
		format: "" + AS(e) + t
	} : {
		negative: !1,
		format: "" + e + t
	} : {
		negative: !1,
		format: ""
	};
}, MS = /*#__PURE__*/ function() {
	function e(e, t, n) {
		var r = this;
		if (this.$d = {}, this.$l = n, e === void 0 && (this.$ms = 0, this.parseFromMilliseconds()), t) return ES(e * SS[DS(t)], this);
		if (typeof e == "number") return this.$ms = e, this.parseFromMilliseconds(), this;
		if (typeof e == "object") return Object.keys(e).forEach(function(t) {
			r.$d[DS(t)] = e[t];
		}), this.calMilliseconds(), this;
		if (typeof e == "string") {
			var i = e.match(xS);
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
			return t + (e.$d[n] || 0) * SS[n];
		}, 0);
	}, t.parseFromMilliseconds = function() {
		var e = this.$ms;
		this.$d.years = kS(e / yS), e %= yS, this.$d.months = kS(e / bS), e %= bS, this.$d.days = kS(e / Ix), e %= Ix, this.$d.hours = kS(e / Fx), e %= Fx, this.$d.minutes = kS(e / Px), e %= Px, this.$d.seconds = kS(e / Nx), e %= Nx, this.$d.milliseconds = e;
	}, t.toISOString = function() {
		var e = jS(this.$d.years, "Y"), t = jS(this.$d.months, "M"), n = +this.$d.days || 0;
		this.$d.weeks && (n += this.$d.weeks * 7);
		var r = jS(n, "D"), i = jS(this.$d.hours, "H"), a = jS(this.$d.minutes, "M"), o = this.$d.seconds || 0;
		this.$d.milliseconds && (o += this.$d.milliseconds / 1e3, o = Math.round(o * 1e3) / 1e3);
		var s = jS(o, "S"), c = e.negative || t.negative || r.negative || i.negative || a.negative || s.negative, l = i.format || a.format || s.format ? "T" : "", u = (c ? "-" : "") + "P" + e.format + t.format + r.format + l + i.format + a.format + s.format;
		return u === "P" || u === "-P" ? "P0D" : u;
	}, t.toJSON = function() {
		return this.toISOString();
	}, t.format = function(e) {
		var t = e || "YYYY-MM-DDTHH:mm:ss", n = {
			Y: this.$d.years,
			YY: TS.s(this.$d.years, 2, "0"),
			YYYY: TS.s(this.$d.years, 4, "0"),
			M: this.$d.months,
			MM: TS.s(this.$d.months, 2, "0"),
			D: this.$d.days,
			DD: TS.s(this.$d.days, 2, "0"),
			H: this.$d.hours,
			HH: TS.s(this.$d.hours, 2, "0"),
			m: this.$d.minutes,
			mm: TS.s(this.$d.minutes, 2, "0"),
			s: this.$d.seconds,
			ss: TS.s(this.$d.seconds, 2, "0"),
			SSS: TS.s(this.$d.milliseconds, 3, "0")
		};
		return t.replace(Xx, function(e, t) {
			return t || String(n[e]);
		});
	}, t.as = function(e) {
		return this.$ms / SS[DS(e)];
	}, t.get = function(e) {
		var t = this.$ms, n = DS(e);
		return n === "milliseconds" ? t %= 1e3 : t = n === "weeks" ? kS(t / SS[n]) : this.$d[n], t || 0;
	}, t.add = function(e, t, n) {
		var r = t ? e * SS[DS(t)] : CS(e) ? e.$ms : ES(e, this).$ms;
		return ES(this.$ms + r * (n ? -1 : 1), this);
	}, t.subtract = function(e, t) {
		return this.add(e, t, !0);
	}, t.locale = function(e) {
		var t = this.clone();
		return t.$l = e, t;
	}, t.clone = function() {
		return ES(this.$ms, this);
	}, t.humanize = function(e) {
		return wS().add(this.$ms, "ms").locale(this.$l).fromNow(!e);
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
}(), NS = function(e, t, n) {
	return e.add(t.years() * n, "y").add(t.months() * n, "M").add(t.days() * n, "d").add(t.hours() * n, "h").add(t.minutes() * n, "m").add(t.seconds() * n, "s").add(t.milliseconds() * n, "ms");
}, PS = (function(e, t, n) {
	wS = n, TS = n().$utils(), n.duration = function(e, t) {
		return ES(e, { $l: n.locale() }, t);
	}, n.isDuration = CS;
	var r = t.prototype.add, i = t.prototype.subtract;
	t.prototype.add = function(e, t) {
		return CS(e) ? NS(this, e, 1) : r.bind(this)(e, t);
	}, t.prototype.subtract = function(e, t) {
		return CS(e) ? NS(this, e, -1) : i.bind(this)(e, t);
	};
}), FS = /[+-]\d\d(?::?\d\d)?/g, IS = /([+-]|\d\d)/g;
function LS(e) {
	e === void 0 && (e = "");
	var t = e.match(FS);
	if (!t) return null;
	var n = ("" + t[0]).match(IS) || [
		"-",
		0,
		0
	], r = n[0], i = n[1], a = n[2], o = i * 60 + +a;
	return o === 0 ? 0 : r === "+" ? o : -o;
}
var RS = (function(e, t, n) {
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
		return e ? t.add(this.utcOffset(), Bx) : t;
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
		if (typeof e == "string" && (e = LS(e), e === null)) return this;
		var r = Math.abs(e) <= 16 ? e * 60 : e;
		if (r === 0) return this.utc(t);
		var i = this.clone();
		if (t) return i.$offset = r, i.$u = !1, i;
		var a = this.$u ? this.toDate().getTimezoneOffset() : -1 * this.utcOffset();
		return i = this.local().add(r + a, Bx), i.$offset = r, i.$x.$localOffset = a, i;
	};
	var s = r.format, c = "YYYY-MM-DDTHH:mm:ss[Z]";
	r.format = function(e) {
		var t = e || (this.$u ? c : "");
		return s.call(this, t);
	}, r.valueOf = function() {
		var e = this.$utils().u(this.$offset) ? 0 : this.$offset + (this.$x.$localOffset || this.$d.getTimezoneOffset());
		return this.$d.valueOf() - e * Px;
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
}), zS = {
	year: 0,
	month: 1,
	day: 2,
	hour: 3,
	minute: 4,
	second: 5
}, BS = {}, VS = function(e, t) {
	t === void 0 && (t = {});
	var n = t.timeZoneName || "short", r = e + "|" + n, i = BS[r];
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
	}), BS[r] = i), i;
}, HS = (function(e, t, n) {
	var r, i = function(e, t, n) {
		n === void 0 && (n = {});
		var r = new Date(e);
		return VS(t, n).formatToParts(r);
	}, a = function(e, t) {
		for (var r = i(e, t), a = [], o = 0; o < r.length; o += 1) {
			var s = r[o], c = s.type, l = s.value, u = zS[c];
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
		else if (u = n(o, { locale: this.$L }).$set(Rx, this.$ms).utcOffset(c, !0), t) {
			var d = u.utcOffset();
			u = u.add(i - d, Bx);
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
}), US = (function(e, t) {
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
}), WS = /(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g, GS = /\d/, KS = /\d\d/, qS = /\d{3}/, JS = /\d{4}/, YS = /\d\d?/, XS = /[+-]?\d+/, ZS = /[+-]\d\d:?(\d\d)?|Z/, QS = /\d*[^-_:/,()\s\d]+/, $S = {}, eC = function(e) {
	return e = +e, e + (e > 68 ? 1900 : 2e3);
};
function tC(e) {
	if (!e || e === "Z") return 0;
	var t = e.match(/([+-]|\d\d)/g), n = +(t[1] * 60) + (+t[2] || 0);
	return n === 0 ? 0 : t[0] === "+" ? -n : n;
}
var nC = function(e) {
	return function(t) {
		this[e] = +t;
	};
}, rC = [ZS, function(e) {
	var t = this.zone ||= {};
	t.offset = tC(e);
}], iC = function(e) {
	var t = $S[e];
	return t && (t.indexOf ? t : t.s.concat(t.f));
}, aC = function(e, t) {
	var n, r = $S.meridiem;
	if (!r) n = e === (t ? "pm" : "PM");
	else for (var i = 1; i <= 24; i += 1) if (e.indexOf(r(i, 0, t)) > -1) {
		n = i > 12;
		break;
	}
	return n;
}, oC = {
	A: [QS, function(e) {
		this.afternoon = aC(e, !1);
	}],
	a: [QS, function(e) {
		this.afternoon = aC(e, !0);
	}],
	Q: [GS, function(e) {
		this.month = (e - 1) * 3 + 1;
	}],
	S: [GS, function(e) {
		this.milliseconds = e * 100;
	}],
	SS: [KS, function(e) {
		this.milliseconds = e * 10;
	}],
	SSS: [qS, function(e) {
		this.milliseconds = +e;
	}],
	s: [YS, nC("seconds")],
	ss: [YS, nC("seconds")],
	m: [YS, nC("minutes")],
	mm: [YS, nC("minutes")],
	H: [YS, nC("hours")],
	h: [YS, nC("hours")],
	HH: [YS, nC("hours")],
	hh: [YS, nC("hours")],
	D: [YS, nC("day")],
	DD: [KS, nC("day")],
	Do: [QS, function(e) {
		var t = $S.ordinal, n = e.match(/\d+/);
		if (this.day = n[0], t) for (var r = 1; r <= 31; r += 1) t(r).replace(/\[|\]/g, "") === e && (this.day = r);
	}],
	w: [YS, nC("week")],
	ww: [KS, nC("week")],
	M: [YS, nC("month")],
	MM: [KS, nC("month")],
	MMM: [QS, function(e) {
		var t = iC("months"), n = (iC("monthsShort") || t.map(function(e) {
			return e.slice(0, 3);
		})).indexOf(e) + 1;
		if (n < 1) throw Error();
		this.month = n % 12 || n;
	}],
	MMMM: [QS, function(e) {
		var t = iC("months").indexOf(e) + 1;
		if (t < 1) throw Error();
		this.month = t % 12 || t;
	}],
	Y: [XS, nC("year")],
	YY: [KS, function(e) {
		this.year = eC(e);
	}],
	YYYY: [JS, nC("year")],
	Z: rC,
	ZZ: rC
};
function sC(e) {
	var t = e.afternoon;
	if (t !== void 0) {
		var n = e.hours;
		t ? n < 12 && (e.hours += 12) : n === 12 && (e.hours = 0), delete e.afternoon;
	}
}
function cC(e) {
	e = mS(e, $S && $S.formats);
	for (var t = e.match(WS), n = t.length, r = 0; r < n; r += 1) {
		var i = t[r], a = oC[i], o = a && a[0], s = a && a[1];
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
		return sC(r), r;
	};
}
var lC = function(e, t, n, r) {
	try {
		if (["x", "X"].indexOf(t) > -1) return /* @__PURE__ */ new Date((t === "X" ? 1e3 : 1) * e);
		var i = cC(t)(e), a = i.year, o = i.month, s = i.day, c = i.hours, l = i.minutes, u = i.seconds, d = i.milliseconds, f = i.zone, p = i.week, m = /* @__PURE__ */ new Date(), h = s || (!a && !o ? m.getDate() : 1), g = a || m.getFullYear(), _ = 0;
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
aS.extend(_S), aS.extend(dS), aS.extend(hS), aS.extend(vS), aS.extend(PS), aS.extend(RS), aS.extend(HS), aS.extend(US), aS.extend((function(e, t, n) {
	n.p.customParseFormat = !0, e && e.parseTwoDigitYear && (eC = e.parseTwoDigitYear);
	var r = t.prototype, i = r.parse;
	r.parse = function(e) {
		var t = e.date, r = e.utc, a = e.args;
		this.$u = r;
		var o = a[1];
		if (typeof o == "string") {
			var s = a[2] === !0, c = a[3] === !0, l = s || c, u = a[2];
			c && (u = a[2]), $S = this.$locale(), !s && u && ($S = n.Ls[u]), this.$d = lC(t, o, r, n), this.init(), u && u !== !0 && (this.$L = this.locale(u).$L), l && t != this.format(o) && (this.$d = /* @__PURE__ */ new Date("")), $S = {};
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
function uC() {
	return Intl.DateTimeFormat().resolvedOptions().timeZone;
}
function dC(e) {
	let t = Iu("systemTimezone"), n = Iu("localTimezone") || uC();
	return t ? e ? aS.tz(e, t).tz(n) : aS().tz(n) : aS(e);
}
function fC(e) {
	let t = Iu("systemTimezone"), n = Iu("localTimezone") || uC();
	return t ? e ? aS.tz(e, n).tz(t) : aS().tz(t) : aS(e);
}
var pC = aS, mC = [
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
function hC(e, t) {
	return pC(`${e}-${t + 1}-01`);
}
function gC(e, t, n) {
	let r = hC(e, t).startOf("week"), i = [], a = r, o = pC(n), s = dC().format("YYYY-MM-DD");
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
function _C(e) {
	return !e || e.toString() === "Invalid Date" ? "" : pC(e).set("hour", 0).set("minute", 0).set("second", 0).set("millisecond", 0).format("YYYY-MM-DD");
}
function vC(e) {
	let { year: t, monthIndex: n, from: r, to: i, preview: a, isUnavailable: o } = e, s = gC(t, n, ""), c = r ? pC(r) : null, l = i ? pC(i) : null, u = !l && c && a ? a : null, d = u && u.isAfter(c, "day") ? u : null, f = u && u.isBefore(c, "day") ? u : null;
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
function yC(e) {
	let [t, n] = e;
	return t && n && t > n ? [n, t] : [t, n];
}
function bC(e) {
	return `${e[0] ?? ""},${e[1] ?? ""}`;
}
function xC(e, t) {
	let [n, r] = e, i = t.format("YYYY-MM-DD");
	return !n || r ? [i, ""] : yC([n, i]);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/DatePicker/CalendarPanel.vue?vue&type=script&setup=true&lang.ts
var SC = { class: "select-none text-base text-ink-gray-9" }, CC = {
	key: 0,
	class: "flex items-center justify-between p-2 pb-0 gap-1"
}, wC = { class: "text-sm-medium text-ink-gray-7" }, TC = {
	key: 1,
	class: "flex items-center justify-between p-2 pb-0 gap-1"
}, EC = {
	key: 0,
	class: "flex items-center"
}, DC = { class: "p-2" }, OC = { class: "flex items-center text-xs-medium uppercase text-ink-gray-4 mb-1 gap-0.5" }, kC = { class: "flex flex-col gap-0.5" }, AC = {
	key: 0,
	class: "size-7",
	"aria-hidden": "true"
}, jC = [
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
], MC = {
	key: 1,
	class: "flex h-52 w-52",
	"aria-label": "Select month and year"
}, NC = [
	"data-selected",
	"aria-selected",
	"onClick"
], PC = [
	"data-selected",
	"aria-selected",
	"onClick"
], FC = 366, IC = /* @__PURE__ */ V({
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
		let r = e, i = n, a = Q(() => {
			let e = r.currentYear, t = r.min ? Number(r.min.slice(0, 4)) : e - 100, n = r.max ? Number(r.max.slice(0, 4)) : e + 10, i = Math.min(t, e), a = Math.max(n, e);
			return Array.from({ length: a - i + 1 }, (e, t) => i + t);
		}), o = /* @__PURE__ */ L(null), s = /* @__PURE__ */ L(null);
		function c(e) {
			let t = e?.querySelector("[data-selected]");
			!e || !t || (e.scrollTop = t.offsetTop - e.clientHeight / 2 + t.clientHeight / 2);
		}
		B(() => r.view, (e) => {
			e === "monthYear" && Jn(() => {
				c(o.value), c(s.value);
			});
		});
		let l = /* @__PURE__ */ L(null);
		function u(e) {
			return !!r.focusedDate && e.date.isSame(r.focusedDate, "day");
		}
		function d(e) {
			let t = e.flat(), n = t.find((e) => (e.isSelected || e.isRangeStart || e.isRangeEnd) && !e.isUnavailable && e.inMonth);
			if (n) return n.date;
			let r = t.find((e) => e.isToday && e.inMonth && !e.isUnavailable);
			return r ? r.date : t.find((e) => e.inMonth && !e.isUnavailable)?.date ?? null;
		}
		B(() => r.focusedDate, (e) => {
			e && Jn(() => {
				let t = e.format("YYYY-MM-DD"), n = l.value?.querySelector(`[data-value='${t}']:not([data-outside-view])`);
				n && document.activeElement?.hasAttribute("data-value") && n.focus();
			});
		});
		function f(e, t, n = !1, a = 0) {
			if (r.min && e.isBefore(r.min, "day") || r.max && e.isAfter(r.max, "day") || a > FC) return;
			let o = e.format("YYYY-MM-DD"), s = l.value?.querySelector(`[data-value='${o}']:not([data-outside-view])`);
			if (!s) {
				if (n) return;
				i("navigate", e), Jn(() => f(e, t, !0, a));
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
			e && (i("update:focusedDate", e), Jn(() => {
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
		return (t, n) => (W(), G("div", SC, [e.centerHeader ? (W(), G("div", CC, [
			J(R(vy), {
				class: P({ invisible: e.hidePrev }),
				label: "previous",
				variant: "ghost",
				icon: "lucide-chevron-left",
				onClick: n[0] ||= (e) => i("prev")
			}, null, 8, ["class"]),
			q("span", wC, I(R(mC)[e.currentMonth]) + " " + I(e.currentYear), 1),
			J(R(vy), {
				class: P({ invisible: e.hideNext }),
				label: "next",
				variant: "ghost",
				icon: "lucide-chevron-right",
				onClick: n[1] ||= (e) => i("next")
			}, null, 8, ["class"])
		])) : (W(), G("div", TC, [J(R(vy), {
			variant: "ghost",
			size: "sm",
			class: "text-sm-medium text-ink-gray-7",
			label: "cycle-calendar-view",
			onClick: n[2] ||= (e) => i("cycleView")
		}, {
			default: z(() => [fs(I(R(mC)[e.currentMonth]) + " " + I(e.currentYear), 1)]),
			_: 1
		}), e.view === "date" ? (W(), G("div", EC, [
			e.hidePrev ? X("", !0) : (W(), K(R(vy), {
				key: 0,
				label: "previous",
				variant: "ghost",
				icon: "lucide-chevron-left",
				onClick: n[3] ||= (e) => i("prev")
			})),
			e.todayLabel && !e.hideToday ? (W(), K(R(vy), {
				key: 1,
				label: e.todayLabel,
				variant: "ghost",
				class: "text-xs",
				onClick: n[4] ||= (e) => i("today")
			}, null, 8, ["label"])) : X("", !0),
			e.hideNext ? X("", !0) : (W(), K(R(vy), {
				key: 2,
				label: "next",
				variant: "ghost",
				icon: "lucide-chevron-right",
				onClick: n[5] ||= (e) => i("next")
			}))
		])) : X("", !0)])), q("div", DC, [e.view === "date" ? (W(), G("div", {
			key: 0,
			ref_key: "gridRef",
			ref: l,
			role: "grid",
			"aria-label": "Calendar dates",
			onMouseleave: n[6] ||= (e) => i("hoverCell", null)
		}, [q("div", OC, [(W(), G(U, null, ra(m, (e, t) => q("div", {
			key: t,
			class: "flex size-7 items-center justify-center"
		}, I(e), 1)), 64))]), q("div", kC, [(W(!0), G(U, null, ra(e.weeks, (t, n) => (W(), G("div", {
			key: n,
			class: "flex gap-0.5",
			role: "row"
		}, [(W(!0), G(U, null, ra(t, (t) => (W(), G(U, { key: t.key }, [e.hideOutOfMonth && !t.inMonth ? (W(), G("div", AC)) : (W(), G("button", {
			key: 1,
			type: "button",
			class: P(["flex size-7 items-center justify-center text-sm transition-colors duration-100", _(t)]),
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
				Gl(Ul((e) => f(t.date.subtract(1, "day"), -1), ["prevent"]), ["left"]),
				Gl(Ul((e) => f(t.date.add(1, "day"), 1), ["prevent"]), ["right"]),
				Gl(Ul((e) => f(t.date.subtract(7, "day"), -1), ["prevent"]), ["up"]),
				Gl(Ul((e) => f(t.date.add(7, "day"), 1), ["prevent"]), ["down"]),
				Gl(Ul((e) => f(t.date.subtract(t.date.day(), "day"), -1), ["prevent"]), ["home"]),
				Gl(Ul((e) => f(t.date.add(6 - t.date.day(), "day"), 1), ["prevent"]), ["end"]),
				Gl(Ul((e) => f(e.shiftKey ? t.date.subtract(1, "year") : t.date.subtract(1, "month"), -1), ["prevent"]), ["page-up"]),
				Gl(Ul((e) => f(e.shiftKey ? t.date.add(1, "year") : t.date.add(1, "month"), 1), ["prevent"]), ["page-down"]),
				Gl(Ul((e) => !t.isUnavailable && i("selectDate", t.date), ["prevent"]), ["enter"]),
				Gl(Ul((e) => !t.isUnavailable && i("selectDate", t.date), ["prevent"]), ["space"])
			]
		}, I(t.date.date()), 43, jC))], 64))), 128))]))), 128))])], 544)) : (W(), G("div", MC, [q("div", {
			ref_key: "yearListRef",
			ref: o,
			class: "relative flex w-1/2 flex-col gap-0.5 overflow-y-auto",
			role: "listbox",
			"aria-label": "Select year"
		}, [(W(!0), G(U, null, ra(a.value, (t) => (W(), G("button", {
			type: "button",
			key: t,
			class: P(["w-full text-ink-gray-8 h-7 shrink-0 rounded-4 py-1 text-sm leading-tighter text-center cursor-pointer transition-colors duration-100", t === e.currentYear ? "bg-surface-gray-2 hover:bg-surface-gray-3" : " hover:bg-surface-gray-1"]),
			"data-selected": t === e.currentYear ? "" : void 0,
			"aria-selected": t === e.currentYear ? "true" : "false",
			onClick: (e) => i("selectYear", t)
		}, I(t), 11, NC))), 128))], 512), q("div", {
			ref_key: "monthListRef",
			ref: s,
			class: "relative flex w-1/2 flex-col gap-0.5 overflow-y-auto pl-1.5",
			role: "listbox",
			"aria-label": "Select month"
		}, [(W(!0), G(U, null, ra(R(mC), (t, n) => (W(), G("button", {
			type: "button",
			key: t,
			class: P(["w-full text-ink-gray-8 shrink-0 h-7 rounded-4 py-1 text-sm leading-tighter text-center cursor-pointer transition-colors duration-100", n === e.currentMonth ? "bg-surface-gray-2 hover:bg-surface-gray-3" : " hover:bg-surface-gray-1"]),
			"data-selected": n === e.currentMonth ? "" : void 0,
			"aria-selected": n === e.currentMonth ? "true" : "false",
			onClick: (e) => i("selectMonth", n)
		}, I(t), 11, PC))), 128))], 512)]))])]));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/DatePicker/composables.ts
function LC() {
	let e = /* @__PURE__ */ L("date"), t = /* @__PURE__ */ L(pC().year()), n = /* @__PURE__ */ L(pC().month());
	function r() {
		let e = hC(t.value, n.value).subtract(1, "month");
		t.value = e.year(), n.value = e.month();
	}
	function i() {
		let e = hC(t.value, n.value).add(1, "month");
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
function RC(e) {
	return {
		resolvedSide: Q(() => e.side ?? "bottom"),
		resolvedAlign: Q(() => e.align ?? "start"),
		resolvedOffset: Q(() => e.offset ?? 4)
	};
}
function zC(e) {
	return Q(() => e.typeable === !1);
}
function BC(e) {
	return Q(() => e.keepOpen === !0);
}
function VC(e) {
	return function(t) {
		if (!t) return null;
		let n = String(t).trim();
		if (!n) return null;
		let r = e();
		if (r) {
			let e = pC(n, r, !0);
			if (e.isValid()) return e;
		}
		let i = pC(n);
		if (i.isValid()) return i;
		let a = _C(n);
		if (a) {
			let e = pC(a);
			if (e.isValid()) return e;
		}
		return null;
	};
}
function HC(e, t, n) {
	return function(r) {
		let i = e(), a = t(), o = n();
		return !!(i && r.isBefore(pC(i), "day") || a && r.isAfter(pC(a), "day") || o?.(r));
	};
}
function UC(e) {
	let t = /* @__PURE__ */ L(null), n = null;
	function r() {
		let n = e.anchor();
		if (n?.isValid() && !e.isUnavailable(n)) {
			t.value = n;
			return;
		}
		let r = e.months().flatMap(({ year: e, month: t }) => gC(e, t, "").flat()).filter((t) => t.inMonth && !e.isUnavailable(t.date)), i = r.find((e) => e.isToday) ?? r[0];
		i && (t.value = i.date);
	}
	B(e.key, (t) => {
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
var WC = "YYYY-MM-DD", GC = /* @__PURE__ */ V({
	__name: "DateCalendar",
	props: /*@__PURE__*/ wa({
		min: {},
		max: {},
		isDateUnavailable: {},
		todayLabel: { default: "Today" }
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ wa(["select", "today"], ["update:modelValue"]),
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Ka(e, "modelValue"), { view: o, currentYear: s, currentMonth: c, prev: l, next: u, cycleView: d, selectMonth: f, selectYear: p, focusOn: m, resetView: h } = LC(), g = HC(() => r.min, () => r.max, () => r.isDateUnavailable), _ = Q(() => gC(s.value, c.value, a.value).map((e) => e.map((e) => ({
			...e,
			isUnavailable: g(e.date)
		})))), v = /* @__PURE__ */ L(null), { focusedDate: y, markOwnCommit: b, focus: x } = UC({
			key: () => a.value,
			anchor: () => a.value ? pC(a.value) : null,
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
			let t = e.format(WC);
			S(t), i("select", t);
		}
		function w() {
			let e = dC();
			if (g(e)) return;
			let t = e.format(WC);
			S(t), i("today", t);
		}
		return t({ focus: x }), (e, t) => (W(), K(IC, {
			ref_key: "panelRef",
			ref: v,
			view: R(o),
			"current-year": R(s),
			"current-month": R(c),
			weeks: _.value,
			"today-label": r.todayLabel,
			min: r.min,
			max: r.max,
			"focused-date": R(y),
			"onUpdate:focusedDate": t[0] ||= (e) => /* @__PURE__ */ an(y) ? y.value = e : null,
			onPrev: R(l),
			onNext: R(u),
			onToday: w,
			onCycleView: R(d),
			onSelectMonth: R(f),
			onSelectYear: R(p),
			onSelectDate: C,
			onNavigate: R(m)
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
}), KC = /* @__PURE__ */ V({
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
		let r = e, i = Qv(() => r.portalTo), a = n, o = Q(() => r.open !== void 0), s = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(null), l = /* @__PURE__ */ L(null), u = Q({
			get: () => o.value ? !!r.open : s.value,
			set: (e) => {
				o.value || (s.value = e), a("update:open", e);
			}
		});
		B(u, (e) => a(e ? "open" : "close"));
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
		let h = Q(() => ({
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
		return (t, n) => (W(), K(R(I_), {
			open: u.value,
			"onUpdate:open": n[0] ||= (e) => u.value = e
		}, {
			default: z(() => [J(R(L_), {
				reference: e.reference,
				"as-child": ""
			}, {
				default: z(() => [(W(), K($i(e.trigger === "manual" ? R(Nf) : R(W_)), {
					ref_key: "triggerRef",
					ref: c,
					"as-child": "",
					"data-slot": "trigger"
				}, {
					default: z(() => [H(t.$slots, "trigger", F(Y(h.value)))]),
					_: 3
				}, 512))]),
				_: 3
			}, 8, ["reference"]), J(R(U_), { to: R(i) }, {
				default: z(() => [J(R(H_), {
					ref_key: "contentRef",
					ref: l,
					"data-slot": "content",
					class: "z-[100]",
					side: e.side,
					align: e.align,
					"side-offset": e.offset,
					"collision-padding": e.collisionPadding,
					style: ue({ minWidth: e.matchTriggerWidth ? "var(--reka-popover-trigger-width)" : void 0 }),
					onInteractOutside: v,
					onEscapeKeyDown: _,
					onOpenAutoFocus: g
				}, {
					default: z(() => [e.bare ? H(t.$slots, "default", F(Z({ key: 0 }, h.value))) : (W(), K(rb, { key: 1 }, {
						default: z(() => [H(t.$slots, "default", F(Y(h.value)))]),
						_: 3
					})), e.arrow ? (W(), K(R(R_), {
						key: 2,
						"data-slot": "arrow",
						class: "fill-surface-elevation-2"
					})) : X("", !0)]),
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
}), qC = ["onKeydown"], JC = /* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "PickerShell",
	props: /*@__PURE__*/ wa({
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
	emits: /*@__PURE__*/ wa([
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
		let r = e, i = n, a = gy(), o = Ka(e, "open"), s = Ka(e, "inputValue"), c = Ka(e, "typing"), l = /* @__PURE__ */ L(null), u = /* @__PURE__ */ L(null), d = /* @__PURE__ */ L(null), f = /* @__PURE__ */ L(), p = Q(() => {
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
		let x = Q(() => ({
			open: o.value,
			disabled: !!r.disabled,
			setOpen: m,
			close: h,
			displayLabel: r.displayLabel,
			inputValue: s.value
		})), S = Q(() => !!a.trigger);
		function C(e = !0) {
			i("open"), Jn(() => {
				f.value = d.value?.contentEl?.id || void 0;
			}), e && S.value && i("requestFocus");
		}
		return B(o, (e, t) => {
			if (e !== t) if (e) C();
			else {
				let e = d.value?.contentEl?.contains(document.activeElement);
				i("close"), f.value = void 0, e && Jn(() => l.value?.focus());
			}
		}), Bi(() => {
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
		}), (t, n) => (W(), K(KC, {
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
			trigger: z(() => [q("div", Z({
				ref_key: "triggerWrapperRef",
				ref: u
			}, t.$attrs, { onKeydown: Gl(Ul(b, ["prevent"]), ["down"]) }), [H(t.$slots, "trigger", F(Y(x.value)), () => [J(R(Wy), {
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
				onKeydown: Gl(Ul(y, ["prevent"]), ["enter"])
			}, ia({
				suffix: z(() => [H(t.$slots, "suffix", F(Y(x.value)), () => [q("span", {
					"data-slot": "chevron",
					class: "lucide-chevron-down h-4 w-4 cursor-pointer",
					onMousedown: n[0] ||= Ul((e) => m(!o.value), ["prevent"])
				}, null, 32)])]),
				_: 2
			}, [t.$slots.prefix ? {
				name: "prefix",
				fn: z(() => [H(t.$slots, "prefix", F(Y(x.value)))]),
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
			])])], 16, qC)]),
			default: z(() => [H(t.$slots, "default", F(Y(x.value)))]),
			_: 3
		}, 8, [
			"open",
			"side",
			"align",
			"offset",
			"reference"
		]));
	}
}), YC = {
	key: 0,
	"data-slot": "actions",
	"aria-label": "Shortcuts",
	class: "flex flex-col p-2 gap-0.5"
}, XC = "YYYY-MM-DD", ZC = /* @__PURE__ */ V({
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
		let r = e, i = n, a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(r.open === !0);
		B(() => r.open, (e) => {
			typeof e == "boolean" && e !== o.value && (o.value = e);
		}), B(o, (e) => {
			i("update:open", e);
		});
		function s() {
			x();
		}
		function c() {
			T.value &&= (D(), !1);
		}
		let l = /* @__PURE__ */ L(null);
		function u() {
			Jn(() => l.value?.focus());
		}
		t({
			open: () => a.value?.open(),
			close: () => a.value?.close(),
			focus: (e) => a.value?.focus(e)
		});
		let { resolvedSide: d, resolvedAlign: f, resolvedOffset: p } = RC(r), m = BC(r), h = zC(r), g = /* @__PURE__ */ L(""), _ = /* @__PURE__ */ L(r.modelValue || ""), v = HC(() => r.min, () => r.max, () => r.isDateUnavailable), y = VC(() => r.format);
		function b(e) {
			if (!e) {
				r.clearable ? g.value = "" : g.value = dC().format(XC);
				return;
			}
			let t = y(e);
			if (!t) {
				g.value = "";
				return;
			}
			g.value = t.format(XC);
		}
		b(_.value);
		function x() {
			b(r.modelValue);
		}
		B(() => r.modelValue, (e) => {
			b(e);
		});
		let S = Q(() => r.format ? C(g.value, r.format) : g.value);
		function C(e, t) {
			let n = pC(e);
			return n.isValid() ? n.format(t) : e;
		}
		let w = /* @__PURE__ */ L(S.value), T = /* @__PURE__ */ L(!1);
		B(S, (e) => {
			T.value || (w.value = e);
		});
		function E() {
			g.value && (g.value = "", i("update:modelValue", ""), i("change", ""), _.value = "", w.value = "");
		}
		function D(e = !1) {
			let t = w.value.trim();
			if (!t) {
				r.clearable ? (E(), e && !m.value && (o.value = !1)) : (O(dC()), e && !m.value && (o.value = !1));
				return;
			}
			let n = y(t);
			n && !v(n) ? (O(n), e && !m.value && (o.value = !1)) : w.value = S.value;
		}
		function O(e) {
			let t = pC(e);
			if (!t.isValid() || v(t)) return;
			let n = g.value;
			g.value = t.format(XC), g.value !== _.value && (i("update:modelValue", g.value), g.value !== n && i("change", g.value), _.value = g.value), T.value || (w.value = r.format ? C(g.value, r.format) : g.value);
		}
		function k(e) {
			O(e), m.value || (o.value = !1), T.value = !1;
		}
		function A() {
			E(), m.value || (o.value = !1), T.value = !1;
		}
		return (e, t) => (W(), K(JC, {
			ref_key: "shellRef",
			ref: a,
			open: o.value,
			"onUpdate:open": t[0] ||= (e) => o.value = e,
			"input-value": w.value,
			"onUpdate:inputValue": t[1] ||= (e) => w.value = e,
			typing: T.value,
			"onUpdate:typing": t[2] ||= (e) => T.value = e,
			side: R(d),
			align: R(f),
			offset: R(p),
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
			readonly: R(h),
			"display-label": S.value,
			onBlur: t[3] ||= (e) => D(),
			onEnter: t[4] ||= (e) => D(!0),
			onOpen: s,
			onClose: c,
			onRequestFocus: u
		}, ia({
			default: z(({ close: t, open: n, disabled: i, setOpen: a }) => [q("div", { class: P(["flex", e.$slots.actions ? "w-fit divide-x divide-outline-gray-2" : "w-56"]) }, [e.$slots.actions ? (W(), G("aside", YC, [H(e.$slots, "actions", F(Y({
				selected: g.value,
				setDate: k,
				clear: A,
				close: t,
				open: n,
				disabled: i,
				setOpen: a
			})))])) : X("", !0), J(GC, {
				ref_key: "calendarRef",
				ref: l,
				"model-value": g.value,
				"today-label": "Today",
				min: r.min,
				max: r.max,
				"is-date-unavailable": r.isDateUnavailable,
				onSelect: k,
				onToday: k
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
				fn: z((t) => [H(e.$slots, "trigger", F(Y(t)))]),
				key: "0"
			} : void 0,
			e.$slots.prefix ? {
				name: "prefix",
				fn: z((t) => [H(e.$slots, "prefix", F(Y(t)))]),
				key: "1"
			} : void 0,
			e.$slots.suffix ? {
				name: "suffix",
				fn: z((t) => [H(e.$slots, "suffix", F(Y(t)))]),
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
}), QC = "YYYY-MM-DD", $C = /* @__PURE__ */ V({
	__name: "DateRangeCalendar",
	props: /*@__PURE__*/ wa({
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
	emits: /*@__PURE__*/ wa(["select", "today"], ["update:modelValue"]),
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Ka(e, "modelValue"), o = Q(() => a.value[0] ?? ""), s = Q(() => a.value[1] ?? ""), { view: c, currentYear: l, currentMonth: u, prev: d, next: f, cycleView: p, selectMonth: m, selectYear: h, focusOn: g, resetView: _ } = LC(), v = HC(() => r.min, () => r.max, () => r.isDateUnavailable), y = /* @__PURE__ */ L(null);
		function b(e, t) {
			return vC({
				year: e,
				monthIndex: t,
				from: o.value,
				to: s.value,
				preview: y.value ?? k.value,
				isUnavailable: v
			});
		}
		let x = Q(() => b(l.value, u.value)), S = Q(() => r.dualPane && c.value === "date"), C = Q(() => pC().year(l.value).month(u.value).add(1, "month")), w = Q(() => C.value.year()), T = Q(() => C.value.month()), E = Q(() => b(w.value, T.value)), D = /* @__PURE__ */ L(null), O = /* @__PURE__ */ L(null), { focusedDate: k, markOwnCommit: A, focus: j } = UC({
			key: () => bC(a.value),
			anchor: () => o.value ? pC(o.value) : null,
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
			panels: () => [D.value, O.value]
		});
		function M(e) {
			if (S.value) {
				let t = e.month() === u.value && e.year() === l.value, n = e.month() === T.value && e.year() === w.value;
				if (t || n) {
					k.value = e;
					return;
				}
			}
			g(e);
		}
		function ee(e) {
			e[0] && e[1] && (y.value = null), A(bC(e)), a.value = e;
		}
		function te(e) {
			if (v(e)) return;
			let t = xC([o.value, s.value], e);
			ee(t), i("select", t);
		}
		function ne() {
			let e = dC().startOf("day");
			if (v(e)) return;
			let t = e.format(QC), n = [t, t];
			ee(n), i("today", n);
		}
		function N(e) {
			y.value = o.value && !s.value ? e : null;
		}
		return t({ focus: j }), (e, t) => (W(), G("div", { class: P(["flex", S.value ? "divide-x divide-outline-gray-2" : ""]) }, [J(IC, {
			ref_key: "leftPanelRef",
			ref: D,
			view: R(c),
			"current-year": R(l),
			"current-month": R(u),
			weeks: x.value,
			"today-label": S.value ? "" : r.todayLabel,
			"hide-next": S.value,
			"hide-out-of-month": S.value,
			"center-header": S.value,
			min: r.min,
			max: r.max,
			"focused-date": R(k),
			"onUpdate:focusedDate": t[0] ||= (e) => /* @__PURE__ */ an(k) ? k.value = e : null,
			onPrev: R(d),
			onNext: R(f),
			onToday: ne,
			onCycleView: R(p),
			onSelectMonth: R(m),
			onSelectYear: R(h),
			onSelectDate: te,
			onHoverCell: N,
			onNavigate: M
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
		]), S.value ? (W(), K(IC, {
			key: 0,
			ref_key: "rightPanelRef",
			ref: O,
			view: R(c),
			"current-year": w.value,
			"current-month": T.value,
			weeks: E.value,
			"hide-prev": "",
			"hide-today": "",
			"hide-out-of-month": "",
			"center-header": "",
			min: r.min,
			max: r.max,
			"focused-date": R(k),
			"onUpdate:focusedDate": t[1] ||= (e) => /* @__PURE__ */ an(k) ? k.value = e : null,
			onNext: R(f),
			onCycleView: R(p),
			onSelectDate: te,
			onHoverCell: N,
			onNavigate: M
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
		])) : X("", !0)], 2));
	}
}), ew = {
	key: 0,
	"data-slot": "actions",
	"aria-label": "Shortcuts",
	class: "flex flex-col p-2 gap-0.5"
}, tw = "YYYY-MM-DD", nw = /* @__PURE__ */ V({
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
		let r = e, i = n, a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(r.open === !0);
		B(() => r.open, (e) => {
			typeof e == "boolean" && e !== o.value && (o.value = e);
		}), B(o, (e) => {
			i("update:open", e);
		});
		function s() {
			T();
		}
		function c() {
			A.value &&= (j(), !1);
		}
		let l = /* @__PURE__ */ L(null);
		function u() {
			Jn(() => l.value?.focus());
		}
		t({
			open: () => a.value?.open(),
			close: () => a.value?.close(),
			focus: (e) => a.value?.focus(e)
		});
		let { resolvedSide: d, resolvedAlign: f, resolvedOffset: p } = RC(r), m = BC(r), h = zC(r), g = /* @__PURE__ */ L(""), _ = /* @__PURE__ */ L(""), v = HC(() => r.min, () => r.max, () => r.isDateUnavailable), y = VC(() => r.format);
		function b(e) {
			if (!e || !e.length) return ["", ""];
			let t = y(e[0] || ""), n = y(e[1] || "");
			return [t?.format(tw) || "", n?.format(tw) || ""];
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
		let w = /* @__PURE__ */ L("");
		C(S()), w.value = bC([g.value, _.value]);
		function T() {
			C(S());
		}
		B(() => r.modelValue, () => {
			C(S());
		});
		let E = Q(() => O(g.value, _.value));
		function D(e) {
			if (!e) return "";
			let t = pC(e);
			return t.isValid() && r.format ? t.format(r.format) : e;
		}
		function O(e, t) {
			return !e && !t ? "" : e && !t ? D(e) : `${D(e)} to ${D(t)}`;
		}
		let k = /* @__PURE__ */ L(E.value), A = /* @__PURE__ */ L(!1);
		B(E, (e) => {
			A.value || (k.value = e);
		});
		function j(e = !1) {
			let t = k.value.trim();
			if (!t) {
				N(), e && !m.value && (o.value = !1);
				return;
			}
			let [n, r] = x(t);
			n && !v(n) && (g.value = n.format(tw)), r && !v(r) ? _.value = r.format(tw) : r || (_.value = ""), te([g.value, _.value]), ne(), k.value = E.value, e && !m.value && g.value && _.value && (o.value = !1);
		}
		function M(e) {
			g.value = e[0] ?? "", _.value = e[1] ?? "", g.value && _.value && (ne(), m.value || (o.value = !1)), A.value = !1;
		}
		function ee(e) {
			let t = pC(e);
			!t.isValid() || v(t) || M(xC([g.value, _.value], t));
		}
		function te(e) {
			let [t, n] = yC(e);
			g.value = t, _.value = n;
		}
		function ne() {
			let e = bC([g.value, _.value]);
			if (e === w.value) return;
			let t = g.value && _.value ? [g.value, _.value] : [];
			i("update:modelValue", t), i("change", t), w.value = e;
		}
		function N() {
			!g.value && !_.value || (g.value = "", _.value = "", ne(), k.value = "");
		}
		function re() {
			N(), m.value || (o.value = !1), A.value = !1;
		}
		function ie(e) {
			let t = pC(e[0]), n = pC(e[1]);
			!t.isValid() || !n.isValid() || v(t) || v(n) || (te([t.format(tw), n.format(tw)]), ne(), A.value = !1);
		}
		return (e, t) => (W(), K(JC, {
			ref_key: "shellRef",
			ref: a,
			open: o.value,
			"onUpdate:open": t[0] ||= (e) => o.value = e,
			"input-value": k.value,
			"onUpdate:inputValue": t[1] ||= (e) => k.value = e,
			typing: A.value,
			"onUpdate:typing": t[2] ||= (e) => A.value = e,
			side: R(d),
			align: R(f),
			offset: R(p),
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
			readonly: R(h),
			"display-label": E.value,
			onBlur: t[3] ||= (e) => j(),
			onEnter: t[4] ||= (e) => j(!0),
			onOpen: s,
			onClose: c,
			onRequestFocus: u
		}, ia({
			default: z(({ close: t, open: n, disabled: i, setOpen: a }) => [q("div", { class: P(["flex w-fit", e.$slots.actions ? "divide-x divide-outline-gray-2" : ""]) }, [e.$slots.actions ? (W(), G("aside", ew, [H(e.$slots, "actions", F(Y({
				fromDate: g.value,
				toDate: _.value,
				setDate: ee,
				setRange: ie,
				clear: re,
				close: t,
				open: n,
				disabled: i,
				setOpen: a
			})))])) : X("", !0), J($C, {
				ref_key: "calendarRef",
				ref: l,
				"model-value": [g.value, _.value],
				"dual-pane": r.dualPane,
				"today-label": "Today",
				min: r.min,
				max: r.max,
				"is-date-unavailable": r.isDateUnavailable,
				onSelect: M,
				onToday: M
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
				fn: z((t) => [H(e.$slots, "trigger", F(Y(t)))]),
				key: "0"
			} : void 0,
			e.$slots.prefix ? {
				name: "prefix",
				fn: z((t) => [H(e.$slots, "prefix", F(Y(t)))]),
				key: "1"
			} : void 0,
			e.$slots.suffix ? {
				name: "suffix",
				fn: z((t) => [H(e.$slots, "suffix", F(Y(t)))]),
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
}), rw = "HH:mm", iw = "2000-01-01", aw = "YYYY-MM-DD";
function ow(e) {
	if (e.replace(/\[[^\]]*]/g, "").includes("s")) return !0;
	let t = pC(`${iw} 20:02:18`, `${aw} HH:mm:ss`, !0), n = t.second(0);
	return t.format(e) !== n.format(e);
}
function sw(e, t, n) {
	let r = parseInt(e, 10), i = parseInt(t, 10);
	return {
		valid: !0,
		hh24: e,
		mm: t,
		ss: n,
		total: r * 60 + i
	};
}
function cw(e, t) {
	let n = t || rw, r = e.trim(), i = [pC(r, n, !0), pC(`${iw} ${r}`, `${aw} ${n}`, !0)].find((e) => e.isValid());
	return i ? sw(i.format("HH"), i.format("mm"), ow(n) ? i.format("ss") : void 0) : { valid: !1 };
}
function lw(e, t = rw) {
	if (!e) return { valid: !1 };
	let n = cw(e, t);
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
function uw(e, t = rw) {
	if (!e) return "";
	if (/^\d{2}:\d{2}$/.test(e) || /^\d{2}:\d{2}:\d{2}$/.test(e)) return e;
	let n = lw(e, t);
	return n.valid ? n.ss ? `${n.hh24}:${n.mm}:${n.ss}` : `${n.hh24}:${n.mm}` : "";
}
function dw(e, t = rw) {
	if (!e) return "";
	let n = e.length === 8 ? "HH:mm:ss" : "HH:mm", r = pC(`${iw} ${e}`, `${aw} ${n}`, !0);
	return r.isValid() ? r.format(t || rw) : e;
}
function fw(e) {
	if (!e || !/^\d{2}:\d{2}(:\d{2})?$/.test(e)) return null;
	let [t, n] = e.split(":").map((e) => parseInt(e, 10));
	return t > 23 || n > 59 ? null : t * 60 + n;
}
function pw(e, t, n) {
	return t != null && e < t || n != null && e > n;
}
function mw({ interval: e, format: t, minMinutes: n, maxMinutes: r }) {
	let i = [];
	for (let a = 0; a < 1440; a += e) {
		if (pw(a, n, r)) continue;
		let e = `${Math.floor(a / 60).toString().padStart(2, "0")}:${(a % 60).toString().padStart(2, "0")}`;
		i.push({
			value: e,
			label: dw(e, t)
		});
	}
	return i;
}
function hw(e, t) {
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
var gw = [
	"data-value",
	"id",
	"aria-selected",
	"onClick",
	"onMouseenter"
], _w = { class: "truncate" }, vw = /* @__PURE__ */ V({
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
		let r = e, i = n, a = Qv(), o = Q(() => r.side ?? "bottom"), s = Q(() => r.align ?? "start"), c = Q(() => r.offset ?? 4), l = Q(() => r.keepOpen === !0), u = Q(() => r.format ?? "HH:mm"), d = Q(() => r.typeable === !1), f = /* @__PURE__ */ L(null), p = Q(() => f.value?.inputElement ?? void 0), m = /* @__PURE__ */ L(null);
		function h(e) {
			let t = e.target, n = f.value?.inputElement?.parentElement;
			t && n?.contains(t) && e.preventDefault();
		}
		let g = Math.random().toString(36).slice(2, 9), _ = /* @__PURE__ */ L(r.open === !0), v = /* @__PURE__ */ L(uw(r.modelValue || "", u.value)), y = /* @__PURE__ */ L(dw(v.value, u.value)), b = /* @__PURE__ */ L(!1), x = /* @__PURE__ */ L(-1), S = `tp-${g}-listbox`;
		function C(e) {
			return `tp-${g}-${e}`;
		}
		let w = Q(() => x.value > -1 ? C(x.value) : void 0), T = Q(() => fw(r.min ?? "")), E = Q(() => fw(r.max ?? "")), D = Q(() => r.options?.length ? r.options.map((e) => {
			let t = uw(e.value) || e.value;
			return {
				value: t,
				label: e.label || dw(t, u.value)
			};
		}) : mw({
			interval: r.interval,
			format: u.value,
			minMinutes: T.value,
			maxMinutes: E.value
		})), O = Q(() => {
			let e = D.value;
			if (!e.length) return {
				exact: null,
				nearest: null
			};
			let t = lw(y.value, u.value);
			if (!t.valid) return {
				exact: null,
				nearest: null
			};
			let n = t.ss ? `${t.hh24}:${t.mm}:${t.ss}` : `${t.hh24}:${t.mm}`, r = n.length === 8 ? n.slice(0, 5) : n, i = e.find((e) => e.value === r) ?? null;
			if (i) return {
				exact: i,
				nearest: null
			};
			let a = hw(t.total, e);
			return {
				exact: null,
				nearest: a > -1 ? e[a] : null
			};
		});
		function k(e, t) {
			if (t === x.value) return "bg-surface-gray-3 text-ink-gray-8";
			if (b.value) {
				let { exact: t, nearest: n } = O.value;
				return t && t.value === e.value ? "bg-surface-gray-3 text-ink-gray-8" : n && n.value === e.value ? "bg-surface-gray-2 italic text-ink-gray-7" : "text-ink-gray-6 hover:bg-surface-gray-2 hover:text-ink-gray-8";
			}
			return v.value && e.value === A(v.value) ? "bg-surface-gray-3 text-ink-gray-8" : "text-ink-gray-6 hover:bg-surface-gray-2 hover:text-ink-gray-8";
		}
		function A(e) {
			return e.length === 8 ? e.slice(0, 5) : e;
		}
		B(() => r.modelValue, (e) => {
			let t = uw(e || "", u.value);
			t !== v.value && (v.value = t, b.value || (y.value = dw(t, u.value)));
		}), B(() => u.value, () => {
			b.value || (y.value = dw(v.value, u.value));
		}), B(y, () => {
			if (!_.value) return;
			let e = dw(v.value, u.value);
			y.value !== e && (b.value = !0, x.value = -1);
		});
		function j(e) {
			let t = v.value;
			v.value = e, y.value = dw(e, u.value), b.value = !1, i("update:modelValue", e), e !== t && i("change", e);
		}
		function M(e) {
			if (!e) {
				j("");
				return;
			}
			let t = dw(v.value, u.value);
			if (e === t) {
				y.value = t, b.value = !1;
				return;
			}
			let n = lw(e, u.value);
			if (!n.valid || pw(n.total, T.value, E.value)) {
				y.value = dw(v.value, u.value), b.value = !1;
				return;
			}
			let r = n.ss ? `${n.hh24}:${n.mm}:${n.ss}` : `${n.hh24}:${n.mm}`;
			if (d.value && !D.value.some((e) => e.value === A(r))) {
				let e = hw(n.total, D.value);
				if (e > -1) {
					let t = D.value[e].value;
					j(r.length === 8 && t.length === 5 ? `${t}${r.slice(5)}` : t);
					return;
				}
			}
			j(r);
		}
		function ee(e) {
			j(e), l.value || (_.value = !1, de());
		}
		function te(e) {
			r.disabled && e || (_.value = e);
		}
		function ne() {
			te(!1);
		}
		function N() {
			r.openOnClick && !_.value && (_.value = !0), d.value || ue();
		}
		function re() {
			r.openOnFocus && !_.value && (_.value = !0), d.value || ue();
		}
		function ie(e) {
			let t = e.relatedTarget;
			t && m.value?.contains(t) || (M(y.value), _.value = !1);
		}
		function ae() {
			if (_.value && x.value > -1 && !b.value) {
				ee(D.value[x.value].value);
				return;
			}
			M(y.value), l.value || (_.value = !1, de());
		}
		function oe() {
			if (!_.value) {
				_.value = !0;
				return;
			}
			ce(1);
		}
		function se() {
			if (!_.value) {
				_.value = !0;
				return;
			}
			ce(-1);
		}
		function ce(e) {
			let t = D.value;
			if (t.length) {
				if (x.value === -1) {
					let e = b.value ? (O.value.exact ?? O.value.nearest)?.value : A(v.value), n = e ? t.findIndex((t) => t.value === e) : -1;
					x.value = n > -1 ? n : 0;
				} else x.value = (x.value + e + t.length) % t.length;
				b.value = !1, fe();
			}
		}
		function le(e) {
			_.value && (e.preventDefault(), _.value = !1, de());
		}
		function ue() {
			Jn(() => {
				let e = f.value?.inputElement;
				e && (e.querySelector?.("input"))?.select?.();
			});
		}
		function de() {
			Jn(() => {
				let e = f.value?.inputElement;
				e && (e.querySelector?.("input"))?.blur?.();
			});
		}
		function fe() {
			Jn(() => {
				let e = m.value;
				e && e.querySelector(`[data-value="${D.value[x.value]?.value}"]`)?.scrollIntoView({ block: "nearest" });
			});
		}
		function pe() {
			Jn(() => {
				let e = m.value;
				if (!e) return;
				let t = O.value.exact?.value ?? O.value.nearest?.value ?? (v.value ? A(v.value) : null);
				t && e.querySelector(`[data-value="${t}"]`)?.scrollIntoView({ block: "center" });
			});
		}
		function me() {
			x.value = -1, pe();
		}
		return B(_, (e) => {
			i("update:open", e), e ? me() : b.value = !1;
		}), Bi(() => {
			_.value && me();
		}), B(() => r.open, (e) => {
			typeof e == "boolean" && e !== _.value && (_.value = e);
		}), t({
			open: () => te(!0),
			close: ne,
			focus: (e) => {
				f.value?.focus(e);
			}
		}), (t, n) => (W(), K(R(I_), {
			open: _.value,
			"onUpdate:open": n[3] ||= (e) => _.value = e
		}, {
			default: z(() => [J(R(L_), {
				reference: p.value,
				"as-child": ""
			}, {
				default: z(() => [q("div", F(Y(t.$attrs)), [J(R(Wy), {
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
					onFocus: re,
					onClick: N,
					onBlur: ie,
					onKeydown: [
						Gl(Ul(ae, ["prevent"]), ["enter"]),
						Gl(Ul(oe, ["prevent"]), ["down"]),
						Gl(Ul(se, ["prevent"]), ["up"]),
						Gl(le, ["esc"])
					]
				}, ia({
					suffix: z(() => [H(t.$slots, "suffix", F(Y({
						open: _.value,
						disabled: e.disabled,
						setOpen: te,
						close: ne
					})), () => [q("span", {
						"data-slot": "chevron",
						class: "lucide-chevron-down size-4 cursor-pointer",
						"aria-hidden": "true",
						onMousedown: n[0] ||= Ul((e) => te(!_.value), ["prevent"])
					}, null, 32)])]),
					_: 2
				}, [
					t.$slots.label ? {
						name: "label",
						fn: z((e) => [H(t.$slots, "label", F(Y(e)))]),
						key: "0"
					} : void 0,
					t.$slots.description ? {
						name: "description",
						fn: z(() => [H(t.$slots, "description")]),
						key: "1"
					} : void 0,
					t.$slots.prefix ? {
						name: "prefix",
						fn: z(() => [H(t.$slots, "prefix")]),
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
			}, 8, ["reference"]), J(R(U_), { to: R(a) }, {
				default: z(() => [J(R(H_), {
					"data-slot": "content",
					"data-selection": "",
					class: "z-[100]",
					side: o.value,
					align: s.value,
					"side-offset": c.value,
					onOpenAutoFocus: n[2] ||= Ul(() => {}, ["prevent"]),
					onInteractOutside: h
				}, {
					default: z(() => [q("div", {
						ref_key: "panelRef",
						ref: m,
						id: S,
						"data-slot": "content-body",
						"data-motion": "instant",
						class: "time-picker-panel max-h-48 w-44 overflow-y-auto rounded-6 bg-surface-elevation-2 p-1 text-base shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none",
						role: "listbox"
					}, [(W(!0), G(U, null, ra(D.value, (e, t) => (W(), G("button", {
						key: e.value,
						"data-value": e.value,
						id: C(t),
						type: "button",
						role: "option",
						class: P(["group flex h-7 w-full items-center rounded-4 px-2 text-left leading-tighter tabular-nums", k(e, t)]),
						"aria-selected": v.value === e.value || void 0,
						onClick: (t) => ee(e.value),
						onMouseenter: (e) => x.value = t
					}, [q("span", _w, I(e.label), 1)], 42, gw))), 128))], 512)]),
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
}), yw = {
	key: 0,
	"data-slot": "actions",
	"aria-label": "Shortcuts",
	class: "flex flex-col p-2 gap-0.5"
}, bw = { class: "flex flex-col" }, xw = { class: "flex flex-col gap-2 p-2 pt-0" }, Sw = "YYYY-MM-DD", Cw = "YYYY-MM-DD HH:mm:ss", ww = /* @__PURE__ */ V({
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
		let r = e, i = n, a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(r.open === !0);
		B(() => r.open, (e) => {
			typeof e == "boolean" && e !== o.value && (o.value = e);
		}), B(o, (e) => {
			i("update:open", e);
		});
		function s() {
			D();
		}
		function c() {
			j.value &&= (te(), !1);
		}
		t({
			open: () => a.value?.open(),
			close: () => a.value?.close(),
			focus: (e) => a.value?.focus(e)
		});
		let l = /* @__PURE__ */ L(null), u = /* @__PURE__ */ L(null);
		function d() {
			Jn(() => l.value?.focus());
		}
		let { resolvedSide: f, resolvedAlign: p, resolvedOffset: m } = RC(r), h = BC(r), g = zC(r), _ = /* @__PURE__ */ L(""), v = /* @__PURE__ */ L(""), y = /* @__PURE__ */ L(r.modelValue || ""), b = VC(() => r.format), x = Q(() => r.min), S = Q(() => r.max), C = Q(() => x.value ? b(x.value) : null), w = Q(() => S.value ? b(S.value) : null);
		function T(e) {
			return !!(r.isDateUnavailable?.(e) || C.value && e.endOf("day").isBefore(C.value) || w.value && e.startOf("day").isAfter(w.value));
		}
		function E(e) {
			if (!e) {
				if (r.clearable) _.value = "", v.value = "";
				else {
					let e = dC();
					_.value = e.format(Sw), v.value = e.format("HH:mm:ss");
				}
				return;
			}
			let t = b(e);
			if (!t) {
				_.value = "", v.value = "";
				return;
			}
			_.value = t.format(Sw), v.value = t.format("HH:mm:ss");
		}
		E(y.value);
		function D() {
			E(r.modelValue);
		}
		B(() => r.modelValue, (e) => {
			E(e);
		});
		let O = Q(() => {
			if (!_.value) return "";
			let e = pC(`${_.value} ${v.value || "00:00:00"}`);
			return e.isValid() ? e.format(Cw) : "";
		}), k = Q(() => O.value ? r.format ? pC(O.value).format(r.format) : O.value : ""), A = /* @__PURE__ */ L(k.value), j = /* @__PURE__ */ L(!1);
		B(k, (e) => {
			j.value || (A.value = e);
		});
		let M = Q(() => !C.value || !_.value ? "" : pC(_.value).isSame(C.value, "day") ? C.value.format("HH:mm:ss") : ""), ee = Q(() => !w.value || !_.value ? "" : pC(_.value).isSame(w.value, "day") ? w.value.format("HH:mm:ss") : "");
		B([
			M,
			ee,
			v,
			_
		], () => {
			if (!_.value || !v.value) return;
			let e = pC(`${_.value} ${v.value}`);
			C.value && e.isBefore(C.value) && (v.value = M.value || v.value), w.value && e.isAfter(w.value) && (v.value = ee.value || v.value);
		});
		function te(e = !1) {
			let t = A.value.trim();
			if (!t) {
				if (r.clearable) ae();
				else {
					let e = dC();
					ne(e), v.value = e.format("HH:mm:ss"), ie();
				}
				e && !h.value && (o.value = !1);
				return;
			}
			let n = b(t);
			n && !T(n) ? (ne(n), v.value = n.format("HH:mm:ss"), ie(), e && !h.value && (o.value = !1)) : A.value = k.value;
		}
		function ne(e) {
			let t = pC(e);
			!t.isValid() || T(t) || (_.value = t.format(Sw));
		}
		function N(e) {
			ne(e), ie(), j.value = !1, Jn(() => u.value?.focus?.());
		}
		function re(e) {
			v.value = e, j.value = !1, _.value && ie();
		}
		function ie() {
			if (!_.value) {
				ae();
				return;
			}
			let e = O.value, t = fC(e).format(Cw);
			t !== y.value && (i("update:modelValue", t), i("change", t), y.value = t), j.value || (A.value = k.value);
		}
		function ae() {
			!_.value && !v.value || (_.value = "", v.value = "", i("update:modelValue", ""), i("change", ""), y.value = "", A.value = "");
		}
		function oe(e) {
			ne(e), v.value = dC().format("HH:mm:ss"), ie(), j.value = !1, h.value || (o.value = !1);
		}
		function se() {
			ae(), h.value || (o.value = !1), j.value = !1;
		}
		return (e, t) => (W(), K(JC, {
			ref_key: "shellRef",
			ref: a,
			open: o.value,
			"onUpdate:open": t[0] ||= (e) => o.value = e,
			"input-value": A.value,
			"onUpdate:inputValue": t[1] ||= (e) => A.value = e,
			typing: j.value,
			"onUpdate:typing": t[2] ||= (e) => j.value = e,
			side: R(f),
			align: R(p),
			offset: R(m),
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
			readonly: R(g),
			"display-label": k.value,
			onBlur: t[3] ||= (e) => te(),
			onEnter: t[4] ||= (e) => te(!0),
			onOpen: s,
			onClose: c,
			onRequestFocus: d
		}, ia({
			default: z(({ close: t, open: n, disabled: i, setOpen: a }) => [q("div", { class: P(["flex", e.$slots.actions ? "w-fit divide-x divide-outline-gray-2" : "w-56"]) }, [e.$slots.actions ? (W(), G("aside", yw, [H(e.$slots, "actions", F(Y({
				selected: _.value,
				time: v.value,
				setDate: N,
				clear: se,
				close: t,
				open: n,
				disabled: i,
				setOpen: a
			})))])) : X("", !0), q("div", bw, [J(GC, {
				ref_key: "calendarRef",
				ref: l,
				"model-value": _.value,
				"today-label": "Now",
				min: x.value,
				max: S.value,
				"is-date-unavailable": r.isDateUnavailable,
				onSelect: N,
				onToday: oe
			}, null, 8, [
				"model-value",
				"min",
				"max",
				"is-date-unavailable"
			]), q("div", xw, [J(vw, {
				ref_key: "timePickerRef",
				ref: u,
				modelValue: v.value,
				typeable: r.typeable,
				side: "bottom",
				align: "start",
				placeholder: "Select time",
				min: M.value,
				max: ee.value,
				onChange: re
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
				fn: z((t) => [H(e.$slots, "trigger", F(Y(t)))]),
				key: "0"
			} : void 0,
			e.$slots.prefix ? {
				name: "prefix",
				fn: z((t) => [H(e.$slots, "prefix", F(Y(t)))]),
				key: "1"
			} : void 0,
			e.$slots.suffix ? {
				name: "suffix",
				fn: z((t) => [H(e.$slots, "suffix", F(Y(t)))]),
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
}), Tw = /* @__PURE__ */ V({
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
		let n = ky(), r = e, i = ba(), a = Q(() => (/* @__PURE__ */ new Set([
			"select",
			"combobox",
			"multiselect",
			"date",
			"daterange",
			"datetime",
			"time"
		])).has(r.type)), o = Q(() => {
			switch (r.type) {
				case "select": return Mb;
				case "combobox": return lx;
				case "multiselect": return kx;
				case "textarea": return Fb;
				case "checkbox": return zb;
				case "date": return ZC;
				case "daterange": return nw;
				case "datetime": return ww;
				case "time": return vw;
				default: return Wy;
			}
		}), s = Q(() => {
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
		}), c = /* @__PURE__ */ L(null);
		return t({ focus: (e) => c.value?.focus(e) }), (e, t) => (W(), K($i(o.value), Z({
			ref_key: "controlRef",
			ref: c,
			id: R(n)
		}, s.value, {
			class: [a.value ? "w-full" : null, R(i).class],
			style: R(i).style
		}), ia({ _: 2 }, [ra(Object.keys(e.$slots), (t) => ({
			name: t,
			fn: z((n) => [H(e.$slots, t, F(Y(n)))])
		}))]), 1040, [
			"id",
			"class",
			"style"
		]));
	}
}), { entries: Ew, setPrototypeOf: Dw, isFrozen: Ow, getPrototypeOf: kw, getOwnPropertyDescriptor: Aw } = Object, { freeze: jw, seal: Mw, create: Nw } = Object, { apply: Pw, construct: Fw } = typeof Reflect < "u" && Reflect;
jw ||= function(e) {
	return e;
}, Mw ||= function(e) {
	return e;
}, Pw ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, Fw ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var Iw = Xw(Array.prototype.forEach), Lw = Xw(Array.prototype.lastIndexOf), Rw = Xw(Array.prototype.pop), zw = Xw(Array.prototype.push), Bw = Xw(Array.prototype.splice), Vw = Xw(String.prototype.toLowerCase), Hw = Xw(String.prototype.toString), Uw = Xw(String.prototype.match), Ww = Xw(String.prototype.replace), Gw = Xw(String.prototype.indexOf), Kw = Xw(String.prototype.trim), qw = Xw(Object.prototype.hasOwnProperty), Jw = Xw(RegExp.prototype.test), Yw = Zw(TypeError);
function Xw(e) {
	return function(t) {
		t instanceof RegExp && (t.lastIndex = 0);
		var n = [...arguments].slice(1);
		return Pw(e, t, n);
	};
}
function Zw(e) {
	return function() {
		return Fw(e, [...arguments]);
	};
}
function Qw(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Vw;
	Dw && Dw(e, null);
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (Ow(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function $w(e) {
	for (let t = 0; t < e.length; t++) qw(e, t) || (e[t] = null);
	return e;
}
function eT(e) {
	let t = Nw(null);
	for (let [n, r] of Ew(e)) qw(e, n) && (t[n] = Array.isArray(r) ? $w(r) : r && typeof r == "object" && r.constructor === Object ? eT(r) : r);
	return t;
}
function tT(e, t) {
	for (; e !== null;) {
		let n = Aw(e, t);
		if (n) {
			if (n.get) return Xw(n.get);
			if (typeof n.value == "function") return Xw(n.value);
		}
		e = kw(e);
	}
	function n() {
		return null;
	}
	return n;
}
var nT = jw(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), rT = jw(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.enterkeyhint.exportparts.filter.font.g.glyph.glyphref.hkern.image.inputmode.line.lineargradient.marker.mask.metadata.mpath.part.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), iT = jw([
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
]), aT = jw([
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
]), oT = jw(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), sT = jw([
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
]), cT = jw(["#text"]), lT = jw(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns.slot".split(".")), uT = jw(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-rendering.textlength.type.u1.u2.unicode.values.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), dT = jw(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), fT = jw([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), pT = Mw(/\{\{[\w\W]*|[\w\W]*\}\}/gm), mT = Mw(/<%[\w\W]*|[\w\W]*%>/gm), hT = Mw(/\$\{[\w\W]*/gm), gT = Mw(/^data-[\-\w.\u00B7-\uFFFF]+$/), _T = Mw(/^aria-[\-\w]+$/), vT = Mw(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), yT = Mw(/^(?:\w+script|data):/i), bT = Mw(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), xT = Mw(/^html$/i), ST = Mw(/^[a-z][.\w]*(-[.\w]+)+$/i), CT = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	ARIA_ATTR: _T,
	ATTR_WHITESPACE: bT,
	CUSTOM_ELEMENT: ST,
	DATA_ATTR: gT,
	DOCTYPE_NAME: xT,
	ERB_EXPR: mT,
	IS_ALLOWED_URI: vT,
	IS_SCRIPT_OR_DATA: yT,
	MUSTACHE_EXPR: pT,
	TMPLIT_EXPR: hT
}), wT = {
	element: 1,
	text: 3,
	progressingInstruction: 7,
	comment: 8,
	document: 9
}, TT = function() {
	return typeof window > "u" ? null : window;
}, ET = function(e, t) {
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
}, DT = function() {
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
function OT() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : TT(), t = (e) => OT(e);
	if (t.version = "3.4.0", t.removed = [], !e || !e.document || e.document.nodeType !== wT.document || !e.Element) return t.isSupported = !1, t;
	let { document: n } = e, r = n, i = r.currentScript, { DocumentFragment: a, HTMLTemplateElement: o, Node: s, Element: c, NodeFilter: l, NamedNodeMap: u = e.NamedNodeMap || e.MozNamedAttrMap, HTMLFormElement: d, DOMParser: f, trustedTypes: p } = e, m = c.prototype, h = tT(m, "cloneNode"), g = tT(m, "remove"), _ = tT(m, "nextSibling"), v = tT(m, "childNodes"), y = tT(m, "parentNode");
	if (typeof o == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let b, x = "", { implementation: S, createNodeIterator: C, createDocumentFragment: w, getElementsByTagName: T } = n, { importNode: E } = r, D = DT();
	t.isSupported = typeof Ew == "function" && typeof y == "function" && S && S.createHTMLDocument !== void 0;
	let { MUSTACHE_EXPR: O, ERB_EXPR: k, TMPLIT_EXPR: A, DATA_ATTR: j, ARIA_ATTR: M, IS_SCRIPT_OR_DATA: ee, ATTR_WHITESPACE: te, CUSTOM_ELEMENT: ne } = CT, { IS_ALLOWED_URI: N } = CT, re = null, ie = Qw({}, [
		...nT,
		...rT,
		...iT,
		...oT,
		...cT
	]), ae = null, oe = Qw({}, [
		...lT,
		...uT,
		...dT,
		...fT
	]), se = Object.seal(Nw(null, {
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
	})), ce = null, le = null, ue = Object.seal(Nw(null, {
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
	})), de = !0, fe = !0, pe = !1, me = !0, P = !1, F = !0, he = !1, ge = !1, _e = !1, ve = !1, ye = !1, be = !1, xe = !0, I = !1, Se = !0, Ce = !1, we = {}, Te = null, Ee = Qw({}, [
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
	]), De = null, Oe = Qw({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), ke = null, Ae = Qw({}, [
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
	]), je = "http://www.w3.org/1998/Math/MathML", Me = "http://www.w3.org/2000/svg", Ne = "http://www.w3.org/1999/xhtml", Pe = Ne, Fe = !1, Ie = null, Le = Qw({}, [
		je,
		Me,
		Ne
	], Hw), Re = Qw({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]), ze = Qw({}, ["annotation-xml"]), Be = Qw({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), Ve = null, He = ["application/xhtml+xml", "text/html"], Ue = null, We = null, Ge = n.createElement("form"), Ke = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, qe = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (!(We && We === e)) {
			if ((!e || typeof e != "object") && (e = {}), e = eT(e), Ve = He.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, Ue = Ve === "application/xhtml+xml" ? Hw : Vw, re = qw(e, "ALLOWED_TAGS") ? Qw({}, e.ALLOWED_TAGS, Ue) : ie, ae = qw(e, "ALLOWED_ATTR") ? Qw({}, e.ALLOWED_ATTR, Ue) : oe, Ie = qw(e, "ALLOWED_NAMESPACES") ? Qw({}, e.ALLOWED_NAMESPACES, Hw) : Le, ke = qw(e, "ADD_URI_SAFE_ATTR") ? Qw(eT(Ae), e.ADD_URI_SAFE_ATTR, Ue) : Ae, De = qw(e, "ADD_DATA_URI_TAGS") ? Qw(eT(Oe), e.ADD_DATA_URI_TAGS, Ue) : Oe, Te = qw(e, "FORBID_CONTENTS") ? Qw({}, e.FORBID_CONTENTS, Ue) : Ee, ce = qw(e, "FORBID_TAGS") ? Qw({}, e.FORBID_TAGS, Ue) : eT({}), le = qw(e, "FORBID_ATTR") ? Qw({}, e.FORBID_ATTR, Ue) : eT({}), we = qw(e, "USE_PROFILES") ? e.USE_PROFILES : !1, de = e.ALLOW_ARIA_ATTR !== !1, fe = e.ALLOW_DATA_ATTR !== !1, pe = e.ALLOW_UNKNOWN_PROTOCOLS || !1, me = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, P = e.SAFE_FOR_TEMPLATES || !1, F = e.SAFE_FOR_XML !== !1, he = e.WHOLE_DOCUMENT || !1, ve = e.RETURN_DOM || !1, ye = e.RETURN_DOM_FRAGMENT || !1, be = e.RETURN_TRUSTED_TYPE || !1, _e = e.FORCE_BODY || !1, xe = e.SANITIZE_DOM !== !1, I = e.SANITIZE_NAMED_PROPS || !1, Se = e.KEEP_CONTENT !== !1, Ce = e.IN_PLACE || !1, N = e.ALLOWED_URI_REGEXP || vT, Pe = e.NAMESPACE || Ne, Re = e.MATHML_TEXT_INTEGRATION_POINTS || Re, ze = e.HTML_INTEGRATION_POINTS || ze, se = e.CUSTOM_ELEMENT_HANDLING || Nw(null), e.CUSTOM_ELEMENT_HANDLING && Ke(e.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (se.tagNameCheck = e.CUSTOM_ELEMENT_HANDLING.tagNameCheck), e.CUSTOM_ELEMENT_HANDLING && Ke(e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (se.attributeNameCheck = e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), e.CUSTOM_ELEMENT_HANDLING && typeof e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (se.allowCustomizedBuiltInElements = e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), P && (fe = !1), ye && (ve = !0), we && (re = Qw({}, cT), ae = Nw(null), we.html === !0 && (Qw(re, nT), Qw(ae, lT)), we.svg === !0 && (Qw(re, rT), Qw(ae, uT), Qw(ae, fT)), we.svgFilters === !0 && (Qw(re, iT), Qw(ae, uT), Qw(ae, fT)), we.mathMl === !0 && (Qw(re, oT), Qw(ae, dT), Qw(ae, fT))), ue.tagCheck = null, ue.attributeCheck = null, e.ADD_TAGS && (typeof e.ADD_TAGS == "function" ? ue.tagCheck = e.ADD_TAGS : (re === ie && (re = eT(re)), Qw(re, e.ADD_TAGS, Ue))), e.ADD_ATTR && (typeof e.ADD_ATTR == "function" ? ue.attributeCheck = e.ADD_ATTR : (ae === oe && (ae = eT(ae)), Qw(ae, e.ADD_ATTR, Ue))), e.ADD_URI_SAFE_ATTR && Qw(ke, e.ADD_URI_SAFE_ATTR, Ue), e.FORBID_CONTENTS && (Te === Ee && (Te = eT(Te)), Qw(Te, e.FORBID_CONTENTS, Ue)), e.ADD_FORBID_CONTENTS && (Te === Ee && (Te = eT(Te)), Qw(Te, e.ADD_FORBID_CONTENTS, Ue)), Se && (re["#text"] = !0), he && Qw(re, [
				"html",
				"head",
				"body"
			]), re.table && (Qw(re, ["tbody"]), delete ce.tbody), e.TRUSTED_TYPES_POLICY) {
				if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw Yw("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
				if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Yw("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
				b = e.TRUSTED_TYPES_POLICY, x = b.createHTML("");
			} else b === void 0 && (b = ET(p, i)), b !== null && typeof x == "string" && (x = b.createHTML(""));
			jw && jw(e), We = e;
		}
	}, Je = Qw({}, [
		...rT,
		...iT,
		...aT
	]), Ye = Qw({}, [...oT, ...sT]), Xe = function(e) {
		let t = y(e);
		(!t || !t.tagName) && (t = {
			namespaceURI: Pe,
			tagName: "template"
		});
		let n = Vw(e.tagName), r = Vw(t.tagName);
		return Ie[e.namespaceURI] ? e.namespaceURI === Me ? t.namespaceURI === Ne ? n === "svg" : t.namespaceURI === je ? n === "svg" && (r === "annotation-xml" || Re[r]) : !!Je[n] : e.namespaceURI === je ? t.namespaceURI === Ne ? n === "math" : t.namespaceURI === Me ? n === "math" && ze[r] : !!Ye[n] : e.namespaceURI === Ne ? t.namespaceURI === Me && !ze[r] || t.namespaceURI === je && !Re[r] ? !1 : !Ye[n] && (Be[n] || !Je[n]) : !!(Ve === "application/xhtml+xml" && Ie[e.namespaceURI]) : !1;
	}, Ze = function(e) {
		zw(t.removed, { element: e });
		try {
			y(e).removeChild(e);
		} catch {
			g(e);
		}
	}, Qe = function(e, n) {
		try {
			zw(t.removed, {
				attribute: n.getAttributeNode(e),
				from: n
			});
		} catch {
			zw(t.removed, {
				attribute: null,
				from: n
			});
		}
		if (n.removeAttribute(e), e === "is") if (ve || ye) try {
			Ze(n);
		} catch {}
		else try {
			n.setAttribute(e, "");
		} catch {}
	}, $e = function(e) {
		let t = null, r = null;
		if (_e) e = "<remove></remove>" + e;
		else {
			let t = Uw(e, /^[\r\n\t ]+/);
			r = t && t[0];
		}
		Ve === "application/xhtml+xml" && Pe === Ne && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = b ? b.createHTML(e) : e;
		if (Pe === Ne) try {
			t = new f().parseFromString(i, Ve);
		} catch {}
		if (!t || !t.documentElement) {
			t = S.createDocument(Pe, "template", null);
			try {
				t.documentElement.innerHTML = Fe ? x : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), Pe === Ne ? T.call(t, he ? "html" : "body")[0] : he ? t.documentElement : a;
	}, et = function(e) {
		return C.call(e.ownerDocument || e, e, l.SHOW_ELEMENT | l.SHOW_COMMENT | l.SHOW_TEXT | l.SHOW_PROCESSING_INSTRUCTION | l.SHOW_CDATA_SECTION, null);
	}, tt = function(e) {
		return e instanceof d && (typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || !(e.attributes instanceof u) || typeof e.removeAttribute != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function");
	}, nt = function(e) {
		return typeof s == "function" && e instanceof s;
	};
	function rt(e, n, r) {
		Iw(e, (e) => {
			e.call(t, n, r, We);
		});
	}
	let it = function(e) {
		let n = null;
		if (rt(D.beforeSanitizeElements, e, null), tt(e)) return Ze(e), !0;
		let r = Ue(e.nodeName);
		if (rt(D.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: re
		}), F && e.hasChildNodes() && !nt(e.firstElementChild) && Jw(/<[/\w!]/g, e.innerHTML) && Jw(/<[/\w!]/g, e.textContent) || F && e.namespaceURI === Ne && r === "style" && nt(e.firstElementChild) || e.nodeType === wT.progressingInstruction || F && e.nodeType === wT.comment && Jw(/<[/\w]/g, e.data)) return Ze(e), !0;
		if (ce[r] || !(ue.tagCheck instanceof Function && ue.tagCheck(r)) && !re[r]) {
			if (!ce[r] && ot(r) && (se.tagNameCheck instanceof RegExp && Jw(se.tagNameCheck, r) || se.tagNameCheck instanceof Function && se.tagNameCheck(r))) return !1;
			if (Se && !Te[r]) {
				let t = y(e) || e.parentNode, n = v(e) || e.childNodes;
				if (n && t) {
					let r = n.length;
					for (let i = r - 1; i >= 0; --i) {
						let r = h(n[i], !0);
						r.__removalCount = (e.__removalCount || 0) + 1, t.insertBefore(r, _(e));
					}
				}
			}
			return Ze(e), !0;
		}
		return e instanceof c && !Xe(e) || (r === "noscript" || r === "noembed" || r === "noframes") && Jw(/<\/no(script|embed|frames)/i, e.innerHTML) ? (Ze(e), !0) : (P && e.nodeType === wT.text && (n = e.textContent, Iw([
			O,
			k,
			A
		], (e) => {
			n = Ww(n, e, " ");
		}), e.textContent !== n && (zw(t.removed, { element: e.cloneNode() }), e.textContent = n)), rt(D.afterSanitizeElements, e, null), !1);
	}, at = function(e, t, r) {
		if (le[t] || xe && (t === "id" || t === "name") && (r in n || r in Ge)) return !1;
		if (!(fe && !le[t] && Jw(j, t)) && !(de && Jw(M, t)) && !(ue.attributeCheck instanceof Function && ue.attributeCheck(t, e))) {
			if (!ae[t] || le[t]) {
				if (!(ot(e) && (se.tagNameCheck instanceof RegExp && Jw(se.tagNameCheck, e) || se.tagNameCheck instanceof Function && se.tagNameCheck(e)) && (se.attributeNameCheck instanceof RegExp && Jw(se.attributeNameCheck, t) || se.attributeNameCheck instanceof Function && se.attributeNameCheck(t, e)) || t === "is" && se.allowCustomizedBuiltInElements && (se.tagNameCheck instanceof RegExp && Jw(se.tagNameCheck, r) || se.tagNameCheck instanceof Function && se.tagNameCheck(r)))) return !1;
			} else if (!ke[t] && !Jw(N, Ww(r, te, "")) && !((t === "src" || t === "xlink:href" || t === "href") && e !== "script" && Gw(r, "data:") === 0 && De[e]) && !(pe && !Jw(ee, Ww(r, te, ""))) && r) return !1;
		}
		return !0;
	}, ot = function(e) {
		return e !== "annotation-xml" && Uw(e, ne);
	}, st = function(e) {
		rt(D.beforeSanitizeAttributes, e, null);
		let { attributes: n } = e;
		if (!n || tt(e)) return;
		let r = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: ae,
			forceKeepAttr: void 0
		}, i = n.length;
		for (; i--;) {
			let { name: a, namespaceURI: o, value: s } = n[i], c = Ue(a), l = s, u = a === "value" ? l : Kw(l);
			if (r.attrName = c, r.attrValue = u, r.keepAttr = !0, r.forceKeepAttr = void 0, rt(D.uponSanitizeAttribute, e, r), u = r.attrValue, I && (c === "id" || c === "name") && (Qe(a, e), u = "user-content-" + u), F && Jw(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, u)) {
				Qe(a, e);
				continue;
			}
			if (c === "attributename" && Uw(u, "href")) {
				Qe(a, e);
				continue;
			}
			if (r.forceKeepAttr) continue;
			if (!r.keepAttr) {
				Qe(a, e);
				continue;
			}
			if (!me && Jw(/\/>/i, u)) {
				Qe(a, e);
				continue;
			}
			P && Iw([
				O,
				k,
				A
			], (e) => {
				u = Ww(u, e, " ");
			});
			let d = Ue(e.nodeName);
			if (!at(d, c, u)) {
				Qe(a, e);
				continue;
			}
			if (b && typeof p == "object" && typeof p.getAttributeType == "function" && !o) switch (p.getAttributeType(d, c)) {
				case "TrustedHTML":
					u = b.createHTML(u);
					break;
				case "TrustedScriptURL": u = b.createScriptURL(u);
			}
			if (u !== l) try {
				o ? e.setAttributeNS(o, a, u) : e.setAttribute(a, u), tt(e) ? Ze(e) : Rw(t.removed);
			} catch {
				Qe(a, e);
			}
		}
		rt(D.afterSanitizeAttributes, e, null);
	}, ct = function(e) {
		let t = null, n = et(e);
		for (rt(D.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) rt(D.uponSanitizeShadowNode, t, null), it(t), st(t), t.content instanceof a && ct(t.content);
		rt(D.afterSanitizeShadowDOM, e, null);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, o = null, c = null, l = null;
		if (Fe = !e, Fe && (e = "<!-->"), typeof e != "string" && !nt(e)) if (typeof e.toString == "function") {
			if (e = e.toString(), typeof e != "string") throw Yw("dirty is not a string, aborting");
		} else throw Yw("toString is not a function");
		if (!t.isSupported) return e;
		if (ge || qe(n), t.removed = [], typeof e == "string" && (Ce = !1), Ce) {
			if (e.nodeName) {
				let t = Ue(e.nodeName);
				if (!re[t] || ce[t]) throw Yw("root node is forbidden and cannot be sanitized in-place");
			}
		} else if (e instanceof s) i = $e("<!---->"), o = i.ownerDocument.importNode(e, !0), o.nodeType === wT.element && o.nodeName === "BODY" || o.nodeName === "HTML" ? i = o : i.appendChild(o);
		else {
			if (!ve && !P && !he && e.indexOf("<") === -1) return b && be ? b.createHTML(e) : e;
			if (i = $e(e), !i) return ve ? null : be ? x : "";
		}
		i && _e && Ze(i.firstChild);
		let u = et(Ce ? e : i);
		for (; c = u.nextNode();) it(c), st(c), c.content instanceof a && ct(c.content);
		if (Ce) return e;
		if (ve) {
			if (P) {
				i.normalize();
				let e = i.innerHTML;
				Iw([
					O,
					k,
					A
				], (t) => {
					e = Ww(e, t, " ");
				}), i.innerHTML = e;
			}
			if (ye) for (l = w.call(i.ownerDocument); i.firstChild;) l.appendChild(i.firstChild);
			else l = i;
			return (ae.shadowroot || ae.shadowrootmode) && (l = E.call(r, l, !0)), l;
		}
		let d = he ? i.outerHTML : i.innerHTML;
		return he && re["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && Jw(xT, i.ownerDocument.doctype.name) && (d = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + d), P && Iw([
			O,
			k,
			A
		], (e) => {
			d = Ww(d, e, " ");
		}), b && be ? b.createHTML(d) : d;
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		qe(e), ge = !0;
	}, t.clearConfig = function() {
		We = null, ge = !1;
	}, t.isValidAttribute = function(e, t, n) {
		We || qe({});
		let r = Ue(e), i = Ue(t);
		return at(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && zw(D[e], t);
	}, t.removeHook = function(e, t) {
		if (t !== void 0) {
			let n = Lw(D[e], t);
			return n === -1 ? void 0 : Bw(D[e], n, 1)[0];
		}
		return Rw(D[e]);
	}, t.removeHooks = function(e) {
		D[e] = [];
	}, t.removeAllHooks = function() {
		D = DT();
	}, t;
}
var kT = OT(), AT = ["innerHTML"], jT = /* @__PURE__ */ V({
	__name: "ErrorMessage",
	props: { message: {} },
	setup(e) {
		let t = e, n = {
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			"\"": "&quot;",
			"'": "&#39;"
		}, r = Q(() => My(t.message));
		function i(e) {
			return kT.isSupported ? kT.sanitize(e) : e.replace(/[&<>"']/g, (e) => n[e]);
		}
		let a = Q(() => r.value.map(i).join("\n"));
		return (e, t) => r.value.length ? (W(), G("div", {
			key: 0,
			class: "whitespace-pre-line text-sm text-ink-red-7",
			role: "alert",
			innerHTML: a.value
		}, null, 8, AT)) : X("", !0);
	}
}), MT = Nu("dialog-stack", () => ({
	dialogs: /* @__PURE__ */ L([]),
	nextId: 0
})).dialogs, NT = { key: 0 }, PT = /* @__PURE__ */ on([]), FT = /* @__PURE__ */ V({
	__name: "Dialogs",
	setup(e) {
		let t = Symbol.for("frappe-ui.dialogs-host"), n = hr(t, !1);
		mr(t, !0);
		let r = Symbol("dialogs-host");
		function i() {
			n || (PT.value.includes(r) || (PT.value = [...PT.value, r]), PT.value.length);
		}
		function a() {
			PT.value = PT.value.filter((e) => e !== r);
		}
		Bi(i), Wi(a), ji(i), Mi(a);
		let o = Q(() => PT.value[0] === r);
		return (e, t) => o.value ? (W(), G("div", NT, [(W(!0), G(U, null, ra(R(MT), (e) => (W(), K($i(e.component), { key: e.id }))), 128))])) : X("", !0);
	}
}), IT = 1, LT = new class {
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
		let { message: t, ...n } = e, r = typeof e.id == "number" || e.id && e.id?.length > 0 ? e.id : IT++, i = this.toasts.find((e) => e.id === r), a = e.dismissible === void 0 || e.dismissible;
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
			if (a = ["resolve", e], as(e)) i = !1, this.create({
				id: n,
				type: "default",
				message: e
			});
			else if (zT(e) && !e.ok) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(`HTTP error! status: ${e.status}`) : t.error, a = typeof t.description == "function" ? await t.description(`HTTP error! status: ${e.status}`) : t.description, o = typeof r == "object" && !as(r) ? r : {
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
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !as(r) ? r : {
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
				let r = typeof t.success == "function" ? await t.success(e) : t.success, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !as(r) ? r : {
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
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !as(r) ? r : {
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
		let n = t?.id || IT++, r = this.toasts.find((e) => e.id === n), i = t?.dismissible === void 0 || t.dismissible;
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
function RT(e, t) {
	let n = t?.id || IT++;
	return LT.create({
		message: e,
		id: n,
		type: "default",
		...t
	}), n;
}
var zT = (e) => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number", BT = Object.assign(RT, {
	success: LT.success,
	info: LT.info,
	warning: LT.warning,
	error: LT.error,
	custom: LT.custom,
	message: LT.message,
	promise: LT.promise,
	dismiss: LT.dismiss,
	loading: LT.loading
}, {
	getHistory: () => LT.toasts,
	getToasts: () => LT.getActiveToasts()
});
function VT(e) {
	return e.label !== void 0;
}
var HT = 3, UT = "24px", WT = "16px", GT = 4e3, KT = 356, qT = 14, JT = 45, YT = 200;
function XT() {
	let e = /* @__PURE__ */ L(!1);
	return yr(() => {
		let t = () => {
			e.value = document.hidden;
		};
		return document.addEventListener("visibilitychange", t), () => window.removeEventListener("visibilitychange", t);
	}), { isDocumentHidden: e };
}
function ZT(...e) {
	return e.filter(Boolean).join(" ");
}
function QT(e) {
	let [t, n] = e.split("-"), r = [];
	return t && r.push(t), n && r.push(n), r;
}
function $T(e, t) {
	let n = {};
	return [e, t].forEach((e, t) => {
		let r = t === 1, i = r ? "--mobile-offset" : "--offset", a = r ? WT : UT;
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
var eE = [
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
], tE = [
	"aria-label",
	"data-disabled",
	"data-close-button-position"
], nE = /* @__PURE__ */ V({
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
		let n = e, r = t, i = /* @__PURE__ */ L(null), a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(0), f = /* @__PURE__ */ L(0), p = /* @__PURE__ */ L(n.toast.duration || n.duration || GT), m = /* @__PURE__ */ L(null), h = /* @__PURE__ */ L(null), g = Q(() => n.index === 0), _ = Q(() => n.index + 1 <= n.visibleToasts), v = Q(() => n.toast.type), y = Q(() => n.toast.dismissible !== !1), b = Q(() => n.toast.class || ""), x = Q(() => n.descriptionClass || ""), S = Q(() => {
			let e = n.toast.position || n.position, t = n.heights.filter((t) => t.position === e).findIndex((e) => e.toastId === n.toast.id);
			return t >= 0 ? t : 0;
		}), C = Q(() => {
			let e = n.toast.position || n.position;
			return n.heights.filter((t) => t.position === e).reduce((e, t, n) => n >= S.value ? e : e + t.height, 0);
		}), w = Q(() => S.value * n.gap + C.value || 0), T = Q(() => n.toast.closeButton ?? n.closeButton), E = Q(() => n.toast.duration || n.duration || GT), D = /* @__PURE__ */ L(0), O = /* @__PURE__ */ L(0), k = /* @__PURE__ */ L(null), A = Q(() => n.position.split("-")), j = Q(() => A.value[0]), M = Q(() => A.value[1]), ee = Q(() => typeof n.toast.title != "string"), te = Q(() => typeof n.toast.description != "string"), { isDocumentHidden: ne } = XT(), N = Q(() => v.value && v.value === "loading");
		Bi(() => {
			o.value = !0, p.value = E.value;
		}), yr(async () => {
			if (!o.value || !h.value) return;
			await Jn();
			let e = h.value, t = e.style.height;
			e.style.height = "auto";
			let i = e.getBoundingClientRect().height;
			e.style.height = t, f.value = i, r("update:height", {
				toastId: n.toast.id,
				height: i,
				position: n.toast.position || n.position
			});
		});
		function re() {
			s.value = !0, d.value = w.value, setTimeout(() => {
				r("removeToast", n.toast);
			}, YT);
		}
		function ie() {
			if (N.value || !y.value) return {};
			re(), n.toast.onDismiss?.(n.toast);
		}
		function ae(e) {
			e.button !== 2 && (N.value || !y.value || (m.value = /* @__PURE__ */ new Date(), d.value = w.value, e.target.setPointerCapture(e.pointerId), e.target.tagName !== "BUTTON" && (c.value = !0, k.value = {
				x: e.clientX,
				y: e.clientY
			})));
		}
		function oe() {
			if (l.value || !y.value) return;
			k.value = null;
			let e = Number(h.value?.style.getPropertyValue("--swipe-amount-x").replace("px", "") || 0), t = Number(h.value?.style.getPropertyValue("--swipe-amount-y").replace("px", "") || 0), r = (/* @__PURE__ */ new Date()).getTime() - (m.value?.getTime() || 0), o = i.value === "x" ? e : t, s = Math.abs(o) / r;
			if (Math.abs(o) >= JT || s > .11) {
				d.value = w.value, n.toast.onDismiss?.(n.toast), i.value === "x" ? a.value = e > 0 ? "right" : "left" : a.value = t > 0 ? "down" : "up", re(), l.value = !0;
				return;
			}
			h.value?.style.setProperty("--swipe-amount-x", "0px"), h.value?.style.setProperty("--swipe-amount-y", "0px"), u.value = !1, c.value = !1, i.value = null;
		}
		function se(e) {
			if (!k.value || !y.value || (window?.getSelection()?.toString()?.length ?? !1)) return;
			let t = e.clientY - k.value.y, r = e.clientX - k.value.x, a = n.swipeDirections ?? QT(n.position);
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
		Bi(() => {
			if (o.value = !0, !h.value) return;
			let e = h.value.getBoundingClientRect().height;
			f.value = e;
			let t = [{
				toastId: n.toast.id,
				height: e,
				position: n.toast.position
			}, ...n.heights];
			r("update:heights", t);
		}), Ui(() => {
			h.value && r("removeToast", n.toast);
		}), yr((e) => {
			if (n.toast.promise && v.value === "loading" || n.toast.duration === Infinity || n.toast.type === "loading") return;
			let t;
			n.expanded || n.interacting || ne.value ? (() => {
				if (O.value < D.value) {
					let e = (/* @__PURE__ */ new Date()).getTime() - D.value;
					p.value -= e;
				}
				O.value = (/* @__PURE__ */ new Date()).getTime();
			})() : p.value !== Infinity && (D.value = (/* @__PURE__ */ new Date()).getTime(), t = setTimeout(() => {
				n.toast.onAutoClose?.(n.toast), re();
			}, p.value)), e(() => {
				clearTimeout(t);
			});
		}), B(() => n.toast.delete, (e) => {
			e !== void 0 && e && (re(), n.toast.onDismiss?.(n.toast));
		}, { deep: !0 });
		function ce() {
			c.value = !1, i.value = null, k.value = null;
		}
		return (e, t) => (W(), G("li", {
			tabindex: "0",
			ref_key: "toastRef",
			ref: h,
			class: P(R(ZT)(n.class, b.value, e.classes?.toast, e.toast.classes?.toast, e.classes?.[v.value], e.toast?.classes?.[v.value])),
			"data-sonner-toast": "",
			"data-rich-colors": e.toast.richColors ?? e.defaultRichColors,
			"data-styled": !(e.toast.component || e.toast?.unstyled || e.unstyled),
			"data-mounted": o.value,
			"data-promise": !!e.toast.promise,
			"data-swiped": u.value,
			"data-removed": s.value,
			"data-visible": _.value,
			"data-y-position": j.value,
			"data-x-position": M.value,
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
			style: ue({
				"--index": e.index,
				"--toasts-before": e.index,
				"--z-index": e.toasts.length - e.index,
				"--offset": `${s.value ? d.value : w.value}px`,
				"--initial-height": e.expandByDefault ? "auto" : `${f.value}px`,
				...e.style,
				...n.toast.style
			}),
			onDragend: ce,
			onPointerdown: ae,
			onPointerup: oe,
			onPointermove: se
		}, [T.value && !e.toast.component && v.value !== "loading" ? (W(), G("button", {
			key: 0,
			"aria-label": e.closeButtonAriaLabel || "Close toast",
			"data-disabled": N.value,
			"data-close-button": "true",
			"data-close-button-position": e.closeButtonPosition,
			class: P(R(ZT)(e.classes?.closeButton, e.toast?.classes?.closeButton)),
			onClick: ie
		}, [e.icons?.close ? (W(), K($i(e.icons?.close), { key: 0 })) : H(e.$slots, "close-icon", { key: 1 })], 10, tE)) : X("v-if", !0), e.toast.component ? (W(), K($i(e.toast.component), Z({ key: 1 }, e.toast.componentProps, {
			onCloseToast: ie,
			isPaused: e.$props.expanded || e.$props.interacting || R(ne)
		}), null, 16, ["isPaused"])) : (W(), G(U, { key: 2 }, [
			v.value !== "default" || e.toast.icon || e.toast.promise ? (W(), G("div", {
				key: 0,
				"data-icon": "",
				class: P(R(ZT)(e.classes?.icon, e.toast?.classes?.icon))
			}, [e.toast.icon ? (W(), K($i(e.toast.icon), { key: 0 })) : (W(), G(U, { key: 1 }, [v.value === "loading" ? H(e.$slots, "loading-icon", { key: 0 }) : v.value === "success" ? H(e.$slots, "success-icon", { key: 1 }) : v.value === "error" ? H(e.$slots, "error-icon", { key: 2 }) : v.value === "warning" ? H(e.$slots, "warning-icon", { key: 3 }) : v.value === "info" ? H(e.$slots, "info-icon", { key: 4 }) : X("v-if", !0)], 64))], 2)) : X("v-if", !0),
			q("div", {
				"data-content": "",
				class: P(R(ZT)(e.classes?.content, e.toast?.classes?.content))
			}, [q("div", {
				"data-title": "",
				class: P(R(ZT)(e.classes?.title, e.toast.classes?.title))
			}, [ee.value ? (W(), K($i(e.toast.title), F(Z({ key: 0 }, e.toast.componentProps)), null, 16)) : (W(), G(U, { key: 1 }, [fs(I(e.toast.title), 1)], 64))], 2), e.toast.description ? (W(), G("div", {
				key: 0,
				"data-description": "",
				class: P(R(ZT)(e.descriptionClass, x.value, e.classes?.description, e.toast.classes?.description))
			}, [te.value ? (W(), K($i(e.toast.description), F(Z({ key: 0 }, e.toast.componentProps)), null, 16)) : (W(), G(U, { key: 1 }, [fs(I(e.toast.description), 1)], 64))], 2)) : X("v-if", !0)], 2),
			e.toast.cancel ? (W(), G("button", {
				key: 1,
				style: ue(e.toast.cancelButtonStyle || e.cancelButtonStyle),
				class: P(R(ZT)(e.classes?.cancelButton, e.toast.classes?.cancelButton)),
				"data-button": "",
				"data-cancel": "",
				onClick: t[0] ||= (t) => {
					R(VT)(e.toast.cancel) && y.value && (e.toast.cancel.onClick?.(t), re());
				}
			}, I(R(VT)(e.toast.cancel) ? e.toast.cancel?.label : e.toast.cancel), 7)) : X("v-if", !0),
			e.toast.action ? (W(), G("button", {
				key: 2,
				style: ue(e.toast.actionButtonStyle || e.actionButtonStyle),
				class: P(R(ZT)(e.classes?.actionButton, e.toast.classes?.actionButton)),
				"data-button": "",
				"data-action": "",
				onClick: t[1] ||= (t) => {
					R(VT)(e.toast.action) && (e.toast.action.onClick?.(t), !t.defaultPrevented && re());
				}
			}, I(R(VT)(e.toast.action) ? e.toast.action?.label : e.toast.action), 7)) : X("v-if", !0)
		], 64))], 46, eE));
	}
}), rE = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, iE = {}, aE = {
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
function oE(e, t) {
	return W(), G("svg", aE, t[0] ||= [q("line", {
		x1: "18",
		y1: "6",
		x2: "6",
		y2: "18"
	}, null, -1), q("line", {
		x1: "6",
		y1: "6",
		x2: "18",
		y2: "18"
	}, null, -1)]);
}
var sE = /* @__PURE__ */ rE(iE, [["render", oE]]), cE = ["data-visible"], lE = { class: "sonner-spinner" }, uE = /* @__PURE__ */ V({
	__name: "Loader",
	props: { visible: { type: Boolean } },
	setup(e) {
		let t = Array(12).fill(0);
		return (e, n) => (W(), G("div", {
			class: "sonner-loading-wrapper",
			"data-visible": e.visible
		}, [q("div", lE, [(W(!0), G(U, null, ra(R(t), (e) => (W(), G("div", {
			key: `spinner-bar-${e}`,
			class: "sonner-loading-bar"
		}))), 128))])], 8, cE));
	}
}), dE = {}, fE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function pE(e, t) {
	return W(), G("svg", fE, t[0] ||= [q("path", {
		"fill-rule": "evenodd",
		d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var mE = /* @__PURE__ */ rE(dE, [["render", pE]]), hE = {}, gE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function _E(e, t) {
	return W(), G("svg", gE, t[0] ||= [q("path", {
		"fill-rule": "evenodd",
		d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var vE = /* @__PURE__ */ rE(hE, [["render", _E]]), yE = {}, bE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function xE(e, t) {
	return W(), G("svg", bE, t[0] ||= [q("path", {
		"fill-rule": "evenodd",
		d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var SE = /* @__PURE__ */ rE(yE, [["render", xE]]), CE = {}, wE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function TE(e, t) {
	return W(), G("svg", wE, t[0] ||= [q("path", {
		"fill-rule": "evenodd",
		d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var EE = /* @__PURE__ */ rE(CE, [["render", TE]]), DE = ["aria-label"], OE = [
	"data-sonner-theme",
	"dir",
	"data-theme",
	"data-rich-colors",
	"data-y-position",
	"data-x-position"
], kE = typeof window < "u" && typeof document < "u";
function AE() {
	if (typeof window > "u" || typeof document > "u") return "ltr";
	let e = document.documentElement.getAttribute("dir");
	return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e;
}
var jE = /* @__PURE__ */ V({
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
		gap: { default: qT },
		visibleToasts: { default: HT },
		closeButton: {
			type: Boolean,
			default: !1
		},
		toastOptions: { default: () => ({}) },
		class: { default: "" },
		style: {},
		offset: { default: UT },
		mobileOffset: { default: WT },
		dir: { default: "auto" },
		swipeDirections: {},
		icons: {},
		containerAriaLabel: { default: "Notifications" }
	},
	setup(e) {
		let t = e, n = ba(), r = /* @__PURE__ */ L([]), i = Q(() => t.id ? r.value.filter((e) => e.toasterId === t.id) : r.value.filter((e) => !e.toasterId));
		function a(e, t) {
			return i.value.filter((n) => !n.position && t === 0 || n.position === e);
		}
		let o = Q(() => {
			let e = i.value.filter((e) => e.position).map((e) => e.position);
			return e.length > 0 ? Array.from(new Set([t.position].concat(e))) : [t.position];
		}), s = Q(() => {
			let e = {};
			return o.value.forEach((t) => {
				e[t] = r.value.filter((e) => e.position === t);
			}), e;
		}), c = /* @__PURE__ */ L([]), l = /* @__PURE__ */ L({}), u = /* @__PURE__ */ L(!1);
		yr(() => {
			o.value.forEach((e) => {
				e in l.value || (l.value[e] = !1);
			});
		});
		let d = /* @__PURE__ */ L(t.theme === "system" ? typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : t.theme), f = /* @__PURE__ */ L(null), p = /* @__PURE__ */ L(null), m = /* @__PURE__ */ L(!1), h = t.hotkey.join("+").replace(/Key/g, "").replace(/Digit/g, "");
		function g(e) {
			r.value.find((t) => t.id === e.id)?.delete || LT.dismiss(e.id), r.value = r.value.filter(({ id: t }) => t !== e.id), setTimeout(() => {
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
		yr((e) => {
			e(LT.subscribe((e) => {
				if (e.dismiss) {
					requestAnimationFrame(() => {
						r.value = r.value.map((t) => t.id === e.id ? {
							...t,
							delete: !0
						} : t);
					});
					return;
				}
				Jn(() => {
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
		}), yr((e) => {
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
		}), yr(() => {
			f.value && p.value && (p.value.focus({ preventScroll: !0 }), p.value = null, m.value = !1);
		}), yr(() => {
			r.value.length <= 1 && Object.keys(l.value).forEach((e) => {
				l.value[e] = !1;
			});
		}), yr((e) => {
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
			kE && (document.addEventListener("keydown", n), e(() => {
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
		return (e, r) => (W(), G(U, null, [X(" Remove item from normal navigation flow, only available via hotkey "), q("section", {
			"aria-label": `${e.containerAriaLabel} ${R(h)}`,
			tabIndex: -1,
			"aria-live": "polite",
			"aria-relevant": "additions text",
			"aria-atomic": "false"
		}, [(W(!0), G(U, null, ra(o.value, (r, i) => (W(), G("ol", Z({
			key: r,
			ref_for: !0,
			ref_key: "listRef",
			ref: f,
			"data-sonner-toaster": "",
			"data-sonner-theme": d.value,
			class: t.class,
			dir: e.dir === "auto" ? AE() : e.dir,
			tabIndex: -1,
			"data-theme": e.theme,
			"data-rich-colors": e.richColors,
			"data-y-position": r.split("-")[0],
			"data-x-position": r.split("-")[1],
			style: {
				"--front-toast-height": `${c.value[0]?.height || 0}px`,
				"--width": `${R(KT)}px`,
				"--gap": `${e.gap}px`,
				...e.style,
				...R(n).style,
				...R($T)(e.offset, e.mobileOffset)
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
		}), [(W(!0), G(U, null, ra(a(r, i), (n, i) => (W(), K(nE, {
			key: n.id,
			heights: c.value,
			icons: e.icons,
			index: i,
			toast: n,
			defaultRichColors: e.richColors,
			duration: e.toastOptions?.duration ?? e.duration,
			class: P(e.toastOptions?.class ?? ""),
			descriptionClass: e.toastOptions?.descriptionClass,
			invert: e.invert,
			visibleToasts: e.visibleToasts,
			closeButton: e.toastOptions?.closeButton ?? e.closeButton,
			interacting: u.value,
			position: r,
			closeButtonPosition: e.toastOptions?.closeButtonPosition ?? e.closeButtonPosition,
			style: ue(e.toastOptions?.style),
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
			"close-icon": z(() => [H(e.$slots, "close-icon", {}, () => [J(sE)])]),
			"loading-icon": z(() => [H(e.$slots, "loading-icon", {}, () => [J(uE, { visible: n.type === "loading" }, null, 8, ["visible"])])]),
			"success-icon": z(() => [H(e.$slots, "success-icon", {}, () => [J(mE)])]),
			"error-icon": z(() => [H(e.$slots, "error-icon", {}, () => [J(EE)])]),
			"warning-icon": z(() => [H(e.$slots, "warning-icon", {}, () => [J(SE)])]),
			"info-icon": z(() => [H(e.$slots, "info-icon", {}, () => [J(vE)])]),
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
		]))), 128))], 16, OE))), 128))], 8, DE)], 2112));
	}
}), ME = /* @__PURE__ */ V({
	__name: "ToastProvider",
	setup(e) {
		return (e, t) => (W(), K(R(jE), {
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
}), NE = /* @__PURE__ */ V({
	__name: "FrappeUIProvider",
	setup(e) {
		return (e, t) => (W(), G(U, null, [
			J(ME),
			H(e.$slots, "default"),
			J(FT)
		], 64));
	}
}), PE = Symbol("frappe-ui.onErrorReported");
function FE(e, t) {
	if (t) {
		if (e && typeof e == "object") {
			let t = e;
			if (t[PE]) return;
			t[PE] = !0;
		}
		t(e);
	}
}
function IE(e) {
	if (!e) return !1;
	let t = e.split(/[?#]/)[0].replace(/\/+$/, "");
	return t === "/api/method/login" || t.endsWith("/api/method/login");
}
function LE(e) {
	let t = e;
	return wu({
		...e,
		transformRequest: (e) => {
			if (!e.url) throw Error("[frappeRequest] options.url is required");
			let t = Iu("requestHeaders") || {};
			typeof t == "function" && (t = t());
			let n = Object.assign({
				Accept: "application/json",
				"Content-Type": "application/json; charset=utf-8",
				"X-Frappe-Site-Name": window.location.hostname
			}, t, e.headers || {});
			window.csrf_token && window.csrf_token !== "{{ csrf_token }}" && (n["X-Frappe-CSRF-Token"] = window.csrf_token), !e.url.startsWith("/") && !/^https?:\/\//i.test(e.url) && (e.url = "/api/method/" + e.url);
			let r = Iu("requestBaseUrl"), i = e.credentials;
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
				if (i.docs || IE(r)) return i;
				if (i.exc) try {
					console.groupCollapsed(r), console.log(n);
					let e = JSON.parse(i.exc);
					for (let t of e) console.log(t);
					console.groupEnd();
				} catch (e) {
					console.warn("Error printing debug messages", e);
				}
				if (i._server_messages) {
					let e = Iu("serverMessagesHandler") || t.onServerMessages || null;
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
				}), s.messages = s.messages.filter(Boolean), s.messages.length || (s.messages = i._error_message ? [i._error_message] : ["Internal Server Error"]), FE(s, t.onError), s;
			}
		},
		transformError: (e) => {
			throw FE(e, t.onError), e;
		}
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/call.ts
function RE(e, t = {}, n = {}) {
	return LE({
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
function zE(e, t) {
	let { onClick: n, ...r } = t;
	return {
		...e,
		...r
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/icons/AlertCircleSolidIcon.vue
var BE = {}, VE = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function HE(e, t) {
	return W(), G("svg", VE, [...t[0] ||= [q("path", {
		d: "M8 1C11.866 1 15 4.13401 15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1ZM8 6.93652C7.72386 6.93652 7.5 7.16038 7.5 7.43652V11.1436C7.50005 11.4197 7.72389 11.6436 8 11.6436C8.27611 11.6436 8.49995 11.4197 8.5 11.1436V7.43652C8.5 7.16038 8.27614 6.93652 8 6.93652ZM8 4C7.51675 4 7.125 4.39175 7.125 4.875C7.125 5.35825 7.51675 5.75 8 5.75C8.48325 5.75 8.875 5.35825 8.875 4.875C8.875 4.39175 8.48325 4 8 4Z",
		fill: "currentColor"
	}, null, -1)]]);
}
var UE = /*#__PURE__*/ sy(BE, [["render", HE]]), WE = {}, GE = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function KE(e, t) {
	return W(), G("svg", GE, [...t[0] ||= [q("path", {
		d: "M8 1C11.866 1 15 4.13401 15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1ZM11.1055 5.28125C10.8924 5.10562 10.5771 5.13567 10.4014 5.34863L6.95215 9.53223L5.61035 7.79883C5.44143 7.58051 5.12757 7.54022 4.90918 7.70898C4.69088 7.8779 4.65061 8.19177 4.81934 8.41016L6.54395 10.6396C6.63696 10.7598 6.77972 10.8306 6.93164 10.833C7.08364 10.8354 7.22849 10.7687 7.3252 10.6514L11.1729 5.98438C11.3481 5.77144 11.3181 5.45689 11.1055 5.28125Z",
		fill: "currentColor"
	}, null, -1)]]);
}
var qE = /*#__PURE__*/ sy(WE, [["render", KE]]), JE = {}, YE = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function XE(e, t) {
	return W(), G("svg", YE, [...t[0] ||= [q("path", {
		"fill-rule": "evenodd",
		"clip-rule": "evenodd",
		d: "M7.35174 1.97129C7.64143 1.47669 8.35697 1.47669 8.64666 1.97129L15.0519 12.9078C15.3447 13.4077 14.9847 14.0365 14.4055 14.0367H1.59295C1.0138 14.0364 0.653701 13.4077 0.946469 12.9078L7.35174 1.97129ZM7.9992 10.4117C7.51609 10.4118 7.12433 10.8036 7.1242 11.2867C7.1242 11.7699 7.51601 12.1617 7.9992 12.1617C8.48245 12.1617 8.8742 11.77 8.8742 11.2867C8.87408 10.8036 8.48238 10.4117 7.9992 10.4117ZM8.00018 5.50742C7.72411 5.50742 7.5003 5.73139 7.50018 6.00742V9.25742C7.50018 9.53356 7.72404 9.75742 8.00018 9.75742C8.27615 9.75723 8.50018 9.53344 8.50018 9.25742V6.00742C8.50006 5.73151 8.27608 5.50762 8.00018 5.50742Z",
		fill: "currentColor"
	}, null, -1)]]);
}
var ZE = /*#__PURE__*/ sy(JE, [["render", XE]]), QE = {}, $E = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function eD(e, t) {
	return W(), G("svg", $E, [...t[0] ||= [q("path", {
		d: "M8 1C11.866 1 15 4.13401 15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1ZM10.8535 5.14648C10.6583 4.95122 10.3417 4.95122 10.1465 5.14648L8 7.29297L5.85352 5.14648C5.65825 4.95122 5.34175 4.95122 5.14648 5.14648C4.95122 5.34175 4.95122 5.65825 5.14648 5.85352L7.29297 8L5.14648 10.1465C4.95122 10.3417 4.95122 10.6583 5.14648 10.8535C5.34175 11.0488 5.65825 11.0488 5.85352 10.8535L8 8.70703L10.1465 10.8535C10.3417 11.0488 10.6583 11.0488 10.8535 10.8535C11.0488 10.6583 11.0488 10.3417 10.8535 10.1465L8.70703 8L10.8535 5.85352C11.0488 5.65825 11.0488 5.34175 10.8535 5.14648Z",
		fill: "currentColor"
	}, null, -1)]]);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/shared/statusIcon.ts
var tD = {
	gray: UE,
	blue: UE,
	green: qE,
	amber: ZE,
	red: /* @__PURE__ */ sy(QE, [["render", eD]])
};
function nD(e) {
	let t = Q(() => {
		let t = un(e.icon), n = un(e.theme);
		return t === !1 ? null : t === !0 || t === void 0 ? e.icons[n] : t;
	});
	return {
		resolvedIcon: t,
		lucideIcon: Q(() => dy(t.value) ? t.value : null),
		componentIcon: Q(() => t.value && typeof t.value != "string" ? t.value : null)
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Alert/types.ts
var rD = {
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
}, iD = [
	"role",
	"data-layout",
	"data-color"
], aD = {
	key: 0,
	"data-slot": "prefix",
	class: "mr-2 flex size-4 shrink-0 items-center justify-center"
}, oD = {
	key: 1,
	"data-slot": "title",
	class: "min-w-0 flex-1 truncate text-base-medium text-ink-gray-8"
}, sD = {
	key: 2,
	"data-slot": "actions",
	class: "ml-1.5 flex shrink-0 items-center gap-1"
}, cD = {
	key: 0,
	"data-slot": "prefix",
	class: "flex size-4 shrink-0 items-center justify-center"
}, lD = {
	key: 1,
	"data-slot": "title",
	class: "min-w-0 text-base-medium text-ink-gray-8"
}, uD = {
	key: 0,
	class: "mt-1 flex flex-col items-start gap-3"
}, dD = {
	key: 0,
	"data-slot": "description",
	class: "text-p-base text-ink-gray-6"
}, fD = {
	key: 1,
	"data-slot": "actions",
	class: "flex items-center gap-1"
}, pD = /* @__PURE__ */ V({
	__name: "Alert",
	props: rD,
	emits: ["dismiss"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = gy();
		yr(() => {
			typeof n.icon == "string" && py("Alert", "icon", n.icon);
		});
		let a = Q(() => n.description || i.description || n.secondaryAction ? "banner" : "row"), o = Q(() => n.theme === "red" || n.theme === "amber" ? "alert" : "status"), s = {
			gray: "text-ink-gray-7",
			blue: "text-ink-blue-5",
			green: "text-ink-green-5",
			amber: "text-ink-amber-5",
			red: "text-ink-red-5"
		}, { lucideIcon: c, componentIcon: l } = nD({
			icon: () => n.icon,
			theme: () => n.theme,
			icons: tD
		}), u = Q(() => !!(i.prefix || c.value || l.value)), d = Q(() => s[n.theme]), f = Q(() => !!(n.title || i.title)), p = Q(() => !!(n.description || i.description)), m = Q(() => !!(i.actions || n.primaryAction || n.secondaryAction));
		function h() {
			r("dismiss");
		}
		let g = /* @__PURE__ */ Gt({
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
		let v = Q(() => n.primaryAction?.loading ?? g.primary), y = Q(() => n.secondaryAction?.loading ?? g.secondary), b = Q(() => n.primaryAction ? zE({
			variant: "ghost",
			size: "sm"
		}, n.primaryAction) : void 0), x = {
			gray: "!text-ink-gray-7",
			blue: "!text-ink-blue-6",
			green: "!text-ink-green-6",
			amber: "!text-ink-amber-6",
			red: "!text-ink-red-6"
		}, S = Q(() => n.primaryAction && !n.primaryAction.variant && !n.primaryAction.theme ? x[n.theme] : void 0), C = Q(() => n.primaryAction ? zE({
			variant: "outline",
			theme: "gray",
			size: "md"
		}, n.primaryAction) : void 0), w = Q(() => n.primaryAction && !n.primaryAction.variant ? "shadow-sm !border-transparent" : void 0), T = Q(() => n.secondaryAction ? zE({
			variant: "ghost",
			theme: "gray",
			size: "md"
		}, n.secondaryAction) : void 0), E = Q(() => n.secondaryAction && !n.secondaryAction.variant && !n.secondaryAction.theme ? "!text-ink-gray-7" : void 0);
		return (e, t) => (W(), G("div", {
			role: o.value,
			"data-layout": a.value,
			"data-color": n.theme,
			class: P(["rounded-6 bg-surface-gray-1", a.value === "row" ? "flex h-10 items-center py-1.5 pl-3.5 pr-1.5" : "relative p-3"])
		}, [a.value === "row" ? (W(), G(U, { key: 0 }, [
			u.value ? (W(), G("div", aD, [H(e.$slots, "prefix", {}, () => [R(c) ? (W(), G("span", {
				key: 0,
				class: P(["size-4", [R(c), d.value]]),
				"aria-hidden": "true"
			}, null, 2)) : R(l) ? (W(), K($i(R(l)), {
				key: 1,
				class: P(["size-4", d.value])
			}, null, 8, ["class"])) : X("", !0)])])) : X("", !0),
			f.value ? (W(), G("div", oD, [H(e.$slots, "title", {}, () => [fs(I(n.title), 1)])])) : X("", !0),
			e.$slots.actions || n.primaryAction ? (W(), G("div", sD, [H(e.$slots, "actions", { dismiss: h }, () => [n.primaryAction ? (W(), K(vy, Z({
				key: 0,
				"data-slot": "action"
			}, b.value, {
				loading: v.value,
				class: S.value,
				onClick: t[0] ||= (e) => _("primary", n.primaryAction)
			}), null, 16, ["loading", "class"])) : X("", !0)])])) : X("", !0),
			n.dismissible ? (W(), K(vy, {
				key: 3,
				"data-slot": "dismiss",
				class: P(["shrink-0", e.$slots.actions || n.primaryAction ? "ml-1" : "ml-1.5"]),
				variant: "ghost",
				theme: "gray",
				size: "sm",
				icon: "lucide-x",
				"aria-label": "Dismiss",
				onClick: h
			}, null, 8, ["class"])) : X("", !0)
		], 64)) : (W(), G(U, { key: 1 }, [
			q("div", { class: P(["flex items-center gap-1.5", n.dismissible ? "pr-8" : ""]) }, [u.value ? (W(), G("div", cD, [H(e.$slots, "prefix", {}, () => [R(c) ? (W(), G("span", {
				key: 0,
				class: P(["size-4", [R(c), d.value]]),
				"aria-hidden": "true"
			}, null, 2)) : R(l) ? (W(), K($i(R(l)), {
				key: 1,
				class: P(["size-4", d.value])
			}, null, 8, ["class"])) : X("", !0)])])) : X("", !0), f.value ? (W(), G("div", lD, [H(e.$slots, "title", {}, () => [fs(I(n.title), 1)])])) : X("", !0)], 2),
			p.value || m.value ? (W(), G("div", uD, [p.value ? (W(), G("p", dD, [H(e.$slots, "description", {}, () => [fs(I(n.description), 1)])])) : X("", !0), m.value ? (W(), G("div", fD, [H(e.$slots, "actions", { dismiss: h }, () => [n.primaryAction ? (W(), K(vy, Z({
				key: 0,
				"data-slot": "action"
			}, C.value, {
				loading: v.value,
				class: w.value,
				onClick: t[1] ||= (e) => _("primary", n.primaryAction)
			}), null, 16, ["loading", "class"])) : X("", !0), n.secondaryAction ? (W(), K(vy, Z({
				key: 1,
				"data-slot": "action"
			}, T.value, {
				loading: y.value,
				class: E.value,
				onClick: t[2] ||= (e) => _("secondary", n.secondaryAction)
			}), null, 16, ["loading", "class"])) : X("", !0)])])) : X("", !0)])) : X("", !0),
			n.dismissible ? (W(), K(vy, {
				key: 1,
				"data-slot": "dismiss",
				class: "absolute right-1.5 top-1.5",
				variant: "ghost",
				theme: "gray",
				size: "xs",
				icon: "lucide-x",
				"aria-label": "Dismiss",
				onClick: h
			})) : X("", !0)
		], 64))], 10, iD));
	}
}), mD = /* @__PURE__ */ V({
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
		}, i = Q(() => [Ay(Ay(n, t.theme, "gray", {
			component: "Badge",
			prop: "theme"
		}), t.variant, "subtle", {
			component: "Badge",
			prop: "variant"
		}), Ay(r, t.size, "md", {
			component: "Badge",
			prop: "size"
		})]), a = Q(() => t.size === "lg" ? "size-3" : "size-2.5");
		return (e, n) => (W(), G("div", { class: P(["inline-flex select-none items-center gap-1 overflow-clip rounded-full leading-tighter whitespace-nowrap", i.value]) }, [
			e.$slots.prefix ? (W(), G("div", {
				key: 0,
				class: P(["inline-flex shrink-0 items-center justify-center", a.value])
			}, [H(e.$slots, "prefix")], 2)) : X("", !0),
			H(e.$slots, "default", {}, () => [fs(I(t.label?.toString()), 1)]),
			e.$slots.suffix ? (W(), G("div", {
				key: 1,
				class: P(["inline-flex shrink-0 items-center justify-center", a.value])
			}, [H(e.$slots, "suffix")], 2)) : X("", !0)
		], 2));
	}
}), hD = { class: "flex flex-col gap-1" }, gD = { class: "flex items-center" }, _D = "me-2 size-4 flex-shrink-0 text-ink-gray-6", vD = /* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "Switch",
	props: /*@__PURE__*/ wa({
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
		let n = e, r = Ka(e, "modelValue"), i = ba(), a = /* @__PURE__ */ L(null), o = Q(() => Object.fromEntries(Object.entries(i).filter(([e]) => e !== "class" && e !== "style")));
		t({ focus: (e) => a.value?.$el?.focus(e) });
		let s = gy();
		ya();
		let { inputId: c, labelId: l, descriptionId: u, errorMessageId: d, describedBy: f, hasError: p, errorLines: m, showDescription: h, rendersDescription: g, dataAttrs: _ } = Ny(n, {
			size: () => n.size,
			disabled: () => n.disabled,
			state: () => r.value ? "checked" : "unchecked",
			hasLabelSlot: () => !!s.label,
			hasDescriptionSlot: () => !!s.description
		}), v = Q(() => [
			"relative inline-flex flex-shrink-0 cursor-pointer rounded-full border-transparent transition-colors duration-100 ease-in-out items-center",
			n.padded ? "focus:outline-none focus:ring-0" : "",
			"disabled:cursor-not-allowed disabled:bg-surface-gray-3",
			r.value ? "bg-surface-gray-10 enabled:hover:bg-surface-gray-9 active:bg-surface-gray-8 group-hover:enabled:bg-surface-gray-9" : "bg-surface-gray-4 enabled:hover:bg-surface-gray-5 active:bg-surface-gray-6 group-hover:enabled:bg-surface-gray-5",
			n.size === "md" ? "h-5 w-8 border-[3px]" : n.size === "sm" ? "h-4 w-[26px] border-2" : "h-3.5 w-[24px] border-2"
		]), y = Q(() => [
			"pointer-events-none inline-block transform rounded-full bg-surface-base shadow ring-0 transition duration-100 ease-in-out",
			n.size === "md" ? "h-3.5 w-3.5" : n.size === "sm" ? "h-3 w-3" : "h-2.5 w-2.5",
			n.size === "md" ? r.value ? "translate-x-3 rtl:-translate-x-3" : "translate-x-0" : (n.size, r.value ? "translate-x-2.5 rtl:-translate-x-2.5" : "translate-x-0")
		]), b = Q(() => ["leading-tight select-none", n.disabled ? "cursor-not-allowed" : "cursor-pointer"]), x = Q(() => n.controlPosition ?? "end"), S = Q(() => {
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
		}), C = Q(() => {
			if (x.value === "start") return n.size === "md" ? "ps-[42px]" : n.size === "sm" ? "ps-9" : "ps-8";
		}), w = Q(() => n.description || s.description ? "mt-0.5" : n.padded ? "mt-1" : "-mt-0.5"), T = Q(() => {
			if (!n.padded) return;
			let e = g.value || p.value, t = ["group rounded-4 transition-colors", e ? n.size === "md" ? "px-3 py-2" : n.size === "sm" ? "px-2 py-1.5" : "px-1.5 py-1.5" : n.size === "md" ? "h-8 px-3" : n.size === "sm" ? "h-7 px-2" : "h-6 px-1.5"];
			return e || t.push("justify-center"), t.push(x.value === "start" ? "w-fit" : "w-full"), t.push(n.disabled ? "cursor-not-allowed" : "cursor-pointer hover:bg-surface-gray-3 active:bg-surface-gray-4 [&:has(:focus-visible)]:ring-2 [&:has(:focus-visible)]:ring-outline-gray-3"), t;
		}), E = (e) => {
			if (!n.padded || n.disabled) return;
			let t = e.target;
			t.closest("[data-slot=\"control\"]") || t.closest("[data-slot=\"label\"]") || (r.value = !r.value);
		};
		return (e, t) => (W(), G("div", {
			class: P(["flex flex-col", [T.value, R(i).class]]),
			style: ue(R(i).style),
			onClick: E
		}, [q("div", { class: P(S.value) }, [q("div", hD, [q("div", gD, [n.icon && typeof n.icon == "string" ? (W(), G("span", {
			key: 0,
			class: P([n.icon, _D]),
			"aria-hidden": "true"
		}, null, 2)) : n.icon ? (W(), K($i(n.icon), {
			key: 1,
			class: P(_D)
		})) : X("", !0), n.label || e.$slots.label ? (W(), K(Iy, {
			key: 2,
			id: R(l),
			"for-id": R(c),
			label: n.label,
			required: n.required,
			color: "gray-7",
			disabled: n.disabled,
			class: P(b.value)
		}, ia({ _: 2 }, [e.$slots.label ? {
			name: "default",
			fn: z((t) => [H(e.$slots, "label", F(Y(t)))]),
			key: "0"
		} : void 0]), 1032, [
			"id",
			"for-id",
			"label",
			"required",
			"disabled",
			"class"
		])) : X("", !0)])]), J(R(Pv), Z({
			ref_key: "switchRef",
			ref: a,
			id: R(c),
			modelValue: r.value,
			"onUpdate:modelValue": t[0] ||= (e) => r.value = e,
			class: v.value,
			disabled: n.disabled,
			"aria-required": n.required || void 0,
			"aria-invalid": R(p) || void 0,
			"aria-errormessage": R(p) ? R(d) : void 0,
			"aria-describedby": R(f),
			"data-slot": "control"
		}, {
			...R(_),
			...o.value
		}), {
			default: z(() => [J(R(Fv), { class: P(y.value) }, null, 8, ["class"])]),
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
		])], 2), R(h) || R(p) || e.$slots.description ? (W(), G("div", {
			key: 0,
			class: P([w.value, C.value])
		}, [R(h) || e.$slots.description ? (W(), K(Ry, {
			key: 0,
			id: R(u),
			description: n.description,
			disabled: n.disabled
		}, {
			default: z(() => [e.$slots.description ? H(e.$slots, "description", { key: 0 }) : X("", !0)]),
			_: 3
		}, 8, [
			"id",
			"description",
			"disabled"
		])) : X("", !0), R(p) ? (W(), K(By, {
			key: 1,
			id: R(d),
			lines: R(m)
		}, null, 8, ["id", "lines"])) : X("", !0)], 2)) : X("", !0)], 6));
	}
}), yD = /* @__PURE__ */ V({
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
		let t = /* @__PURE__ */ V({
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
		return (n, r) => (W(), K(R(t), { content: e.content }, null, 8, ["content"]));
	}
}), bD = {
	content: "menu-content z-[100] min-w-40 divide-y divide-outline-elevation-2 rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none",
	group: "p-1.5",
	groupLabel: "flex h-7 items-center px-2 text-sm font-medium leading-tighter text-ink-gray-4",
	itemIcon: "size-4 shrink-0",
	itemIconPlaceholder: "size-4 shrink-0",
	chevronIcon: "size-4 shrink-0",
	menuItem: "cursor-pointer rounded-4 outline-none data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed"
};
function xD(e) {
	return "group" in e && ("options" in e || "items" in e);
}
function SD(e) {
	return !e.options && e.items, e.options ?? [];
}
function CD(e) {
	return e.switch === !0;
}
function wD(e) {
	return Array.isArray(e.submenu);
}
function TD(e) {
	return "component" in e && e.component, !e.condition || e.condition();
}
function ED(e) {
	return e ?? "gray";
}
function DD(e) {
	return {
		...e,
		theme: ED(e.theme),
		selected: !!e.selected
	};
}
function OD(e) {
	return (e || []).filter(Boolean).filter(TD).map(DD);
}
function kD(e = []) {
	let t = [], n = null, r = 0;
	function i() {
		if (!n || !n.options.length) {
			n = null;
			return;
		}
		t.push(n), n = null;
	}
	for (let [a, o] of e.entries()) if (o) {
		if (xD(o)) {
			i();
			let e = OD(SD(o));
			if (!e.length) continue;
			let { items: n, ...r } = o;
			t.push({
				...r,
				key: o.key ?? a,
				options: e
			});
			continue;
		}
		TD(o) && (n ||= {
			key: `implicit-${r++}`,
			group: "",
			hideLabel: !0,
			options: []
		}, n.options.push(DD(o)));
	}
	return i(), t;
}
function AD(e) {
	return e.options.some((e) => !!e.icon);
}
function jD(e) {
	return e.disabled ? "text-ink-gray-4" : e.theme === "red" ? "text-ink-red-7" : "text-ink-gray-6";
}
function MD(e) {
	return e.disabled ? "text-ink-gray-4" : e.theme === "red" ? "text-ink-red-7" : "text-ink-gray-7";
}
function ND(e) {
	return e.theme === "red" ? "focus:bg-surface-red-3 data-[highlighted]:bg-surface-red-3 data-[state=open]:bg-surface-red-3" : [
		"focus:bg-surface-alpha-gray-2 data-[highlighted]:bg-surface-alpha-gray-2 data-[state=open]:bg-surface-alpha-gray-2",
		"data-[state=checked]:bg-surface-gray-3",
		"data-[highlighted]:data-[state=checked]:bg-surface-gray-4"
	].join(" ");
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Menu/MenuItemContent.vue?vue&type=script&setup=true&lang.ts
var PD = {
	key: 3,
	class: "min-w-0"
}, FD = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, ID = /*#__PURE__*/ sy(/* @__PURE__ */ V({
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
		let t = e, n = Q(() => t.item.slot ? `item-${t.item.slot}` : void 0), r = Q(() => !!t.item.selected);
		yr(() => {
			py("Dropdown", "item.icon", t.item.icon);
		});
		let i = Q(() => t.slotFns?.["item-prefix"]?.({
			item: t.item,
			close: t.close,
			selected: r.value
		})), a = Q(() => t.slotFns?.["item-label"]?.({
			item: t.item,
			close: t.close,
			selected: r.value
		})), o = Q(() => {
			if (n.value) return t.slotFns?.[n.value]?.({
				item: t.item,
				close: t.close,
				selected: r.value
			});
		}), s = Q(() => t.slotFns?.["item-suffix"]?.({
			item: t.item,
			close: t.close,
			selected: r.value
		})), c = Q(() => ({
			item: t.item,
			close: t.close,
			selected: r.value
		})), l = Q(() => t.item.slots?.prefix?.(c.value)), u = Q(() => t.item.slots?.label?.(c.value)), d = Q(() => t.item.slots?.suffix?.(c.value)), f = Q(() => qy(i.value)), p = Q(() => qy(l.value)), m = Q(() => qy(o.value)), h = Q(() => qy(a.value)), g = Q(() => qy(u.value)), _ = Q(() => qy(s.value)), v = Q(() => qy(d.value));
		function y(e) {
			t.item.onClick?.(e);
		}
		return (t, n) => (W(), K(Qy, {
			selected: r.value,
			disabled: e.item.disabled
		}, {
			prefix: z(() => [f.value ? (W(), K(yD, {
				key: 0,
				content: i.value
			}, null, 8, ["content"])) : p.value ? (W(), K(yD, {
				key: 1,
				content: l.value
			}, null, 8, ["content"])) : R(dy)(e.item.icon) ? (W(), G("span", {
				key: 2,
				class: P([
					e.item.icon,
					R(bD).itemIcon,
					R(jD)(e.item)
				]),
				"aria-hidden": "true"
			}, null, 2)) : R(fy)(e.item.icon) ? (W(), G("span", {
				key: 3,
				class: P([R(bD).itemIcon, "inline-flex items-center justify-center text-base leading-none"]),
				"aria-hidden": "true"
			}, I(e.item.icon), 3)) : e.item.icon && typeof e.item.icon != "string" ? (W(), K($i(e.item.icon), {
				key: 4,
				class: P([R(bD).itemIcon, R(jD)(e.item)])
			}, null, 8, ["class"])) : e.reserveIconSpace ? (W(), G("div", {
				key: 5,
				class: P(R(bD).itemIconPlaceholder)
			}, null, 2)) : X("", !0)]),
			label: z(() => [m.value ? (W(), K(yD, {
				key: 0,
				content: o.value
			}, null, 8, ["content"])) : h.value ? (W(), K(yD, {
				key: 1,
				content: a.value
			}, null, 8, ["content"])) : g.value ? (W(), K(yD, {
				key: 2,
				content: u.value
			}, null, 8, ["content"])) : (W(), G("div", PD, [q("div", { class: P(["truncate leading-tighter", R(MD)(e.item)]) }, I(e.item.label), 3), e.item.description ? (W(), G("div", FD, I(e.item.description), 1)) : X("", !0)]))]),
			suffix: z(() => [_.value ? (W(), K(yD, {
				key: 0,
				content: s.value
			}, null, 8, ["content"])) : v.value ? (W(), K(yD, {
				key: 1,
				content: d.value
			}, null, 8, ["content"])) : e.trailing === "switch" ? (W(), K(vD, {
				key: 2,
				class: "ml-auto",
				disabled: e.item.disabled,
				"model-value": e.item.switchValue || !1,
				"onUpdate:modelValue": y
			}, null, 8, ["disabled", "model-value"])) : e.trailing === "submenu" ? (W(), G("span", {
				key: 3,
				class: P([
					"lucide-chevron-right",
					R(bD).chevronIcon,
					R(jD)(e.item)
				]),
				"aria-hidden": "true"
			}, null, 2)) : X("", !0)]),
			_: 1
		}, 8, ["selected", "disabled"]));
	}
}), [["__scopeId", "data-v-10432782"]]), LD = /* @__PURE__ */ V({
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
		let t = e, n = ba();
		function r() {
			let e = Jy(t.content);
			return e ? ds(e, n) : null;
		}
		return (e, t) => (W(), K($i({ render: r })));
	}
}), RD = ["data-disabled"], zD = {
	key: 1,
	"data-slot": "empty",
	class: "p-1.5 text-base text-ink-gray-5"
}, BD = /*#__PURE__*/ sy(/* @__PURE__ */ V({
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
		let t = e, n = Qv(() => t.portalTo), r = ty(), i = Q(() => t.groups.some((e) => e.options.length));
		async function a(e, t) {
			if (e.route && r) {
				await r.push(e.route);
				return;
			}
			!CD(e) && !wD(e) && e.onClick?.(t);
		}
		return (t, r) => {
			let o = Zi("Menu", !0);
			return i.value ? (W(!0), G(U, { key: 0 }, ra(e.groups, (t, r) => (W(), G("div", {
				key: t.key ?? t.group ?? r,
				"data-slot": "group",
				class: P(R(bD).group)
			}, [t.group && !t.hideLabel ? (W(), K($i(e.primitives.Label), {
				key: 0,
				"data-slot": "group-label",
				class: P(R(bD).groupLabel)
			}, {
				default: z(() => [e.slotFns?.["group-label"] ? (W(), K(yD, {
					key: 0,
					content: e.slotFns["group-label"]?.({ group: t })
				}, null, 8, ["content"])) : (W(), G(U, { key: 1 }, [fs(I(t.group), 1)], 64))]),
				_: 2
			}, 1032, ["class"])) : X("", !0), (W(!0), G(U, null, ra(t.options, (r, i) => (W(), G(U, { key: r.value ?? r.label ?? i }, [R(wD)(r) ? (W(), K($i(e.primitives.Sub), { key: 0 }, {
				default: z(() => [(W(), K($i(e.primitives.SubTrigger), {
					"data-slot": "item",
					"data-disabled": r.disabled ? "" : void 0,
					disabled: r.disabled,
					class: P([
						R(bD).menuItem,
						R(ND)(r),
						"data-[disabled]:cursor-not-allowed"
					])
				}, {
					default: z(() => [J(ID, {
						item: r,
						close: e.close,
						"reserve-icon-space": R(AD)(t),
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
				])), (W(), K($i(e.primitives.Portal), { to: R(n) }, {
					default: z(() => [(W(), K($i(e.primitives.SubContent), {
						"data-slot": "content",
						class: P(R(bD).content),
						"side-offset": 4
					}, {
						default: z(() => [J(o, {
							groups: R(kD)(r.submenu),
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
			}, 1024)) : R(CD)(r) ? (W(), G("div", {
				key: 1,
				"data-slot": "item",
				"data-disabled": r.disabled ? "" : void 0,
				class: "rounded-4"
			}, [J(ID, {
				item: r,
				close: e.close,
				"reserve-icon-space": R(AD)(t),
				"slot-fns": e.slotFns,
				trailing: "switch"
			}, null, 8, [
				"item",
				"close",
				"reserve-icon-space",
				"slot-fns"
			])], 8, RD)) : e.slotFns?.item ? (W(), K($i(e.primitives.Item), {
				key: 2,
				"as-child": "",
				"data-slot": "item",
				"data-disabled": r.disabled ? "" : void 0,
				disabled: r.disabled,
				class: "data-[disabled]:cursor-not-allowed",
				onSelect: (e) => a(r, e)
			}, {
				default: z(() => [J(LD, { content: e.slotFns.item?.({
					item: r,
					close: e.close,
					selected: !!r.selected
				}) }, null, 8, ["content"])]),
				_: 2
			}, 1064, [
				"data-disabled",
				"disabled",
				"onSelect"
			])) : r.slots?.item ? (W(), K($i(e.primitives.Item), {
				key: 3,
				"as-child": "",
				"data-slot": "item",
				"data-disabled": r.disabled ? "" : void 0,
				disabled: r.disabled,
				class: "data-[disabled]:cursor-not-allowed",
				onSelect: (e) => a(r, e)
			}, {
				default: z(() => [J(LD, { content: r.slots.item({
					item: r,
					close: e.close,
					selected: !!r.selected
				}) }, null, 8, ["content"])]),
				_: 2
			}, 1064, [
				"data-disabled",
				"disabled",
				"onSelect"
			])) : (W(), K($i(e.primitives.Item), {
				key: 4,
				"data-slot": "item",
				"data-disabled": r.disabled ? "" : void 0,
				"data-state": r.selected ? "checked" : void 0,
				disabled: r.disabled,
				class: P(["data-[disabled]:cursor-not-allowed", [R(bD).menuItem, R(ND)(r)]]),
				onSelect: (e) => a(r, e)
			}, {
				default: z(() => [J(ID, {
					item: r,
					close: e.close,
					"reserve-icon-space": R(AD)(t),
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
			]))], 64))), 128))], 2))), 128)) : (W(), G("div", zD, [e.slotFns?.empty ? (W(), K(yD, {
				key: 0,
				content: e.slotFns.empty?.()
			}, null, 8, ["content"])) : (W(), G(U, { key: 1 }, [fs("No options")], 64))]));
		};
	}
}), [["__scopeId", "data-v-461154d3"]]), VD = /* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "Dropdown",
	props: /*@__PURE__*/ wa({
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
		let t = Ka(e, "open"), n = ba(), r = gy(), i = e, a = Qv(() => i.portalTo);
		function o() {
			t.value = !1;
		}
		function s(e) {
			u.value && e || (t.value = e);
		}
		let c = {
			Item: Y_,
			Label: X_,
			Portal: Z_,
			Sub: Q_,
			SubContent: $_,
			SubTrigger: ev
		}, l = Q(() => kD(i.options)), u = Q(() => i.button?.disabled === !0 || n.disabled !== void 0 && n.disabled !== !1), d = null;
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
		return ke(m), (i, d) => (W(), K(R(q_), {
			open: t.value,
			"onUpdate:open": d[0] ||= (e) => t.value = e
		}, {
			default: z(({ open: t }) => [J(R(tv), {
				"as-child": "",
				"data-slot": "trigger",
				disabled: u.value,
				onPointerdown: f
			}, {
				default: z(() => [i.$slots.trigger ? H(i.$slots, "trigger", F(Z({ key: 0 }, {
					...R(n),
					open: t,
					setOpen: s,
					close: o,
					disabled: u.value
				}))) : i.$slots.default ? H(i.$slots, "default", F(Z({ key: 1 }, {
					...R(n),
					open: t,
					setOpen: s,
					close: o,
					disabled: u.value
				}))) : (W(), K(R(vy), F(Z({ key: 2 }, {
					...e.button,
					...R(n)
				})), {
					default: z(() => [fs(I(e.button?.label || "Options"), 1)]),
					_: 1
				}, 16))]),
				_: 2
			}, 1032, ["disabled"]), J(R(Z_), { to: R(a) }, {
				default: z(() => [J(R(J_), {
					"data-slot": "content",
					"data-motion": "instant",
					class: P(R(bD).content),
					side: e.side,
					align: e.align,
					"side-offset": e.offset,
					style: ue({ width: e.matchTriggerWidth ? "var(--reka-dropdown-menu-trigger-width)" : void 0 })
				}, {
					default: z(() => [J(BD, {
						groups: l.value,
						"portal-to": e.portalTo,
						close: o,
						"slot-fns": R(r),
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
}), HD = {
	class: "flex min-w-0 items-center",
	ref: "crumbsRef"
}, UD = { class: "flex min-w-0 items-center text-ellipsis whitespace-nowrap leading-tighter" }, WD = ["title"], GD = ["href", "onClick"], KD = ["title"], qD = ["onClick"], JD = ["title"], YD = {
	key: 3,
	class: "mx-0.5 text-base text-ink-gray-4",
	"aria-hidden": "true"
}, XD = /* @__PURE__ */ V({
	__name: "Breadcrumbs",
	props: { items: {} },
	setup(e) {
		let t = ni("crumbsRef"), n = e, r = ty(), i = /* @__PURE__ */ L(!1), a = Q(() => (n.items || []).filter(Boolean));
		Od(t, () => {
			t.value && (i.value = !1, Jn(() => {
				let e = t.value?.scrollWidth || 0, n = t.value?.clientWidth || 0;
				i.value = e > n;
			}));
		});
		let o = Q(() => a.value.slice(0, -2).map((e) => {
			let t = () => {
				e.onClick && e.onClick(), e.route && r.push(e.route);
			};
			return {
				...e,
				icon: null,
				label: e.label,
				onClick: t
			};
		})), s = Q(() => a.value.slice(i.value ? -2 : 0));
		function c(e) {
			return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
		}
		function l(e, t) {
			e.onClick && (c(t) || (t.preventDefault(), e.onClick(t)));
		}
		return (e, t) => {
			let n = Zi("router-link");
			return W(), G("div", HD, [i.value && a.value.length > 2 ? (W(), G(U, { key: 0 }, [J(R(VD), {
				class: "h-7",
				options: o.value
			}, {
				default: z(() => [J(R(vy), { variant: "ghost" }, {
					icon: z(() => [...t[0] ||= [q("span", { class: "lucide-ellipsis size-4 text-ink-gray-5" }, null, -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["options"]), t[1] ||= q("span", {
				class: "ml-1 mr-0.5 text-base text-ink-gray-4",
				"aria-hidden": "true"
			}, " / ", -1)], 64)) : X("", !0), q("div", UD, [(W(!0), G(U, null, ra(s.value, (t, r) => (W(), G(U, { key: t.label }, [t.route ? (W(), K(n, {
				key: 0,
				to: t.route,
				onClick: (e) => t.onClick?.(e),
				class: P(["flex items-center rounded-4 px-0.5 py-1 text-lg-medium leading-tighter", [r == s.value.length - 1 ? "min-w-0 text-ink-gray-9" : "text-ink-gray-5 hover:text-ink-gray-7"]])
			}, {
				default: z(() => [
					H(e.$slots, "prefix", { item: t }),
					q("span", {
						class: P(r == s.value.length - 1 && "min-w-0 truncate"),
						title: r == s.value.length - 1 ? t.label : void 0
					}, I(t.label), 11, WD),
					H(e.$slots, "suffix", { item: t })
				]),
				_: 2
			}, 1032, [
				"to",
				"onClick",
				"class"
			])) : t.href ? (W(), G("a", {
				key: 1,
				href: t.href,
				onClick: (e) => l(t, e),
				class: P(["flex items-center rounded-4 px-0.5 py-1 text-lg-medium leading-tighter", [r == s.value.length - 1 ? "min-w-0 text-ink-gray-9" : "text-ink-gray-5 hover:text-ink-gray-7"]])
			}, [
				H(e.$slots, "prefix", { item: t }),
				q("span", {
					class: P(r == s.value.length - 1 && "min-w-0 truncate"),
					title: r == s.value.length - 1 ? t.label : void 0
				}, I(t.label), 11, KD),
				H(e.$slots, "suffix", { item: t })
			], 10, GD)) : (W(), G("button", {
				key: 2,
				onClick: (e) => t.onClick?.(e),
				class: P(["flex items-center rounded-4 px-0.5 py-1 text-lg-medium leading-tighter", [r == s.value.length - 1 ? "min-w-0 text-ink-gray-9" : "text-ink-gray-5 hover:text-ink-gray-7"]])
			}, [
				H(e.$slots, "prefix", { item: t }),
				q("span", {
					class: P(r == s.value.length - 1 && "min-w-0 truncate"),
					title: r == s.value.length - 1 ? t.label : void 0
				}, I(t.label), 11, JD),
				H(e.$slots, "suffix", { item: t })
			], 10, qD)), r == s.value.length - 1 ? X("", !0) : (W(), G("span", YD, " / "))], 64))), 128))])], 512);
		};
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/fileSize.ts
function ZD() {
	let e = Number(Iu("maxFileSize"));
	return Number.isFinite(e) && e > 0 ? e : null;
}
function QD(e) {
	if (e >= 1048576) {
		let t = e / 1024 / 1024;
		return `${Number.isInteger(t) ? t : t.toFixed(1)} MB`;
	}
	return e >= 1024 ? `${Math.round(e / 1024)} KB` : `${e} B`;
}
function $D(e) {
	if (!e) return null;
	let t = ZD();
	return !t || e.size <= t ? null : `This file is ${QD(e.size)}; the limit is ${QD(t)}.`;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/useFileUpload.ts
function eO(e = {}) {
	return e.private ?? !0;
}
var tO = class extends Error {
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
function nO(e) {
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
function rO(e) {
	let t = nO(e);
	if (t.length) return t.join("\n");
	if (e?.message) return e.message;
	if (e?._error_message) return e._error_message;
	if (e?.exc_type === "MaxFileSizeReachedError") {
		let e = ZD();
		return e ? `File size exceeded the maximum allowed size of ${QD(e)}.` : "File size exceeds the maximum allowed limit.";
	}
	return "Error Uploading File";
}
var iO = class {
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
			let i = $D(e);
			if (i) {
				r(new tO(i, { kind: "file-size" }));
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
				this.trigger("error"), r(new tO("Upload failed", { kind: "network" }));
			}), a.addEventListener("abort", () => {
				this.trigger("error"), r(new tO("Upload cancelled", { kind: "abort" }));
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
						message: ZD() == null ? "File size exceeds the maximum allowed limit" : `File size exceeded the maximum allowed size of ${QD(ZD())}.`,
						httpStatus: 413
					};
					else try {
						e = JSON.parse(a.responseText);
					} catch {}
					e && e.exc && console.error(JSON.parse(e.exc)[0]), this.trigger("error", e), r(new tO(rO(e), {
						kind: "server",
						status: a.status,
						messages: nO(e),
						response: e
					}));
				}
			};
			let o = t.upload_endpoint || "/api/method/upload_file";
			a.open("POST", o, !0), a.setRequestHeader("Accept", "application/json"), window.csrf_token && window.csrf_token !== "{{ csrf_token }}" && a.setRequestHeader("X-Frappe-CSRF-Token", window.csrf_token);
			let s = new FormData();
			e && s.append("file", e, e.name), s.append("is_private", eO(t) ? "1" : "0"), s.append("folder", t.folder || "Home"), t.file_url && s.append("file_url", t.file_url), t.doctype && s.append("doctype", t.doctype), t.docname && s.append("docname", t.docname), t.fieldname && s.append("fieldname", t.fieldname), t.method && s.append("method", t.method), t.type && s.append("type", t.type), t.optimize && (s.append("optimize", "1"), t.max_width && s.append("max_width", t.max_width.toString()), t.max_height && s.append("max_height", t.max_height.toString())), a.send(s);
		});
	}
}, aO = ["data-state"], oO = ["accept"], sO = /* @__PURE__ */ V({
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
		let n = e, r = t, i = /* @__PURE__ */ L(null), a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L(0), c = /* @__PURE__ */ L(0), l = /* @__PURE__ */ L(null), u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ L(null), f = /* @__PURE__ */ L(!1), p = Q(() => Array.isArray(n.fileTypes) ? n.fileTypes.join(",") : n.fileTypes), m = Q(() => {
			let e = Math.floor(s.value / c.value * 100);
			return Number.isNaN(e) ? 0 : e;
		}), h = Q(() => f.value && !l.value), g = Q(() => o.value ? "uploading" : h.value ? "success" : l.value ? "error" : "idle"), _ = Q(() => ({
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
			l.value = null, s.value = 0, c.value = 0, f.value = !1, a.value = new iO(), a.value.on("start", () => {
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
		return (e, t) => (W(), G("div", {
			"data-slot": "root",
			"data-state": g.value
		}, [q("input", {
			ref_key: "input",
			ref: i,
			type: "file",
			accept: p.value,
			class: "hidden",
			onChange: y
		}, null, 40, oO), H(e.$slots, "default", F(Y({
			file: d.value,
			uploading: o.value,
			progress: m.value,
			uploaded: s.value,
			message: u.value,
			error: l.value,
			total: c.value,
			success: h.value,
			openFileSelector: v
		})), () => [q("div", null, [J(R(vy), {
			onClick: v,
			loading: o.value
		}, {
			default: z(() => [fs(I(o.value ? `Uploading ${m.value}%` : "Upload File"), 1)]),
			_: 1
		}, 8, ["loading"]), J(R(jT), {
			message: l.value ?? void 0,
			class: "mt-1"
		}, null, 8, ["message"])])])], 8, aO));
	}
}), cO = Oy;
cO.Title = Dp, cO.Description = Sp, cO.Close = Rf;
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Toast/toast.ts
var lO = [
	"a",
	"em",
	"strong",
	"i",
	"b",
	"u"
];
function uO(e) {
	if (typeof e != "string") return e;
	let t = kT.sanitize(e, { ALLOWED_TAGS: lO });
	return () => $("span", { innerHTML: t });
}
function dO(e) {
	return !e || e.description == null ? e : {
		...e,
		description: uO(e.description)
	};
}
function fO(e, t, n) {
	let r = uO(t);
	switch (n = dO(n), e) {
		case "success": return BT.success(r, n);
		case "error": return BT.error(r, n);
		case "warning": return BT.warning(r, n);
		case "info": return BT.info(r, n);
		default: return BT(r, n);
	}
}
function pO(e, t) {
	return BT(uO(e), dO(t));
}
var mO = Object.assign(pO, BT, {
	success: (e, t) => fO("success", e, t),
	error: (e, t) => fO("error", e, t),
	warning: (e, t) => fO("warning", e, t),
	info: (e, t) => fO("info", e, t),
	message: (e, t) => BT.message(uO(e), dO(t)),
	loading: (e, t) => BT.loading(uO(e), dO(t)),
	custom: ((e, t) => BT.custom(e, dO(t))),
	promise: ((e, t) => BT.promise(e, dO(t)))
}), hO = { class: "flex w-64 flex-col gap-1 p-1" }, gO = { class: "truncate" }, _O = { class: "flex shrink-0 items-center" }, vO = { class: "max-h-64 overflow-y-auto" }, yO = ["onClick"], bO = {
	key: 0,
	class: "px-2 py-1.5 text-sm text-ink-gray-5"
}, xO = {
	__name: "ColumnsMenu",
	props: {
		columns: {
			type: Array,
			required: !0
		},
		available: {
			type: Array,
			required: !0
		},
		defaults: {
			type: Array,
			required: !0
		}
	},
	emits: ["update:columns"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ L(!1), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L("");
		B(i, (e) => {
			e || (a.value = !1, o.value = "");
		});
		let s = Q(() => {
			let e = o.value.trim().toLowerCase();
			return n.available.filter((t) => !n.columns.some((e) => e.key === t.key) && (!e || t.label.toLowerCase().includes(e)));
		});
		function c(e) {
			r("update:columns", e.map((e) => ({ ...e })));
		}
		function l(e, t) {
			let r = [...n.columns];
			[r[e + t], r[e]] = [r[e], r[e + t]], c(r);
		}
		function u(e) {
			c([...n.columns, {
				key: e.key,
				label: e.label,
				type: e.type,
				width: "1fr"
			}]), a.value = !1, o.value = "";
		}
		return (t, n) => {
			let r = Zi("Button");
			return W(), K(R(KC), {
				open: i.value,
				"onUpdate:open": n[4] ||= (e) => i.value = e,
				align: "end"
			}, {
				trigger: z(() => [J(r, { label: t.__("Columns") }, {
					prefix: z(() => [J(R(yu), { class: "size-4" })]),
					_: 1
				}, 8, ["label"])]),
				default: z(() => [q("div", hO, [a.value ? (W(), G(U, { key: 1 }, [
					J(R(Wy), {
						modelValue: o.value,
						"onUpdate:modelValue": n[2] ||= (e) => o.value = e,
						placeholder: t.__("Search fields")
					}, null, 8, ["modelValue", "placeholder"]),
					q("div", vO, [(W(!0), G(U, null, ra(s.value, (e) => (W(), G("button", {
						key: e.key,
						type: "button",
						class: "block w-full truncate rounded px-2 py-1.5 text-left text-base text-ink-gray-8 hover:bg-surface-gray-2",
						onClick: (t) => u(e)
					}, I(t.__(e.label)), 9, yO))), 128)), s.value.length ? X("", !0) : (W(), G("p", bO, I(t.__("No more fields")), 1))]),
					J(r, {
						variant: "ghost",
						class: "justify-start",
						label: t.__("Back"),
						onClick: n[3] ||= (e) => a.value = !1
					}, {
						prefix: z(() => [J(R(_u), { class: "size-4" })]),
						_: 1
					}, 8, ["label"])
				], 64)) : (W(), G(U, { key: 0 }, [
					(W(!0), G(U, null, ra(e.columns, (n, i) => (W(), G("div", {
						key: n.key,
						class: "flex items-center justify-between gap-2 rounded px-2 py-1 text-base text-ink-gray-8 hover:bg-surface-gray-2"
					}, [q("span", gO, I(t.__(n.label)), 1), q("div", _O, [J(r, {
						variant: "ghost",
						size: "sm",
						disabled: i === 0,
						"aria-label": t.__("Move up"),
						onClick: (e) => l(i, -1)
					}, {
						default: z(() => [J(R(vu), { class: "size-3.5" })]),
						_: 1
					}, 8, [
						"disabled",
						"aria-label",
						"onClick"
					]), J(r, {
						variant: "ghost",
						size: "sm",
						disabled: e.columns.length === 1,
						"aria-label": t.__("Remove column"),
						onClick: (t) => c(e.columns.filter((e, t) => t !== i))
					}, {
						default: z(() => [J(R(Su), { class: "size-3.5" })]),
						_: 1
					}, 8, [
						"disabled",
						"aria-label",
						"onClick"
					])])]))), 128)),
					n[5] ||= q("div", { class: "my-1 border-t border-outline-gray-2" }, null, -1),
					J(r, {
						variant: "ghost",
						class: "justify-start",
						label: t.__("Add Column"),
						onClick: n[0] ||= (e) => a.value = !0
					}, {
						prefix: z(() => [J(R(bu), { class: "size-4" })]),
						_: 1
					}, 8, ["label"]),
					J(r, {
						variant: "ghost",
						class: "justify-start",
						label: t.__("Reset to Default"),
						onClick: n[1] ||= (t) => c(e.defaults)
					}, {
						prefix: z(() => [J(R(xu), { class: "size-4" })]),
						_: 1
					}, 8, ["label"])
				], 64))])]),
				_: 1
			}, 8, ["open"]);
		};
	}
}, SO = { class: "flex flex-col gap-3" }, CO = { class: "text-sm text-ink-gray-6" }, wO = { class: "flex flex-col gap-1" }, TO = { class: "flex items-center gap-1" }, EO = {
	key: 0,
	class: "text-sm text-ink-gray-5"
}, DO = { class: "flex justify-end gap-2" }, OO = {
	__name: "CustomizeQuickFilters",
	props: /*@__PURE__*/ wa({
		doctype: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		current: {
			type: Array,
			required: !0
		}
	}, {
		modelValue: {
			type: Boolean,
			default: !1
		},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ wa(["saved"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = e, r = t, i = Ka(e, "modelValue"), a = /* @__PURE__ */ L([]), o = /* @__PURE__ */ L([]), s = /* @__PURE__ */ L(""), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ L(""), u = /* @__PURE__ */ new Set([
			"name",
			"owner",
			"modified_by",
			"_user_tags",
			"_liked_by",
			"_comments",
			"_assign",
			"creation",
			"modified"
		]), d = Q(() => o.value.filter((e) => !u.has(e.fieldname) && !a.value.some((t) => t.fieldname === e.fieldname)));
		B(i, async (e) => {
			if (e && (l.value = "", a.value = n.current.map((e) => ({
				fieldname: e.fieldname,
				label: e.label
			})), !o.value.length)) try {
				o.value = await RE("crm.api.doc.get_filterable_fields", { doctype: n.doctype }) || [];
			} catch (e) {
				l.value = e.messages?.[0] || __("Could not load the fields");
			}
		});
		function f(e) {
			let t = o.value.find((t) => t.fieldname === e);
			t && a.value.push({
				fieldname: t.fieldname,
				label: t.label
			}), s.value = "";
		}
		function p(e, t) {
			let n = a.value;
			[n[e + t], n[e]] = [n[e], n[e + t]];
		}
		async function m() {
			c.value = !0, l.value = "";
			try {
				await RE("crm.api.doc.update_quick_filters", {
					doctype: n.doctype,
					quick_filters: JSON.stringify(a.value.map((e) => e.fieldname)),
					old_filters: JSON.stringify(n.current.map((e) => e.fieldname))
				}), mO.success(__("Quick filters updated")), i.value = !1, r("saved");
			} catch (e) {
				l.value = e.messages?.[0] || __("Could not save the quick filters");
			} finally {
				c.value = !1;
			}
		}
		return (t, n) => {
			let r = Zi("Button"), o = Zi("ErrorMessage"), u = Zi("Dialog");
			return W(), K(u, {
				open: i.value,
				"onUpdate:open": n[2] ||= (e) => i.value = e,
				title: t.__("Customize Quick Filters"),
				size: "md"
			}, {
				default: z(() => [q("div", SO, [
					q("p", CO, I(t.__("The filters shown above the {0} list, for everyone.", [t.__(e.label).toLowerCase()])), 1),
					q("div", wO, [(W(!0), G(U, null, ra(a.value, (e, n) => (W(), G("div", {
						key: e.fieldname,
						class: "flex items-center justify-between rounded-md border border-outline-gray-2 px-3 py-1.5 text-base text-ink-gray-8"
					}, [q("span", null, I(t.__(e.label)), 1), q("div", TO, [J(r, {
						variant: "ghost",
						size: "sm",
						disabled: n === 0,
						"aria-label": t.__("Move up"),
						onClick: (e) => p(n, -1)
					}, {
						default: z(() => [J(R(vu), { class: "size-3.5" })]),
						_: 1
					}, 8, [
						"disabled",
						"aria-label",
						"onClick"
					]), J(r, {
						variant: "ghost",
						size: "sm",
						"aria-label": t.__("Remove"),
						onClick: (e) => a.value.splice(n, 1)
					}, {
						default: z(() => [J(R(Su), { class: "size-3.5" })]),
						_: 1
					}, 8, ["aria-label", "onClick"])])]))), 128)), a.value.length ? X("", !0) : (W(), G("p", EO, I(t.__("No quick filters.")), 1))]),
					J(R(Mb), {
						modelValue: s.value,
						"onUpdate:modelValue": [n[0] ||= (e) => s.value = e, f],
						placeholder: t.__("Add filter"),
						options: d.value.map((e) => ({
							label: t.__(e.label),
							value: e.fieldname
						}))
					}, null, 8, [
						"modelValue",
						"placeholder",
						"options"
					]),
					l.value ? (W(), K(o, {
						key: 0,
						message: l.value
					}, null, 8, ["message"])) : X("", !0)
				])]),
				actions: z(() => [q("div", DO, [J(r, {
					label: t.__("Cancel"),
					onClick: n[1] ||= (e) => i.value = !1
				}, null, 8, ["label"]), J(r, {
					variant: "solid",
					label: t.__("Save"),
					loading: c.value,
					onClick: m
				}, null, 8, ["label", "loading"])])]),
				_: 1
			}, 8, ["open", "title"]);
		};
	}
}, kO = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
			innerHTML: "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /><path d=\"M21 3v5h-5\" /><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /><path d=\"M8 16H3v5\" />"
		});
	}
}, AO = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, jO = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, MO = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
			innerHTML: "<path d=\"M2 5h20\" /><path d=\"M6 12h12\" /><path d=\"M9 19h6\" />"
		});
	}
}, NO = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, PO = /* @__PURE__ */ Gt([]);
function FO(e) {
	let t = /* @__PURE__ */ Gt({
		...e,
		show: !1
	});
	PO.push(t), setTimeout(() => t.show = !0, 0);
}
var IO = /* @__PURE__ */ V({
	name: "MsuiteDialogs",
	setup() {
		return () => PO.map((e, t) => $(cO, {
			key: t,
			title: e.title,
			size: e.size,
			actions: e.actions,
			open: e.show,
			"onUpdate:open": (t) => {
				e.show = t, t || e.onClose?.();
			}
		}, { default: () => [e.message && $("p", { class: "text-p-base text-ink-gray-7" }, e.message), e.html && $("div", { innerHTML: e.html })] }));
	}
});
function LO() {
	return { $dialog: FO };
}
//#endregion
//#region src/utils/quickFilters.js
var RO = [
	"Int",
	"Float",
	"Currency",
	"Percent"
];
function zO(e) {
	let t = {
		key: e.fieldname,
		label: e.label,
		fieldtype: e.fieldtype
	};
	if (e.fieldtype === "Select") {
		let n = (e.options || []).filter((e) => e && e.value);
		return n.length ? {
			...t,
			type: "select",
			options: n
		} : {
			...t,
			type: "text",
			options: []
		};
	}
	return e.fieldtype === "Check" ? {
		...t,
		type: "select",
		options: [{
			label: "Yes",
			value: "1"
		}, {
			label: "No",
			value: "0"
		}]
	} : RO.includes(e.fieldtype) ? {
		...t,
		type: "number",
		options: []
	} : ["Date", "Datetime"].includes(e.fieldtype) ? {
		...t,
		type: "date",
		options: []
	} : {
		...t,
		type: "text",
		options: []
	};
}
function BO(e) {
	return {
		number: "number",
		date: "date"
	}[e.type] || "text";
}
function VO(e, t) {
	return e.type === "select" || e.type === "number" ? [
		e.key,
		"=",
		t
	] : e.type === "date" ? e.fieldtype === "Datetime" ? [
		e.key,
		"between",
		[t, t]
	] : [
		e.key,
		"=",
		t
	] : [
		e.key,
		"like",
		`%${t}%`
	];
}
//#endregion
//#region src/pages/RecordList.vue
var HO = { class: "flex min-h-0 flex-1 flex-col" }, UO = { class: "flex flex-wrap items-center gap-2 px-5 py-3" }, WO = {
	key: 0,
	class: "w-44 shrink-0 [&_button]:w-full"
}, GO = {
	key: 1,
	class: "w-52 shrink-0"
}, KO = { class: "ml-auto text-sm text-ink-gray-5" }, qO = { class: "min-h-0 flex-1 overflow-y-auto px-5 pb-5" }, JO = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, YO = {
	key: 1,
	class: "flex flex-col items-center gap-3 py-20 text-center"
}, XO = { class: "text-base font-medium text-ink-gray-8" }, ZO = {
	key: 2,
	class: "overflow-hidden rounded-lg border border-outline-gray-2"
}, QO = ["href", "onClick"], $O = ["onClick"], ek = { class: "flex flex-col gap-3" }, tk = {
	key: 1,
	class: "text-sm text-ink-gray-6"
}, nk = { class: "flex justify-end gap-2" }, rk = {
	key: 0,
	class: "fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-lg border border-outline-gray-2 bg-surface-modal px-4 py-2 shadow-xl"
}, ik = { class: "text-base text-ink-gray-8" }, ak = 20, ok = "__any__", sk = {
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
		}, r = ty(), i = /* @__PURE__ */ L([]), a = `msuite:columns:${c()}:${t.section.doctype}`, o = /* @__PURE__ */ L(l() || t.section.columns.map((e) => ({ ...e }))), s = /* @__PURE__ */ L([]);
		function c() {
			let e = document.cookie.match(/(?:^|; )user_id=([^;]*)/);
			return e ? decodeURIComponent(e[1]) : "Guest";
		}
		function l() {
			try {
				let e = JSON.parse(localStorage.getItem(a) || "null");
				return Array.isArray(e) && e.length ? e : null;
			} catch {
				return null;
			}
		}
		function u(e) {
			let n = JSON.stringify(e.map((e) => e.key)) === JSON.stringify(t.section.columns.map((e) => e.key));
			o.value = n ? t.section.columns.map((e) => ({ ...e })) : e, n ? localStorage.removeItem(a) : localStorage.setItem(a, JSON.stringify(e)), le();
		}
		function d(e) {
			let t = ["Date", "Datetime"].includes(e.fieldtype) ? "datetime" : [
				"Int",
				"Float",
				"Currency",
				"Percent"
			].includes(e.fieldtype) ? "number" : e.fieldname === "status" ? "status" : "text";
			return {
				key: e.fieldname,
				label: e.label,
				type: t
			};
		}
		async function f() {
			try {
				let e = await RE("crm.api.doc.get_filterable_fields", { doctype: t.section.doctype });
				s.value = (e || []).filter((e) => !e.fieldname.startsWith("_") && ![
					"name",
					"owner",
					"modified_by"
				].includes(e.fieldname)).map(d);
			} catch {
				s.value = [];
			}
		}
		f();
		let p = /* @__PURE__ */ L(null), m = /* @__PURE__ */ L(null), h = Q(() => m.value ? m.value : (t.section.filters || [{
			key: t.section.searchField,
			label: "Search",
			type: "text"
		}]).map((e) => ({
			...e,
			options: (e.options || []).map((e) => ({
				label: e,
				value: e
			}))
		})));
		async function g() {
			try {
				let e = await RE("msuite_campaigns.crm_ext.get_list_quick_filters", { doctype: t.section.doctype });
				m.value = e?.customized ? (e.filters || []).map(zO) : null;
			} catch {
				m.value = null;
			}
			for (let e of Object.keys(T)) h.value.some((t) => t.key === e) || delete T[e];
		}
		g();
		let _ = /* @__PURE__ */ L(!1), v = /* @__PURE__ */ L(!1), y = /* @__PURE__ */ L("Excel"), b = /* @__PURE__ */ L("selected");
		function x() {
			b.value = M.value.size ? "selected" : "all", v.value = !0;
		}
		function S() {
			return b.value === "selected" && M.value.size > 0;
		}
		let C = Q(() => [
			{
				label: __("Import"),
				icon: () => $(AO, { class: "size-4" }),
				onClick: () => r.push({
					name: "NewDataImport",
					params: { doctype: t.section.doctype }
				})
			},
			{
				label: __("Export"),
				icon: () => $(NO, { class: "size-4" }),
				onClick: x
			},
			{
				label: __("Customize Quick Filters"),
				icon: () => $(MO, { class: "size-4" }),
				onClick: () => _.value = !0
			}
		]);
		function w() {
			let e = new URLSearchParams({
				file_format_type: y.value,
				title: t.section.label,
				doctype: t.section.doctype,
				fields: JSON.stringify(["name", ...o.value.map((e) => e.key)]),
				filters: JSON.stringify(S() ? [[
					"name",
					"in",
					[...M.value]
				]] : ce()),
				order_by: "modified desc",
				page_length: String(S() ? M.value.size : p.value || 0),
				view: "Report"
			});
			window.location.href = `/api/method/frappe.desk.reportview.export_query?${e}`, v.value = !1;
		}
		let T = /* @__PURE__ */ Gt({}), E = Q(() => h.value.map((e) => D(e)).filter(Boolean).join("|"));
		function D(e) {
			let t = String(T[e.key] || "").trim();
			return t === ok ? "" : t;
		}
		function O() {
			for (let e of h.value) T[e.key] = "";
		}
		let k = /* @__PURE__ */ L(!1), A = Q(() => !!t.section.deleteMethod), { $dialog: j } = LO(), M = /* @__PURE__ */ L(/* @__PURE__ */ new Set()), ee = /* @__PURE__ */ L(!1), te = Q(() => ({ gridTemplateColumns: [...A.value ? ["1rem"] : [], ...o.value.map((e) => `minmax(0,${e.width || "1fr"})`)].join(" ") })), ne = Q(() => i.value.length > 0 && i.value.every((e) => M.value.has(e.name))), N = Q(() => i.value.some((e) => M.value.has(e.name)));
		function re(e) {
			let t = new Set(M.value);
			t.has(e) ? t.delete(e) : t.add(e), M.value = t;
		}
		function ie() {
			M.value = ne.value ? /* @__PURE__ */ new Set() : new Set(i.value.map((e) => e.name));
		}
		function ae() {
			let e = M.value.size, n = __(t.section.label).toLowerCase();
			j({
				title: __("Delete {0} {1}?", [e, n]),
				message: t.section.deleteNote ? __(t.section.deleteNote) : __("This cannot be undone."),
				size: "sm",
				actions: [{
					label: __("Keep them"),
					onClick: ({ close: e }) => e()
				}, {
					label: __("Delete"),
					variant: "solid",
					theme: "red",
					onClick: ({ close: e }) => {
						e(), oe();
					}
				}]
			});
		}
		async function oe(e = !1) {
			ee.value = !0;
			try {
				let n = await RE(t.section.deleteMethod, {
					names: JSON.stringify([...M.value]),
					...e ? { unlink: 1 } : {}
				}), r = Array.isArray(n?.deleted) ? n.deleted.length : Number(n?.deleted || 0), a = n?.failed || [], s = !e && t.section.unlinkNote ? a.filter((e) => e.linked) : [], c = a.filter((e) => !s.includes(e));
				if (r && mO.success(__("Deleted {0}", [r])), c.length) {
					let e = Object.fromEntries(i.value.map((e) => [e.name, e[o.value[0].key] || e.name])), t = c.slice(0, 3).map((t) => `${e[t.name] || t.name}: ${t.reason}`);
					c.length > 3 && t.push(__("and {0} more", [c.length - 3])), mO.error(__("Not deleted: {0}", [t.join("; ")]));
				}
				M.value = new Set(a.map((e) => e.name)), s.length && se(s.map((e) => e.name));
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not delete"));
			} finally {
				ee.value = !1, le();
			}
		}
		function se(e) {
			let n = e.length, r = __(t.section.label).toLowerCase();
			j({
				title: __("Unlink and delete {0} {1}?", [n, r]),
				message: __(t.section.unlinkNote),
				size: "sm",
				actions: [{
					label: __("Keep them"),
					onClick: ({ close: e }) => e()
				}, {
					label: __("Unlink and delete"),
					variant: "solid",
					theme: "red",
					onClick: ({ close: t }) => {
						t(), M.value = new Set(e), oe(!0);
					}
				}]
			});
		}
		function ce() {
			let e = [];
			for (let t of h.value) {
				let n = D(t);
				n && e.push(VO(t, n));
			}
			return e;
		}
		async function le(e = !1) {
			k.value = !0;
			let n = E.value;
			try {
				let r = {
					doctype: t.section.doctype,
					fields: ["name", ...o.value.map((e) => e.key)],
					filters: ce(),
					order_by: "modified desc",
					limit_start: e ? i.value.length : 0,
					limit_page_length: ak
				}, [a, s] = await Promise.all([RE("frappe.client.get_list", r), e ? p.value : RE("frappe.client.get_count", {
					doctype: t.section.doctype,
					filters: ce()
				})]);
				if (n !== E.value) return;
				i.value = e ? [...i.value, ...a] : a, p.value = s;
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not load the list"));
			} finally {
				k.value = !1;
			}
		}
		let de = null;
		B(E, () => {
			clearTimeout(de), de = setTimeout(() => le(), 300);
		}), le();
		function fe(e, t) {
			let n = e[t.key];
			return n == null || n === "" ? "—" : t.type === "datetime" ? pC(n).format(String(n).length > 10 ? "D MMM YYYY, h:mm a" : "D MMM YYYY") : n;
		}
		function pe(e) {
			return {
				name: t.section.recordRoute,
				params: { docname: e }
			};
		}
		function me(e) {
			return r.resolve(pe(e)).href;
		}
		function F(e) {
			r.push(pe(e));
		}
		function he(e, t) {
			e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || (e.preventDefault(), F(t));
		}
		return (t, r) => {
			let a = Zi("Button"), c = Zi("FormControl"), l = Zi("Dialog");
			return W(), G(U, null, [
				J(gu, null, {
					"left-header": z(() => [J(R(XD), { items: [{ label: t.__(e.section.label) }] }, null, 8, ["items"])]),
					"right-header": z(() => [J(R(VD), {
						options: C.value,
						placement: "right"
					}, {
						default: z(() => [J(a, {
							variant: "subtle",
							"aria-label": t.__("More")
						}, {
							default: z(() => [J(R(jO), { class: "size-4" })]),
							_: 1
						}, 8, ["aria-label"])]),
						_: 1
					}, 8, ["options"]), J(a, {
						variant: "solid",
						label: t.__("Create"),
						onClick: r[0] ||= (e) => F("new")
					}, {
						prefix: z(() => [J(R(bu), { class: "size-4" })]),
						_: 1
					}, 8, ["label"])]),
					_: 1
				}),
				q("div", HO, [q("div", UO, [
					(W(!0), G(U, null, ra(h.value, (e) => (W(), G(U, { key: e.key }, [e.type === "select" ? (W(), G("div", WO, [J(R(Mb), {
						modelValue: T[e.key],
						"onUpdate:modelValue": (t) => T[e.key] = t,
						placeholder: t.__(e.label),
						options: [{
							label: t.__("Any {0}", [t.__(e.label).toLowerCase()]),
							value: ok
						}, ...e.options.map((e) => ({
							label: t.__(e.label),
							value: e.value
						}))]
					}, null, 8, [
						"modelValue",
						"onUpdate:modelValue",
						"placeholder",
						"options"
					])])) : (W(), G("div", GO, [J(R(Wy), {
						modelValue: T[e.key],
						"onUpdate:modelValue": (t) => T[e.key] = t,
						type: R(BO)(e),
						placeholder: t.__(e.label),
						title: t.__(e.label)
					}, null, 8, [
						"modelValue",
						"onUpdate:modelValue",
						"type",
						"placeholder",
						"title"
					])]))], 64))), 128)),
					E.value ? (W(), K(a, {
						key: 0,
						variant: "ghost",
						label: t.__("Clear"),
						onClick: O
					}, null, 8, ["label"])) : X("", !0),
					q("span", KO, I(p.value === null ? "" : t.__("{0} records", [p.value])), 1),
					J(a, {
						"aria-label": t.__("Reload"),
						title: t.__("Reload"),
						loading: k.value,
						onClick: r[1] ||= (e) => le()
					}, {
						default: z(() => [k.value ? X("", !0) : (W(), K(R(kO), {
							key: 0,
							class: "size-4"
						}))]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"loading"
					]),
					J(xO, {
						columns: o.value,
						available: s.value,
						defaults: e.section.columns,
						"onUpdate:columns": u
					}, null, 8, [
						"columns",
						"available",
						"defaults"
					])
				]), q("div", qO, [k.value && !i.value.length ? (W(), G("div", JO, [J(R(cy), { class: "size-5" })])) : i.value.length ? (W(), G("div", ZO, [
					q("div", {
						class: "grid items-center gap-3 border-b border-outline-gray-2 bg-surface-gray-1 px-4 py-2 text-sm text-ink-gray-6",
						style: ue(te.value)
					}, [A.value ? (W(), K(R(zb), {
						key: 0,
						"model-value": ne.value,
						indeterminate: N.value && !ne.value,
						"aria-label": t.__("Select all"),
						"onUpdate:modelValue": ie
					}, null, 8, [
						"model-value",
						"indeterminate",
						"aria-label"
					])) : X("", !0), (W(!0), G(U, null, ra(o.value, (e) => (W(), G("span", {
						key: e.key,
						class: "truncate"
					}, I(t.__(e.label)), 1))), 128))], 4),
					(W(!0), G(U, null, ra(i.value, (e) => (W(), G("a", {
						key: e.name,
						href: me(e.name),
						class: "grid cursor-pointer items-center gap-3 border-b border-outline-gray-1 px-4 py-2.5 text-base text-ink-gray-8 last:border-b-0 hover:bg-surface-gray-1",
						style: ue(te.value),
						onClick: (t) => he(t, e.name)
					}, [A.value ? (W(), G("span", {
						key: 0,
						class: "flex items-center",
						onClick: Ul((t) => re(e.name), ["stop", "prevent"])
					}, [J(R(zb), {
						class: "pointer-events-none",
						"model-value": M.value.has(e.name),
						"aria-label": t.__("Select"),
						tabindex: "-1"
					}, null, 8, ["model-value", "aria-label"])], 8, $O)) : X("", !0), (W(!0), G(U, null, ra(o.value, (r, i) => (W(), G("span", {
						key: r.key,
						class: P(["truncate", i === 0 && "font-medium text-ink-gray-9"])
					}, [r.type === "status" && e[r.key] ? (W(), K(R(mD), {
						key: 0,
						variant: "subtle",
						theme: n[e[r.key]] || "gray",
						label: t.__(e[r.key])
					}, null, 8, ["theme", "label"])) : (W(), G(U, { key: 1 }, [fs(I(fe(e, r)), 1)], 64))], 2))), 128))], 12, QO))), 128)),
					i.value.length < p.value ? (W(), G("button", {
						key: 0,
						type: "button",
						class: "w-full py-2 text-sm text-ink-gray-7 hover:bg-surface-gray-1",
						onClick: r[3] ||= (e) => le(!0)
					}, I(t.__("Show more ({0} left)", [p.value - i.value.length])), 1)) : X("", !0)
				])) : (W(), G("div", YO, [q("span", XO, I(E.value ? t.__("Nothing matches these filters") : t.__("No {0} yet", [t.__(e.section.label).toLowerCase()])), 1), E.value ? X("", !0) : (W(), K(a, {
					key: 0,
					label: t.__("Create"),
					onClick: r[2] ||= (e) => F("new")
				}, {
					prefix: z(() => [J(R(bu), { class: "size-4" })]),
					_: 1
				}, 8, ["label"]))]))])]),
				J(OO, {
					modelValue: _.value,
					"onUpdate:modelValue": r[4] ||= (e) => _.value = e,
					doctype: e.section.doctype,
					label: e.section.label,
					current: h.value.map((e) => ({
						fieldname: e.key,
						label: e.label
					})),
					onSaved: g
				}, null, 8, [
					"modelValue",
					"doctype",
					"label",
					"current"
				]),
				J(l, {
					open: v.value,
					"onUpdate:open": r[8] ||= (e) => v.value = e,
					title: t.__("Export {0}", [t.__(e.section.label)]),
					size: "sm"
				}, {
					default: z(() => [q("div", ek, [J(c, {
						modelValue: y.value,
						"onUpdate:modelValue": r[5] ||= (e) => y.value = e,
						type: "select",
						label: t.__("Format"),
						options: [{
							label: "Excel",
							value: "Excel"
						}, {
							label: "CSV",
							value: "CSV"
						}]
					}, null, 8, ["modelValue", "label"]), M.value.size ? (W(), K(c, {
						key: 0,
						modelValue: b.value,
						"onUpdate:modelValue": r[6] ||= (e) => b.value = e,
						type: "select",
						label: t.__("Records"),
						options: [{
							label: t.__("Selected ({0})", [M.value.size]),
							value: "selected"
						}, {
							label: E.value ? t.__("All matching the filters ({0})", [p.value]) : t.__("All ({0})", [p.value]),
							value: "all"
						}]
					}, null, 8, [
						"modelValue",
						"label",
						"options"
					])) : (W(), G("p", tk, I(E.value ? t.__("Exports the {0} records that match the filters.", [p.value]) : t.__("Exports all {0} records.", [p.value])), 1))])]),
					actions: z(() => [q("div", nk, [J(a, {
						label: t.__("Cancel"),
						onClick: r[7] ||= (e) => v.value = !1
					}, null, 8, ["label"]), J(a, {
						variant: "solid",
						label: t.__("Download"),
						disabled: !p.value,
						onClick: w
					}, null, 8, ["label", "disabled"])])]),
					_: 1
				}, 8, ["open", "title"]),
				M.value.size ? (W(), G("div", rk, [
					q("span", ik, I(t.__("{0} selected", [M.value.size])), 1),
					J(a, {
						label: t.__("Export"),
						onClick: x
					}, null, 8, ["label"]),
					J(a, {
						theme: "red",
						label: t.__("Delete"),
						loading: ee.value,
						onClick: ae
					}, null, 8, ["label", "loading"]),
					J(a, {
						variant: "ghost",
						"aria-label": t.__("Clear selection"),
						onClick: r[9] ||= (e) => M.value = /* @__PURE__ */ new Set()
					}, {
						default: z(() => [J(R(Su), { class: "size-4" })]),
						_: 1
					}, 8, ["aria-label"])
				])) : X("", !0)
			], 64);
		};
	}
}, ck = /* @__PURE__ */ Gt({
	loaded: !1,
	allowed: !0
}), lk = null;
function uk() {
	return lk ||= RE("msuite_campaigns.crm_ext.get_campaigns_access").then((e) => {
		ck.allowed = !!e?.allowed;
	}).catch(() => {
		ck.allowed = !0;
	}).finally(() => {
		ck.loaded = !0;
	}), lk;
}
//#endregion
//#region src/utils/deleteRecord.js
function dk(e) {
	let { $dialog: t } = LO();
	async function n(t) {
		try {
			let n = (await RE(e.method, {
				names: JSON.stringify([e.name]),
				...t ? { unlink: 1 } : {}
			}))?.failed?.[0];
			if (!n) {
				mO.success(__("Deleted {0}", [e.label])), e.onDeleted();
				return;
			}
			n.linked && !t && e.unlinkNote ? r(!0) : mO.error(__("Not deleted: {0}", [n.reason]));
		} catch (e) {
			mO.error(e.messages?.[0] || __("Could not delete"));
		}
	}
	function r(r) {
		t({
			title: r ? __("Unlink and delete {0}?", [e.label]) : __("Delete {0}?", [e.label]),
			message: r ? __(e.unlinkNote) : __(e.note),
			size: "sm",
			actions: [{
				label: __("Keep it"),
				onClick: ({ close: e }) => e()
			}, {
				label: r ? __("Unlink and delete") : __("Delete"),
				variant: "solid",
				theme: "red",
				onClick: ({ close: e }) => {
					e(), n(r);
				}
			}]
		});
	}
	r(!1);
}
//#endregion
//#region src/components/EmailPreviewDialog.vue
var fk = { class: "flex flex-col gap-4" }, pk = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, mk = {
	key: 1,
	class: "rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4"
}, hk = { class: "grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-base" }, gk = { class: "text-ink-gray-5" }, _k = { class: "truncate text-ink-gray-8" }, vk = {
	key: 0,
	class: "text-ink-gray-5"
}, yk = { class: "text-ink-gray-5" }, bk = { class: "truncate text-ink-gray-8" }, xk = {
	key: 1,
	class: "text-ink-gray-5"
}, Sk = { class: "text-ink-gray-5" }, Ck = { class: "font-medium text-ink-gray-9" }, wk = ["srcdoc", "title"], Tk = {
	key: 0,
	class: "text-sm text-ink-gray-5"
}, Ek = {
	__name: "EmailPreviewDialog",
	props: /*@__PURE__*/ wa({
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
		let t = Ka(e, "open"), n = e, r = Q(() => `<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><style>body{margin:16px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px;line-height:1.5;color:#171717}img{max-width:100%}</style></head><body>${n.email?.html || ""}</body></html>`);
		return (n, i) => (W(), K(R(cO), {
			open: t.value,
			"onUpdate:open": i[0] ||= (e) => t.value = e,
			title: e.title,
			size: "3xl"
		}, {
			default: z(() => [q("div", fk, [H(n.$slots, "header-extra"), e.loading ? (W(), G("div", pk, [J(R(cy), { class: "size-5" })])) : e.error ? (W(), G("p", mk, I(e.error), 1)) : e.email ? (W(), G(U, { key: 2 }, [
				H(n.$slots, "before"),
				q("dl", hk, [
					q("dt", gk, I(n.__("From")), 1),
					q("dd", _k, [fs(I(e.email.from_name) + " ", 1), e.email.from_email ? (W(), G("span", vk, "<" + I(e.email.from_email) + ">", 1)) : X("", !0)]),
					q("dt", yk, I(n.__("To")), 1),
					q("dd", bk, [e.email.to ? (W(), G(U, { key: 0 }, [fs(I(e.email.recipient_name) + " ", 1), q("span", { class: P(e.email.recipient_name && "text-ink-gray-5") }, I(e.email.recipient_name ? `<${e.email.to}>` : e.email.to), 3)], 64)) : (W(), G("span", xk, I(n.__("No recipient yet")), 1))]),
					q("dt", Sk, I(n.__("Subject")), 1),
					q("dd", Ck, I(e.email.subject || n.__("(No subject)")), 1)
				]),
				q("iframe", {
					srcdoc: r.value,
					sandbox: "allow-popups allow-popups-to-escape-sandbox",
					title: n.__("Email body"),
					class: "h-[55vh] w-full rounded-lg border border-outline-gray-2 bg-white"
				}, null, 8, wk),
				e.note ? (W(), G("p", Tk, I(e.note), 1)) : X("", !0)
			], 64)) : X("", !0)])]),
			_: 3
		}, 8, ["open", "title"]));
	}
};
//#endregion
//#region src/utils/index.js
function Dk(e) {
	return (window.translated_doctypes || []).includes(e);
}
function Ok() {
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
var kk = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, Ak = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, jk = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, Mk = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, Nk = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
			innerHTML: "<path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\" /><path d=\"M21 3v5h-5\" />"
		});
	}
}, Pk = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, Fk = { class: "flex-1 overflow-y-auto" }, Ik = { class: "flex flex-col gap-4 px-6 py-5" }, Lk = { class: "flex flex-col gap-2" }, Rk = { class: "flex flex-wrap items-center gap-3" }, zk = { class: "text-2xl font-semibold text-ink-gray-9" }, Bk = { class: "flex flex-wrap items-center gap-x-5 gap-y-1 text-base text-ink-gray-6" }, Vk = {
	key: 0,
	class: "flex items-center gap-1.5"
}, Hk = {
	key: 0,
	class: "rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4"
}, Uk = { class: "rounded-xl border border-outline-gray-2" }, Wk = { class: "flex items-center justify-between border-b border-outline-gray-2 px-5 py-3.5" }, Gk = { class: "text-base font-semibold text-ink-gray-9" }, Kk = [
	"role",
	"tabindex",
	"aria-pressed",
	"title",
	"onClick",
	"onKeydown"
], qk = { class: "truncate text-sm text-ink-gray-6" }, Jk = { class: "text-2xl font-semibold text-ink-gray-9" }, Yk = ["title"], Xk = { class: "mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-gray-3" }, Zk = {
	key: 0,
	class: "border-t border-outline-gray-2 px-5 py-3 text-base"
}, Qk = { class: "flex flex-wrap items-center gap-x-3 gap-y-1" }, $k = { class: "font-medium text-ink-gray-9" }, eA = {
	key: 0,
	class: "mt-2 divide-y divide-outline-gray-1 rounded-lg border border-outline-gray-2"
}, tA = { class: "truncate text-ink-gray-9" }, nA = { class: "truncate text-ink-gray-6" }, rA = { class: "truncate text-ink-gray-6" }, iA = { class: "grid grid-cols-1 items-start gap-4 xl:grid-cols-3" }, aA = { class: "rounded-xl border border-outline-gray-2 xl:col-span-2" }, oA = { class: "flex flex-wrap items-center justify-between gap-3 border-b border-outline-gray-2 px-5 py-3" }, sA = { class: "text-base font-semibold text-ink-gray-9" }, cA = { class: "font-normal text-ink-gray-5" }, lA = { class: "flex min-w-0 items-center gap-3" }, uA = { class: "flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-gray-3 text-sm font-medium text-ink-gray-8" }, dA = { class: "flex min-w-0 flex-col items-start gap-0.5" }, fA = { class: "block w-full truncate font-medium leading-5 text-ink-gray-9" }, pA = { class: "block w-full truncate text-sm leading-5 text-ink-gray-5" }, mA = ["title", "onClick"], hA = { class: "min-w-0" }, gA = ["title"], _A = [
	"disabled",
	"title",
	"onClick"
], vA = {
	key: 0,
	class: "px-5 py-6 text-base text-ink-gray-5"
}, yA = {
	key: 1,
	class: "px-5 py-3"
}, bA = { class: "rounded-xl border border-outline-gray-2" }, xA = { class: "flex items-center justify-between border-b border-outline-gray-2 px-5 py-3.5" }, SA = { class: "text-base font-semibold text-ink-gray-9" }, CA = { class: "flex flex-col px-5 py-2" }, wA = {
	key: 0,
	class: "pt-3 text-sm font-medium text-ink-gray-7"
}, TA = { class: "shrink-0 text-ink-gray-6" }, EA = ["href"], DA = {
	key: 2,
	class: "truncate text-right text-ink-gray-9"
}, OA = { class: "px-5 pb-4 pt-1" }, kA = {
	key: 0,
	class: "flex flex-col gap-2"
}, AA = { class: "flex justify-end gap-2" }, jA = ["title"], MA = { class: "flex flex-col gap-2" }, NA = { class: "text-base text-ink-gray-7" }, PA = { class: "flex justify-end gap-2" }, FA = { class: "flex flex-wrap gap-2" }, IA = "msuite_campaigns.broadcast.api.v1.broadcast", LA = 50, RA = 5e3, zA = {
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
		], c = ty(), { $dialog: l } = LO(), u = /* @__PURE__ */ L(""), d = Q(() => n.broadcast.channels || []), f = [
			"Queued",
			"In Progress",
			"Paused",
			"Completed"
		], p = Q(() => !!n.broadcast.launch_error && !(f.includes(n.broadcast.status) && !d.value.some((e) => e.status === "Failed"))), m = Q(() => n.broadcast.name), h = Q(() => [{
			label: __("Broadcasts"),
			route: { name: "Broadcasts" }
		}, {
			label: n.broadcast.title || m.value,
			route: {
				name: "Broadcast",
				params: { docname: m.value }
			}
		}]);
		function g(e) {
			return a[e] || "gray";
		}
		let _ = /* @__PURE__ */ L({
			open: !1,
			loading: !1,
			error: "",
			email: null,
			person: null
		});
		async function v(e) {
			_.value = {
				open: !0,
				loading: !0,
				error: "",
				email: null,
				person: e
			};
			try {
				let t = await RE(`${IA}.get_sent_email`, {
					name: m.value,
					recipient: e.name
				});
				_.value = {
					..._.value,
					email: {
						recipient_name: e.recipient_name,
						...t
					}
				};
			} catch (e) {
				_.value = {
					..._.value,
					error: e.messages?.[0] || __("Could not load the email")
				};
			} finally {
				_.value = {
					..._.value,
					loading: !1
				};
			}
		}
		let y = Q(() => {
			let e = _.value.email;
			if (!e) return [];
			let t = (e, t) => ({
				label: e,
				at: t,
				text: t ? b(t) : "—"
			}), n = [t(__("Sent"), e.sent_at), t(__("Opened"), e.opened_at)];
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
		function b(e) {
			return e ? pC(e).format("D MMM YYYY, h:mm a") : "";
		}
		function x(e) {
			return d.value.reduce((t, n) => t + (n[e] || 0), 0);
		}
		function S(e, t) {
			return !t || !e ? 0 : e >= t ? 100 : Math.min(99, Math.max(1, Math.round(e / t * 100)));
		}
		let C = Q(() => {
			let e = n.broadcast;
			if (e.status !== "Scheduled") return b(e.launched_at || e.scheduled_time);
			let t = b(d.value.filter((e) => e.status === "Scheduled" && e.scheduled_time).map((e) => e.scheduled_time).sort()[0] || e.scheduled_time);
			return t ? __("Scheduled for {0}", [t]) : "";
		}), w = Q(() => d.value.some((e) => e.channel === "Email")), T = Q(() => w.value ? __("Opened") : __("Read")), E = Q(() => {
			let e = x("recipient_count"), t = x("sent_count"), n = d.value.filter((e) => e.channel !== "Email"), r = n.reduce((e, t) => e + (t.delivered_count || 0), 0), i = n.reduce((e, t) => e + (t.sent_count || 0), 0), a = d.value.reduce((e, t) => e + (t.channel === "Email" ? t.opened_count || 0 : t.read_count || 0), 0), o = w.value ? t : r || t;
			return x("clicked_count"), [
				{
					label: __("Sent"),
					value: t,
					filter: "Sent",
					pct: S(t, e),
					note: __("{0}% of recipients", [S(t, e)])
				},
				...n.length ? [{
					label: __("Delivered"),
					value: r,
					filter: "Delivered",
					pct: S(r, i),
					warn: i > 0 && r === 0,
					note: i > 0 && r === 0 ? __("No delivery receipts yet") : __("{0}% of sent", [S(r, i)])
				}] : [],
				{
					label: T.value,
					value: a,
					filter: w.value ? "Opened" : "Read",
					pct: S(a, o),
					note: o === t ? __("{0}% of sent", [S(a, o)]) : __("{0}% of delivered", [S(a, o)])
				}
			];
		}), D = Q(() => {
			let e = x("sent_count"), t = x("recipient_count"), n = x("failed_count"), r = (t) => ({
				pct: S(t, e),
				note: __("{0}% of sent", [S(t, e)])
			});
			return [
				{
					label: __("Failed"),
					value: n,
					bad: !0,
					filter: "Failed",
					pct: S(n, t),
					note: __("{0}% of recipients", [S(n, t)])
				},
				{
					label: __("Bounced"),
					value: x("bounced_count"),
					bad: !0,
					filter: "Bounced",
					...r(x("bounced_count"))
				},
				{
					label: __("Unsubscribed"),
					value: x("unsubscribed_count"),
					bad: !0,
					filter: "Unsubscribed",
					...r(x("unsubscribed_count"))
				}
			];
		}), O = Q(() => [...E.value, ...D.value]), k = {
			4: "grid-cols-4",
			5: "grid-cols-5",
			6: "grid-cols-6",
			7: "grid-cols-7"
		};
		function A(e, t) {
			return t ? `/desk/${e.toLowerCase().replace(/ /g, "-")}/${encodeURIComponent(t)}` : "";
		}
		function j(e) {
			return e.channel === "Email" ? [
				{
					label: __("Send from"),
					value: e.email_account || "—"
				},
				{
					label: __("Template"),
					value: e.email_template || "—",
					href: A("Email Template", e.email_template)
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
					href: A("WhatsApp Templates", e.whatsapp_template)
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
		function M(e) {
			return e.fill_type === "Fixed text" ? e.value ? `"${e.value}"` : __("Empty text") : e.field ? __("{0} field", [e.field]) : "—";
		}
		let ee = Q(() => {
			let e = n.broadcast, t = (e.template_variable_map || []).filter((e) => e.variable), r = d.value.map((e) => ({
				title: __(e.channel),
				items: j(e)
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
				}, ...t.length ? t.map((e) => ({
					label: `{{ ${e.variable} }}`,
					value: M(e)
				})) : [{
					label: __("Variables"),
					value: __("Not used")
				}]]
			}), r;
		}), te = /* @__PURE__ */ L([]), ne = /* @__PURE__ */ L(0), N = /* @__PURE__ */ L(""), re = /* @__PURE__ */ L("");
		function ie(e) {
			re.value = re.value === e ? "" : e, ae();
		}
		async function ae(e = !1) {
			e && (u.value = "more");
			let t = N.value, n = re.value;
			try {
				let r = await RE(`${IA}.get_broadcast_recipients`, {
					name: m.value,
					search: t,
					status: n,
					start: e ? te.value.length : 0,
					length: LA
				});
				if (t !== N.value || n !== re.value) return;
				te.value = e ? [...te.value, ...r?.rows || []] : r?.rows || [], ne.value = r?.total || 0;
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not load the recipients"));
			} finally {
				e && (u.value = "");
			}
		}
		let oe = null;
		B(() => [n.broadcast.status, n.broadcast.modified], () => {
			ae(), le();
		});
		let se = /* @__PURE__ */ L({
			total: 0,
			by_reason: {},
			rows: []
		}), ce = /* @__PURE__ */ L(!1);
		async function le() {
			try {
				se.value = await RE(`${IA}.get_broadcast_skipped`, { name: m.value }) || se.value;
			} catch {}
		}
		le(), B(N, () => {
			clearTimeout(oe), oe = setTimeout(() => ae(), 300);
		}), ae();
		let de = Q(() => d.value.some((e) => i.includes(e.status))), fe = null;
		B(de, (e) => {
			clearInterval(fe), e && (fe = setInterval(() => {
				r("reload"), N.value || ae();
			}, RA));
		}, { immediate: !0 }), Ui(() => {
			clearInterval(fe), clearTimeout(oe);
		});
		async function pe() {
			u.value = "duplicate";
			try {
				let e = await RE(`${IA}.clone_broadcast`, { name: m.value });
				mO.success(__("Copied to a new draft")), c.push({
					name: "Broadcast",
					params: { docname: e.name }
				});
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not duplicate the broadcast"));
			} finally {
				u.value = "";
			}
		}
		function me(e) {
			let t = e == null ? "" : String(e);
			return /[",\n]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
		}
		async function F() {
			u.value = "export";
			try {
				let e = await RE(`${IA}.get_broadcast_recipients`, {
					name: m.value,
					export: 1
				}), t = [s.map(([, e]) => me(__(e))).join(","), ...(e?.rows || []).map((e) => s.map(([t]) => me(e[t])).join(","))], r = new Blob([t.join("\n")], { type: "text/csv;charset=utf-8" }), i = document.createElement("a");
				i.href = URL.createObjectURL(r), i.download = `${n.broadcast.title || m.value} - report.csv`, i.click(), URL.revokeObjectURL(i.href), e?.truncated && mO.warning(__("The report holds the first rows only; the list is too long for one file."));
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not export the report"));
			} finally {
				u.value = "";
			}
		}
		function he(e) {
			if (e.status !== "Failed" || e.error_code === "INVALID_ADDRESS") return !1;
			let t = d.value.find((t) => t.channel === e.channel);
			return !t || ["Failed", "Partially Failed"].includes(t.status);
		}
		async function ge(e) {
			u.value = `retry:${e.name}`;
			try {
				await RE(`${IA}.retry_broadcast_recipient`, {
					name: m.value,
					recipient: e.name
				}), mO.success(__("Retrying {0}", [e.recipient_name || e.address])), r("reload");
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not retry"));
			} finally {
				u.value = "";
			}
		}
		async function _e(e, t) {
			u.value = "menu";
			try {
				await RE(`${IA}.${e}`, { name: m.value }), mO.success(t), r("reload");
			} catch (e) {
				mO.error(e.messages?.[0] || __("That did not work"));
			} finally {
				u.value = "";
			}
		}
		let ve = Q(() => n.broadcast.status === "Scheduled"), ye = /* @__PURE__ */ L({
			open: !1,
			time: "",
			min: "",
			error: ""
		});
		function be() {
			let e = xe();
			ye.value = {
				open: !0,
				time: e,
				min: Ok(),
				error: ""
			};
		}
		function xe() {
			return d.value.filter((e) => e.status === "Scheduled" && e.scheduled_time).map((e) => e.scheduled_time).sort()[0] || n.broadcast.scheduled_time || "";
		}
		async function Se() {
			let e = ye.value.time;
			if (!e || e <= Ok()) {
				ye.value.error = __("Pick a time in the future");
				return;
			}
			u.value = "reschedule";
			try {
				await RE(`${IA}.reschedule_broadcast`, {
					name: m.value,
					scheduled_time: e
				}), ye.value.open = !1, mO.success(__("Broadcast rescheduled")), r("reload");
			} catch (e) {
				ye.value.error = e.messages?.[0] || __("Could not reschedule the broadcast");
			} finally {
				u.value = "";
			}
		}
		function Ce() {
			l({
				title: ve.value ? __("Cancel the scheduled send?") : __("Cancel this broadcast?"),
				message: ve.value ? __("Nothing will go out. This cannot be undone; you can duplicate the broadcast to send it later.") : __("Messages not sent yet will not go out. This cannot be undone."),
				size: "sm",
				actions: [{
					label: __("Keep it"),
					onClick: ({ close: e }) => e()
				}, {
					label: __("Cancel broadcast"),
					variant: "solid",
					theme: "red",
					onClick: ({ close: e }) => {
						e(), _e("cancel_broadcast", __("Broadcast cancelled"));
					}
				}]
			});
		}
		function we() {
			dk({
				name: m.value,
				label: n.broadcast.title || m.value,
				method: "msuite_campaigns.broadcast.api.v1.broadcast.delete_broadcasts",
				note: "The broadcast and its recipient report are deleted. This cannot be undone.",
				unlinkNote: "Messages sent by this broadcast still point at it. The messages are kept, but they will no longer show which broadcast sent them. This cannot be undone.",
				onDeleted: () => c.push({ name: "Broadcasts" })
			});
		}
		let Te = Q(() => {
			let e = d.value.map((e) => e.status), t = [];
			return e.some((e) => i.includes(e)) && t.push({
				label: __("Pause"),
				icon: "pause",
				onClick: () => _e("pause_broadcast", __("Broadcast paused"))
			}), e.includes("Paused") && t.push({
				label: __("Resume"),
				icon: "play",
				onClick: () => _e("resume_broadcast", __("Broadcast resumed"))
			}), x("failed_count") > 0 && t.push({
				label: __("Retry failed"),
				icon: "rotate-cw",
				onClick: () => _e("retry_failed_broadcast", __("Retrying the failed messages"))
			}), !ve.value && e.some((e) => [
				"Scheduled",
				"Queued",
				"In Progress",
				"Paused"
			].includes(e)) && t.push({
				label: __("Cancel broadcast"),
				icon: "x",
				onClick: Ce
			}), e.some((e) => i.includes(e)) || t.push({
				label: __("Delete"),
				icon: "trash-2",
				theme: "red",
				onClick: we
			}), t;
		}), Ee = /* @__PURE__ */ L(!1), De = /* @__PURE__ */ L("");
		function Oe() {
			De.value = n.broadcast.description || "", Ee.value = !0;
		}
		async function ke() {
			u.value = "note";
			try {
				await RE("frappe.client.set_value", {
					doctype: "Broadcast",
					name: m.value,
					fieldname: "description",
					value: De.value.trim()
				}), Ee.value = !1, r("reload");
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not save the note"));
			} finally {
				u.value = "";
			}
		}
		function Ae(e) {
			return (e.recipient_name || e.address || "?").trim().charAt(0).toUpperCase();
		}
		return (t, n) => {
			let r = Zi("Button"), i = Zi("router-link");
			return W(), G(U, null, [
				J(gu, null, {
					"left-header": z(() => [J(R(XD), { items: h.value }, null, 8, ["items"])]),
					"right-header": z(() => [
						ve.value ? (W(), G(U, { key: 0 }, [J(r, {
							label: t.__("Reschedule"),
							disabled: !!u.value,
							onClick: be
						}, {
							prefix: z(() => [J(R(kk), { class: "size-4" })]),
							_: 1
						}, 8, ["label", "disabled"]), J(r, {
							label: t.__("Cancel schedule"),
							theme: "red",
							disabled: !!u.value,
							onClick: Ce
						}, {
							prefix: z(() => [J(R(Su), { class: "size-4" })]),
							_: 1
						}, 8, ["label", "disabled"])], 64)) : X("", !0),
						J(r, {
							label: t.__("Duplicate"),
							loading: u.value === "duplicate",
							onClick: pe
						}, {
							prefix: z(() => [J(R(jk), { class: "size-4" })]),
							_: 1
						}, 8, ["label", "loading"]),
						J(r, {
							label: t.__("Export report"),
							loading: u.value === "export",
							onClick: F
						}, {
							prefix: z(() => [J(R(AO), { class: "size-4" })]),
							_: 1
						}, 8, ["label", "loading"]),
						Te.value.length ? (W(), K(R(VD), {
							key: 1,
							options: Te.value,
							placement: "right"
						}, {
							default: z(() => [J(r, { loading: u.value === "menu" }, {
								default: z(() => [J(R(jO), { class: "size-4" })]),
								_: 1
							}, 8, ["loading"])]),
							_: 1
						}, 8, ["options"])) : X("", !0)
					]),
					_: 1
				}),
				q("div", Fk, [q("div", Ik, [
					q("div", Lk, [q("div", Rk, [q("h1", zk, I(e.broadcast.title), 1), J(R(mD), {
						variant: "subtle",
						size: "lg",
						theme: g(e.broadcast.status),
						label: t.__(e.broadcast.status)
					}, null, 8, ["theme", "label"])]), q("div", Bk, [C.value ? (W(), G("span", Vk, [J(R(Ak), { class: "size-4" }), fs(" " + I(C.value), 1)])) : X("", !0)])]),
					p.value ? (W(), G("div", Hk, I(e.broadcast.launch_error), 1)) : X("", !0),
					q("div", Uk, [
						q("div", Wk, [q("span", Gk, I(t.__("Performance")), 1)]),
						q("div", { class: P(["grid", k[O.value.length] || "grid-cols-5"]) }, [(W(!0), G(U, null, ra(O.value, (e, n) => (W(), G("div", {
							key: e.label,
							class: P(["flex min-w-0 flex-col gap-1 border-outline-gray-2 px-4 py-3.5", [
								n > 0 && "border-l",
								e.filter && "cursor-pointer",
								e.filter && (re.value === e.filter ? "bg-surface-gray-2" : "hover:bg-surface-gray-1")
							]]),
							role: e.filter ? "button" : void 0,
							tabindex: e.filter ? 0 : void 0,
							"aria-pressed": e.filter ? re.value === e.filter : void 0,
							title: e.filter ? t.__("Show who: {0}", [e.label]) : void 0,
							onClick: (t) => e.filter && ie(e.filter),
							onKeydown: Gl(Ul((t) => e.filter && ie(e.filter), ["prevent"]), ["enter"])
						}, [
							q("span", qk, I(e.label), 1),
							q("span", Jk, I(e.value), 1),
							q("span", {
								class: P(["truncate text-sm", e.warn ? "text-ink-amber-3" : "text-ink-gray-6"]),
								title: e.note
							}, I(e.note), 11, Yk),
							q("div", Xk, [q("div", {
								class: P(["h-full rounded-full", e.bad ? "bg-surface-red-5" : "bg-surface-blue-3"]),
								style: ue({ width: `${e.pct}%` })
							}, null, 6)])
						], 42, Kk))), 128))], 2),
						se.value.total ? (W(), G("div", Zk, [q("div", Qk, [
							q("span", $k, I(t.__("Skipped: {0}", [se.value.total])), 1),
							(W(!0), G(U, null, ra(se.value.by_reason, (e, n) => (W(), G("span", {
								key: n,
								class: "text-ink-gray-6"
							}, I(t.__(n)) + ": " + I(e), 1))), 128)),
							q("button", {
								type: "button",
								class: "inline-flex !h-auto !min-h-0 items-center rounded !border-0 !bg-transparent !p-0 text-sm text-ink-blue-link hover:underline",
								onClick: n[0] ||= (e) => ce.value = !ce.value
							}, I(ce.value ? t.__("Hide") : t.__("Show who")), 1)
						]), ce.value ? (W(), G("div", eA, [(W(!0), G(U, null, ra(se.value.rows, (e, n) => (W(), G("div", {
							key: n,
							class: "grid grid-cols-[minmax(0,1.2fr)_minmax(0,1.5fr)_minmax(0,1.3fr)] gap-3 px-3 py-2 text-sm"
						}, [
							q("span", tA, I(e.name || "—"), 1),
							q("span", nA, [fs(I(e.address || "—"), 1), d.value.length > 1 ? (W(), G(U, { key: 0 }, [fs(" · " + I(t.__(e.channel)), 1)], 64)) : X("", !0)]),
							q("span", rA, I(t.__(e.reason)), 1)
						]))), 128))])) : X("", !0)])) : X("", !0)
					]),
					q("div", iA, [q("div", aA, [
						q("div", oA, [
							q("span", sA, [fs(I(t.__("Recipients")) + " ", 1), q("span", cA, "· " + I(ne.value), 1)]),
							re.value ? (W(), K(r, {
								key: 0,
								class: "mr-auto",
								label: t.__("Showing: {0}", [t.__(re.value)]),
								title: t.__("Show everyone"),
								onClick: n[1] ||= (e) => ie(re.value)
							}, {
								suffix: z(() => [J(R(Su), { class: "size-3.5" })]),
								_: 1
							}, 8, ["label", "title"])) : X("", !0),
							J(R(Wy), {
								modelValue: N.value,
								"onUpdate:modelValue": n[2] ||= (e) => N.value = e,
								class: "w-full sm:w-60",
								placeholder: t.__("Search recipients")
							}, {
								prefix: z(() => [J(R(Pk), { class: "size-4 text-ink-gray-5" })]),
								_: 1
							}, 8, ["modelValue", "placeholder"])
						]),
						q("div", { class: P(["grid gap-3 border-b border-outline-gray-2 px-5 py-2 text-sm text-ink-gray-6", R(o)]) }, [
							q("span", null, I(t.__("Contact")), 1),
							q("span", null, I(t.__("Status")), 1),
							q("span", null, I(T.value), 1),
							X("", !0)
						], 2),
						(W(!0), G(U, null, ra(te.value, (e) => (W(), G("div", {
							key: e.name,
							class: P([R(o), "grid items-center gap-3 border-b border-outline-gray-1 px-5 py-2.5 text-base last:border-b-0"])
						}, [
							q("span", lA, [q("span", uA, I(Ae(e)), 1), q("span", dA, [
								q("span", fA, I(e.recipient_name || e.address), 1),
								q("span", pA, [fs(I(e.address), 1), d.value.length > 1 ? (W(), G(U, { key: 0 }, [fs(" · " + I(t.__(e.channel)), 1)], 64)) : X("", !0)]),
								e.channel === "Email" ? (W(), G("button", {
									key: 0,
									type: "button",
									class: "inline-flex !h-auto !min-h-0 items-center gap-1 rounded !border-0 !bg-transparent !p-0 text-sm leading-5 text-ink-blue-link hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-outline-gray-4",
									title: t.__("View the email sent to {0}", [e.address]),
									onClick: (t) => v(e)
								}, [J(R(Mk), { class: "size-3.5 shrink-0" }), fs(" " + I(t.__("View email and delivery")), 1)], 8, mA)) : X("", !0)
							])]),
							q("span", hA, [
								J(R(mD), {
									variant: "subtle",
									theme: g(e.status),
									label: t.__(e.status)
								}, null, 8, ["theme", "label"]),
								e.failure_label || e.failure_reason ? (W(), G("span", {
									key: 0,
									class: P(["mt-0.5 block line-clamp-2 text-sm", ["Failed", "Bounced"].includes(e.status) ? "text-ink-red-4" : "text-ink-gray-5"]),
									title: e.failure_reason || void 0
								}, I(e.failure_label || e.failure_reason), 11, gA)) : X("", !0),
								he(e) ? (W(), G("button", {
									key: 1,
									type: "button",
									class: "mt-0.5 inline-flex !h-auto !min-h-0 items-center gap-1 rounded !border-0 !bg-transparent !p-0 text-sm leading-5 text-ink-blue-link hover:underline disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-outline-gray-4",
									disabled: u.value === `retry:${e.name}`,
									title: t.__("Send to {0} again", [e.address]),
									onClick: (t) => ge(e)
								}, [J(R(Nk), { class: "size-3.5 shrink-0" }), fs(" " + I(u.value === `retry:${e.name}` ? t.__("Retrying…") : t.__("Retry")), 1)], 8, _A)) : X("", !0)
							]),
							q("span", { class: P(e.opened_at || e.read_at ? "text-ink-gray-9" : "text-ink-gray-5") }, I(e.opened_at || e.read_at ? t.__("Yes") : "—"), 3),
							X("", !0)
						], 2))), 128)),
						te.value.length ? X("", !0) : (W(), G("p", vA, I(N.value || re.value ? t.__("No one matches.") : t.__("No recipients yet.")), 1)),
						te.value.length < ne.value ? (W(), G("div", yA, [J(r, {
							label: t.__("Show more"),
							loading: u.value === "more",
							onClick: n[3] ||= (e) => ae(!0)
						}, null, 8, ["label", "loading"])])) : X("", !0)
					]), q("div", bA, [
						q("div", xA, [q("span", SA, I(t.__("Setup")), 1)]),
						q("div", CA, [(W(!0), G(U, null, ra(ee.value, (e) => (W(), G(U, { key: e.title }, [ee.value.length > 1 && e.title ? (W(), G("div", wA, I(e.title), 1)) : X("", !0), (W(!0), G(U, null, ra(e.items, (e) => (W(), G("div", {
							key: e.label,
							class: "flex items-center justify-between gap-4 border-b border-outline-gray-1 py-2.5 text-base last:border-b-0"
						}, [q("span", TA, I(e.label), 1), e.to ? (W(), K(i, {
							key: 0,
							to: e.to,
							class: "truncate text-right text-ink-gray-9 underline underline-offset-2"
						}, {
							default: z(() => [fs(I(e.value), 1)]),
							_: 2
						}, 1032, ["to"])) : e.href ? (W(), G("a", {
							key: 1,
							href: e.href,
							target: "_blank",
							class: "truncate text-right text-ink-gray-9 underline underline-offset-2"
						}, I(e.value), 9, EA)) : (W(), G("span", DA, I(e.value), 1))]))), 128))], 64))), 128))]),
						q("div", OA, [Ee.value ? (W(), G("div", kA, [J(R(Tw), {
							modelValue: De.value,
							"onUpdate:modelValue": n[4] ||= (e) => De.value = e,
							type: "textarea",
							rows: 3,
							placeholder: t.__("Add a note")
						}, null, 8, ["modelValue", "placeholder"]), q("div", AA, [J(r, {
							label: t.__("Cancel"),
							onClick: n[5] ||= (e) => Ee.value = !1
						}, null, 8, ["label"]), J(r, {
							variant: "solid",
							label: t.__("Save"),
							loading: u.value === "note",
							onClick: ke
						}, null, 8, ["label", "loading"])])])) : e.broadcast.description ? (W(), G("button", {
							key: 1,
							class: "w-full whitespace-pre-wrap rounded-lg bg-surface-gray-2 px-3 py-2 text-left text-base text-ink-gray-8",
							title: t.__("Edit note"),
							onClick: Oe
						}, I(e.broadcast.description), 9, jA)) : (W(), G("button", {
							key: 2,
							class: "w-full rounded-lg border border-dashed border-outline-gray-3 py-2 text-base text-ink-gray-6 hover:bg-surface-gray-2",
							onClick: Oe
						}, " + " + I(t.__("Add a note")), 1))])
					])])
				])]),
				J(R(cO), {
					open: ye.value.open,
					"onUpdate:open": n[8] ||= (e) => ye.value.open = e,
					title: t.__("Reschedule"),
					size: "sm"
				}, {
					default: z(() => [q("div", MA, [q("span", NA, I(t.__("Send it at")), 1), J(R(ww), {
						modelValue: ye.value.time,
						"onUpdate:modelValue": n[6] ||= (e) => ye.value.time = e,
						placeholder: t.__("Pick date and time"),
						min: ye.value.min,
						error: ye.value.error || void 0
					}, null, 8, [
						"modelValue",
						"placeholder",
						"min",
						"error"
					])])]),
					actions: z(() => [q("div", PA, [J(r, {
						label: t.__("Keep current time"),
						onClick: n[7] ||= (e) => ye.value.open = !1
					}, null, 8, ["label"]), J(r, {
						variant: "solid",
						label: t.__("Reschedule"),
						loading: u.value === "reschedule",
						onClick: Se
					}, null, 8, ["label", "loading"])])]),
					_: 1
				}, 8, ["open", "title"]),
				J(Ek, {
					open: _.value.open,
					"onUpdate:open": n[9] ||= (e) => _.value.open = e,
					title: t.__("Email sent to {0}", [_.value.person?.recipient_name || _.value.person?.address || ""]),
					email: _.value.email,
					loading: _.value.loading,
					error: _.value.error,
					note: _.value.email?.rebuilt ? t.__("Rebuilt from the template: no copy was kept when it was sent, and the template may have changed since.") : ""
				}, {
					before: z(() => [q("ol", FA, [(W(!0), G(U, null, ra(y.value, (e) => (W(), G("li", {
						key: e.label,
						class: P(["min-w-[9rem] flex-1 rounded-lg border px-3 py-2", e.failed ? "border-outline-red-2 bg-surface-red-1" : e.at ? "border-outline-gray-2" : "border-dashed border-outline-gray-2"])
					}, [q("span", { class: P(["block text-sm", e.failed ? "text-ink-red-4" : "text-ink-gray-5"]) }, I(e.label), 3), q("span", { class: P(["block text-base", e.failed ? "text-ink-red-4" : e.at ? "text-ink-gray-9" : "text-ink-gray-4"]) }, I(e.text), 3)], 2))), 128))])]),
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
}, BA = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, VA = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
function HA(e, t, n) {
	let r = /* @__PURE__ */ L(n?.value), i = Q(() => e.value !== void 0);
	return [Q(() => i.value ? e.value : r.value), function(e) {
		return i.value || (r.value = e), t?.(e);
	}];
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/micro-task.js
function UA(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : Promise.resolve().then(e).catch((e) => setTimeout(() => {
		throw e;
	}));
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/disposables.js
function WA() {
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
			return UA(() => {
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
			let t = WA();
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
function GA() {
	let e = WA();
	return Wi(() => e.dispose()), e;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-frame-debounce.js
function KA() {
	let e = GA();
	return (t) => {
		e.dispose(), e.nextFrame(t);
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-id.js
var qA = Symbol("headlessui.useid"), JA = 0, YA = ei ?? function() {
	return hr(qA, () => `${++JA}`)();
};
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/dom.js
function XA(e) {
	if (e == null || e.value == null) return null;
	let t = e.value.$el ?? e.value;
	return t instanceof Node ? t : null;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/match.js
function ZA(e, t, ...n) {
	if (e in t) {
		let r = t[e];
		return typeof r == "function" ? r(...n) : r;
	}
	let r = /* @__PURE__ */ Error(`Tried to handle "${e}" but there is no handler defined. Only defined handlers are: ${Object.keys(t).map((e) => `"${e}"`).join(", ")}.`);
	throw Error.captureStackTrace && Error.captureStackTrace(r, ZA), r;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/env.js
var QA = Object.defineProperty, $A = (e, t, n) => t in e ? QA(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ej = (e, t, n) => ($A(e, typeof t == "symbol" ? t : t + "", n), n), tj = new class {
	constructor() {
		ej(this, "current", this.detect()), ej(this, "currentId", 0);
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
function nj(e) {
	if (tj.isServer) return null;
	if (e instanceof Node) return e.ownerDocument;
	if (e != null && e.hasOwnProperty("value")) {
		let t = XA(e);
		if (t) return t.ownerDocument;
	}
	return document;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/focus-management.js
var rj = [
	"[contentEditable=true]",
	"[tabindex]",
	"a[href]",
	"area[href]",
	"button:not([disabled])",
	"iframe",
	"input:not([disabled])",
	"select:not([disabled])",
	"textarea:not([disabled])"
].map((e) => `${e}:not([tabindex='-1'])`).join(","), ij = ((e) => (e[e.First = 1] = "First", e[e.Previous = 2] = "Previous", e[e.Next = 4] = "Next", e[e.Last = 8] = "Last", e[e.WrapAround = 16] = "WrapAround", e[e.NoScroll = 32] = "NoScroll", e))(ij || {}), aj = ((e) => (e[e.Error = 0] = "Error", e[e.Overflow = 1] = "Overflow", e[e.Success = 2] = "Success", e[e.Underflow = 3] = "Underflow", e))(aj || {}), oj = ((e) => (e[e.Previous = -1] = "Previous", e[e.Next = 1] = "Next", e))(oj || {}), sj = ((e) => (e[e.Strict = 0] = "Strict", e[e.Loose = 1] = "Loose", e))(sj || {});
function cj(e, t = 0) {
	return e !== nj(e)?.body && ZA(t, {
		0() {
			return e.matches(rj);
		},
		1() {
			let t = e;
			for (; t !== null;) {
				if (t.matches(rj)) return !0;
				t = t.parentElement;
			}
			return !1;
		}
	});
}
var lj = ((e) => (e[e.Keyboard = 0] = "Keyboard", e[e.Mouse = 1] = "Mouse", e))(lj || {});
typeof window < "u" && typeof document < "u" && (document.addEventListener("keydown", (e) => {
	e.metaKey || e.altKey || e.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0), document.addEventListener("click", (e) => {
	e.detail === 1 ? delete document.documentElement.dataset.headlessuiFocusVisible : e.detail === 0 && (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0)), ["textarea", "input"].join(",");
function uj(e, t = (e) => e) {
	return e.slice().sort((e, n) => {
		let r = t(e), i = t(n);
		if (r === null || i === null) return 0;
		let a = r.compareDocumentPosition(i);
		return a & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : a & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/platform.js
function dj() {
	return /iPhone/gi.test(window.navigator.platform) || /Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0;
}
function fj() {
	return /Android/gi.test(window.navigator.userAgent);
}
function pj() {
	return dj() || fj();
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-document-event.js
function mj(e, t, n) {
	tj.isServer || yr((r) => {
		document.addEventListener(e, t, n), r(() => document.removeEventListener(e, t, n));
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-window-event.js
function hj(e, t, n) {
	tj.isServer || yr((r) => {
		window.addEventListener(e, t, n), r(() => window.removeEventListener(e, t, n));
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-outside-click.js
function gj(e, t, n = Q(() => !0)) {
	function r(r, i) {
		if (!n.value || r.defaultPrevented) return;
		let a = i(r);
		if (a === null || !a.getRootNode().contains(a)) return;
		let o = function e(t) {
			return typeof t == "function" ? e(t()) : Array.isArray(t) || t instanceof Set ? t : [t];
		}(e);
		for (let e of o) {
			if (e === null) continue;
			let t = e instanceof HTMLElement ? e : XA(e);
			if (t != null && t.contains(a) || r.composed && r.composedPath().includes(t)) return;
		}
		return !cj(a, sj.Loose) && a.tabIndex !== -1 && r.preventDefault(), t(r, a);
	}
	let i = /* @__PURE__ */ L(null);
	mj("pointerdown", (e) => {
		n.value && (i.value = e.composedPath?.call(e)?.[0] || e.target);
	}, !0), mj("mousedown", (e) => {
		n.value && (i.value = e.composedPath?.call(e)?.[0] || e.target);
	}, !0), mj("click", (e) => {
		pj() || (i.value &&= (r(e, () => i.value), null));
	}, !0), mj("touchend", (e) => r(e, () => e.target instanceof HTMLElement ? e.target : null), !0), hj("blur", (e) => r(e, () => window.document.activeElement instanceof HTMLIFrameElement ? window.document.activeElement : null), !0);
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-tracked-pointer.js
function _j(e) {
	return [e.screenX, e.screenY];
}
function vj() {
	let e = /* @__PURE__ */ L([-1, -1]);
	return {
		wasMoved(t) {
			let n = _j(t);
			return e.value[0] === n[0] && e.value[1] === n[1] ? !1 : (e.value = n, !0);
		},
		update(t) {
			e.value = _j(t);
		}
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-tree-walker.js
function yj({ container: e, accept: t, walk: n, enabled: r }) {
	yr(() => {
		let i = e.value;
		if (!i || r !== void 0 && !r.value) return;
		let a = nj(e);
		if (!a) return;
		let o = Object.assign((e) => t(e), { acceptNode: t }), s = a.createTreeWalker(i, NodeFilter.SHOW_ELEMENT, o, !1);
		for (; s.nextNode();) n(s.currentNode);
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/render.js
var bj = ((e) => (e[e.None = 0] = "None", e[e.RenderStrategy = 1] = "RenderStrategy", e[e.Static = 2] = "Static", e))(bj || {}), xj = ((e) => (e[e.Unmount = 0] = "Unmount", e[e.Hidden = 1] = "Hidden", e))(xj || {});
function Sj({ visible: e = !0, features: t = 0, ourProps: n, theirProps: r, ...i }) {
	var a;
	let o = Tj(r, n), s = Object.assign(i, { props: o });
	return e || t & 2 && o.static ? Cj(s) : t & 1 ? ZA((a = o.unmount) == null || a ? 0 : 1, {
		0() {
			return null;
		},
		1() {
			return Cj({
				...i,
				props: {
					...o,
					hidden: !0,
					style: { display: "none" }
				}
			});
		}
	}) : Cj(s);
}
function Cj({ props: e, attrs: t, slots: n, slot: r, name: i }) {
	let { as: a, ...o } = Dj(e, ["unmount", "static"]), s = n.default?.call(n, r), c = {};
	if (r) {
		let e = !1, t = [];
		for (let [n, i] of Object.entries(r)) typeof i == "boolean" && (e = !0), i === !0 && t.push(n);
		e && (c["data-headlessui-state"] = t.join(" "));
	}
	if (a === "template") {
		if (s = wj(s ?? []), Object.keys(o).length > 0 || Object.keys(t).length > 0) {
			let [e, ...n] = s ?? [];
			if (!Oj(e) || n.length > 0) throw Error([
				"Passing props on \"template\"!",
				"",
				`The current component <${i} /> is rendering a "template".`,
				"However we need to passthrough the following props:",
				Object.keys(o).concat(Object.keys(t)).map((e) => e.trim()).filter((e, t, n) => n.indexOf(e) === t).sort((e, t) => e.localeCompare(t)).map((e) => `  - ${e}`).join("\n"),
				"",
				"You can apply a few solutions:",
				["Add an `as=\"...\"` prop, to ensure that we render an actual element instead of a \"template\".", "Render a single element as the child so that we can forward the props onto that element."].map((e) => `  - ${e}`).join("\n")
			].join("\n"));
			let r = Tj(e.props ?? {}, o, c), a = ds(e, r, !0);
			for (let e in r) e.startsWith("on") && (a.props ||= {}, a.props[e] = r[e]);
			return a;
		}
		return Array.isArray(s) && s.length === 1 ? s[0] : s;
	}
	return $(a, Object.assign({}, o, c), { default: () => s });
}
function wj(e) {
	return e.flatMap((e) => e.type === U ? wj(e.children) : [e]);
}
function Tj(...e) {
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
function Ej(e) {
	let t = Object.assign({}, e);
	for (let e in t) t[e] === void 0 && delete t[e];
	return t;
}
function Dj(e, t = []) {
	let n = Object.assign({}, e);
	for (let e of t) e in n && delete n[e];
	return n;
}
function Oj(e) {
	return e == null ? !1 : typeof e.type == "string" || typeof e.type == "object" || typeof e.type == "function";
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/internal/hidden.js
var kj = ((e) => (e[e.None = 1] = "None", e[e.Focusable = 2] = "Focusable", e[e.Hidden = 4] = "Hidden", e))(kj || {}), Aj = /* @__PURE__ */ V({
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
			return Sj({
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
}), jj = Symbol("Context"), Mj = ((e) => (e[e.Open = 1] = "Open", e[e.Closed = 2] = "Closed", e[e.Closing = 4] = "Closing", e[e.Opening = 8] = "Opening", e))(Mj || {});
function Nj() {
	return hr(jj, null);
}
function Pj(e) {
	mr(jj, e);
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/keyboard.js
var Fj = ((e) => (e.Space = " ", e.Enter = "Enter", e.Escape = "Escape", e.Backspace = "Backspace", e.Delete = "Delete", e.ArrowLeft = "ArrowLeft", e.ArrowUp = "ArrowUp", e.ArrowRight = "ArrowRight", e.ArrowDown = "ArrowDown", e.Home = "Home", e.End = "End", e.PageUp = "PageUp", e.PageDown = "PageDown", e.Tab = "Tab", e))(Fj || {}), Ij = ((e) => (e[e.Left = 0] = "Left", e[e.Right = 2] = "Right", e))(Ij || {});
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/document-ready.js
function Lj(e) {
	function t() {
		document.readyState !== "loading" && (e(), document.removeEventListener("DOMContentLoaded", t));
	}
	typeof window < "u" && typeof document < "u" && (document.addEventListener("DOMContentLoaded", t), t());
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/active-element-history.js
var Rj = [];
Lj(() => {
	function e(e) {
		e.target instanceof HTMLElement && e.target !== document.body && Rj[0] !== e.target && (Rj.unshift(e.target), Rj = Rj.filter((e) => e != null && e.isConnected), Rj.splice(10));
	}
	window.addEventListener("click", e, { capture: !0 }), window.addEventListener("mousedown", e, { capture: !0 }), window.addEventListener("focus", e, { capture: !0 }), document.body.addEventListener("click", e, { capture: !0 }), document.body.addEventListener("mousedown", e, { capture: !0 }), document.body.addEventListener("focus", e, { capture: !0 });
});
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/calculate-active-index.js
function zj(e) {
	throw Error("Unexpected object: " + e);
}
var Bj = ((e) => (e[e.First = 0] = "First", e[e.Previous = 1] = "Previous", e[e.Next = 2] = "Next", e[e.Last = 3] = "Last", e[e.Specific = 4] = "Specific", e[e.Nothing = 5] = "Nothing", e))(Bj || {});
function Vj(e, t) {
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
		default: zj(e);
	}
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/form.js
function Hj(e = {}, t = null, n = []) {
	for (let [r, i] of Object.entries(e)) Wj(n, Uj(t, r), i);
	return n;
}
function Uj(e, t) {
	return e ? e + "[" + t + "]" : t;
}
function Wj(e, t, n) {
	if (Array.isArray(n)) for (let [r, i] of n.entries()) Wj(e, Uj(t, r.toString()), i);
	else n instanceof Date ? e.push([t, n.toISOString()]) : typeof n == "boolean" ? e.push([t, n ? "1" : "0"]) : typeof n == "string" ? e.push([t, n]) : typeof n == "number" ? e.push([t, `${n}`]) : n == null ? e.push([t, ""]) : Hj(n, t, e);
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/components/combobox/combobox.js
function Gj(e, t) {
	return e === t;
}
var Kj = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(Kj || {}), qj = ((e) => (e[e.Single = 0] = "Single", e[e.Multi = 1] = "Multi", e))(qj || {}), Jj = ((e) => (e[e.Pointer = 0] = "Pointer", e[e.Focus = 1] = "Focus", e[e.Other = 2] = "Other", e))(Jj || {}), Yj = Symbol("ComboboxContext");
function Xj(e) {
	let t = hr(Yj, null);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Combobox /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, Xj), t;
	}
	return t;
}
var Zj = Symbol("VirtualContext"), Qj = /* @__PURE__ */ V({
	name: "VirtualProvider",
	setup(e, { slots: t }) {
		let n = Xj("VirtualProvider"), r = Q(() => {
			let e = XA(n.optionsRef);
			if (!e) return {
				start: 0,
				end: 0
			};
			let t = window.getComputedStyle(e);
			return {
				start: parseFloat(t.paddingBlockStart || t.paddingTop),
				end: parseFloat(t.paddingBlockEnd || t.paddingBottom)
			};
		}), i = _m(Q(() => ({
			scrollPaddingStart: r.value.start,
			scrollPaddingEnd: r.value.end,
			count: n.virtual.value.options.length,
			estimateSize() {
				return 40;
			},
			getScrollElement() {
				return XA(n.optionsRef);
			},
			overscan: 12
		}))), a = Q(() => n.virtual.value?.options), o = /* @__PURE__ */ L(0);
		return B([a], () => {
			o.value += 1;
		}), mr(Zj, n.virtual.value ? i : null), () => [$("div", {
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
		}, i.value.getVirtualItems().map((e) => ds(t.default({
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
}), $j = /* @__PURE__ */ V({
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
		let i = /* @__PURE__ */ L(1), a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(null), s = /* @__PURE__ */ L(null), c = /* @__PURE__ */ L(null), l = /* @__PURE__ */ L({
			static: !1,
			hold: !1
		}), u = /* @__PURE__ */ L([]), d = /* @__PURE__ */ L(null), f = /* @__PURE__ */ L(2), p = /* @__PURE__ */ L(!1);
		function m(e = (e) => e) {
			let t = d.value === null ? null : u.value[d.value], n = e(u.value.slice()), r = n.length > 0 && n[0].dataRef.order.value !== null ? n.sort((e, t) => e.dataRef.order.value - t.dataRef.order.value) : uj(n, (e) => XA(e.dataRef.domRef)), i = t ? r.indexOf(t) : null;
			return i === -1 && (i = null), {
				options: r,
				activeOptionIndex: i
			};
		}
		let h = Q(() => +!!e.multiple), g = Q(() => e.nullable), [_, v] = HA(Q(() => e.modelValue), (e) => r("update:modelValue", e), Q(() => e.defaultValue)), y = Q(() => _.value === void 0 ? ZA(h.value, {
			1: [],
			0: void 0
		}) : _.value), b = null, x = null;
		function S(e) {
			return ZA(h.value, {
				0() {
					return v?.(e);
				},
				1: () => {
					let t = (/* @__PURE__ */ en(C.value.value)).slice(), n = /* @__PURE__ */ en(e), r = t.findIndex((e) => C.compare(n, /* @__PURE__ */ en(e)));
					return r === -1 ? t.push(n) : t.splice(r, 1), v?.(t);
				}
			});
		}
		B([Q(() => {})], ([e], [t]) => {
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
				return e.by === null ? Gj(t, n) : e.by(t, n);
			},
			calculateIndex(t) {
				return C.virtual.value ? e.by === null ? C.virtual.value.options.indexOf(t) : C.virtual.value.options.findIndex((e) => C.compare(e, t)) : u.value.findIndex((e) => C.compare(e.dataRef.value, t));
			},
			defaultValue: Q(() => e.defaultValue),
			nullable: g,
			immediate: Q(() => !1),
			virtual: Q(() => null),
			inputRef: o,
			labelRef: a,
			buttonRef: s,
			optionsRef: c,
			disabled: Q(() => e.disabled),
			options: u,
			change(e) {
				v(e);
			},
			activeOptionIndex: Q(() => {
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
						d.value = t === Bj.Specific ? n : Vj({ focus: t }, {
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
					let o = t === Bj.Specific ? n : Vj({ focus: t }, {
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
					C.goToOption(Bj.Specific, C.activeOptionIndex.value);
				}
			},
			registerOption(e, t) {
				let n = /* @__PURE__ */ Gt({
					id: e,
					dataRef: t
				});
				if (C.virtual.value) {
					u.value.push(n);
					return;
				}
				x && cancelAnimationFrame(x);
				let r = m((e) => (e.push(n), e));
				d.value === null && C.isSelected(t.value.value) && (r.activeOptionIndex = r.options.indexOf(n)), u.value = r.options, d.value = r.activeOptionIndex, f.value = 2, r.options.some((e) => !XA(e.dataRef.domRef)) && (x = requestAnimationFrame(() => {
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
				return ZA(h.value, {
					0: () => C.compare(/* @__PURE__ */ en(C.value.value), /* @__PURE__ */ en(e)),
					1: () => (/* @__PURE__ */ en(C.value.value)).some((t) => C.compare(/* @__PURE__ */ en(t), /* @__PURE__ */ en(e)))
				});
			},
			isActive(e) {
				return d.value === C.calculateIndex(e);
			}
		};
		gj([
			o,
			s,
			c
		], () => C.closeCombobox(), Q(() => i.value === 0)), mr(Yj, C), Pj(Q(() => ZA(i.value, {
			0: Mj.Open,
			1: Mj.Closed
		})));
		let w = Q(() => XA(o)?.closest("form"));
		return Bi(() => {
			B([w], () => {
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
			return $(U, [...r != null && y.value != null ? Hj({ [r]: y.value }).map(([e, t]) => $(Aj, Ej({
				features: kj.Hidden,
				key: e,
				as: "input",
				type: "hidden",
				hidden: !0,
				readOnly: !0,
				form: o,
				disabled: a,
				name: e,
				value: t
			}))) : [], Sj({
				theirProps: {
					...n,
					...Dj(s, [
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
}), eM = /* @__PURE__ */ V({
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
		let a = e.id ?? `headlessui-combobox-input-${YA()}`, o = Xj("ComboboxInput"), s = Q(() => nj(XA(o.inputRef))), c = { value: !1 };
		i({
			el: o.inputRef,
			$el: o.inputRef
		});
		function l() {
			o.change(null);
			let e = XA(o.optionsRef);
			e && (e.scrollTop = 0), o.goToOption(Bj.Nothing);
		}
		let u = Q(() => {
			let t = o.value.value;
			return XA(o.inputRef) ? e.displayValue !== void 0 && t !== void 0 ? e.displayValue(t) ?? "" : typeof t == "string" ? t : "" : "";
		});
		Bi(() => {
			B([
				u,
				o.comboboxState,
				s
			], ([e, t], [n, r]) => {
				if (c.value) return;
				let i = XA(o.inputRef);
				i && ((r === 0 && t === 1 || e !== n) && (i.value = e), requestAnimationFrame(() => {
					if (c.value || !i || s.value?.activeElement !== i) return;
					let { selectionStart: e, selectionEnd: t } = i;
					Math.abs((t ?? 0) - (e ?? 0)) === 0 && e === 0 && i.setSelectionRange(i.value.length, i.value.length);
				}));
			}, { immediate: !0 }), B([o.comboboxState], ([e], [t]) => {
				if (e === 0 && t === 1) {
					if (c.value) return;
					let e = XA(o.inputRef);
					if (!e) return;
					let t = e.value, { selectionStart: n, selectionEnd: r, selectionDirection: i } = e;
					e.value = "", e.value = t, i === null ? e.setSelectionRange(n, r) : e.setSelectionRange(n, r, i);
				}
			});
		});
		let d = /* @__PURE__ */ L(!1);
		function f() {
			d.value = !0;
		}
		function p() {
			WA().nextFrame(() => {
				d.value = !1;
			});
		}
		let m = KA();
		function h(e) {
			switch (c.value = !0, m(() => {
				c.value = !1;
			}), e.key) {
				case Fj.Enter:
					if (c.value = !1, o.comboboxState.value !== 0 || d.value) return;
					if (e.preventDefault(), e.stopPropagation(), o.activeOptionIndex.value === null) {
						o.closeCombobox();
						return;
					}
					o.selectActiveOption(), o.mode.value === 0 && o.closeCombobox();
					break;
				case Fj.ArrowDown: return c.value = !1, e.preventDefault(), e.stopPropagation(), ZA(o.comboboxState.value, {
					0: () => o.goToOption(Bj.Next),
					1: () => o.openCombobox()
				});
				case Fj.ArrowUp: return c.value = !1, e.preventDefault(), e.stopPropagation(), ZA(o.comboboxState.value, {
					0: () => o.goToOption(Bj.Previous),
					1: () => {
						o.openCombobox(), Jn(() => {
							o.value.value || o.goToOption(Bj.Last);
						});
					}
				});
				case Fj.Home:
					if (e.shiftKey) break;
					return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(Bj.First);
				case Fj.PageUp: return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(Bj.First);
				case Fj.End:
					if (e.shiftKey) break;
					return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(Bj.Last);
				case Fj.PageDown: return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(Bj.Last);
				case Fj.Escape:
					if (c.value = !1, o.comboboxState.value !== 0) return;
					e.preventDefault(), o.optionsRef.value && !o.optionsPropsRef.value.static && e.stopPropagation(), o.nullable.value && o.mode.value === 0 && o.value.value === null && l(), o.closeCombobox();
					break;
				case Fj.Tab:
					if (c.value = !1, o.comboboxState.value !== 0) return;
					o.mode.value === 0 && o.activationTrigger.value !== 1 && o.selectActiveOption(), o.closeCombobox();
			}
		}
		function g(e) {
			t("change", e), o.nullable.value && o.mode.value === 0 && e.target.value === "" && l(), o.openCombobox();
		}
		function _(e) {
			var t, n;
			let r = e.relatedTarget ?? Rj.find((t) => t !== e.currentTarget);
			if (c.value = !1, !((t = XA(o.optionsRef)) != null && t.contains(r)) && !((n = XA(o.buttonRef)) != null && n.contains(r)) && o.comboboxState.value === 0) return e.preventDefault(), o.mode.value === 0 && (o.nullable.value && o.value.value === null ? l() : o.activationTrigger.value !== 1 && o.selectActiveOption()), o.closeCombobox();
		}
		function v(e) {
			var t, n;
			let r = e.relatedTarget ?? Rj.find((t) => t !== e.currentTarget);
			(t = XA(o.buttonRef)) != null && t.contains(r) || (n = XA(o.optionsRef)) != null && n.contains(r) || o.disabled.value || o.immediate.value && o.comboboxState.value !== 0 && (o.openCombobox(), WA().nextFrame(() => {
				o.setActivationTrigger(1);
			}));
		}
		let y = Q(() => e.defaultValue ?? (o.defaultValue.value === void 0 ? null : e.displayValue?.call(e, o.defaultValue.value)) ?? o.defaultValue.value ?? "");
		return () => {
			let t = { open: o.comboboxState.value === 0 }, { displayValue: i, onChange: s, ...c } = e;
			return Sj({
				ourProps: {
					"aria-controls": o.optionsRef.value?.id,
					"aria-expanded": o.comboboxState.value === 0,
					"aria-activedescendant": o.activeOptionIndex.value === null ? void 0 : o.virtual.value ? o.options.value.find((e) => !o.virtual.value.disabled(e.dataRef.value) && o.compare(e.dataRef.value, o.virtual.value.options[o.activeOptionIndex.value]))?.id : o.options.value[o.activeOptionIndex.value]?.id,
					"aria-labelledby": XA(o.labelRef)?.id ?? XA(o.buttonRef)?.id,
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
				features: bj.RenderStrategy | bj.Static,
				name: "ComboboxInput"
			});
		};
	}
}), tM = /* @__PURE__ */ V({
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
		let i = Xj("ComboboxOptions"), a = `headlessui-combobox-options-${YA()}`;
		r({
			el: i.optionsRef,
			$el: i.optionsRef
		}), yr(() => {
			i.optionsPropsRef.value.static = e.static;
		}), yr(() => {
			i.optionsPropsRef.value.hold = e.hold;
		});
		let o = Nj(), s = Q(() => o === null ? i.comboboxState.value === 0 : (o.value & Mj.Open) === Mj.Open);
		yj({
			container: Q(() => XA(i.optionsRef)),
			enabled: Q(() => i.comboboxState.value === 0),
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
			return Sj({
				ourProps: {
					"aria-labelledby": XA(i.labelRef)?.id ?? XA(i.buttonRef)?.id,
					id: a,
					ref: i.optionsRef,
					role: "listbox",
					"aria-multiselectable": i.mode.value === 1 || void 0,
					onMousedown: c
				},
				theirProps: Dj(e, ["hold"]),
				slot: r,
				attrs: t,
				slots: i.virtual.value && i.comboboxState.value === 0 ? {
					...n,
					default: () => [$(Qj, {}, n.default)]
				} : n,
				features: bj.RenderStrategy | bj.Static,
				visible: s.value,
				name: "ComboboxOptions"
			});
		};
	}
}), nM = /* @__PURE__ */ V({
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
		let i = Xj("ComboboxOption"), a = `headlessui-combobox-option-${YA()}`, o = /* @__PURE__ */ L(null), s = Q(() => e.disabled);
		r({
			el: o,
			$el: o
		});
		let c = Q(() => i.virtual.value ? i.activeOptionIndex.value === i.calculateIndex(e.value) : i.activeOptionIndex.value !== null && i.options.value[i.activeOptionIndex.value]?.id === a), l = Q(() => i.isSelected(e.value)), u = hr(Zj, null), d = Q(() => ({
			disabled: e.disabled,
			value: e.value,
			domRef: o,
			order: Q(() => e.order)
		}));
		Bi(() => i.registerOption(a, d)), Wi(() => i.unregisterOption(a, c.value)), yr(() => {
			let e = XA(o);
			e && u?.value.measureElement(e);
		}), yr(() => {
			i.comboboxState.value === 0 && c.value && (i.virtual.value || i.activationTrigger.value !== 0 && Jn(() => {
				var e;
				return ((e = XA(o))?.scrollIntoView)?.call(e, { block: "nearest" });
			}));
		});
		function f(e) {
			e.preventDefault(), e.button === Ij.Left && (s.value || (i.selectOption(a), pj() || requestAnimationFrame(() => XA(i.inputRef)?.focus({ preventScroll: !0 })), i.mode.value === 0 && i.closeCombobox()));
		}
		function p() {
			var t;
			if (e.disabled || (t = i.virtual.value) != null && t.disabled(e.value)) return i.goToOption(Bj.Nothing);
			let n = i.calculateIndex(e.value);
			i.goToOption(Bj.Specific, n);
		}
		let m = vj();
		function h(e) {
			m.update(e);
		}
		function g(t) {
			var n;
			if (!m.wasMoved(t) || e.disabled || (n = i.virtual.value) != null && n.disabled(e.value) || c.value) return;
			let r = i.calculateIndex(e.value);
			i.goToOption(Bj.Specific, r, 0);
		}
		function _(t) {
			var n;
			m.wasMoved(t) && (e.disabled || (n = i.virtual.value) != null && n.disabled(e.value) || c.value && (i.optionsPropsRef.value.hold || i.goToOption(Bj.Nothing)));
		}
		return () => {
			let { disabled: r } = e, i = {
				active: c.value,
				selected: l.value,
				disabled: r
			};
			return Sj({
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
				theirProps: Dj(e, ["order", "value"]),
				slot: i,
				attrs: n,
				slots: t,
				name: "ComboboxOption"
			});
		};
	}
}), rM = { class: "w-full" }, iM = ["id"], aM = {
	key: 0,
	class: "flex text-base leading-5 items-center truncate"
}, oM = { class: "truncate" }, sM = {
	key: 1,
	class: "absolute text-ink-gray-4 text-left truncate w-full pr-7"
}, cM = {
	key: 2,
	class: "lucide-chevron-down absolute h-4 w-4 text-ink-gray-5 right-2",
	"aria-hidden": "true"
}, lM = { class: "relative mt-1 rounded-6 bg-surface-elevation-2 text-base shadow-2xl max-w-[350px]" }, uM = { class: "relative px-1.5 pt-1.5" }, dM = {
	key: 0,
	class: "truncate bg-surface-elevation-2 px-2.5 py-1.5 text-sm-medium text-ink-gray-5"
}, fM = { class: "flex-1 truncate text-ink-gray-7" }, pM = {
	key: 0,
	class: "my-1.5 rounded-5 px-2.5 py-1.5 text-base text-ink-gray-5"
}, mM = {
	key: 0,
	class: "border-t border-outline-elevation-2 p-1.5"
}, hM = {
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
		let r = e, i = n, a = /* @__PURE__ */ L(""), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L(null), c = ba(), l = ya(), u = Q(() => "value" in c), d = Q({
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
		let h = Q(() => r.placement.split("-")[0]), g = Q(() => r.placement.split("-")[1] || "center"), _ = Q(() => !r.options || r.options.length == 0 ? [] : (r.options[0]?.group ? r.options : [{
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
		B(a, (e) => {
			i("update:query", e);
		}), B(o, (e) => {
			e && Jn(() => {
				s.value.el.focus();
			});
		});
		let b = Q(() => r.disabled ? "text-ink-gray-5" : "text-ink-gray-8"), x = Q(() => {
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
		return t({ query: a }), (t, n) => (W(), K(R($j), {
			modelValue: d.value,
			"onUpdate:modelValue": n[4] ||= (e) => d.value = e,
			nullable: ""
		}, {
			default: z(() => [J(R(KC), {
				open: o.value,
				"onUpdate:open": n[3] ||= (e) => o.value = e,
				trigger: "manual",
				side: h.value,
				align: g.value,
				bare: ""
			}, {
				trigger: z(() => [H(t.$slots, "target", F(Y({
					open: f,
					togglePopover: p,
					isOpen: o.value,
					selectedValue: d.value,
					displayValue: y
				})), () => [q("div", rM, [q("button", {
					id: e.buttonId,
					class: P(["relative flex h-7 w-full items-center justify-between gap-2 rounded-4 px-2 py-1 transition-colors pr-7", x.value]),
					onClick: n[0] ||= () => !e.disabled && p()
				}, [d.value ? (W(), G("div", aM, [H(t.$slots, "prefix"), q("span", oM, I(y(d.value)), 1)])) : (W(), G("div", sM, I(e.placeholder || ""), 1)), e.disabled ? X("", !0) : (W(), G("span", cM))], 10, iM)])])]),
				default: z(() => [q("div", null, [q("div", lM, [
					q("div", uM, [J(R(eM), {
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
					}, null, 8, ["value", "placeholder"]), q("button", {
						class: "absolute right-1.5 inline-flex h-7 w-7 items-center justify-center",
						onClick: n[2] ||= (e) => d.value = null
					}, [...n[5] ||= [q("span", {
						class: "lucide-x w-4 text-ink-gray-8",
						"aria-hidden": "true"
					}, null, -1)]])]),
					J(R(tM), {
						class: "my-1 max-h-[12rem] overflow-y-auto p-1.5 pt-0",
						static: ""
					}, {
						default: z(() => [(W(!0), G(U, null, ra(_.value, (e) => fr((W(), G("div", {
							key: e.key,
							class: "mt-1.5"
						}, [e.group && !e.hideLabel ? (W(), G("div", dM, I(e.group), 1)) : X("", !0), (W(!0), G(U, null, ra(e.items.slice(0, r.maxOptions), (e) => (W(), K(R(nM), {
							key: e.value,
							as: "template",
							value: e
						}, {
							default: z(({ active: n, selected: r }) => [q("li", { class: P(["flex cursor-pointer items-center rounded-4 px-2.5 py-1.5 text-base", { "bg-surface-gray-3": n }]) }, [H(t.$slots, "item-prefix", Z({ ref_for: !0 }, {
								active: n,
								selected: r,
								option: e
							})), H(t.$slots, "item-label", Z({ ref_for: !0 }, {
								active: n,
								selected: r,
								option: e
							}), () => [q("div", fM, I(e.label), 1)])], 2)]),
							_: 2
						}, 1032, ["value"]))), 128))])), [[Oc, e.items.length > 0]])), 128)), _.value.length == 0 ? (W(), G("li", pM, I(t.__("No results found")), 1)) : X("", !0)]),
						_: 3
					}),
					R(l).footer ? (W(), G("div", mM, [H(t.$slots, "footer", F(Y({
						value: s.value?.el._value,
						close: m
					})))])) : X("", !0)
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
}, gM = { class: "-mx-[2px] space-y-1.5 px-[2px]" }, _M = ["for"], vM = { class: "sr-only" }, yM = {
	key: 0,
	class: "flex flex-col gap-1"
}, bM = { class: "flex-1 font-semibold truncate text-ink-gray-7" }, xM = { class: "flex-1 text-sm truncate text-ink-gray-5" }, SM = {
	key: 1,
	class: "flex-1 truncate text-ink-gray-7"
}, CM = {
	key: 0,
	class: "px-2.5 pb-1 pt-1.5 text-sm text-ink-gray-5"
}, wM = { key: 1 }, TM = 50, EM = {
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
		let r = e, i = n, a = ba(), o = ei(), s = Q(() => "value" in a), c = /* @__PURE__ */ L(null), l = Q({
			get: () => {
				let e = s.value ? a.value : r.modelValue;
				return Dk(r.doctype) ? __(e) : e;
			},
			set: (e) => {
				e?.value && (c.value = e, i(s.value ? "change" : "update:modelValue", e.value));
			}
		}), u = /* @__PURE__ */ L(null), d = /* @__PURE__ */ L(""), f = Q(() => JSON.stringify([r.doctype, r.filters]));
		vd(() => [u.value?.query || "", f.value], ([e, t], [, n] = []) => {
			d.value = e, _(e, t !== n);
		}, {
			debounce: 300,
			immediate: !0
		});
		let p = /* @__PURE__ */ L(!1), m = Ru({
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
				p.value = e.length >= TM;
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
				page_length: TM
			};
			return r.query && (n.query = r.query), t && (n.filters = typeof t == "string" ? t : JSON.stringify(t)), n;
		}
		function y(e) {
			c.value = null, i(s.value ? "change" : "update:modelValue", ""), e();
		}
		let b = Q(() => [{
			sm: "text-base",
			md: "text-base"
		}[a.size || "sm"], "text-ink-gray-5"]);
		return t({ reload: _ }), (t, n) => {
			let i = Zi("Button");
			return W(), G("div", gM, [R(a).label ? (W(), G("label", {
				key: 0,
				class: P(["block", b.value]),
				for: R(o)
			}, [fs(I(t.__(R(a).label)) + " ", 1), e.required ? (W(), G(U, { key: 0 }, [n[1] ||= q("span", {
				class: "select-none text-ink-red-5",
				"aria-hidden": "true"
			}, "*", -1), q("span", vM, I(t.__("(required)")), 1)], 64)) : X("", !0)], 10, _M)) : X("", !0), J(hM, {
				ref_key: "autocomplete",
				ref: u,
				"button-id": R(o),
				modelValue: l.value,
				"onUpdate:modelValue": n[0] ||= (e) => l.value = e,
				options: R(m).data,
				size: R(a).size || "sm",
				variant: r.variant,
				placeholder: R(a).placeholder,
				disabled: R(a).disabled,
				placement: R(a).placement,
				filterable: !1
			}, {
				target: z(({ open: e, togglePopover: n }) => [H(t.$slots, "target", F(Y({
					open: e,
					togglePopover: n
				})))]),
				prefix: z(() => [H(t.$slots, "prefix")]),
				"item-prefix": z(({ active: e, selected: n, option: r }) => [H(t.$slots, "item-prefix", F(Y({
					active: e,
					selected: n,
					option: r
				})))]),
				"item-label": z(({ active: e, selected: n, option: r }) => [H(t.$slots, "item-label", F(Y({
					active: e,
					selected: n,
					option: r
				})), () => [r.description ? (W(), G("div", yM, [q("div", bM, I(r.label), 1), q("div", xM, I(r.description), 1)])) : (W(), G("div", SM, I(r.label), 1))])]),
				footer: z(({ value: e, close: n }) => [
					p.value ? (W(), G("p", CM, I(t.__("Showing the first {0}. Type to find more.", [TM])), 1)) : X("", !0),
					R(a).onCreate ? (W(), G("div", wM, [J(i, {
						variant: "ghost",
						class: "w-full !justify-start",
						label: t.__("Create New"),
						iconLeft: "lucide-plus",
						onClick: () => R(a).onCreate(e, n)
					}, null, 8, ["label", "onClick"])])) : X("", !0),
					q("div", null, [J(i, {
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
}, DM = /* @__PURE__ */ V({
	props: {
		step: Number,
		title: String,
		subtitle: String,
		flush: Boolean
	},
	setup(e, { slots: t }) {
		return () => $("div", { class: "rounded-xl border border-outline-gray-2" }, [$("div", { class: "flex items-center gap-3 border-b border-outline-gray-2 px-5 py-3.5" }, [
			e.step && $("span", { class: "flex size-7 shrink-0 items-center justify-center rounded-full border border-outline-gray-4 text-sm font-medium text-ink-gray-8" }, String(e.step)),
			$("div", { class: "min-w-0 flex-1" }, [$("div", { class: "text-lg font-semibold text-ink-gray-9" }, [e.title, t.badge?.()]), e.subtitle && $("div", { class: "text-sm text-ink-gray-6" }, e.subtitle)]),
			t.aside?.()
		]), $("div", { class: e.flush ? "" : "flex flex-col gap-4 px-5 py-4" }, t.default?.())]);
	}
}), OM = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, kM = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, AM = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, jM = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
function MM(e) {
	let { $dialog: t } = LO();
	ay((n, r) => !e() || n.fullPath === r.fullPath || new Promise((e) => {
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
	window.addEventListener("beforeunload", n), Wi(() => window.removeEventListener("beforeunload", n));
}
//#endregion
//#region src/components/BroadcastForm.vue
var NM = { class: "flex items-center gap-2" }, PM = { class: "flex-1 overflow-y-auto" }, FM = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, IM = {
	key: 1,
	class: "flex flex-col gap-4 px-6 py-5"
}, LM = { class: "flex flex-col gap-4" }, RM = {
	key: 0,
	class: "rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4"
}, zM = { class: "flex flex-col gap-1.5" }, BM = { class: "text-sm text-ink-gray-6" }, VM = { class: "shrink-0 text-base text-ink-gray-6" }, HM = { class: "grid grid-cols-1 gap-4 sm:grid-cols-2" }, UM = {
	key: 0,
	class: "flex flex-col gap-2"
}, WM = { class: "overflow-hidden rounded-lg border border-outline-gray-2" }, GM = { class: "grid grid-cols-[minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,2fr)] gap-3 bg-surface-gray-2 px-3 py-2 text-sm text-ink-gray-6" }, KM = { class: "max-h-64 overflow-y-auto" }, qM = { class: "truncate" }, JM = { class: "truncate" }, YM = { class: "truncate" }, XM = {
	key: 0,
	class: "text-sm text-ink-gray-6"
}, ZM = {
	key: 1,
	class: "flex flex-col gap-3"
}, QM = {
	key: 0,
	class: "grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto]"
}, $M = {
	key: 1,
	class: "divide-y divide-outline-gray-1 rounded-lg border border-outline-gray-2"
}, eN = { class: "flex-1 truncate text-ink-gray-8" }, tN = {
	key: 0,
	class: "text-ink-gray-5"
}, nN = { class: "text-sm text-ink-gray-6" }, rN = {
	key: 0,
	class: "rounded-lg border border-dashed border-outline-gray-2 px-4 py-3 text-base text-ink-gray-5"
}, iN = {
	key: 1,
	class: "rounded-lg border border-dashed border-outline-gray-2 px-4 py-3 text-base text-ink-gray-5"
}, aN = { class: "flex items-center gap-3 border-b border-outline-gray-2 px-4 py-3" }, oN = { class: "flex size-9 items-center justify-center rounded-lg bg-surface-gray-3" }, sN = { class: "flex-1 text-base font-medium text-ink-gray-9" }, cN = { class: "flex flex-col gap-4 px-4 py-4" }, lN = {
	key: 0,
	class: "flex flex-col gap-3 rounded-lg border border-dashed border-outline-gray-3 px-4 py-3"
}, uN = {
	key: 1,
	class: "flex flex-wrap gap-2"
}, dN = {
	key: 2,
	class: "flex flex-col gap-4 rounded-lg bg-surface-gray-1 px-4 py-3"
}, fN = {
	key: 0,
	class: "flex flex-col gap-2"
}, pN = { class: "text-sm text-ink-gray-6" }, mN = { class: "flex flex-wrap gap-2" }, hN = {
	key: 0,
	class: "flex gap-2"
}, gN = {
	key: 0,
	class: "grid grid-cols-1 gap-3 sm:grid-cols-2"
}, _N = ["disabled", "onClick"], vN = {
	key: 0,
	class: "size-2 rounded-full bg-surface-gray-7"
}, yN = { class: "block text-base font-medium text-ink-gray-9" }, bN = { class: "block text-sm text-ink-gray-6" }, xN = {
	key: 2,
	class: "text-sm text-ink-gray-6"
}, SN = {
	key: 1,
	class: "text-sm text-ink-gray-6"
}, CN = { class: "-mx-1 flex max-h-[65vh] flex-col gap-5 overflow-y-auto px-1" }, wN = {
	key: 0,
	class: "border-b border-outline-gray-2 pb-1.5"
}, TN = { class: "text-base font-semibold text-ink-gray-9" }, EN = {
	key: 0,
	class: "text-sm text-ink-gray-5"
}, DN = {
	key: 0,
	class: "text-sm text-ink-red-4"
}, ON = {
	key: 0,
	class: "rounded-lg border border-outline-amber-1 bg-surface-amber-1 px-4 py-3 text-base text-ink-gray-8"
}, kN = {
	key: 0,
	class: "text-sm text-ink-gray-6"
}, AN = {
	key: 1,
	class: "flex items-center justify-end gap-2 text-sm text-ink-gray-6"
}, jN = "Broadcast", MN = "msuite_campaigns.broadcast.api.v1.broadcast.launch_broadcast", NN = "Field", PN = "Fixed text", FN = "__fixed_text__", IN = "Same for all channels", LN = "Per channel", RN = "msuite_campaigns.broadcast.api.v1.broadcast.get_broadcast_recipients", zN = "msuite_campaigns.broadcast.api.v1.broadcast.get_available_channels", BN = 100, VN = "{{", HN = "}}", UN = {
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
		], d = [
			{
				channel: "WhatsApp",
				hint: "Approved WhatsApp template message",
				icon: kM,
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
				icon: Mk,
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
						placeholder: "Uses the template sender name, else the account default"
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
				icon: AM,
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
		], f = {
			Draft: "gray",
			Scheduled: "blue",
			Queued: "blue",
			"In Progress": "orange",
			Paused: "orange",
			Completed: "green",
			"Partially Failed": "orange",
			Failed: "red",
			Cancelled: "gray"
		}, p = /* @__PURE__ */ V({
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
						case "link": return $(EM, {
							...n,
							doctype: t.doctype,
							query: t.query,
							filters: t.filters,
							modelValue: i || "",
							placeholder: __("Select {0}", [__(t.doctype)]),
							"onUpdate:modelValue": r
						});
						case "select": return $(Tw, {
							...n,
							type: "select",
							options: t.options,
							modelValue: i || "",
							"onUpdate:modelValue": r
						});
						case "check": return $("div", { class: "flex h-full items-end pb-1.5" }, [$(zb, {
							label: n.label,
							disabled: e.disabled,
							modelValue: !!i,
							"onUpdate:modelValue": (e) => r(+!!e)
						})]);
						case "datetime": return $("div", { class: "flex flex-col gap-1.5" }, [
							$("label", { class: "text-xs text-ink-gray-5" }, [n.label, t.required && $("span", { class: "text-ink-red-3" }, " *")]),
							$(ww, {
								modelValue: i || "",
								disabled: e.disabled,
								placeholder: __("Pick date and time"),
								min: Ce.value,
								error: !e.disabled && Te(i) ? __("Pick a time in the future") : void 0,
								"onUpdate:modelValue": r
							}),
							n.description && $("p", { class: "text-xs text-ink-gray-5" }, n.description)
						]);
						case "textarea": return $(Tw, {
							...n,
							type: "textarea",
							rows: t.rows || 3,
							modelValue: i || "",
							"onUpdate:modelValue": r
						});
						case "number": return $(Tw, {
							...n,
							type: "number",
							modelValue: i ?? "",
							"onUpdate:modelValue": (e) => r(e === "" || e === null ? null : Number(e))
						});
						default: return $(Tw, {
							...n,
							modelValue: i || "",
							"onUpdate:modelValue": r
						});
					}
				}
				return () => $("div", { class: "grid grid-cols-1 gap-4 sm:grid-cols-2" }, e.fields.filter((t) => !t.showIf || t.showIf(e.row)).map((e) => e.wide ? $("div", { class: "sm:col-span-2" }, [t(e)]) : t(e)));
			}
		}), m = ty(), { $dialog: h } = LO(), g = Q(() => t.docname === "new");
		function _() {
			dk({
				name: t.docname,
				label: E.title || t.docname,
				method: "msuite_campaigns.broadcast.api.v1.broadcast.delete_broadcasts",
				note: "The broadcast and its recipient report are deleted. This cannot be undone.",
				unlinkNote: "Messages sent by this broadcast still point at it. The messages are kept, but they will no longer show which broadcast sent them. This cannot be undone.",
				onDeleted: () => m.push({ name: "Broadcasts" })
			});
		}
		let v = /* @__PURE__ */ L(!0), y = /* @__PURE__ */ L(""), b = /* @__PURE__ */ L(!1), x = /* @__PURE__ */ L(null), S = /* @__PURE__ */ L([]), C = /* @__PURE__ */ L(""), w = null, T = /* @__PURE__ */ L(null), E = /* @__PURE__ */ Gt({
			title: "",
			campaign: "",
			description: "",
			status: "Draft",
			recipient_source: "Recipient List",
			recipient_list: "",
			reference_doctype: "",
			schedule_mode: IN,
			scheduled_time: "",
			launched_at: "",
			total_recipients: 0,
			launch_error: "",
			template_variable_map: [],
			products: [],
			legacy_doctype: "",
			legacy_name: ""
		}), D = /* @__PURE__ */ Gt(Object.fromEntries(d.map((e) => [e.channel, {
			enabled: !1,
			channel: e.channel,
			status: "Draft"
		}]))), O = /* @__PURE__ */ L(null), k = Q(() => d.filter((e) => D[e.channel].enabled || O.value?.includes(e.channel.toLowerCase()))), A = Q(() => k.value.length === 1);
		B(() => [A.value, v.value], () => {
			if (!A.value || v.value) return;
			let e = D[k.value[0].channel];
			!e.enabled && xe.value && (e.enabled = !0);
		});
		let j = /* @__PURE__ */ L([]), M = /* @__PURE__ */ Gt({
			name: "",
			address: ""
		}), ee = Q(() => {
			let e = Ae().map((e) => e.channel);
			return e.length === 1 && e[0] === "Email" ? __("Email address") : e.length && !e.includes("Email") ? __("Phone number") : __("Email or phone number");
		}), te = /* @__PURE__ */ L(""), ne = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		function N(e) {
			let t = Ae().every((e) => e.channel === "Email");
			if (e.includes("@") || t) return ne.test(e) ? "" : __("Enter a valid email address");
			let n = e.replace(/\D/g, "");
			return /^\+?[\d\s().-]+$/.test(e) && n.length >= 7 ? "" : __("Enter a valid phone number or email address");
		}
		function re() {
			let e = M.address.trim();
			if (e && (te.value = N(e), !te.value)) {
				if (j.value.some((t) => t.address.toLowerCase() === e.toLowerCase())) {
					te.value = __("{0} is already added.", [e]);
					return;
				}
				j.value.push({
					recipient_name: M.name.trim(),
					address: e
				}), M.name = "", M.address = "";
			}
		}
		let ie = /* @__PURE__ */ L([]), ae = /* @__PURE__ */ L(0), oe = /* @__PURE__ */ L(!1);
		async function se() {
			let e = !g.value && Ae().some((e) => D[e.channel].status !== "Draft");
			oe.value = e, ie.value = [], ae.value = 0;
			try {
				if (e) {
					let e = await RE(RN, {
						name: t.docname,
						length: BN
					});
					ie.value = (e?.rows || []).map((e) => ({
						name: e.recipient_name,
						address: e.address,
						channel: e.channel,
						status: e.status,
						failure_reason: e.failure_reason,
						opened_at: e.opened_at || e.read_at
					})), ae.value = e?.total || ie.value.length;
					return;
				}
				if (E.recipient_source !== "Recipient List" || !E.recipient_list) return;
				let n = E.recipient_list, r = await RE("frappe.client.get_list", {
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
					limit_page_length: BN
				});
				if (n !== E.recipient_list) return;
				ie.value = (r || []).map((e) => ({
					name: e.full_name,
					phone: e.phone_e164 || e.raw_phone,
					email: e.email_normalized || e.raw_email
				})), ae.value = x.value ?? ie.value.length;
			} catch {
				ie.value = [];
			}
		}
		let ce = Q(() => k.value.filter((e) => !D[e.channel].enabled)), le = Q(() => ce.value.map((e) => ({
			label: __(e.channel),
			onClick: () => D[e.channel].enabled = !0
		}))), ue = /* @__PURE__ */ Gt({});
		function de(e, t) {
			return !!ue[`${e}:${t}`];
		}
		function fe(e, t) {
			ue[`${e}:${t}`] = !de(e, t);
		}
		function pe(e) {
			E.schedule_mode = e ? LN : IN;
		}
		let me = /* @__PURE__ */ Gt({
			open: !1,
			saving: !1,
			error: "",
			values: {}
		});
		async function F() {
			let e = me.values;
			if (!e.campaign_name?.trim()) {
				me.error = __("Give the campaign a name.");
				return;
			}
			me.saving = !0, me.error = "";
			try {
				let t = await RE("frappe.client.insert", { doc: {
					doctype: "Marketing Campaign",
					...Object.fromEntries(Object.entries(e).map(([e, t]) => [e, t === "" ? null : t])),
					campaign_name: e.campaign_name.trim()
				} });
				E.campaign = t.name, me.open = !1, mO.success(__("Campaign {0} created", [t.campaign_name]));
			} catch (e) {
				me.error = e.messages?.[0] || __("Could not create the campaign");
			} finally {
				me.saving = !1;
			}
		}
		let he = Q(() => {
			if (E.recipient_source === "Individual") {
				let e = j.value.length;
				return e ? e === 1 ? __("1 person") : __("{0} people", [e]) : __("No one yet");
			}
			return E.recipient_list ? x.value === null ? E.recipient_list : x.value === 1 ? __("1 contact") : __("{0} contacts", [x.value]) : __("No one yet");
		}), ge = /* @__PURE__ */ L(!1);
		MM(() => ge.value && xe.value);
		let _e = !1;
		B([
			E,
			D,
			j,
			b
		], () => {
			_e && (ge.value = !0);
		}, { deep: !0 });
		function ve() {
			_e = !1, ge.value = !1, Jn(() => _e = !0);
		}
		async function ye() {
			try {
				let e = await RE(zN);
				O.value = e?.channels || [];
			} catch {
				O.value = [];
			}
		}
		ye();
		let be = Q(() => !g.value && !v.value && T.value && !xe.value), xe = Q(() => g.value || i.includes(E.status)), Se = Q(() => E.schedule_mode === LN ? [{
			fieldname: "scheduled_time",
			label: "Send at (empty: right away)",
			type: "datetime"
		}] : []), Ce = /* @__PURE__ */ L(Ok()), we = setInterval(() => Ce.value = Ok(), 6e4);
		Ui(() => clearInterval(we));
		function Te(e) {
			return e ? String(e).replace("T", " ").slice(0, 19).padEnd(19, ":00") <= Ok() : !1;
		}
		let Ee = Q(() => E.schedule_mode === LN ? Ae().some((e) => D[e.channel].scheduled_time) : b.value), De = Q(() => __("Launch Broadcast")), Oe = Q(() => [{
			label: __("Broadcasts"),
			route: { name: "Broadcasts" }
		}, { label: g.value ? __("New Broadcast") : E.title || t.docname }]);
		function ke(e) {
			return f[e] || "gray";
		}
		function Ae() {
			return d.filter((e) => D[e.channel].enabled);
		}
		function je(e) {
			let t = D[e].status;
			return xe.value && (!t || i.includes(t));
		}
		function Me(e) {
			return !!D[e].name && !je(e);
		}
		function Ne(e) {
			b.value = e, e || (E.scheduled_time = "");
		}
		let Pe = /* @__PURE__ */ L([]), Fe = /* @__PURE__ */ L([]), Ie = null;
		B(() => [D.Email.email_template, D.Email.subject_override], ([e, t]) => {
			if (clearTimeout(Ie), !e) {
				Pe.value = [];
				return;
			}
			Ie = setTimeout(async () => {
				try {
					let n = await RE("msuite_campaigns.broadcast.api.v1.broadcast.email_template_variables", {
						template: e,
						subject_override: t || ""
					});
					e === D.Email.email_template && (Pe.value = n?.variables || [], Fe.value = n?.required || []);
				} catch {
					Pe.value = [];
				}
			}, 400);
		}, { immediate: !0 });
		function Le(e) {
			return S.value.some((t) => t.value === e) ? e : "";
		}
		function Re() {
			if (!xe.value || !D.Email?.enabled) return;
			let e = new Set(Pe.value), t = E.template_variable_map.filter((t) => !(t._auto && !He(t) && !e.has(t.variable)));
			t.length !== E.template_variable_map.length && (E.template_variable_map = t);
			let n = new Set(E.template_variable_map.map((e) => (e.variable || "").trim()));
			for (let e of Pe.value) n.has(e) || E.template_variable_map.push({
				variable: e,
				fill_type: NN,
				field: "",
				value: "",
				_auto: !0
			});
			for (let e of E.template_variable_map) if (e.fill_type !== PN && !e.field) {
				let t = Le((e.variable || "").trim());
				t && (e.field = t);
			}
		}
		B(() => [
			Pe.value,
			E.reference_doctype,
			S.value,
			xe.value,
			D.Email?.enabled,
			E.template_variable_map
		], Re, { deep: !1 });
		function ze(e) {
			E.reference_doctype = e || "", E.template_variable_map = E.template_variable_map.filter((e) => e.fill_type === PN);
		}
		let Be = Q(() => [
			{
				label: "",
				value: ""
			},
			{
				label: __("Fixed text"),
				value: FN
			},
			...S.value.filter((e) => e.value)
		]);
		function Ve(e, t) {
			t === FN ? (e.fill_type = PN, e.field = "") : (e.fill_type = NN, e.field = t, e.value = "");
		}
		function He(e) {
			return e.fill_type === PN ? !!(e.value || "").trim() : !!e.field;
		}
		function Ue() {
			let e = C.value.trim();
			e && (E.products.some((t) => t.item_code === e) || E.products.push({ item_code: e }), C.value = "");
		}
		function We(e) {
			return {
				enabled: !1,
				channel: e,
				status: "Draft"
			};
		}
		function Ge(e) {
			w = e, T.value = e;
			for (let t of Object.keys(E)) e[t] !== void 0 && e[t] !== null && (E[t] = e[t]);
			if (E.template_variable_map = (e.template_variable_map || []).map(({ variable: e, fill_type: t, field: n, value: r }) => ({
				variable: e,
				fill_type: t || NN,
				field: n || "",
				value: r || ""
			})), E.products = (e.products || []).map(({ item_code: e }) => ({ item_code: e })), e.individual_recipients) try {
				j.value = JSON.parse(e.individual_recipients) || [];
			} catch {
				j.value = [];
			}
			for (let t of d) {
				let n = (e.channels || []).find((e) => e.channel === t.channel);
				D[t.channel] = n ? {
					...n,
					enabled: !0
				} : We(t.channel);
			}
			b.value = !!E.scheduled_time, ve();
		}
		async function Ke({ silent: e = !1 } = {}) {
			if (g.value) {
				v.value = !1;
				return;
			}
			e || (v.value = !0);
			try {
				Ge(await RE("frappe.client.get", {
					doctype: jN,
					name: t.docname
				}));
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not load the broadcast"));
			} finally {
				v.value = !1;
			}
		}
		Ke().then(() => g.value && ve()), B(() => [E.recipient_source, E.recipient_list], async ([e, t]) => {
			if (x.value = null, e !== "Recipient List" || !t) return;
			let n = await RE("frappe.client.get_value", {
				doctype: "Recipient List",
				filters: { name: t },
				fieldname: "total_contacts"
			});
			x.value = n?.total_contacts ?? null, !oe.value && t === E.recipient_list && (ae.value = x.value ?? ae.value);
		}, { immediate: !0 }), B(() => [
			v.value,
			E.recipient_source,
			E.recipient_list,
			E.status
		], () => {
			v.value || se();
		}, { immediate: !0 }), B(() => E.reference_doctype, async (e) => {
			if (S.value = [], !e) return;
			let t = await RE("crm.api.doc.get_fields", { doctype: e });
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
		let qe = {
			subject_override: "subject",
			from_name: "from_name"
		}, Je = {
			subject_override: "",
			from_name: ""
		};
		B(() => [
			v.value,
			D.Email.email_template,
			D.Email.email_account
		], async ([e, t, n], r) => {
			if (e) return;
			let [i, a] = await Promise.all([t ? RE("frappe.client.get_value", {
				doctype: "Email Template",
				filters: { name: t },
				fieldname: Object.values(qe)
			}).then((e) => e || {}) : {}, n ? Ye(n) : ""]);
			if (t !== D.Email.email_template || n !== D.Email.email_account) return;
			let o = {
				subject: i.subject || "",
				from_name: i.from_name || a || ""
			}, s = !r || r[0];
			for (let [e, t] of Object.entries(qe)) {
				let n = o[t], r = D.Email[e] || "", i = s ? !r && n : !r || r === Je[e];
				xe.value && i && (D.Email[e] = n), Je[e] = n;
			}
		}, { immediate: !0 });
		async function Ye(e) {
			try {
				let t = await RE("frappe.client.get_value", {
					doctype: "Email Account",
					filters: { name: e },
					fieldname: ["display_name", "email_account_name"]
				});
				return t?.display_name || t?.email_account_name || "";
			} catch {
				return "";
			}
		}
		let Xe = /* @__PURE__ */ L(!1);
		function Ze(e) {
			if (e._auto && !He(e)) return "";
			let t = (e.variable || "").trim(), n = e.fill_type === PN;
			return t && n && !(e.value || "").trim() ? "value" : t && !n && !e.field ? "field" : !t && (n || e.field) ? "variable" : "";
		}
		function Qe() {
			for (let e of E.template_variable_map) {
				let t = Ze(e);
				if (t === "field") return __("Pick a field for {0}.", [e.variable.trim()]);
				if (t === "value") return __("Enter the text for {0}.", [e.variable.trim()]);
				if (t === "variable") return __("Name the variable in each Template variables row.");
			}
			return "";
		}
		let $e = /* @__PURE__ */ Gt({
			open: !1,
			loading: !1,
			error: "",
			email: null,
			sample: 0,
			total: 0,
			skipped: {}
		});
		function et() {
			$e.open = !0, rt(0);
		}
		let tt = Q(() => {
			let e = Object.entries($e.skipped || {});
			if (!e.length) return "";
			let t = e.reduce((e, [, t]) => e + t, 0), n = e.map(([e, t]) => `${__(e)}: ${t}`).join(", ");
			return __("{0} not shown, as the email does not go to them ({1}).", [t, n]);
		});
		function nt(e) {
			let t = e.map((e) => `${VN} ${e} ${HN}`).join(", ");
			return __("Not filled for this recipient, so it shows as written: {0}. Fill it under Template variables, or add a column with this name to the recipient list.", [t]);
		}
		async function rt(e) {
			$e.loading = !0, $e.error = "";
			try {
				let t = await RE("msuite_campaigns.broadcast.api.v1.broadcast.preview_email", {
					doc: JSON.stringify(at()),
					individual_rows: JSON.stringify(E.recipient_source === "Individual" ? j.value : []),
					sample: e
				});
				$e.email = t, $e.sample = t.sample, $e.total = t.total, $e.skipped = t.skipped || {};
			} catch (e) {
				$e.error = e.messages?.[0] || __("Could not build the preview");
			} finally {
				$e.loading = !1;
			}
		}
		function it() {
			if (!E.title?.trim()) return __("Give the broadcast a title.");
			if (E.recipient_source === "Recipient List" && !E.recipient_list) return __("Pick a recipient list.");
			let e = Ae();
			if (!e.length) return __("Turn on at least one channel.");
			for (let t of e) for (let e of t.fields.filter((e) => e.required)) if (!D[t.channel][e.fieldname]) return __("{0}: fill in {1}.", [__(t.channel), __(e.label)]);
			let t = Qe();
			if (t) return Xe.value = !0, t;
			if (E.schedule_mode === IN && b.value && !E.scheduled_time) return __("Pick when to send it, or choose Send now.");
			if (E.schedule_mode === IN && b.value && Te(E.scheduled_time)) return __("Pick a time in the future");
			if (E.schedule_mode === LN) {
				let t = e.find((e) => je(e.channel) && Te(D[e.channel].scheduled_time));
				if (t) return __("{0}: pick a time in the future.", [__(t.channel)]);
			}
			return "";
		}
		function at() {
			let e = E.schedule_mode === IN, t = Ae().map((t, n) => {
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
				doctype: jN,
				title: E.title,
				campaign: E.campaign || null,
				description: E.description,
				recipient_source: E.recipient_source,
				recipient_list: E.recipient_source === "Recipient List" ? E.recipient_list : null,
				individual_recipients: E.recipient_source === "Individual" ? JSON.stringify(j.value) : null,
				reference_doctype: E.reference_doctype || null,
				schedule_mode: E.schedule_mode,
				scheduled_time: e ? b.value ? E.scheduled_time : null : E.scheduled_time,
				template_variable_map: E.template_variable_map.filter((e) => e.variable?.trim() && He(e)).map(({ _auto: e, ...t }) => ({
					...t,
					doctype: "Broadcast Template Variable"
				})),
				products: E.products.map((e) => ({
					...e,
					doctype: "Broadcast Product"
				})),
				channels: t,
				...g.value && { status: "Draft" }
			};
		}
		function ot() {
			if (!E.title?.trim()) return __("Give the broadcast a title.");
			let e = Qe();
			return e && (Xe.value = !0), e;
		}
		async function st(e = it) {
			let t = e();
			if (t) return mO.error(t), "";
			let n = await RE(g.value ? "frappe.client.insert" : "frappe.client.save", { doc: at() });
			return Ge(n), n.name;
		}
		function ct(e) {
			g.value && m.replace({
				name: "Broadcast",
				params: { docname: e }
			});
		}
		async function lt() {
			y.value = "save";
			try {
				let e = await st(ot);
				if (!e) return;
				mO.success(__("Draft saved")), ct(e);
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not save the broadcast"));
			} finally {
				y.value = "";
			}
		}
		async function ut(e = !1) {
			y.value = "launch";
			try {
				let t = await st();
				if (!t) return;
				try {
					await RE(MN, {
						name: t,
						individual_rows: E.recipient_source === "Individual" ? JSON.stringify(j.value) : "[]",
						allow_blank_variables: +!!e
					});
				} catch (e) {
					if (e.exc_type === "BlankTemplateVariables") {
						ct(t), ft(e.messages?.[0] || "");
						return;
					}
					mO.error(e.messages?.[0] || __("Saved, but could not launch the broadcast")), ct(t);
					return;
				}
				let n = await RE("frappe.client.get", {
					doctype: jN,
					name: t
				});
				Ge(n), n.launch_error ? mO.error(n.launch_error) : (n.channels || []).some((e) => e.status === "Draft") ? mO.warning(__("No reachable recipients were found for one or more channels, so they stay in Draft.")) : mO.success(__("Broadcast launched to {0} recipients", [n.total_recipients || 0])), ct(t);
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not save the broadcast"));
			} finally {
				y.value = "";
			}
		}
		function dt(e) {
			let t = new DOMParser().parseFromString(e, "text/html"), n = [...t.querySelectorAll("li")].map((e) => e.textContent.trim());
			return t.querySelectorAll("ul").forEach((e) => e.replaceWith(` ${n.join("; ")}. `)), (t.body.textContent || "").replace(/\s+/g, " ").trim();
		}
		function ft(e) {
			h({
				title: __("Some emails have empty values"),
				message: dt(e),
				size: "md",
				actions: [{
					label: __("Go back"),
					onClick: ({ close: e }) => e()
				}, {
					label: __("Launch anyway"),
					variant: "solid",
					onClick: ({ close: e }) => {
						e(), ut(!0);
					}
				}]
			});
		}
		let pt = {
			invalid_email: "Invalid email address",
			invalid_phone: "Invalid phone number",
			duplicate: "Added twice",
			unsubscribed: "Already unsubscribed"
		};
		async function mt() {
			let e = Ae().map((e) => e.channel);
			try {
				return await RE("msuite_campaigns.broadcast.api.v1.broadcast.preview_broadcast", { payload: JSON.stringify({
					recipient_source: E.recipient_source,
					recipient_list: E.recipient_list,
					channels: e,
					individual_rows: E.recipient_source === "Individual" ? j.value : []
				}) });
			} catch {
				return null;
			}
		}
		function ht(e) {
			let t = e?.total || 0;
			return Object.entries(e?.channels || {}).map(([e, n]) => {
				let r = Object.entries(n.reasons || {}).map(([e, t]) => `${__(pt[e] || e)}: ${t}`).join(", "), i = __("{0}: goes to {1} of {2}", [
					__(e),
					n.reachable,
					t
				]);
				return n.dropped ? `${i}; ${__("{0} skipped", [n.dropped])} (${r})` : i;
			}).join(". ") + ".";
		}
		async function gt() {
			let e = it() || (E.recipient_source === "Individual" && !j.value.length ? __("Add at least one person to send to.") : "");
			if (e) {
				mO.error(e);
				return;
			}
			y.value = "launch";
			let [t, n] = await Promise.all([mt(), _t()]);
			y.value = "";
			let r = t ? ht(t) : E.recipient_source === "Recipient List" ? __("It goes to everyone in {0}.", [E.recipient_list]) : __("It goes to the {0} people you added.", [j.value.length]), i = Ee.value ? __("It goes out at the scheduled time.") : __("It goes out right away.");
			h({
				title: n ? __("Launch with empty values?") : __("Launch this broadcast?"),
				message: [
					r,
					i,
					n && dt(n)
				].filter(Boolean).join(" "),
				size: "md",
				actions: [{
					label: n ? __("Go back") : __("Cancel"),
					onClick: ({ close: e }) => e()
				}, {
					label: n ? __("Launch anyway") : __("Launch"),
					variant: "solid",
					onClick: ({ close: e }) => {
						e(), ut(!!n);
					}
				}]
			});
		}
		async function _t() {
			if (!D.Email?.enabled || !D.Email.email_template) return "";
			try {
				return (await RE("msuite_campaigns.broadcast.api.v1.broadcast.launch_warnings", {
					doc: JSON.stringify(at()),
					individual_rows: E.recipient_source === "Individual" ? JSON.stringify(j.value) : "[]"
				}))?.blank_variables || "";
			} catch {
				return "";
			}
		}
		return (e, t) => {
			let i = Zi("Button");
			return be.value ? (W(), K(zA, {
				key: 0,
				broadcast: T.value,
				onReload: t[0] ||= (e) => Ke({ silent: !0 })
			}, null, 8, ["broadcast"])) : (W(), G(U, { key: 1 }, [
				J(gu, null, {
					"left-header": z(() => [q("div", NM, [J(R(XD), { items: Oe.value }, null, 8, ["items"]), g.value || ge.value ? (W(), K(R(mD), {
						key: 0,
						variant: "subtle",
						label: e.__("Not saved")
					}, null, 8, ["label"])) : (W(), K(R(mD), {
						key: 1,
						variant: "subtle",
						theme: ke(E.status),
						label: e.__(E.status)
					}, null, 8, ["theme", "label"]))])]),
					"right-header": z(() => [!g.value && xe.value ? (W(), K(i, {
						key: 0,
						theme: "red",
						label: e.__("Delete"),
						disabled: !!y.value,
						onClick: _
					}, null, 8, ["label", "disabled"])) : X("", !0), xe.value ? (W(), G(U, { key: 1 }, [J(i, {
						label: e.__("Save Draft"),
						loading: y.value === "save",
						disabled: !!y.value,
						onClick: t[1] ||= (e) => lt()
					}, null, 8, [
						"label",
						"loading",
						"disabled"
					]), J(i, {
						variant: "solid",
						label: De.value,
						loading: y.value === "launch",
						disabled: !!y.value,
						onClick: gt
					}, null, 8, [
						"label",
						"loading",
						"disabled"
					])], 64)) : X("", !0)]),
					_: 1
				}),
				q("div", PM, [v.value ? (W(), G("div", FM, [J(R(cy), { class: "size-5" })])) : (W(), G("div", IM, [q("div", LM, [
					E.launch_error ? (W(), G("div", RM, I(E.launch_error), 1)) : X("", !0),
					q("div", zM, [q("label", BM, [fs(I(e.__("Broadcast title")) + " ", 1), t[15] ||= q("span", { class: "text-ink-red-3" }, "*", -1)]), J(R(Wy), {
						modelValue: E.title,
						"onUpdate:modelValue": t[2] ||= (e) => E.title = e,
						size: "xl",
						class: "text-xl",
						placeholder: e.__("e.g. Diwali offer"),
						disabled: !xe.value
					}, null, 8, [
						"modelValue",
						"placeholder",
						"disabled"
					])]),
					J(R(DM), {
						step: 1,
						title: e.__("Recipients")
					}, {
						aside: z(() => [q("span", VM, I(he.value), 1)]),
						default: z(() => [
							q("div", HM, [J(R(Tw), {
								modelValue: E.recipient_source,
								"onUpdate:modelValue": t[3] ||= (e) => E.recipient_source = e,
								type: "select",
								label: e.__("Recipients from"),
								options: r,
								disabled: !xe.value
							}, null, 8, [
								"modelValue",
								"label",
								"disabled"
							]), E.recipient_source === "Recipient List" ? (W(), K(EM, {
								key: 0,
								modelValue: E.recipient_list,
								"onUpdate:modelValue": t[4] ||= (e) => E.recipient_list = e,
								doctype: "Recipient List",
								label: e.__("Recipient List"),
								placeholder: e.__("Select a list"),
								disabled: !xe.value,
								required: ""
							}, null, 8, [
								"modelValue",
								"label",
								"placeholder",
								"disabled"
							])) : X("", !0)]),
							E.recipient_source === "Recipient List" && ie.value.length ? (W(), G("div", UM, [q("div", WM, [q("div", GM, [
								q("span", null, I(e.__("Name")), 1),
								q("span", null, I(e.__("Phone")), 1),
								q("span", null, I(e.__("Email")), 1)
							]), q("div", KM, [(W(!0), G(U, null, ra(ie.value, (e, t) => (W(), G("div", {
								key: t,
								class: "grid grid-cols-[minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,2fr)] items-center gap-3 border-t border-outline-gray-1 px-3 py-2 text-base text-ink-gray-8"
							}, [
								q("span", qM, I(e.name || "—"), 1),
								q("span", JM, I(e.phone || "—"), 1),
								q("span", YM, I(e.email || "—"), 1)
							]))), 128))])]), ae.value > ie.value.length ? (W(), G("p", XM, I(e.__("Showing the first {0} of {1}.", [ie.value.length, ae.value])), 1)) : X("", !0)])) : X("", !0),
							E.recipient_source === "Individual" ? (W(), G("div", ZM, [
								xe.value ? (W(), G("div", QM, [
									J(R(Tw), {
										modelValue: M.name,
										"onUpdate:modelValue": t[5] ||= (e) => M.name = e,
										placeholder: e.__("Name (optional)"),
										onKeydown: Gl(Ul(re, ["prevent"]), ["enter"])
									}, null, 8, [
										"modelValue",
										"placeholder",
										"onKeydown"
									]),
									J(R(Tw), {
										modelValue: M.address,
										"onUpdate:modelValue": [t[6] ||= (e) => M.address = e, t[7] ||= (e) => te.value = ""],
										placeholder: ee.value,
										error: te.value || void 0,
										onKeydown: Gl(Ul(re, ["prevent"]), ["enter"])
									}, null, 8, [
										"modelValue",
										"placeholder",
										"error",
										"onKeydown"
									]),
									J(i, {
										label: e.__("Add"),
										onClick: re
									}, null, 8, ["label"])
								])) : X("", !0),
								j.value.length ? (W(), G("div", $M, [(W(!0), G(U, null, ra(j.value, (t, n) => (W(), G("div", {
									key: t.address,
									class: "flex items-center gap-3 px-3 py-2 text-base"
								}, [q("span", eN, [fs(I(t.recipient_name || t.address) + " ", 1), t.recipient_name ? (W(), G("span", tN, " · " + I(t.address), 1)) : X("", !0)]), xe.value ? (W(), K(i, {
									key: 0,
									variant: "ghost",
									"aria-label": e.__("Remove {0}", [t.address]),
									title: e.__("Remove"),
									onClick: (e) => j.value.splice(n, 1)
								}, {
									default: z(() => [J(R(Su), { class: "size-4" })]),
									_: 1
								}, 8, [
									"aria-label",
									"title",
									"onClick"
								])) : X("", !0)]))), 128))])) : X("", !0),
								q("p", nN, I(e.__("They are saved with the draft and sent with the launch.")), 1)
							])) : X("", !0)
						]),
						_: 1
					}, 8, ["title"]),
					J(R(DM), {
						step: 2,
						title: e.__("Channels")
					}, {
						aside: z(() => [xe.value && ce.value.length ? (W(), K(R(VD), {
							key: 0,
							options: le.value
						}, {
							default: z(() => [J(i, { label: e.__("Add channel") }, {
								prefix: z(() => [J(R(bu), { class: "size-4" })]),
								_: 1
							}, 8, ["label"])]),
							_: 1
						}, 8, ["options"])) : X("", !0)]),
						default: z(() => [O.value && !k.value.length ? (W(), G("p", rN, I(e.__("No broadcast channel is included in your plan.")), 1)) : Ae().length ? X("", !0) : (W(), G("p", iN, I(e.__("Add a channel to choose what people get.")), 1)), (W(!0), G(U, null, ra(Ae(), (r, a) => (W(), G("div", {
							key: r.channel,
							class: "rounded-lg border border-outline-gray-2"
						}, [q("div", aN, [
							q("span", oN, [(W(), K($i(r.icon), { class: "size-4 text-ink-gray-8" }))]),
							q("span", sN, I(e.__(r.channel)), 1),
							r.channel === "Email" ? (W(), K(i, {
								key: 0,
								label: e.__("Preview"),
								disabled: !D.Email.email_template,
								tooltip: D.Email.email_template ? "" : e.__("Pick a template first"),
								onClick: et
							}, {
								prefix: z(() => [J(R(VA), { class: "size-4" })]),
								_: 1
							}, 8, [
								"label",
								"disabled",
								"tooltip"
							])) : X("", !0),
							!A.value && !Me(r.channel) && xe.value ? (W(), K(i, {
								key: 1,
								variant: "ghost",
								"aria-label": e.__("Remove {0}", [e.__(r.channel)]),
								onClick: (e) => D[r.channel].enabled = !1
							}, {
								default: z(() => [J(R(jM), { class: "size-4" })]),
								_: 1
							}, 8, ["aria-label", "onClick"])) : X("", !0)
						]), q("div", cN, [
							J(R(p), {
								fields: r.fields,
								row: D[r.channel],
								disabled: !je(r.channel)
							}, null, 8, [
								"fields",
								"row",
								"disabled"
							]),
							J(R(p), {
								fields: Se.value,
								row: D[r.channel],
								disabled: !je(r.channel)
							}, null, 8, [
								"fields",
								"row",
								"disabled"
							]),
							a === 0 ? (W(), G("div", lN, [
								J(EM, {
									modelValue: E.reference_doctype,
									doctype: "DocType",
									filters: { name: ["in", n] },
									label: e.__("Fill template variables from records · optional"),
									placeholder: e.__("e.g. CRM Lead"),
									disabled: !xe.value,
									"onUpdate:modelValue": ze
								}, null, 8, [
									"modelValue",
									"filters",
									"label",
									"placeholder",
									"disabled"
								]),
								(W(!0), G(U, null, ra(E.template_variable_map, (t, n) => (W(), G("div", {
									key: n,
									class: "flex items-start gap-2"
								}, [
									J(R(Tw), {
										modelValue: t.variable,
										"onUpdate:modelValue": (e) => t.variable = e,
										class: "flex-1",
										label: n === 0 ? e.__("Variable") : "",
										placeholder: e.__("e.g. 1"),
										disabled: !xe.value,
										error: Xe.value && Ze(t) === "variable" ? e.__("Name the variable") : void 0
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"label",
										"placeholder",
										"disabled",
										"error"
									]),
									J(R(Tw), {
										modelValue: t.fill_type === PN ? FN : t.field,
										class: "flex-1",
										type: "select",
										label: n === 0 ? e.__("Fill with") : "",
										options: Be.value,
										disabled: !xe.value,
										error: Xe.value && Ze(t) === "field" ? e.__("Pick a field or Fixed text") : void 0,
										"onUpdate:modelValue": (e) => Ve(t, e)
									}, null, 8, [
										"modelValue",
										"label",
										"options",
										"disabled",
										"error",
										"onUpdate:modelValue"
									]),
									t.fill_type === PN ? (W(), K(R(Tw), {
										key: 0,
										modelValue: t.value,
										"onUpdate:modelValue": (e) => t.value = e,
										class: "flex-1",
										label: n === 0 ? e.__("Text") : "",
										placeholder: e.__("Same for everyone"),
										disabled: !xe.value,
										error: Xe.value && Ze(t) === "value" ? e.__("Enter the text") : void 0
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"label",
										"placeholder",
										"disabled",
										"error"
									])) : X("", !0),
									xe.value ? (W(), K(i, {
										key: 1,
										variant: "ghost",
										class: P(n === 0 && "mt-[22px]"),
										"aria-label": e.__("Remove"),
										onClick: (e) => E.template_variable_map.splice(n, 1)
									}, {
										default: z(() => [J(R(Su), { class: "size-4" })]),
										_: 1
									}, 8, [
										"class",
										"aria-label",
										"onClick"
									])) : X("", !0)
								]))), 128)),
								xe.value ? (W(), K(i, {
									key: 0,
									class: "self-start",
									label: e.__("Add variable"),
									onClick: t[8] ||= (e) => E.template_variable_map.push({
										variable: "",
										fill_type: NN,
										field: "",
										value: ""
									})
								}, {
									prefix: z(() => [J(R(bu), { class: "size-4" })]),
									_: 1
								}, 8, ["label"])) : X("", !0)
							])) : X("", !0),
							r.more ? (W(), G("div", uN, [J(i, {
								label: e.__("More options"),
								onClick: (e) => fe(r.channel, "more")
							}, {
								prefix: z(() => [J(R(OM), { class: P(["size-4 transition-transform", de(r.channel, "more") && "rotate-90"]) }, null, 8, ["class"])]),
								_: 2
							}, 1032, ["label", "onClick"])])) : X("", !0),
							r.more && de(r.channel, "more") ? (W(), G("div", dN, [J(R(p), {
								fields: r.more,
								row: D[r.channel],
								disabled: !je(r.channel)
							}, null, 8, [
								"fields",
								"row",
								"disabled"
							]), r.channel === "WhatsApp" ? (W(), G("div", fN, [
								q("span", pN, I(e.__("Products · optional")), 1),
								q("div", mN, [(W(!0), G(U, null, ra(E.products, (t, n) => (W(), G("span", {
									key: n,
									class: "flex items-center gap-1 rounded-full bg-surface-gray-3 py-1 pl-3 pr-1 text-sm text-ink-gray-8"
								}, [fs(I(t.item_code) + " ", 1), xe.value ? (W(), K(i, {
									key: 0,
									variant: "ghost",
									size: "sm",
									"aria-label": e.__("Remove"),
									onClick: (e) => E.products.splice(n, 1)
								}, {
									default: z(() => [J(R(Su), { class: "size-3" })]),
									_: 1
								}, 8, ["aria-label", "onClick"])) : X("", !0)]))), 128))]),
								xe.value ? (W(), G("div", hN, [J(R(Tw), {
									modelValue: C.value,
									"onUpdate:modelValue": t[9] ||= (e) => C.value = e,
									class: "flex-1",
									placeholder: e.__("Product Retailer ID"),
									onKeydown: Gl(Ul(Ue, ["prevent"]), ["enter"])
								}, null, 8, [
									"modelValue",
									"placeholder",
									"onKeydown"
								]), J(i, {
									label: e.__("Add"),
									onClick: Ue
								}, null, 8, ["label"])])) : X("", !0)
							])) : X("", !0)])) : X("", !0)
						])]))), 128))]),
						_: 1
					}, 8, ["title"]),
					J(R(DM), {
						step: 3,
						title: e.__("Schedule")
					}, {
						default: z(() => [
							E.schedule_mode === IN ? (W(), G("div", gN, [(W(), G(U, null, ra(l, (t) => q("button", {
								key: t.later,
								type: "button",
								class: P(["flex items-start gap-3 rounded-lg border px-4 py-3 text-left", b.value === t.later ? "border-outline-gray-5 bg-surface-gray-1" : "border-outline-gray-2 hover:bg-surface-gray-1"]),
								disabled: !xe.value,
								onClick: (e) => Ne(t.later)
							}, [q("span", { class: P(["mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border", b.value === t.later ? "border-outline-gray-5" : "border-outline-gray-4"]) }, [b.value === t.later ? (W(), G("span", vN)) : X("", !0)], 2), q("span", null, [q("span", yN, I(e.__(t.label)), 1), q("span", bN, I(e.__(t.hint)), 1)])], 10, _N)), 64))])) : X("", !0),
							E.schedule_mode === IN && b.value ? (W(), K(R(ww), {
								key: 1,
								modelValue: E.scheduled_time,
								"onUpdate:modelValue": t[10] ||= (e) => E.scheduled_time = e,
								placeholder: e.__("Pick date and time"),
								disabled: !xe.value,
								min: Ce.value,
								error: xe.value && Te(E.scheduled_time) ? e.__("Pick a time in the future") : void 0
							}, null, 8, [
								"modelValue",
								"placeholder",
								"disabled",
								"min",
								"error"
							])) : X("", !0),
							E.schedule_mode === LN ? (W(), G("p", xN, I(e.__("Each channel above has its own send time. Leave one empty to send it right away.")), 1)) : X("", !0),
							J(R(zb), {
								modelValue: E.schedule_mode === LN,
								label: e.__("Set a different time for each channel"),
								disabled: !xe.value,
								"onUpdate:modelValue": pe
							}, null, 8, [
								"modelValue",
								"label",
								"disabled"
							])
						]),
						_: 1
					}, 8, ["title"]),
					E.legacy_doctype || E.legacy_name ? (W(), G("div", SN, I(e.__("Migrated from {0} {1}", [E.legacy_doctype, E.legacy_name])), 1)) : X("", !0)
				])]))]),
				J(R(cO), {
					open: me.open,
					"onUpdate:open": t[11] ||= (e) => me.open = e,
					title: e.__("New campaign"),
					size: "2xl"
				}, {
					default: z(() => [q("div", CN, [(W(), G(U, null, ra(c, (t) => q("div", {
						key: t.title,
						class: "flex flex-col gap-3"
					}, [t.title ? (W(), G("div", wN, [q("div", TN, I(e.__(t.title)), 1), t.hint ? (W(), G("div", EN, I(e.__(t.hint)), 1)) : X("", !0)])) : X("", !0), J(R(p), {
						fields: t.fields,
						row: me.values
					}, null, 8, ["fields", "row"])])), 64)), me.error ? (W(), G("p", DN, I(me.error), 1)) : X("", !0)])]),
					actions: z(() => [J(i, {
						class: "w-full",
						variant: "solid",
						label: e.__("Create"),
						loading: me.saving,
						onClick: F
					}, null, 8, ["label", "loading"])]),
					_: 1
				}, 8, ["open", "title"]),
				J(Ek, {
					open: $e.open,
					"onUpdate:open": t[14] ||= (e) => $e.open = e,
					title: e.__("Email preview"),
					email: $e.email,
					loading: $e.loading,
					error: $e.error,
					note: $e.email && !$e.total ? E.recipient_source === "Individual" ? e.__("Add people under Recipients to preview the email as one of them would get it.") : e.__("Pick a recipient list under Recipients to preview the email as one of them would get it.") : ""
				}, {
					before: z(() => [$e.email?.unfilled?.length ? (W(), G("div", ON, I(nt($e.email.unfilled)), 1)) : X("", !0)]),
					"header-extra": z(() => [tt.value ? (W(), G("p", kN, I(tt.value), 1)) : X("", !0), $e.total > 1 ? (W(), G("div", AN, [
						q("span", null, I(e.__("Recipient {0} of {1}", [$e.sample + 1, $e.total])), 1),
						J(i, {
							variant: "ghost",
							"aria-label": e.__("Previous recipient"),
							onClick: t[12] ||= (e) => rt($e.sample - 1 + $e.total)
						}, {
							default: z(() => [J(R(BA), { class: "size-4" })]),
							_: 1
						}, 8, ["aria-label"]),
						J(i, {
							variant: "ghost",
							"aria-label": e.__("Next recipient"),
							onClick: t[13] ||= (e) => rt($e.sample + 1)
						}, {
							default: z(() => [J(R(OM), { class: "size-4" })]),
							_: 1
						}, 8, ["aria-label"])
					])) : X("", !0)]),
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
}, WN = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, GN = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, KN = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, qN = {
	inheritAttrs: !1,
	render() {
		return $("svg", {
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
}, JN = { class: "flex items-center gap-2" }, YN = { class: "flex-1 overflow-y-auto" }, XN = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, ZN = {
	key: 1,
	class: "flex flex-col gap-4 px-6 py-5"
}, QN = { class: "flex flex-col gap-4" }, $N = { class: "flex flex-col gap-1.5" }, eP = { class: "text-sm text-ink-gray-6" }, tP = { class: "flex gap-1 rounded-lg bg-surface-gray-2 p-1" }, nP = ["onClick"], rP = { class: "grid grid-cols-1 gap-4 md:grid-cols-2" }, iP = {
	key: 0,
	class: "flex flex-col gap-2"
}, aP = { class: "text-base font-medium text-ink-gray-8" }, oP = { class: "grid grid-cols-1 gap-4 md:grid-cols-3" }, sP = {
	key: 0,
	class: "rounded-lg bg-surface-amber-1 px-3 py-2 text-sm text-ink-amber-3"
}, cP = { class: "flex flex-col gap-2 border-t border-outline-gray-2 pt-4" }, lP = { class: "text-base font-medium text-ink-gray-8" }, uP = { key: 0 }, dP = { class: "flex items-center gap-3" }, fP = {
	key: 0,
	class: "text-base text-ink-gray-6"
}, pP = { class: "flex flex-col gap-2" }, mP = { class: "text-base font-medium text-ink-gray-8" }, hP = { class: "font-normal text-ink-gray-5" }, gP = {
	key: 0,
	class: "flex flex-wrap gap-2"
}, _P = { class: "flex items-center justify-between gap-3 rounded-lg border border-outline-gray-2 bg-surface-gray-1 px-4 py-3" }, vP = { class: "text-base text-ink-gray-7" }, yP = { class: "font-semibold text-ink-gray-9" }, bP = ["onClick"], xP = { key: 0 }, SP = { key: 1 }, CP = { key: 2 }, wP = { class: "text-sm text-ink-gray-5" }, TP = { class: "text-base font-medium text-ink-gray-8" }, EP = { class: "grid grid-cols-1 gap-4 md:grid-cols-3" }, DP = { class: "flex items-center justify-between gap-3 rounded-lg border border-outline-gray-2 bg-surface-gray-1 px-4 py-3" }, OP = { class: "text-base text-ink-gray-7" }, kP = { class: "font-semibold text-ink-gray-9" }, AP = {
	key: 2,
	class: "grid grid-cols-1 items-end gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
}, jP = { class: "ml-1 text-base font-normal text-ink-gray-5" }, MP = { class: "grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" }, NP = { class: "ml-1 font-normal text-ink-gray-5" }, PP = {
	key: 0,
	class: "flex flex-col items-center gap-3 px-5 py-10"
}, FP = { class: "flex size-11 items-center justify-center rounded-full bg-surface-gray-3" }, IP = { class: "text-base font-medium text-ink-gray-9" }, LP = { class: "grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,2fr)_auto] gap-3 border-b border-outline-gray-2 px-5 py-2 text-sm text-ink-gray-6" }, RP = { class: "truncate" }, zP = { class: "flex min-w-0 items-center gap-2" }, BP = { class: "truncate" }, VP = ["title"], HP = ["title"], UP = { class: "flex min-w-0 items-center gap-2" }, WP = { class: "truncate" }, GP = ["title"], KP = {
	key: 0,
	class: "px-5 py-4 text-base text-ink-gray-5"
}, qP = "Recipient List", JP = "msuite_campaigns.audience.api.v1.recipient_list", YP = "DocType Import", XP = "CSV Upload", ZP = "Manual", QP = 50, $P = {
	__name: "RecipientListForm",
	props: { docname: {
		type: String,
		required: !0
	} },
	setup(e) {
		let t = e, n = [
			{
				source: YP,
				label: "From records",
				icon: WN
			},
			{
				source: XP,
				label: "Upload a file",
				icon: GN
			},
			{
				source: ZP,
				label: "Add by hand",
				icon: KN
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
				theme: "green",
				hint: "The mailbox exists and accepts email."
			},
			catch_all: {
				label: "Catch-all",
				theme: "orange",
				hint: "The domain accepts every address, so this mailbox cannot be confirmed."
			},
			unknown: {
				label: "Unknown",
				theme: "gray",
				hint: "The mail server did not confirm this mailbox."
			},
			disposable: {
				label: "Disposable",
				theme: "red",
				hint: "A throwaway address. It is not sent to."
			},
			invalid: {
				label: "Invalid",
				theme: "red",
				hint: "This address cannot receive email. It is not sent to."
			},
			error: {
				label: "Not checked",
				theme: "gray",
				hint: "The email check service did not answer. Validate again later."
			},
			Pending: {
				label: "Pending",
				theme: "gray",
				hint: "Not checked yet. Click Validate contacts."
			}
		};
		function o(e) {
			let t = a[e.email_status] || {
				label: e.email_status,
				theme: "gray"
			};
			return {
				label: __(t.label),
				theme: t.theme,
				hint: t.hint ? __(t.hint) : ""
			};
		}
		function s(e) {
			if (!e.phone_status || e.phone_status === "Valid") return "";
			let t = `${__("Phone: {0}", [""]).trim()}`, n = (e.validation_error || "").split("; "), r = n.find((e) => e.startsWith(t));
			return r ? r.slice(t.length).trim() : n.length === 1 ? n[0] : "";
		}
		let c = ty(), l = Q(() => t.docname === "new");
		function u() {
			dk({
				name: t.docname,
				label: k.list_name || t.docname,
				method: "msuite_campaigns.audience.api.v1.recipient_list.bulk_delete_recipient_lists",
				note: "The list and its contacts are deleted. This cannot be undone.",
				unlinkNote: "Broadcasts or automations still use this list. They are kept, but they will no longer have a recipient list, so a draft broadcast or automation step needs a new one before it can send. A broadcast that is sending keeps its list. This cannot be undone.",
				onDeleted: () => c.push({ name: "Recipient Lists" })
			});
		}
		let d = /* @__PURE__ */ L(!0), f = /* @__PURE__ */ L(""), p = /* @__PURE__ */ L(!1);
		MM(() => p.value);
		let m = /* @__PURE__ */ L(""), h = /* @__PURE__ */ L(QP), g = /* @__PURE__ */ L([]), _ = /* @__PURE__ */ L([]), v = /* @__PURE__ */ L(null), y = /* @__PURE__ */ L(null), b = /* @__PURE__ */ Gt({
			name_column: "",
			phone_column: "",
			email_column: ""
		}), x = /* @__PURE__ */ Gt({
			full_name: "",
			raw_phone: "",
			raw_email: ""
		}), S = /* @__PURE__ */ L("");
		B(() => x.raw_email, () => S.value = "");
		let C = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>".]{2,}$/;
		function w(e) {
			return C.test(e);
		}
		let T = /* @__PURE__ */ L([]), E = /* @__PURE__ */ L([]), D = null, O = 0, k = /* @__PURE__ */ Gt({
			list_name: "",
			description: "",
			source: YP,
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
		}), A = Q(() => [{
			label: __("Recipients"),
			route: { name: "Recipient Lists" }
		}, { label: l.value ? __("New Recipient List") : k.list_name || t.docname }]), j = Q(() => [{
			label: __("None"),
			value: ""
		}, ...(y.value?.columns || []).map((e) => ({
			label: e,
			value: e
		}))]), M = Q(() => {
			let e = m.value.trim().toLowerCase();
			return e ? k.contacts.filter((t) => [
				t.full_name,
				t.raw_phone,
				t.phone_e164,
				t.raw_email,
				t.email_normalized
			].filter(Boolean).some((t) => String(t).toLowerCase().includes(e))) : k.contacts;
		}), ee = Q(() => M.value.slice(0, h.value)), te = Q(() => l.value ? __("Create list") : __("Save list")), ne = /* @__PURE__ */ L(null), N = null;
		B(() => [
			k.source,
			k.doctype_to_import,
			JSON.stringify(T.value)
		], () => {
			clearTimeout(N), ne.value = null, !(k.source !== YP || !k.doctype_to_import) && (N = setTimeout(re, 400));
		}, { immediate: !0 });
		async function re() {
			let e = k.doctype_to_import, t = JSON.stringify(T.value);
			try {
				let n = await RE("frappe.client.get_count", {
					doctype: e,
					filters: ce().map(([, t, n, r]) => [
						e,
						t,
						n,
						r
					])
				});
				e === k.doctype_to_import && t === JSON.stringify(T.value) && (ne.value = n);
			} catch {
				ne.value = null;
			}
		}
		B(() => [
			k.list_name,
			k.description,
			k.default_region
		], () => {
			if (d.value) return;
			let e = D || {};
			[
				"list_name",
				"description",
				"default_region"
			].some((t) => (k[t] || "") !== (e[t] || "")) && (p.value = !0);
		}), B(m, () => h.value = QP);
		function ie(e) {
			return g.value.find((t) => t.value === e)?.label || e;
		}
		function ae(e) {
			return {
				...e,
				_key: e.name || `new-${O++}`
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
			return T.value.filter((e) => e.field && e.operator).map((e) => {
				if (e.operator === "is set") return [
					k.doctype_to_import,
					e.field,
					"is",
					"set"
				];
				if (e.operator === "is not set") return [
					k.doctype_to_import,
					e.field,
					"is",
					"not set"
				];
				let t = e.operator.includes("like") && !String(e.value).includes("%") ? `%${e.value}%` : e.value;
				return [
					k.doctype_to_import,
					e.field,
					e.operator,
					t
				];
			});
		}
		function le(e) {
			D = e;
			for (let t of Object.keys(k)) e[t] !== void 0 && e[t] !== null && (k[t] = e[t]);
			k.contacts = (e.contacts || []).map(ae), (!k.source || k.source === "Segment") && (k.source = ZP), T.value = se(e.import_filters).map((e) => e.operator === "is" ? {
				...e,
				operator: e.value === "set" ? "is set" : "is not set",
				value: ""
			} : e), E.value = oe(e.data_fields, []), p.value = !1;
		}
		async function ue() {
			if (!l.value) try {
				le(await RE("frappe.client.get", {
					doctype: qP,
					name: t.docname
				}));
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not load the list"));
			}
			d.value = !1;
		}
		ue(), B(() => k.doctype_to_import, async (e) => {
			if (g.value = [], _.value = [], !e) return;
			let t = await RE("crm.api.doc.get_fields", { doctype: e });
			e === k.doctype_to_import && (_.value = t, g.value = [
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
			for (let [e, r] of Object.entries(de)) k[e] && (k[e] === "name" || t.includes(k[e])) || (k[e] = n.find(r.test)?.fieldname || r.names.find((e) => t.includes(e)) || n.find((e) => r.words.some((t) => e.fieldname.includes(t)))?.fieldname || "");
		}
		let me = Q(() => k.source === YP && _.value.length > 0 && !k.phone_field && !k.email_field);
		function F(e) {
			return _.value.find((t) => t.fieldname === e);
		}
		let he = ["like", "not like"], ge = [">", "<"];
		function _e(e) {
			let t = F(e)?.fieldtype;
			return r.filter((e) => [
				"Select",
				"Check",
				"Link"
			].includes(t) ? !ge.includes(e.value) && !he.includes(e.value) : [
				"Int",
				"Float",
				"Currency",
				"Percent",
				"Date",
				"Datetime"
			].includes(t) ? !he.includes(e.value) : !ge.includes(e.value));
		}
		function ve(e) {
			let t = F(e);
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
			k.doctype_to_import = e || "", k.phone_field = "", k.email_field = "", k.name_field = "", T.value = [], E.value = [];
		}
		function xe() {
			return {
				...D || {},
				...k,
				doctype: qP,
				import_filters: JSON.stringify(ce()),
				data_fields: JSON.stringify(E.value),
				contacts: k.contacts.map(({ _key: e, ...t }) => t)
			};
		}
		function Se({ contacts: e = [], skipped: t = 0 }) {
			k.contacts.push(...e.map(ae)), e.length && (p.value = !0);
			let n = __("{0} contact(s) added", [e.length]) + (t ? ` · ${__("{0} skipped (empty or already in the list)", [t])}` : "");
			e.length ? mO.success(n) : mO.warning(n);
			let r = e.filter((e) => e.email_status === "invalid").length, i = e.filter((e) => e.raw_phone && ["Invalid", "Unparseable"].includes(e.phone_status)).length;
			(r || i) && mO.warning([r && __("{0} row(s) have an invalid email address", [r]), i && __("{0} row(s) have an invalid phone number", [i])].filter(Boolean).join(" · ") + ` · ${__("they are not sent to")}`);
		}
		async function Ce() {
			if (!k.doctype_to_import) return mO.error(__("Pick the records to import from."));
			if (!k.phone_field && !k.email_field) return mO.error(__("Pick a phone field or an email field."));
			f.value = "import";
			try {
				Se(await RE(`${JP}.preview_doctype_import`, { doc: JSON.stringify(xe()) }));
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not import contacts"));
			} finally {
				f.value = "";
			}
		}
		async function we(e) {
			v.value = e, y.value = null;
			try {
				let t = await RE(`${JP}.preview_file`, { file_url: e.file_url });
				y.value = t, b.name_column = t.name_column, b.phone_column = t.phone_column, b.email_column = t.email_column;
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not read the file"));
			}
		}
		async function Te() {
			if (!b.phone_column && !b.email_column) return mO.error(__("Pick a phone column or an email column."));
			f.value = "import";
			try {
				Se(await RE(`${JP}.preview_file_import`, {
					doc: JSON.stringify(xe()),
					file_url: v.value.file_url,
					...b,
					data_columns: JSON.stringify(y.value.columns || [])
				}));
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not import contacts"));
			} finally {
				f.value = "";
			}
		}
		function Ee() {
			let e = {
				full_name: x.full_name.trim(),
				raw_phone: x.raw_phone.trim(),
				raw_email: x.raw_email.trim()
			};
			if (!e.raw_phone && !e.raw_email) return mO.error(__("Enter a phone number or an email."));
			if (e.raw_email && !w(e.raw_email)) {
				S.value = __("Enter a valid email address");
				return;
			}
			if (k.contacts.some((t) => e.raw_phone && [t.raw_phone, t.phone_e164].includes(e.raw_phone) || e.raw_email && [t.raw_email, t.email_normalized].includes(e.raw_email.toLowerCase()))) return mO.warning(__("This contact is already in the list."));
			k.contacts.push(ae({
				...e,
				phone_status: "Pending",
				email_status: "Pending"
			})), Object.assign(x, {
				full_name: "",
				raw_phone: "",
				raw_email: ""
			}), p.value = !0;
		}
		function De(e) {
			k.contacts.splice(k.contacts.indexOf(e), 1), p.value = !0;
		}
		function Oe() {
			return {
				...D || {},
				doctype: qP,
				list_name: k.list_name,
				description: k.description,
				source: k.source,
				default_region: k.default_region,
				doctype_to_import: k.doctype_to_import,
				phone_field: k.phone_field,
				email_field: k.email_field,
				name_field: k.name_field,
				import_filters: JSON.stringify(ce()),
				data_fields: JSON.stringify(E.value),
				contacts: k.contacts.map(({ _key: e, ...t }, n) => ({
					...t,
					doctype: "Recipient Contact",
					idx: n + 1
				}))
			};
		}
		async function ke() {
			if (!k.list_name?.trim()) return mO.error(__("Give the list a name."));
			if (l.value && !k.contacts.length) return mO.error(__("Add at least one contact."));
			f.value = "save";
			try {
				let e = await RE(l.value ? "frappe.client.insert" : "frappe.client.save", { doc: Oe() });
				le(e), mO.success(l.value ? __("List created") : __("List saved")), l.value && c.replace({
					name: "Recipient List",
					params: { docname: e.name }
				});
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not save the list"));
			} finally {
				f.value = "";
			}
		}
		async function Ae() {
			f.value = "validate";
			try {
				let e = await RE(`${JP}.validate_recipient_list`, {
					recipient_list: t.docname,
					force: 1
				});
				if (e.queued) mO.info(__("Checking {0} contacts in the background.", [e.total]));
				else {
					le(await RE("frappe.client.get", {
						doctype: qP,
						name: t.docname
					}));
					let n = e.summary?.email || {}, r = Object.values(n).reduce((e, t) => e + t, 0);
					r && n.error === r ? mO.warning(__("The email check service is not available. Emails were not checked.")) : mO.success(__("Contacts checked"));
				}
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not check the contacts"));
			} finally {
				f.value = "";
			}
		}
		return (e, t) => {
			let r = Zi("Button");
			return W(), G(U, null, [J(gu, null, {
				"left-header": z(() => [q("div", JN, [J(R(XD), { items: A.value }, null, 8, ["items"]), l.value || p.value ? (W(), K(R(mD), {
					key: 0,
					variant: "subtle",
					label: e.__("Not saved")
				}, null, 8, ["label"])) : X("", !0)])]),
				"right-header": z(() => [
					l.value ? X("", !0) : (W(), K(r, {
						key: 0,
						theme: "red",
						label: e.__("Delete"),
						disabled: !!f.value,
						onClick: u
					}, null, 8, ["label", "disabled"])),
					l.value ? X("", !0) : (W(), K(r, {
						key: 1,
						label: e.__("Validate contacts"),
						loading: f.value === "validate",
						disabled: !!f.value || p.value,
						tooltip: p.value ? e.__("Save first") : "",
						onClick: Ae
					}, null, 8, [
						"label",
						"loading",
						"disabled",
						"tooltip"
					])),
					J(r, {
						variant: "solid",
						label: te.value,
						loading: f.value === "save",
						disabled: !!f.value,
						onClick: ke
					}, null, 8, [
						"label",
						"loading",
						"disabled"
					])
				]),
				_: 1
			}), q("div", YN, [d.value ? (W(), G("div", XN, [J(R(cy), { class: "size-5" })])) : (W(), G("div", ZN, [q("div", QN, [
				q("div", $N, [q("label", eP, [fs(I(e.__("List name")) + " ", 1), t[16] ||= q("span", { class: "text-ink-red-3" }, "*", -1)]), J(R(Wy), {
					modelValue: k.list_name,
					"onUpdate:modelValue": t[0] ||= (e) => k.list_name = e,
					size: "xl",
					placeholder: e.__("e.g. Diwali leads")
				}, null, 8, ["modelValue", "placeholder"])]),
				J(R(DM), {
					step: 1,
					title: e.__("Add contacts")
				}, {
					default: z(() => [q("div", tP, [(W(), G(U, null, ra(n, (t) => q("button", {
						key: t.source,
						type: "button",
						class: P(["flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-1.5 text-base", k.source === t.source ? "bg-surface-gray-5 font-medium text-ink-gray-9 shadow-sm" : "text-ink-gray-6 hover:bg-surface-gray-3 hover:text-ink-gray-8"]),
						onClick: (e) => k.source = t.source
					}, [(W(), K($i(t.icon), { class: "size-4" })), fs(" " + I(e.__(t.label)), 1)], 10, nP)), 64))]), k.source === YP ? (W(), G(U, { key: 0 }, [
						q("div", rP, [J(EM, {
							modelValue: k.doctype_to_import,
							doctype: "DocType",
							label: e.__("Records"),
							placeholder: e.__("e.g. CRM Lead"),
							"onUpdate:modelValue": be
						}, null, 8, [
							"modelValue",
							"label",
							"placeholder"
						])]),
						k.doctype_to_import ? (W(), G("div", iP, [
							q("div", aP, I(e.__("Which field holds…")), 1),
							q("div", oP, [
								J(R(Tw), {
									modelValue: k.name_field,
									"onUpdate:modelValue": t[1] ||= (e) => k.name_field = e,
									type: "select",
									label: e.__("Name"),
									options: g.value
								}, null, 8, [
									"modelValue",
									"label",
									"options"
								]),
								J(R(Tw), {
									modelValue: k.email_field,
									"onUpdate:modelValue": t[2] ||= (e) => k.email_field = e,
									type: "select",
									label: e.__("Email"),
									options: g.value
								}, null, 8, [
									"modelValue",
									"label",
									"options"
								]),
								J(R(Tw), {
									modelValue: k.phone_field,
									"onUpdate:modelValue": t[3] ||= (e) => k.phone_field = e,
									type: "select",
									label: e.__("Phone"),
									options: g.value
								}, null, 8, [
									"modelValue",
									"label",
									"options"
								])
							]),
							me.value ? (W(), G("div", sP, I(e.__("No phone or email field was found on {0}. Pick one above, or choose records that have one, like CRM Lead or Contact.", [e.__(k.doctype_to_import)])), 1)) : X("", !0)
						])) : X("", !0),
						k.doctype_to_import ? (W(), G(U, { key: 1 }, [
							q("div", cP, [
								q("div", lP, I(e.__("Only records where")), 1),
								(W(!0), G(U, null, ra(T.value, (t, n) => (W(), G("div", {
									key: n,
									class: "grid grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_minmax(0,2fr)_auto] items-center gap-2"
								}, [
									J(R(Tw), {
										modelValue: t.field,
										type: "select",
										options: g.value,
										"onUpdate:modelValue": (e) => ye(t, e)
									}, null, 8, [
										"modelValue",
										"options",
										"onUpdate:modelValue"
									]),
									J(R(Tw), {
										modelValue: t.operator,
										"onUpdate:modelValue": (e) => t.operator = e,
										type: "select",
										options: _e(t.field)
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"options"
									]),
									["is set", "is not set"].includes(t.operator) ? (W(), G("div", uP)) : ve(t.field) ? (W(), K(R(Tw), {
										key: 1,
										modelValue: t.value,
										"onUpdate:modelValue": (e) => t.value = e,
										type: "select",
										options: ve(t.field)
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"options"
									])) : F(t.field)?.fieldtype === "Link" ? (W(), K(EM, {
										key: 2,
										modelValue: t.value,
										"onUpdate:modelValue": (e) => t.value = e,
										doctype: F(t.field).options,
										placeholder: e.__("Value")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"doctype",
										"placeholder"
									])) : ["Date", "Datetime"].includes(F(t.field)?.fieldtype) ? (W(), K(R(Tw), {
										key: 3,
										modelValue: t.value,
										"onUpdate:modelValue": (e) => t.value = e,
										type: "date"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])) : (W(), K(R(Tw), {
										key: 4,
										modelValue: t.value,
										"onUpdate:modelValue": (e) => t.value = e,
										placeholder: e.__("Value")
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"placeholder"
									])),
									J(r, {
										variant: "ghost",
										"aria-label": e.__("Remove"),
										onClick: (e) => T.value.splice(n, 1)
									}, {
										default: z(() => [J(R(Su), { class: "size-4" })]),
										_: 1
									}, 8, ["aria-label", "onClick"])
								]))), 128)),
								q("div", dP, [q("button", {
									type: "button",
									class: "flex items-center gap-1.5 rounded-lg border border-dashed border-outline-gray-3 px-3 py-1.5 text-base text-ink-gray-8 hover:bg-surface-gray-2",
									onClick: t[4] ||= (e) => T.value.push({
										field: "",
										operator: "=",
										value: ""
									})
								}, [J(R(bu), { class: "size-4" }), fs(" " + I(e.__("Add filter")), 1)]), T.value.length ? X("", !0) : (W(), G("span", fP, I(e.__("No filter, so every {0} is included", [e.__(k.doctype_to_import)])), 1))])
							]),
							q("div", pP, [
								q("div", mP, [fs(I(e.__("Extra data to keep")) + " ", 1), q("span", hP, "· " + I(e.__("optional, for template variables")), 1)]),
								E.value.length ? (W(), G("div", gP, [(W(!0), G(U, null, ra(E.value, (t) => (W(), G("span", {
									key: t,
									class: "flex items-center gap-1 rounded-full bg-surface-gray-3 py-1 pl-3 pr-1 text-sm text-ink-gray-8"
								}, [fs(I(ie(t)) + " ", 1), J(r, {
									variant: "ghost",
									size: "sm",
									"aria-label": e.__("Remove"),
									onClick: (e) => E.value.splice(E.value.indexOf(t), 1)
								}, {
									default: z(() => [J(R(Su), { class: "size-3" })]),
									_: 1
								}, 8, ["aria-label", "onClick"])]))), 128))])) : X("", !0),
								J(R(Tw), {
									type: "select",
									modelValue: "",
									options: [{
										label: e.__("+ Add field"),
										value: ""
									}, ...g.value.filter((e) => e.value && !E.value.includes(e.value))],
									"onUpdate:modelValue": t[5] ||= (e) => e && E.value.push(e)
								}, null, 8, ["options"])
							]),
							q("div", _P, [q("span", vP, [fs(I(e.__("Matching records")) + ": ", 1), q("span", yP, I(ne.value ?? "…"), 1)]), J(r, {
								variant: "solid",
								label: e.__("Add to list"),
								loading: f.value === "import",
								disabled: !!f.value || ne.value === 0,
								onClick: Ce
							}, {
								prefix: z(() => [J(R(AO), { class: "size-4" })]),
								_: 1
							}, 8, [
								"label",
								"loading",
								"disabled"
							])])
						], 64)) : X("", !0)
					], 64)) : k.source === XP ? (W(), G(U, { key: 1 }, [J(R(sO), {
						fileTypes: [
							".csv",
							".xlsx",
							".xls"
						],
						onSuccess: we
					}, {
						default: z(({ openFileSelector: t, uploading: n, progress: r }) => [q("button", {
							type: "button",
							class: "flex w-full flex-col items-center gap-1 rounded-lg border border-dashed border-outline-gray-3 px-4 py-6 text-base text-ink-gray-7 hover:bg-surface-gray-1",
							onClick: (e) => t()
						}, [
							J(R(NO), { class: "size-5" }),
							n ? (W(), G("span", xP, I(e.__("Uploading {0}%", [r])), 1)) : v.value ? (W(), G("span", SP, I(v.value.file_name), 1)) : (W(), G("span", CP, I(e.__("Choose a CSV or Excel file")), 1)),
							q("span", wP, I(e.__("First row must be column names, like name, mobile, email")), 1)
						], 8, bP)]),
						_: 1
					}), y.value ? (W(), G(U, { key: 0 }, [
						q("div", TP, I(e.__("Which column holds…")), 1),
						q("div", EP, [
							J(R(Tw), {
								modelValue: b.name_column,
								"onUpdate:modelValue": t[6] ||= (e) => b.name_column = e,
								type: "select",
								label: e.__("Name"),
								options: j.value
							}, null, 8, [
								"modelValue",
								"label",
								"options"
							]),
							J(R(Tw), {
								modelValue: b.email_column,
								"onUpdate:modelValue": t[7] ||= (e) => b.email_column = e,
								type: "select",
								label: e.__("Email"),
								options: j.value
							}, null, 8, [
								"modelValue",
								"label",
								"options"
							]),
							J(R(Tw), {
								modelValue: b.phone_column,
								"onUpdate:modelValue": t[8] ||= (e) => b.phone_column = e,
								type: "select",
								label: e.__("Phone"),
								options: j.value
							}, null, 8, [
								"modelValue",
								"label",
								"options"
							])
						]),
						q("div", DP, [q("span", OP, [fs(I(e.__("Rows in file")) + ": ", 1), q("span", kP, I(y.value.total_rows), 1)]), J(r, {
							variant: "solid",
							label: e.__("Add to list"),
							loading: f.value === "import",
							disabled: !!f.value,
							onClick: Te
						}, {
							prefix: z(() => [J(R(AO), { class: "size-4" })]),
							_: 1
						}, 8, [
							"label",
							"loading",
							"disabled"
						])])
					], 64)) : X("", !0)], 64)) : (W(), G("div", AP, [
						J(R(Tw), {
							modelValue: x.full_name,
							"onUpdate:modelValue": t[9] ||= (e) => x.full_name = e,
							label: e.__("Name"),
							onKeydown: Gl(Ul(Ee, ["prevent"]), ["enter"])
						}, null, 8, [
							"modelValue",
							"label",
							"onKeydown"
						]),
						J(R(Tw), {
							modelValue: x.raw_email,
							"onUpdate:modelValue": t[10] ||= (e) => x.raw_email = e,
							type: "email",
							label: e.__("Email"),
							error: S.value,
							onKeydown: Gl(Ul(Ee, ["prevent"]), ["enter"])
						}, null, 8, [
							"modelValue",
							"label",
							"error",
							"onKeydown"
						]),
						J(R(Tw), {
							modelValue: x.raw_phone,
							"onUpdate:modelValue": t[11] ||= (e) => x.raw_phone = e,
							label: e.__("Phone"),
							onKeydown: Gl(Ul(Ee, ["prevent"]), ["enter"])
						}, null, 8, [
							"modelValue",
							"label",
							"onKeydown"
						]),
						J(r, {
							label: e.__("Add to list"),
							onClick: Ee
						}, {
							prefix: z(() => [J(R(bu), { class: "size-4" })]),
							_: 1
						}, 8, ["label"])
					]))]),
					_: 1
				}, 8, ["title"]),
				J(R(DM), { title: e.__("Details") }, {
					badge: z(() => [q("span", jP, "· " + I(e.__("optional")), 1)]),
					default: z(() => [q("div", MP, [J(R(Tw), {
						modelValue: k.description,
						"onUpdate:modelValue": t[12] ||= (e) => k.description = e,
						type: "textarea",
						rows: 3,
						label: e.__("Description"),
						placeholder: e.__("Who is in this list and why")
					}, null, 8, [
						"modelValue",
						"label",
						"placeholder"
					]), J(R(Tw), {
						modelValue: k.default_region,
						"onUpdate:modelValue": t[13] ||= (e) => k.default_region = e,
						label: e.__("Default phone country"),
						placeholder: e.__("e.g. IN")
					}, null, 8, [
						"modelValue",
						"label",
						"placeholder"
					])])]),
					_: 1
				}, 8, ["title"]),
				J(R(DM), {
					step: 2,
					title: e.__("Contacts in this list"),
					flush: ""
				}, {
					badge: z(() => [q("span", NP, "· " + I(k.contacts.length), 1)]),
					aside: z(() => [k.contacts.length ? (W(), K(R(Wy), {
						key: 0,
						modelValue: m.value,
						"onUpdate:modelValue": t[14] ||= (e) => m.value = e,
						class: "w-60",
						placeholder: e.__("Search contacts")
					}, {
						prefix: z(() => [J(R(Pk), { class: "size-4 text-ink-gray-5" })]),
						_: 1
					}, 8, ["modelValue", "placeholder"])) : X("", !0)]),
					default: z(() => [k.contacts.length ? (W(), G(U, { key: 1 }, [
						q("div", LP, [
							q("span", null, I(e.__("Name")), 1),
							q("span", null, I(e.__("Email")), 1),
							q("span", null, I(e.__("Phone")), 1),
							t[17] ||= q("span", { class: "w-7" }, null, -1)
						]),
						(W(!0), G(U, null, ra(ee.value, (t) => (W(), G("div", {
							key: t._key,
							class: "grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,2fr)_auto] items-center gap-3 border-b border-outline-gray-1 px-5 py-2 text-base text-ink-gray-8 last:border-b-0"
						}, [
							q("span", RP, I(t.full_name || "—"), 1),
							q("span", zP, [
								q("span", BP, I(t.email_normalized || t.raw_email || "—"), 1),
								t.raw_email && t.email_status ? (W(), G("span", {
									key: 0,
									class: "shrink-0",
									title: o(t).hint
								}, [J(R(mD), {
									variant: "subtle",
									size: "sm",
									theme: o(t).theme,
									label: o(t).label
								}, null, 8, ["theme", "label"])], 8, VP)) : X("", !0),
								t.raw_email && t.unsubscribed_email ? (W(), G("span", {
									key: 1,
									class: "shrink-0",
									title: e.__("Unsubscribed from email: broadcasts skip this address.")
								}, [J(R(mD), {
									variant: "subtle",
									size: "sm",
									theme: "red",
									label: e.__("Unsubscribed")
								}, null, 8, ["label"])], 8, HP)) : X("", !0)
							]),
							q("span", UP, [q("span", WP, I(t.phone_e164 || t.raw_phone || "—"), 1), t.raw_phone && t.phone_status ? (W(), G("span", {
								key: 0,
								class: "shrink-0",
								title: s(t)
							}, [J(R(mD), {
								variant: "subtle",
								size: "sm",
								theme: i[t.phone_status] || "gray",
								label: e.__(t.phone_status)
							}, null, 8, ["theme", "label"])], 8, GP)) : X("", !0)]),
							J(r, {
								variant: "ghost",
								"aria-label": e.__("Remove"),
								onClick: (e) => De(t)
							}, {
								default: z(() => [J(R(jM), { class: "size-4" })]),
								_: 1
							}, 8, ["aria-label", "onClick"])
						]))), 128)),
						M.value.length ? X("", !0) : (W(), G("p", KP, I(e.__("No one matches your search.")), 1)),
						M.value.length > ee.value.length ? (W(), G("button", {
							key: 1,
							type: "button",
							class: "w-full border-t border-outline-gray-1 py-2 text-sm text-ink-gray-7 hover:bg-surface-gray-1",
							onClick: t[15] ||= (e) => h.value += QP
						}, I(e.__("Show more ({0} left)", [M.value.length - ee.value.length])), 1)) : X("", !0)
					], 64)) : (W(), G("div", PP, [q("span", FP, [J(R(qN), { class: "size-5 text-ink-gray-7" })]), q("span", IP, I(e.__("No contacts yet")), 1)]))]),
					_: 1
				}, 8, ["title"])
			])]))])], 64);
		};
	}
}, eF = { class: "flex min-h-0 flex-1 flex-col" }, tF = { class: "flex flex-wrap items-center gap-2 px-5 py-3" }, nF = {
	key: 0,
	class: "w-44 shrink-0 [&_button]:w-full"
}, rF = {
	key: 1,
	class: "w-56 shrink-0"
}, iF = { class: "ml-auto text-sm text-ink-gray-5" }, aF = { class: "min-h-0 flex-1 overflow-y-auto px-5 pb-5" }, oF = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, sF = {
	key: 1,
	class: "flex flex-col items-center gap-2 py-20 text-center"
}, cF = { class: "text-base font-medium text-ink-gray-8" }, lF = {
	key: 0,
	class: "text-sm text-ink-gray-5"
}, uF = {
	key: 2,
	class: "overflow-hidden rounded-lg border border-outline-gray-2"
}, dF = ["onClick", "onKeydown"], fF = ["onClick"], pF = ["title"], mF = ["href", "onClick"], hF = ["href", "onClick"], gF = { class: "flex flex-col gap-2" }, _F = { class: "text-sm text-ink-gray-5" }, vF = { class: "flex justify-end gap-2" }, yF = { class: "flex flex-col gap-3" }, bF = {
	key: 1,
	class: "text-sm text-ink-gray-6"
}, xF = { class: "flex justify-end gap-2" }, SF = {
	key: 0,
	class: "fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-lg border border-outline-gray-2 bg-surface-modal px-4 py-2 shadow-xl"
}, CF = { class: "text-base text-ink-gray-8" }, wF = "msuite_campaigns.broadcast.api.v1.unsubscribes.get_unsubscribes", TF = 50, EF = "msuite_campaigns.broadcast.api.v1.unsubscribes.delete_unsubscribes", DF = "__any__", OF = {
	__name: "UnsubscribeList",
	props: { section: {
		type: Object,
		required: !0
	} },
	setup(e) {
		let t = ty(), n = /* @__PURE__ */ L([]), r = /* @__PURE__ */ L(null), i = [{
			key: "email",
			label: "Email",
			type: "text",
			options: []
		}, {
			key: "source_broadcast",
			label: "From broadcast",
			type: "text",
			options: []
		}], a = /* @__PURE__ */ L(null), o = Q(() => a.value || i), s = /* @__PURE__ */ Gt({});
		async function c() {
			try {
				let e = await RE("msuite_campaigns.crm_ext.get_list_quick_filters", { doctype: "Email Unsubscribe" });
				a.value = e?.customized ? (e.filters || []).map(zO) : null;
			} catch {
				a.value = null;
			}
			for (let e of Object.keys(s)) o.value.some((t) => t.key === e) || delete s[e];
		}
		c();
		function l(e) {
			let t = String(s[e.key] || "").trim();
			return t === DF ? "" : t;
		}
		function u() {
			return Object.fromEntries(o.value.map((e) => [e.key, l(e)]).filter(([, e]) => e));
		}
		function d() {
			for (let e of o.value) s[e.key] = "";
		}
		let f = Q(() => JSON.stringify(u()) === "{}" ? "" : JSON.stringify(u())), p = /* @__PURE__ */ L(!1), m = /* @__PURE__ */ L(!1), h = /* @__PURE__ */ L("Excel"), g = /* @__PURE__ */ L("selected");
		function _() {
			g.value = O.value.size ? "selected" : "all", m.value = !0;
		}
		function v() {
			return g.value === "selected" && O.value.size > 0;
		}
		let y = /* @__PURE__ */ Gt({
			open: !1,
			email: "",
			error: "",
			busy: !1
		});
		function b() {
			Object.assign(y, {
				open: !0,
				email: "",
				error: "",
				busy: !1
			});
		}
		async function x() {
			let e = y.email.trim();
			if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
				y.error = __("Enter a valid email address");
				return;
			}
			y.busy = !0;
			try {
				let n = await RE("msuite_campaigns.broadcast.api.v1.unsubscribes.add_unsubscribe", { email: e });
				y.open = !1, mO.success(__("{0} is unsubscribed", [e])), n?.name ? t.push({
					name: "Unsubscribe",
					params: { docname: n.name }
				}) : de();
			} catch (t) {
				y.error = t.messages?.[0] || __("Could not unsubscribe {0}", [e]);
			} finally {
				y.busy = !1;
			}
		}
		function S(e, n) {
			e.metaKey || e.ctrlKey || (e.preventDefault(), t.push({
				name: "Lead",
				params: { leadId: n }
			}));
		}
		let C = Q(() => [
			{
				label: __("Import"),
				icon: () => $(AO, { class: "size-4" }),
				onClick: () => t.push({
					name: "NewDataImport",
					params: { doctype: "Email Unsubscribe" }
				})
			},
			{
				label: __("Export"),
				icon: () => $(NO, { class: "size-4" }),
				onClick: _
			},
			{
				label: __("Customize Quick Filters"),
				icon: () => $(MO, { class: "size-4" }),
				onClick: () => p.value = !0
			}
		]);
		function w() {
			let e = new URLSearchParams(v() ? {
				file_format: h.value,
				names: JSON.stringify([...O.value])
			} : {
				file_format: h.value,
				filters: JSON.stringify(u())
			});
			window.location.href = `/api/method/msuite_campaigns.broadcast.api.v1.unsubscribes.export_unsubscribes?${e}`, m.value = !1;
		}
		let T = /* @__PURE__ */ L(!1), E = /* @__PURE__ */ L(!1), { $dialog: D } = LO(), O = /* @__PURE__ */ L(/* @__PURE__ */ new Set()), k = /* @__PURE__ */ L(!1), A = [
			{
				key: "email",
				label: "Email",
				width: "2fr"
			},
			{
				key: "unsubscribed_at",
				label: "Unsubscribed",
				width: "1.2fr"
			},
			{
				key: "broadcast",
				label: "From broadcast",
				width: "1.6fr"
			},
			{
				key: "lead",
				label: "Lead",
				width: "1.4fr"
			},
			{
				key: "reference_doctype",
				label: "Reference Document Type",
				width: "1.2fr"
			},
			{
				key: "reference_name",
				label: "Reference Name",
				width: "1.2fr"
			}
		], j = A.slice(0, 4), M = document.cookie.match(/(?:^|; )user_id=([^;]*)/), ee = `msuite:columns:${M ? decodeURIComponent(M[1]) : "Guest"}:Email Unsubscribe`;
		function te() {
			try {
				let e = JSON.parse(localStorage.getItem(ee) || "null"), t = Array.isArray(e) ? e.map((e) => A.find((t) => t.key === e)).filter(Boolean) : [];
				return t.length ? t : null;
			} catch {
				return null;
			}
		}
		let ne = /* @__PURE__ */ L(te() || j);
		function N(e) {
			ne.value = e.map((e) => A.find((t) => t.key === e.key)).filter(Boolean);
			let t = ne.value.map((e) => e.key);
			JSON.stringify(t) === JSON.stringify(j.map((e) => e.key)) ? localStorage.removeItem(ee) : localStorage.setItem(ee, JSON.stringify(t));
		}
		let re = Q(() => ({ gridTemplateColumns: [...E.value ? ["1rem"] : [], ...ne.value.map((e) => `minmax(0,${e.width})`)].join(" ") })), ie = Q(() => n.value.length > 0 && n.value.every((e) => O.value.has(e.name))), ae = Q(() => n.value.some((e) => O.value.has(e.name)));
		function oe(e) {
			let t = new Set(O.value);
			t.has(e) ? t.delete(e) : t.add(e), O.value = t;
		}
		function se() {
			O.value = ie.value ? /* @__PURE__ */ new Set() : new Set(n.value.map((e) => e.name));
		}
		function ce() {
			let e = O.value.size;
			D({
				title: __("Delete {0} unsubscribes?", [e]),
				message: __("Broadcast emails will reach these addresses again: their email opt-outs on CRM Contacts and recipient lists are cleared too. This cannot be undone."),
				size: "sm",
				actions: [{
					label: __("Keep them"),
					onClick: ({ close: e }) => e()
				}, {
					label: __("Delete"),
					variant: "solid",
					theme: "red",
					onClick: ({ close: e }) => {
						e(), le();
					}
				}]
			});
		}
		async function le() {
			k.value = !0;
			try {
				let e = await RE(EF, { names: JSON.stringify([...O.value]) }), t = e?.failed || [];
				if (e?.deleted?.length && mO.success(__("Deleted {0}", [e.deleted.length])), t.length) {
					let e = Object.fromEntries(n.value.map((e) => [e.name, e.email]));
					mO.error(__("Not deleted: {0}", [t.map((t) => `${e[t.name] || t.name}: ${t.reason}`).join("; ")]));
				}
				O.value = new Set(t.map((e) => e.name));
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not delete"));
			} finally {
				k.value = !1, de();
			}
		}
		async function de(e = !1) {
			T.value = !0;
			let t = f.value;
			try {
				let i = await RE(wF, {
					filters: JSON.stringify(u()),
					start: e ? n.value.length : 0,
					length: TF
				});
				if (t !== f.value) return;
				n.value = e ? [...n.value, ...i?.rows || []] : i?.rows || [], r.value = i?.total || 0, E.value = !!i?.can_delete;
			} catch (e) {
				mO.error(e.messages?.[0] || __("Could not load the list"));
			} finally {
				T.value = !1;
			}
		}
		let fe = null;
		B(f, () => {
			clearTimeout(fe), fe = setTimeout(() => de(), 300);
		}), de();
		function pe(e) {
			return e ? pC(e).format("D MMM YYYY, h:mm a") : "—";
		}
		function me(e) {
			return {
				name: "Broadcast",
				params: { docname: e }
			};
		}
		function F(e) {
			return t.resolve(me(e)).href;
		}
		function he(e, n) {
			let r = {
				name: "Unsubscribe",
				params: { docname: n }
			};
			if (e.metaKey || e.ctrlKey) {
				window.open(t.resolve(r).href, "_blank");
				return;
			}
			t.push(r);
		}
		function ge(e, n) {
			e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || (e.preventDefault(), t.push(me(n)));
		}
		return (t, i) => {
			let a = Zi("Button"), l = Zi("FormControl"), u = Zi("Dialog");
			return W(), G(U, null, [
				J(gu, null, {
					"left-header": z(() => [J(R(XD), { items: [{ label: t.__(e.section.label) }] }, null, 8, ["items"])]),
					"right-header": z(() => [J(a, {
						variant: "solid",
						label: t.__("Add"),
						onClick: b
					}, {
						prefix: z(() => [J(R(bu), { class: "size-4" })]),
						_: 1
					}, 8, ["label"]), J(R(VD), {
						options: C.value,
						placement: "right"
					}, {
						default: z(() => [J(a, {
							variant: "subtle",
							"aria-label": t.__("More")
						}, {
							default: z(() => [J(R(jO), { class: "size-4" })]),
							_: 1
						}, 8, ["aria-label"])]),
						_: 1
					}, 8, ["options"])]),
					_: 1
				}),
				q("div", eF, [q("div", tF, [
					(W(!0), G(U, null, ra(o.value, (e) => (W(), G(U, { key: e.key }, [e.type === "select" ? (W(), G("div", nF, [J(R(Mb), {
						modelValue: s[e.key],
						"onUpdate:modelValue": (t) => s[e.key] = t,
						placeholder: t.__(e.label),
						options: [{
							label: t.__("Any {0}", [t.__(e.label).toLowerCase()]),
							value: DF
						}, ...e.options.map((e) => ({
							label: t.__(e.label),
							value: e.value
						}))]
					}, null, 8, [
						"modelValue",
						"onUpdate:modelValue",
						"placeholder",
						"options"
					])])) : (W(), G("div", rF, [J(R(Wy), {
						modelValue: s[e.key],
						"onUpdate:modelValue": (t) => s[e.key] = t,
						type: R(BO)(e),
						placeholder: t.__(e.label),
						title: t.__(e.label)
					}, null, 8, [
						"modelValue",
						"onUpdate:modelValue",
						"type",
						"placeholder",
						"title"
					])]))], 64))), 128)),
					f.value ? (W(), K(a, {
						key: 0,
						variant: "ghost",
						label: t.__("Clear"),
						onClick: d
					}, null, 8, ["label"])) : X("", !0),
					q("span", iF, I(r.value === null ? "" : t.__("{0} unsubscribed", [r.value])), 1),
					J(a, {
						"aria-label": t.__("Reload"),
						title: t.__("Reload"),
						loading: T.value,
						onClick: i[0] ||= (e) => de()
					}, {
						default: z(() => [T.value ? X("", !0) : (W(), K(R(kO), {
							key: 0,
							class: "size-4"
						}))]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"loading"
					]),
					J(xO, {
						columns: ne.value,
						available: A,
						defaults: R(j),
						"onUpdate:columns": N
					}, null, 8, ["columns", "defaults"])
				]), q("div", aF, [T.value && !n.value.length ? (W(), G("div", oF, [J(R(cy), { class: "size-5" })])) : n.value.length ? (W(), G("div", uF, [
					q("div", {
						class: "grid items-center gap-3 border-b border-outline-gray-2 bg-surface-gray-1 px-4 py-2 text-sm text-ink-gray-6",
						style: ue(re.value)
					}, [E.value ? (W(), K(R(zb), {
						key: 0,
						"model-value": ie.value,
						indeterminate: ae.value && !ie.value,
						"aria-label": t.__("Select all"),
						"onUpdate:modelValue": se
					}, null, 8, [
						"model-value",
						"indeterminate",
						"aria-label"
					])) : X("", !0), (W(!0), G(U, null, ra(ne.value, (e) => (W(), G("span", {
						key: e.key,
						class: "truncate"
					}, I(t.__(e.label)), 1))), 128))], 4),
					(W(!0), G(U, null, ra(n.value, (e) => (W(), G("div", {
						key: e.name,
						role: "link",
						tabindex: "0",
						class: "grid cursor-pointer items-center gap-3 border-b border-outline-gray-1 px-4 py-2.5 text-base text-ink-gray-8 last:border-b-0 hover:bg-surface-gray-1",
						style: ue(re.value),
						onClick: (t) => he(t, e.name),
						onKeydown: Gl((t) => he(t, e.name), ["enter"])
					}, [E.value ? (W(), G("span", {
						key: 0,
						class: "flex items-center",
						onClick: Ul((t) => oe(e.name), ["stop"])
					}, [J(R(zb), {
						class: "pointer-events-none",
						"model-value": O.value.has(e.name),
						"aria-label": t.__("Select"),
						tabindex: "-1"
					}, null, 8, ["model-value", "aria-label"])], 8, fF)) : X("", !0), (W(!0), G(U, null, ra(ne.value, (t, n) => (W(), G("span", {
						key: t.key,
						class: P(["truncate", n === 0 && "font-medium text-ink-gray-9"]),
						title: t.key === "email" ? e.email : void 0
					}, [t.key === "broadcast" && e.broadcast ? (W(), G("a", {
						key: 0,
						href: F(e.broadcast),
						class: "text-ink-blue-link hover:underline",
						onClick: Ul((t) => ge(t, e.broadcast), ["stop"])
					}, I(e.broadcast_title || e.broadcast), 9, mF)) : t.key === "unsubscribed_at" ? (W(), G(U, { key: 1 }, [fs(I(pe(e.unsubscribed_at)), 1)], 64)) : t.key === "lead" && e.lead ? (W(), G("a", {
						key: 2,
						href: `/crm/leads/${encodeURIComponent(e.lead)}`,
						class: "text-ink-blue-link hover:underline",
						onClick: Ul((t) => S(t, e.lead), ["stop"])
					}, I(e.lead_title || e.lead), 9, hF)) : (W(), G(U, { key: 3 }, [fs(I(e[t.key] || "—"), 1)], 64))], 10, pF))), 128))], 44, dF))), 128)),
					n.value.length < r.value ? (W(), G("button", {
						key: 0,
						type: "button",
						class: "w-full py-2 text-sm text-ink-gray-7 hover:bg-surface-gray-1",
						onClick: i[1] ||= (e) => de(!0)
					}, I(t.__("Show more ({0} left)", [r.value - n.value.length])), 1)) : X("", !0)
				])) : (W(), G("div", sF, [q("span", cF, I(f.value ? t.__("Nothing matches these filters") : t.__("No one has unsubscribed yet")), 1), f.value ? X("", !0) : (W(), G("span", lF, I(t.__("People who click Unsubscribe in a broadcast email show here.")), 1))]))])]),
				J(OO, {
					modelValue: p.value,
					"onUpdate:modelValue": i[2] ||= (e) => p.value = e,
					doctype: "Email Unsubscribe",
					label: e.section.label,
					current: o.value.map((e) => ({
						fieldname: e.key,
						label: e.label
					})),
					onSaved: c
				}, null, 8, [
					"modelValue",
					"label",
					"current"
				]),
				J(u, {
					open: y.open,
					"onUpdate:open": i[6] ||= (e) => y.open = e,
					title: t.__("Unsubscribe an address"),
					size: "sm"
				}, {
					default: z(() => [q("div", gF, [J(l, {
						modelValue: y.email,
						"onUpdate:modelValue": [i[3] ||= (e) => y.email = e, i[4] ||= (e) => y.error = ""],
						type: "email",
						label: t.__("Email"),
						placeholder: t.__("name@example.com"),
						error: y.error || void 0,
						onKeydown: Gl(Ul(x, ["prevent"]), ["enter"])
					}, null, 8, [
						"modelValue",
						"label",
						"placeholder",
						"error",
						"onKeydown"
					]), q("span", _F, I(t.__("No broadcast emails go to this address, and its leads and contacts are marked unsubscribed.")), 1)])]),
					actions: z(() => [q("div", vF, [J(a, {
						label: t.__("Cancel"),
						onClick: i[5] ||= (e) => y.open = !1
					}, null, 8, ["label"]), J(a, {
						variant: "solid",
						label: t.__("Unsubscribe"),
						loading: y.busy,
						onClick: x
					}, null, 8, ["label", "loading"])])]),
					_: 1
				}, 8, ["open", "title"]),
				J(u, {
					open: m.value,
					"onUpdate:open": i[10] ||= (e) => m.value = e,
					title: t.__("Export {0}", [t.__(e.section.label)]),
					size: "sm"
				}, {
					default: z(() => [q("div", yF, [J(l, {
						modelValue: h.value,
						"onUpdate:modelValue": i[7] ||= (e) => h.value = e,
						type: "select",
						label: t.__("Format"),
						options: [{
							label: "Excel",
							value: "Excel"
						}, {
							label: "CSV",
							value: "CSV"
						}]
					}, null, 8, ["modelValue", "label"]), O.value.size ? (W(), K(l, {
						key: 0,
						modelValue: g.value,
						"onUpdate:modelValue": i[8] ||= (e) => g.value = e,
						type: "select",
						label: t.__("Records"),
						options: [{
							label: t.__("Selected ({0})", [O.value.size]),
							value: "selected"
						}, {
							label: f.value ? t.__("All matching the filters ({0})", [r.value]) : t.__("All ({0})", [r.value]),
							value: "all"
						}]
					}, null, 8, [
						"modelValue",
						"label",
						"options"
					])) : (W(), G("p", bF, I(f.value ? t.__("Exports the {0} unsubscribes that match the filters.", [r.value]) : t.__("Exports all {0} unsubscribes.", [r.value])), 1))])]),
					actions: z(() => [q("div", xF, [J(a, {
						label: t.__("Cancel"),
						onClick: i[9] ||= (e) => m.value = !1
					}, null, 8, ["label"]), J(a, {
						variant: "solid",
						label: t.__("Download"),
						disabled: !r.value,
						onClick: w
					}, null, 8, ["label", "disabled"])])]),
					_: 1
				}, 8, ["open", "title"]),
				O.value.size ? (W(), G("div", SF, [
					q("span", CF, I(t.__("{0} selected", [O.value.size])), 1),
					J(a, {
						label: t.__("Export"),
						onClick: _
					}, null, 8, ["label"]),
					J(a, {
						theme: "red",
						label: t.__("Delete"),
						loading: k.value,
						onClick: ce
					}, null, 8, ["label", "loading"]),
					J(a, {
						variant: "ghost",
						"aria-label": t.__("Clear selection"),
						onClick: i[11] ||= (e) => O.value = /* @__PURE__ */ new Set()
					}, {
						default: z(() => [J(R(Su), { class: "size-4" })]),
						_: 1
					}, 8, ["aria-label"])
				])) : X("", !0)
			], 64);
		};
	}
}, kF = { class: "flex items-center gap-2" }, AF = { class: "min-h-0 flex-1 overflow-y-auto p-5" }, jF = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, MF = {
	key: 2,
	class: "flex max-w-2xl flex-col gap-4"
}, NF = { class: "rounded-xl border border-outline-gray-2" }, PF = { class: "border-b border-outline-gray-2 px-5 py-3.5" }, FF = { class: "text-base font-semibold text-ink-gray-9" }, IF = {
	key: 0,
	class: "flex flex-col gap-4 px-5 py-4"
}, LF = { class: "-mt-2 text-sm text-ink-gray-5" }, RF = {
	key: 1,
	class: "px-5 py-2"
}, zF = { class: "shrink-0 text-ink-gray-6" }, BF = { class: "min-w-0 truncate text-right text-ink-gray-9" }, VF = ["href", "onClick"], HF = {
	key: 1,
	class: "inline-flex items-center gap-2"
}, UF = { class: "text-ink-gray-6" }, WF = ["checked"], GF = { class: "rounded-xl border border-outline-gray-2" }, KF = { class: "border-b border-outline-gray-2 px-5 py-3.5" }, qF = { class: "text-base font-semibold text-ink-gray-9" }, JF = {
	key: 0,
	class: "px-5 py-3 text-base text-ink-gray-5"
}, YF = {
	key: 1,
	class: "px-5 py-2"
}, XF = { class: "shrink-0 text-ink-gray-6" }, ZF = { class: "min-w-0 truncate text-right" }, QF = { class: "rounded-xl border border-outline-gray-2" }, $F = { class: "border-b border-outline-gray-2 px-5 py-3.5" }, eI = { class: "text-base font-semibold text-ink-gray-9" }, tI = { class: "px-5 py-2" }, nI = { class: "shrink-0 text-ink-gray-6" }, rI = { class: "min-w-0 truncate text-right text-ink-gray-9" }, iI = ["href", "onClick"], aI = "msuite_campaigns.broadcast.api.v1.unsubscribes.get_unsubscribe", oI = "msuite_campaigns.broadcast.api.v1.unsubscribes.save_unsubscribe", sI = [
	{
		label: "Recipients",
		icon: "users",
		doctype: "Recipient List",
		listRoute: "Recipient Lists",
		recordRoute: "Recipient List",
		path: "/recipient-lists",
		newLabel: "New Recipient List",
		form: $P,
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
		searchField: "list_name",
		filters: [{
			key: "list_name",
			label: "List name",
			type: "text"
		}, {
			key: "source",
			label: "Source",
			type: "select",
			options: [
				"Manual",
				"CSV Upload",
				"DocType Import"
			]
		}],
		deleteMethod: "msuite_campaigns.audience.api.v1.recipient_list.bulk_delete_recipient_lists",
		deleteNote: "The lists and their contacts are deleted. A list a broadcast uses is kept. This cannot be undone.",
		unlinkNote: "Broadcasts or automations still use these lists. They are kept, but they will no longer have a recipient list, so a draft broadcast or automation step needs a new one before it can send. A broadcast that is sending keeps its list. This cannot be undone."
	},
	{
		label: "Broadcasts",
		icon: "send",
		doctype: "Broadcast",
		listRoute: "Broadcasts",
		recordRoute: "Broadcast",
		path: "/broadcasts",
		newLabel: "New Broadcast",
		form: UN,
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
		searchField: "title",
		filters: [
			{
				key: "title",
				label: "Title",
				type: "text"
			},
			{
				key: "status",
				label: "Status",
				type: "select",
				options: [
					"Draft",
					"Scheduled",
					"Queued",
					"In Progress",
					"Paused",
					"Completed",
					"Partially Failed",
					"Failed",
					"Cancelled"
				]
			},
			{
				key: "recipient_list",
				label: "Recipient list",
				type: "text"
			}
		],
		deleteMethod: "msuite_campaigns.broadcast.api.v1.broadcast.delete_broadcasts",
		deleteNote: "The broadcasts and their recipient reports are deleted. A broadcast that is sending is kept. This cannot be undone.",
		unlinkNote: "Messages sent by these broadcasts still point at them. The messages are kept, but they will no longer show which broadcast sent them. This cannot be undone."
	},
	{
		label: "Unsubscribes",
		icon: "mail-x",
		doctype: "Email Unsubscribe",
		listRoute: "Unsubscribes",
		recordRoute: "Unsubscribe",
		path: "/unsubscribes",
		page: OF,
		form: {
			__name: "UnsubscribeRecord",
			props: { docname: {
				type: String,
				required: !0
			} },
			setup(e) {
				let t = e, n = [
					"email",
					"reference_doctype",
					"reference_name",
					"global_unsubscribe"
				], r = ty(), { $dialog: i } = LO(), a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ Gt({}), s = /* @__PURE__ */ L(!0), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ L(""), u = Q(() => [{
					label: __("Unsubscribes"),
					route: { name: "Unsubscribes" }
				}, {
					label: a.value?.email || t.docname,
					route: {
						name: "Unsubscribe",
						params: { docname: t.docname }
					}
				}]);
				function d() {
					return {
						email: (o.email || "").trim(),
						reference_doctype: o.reference_doctype || "",
						reference_name: o.reference_name || "",
						global_unsubscribe: +!!o.global_unsubscribe
					};
				}
				let f = Q(() => {
					if (!a.value?.can_edit) return !1;
					let e = d();
					return n.some((t) => String(e[t]) !== String(a.value[t] ?? (t === "global_unsubscribe" ? 0 : "")));
				}), p = Q(() => {
					let e = a.value;
					return e ? [
						{
							label: __("Email"),
							value: e.email
						},
						{
							label: __("Global Unsubscribe"),
							checkbox: !!e.global_unsubscribe,
							value: e.global_unsubscribe ? __("All broadcast emails") : __("Only this document")
						},
						{
							label: __("Reference Document Type"),
							value: e.reference_doctype || "—"
						},
						{
							label: __("Reference Name"),
							value: e.reference_name || "—",
							broadcast: e.reference_doctype === "Broadcast" ? e.reference_name : null
						}
					] : [];
				}), m = Q(() => {
					let e = a.value;
					if (!e) return [];
					let t = e.broadcast_title ? `${e.broadcast_title} (${e.source_broadcast})` : e.source_broadcast, n = [{
						label: __("Unsubscribed At"),
						value: e.unsubscribed_at ? pC(e.unsubscribed_at).format("D MMM YYYY, h:mm a") : "—"
					}, {
						label: __("Source Broadcast"),
						value: t || "—",
						broadcast: e.source_broadcast
					}];
					return e.source_campaign && n.push({
						label: __("Source Campaign"),
						value: e.source_campaign
					}), n;
				});
				async function h() {
					try {
						a.value = await RE(aI, { name: t.docname }), Object.assign(o, {
							email: a.value.email || "",
							reference_doctype: a.value.reference_doctype || "",
							reference_name: a.value.reference_name || "",
							global_unsubscribe: !!a.value.global_unsubscribe
						});
					} catch (e) {
						l.value = e.messages?.[0] || __("Could not load this record");
					} finally {
						s.value = !1;
					}
				}
				h();
				function g() {
					l.value = "";
					let e = d();
					if (!e.email) {
						l.value = __("Email is required.");
						return;
					}
					if (a.value.global_unsubscribe && !e.global_unsubscribe) {
						i({
							title: __("Resubscribe {0}?", [e.email]),
							message: __("Broadcast emails will reach this address again. The unsubscribe stays only for {0} {1}, and the email opt-out on their CRM Contact is cleared.", [e.reference_doctype || "—", e.reference_name || "—"]),
							size: "sm",
							actions: [{
								label: __("Keep unsubscribed"),
								onClick: ({ close: e }) => e()
							}, {
								label: __("Resubscribe"),
								variant: "solid",
								onClick: ({ close: t }) => {
									t(), _(e);
								}
							}]
						});
						return;
					}
					_(e);
				}
				async function _(e) {
					c.value = !0;
					try {
						let n = await RE(oI, {
							name: t.docname,
							values: e
						});
						if (mO.success(__("Saved")), n?.name && n.name !== t.docname) {
							r.replace({
								name: "Unsubscribe",
								params: { docname: n.name }
							});
							return;
						}
						await h();
					} catch (e) {
						l.value = e.messages?.[0] || __("Could not save");
					} finally {
						c.value = !1;
					}
				}
				function v(e) {
					return e.doctype === "CRM Lead" ? {
						name: "Lead",
						params: { leadId: e.name }
					} : {
						name: "Deal",
						params: { dealId: e.name }
					};
				}
				function y() {
					i({
						title: __("Re-subscribe {0}?", [a.value.email]),
						message: __("Broadcast emails will reach this address again, and its leads and contacts are no longer marked unsubscribed."),
						size: "sm",
						actions: [{
							label: __("Cancel"),
							onClick: ({ close: e }) => e()
						}, {
							label: __("Re-subscribe"),
							variant: "solid",
							onClick: async ({ close: e }) => {
								e(), c.value = !0;
								try {
									await RE("msuite_campaigns.broadcast.api.v1.unsubscribes.resubscribe", { name: t.docname }), mO.success(__("{0} is subscribed again", [a.value.email])), r.push({ name: "Unsubscribes" });
								} catch (e) {
									l.value = e.messages?.[0] || __("Could not re-subscribe");
								} finally {
									c.value = !1;
								}
							}
						}]
					});
				}
				function b() {
					i({
						title: __("Delete this unsubscribe?"),
						message: __("Broadcast emails will reach {0} again: their email opt-outs on CRM Contacts and recipient lists are cleared too. This cannot be undone.", [a.value.email]),
						size: "sm",
						actions: [{
							label: __("Keep it"),
							onClick: ({ close: e }) => e()
						}, {
							label: __("Delete"),
							variant: "solid",
							theme: "red",
							onClick: async ({ close: e }) => {
								e();
								try {
									let e = await RE("msuite_campaigns.broadcast.api.v1.unsubscribes.delete_unsubscribes", { names: JSON.stringify([t.docname]) });
									if (e?.failed?.length) {
										l.value = e.failed[0].reason || __("Could not delete");
										return;
									}
									mO.success(__("Deleted")), r.push({ name: "Unsubscribes" });
								} catch (e) {
									l.value = e.messages?.[0] || __("Could not delete");
								}
							}
						}]
					});
				}
				function x(e) {
					return {
						name: "Broadcast",
						params: { docname: e }
					};
				}
				function S(e) {
					return r.resolve(x(e)).href;
				}
				function C(e, t) {
					e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || (e.preventDefault(), r.push(x(t)));
				}
				return (e, t) => {
					let n = Zi("Button"), r = Zi("ErrorMessage"), i = Zi("FormControl"), d = Zi("router-link");
					return W(), G(U, null, [J(gu, null, ia({
						"left-header": z(() => [q("div", kF, [J(R(XD), { items: u.value }, null, 8, ["items"]), f.value ? (W(), K(R(mD), {
							key: 0,
							variant: "subtle",
							theme: "orange",
							label: e.__("Not saved")
						}, null, 8, ["label"])) : X("", !0)])]),
						_: 2
					}, [a.value?.can_edit || a.value?.can_delete || a.value?.can_resubscribe ? {
						name: "right-header",
						fn: z(() => [
							a.value.can_resubscribe && a.value.global_unsubscribe ? (W(), K(n, {
								key: 0,
								label: e.__("Re-subscribe"),
								disabled: c.value,
								onClick: y
							}, null, 8, ["label", "disabled"])) : X("", !0),
							a.value.can_delete ? (W(), K(n, {
								key: 1,
								theme: "red",
								label: e.__("Delete"),
								disabled: c.value,
								onClick: b
							}, null, 8, ["label", "disabled"])) : X("", !0),
							a.value.can_edit ? (W(), K(n, {
								key: 2,
								variant: "solid",
								label: e.__("Save"),
								loading: c.value,
								disabled: !f.value || c.value,
								onClick: g
							}, null, 8, [
								"label",
								"loading",
								"disabled"
							])) : X("", !0)
						]),
						key: "0"
					} : void 0]), 1024), q("div", AF, [s.value ? (W(), G("div", jF, [J(R(cy), { class: "size-5" })])) : l.value && !a.value ? (W(), K(r, {
						key: 1,
						message: l.value
					}, null, 8, ["message"])) : a.value ? (W(), G("div", MF, [
						q("div", NF, [q("div", PF, [q("span", FF, I(a.value.email), 1)]), a.value.can_edit ? (W(), G("div", IF, [
							J(i, {
								modelValue: o.email,
								"onUpdate:modelValue": t[0] ||= (e) => o.email = e,
								label: e.__("Email"),
								type: "email",
								required: ""
							}, null, 8, ["modelValue", "label"]),
							J(EM, {
								modelValue: o.reference_doctype,
								"onUpdate:modelValue": [t[1] ||= (e) => o.reference_doctype = e, t[2] ||= (e) => o.reference_name = ""],
								doctype: "DocType",
								label: e.__("Reference Document Type"),
								placeholder: e.__("e.g. Broadcast")
							}, null, 8, [
								"modelValue",
								"label",
								"placeholder"
							]),
							o.reference_doctype ? (W(), K(EM, {
								key: o.reference_doctype,
								modelValue: o.reference_name,
								"onUpdate:modelValue": t[3] ||= (e) => o.reference_name = e,
								doctype: o.reference_doctype,
								label: e.__("Reference Name")
							}, null, 8, [
								"modelValue",
								"doctype",
								"label"
							])) : X("", !0),
							J(i, {
								modelValue: o.global_unsubscribe,
								"onUpdate:modelValue": t[4] ||= (e) => o.global_unsubscribe = e,
								type: "checkbox",
								label: e.__("Global Unsubscribe")
							}, null, 8, ["modelValue", "label"]),
							q("p", LF, I(e.__("Ticked: no broadcast emails go to this address. Unticked: only the reference document is covered, and broadcast emails reach the address again.")), 1),
							l.value ? (W(), K(r, {
								key: 1,
								message: l.value
							}, null, 8, ["message"])) : X("", !0)
						])) : (W(), G("dl", RF, [(W(!0), G(U, null, ra(p.value, (e) => (W(), G("div", {
							key: e.label,
							class: "flex items-baseline justify-between gap-4 border-b border-outline-gray-1 py-2.5 text-base last:border-b-0"
						}, [q("dt", zF, I(e.label), 1), q("dd", BF, [e.broadcast ? (W(), G("a", {
							key: 0,
							href: S(e.broadcast),
							class: "text-ink-blue-link hover:underline",
							onClick: (t) => C(t, e.broadcast)
						}, I(e.value), 9, VF)) : "checkbox" in e ? (W(), G("label", HF, [q("span", UF, I(e.value), 1), q("input", {
							type: "checkbox",
							class: "size-4 rounded",
							checked: e.checkbox,
							disabled: ""
						}, null, 8, WF)])) : (W(), G(U, { key: 2 }, [fs(I(e.value), 1)], 64))])]))), 128))]))]),
						q("div", GF, [q("div", KF, [q("span", qF, I(e.__("Linked records")), 1)]), a.value.linked_records?.length ? (W(), G("dl", YF, [(W(!0), G(U, null, ra(a.value.linked_records, (t) => (W(), G("div", {
							key: `${t.doctype}:${t.name}`,
							class: "flex items-baseline justify-between gap-4 border-b border-outline-gray-1 py-2.5 text-base last:border-b-0"
						}, [q("dt", XF, I(e.__(t.doctype === "CRM Lead" ? "Lead" : "Deal")), 1), q("dd", ZF, [J(d, {
							to: v(t),
							class: "text-ink-blue-link hover:underline"
						}, {
							default: z(() => [fs(I(t.title), 1)]),
							_: 2
						}, 1032, ["to"])])]))), 128))])) : (W(), G("p", JF, I(e.__("No lead or deal has this email address.")), 1))]),
						q("div", QF, [q("div", $F, [q("span", eI, I(e.__("MSuite")), 1)]), q("dl", tI, [(W(!0), G(U, null, ra(m.value, (e) => (W(), G("div", {
							key: e.label,
							class: "flex items-baseline justify-between gap-4 border-b border-outline-gray-1 py-2.5 text-base last:border-b-0"
						}, [q("dt", nI, I(e.label), 1), q("dd", rI, [e.broadcast ? (W(), G("a", {
							key: 0,
							href: S(e.broadcast),
							class: "text-ink-blue-link hover:underline",
							onClick: (t) => C(t, e.broadcast)
						}, I(e.value), 9, iI)) : (W(), G(U, { key: 1 }, [fs(I(e.value), 1)], 64))])]))), 128))])])
					])) : X("", !0)])], 64);
				};
			}
		}
	}
], cI = sI.flatMap((e) => [{
	name: e.listRoute,
	path: e.path,
	section: e,
	kind: "list"
}, ...e.recordRoute ? [{
	name: e.recordRoute,
	path: `${e.path}/:docname`,
	section: e,
	kind: "record"
}] : []]);
function lI(e) {
	return cI.find((t) => t.name === e);
}
//#endregion
//#region src/App.vue
var uI = {
	__name: "App",
	props: { state: {
		type: Object,
		required: !0
	} },
	setup(e) {
		let t = e;
		uk();
		let n = Q(() => t.state.route && lI(t.state.route.name)), r = Q(() => t.state.route?.params?.docname);
		return (e, t) => (W(), K(R(NE), null, {
			default: z(() => [n.value && !R(ck).loaded ? (W(), G(U, { key: 0 }, [], 64)) : n.value && !R(ck).allowed ? (W(), K(fu, {
				key: 1,
				label: n.value.section.label
			}, null, 8, ["label"])) : n.value ? (W(), G(U, { key: 2 }, [n.value.kind === "list" ? (W(), K($i(n.value.section.page || sk), {
				key: n.value.name,
				section: n.value.section
			}, null, 8, ["section"])) : (W(), K($i(n.value.section.form), {
				key: r.value,
				docname: r.value
			}, null, 8, ["docname"]))], 64)) : X("", !0), J(R(IO))]),
			_: 1
		}));
	}
}, dI = {
	users: qN,
	send: {
		inheritAttrs: !1,
		render() {
			return $("svg", {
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
	},
	"mail-x": {
		inheritAttrs: !1,
		render() {
			return $("svg", {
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
				innerHTML: "<path d=\"M22 12.532V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.792\" /><path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /><path d=\"m16.5 16.5 5 5\" /><path d=\"m21.5 16.5-5 5\" />"
			});
		}
	}
}, fI = "Call Logs", pI = "data-msuite-item", mI = [
	"bg-surface-elevation-3",
	"text-ink-gray-8",
	"shadow-sm"
], hI = ["text-ink-gray-6", "hover:bg-surface-gray-2"], gI = (e) => window.__ ? window.__(e) : e;
function _I(e) {
	let t = !1, n = () => {
		t || (t = !0, requestAnimationFrame(() => {
			t = !1, xI(e);
		}));
	};
	new MutationObserver((e) => {
		e.every((e) => yI(e.target)) || n();
	}).observe(document.body, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["class", "data-state"]
	}), e.afterEach(n), uk().then(n), n();
}
var vI = () => ck.loaded && !ck.allowed;
function yI(e) {
	return !!(e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement)?.closest(`[${pI}]`);
}
function bI() {
	return [...document.querySelectorAll("[data-slot=\"sidebar-item\"]")].filter((e) => !e.hasAttribute(pI));
}
function xI(e) {
	let t = bI(), n = t.find((e) => e.textContent.trim() === gI(fI)), r = [...document.querySelectorAll(`[${pI}]`)];
	if (!n) {
		r.forEach((e) => e.remove());
		return;
	}
	let i = t.map((e) => e.textContent.trim()), a = sI.filter((e) => !i.includes(gI(e.label))), o = SI(n);
	if (!(r.length === a.length && r.every((e, t) => e.getAttribute(pI) === a[t].listRoute) && (r.length === 0 || n.nextElementSibling === r[0]) && r.every((e) => e.dataset.shape === o) && r.every((e) => e.dataset.locked === String(vI())))) {
		r.forEach((e) => e.remove());
		let t = n;
		for (let r of a) {
			let i = CI(n, r, e, o);
			t.after(i), t = i;
		}
	}
	let s = e.currentRoute.value.name;
	for (let e of document.querySelectorAll(`[${pI}]`)) {
		let t = sI.find((t) => t.listRoute === e.getAttribute(pI));
		wI(e, [t.listRoute, t.recordRoute].includes(s));
	}
}
function SI(e) {
	return e.querySelector("span.flex-1")?.className || "";
}
function CI(e, t, n, r) {
	let i = e.cloneNode(!0);
	i.setAttribute(pI, t.listRoute), i.dataset.shape = r, i.dataset.locked = String(vI());
	for (let e of [i, ...i.querySelectorAll("*")]) for (let t of [
		"id",
		"aria-describedby",
		"aria-controls",
		"aria-current",
		"accesskey"
	]) e.removeAttribute(t);
	(i.querySelector("a") || i).setAttribute("href", n.resolve({ name: t.listRoute }).href);
	let a = i.querySelector("span.truncate");
	if (a && (a.textContent = gI(t.label)), vI()) {
		i.title = gI("Not in your subscription");
		let e = document.createElement("span");
		e.className = "ml-auto shrink-0", Zl($(su, { class: "size-3.5 text-ink-gray-5" }), e), a && a.after(e);
	}
	let o = i.querySelector("span.grid") || i.querySelector("svg")?.parentElement;
	return o && (o.textContent = "", Zl($(dI[t.icon], { class: "size-4 text-ink-gray-7" }), o)), i.addEventListener("click", (e) => {
		e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || (e.preventDefault(), n.push({ name: t.listRoute }));
	}), i;
}
function wI(e, t) {
	let n = t ? "active" : "inactive";
	if (e.dataset.state === n) return;
	e.dataset.state = n, e.classList.remove(...t ? hI : mI), e.classList.add(...t ? mI : hI);
	let r = e.querySelector("a");
	t ? r?.setAttribute("aria-current", "page") : r?.removeAttribute("aria-current");
}
//#endregion
//#region src/straightQuotes.js
var TI = /\{\{[\s\S]*?(?:\}\}|$)|\{%[\s\S]*?(?:%\}|$)/g, EI = {
	"‘": "'",
	"’": "'",
	"“": "\"",
	"”": "\""
};
function DI() {
	let e = /* @__PURE__ */ new WeakSet(), t = (t) => {
		let n = t.editor;
		!n || e.has(n) || (e.add(n), n.on("update", () => OI(n)));
	}, n = () => document.querySelectorAll(".ProseMirror").forEach(t);
	new MutationObserver(n).observe(document.body, {
		childList: !0,
		subtree: !0
	}), n();
}
function OI(e) {
	let { state: t } = e.view, n = [];
	if (t.doc.descendants((e, t) => {
		if (e.isText) for (let r of e.text.matchAll(TI)) for (let e = 0; e < r[0].length; e++) {
			let i = EI[r[0][e]];
			i && n.push([t + r.index + e, i]);
		}
	}), !n.length) return;
	let r = t.tr;
	for (let [e, t] of n) r.insertText(t, e, e + 1);
	r.setMeta("addToHistory", !1), e.view.dispatch(r);
}
//#endregion
//#region src/utils/emailButton.js
var kI = [
	{
		label: "Blue",
		value: "#2563eb"
	},
	{
		label: "Green",
		value: "#16a34a"
	},
	{
		label: "Orange",
		value: "#ea580c"
	},
	{
		label: "Red",
		value: "#dc2626"
	},
	{
		label: "Black",
		value: "#111827"
	}
], AI = [{
	label: "White",
	value: "#ffffff"
}, {
	label: "Black",
	value: "#111827"
}], jI = [
	"left",
	"center",
	"right"
];
function MI(e) {
	let t = String(e || "").trim().replace(/^#/, "").toLowerCase();
	return /^[0-9a-f]{3}$/.test(t) ? `#${t.replace(/./g, (e) => e + e)}` : /^[0-9a-f]{6}$/.test(t) ? `#${t}` : null;
}
function NI(e) {
	let t = MI(e) || kI[0].value, n = (e) => {
		let n = parseInt(t.slice(e, e + 2), 16) / 255;
		return n <= .03928 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4;
	}, r = .2126 * n(1) + .7152 * n(3) + .0722 * n(5);
	return 1.05 / (r + .05) >= (r + .05) / .062 ? "#ffffff" : "#111827";
}
function PI(e) {
	return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function FI(e) {
	let t = String(e || "").trim();
	return t ? /^\{\{\s*[\w.]+\s*\}\}$/.test(t) || /^(https?:\/\/|mailto:|tel:)/i.test(t) ? t : /^[a-z][a-z0-9+.-]*:/i.test(t) ? null : `https://${t}` : "";
}
function II({ text: e, link: t, colour: n, textColour: r, position: i }) {
	let a = PI(String(e || "").trim() || "Button text"), o = String(t || "#").replace(/"/g, "%22").replace(/</g, "%3C").replace(/>/g, "%3E"), s = jI.includes(i) ? i : "center";
	return n = MI(n) || kI[0].value, r = MI(r) || NI(n), `<table role="presentation" align="${s}" cellspacing="0" cellpadding="0" border="0" style="margin:16px ${s === "center" ? "auto" : "0"};"><tr><td align="center" bgcolor="${n}" style="border-radius:6px;background:${n};"><a href="${o}" target="_blank" style="display:inline-block;padding:12px 24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:600;line-height:1.2;color:${r};text-decoration:none;border-radius:6px;">${a}</a></td></tr></table>`;
}
//#endregion
//#region src/components/ColourField.vue
var LI = { class: "flex flex-col gap-1.5" }, RI = { class: "text-sm text-ink-gray-6" }, zI = { class: "flex items-center gap-2" }, BI = ["aria-pressed", "title"], VI = [
	"aria-label",
	"aria-pressed",
	"onClick"
], HI = ["title"], UI = ["value", "aria-label"], WI = "conic-gradient(red, yellow, lime, aqua, blue, magenta, red)", GI = {
	__name: "ColourField",
	props: {
		modelValue: {
			type: String,
			default: ""
		},
		label: {
			type: String,
			required: !0
		},
		options: {
			type: Array,
			required: !0
		},
		autoLabel: {
			type: String,
			default: ""
		},
		autoTitle: {
			type: String,
			default: ""
		},
		pickerStart: {
			type: String,
			default: "#2563eb"
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ L(n.modelValue), a = Q(() => n.modelValue !== "" && !n.options.some((e) => e.value === n.modelValue));
		B(() => n.modelValue, (e) => {
			MI(i.value) !== e && (i.value = e);
		});
		function o(e) {
			i.value = e, r("update:modelValue", e);
		}
		function s(e) {
			let t = MI(e);
			t && r("update:modelValue", t);
		}
		return (t, n) => (W(), G("div", LI, [q("span", RI, I(e.label), 1), q("div", zI, [
			e.autoLabel ? (W(), G("button", {
				key: 0,
				type: "button",
				class: P(["h-6 rounded-full border-2 px-2 text-xs text-ink-gray-8", e.modelValue === "" ? "border-outline-gray-5 bg-surface-gray-3" : "border-outline-gray-2"]),
				"aria-pressed": e.modelValue === "",
				title: e.autoTitle,
				onClick: n[0] ||= (e) => o("")
			}, I(e.autoLabel), 11, BI)) : X("", !0),
			(W(!0), G(U, null, ra(e.options, (n) => (W(), G("button", {
				key: n.value,
				type: "button",
				class: P(["size-6 rounded-full border-2", e.modelValue === n.value ? "border-outline-gray-5" : "border-outline-gray-2"]),
				style: ue({ background: n.value }),
				"aria-label": t.__(n.label),
				"aria-pressed": e.modelValue === n.value,
				onClick: (e) => o(n.value)
			}, null, 14, VI))), 128)),
			q("label", {
				class: P(["relative size-6 cursor-pointer rounded-full border-2", a.value ? "border-outline-gray-5" : "border-transparent"]),
				style: ue({ background: a.value ? e.modelValue : WI }),
				title: t.__("Pick any colour")
			}, [q("input", {
				type: "color",
				class: "absolute inset-0 size-full cursor-pointer opacity-0",
				value: e.modelValue || e.pickerStart,
				"aria-label": t.__("Pick any colour"),
				onInput: n[1] ||= (e) => o(e.target.value)
			}, null, 40, UI)], 14, HI),
			J(R(Wy), {
				modelValue: i.value,
				"onUpdate:modelValue": [n[2] ||= (e) => i.value = e, s],
				class: "w-24",
				size: "sm",
				placeholder: e.pickerStart,
				"aria-label": t.__("Colour code")
			}, null, 8, [
				"modelValue",
				"placeholder",
				"aria-label"
			])
		])]));
	}
}, KI = {
	class: "flex flex-col gap-2",
	"data-msuite-template-button": ""
}, qI = {
	key: 0,
	class: "flex justify-end"
}, JI = {
	key: 1,
	class: "flex flex-col gap-3 rounded-lg border border-outline-gray-2 bg-surface-base p-4"
}, YI = { class: "flex items-center justify-between" }, XI = { class: "text-base font-medium text-ink-gray-9" }, ZI = { class: "flex flex-wrap gap-3" }, QI = { class: "min-w-48 flex-1" }, $I = { class: "min-w-48 flex-[2]" }, eL = { class: "-mt-1 text-sm text-ink-gray-5" }, tL = { class: "flex flex-wrap items-end gap-6" }, nL = { class: "flex flex-col gap-1.5" }, rL = { class: "text-sm text-ink-gray-6" }, iL = { class: "flex gap-1" }, aL = { class: "rounded-md border border-dashed border-outline-gray-2 bg-surface-gray-1 px-3 py-2" }, oL = { class: "mb-1 text-xs text-ink-gray-5" }, sL = ["innerHTML"], cL = {
	key: 0,
	class: "rounded-md bg-surface-amber-1 px-3 py-2 text-sm text-ink-gray-8"
}, lL = { class: "flex justify-end gap-2" }, uL = "https://example.com/register", dL = "Where the button goes: a web address, an email (mailto:) or a variable such as {{ event_url }}.", fL = {
	__name: "TemplateButtonTool",
	props: { editor: {
		type: Object,
		required: !0
	} },
	setup(e) {
		let t = e, n = {
			left: "Left",
			center: "Centre",
			right: "Right"
		}, r = /* @__PURE__ */ L(!1), i = /* @__PURE__ */ L(""), a = /* @__PURE__ */ L(""), o = /* @__PURE__ */ L(kI[0].value), s = /* @__PURE__ */ L(""), c = /* @__PURE__ */ L("center"), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(null), p = Q(() => II({
			text: i.value,
			link: "#",
			colour: o.value,
			textColour: s.value,
			position: c.value
		}));
		function m() {
			i.value = "", a.value = "", u.value = "", l.value = t.editor.isRichText(), r.value = !0, Jn(() => f.value?.$el?.querySelector("input")?.focus());
		}
		async function h() {
			u.value = "";
			let e = FI(a.value);
			if (e === null) {
				u.value = __("Use a web address (https://…), mailto: or tel:.");
				return;
			}
			if (!e) {
				u.value = __("Enter where the button should go.");
				return;
			}
			d.value = !0;
			try {
				await t.editor.insert(II({
					text: i.value,
					link: e,
					colour: o.value,
					textColour: s.value,
					position: c.value
				})), r.value = !1;
			} catch (e) {
				u.value = e?.message || __("Could not insert the button");
			} finally {
				d.value = !1;
			}
		}
		return (e, t) => {
			let g = Zi("Button"), _ = Zi("FormControl"), v = Zi("ErrorMessage");
			return W(), G("div", KI, [r.value ? (W(), G("div", JI, [
				q("div", YI, [q("span", XI, I(e.__("Insert a button")), 1), J(g, {
					variant: "ghost",
					size: "sm",
					"aria-label": e.__("Close"),
					onClick: t[0] ||= (e) => r.value = !1
				}, {
					default: z(() => [J(R(Su), { class: "size-4" })]),
					_: 1
				}, 8, ["aria-label"])]),
				q("div", ZI, [q("div", QI, [J(_, {
					ref_key: "textField",
					ref: f,
					modelValue: i.value,
					"onUpdate:modelValue": t[1] ||= (e) => i.value = e,
					label: e.__("Button text"),
					placeholder: e.__("Register now"),
					maxlength: 60
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder"
				])]), q("div", $I, [J(_, {
					modelValue: a.value,
					"onUpdate:modelValue": t[2] ||= (e) => a.value = e,
					label: e.__("Link"),
					placeholder: uL
				}, null, 8, ["modelValue", "label"])])]),
				q("p", eL, I(e.__(dL)), 1),
				q("div", tL, [
					J(GI, {
						modelValue: o.value,
						"onUpdate:modelValue": t[3] ||= (e) => o.value = e,
						label: e.__("Colour"),
						options: R(kI)
					}, null, 8, [
						"modelValue",
						"label",
						"options"
					]),
					J(GI, {
						modelValue: s.value,
						"onUpdate:modelValue": t[4] ||= (e) => s.value = e,
						label: e.__("Text colour"),
						options: R(AI),
						"auto-label": e.__("Auto"),
						"auto-title": e.__("White or black, whichever reads better on the button colour"),
						"picker-start": "#ffffff"
					}, null, 8, [
						"modelValue",
						"label",
						"options",
						"auto-label",
						"auto-title"
					]),
					q("div", nL, [q("span", rL, I(e.__("Position")), 1), q("div", iL, [(W(!0), G(U, null, ra(R(jI), (t) => (W(), K(g, {
						key: t,
						size: "sm",
						variant: c.value === t ? "solid" : "subtle",
						label: e.__(n[t]),
						onClick: (e) => c.value = t
					}, null, 8, [
						"variant",
						"label",
						"onClick"
					]))), 128))])])
				]),
				q("div", aL, [q("div", oL, I(e.__("Preview")), 1), q("div", { innerHTML: p.value }, null, 8, sL)]),
				l.value ? (W(), G("p", cL, I(e.__("A button needs HTML content. Inserting switches Content Type to HTML and keeps your text.")), 1)) : X("", !0),
				u.value ? (W(), K(v, {
					key: 1,
					message: u.value
				}, null, 8, ["message"])) : X("", !0),
				q("div", lL, [J(g, {
					label: e.__("Cancel"),
					onClick: t[5] ||= (e) => r.value = !1
				}, null, 8, ["label"]), J(g, {
					variant: "solid",
					label: e.__("Insert"),
					loading: d.value,
					disabled: !i.value.trim(),
					onClick: h
				}, null, 8, [
					"label",
					"loading",
					"disabled"
				])])
			])) : (W(), G("div", qI, [J(g, {
				variant: "subtle",
				size: "sm",
				label: e.__("Insert Button"),
				onClick: m
			}, {
				prefix: z(() => [J(R(bu), { class: "size-3.5" })]),
				_: 1
			}, 8, ["label"])]))]);
		};
	}
}, pL = 120, mL = (e, t) => window.__ ? window.__(e, t) : e.replace(/\{(\d+)\}/g, (e, n) => t?.[n]), hL = /* @__PURE__ */ new WeakSet(), gL = /* @__PURE__ */ new Map();
function _L() {
	let e = !1;
	new MutationObserver(() => {
		e || (e = !0, requestAnimationFrame(() => {
			e = !1, xL();
		}));
	}).observe(document.body, {
		childList: !0,
		subtree: !0
	}), xL();
}
function vL(e, t) {
	let n = e.textContent.trim();
	return n.startsWith(t) || n.startsWith(mL(t));
}
function yL(e, t) {
	return [...e.querySelectorAll("label")].find((e) => vL(e, t));
}
function bL() {
	let e = [];
	for (let t of document.querySelectorAll("label")) {
		if (!vL(t, "Content Type")) continue;
		let n = t.parentElement;
		for (; n && !yL(n, "Subject");) n = n.parentElement;
		n && e.push({
			root: n,
			contentTypeLabel: t
		});
	}
	return e;
}
function xL() {
	for (let [e, t] of gL) (!e.isConnected || !t.el.isConnected) && (t.app.unmount(), gL.delete(e));
	for (let e of bL()) SL(e.root), CL(e);
}
function SL(e) {
	let t = yL(e, "Subject"), n = t && document.getElementById(t.htmlFor);
	if (!n || n.tagName !== "INPUT" || hL.has(n)) return;
	hL.add(n), n.maxLength = 140;
	let r = document.createElement("p");
	r.setAttribute("data-msuite-subject-counter", ""), r.className = "mt-1 text-right text-sm";
	let i = () => {
		let e = n.value.length;
		r.textContent = e > 140 ? mL("{0} / {1}: shorten the subject to {1} characters to save.", [e, 140]) : `${e} / 140`, r.classList.toggle("text-ink-gray-5", e < pL), r.classList.toggle("text-ink-amber-7", e >= pL && e <= 140), r.classList.toggle("text-ink-red-5", e > 140);
	};
	n.addEventListener("input", i), setTimeout(i, 0), setTimeout(i, 300), n.closest("div.relative")?.after(r), i();
}
function CL({ root: e, contentTypeLabel: t }) {
	if (gL.has(e)) return;
	let n = t.closest(".border-t")?.nextElementSibling;
	if (!n) return;
	let r = document.createElement("div");
	r.setAttribute("data-msuite-template-tools", ""), n.before(r);
	let i = $l(fL, { editor: EL(e, t, n) });
	i.component("Button", vy), i.component("FormControl", Tw), i.component("ErrorMessage", jT), i.config.globalProperties.__ = mL, i.mount(r), gL.set(e, {
		el: r,
		app: i
	}), TL(e);
}
var wL = /* @__PURE__ */ new WeakMap();
function TL(e) {
	e.addEventListener("focusout", (e) => {
		e.target.tagName === "TEXTAREA" && wL.set(e.target, [e.target.selectionStart, e.target.selectionEnd]);
	}, !0);
}
function EL(e, t, n) {
	let r = () => n.querySelector(".ProseMirror")?.editor, i = () => n.querySelector("textarea");
	return {
		isRichText: () => !!n.querySelector(".ProseMirror"),
		async insert(e) {
			let n = r();
			if (n) {
				let r = n.isEmpty ? "" : n.getHTML();
				await OL(t);
				let a = await kL(i), o = r || a.value;
				DL(a, `${o}${o ? "\n" : ""}${e}`);
				return;
			}
			let a = i();
			if (!a) throw Error(mL("Could not find the template content."));
			let [o, s] = wL.get(a) || [a.value.length, a.value.length];
			DL(a, a.value.slice(0, o) + e + a.value.slice(s)), a.focus(), a.setSelectionRange(o + e.length, o + e.length);
		}
	};
}
function DL(e, t) {
	e.value = t, e.dispatchEvent(new Event("input", { bubbles: !0 }));
}
async function OL(e) {
	let t = document.getElementById(e.htmlFor);
	if (!t) throw Error(mL("Could not change the content type to HTML."));
	t.dispatchEvent(new PointerEvent("pointerdown", {
		bubbles: !0,
		cancelable: !0,
		button: 0,
		pointerType: "mouse",
		pointerId: 1
	}));
	let n = await kL(() => [...document.querySelectorAll("[role=\"option\"]")].find((e) => e.textContent.trim() === "HTML"));
	n.focus(), n.dispatchEvent(new KeyboardEvent("keydown", {
		key: "Enter",
		code: "Enter",
		bubbles: !0,
		cancelable: !0
	}));
}
function kL(e, t = 3e3) {
	return new Promise((n, r) => {
		let i = Date.now();
		(function a() {
			let o = e();
			if (o) return n(o);
			if (Date.now() - i > t) return r(Error(mL("Could not change the content type to HTML.")));
			setTimeout(a, 50);
		})();
	});
}
//#endregion
//#region src/unsubscribedEmailBadge.js
var AL = "email_unsubscribed", jL = "data-msuite-unsubscribed-email", ML = {
	Lead: ["CRM Lead", "leadId"],
	Deal: ["CRM Deal", "dealId"]
}, NL = (e) => window.__ ? window.__(e) : e, PL = null, FL = !1;
function IL(e) {
	let t = () => {
		let t = e.currentRoute.value, n = ML[t.name];
		PL = n ? {
			doctype: n[0],
			name: t.params[n[1]],
			email: null,
			unsubscribed: !1
		} : null, LL();
	}, n = !1;
	new MutationObserver((e) => {
		n || !PL || e.every((e) => RL(e.target)) || (n = !0, requestAnimationFrame(() => {
			n = !1, BL();
		}));
	}).observe(document.body, {
		childList: !0,
		subtree: !0
	}), e.afterEach(t), t();
}
function LL() {
	if (BL(), !PL || FL) return;
	let e = PL;
	FL = !0, RE("frappe.client.get_value", {
		doctype: e.doctype,
		filters: e.name,
		fieldname: ["email", AL]
	}).then((t) => {
		PL === e && (e.email = (t?.email || "").trim().toLowerCase(), e.unsubscribed = !!t?.[AL]);
	}).catch(() => {}).finally(() => {
		FL = !1, BL();
	});
}
function RL(e) {
	return !!(e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement)?.closest(`[${jL}]`);
}
function zL() {
	for (let e of document.querySelectorAll("div.h-8.items-center")) if (e.firstChild?.textContent?.trim() === NL("Emails")) return e;
	return null;
}
function BL() {
	let e = document.querySelector(`[${jL}]`), t = PL?.unsubscribed ? zL() : null;
	if (!t) {
		e?.remove();
		return;
	}
	if (e && e.parentElement === t) return;
	e?.remove();
	let n = document.createElement("span");
	n.setAttribute(jL, ""), n.className = "ml-2 inline-flex shrink-0", n.title = NL("This email address is unsubscribed from broadcast emails."), Zl($(mD, {
		theme: "red",
		variant: "subtle",
		label: NL("Unsubscribed")
	}), n), t.appendChild(n);
}
//#endregion
//#region src/main.js
var VL = {
	Alert: pD,
	Badge: mD,
	Button: vy,
	Dialog: cO,
	ErrorMessage: jT,
	FormControl: Tw,
	TextInput: Wy
}, HL = {
	name: "MsuiteCampaignsPage",
	render: () => null
}, UL = /* @__PURE__ */ Gt({ route: null }), WL = null;
GL(), KL(() => document.getElementById("app")?.__vue_app__?.config.globalProperties.$router).then(qL);
function GL() {
	let e = document.querySelector("link[data-msuite-crm-ext]"), t = document.querySelector("head link[rel=\"stylesheet\"], head style");
	e && t && t !== e && t.before(e);
}
function KL(e, t = 6e4) {
	return new Promise((n) => {
		let r = Date.now();
		(function i() {
			let a = e();
			if (a) return n(a);
			Date.now() - r < t && setTimeout(i, 100);
		})();
	});
}
function qL(e) {
	ey(e);
	for (let t of cI) e.hasRoute(t.name) || (e.addRoute({
		path: t.path,
		name: t.name,
		component: HL,
		meta: { msuite: !0 }
	}), t.kind === "list" && e.addRoute({
		path: `${t.path}/view/:viewType?`,
		name: `${t.name} View`,
		redirect: { name: t.name },
		meta: { msuite: !0 }
	}));
	e.afterEach((e, t, n) => {
		n || JL(e);
	});
	let t = window.location.pathname.replace(/^\/crm/, "") || "/", n = e.resolve(t + window.location.search + window.location.hash);
	n.meta?.msuite && e.currentRoute.value.name !== n.name ? e.replace(n.fullPath).catch(() => {}) : JL(e.currentRoute.value), _I(e), _L(), IL(e), DI();
}
function JL(e) {
	if (document.documentElement.toggleAttribute("data-msuite-page", !!e.meta?.msuite), !e.meta?.msuite) {
		UL.route = null, WL && (WL.style.display = "none");
		return;
	}
	UL.route = {
		name: e.name,
		params: { ...e.params },
		fullPath: e.fullPath
	}, KL(YL, 1e4).then(XL);
}
function YL() {
	return document.getElementById("app-header")?.parentElement?.parentElement;
}
function XL(e) {
	WL || (WL = document.createElement("div"), WL.className = "flex min-h-0 flex-1 flex-col", WL.setAttribute("data-msuite-pages", ""), ZL().mount(WL)), WL.parentElement !== e && e.appendChild(WL), WL.style.display = UL.route ? "" : "none";
}
function ZL() {
	Fu("resourceFetcher", LE);
	let e = $l(uI, { state: UL });
	for (let [t, n] of Object.entries(VL)) e.component(t, n);
	return e.component("RouterLink", iy), e.config.globalProperties.__ = (...e) => window.__ ? window.__(...e) : e[0], e;
}
//#endregion
