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
}, A = /-\w/g, j = k((e) => e.replace(A, (e) => e.slice(1).toUpperCase())), ee = /\B([A-Z])/g, te = k((e) => e.replace(ee, "-$1").toLowerCase()), ne = k((e) => e.charAt(0).toUpperCase() + e.slice(1)), re = k((e) => e ? `on${ne(e)}` : ""), M = (e, t) => !Object.is(e, t), ie = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ae = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, oe = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, se = (e) => {
	let t = y(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, ce, le = () => ce ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}, ue = /* @__PURE__ */ n("Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol");
function N(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = y(r) ? me(r) : N(r);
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
	return t && !y(t) && (e.class = P(t)), n && (e.style = N(n)), e;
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
		(t.version === 0 || M(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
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
		return e === /* @__PURE__ */ en(r) && (o ? M(n, i) && st(e, "set", t, n, i) : st(e, "add", t, n)), s;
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
			e || (M(n, a) && ot(i, "get", n), ot(i, "get", a));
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
			return e || (M(t, i) && ot(r, "has", t), ot(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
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
			return r.has.call(n, a) || M(e, a) && r.has.call(n, e) || M(i, a) && r.has.call(n, i) || (n.add(a), st(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Qt(n) && !/* @__PURE__ */ Zt(n) && (n = /* @__PURE__ */ en(n));
			let r = /* @__PURE__ */ en(this), { has: i, get: a } = At(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ en(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? M(n, s) && st(r, "set", e, n, s) : st(r, "add", e, n), this;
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
	return !f(e, "__v_skip") && Object.isExtensible(e) && ae(e, "__v_skip", !0), e;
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
		e = n ? e : /* @__PURE__ */ en(e), M(e, t) && (this._rawValue = e, this._value = n ? e : nn(e), this.dep.trigger());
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
			if (o || y || (b ? e.some((e, t) => M(e, C[t])) : M(e, C))) {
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
var _i = le().requestIdleCallback || ((e) => setTimeout(e, 1)), vi = le().cancelIdleCallback || ((e) => clearTimeout(e)), yi = (e = 1e4) => (t) => {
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
				a.isDeactivated = !1, a.a && ie(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && _s(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			Fo(t.m), Fo(t.a), l(e, f, null, 1, s), To(() => {
				t.da && ie(t.da);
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
			if (e && (e === t || e === j(t) || e === ne(j(t)))) return n;
		}
		let a = na(i[e] || n[e], t) || na(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function na(e, t) {
	return e && (e[t] || e[j(t)] || e[ne(j(t))]);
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
	for (let r in e) n[t && /[A-Z]/.test(r) ? `on:${r}` : re(r)] = e[r];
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
		return t[0] !== "_" && !ue(t);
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
	let { data: i, computed: o, methods: s, watch: c, provide: l, inject: u, created: d, beforeMount: f, mounted: m, beforeUpdate: h, updated: g, activated: _, deactivated: y, beforeDestroy: b, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: D, errorCaptured: O, serverPrefetch: k, expose: A, inheritAttrs: j, components: ee, directives: te, filters: ne } = t;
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
	function re(e, t) {
		p(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (re(zi, f), re(Bi, m), re(Vi, h), re(Hi, g), re(ji, _), re(Mi, y), re(Ji, O), re(qi, E), re(Ki, D), re(Ui, S), re(Wi, w), re(Gi, k), p(A)) if (A.length) {
		let t = e.exposed ||= {};
		A.forEach((e) => {
			Object.defineProperty(t, e, {
				get: () => n[e],
				set: (t) => n[e] = t,
				enumerable: !0
			});
		});
	} else e.exposed ||= {};
	T && e.render === a && (e.render = T), j != null && (e.inheritAttrs = j), ee && (e.components = ee), te && (e.directives = te), k && ti(e);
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
	let i = Ss(), a = j(t), o = te(t), s = qa(e, a), c = mn((s, c) => {
		let l, u = r, d;
		return xr(() => {
			let t = e[a];
			M(l, t) && (l = t, c());
		}), {
			get() {
				return s(), n.get ? n.get(l) : l;
			},
			set(e) {
				let s = n.set ? n.set(e) : e;
				if (!M(s, l) && !(u !== r && M(e, u))) return;
				let f = i.vnode.props;
				f && (t in f || a in f || o in f) && (`onUpdate:${t}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f) || (l = e, c()), i.emit(`update:${t}`, s), M(e, s) && M(e, u) && !M(s, d) && c(), u = e, d = s;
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
var qa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${j(t)}Modifiers`] || e[`${te(t)}Modifiers`];
function Ja(e, t, ...n) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || r, a = n, o = t.startsWith("update:"), s = o && qa(i, t.slice(7));
	s && (s.trim && (a = n.map((e) => y(e) ? e.trim() : e)), s.number && (a = n.map(oe)));
	let c, l = i[c = re(t)] || i[c = re(j(t))];
	!l && o && (l = i[c = re(te(t))]), l && Rn(l, e, 6, a);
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
	return !e || !s(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), f(e, t[0].toLowerCase() + t.slice(1)) || f(e, te(t)) || f(e, t));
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
		for (let a in s) (!t || !f(t, a) && ((r = te(a)) === a || !f(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = po(c, s, a, void 0, e, !0)) : delete i[a]);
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
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === te(n)) && (r = !0));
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
		e ? (So(r, t, n), n && ae(r, "_", e, !0)) : bo(t, r);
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
	let n = le();
	n.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = a, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !os(e, t) && (r = P(e), N(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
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
				ee(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? te(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ge);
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
		if (n && Ao(n, !1), (g = h.onVnodeBeforeUpdate) && _s(g, n, t, e), f && pr(t, e, n, "beforeUpdate"), n && Ao(n, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? A(e.dynamicChildren, d, l, n, i, ko(t, a), o) : s || oe(e, t, l, null, n, i, ko(t, a), o, !1), u > 0) {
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
	}, ee = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), D(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (A(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Mo(e, t, !0)) : oe(e, t, n, f, i, a, s, c, l);
	}, te = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ne(t, n, r, i, a, o, c) : re(e, t, c);
	}, ne = (e, t, n, r, i, a, o) => {
		let s = e.component = bs(e, r, i);
		if (Oi(e) && (s.ctx.renderer = ge), ks(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, M, o), !e.el) {
				let r = s.subTree = J(Zo);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else M(s, e, t, n, i, a, o);
	}, re = (e, t, n) => {
		let r = t.component = e.component;
		if (no(e, t, n)) if (r.asyncDep && !r.asyncResolved) {
			ae(r, t, n);
			return;
		} else r.next = t, r.update();
		else t.el = e.el, r.vnode = t;
	}, M = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Po(e);
					if (n) {
						t && (t.el = c.el, ae(e, t, o)), n.asyncDep.then(() => {
							To(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Ao(e, !1), t ? (t.el = c.el, ae(e, t, o)) : t = c, n && ie(n), (d = t.props && t.props.onVnodeBeforeUpdate) && _s(d, s, t, c), Ao(e, !0);
				let f = Qa(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), P(p), e, i, a), t.el = f.el, u === null && ao(e, f.el), r && To(r, i), (d = t.props && t.props.onVnodeUpdated) && To(() => _s(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Ti(t);
				if (Ao(e, !1), l && ie(l), !m && (o = c && c.onVnodeBeforeMount) && _s(o, d, t), Ao(e, !0), s && ve) {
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
	}, ae = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, uo(e, t.props, r, n), wo(e, t.children, n), Ye(), $n(e), Xe();
	}, oe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				ce(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				se(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && me(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ce(l, d, n, r, i, a, o, s, c) : me(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && D(d, n, r, i, a, o, s, c));
	}, se = (e, t, n, r, a, o, s, c, l) => {
		e ||= i, t ||= i;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let r = t[p] = l ? hs(t[p]) : ms(t[p]);
			v(e[p], r, n, null, a, o, s, c, l);
		}
		u > d ? me(e, a, o, !0, !1, f) : D(t, n, r, a, o, s, c, l, f);
	}, ce = (e, t, n, r, a, o, s, c, l) => {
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
		} else if (u > p) for (; u <= f;) N(e[u], a, o, !0), u++;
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
					N(r, a, o, !0);
					continue;
				}
				let i;
				if (r.key != null) i = g.get(r.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && os(r, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? N(r, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(r, t[i], n, null, a, o, s, c, l), y++);
			}
			let w = x ? No(C) : i;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, i = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Io(f) : r;
				C[u] === 0 ? v(null, i, n, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? ue(i, n, p, 2) : _--);
			}
		}
	}, ue = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			ue(e.component.subTree, t, n, r);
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
			for (let e = 0; e < u.length; e++) ue(u[e], t, n, r);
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
	}, N = (e, t, n, r = !1, i = !1) => {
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
		Fo(c), Fo(l), r && ie(r), i.stop(), a && (a.flags |= 8, N(o, e, t, n)), s && To(s, t), To(() => {
			e.isUnmounted = !0;
		}, t);
	}, me = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) N(e[o], t, n, r, i);
	}, P = (e) => {
		if (e.shapeFlag & 6) return P(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Er];
		return n ? h(n) : t;
	}, F = !1, he = (e, t, n) => {
		let r;
		e == null ? t._vnode && (N(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, F ||= (F = !0, $n(r), er(), !1);
	}, ge = {
		p: v,
		um: N,
		m: ue,
		r: de,
		mt: ne,
		mc: D,
		pc: oe,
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
	let y = e.props ? se(e.props.timeout) : void 0, b = a, x = {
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
		e && !y(e) && (t.class = P(e)), x(n) && (/* @__PURE__ */ $t(n) && !p(n) && (n = l({}, n)), t.style = N(n));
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
		else if (e === "style") t.style = N([t.style, r.style]);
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
	let e = le(), t = (t, n) => {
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
	for (let e = 0; e < n.length; e++) if (M(n[e], t[e])) return !1;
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
	return se(e);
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
		Lc.test(n) ? e.setProperty(te(r), n.replace(Lc, ""), "important") : e[r] = n;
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
	r = ne(r);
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
	return [e[2] === ":" ? e.slice(3) : te(e.slice(2)), t];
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
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = se(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[j(e)] = !0);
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
		t && this._numberProps && this._numberProps[r] && (n = se(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === ol ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(te(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(te(e), t + "") : t || this.removeAttribute(te(e)), n && n.observe(this, { attributes: !0 });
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
				t(e, n), te(e) !== e && t(te(e), n);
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
	return p(t) ? (e) => ie(t, e) : t;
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
	return t && (e = e.trim()), n && (e = oe(e)), e;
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
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? oe(e.value) : e.value, c = t ?? "";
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
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? oe(Fl(e)) : Fl(e));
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
		let r = te(n.key);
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
	capitalize: () => ne,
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
	normalizeStyle: () => N,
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
	toHandlerKey: () => re,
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
}), ou = () => {}, su = { class: "flex h-10.5 items-center justify-between py-[7px] sm:pl-5 pl-2" }, cu = { class: "flex items-center gap-2" }, lu = { class: "flex items-center gap-2" }, uu = {
	__name: "LayoutHeader",
	setup(e) {
		let t = /* @__PURE__ */ L(!1);
		return Jn(() => {
			t.value = !0;
		}), (e, n) => t.value ? (W(), K(Ir, {
			key: 0,
			to: "#app-header"
		}, [H(e.$slots, "default", {}, () => [q("header", su, [q("div", cu, [H(e.$slots, "left-header")]), q("div", lu, [H(e.$slots, "right-header", { class: "flex items-center gap-2" })])])])])) : X("", !0);
	}
}, du = {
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
}, fu = {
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
};
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/debounce.ts
function pu(e, t, n) {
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
function mu(e) {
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
function hu(e) {
	return new Promise((t, n) => {
		e.oncomplete = e.onsuccess = () => t(e.result), e.onabort = e.onerror = () => n(e.error);
	});
}
function gu(e, t) {
	let n, r = () => {
		if (n) return n;
		let r = indexedDB.open(e);
		return r.onupgradeneeded = () => r.result.createObjectStore(t), n = hu(r), n.then((e) => {
			e.onclose = () => n = void 0;
		}, () => {}), n;
	};
	return (e, n) => r().then((r) => n(r.transaction(t, e).objectStore(t)));
}
var _u;
function vu() {
	return _u ||= gu("keyval-store", "keyval"), _u;
}
function yu(e, t = vu()) {
	return t("readonly", (t) => hu(t.get(e)));
}
function bu(e, t, n = vu()) {
	return n("readwrite", (n) => (n.put(t, e), hu(n.transaction)));
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/resources/local.ts
function xu(e, t) {
	return typeof indexedDB > "u" ? Promise.resolve(null) : e ? bu(e, JSON.stringify(t)) : Promise.resolve();
}
function Su(e) {
	return typeof indexedDB > "u" ? Promise.resolve(null) : yu(e).then((e) => e && JSON.parse(e));
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/moduleSingleton.ts
function Cu(e, t) {
	let n = Symbol.for(`frappe-ui.${e}`), r = globalThis;
	return n in r || (r[n] = t()), r[n];
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/config.ts
var wu = Cu("config", () => ({}));
function Tu(e, t) {
	wu[e] = t;
}
function Eu(e) {
	return wu[e] ?? null;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/resources/resources.js
var Du = {};
function Ou(e, t) {
	let n = null;
	if (e.cache) {
		n = ku(e.cache);
		let t = Du[n];
		if (t) return t.auto && t.reload(), t;
	}
	typeof e == "string" && (e = {
		url: e,
		auto: !0
	});
	let r = e.debounce ? pu(o, e.debounce) : o, i = new AbortController(), a = /* @__PURE__ */ Gt({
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
		let s = e.resourceFetcher || Eu("resourceFetcher") || mu;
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
			xu(n, i), a.data = d(i), a.fetched = !0;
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
			let t = Eu("fallbackErrorHandler");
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
	return n && !Du[n] && (Du[n] = a, Su(n).then((n) => {
		(a.loading || !a.fetched) && n && (u(n), e.onData?.call(t, n));
	})), e.auto && a.fetch(), a;
}
function ku(e) {
	return e ? (typeof e == "string" && (e = [e]), JSON.stringify(e)) : null;
}
//#endregion
//#region ../../crm/frontend/node_modules/ohash/dist/shared/ohash.D__AXeF1.mjs
function Au(e) {
	return typeof e == "string" ? `'${e}'` : new ju().serialize(e);
}
var ju = /*@__PURE__*/ function() {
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
function Mu(e, t) {
	return e === t || Au(e) === Au(t);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/arrays.js
function Nu(e, t, n) {
	let r = e.findIndex((e) => Mu(e, t)), i = e.findIndex((e) => Mu(e, n));
	if (r === -1 || i === -1) return [];
	let [a, o] = [r, i].sort((e, t) => e - t);
	return e.slice(a, o + 1);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/clamp.js
function Pu(e, t = -Infinity, n = Infinity) {
	return Math.min(n, Math.max(t, e));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/createContext.js
function Fu(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = hr(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (mr(r, e), e)];
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/getActiveElement.js
function Iu() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/handleAndDispatchCustomEvent.js
function Lu(e, t, n) {
	let r = n.originalEvent.target, i = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/nullish.js
function Ru(e) {
	return e == null;
}
//#endregion
//#region ../../crm/frontend/node_modules/@vueuse/shared/dist/index.js
function zu(e, t) {
	return Oe() ? (ke(e, t), !0) : !1;
}
function Bu() {
	let e = /* @__PURE__ */ new Set(), t = (t) => {
		e.delete(t);
	};
	return {
		on: (n) => {
			e.add(n);
			let r = () => t(n);
			return zu(r), { off: r };
		},
		off: t,
		trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
		clear: () => {
			e.clear();
		}
	};
}
function Vu(e) {
	let t = !1, n, r = De(!0);
	return ((...i) => (t ||= (n = r.run(() => e(...i)), !0), n));
}
var Hu = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var Uu = (e) => e !== void 0, Wu = Object.prototype.toString, Gu = (e) => Wu.call(e) === "[object Object]", Ku = () => {}, qu = /* @__PURE__ */ Ju();
function Ju() {
	var e, t;
	return Hu && !!((e = window) != null && (e = e.navigator) != null && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) == null || (t = t.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function Yu(e, t) {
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
var Xu = (e) => e();
function Zu(e, t = {}) {
	let n, r, i = Ku, a = (e) => {
		clearTimeout(e), i(), i = Ku;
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
function Qu(e) {
	return Array.isArray(e) ? e : [e];
}
function $u(e) {
	return e || Ss();
}
function ed(e) {
	if (!Hu) return e;
	let t = 0, n, r, i = () => {
		--t, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
	};
	return ((...a) => (t += 1, r || (r = De(!0), n = r.run(() => e(...a))), zu(i), n));
}
function td(e) {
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
function nd(e) {
	return td(Q(e));
}
function rd(e, ...t) {
	let n = t.flat(), r = n[0];
	return nd(() => Object.fromEntries(typeof r == "function" ? Object.entries(/* @__PURE__ */ hn(e)).filter(([e, t]) => !r(un(t), e)) : Object.entries(/* @__PURE__ */ hn(e)).filter((e) => !n.includes(e[0]))));
}
function id(e, t = 1e4) {
	return mn((n, r) => {
		let i = un(e), a, o = () => setTimeout(() => {
			i = un(e), r();
		}, un(t));
		return zu(() => {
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
function ad(e, t, n = {}) {
	let { eventFilter: r = Xu, ...i } = n;
	return B(e, Yu(r, t), i);
}
function od(e, t) {
	$u(t) && Ui(e, t);
}
function sd(e, t, n = {}) {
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
	return r && (a.value = !0, Hu && l()), zu(c), {
		isPending: /* @__PURE__ */ Jt(a),
		start: l,
		stop: c
	};
}
function cd(e, t, n = {}) {
	let { debounce: r = 0, maxWait: i = void 0, ...a } = n;
	return ad(e, t, {
		...a,
		eventFilter: Zu(r, { maxWait: i })
	});
}
function ld(e, t, n) {
	return B(e, t, {
		...n,
		immediate: !0
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@vueuse/core/dist/index.js
var ud = Hu ? window : void 0;
Hu && window.document, Hu && window.navigator, Hu && window.location;
function dd(e) {
	let t = un(e);
	return t?.$el ?? t;
}
function fd(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = Q(() => {
		let t = Qu(un(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return ld(() => [
		n.value?.map((e) => dd(e)) ?? [ud].filter((e) => e != null),
		Qu(un(n.value ? e[1] : e[0])),
		Qu(R(n.value ? e[2] : e[1])),
		un(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = Gu(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
function pd() {
	let e = /* @__PURE__ */ on(!1), t = Ss();
	return t && Bi(() => {
		e.value = !0;
	}, t), e;
}
/* @__NO_SIDE_EFFECTS__ */
function md(e) {
	let t = pd();
	return Q(() => (t.value, !!e()));
}
function hd(e) {
	return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function gd(...e) {
	let t, n, r = {};
	e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
	let { target: i = ud, eventName: a = "keydown", passive: o = !1, dedupe: s = !1 } = r, c = hd(t);
	return fd(i, a, (e) => {
		e.repeat && un(s) || c(e) && n(e);
	}, o);
}
function _d(e) {
	return JSON.parse(JSON.stringify(e));
}
function vd(e, t, n = {}) {
	let { window: r = ud, ...i } = n, a, o = /* @__PURE__ */ md(() => r && "ResizeObserver" in r), s = () => {
		a &&= (a.disconnect(), void 0);
	}, c = B(Q(() => {
		let t = un(e);
		return Array.isArray(t) ? t.map((e) => dd(e)) : [dd(t)];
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
	return zu(l), {
		isSupported: o,
		stop: l
	};
}
function yd(e, t, n, r = {}) {
	var i, a;
	let { clone: o = !1, passive: s = !1, eventName: c, deep: l = !1, defaultValue: u, shouldEmit: d } = r, f = Ss(), p = n || f?.emit || (f == null || (i = f.$emit) == null ? void 0 : i.bind(f)) || (f == null || (a = f.proxy) == null || (a = a.$emit) == null ? void 0 : a.bind(f?.proxy)), m = c;
	t ||= "modelValue", m ||= `update:${t.toString()}`;
	let h = (e) => o ? typeof o == "function" ? o(e) : _d(e) : e, g = () => Uu(e[t]) ? h(e[t]) : u, _ = (e) => {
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
function bd(e) {
	return e ? e.flatMap((e) => e.type === U ? bd(e.children) : [e]) : [];
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useArrowNavigation.js
var xd = ["INPUT", "TEXTAREA"];
function Sd(e, t, n, r = {}) {
	if (!t || r.enableIgnoredElement && xd.includes(t.nodeName)) return null;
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
	return v || _ ? b = Cd(y, t, {
		goForward: _ ? m : c === "ltr" ? d : f,
		loop: s
	}) : h ? b = y.at(0) || null : g && (b = y.at(-1) || null), u && b?.focus(), b;
}
function Cd(e, t, n, r = e.includes(t) ? e.length : e.length + 1) {
	if (--r === 0) return null;
	let i = e.indexOf(t), a;
	if (a = i === -1 ? n.goForward ? 0 : e.length - 1 : n.goForward ? i + 1 : i - 1, !n.loop && (a < 0 || a >= e.length)) return null;
	let o = e[(a + e.length) % e.length];
	return o ? o.hasAttribute("disabled") && o.getAttribute("disabled") !== "false" ? Cd(e, o, n, r) : o : null;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/ConfigProvider/ConfigProvider.js
var [wd, Td] = /*#__PURE__*/ Fu("ConfigProvider");
//#endregion
//#region ../../crm/frontend/node_modules/defu/dist/defu.mjs
function Ed(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function Dd(e, t, n = ".", r) {
	if (!Ed(t)) return Dd(e, {}, n, r);
	let i = { ...t };
	for (let t of Object.keys(e)) {
		if (t === "__proto__" || t === "constructor") continue;
		let a = e[t];
		a != null && (r && r(i, t, a, n) || (i[t] = Array.isArray(a) && Array.isArray(i[t]) ? [...a, ...i[t]] : Ed(a) && Ed(i[t]) ? Dd(a, i[t], (n ? `${n}.` : "") + t.toString(), r) : a));
	}
	return i;
}
function Od(e) {
	return (...t) => t.reduce((t, n) => Dd(t, n, "", e), {});
}
var kd = Od(), Ad = ed(() => {
	let e = /* @__PURE__ */ L(/* @__PURE__ */ new Map()), t = /* @__PURE__ */ L(), n = Q(() => {
		for (let t of e.value.values()) if (t) return !0;
		return !1;
	}), r = wd({ scrollBody: /* @__PURE__ */ L(!0) }), i = null, a = () => {
		document.body.style.paddingRight = "", document.body.style.marginRight = "", document.body.style.pointerEvents = "", document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", qu && i?.(), t.value = void 0;
	};
	return B(n, (e, o) => {
		if (!Hu) return;
		if (!e) {
			o && a();
			return;
		}
		t.value === void 0 && (t.value = document.body.style.overflow);
		let s = window.innerWidth - document.documentElement.clientWidth, c = {
			padding: s,
			margin: 0
		}, l = r.scrollBody?.value ? typeof r.scrollBody.value == "object" ? kd({
			padding: r.scrollBody.value.padding === !0 ? s : r.scrollBody.value.padding,
			margin: r.scrollBody.value.margin === !0 ? s : r.scrollBody.value.margin
		}, c) : c : {
			padding: 0,
			margin: 0
		};
		s > 0 && (document.body.style.paddingRight = typeof l.padding == "number" ? `${l.padding}px` : String(l.padding), document.body.style.marginRight = typeof l.margin == "number" ? `${l.margin}px` : String(l.margin), document.documentElement.style.setProperty("--scrollbar-width", `${s}px`), document.body.style.overflow = "hidden"), qu && (i = fd(document, "touchmove", (e) => Nd(e), { passive: !1 })), Jn(() => {
			n.value && (document.body.style.pointerEvents = "none", document.body.style.overflow = "hidden");
		});
	}, {
		immediate: !0,
		flush: "sync"
	}), e;
});
function jd(e) {
	let t = Math.random().toString(36).substring(2, 7), n = Ad();
	n.value.set(t, e ?? !1);
	let r = Q({
		get: () => n.value.get(t) ?? !1,
		set: (e) => n.value.set(t, e)
	});
	return od(() => {
		n.value.delete(t);
	}), r;
}
function Md(e) {
	let t = window.getComputedStyle(e);
	if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
	{
		let t = e.parentNode;
		return !(t instanceof Element) || t.tagName === "BODY" ? !1 : Md(t);
	}
}
function Nd(e) {
	let t = e || window.event, n = t.target;
	return n instanceof Element && Md(n) ? !1 : t.touches.length > 1 || (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useComposing.js
function Pd(e) {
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
function Fd(e) {
	let t = wd({ dir: /* @__PURE__ */ L("ltr") });
	return Q(() => e?.value || t.dir?.value || "ltr");
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useEmitAsProps.js
function Id(e) {
	let t = Ss(), n = t?.type.emits, r = {};
	return n?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), n?.forEach((t) => {
		r[re(j(t))] = (...n) => e(t, ...n);
	}), r;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useFilter.js
function Ld(e) {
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
var Rd = 0;
function zd() {
	yr((e) => {
		if (!Hu) return;
		let t = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", t[0] ?? Bd()), document.body.insertAdjacentElement("beforeend", t[1] ?? Bd()), Rd++, e(() => {
			Rd === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((e) => e.remove()), Rd--;
		});
	});
}
function Bd() {
	let e = document.createElement("span");
	return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useFormControl.js
function Vd(e) {
	return Q(() => !un(e) || !!dd(e)?.closest("form"));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useForwardExpose.js
function Hd() {
	let e = Ss(), t = /* @__PURE__ */ L(), n = Q(() => r());
	Hi(() => {
		n.value !== r() && ln(t);
	});
	function r() {
		return t.value && "$el" in t.value && ["#text", "#comment"].includes(t.value.$el.nodeName) ? t.value.$el.nextElementSibling : dd(t);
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
function Wd(e, t) {
	let n = Ud(e), r = t ? Id(t) : {};
	return Q(() => ({
		...n.value,
		...r
	}));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useForwardScopeId.js
function Gd() {
	let e = Ss()?.vnode?.scopeId;
	return e ? { [e]: "" } : {};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useGraceArea.js
function Kd(e, t) {
	let n = id(!1, 300);
	zu(() => {
		n.value = !1;
	});
	let r = /* @__PURE__ */ L(null), i = Bu();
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
	B(() => dd(e), (e) => {
		let n = !1;
		try {
			n = !!e?.closest("[popover]:not(:popover-open)");
		} catch {}
		e && !n ? t = cf(e) : t && t();
	}), Wi(() => {
		t && t();
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useId.js
var uf = 0;
function df(e, t = "reka") {
	if (e) return e;
	let n, r = wd({ useId: void 0 });
	return n = r.useId ? r.useId() : "useId" in au ? ei?.() : `${++uf}`, t ? `${t}-${n}` : n;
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
	let t = /* @__PURE__ */ L(), n = Q(() => t.value?.width ?? 0), r = Q(() => t.value?.height ?? 0), i;
	return Bi(() => {
		let n = dd(e);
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
function mf(e, t) {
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
function hf(e) {
	let t = id("", 1e3);
	return {
		search: t,
		handleTypeaheadSearch: (n, r) => {
			if (t.value += n, e) e(n);
			else {
				let e = Iu(), n = r.map((e) => ({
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
	let n = /* @__PURE__ */ L({}), r = /* @__PURE__ */ L("none"), i = /* @__PURE__ */ L(e), a = e.value ? "mounted" : "unmounted", o, s = t.value?.ownerDocument.defaultView ?? ud, { state: c, dispatch: l } = mf(a, {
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
		if (Hu) {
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
	}, p = B(t, (e, t) => {
		e ? (n.value = getComputedStyle(e), e.addEventListener("animationstart", f), e.addEventListener("animationcancel", d), e.addEventListener("animationend", d)) : (l("ANIMATION_END"), o !== void 0 && s?.clearTimeout(o), t?.removeEventListener("animationstart", f), t?.removeEventListener("animationcancel", d), t?.removeEventListener("animationend", d));
	}, { immediate: !0 }), m = B(c, () => {
		let e = yf(t.value);
		r.value = c.value === "mounted" ? e : "none";
	});
	return Wi(() => {
		p(), m(), t.value && (t.value.removeEventListener("animationstart", f), t.value.removeEventListener("animationcancel", d), t.value.removeEventListener("animationend", d)), o !== void 0 && s?.clearTimeout(o);
	}), { isPresent: Q(() => ["mounted", "unmountSuspended"].includes(c.value)) };
}
function yf(e) {
	return e && getComputedStyle(e).animationName || "none";
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Presence/Presence.js
var bf = /*#__PURE__*/ V({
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
		let { present: r, forceMount: i } = /* @__PURE__ */ hn(e), a = /* @__PURE__ */ L(), { isPresent: o } = vf(r, a);
		n({ present: o });
		let s = t.default({ present: o.value });
		s = bd(s || []);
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
			let t = dd(e);
			return t?.hasAttribute === void 0 || (t?.hasAttribute("data-reka-popper-content-wrapper") ? a.value = t.firstElementChild : a.value = t), t;
		} }) : null;
	}
}), xf = /*#__PURE__*/ V({
	name: "PrimitiveSlot",
	inheritAttrs: !1,
	setup(e, { attrs: t, slots: n }) {
		return () => {
			if (!n.default) return null;
			let e = bd(n.default()), r = e.findIndex((e) => e.type !== Zo);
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
}), Sf = [
	"area",
	"img",
	"input"
], Cf = /*#__PURE__*/ V({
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
		return typeof r == "string" && Sf.includes(r) ? () => $(r, t) : r === "template" ? () => $(xf, t, { default: n.default }) : () => $(e.as, t, { default: n.default });
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Primitive/usePrimitiveElement.js
function wf() {
	let e = /* @__PURE__ */ L();
	return {
		primitiveElement: e,
		currentElement: Q(() => ["#text", "#comment"].includes(e.value?.$el.nodeName) ? e.value?.$el.nextElementSibling : dd(e))
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Dialog/DialogRoot.js
var [Tf, Ef] = /*#__PURE__*/ Fu("DialogRoot"), Df = /* @__PURE__ */ V({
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
		let n = e, r = yd(n, "open", t, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), i = /* @__PURE__ */ L(), a = /* @__PURE__ */ L(), { modal: o, unmountOnHide: s } = /* @__PURE__ */ hn(n);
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
		}), (e, t) => H(e.$slots, "default", {
			open: R(r),
			close: () => r.value = !1
		});
	}
}), Of = /* @__PURE__ */ V({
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
		Hd();
		let n = Tf();
		return (e, r) => (W(), K(R(Cf), Z(t, {
			type: e.as === "button" ? "button" : void 0,
			onClick: r[0] ||= (e) => R(n).onOpenChange(!1)
		}), {
			default: z(() => [H(e.$slots, "default")]),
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
	let r = t?.value?.ownerDocument ?? globalThis?.document, i = /* @__PURE__ */ L(!1), a = /* @__PURE__ */ L(() => {});
	return yr((o) => {
		if (!Hu || !un(n)) return;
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
						Lu(kf, e, t);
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
function Nf(e, t, n = !0) {
	let r = t?.value?.ownerDocument ?? globalThis?.document, i = /* @__PURE__ */ L(!1);
	return yr((a) => {
		if (!Hu || !un(n)) return;
		let o = async (n) => {
			if (!t?.value) return;
			await Jn(), await Jn();
			let r = n.target;
			!t.value || !r || jf(t.value, r) || n.target && !i.value && Lu(Af, e, { originalEvent: n });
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
var Pf = /*#__PURE__*/ Gt({
	layersRoot: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	originalBodyPointerEvents: void 0,
	branches: /* @__PURE__ */ new Set()
}), Ff = /* @__PURE__ */ V({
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
		let n = e, r = t, { forwardRef: i, currentElement: a } = Hd(), o = Q(() => a.value?.ownerDocument ?? globalThis.document), s = Q(() => Pf.layersRoot), c = Q(() => a.value ? Array.from(s.value).indexOf(a.value) : -1), l = Q(() => Pf.layersWithOutsidePointerEventsDisabled.size > 0), u = Q(() => {
			let e = Array.from(s.value), [t] = [...Pf.layersWithOutsidePointerEventsDisabled].slice(-1), n = e.indexOf(t);
			return c.value >= n;
		}), d = Mf(async (e) => {
			let t = [...Pf.branches].some((t) => t?.contains(e.target));
			!n.present || !u.value || t || (r("pointerDownOutside", e), r("interactOutside", e), await Jn(), e.defaultPrevented || r("dismiss"));
		}, a), f = Nf((e) => {
			let t = [...Pf.branches].some((t) => t?.contains(e.target));
			!n.present || t || (r("focusOutside", e), r("interactOutside", e), e.defaultPrevented || r("dismiss"));
		}, a);
		return gd("Escape", (e) => {
			n.present && c.value === s.value.size - 1 && (r("escapeKeyDown", e), e.defaultPrevented || r("dismiss"));
		}), B([
			a,
			() => n.disableOutsidePointerEvents,
			() => n.present
		], ([e, t, n], r, i) => {
			!e || !n || t && (Pf.layersWithOutsidePointerEventsDisabled.size === 0 && (Pf.originalBodyPointerEvents = o.value.body.style.pointerEvents, o.value.body.style.pointerEvents = "none"), Pf.layersWithOutsidePointerEventsDisabled.add(e), i(() => {
				Pf.layersWithOutsidePointerEventsDisabled.delete(e), Pf.layersWithOutsidePointerEventsDisabled.size === 0 && !Ru(Pf.originalBodyPointerEvents) && (o.value.body.style.pointerEvents = Pf.originalBodyPointerEvents);
			}));
		}, { immediate: !0 }), B([a, () => n.present], ([e, t], n, r) => {
			!e || !t || (s.value.add(e), r(() => {
				s.value.delete(e);
			}));
		}, { immediate: !0 }), yr((e) => {
			e(() => {
				a.value && (s.value.delete(a.value), Pf.layersWithOutsidePointerEventsDisabled.delete(a.value));
			});
		}), (e, t) => (W(), K(R(Cf), {
			ref: R(i),
			"as-child": e.asChild,
			as: e.as,
			"data-dismissable-layer": "",
			style: N({ pointerEvents: l.value ? u.value ? "auto" : "none" : void 0 }),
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
}), If = Vu(() => /* @__PURE__ */ L([]));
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
	let n = Iu();
	for (let r of e) if (Jf(r, { select: t }), Iu() !== n) return !0;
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
		let n = Iu();
		e.focus({ preventScroll: !0 }), e !== n && qf(e) && t && e.select();
	}
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/FocusScope/FocusScope.js
var Yf = /* @__PURE__ */ V({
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
		let n = e, r = t, { currentRef: i, currentElement: a } = Hd(), o = /* @__PURE__ */ L(null), s = Lf(), c = /*#__PURE__*/ Gt({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1;
			}
		});
		yr((e) => {
			if (!Hu) return;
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
			e.addEventListener(zf, i), e.dispatchEvent(n), e.removeEventListener(zf, i), n.defaultPrevented || (Hf(Wf(e), { select: !0 }), Iu() === t && Jf(e));
		}
		yr(async (e) => {
			let t = a.value;
			if (await Jn(), !t) return;
			n.present !== !1 && s.add(c);
			let i = Iu();
			!t.contains(i) && n.present !== !1 && l(t, i), e(() => {
				let e = new CustomEvent(Bf, Vf), n = (e) => {
					r("unmountAutoFocus", e);
				};
				t.addEventListener(Bf, n), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					e.defaultPrevented || Jf(i ?? document.body, { select: !0 }), t.removeEventListener(Bf, n), s.remove(c), t.removeAttribute("data-focus-scope-unmounting");
				}, 0);
			});
		}), B(() => n.present, async (e, t) => {
			if (!Hu) return;
			if (e === !1 && t === !0) {
				s.remove(c);
				return;
			}
			if (e !== !0 || t !== !1) return;
			s.add(c), await Jn();
			let n = a.value;
			if (!n) return;
			let r = Iu();
			n.contains(r) || l(n, r);
		});
		function u(e) {
			if (!n.loop && !n.trapped || c.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, r = Iu();
			if (t && r) {
				let t = e.currentTarget, [i, a] = Uf(t);
				i && a ? !e.shiftKey && r === a ? (e.preventDefault(), n.loop && Jf(i, { select: !0 })) : e.shiftKey && r === i && (e.preventDefault(), n.loop && Jf(a, { select: !0 })) : r === t && e.preventDefault();
			}
		}
		return (e, t) => (W(), K(R(Cf), {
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
	let t = Iu();
	for (let n of e) if (n === t || (n.focus(), Iu() !== t)) return;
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
var cp = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Tf(), { forwardRef: a, currentElement: o } = Hd();
		return i.titleId ||= df(void 0, "reka-dialog-title"), i.descriptionId ||= df(void 0, "reka-dialog-description"), Bi(() => {
			i.contentElement = o, Iu() !== document.body && (i.triggerElement.value = Iu());
		}), (e, t) => (W(), K(R(Yf), {
			"as-child": "",
			loop: "",
			trapped: n.trapFocus,
			present: n.present,
			onMountAutoFocus: t[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: t[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: z(() => [J(R(Ff), Z({
				id: R(i).contentId,
				ref: R(a),
				as: e.as,
				"as-child": e.asChild,
				present: n.present,
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				role: "dialog",
				"aria-describedby": R(i).descriptionId,
				"aria-labelledby": R(i).titleId,
				"data-state": R(rp)(R(i).open.value)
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
}), lp = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Tf(), a = Id(r), { forwardRef: o, currentElement: s } = Hd();
		lf(Q(() => n.present ? s.value : void 0));
		let c = Q(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return B(() => n.present, (e, t) => {
			!e && t && i.triggerElement.value?.focus();
		}), (e, t) => (W(), K(cp, Z({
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
}), up = /* @__PURE__ */ V({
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
		let n = e, r = Id(t);
		Hd();
		let i = Tf(), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(!1), s = Q(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return B(() => n.present, (e, t) => {
			!e && t && (a.value || i.triggerElement.value?.focus(), a.value = !1, o.value = !1);
		}), (e, t) => (W(), K(cp, Z({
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
}), dp = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Tf(), a = Id(r), { forwardRef: o } = Hd();
		return (e, t) => (W(), K(R(bf), {
			present: e.forceMount || R(i).open.value,
			"force-mount": e.forceMount || !R(i).unmountOnHide.value
		}, {
			default: z(({ present: t }) => [R(i).modal.value ? fr((W(), K(lp, Z({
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
			}, 1040, ["present"])), [[Oc, R(i).unmountOnHide.value || t]]) : fr((W(), K(up, Z({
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
}), fp = /* @__PURE__ */ V({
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
		Hd();
		let n = Tf();
		return (e, r) => (W(), K(R(Cf), Z(t, { id: R(n).descriptionId }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), pp = /* @__PURE__ */ V({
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
		let t = e, n = Tf(), r = jd(t.present);
		return B(() => t.present, (e) => r.value = e), Hd(), (e, t) => (W(), K(R(Cf), {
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
}), mp = /* @__PURE__ */ V({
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
		let t = Tf(), { forwardRef: n } = Hd();
		return (e, r) => R(t)?.modal.value ? (W(), K(R(bf), {
			key: 0,
			present: e.forceMount || R(t).open.value,
			"force-mount": e.forceMount || !R(t).unmountOnHide.value
		}, {
			default: z(({ present: r }) => [fr(J(pp, Z(e.$attrs, {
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
}), hp = /* @__PURE__ */ V({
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
		let t = e, n = wd({}), r = Q(() => t.to ?? n.teleportTo?.value ?? "body"), i = pd();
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
}), gp = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(hp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), _p = /* @__PURE__ */ V({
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
		return Hd(), (e, r) => (W(), K(R(Cf), Z(t, { id: R(n).titleId }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), vp = "data-reka-collection-item";
function yp(e = {}) {
	let { key: t = "", isProvider: n = !1 } = e, r = `${t}CollectionProvider`, i;
	n ? (i = {
		collectionRef: /* @__PURE__ */ L(),
		itemMap: /* @__PURE__ */ L(/* @__PURE__ */ new Map())
	}, mr(r, i)) : i = hr(r);
	let a = (e = !1) => {
		let t = i.collectionRef.value;
		if (!t) return [];
		let n = Array.from(t.querySelectorAll(`[${vp}]`)), r = new Map(n.map((e, t) => [e, t])), a = Array.from(i.itemMap.value.values()).sort((e, t) => (r.get(e.ref) ?? -1) - (r.get(t.ref) ?? -1));
		return e ? a : a.filter((e) => e.ref.dataset.disabled !== "");
	}, o = /*#__PURE__*/ V({
		name: "CollectionSlot",
		inheritAttrs: !1,
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = wf();
			return B(a, () => {
				i.collectionRef.value = a.value;
			}), () => $(xf, {
				ref: r,
				...n
			}, t);
		}
	}), s = /*#__PURE__*/ V({
		name: "CollectionItem",
		inheritAttrs: !1,
		props: { value: { validator: () => !0 } },
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = wf();
			return yr((t) => {
				if (a.value) {
					let n = tn(a.value);
					i.itemMap.value.set(n, {
						ref: a.value,
						value: e.value
					}), t(() => i.itemMap.value.delete(n));
				}
			}), () => $(xf, {
				...n,
				[vp]: "",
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
var bp = /* @__PURE__ */ V({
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
		return (e, t) => (W(), K(R(Cf), {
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
}), xp = /* @__PURE__ */ V({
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
		return B(Q(() => t.checked ?? t.value), (e, t) => {
			if (!r.value) return;
			let n = r.value, i = window.HTMLInputElement.prototype, a = Object.getOwnPropertyDescriptor(i, "value").set;
			if (a && e !== t) {
				let t = new Event("input", { bubbles: !0 }), r = new Event("change", { bubbles: !0 });
				a.call(n, e), n.dispatchEvent(t), n.dispatchEvent(r);
			}
		}), (e, r) => (W(), K(bp, Z({
			ref_key: "primitiveElement",
			ref: n
		}, {
			...t,
			...e.$attrs
		}, { as: "input" }), null, 16));
	}
}), Sp = /* @__PURE__ */ V({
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
		return (e, i) => (W(), G(U, null, [X(" We render single input if it's required "), n.value ? (W(), K(xp, Z({ key: e.name }, {
			...t,
			...e.$attrs
		}, {
			name: e.name,
			value: e.value
		}), null, 16, ["name", "value"])) : (W(!0), G(U, { key: 1 }, ra(r.value, (n) => (W(), K(xp, Z({ key: n.name }, { ref_for: !0 }, {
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
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : Mu(e, t);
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
	let n = Iu();
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), Iu() !== n)) return;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Listbox/ListboxRoot.js
var [jp, Mp] = /*#__PURE__*/ Fu("ListboxRoot"), Np = /* @__PURE__ */ V({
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
		let r = e, i = n, { multiple: a, highlightOnHover: o, orientation: s, disabled: c, selectionBehavior: l, dir: u } = /* @__PURE__ */ hn(r), { getItems: d } = yp({ isProvider: !0 }), { handleTypeaheadSearch: f } = hf(), { primitiveElement: p, currentElement: m } = wf(), h = ff(), g = Fd(u), _ = Vd(m), v = /* @__PURE__ */ L(), y = /* @__PURE__ */ L(!1), b = /* @__PURE__ */ L(!0), x = yd(r, "modelValue", i, {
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
		let C = /* @__PURE__ */ L(null), w = /* @__PURE__ */ L(null), T = /* @__PURE__ */ L(!1), E = /* @__PURE__ */ L(!1), D = Bu(), O = Bu(), k = Bu();
		function A() {
			return d().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
		}
		function j(e, t = !0, n) {
			if (!e) return;
			C.value = e, (n ?? b.value) && C.value.focus(), t && C.value.scrollIntoView({ block: "nearest" });
			let r = d().find((t) => t.ref === e);
			i("highlight", r);
		}
		function ee(e) {
			if (T.value) k.trigger(e);
			else {
				let t = d().find((t) => wp(t.value, e, r.by));
				t && (C.value = t.ref, j(t.ref));
			}
		}
		function te(e) {
			if (C.value && C.value.isConnected) {
				if (e.ctrlKey || e.metaKey || e.altKey) return;
				e.preventDefault(), e.stopPropagation(), E.value || C.value.click();
			}
		}
		function ne(e) {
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
		function re() {
			E.value = !0;
		}
		function M() {
			Jn(() => {
				E.value = !1;
			});
		}
		function ie() {
			Jn(() => {
				se(new KeyboardEvent("keydown", { key: "PageUp" }));
			});
		}
		function ae(e) {
			let t = C.value;
			t?.isConnected && (w.value = t), C.value = null, i("leave", e);
		}
		function oe(e) {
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
		function se(e) {
			let t = kp(e, s.value, g.value);
			if (!t) return;
			let n = A();
			if (C.value) {
				if (t === "last") n.reverse();
				else if (t === "prev" || t === "next") {
					t === "prev" && n.reverse();
					let e = n.indexOf(C.value);
					n = n.slice(e + 1);
				}
				ce(e, n[0]);
			}
			if (n.length) {
				let e = !C.value && t === "prev" ? n.length - 1 : 0;
				j(n[e]);
			}
			if (T.value) return O.trigger(e);
		}
		function ce(e, t) {
			if (!(T.value || r.selectionBehavior !== "replace" || !a.value || !Array.isArray(x.value)) && !((e.altKey || e.ctrlKey || e.metaKey) && !e.shiftKey) && e.shiftKey) {
				let n = d().filter((e) => e.ref.dataset.disabled !== ""), r = n.find((e) => e.ref === t)?.value;
				if (e.key === h.END ? r = n.at(-1)?.value : e.key === h.HOME && (r = n[0]?.value), !r || !v.value) return;
				let i = Nu(n.map((e) => e.value), v.value, r);
				x.value = i;
			}
		}
		async function le(e, t = !0) {
			if (Hu) if (await Jn(), T.value) D.trigger({
				event: e,
				scroll: t
			});
			else {
				let e = A(), n = e.find((e) => e.dataset.state === "checked"), r = t ? void 0 : !1;
				n ? j(n, t, r) : e.length && j(e[0], t, r);
			}
		}
		let ue = !1;
		return B(x, () => {
			if (!y.value) {
				let e = ue;
				ue = !0, Jn(() => {
					le(void 0, e);
				});
			}
		}, {
			immediate: !0,
			deep: !0
		}), t({
			highlightedElement: C,
			highlightItem: ee,
			highlightFirstItem: ie,
			highlightSelected: le,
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
			virtualKeydownHook: O,
			virtualHighlightHook: k,
			by: r.by,
			firstValue: v,
			selectionBehavior: l,
			focusable: b,
			onLeave: ae,
			onEnter: oe,
			changeHighlight: j,
			onKeydownEnter: te,
			onKeydownNavigation: se,
			onKeydownTypeAhead: ne,
			onCompositionStart: re,
			onCompositionEnd: M,
			highlightFirstItem: ie
		}), (e, t) => (W(), K(R(Cf), {
			ref_key: "primitiveElement",
			ref: p,
			as: e.as,
			"as-child": e.asChild,
			dir: R(g),
			"data-disabled": R(c) ? "" : void 0,
			onPointerleave: ae,
			onFocusout: t[0] ||= async (e) => {
				let t = e.relatedTarget || e.target;
				await Jn(), C.value && R(m) && !R(m).contains(t) && ae(e);
			}
		}, {
			default: z(() => [H(e.$slots, "default", { modelValue: R(x) }), R(_) && e.name ? (W(), K(R(Sp), {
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
}), Pp = /* @__PURE__ */ V({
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
		let { CollectionSlot: t } = yp(), n = jp(), r = id(!1, 10);
		return (e, i) => (W(), K(R(t), null, {
			default: z(() => [J(R(Cf), {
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
}), Fp = /* @__PURE__ */ V({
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
		let n = e, r = yd(n, "modelValue", t, {
			defaultValue: "",
			passive: n.modelValue === void 0
		}), i = jp(), { primitiveElement: a, currentElement: o } = wf(), s = Q(() => n.disabled || i.disabled.value || !1), c = /* @__PURE__ */ L();
		xr(() => c.value = i.highlightedElement.value?.id), Bi(() => {
			i.focusable.value = !1, setTimeout(() => {
				n.autoFocus && o.value?.focus();
			}, 1);
		}), Wi(() => {
			i.focusable.value = !0;
		});
		let { isComposing: l, handleCompositionStart: u, handleCompositionEnd: d } = Pd((e) => {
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
		return (e, t) => (W(), K(R(Cf), {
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
}), [Ip, Lp] = /*#__PURE__*/ Fu("ListboxGroup"), Rp = /* @__PURE__ */ V({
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
		return Lp({ id: n }), (e, r) => (W(), K(R(Cf), Z({ role: "group" }, t, { "aria-labelledby": R(n) }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), zp = "listbox.select", [Bp, Vp] = /*#__PURE__*/ Fu("ListboxItem"), Hp = /* @__PURE__ */ V({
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
		let n = e, r = t, i = df(void 0, "reka-listbox-item"), { CollectionItem: a } = yp(), { forwardRef: o, currentElement: s } = Hd(), c = jp(), l = Q(() => s.value != null && s.value === c.highlightedElement.value), u = Q(() => Cp(c.modelValue.value, n.value, c.by)), d = Q(() => c.disabled.value || n.disabled);
		async function f(e) {
			r("select", e), !e?.defaultPrevented && !d.value && e && (c.onValueChange(n.value), c.changeHighlight(s.value));
		}
		function p(e) {
			Lu(zp, f, {
				originalEvent: e,
				value: n.value
			});
		}
		return Vp({ isSelected: u }), (e, t) => (W(), K(R(a), { value: e.value }, {
			default: z(() => [Us([
				l.value,
				u.value,
				d.value,
				R(c).focusable.value
			], () => J(R(Cf), Z({ id: R(i) }, e.$attrs, {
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
}), Up = /* @__PURE__ */ V({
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
		Hd();
		let n = Bp();
		return (e, r) => R(n).isSelected.value ? (W(), K(R(Cf), Z({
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
	let t = new rm(R(e)), n = /* @__PURE__ */ on(t), r = t._didMount();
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
function sm(e) {
	return om(Q(() => ({
		observeElementRect: Zp,
		observeElementOffset: em,
		scrollToFn: nm,
		...R(e)
	})));
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Popper/PopperRoot.js
var [cm, lm] = /*#__PURE__*/ Fu("PopperRoot"), um = /* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "PopperRoot",
	setup(e) {
		let t = /* @__PURE__ */ L();
		return lm({
			anchor: t,
			onAnchorChange: (e) => t.value = e
		}), (e, t) => H(e.$slots, "default");
	}
}), dm = /* @__PURE__ */ V({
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
		let t = e, { forwardRef: n, currentElement: r } = Hd(), i = cm();
		return br(() => {
			i.onAnchorChange(t.reference ?? r.value);
		}), (e, t) => (W(), K(R(Cf), {
			ref: R(n),
			as: e.as,
			"as-child": e.asChild
		}, {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
}), fm = {
	key: 0,
	d: "M0 0L6 6L12 0"
}, pm = {
	key: 1,
	d: "M0 0L4.58579 4.58579C5.36683 5.36683 6.63316 5.36684 7.41421 4.58579L12 0"
}, mm = /* @__PURE__ */ V({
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
		return Hd(), (e, n) => (W(), K(R(Cf), Z(t, {
			width: e.width,
			height: e.height,
			viewBox: e.asChild ? void 0 : "0 0 12 6",
			preserveAspectRatio: e.asChild ? void 0 : "none"
		}), {
			default: z(() => [H(e.$slots, "default", {}, () => [e.rounded ? (W(), G("path", pm)) : (W(), G("path", fm))])]),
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
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = ym(d[_], T), D = ym(d[v], T), O = E, k = C - h[m] - D, A = C / 2 - h[m] / 2 + w, j = Tm(O, A, k), ee = !c.arrow && Om(i) != null && A !== j && a.reference[m] / 2 - (A < O ? E : D) - h[m] / 2 < 0, te = ee ? A < O ? A - O : A - k : 0;
		return {
			[p]: f[p] + te,
			data: {
				[p]: j,
				centerOffset: A - j - te,
				...ee && { alignmentOffset: te }
			},
			reset: ee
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
	return typeof e == "function" ? e() : R(e);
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
	let r = n.whileElementsMounted, i = Q(() => vg(n.open) ?? !0), a = Q(() => vg(n.middleware)), o = Q(() => vg(n.placement) ?? "bottom"), s = Q(() => vg(n.strategy) ?? "absolute"), c = Q(() => vg(n.transform) ?? !0), l = Q(() => _g(e.value)), u = Q(() => _g(t.value)), d = /* @__PURE__ */ L(0), f = /* @__PURE__ */ L(0), p = /* @__PURE__ */ L(s.value), m = /* @__PURE__ */ L(o.value), h = /* @__PURE__ */ on({}), g = /* @__PURE__ */ L(!1), _ = Q(() => {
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
}, [Tg, Eg] = /*#__PURE__*/ Fu("PopperContent"), Dg = /* @__PURE__ */ V({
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
	}, { ...wg }),
	emits: ["placed"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = cm(), { forwardRef: a, currentElement: o } = Hd(), s = Fd(Q(() => n.dir)), c = /* @__PURE__ */ L(), l = /* @__PURE__ */ L(), { width: u, height: d } = pf(l), f = Q(() => n.side + (n.align === "center" ? "" : `-${n.align}`)), p = Q(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			...n.collisionPadding
		}), m = Q(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), h = Q(() => ({
			padding: p.value,
			boundary: m.value.filter(hm),
			altBoundary: m.value.length > 0
		})), g = Q(() => ({
			mainAxis: n.sideFlip,
			crossAxis: n.alignFlip
		})), _ = Q(() => [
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
		]), { floatingStyles: v, placement: y, isPositioned: b, middlewareData: x, update: S } = Sg(Q(() => n.reference ?? i.anchor.value), c, {
			strategy: n.positionStrategy,
			placement: f,
			whileElementsMounted: (...e) => sg(...e, {
				layoutShift: !n.disableUpdateOnLayoutShift,
				animationFrame: n.updatePositionStrategy === "always"
			}),
			middleware: _
		}), C = Q(() => _m(y.value)[0]), w = Q(() => _m(y.value)[1]);
		br(() => {
			b.value && r("placed");
		});
		let T = Q(() => {
			let e = x.value.arrow?.centerOffset !== 0;
			return n.hideShiftedArrow && e;
		}), E = /* @__PURE__ */ L("");
		return yr(() => {
			o.value && (E.value = window.getComputedStyle(o.value).zIndex);
		}), Eg({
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
			style: N({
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
		], () => (W(), K(R(Cf), Z({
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
		])), t, 0) : (W(), K(R(Cf), Z({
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
		]))], 12, Cg));
	}
}), Og = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, kg = /* @__PURE__ */ V({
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
		let { forwardRef: t } = Hd(), n = Tg(), r = Q(() => Og[n.placedSide.value]);
		return (e, i) => (W(), G("span", {
			ref: (e) => {
				R(n).onArrowChange(e ?? void 0);
			},
			style: N({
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
		}, [J(mm, Z(e.$attrs, {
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
}), [Ag, jg] = /*#__PURE__*/ Fu("ComboboxRoot"), Mg = /* @__PURE__ */ V({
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
		let r = e, i = n, { primitiveElement: a, currentElement: o } = wf(), { multiple: s, disabled: c, ignoreFilter: l, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: f, dir: p, resetModelValueOnClear: m, highlightOnHover: h } = /* @__PURE__ */ hn(r), g = Fd(p), _ = yd(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (s.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		}), v = yd(r, "open", i, {
			defaultValue: r.defaultOpen,
			passive: r.open === void 0
		});
		async function y(e) {
			v.value = e, k.value = "", e ? (await Jn(), a.value?.highlightSelected(), x.value = !0, C.value?.focus()) : (x.value = !1, setTimeout(() => {
				!e && r.resetSearchTermOnBlur && b.trigger();
			}, 1));
		}
		let b = Bu(), x = /* @__PURE__ */ L(!1), S = /* @__PURE__ */ L(!1), C = /* @__PURE__ */ L(), w = /* @__PURE__ */ L(), T = Q(() => a.value?.highlightedElement ?? void 0), E = /* @__PURE__ */ L(/* @__PURE__ */ new Map()), D = /* @__PURE__ */ L(/* @__PURE__ */ new Map()), { contains: O } = Ld({ sensitivity: "base" }), k = /* @__PURE__ */ L(""), A = Q((e) => {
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
			filterSearch: k,
			filterState: A,
			ignoreFilter: l,
			openOnFocus: d,
			openOnClick: f,
			resetModelValueOnClear: m
		}), (e, t) => (W(), K(R(um), null, {
			default: z(() => [J(R(Np), Z({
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
}), Ng = /* @__PURE__ */ V({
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
		let { forwardRef: t } = Hd();
		return (e, n) => (W(), K(R(dm), {
			"as-child": "",
			reference: e.reference
		}, {
			default: z(() => [J(R(Cf), Z({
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
}), [Pg, Fg] = /*#__PURE__*/ Fu("ComboboxContent"), Ig = /* @__PURE__ */ V({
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
		let n = e, r = t, { position: i } = /* @__PURE__ */ hn(n), a = Ag(), o = Q(() => a.ignoreFilter.value ? a.allItems.value.size === 0 : a.filterState.value.count === 0), { forwardRef: s, currentElement: c } = Hd();
		jd(n.bodyLock), zd(), lf(a.parentElement);
		let l = Ud(Q(() => n.position === "popper" ? n : {}).value), u = {
			boxSizing: "border-box",
			"--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
			"--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
			"--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
		};
		Fg({ position: i });
		let d = /* @__PURE__ */ L(!1);
		Bi(() => {
			a.inputElement.value && (d.value = c.value.contains(a.inputElement.value), d.value && a.inputElement.value.focus());
		}), Wi(() => {
			let e = Iu();
			d.value && (!e || e === document.body) && a.triggerElement.value?.focus();
		});
		function f(e) {
			if (a.parentElement.value?.contains(e)) return !0;
			let t = (e instanceof Element ? e.closest("label") : null)?.control;
			return !!t && !!a.parentElement.value?.contains(t);
		}
		return (e, t) => (W(), K(R(Pp), { "as-child": "" }, {
			default: z(() => [J(R(Yf), {
				"as-child": "",
				onMountAutoFocus: t[5] ||= Ul(() => {}, ["prevent"]),
				onUnmountAutoFocus: t[6] ||= Ul(() => {}, ["prevent"])
			}, {
				default: z(() => [J(R(Ff), {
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
					default: z(() => [(W(), K($i(R(i) === "popper" ? R(Dg) : R(Cf)), Z({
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
}), Lg = /* @__PURE__ */ V({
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
		let n = Wd(e, t), { forwardRef: r } = Hd(), i = Ag();
		return i.contentId ||= df(void 0, "reka-combobox-content"), (e, t) => (W(), K(R(bf), { present: e.forceMount || R(i).open.value }, {
			default: z(() => [J(Ig, Z({
				...R(n),
				...e.$attrs
			}, { ref: R(r) }), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"]));
	}
}), [Rg, zg] = /*#__PURE__*/ Fu("ComboboxGroup"), Bg = /* @__PURE__ */ V({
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
		let t = e, n = df(void 0, "reka-combobox-group"), r = Ag(), i = Q(() => r.ignoreFilter.value ? !0 : !r.filterSearch.value || r.filterState.value.groups.has(n)), a = zg({
			id: n,
			labelId: ""
		});
		return Bi(() => {
			r.allGroups.value.has(n) || r.allGroups.value.set(n, /* @__PURE__ */ new Set());
		}), Wi(() => {
			r.allGroups.value.delete(n);
		}), (e, r) => (W(), K(R(Rp), Z({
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
}), Vg = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Ag(), a = jp(), { primitiveElement: o, currentElement: s } = wf(), c = yd(n, "modelValue", r, { passive: n.modelValue === void 0 });
		Bi(() => {
			s.value && i.onInputElementChange(s.value);
		});
		let { isComposing: l, handleCompositionStart: u, handleCompositionEnd: d } = Pd((e) => {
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
		}), (e, t) => (W(), K(R(Fp), {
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
}), Hg = /* @__PURE__ */ V({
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
		], () => (W(), K(R(Hp), Z({ key: 0 }, n, {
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
}), Ug = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(Up), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Wg = /* @__PURE__ */ V({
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
		Hd();
		let n = Rg({
			id: "",
			labelId: ""
		});
		return n.labelId ||= df(void 0, "reka-combobox-group-label"), (e, r) => (W(), K(R(Cf), Z(t, { id: R(n).labelId }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), Gg = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(hp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Kg = /* @__PURE__ */ V({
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
		let t = e, { forwardRef: n, currentElement: r } = Hd(), i = Ag(), a = Q(() => t.disabled || i.disabled.value || !1);
		return Bi(() => {
			r.value && i.onTriggerElementChange(r.value);
		}), (e, r) => (W(), K(R(Cf), Z(t, {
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
function qg(e) {
	let t = wd({ nonce: /* @__PURE__ */ L() });
	return Q(() => e?.value || t.nonce?.value);
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Combobox/ComboboxViewport.js
var Jg = /* @__PURE__ */ V({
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
		let t = e, { forwardRef: n } = Hd(), { nonce: r } = /* @__PURE__ */ hn(t), i = qg(r), a = Ag();
		return (e, r) => (W(), G(U, null, [J(R(Cf), Z({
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
		}, 16, ["style"]), J(R(Cf), {
			as: "style",
			nonce: R(i)
		}, {
			default: z(() => r[0] ||= [fs(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ")]),
			_: 1,
			__: [0]
		}, 8, ["nonce"])], 64));
	}
}), [Yg, Xg] = /*#__PURE__*/ Fu("RovingFocusGroup"), Zg = /* @__PURE__ */ V({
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
		let r = e, i = n, { loop: a, orientation: o, dir: s } = /* @__PURE__ */ hn(r), c = Fd(s), l = yd(r, "currentTabStopId", i, {
			defaultValue: r.defaultCurrentTabStopId,
			passive: r.currentTabStopId === void 0
		}), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(0), { getItems: p, CollectionSlot: m } = yp({ isProvider: !0 });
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
		}), (e, t) => (W(), K(R(m), null, {
			default: z(() => [J(R(Cf), {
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
}), Qg = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(dm), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/shared/useIsUsingKeyboard.js
function $g() {
	let e = /* @__PURE__ */ L(!1);
	return Bi(() => {
		fd("keydown", () => {
			e.value = !0;
		}, {
			capture: !0,
			passive: !0
		}), fd(["pointerdown", "pointermove"], () => {
			e.value = !1;
		}, {
			capture: !0,
			passive: !0
		});
	}), e;
}
var e_ = ed($g), [t_, n_] = /*#__PURE__*/ Fu(["MenuRoot", "MenuSub"], "MenuContext"), [r_, i_] = /*#__PURE__*/ Fu("MenuRoot"), a_ = /* @__PURE__ */ V({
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
		let n = e, r = t, { modal: i, dir: a } = /* @__PURE__ */ hn(n), o = Fd(a), s = yd(n, "open", r), c = /* @__PURE__ */ L(), l = e_();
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
		}), (e, t) => (W(), K(R(um), null, {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}));
	}
}), [o_, s_] = /*#__PURE__*/ Fu("MenuContent"), c_ = /* @__PURE__ */ V({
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
		let n = e, r = t, i = t_(), a = r_(), { trapFocus: o, disableOutsidePointerEvents: s, loop: c } = /* @__PURE__ */ hn(n);
		zd(), jd(s.value);
		let l = /* @__PURE__ */ L(""), u = /* @__PURE__ */ L(0), d = /* @__PURE__ */ L(0), f = /* @__PURE__ */ L(null), p = /* @__PURE__ */ L("right"), m = /* @__PURE__ */ L(0), h = /* @__PURE__ */ L(null), g = /* @__PURE__ */ L(), { forwardRef: _, currentElement: v } = Hd(), { handleTypeaheadSearch: y } = hf(), b = /* @__PURE__ */ L();
		function x(e) {
			let t = Sd(e, b.value || Iu(), v.value, {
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
			return p.value === f.value?.side && op(e, f.value?.area);
		}
		async function E(e) {
			r("openAutoFocus", e), !e.defaultPrevented && (e.preventDefault(), v.value?.focus({ preventScroll: !0 }));
		}
		function D(e) {
			if (e.defaultPrevented) return;
			let t = e.target, n = t.closest("[data-reka-menu-content]") === e.currentTarget, r = ["input", "textarea"].includes(t.tagName.toLowerCase()), i = e.ctrlKey || e.altKey || e.metaKey, o = e.key.length === 1, s = Sd(e, Iu(), v.value, {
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
		function O(e) {
			e?.currentTarget?.contains?.(e.target) || (window.clearTimeout(u.value), l.value = "");
		}
		function k(e) {
			if (!sp(e)) return;
			let t = e.target, n = m.value !== e.clientX;
			if ((e?.currentTarget)?.contains(t) && n) {
				let t = e.clientX > m.value ? "right" : "left";
				p.value = t, m.value = e.clientX;
			}
		}
		function A(e) {
			sp(e) && C.value && C.value.focus();
		}
		return s_({
			onItemEnter: (e) => !!T(e),
			onItemLeave: (e) => T(e) ? !0 : (["INPUT", "TEXTAREA"].includes(Iu()?.tagName || "") || v.value?.focus(), h.value = null, !1),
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
		}), (e, t) => (W(), K(R(Yf), {
			"as-child": "",
			trapped: R(o),
			onMountAutoFocus: E,
			onUnmountAutoFocus: t[7] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: z(() => [J(R(Ff), {
				"as-child": "",
				"disable-outside-pointer-events": R(s),
				onEscapeKeyDown: t[2] ||= (e) => r("escapeKeyDown", e),
				onPointerDownOutside: t[3] ||= (e) => r("pointerDownOutside", e),
				onFocusOutside: t[4] ||= (e) => r("focusOutside", e),
				onInteractOutside: t[5] ||= (e) => r("interactOutside", e),
				onDismiss: t[6] ||= (e) => r("dismiss")
			}, {
				default: z(() => [J(R(Zg), {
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
					default: z(() => [J(R(Dg), {
						ref: R(_),
						role: "menu",
						as: e.as,
						"as-child": e.asChild,
						"aria-orientation": "vertical",
						"data-reka-menu-content": "",
						"data-state": R(rp)(R(i).open.value),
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
}), l_ = /* @__PURE__ */ V({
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
		let t = e, n = o_(), { forwardRef: r, currentElement: i } = Hd(), { CollectionItem: a } = yp(), o = /* @__PURE__ */ L(!1), s = Q(() => o.value || i.value != null && n.highlightedElement.value === i.value);
		async function c(e) {
			if (!(e.defaultPrevented || !sp(e))) {
				if (t.disabled) n.onItemLeave(e);
				else if (!n.onItemEnter(e)) {
					let t = e.currentTarget;
					n.highlightedElement.value = t, ["INPUT", "TEXTAREA"].includes(Iu()?.tagName || "") || t.focus({ preventScroll: !0 });
				}
			}
		}
		async function l(e) {
			await Jn(), !e.defaultPrevented && sp(e) && n.highlightedElement.value === i.value && !n.onItemLeave(e) && n.highlightedElement.value === i.value && (n.highlightedElement.value = void 0);
		}
		return (e, t) => (W(), K(R(a), { value: { textValue: e.textValue } }, {
			default: z(() => [J(R(Cf), Z({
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
}), u_ = /* @__PURE__ */ V({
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
		let n = e, r = t, { forwardRef: i, currentElement: a } = Hd(), o = r_(), s = o_(), c = /* @__PURE__ */ L(!1);
		async function l() {
			let e = a.value;
			if (!n.disabled && e) {
				let e = new CustomEvent(Xf, {
					bubbles: !0,
					cancelable: !0
				});
				r("select", e), await Jn(), e.defaultPrevented ? c.value = !1 : o.onClose();
			}
		}
		return (e, t) => (W(), K(l_, Z(n, {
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
				e.disabled || n && t.key === " " || R(Zf).includes(t.key) && (t.currentTarget?.click(), t.preventDefault());
			}
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), d_ = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Wd(n, r), a = t_(), { forwardRef: o, currentElement: s } = Hd();
		return lf(s), (e, t) => (W(), K(c_, Z(R(i), {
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
}), f_ = /* @__PURE__ */ V({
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
		return (e, t) => (W(), K(c_, Z(R(n), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			"disable-outside-scroll": !1,
			onDismiss: t[0] ||= (e) => R(r).onOpenChange(!1)
		}), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), p_ = /* @__PURE__ */ V({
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
		return (e, t) => (W(), K(R(bf), { present: e.forceMount || R(r).open.value }, {
			default: z(() => [R(i).modal.value ? (W(), K(d_, F(Z({ key: 0 }, {
				...e.$attrs,
				...R(n)
			})), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16)) : (W(), K(f_, F(Z({ key: 1 }, {
				...e.$attrs,
				...R(n)
			})), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), [m_, h_] = /*#__PURE__*/ Fu("MenuGroup"), g_ = /* @__PURE__ */ V({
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
		return (e, r) => (W(), K(R(Cf), Z(t, { id: R(n).id || void 0 }), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), v_ = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(hp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [y_, b_] = /*#__PURE__*/ Fu("MenuSub"), x_ = /* @__PURE__ */ V({
	__name: "MenuSub",
	props: { open: {
		type: Boolean,
		required: !1,
		default: void 0
	} },
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = yd(n, "open", t, {
			defaultValue: !1,
			passive: n.open === void 0
		}), i = t_(), a = /* @__PURE__ */ L(), o = /* @__PURE__ */ L();
		return yr((e) => {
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
		}), (e, t) => (W(), K(R(um), null, {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}));
	}
}), S_ = /* @__PURE__ */ V({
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
		let n = Wd(e, t), r = t_(), i = r_(), a = y_(), o = o_(), { forwardRef: s, currentElement: c } = Hd();
		return a.contentId ||= df(void 0, "reka-menu-sub-content"), (e, t) => (W(), K(R(bf), { present: e.forceMount || R(r).open.value }, {
			default: z(() => [J(c_, Z(R(n), {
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
					let t = e.currentTarget?.contains(e.target), n = R(np)[R(i).dir.value].includes(e.key);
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
}), C_ = /* @__PURE__ */ V({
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
		B(n.open, (e) => {
			e ? a.activeSubmenuContext.value = {
				onOpenChange: n.onOpenChange,
				trigger: i.trigger
			} : a.activeSubmenuContext.value?.trigger.value === i.trigger.value && (a.activeSubmenuContext.value = void 0);
		});
		let o = /* @__PURE__ */ L(null);
		i.triggerId ||= df(void 0, "reka-menu-sub-trigger");
		function s() {
			o.value && window.clearTimeout(o.value), o.value = null;
		}
		Wi(() => {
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
			t.disabled || i && e.key === " " || tp[r.dir.value].includes(e.key) && (n.onOpenChange(!0), await Jn(), n.content.value?.focus(), e.preventDefault());
		}
		return (e, r) => (W(), K(Qg, { "as-child": "" }, {
			default: z(() => [J(l_, Z(t, {
				id: R(i).triggerId,
				ref: (e) => {
					e && R(i)?.onTriggerChange(e?.$el);
				},
				"aria-haspopup": "menu",
				"aria-expanded": R(n).open.value,
				"aria-controls": R(i).contentId,
				"data-state": R(rp)(R(n).open.value),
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
}), [w_, T_] = /*#__PURE__*/ Fu("PopoverRoot"), E_ = /* @__PURE__ */ V({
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
		let n = e, r = t, { modal: i } = /* @__PURE__ */ hn(n), a = yd(n, "open", r, {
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
			triggerElement: /* @__PURE__ */ L(),
			hasCustomAnchor: /* @__PURE__ */ L(!1)
		}), (e, t) => (W(), K(R(um), null, {
			default: z(() => [H(e.$slots, "default", {
				open: R(a),
				close: () => a.value = !1
			})]),
			_: 3
		}));
	}
}), D_ = /* @__PURE__ */ V({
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
		Hd();
		let n = w_();
		return zi(() => {
			n.hasCustomAnchor.value = !0;
		}), Wi(() => {
			n.hasCustomAnchor.value = !1;
		}), (e, n) => (W(), K(R(dm), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), O_ = /* @__PURE__ */ V({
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
		return Hd(), (e, n) => (W(), K(R(kg), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), k_ = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Ud(rd(n, "trapFocus", "disableOutsidePointerEvents")), { forwardRef: a } = Hd(), o = w_();
		return zd(), (e, t) => (W(), K(R(Yf), {
			"as-child": "",
			loop: "",
			trapped: e.trapFocus,
			onMountAutoFocus: t[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: t[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: z(() => [J(R(Ff), {
				"as-child": "",
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				onPointerDownOutside: t[0] ||= (e) => r("pointerDownOutside", e),
				onInteractOutside: t[1] ||= (e) => r("interactOutside", e),
				onEscapeKeyDown: t[2] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: t[3] ||= (e) => r("focusOutside", e),
				onDismiss: t[4] ||= (e) => R(o).onOpenChange(!1)
			}, {
				default: z(() => [J(R(Dg), Z(R(i), {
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
}), A_ = /* @__PURE__ */ V({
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
		let n = e, r = t, i = w_(), a = /* @__PURE__ */ L(!1);
		jd(!0);
		let o = Wd(n, r), { forwardRef: s, currentElement: c } = Hd();
		return lf(c), (e, t) => (W(), K(k_, Z(R(o), {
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
}), j_ = /* @__PURE__ */ V({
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
		let n = e, r = t, i = w_(), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(!1), s = Wd(n, r);
		return (e, t) => (W(), K(k_, Z(R(s), {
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
}), M_ = /* @__PURE__ */ V({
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
		let n = e, r = t, i = w_(), a = Wd(n, r), { forwardRef: o } = Hd();
		return i.contentId ||= df(void 0, "reka-popover-content"), (e, t) => (W(), K(R(bf), { present: e.forceMount || R(i).open.value }, {
			default: z(() => [R(i).modal.value ? (W(), K(A_, Z({ key: 0 }, R(a), { ref: R(o) }), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16)) : (W(), K(j_, Z({ key: 1 }, R(a), { ref: R(o) }), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), N_ = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(hp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), P_ = /* @__PURE__ */ V({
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
		let t = e, n = w_(), { forwardRef: r, currentElement: i } = Hd();
		return n.triggerId ||= df(void 0, "reka-popover-trigger"), Bi(() => {
			n.triggerElement.value = i.value;
		}), (e, i) => (W(), K($i(R(n).hasCustomAnchor.value ? R(Cf) : R(dm)), { "as-child": "" }, {
			default: z(() => [J(R(Cf), {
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
}), [F_, I_] = /*#__PURE__*/ Fu("DropdownMenuRoot"), L_ = /* @__PURE__ */ V({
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
		Hd();
		let i = yd(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), a = /* @__PURE__ */ L(), { modal: o, dir: s } = /* @__PURE__ */ hn(n), c = Fd(s);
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
		}), (e, t) => (W(), K(R(a_), {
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
}), R_ = /* @__PURE__ */ V({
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
		Hd();
		let r = F_(), i = /* @__PURE__ */ L(!1);
		function a(e) {
			e.defaultPrevented || (i.value || setTimeout(() => {
				r.triggerElement.value?.focus();
			}, 0), i.value = !1, e.preventDefault());
		}
		return r.contentId ||= df(void 0, "reka-dropdown-menu-content"), (e, t) => (W(), K(R(p_), Z(R(n), {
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
}), z_ = /* @__PURE__ */ V({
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
		let n = e, r = Id(t);
		return Hd(), (e, t) => (W(), K(R(u_), F(Y({
			...n,
			...R(r)
		})), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), B_ = /* @__PURE__ */ V({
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
		return Hd(), (e, n) => (W(), K(R(g_), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), V_ = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(v_), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), H_ = /* @__PURE__ */ V({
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
		let n = e, r = yd(n, "open", t, {
			passive: n.open === void 0,
			defaultValue: n.defaultOpen ?? !1
		});
		return Hd(), (e, t) => (W(), K(R(x_), {
			open: R(r),
			"onUpdate:open": t[0] ||= (e) => /* @__PURE__ */ an(r) ? r.value = e : null
		}, {
			default: z(() => [H(e.$slots, "default", { open: R(r) })]),
			_: 3
		}, 8, ["open"]));
	}
}), U_ = /* @__PURE__ */ V({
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
		return Hd(), (e, t) => (W(), K(R(S_), Z(R(n), { style: {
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
}), W_ = /* @__PURE__ */ V({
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
		return Hd(), (e, n) => (W(), K(R(C_), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), G_ = /* @__PURE__ */ V({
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
		let t = e, n = F_(), { forwardRef: r, currentElement: i } = Hd();
		return Bi(() => {
			n.triggerElement = i;
		}), n.triggerId ||= df(void 0, "reka-dropdown-menu-trigger"), (e, i) => (W(), K(R(Qg), { "as-child": "" }, {
			default: z(() => [J(R(Cf), {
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
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : Mu(e, t);
}
function X_(e) {
	return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
//#endregion
//#region ../../crm/frontend/node_modules/reka-ui/dist/Select/SelectRoot.js
var Z_ = ["value"], [Q_, $_] = /*#__PURE__*/ Fu("SelectRoot"), ev = /* @__PURE__ */ V({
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
		let n = e, r = t, { required: i, disabled: a, multiple: o, dir: s } = /* @__PURE__ */ hn(n), c = yd(n, "modelValue", r, {
			defaultValue: n.defaultValue ?? (o.value ? [] : void 0),
			passive: n.modelValue === void 0,
			deep: !0
		}), l = yd(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), u = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(), f = /* @__PURE__ */ L({
			x: 0,
			y: 0
		}), p = Q(() => o.value && Array.isArray(c.value) ? c.value?.length === 0 : Ru(c.value));
		yp({ isProvider: !0 });
		let m = Fd(s), h = Vd(u), g = /* @__PURE__ */ L(/* @__PURE__ */ new Set()), _ = Q(() => Array.from(g.value).map((e) => e.value).join(";"));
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
		}), (e, t) => (W(), K(R(um), null, {
			default: z(() => [H(e.$slots, "default", {
				modelValue: R(c),
				open: R(l)
			}), R(h) && e.name ? (W(), K(tv, {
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
				default: z(() => [R(Ru)(R(c)) ? (W(), G("option", {
					key: 0,
					value: e.nullableValue
				}, null, 8, Z_)) : X("v-if", !0), (W(!0), G(U, null, ra(Array.from(g.value), (e) => (W(), G("option", Z({ key: e.value ?? "" }, { ref_for: !0 }, e), null, 16))), 128))]),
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
}), tv = /* @__PURE__ */ V({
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
		let t = e, n = /* @__PURE__ */ L(), r = Q_();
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
		return (e, r) => (W(), K(R(bp), { "as-child": "" }, {
			default: z(() => [q("select", Z({
				ref_key: "selectElement",
				ref: n
			}, t, { onInput: i }), [H(e.$slots, "default")], 16)]),
			_: 3
		}));
	}
}), nv = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(Dg), Z(R(t), { style: {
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
}), rv = {
	onViewportChange: () => {},
	itemTextRefCallback: () => {},
	itemRefCallback: () => {}
}, [iv, av] = /*#__PURE__*/ Fu("SelectContent"), ov = /* @__PURE__ */ V({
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
		zd(), jd(n.bodyLock);
		let { CollectionSlot: a, getItems: o } = yp(), s = /* @__PURE__ */ L();
		lf(s);
		let { search: c, handleTypeaheadSearch: l } = hf(), u = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(), f = /* @__PURE__ */ L(), p = /* @__PURE__ */ L(!1), m = /* @__PURE__ */ L(!1), h = /* @__PURE__ */ L(!1);
		function g() {
			d.value && s.value && ip([d.value, s.value]);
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
				setTimeout(() => ip(t)), e.preventDefault();
			}
		}
		let b = Ud(Q(() => n.position === "popper" ? n : {}).value);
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
		}), (e, t) => (W(), K(R(a), null, {
			default: z(() => [J(R(Yf), {
				"as-child": "",
				onMountAutoFocus: t[6] ||= Ul(() => {}, ["prevent"]),
				onUnmountAutoFocus: t[7] ||= (e) => {
					r("closeAutoFocus", e), !e.defaultPrevented && (R(i).triggerElement.value?.focus({ preventScroll: !0 }), e.preventDefault());
				}
			}, {
				default: z(() => [J(R(Ff), {
					"as-child": "",
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onFocusOutside: t[2] ||= Ul(() => {}, ["prevent"]),
					onDismiss: t[3] ||= (e) => R(i).onOpenChange(!1),
					onEscapeKeyDown: t[4] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: t[5] ||= (e) => r("pointerDownOutside", e)
				}, {
					default: z(() => [(W(), K($i(e.position === "popper" ? nv : lv), Z({
						...e.$attrs,
						...R(b)
					}, {
						id: R(i).contentId,
						ref: (e) => {
							if (!e) return;
							let t = R(dd)(e);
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
}), [sv, cv] = /*#__PURE__*/ Fu("SelectItemAlignedPosition"), lv = /* @__PURE__ */ V({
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
		let n = e, r = t, { getItems: i } = yp(), a = Q_(), o = iv(), s = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(!0), l = /* @__PURE__ */ L(), { forwardRef: u, currentElement: d } = Hd(), { viewport: f, selectedItem: p, selectedItemText: m, focusSelectedItem: h } = o;
		function g() {
			if (a.triggerElement.value && a.valueElement.value && l.value && d.value && f?.value && p?.value && m?.value) {
				let e = a.triggerElement.value.getBoundingClientRect(), t = d.value.getBoundingClientRect(), n = a.valueElement.value.getBoundingClientRect(), o = m.value.getBoundingClientRect();
				if (a.dir.value !== "rtl") {
					let r = o.left - t.left, i = n.left - r, a = e.left - i, s = e.width + a, c = Math.max(s, t.width), u = window.innerWidth - 10, d = Pu(i, 10, Math.max(10, u - c));
					l.value.style.minWidth = `${s}px`, l.value.style.left = `${d}px`;
				} else {
					let r = t.right - o.right, i = window.innerWidth - n.right - r, a = window.innerWidth - e.right - i, s = e.width + a, c = Math.max(s, t.width), u = window.innerWidth - 10, d = Pu(i, 10, Math.max(10, u - c));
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
		return vd(a.triggerElement, () => {
			g();
		}), cv({
			contentWrapper: l,
			shouldExpandOnScrollRef: s,
			onScrollButtonChange: v
		}), (e, t) => (W(), G("div", {
			ref_key: "contentWrapperElement",
			ref: l,
			style: N({
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: _.value
			})
		}, [J(R(Cf), Z({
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
}), uv = /* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "SelectProvider",
	props: { context: {
		type: Object,
		required: !0
	} },
	setup(e) {
		return $_(e.context), av(rv), (e, t) => H(e.$slots, "default");
	}
}), dv = { key: 1 }, fv = /* @__PURE__ */ V({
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
		let n = e, r = Wd(n, t), i = Q_(), a = /* @__PURE__ */ L();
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
		}), Wi(u), (e, t) => s.value || c.value || o.value?.present ? (W(), K(R(bf), {
			key: 0,
			ref_key: "presenceRef",
			ref: o,
			present: s.value
		}, {
			default: z(() => [J(ov, F(Y({
				...R(r),
				...e.$attrs
			})), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"])) : a.value ? (W(), G("div", dv, [(W(), K(Ir, { to: a.value }, [J(uv, { context: R(i) }, {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 8, ["context"])], 8, ["to"]))])) : X("v-if", !0);
	}
}), [pv, mv] = /*#__PURE__*/ Fu("SelectItem"), hv = /* @__PURE__ */ V({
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
		let n = e, r = t, { disabled: i } = /* @__PURE__ */ hn(n), a = Q_(), o = iv(), { forwardRef: s, currentElement: c } = Hd(), { CollectionItem: l } = yp(), u = Q(() => J_(a.modelValue?.value, n.value, a.by)), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(n.textValue ?? ""), p = df(void 0, "reka-select-item-text");
		async function m(e) {
			e.defaultPrevented || Lu("select.select", h, {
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
			await Jn(), !e.defaultPrevented && e.currentTarget === Iu() && o.onItemLeave?.();
		}
		async function v(e) {
			await Jn(), !e.defaultPrevented && (o.searchRef?.value === "" || e.key !== " ") && (q_.includes(e.key) && m(e), e.key === " " && e.preventDefault());
		}
		if (n.value === "") throw Error("A <SelectItem /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
		return Bi(() => {
			c.value && o.itemRefCallback(c.value, n.value, n.disabled);
		}), mv({
			value: n.value,
			disabled: i,
			textId: p,
			isSelected: u,
			onItemTextChange: (e) => {
				f.value = ((f.value || e?.textContent) ?? "").trim();
			}
		}), (e, t) => (W(), K(R(l), { value: { textValue: f.value } }, {
			default: z(() => [J(R(Cf), {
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
}), gv = /* @__PURE__ */ V({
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
		return (e, r) => R(n).isSelected.value ? (W(), K(R(Cf), Z({
			key: 0,
			"aria-hidden": "true"
		}, t), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16)) : X("v-if", !0);
	}
}), _v = /* @__PURE__ */ V({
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
		let t = e, n = Q_(), r = iv(), i = pv(), { forwardRef: a, currentElement: o } = Hd(), s = Q(() => ({
			value: i.value,
			disabled: i.disabled.value,
			textContent: o.value?.textContent ?? i.value?.toString() ?? ""
		}));
		return Bi(() => {
			o.value && (i.onItemTextChange(o.value), r.itemTextRefCallback(o.value, i.value, i.disabled.value), n.onOptionAdd(s.value));
		}), Wi(() => {
			n.onOptionRemove(s.value);
		}), (e, n) => (W(), K(R(Cf), Z({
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
}), vv = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(hp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), yv = /* @__PURE__ */ V({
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
		let t = e, n = Q_(), { forwardRef: r, currentElement: i } = Hd(), a = Q(() => n.disabled?.value || t.disabled);
		n.contentId ||= df(void 0, "reka-select-content"), Bi(() => {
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
		return (e, t) => (W(), K(R(dm), {
			"as-child": "",
			reference: e.reference
		}, {
			default: z(() => [J(R(Cf), {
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
				"data-placeholder": R(X_)(R(n).modelValue?.value) ? "" : void 0,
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
					!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && t && e.key === " " || (R(c)(e.key, R(o)()), R(K_).includes(e.key) && (u(), e.preventDefault()));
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
}), bv = /* @__PURE__ */ V({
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
		let t = e, { forwardRef: n, currentElement: r } = Hd(), i = Q_();
		Bi(() => {
			i.valueElement = r;
		});
		let a = Q(() => {
			let e = [], t = Array.from(i.optionsSet.value), n = (e) => t.find((t) => J_(e, t.value, i.by));
			return e = Array.isArray(i.modelValue.value) ? i.modelValue.value.map((e) => n(e)?.textContent ?? "") : [n(i.modelValue.value)?.textContent ?? ""], e.filter(Boolean);
		}), o = Q(() => a.value.length ? a.value.join(", ") : t.placeholder);
		return (e, r) => (W(), K(R(Cf), {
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
}), xv = /* @__PURE__ */ V({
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
		let t = e, { nonce: n } = /* @__PURE__ */ hn(t), r = qg(n), i = iv(), a = i.position === "item-aligned" ? sv() : void 0, { forwardRef: o, currentElement: s } = Hd();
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
		return (e, n) => (W(), G(U, null, [J(R(Cf), Z({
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
		}, 16), J(R(Cf), {
			as: "style",
			nonce: R(r)
		}, {
			default: z(() => n[0] ||= [fs(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-select-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-select-viewport]::-webkit-scrollbar { display: none; } ")]),
			_: 1,
			__: [0]
		}, 8, ["nonce"])], 64));
	}
}), [Sv, Cv] = /*#__PURE__*/ Fu("SwitchRoot"), wv = /* @__PURE__ */ V({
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
		let n = e, r = t, { disabled: i } = /* @__PURE__ */ hn(n), a = yd(n, "modelValue", r, {
			defaultValue: n.defaultValue ?? n.falseValue,
			passive: n.modelValue === void 0
		}), o = Q(() => a.value === n.trueValue);
		function s() {
			i.value || (a.value = o.value ? n.falseValue : n.trueValue);
		}
		let { forwardRef: c, currentElement: l } = Hd(), u = Vd(l), d = Gd(), f = Q(() => n.id && l.value ? document.querySelector(`[for="${n.id}"]`)?.innerText : void 0);
		return Cv({
			checked: o,
			toggleCheck: s,
			disabled: i
		}), (e, t) => (W(), G(U, null, [J(R(Cf), Z({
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
		]), R(u) && e.name ? (W(), K(R(Sp), Z({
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
}), Tv = /* @__PURE__ */ V({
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
		return Hd(), (e, n) => (W(), K(R(Cf), {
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
}), Ev = /* @__PURE__ */ V({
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
		return Hd(), (e, n) => (W(), K(R(kg), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [Dv, Ov] = /*#__PURE__*/ Fu("TooltipProvider"), kv = /* @__PURE__ */ V({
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
		Hd();
		let c = /* @__PURE__ */ L(!0), l = /* @__PURE__ */ L(!1), { start: u, stop: d } = sd(() => {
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
		}), (e, t) => H(e.$slots, "default");
	}
}), Av = "tooltip.open", [jv, Mv] = /*#__PURE__*/ Fu("TooltipRoot"), Nv = /* @__PURE__ */ V({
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
		Hd();
		let i = Dv(), a = Q(() => n.disableHoverableContent ?? i.disableHoverableContent.value), o = Q(() => n.disableClosingTrigger ?? i.disableClosingTrigger.value), s = Q(() => n.disabled ?? i.disabled.value), c = Q(() => n.delayDuration ?? i.delayDuration.value), l = Q(() => n.ignoreNonKeyboardFocus ?? i.ignoreNonKeyboardFocus.value), u = yd(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		});
		B(u, (e) => {
			i.onClose && (e ? (i.onOpen(), document.dispatchEvent(new CustomEvent(Av))) : i.onClose());
		});
		let d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(), p = Q(() => u.value ? d.value ? "delayed-open" : "instant-open" : "closed"), { start: m, stop: h } = sd(() => {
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
		}), (e, t) => (W(), K(R(um), null, {
			default: z(() => [H(e.$slots, "default", { open: R(u) })]),
			_: 3
		}));
	}
}), Pv = /* @__PURE__ */ V({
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
		let n = e, r = t, i = jv(), a = Dv(), { forwardRef: o, currentElement: s } = Hd(), c = Q(() => n.ariaLabel || s.value?.textContent), l = Q(() => {
			let { ariaLabel: e, ...t } = n;
			return kd(t, a.content.value ?? {}, {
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
			fd(window, "scroll", (e) => {
				e.target?.contains(i.trigger.value) && i.onClose();
			}, { capture: !0 }), fd(window, Av, i.onClose);
		}), (e, t) => (W(), K(R(Ff), {
			"as-child": "",
			"disable-outside-pointer-events": !1,
			onEscapeKeyDown: t[0] ||= (e) => r("escapeKeyDown", e),
			onPointerDownOutside: t[1] ||= (e) => {
				R(i).disableClosingTrigger.value && R(i).trigger.value?.contains(e.target) && e.preventDefault(), r("pointerDownOutside", e);
			},
			onFocusOutside: t[2] ||= Ul(() => {}, ["prevent"]),
			onDismiss: t[3] ||= (e) => R(i).onClose()
		}, {
			default: z(() => [J(R(Dg), Z({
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
				default: z(() => [H(e.$slots, "default"), J(R(bp), {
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
}), Fv = /* @__PURE__ */ V({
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
		let t = Ud(e), { forwardRef: n, currentElement: r } = Hd(), { trigger: i, onClose: a } = jv(), o = Dv(), { isPointerInTransit: s, onPointerExit: c } = Kd(i, r);
		return o.isPointerInTransitRef = s, c(() => {
			a();
		}), (e, r) => (W(), K(Pv, Z({ ref: R(n) }, R(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Iv = /* @__PURE__ */ V({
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
		let n = e, r = t, i = jv(), a = Wd(n, r), { forwardRef: o } = Hd();
		return (e, t) => (W(), K(R(bf), { present: e.forceMount || R(i).open.value }, {
			default: z(() => [(W(), K($i(R(i).disableHoverableContent.value ? Pv : Fv), Z({ ref: R(o) }, R(a)), {
				default: z(() => [H(e.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), Lv = /* @__PURE__ */ V({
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
		return (e, n) => (W(), K(R(hp), F(Y(t)), {
			default: z(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Rv = /* @__PURE__ */ V({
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
		let { forwardRef: i, currentElement: a } = Hd(), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L(!1), c = Q(() => n.disabled.value ? {} : {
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
		return (e, r) => (W(), K(R(dm), {
			"as-child": "",
			reference: e.reference
		}, {
			default: z(() => [J(R(Cf), Z({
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
function zv(e, t) {
	typeof window > "u" || B(() => un(e), async (e) => {
		e && (await Jn(), requestAnimationFrame(() => {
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
	let t = hr(Vv, void 0);
	return Q(() => un(e) ?? un(t));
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
	let t = Q(() => Uv.resolve(e.to));
	return {
		route: t,
		href: Q(() => t.value.href),
		isActive: Q(() => !1),
		isExactActive: Q(() => !1),
		navigate(t) {
			if (!(t && Kv(t))) return t?.preventDefault(), Uv[e.replace ? "replace" : "push"](e.to);
		}
	};
}
var Jv = /* @__PURE__ */ V({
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
		return () => $("a", {
			...n,
			href: r.href.value,
			onClick: r.navigate
		}, t.default?.());
	}
}), Yv = /*@__PURE__*/ V({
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
			style: N(i.value)
		}, null, 6));
	}
}), Xv = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Zv = /*#__PURE__*/ Xv(Yv, [["__scopeId", "data-v-5510a585"]]), Qv = {
	key: 1,
	"data-slot": "bubble",
	class: "rounded-4 bg-surface-gray-10 px-2 py-1 text-xs text-ink-base shadow-xl"
}, $v = /* @__PURE__ */ V({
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
		return (n, r) => (W(), K(R(Lv), { to: R(t) }, {
			default: z(() => [J(R(Iv), {
				"data-slot": "content",
				side: e.side,
				"side-offset": e.offset,
				class: "z-[100]"
			}, {
				default: z(() => [e.bare ? H(n.$slots, "content", { key: 0 }) : (W(), G("div", Qv, [H(n.$slots, "content", {}, () => [fs(I(e.text), 1)])])), J(R(Ev), {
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
function ey(e) {
	return typeof e == "string" && e.startsWith("lucide-");
}
function ty(e) {
	return typeof e != "string" || !e || e.startsWith("lucide-") ? !1 : !/[a-zA-Z0-9]/.test(e);
}
function ny(e, t, n) {
	typeof n != "string" || !n || ey(n) || ty(n);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/composables/useSlotTick.ts
var ry = /* @__PURE__ */ new WeakMap();
function iy() {
	let e = Ss();
	if (!e) return /* @__PURE__ */ on(0);
	let t = ry.get(e);
	if (t) return t;
	let n = /* @__PURE__ */ on(0);
	return Vi(() => {
		n.value++;
	}), ry.set(e, n), n;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/composables/useReactiveSlots.ts
function ay() {
	let e = ya(), t = iy();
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
var oy = {
	type: [
		String,
		Object,
		Function
	],
	default: void 0
}, sy = /* @__PURE__ */ V({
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
		icon: oy,
		iconLeft: oy,
		iconRight: oy,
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
		let r = ay();
		yr(() => {
			ny("Button", "icon", e.icon), ny("Button", "iconLeft", e.iconLeft), ny("Button", "iconRight", e.iconRight);
		});
		let i = Q(() => e.disabled || e.loading), a = Q(() => !!e.tooltip?.length), o = Dv(null), s = Q(() => r.default), c = Q(() => {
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
			return e ? typeof e == "string" ? e.startsWith("lucide-") ? $("span", {
				class: [e, d.value],
				"aria-hidden": "true"
			}) : null : $(e, { class: u.value }) : null;
		}
		function g() {
			return e.loading ? $(Zv, { class: {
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
			let d = $(Nv, null, { default: () => [$(Rv, { asChild: !0 }, { default: () => u }), $($v, { text: e.tooltip })] });
			return o ? d : $(kv, null, { default: () => d });
		};
	}
}), cy = ["data-position"], ly = { class: "bg-surface-elevation-1 px-4 pb-6 pt-5 sm:px-6" }, uy = { class: "flex" }, dy = { class: "w-full flex-1" }, fy = {
	key: 0,
	class: "mb-6 flex items-center justify-between"
}, py = { class: "flex items-center space-x-2 flex-1" }, my = {
	key: 0,
	class: "text-2xl-semibold leading-6 text-ink-gray-8"
}, hy = { class: "text-p-base text-ink-gray-7" }, gy = {
	key: 0,
	"data-slot": "actions",
	class: "px-4 pb-7 pt-4 sm:px-6"
}, _y = /*#__PURE__*/ Xv(/* @__PURE__ */ V({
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
		let n = e, r = t, i = Hv(), a = ay(), o = Q(() => n.dismissible !== !1), s = Q(() => ({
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
		let u = Q(() => typeof n.icon == "string" && ey(n.icon) ? n.icon : null), d = Q(() => n.icon && typeof n.icon != "string" ? n.icon : null), f = Q(() => !!(u.value || d.value));
		yr(() => {
			typeof n.icon == "string" ? ny("Dialog", "icon", n.icon) : n.icon && n.icon;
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
		zv(c, () => x.value?.$el);
		function S(e) {
			e.target?.querySelector("[autofocus]") && e.preventDefault();
		}
		return (e, t) => (W(), K(R(Df), {
			open: c.value,
			"onUpdate:open": t[3] ||= (e) => c.value = e
		}, {
			default: z(() => [J(R(gp), { to: R(i) }, {
				default: z(() => [J(R(mp), {
					class: "fixed inset-0 z-50 bg-black-overlay-200 dark:bg-black-overlay-700 dialog-overlay outline-none",
					"data-dialog": n.title,
					onAfterLeave: t[0] ||= (t) => e.$emit("after-leave")
				}, null, 8, ["data-dialog"]), q("div", { class: P(["fixed inset-0 z-50 overflow-y-auto dialog-scroll-container", { "pointer-events-none": !c.value }]) }, [q("div", {
					class: P(["flex min-h-screen flex-col items-center px-4 py-4 text-center", g.value]),
					style: N(_.value),
					"data-position": n.position
				}, [J(R(dp), {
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
					}, void 0, !0) : (W(), G(U, { key: 1 }, [q("div", ly, [q("div", uy, [q("div", dy, [b.value ? (W(), G("div", fy, [q("div", py, [f.value ? (W(), G("div", {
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
					}, null, 8, ["class"]))], 2)) : X("", !0), J(R(_p), {
						as: "header",
						class: "flex-1"
					}, {
						default: z(() => [H(e.$slots, "title", { close: l }, () => [n.title ? (W(), G("h3", my, I(n.title), 1)) : X("", !0)], !0)]),
						_: 3
					})]), n.showCloseButton ? (W(), K(R(Of), {
						key: 0,
						"as-child": ""
					}, {
						default: z(() => [J(R(sy), {
							variant: "ghost",
							label: "Close"
						}, {
							icon: z(() => [...t[4] ||= [q("span", { class: "lucide-x size-4 text-ink-gray-9" }, null, -1)]]),
							_: 1
						})]),
						_: 1
					})) : X("", !0)])) : X("", !0), H(e.$slots, "default", { close: l }, () => [n.message ? (W(), K(R(fp), {
						key: 0,
						"as-child": ""
					}, {
						default: z(() => [q("p", hy, I(n.message), 1)]),
						_: 1
					})) : X("", !0)], !0)])])]), v.value.length || e.$slots.actions ? (W(), G("div", gy, [H(e.$slots, "actions", F(Y({
						close: l,
						actions: v.value
					})), () => [q("div", { class: P(y.value ? "" : "flex justify-end gap-2") }, [(W(!0), G(U, null, ra(v.value, (e) => (W(), K(R(sy), Z({
						key: e.label,
						class: y.value ? "w-full" : "",
						disabled: e.disabled
					}, { ref_for: !0 }, e), {
						default: z(() => [fs(I(e.label), 1)]),
						_: 2
					}, 1040, ["class", "disabled"]))), 128))], 2)], !0)])) : X("", !0)], 64)), n.showCloseButton && !b.value && !n.bare ? (W(), K(R(Of), {
						key: 2,
						"as-child": ""
					}, {
						default: z(() => [J(R(sy), {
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
				}, 8, ["class"])], 14, cy)], 2)]),
				_: 3
			}, 8, ["to"])]),
			_: 3
		}, 8, ["open"]));
	}
}), [["__scopeId", "data-v-83aeaf30"]]);
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/useId.ts
function vy() {
	return "frappe-ui-" + ei();
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/resolvePropValue.ts
function yy(e, t, n, r) {
	return t !== void 0 && Object.prototype.hasOwnProperty.call(e, t) ? e[t] : (by(e, t, n, r), e[n]);
}
function by(e, t, n, { component: r, prop: i }) {}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/errorLines.ts
function xy(e) {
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
function Sy(e, t = {}) {
	let n = vy(), r = Q(() => e.id ?? n), i = Q(() => `${r.value}-label`), a = Q(() => `${r.value}-description`), o = Q(() => `${r.value}-error`), s = Q(() => xy(e.error)), c = Q(() => s.value.length > 0), l = Q(() => !!e.description && !c.value), u = iy(), d = Q(() => (u.value, l.value || !!t.hasDescriptionSlot?.())), f = Q(() => {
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
var Cy = /* @__PURE__ */ V({
	__name: "RequiredIndicator",
	props: { required: { type: Boolean } },
	setup(e) {
		return (t, n) => e.required ? (W(), G(U, { key: 0 }, [n[0] ||= q("span", {
			class: "text-ink-red-5 select-none",
			"aria-hidden": "true"
		}, "*", -1), n[1] ||= q("span", { class: "sr-only" }, "(required)", -1)], 64)) : X("", !0);
	}
}), wy = ["id", "for"], Ty = /* @__PURE__ */ V({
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
		}) : (W(), G(U, { key: 1 }, [fs(I(e.label) + " ", 1), J(Cy, { required: e.required }, null, 8, ["required"])], 64))], 10, wy)) : X("", !0);
	}
}), Ey = ["id"], Dy = /* @__PURE__ */ V({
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
		}, [H(t.$slots, "default", {}, () => [fs(I(e.description), 1)])], 10, Ey)) : X("", !0);
	}
}), Oy = ["id"], ky = /* @__PURE__ */ V({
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
		}, I(e.lines.join("\n")), 9, Oy)) : X("", !0);
	}
}), Ay = /* @__PURE__ */ V({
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
			style: N(e.wrapperStyle)
		}, [H(t.$slots, "default")], 6)) : H(t.$slots, "default", { key: 1 });
	}
}), jy = [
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
], My = "sm", Ny = /* @__PURE__ */ V({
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
		}, c = n, l = ay();
		ya();
		let u = ba(), d = Q(() => Object.fromEntries(Object.entries(u).filter(([e]) => e !== "class" && e !== "style"))), { inputId: f, labelId: p, descriptionId: m, errorMessageId: h, describedBy: g, hasError: _, errorLines: v, showDescription: y, dataAttrs: b } = Sy(r, {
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
			}, t = yy(a, r.size, My, i), n = yy(e, r.size, My, i), o = r.disabled ? "disabled" : r.variant;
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
		}), E = Q(() => yy(o, r.size, My, i)), D = Q(() => yy(s, r.size, My, i)), O = (e) => {
			c("update:modelValue", e);
		};
		r.debounce && (O = pu(O, r.debounce));
		let k = (e) => {
			O(e.target.value);
		};
		return (t, n) => (W(), K(Ay, {
			enabled: x.value,
			"wrapper-class": ["space-y-1.5", R(u).class],
			"wrapper-style": R(u).style
		}, {
			default: z(() => [
				r.label || t.$slots.label ? (W(), K(Ty, {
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
					style: N(x.value ? null : R(u).style)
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
					}), null, 16, jy),
					t.$slots.suffix ? (W(), G("div", {
						key: 1,
						class: P([
							"absolute inset-y-0 end-0 flex items-center",
							w.value,
							R(D)
						])
					}, [H(t.$slots, "suffix")], 2)) : X("", !0)
				], 6),
				R(y) || t.$slots.description ? (W(), K(Dy, {
					key: 1,
					id: R(m),
					description: r.description
				}, {
					default: z(() => [t.$slots.description ? H(t.$slots, "description", { key: 0 }) : X("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : X("", !0),
				R(_) ? (W(), K(ky, {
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
function Py(e, t) {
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
function Fy(e) {
	return e == null || typeof e == "boolean" ? [] : Array.isArray(e) ? e : [e];
}
function Iy(e) {
	return Fy(e).some((e) => e == null || typeof e == "boolean" ? !1 : Array.isArray(e) ? Iy(e) : typeof e == "string" ? e.trim().length > 0 : typeof e == "number" ? !0 : !as(e) || e.type === Zo ? !1 : e.type === Xo ? String(e.children ?? "").trim().length > 0 : e.type !== U || Iy(e.children));
}
function Ly(e) {
	for (let t of Fy(e)) {
		if (Array.isArray(t)) {
			let e = Ly(t);
			if (e) return e;
			continue;
		}
		if (as(t) && t.type !== Zo) {
			if (t.type === Xo) {
				if (String(t.children ?? "").trim().length > 0) return t;
				continue;
			}
			if (t.type === U) {
				let e = Ly(t.children);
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
var Ry = {
	key: 0,
	"data-slot": "item-prefix",
	class: "flex shrink-0 items-center justify-center"
}, zy = {
	"data-slot": "item-label",
	class: "min-w-0 flex-1 leading-tighter"
}, By = {
	key: 1,
	"data-slot": "item-suffix",
	class: "flex shrink-0 items-center justify-center"
}, Vy = /* @__PURE__ */ V({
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
		}, i = Q(() => yy(r, t.size, "sm", {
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
				R(Iy)(t.$slots.prefix?.()) ? (W(), G("div", Ry, [H(t.$slots, "prefix")])) : X("", !0),
				q("div", zy, [H(t.$slots, "label", {}, () => [H(t.$slots, "default")])]),
				R(Iy)(t.$slots.suffix?.()) ? (W(), G("div", By, [H(t.$slots, "suffix")])) : X("", !0)
			]),
			_: 3
		}, 8, [
			"data-size",
			"data-state",
			"data-disabled",
			"class"
		]));
	}
}), Hy = {
	key: 1,
	class: "inline-flex size-4 shrink-0 items-center justify-center text-base leading-none",
	"aria-hidden": "true"
}, Uy = /* @__PURE__ */ V({
	__name: "OptionIcon",
	props: { icon: {} },
	setup(e) {
		return (t, n) => R(ey)(e.icon) ? (W(), G("span", {
			key: 0,
			class: P([e.icon, "size-4 shrink-0 text-ink-gray-6"]),
			"aria-hidden": "true"
		}, null, 2)) : R(ty)(e.icon) ? (W(), G("span", Hy, I(e.icon), 1)) : e.icon && typeof e.icon != "string" ? (W(), K($i(e.icon), {
			key: 2,
			class: "size-4 shrink-0 text-ink-gray-6",
			"aria-hidden": "true"
		})) : X("", !0);
	}
}), Wy = ["data-state"], Gy = "overflow-hidden rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5 will-change-[opacity]", Ky = /* @__PURE__ */ V({
	__name: "PopoverPanel",
	props: { state: {} },
	setup(e) {
		return (t, n) => (W(), G("div", {
			"data-slot": "content-body",
			"data-panel": "",
			"data-motion": "instant",
			"data-state": e.state,
			class: P(Gy)
		}, [H(t.$slots, "default")], 8, Wy));
	}
}), qy = "sm", Jy = {
	component: "Select / Combobox / MultiSelect",
	prop: "size"
}, Yy = {
	xs: "min-h-6 rounded-3 px-1.5",
	sm: "min-h-7 rounded-4 px-2",
	md: "min-h-8 rounded-4 px-2.5",
	lg: "min-h-10 rounded-5 px-3"
}, Xy = {
	xs: "text-xs",
	sm: "text-base",
	md: "text-base",
	lg: "text-lg"
}, Zy = {
	xs: "min-h-6",
	sm: "min-h-7",
	md: "min-h-8",
	lg: "min-h-10"
};
function Qy(e) {
	return yy(Yy, e, qy, Jy);
}
function $y(e) {
	return yy(Xy, e, qy, Jy);
}
function eb(e) {
	return yy(Zy, e, qy, Jy);
}
function tb(e) {
	return yy(nb, e, qy, Jy);
}
var nb = {
	xs: "xs",
	sm: "sm",
	md: "md",
	lg: "lg"
};
function rb(e, t) {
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
var ib = "relative inline-flex items-center gap-2 text-left text-ink-gray-7 transition-[background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[state=open]:focus-ring", ab = "relative inline-flex items-center gap-2 text-left text-ink-gray-7 outline-none transition-[background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-within:focus-ring data-[state=open]:focus-ring", ob = "select-none rounded-4 border-0 text-base text-ink-gray-9 transition-colors duration-100 ease-out data-[disabled]:text-ink-gray-4 data-[highlighted]:bg-surface-alpha-gray-2 data-[state=checked]:bg-surface-gray-3 data-[highlighted]:data-[state=checked]:bg-surface-gray-4";
function sb(e, t) {
	let n = t.toLowerCase();
	return !n || e.label.toLowerCase().includes(n) || String(e.value).toLowerCase().includes(n);
}
function cb(e, t) {
	if (Array.isArray(e.options)) return e.options;
	let n = Array.isArray(e.items) ? "uses `items`. That key was renamed to `options` when `Autocomplete` was removed in 1.0.0 — rename it: `{ group, items }` → `{ group, options }`." : "needs an `options` array.";
	throw TypeError(`[${t}] grouped option "${e.group}" ${n}`);
}
function lb(e, t) {
	return { ...e ?? {} };
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Select/utils.ts
var ub = "__frappe_ui_select_empty__", db = {
	xs: "px-1.5",
	sm: "px-2",
	md: "px-2.5",
	lg: "px-3"
};
function fb(e) {
	return yy(db, e, "sm", {
		component: "Select",
		prop: "size"
	});
}
function pb(e, t) {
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
var mb = "relative inline-flex items-center gap-2 text-left transition-[background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[state=open]:outline-none text-ink-gray-7 data-[placeholder]:text-ink-gray-4 data-[disabled]:text-ink-gray-4", hb = { class: "grid min-w-0 text-left truncate" }, gb = ["data-width-text"], _b = {
	key: 0,
	"data-slot": "empty",
	class: "px-2 py-1.5 text-base text-ink-gray-5"
}, vb = { class: "truncate leading-tighter" }, yb = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, bb = {
	key: 0,
	"data-slot": "footer"
}, xb = /*#__PURE__*/ Xv(/* @__PURE__ */ V({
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
		let n = Ka(e, "modelValue"), r = Ka(e, "open"), i = e, a = Hv(() => i.portalTo), o = ba(), s = ay(), c = ni("trigger"), l = Q(() => i.side !== void 0 || i.align !== void 0 || i.offset !== void 0), u = Q(() => i.side ?? "bottom"), d = Q(() => i.align ?? "start"), f = Q(() => i.offset ?? 4), { inputId: p, labelId: m, descriptionId: h, errorMessageId: g, describedBy: _, hasError: v, errorLines: y, showDescription: b } = Sy(i, {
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
		}), T = Q(() => tb(i.size)), E = Q(() => eb(i.size)), D = Q(() => fb(i.size)), O = Q(() => [
			mb,
			Qy(i.size),
			$y(i.size),
			pb(i.variant, !!i.disabled)
		]);
		function k(e) {
			if (!e) return null;
			let t = typeof e == "string" ? {
				label: e,
				value: e
			} : e;
			return t.value === void 0 || t.value === null ? null : t;
		}
		let A = Q(() => (i.options || []).map(k).filter((e) => !!e)), { toInternal: j, toExternal: ee } = Py(A, ub), te = Q(() => A.value.map((e) => ({
			option: e,
			internalValue: j(e)
		})));
		function ne(e) {
			if (e === null) return;
			if (e !== "") return e;
			let t = A.value.find((e) => e.value === "");
			return t ? j(t) : e;
		}
		function re(e) {
			return e === void 0 ? null : ee(e);
		}
		let M = Q(() => n.value ?? null), ie = Q({
			get: () => ne(M.value),
			set: (e) => {
				n.value = re(e);
			}
		}), ae = Q(() => A.value.find((e) => e.value === M.value) ?? null);
		function oe() {
			n.value = null;
		}
		function se(e) {
			i.disabled && e || (r.value = e);
		}
		function ce() {
			se(!1);
		}
		function le(e) {
			c.value?.$el?.focus(e);
		}
		let ue = Q(() => ({
			open: r.value,
			disabled: !!i.disabled,
			selectedOption: ae.value,
			clear: oe,
			setOpen: se,
			close: ce
		}));
		function N(e) {
			return e === "" || e == null;
		}
		let de = Q(() => ae.value ? N(ae.value.value) && N(ae.value.label) : !1), fe = Q(() => de.value ? i.placeholder : ae.value?.label || ""), pe = Q(() => fe.value || i.placeholder);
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
				selected: e.value === M.value
			};
		}
		function _e(e, t) {
			return `${t}:${typeof e.value}:${String(e.value)}`;
		}
		return t({
			clear: oe,
			focus: le
		}), (t, n) => (W(), K(R(Ay), {
			enabled: x.value,
			"wrapper-class": ["space-y-1.5", R(o).class],
			"wrapper-style": R(o).style
		}, {
			default: z(() => [
				e.label || t.$slots.label ? (W(), K(R(Ty), {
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
				J(R(ev), Z({
					modelValue: ie.value,
					"onUpdate:modelValue": n[0] ||= (e) => ie.value = e,
					open: r.value,
					"onUpdate:open": n[1] ||= (e) => r.value = e
				}, C.value), {
					default: z(() => [J(R(yv), Z({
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
						default: z(() => [t.$slots.trigger ? (W(), G(U, { key: 0 }, [H(t.$slots, "trigger", F(Y(ue.value)), void 0, !0), q("div", {
							class: P(["pointer-events-none absolute inset-0 flex items-center overflow-hidden", D.value]),
							"aria-hidden": "true"
						}, [J(R(bv), {
							placeholder: e.placeholder,
							class: P(["max-w-full truncate leading-tighter opacity-0", { "text-ink-gray-4": de.value }])
						}, {
							default: z(() => [ae.value ? (W(), G(U, { key: 0 }, [fs(I(de.value ? e.placeholder : ae.value.label), 1)], 64)) : X("", !0)]),
							_: 1
						}, 8, ["placeholder", "class"])], 2)], 64)) : (W(), G(U, { key: 1 }, [
							ae.value && R(s)["item-prefix"] ? H(t.$slots, "item-prefix", F(Z({ key: 0 }, ge(ae.value))), void 0, !0) : ae.value?.icon ? (W(), K(Uy, {
								key: 1,
								icon: ae.value.icon
							}, null, 8, ["icon"])) : H(t.$slots, "prefix", F(Z({ key: 2 }, ue.value)), void 0, !0),
							q("div", hb, [J(R(bv), {
								placeholder: e.placeholder,
								class: P(["col-start-1 row-start-1 max-w-full truncate leading-tighter", { "text-ink-gray-4": de.value }])
							}, {
								default: z(() => [ae.value ? (W(), G(U, { key: 0 }, [fs(I(de.value ? e.placeholder : ae.value.label), 1)], 64)) : X("", !0)]),
								_: 1
							}, 8, ["placeholder", "class"]), q("span", {
								"aria-hidden": "true",
								class: "select-trigger-sizer col-start-1 row-start-1",
								"data-width-text": pe.value
							}, null, 8, gb)]),
							H(t.$slots, "suffix", F(Y(ue.value)), () => [n[2] ||= q("span", {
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
					]), J(R(vv), { to: R(a) }, {
						default: z(() => [J(R(fv), {
							"data-slot": "content",
							class: P(["z-[100] origin-[var(--reka-select-content-transform-origin)]", l.value ? "min-w-[--reka-select-trigger-width]" : null]),
							position: l.value ? "popper" : "item-aligned",
							side: u.value,
							align: d.value,
							"side-offset": f.value
						}, {
							default: z(() => [J(Ky, { class: "flex flex-col" }, {
								default: z(() => [J(R(xv), { class: "flex min-h-0 flex-col p-1" }, {
									default: z(() => [A.value.length ? (W(!0), G(U, { key: 1 }, ra(te.value, (e, r) => (W(), K(R(hv), {
										key: _e(e.option, r),
										disabled: e.option.disabled,
										value: e.internalValue,
										"data-slot": "item",
										class: P([R(ob), E.value])
									}, {
										default: z(() => [R(s).item && !he(e.option) ? (W(), K(R(_v), {
											key: 0,
											as: "div",
											class: "w-full min-w-0"
										}, {
											default: z(() => [H(t.$slots, "item", Z({ ref_for: !0 }, ge(e.option)), void 0, !0)]),
											_: 2
										}, 1024)) : (W(), K(Vy, {
											key: 1,
											size: T.value,
											selected: e.option.value === M.value,
											disabled: e.option.disabled
										}, {
											prefix: z(() => [R(s)["item-prefix"] ? H(t.$slots, "item-prefix", Z({
												key: 0,
												ref_for: !0
											}, ge(e.option)), void 0, !0) : e.option.icon ? (W(), K(Uy, {
												key: 1,
												icon: e.option.icon
											}, null, 8, ["icon"])) : X("", !0)]),
											label: z(() => [J(R(_v), {
												as: "div",
												class: "min-w-0"
											}, {
												default: z(() => [he(e.option) ? H(t.$slots, me(e.option), Z({
													key: 0,
													ref_for: !0
												}, ge(e.option)), void 0, !0) : H(t.$slots, "item-label", Z({
													key: 1,
													ref_for: !0
												}, ge(e.option)), () => [q("div", vb, I(e.option.label), 1), e.option.description ? (W(), G("div", yb, I(e.option.description), 1)) : X("", !0)], !0)]),
												_: 2
											}, 1024)]),
											suffix: z(() => [H(t.$slots, "item-suffix", Z({ ref_for: !0 }, ge(e.option)), void 0, !0), J(R(gv), { class: "ml-1 inline-flex items-center justify-center" }, {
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
									]))), 128)) : (W(), G("div", _b, [H(t.$slots, "empty", {}, () => [fs(I(e.emptyText), 1)], !0)]))]),
									_: 3
								}), t.$slots.footer ? (W(), G("div", bb, [H(t.$slots, "footer", F(Y(ue.value)), void 0, !0)])) : X("", !0)]),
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
				R(b) || t.$slots.description ? (W(), K(R(Dy), {
					key: 1,
					id: R(h),
					description: e.description
				}, {
					default: z(() => [t.$slots.description ? H(t.$slots, "description", { key: 0 }, void 0, !0) : X("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : X("", !0),
				R(v) ? (W(), K(R(ky), {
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
}), [["__scopeId", "data-v-0c2baf67"]]), Sb = [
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
], Cb = "sm", wb = /* @__PURE__ */ V({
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
		}, s = n, c = ba(), l = ay(), u = /* @__PURE__ */ L(null);
		ya();
		let { inputId: d, labelId: f, descriptionId: p, errorMessageId: m, describedBy: h, hasError: g, errorLines: _, showDescription: v, rendersDescription: y, dataAttrs: b } = Sy(r, {
			size: () => r.size,
			variant: () => r.variant,
			disabled: () => r.disabled,
			hasLabelSlot: () => !!l.label,
			hasDescriptionSlot: () => !!l.description
		}), x = Q(() => !!(r.label || l.label || y.value || g.value)), S = Q(() => Object.fromEntries(Object.entries(c).filter(([e]) => e !== "class" && e !== "style"))), C = Q(() => {
			let e = yy(a, r.size, Cb, i), t = yy(o, r.size, Cb, i), n = r.disabled ? "disabled" : r.variant;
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
		r.debounce && (w = pu(w, r.debounce));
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
		}), (t, n) => (W(), K(Ay, {
			enabled: x.value,
			"wrapper-class": ["space-y-1.5", R(c).class],
			"wrapper-style": R(c).style
		}, {
			default: z(() => [
				r.label || t.$slots.label ? (W(), K(Ty, {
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
				}), null, 16, Sb),
				R(v) || t.$slots.description ? (W(), K(Dy, {
					key: 1,
					id: R(p),
					description: r.description
				}, {
					default: z(() => [t.$slots.description ? H(t.$slots, "description", { key: 0 }) : X("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : X("", !0),
				R(g) ? (W(), K(ky, {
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
}), Tb = { class: "inline-flex items-center gap-2 rounded-4 transition" }, Eb = [
	"disabled",
	"id",
	"checked",
	"indeterminate",
	"required",
	"aria-required",
	"aria-invalid",
	"aria-errormessage",
	"aria-describedby"
], Db = {
	key: 0,
	class: "ps-[1.35rem] mt-1"
}, Ob = /* @__PURE__ */ V({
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
		let l = ay(), { inputId: u, labelId: d, descriptionId: f, errorMessageId: p, describedBy: m, hasError: h, errorLines: g, showDescription: _, rendersDescription: v, dataAttrs: y } = Sy(n, {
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
			style: N(R(i).style),
			onClick: S
		}, [q("div", Tb, [q("input", Z({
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
		}, { onChange: c }), null, 16, Eb), n.label || t.$slots.label ? (W(), K(Ty, {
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
		])) : X("", !0)]), R(_) || R(h) || t.$slots.description ? (W(), G("div", Db, [R(_) || t.$slots.description ? (W(), K(Dy, {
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
		])) : X("", !0), R(h) ? (W(), K(ky, {
			key: 1,
			id: R(p),
			lines: R(g)
		}, null, 8, ["id", "lines"])) : X("", !0)])) : X("", !0)], 6));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/shared/selection/createItemSlotRender.ts
function kb(e) {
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
var Ab = "__frappe_ui_combobox_empty__:";
function jb(e) {
	return typeof e == "object" && !!e && "group" in e;
}
function Mb(e) {
	return e.type === "custom";
}
function Nb(e) {
	return e.type === "option";
}
function Pb(e) {
	return e ? typeof e == "string" ? {
		type: "option",
		label: e,
		value: e,
		resolvedSlots: {}
	} : e.type === "custom" ? {
		...e,
		type: "custom",
		resolvedSlots: lb(e.slots, "Combobox")
	} : e.value === void 0 || e.value === null ? null : {
		...e,
		type: "option",
		resolvedSlots: lb(e.slots, "Combobox")
	} : null;
}
function Fb(e) {
	let t = [], n = [], r = () => {
		n.length && (t.push({
			key: `__ungrouped__${t.length}`,
			group: "",
			hideLabel: !0,
			options: n
		}), n = []);
	};
	return e.forEach((e, i) => {
		if (jb(e)) {
			r();
			let n = cb(e, "Combobox").map(Pb).filter((e) => !!e);
			if (!n.length) return;
			t.push({
				key: e.key ?? `group-${i}`,
				group: e.group,
				hideLabel: e.hideLabel,
				options: n
			});
			return;
		}
		let a = Pb(e);
		a && n.push(a);
	}), r(), t;
}
function Ib(e, t) {
	return sb(e, t);
}
function Lb(e, t) {
	return !e.condition || e.condition(zb(t));
}
function Rb(e, t) {
	return e.condition || !t ? !0 : e.label.toLowerCase().includes(t.toLowerCase());
}
function zb(e) {
	return { query: e };
}
var Bb = "min-w-0 flex-1 border-0 bg-transparent p-0 text-ink-gray-8 outline-none ring-0 placeholder:text-ink-gray-4 focus:border-0 focus:outline-none focus:ring-0", Vb = {
	key: 0,
	"data-slot": "loading",
	class: "flex items-center gap-2 px-2 py-1.5 text-base text-ink-gray-5"
}, Hb = {
	key: 0,
	"data-slot": "empty",
	class: "px-2 py-1.5 text-base text-ink-gray-5"
}, Ub = {
	key: 3,
	class: "min-w-0"
}, Wb = { class: "truncate leading-tighter" }, Gb = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, Kb = /*#__PURE__*/ Xv(/* @__PURE__ */ V({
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
		let n = e, r = t, i = kb("ComboboxItemSlotRender");
		function a(e) {
			return Nb(e) && e.value === n.model;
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
			return Nb(e) ? e.value : e.key;
		}
		let { toInternal: d } = Py(() => n.allSelectableOptions, Ab);
		function f(e) {
			return Nb(e) ? d(e) : e.key;
		}
		function p(e) {
			return Nb(e) ? `${e.label} ${e.value}`.trim() : e.label;
		}
		function m(e, t) {
			Mb(e) && r("selectCustom", e, t);
		}
		return (t, n) => (W(), K(R(Jg), { class: "flex max-h-60 flex-col overflow-auto p-1" }, {
			default: z(() => [e.loading ? (W(), G("div", Vb, [J(R(Zv), { class: "size-4" }), n[0] ||= q("span", null, "Loading...", -1)])) : (W(), G(U, { key: 1 }, [e.showEmpty ? (W(), G("div", Hb, [e.slotFns.empty ? (W(), K($i(R(i)), {
				key: 0,
				render: e.slotFns.empty,
				"slot-props": { query: e.query }
			}, null, 8, ["render", "slot-props"])) : (W(), G(U, { key: 1 }, [fs(I(e.emptyText), 1)], 64))])) : (W(!0), G(U, { key: 1 }, ra(e.groups, (t, r) => (W(), K(R(Bg), {
				key: l(t, r),
				"data-slot": "group",
				class: "flex flex-col"
			}, {
				default: z(() => [t.group && !t.hideLabel ? (W(), K(R(Wg), {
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
				}, 1024)) : X("", !0), (W(!0), G(U, null, ra(t.options, (t) => (W(), K(R(Hg), {
					key: u(t),
					value: f(t),
					disabled: t.disabled,
					"text-value": p(t),
					"data-slot": "item",
					"data-size": e.size,
					"data-state": R(Nb)(t) ? a(t) ? "checked" : "unchecked" : void 0,
					class: P([R(ob), R(eb)(e.size)]),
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
					}, null, 8, ["render", "slot-props"])) : (W(), K(Vy, {
						key: 2,
						size: R(tb)(e.size),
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
						}, null, 8, ["render", "slot-props"])) : t.icon ? (W(), K(Uy, {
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
						}, null, 8, ["render", "slot-props"])) : (W(), G("div", Ub, [q("div", Wb, I(t.label), 1), t.description ? (W(), G("div", Gb, I(t.description), 1)) : X("", !0)]))]),
						suffix: z(() => [e.slotFns["item-suffix"] ? (W(), K($i(R(i)), {
							key: 0,
							render: e.slotFns["item-suffix"],
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.suffix ? (W(), K($i(R(i)), {
							key: 1,
							render: t.resolvedSlots.suffix,
							"slot-props": o(t)
						}, null, 8, ["render", "slot-props"])) : X("", !0), R(Nb)(t) ? (W(), K(R(Ug), {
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
function qb(e) {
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
function Jb(e) {
	let t = Ss(), n = `onUpdate:${e}`;
	return () => {
		let r = t?.vnode.props;
		return r ? e in r || n in r : !1;
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Combobox/Combobox.vue?vue&type=script&setup=true&lang.ts
var Yb = [
	"disabled",
	"data-state",
	"data-variant",
	"data-size",
	"data-invalid",
	"data-required",
	"id",
	"aria-expanded"
], Xb = {
	key: 0,
	"data-slot": "search",
	class: "flex items-center gap-2 border-b border-outline-gray-1 px-3"
}, Zb = {
	key: 1,
	"data-slot": "footer"
}, Qb = /*#__PURE__*/ Xv(/* @__PURE__ */ V({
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
		let r = e, i = Hv(() => r.portalTo), a = n, o = ba(), s = ay(), c = s, l = Ka(e, "modelValue"), u = Ka(e, "open"), d = Ka(e, "query"), f = Jb("query"), p = /* @__PURE__ */ L(null), m = ni("inputRef"), h = ni("searchInputRef"), g = ni("triggerButtonRef"), _ = ni("anchorRef"), v = /* @__PURE__ */ L(!1), { inputId: y, labelId: b, descriptionId: x, errorMessageId: S, describedBy: C, hasError: w, errorLines: T, showDescription: E } = Sy(r, {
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
		}), A = Q(() => Fb(r.options)), j = Q(() => A.value.flatMap((e) => e.options.filter(Nb))), { toInternal: ee, toExternal: te } = Py(j, Ab), ne = Q(() => l.value ?? null), re = Q(() => {
			if (ne.value === null) return;
			let e = j.value.find((e) => e.value === ne.value);
			return e ? ee(e) : ne.value;
		}), M = Q(() => ne.value === null ? null : j.value.find((e) => e.value === ne.value) ?? null), ie = Q(() => M.value ? M.value.label : ne.value === null ? "" : String(ne.value)), ae = Q(() => [
			ab,
			Qy(r.size),
			$y(r.size),
			rb(r.variant, !!r.disabled)
		]), oe = Q(() => [Bb, $y(r.size)]), se = Q(() => v.value ? d.value : ""), ce = Q(() => !!s.trigger || r.trigger === "button"), le = qb({
			groups: A,
			open: u,
			hasTypedSinceOpen: v,
			query: d,
			filterable: () => r.filterable ?? !0,
			matches: (e, t) => e.type === "custom" ? Rb(e, t) : Ib(e, t),
			alwaysMatch: (e) => e.type !== "custom" || Lb(e, se.value)
		}), ue = Q(() => le.value.length > 0);
		B(le, () => {
			!u.value || !v.value || Jn(() => p.value?.highlightFirstItem?.());
		});
		let de = Q(() => !r.loading && !ue.value);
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
			query: se.value,
			selectedOption: M.value,
			displayValue: ie.value,
			clear: fe,
			setOpen: me,
			close: he
		})), ve = Q(() => ({
			query: se.value,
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
			let t = te(e), n = j.value.find((e) => e.value === t);
			n && ye(n.value);
		}
		function xe(e) {
			u.value = e;
		}
		function Se(e) {
			let t = e.target.value;
			d.value = t, v.value = !0, t === "" && !ce.value && fe(), Jn(() => p.value?.highlightFirstItem?.());
		}
		function Ce(e, t) {
			t.preventDefault(), !e.disabled && (e.onClick(zb(se.value)), e.keepOpen || (u.value = !1));
		}
		function we(e) {
			ce.value || e.preventDefault();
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
			(ce.value ? Te(h.value) ?? Te(g.value) ?? Te(_.value) : Te(m.value))?.focus(e);
		}
		let Oe = d.value !== "";
		return B(() => ie.value, (e) => {
			let t = Oe;
			Oe = !1, !(ce.value || t) && (!u.value || !v.value) && (d.value = e);
		}, { immediate: !0 }), B(u, (e, t) => {
			if (e !== t) {
				if (e) {
					if (!ce.value) return;
					f() ? v.value = d.value !== "" : d.value = "";
					return;
				}
				v.value = !1, ce.value ? f() || (d.value = "") : d.value = ie.value;
			}
		}), ce.value && f() && d.value !== "" && (v.value = !0), t({
			clear: fe,
			focus: De
		}), (t, n) => (W(), K(R(Ay), {
			enabled: D.value,
			"wrapper-class": ["space-y-1.5", R(o).class],
			"wrapper-style": R(o).style
		}, {
			default: z(() => [
				e.label || t.$slots.label ? (W(), K(R(Ty), {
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
				q("div", { class: P(D.value ? null : "contents") }, [J(R(Mg), {
					ref_key: "rootRef",
					ref: p,
					class: "contents",
					"model-value": re.value,
					open: u.value,
					disabled: e.disabled,
					"ignore-filter": !0,
					"open-on-focus": e.openOnFocus,
					"open-on-click": e.openOnClick,
					"onUpdate:modelValue": be,
					"onUpdate:open": xe
				}, {
					default: z(() => [ce.value ? (W(), K(R(Ng), {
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
								ae.value,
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
							M.value && t.$slots["item-prefix"] ? H(t.$slots, "item-prefix", F(Z({ key: 0 }, {
								item: M.value,
								query: "",
								selected: !0
							})), void 0, !0) : M.value?.icon ? (W(), K(Uy, {
								key: 1,
								icon: M.value.icon
							}, null, 8, ["icon"])) : !M.value && t.$slots.prefix ? H(t.$slots, "prefix", F(Z({ key: 2 }, _e.value)), void 0, !0) : X("", !0),
							q("span", { class: P(["min-w-0 flex-1 truncate text-left font-normal leading-tighter", !M.value && "text-ink-gray-4"]) }, I(M.value?.label ?? e.placeholder), 3),
							H(t.$slots, "suffix", F(Y(_e.value)), () => [q("span", {
								"data-slot": "chevron",
								class: P(["lucide-chevron-down size-4 shrink-0 text-ink-gray-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]", u.value && "rotate-180"])
							}, null, 2)], !0)
						], 16, Yb))]),
						_: 3
					}, 512)) : (W(), K(R(Ng), {
						key: 1,
						"data-slot": "trigger",
						"data-state": u.value ? "open" : "closed",
						"data-disabled": e.disabled ? "" : void 0,
						"data-variant": e.variant,
						"data-size": e.size,
						"data-invalid": R(w) ? "true" : void 0,
						"data-required": e.required ? "true" : void 0,
						class: P([
							ae.value,
							D.value ? "w-full" : null,
							D.value ? null : R(o).class
						]),
						style: N(D.value ? null : R(o).style)
					}, {
						default: z(() => [
							M.value && t.$slots["item-prefix"] ? H(t.$slots, "item-prefix", F(Z({ key: 0 }, {
								item: M.value,
								query: "",
								selected: !0
							})), void 0, !0) : M.value?.icon ? (W(), K(Uy, {
								key: 1,
								icon: M.value.icon
							}, null, 8, ["icon"])) : H(t.$slots, "prefix", F(Z({ key: 2 }, _e.value)), void 0, !0),
							J(R(Vg), Z({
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
								class: oe.value,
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
							H(t.$slots, "suffix", F(Y(_e.value)), () => [J(R(Kg), {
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
					])), J(R(Gg), { to: R(i) }, {
						default: z(() => [J(R(Lg), {
							"data-slot": "content",
							"data-selection": "",
							"data-variant": e.variant,
							"data-size": e.size,
							"data-loading": e.loading ? "" : void 0,
							class: P(["z-[100]", !ce.value && "min-w-[--reka-combobox-trigger-width]"]),
							position: "popper",
							side: e.side,
							align: e.align,
							"side-offset": e.offset
						}, {
							default: z(() => [J(R(Yf), {
								"as-child": "",
								onMountAutoFocus: we,
								onUnmountAutoFocus: n[4] ||= Ul(() => {}, ["prevent"])
							}, {
								default: z(() => [J(Ky, null, {
									default: z(() => [
										ce.value && !e.hideSearch ? (W(), G("div", Xb, [
											t.$slots["search-prefix"] ? H(t.$slots, "search-prefix", F(Z({ key: 0 }, ve.value)), void 0, !0) : X("", !0),
											J(R(Vg), Z({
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
										J(Kb, {
											groups: R(le),
											size: e.size,
											query: se.value,
											model: ne.value,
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
										t.$slots.footer ? (W(), G("div", Zb, [H(t.$slots, "footer", F(Y(_e.value)), void 0, !0)])) : X("", !0)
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
				R(E) || t.$slots.description ? (W(), K(R(Dy), {
					key: 1,
					id: R(x),
					description: e.description
				}, {
					default: z(() => [t.$slots.description ? H(t.$slots, "description", { key: 0 }, void 0, !0) : X("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : X("", !0),
				R(w) ? (W(), K(R(ky), {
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
}), [["__scopeId", "data-v-36ad99b4"]]), $b = "__frappe_ui_multiselect_empty__:";
function ex(e) {
	return typeof e == "object" && !!e && "group" in e;
}
function tx(e) {
	return !e || e.value === void 0 || e.value === null ? null : {
		...e,
		resolvedSlots: lb(e.slots, "MultiSelect")
	};
}
function nx(e) {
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
		if (ex(e)) {
			r();
			let n = cb(e, "MultiSelect").map(tx).filter((e) => !!e);
			if (!n.length) return;
			t.push({
				key: e.key ?? `group-${i}`,
				group: e.group,
				hideLabel: e.hideLabel,
				options: n
			});
			return;
		}
		let a = tx(e);
		a && n.push(a);
	}), r(), t;
}
function rx(e, t) {
	return sb(e, t);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/MultiSelect/MultiSelectResults.vue?vue&type=script&setup=true&lang.ts
var ix = {
	key: 0,
	"data-slot": "loading",
	class: "flex items-center gap-2 px-2 py-1.5 text-base text-ink-gray-5"
}, ax = {
	key: 0,
	"data-slot": "empty",
	class: "px-2 py-1.5 text-base text-ink-gray-5"
}, ox = { class: "flex items-center gap-2" }, sx = {
	key: 3,
	class: "min-w-0"
}, cx = { class: "truncate" }, lx = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, ux = /*#__PURE__*/ Xv(/* @__PURE__ */ V({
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
		let t = e, n = kb("MultiSelectItemSlotRender");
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
		let { toInternal: c } = Py(() => t.allOptions, $b);
		function l(e) {
			return `${e.label} ${e.value}`.trim();
		}
		return (t, u) => (W(), K(R(Jg), { class: "flex max-h-60 flex-col overflow-auto p-1" }, {
			default: z(() => [e.loading && e.hideSearch ? (W(), G("div", ix, [J(R(Zv), { class: "size-4" }), u[0] ||= q("span", null, "Loading...", -1)])) : (W(), G(U, { key: 1 }, [e.showEmpty ? (W(), G("div", ax, [e.slotFns.empty ? (W(), K($i(R(n)), {
				key: 0,
				render: e.slotFns.empty,
				"slot-props": { query: e.query }
			}, null, 8, ["render", "slot-props"])) : (W(), G(U, { key: 1 }, [fs(I(e.emptyText), 1)], 64))])) : (W(!0), G(U, { key: 1 }, ra(e.groups, (t, u) => (W(), K(R(Bg), {
				key: s(t, u),
				"data-slot": "group",
				class: "flex flex-col"
			}, {
				default: z(() => [t.group && !t.hideLabel ? (W(), K(R(Wg), {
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
				}, 1024)) : X("", !0), (W(!0), G(U, null, ra(t.options, (t) => (W(), K(R(Hg), {
					key: t.value,
					value: R(c)(t),
					disabled: t.disabled,
					"text-value": l(t),
					"data-slot": "item",
					"data-size": e.size,
					"data-state": r(t) ? "checked" : "unchecked",
					class: P([R(ob), R(eb)(e.size)])
				}, {
					default: z(() => [e.slotFns.item && !o(t) ? (W(), K($i(R(n)), {
						key: 0,
						render: e.slotFns.item,
						"slot-props": i(t)
					}, null, 8, ["render", "slot-props"])) : t.resolvedSlots.item ? (W(), K($i(R(n)), {
						key: 1,
						render: t.resolvedSlots.item,
						"slot-props": i(t)
					}, null, 8, ["render", "slot-props"])) : (W(), K(Vy, {
						key: 2,
						size: R(tb)(e.size),
						selected: r(t),
						disabled: t.disabled
					}, {
						prefix: z(() => [q("span", ox, [J(Ob, {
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
						}, null, 8, ["render", "slot-props"])) : t.icon ? (W(), K(Uy, {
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
						}, null, 8, ["render", "slot-props"])) : (W(), G("div", sx, [q("div", cx, I(t.label), 1), t.description ? (W(), G("div", lx, I(t.description), 1)) : X("", !0)]))]),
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
}), [["__scopeId", "data-v-a655442b"]]), dx = [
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
], fx = { class: "grid min-w-0 flex-1 text-left font-normal" }, px = ["data-width-text"], mx = {
	"data-slot": "content-body",
	"data-motion": "instant",
	class: "overflow-hidden rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5"
}, hx = {
	key: 0,
	"data-slot": "search",
	class: "flex items-center gap-2 border-b border-outline-gray-1 px-3"
}, gx = {
	key: 1,
	"data-slot": "footer"
}, _x = {
	key: 2,
	"data-slot": "footer",
	class: "flex items-center justify-between gap-2 border-t border-outline-gray-1 px-2 py-1.5"
}, vx = /*#__PURE__*/ Xv(/* @__PURE__ */ V({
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
		let r = e, i = Hv(() => r.portalTo), a = n, o = ba(), s = ay(), c = s, l = Ka(e, "modelValue"), u = Ka(e, "open"), d = Ka(e, "query"), f = Jb("query"), p = /* @__PURE__ */ L(!1), m = ni("searchInput"), h = ni("trigger"), { inputId: g, labelId: _, descriptionId: v, errorMessageId: y, describedBy: b, hasError: x, errorLines: S, showDescription: C } = Sy(r, {
			size: () => r.size,
			variant: () => r.variant,
			disabled: () => r.disabled,
			hasLabelSlot: () => !!s.label,
			hasDescriptionSlot: () => !!s.description
		}), w = Q(() => !!(r.label || r.description || x.value || s.label || s.description)), T = Q(() => nx(r.options)), E = Q(() => T.value.flatMap((e) => e.options)), D = Q(() => (r.options ?? []).flatMap((e) => e ? ex(e) ? e.options : [e] : [])), { toInternal: O, toExternal: k } = Py(E, $b), A = Q(() => Array.isArray(l.value) ? l.value : []), j = Q(() => A.value.map((e) => {
			let t = E.value.find((t) => t.value === e);
			return t ? O(t) : e;
		})), ee = Q(() => A.value.map((e) => E.value.find((t) => t.value === e) ?? null).filter((e) => !!e)), te = Q(() => ee.value.length === 0 ? r.placeholder : ee.value.length === 1 ? ee.value[0].label : `${ee.value.length} selected`), ne = Q(() => ee.value.length === 1 ? ee.value[0] : null), re = Q(() => {
			let e = Math.max(E.value.length, 1);
			return [r.placeholder, `${e} selected`].join("\n");
		}), M = Q(() => p.value ? d.value : ""), ie = qb({
			groups: T,
			open: u,
			hasTypedSinceOpen: p,
			query: d,
			matches: rx,
			filterable: () => r.filterable ?? !0
		}), ae = Q(() => ie.value.some((e) => e.options.length > 0)), oe = Q(() => !r.loading && !ae.value), se = Q(() => {
			let e = E.value.filter((e) => !e.disabled);
			if (e.length === 0) return !1;
			let t = new Set(A.value);
			return e.every((e) => t.has(e.value));
		});
		function ce(e) {
			l.value = e, a("update:selectedOptions", e.map((e) => D.value.find((t) => t.value === e) ?? null).filter((e) => !!e));
		}
		function le() {
			ce([]);
		}
		function ue() {
			ce(E.value.filter((e) => !e.disabled).map((e) => e.value));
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
			query: M.value,
			selectedOptions: ee.value,
			clear: le,
			setOpen: fe,
			close: pe
		})), ve = Q(() => ({
			query: M.value,
			setQuery: me,
			disabled: !!r.disabled,
			focus: he
		}));
		function ye(e) {
			ce((Array.isArray(e) ? e : e == null ? [] : [e]).map((e) => k(e)));
		}
		function be(e) {
			u.value = e;
		}
		function xe(e) {
			me(e.target.value);
		}
		let Se = Q(() => [
			ib,
			Qy(r.size),
			$y(r.size),
			rb(r.variant, !!r.disabled)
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
			clear: le,
			focus: ge
		}), (t, n) => (W(), K(R(Ay), {
			enabled: w.value,
			"wrapper-class": ["space-y-1.5", R(o).class],
			"wrapper-style": R(o).style
		}, {
			default: z(() => [
				e.label || t.$slots.label ? (W(), K(R(Ty), {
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
				J(R(Mg), {
					multiple: "",
					"model-value": j.value,
					open: u.value,
					disabled: e.disabled,
					"ignore-filter": !0,
					"onUpdate:modelValue": ye,
					"onUpdate:open": be
				}, {
					default: z(() => [J(R(Ng), {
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
							style: N(w.value ? null : R(o).style),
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
							t.$slots.prefix ? H(t.$slots, "prefix", F(Z({ key: 0 }, _e.value)), void 0, !0) : ne.value && t.$slots["item-prefix"] ? H(t.$slots, "item-prefix", F(Z({ key: 1 }, {
								item: ne.value,
								query: "",
								selected: !0
							})), void 0, !0) : ne.value?.icon ? (W(), K(Uy, {
								key: 2,
								icon: ne.value.icon
							}, null, 8, ["icon"])) : X("", !0),
							q("span", fx, [q("span", { class: P(["col-start-1 row-start-1 max-w-full truncate", !ee.value.length && "text-ink-gray-4"]) }, [H(t.$slots, "summary", F(Y({
								..._e.value,
								summary: te.value
							})), () => [fs(I(te.value), 1)], !0)], 2), t.$slots.summary ? X("", !0) : (W(), G("span", {
								key: 0,
								"aria-hidden": "true",
								class: "multi-select-trigger-sizer col-start-1 row-start-1",
								"data-width-text": re.value
							}, null, 8, px))]),
							H(t.$slots, "suffix", F(Y(_e.value)), () => [q("span", {
								"data-slot": "chevron",
								class: P(["lucide-chevron-down size-4 shrink-0 text-ink-gray-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]", u.value && "rotate-180"])
							}, null, 2)], !0)
						], 14, dx))]),
						_: 3
					}), J(R(Gg), { to: R(i) }, {
						default: z(() => [J(R(Lg), {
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
							default: z(() => [J(R(Yf), {
								"as-child": "",
								onUnmountAutoFocus: n[0] ||= Ul(() => {}, ["prevent"])
							}, {
								default: z(() => [q("div", mx, [
									e.hideSearch ? X("", !0) : (W(), G("div", hx, [
										t.$slots["search-prefix"] ? H(t.$slots, "search-prefix", F(Z({ key: 0 }, ve.value)), void 0, !0) : X("", !0),
										J(R(Vg), {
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
										e.loading ? (W(), K(R(Zv), {
											key: 1,
											class: "size-4 shrink-0 text-ink-gray-5"
										})) : X("", !0),
										t.$slots["search-suffix"] ? H(t.$slots, "search-suffix", F(Z({ key: 2 }, ve.value)), void 0, !0) : X("", !0)
									])),
									J(ux, {
										groups: R(ie),
										size: e.size,
										query: M.value,
										"selected-values": A.value,
										loading: e.loading,
										"hide-search": e.hideSearch,
										"empty-text": e.emptyText,
										"show-empty": oe.value,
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
									t.$slots.footer ? (W(), G("div", gx, [H(t.$slots, "footer", F(Y({
										..._e.value,
										selectAll: ue
									})), void 0, !0)])) : (W(), G("div", _x, [A.value.length > 0 ? (W(), K(sy, {
										key: 0,
										variant: "ghost",
										size: "sm",
										onClick: le
									}, {
										default: z(() => [...n[1] ||= [fs(" Clear All ", -1)]]),
										_: 1
									})) : X("", !0), se.value ? X("", !0) : (W(), K(sy, {
										key: 1,
										variant: "ghost",
										size: "sm",
										class: "ml-auto",
										onClick: ue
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
				R(C) || t.$slots.description ? (W(), K(R(Dy), {
					key: 1,
					id: R(v),
					description: e.description
				}, {
					default: z(() => [t.$slots.description ? H(t.$slots, "description", { key: 0 }, void 0, !0) : X("", !0)]),
					_: 3
				}, 8, ["id", "description"])) : X("", !0),
				R(x) ? (W(), K(R(ky), {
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
}), [["__scopeId", "data-v-42e9e847"]]), yx = 3600, bx = yx * 24, xx = bx * 7, Sx = 1e3, Cx = 60 * Sx, wx = yx * Sx, Tx = bx * Sx, Ex = xx * Sx, Dx = "millisecond", Ox = "second", kx = "minute", Ax = "hour", jx = "week", Mx = "month", Nx = "quarter", Px = "year", Fx = "date", Ix = "YYYY-MM-DDTHH:mm:ssZ", Lx = "Invalid Date", Rx = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, zx = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, Bx = {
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
}, Vx = function(e, t, n) {
	var r = String(e);
	return !r || r.length >= t ? e : "" + Array(t + 1 - r.length).join(n) + e;
}, Hx = {
	s: Vx,
	z: function(e) {
		var t = -e.utcOffset(), n = Math.abs(t), r = Math.floor(n / 60), i = n % 60;
		return (t <= 0 ? "+" : "-") + Vx(r, 2, "0") + ":" + Vx(i, 2, "0");
	},
	m: function e(t, n) {
		if (t.date() < n.date()) return -e(n, t);
		var r = (n.year() - t.year()) * 12 + (n.month() - t.month()), i = t.clone().add(r, Mx), a = n - i < 0, o = t.clone().add(r + (a ? -1 : 1), Mx);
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
}, Ux = "en", Wx = {};
Wx[Ux] = Bx;
var Gx = "$isDayjsObject", Kx = function(e) {
	return e instanceof Qx || !!(e && e[Gx]);
}, qx = function e(t, n, r) {
	var i;
	if (!t) return Ux;
	if (typeof t == "string") {
		var a = t.toLowerCase();
		Wx[a] && (i = a), n && (Wx[a] = n, i = a);
		var o = t.split("-");
		if (!i && o.length > 1) return e(o[0]);
	} else {
		var s = t.name;
		Wx[s] = t, i = s;
	}
	return !r && i && (Ux = i), i || !r && Ux;
}, Jx = function(e, t) {
	if (Kx(e)) return e.clone();
	var n = typeof t == "object" ? t : {};
	return n.date = e, n.args = arguments, new Qx(n);
}, Yx = function(e, t) {
	return Jx(e, {
		locale: t.$L,
		utc: t.$u,
		x: t.$x,
		$offset: t.$offset
	});
}, Xx = Hx;
Xx.l = qx, Xx.i = Kx, Xx.w = Yx;
var Zx = function(e) {
	var t = e.date, n = e.utc;
	if (t === null) return /* @__PURE__ */ new Date(NaN);
	if (Xx.u(t)) return /* @__PURE__ */ new Date();
	if (t instanceof Date) return new Date(t);
	if (typeof t == "string" && !/Z$/i.test(t)) {
		var r = t.match(Rx);
		if (r) {
			var i = r[2] - 1 || 0, a = (r[7] || "0").substring(0, 3);
			return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a);
		}
	}
	return new Date(t);
}, Qx = /*#__PURE__*/ function() {
	function e(e) {
		this.$L = qx(e.locale, null, !0), this.parse(e), this.$x = this.$x || e.x || {}, this[Gx] = !0;
	}
	var t = e.prototype;
	return t.parse = function(e) {
		this.$d = Zx(e), this.init();
	}, t.init = function() {
		var e = this.$d;
		this.$y = e.getFullYear(), this.$M = e.getMonth(), this.$D = e.getDate(), this.$W = e.getDay(), this.$H = e.getHours(), this.$m = e.getMinutes(), this.$s = e.getSeconds(), this.$ms = e.getMilliseconds();
	}, t.$utils = function() {
		return Xx;
	}, t.isValid = function() {
		return this.$d.toString() !== Lx;
	}, t.isSame = function(e, t) {
		var n = Jx(e);
		return this.startOf(t) <= n && n <= this.endOf(t);
	}, t.isAfter = function(e, t) {
		return Jx(e) < this.startOf(t);
	}, t.isBefore = function(e, t) {
		return this.endOf(t) < Jx(e);
	}, t.$g = function(e, t, n) {
		return Xx.u(e) ? this[t] : this.set(n, e);
	}, t.unix = function() {
		return Math.floor(this.valueOf() / 1e3);
	}, t.valueOf = function() {
		return this.$d.getTime();
	}, t.startOf = function(e, t) {
		var n = this, r = Xx.u(t) ? !0 : t, i = Xx.p(e), a = function(e, t) {
			var i = Xx.w(n.$u ? Date.UTC(n.$y, t, e) : new Date(n.$y, t, e), n);
			return r ? i : i.endOf("day");
		}, o = function(e, t) {
			return Xx.w(n.toDate()[e].apply(n.toDate("s"), (r ? [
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
			case Px: return r ? a(1, 0) : a(31, 11);
			case Mx: return r ? a(1, c) : a(0, c + 1);
			case jx:
				var d = this.$locale().weekStart || 0, f = (s < d ? s + 7 : s) - d;
				return a(r ? l - f : l + (6 - f), c);
			case "day":
			case Fx: return o(u + "Hours", 0);
			case Ax: return o(u + "Minutes", 1);
			case kx: return o(u + "Seconds", 2);
			case Ox: return o(u + "Milliseconds", 3);
			default: return this.clone();
		}
	}, t.endOf = function(e) {
		return this.startOf(e, !1);
	}, t.$set = function(e, t) {
		var n, r = Xx.p(e), i = "set" + (this.$u ? "UTC" : ""), a = (n = {}, n.day = i + "Date", n[Fx] = i + "Date", n[Mx] = i + "Month", n[Px] = i + "FullYear", n[Ax] = i + "Hours", n[kx] = i + "Minutes", n[Ox] = i + "Seconds", n[Dx] = i + "Milliseconds", n)[r], o = r === "day" ? this.$D + (t - this.$W) : t;
		if (r === "month" || r === "year") {
			var s = this.clone().set(Fx, 1);
			s.$d[a](o), s.init(), this.$d = s.set(Fx, Math.min(this.$D, s.daysInMonth())).$d;
		} else a && this.$d[a](o);
		return this.init(), this;
	}, t.set = function(e, t) {
		return this.clone().$set(e, t);
	}, t.get = function(e) {
		return this[Xx.p(e)]();
	}, t.add = function(e, t) {
		var n = this, r;
		e = Number(e);
		var i = Xx.p(t), a = function(t) {
			var r = Jx(n);
			return Xx.w(r.date(r.date() + Math.round(t * e)), n);
		};
		if (i === "month") return this.set(Mx, this.$M + e);
		if (i === "year") return this.set(Px, this.$y + e);
		if (i === "day") return a(1);
		if (i === "week") return a(7);
		var o = (r = {}, r.minute = 6e4, r.hour = 36e5, r.second = 1e3, r)[i] || 1, s = this.$d.getTime() + e * o;
		return Xx.w(s, this);
	}, t.subtract = function(e, t) {
		return this.add(e * -1, t);
	}, t.format = function(e) {
		var t = this, n = this.$locale();
		if (!this.isValid()) return n.invalidDate || "Invalid Date";
		var r = e || "YYYY-MM-DDTHH:mm:ssZ", i = Xx.z(this), a = this.$H, o = this.$m, s = this.$M, c = n.weekdays, l = n.months, u = n.meridiem, d = function(e, n, i, a) {
			return e && (e[n] || e(t, r)) || i[n].slice(0, a);
		}, f = function(e) {
			return Xx.s(a % 12 || 12, e, "0");
		}, p = u || function(e, t, n) {
			var r = e < 12 ? "AM" : "PM";
			return n ? r.toLowerCase() : r;
		}, m = function(e) {
			switch (e) {
				case "YY": return String(t.$y).slice(-2);
				case "YYYY": return Xx.s(t.$y, 4, "0");
				case "M": return s + 1;
				case "MM": return Xx.s(s + 1, 2, "0");
				case "MMM": return d(n.monthsShort, s, l, 3);
				case "MMMM": return d(l, s);
				case "D": return t.$D;
				case "DD": return Xx.s(t.$D, 2, "0");
				case "d": return String(t.$W);
				case "dd": return d(n.weekdaysMin, t.$W, c, 2);
				case "ddd": return d(n.weekdaysShort, t.$W, c, 3);
				case "dddd": return c[t.$W];
				case "H": return String(a);
				case "HH": return Xx.s(a, 2, "0");
				case "h": return f(1);
				case "hh": return f(2);
				case "a": return p(a, o, !0);
				case "A": return p(a, o, !1);
				case "m": return String(o);
				case "mm": return Xx.s(o, 2, "0");
				case "s": return String(t.$s);
				case "ss": return Xx.s(t.$s, 2, "0");
				case "SSS": return Xx.s(t.$ms, 3, "0");
				case "Z": return i;
			}
			return null;
		};
		return r.replace(zx, function(e, t) {
			return t || m(e) || i.replace(":", "");
		});
	}, t.utcOffset = function() {
		return -Math.round(this.$d.getTimezoneOffset() / 15) * 15;
	}, t.diff = function(e, t, n) {
		var r = this, i = Xx.p(t), a = Jx(e), o = (a.utcOffset() - this.utcOffset()) * Cx, s = this - a, c = function() {
			return Xx.m(r, a);
		}, l;
		switch (i) {
			case Px:
				l = c() / 12;
				break;
			case Mx:
				l = c();
				break;
			case Nx:
				l = c() / 3;
				break;
			case jx:
				l = (s - o) / Ex;
				break;
			case "day":
				l = (s - o) / Tx;
				break;
			case Ax:
				l = s / wx;
				break;
			case kx:
				l = s / Cx;
				break;
			case Ox:
				l = s / Sx;
				break;
			default: l = s;
		}
		return n ? l : Xx.a(l);
	}, t.daysInMonth = function() {
		return this.endOf(Mx).$D;
	}, t.$locale = function() {
		return Wx[this.$L];
	}, t.locale = function(e, t) {
		if (!e) return this.$L;
		var n = this.clone(), r = qx(e, t, !0);
		return r && (n.$L = r), n;
	}, t.clone = function() {
		return Xx.w(this.$d, this);
	}, t.toDate = function() {
		return new Date(this.valueOf());
	}, t.toJSON = function() {
		return this.isValid() ? this.toISOString() : null;
	}, t.toISOString = function() {
		return this.$d.toISOString();
	}, t.toString = function() {
		return this.$d.toUTCString();
	}, e;
}(), $x = Qx.prototype;
Jx.prototype = $x, [
	["$ms", Dx],
	["$s", Ox],
	["$m", kx],
	["$H", Ax],
	["$W", "day"],
	["$M", Mx],
	["$y", Px],
	["$D", Fx]
].forEach(function(e) {
	$x[e[1]] = function(t) {
		return this.$g(t, e[0], e[1]);
	};
}), Jx.extend = function(e, t) {
	return e.$i ||= (e(t, Qx, Jx), !0), Jx;
}, Jx.locale = qx, Jx.isDayjs = Kx, Jx.unix = function(e) {
	return Jx(e * 1e3);
}, Jx.en = Wx[Ux], Jx.Ls = Wx, Jx.p = {};
//#endregion
//#region ../../crm/frontend/node_modules/dayjs/esm/plugin/relativeTime/index.js
var eS = (function(e, t, n) {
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
}), tS = function(e) {
	return e.replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g, function(e, t, n) {
		return t || n.slice(1);
	});
}, nS = {
	LTS: "h:mm:ss A",
	LT: "h:mm A",
	L: "MM/DD/YYYY",
	LL: "MMMM D, YYYY",
	LLL: "MMMM D, YYYY h:mm A",
	LLLL: "dddd, MMMM D, YYYY h:mm A"
}, rS = function(e, t) {
	return e.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g, function(e, n, r) {
		var i = r && r.toUpperCase();
		return n || t[r] || nS[r] || tS(t[i]);
	});
}, iS = (function(e, t, n) {
	var r = t.prototype, i = r.format;
	n.en.formats = nS, r.format = function(e) {
		e === void 0 && (e = Ix);
		var t = this.$locale().formats, n = rS(e, t === void 0 ? {} : t);
		return i.call(this, n);
	};
});
//#endregion
//#region ../../crm/frontend/node_modules/dayjs/esm/plugin/updateLocale/index.js
function aS() {
	return aS = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, aS.apply(this, arguments);
}
var oS = (function(e, t, n) {
	n.updateLocale = function(e, t) {
		var r = n.Ls[e];
		if (r) return (t ? Object.keys(t) : []).forEach(function(e) {
			r[e] = r[e] && t[e] && typeof r[e] == "object" && typeof t[e] == "object" && !Array.isArray(r[e]) ? aS({}, r[e], t[e]) : t[e];
		}), r;
	};
}), sS = (function(e, t, n) {
	var r = t.prototype;
	r.isToday = function() {
		var e = "YYYY-MM-DD", t = n();
		return this.format(e) === t.format(e);
	};
}), cS = Tx * 365, lS = cS / 12, uS = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/, dS = {
	years: cS,
	months: lS,
	days: Tx,
	hours: wx,
	minutes: Cx,
	seconds: Sx,
	milliseconds: 1,
	weeks: Ex
}, fS = function(e) {
	return e instanceof xS;
}, pS, mS, hS = function(e, t, n) {
	return new xS(e, n, t.$l);
}, gS = function(e) {
	return mS.p(e) + "s";
}, _S = function(e) {
	return e < 0;
}, vS = function(e) {
	return _S(e) ? Math.ceil(e) : Math.floor(e);
}, yS = function(e) {
	return Math.abs(e);
}, bS = function(e, t) {
	return e ? _S(e) ? {
		negative: !0,
		format: "" + yS(e) + t
	} : {
		negative: !1,
		format: "" + e + t
	} : {
		negative: !1,
		format: ""
	};
}, xS = /*#__PURE__*/ function() {
	function e(e, t, n) {
		var r = this;
		if (this.$d = {}, this.$l = n, e === void 0 && (this.$ms = 0, this.parseFromMilliseconds()), t) return hS(e * dS[gS(t)], this);
		if (typeof e == "number") return this.$ms = e, this.parseFromMilliseconds(), this;
		if (typeof e == "object") return Object.keys(e).forEach(function(t) {
			r.$d[gS(t)] = e[t];
		}), this.calMilliseconds(), this;
		if (typeof e == "string") {
			var i = e.match(uS);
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
			return t + (e.$d[n] || 0) * dS[n];
		}, 0);
	}, t.parseFromMilliseconds = function() {
		var e = this.$ms;
		this.$d.years = vS(e / cS), e %= cS, this.$d.months = vS(e / lS), e %= lS, this.$d.days = vS(e / Tx), e %= Tx, this.$d.hours = vS(e / wx), e %= wx, this.$d.minutes = vS(e / Cx), e %= Cx, this.$d.seconds = vS(e / Sx), e %= Sx, this.$d.milliseconds = e;
	}, t.toISOString = function() {
		var e = bS(this.$d.years, "Y"), t = bS(this.$d.months, "M"), n = +this.$d.days || 0;
		this.$d.weeks && (n += this.$d.weeks * 7);
		var r = bS(n, "D"), i = bS(this.$d.hours, "H"), a = bS(this.$d.minutes, "M"), o = this.$d.seconds || 0;
		this.$d.milliseconds && (o += this.$d.milliseconds / 1e3, o = Math.round(o * 1e3) / 1e3);
		var s = bS(o, "S"), c = e.negative || t.negative || r.negative || i.negative || a.negative || s.negative, l = i.format || a.format || s.format ? "T" : "", u = (c ? "-" : "") + "P" + e.format + t.format + r.format + l + i.format + a.format + s.format;
		return u === "P" || u === "-P" ? "P0D" : u;
	}, t.toJSON = function() {
		return this.toISOString();
	}, t.format = function(e) {
		var t = e || "YYYY-MM-DDTHH:mm:ss", n = {
			Y: this.$d.years,
			YY: mS.s(this.$d.years, 2, "0"),
			YYYY: mS.s(this.$d.years, 4, "0"),
			M: this.$d.months,
			MM: mS.s(this.$d.months, 2, "0"),
			D: this.$d.days,
			DD: mS.s(this.$d.days, 2, "0"),
			H: this.$d.hours,
			HH: mS.s(this.$d.hours, 2, "0"),
			m: this.$d.minutes,
			mm: mS.s(this.$d.minutes, 2, "0"),
			s: this.$d.seconds,
			ss: mS.s(this.$d.seconds, 2, "0"),
			SSS: mS.s(this.$d.milliseconds, 3, "0")
		};
		return t.replace(zx, function(e, t) {
			return t || String(n[e]);
		});
	}, t.as = function(e) {
		return this.$ms / dS[gS(e)];
	}, t.get = function(e) {
		var t = this.$ms, n = gS(e);
		return n === "milliseconds" ? t %= 1e3 : t = n === "weeks" ? vS(t / dS[n]) : this.$d[n], t || 0;
	}, t.add = function(e, t, n) {
		var r = t ? e * dS[gS(t)] : fS(e) ? e.$ms : hS(e, this).$ms;
		return hS(this.$ms + r * (n ? -1 : 1), this);
	}, t.subtract = function(e, t) {
		return this.add(e, t, !0);
	}, t.locale = function(e) {
		var t = this.clone();
		return t.$l = e, t;
	}, t.clone = function() {
		return hS(this.$ms, this);
	}, t.humanize = function(e) {
		return pS().add(this.$ms, "ms").locale(this.$l).fromNow(!e);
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
}(), SS = function(e, t, n) {
	return e.add(t.years() * n, "y").add(t.months() * n, "M").add(t.days() * n, "d").add(t.hours() * n, "h").add(t.minutes() * n, "m").add(t.seconds() * n, "s").add(t.milliseconds() * n, "ms");
}, CS = (function(e, t, n) {
	pS = n, mS = n().$utils(), n.duration = function(e, t) {
		return hS(e, { $l: n.locale() }, t);
	}, n.isDuration = fS;
	var r = t.prototype.add, i = t.prototype.subtract;
	t.prototype.add = function(e, t) {
		return fS(e) ? SS(this, e, 1) : r.bind(this)(e, t);
	}, t.prototype.subtract = function(e, t) {
		return fS(e) ? SS(this, e, -1) : i.bind(this)(e, t);
	};
}), wS = /[+-]\d\d(?::?\d\d)?/g, TS = /([+-]|\d\d)/g;
function ES(e) {
	e === void 0 && (e = "");
	var t = e.match(wS);
	if (!t) return null;
	var n = ("" + t[0]).match(TS) || [
		"-",
		0,
		0
	], r = n[0], i = n[1], a = n[2], o = i * 60 + +a;
	return o === 0 ? 0 : r === "+" ? o : -o;
}
var DS = (function(e, t, n) {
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
		return e ? t.add(this.utcOffset(), kx) : t;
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
		if (typeof e == "string" && (e = ES(e), e === null)) return this;
		var r = Math.abs(e) <= 16 ? e * 60 : e;
		if (r === 0) return this.utc(t);
		var i = this.clone();
		if (t) return i.$offset = r, i.$u = !1, i;
		var a = this.$u ? this.toDate().getTimezoneOffset() : -1 * this.utcOffset();
		return i = this.local().add(r + a, kx), i.$offset = r, i.$x.$localOffset = a, i;
	};
	var s = r.format, c = "YYYY-MM-DDTHH:mm:ss[Z]";
	r.format = function(e) {
		var t = e || (this.$u ? c : "");
		return s.call(this, t);
	}, r.valueOf = function() {
		var e = this.$utils().u(this.$offset) ? 0 : this.$offset + (this.$x.$localOffset || this.$d.getTimezoneOffset());
		return this.$d.valueOf() - e * Cx;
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
}), OS = {
	year: 0,
	month: 1,
	day: 2,
	hour: 3,
	minute: 4,
	second: 5
}, kS = {}, AS = function(e, t) {
	t === void 0 && (t = {});
	var n = t.timeZoneName || "short", r = e + "|" + n, i = kS[r];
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
	}), kS[r] = i), i;
}, jS = (function(e, t, n) {
	var r, i = function(e, t, n) {
		n === void 0 && (n = {});
		var r = new Date(e);
		return AS(t, n).formatToParts(r);
	}, a = function(e, t) {
		for (var r = i(e, t), a = [], o = 0; o < r.length; o += 1) {
			var s = r[o], c = s.type, l = s.value, u = OS[c];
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
		else if (u = n(o, { locale: this.$L }).$set(Dx, this.$ms).utcOffset(c, !0), t) {
			var d = u.utcOffset();
			u = u.add(i - d, kx);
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
}), MS = (function(e, t) {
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
}), NS = /(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g, PS = /\d/, FS = /\d\d/, IS = /\d{3}/, LS = /\d{4}/, RS = /\d\d?/, zS = /[+-]?\d+/, BS = /[+-]\d\d:?(\d\d)?|Z/, VS = /\d*[^-_:/,()\s\d]+/, HS = {}, US = function(e) {
	return e = +e, e + (e > 68 ? 1900 : 2e3);
};
function WS(e) {
	if (!e || e === "Z") return 0;
	var t = e.match(/([+-]|\d\d)/g), n = +(t[1] * 60) + (+t[2] || 0);
	return n === 0 ? 0 : t[0] === "+" ? -n : n;
}
var GS = function(e) {
	return function(t) {
		this[e] = +t;
	};
}, KS = [BS, function(e) {
	var t = this.zone ||= {};
	t.offset = WS(e);
}], qS = function(e) {
	var t = HS[e];
	return t && (t.indexOf ? t : t.s.concat(t.f));
}, JS = function(e, t) {
	var n, r = HS.meridiem;
	if (!r) n = e === (t ? "pm" : "PM");
	else for (var i = 1; i <= 24; i += 1) if (e.indexOf(r(i, 0, t)) > -1) {
		n = i > 12;
		break;
	}
	return n;
}, YS = {
	A: [VS, function(e) {
		this.afternoon = JS(e, !1);
	}],
	a: [VS, function(e) {
		this.afternoon = JS(e, !0);
	}],
	Q: [PS, function(e) {
		this.month = (e - 1) * 3 + 1;
	}],
	S: [PS, function(e) {
		this.milliseconds = e * 100;
	}],
	SS: [FS, function(e) {
		this.milliseconds = e * 10;
	}],
	SSS: [IS, function(e) {
		this.milliseconds = +e;
	}],
	s: [RS, GS("seconds")],
	ss: [RS, GS("seconds")],
	m: [RS, GS("minutes")],
	mm: [RS, GS("minutes")],
	H: [RS, GS("hours")],
	h: [RS, GS("hours")],
	HH: [RS, GS("hours")],
	hh: [RS, GS("hours")],
	D: [RS, GS("day")],
	DD: [FS, GS("day")],
	Do: [VS, function(e) {
		var t = HS.ordinal, n = e.match(/\d+/);
		if (this.day = n[0], t) for (var r = 1; r <= 31; r += 1) t(r).replace(/\[|\]/g, "") === e && (this.day = r);
	}],
	w: [RS, GS("week")],
	ww: [FS, GS("week")],
	M: [RS, GS("month")],
	MM: [FS, GS("month")],
	MMM: [VS, function(e) {
		var t = qS("months"), n = (qS("monthsShort") || t.map(function(e) {
			return e.slice(0, 3);
		})).indexOf(e) + 1;
		if (n < 1) throw Error();
		this.month = n % 12 || n;
	}],
	MMMM: [VS, function(e) {
		var t = qS("months").indexOf(e) + 1;
		if (t < 1) throw Error();
		this.month = t % 12 || t;
	}],
	Y: [zS, GS("year")],
	YY: [FS, function(e) {
		this.year = US(e);
	}],
	YYYY: [LS, GS("year")],
	Z: KS,
	ZZ: KS
};
function XS(e) {
	var t = e.afternoon;
	if (t !== void 0) {
		var n = e.hours;
		t ? n < 12 && (e.hours += 12) : n === 12 && (e.hours = 0), delete e.afternoon;
	}
}
function ZS(e) {
	e = rS(e, HS && HS.formats);
	for (var t = e.match(NS), n = t.length, r = 0; r < n; r += 1) {
		var i = t[r], a = YS[i], o = a && a[0], s = a && a[1];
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
		return XS(r), r;
	};
}
var QS = function(e, t, n, r) {
	try {
		if (["x", "X"].indexOf(t) > -1) return /* @__PURE__ */ new Date((t === "X" ? 1e3 : 1) * e);
		var i = ZS(t)(e), a = i.year, o = i.month, s = i.day, c = i.hours, l = i.minutes, u = i.seconds, d = i.milliseconds, f = i.zone, p = i.week, m = /* @__PURE__ */ new Date(), h = s || (!a && !o ? m.getDate() : 1), g = a || m.getFullYear(), _ = 0;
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
Jx.extend(oS), Jx.extend(eS), Jx.extend(iS), Jx.extend(sS), Jx.extend(CS), Jx.extend(DS), Jx.extend(jS), Jx.extend(MS), Jx.extend((function(e, t, n) {
	n.p.customParseFormat = !0, e && e.parseTwoDigitYear && (US = e.parseTwoDigitYear);
	var r = t.prototype, i = r.parse;
	r.parse = function(e) {
		var t = e.date, r = e.utc, a = e.args;
		this.$u = r;
		var o = a[1];
		if (typeof o == "string") {
			var s = a[2] === !0, c = a[3] === !0, l = s || c, u = a[2];
			c && (u = a[2]), HS = this.$locale(), !s && u && (HS = n.Ls[u]), this.$d = QS(t, o, r, n), this.init(), u && u !== !0 && (this.$L = this.locale(u).$L), l && t != this.format(o) && (this.$d = /* @__PURE__ */ new Date("")), HS = {};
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
function $S() {
	return Intl.DateTimeFormat().resolvedOptions().timeZone;
}
function eC(e) {
	let t = Eu("systemTimezone"), n = Eu("localTimezone") || $S();
	return t ? e ? Jx.tz(e, t).tz(n) : Jx().tz(n) : Jx(e);
}
function tC(e) {
	let t = Eu("systemTimezone"), n = Eu("localTimezone") || $S();
	return t ? e ? Jx.tz(e, n).tz(t) : Jx().tz(t) : Jx(e);
}
var nC = Jx, rC = [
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
function iC(e, t) {
	return nC(`${e}-${t + 1}-01`);
}
function aC(e, t, n) {
	let r = iC(e, t).startOf("week"), i = [], a = r, o = nC(n), s = eC().format("YYYY-MM-DD");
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
function oC(e) {
	return !e || e.toString() === "Invalid Date" ? "" : nC(e).set("hour", 0).set("minute", 0).set("second", 0).set("millisecond", 0).format("YYYY-MM-DD");
}
function sC(e) {
	let { year: t, monthIndex: n, from: r, to: i, preview: a, isUnavailable: o } = e, s = aC(t, n, ""), c = r ? nC(r) : null, l = i ? nC(i) : null, u = !l && c && a ? a : null, d = u && u.isAfter(c, "day") ? u : null, f = u && u.isBefore(c, "day") ? u : null;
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
function cC(e) {
	let [t, n] = e;
	return t && n && t > n ? [n, t] : [t, n];
}
function lC(e) {
	return `${e[0] ?? ""},${e[1] ?? ""}`;
}
function uC(e, t) {
	let [n, r] = e, i = t.format("YYYY-MM-DD");
	return !n || r ? [i, ""] : cC([n, i]);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/DatePicker/CalendarPanel.vue?vue&type=script&setup=true&lang.ts
var dC = { class: "select-none text-base text-ink-gray-9" }, fC = {
	key: 0,
	class: "flex items-center justify-between p-2 pb-0 gap-1"
}, pC = { class: "text-sm-medium text-ink-gray-7" }, mC = {
	key: 1,
	class: "flex items-center justify-between p-2 pb-0 gap-1"
}, hC = {
	key: 0,
	class: "flex items-center"
}, gC = { class: "p-2" }, _C = { class: "flex items-center text-xs-medium uppercase text-ink-gray-4 mb-1 gap-0.5" }, vC = { class: "flex flex-col gap-0.5" }, yC = {
	key: 0,
	class: "size-7",
	"aria-hidden": "true"
}, bC = [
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
], xC = {
	key: 1,
	class: "flex h-52 w-52",
	"aria-label": "Select month and year"
}, SC = [
	"data-selected",
	"aria-selected",
	"onClick"
], CC = [
	"data-selected",
	"aria-selected",
	"onClick"
], wC = 366, TC = /* @__PURE__ */ V({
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
			if (r.min && e.isBefore(r.min, "day") || r.max && e.isAfter(r.max, "day") || a > wC) return;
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
		return (t, n) => (W(), G("div", dC, [e.centerHeader ? (W(), G("div", fC, [
			J(R(sy), {
				class: P({ invisible: e.hidePrev }),
				label: "previous",
				variant: "ghost",
				icon: "lucide-chevron-left",
				onClick: n[0] ||= (e) => i("prev")
			}, null, 8, ["class"]),
			q("span", pC, I(R(rC)[e.currentMonth]) + " " + I(e.currentYear), 1),
			J(R(sy), {
				class: P({ invisible: e.hideNext }),
				label: "next",
				variant: "ghost",
				icon: "lucide-chevron-right",
				onClick: n[1] ||= (e) => i("next")
			}, null, 8, ["class"])
		])) : (W(), G("div", mC, [J(R(sy), {
			variant: "ghost",
			size: "sm",
			class: "text-sm-medium text-ink-gray-7",
			label: "cycle-calendar-view",
			onClick: n[2] ||= (e) => i("cycleView")
		}, {
			default: z(() => [fs(I(R(rC)[e.currentMonth]) + " " + I(e.currentYear), 1)]),
			_: 1
		}), e.view === "date" ? (W(), G("div", hC, [
			e.hidePrev ? X("", !0) : (W(), K(R(sy), {
				key: 0,
				label: "previous",
				variant: "ghost",
				icon: "lucide-chevron-left",
				onClick: n[3] ||= (e) => i("prev")
			})),
			e.todayLabel && !e.hideToday ? (W(), K(R(sy), {
				key: 1,
				label: e.todayLabel,
				variant: "ghost",
				class: "text-xs",
				onClick: n[4] ||= (e) => i("today")
			}, null, 8, ["label"])) : X("", !0),
			e.hideNext ? X("", !0) : (W(), K(R(sy), {
				key: 2,
				label: "next",
				variant: "ghost",
				icon: "lucide-chevron-right",
				onClick: n[5] ||= (e) => i("next")
			}))
		])) : X("", !0)])), q("div", gC, [e.view === "date" ? (W(), G("div", {
			key: 0,
			ref_key: "gridRef",
			ref: l,
			role: "grid",
			"aria-label": "Calendar dates",
			onMouseleave: n[6] ||= (e) => i("hoverCell", null)
		}, [q("div", _C, [(W(), G(U, null, ra(m, (e, t) => q("div", {
			key: t,
			class: "flex size-7 items-center justify-center"
		}, I(e), 1)), 64))]), q("div", vC, [(W(!0), G(U, null, ra(e.weeks, (t, n) => (W(), G("div", {
			key: n,
			class: "flex gap-0.5",
			role: "row"
		}, [(W(!0), G(U, null, ra(t, (t) => (W(), G(U, { key: t.key }, [e.hideOutOfMonth && !t.inMonth ? (W(), G("div", yC)) : (W(), G("button", {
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
		}, I(t.date.date()), 43, bC))], 64))), 128))]))), 128))])], 544)) : (W(), G("div", xC, [q("div", {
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
		}, I(t), 11, SC))), 128))], 512), q("div", {
			ref_key: "monthListRef",
			ref: s,
			class: "relative flex w-1/2 flex-col gap-0.5 overflow-y-auto pl-1.5",
			role: "listbox",
			"aria-label": "Select month"
		}, [(W(!0), G(U, null, ra(R(rC), (t, n) => (W(), G("button", {
			type: "button",
			key: t,
			class: P(["w-full text-ink-gray-8 shrink-0 h-7 rounded-4 py-1 text-sm leading-tighter text-center cursor-pointer transition-colors duration-100", n === e.currentMonth ? "bg-surface-gray-2 hover:bg-surface-gray-3" : " hover:bg-surface-gray-1"]),
			"data-selected": n === e.currentMonth ? "" : void 0,
			"aria-selected": n === e.currentMonth ? "true" : "false",
			onClick: (e) => i("selectMonth", n)
		}, I(t), 11, CC))), 128))], 512)]))])]));
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/DatePicker/composables.ts
function EC() {
	let e = /* @__PURE__ */ L("date"), t = /* @__PURE__ */ L(nC().year()), n = /* @__PURE__ */ L(nC().month());
	function r() {
		let e = iC(t.value, n.value).subtract(1, "month");
		t.value = e.year(), n.value = e.month();
	}
	function i() {
		let e = iC(t.value, n.value).add(1, "month");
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
function DC(e) {
	return {
		resolvedSide: Q(() => e.side ?? "bottom"),
		resolvedAlign: Q(() => e.align ?? "start"),
		resolvedOffset: Q(() => e.offset ?? 4)
	};
}
function OC(e) {
	return Q(() => e.typeable === !1);
}
function kC(e) {
	return Q(() => e.keepOpen === !0);
}
function AC(e) {
	return function(t) {
		if (!t) return null;
		let n = String(t).trim();
		if (!n) return null;
		let r = e();
		if (r) {
			let e = nC(n, r, !0);
			if (e.isValid()) return e;
		}
		let i = nC(n);
		if (i.isValid()) return i;
		let a = oC(n);
		if (a) {
			let e = nC(a);
			if (e.isValid()) return e;
		}
		return null;
	};
}
function jC(e, t, n) {
	return function(r) {
		let i = e(), a = t(), o = n();
		return !!(i && r.isBefore(nC(i), "day") || a && r.isAfter(nC(a), "day") || o?.(r));
	};
}
function MC(e) {
	let t = /* @__PURE__ */ L(null), n = null;
	function r() {
		let n = e.anchor();
		if (n?.isValid() && !e.isUnavailable(n)) {
			t.value = n;
			return;
		}
		let r = e.months().flatMap(({ year: e, month: t }) => aC(e, t, "").flat()).filter((t) => t.inMonth && !e.isUnavailable(t.date)), i = r.find((e) => e.isToday) ?? r[0];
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
var NC = "YYYY-MM-DD", PC = /* @__PURE__ */ V({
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
		let r = e, i = n, a = Ka(e, "modelValue"), { view: o, currentYear: s, currentMonth: c, prev: l, next: u, cycleView: d, selectMonth: f, selectYear: p, focusOn: m, resetView: h } = EC(), g = jC(() => r.min, () => r.max, () => r.isDateUnavailable), _ = Q(() => aC(s.value, c.value, a.value).map((e) => e.map((e) => ({
			...e,
			isUnavailable: g(e.date)
		})))), v = /* @__PURE__ */ L(null), { focusedDate: y, markOwnCommit: b, focus: x } = MC({
			key: () => a.value,
			anchor: () => a.value ? nC(a.value) : null,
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
			let t = e.format(NC);
			S(t), i("select", t);
		}
		function w() {
			let e = eC();
			if (g(e)) return;
			let t = e.format(NC);
			S(t), i("today", t);
		}
		return t({ focus: x }), (e, t) => (W(), K(TC, {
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
}), FC = /* @__PURE__ */ V({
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
		let r = e, i = Hv(() => r.portalTo), a = n, o = Q(() => r.open !== void 0), s = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(null), l = /* @__PURE__ */ L(null), u = Q({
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
		return (t, n) => (W(), K(R(E_), {
			open: u.value,
			"onUpdate:open": n[0] ||= (e) => u.value = e
		}, {
			default: z(() => [J(R(D_), {
				reference: e.reference,
				"as-child": ""
			}, {
				default: z(() => [(W(), K($i(e.trigger === "manual" ? R(Cf) : R(P_)), {
					ref_key: "triggerRef",
					ref: c,
					"as-child": "",
					"data-slot": "trigger"
				}, {
					default: z(() => [H(t.$slots, "trigger", F(Y(h.value)))]),
					_: 3
				}, 512))]),
				_: 3
			}, 8, ["reference"]), J(R(N_), { to: R(i) }, {
				default: z(() => [J(R(M_), {
					ref_key: "contentRef",
					ref: l,
					"data-slot": "content",
					class: "z-[100]",
					side: e.side,
					align: e.align,
					"side-offset": e.offset,
					"collision-padding": e.collisionPadding,
					style: N({ minWidth: e.matchTriggerWidth ? "var(--reka-popover-trigger-width)" : void 0 }),
					onInteractOutside: v,
					onEscapeKeyDown: _,
					onOpenAutoFocus: g
				}, {
					default: z(() => [e.bare ? H(t.$slots, "default", F(Z({ key: 0 }, h.value))) : (W(), K(Ky, { key: 1 }, {
						default: z(() => [H(t.$slots, "default", F(Y(h.value)))]),
						_: 3
					})), e.arrow ? (W(), K(R(O_), {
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
}), IC = ["onKeydown"], LC = /* @__PURE__ */ V({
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
		let r = e, i = n, a = ay(), o = Ka(e, "open"), s = Ka(e, "inputValue"), c = Ka(e, "typing"), l = /* @__PURE__ */ L(null), u = /* @__PURE__ */ L(null), d = /* @__PURE__ */ L(null), f = /* @__PURE__ */ L(), p = Q(() => {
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
		}), (t, n) => (W(), K(FC, {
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
			}, t.$attrs, { onKeydown: Gl(Ul(b, ["prevent"]), ["down"]) }), [H(t.$slots, "trigger", F(Y(x.value)), () => [J(R(Ny), {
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
			])])], 16, IC)]),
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
}), RC = {
	key: 0,
	"data-slot": "actions",
	"aria-label": "Shortcuts",
	class: "flex flex-col p-2 gap-0.5"
}, zC = "YYYY-MM-DD", BC = /* @__PURE__ */ V({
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
		let { resolvedSide: d, resolvedAlign: f, resolvedOffset: p } = DC(r), m = kC(r), h = OC(r), g = /* @__PURE__ */ L(""), _ = /* @__PURE__ */ L(r.modelValue || ""), v = jC(() => r.min, () => r.max, () => r.isDateUnavailable), y = AC(() => r.format);
		function b(e) {
			if (!e) {
				r.clearable ? g.value = "" : g.value = eC().format(zC);
				return;
			}
			let t = y(e);
			if (!t) {
				g.value = "";
				return;
			}
			g.value = t.format(zC);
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
			let n = nC(e);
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
				r.clearable ? (E(), e && !m.value && (o.value = !1)) : (O(eC()), e && !m.value && (o.value = !1));
				return;
			}
			let n = y(t);
			n && !v(n) ? (O(n), e && !m.value && (o.value = !1)) : w.value = S.value;
		}
		function O(e) {
			let t = nC(e);
			if (!t.isValid() || v(t)) return;
			let n = g.value;
			g.value = t.format(zC), g.value !== _.value && (i("update:modelValue", g.value), g.value !== n && i("change", g.value), _.value = g.value), T.value || (w.value = r.format ? C(g.value, r.format) : g.value);
		}
		function k(e) {
			O(e), m.value || (o.value = !1), T.value = !1;
		}
		function A() {
			E(), m.value || (o.value = !1), T.value = !1;
		}
		return (e, t) => (W(), K(LC, {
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
			default: z(({ close: t, open: n, disabled: i, setOpen: a }) => [q("div", { class: P(["flex", e.$slots.actions ? "w-fit divide-x divide-outline-gray-2" : "w-56"]) }, [e.$slots.actions ? (W(), G("aside", RC, [H(e.$slots, "actions", F(Y({
				selected: g.value,
				setDate: k,
				clear: A,
				close: t,
				open: n,
				disabled: i,
				setOpen: a
			})))])) : X("", !0), J(PC, {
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
}), VC = "YYYY-MM-DD", HC = /* @__PURE__ */ V({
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
		let r = e, i = n, a = Ka(e, "modelValue"), o = Q(() => a.value[0] ?? ""), s = Q(() => a.value[1] ?? ""), { view: c, currentYear: l, currentMonth: u, prev: d, next: f, cycleView: p, selectMonth: m, selectYear: h, focusOn: g, resetView: _ } = EC(), v = jC(() => r.min, () => r.max, () => r.isDateUnavailable), y = /* @__PURE__ */ L(null);
		function b(e, t) {
			return sC({
				year: e,
				monthIndex: t,
				from: o.value,
				to: s.value,
				preview: y.value ?? k.value,
				isUnavailable: v
			});
		}
		let x = Q(() => b(l.value, u.value)), S = Q(() => r.dualPane && c.value === "date"), C = Q(() => nC().year(l.value).month(u.value).add(1, "month")), w = Q(() => C.value.year()), T = Q(() => C.value.month()), E = Q(() => b(w.value, T.value)), D = /* @__PURE__ */ L(null), O = /* @__PURE__ */ L(null), { focusedDate: k, markOwnCommit: A, focus: j } = MC({
			key: () => lC(a.value),
			anchor: () => o.value ? nC(o.value) : null,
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
		function ee(e) {
			if (S.value) {
				let t = e.month() === u.value && e.year() === l.value, n = e.month() === T.value && e.year() === w.value;
				if (t || n) {
					k.value = e;
					return;
				}
			}
			g(e);
		}
		function te(e) {
			e[0] && e[1] && (y.value = null), A(lC(e)), a.value = e;
		}
		function ne(e) {
			if (v(e)) return;
			let t = uC([o.value, s.value], e);
			te(t), i("select", t);
		}
		function re() {
			let e = eC().startOf("day");
			if (v(e)) return;
			let t = e.format(VC), n = [t, t];
			te(n), i("today", n);
		}
		function M(e) {
			y.value = o.value && !s.value ? e : null;
		}
		return t({ focus: j }), (e, t) => (W(), G("div", { class: P(["flex", S.value ? "divide-x divide-outline-gray-2" : ""]) }, [J(TC, {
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
			onToday: re,
			onCycleView: R(p),
			onSelectMonth: R(m),
			onSelectYear: R(h),
			onSelectDate: ne,
			onHoverCell: M,
			onNavigate: ee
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
		]), S.value ? (W(), K(TC, {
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
			onSelectDate: ne,
			onHoverCell: M,
			onNavigate: ee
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
}), UC = {
	key: 0,
	"data-slot": "actions",
	"aria-label": "Shortcuts",
	class: "flex flex-col p-2 gap-0.5"
}, WC = "YYYY-MM-DD", GC = /* @__PURE__ */ V({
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
		let { resolvedSide: d, resolvedAlign: f, resolvedOffset: p } = DC(r), m = kC(r), h = OC(r), g = /* @__PURE__ */ L(""), _ = /* @__PURE__ */ L(""), v = jC(() => r.min, () => r.max, () => r.isDateUnavailable), y = AC(() => r.format);
		function b(e) {
			if (!e || !e.length) return ["", ""];
			let t = y(e[0] || ""), n = y(e[1] || "");
			return [t?.format(WC) || "", n?.format(WC) || ""];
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
		C(S()), w.value = lC([g.value, _.value]);
		function T() {
			C(S());
		}
		B(() => r.modelValue, () => {
			C(S());
		});
		let E = Q(() => O(g.value, _.value));
		function D(e) {
			if (!e) return "";
			let t = nC(e);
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
				M(), e && !m.value && (o.value = !1);
				return;
			}
			let [n, r] = x(t);
			n && !v(n) && (g.value = n.format(WC)), r && !v(r) ? _.value = r.format(WC) : r || (_.value = ""), ne([g.value, _.value]), re(), k.value = E.value, e && !m.value && g.value && _.value && (o.value = !1);
		}
		function ee(e) {
			g.value = e[0] ?? "", _.value = e[1] ?? "", g.value && _.value && (re(), m.value || (o.value = !1)), A.value = !1;
		}
		function te(e) {
			let t = nC(e);
			!t.isValid() || v(t) || ee(uC([g.value, _.value], t));
		}
		function ne(e) {
			let [t, n] = cC(e);
			g.value = t, _.value = n;
		}
		function re() {
			let e = lC([g.value, _.value]);
			if (e === w.value) return;
			let t = g.value && _.value ? [g.value, _.value] : [];
			i("update:modelValue", t), i("change", t), w.value = e;
		}
		function M() {
			!g.value && !_.value || (g.value = "", _.value = "", re(), k.value = "");
		}
		function ie() {
			M(), m.value || (o.value = !1), A.value = !1;
		}
		function ae(e) {
			let t = nC(e[0]), n = nC(e[1]);
			!t.isValid() || !n.isValid() || v(t) || v(n) || (ne([t.format(WC), n.format(WC)]), re(), A.value = !1);
		}
		return (e, t) => (W(), K(LC, {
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
			default: z(({ close: t, open: n, disabled: i, setOpen: a }) => [q("div", { class: P(["flex w-fit", e.$slots.actions ? "divide-x divide-outline-gray-2" : ""]) }, [e.$slots.actions ? (W(), G("aside", UC, [H(e.$slots, "actions", F(Y({
				fromDate: g.value,
				toDate: _.value,
				setDate: te,
				setRange: ae,
				clear: ie,
				close: t,
				open: n,
				disabled: i,
				setOpen: a
			})))])) : X("", !0), J(HC, {
				ref_key: "calendarRef",
				ref: l,
				"model-value": [g.value, _.value],
				"dual-pane": r.dualPane,
				"today-label": "Today",
				min: r.min,
				max: r.max,
				"is-date-unavailable": r.isDateUnavailable,
				onSelect: ee,
				onToday: ee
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
}), KC = "HH:mm", qC = "2000-01-01", JC = "YYYY-MM-DD";
function YC(e) {
	if (e.replace(/\[[^\]]*]/g, "").includes("s")) return !0;
	let t = nC(`${qC} 20:02:18`, `${JC} HH:mm:ss`, !0), n = t.second(0);
	return t.format(e) !== n.format(e);
}
function XC(e, t, n) {
	let r = parseInt(e, 10), i = parseInt(t, 10);
	return {
		valid: !0,
		hh24: e,
		mm: t,
		ss: n,
		total: r * 60 + i
	};
}
function ZC(e, t) {
	let n = t || KC, r = e.trim(), i = [nC(r, n, !0), nC(`${qC} ${r}`, `${JC} ${n}`, !0)].find((e) => e.isValid());
	return i ? XC(i.format("HH"), i.format("mm"), YC(n) ? i.format("ss") : void 0) : { valid: !1 };
}
function QC(e, t = KC) {
	if (!e) return { valid: !1 };
	let n = ZC(e, t);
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
function $C(e, t = KC) {
	if (!e) return "";
	if (/^\d{2}:\d{2}$/.test(e) || /^\d{2}:\d{2}:\d{2}$/.test(e)) return e;
	let n = QC(e, t);
	return n.valid ? n.ss ? `${n.hh24}:${n.mm}:${n.ss}` : `${n.hh24}:${n.mm}` : "";
}
function ew(e, t = KC) {
	if (!e) return "";
	let n = e.length === 8 ? "HH:mm:ss" : "HH:mm", r = nC(`${qC} ${e}`, `${JC} ${n}`, !0);
	return r.isValid() ? r.format(t || KC) : e;
}
function tw(e) {
	if (!e || !/^\d{2}:\d{2}(:\d{2})?$/.test(e)) return null;
	let [t, n] = e.split(":").map((e) => parseInt(e, 10));
	return t > 23 || n > 59 ? null : t * 60 + n;
}
function nw(e, t, n) {
	return t != null && e < t || n != null && e > n;
}
function rw({ interval: e, format: t, minMinutes: n, maxMinutes: r }) {
	let i = [];
	for (let a = 0; a < 1440; a += e) {
		if (nw(a, n, r)) continue;
		let e = `${Math.floor(a / 60).toString().padStart(2, "0")}:${(a % 60).toString().padStart(2, "0")}`;
		i.push({
			value: e,
			label: ew(e, t)
		});
	}
	return i;
}
function iw(e, t) {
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
var aw = [
	"data-value",
	"id",
	"aria-selected",
	"onClick",
	"onMouseenter"
], ow = { class: "truncate" }, sw = /* @__PURE__ */ V({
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
		let r = e, i = n, a = Hv(), o = Q(() => r.side ?? "bottom"), s = Q(() => r.align ?? "start"), c = Q(() => r.offset ?? 4), l = Q(() => r.keepOpen === !0), u = Q(() => r.format ?? "HH:mm"), d = Q(() => r.typeable === !1), f = /* @__PURE__ */ L(null), p = Q(() => f.value?.inputElement ?? void 0), m = /* @__PURE__ */ L(null);
		function h(e) {
			let t = e.target, n = f.value?.inputElement?.parentElement;
			t && n?.contains(t) && e.preventDefault();
		}
		let g = Math.random().toString(36).slice(2, 9), _ = /* @__PURE__ */ L(r.open === !0), v = /* @__PURE__ */ L($C(r.modelValue || "", u.value)), y = /* @__PURE__ */ L(ew(v.value, u.value)), b = /* @__PURE__ */ L(!1), x = /* @__PURE__ */ L(-1), S = `tp-${g}-listbox`;
		function C(e) {
			return `tp-${g}-${e}`;
		}
		let w = Q(() => x.value > -1 ? C(x.value) : void 0), T = Q(() => tw(r.min ?? "")), E = Q(() => tw(r.max ?? "")), D = Q(() => r.options?.length ? r.options.map((e) => {
			let t = $C(e.value) || e.value;
			return {
				value: t,
				label: e.label || ew(t, u.value)
			};
		}) : rw({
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
			let t = QC(y.value, u.value);
			if (!t.valid) return {
				exact: null,
				nearest: null
			};
			let n = t.ss ? `${t.hh24}:${t.mm}:${t.ss}` : `${t.hh24}:${t.mm}`, r = n.length === 8 ? n.slice(0, 5) : n, i = e.find((e) => e.value === r) ?? null;
			if (i) return {
				exact: i,
				nearest: null
			};
			let a = iw(t.total, e);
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
			let t = $C(e || "", u.value);
			t !== v.value && (v.value = t, b.value || (y.value = ew(t, u.value)));
		}), B(() => u.value, () => {
			b.value || (y.value = ew(v.value, u.value));
		}), B(y, () => {
			if (!_.value) return;
			let e = ew(v.value, u.value);
			y.value !== e && (b.value = !0, x.value = -1);
		});
		function j(e) {
			let t = v.value;
			v.value = e, y.value = ew(e, u.value), b.value = !1, i("update:modelValue", e), e !== t && i("change", e);
		}
		function ee(e) {
			if (!e) {
				j("");
				return;
			}
			let t = ew(v.value, u.value);
			if (e === t) {
				y.value = t, b.value = !1;
				return;
			}
			let n = QC(e, u.value);
			if (!n.valid || nw(n.total, T.value, E.value)) {
				y.value = ew(v.value, u.value), b.value = !1;
				return;
			}
			let r = n.ss ? `${n.hh24}:${n.mm}:${n.ss}` : `${n.hh24}:${n.mm}`;
			if (d.value && !D.value.some((e) => e.value === A(r))) {
				let e = iw(n.total, D.value);
				if (e > -1) {
					let t = D.value[e].value;
					j(r.length === 8 && t.length === 5 ? `${t}${r.slice(5)}` : t);
					return;
				}
			}
			j(r);
		}
		function te(e) {
			j(e), l.value || (_.value = !1, de());
		}
		function ne(e) {
			r.disabled && e || (_.value = e);
		}
		function re() {
			ne(!1);
		}
		function M() {
			r.openOnClick && !_.value && (_.value = !0), d.value || N();
		}
		function ie() {
			r.openOnFocus && !_.value && (_.value = !0), d.value || N();
		}
		function ae(e) {
			let t = e.relatedTarget;
			t && m.value?.contains(t) || (ee(y.value), _.value = !1);
		}
		function oe() {
			if (_.value && x.value > -1 && !b.value) {
				te(D.value[x.value].value);
				return;
			}
			ee(y.value), l.value || (_.value = !1, de());
		}
		function se() {
			if (!_.value) {
				_.value = !0;
				return;
			}
			le(1);
		}
		function ce() {
			if (!_.value) {
				_.value = !0;
				return;
			}
			le(-1);
		}
		function le(e) {
			let t = D.value;
			if (t.length) {
				if (x.value === -1) {
					let e = b.value ? (O.value.exact ?? O.value.nearest)?.value : A(v.value), n = e ? t.findIndex((t) => t.value === e) : -1;
					x.value = n > -1 ? n : 0;
				} else x.value = (x.value + e + t.length) % t.length;
				b.value = !1, fe();
			}
		}
		function ue(e) {
			_.value && (e.preventDefault(), _.value = !1, de());
		}
		function N() {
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
			open: () => ne(!0),
			close: re,
			focus: (e) => {
				f.value?.focus(e);
			}
		}), (t, n) => (W(), K(R(E_), {
			open: _.value,
			"onUpdate:open": n[3] ||= (e) => _.value = e
		}, {
			default: z(() => [J(R(D_), {
				reference: p.value,
				"as-child": ""
			}, {
				default: z(() => [q("div", F(Y(t.$attrs)), [J(R(Ny), {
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
					onFocus: ie,
					onClick: M,
					onBlur: ae,
					onKeydown: [
						Gl(Ul(oe, ["prevent"]), ["enter"]),
						Gl(Ul(se, ["prevent"]), ["down"]),
						Gl(Ul(ce, ["prevent"]), ["up"]),
						Gl(ue, ["esc"])
					]
				}, ia({
					suffix: z(() => [H(t.$slots, "suffix", F(Y({
						open: _.value,
						disabled: e.disabled,
						setOpen: ne,
						close: re
					})), () => [q("span", {
						"data-slot": "chevron",
						class: "lucide-chevron-down size-4 cursor-pointer",
						"aria-hidden": "true",
						onMousedown: n[0] ||= Ul((e) => ne(!_.value), ["prevent"])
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
			}, 8, ["reference"]), J(R(N_), { to: R(a) }, {
				default: z(() => [J(R(M_), {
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
						onClick: (t) => te(e.value),
						onMouseenter: (e) => x.value = t
					}, [q("span", ow, I(e.label), 1)], 42, aw))), 128))], 512)]),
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
}), cw = {
	key: 0,
	"data-slot": "actions",
	"aria-label": "Shortcuts",
	class: "flex flex-col p-2 gap-0.5"
}, lw = { class: "flex flex-col" }, uw = { class: "flex flex-col gap-2 p-2 pt-0" }, dw = "YYYY-MM-DD", fw = "YYYY-MM-DD HH:mm:ss", pw = /* @__PURE__ */ V({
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
			j.value &&= (ne(), !1);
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
		let { resolvedSide: f, resolvedAlign: p, resolvedOffset: m } = DC(r), h = kC(r), g = OC(r), _ = /* @__PURE__ */ L(""), v = /* @__PURE__ */ L(""), y = /* @__PURE__ */ L(r.modelValue || ""), b = AC(() => r.format), x = Q(() => r.min), S = Q(() => r.max), C = Q(() => x.value ? b(x.value) : null), w = Q(() => S.value ? b(S.value) : null);
		function T(e) {
			return !!(r.isDateUnavailable?.(e) || C.value && e.endOf("day").isBefore(C.value) || w.value && e.startOf("day").isAfter(w.value));
		}
		function E(e) {
			if (!e) {
				if (r.clearable) _.value = "", v.value = "";
				else {
					let e = eC();
					_.value = e.format(dw), v.value = e.format("HH:mm:ss");
				}
				return;
			}
			let t = b(e);
			if (!t) {
				_.value = "", v.value = "";
				return;
			}
			_.value = t.format(dw), v.value = t.format("HH:mm:ss");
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
			let e = nC(`${_.value} ${v.value || "00:00:00"}`);
			return e.isValid() ? e.format(fw) : "";
		}), k = Q(() => O.value ? r.format ? nC(O.value).format(r.format) : O.value : ""), A = /* @__PURE__ */ L(k.value), j = /* @__PURE__ */ L(!1);
		B(k, (e) => {
			j.value || (A.value = e);
		});
		let ee = Q(() => !C.value || !_.value ? "" : nC(_.value).isSame(C.value, "day") ? C.value.format("HH:mm:ss") : ""), te = Q(() => !w.value || !_.value ? "" : nC(_.value).isSame(w.value, "day") ? w.value.format("HH:mm:ss") : "");
		B([
			ee,
			te,
			v,
			_
		], () => {
			if (!_.value || !v.value) return;
			let e = nC(`${_.value} ${v.value}`);
			C.value && e.isBefore(C.value) && (v.value = ee.value || v.value), w.value && e.isAfter(w.value) && (v.value = te.value || v.value);
		});
		function ne(e = !1) {
			let t = A.value.trim();
			if (!t) {
				if (r.clearable) oe();
				else {
					let e = eC();
					re(e), v.value = e.format("HH:mm:ss"), ae();
				}
				e && !h.value && (o.value = !1);
				return;
			}
			let n = b(t);
			n && !T(n) ? (re(n), v.value = n.format("HH:mm:ss"), ae(), e && !h.value && (o.value = !1)) : A.value = k.value;
		}
		function re(e) {
			let t = nC(e);
			!t.isValid() || T(t) || (_.value = t.format(dw));
		}
		function M(e) {
			re(e), ae(), j.value = !1, Jn(() => u.value?.focus?.());
		}
		function ie(e) {
			v.value = e, j.value = !1, _.value && ae();
		}
		function ae() {
			if (!_.value) {
				oe();
				return;
			}
			let e = O.value, t = tC(e).format(fw);
			t !== y.value && (i("update:modelValue", t), i("change", t), y.value = t), j.value || (A.value = k.value);
		}
		function oe() {
			!_.value && !v.value || (_.value = "", v.value = "", i("update:modelValue", ""), i("change", ""), y.value = "", A.value = "");
		}
		function se(e) {
			re(e), v.value = eC().format("HH:mm:ss"), ae(), j.value = !1, h.value || (o.value = !1);
		}
		function ce() {
			oe(), h.value || (o.value = !1), j.value = !1;
		}
		return (e, t) => (W(), K(LC, {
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
			onBlur: t[3] ||= (e) => ne(),
			onEnter: t[4] ||= (e) => ne(!0),
			onOpen: s,
			onClose: c,
			onRequestFocus: d
		}, ia({
			default: z(({ close: t, open: n, disabled: i, setOpen: a }) => [q("div", { class: P(["flex", e.$slots.actions ? "w-fit divide-x divide-outline-gray-2" : "w-56"]) }, [e.$slots.actions ? (W(), G("aside", cw, [H(e.$slots, "actions", F(Y({
				selected: _.value,
				time: v.value,
				setDate: M,
				clear: ce,
				close: t,
				open: n,
				disabled: i,
				setOpen: a
			})))])) : X("", !0), q("div", lw, [J(PC, {
				ref_key: "calendarRef",
				ref: l,
				"model-value": _.value,
				"today-label": "Now",
				min: x.value,
				max: S.value,
				"is-date-unavailable": r.isDateUnavailable,
				onSelect: M,
				onToday: se
			}, null, 8, [
				"model-value",
				"min",
				"max",
				"is-date-unavailable"
			]), q("div", uw, [J(sw, {
				ref_key: "timePickerRef",
				ref: u,
				modelValue: v.value,
				typeable: r.typeable,
				side: "bottom",
				align: "start",
				placeholder: "Select time",
				min: ee.value,
				max: te.value,
				onChange: ie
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
}), mw = /* @__PURE__ */ V({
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
		let n = vy(), r = e, i = ba(), a = Q(() => (/* @__PURE__ */ new Set([
			"select",
			"combobox",
			"multiselect",
			"date",
			"daterange",
			"datetime",
			"time"
		])).has(r.type)), o = Q(() => {
			switch (r.type) {
				case "select": return xb;
				case "combobox": return Qb;
				case "multiselect": return vx;
				case "textarea": return wb;
				case "checkbox": return Ob;
				case "date": return BC;
				case "daterange": return GC;
				case "datetime": return pw;
				case "time": return sw;
				default: return Ny;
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
}), { entries: hw, setPrototypeOf: gw, isFrozen: _w, getPrototypeOf: vw, getOwnPropertyDescriptor: yw } = Object, { freeze: bw, seal: xw, create: Sw } = Object, { apply: Cw, construct: ww } = typeof Reflect < "u" && Reflect;
bw ||= function(e) {
	return e;
}, xw ||= function(e) {
	return e;
}, Cw ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, ww ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var Tw = zw(Array.prototype.forEach), Ew = zw(Array.prototype.lastIndexOf), Dw = zw(Array.prototype.pop), Ow = zw(Array.prototype.push), kw = zw(Array.prototype.splice), Aw = zw(String.prototype.toLowerCase), jw = zw(String.prototype.toString), Mw = zw(String.prototype.match), Nw = zw(String.prototype.replace), Pw = zw(String.prototype.indexOf), Fw = zw(String.prototype.trim), Iw = zw(Object.prototype.hasOwnProperty), Lw = zw(RegExp.prototype.test), Rw = Bw(TypeError);
function zw(e) {
	return function(t) {
		t instanceof RegExp && (t.lastIndex = 0);
		var n = [...arguments].slice(1);
		return Cw(e, t, n);
	};
}
function Bw(e) {
	return function() {
		return ww(e, [...arguments]);
	};
}
function Vw(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Aw;
	gw && gw(e, null);
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (_w(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function Hw(e) {
	for (let t = 0; t < e.length; t++) Iw(e, t) || (e[t] = null);
	return e;
}
function Uw(e) {
	let t = Sw(null);
	for (let [n, r] of hw(e)) Iw(e, n) && (t[n] = Array.isArray(r) ? Hw(r) : r && typeof r == "object" && r.constructor === Object ? Uw(r) : r);
	return t;
}
function Ww(e, t) {
	for (; e !== null;) {
		let n = yw(e, t);
		if (n) {
			if (n.get) return zw(n.get);
			if (typeof n.value == "function") return zw(n.value);
		}
		e = vw(e);
	}
	function n() {
		return null;
	}
	return n;
}
var Gw = bw(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), Kw = bw(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.enterkeyhint.exportparts.filter.font.g.glyph.glyphref.hkern.image.inputmode.line.lineargradient.marker.mask.metadata.mpath.part.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), qw = bw([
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
]), Jw = bw([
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
]), Yw = bw(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), Xw = bw([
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
]), Zw = bw(["#text"]), Qw = bw(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns.slot".split(".")), $w = bw(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-rendering.textlength.type.u1.u2.unicode.values.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), eT = bw(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), tT = bw([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), nT = xw(/\{\{[\w\W]*|[\w\W]*\}\}/gm), rT = xw(/<%[\w\W]*|[\w\W]*%>/gm), iT = xw(/\$\{[\w\W]*/gm), aT = xw(/^data-[\-\w.\u00B7-\uFFFF]+$/), oT = xw(/^aria-[\-\w]+$/), sT = xw(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), cT = xw(/^(?:\w+script|data):/i), lT = xw(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), uT = xw(/^html$/i), dT = xw(/^[a-z][.\w]*(-[.\w]+)+$/i), fT = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	ARIA_ATTR: oT,
	ATTR_WHITESPACE: lT,
	CUSTOM_ELEMENT: dT,
	DATA_ATTR: aT,
	DOCTYPE_NAME: uT,
	ERB_EXPR: rT,
	IS_ALLOWED_URI: sT,
	IS_SCRIPT_OR_DATA: cT,
	MUSTACHE_EXPR: nT,
	TMPLIT_EXPR: iT
}), pT = {
	element: 1,
	text: 3,
	progressingInstruction: 7,
	comment: 8,
	document: 9
}, mT = function() {
	return typeof window > "u" ? null : window;
}, hT = function(e, t) {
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
}, gT = function() {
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
function _T() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : mT(), t = (e) => _T(e);
	if (t.version = "3.4.0", t.removed = [], !e || !e.document || e.document.nodeType !== pT.document || !e.Element) return t.isSupported = !1, t;
	let { document: n } = e, r = n, i = r.currentScript, { DocumentFragment: a, HTMLTemplateElement: o, Node: s, Element: c, NodeFilter: l, NamedNodeMap: u = e.NamedNodeMap || e.MozNamedAttrMap, HTMLFormElement: d, DOMParser: f, trustedTypes: p } = e, m = c.prototype, h = Ww(m, "cloneNode"), g = Ww(m, "remove"), _ = Ww(m, "nextSibling"), v = Ww(m, "childNodes"), y = Ww(m, "parentNode");
	if (typeof o == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let b, x = "", { implementation: S, createNodeIterator: C, createDocumentFragment: w, getElementsByTagName: T } = n, { importNode: E } = r, D = gT();
	t.isSupported = typeof hw == "function" && typeof y == "function" && S && S.createHTMLDocument !== void 0;
	let { MUSTACHE_EXPR: O, ERB_EXPR: k, TMPLIT_EXPR: A, DATA_ATTR: j, ARIA_ATTR: ee, IS_SCRIPT_OR_DATA: te, ATTR_WHITESPACE: ne, CUSTOM_ELEMENT: re } = fT, { IS_ALLOWED_URI: M } = fT, ie = null, ae = Vw({}, [
		...Gw,
		...Kw,
		...qw,
		...Yw,
		...Zw
	]), oe = null, se = Vw({}, [
		...Qw,
		...$w,
		...eT,
		...tT
	]), ce = Object.seal(Sw(null, {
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
	})), le = null, ue = null, N = Object.seal(Sw(null, {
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
	})), de = !0, fe = !0, pe = !1, me = !0, P = !1, F = !0, he = !1, ge = !1, _e = !1, ve = !1, ye = !1, be = !1, xe = !0, I = !1, Se = !0, Ce = !1, we = {}, Te = null, Ee = Vw({}, [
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
	]), De = null, Oe = Vw({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), ke = null, Ae = Vw({}, [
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
	]), je = "http://www.w3.org/1998/Math/MathML", Me = "http://www.w3.org/2000/svg", Ne = "http://www.w3.org/1999/xhtml", Pe = Ne, Fe = !1, Ie = null, Le = Vw({}, [
		je,
		Me,
		Ne
	], jw), Re = Vw({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]), ze = Vw({}, ["annotation-xml"]), Be = Vw({}, [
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
			if ((!e || typeof e != "object") && (e = {}), e = Uw(e), Ve = He.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, Ue = Ve === "application/xhtml+xml" ? jw : Aw, ie = Iw(e, "ALLOWED_TAGS") ? Vw({}, e.ALLOWED_TAGS, Ue) : ae, oe = Iw(e, "ALLOWED_ATTR") ? Vw({}, e.ALLOWED_ATTR, Ue) : se, Ie = Iw(e, "ALLOWED_NAMESPACES") ? Vw({}, e.ALLOWED_NAMESPACES, jw) : Le, ke = Iw(e, "ADD_URI_SAFE_ATTR") ? Vw(Uw(Ae), e.ADD_URI_SAFE_ATTR, Ue) : Ae, De = Iw(e, "ADD_DATA_URI_TAGS") ? Vw(Uw(Oe), e.ADD_DATA_URI_TAGS, Ue) : Oe, Te = Iw(e, "FORBID_CONTENTS") ? Vw({}, e.FORBID_CONTENTS, Ue) : Ee, le = Iw(e, "FORBID_TAGS") ? Vw({}, e.FORBID_TAGS, Ue) : Uw({}), ue = Iw(e, "FORBID_ATTR") ? Vw({}, e.FORBID_ATTR, Ue) : Uw({}), we = Iw(e, "USE_PROFILES") ? e.USE_PROFILES : !1, de = e.ALLOW_ARIA_ATTR !== !1, fe = e.ALLOW_DATA_ATTR !== !1, pe = e.ALLOW_UNKNOWN_PROTOCOLS || !1, me = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, P = e.SAFE_FOR_TEMPLATES || !1, F = e.SAFE_FOR_XML !== !1, he = e.WHOLE_DOCUMENT || !1, ve = e.RETURN_DOM || !1, ye = e.RETURN_DOM_FRAGMENT || !1, be = e.RETURN_TRUSTED_TYPE || !1, _e = e.FORCE_BODY || !1, xe = e.SANITIZE_DOM !== !1, I = e.SANITIZE_NAMED_PROPS || !1, Se = e.KEEP_CONTENT !== !1, Ce = e.IN_PLACE || !1, M = e.ALLOWED_URI_REGEXP || sT, Pe = e.NAMESPACE || Ne, Re = e.MATHML_TEXT_INTEGRATION_POINTS || Re, ze = e.HTML_INTEGRATION_POINTS || ze, ce = e.CUSTOM_ELEMENT_HANDLING || Sw(null), e.CUSTOM_ELEMENT_HANDLING && Ke(e.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (ce.tagNameCheck = e.CUSTOM_ELEMENT_HANDLING.tagNameCheck), e.CUSTOM_ELEMENT_HANDLING && Ke(e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (ce.attributeNameCheck = e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), e.CUSTOM_ELEMENT_HANDLING && typeof e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (ce.allowCustomizedBuiltInElements = e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), P && (fe = !1), ye && (ve = !0), we && (ie = Vw({}, Zw), oe = Sw(null), we.html === !0 && (Vw(ie, Gw), Vw(oe, Qw)), we.svg === !0 && (Vw(ie, Kw), Vw(oe, $w), Vw(oe, tT)), we.svgFilters === !0 && (Vw(ie, qw), Vw(oe, $w), Vw(oe, tT)), we.mathMl === !0 && (Vw(ie, Yw), Vw(oe, eT), Vw(oe, tT))), N.tagCheck = null, N.attributeCheck = null, e.ADD_TAGS && (typeof e.ADD_TAGS == "function" ? N.tagCheck = e.ADD_TAGS : (ie === ae && (ie = Uw(ie)), Vw(ie, e.ADD_TAGS, Ue))), e.ADD_ATTR && (typeof e.ADD_ATTR == "function" ? N.attributeCheck = e.ADD_ATTR : (oe === se && (oe = Uw(oe)), Vw(oe, e.ADD_ATTR, Ue))), e.ADD_URI_SAFE_ATTR && Vw(ke, e.ADD_URI_SAFE_ATTR, Ue), e.FORBID_CONTENTS && (Te === Ee && (Te = Uw(Te)), Vw(Te, e.FORBID_CONTENTS, Ue)), e.ADD_FORBID_CONTENTS && (Te === Ee && (Te = Uw(Te)), Vw(Te, e.ADD_FORBID_CONTENTS, Ue)), Se && (ie["#text"] = !0), he && Vw(ie, [
				"html",
				"head",
				"body"
			]), ie.table && (Vw(ie, ["tbody"]), delete le.tbody), e.TRUSTED_TYPES_POLICY) {
				if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw Rw("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
				if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Rw("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
				b = e.TRUSTED_TYPES_POLICY, x = b.createHTML("");
			} else b === void 0 && (b = hT(p, i)), b !== null && typeof x == "string" && (x = b.createHTML(""));
			bw && bw(e), We = e;
		}
	}, Je = Vw({}, [
		...Kw,
		...qw,
		...Jw
	]), Ye = Vw({}, [...Yw, ...Xw]), Xe = function(e) {
		let t = y(e);
		(!t || !t.tagName) && (t = {
			namespaceURI: Pe,
			tagName: "template"
		});
		let n = Aw(e.tagName), r = Aw(t.tagName);
		return Ie[e.namespaceURI] ? e.namespaceURI === Me ? t.namespaceURI === Ne ? n === "svg" : t.namespaceURI === je ? n === "svg" && (r === "annotation-xml" || Re[r]) : !!Je[n] : e.namespaceURI === je ? t.namespaceURI === Ne ? n === "math" : t.namespaceURI === Me ? n === "math" && ze[r] : !!Ye[n] : e.namespaceURI === Ne ? t.namespaceURI === Me && !ze[r] || t.namespaceURI === je && !Re[r] ? !1 : !Ye[n] && (Be[n] || !Je[n]) : !!(Ve === "application/xhtml+xml" && Ie[e.namespaceURI]) : !1;
	}, Ze = function(e) {
		Ow(t.removed, { element: e });
		try {
			y(e).removeChild(e);
		} catch {
			g(e);
		}
	}, Qe = function(e, n) {
		try {
			Ow(t.removed, {
				attribute: n.getAttributeNode(e),
				from: n
			});
		} catch {
			Ow(t.removed, {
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
			let t = Mw(e, /^[\r\n\t ]+/);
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
		Tw(e, (e) => {
			e.call(t, n, r, We);
		});
	}
	let it = function(e) {
		let n = null;
		if (rt(D.beforeSanitizeElements, e, null), tt(e)) return Ze(e), !0;
		let r = Ue(e.nodeName);
		if (rt(D.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: ie
		}), F && e.hasChildNodes() && !nt(e.firstElementChild) && Lw(/<[/\w!]/g, e.innerHTML) && Lw(/<[/\w!]/g, e.textContent) || F && e.namespaceURI === Ne && r === "style" && nt(e.firstElementChild) || e.nodeType === pT.progressingInstruction || F && e.nodeType === pT.comment && Lw(/<[/\w]/g, e.data)) return Ze(e), !0;
		if (le[r] || !(N.tagCheck instanceof Function && N.tagCheck(r)) && !ie[r]) {
			if (!le[r] && ot(r) && (ce.tagNameCheck instanceof RegExp && Lw(ce.tagNameCheck, r) || ce.tagNameCheck instanceof Function && ce.tagNameCheck(r))) return !1;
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
		return e instanceof c && !Xe(e) || (r === "noscript" || r === "noembed" || r === "noframes") && Lw(/<\/no(script|embed|frames)/i, e.innerHTML) ? (Ze(e), !0) : (P && e.nodeType === pT.text && (n = e.textContent, Tw([
			O,
			k,
			A
		], (e) => {
			n = Nw(n, e, " ");
		}), e.textContent !== n && (Ow(t.removed, { element: e.cloneNode() }), e.textContent = n)), rt(D.afterSanitizeElements, e, null), !1);
	}, at = function(e, t, r) {
		if (ue[t] || xe && (t === "id" || t === "name") && (r in n || r in Ge)) return !1;
		if (!(fe && !ue[t] && Lw(j, t)) && !(de && Lw(ee, t)) && !(N.attributeCheck instanceof Function && N.attributeCheck(t, e))) {
			if (!oe[t] || ue[t]) {
				if (!(ot(e) && (ce.tagNameCheck instanceof RegExp && Lw(ce.tagNameCheck, e) || ce.tagNameCheck instanceof Function && ce.tagNameCheck(e)) && (ce.attributeNameCheck instanceof RegExp && Lw(ce.attributeNameCheck, t) || ce.attributeNameCheck instanceof Function && ce.attributeNameCheck(t, e)) || t === "is" && ce.allowCustomizedBuiltInElements && (ce.tagNameCheck instanceof RegExp && Lw(ce.tagNameCheck, r) || ce.tagNameCheck instanceof Function && ce.tagNameCheck(r)))) return !1;
			} else if (!ke[t] && !Lw(M, Nw(r, ne, "")) && !((t === "src" || t === "xlink:href" || t === "href") && e !== "script" && Pw(r, "data:") === 0 && De[e]) && !(pe && !Lw(te, Nw(r, ne, ""))) && r) return !1;
		}
		return !0;
	}, ot = function(e) {
		return e !== "annotation-xml" && Mw(e, re);
	}, st = function(e) {
		rt(D.beforeSanitizeAttributes, e, null);
		let { attributes: n } = e;
		if (!n || tt(e)) return;
		let r = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: oe,
			forceKeepAttr: void 0
		}, i = n.length;
		for (; i--;) {
			let { name: a, namespaceURI: o, value: s } = n[i], c = Ue(a), l = s, u = a === "value" ? l : Fw(l);
			if (r.attrName = c, r.attrValue = u, r.keepAttr = !0, r.forceKeepAttr = void 0, rt(D.uponSanitizeAttribute, e, r), u = r.attrValue, I && (c === "id" || c === "name") && (Qe(a, e), u = "user-content-" + u), F && Lw(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, u)) {
				Qe(a, e);
				continue;
			}
			if (c === "attributename" && Mw(u, "href")) {
				Qe(a, e);
				continue;
			}
			if (r.forceKeepAttr) continue;
			if (!r.keepAttr) {
				Qe(a, e);
				continue;
			}
			if (!me && Lw(/\/>/i, u)) {
				Qe(a, e);
				continue;
			}
			P && Tw([
				O,
				k,
				A
			], (e) => {
				u = Nw(u, e, " ");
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
				o ? e.setAttributeNS(o, a, u) : e.setAttribute(a, u), tt(e) ? Ze(e) : Dw(t.removed);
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
			if (e = e.toString(), typeof e != "string") throw Rw("dirty is not a string, aborting");
		} else throw Rw("toString is not a function");
		if (!t.isSupported) return e;
		if (ge || qe(n), t.removed = [], typeof e == "string" && (Ce = !1), Ce) {
			if (e.nodeName) {
				let t = Ue(e.nodeName);
				if (!ie[t] || le[t]) throw Rw("root node is forbidden and cannot be sanitized in-place");
			}
		} else if (e instanceof s) i = $e("<!---->"), o = i.ownerDocument.importNode(e, !0), o.nodeType === pT.element && o.nodeName === "BODY" || o.nodeName === "HTML" ? i = o : i.appendChild(o);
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
				Tw([
					O,
					k,
					A
				], (t) => {
					e = Nw(e, t, " ");
				}), i.innerHTML = e;
			}
			if (ye) for (l = w.call(i.ownerDocument); i.firstChild;) l.appendChild(i.firstChild);
			else l = i;
			return (oe.shadowroot || oe.shadowrootmode) && (l = E.call(r, l, !0)), l;
		}
		let d = he ? i.outerHTML : i.innerHTML;
		return he && ie["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && Lw(uT, i.ownerDocument.doctype.name) && (d = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + d), P && Tw([
			O,
			k,
			A
		], (e) => {
			d = Nw(d, e, " ");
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
		typeof t == "function" && Ow(D[e], t);
	}, t.removeHook = function(e, t) {
		if (t !== void 0) {
			let n = Ew(D[e], t);
			return n === -1 ? void 0 : kw(D[e], n, 1)[0];
		}
		return Dw(D[e]);
	}, t.removeHooks = function(e) {
		D[e] = [];
	}, t.removeAllHooks = function() {
		D = gT();
	}, t;
}
var vT = _T(), yT = ["innerHTML"], bT = /* @__PURE__ */ V({
	__name: "ErrorMessage",
	props: { message: {} },
	setup(e) {
		let t = e, n = {
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			"\"": "&quot;",
			"'": "&#39;"
		}, r = Q(() => xy(t.message));
		function i(e) {
			return vT.isSupported ? vT.sanitize(e) : e.replace(/[&<>"']/g, (e) => n[e]);
		}
		let a = Q(() => r.value.map(i).join("\n"));
		return (e, t) => r.value.length ? (W(), G("div", {
			key: 0,
			class: "whitespace-pre-line text-sm text-ink-red-7",
			role: "alert",
			innerHTML: a.value
		}, null, 8, yT)) : X("", !0);
	}
}), xT = Cu("dialog-stack", () => ({
	dialogs: /* @__PURE__ */ L([]),
	nextId: 0
})).dialogs, ST = { key: 0 }, CT = /* @__PURE__ */ on([]), wT = /* @__PURE__ */ V({
	__name: "Dialogs",
	setup(e) {
		let t = Symbol.for("frappe-ui.dialogs-host"), n = hr(t, !1);
		mr(t, !0);
		let r = Symbol("dialogs-host");
		function i() {
			n || (CT.value.includes(r) || (CT.value = [...CT.value, r]), CT.value.length);
		}
		function a() {
			CT.value = CT.value.filter((e) => e !== r);
		}
		Bi(i), Wi(a), ji(i), Mi(a);
		let o = Q(() => CT.value[0] === r);
		return (e, t) => o.value ? (W(), G("div", ST, [(W(!0), G(U, null, ra(R(xT), (e) => (W(), K($i(e.component), { key: e.id }))), 128))])) : X("", !0);
	}
}), TT = 1, ET = new class {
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
		let { message: t, ...n } = e, r = typeof e.id == "number" || e.id && e.id?.length > 0 ? e.id : TT++, i = this.toasts.find((e) => e.id === r), a = e.dismissible === void 0 || e.dismissible;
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
			else if (OT(e) && !e.ok) {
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
		let n = t?.id || TT++, r = this.toasts.find((e) => e.id === n), i = t?.dismissible === void 0 || t.dismissible;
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
function DT(e, t) {
	let n = t?.id || TT++;
	return ET.create({
		message: e,
		id: n,
		type: "default",
		...t
	}), n;
}
var OT = (e) => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number", kT = Object.assign(DT, {
	success: ET.success,
	info: ET.info,
	warning: ET.warning,
	error: ET.error,
	custom: ET.custom,
	message: ET.message,
	promise: ET.promise,
	dismiss: ET.dismiss,
	loading: ET.loading
}, {
	getHistory: () => ET.toasts,
	getToasts: () => ET.getActiveToasts()
});
function AT(e) {
	return e.label !== void 0;
}
var jT = 3, MT = "24px", NT = "16px", PT = 4e3, FT = 356, IT = 14, LT = 45, RT = 200;
function zT() {
	let e = /* @__PURE__ */ L(!1);
	return yr(() => {
		let t = () => {
			e.value = document.hidden;
		};
		return document.addEventListener("visibilitychange", t), () => window.removeEventListener("visibilitychange", t);
	}), { isDocumentHidden: e };
}
function BT(...e) {
	return e.filter(Boolean).join(" ");
}
function VT(e) {
	let [t, n] = e.split("-"), r = [];
	return t && r.push(t), n && r.push(n), r;
}
function HT(e, t) {
	let n = {};
	return [e, t].forEach((e, t) => {
		let r = t === 1, i = r ? "--mobile-offset" : "--offset", a = r ? NT : MT;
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
var UT = [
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
], WT = [
	"aria-label",
	"data-disabled",
	"data-close-button-position"
], GT = /* @__PURE__ */ V({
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
		let n = e, r = t, i = /* @__PURE__ */ L(null), a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(!1), s = /* @__PURE__ */ L(!1), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(0), f = /* @__PURE__ */ L(0), p = /* @__PURE__ */ L(n.toast.duration || n.duration || PT), m = /* @__PURE__ */ L(null), h = /* @__PURE__ */ L(null), g = Q(() => n.index === 0), _ = Q(() => n.index + 1 <= n.visibleToasts), v = Q(() => n.toast.type), y = Q(() => n.toast.dismissible !== !1), b = Q(() => n.toast.class || ""), x = Q(() => n.descriptionClass || ""), S = Q(() => {
			let e = n.toast.position || n.position, t = n.heights.filter((t) => t.position === e).findIndex((e) => e.toastId === n.toast.id);
			return t >= 0 ? t : 0;
		}), C = Q(() => {
			let e = n.toast.position || n.position;
			return n.heights.filter((t) => t.position === e).reduce((e, t, n) => n >= S.value ? e : e + t.height, 0);
		}), w = Q(() => S.value * n.gap + C.value || 0), T = Q(() => n.toast.closeButton ?? n.closeButton), E = Q(() => n.toast.duration || n.duration || PT), D = /* @__PURE__ */ L(0), O = /* @__PURE__ */ L(0), k = /* @__PURE__ */ L(null), A = Q(() => n.position.split("-")), j = Q(() => A.value[0]), ee = Q(() => A.value[1]), te = Q(() => typeof n.toast.title != "string"), ne = Q(() => typeof n.toast.description != "string"), { isDocumentHidden: re } = zT(), M = Q(() => v.value && v.value === "loading");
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
		function ie() {
			s.value = !0, d.value = w.value, setTimeout(() => {
				r("removeToast", n.toast);
			}, RT);
		}
		function ae() {
			if (M.value || !y.value) return {};
			ie(), n.toast.onDismiss?.(n.toast);
		}
		function oe(e) {
			e.button !== 2 && (M.value || !y.value || (m.value = /* @__PURE__ */ new Date(), d.value = w.value, e.target.setPointerCapture(e.pointerId), e.target.tagName !== "BUTTON" && (c.value = !0, k.value = {
				x: e.clientX,
				y: e.clientY
			})));
		}
		function se() {
			if (l.value || !y.value) return;
			k.value = null;
			let e = Number(h.value?.style.getPropertyValue("--swipe-amount-x").replace("px", "") || 0), t = Number(h.value?.style.getPropertyValue("--swipe-amount-y").replace("px", "") || 0), r = (/* @__PURE__ */ new Date()).getTime() - (m.value?.getTime() || 0), o = i.value === "x" ? e : t, s = Math.abs(o) / r;
			if (Math.abs(o) >= LT || s > .11) {
				d.value = w.value, n.toast.onDismiss?.(n.toast), i.value === "x" ? a.value = e > 0 ? "right" : "left" : a.value = t > 0 ? "down" : "up", ie(), l.value = !0;
				return;
			}
			h.value?.style.setProperty("--swipe-amount-x", "0px"), h.value?.style.setProperty("--swipe-amount-y", "0px"), u.value = !1, c.value = !1, i.value = null;
		}
		function ce(e) {
			if (!k.value || !y.value || (window?.getSelection()?.toString()?.length ?? !1)) return;
			let t = e.clientY - k.value.y, r = e.clientX - k.value.x, a = n.swipeDirections ?? VT(n.position);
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
			n.expanded || n.interacting || re.value ? (() => {
				if (O.value < D.value) {
					let e = (/* @__PURE__ */ new Date()).getTime() - D.value;
					p.value -= e;
				}
				O.value = (/* @__PURE__ */ new Date()).getTime();
			})() : p.value !== Infinity && (D.value = (/* @__PURE__ */ new Date()).getTime(), t = setTimeout(() => {
				n.toast.onAutoClose?.(n.toast), ie();
			}, p.value)), e(() => {
				clearTimeout(t);
			});
		}), B(() => n.toast.delete, (e) => {
			e !== void 0 && e && (ie(), n.toast.onDismiss?.(n.toast));
		}, { deep: !0 });
		function le() {
			c.value = !1, i.value = null, k.value = null;
		}
		return (e, t) => (W(), G("li", {
			tabindex: "0",
			ref_key: "toastRef",
			ref: h,
			class: P(R(BT)(n.class, b.value, e.classes?.toast, e.toast.classes?.toast, e.classes?.[v.value], e.toast?.classes?.[v.value])),
			"data-sonner-toast": "",
			"data-rich-colors": e.toast.richColors ?? e.defaultRichColors,
			"data-styled": !(e.toast.component || e.toast?.unstyled || e.unstyled),
			"data-mounted": o.value,
			"data-promise": !!e.toast.promise,
			"data-swiped": u.value,
			"data-removed": s.value,
			"data-visible": _.value,
			"data-y-position": j.value,
			"data-x-position": ee.value,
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
			style: N({
				"--index": e.index,
				"--toasts-before": e.index,
				"--z-index": e.toasts.length - e.index,
				"--offset": `${s.value ? d.value : w.value}px`,
				"--initial-height": e.expandByDefault ? "auto" : `${f.value}px`,
				...e.style,
				...n.toast.style
			}),
			onDragend: le,
			onPointerdown: oe,
			onPointerup: se,
			onPointermove: ce
		}, [T.value && !e.toast.component && v.value !== "loading" ? (W(), G("button", {
			key: 0,
			"aria-label": e.closeButtonAriaLabel || "Close toast",
			"data-disabled": M.value,
			"data-close-button": "true",
			"data-close-button-position": e.closeButtonPosition,
			class: P(R(BT)(e.classes?.closeButton, e.toast?.classes?.closeButton)),
			onClick: ae
		}, [e.icons?.close ? (W(), K($i(e.icons?.close), { key: 0 })) : H(e.$slots, "close-icon", { key: 1 })], 10, WT)) : X("v-if", !0), e.toast.component ? (W(), K($i(e.toast.component), Z({ key: 1 }, e.toast.componentProps, {
			onCloseToast: ae,
			isPaused: e.$props.expanded || e.$props.interacting || R(re)
		}), null, 16, ["isPaused"])) : (W(), G(U, { key: 2 }, [
			v.value !== "default" || e.toast.icon || e.toast.promise ? (W(), G("div", {
				key: 0,
				"data-icon": "",
				class: P(R(BT)(e.classes?.icon, e.toast?.classes?.icon))
			}, [e.toast.icon ? (W(), K($i(e.toast.icon), { key: 0 })) : (W(), G(U, { key: 1 }, [v.value === "loading" ? H(e.$slots, "loading-icon", { key: 0 }) : v.value === "success" ? H(e.$slots, "success-icon", { key: 1 }) : v.value === "error" ? H(e.$slots, "error-icon", { key: 2 }) : v.value === "warning" ? H(e.$slots, "warning-icon", { key: 3 }) : v.value === "info" ? H(e.$slots, "info-icon", { key: 4 }) : X("v-if", !0)], 64))], 2)) : X("v-if", !0),
			q("div", {
				"data-content": "",
				class: P(R(BT)(e.classes?.content, e.toast?.classes?.content))
			}, [q("div", {
				"data-title": "",
				class: P(R(BT)(e.classes?.title, e.toast.classes?.title))
			}, [te.value ? (W(), K($i(e.toast.title), F(Z({ key: 0 }, e.toast.componentProps)), null, 16)) : (W(), G(U, { key: 1 }, [fs(I(e.toast.title), 1)], 64))], 2), e.toast.description ? (W(), G("div", {
				key: 0,
				"data-description": "",
				class: P(R(BT)(e.descriptionClass, x.value, e.classes?.description, e.toast.classes?.description))
			}, [ne.value ? (W(), K($i(e.toast.description), F(Z({ key: 0 }, e.toast.componentProps)), null, 16)) : (W(), G(U, { key: 1 }, [fs(I(e.toast.description), 1)], 64))], 2)) : X("v-if", !0)], 2),
			e.toast.cancel ? (W(), G("button", {
				key: 1,
				style: N(e.toast.cancelButtonStyle || e.cancelButtonStyle),
				class: P(R(BT)(e.classes?.cancelButton, e.toast.classes?.cancelButton)),
				"data-button": "",
				"data-cancel": "",
				onClick: t[0] ||= (t) => {
					R(AT)(e.toast.cancel) && y.value && (e.toast.cancel.onClick?.(t), ie());
				}
			}, I(R(AT)(e.toast.cancel) ? e.toast.cancel?.label : e.toast.cancel), 7)) : X("v-if", !0),
			e.toast.action ? (W(), G("button", {
				key: 2,
				style: N(e.toast.actionButtonStyle || e.actionButtonStyle),
				class: P(R(BT)(e.classes?.actionButton, e.toast.classes?.actionButton)),
				"data-button": "",
				"data-action": "",
				onClick: t[1] ||= (t) => {
					R(AT)(e.toast.action) && (e.toast.action.onClick?.(t), !t.defaultPrevented && ie());
				}
			}, I(R(AT)(e.toast.action) ? e.toast.action?.label : e.toast.action), 7)) : X("v-if", !0)
		], 64))], 46, UT));
	}
}), KT = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, qT = {}, JT = {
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
function YT(e, t) {
	return W(), G("svg", JT, t[0] ||= [q("line", {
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
var XT = /* @__PURE__ */ KT(qT, [["render", YT]]), ZT = ["data-visible"], QT = { class: "sonner-spinner" }, $T = /* @__PURE__ */ V({
	__name: "Loader",
	props: { visible: { type: Boolean } },
	setup(e) {
		let t = Array(12).fill(0);
		return (e, n) => (W(), G("div", {
			class: "sonner-loading-wrapper",
			"data-visible": e.visible
		}, [q("div", QT, [(W(!0), G(U, null, ra(R(t), (e) => (W(), G("div", {
			key: `spinner-bar-${e}`,
			class: "sonner-loading-bar"
		}))), 128))])], 8, ZT));
	}
}), eE = {}, tE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function nE(e, t) {
	return W(), G("svg", tE, t[0] ||= [q("path", {
		"fill-rule": "evenodd",
		d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var rE = /* @__PURE__ */ KT(eE, [["render", nE]]), iE = {}, aE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function oE(e, t) {
	return W(), G("svg", aE, t[0] ||= [q("path", {
		"fill-rule": "evenodd",
		d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var sE = /* @__PURE__ */ KT(iE, [["render", oE]]), cE = {}, lE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function uE(e, t) {
	return W(), G("svg", lE, t[0] ||= [q("path", {
		"fill-rule": "evenodd",
		d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var dE = /* @__PURE__ */ KT(cE, [["render", uE]]), fE = {}, pE = {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
};
function mE(e, t) {
	return W(), G("svg", pE, t[0] ||= [q("path", {
		"fill-rule": "evenodd",
		d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
		"clip-rule": "evenodd"
	}, null, -1)]);
}
var hE = /* @__PURE__ */ KT(fE, [["render", mE]]), gE = ["aria-label"], _E = [
	"data-sonner-theme",
	"dir",
	"data-theme",
	"data-rich-colors",
	"data-y-position",
	"data-x-position"
], vE = typeof window < "u" && typeof document < "u";
function yE() {
	if (typeof window > "u" || typeof document > "u") return "ltr";
	let e = document.documentElement.getAttribute("dir");
	return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e;
}
var bE = /* @__PURE__ */ V({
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
		gap: { default: IT },
		visibleToasts: { default: jT },
		closeButton: {
			type: Boolean,
			default: !1
		},
		toastOptions: { default: () => ({}) },
		class: { default: "" },
		style: {},
		offset: { default: MT },
		mobileOffset: { default: NT },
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
			r.value.find((t) => t.id === e.id)?.delete || ET.dismiss(e.id), r.value = r.value.filter(({ id: t }) => t !== e.id), setTimeout(() => {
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
			e(ET.subscribe((e) => {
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
			vE && (document.addEventListener("keydown", n), e(() => {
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
			dir: e.dir === "auto" ? yE() : e.dir,
			tabIndex: -1,
			"data-theme": e.theme,
			"data-rich-colors": e.richColors,
			"data-y-position": r.split("-")[0],
			"data-x-position": r.split("-")[1],
			style: {
				"--front-toast-height": `${c.value[0]?.height || 0}px`,
				"--width": `${R(FT)}px`,
				"--gap": `${e.gap}px`,
				...e.style,
				...R(n).style,
				...R(HT)(e.offset, e.mobileOffset)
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
		}), [(W(!0), G(U, null, ra(a(r, i), (n, i) => (W(), K(GT, {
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
			style: N(e.toastOptions?.style),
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
			"close-icon": z(() => [H(e.$slots, "close-icon", {}, () => [J(XT)])]),
			"loading-icon": z(() => [H(e.$slots, "loading-icon", {}, () => [J($T, { visible: n.type === "loading" }, null, 8, ["visible"])])]),
			"success-icon": z(() => [H(e.$slots, "success-icon", {}, () => [J(rE)])]),
			"error-icon": z(() => [H(e.$slots, "error-icon", {}, () => [J(hE)])]),
			"warning-icon": z(() => [H(e.$slots, "warning-icon", {}, () => [J(dE)])]),
			"info-icon": z(() => [H(e.$slots, "info-icon", {}, () => [J(sE)])]),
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
		]))), 128))], 16, _E))), 128))], 8, gE)], 2112));
	}
}), xE = /* @__PURE__ */ V({
	__name: "ToastProvider",
	setup(e) {
		return (e, t) => (W(), K(R(bE), {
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
}), SE = /* @__PURE__ */ V({
	__name: "FrappeUIProvider",
	setup(e) {
		return (e, t) => (W(), G(U, null, [
			J(xE),
			H(e.$slots, "default"),
			J(wT)
		], 64));
	}
}), CE = Symbol("frappe-ui.onErrorReported");
function wE(e, t) {
	if (t) {
		if (e && typeof e == "object") {
			let t = e;
			if (t[CE]) return;
			t[CE] = !0;
		}
		t(e);
	}
}
function TE(e) {
	if (!e) return !1;
	let t = e.split(/[?#]/)[0].replace(/\/+$/, "");
	return t === "/api/method/login" || t.endsWith("/api/method/login");
}
function EE(e) {
	let t = e;
	return mu({
		...e,
		transformRequest: (e) => {
			if (!e.url) throw Error("[frappeRequest] options.url is required");
			let t = Eu("requestHeaders") || {};
			typeof t == "function" && (t = t());
			let n = Object.assign({
				Accept: "application/json",
				"Content-Type": "application/json; charset=utf-8",
				"X-Frappe-Site-Name": window.location.hostname
			}, t, e.headers || {});
			window.csrf_token && window.csrf_token !== "{{ csrf_token }}" && (n["X-Frappe-CSRF-Token"] = window.csrf_token), !e.url.startsWith("/") && !/^https?:\/\//i.test(e.url) && (e.url = "/api/method/" + e.url);
			let r = Eu("requestBaseUrl"), i = e.credentials;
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
				if (i.docs || TE(r)) return i;
				if (i.exc) try {
					console.groupCollapsed(r), console.log(n);
					let e = JSON.parse(i.exc);
					for (let t of e) console.log(t);
					console.groupEnd();
				} catch (e) {
					console.warn("Error printing debug messages", e);
				}
				if (i._server_messages) {
					let e = Eu("serverMessagesHandler") || t.onServerMessages || null;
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
				}), s.messages = s.messages.filter(Boolean), s.messages.length || (s.messages = i._error_message ? [i._error_message] : ["Internal Server Error"]), wE(s, t.onError), s;
			}
		},
		transformError: (e) => {
			throw wE(e, t.onError), e;
		}
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/call.ts
function DE(e, t = {}, n = {}) {
	return EE({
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
function OE(e, t) {
	let { onClick: n, ...r } = t;
	return {
		...e,
		...r
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/icons/AlertCircleSolidIcon.vue
var kE = {}, AE = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function jE(e, t) {
	return W(), G("svg", AE, [...t[0] ||= [q("path", {
		d: "M8 1C11.866 1 15 4.13401 15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1ZM8 6.93652C7.72386 6.93652 7.5 7.16038 7.5 7.43652V11.1436C7.50005 11.4197 7.72389 11.6436 8 11.6436C8.27611 11.6436 8.49995 11.4197 8.5 11.1436V7.43652C8.5 7.16038 8.27614 6.93652 8 6.93652ZM8 4C7.51675 4 7.125 4.39175 7.125 4.875C7.125 5.35825 7.51675 5.75 8 5.75C8.48325 5.75 8.875 5.35825 8.875 4.875C8.875 4.39175 8.48325 4 8 4Z",
		fill: "currentColor"
	}, null, -1)]]);
}
var ME = /*#__PURE__*/ Xv(kE, [["render", jE]]), NE = {}, PE = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function FE(e, t) {
	return W(), G("svg", PE, [...t[0] ||= [q("path", {
		d: "M8 1C11.866 1 15 4.13401 15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1ZM11.1055 5.28125C10.8924 5.10562 10.5771 5.13567 10.4014 5.34863L6.95215 9.53223L5.61035 7.79883C5.44143 7.58051 5.12757 7.54022 4.90918 7.70898C4.69088 7.8779 4.65061 8.19177 4.81934 8.41016L6.54395 10.6396C6.63696 10.7598 6.77972 10.8306 6.93164 10.833C7.08364 10.8354 7.22849 10.7687 7.3252 10.6514L11.1729 5.98438C11.3481 5.77144 11.3181 5.45689 11.1055 5.28125Z",
		fill: "currentColor"
	}, null, -1)]]);
}
var IE = /*#__PURE__*/ Xv(NE, [["render", FE]]), LE = {}, RE = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function zE(e, t) {
	return W(), G("svg", RE, [...t[0] ||= [q("path", {
		"fill-rule": "evenodd",
		"clip-rule": "evenodd",
		d: "M7.35174 1.97129C7.64143 1.47669 8.35697 1.47669 8.64666 1.97129L15.0519 12.9078C15.3447 13.4077 14.9847 14.0365 14.4055 14.0367H1.59295C1.0138 14.0364 0.653701 13.4077 0.946469 12.9078L7.35174 1.97129ZM7.9992 10.4117C7.51609 10.4118 7.12433 10.8036 7.1242 11.2867C7.1242 11.7699 7.51601 12.1617 7.9992 12.1617C8.48245 12.1617 8.8742 11.77 8.8742 11.2867C8.87408 10.8036 8.48238 10.4117 7.9992 10.4117ZM8.00018 5.50742C7.72411 5.50742 7.5003 5.73139 7.50018 6.00742V9.25742C7.50018 9.53356 7.72404 9.75742 8.00018 9.75742C8.27615 9.75723 8.50018 9.53344 8.50018 9.25742V6.00742C8.50006 5.73151 8.27608 5.50762 8.00018 5.50742Z",
		fill: "currentColor"
	}, null, -1)]]);
}
var BE = /*#__PURE__*/ Xv(LE, [["render", zE]]), VE = {}, HE = {
	xmlns: "http://www.w3.org/2000/svg",
	fill: "none",
	viewBox: "0 0 16 16"
};
function UE(e, t) {
	return W(), G("svg", HE, [...t[0] ||= [q("path", {
		d: "M8 1C11.866 1 15 4.13401 15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1ZM10.8535 5.14648C10.6583 4.95122 10.3417 4.95122 10.1465 5.14648L8 7.29297L5.85352 5.14648C5.65825 4.95122 5.34175 4.95122 5.14648 5.14648C4.95122 5.34175 4.95122 5.65825 5.14648 5.85352L7.29297 8L5.14648 10.1465C4.95122 10.3417 4.95122 10.6583 5.14648 10.8535C5.34175 11.0488 5.65825 11.0488 5.85352 10.8535L8 8.70703L10.1465 10.8535C10.3417 11.0488 10.6583 11.0488 10.8535 10.8535C11.0488 10.6583 11.0488 10.3417 10.8535 10.1465L8.70703 8L10.8535 5.85352C11.0488 5.65825 11.0488 5.34175 10.8535 5.14648Z",
		fill: "currentColor"
	}, null, -1)]]);
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/shared/statusIcon.ts
var WE = {
	gray: ME,
	blue: ME,
	green: IE,
	amber: BE,
	red: /* @__PURE__ */ Xv(VE, [["render", UE]])
};
function GE(e) {
	let t = Q(() => {
		let t = un(e.icon), n = un(e.theme);
		return t === !1 ? null : t === !0 || t === void 0 ? e.icons[n] : t;
	});
	return {
		resolvedIcon: t,
		lucideIcon: Q(() => ey(t.value) ? t.value : null),
		componentIcon: Q(() => t.value && typeof t.value != "string" ? t.value : null)
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Alert/types.ts
var KE = {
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
}, qE = [
	"role",
	"data-layout",
	"data-color"
], JE = {
	key: 0,
	"data-slot": "prefix",
	class: "mr-2 flex size-4 shrink-0 items-center justify-center"
}, YE = {
	key: 1,
	"data-slot": "title",
	class: "min-w-0 flex-1 truncate text-base-medium text-ink-gray-8"
}, XE = {
	key: 2,
	"data-slot": "actions",
	class: "ml-1.5 flex shrink-0 items-center gap-1"
}, ZE = {
	key: 0,
	"data-slot": "prefix",
	class: "flex size-4 shrink-0 items-center justify-center"
}, QE = {
	key: 1,
	"data-slot": "title",
	class: "min-w-0 text-base-medium text-ink-gray-8"
}, $E = {
	key: 0,
	class: "mt-1 flex flex-col items-start gap-3"
}, eD = {
	key: 0,
	"data-slot": "description",
	class: "text-p-base text-ink-gray-6"
}, tD = {
	key: 1,
	"data-slot": "actions",
	class: "flex items-center gap-1"
}, nD = /* @__PURE__ */ V({
	__name: "Alert",
	props: KE,
	emits: ["dismiss"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = ay();
		yr(() => {
			typeof n.icon == "string" && ny("Alert", "icon", n.icon);
		});
		let a = Q(() => n.description || i.description || n.secondaryAction ? "banner" : "row"), o = Q(() => n.theme === "red" || n.theme === "amber" ? "alert" : "status"), s = {
			gray: "text-ink-gray-7",
			blue: "text-ink-blue-5",
			green: "text-ink-green-5",
			amber: "text-ink-amber-5",
			red: "text-ink-red-5"
		}, { lucideIcon: c, componentIcon: l } = GE({
			icon: () => n.icon,
			theme: () => n.theme,
			icons: WE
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
		let v = Q(() => n.primaryAction?.loading ?? g.primary), y = Q(() => n.secondaryAction?.loading ?? g.secondary), b = Q(() => n.primaryAction ? OE({
			variant: "ghost",
			size: "sm"
		}, n.primaryAction) : void 0), x = {
			gray: "!text-ink-gray-7",
			blue: "!text-ink-blue-6",
			green: "!text-ink-green-6",
			amber: "!text-ink-amber-6",
			red: "!text-ink-red-6"
		}, S = Q(() => n.primaryAction && !n.primaryAction.variant && !n.primaryAction.theme ? x[n.theme] : void 0), C = Q(() => n.primaryAction ? OE({
			variant: "outline",
			theme: "gray",
			size: "md"
		}, n.primaryAction) : void 0), w = Q(() => n.primaryAction && !n.primaryAction.variant ? "shadow-sm !border-transparent" : void 0), T = Q(() => n.secondaryAction ? OE({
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
			u.value ? (W(), G("div", JE, [H(e.$slots, "prefix", {}, () => [R(c) ? (W(), G("span", {
				key: 0,
				class: P(["size-4", [R(c), d.value]]),
				"aria-hidden": "true"
			}, null, 2)) : R(l) ? (W(), K($i(R(l)), {
				key: 1,
				class: P(["size-4", d.value])
			}, null, 8, ["class"])) : X("", !0)])])) : X("", !0),
			f.value ? (W(), G("div", YE, [H(e.$slots, "title", {}, () => [fs(I(n.title), 1)])])) : X("", !0),
			e.$slots.actions || n.primaryAction ? (W(), G("div", XE, [H(e.$slots, "actions", { dismiss: h }, () => [n.primaryAction ? (W(), K(sy, Z({
				key: 0,
				"data-slot": "action"
			}, b.value, {
				loading: v.value,
				class: S.value,
				onClick: t[0] ||= (e) => _("primary", n.primaryAction)
			}), null, 16, ["loading", "class"])) : X("", !0)])])) : X("", !0),
			n.dismissible ? (W(), K(sy, {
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
			q("div", { class: P(["flex items-center gap-1.5", n.dismissible ? "pr-8" : ""]) }, [u.value ? (W(), G("div", ZE, [H(e.$slots, "prefix", {}, () => [R(c) ? (W(), G("span", {
				key: 0,
				class: P(["size-4", [R(c), d.value]]),
				"aria-hidden": "true"
			}, null, 2)) : R(l) ? (W(), K($i(R(l)), {
				key: 1,
				class: P(["size-4", d.value])
			}, null, 8, ["class"])) : X("", !0)])])) : X("", !0), f.value ? (W(), G("div", QE, [H(e.$slots, "title", {}, () => [fs(I(n.title), 1)])])) : X("", !0)], 2),
			p.value || m.value ? (W(), G("div", $E, [p.value ? (W(), G("p", eD, [H(e.$slots, "description", {}, () => [fs(I(n.description), 1)])])) : X("", !0), m.value ? (W(), G("div", tD, [H(e.$slots, "actions", { dismiss: h }, () => [n.primaryAction ? (W(), K(sy, Z({
				key: 0,
				"data-slot": "action"
			}, C.value, {
				loading: v.value,
				class: w.value,
				onClick: t[1] ||= (e) => _("primary", n.primaryAction)
			}), null, 16, ["loading", "class"])) : X("", !0), n.secondaryAction ? (W(), K(sy, Z({
				key: 1,
				"data-slot": "action"
			}, T.value, {
				loading: y.value,
				class: E.value,
				onClick: t[2] ||= (e) => _("secondary", n.secondaryAction)
			}), null, 16, ["loading", "class"])) : X("", !0)])])) : X("", !0)])) : X("", !0),
			n.dismissible ? (W(), K(sy, {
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
		], 64))], 10, qE));
	}
}), rD = /* @__PURE__ */ V({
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
		}, i = Q(() => [yy(yy(n, t.theme, "gray", {
			component: "Badge",
			prop: "theme"
		}), t.variant, "subtle", {
			component: "Badge",
			prop: "variant"
		}), yy(r, t.size, "md", {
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
}), iD = { class: "flex flex-col gap-1" }, aD = { class: "flex items-center" }, oD = "me-2 size-4 flex-shrink-0 text-ink-gray-6", sD = /* @__PURE__ */ V({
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
		let s = ay();
		ya();
		let { inputId: c, labelId: l, descriptionId: u, errorMessageId: d, describedBy: f, hasError: p, errorLines: m, showDescription: h, rendersDescription: g, dataAttrs: _ } = Sy(n, {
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
			style: N(R(i).style),
			onClick: E
		}, [q("div", { class: P(S.value) }, [q("div", iD, [q("div", aD, [n.icon && typeof n.icon == "string" ? (W(), G("span", {
			key: 0,
			class: P([n.icon, oD]),
			"aria-hidden": "true"
		}, null, 2)) : n.icon ? (W(), K($i(n.icon), {
			key: 1,
			class: P(oD)
		})) : X("", !0), n.label || e.$slots.label ? (W(), K(Ty, {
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
		])) : X("", !0)])]), J(R(wv), Z({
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
			default: z(() => [J(R(Tv), { class: P(y.value) }, null, 8, ["class"])]),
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
		}, [R(h) || e.$slots.description ? (W(), K(Dy, {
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
		])) : X("", !0), R(p) ? (W(), K(ky, {
			key: 1,
			id: R(d),
			lines: R(m)
		}, null, 8, ["id", "lines"])) : X("", !0)], 2)) : X("", !0)], 6));
	}
}), cD = /* @__PURE__ */ V({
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
}), lD = {
	content: "menu-content z-[100] min-w-40 divide-y divide-outline-elevation-2 rounded-6 bg-surface-elevation-2 shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none",
	group: "p-1.5",
	groupLabel: "flex h-7 items-center px-2 text-sm font-medium leading-tighter text-ink-gray-4",
	itemIcon: "size-4 shrink-0",
	itemIconPlaceholder: "size-4 shrink-0",
	chevronIcon: "size-4 shrink-0",
	menuItem: "cursor-pointer rounded-4 outline-none data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed"
};
function uD(e) {
	return "group" in e && ("options" in e || "items" in e);
}
function dD(e) {
	return !e.options && e.items, e.options ?? [];
}
function fD(e) {
	return e.switch === !0;
}
function pD(e) {
	return Array.isArray(e.submenu);
}
function mD(e) {
	return "component" in e && e.component, !e.condition || e.condition();
}
function hD(e) {
	return e ?? "gray";
}
function gD(e) {
	return {
		...e,
		theme: hD(e.theme),
		selected: !!e.selected
	};
}
function _D(e) {
	return (e || []).filter(Boolean).filter(mD).map(gD);
}
function vD(e = []) {
	let t = [], n = null, r = 0;
	function i() {
		if (!n || !n.options.length) {
			n = null;
			return;
		}
		t.push(n), n = null;
	}
	for (let [a, o] of e.entries()) if (o) {
		if (uD(o)) {
			i();
			let e = _D(dD(o));
			if (!e.length) continue;
			let { items: n, ...r } = o;
			t.push({
				...r,
				key: o.key ?? a,
				options: e
			});
			continue;
		}
		mD(o) && (n ||= {
			key: `implicit-${r++}`,
			group: "",
			hideLabel: !0,
			options: []
		}, n.options.push(gD(o)));
	}
	return i(), t;
}
function yD(e) {
	return e.options.some((e) => !!e.icon);
}
function bD(e) {
	return e.disabled ? "text-ink-gray-4" : e.theme === "red" ? "text-ink-red-7" : "text-ink-gray-6";
}
function xD(e) {
	return e.disabled ? "text-ink-gray-4" : e.theme === "red" ? "text-ink-red-7" : "text-ink-gray-7";
}
function SD(e) {
	return e.theme === "red" ? "focus:bg-surface-red-3 data-[highlighted]:bg-surface-red-3 data-[state=open]:bg-surface-red-3" : [
		"focus:bg-surface-alpha-gray-2 data-[highlighted]:bg-surface-alpha-gray-2 data-[state=open]:bg-surface-alpha-gray-2",
		"data-[state=checked]:bg-surface-gray-3",
		"data-[highlighted]:data-[state=checked]:bg-surface-gray-4"
	].join(" ");
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Menu/MenuItemContent.vue?vue&type=script&setup=true&lang.ts
var CD = {
	key: 3,
	class: "min-w-0"
}, wD = {
	key: 0,
	class: "truncate text-p-sm text-ink-gray-5"
}, TD = /*#__PURE__*/ Xv(/* @__PURE__ */ V({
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
			ny("Dropdown", "item.icon", t.item.icon);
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
		})), l = Q(() => t.item.slots?.prefix?.(c.value)), u = Q(() => t.item.slots?.label?.(c.value)), d = Q(() => t.item.slots?.suffix?.(c.value)), f = Q(() => Iy(i.value)), p = Q(() => Iy(l.value)), m = Q(() => Iy(o.value)), h = Q(() => Iy(a.value)), g = Q(() => Iy(u.value)), _ = Q(() => Iy(s.value)), v = Q(() => Iy(d.value));
		function y(e) {
			t.item.onClick?.(e);
		}
		return (t, n) => (W(), K(Vy, {
			selected: r.value,
			disabled: e.item.disabled
		}, {
			prefix: z(() => [f.value ? (W(), K(cD, {
				key: 0,
				content: i.value
			}, null, 8, ["content"])) : p.value ? (W(), K(cD, {
				key: 1,
				content: l.value
			}, null, 8, ["content"])) : R(ey)(e.item.icon) ? (W(), G("span", {
				key: 2,
				class: P([
					e.item.icon,
					R(lD).itemIcon,
					R(bD)(e.item)
				]),
				"aria-hidden": "true"
			}, null, 2)) : R(ty)(e.item.icon) ? (W(), G("span", {
				key: 3,
				class: P([R(lD).itemIcon, "inline-flex items-center justify-center text-base leading-none"]),
				"aria-hidden": "true"
			}, I(e.item.icon), 3)) : e.item.icon && typeof e.item.icon != "string" ? (W(), K($i(e.item.icon), {
				key: 4,
				class: P([R(lD).itemIcon, R(bD)(e.item)])
			}, null, 8, ["class"])) : e.reserveIconSpace ? (W(), G("div", {
				key: 5,
				class: P(R(lD).itemIconPlaceholder)
			}, null, 2)) : X("", !0)]),
			label: z(() => [m.value ? (W(), K(cD, {
				key: 0,
				content: o.value
			}, null, 8, ["content"])) : h.value ? (W(), K(cD, {
				key: 1,
				content: a.value
			}, null, 8, ["content"])) : g.value ? (W(), K(cD, {
				key: 2,
				content: u.value
			}, null, 8, ["content"])) : (W(), G("div", CD, [q("div", { class: P(["truncate leading-tighter", R(xD)(e.item)]) }, I(e.item.label), 3), e.item.description ? (W(), G("div", wD, I(e.item.description), 1)) : X("", !0)]))]),
			suffix: z(() => [_.value ? (W(), K(cD, {
				key: 0,
				content: s.value
			}, null, 8, ["content"])) : v.value ? (W(), K(cD, {
				key: 1,
				content: d.value
			}, null, 8, ["content"])) : e.trailing === "switch" ? (W(), K(sD, {
				key: 2,
				class: "ml-auto",
				disabled: e.item.disabled,
				"model-value": e.item.switchValue || !1,
				"onUpdate:modelValue": y
			}, null, 8, ["disabled", "model-value"])) : e.trailing === "submenu" ? (W(), G("span", {
				key: 3,
				class: P([
					"lucide-chevron-right",
					R(lD).chevronIcon,
					R(bD)(e.item)
				]),
				"aria-hidden": "true"
			}, null, 2)) : X("", !0)]),
			_: 1
		}, 8, ["selected", "disabled"]));
	}
}), [["__scopeId", "data-v-10432782"]]), ED = /* @__PURE__ */ V({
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
			let e = Ly(t.content);
			return e ? ds(e, n) : null;
		}
		return (e, t) => (W(), K($i({ render: r })));
	}
}), DD = ["data-disabled"], OD = {
	key: 1,
	"data-slot": "empty",
	class: "p-1.5 text-base text-ink-gray-5"
}, kD = /*#__PURE__*/ Xv(/* @__PURE__ */ V({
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
		let t = e, n = Hv(() => t.portalTo), r = Gv(), i = Q(() => t.groups.some((e) => e.options.length));
		async function a(e, t) {
			if (e.route && r) {
				await r.push(e.route);
				return;
			}
			!fD(e) && !pD(e) && e.onClick?.(t);
		}
		return (t, r) => {
			let o = Zi("Menu", !0);
			return i.value ? (W(!0), G(U, { key: 0 }, ra(e.groups, (t, r) => (W(), G("div", {
				key: t.key ?? t.group ?? r,
				"data-slot": "group",
				class: P(R(lD).group)
			}, [t.group && !t.hideLabel ? (W(), K($i(e.primitives.Label), {
				key: 0,
				"data-slot": "group-label",
				class: P(R(lD).groupLabel)
			}, {
				default: z(() => [e.slotFns?.["group-label"] ? (W(), K(cD, {
					key: 0,
					content: e.slotFns["group-label"]?.({ group: t })
				}, null, 8, ["content"])) : (W(), G(U, { key: 1 }, [fs(I(t.group), 1)], 64))]),
				_: 2
			}, 1032, ["class"])) : X("", !0), (W(!0), G(U, null, ra(t.options, (r, i) => (W(), G(U, { key: r.value ?? r.label ?? i }, [R(pD)(r) ? (W(), K($i(e.primitives.Sub), { key: 0 }, {
				default: z(() => [(W(), K($i(e.primitives.SubTrigger), {
					"data-slot": "item",
					"data-disabled": r.disabled ? "" : void 0,
					disabled: r.disabled,
					class: P([
						R(lD).menuItem,
						R(SD)(r),
						"data-[disabled]:cursor-not-allowed"
					])
				}, {
					default: z(() => [J(TD, {
						item: r,
						close: e.close,
						"reserve-icon-space": R(yD)(t),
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
						class: P(R(lD).content),
						"side-offset": 4
					}, {
						default: z(() => [J(o, {
							groups: R(vD)(r.submenu),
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
			}, 1024)) : R(fD)(r) ? (W(), G("div", {
				key: 1,
				"data-slot": "item",
				"data-disabled": r.disabled ? "" : void 0,
				class: "rounded-4"
			}, [J(TD, {
				item: r,
				close: e.close,
				"reserve-icon-space": R(yD)(t),
				"slot-fns": e.slotFns,
				trailing: "switch"
			}, null, 8, [
				"item",
				"close",
				"reserve-icon-space",
				"slot-fns"
			])], 8, DD)) : e.slotFns?.item ? (W(), K($i(e.primitives.Item), {
				key: 2,
				"as-child": "",
				"data-slot": "item",
				"data-disabled": r.disabled ? "" : void 0,
				disabled: r.disabled,
				class: "data-[disabled]:cursor-not-allowed",
				onSelect: (e) => a(r, e)
			}, {
				default: z(() => [J(ED, { content: e.slotFns.item?.({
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
				default: z(() => [J(ED, { content: r.slots.item({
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
				class: P(["data-[disabled]:cursor-not-allowed", [R(lD).menuItem, R(SD)(r)]]),
				onSelect: (e) => a(r, e)
			}, {
				default: z(() => [J(TD, {
					item: r,
					close: e.close,
					"reserve-icon-space": R(yD)(t),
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
			]))], 64))), 128))], 2))), 128)) : (W(), G("div", OD, [e.slotFns?.empty ? (W(), K(cD, {
				key: 0,
				content: e.slotFns.empty?.()
			}, null, 8, ["content"])) : (W(), G(U, { key: 1 }, [fs("No options")], 64))]));
		};
	}
}), [["__scopeId", "data-v-461154d3"]]), AD = /* @__PURE__ */ V({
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
		let t = Ka(e, "open"), n = ba(), r = ay(), i = e, a = Hv(() => i.portalTo);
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
		}, l = Q(() => vD(i.options)), u = Q(() => i.button?.disabled === !0 || n.disabled !== void 0 && n.disabled !== !1), d = null;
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
		return ke(m), (i, d) => (W(), K(R(L_), {
			open: t.value,
			"onUpdate:open": d[0] ||= (e) => t.value = e
		}, {
			default: z(({ open: t }) => [J(R(G_), {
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
				}))) : (W(), K(R(sy), F(Z({ key: 2 }, {
					...e.button,
					...R(n)
				})), {
					default: z(() => [fs(I(e.button?.label || "Options"), 1)]),
					_: 1
				}, 16))]),
				_: 2
			}, 1032, ["disabled"]), J(R(V_), { to: R(a) }, {
				default: z(() => [J(R(R_), {
					"data-slot": "content",
					"data-motion": "instant",
					class: P(R(lD).content),
					side: e.side,
					align: e.align,
					"side-offset": e.offset,
					style: N({ width: e.matchTriggerWidth ? "var(--reka-dropdown-menu-trigger-width)" : void 0 })
				}, {
					default: z(() => [J(kD, {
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
}), jD = {
	class: "flex min-w-0 items-center",
	ref: "crumbsRef"
}, MD = { class: "flex min-w-0 items-center text-ellipsis whitespace-nowrap leading-tighter" }, ND = ["title"], PD = ["href", "onClick"], FD = ["title"], ID = ["onClick"], LD = ["title"], RD = {
	key: 3,
	class: "mx-0.5 text-base text-ink-gray-4",
	"aria-hidden": "true"
}, zD = /* @__PURE__ */ V({
	__name: "Breadcrumbs",
	props: { items: {} },
	setup(e) {
		let t = ni("crumbsRef"), n = e, r = Gv(), i = /* @__PURE__ */ L(!1), a = Q(() => (n.items || []).filter(Boolean));
		vd(t, () => {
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
			return W(), G("div", jD, [i.value && a.value.length > 2 ? (W(), G(U, { key: 0 }, [J(R(AD), {
				class: "h-7",
				options: o.value
			}, {
				default: z(() => [J(R(sy), { variant: "ghost" }, {
					icon: z(() => [...t[0] ||= [q("span", { class: "lucide-ellipsis size-4 text-ink-gray-5" }, null, -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["options"]), t[1] ||= q("span", {
				class: "ml-1 mr-0.5 text-base text-ink-gray-4",
				"aria-hidden": "true"
			}, " / ", -1)], 64)) : X("", !0), q("div", MD, [(W(!0), G(U, null, ra(s.value, (t, r) => (W(), G(U, { key: t.label }, [t.route ? (W(), K(n, {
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
					}, I(t.label), 11, ND),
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
				}, I(t.label), 11, FD),
				H(e.$slots, "suffix", { item: t })
			], 10, PD)) : (W(), G("button", {
				key: 2,
				onClick: (e) => t.onClick?.(e),
				class: P(["flex items-center rounded-4 px-0.5 py-1 text-lg-medium leading-tighter", [r == s.value.length - 1 ? "min-w-0 text-ink-gray-9" : "text-ink-gray-5 hover:text-ink-gray-7"]])
			}, [
				H(e.$slots, "prefix", { item: t }),
				q("span", {
					class: P(r == s.value.length - 1 && "min-w-0 truncate"),
					title: r == s.value.length - 1 ? t.label : void 0
				}, I(t.label), 11, LD),
				H(e.$slots, "suffix", { item: t })
			], 10, ID)), r == s.value.length - 1 ? X("", !0) : (W(), G("span", RD, " / "))], 64))), 128))])], 512);
		};
	}
});
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/fileSize.ts
function BD() {
	let e = Number(Eu("maxFileSize"));
	return Number.isFinite(e) && e > 0 ? e : null;
}
function VD(e) {
	if (e >= 1048576) {
		let t = e / 1024 / 1024;
		return `${Number.isInteger(t) ? t : t.toFixed(1)} MB`;
	}
	return e >= 1024 ? `${Math.round(e / 1024)} KB` : `${e} B`;
}
function HD(e) {
	if (!e) return null;
	let t = BD();
	return !t || e.size <= t ? null : `This file is ${VD(e.size)}; the limit is ${VD(t)}.`;
}
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/utils/useFileUpload.ts
function UD(e = {}) {
	return e.private ?? !0;
}
var WD = class extends Error {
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
function GD(e) {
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
function KD(e) {
	let t = GD(e);
	if (t.length) return t.join("\n");
	if (e?.message) return e.message;
	if (e?._error_message) return e._error_message;
	if (e?.exc_type === "MaxFileSizeReachedError") {
		let e = BD();
		return e ? `File size exceeded the maximum allowed size of ${VD(e)}.` : "File size exceeds the maximum allowed limit.";
	}
	return "Error Uploading File";
}
var qD = class {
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
			let i = HD(e);
			if (i) {
				r(new WD(i, { kind: "file-size" }));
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
				this.trigger("error"), r(new WD("Upload failed", { kind: "network" }));
			}), a.addEventListener("abort", () => {
				this.trigger("error"), r(new WD("Upload cancelled", { kind: "abort" }));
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
						message: BD() == null ? "File size exceeds the maximum allowed limit" : `File size exceeded the maximum allowed size of ${VD(BD())}.`,
						httpStatus: 413
					};
					else try {
						e = JSON.parse(a.responseText);
					} catch {}
					e && e.exc && console.error(JSON.parse(e.exc)[0]), this.trigger("error", e), r(new WD(KD(e), {
						kind: "server",
						status: a.status,
						messages: GD(e),
						response: e
					}));
				}
			};
			let o = t.upload_endpoint || "/api/method/upload_file";
			a.open("POST", o, !0), a.setRequestHeader("Accept", "application/json"), window.csrf_token && window.csrf_token !== "{{ csrf_token }}" && a.setRequestHeader("X-Frappe-CSRF-Token", window.csrf_token);
			let s = new FormData();
			e && s.append("file", e, e.name), s.append("is_private", UD(t) ? "1" : "0"), s.append("folder", t.folder || "Home"), t.file_url && s.append("file_url", t.file_url), t.doctype && s.append("doctype", t.doctype), t.docname && s.append("docname", t.docname), t.fieldname && s.append("fieldname", t.fieldname), t.method && s.append("method", t.method), t.type && s.append("type", t.type), t.optimize && (s.append("optimize", "1"), t.max_width && s.append("max_width", t.max_width.toString()), t.max_height && s.append("max_height", t.max_height.toString())), a.send(s);
		});
	}
}, JD = ["data-state"], YD = ["accept"], XD = /* @__PURE__ */ V({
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
			l.value = null, s.value = 0, c.value = 0, f.value = !1, a.value = new qD(), a.value.on("start", () => {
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
		}, null, 40, YD), H(e.$slots, "default", F(Y({
			file: d.value,
			uploading: o.value,
			progress: m.value,
			uploaded: s.value,
			message: u.value,
			error: l.value,
			total: c.value,
			success: h.value,
			openFileSelector: v
		})), () => [q("div", null, [J(R(sy), {
			onClick: v,
			loading: o.value
		}, {
			default: z(() => [fs(I(o.value ? `Uploading ${m.value}%` : "Upload File"), 1)]),
			_: 1
		}, 8, ["loading"]), J(R(bT), {
			message: l.value ?? void 0,
			class: "mt-1"
		}, null, 8, ["message"])])])], 8, JD));
	}
}), ZD = _y;
ZD.Title = _p, ZD.Description = fp, ZD.Close = Of;
//#endregion
//#region ../../crm/frontend/node_modules/frappe-ui/src/components/Toast/toast.ts
var QD = [
	"a",
	"em",
	"strong",
	"i",
	"b",
	"u"
];
function $D(e) {
	if (typeof e != "string") return e;
	let t = vT.sanitize(e, { ALLOWED_TAGS: QD });
	return () => $("span", { innerHTML: t });
}
function eO(e) {
	return !e || e.description == null ? e : {
		...e,
		description: $D(e.description)
	};
}
function tO(e, t, n) {
	let r = $D(t);
	switch (n = eO(n), e) {
		case "success": return kT.success(r, n);
		case "error": return kT.error(r, n);
		case "warning": return kT.warning(r, n);
		case "info": return kT.info(r, n);
		default: return kT(r, n);
	}
}
function nO(e, t) {
	return kT($D(e), eO(t));
}
var rO = Object.assign(nO, kT, {
	success: (e, t) => tO("success", e, t),
	error: (e, t) => tO("error", e, t),
	warning: (e, t) => tO("warning", e, t),
	info: (e, t) => tO("info", e, t),
	message: (e, t) => kT.message($D(e), eO(t)),
	loading: (e, t) => kT.loading($D(e), eO(t)),
	custom: ((e, t) => kT.custom(e, eO(t))),
	promise: ((e, t) => kT.promise(e, eO(t)))
}), iO = { class: "flex min-h-0 flex-1 flex-col" }, aO = { class: "flex items-center gap-2 px-5 py-3" }, oO = { class: "ml-auto text-sm text-ink-gray-5" }, sO = { class: "min-h-0 flex-1 overflow-y-auto px-5 pb-5" }, cO = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, lO = {
	key: 1,
	class: "flex flex-col items-center gap-3 py-20 text-center"
}, uO = { class: "text-base font-medium text-ink-gray-8" }, dO = {
	key: 2,
	class: "overflow-hidden rounded-lg border border-outline-gray-2"
}, fO = ["href", "onClick"], pO = 20, mO = {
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
		}, r = Gv(), i = /* @__PURE__ */ L([]), a = /* @__PURE__ */ L(null), o = /* @__PURE__ */ L(""), s = /* @__PURE__ */ L(!1), c = Q(() => ({ gridTemplateColumns: t.section.columns.map((e) => `minmax(0,${e.width})`).join(" ") }));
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
					limit_page_length: pO
				}, [s, c] = await Promise.all([DE("frappe.client.get_list", r), e ? a.value : DE("frappe.client.get_count", {
					doctype: t.section.doctype,
					filters: l()
				})]);
				if (n !== o.value) return;
				i.value = e ? [...i.value, ...s] : s, a.value = c;
			} catch (e) {
				rO.error(e.messages?.[0] || __("Could not load the list"));
			} finally {
				s.value = !1;
			}
		}
		let d = null;
		B(o, () => {
			clearTimeout(d), d = setTimeout(() => u(), 300);
		}), u();
		function f(e, t) {
			let n = e[t.key];
			return n == null || n === "" ? "—" : t.type === "datetime" ? nC(n).format("D MMM YYYY, h:mm a") : n;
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
			let l = Zi("Button");
			return W(), G(U, null, [J(uu, null, {
				"left-header": z(() => [J(R(zD), { items: [{ label: t.__(e.section.label) }] }, null, 8, ["items"])]),
				"right-header": z(() => [J(l, {
					variant: "solid",
					label: t.__("Create"),
					onClick: r[0] ||= (e) => h("new")
				}, {
					prefix: z(() => [J(R(du), { class: "size-4" })]),
					_: 1
				}, 8, ["label"])]),
				_: 1
			}), q("div", iO, [q("div", aO, [J(R(Ny), {
				modelValue: o.value,
				"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
				class: "w-72",
				placeholder: t.__("Search")
			}, {
				prefix: z(() => [J(R(fu), { class: "size-4 text-ink-gray-5" })]),
				_: 1
			}, 8, ["modelValue", "placeholder"]), q("span", oO, I(a.value === null ? "" : t.__("{0} records", [a.value])), 1)]), q("div", sO, [s.value && !i.value.length ? (W(), G("div", cO, [J(R(Zv), { class: "size-5" })])) : i.value.length ? (W(), G("div", dO, [
				q("div", {
					class: "grid gap-3 border-b border-outline-gray-2 bg-surface-gray-1 px-4 py-2 text-sm text-ink-gray-6",
					style: N(c.value)
				}, [(W(!0), G(U, null, ra(e.section.columns, (e) => (W(), G("span", {
					key: e.key,
					class: "truncate"
				}, I(t.__(e.label)), 1))), 128))], 4),
				(W(!0), G(U, null, ra(i.value, (r) => (W(), G("a", {
					key: r.name,
					href: m(r.name),
					class: "grid cursor-pointer items-center gap-3 border-b border-outline-gray-1 px-4 py-2.5 text-base text-ink-gray-8 last:border-b-0 hover:bg-surface-gray-1",
					style: N(c.value),
					onClick: (e) => g(e, r.name)
				}, [(W(!0), G(U, null, ra(e.section.columns, (e, i) => (W(), G("span", {
					key: e.key,
					class: P(["truncate", i === 0 && "font-medium text-ink-gray-9"])
				}, [e.type === "status" && r[e.key] ? (W(), K(R(rD), {
					key: 0,
					variant: "subtle",
					theme: n[r[e.key]] || "gray",
					label: t.__(r[e.key])
				}, null, 8, ["theme", "label"])) : (W(), G(U, { key: 1 }, [fs(I(f(r, e)), 1)], 64))], 2))), 128))], 12, fO))), 128)),
				i.value.length < a.value ? (W(), G("button", {
					key: 0,
					type: "button",
					class: "w-full py-2 text-sm text-ink-gray-7 hover:bg-surface-gray-1",
					onClick: r[3] ||= (e) => u(!0)
				}, I(t.__("Show more ({0} left)", [a.value - i.value.length])), 1)) : X("", !0)
			])) : (W(), G("div", lO, [q("span", uO, I(o.value ? t.__("Nothing matches your search") : t.__("No {0} yet", [t.__(e.section.label).toLowerCase()])), 1), o.value ? X("", !0) : (W(), K(l, {
				key: 0,
				label: t.__("Create"),
				onClick: r[2] ||= (e) => h("new")
			}, {
				prefix: z(() => [J(R(du), { class: "size-4" })]),
				_: 1
			}, 8, ["label"]))]))])])], 64);
		};
	}
}, hO = {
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
}, gO = {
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
}, _O = {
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
}, vO = {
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
}, yO = /* @__PURE__ */ Gt([]);
function bO(e) {
	let t = /* @__PURE__ */ Gt({
		...e,
		show: !1
	});
	yO.push(t), setTimeout(() => t.show = !0, 0);
}
var xO = /* @__PURE__ */ V({
	name: "MsuiteDialogs",
	setup() {
		return () => yO.map((e, t) => $(ZD, {
			key: t,
			title: e.title,
			size: e.size,
			actions: e.actions,
			open: e.show,
			"onUpdate:open": (t) => e.show = t
		}, { default: () => [e.message && $("p", { class: "text-p-base text-ink-gray-7" }, e.message), e.html && $("div", { innerHTML: e.html })] }));
	}
});
function SO() {
	return { $dialog: bO };
}
//#endregion
//#region src/components/BroadcastReport.vue
var CO = { class: "flex-1 overflow-y-auto" }, wO = { class: "flex flex-col gap-4 px-6 py-5" }, TO = { class: "flex flex-col gap-2" }, EO = { class: "flex flex-wrap items-center gap-3" }, DO = { class: "text-2xl font-semibold text-ink-gray-9" }, OO = { class: "flex flex-wrap items-center gap-x-5 gap-y-1 text-base text-ink-gray-6" }, kO = {
	key: 0,
	class: "flex items-center gap-1.5"
}, AO = {
	key: 0,
	class: "rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4"
}, jO = { class: "rounded-xl border border-outline-gray-2" }, MO = { class: "flex items-center justify-between border-b border-outline-gray-2 px-5 py-3.5" }, NO = { class: "text-base font-semibold text-ink-gray-9" }, PO = { class: "truncate text-sm text-ink-gray-6" }, FO = { class: "text-2xl font-semibold text-ink-gray-9" }, IO = ["title"], LO = { class: "mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-gray-3" }, RO = { class: "grid grid-cols-1 items-start gap-4 xl:grid-cols-3" }, zO = { class: "rounded-xl border border-outline-gray-2 xl:col-span-2" }, BO = { class: "flex flex-wrap items-center justify-between gap-3 border-b border-outline-gray-2 px-5 py-3" }, VO = { class: "text-base font-semibold text-ink-gray-9" }, HO = { class: "font-normal text-ink-gray-5" }, UO = { class: "flex min-w-0 items-center gap-3" }, WO = { class: "flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-gray-3 text-sm font-medium text-ink-gray-8" }, GO = { class: "min-w-0" }, KO = { class: "block truncate font-medium text-ink-gray-9" }, qO = { class: "block truncate text-sm text-ink-gray-5" }, JO = { class: "min-w-0" }, YO = ["title"], XO = {
	key: 0,
	class: "px-5 py-6 text-base text-ink-gray-5"
}, ZO = {
	key: 1,
	class: "px-5 py-3"
}, QO = { class: "rounded-xl border border-outline-gray-2" }, $O = { class: "flex items-center justify-between border-b border-outline-gray-2 px-5 py-3.5" }, ek = { class: "text-base font-semibold text-ink-gray-9" }, tk = { class: "flex flex-col px-5 py-2" }, nk = {
	key: 0,
	class: "pt-3 text-sm font-medium text-ink-gray-7"
}, rk = { class: "shrink-0 text-ink-gray-6" }, ik = ["href"], ak = {
	key: 2,
	class: "truncate text-right text-ink-gray-9"
}, ok = { class: "px-5 pb-4 pt-1" }, sk = {
	key: 0,
	class: "flex flex-col gap-2"
}, ck = { class: "flex justify-end gap-2" }, lk = ["title"], uk = "msuite_campaigns.broadcast.api.v1.broadcast", dk = 50, fk = 5e3, pk = {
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
			["failure_reason", "Failure reason"]
		], c = Gv(), { $dialog: l } = SO(), u = /* @__PURE__ */ L(""), d = Q(() => n.broadcast.channels || []), f = Q(() => n.broadcast.name), p = Q(() => [{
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
		function h(e) {
			return e ? nC(e).format("D MMM YYYY, h:mm a") : "";
		}
		function g(e) {
			return d.value.reduce((t, n) => t + (n[e] || 0), 0);
		}
		function _(e, t) {
			return t ? Math.round(e / t * 100) : 0;
		}
		let v = Q(() => h(n.broadcast.launched_at || n.broadcast.scheduled_time)), y = Q(() => d.value.some((e) => e.channel === "Email")), b = Q(() => y.value ? __("Opened") : __("Read")), x = Q(() => {
			let e = g("recipient_count"), t = g("sent_count"), n = g("delivered_count"), r = d.value.reduce((e, t) => e + (t.channel === "Email" ? t.opened_count || 0 : t.read_count || 0), 0), i = n || t;
			return g("clicked_count"), [
				{
					label: __("Sent"),
					value: t,
					pct: _(t, e),
					note: __("{0}% of recipients", [_(t, e)])
				},
				{
					label: __("Delivered"),
					value: n,
					pct: _(n, t),
					warn: t > 0 && n === 0,
					note: t > 0 && n === 0 ? __("No delivery receipts yet") : __("{0}% of sent", [_(n, t)])
				},
				{
					label: b.value,
					value: r,
					pct: _(r, i),
					note: n ? __("{0}% of delivered", [_(r, i)]) : __("{0}% of sent", [_(r, i)])
				}
			];
		}), S = Q(() => {
			let e = g("sent_count"), t = (t) => ({
				pct: _(t, e),
				note: __("{0}% of sent", [_(t, e)])
			});
			return [
				{
					label: __("Failed"),
					value: g("failed_count"),
					bad: !0,
					...t(g("failed_count"))
				},
				{
					label: __("Bounced"),
					value: g("bounced_count"),
					bad: !0,
					...t(g("bounced_count"))
				},
				{
					label: __("Unsubscribed"),
					value: g("unsubscribed_count"),
					bad: !0,
					...t(g("unsubscribed_count"))
				},
				{
					label: __("Retries"),
					value: g("retry_count"),
					pct: 0,
					note: __("extra attempts")
				}
			];
		}), C = Q(() => [...x.value, ...S.value]);
		function w(e, t) {
			return t ? `/desk/${e.toLowerCase().replace(/ /g, "-")}/${encodeURIComponent(t)}` : "";
		}
		function T(e) {
			return e.channel === "Email" ? [
				{
					label: __("Send from"),
					value: e.email_account || "—"
				},
				{
					label: __("Template"),
					value: e.email_template || "—",
					href: w("Email Template", e.email_template)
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
					href: w("WhatsApp Templates", e.whatsapp_template)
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
		function E(e) {
			let t = [];
			return e.delivery_engine && e.delivery_engine !== "Standard" && t.push(e.delivery_engine), e.use_batched_enqueue && t.push(__("in batches")), t.length ? t.join(", ") : __("Default settings");
		}
		let D = Q(() => {
			let e = n.broadcast, t = (e.template_variable_map || []).length, r = d.value.map((e) => ({
				title: __(e.channel),
				items: [...T(e), {
					label: __("Delivery"),
					value: E(e)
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
		}), O = /* @__PURE__ */ L([]), k = /* @__PURE__ */ L(0), A = /* @__PURE__ */ L("");
		async function j(e = !1) {
			e && (u.value = "more");
			let t = A.value;
			try {
				let n = await DE(`${uk}.get_broadcast_recipients`, {
					name: f.value,
					search: t,
					start: e ? O.value.length : 0,
					length: dk
				});
				if (t !== A.value) return;
				O.value = e ? [...O.value, ...n?.rows || []] : n?.rows || [], k.value = n?.total || 0;
			} catch (e) {
				rO.error(e.messages?.[0] || __("Could not load the recipients"));
			} finally {
				e && (u.value = "");
			}
		}
		let ee = null;
		B(A, () => {
			clearTimeout(ee), ee = setTimeout(() => j(), 300);
		}), j();
		let te = Q(() => d.value.some((e) => i.includes(e.status))), ne = null;
		B(te, (e) => {
			clearInterval(ne), e && (ne = setInterval(() => {
				r("reload"), A.value || j();
			}, fk));
		}, { immediate: !0 }), Ui(() => {
			clearInterval(ne), clearTimeout(ee);
		});
		async function re() {
			u.value = "duplicate";
			try {
				let e = await DE(`${uk}.clone_broadcast`, { name: f.value });
				rO.success(__("Copied to a new draft")), c.push({
					name: "Broadcast",
					params: { docname: e.name }
				});
			} catch (e) {
				rO.error(e.messages?.[0] || __("Could not duplicate the broadcast"));
			} finally {
				u.value = "";
			}
		}
		function M(e) {
			let t = e == null ? "" : String(e);
			return /[",\n]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
		}
		async function ie() {
			u.value = "export";
			try {
				let e = await DE(`${uk}.get_broadcast_recipients`, {
					name: f.value,
					export: 1
				}), t = [s.map(([, e]) => M(__(e))).join(","), ...(e?.rows || []).map((e) => s.map(([t]) => M(e[t])).join(","))], r = new Blob([t.join("\n")], { type: "text/csv;charset=utf-8" }), i = document.createElement("a");
				i.href = URL.createObjectURL(r), i.download = `${n.broadcast.title || f.value} - report.csv`, i.click(), URL.revokeObjectURL(i.href), e?.truncated && rO.warning(__("The report holds the first rows only; the list is too long for one file."));
			} catch (e) {
				rO.error(e.messages?.[0] || __("Could not export the report"));
			} finally {
				u.value = "";
			}
		}
		async function ae(e, t) {
			u.value = "menu";
			try {
				await DE(`${uk}.${e}`, { name: f.value }), rO.success(t), r("reload");
			} catch (e) {
				rO.error(e.messages?.[0] || __("That did not work"));
			} finally {
				u.value = "";
			}
		}
		function oe() {
			l({
				title: __("Cancel this broadcast?"),
				message: __("Messages not sent yet will not go out. This cannot be undone."),
				size: "sm",
				actions: [{
					label: __("Keep it"),
					onClick: ({ close: e }) => e()
				}, {
					label: __("Cancel broadcast"),
					variant: "solid",
					theme: "red",
					onClick: ({ close: e }) => {
						e(), ae("cancel_broadcast", __("Broadcast cancelled"));
					}
				}]
			});
		}
		let se = Q(() => {
			let e = d.value.map((e) => e.status), t = [];
			return e.some((e) => i.includes(e)) && t.push({
				label: __("Pause"),
				icon: "pause",
				onClick: () => ae("pause_broadcast", __("Broadcast paused"))
			}), e.includes("Paused") && t.push({
				label: __("Resume"),
				icon: "play",
				onClick: () => ae("resume_broadcast", __("Broadcast resumed"))
			}), g("failed_count") > 0 && t.push({
				label: __("Retry failed"),
				icon: "rotate-cw",
				onClick: () => ae("retry_failed_broadcast", __("Retrying the failed messages"))
			}), e.some((e) => [
				"Scheduled",
				"Queued",
				"In Progress",
				"Paused"
			].includes(e)) && t.push({
				label: __("Cancel broadcast"),
				icon: "x",
				onClick: oe
			}), t.push({
				label: __("Open in Desk"),
				icon: "external-link",
				onClick: () => window.open(w("Broadcast", f.value), "_blank")
			}), t;
		}), ce = /* @__PURE__ */ L(!1), le = /* @__PURE__ */ L("");
		function ue() {
			le.value = n.broadcast.description || "", ce.value = !0;
		}
		async function de() {
			u.value = "note";
			try {
				await DE("frappe.client.set_value", {
					doctype: "Broadcast",
					name: f.value,
					fieldname: "description",
					value: le.value.trim()
				}), ce.value = !1, r("reload");
			} catch (e) {
				rO.error(e.messages?.[0] || __("Could not save the note"));
			} finally {
				u.value = "";
			}
		}
		function fe(e) {
			return (e.recipient_name || e.address || "?").trim().charAt(0).toUpperCase();
		}
		return (t, n) => {
			let r = Zi("Button"), i = Zi("router-link");
			return W(), G(U, null, [J(uu, null, {
				"left-header": z(() => [J(R(zD), { items: p.value }, null, 8, ["items"])]),
				"right-header": z(() => [
					J(r, {
						label: t.__("Duplicate"),
						loading: u.value === "duplicate",
						onClick: re
					}, {
						prefix: z(() => [J(R(gO), { class: "size-4" })]),
						_: 1
					}, 8, ["label", "loading"]),
					J(r, {
						label: t.__("Export report"),
						loading: u.value === "export",
						onClick: ie
					}, {
						prefix: z(() => [J(R(_O), { class: "size-4" })]),
						_: 1
					}, 8, ["label", "loading"]),
					se.value.length ? (W(), K(R(AD), {
						key: 0,
						options: se.value,
						placement: "right"
					}, {
						default: z(() => [J(r, { loading: u.value === "menu" }, {
							default: z(() => [J(R(vO), { class: "size-4" })]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					}, 8, ["options"])) : X("", !0)
				]),
				_: 1
			}), q("div", CO, [q("div", wO, [
				q("div", TO, [q("div", EO, [q("h1", DO, I(e.broadcast.title), 1), J(R(rD), {
					variant: "subtle",
					size: "lg",
					theme: m(e.broadcast.status),
					label: t.__(e.broadcast.status)
				}, null, 8, ["theme", "label"])]), q("div", OO, [v.value ? (W(), G("span", kO, [J(R(hO), { class: "size-4" }), fs(" " + I(v.value), 1)])) : X("", !0)])]),
				e.broadcast.launch_error ? (W(), G("div", AO, I(e.broadcast.launch_error), 1)) : X("", !0),
				q("div", jO, [q("div", MO, [q("span", NO, I(t.__("Performance")), 1)]), q("div", { class: P(["grid", "grid-cols-7"]) }, [(W(!0), G(U, null, ra(C.value, (e, t) => (W(), G("div", {
					key: e.label,
					class: P(["flex min-w-0 flex-col gap-1 border-outline-gray-2 px-4 py-3.5", t > 0 && "border-l"])
				}, [
					q("span", PO, I(e.label), 1),
					q("span", FO, I(e.value), 1),
					q("span", {
						class: P(["truncate text-sm", e.warn ? "text-ink-amber-3" : "text-ink-gray-6"]),
						title: e.note
					}, I(e.note), 11, IO),
					q("div", LO, [q("div", {
						class: P(["h-full rounded-full", e.bad ? "bg-surface-red-5" : "bg-surface-blue-3"]),
						style: N({ width: `${e.pct}%` })
					}, null, 6)])
				], 2))), 128))], 2)]),
				q("div", RO, [q("div", zO, [
					q("div", BO, [q("span", VO, [fs(I(t.__("Recipients")) + " ", 1), q("span", HO, "· " + I(k.value), 1)]), J(R(Ny), {
						modelValue: A.value,
						"onUpdate:modelValue": n[0] ||= (e) => A.value = e,
						class: "w-full sm:w-60",
						placeholder: t.__("Search recipients")
					}, {
						prefix: z(() => [J(R(fu), { class: "size-4 text-ink-gray-5" })]),
						_: 1
					}, 8, ["modelValue", "placeholder"])]),
					q("div", { class: P(["grid gap-3 border-b border-outline-gray-2 px-5 py-2 text-sm text-ink-gray-6", R(o)]) }, [
						q("span", null, I(t.__("Contact")), 1),
						q("span", null, I(t.__("Status")), 1),
						q("span", null, I(b.value), 1),
						X("", !0)
					], 2),
					(W(!0), G(U, null, ra(O.value, (e) => (W(), G("div", {
						key: e.name,
						class: P([R(o), "grid items-center gap-3 border-b border-outline-gray-1 px-5 py-2.5 text-base last:border-b-0"])
					}, [
						q("span", UO, [q("span", WO, I(fe(e)), 1), q("span", GO, [q("span", KO, I(e.recipient_name || e.address), 1), q("span", qO, [fs(I(e.address), 1), d.value.length > 1 ? (W(), G(U, { key: 0 }, [fs(" · " + I(t.__(e.channel)), 1)], 64)) : X("", !0)])])]),
						q("span", JO, [J(R(rD), {
							variant: "subtle",
							theme: m(e.status),
							label: t.__(e.status)
						}, null, 8, ["theme", "label"]), e.failure_reason ? (W(), G("span", {
							key: 0,
							class: "mt-0.5 block truncate text-sm text-ink-red-4",
							title: e.failure_reason
						}, I(e.failure_reason), 9, YO)) : X("", !0)]),
						q("span", { class: P(e.opened_at || e.read_at ? "text-ink-gray-9" : "text-ink-gray-5") }, I(e.opened_at || e.read_at ? t.__("Yes") : "—"), 3),
						X("", !0)
					], 2))), 128)),
					O.value.length ? X("", !0) : (W(), G("p", XO, I(A.value ? t.__("No one matches your search.") : t.__("No recipients yet.")), 1)),
					O.value.length < k.value ? (W(), G("div", ZO, [J(r, {
						label: t.__("Show more"),
						loading: u.value === "more",
						onClick: n[1] ||= (e) => j(!0)
					}, null, 8, ["label", "loading"])])) : X("", !0)
				]), q("div", QO, [
					q("div", $O, [q("span", ek, I(t.__("Setup")), 1)]),
					q("div", tk, [(W(!0), G(U, null, ra(D.value, (e) => (W(), G(U, { key: e.title }, [D.value.length > 1 && e.title ? (W(), G("div", nk, I(e.title), 1)) : X("", !0), (W(!0), G(U, null, ra(e.items, (e) => (W(), G("div", {
						key: e.label,
						class: "flex items-center justify-between gap-4 border-b border-outline-gray-1 py-2.5 text-base last:border-b-0"
					}, [q("span", rk, I(e.label), 1), e.to ? (W(), K(i, {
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
					}, I(e.value), 9, ik)) : (W(), G("span", ak, I(e.value), 1))]))), 128))], 64))), 128))]),
					q("div", ok, [ce.value ? (W(), G("div", sk, [J(R(mw), {
						modelValue: le.value,
						"onUpdate:modelValue": n[2] ||= (e) => le.value = e,
						type: "textarea",
						rows: 3,
						placeholder: t.__("Add a note")
					}, null, 8, ["modelValue", "placeholder"]), q("div", ck, [J(r, {
						label: t.__("Cancel"),
						onClick: n[3] ||= (e) => ce.value = !1
					}, null, 8, ["label"]), J(r, {
						variant: "solid",
						label: t.__("Save"),
						loading: u.value === "note",
						onClick: de
					}, null, 8, ["label", "loading"])])])) : e.broadcast.description ? (W(), G("button", {
						key: 1,
						class: "w-full whitespace-pre-wrap rounded-lg bg-surface-gray-2 px-3 py-2 text-left text-base text-ink-gray-8",
						title: t.__("Edit note"),
						onClick: ue
					}, I(e.broadcast.description), 9, lk)) : (W(), G("button", {
						key: 2,
						class: "w-full rounded-lg border border-dashed border-outline-gray-3 py-2 text-base text-ink-gray-6 hover:bg-surface-gray-2",
						onClick: ue
					}, " + " + I(t.__("Add a note")), 1))])
				])])
			])])], 64);
		};
	}
};
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-controllable.js
function mk(e, t, n) {
	let r = /* @__PURE__ */ L(n?.value), i = Q(() => e.value !== void 0);
	return [Q(() => i.value ? e.value : r.value), function(e) {
		return i.value || (r.value = e), t?.(e);
	}];
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/micro-task.js
function hk(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : Promise.resolve().then(e).catch((e) => setTimeout(() => {
		throw e;
	}));
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/disposables.js
function gk() {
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
			return hk(() => {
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
			let t = gk();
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
function _k() {
	let e = gk();
	return Wi(() => e.dispose()), e;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-frame-debounce.js
function vk() {
	let e = _k();
	return (t) => {
		e.dispose(), e.nextFrame(t);
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-id.js
var yk = Symbol("headlessui.useid"), bk = 0, xk = ei ?? function() {
	return hr(yk, () => `${++bk}`)();
};
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/dom.js
function Sk(e) {
	if (e == null || e.value == null) return null;
	let t = e.value.$el ?? e.value;
	return t instanceof Node ? t : null;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/match.js
function Ck(e, t, ...n) {
	if (e in t) {
		let r = t[e];
		return typeof r == "function" ? r(...n) : r;
	}
	let r = /* @__PURE__ */ Error(`Tried to handle "${e}" but there is no handler defined. Only defined handlers are: ${Object.keys(t).map((e) => `"${e}"`).join(", ")}.`);
	throw Error.captureStackTrace && Error.captureStackTrace(r, Ck), r;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/env.js
var wk = Object.defineProperty, Tk = (e, t, n) => t in e ? wk(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ek = (e, t, n) => (Tk(e, typeof t == "symbol" ? t : t + "", n), n), Dk = new class {
	constructor() {
		Ek(this, "current", this.detect()), Ek(this, "currentId", 0);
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
function Ok(e) {
	if (Dk.isServer) return null;
	if (e instanceof Node) return e.ownerDocument;
	if (e != null && e.hasOwnProperty("value")) {
		let t = Sk(e);
		if (t) return t.ownerDocument;
	}
	return document;
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/focus-management.js
var kk = [
	"[contentEditable=true]",
	"[tabindex]",
	"a[href]",
	"area[href]",
	"button:not([disabled])",
	"iframe",
	"input:not([disabled])",
	"select:not([disabled])",
	"textarea:not([disabled])"
].map((e) => `${e}:not([tabindex='-1'])`).join(","), Ak = ((e) => (e[e.First = 1] = "First", e[e.Previous = 2] = "Previous", e[e.Next = 4] = "Next", e[e.Last = 8] = "Last", e[e.WrapAround = 16] = "WrapAround", e[e.NoScroll = 32] = "NoScroll", e))(Ak || {}), jk = ((e) => (e[e.Error = 0] = "Error", e[e.Overflow = 1] = "Overflow", e[e.Success = 2] = "Success", e[e.Underflow = 3] = "Underflow", e))(jk || {}), Mk = ((e) => (e[e.Previous = -1] = "Previous", e[e.Next = 1] = "Next", e))(Mk || {}), Nk = ((e) => (e[e.Strict = 0] = "Strict", e[e.Loose = 1] = "Loose", e))(Nk || {});
function Pk(e, t = 0) {
	return e !== Ok(e)?.body && Ck(t, {
		0() {
			return e.matches(kk);
		},
		1() {
			let t = e;
			for (; t !== null;) {
				if (t.matches(kk)) return !0;
				t = t.parentElement;
			}
			return !1;
		}
	});
}
var Fk = ((e) => (e[e.Keyboard = 0] = "Keyboard", e[e.Mouse = 1] = "Mouse", e))(Fk || {});
typeof window < "u" && typeof document < "u" && (document.addEventListener("keydown", (e) => {
	e.metaKey || e.altKey || e.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0), document.addEventListener("click", (e) => {
	e.detail === 1 ? delete document.documentElement.dataset.headlessuiFocusVisible : e.detail === 0 && (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0)), ["textarea", "input"].join(",");
function Ik(e, t = (e) => e) {
	return e.slice().sort((e, n) => {
		let r = t(e), i = t(n);
		if (r === null || i === null) return 0;
		let a = r.compareDocumentPosition(i);
		return a & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : a & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/platform.js
function Lk() {
	return /iPhone/gi.test(window.navigator.platform) || /Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0;
}
function Rk() {
	return /Android/gi.test(window.navigator.userAgent);
}
function zk() {
	return Lk() || Rk();
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-document-event.js
function Bk(e, t, n) {
	Dk.isServer || yr((r) => {
		document.addEventListener(e, t, n), r(() => document.removeEventListener(e, t, n));
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-window-event.js
function Vk(e, t, n) {
	Dk.isServer || yr((r) => {
		window.addEventListener(e, t, n), r(() => window.removeEventListener(e, t, n));
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-outside-click.js
function Hk(e, t, n = Q(() => !0)) {
	function r(r, i) {
		if (!n.value || r.defaultPrevented) return;
		let a = i(r);
		if (a === null || !a.getRootNode().contains(a)) return;
		let o = function e(t) {
			return typeof t == "function" ? e(t()) : Array.isArray(t) || t instanceof Set ? t : [t];
		}(e);
		for (let e of o) {
			if (e === null) continue;
			let t = e instanceof HTMLElement ? e : Sk(e);
			if (t != null && t.contains(a) || r.composed && r.composedPath().includes(t)) return;
		}
		return !Pk(a, Nk.Loose) && a.tabIndex !== -1 && r.preventDefault(), t(r, a);
	}
	let i = /* @__PURE__ */ L(null);
	Bk("pointerdown", (e) => {
		n.value && (i.value = e.composedPath?.call(e)?.[0] || e.target);
	}, !0), Bk("mousedown", (e) => {
		n.value && (i.value = e.composedPath?.call(e)?.[0] || e.target);
	}, !0), Bk("click", (e) => {
		zk() || (i.value &&= (r(e, () => i.value), null));
	}, !0), Bk("touchend", (e) => r(e, () => e.target instanceof HTMLElement ? e.target : null), !0), Vk("blur", (e) => r(e, () => window.document.activeElement instanceof HTMLIFrameElement ? window.document.activeElement : null), !0);
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-tracked-pointer.js
function Uk(e) {
	return [e.screenX, e.screenY];
}
function Wk() {
	let e = /* @__PURE__ */ L([-1, -1]);
	return {
		wasMoved(t) {
			let n = Uk(t);
			return e.value[0] === n[0] && e.value[1] === n[1] ? !1 : (e.value = n, !0);
		},
		update(t) {
			e.value = Uk(t);
		}
	};
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/hooks/use-tree-walker.js
function Gk({ container: e, accept: t, walk: n, enabled: r }) {
	yr(() => {
		let i = e.value;
		if (!i || r !== void 0 && !r.value) return;
		let a = Ok(e);
		if (!a) return;
		let o = Object.assign((e) => t(e), { acceptNode: t }), s = a.createTreeWalker(i, NodeFilter.SHOW_ELEMENT, o, !1);
		for (; s.nextNode();) n(s.currentNode);
	});
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/render.js
var Kk = ((e) => (e[e.None = 0] = "None", e[e.RenderStrategy = 1] = "RenderStrategy", e[e.Static = 2] = "Static", e))(Kk || {}), qk = ((e) => (e[e.Unmount = 0] = "Unmount", e[e.Hidden = 1] = "Hidden", e))(qk || {});
function Jk({ visible: e = !0, features: t = 0, ourProps: n, theirProps: r, ...i }) {
	var a;
	let o = Zk(r, n), s = Object.assign(i, { props: o });
	return e || t & 2 && o.static ? Yk(s) : t & 1 ? Ck((a = o.unmount) == null || a ? 0 : 1, {
		0() {
			return null;
		},
		1() {
			return Yk({
				...i,
				props: {
					...o,
					hidden: !0,
					style: { display: "none" }
				}
			});
		}
	}) : Yk(s);
}
function Yk({ props: e, attrs: t, slots: n, slot: r, name: i }) {
	let { as: a, ...o } = $k(e, ["unmount", "static"]), s = n.default?.call(n, r), c = {};
	if (r) {
		let e = !1, t = [];
		for (let [n, i] of Object.entries(r)) typeof i == "boolean" && (e = !0), i === !0 && t.push(n);
		e && (c["data-headlessui-state"] = t.join(" "));
	}
	if (a === "template") {
		if (s = Xk(s ?? []), Object.keys(o).length > 0 || Object.keys(t).length > 0) {
			let [e, ...n] = s ?? [];
			if (!eA(e) || n.length > 0) throw Error([
				"Passing props on \"template\"!",
				"",
				`The current component <${i} /> is rendering a "template".`,
				"However we need to passthrough the following props:",
				Object.keys(o).concat(Object.keys(t)).map((e) => e.trim()).filter((e, t, n) => n.indexOf(e) === t).sort((e, t) => e.localeCompare(t)).map((e) => `  - ${e}`).join("\n"),
				"",
				"You can apply a few solutions:",
				["Add an `as=\"...\"` prop, to ensure that we render an actual element instead of a \"template\".", "Render a single element as the child so that we can forward the props onto that element."].map((e) => `  - ${e}`).join("\n")
			].join("\n"));
			let r = Zk(e.props ?? {}, o, c), a = ds(e, r, !0);
			for (let e in r) e.startsWith("on") && (a.props ||= {}, a.props[e] = r[e]);
			return a;
		}
		return Array.isArray(s) && s.length === 1 ? s[0] : s;
	}
	return $(a, Object.assign({}, o, c), { default: () => s });
}
function Xk(e) {
	return e.flatMap((e) => e.type === U ? Xk(e.children) : [e]);
}
function Zk(...e) {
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
function Qk(e) {
	let t = Object.assign({}, e);
	for (let e in t) t[e] === void 0 && delete t[e];
	return t;
}
function $k(e, t = []) {
	let n = Object.assign({}, e);
	for (let e of t) e in n && delete n[e];
	return n;
}
function eA(e) {
	return e == null ? !1 : typeof e.type == "string" || typeof e.type == "object" || typeof e.type == "function";
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/internal/hidden.js
var tA = ((e) => (e[e.None = 1] = "None", e[e.Focusable = 2] = "Focusable", e[e.Hidden = 4] = "Hidden", e))(tA || {}), nA = /* @__PURE__ */ V({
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
			return Jk({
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
}), rA = Symbol("Context"), iA = ((e) => (e[e.Open = 1] = "Open", e[e.Closed = 2] = "Closed", e[e.Closing = 4] = "Closing", e[e.Opening = 8] = "Opening", e))(iA || {});
function aA() {
	return hr(rA, null);
}
function oA(e) {
	mr(rA, e);
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/keyboard.js
var sA = ((e) => (e.Space = " ", e.Enter = "Enter", e.Escape = "Escape", e.Backspace = "Backspace", e.Delete = "Delete", e.ArrowLeft = "ArrowLeft", e.ArrowUp = "ArrowUp", e.ArrowRight = "ArrowRight", e.ArrowDown = "ArrowDown", e.Home = "Home", e.End = "End", e.PageUp = "PageUp", e.PageDown = "PageDown", e.Tab = "Tab", e))(sA || {}), cA = ((e) => (e[e.Left = 0] = "Left", e[e.Right = 2] = "Right", e))(cA || {});
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/document-ready.js
function lA(e) {
	function t() {
		document.readyState !== "loading" && (e(), document.removeEventListener("DOMContentLoaded", t));
	}
	typeof window < "u" && typeof document < "u" && (document.addEventListener("DOMContentLoaded", t), t());
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/active-element-history.js
var uA = [];
lA(() => {
	function e(e) {
		e.target instanceof HTMLElement && e.target !== document.body && uA[0] !== e.target && (uA.unshift(e.target), uA = uA.filter((e) => e != null && e.isConnected), uA.splice(10));
	}
	window.addEventListener("click", e, { capture: !0 }), window.addEventListener("mousedown", e, { capture: !0 }), window.addEventListener("focus", e, { capture: !0 }), document.body.addEventListener("click", e, { capture: !0 }), document.body.addEventListener("mousedown", e, { capture: !0 }), document.body.addEventListener("focus", e, { capture: !0 });
});
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/calculate-active-index.js
function dA(e) {
	throw Error("Unexpected object: " + e);
}
var fA = ((e) => (e[e.First = 0] = "First", e[e.Previous = 1] = "Previous", e[e.Next = 2] = "Next", e[e.Last = 3] = "Last", e[e.Specific = 4] = "Specific", e[e.Nothing = 5] = "Nothing", e))(fA || {});
function pA(e, t) {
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
		default: dA(e);
	}
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/utils/form.js
function mA(e = {}, t = null, n = []) {
	for (let [r, i] of Object.entries(e)) gA(n, hA(t, r), i);
	return n;
}
function hA(e, t) {
	return e ? e + "[" + t + "]" : t;
}
function gA(e, t, n) {
	if (Array.isArray(n)) for (let [r, i] of n.entries()) gA(e, hA(t, r.toString()), i);
	else n instanceof Date ? e.push([t, n.toISOString()]) : typeof n == "boolean" ? e.push([t, n ? "1" : "0"]) : typeof n == "string" ? e.push([t, n]) : typeof n == "number" ? e.push([t, `${n}`]) : n == null ? e.push([t, ""]) : mA(n, t, e);
}
//#endregion
//#region ../../crm/frontend/node_modules/@headlessui/vue/dist/components/combobox/combobox.js
function _A(e, t) {
	return e === t;
}
var vA = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(vA || {}), yA = ((e) => (e[e.Single = 0] = "Single", e[e.Multi = 1] = "Multi", e))(yA || {}), bA = ((e) => (e[e.Pointer = 0] = "Pointer", e[e.Focus = 1] = "Focus", e[e.Other = 2] = "Other", e))(bA || {}), xA = Symbol("ComboboxContext");
function SA(e) {
	let t = hr(xA, null);
	if (t === null) {
		let t = /* @__PURE__ */ Error(`<${e} /> is missing a parent <Combobox /> component.`);
		throw Error.captureStackTrace && Error.captureStackTrace(t, SA), t;
	}
	return t;
}
var CA = Symbol("VirtualContext"), wA = /* @__PURE__ */ V({
	name: "VirtualProvider",
	setup(e, { slots: t }) {
		let n = SA("VirtualProvider"), r = Q(() => {
			let e = Sk(n.optionsRef);
			if (!e) return {
				start: 0,
				end: 0
			};
			let t = window.getComputedStyle(e);
			return {
				start: parseFloat(t.paddingBlockStart || t.paddingTop),
				end: parseFloat(t.paddingBlockEnd || t.paddingBottom)
			};
		}), i = sm(Q(() => ({
			scrollPaddingStart: r.value.start,
			scrollPaddingEnd: r.value.end,
			count: n.virtual.value.options.length,
			estimateSize() {
				return 40;
			},
			getScrollElement() {
				return Sk(n.optionsRef);
			},
			overscan: 12
		}))), a = Q(() => n.virtual.value?.options), o = /* @__PURE__ */ L(0);
		return B([a], () => {
			o.value += 1;
		}), mr(CA, n.virtual.value ? i : null), () => [$("div", {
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
}), TA = /* @__PURE__ */ V({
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
			let t = d.value === null ? null : u.value[d.value], n = e(u.value.slice()), r = n.length > 0 && n[0].dataRef.order.value !== null ? n.sort((e, t) => e.dataRef.order.value - t.dataRef.order.value) : Ik(n, (e) => Sk(e.dataRef.domRef)), i = t ? r.indexOf(t) : null;
			return i === -1 && (i = null), {
				options: r,
				activeOptionIndex: i
			};
		}
		let h = Q(() => +!!e.multiple), g = Q(() => e.nullable), [_, v] = mk(Q(() => e.modelValue), (e) => r("update:modelValue", e), Q(() => e.defaultValue)), y = Q(() => _.value === void 0 ? Ck(h.value, {
			1: [],
			0: void 0
		}) : _.value), b = null, x = null;
		function S(e) {
			return Ck(h.value, {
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
				return e.by === null ? _A(t, n) : e.by(t, n);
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
						d.value = t === fA.Specific ? n : pA({ focus: t }, {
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
					let o = t === fA.Specific ? n : pA({ focus: t }, {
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
					C.goToOption(fA.Specific, C.activeOptionIndex.value);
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
				d.value === null && C.isSelected(t.value.value) && (r.activeOptionIndex = r.options.indexOf(n)), u.value = r.options, d.value = r.activeOptionIndex, f.value = 2, r.options.some((e) => !Sk(e.dataRef.domRef)) && (x = requestAnimationFrame(() => {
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
				return Ck(h.value, {
					0: () => C.compare(/* @__PURE__ */ en(C.value.value), /* @__PURE__ */ en(e)),
					1: () => (/* @__PURE__ */ en(C.value.value)).some((t) => C.compare(/* @__PURE__ */ en(t), /* @__PURE__ */ en(e)))
				});
			},
			isActive(e) {
				return d.value === C.calculateIndex(e);
			}
		};
		Hk([
			o,
			s,
			c
		], () => C.closeCombobox(), Q(() => i.value === 0)), mr(xA, C), oA(Q(() => Ck(i.value, {
			0: iA.Open,
			1: iA.Closed
		})));
		let w = Q(() => Sk(o)?.closest("form"));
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
			return $(U, [...r != null && y.value != null ? mA({ [r]: y.value }).map(([e, t]) => $(nA, Qk({
				features: tA.Hidden,
				key: e,
				as: "input",
				type: "hidden",
				hidden: !0,
				readOnly: !0,
				form: o,
				disabled: a,
				name: e,
				value: t
			}))) : [], Jk({
				theirProps: {
					...n,
					...$k(s, [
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
}), EA = /* @__PURE__ */ V({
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
		let a = e.id ?? `headlessui-combobox-input-${xk()}`, o = SA("ComboboxInput"), s = Q(() => Ok(Sk(o.inputRef))), c = { value: !1 };
		i({
			el: o.inputRef,
			$el: o.inputRef
		});
		function l() {
			o.change(null);
			let e = Sk(o.optionsRef);
			e && (e.scrollTop = 0), o.goToOption(fA.Nothing);
		}
		let u = Q(() => {
			let t = o.value.value;
			return Sk(o.inputRef) ? e.displayValue !== void 0 && t !== void 0 ? e.displayValue(t) ?? "" : typeof t == "string" ? t : "" : "";
		});
		Bi(() => {
			B([
				u,
				o.comboboxState,
				s
			], ([e, t], [n, r]) => {
				if (c.value) return;
				let i = Sk(o.inputRef);
				i && ((r === 0 && t === 1 || e !== n) && (i.value = e), requestAnimationFrame(() => {
					if (c.value || !i || s.value?.activeElement !== i) return;
					let { selectionStart: e, selectionEnd: t } = i;
					Math.abs((t ?? 0) - (e ?? 0)) === 0 && e === 0 && i.setSelectionRange(i.value.length, i.value.length);
				}));
			}, { immediate: !0 }), B([o.comboboxState], ([e], [t]) => {
				if (e === 0 && t === 1) {
					if (c.value) return;
					let e = Sk(o.inputRef);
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
			gk().nextFrame(() => {
				d.value = !1;
			});
		}
		let m = vk();
		function h(e) {
			switch (c.value = !0, m(() => {
				c.value = !1;
			}), e.key) {
				case sA.Enter:
					if (c.value = !1, o.comboboxState.value !== 0 || d.value) return;
					if (e.preventDefault(), e.stopPropagation(), o.activeOptionIndex.value === null) {
						o.closeCombobox();
						return;
					}
					o.selectActiveOption(), o.mode.value === 0 && o.closeCombobox();
					break;
				case sA.ArrowDown: return c.value = !1, e.preventDefault(), e.stopPropagation(), Ck(o.comboboxState.value, {
					0: () => o.goToOption(fA.Next),
					1: () => o.openCombobox()
				});
				case sA.ArrowUp: return c.value = !1, e.preventDefault(), e.stopPropagation(), Ck(o.comboboxState.value, {
					0: () => o.goToOption(fA.Previous),
					1: () => {
						o.openCombobox(), Jn(() => {
							o.value.value || o.goToOption(fA.Last);
						});
					}
				});
				case sA.Home:
					if (e.shiftKey) break;
					return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(fA.First);
				case sA.PageUp: return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(fA.First);
				case sA.End:
					if (e.shiftKey) break;
					return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(fA.Last);
				case sA.PageDown: return c.value = !1, e.preventDefault(), e.stopPropagation(), o.goToOption(fA.Last);
				case sA.Escape:
					if (c.value = !1, o.comboboxState.value !== 0) return;
					e.preventDefault(), o.optionsRef.value && !o.optionsPropsRef.value.static && e.stopPropagation(), o.nullable.value && o.mode.value === 0 && o.value.value === null && l(), o.closeCombobox();
					break;
				case sA.Tab:
					if (c.value = !1, o.comboboxState.value !== 0) return;
					o.mode.value === 0 && o.activationTrigger.value !== 1 && o.selectActiveOption(), o.closeCombobox();
			}
		}
		function g(e) {
			t("change", e), o.nullable.value && o.mode.value === 0 && e.target.value === "" && l(), o.openCombobox();
		}
		function _(e) {
			var t, n;
			let r = e.relatedTarget ?? uA.find((t) => t !== e.currentTarget);
			if (c.value = !1, !((t = Sk(o.optionsRef)) != null && t.contains(r)) && !((n = Sk(o.buttonRef)) != null && n.contains(r)) && o.comboboxState.value === 0) return e.preventDefault(), o.mode.value === 0 && (o.nullable.value && o.value.value === null ? l() : o.activationTrigger.value !== 1 && o.selectActiveOption()), o.closeCombobox();
		}
		function v(e) {
			var t, n;
			let r = e.relatedTarget ?? uA.find((t) => t !== e.currentTarget);
			(t = Sk(o.buttonRef)) != null && t.contains(r) || (n = Sk(o.optionsRef)) != null && n.contains(r) || o.disabled.value || o.immediate.value && o.comboboxState.value !== 0 && (o.openCombobox(), gk().nextFrame(() => {
				o.setActivationTrigger(1);
			}));
		}
		let y = Q(() => e.defaultValue ?? (o.defaultValue.value === void 0 ? null : e.displayValue?.call(e, o.defaultValue.value)) ?? o.defaultValue.value ?? "");
		return () => {
			let t = { open: o.comboboxState.value === 0 }, { displayValue: i, onChange: s, ...c } = e;
			return Jk({
				ourProps: {
					"aria-controls": o.optionsRef.value?.id,
					"aria-expanded": o.comboboxState.value === 0,
					"aria-activedescendant": o.activeOptionIndex.value === null ? void 0 : o.virtual.value ? o.options.value.find((e) => !o.virtual.value.disabled(e.dataRef.value) && o.compare(e.dataRef.value, o.virtual.value.options[o.activeOptionIndex.value]))?.id : o.options.value[o.activeOptionIndex.value]?.id,
					"aria-labelledby": Sk(o.labelRef)?.id ?? Sk(o.buttonRef)?.id,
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
				features: Kk.RenderStrategy | Kk.Static,
				name: "ComboboxInput"
			});
		};
	}
}), DA = /* @__PURE__ */ V({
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
		let i = SA("ComboboxOptions"), a = `headlessui-combobox-options-${xk()}`;
		r({
			el: i.optionsRef,
			$el: i.optionsRef
		}), yr(() => {
			i.optionsPropsRef.value.static = e.static;
		}), yr(() => {
			i.optionsPropsRef.value.hold = e.hold;
		});
		let o = aA(), s = Q(() => o === null ? i.comboboxState.value === 0 : (o.value & iA.Open) === iA.Open);
		Gk({
			container: Q(() => Sk(i.optionsRef)),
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
			return Jk({
				ourProps: {
					"aria-labelledby": Sk(i.labelRef)?.id ?? Sk(i.buttonRef)?.id,
					id: a,
					ref: i.optionsRef,
					role: "listbox",
					"aria-multiselectable": i.mode.value === 1 || void 0,
					onMousedown: c
				},
				theirProps: $k(e, ["hold"]),
				slot: r,
				attrs: t,
				slots: i.virtual.value && i.comboboxState.value === 0 ? {
					...n,
					default: () => [$(wA, {}, n.default)]
				} : n,
				features: Kk.RenderStrategy | Kk.Static,
				visible: s.value,
				name: "ComboboxOptions"
			});
		};
	}
}), OA = /* @__PURE__ */ V({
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
		let i = SA("ComboboxOption"), a = `headlessui-combobox-option-${xk()}`, o = /* @__PURE__ */ L(null), s = Q(() => e.disabled);
		r({
			el: o,
			$el: o
		});
		let c = Q(() => i.virtual.value ? i.activeOptionIndex.value === i.calculateIndex(e.value) : i.activeOptionIndex.value !== null && i.options.value[i.activeOptionIndex.value]?.id === a), l = Q(() => i.isSelected(e.value)), u = hr(CA, null), d = Q(() => ({
			disabled: e.disabled,
			value: e.value,
			domRef: o,
			order: Q(() => e.order)
		}));
		Bi(() => i.registerOption(a, d)), Wi(() => i.unregisterOption(a, c.value)), yr(() => {
			let e = Sk(o);
			e && u?.value.measureElement(e);
		}), yr(() => {
			i.comboboxState.value === 0 && c.value && (i.virtual.value || i.activationTrigger.value !== 0 && Jn(() => {
				var e;
				return ((e = Sk(o))?.scrollIntoView)?.call(e, { block: "nearest" });
			}));
		});
		function f(e) {
			e.preventDefault(), e.button === cA.Left && (s.value || (i.selectOption(a), zk() || requestAnimationFrame(() => Sk(i.inputRef)?.focus({ preventScroll: !0 })), i.mode.value === 0 && i.closeCombobox()));
		}
		function p() {
			var t;
			if (e.disabled || (t = i.virtual.value) != null && t.disabled(e.value)) return i.goToOption(fA.Nothing);
			let n = i.calculateIndex(e.value);
			i.goToOption(fA.Specific, n);
		}
		let m = Wk();
		function h(e) {
			m.update(e);
		}
		function g(t) {
			var n;
			if (!m.wasMoved(t) || e.disabled || (n = i.virtual.value) != null && n.disabled(e.value) || c.value) return;
			let r = i.calculateIndex(e.value);
			i.goToOption(fA.Specific, r, 0);
		}
		function _(t) {
			var n;
			m.wasMoved(t) && (e.disabled || (n = i.virtual.value) != null && n.disabled(e.value) || c.value && (i.optionsPropsRef.value.hold || i.goToOption(fA.Nothing)));
		}
		return () => {
			let { disabled: r } = e, i = {
				active: c.value,
				selected: l.value,
				disabled: r
			};
			return Jk({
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
				theirProps: $k(e, ["order", "value"]),
				slot: i,
				attrs: n,
				slots: t,
				name: "ComboboxOption"
			});
		};
	}
}), kA = { class: "w-full" }, AA = ["id"], jA = {
	key: 0,
	class: "flex text-base leading-5 items-center truncate"
}, MA = { class: "truncate" }, NA = {
	key: 1,
	class: "absolute text-ink-gray-4 text-left truncate w-full pr-7"
}, PA = {
	key: 2,
	class: "lucide-chevron-down absolute h-4 w-4 text-ink-gray-5 right-2",
	"aria-hidden": "true"
}, FA = { class: "relative mt-1 rounded-6 bg-surface-elevation-2 text-base shadow-2xl max-w-[350px]" }, IA = { class: "relative px-1.5 pt-1.5" }, LA = {
	key: 0,
	class: "truncate bg-surface-elevation-2 px-2.5 py-1.5 text-sm-medium text-ink-gray-5"
}, RA = { class: "flex-1 truncate text-ink-gray-7" }, zA = {
	key: 0,
	class: "my-1.5 rounded-5 px-2.5 py-1.5 text-base text-ink-gray-5"
}, BA = {
	key: 0,
	class: "border-t border-outline-elevation-2 p-1.5"
}, VA = {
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
		return t({ query: a }), (t, n) => (W(), K(R(TA), {
			modelValue: d.value,
			"onUpdate:modelValue": n[4] ||= (e) => d.value = e,
			nullable: ""
		}, {
			default: z(() => [J(R(FC), {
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
				})), () => [q("div", kA, [q("button", {
					id: e.buttonId,
					class: P(["relative flex h-7 w-full items-center justify-between gap-2 rounded-4 px-2 py-1 transition-colors pr-7", x.value]),
					onClick: n[0] ||= () => !e.disabled && p()
				}, [d.value ? (W(), G("div", jA, [H(t.$slots, "prefix"), q("span", MA, I(y(d.value)), 1)])) : (W(), G("div", NA, I(e.placeholder || ""), 1)), e.disabled ? X("", !0) : (W(), G("span", PA))], 10, AA)])])]),
				default: z(() => [q("div", null, [q("div", FA, [
					q("div", IA, [J(R(EA), {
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
					J(R(DA), {
						class: "my-1 max-h-[12rem] overflow-y-auto p-1.5 pt-0",
						static: ""
					}, {
						default: z(() => [(W(!0), G(U, null, ra(_.value, (e) => fr((W(), G("div", {
							key: e.key,
							class: "mt-1.5"
						}, [e.group && !e.hideLabel ? (W(), G("div", LA, I(e.group), 1)) : X("", !0), (W(!0), G(U, null, ra(e.items.slice(0, r.maxOptions), (e) => (W(), K(R(OA), {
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
							}), () => [q("div", RA, I(e.label), 1)])], 2)]),
							_: 2
						}, 1032, ["value"]))), 128))])), [[Oc, e.items.length > 0]])), 128)), _.value.length == 0 ? (W(), G("li", zA, I(t.__("No results found")), 1)) : X("", !0)]),
						_: 3
					}),
					R(l).footer ? (W(), G("div", BA, [H(t.$slots, "footer", F(Y({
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
};
//#endregion
//#region src/utils/index.js
function HA(e) {
	return (window.translated_doctypes || []).includes(e);
}
//#endregion
//#region src/components/Controls/Link.vue
var UA = { class: "-mx-[2px] space-y-1.5 px-[2px]" }, WA = ["for"], GA = { class: "sr-only" }, KA = {
	key: 0,
	class: "flex flex-col gap-1"
}, qA = { class: "flex-1 font-semibold truncate text-ink-gray-7" }, JA = { class: "flex-1 text-sm truncate text-ink-gray-5" }, YA = {
	key: 1,
	class: "flex-1 truncate text-ink-gray-7"
}, XA = { key: 0 }, ZA = {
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
				return HA(r.doctype) ? __(e) : e;
			},
			set: (e) => {
				e?.value && (c.value = e, i(s.value ? "change" : "update:modelValue", e.value));
			}
		}), u = /* @__PURE__ */ L(null), d = /* @__PURE__ */ L(""), f = Q(() => JSON.stringify([r.doctype, r.filters]));
		cd(() => [u.value?.query || "", f.value], ([e, t], [, n] = []) => {
			d.value = e, g(e, t !== n);
		}, {
			debounce: 300,
			immediate: !0
		});
		let p = Ou({
			url: "frappe.desk.search.search_link",
			cache: [
				r.doctype,
				d.value,
				r.hideMe,
				r.filters
			],
			method: "GET",
			params: _(d.value, r.filters),
			transform: (e) => {
				let t = e.map((e) => ({
					label: e.label || e.value,
					value: e.value,
					description: m(e.description)
				}));
				return h(t), !r.hideMe && r.doctype == "User" && t.unshift({
					label: "@me",
					value: "@me"
				}), t;
			}
		});
		function m(e) {
			return e ? e.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim() : "";
		}
		function h(e) {
			let t = c.value;
			!t || e.some((e) => e.value === t.value) || e.unshift(t);
		}
		function g(e, t = !1) {
			r.doctype && (!t && p.data?.length && e === p.params?.txt && r.doctype === p.params?.doctype || (p.update({ params: _(e, r.filters) }), p.reload()));
		}
		function _(e, t) {
			let n = {
				txt: e,
				doctype: r.doctype
			};
			return t && (n.filters = typeof t == "string" ? t : JSON.stringify(t)), n;
		}
		function v(e) {
			c.value = null, i(s.value ? "change" : "update:modelValue", ""), e();
		}
		let y = Q(() => [{
			sm: "text-base",
			md: "text-base"
		}[a.size || "sm"], "text-ink-gray-5"]);
		return t({ reload: g }), (t, n) => {
			let i = Zi("Button");
			return W(), G("div", UA, [R(a).label ? (W(), G("label", {
				key: 0,
				class: P(["block", y.value]),
				for: R(o)
			}, [fs(I(t.__(R(a).label)) + " ", 1), e.required ? (W(), G(U, { key: 0 }, [n[1] ||= q("span", {
				class: "select-none text-ink-red-5",
				"aria-hidden": "true"
			}, "*", -1), q("span", GA, I(t.__("(required)")), 1)], 64)) : X("", !0)], 10, WA)) : X("", !0), J(VA, {
				ref_key: "autocomplete",
				ref: u,
				"button-id": R(o),
				modelValue: l.value,
				"onUpdate:modelValue": n[0] ||= (e) => l.value = e,
				options: R(p).data,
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
				})), () => [r.description ? (W(), G("div", KA, [q("div", qA, I(r.label), 1), q("div", JA, I(r.description), 1)])) : (W(), G("div", YA, I(r.label), 1))])]),
				footer: z(({ value: e, close: n }) => [R(a).onCreate ? (W(), G("div", XA, [J(i, {
					variant: "ghost",
					class: "w-full !justify-start",
					label: t.__("Create New"),
					iconLeft: "lucide-plus",
					onClick: () => R(a).onCreate(e, n)
				}, null, 8, ["label", "onClick"])])) : X("", !0), q("div", null, [J(i, {
					variant: "ghost",
					class: "w-full !justify-start",
					label: t.__("Clear"),
					iconLeft: "lucide-x",
					onClick: () => v(n)
				}, null, 8, ["label", "onClick"])])]),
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
}, QA = /* @__PURE__ */ V({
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
}), $A = {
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
}, ej = {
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
}, tj = {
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
}, nj = {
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
}, rj = {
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
}, ij = {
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
}, aj = { class: "flex items-center gap-2" }, oj = { class: "flex-1 overflow-y-auto" }, sj = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, cj = {
	key: 1,
	class: "flex flex-col gap-4 px-6 py-5"
}, lj = { class: "flex flex-col gap-4" }, uj = {
	key: 0,
	class: "rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4"
}, dj = { class: "flex flex-col gap-1.5" }, fj = { class: "text-sm text-ink-gray-6" }, pj = { class: "shrink-0 text-base text-ink-gray-6" }, mj = { class: "grid grid-cols-1 gap-4 sm:grid-cols-2" }, hj = {
	key: 0,
	class: "flex flex-col gap-2"
}, gj = { class: "overflow-hidden rounded-lg border border-outline-gray-2" }, _j = { class: "grid grid-cols-[minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,2fr)] gap-3 bg-surface-gray-2 px-3 py-2 text-sm text-ink-gray-6" }, vj = { class: "max-h-64 overflow-y-auto" }, yj = { class: "truncate" }, bj = { class: "truncate" }, xj = { class: "truncate" }, Sj = {
	key: 0,
	class: "text-sm text-ink-gray-6"
}, Cj = {
	key: 1,
	class: "flex flex-col gap-3"
}, wj = {
	key: 0,
	class: "grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto]"
}, Tj = {
	key: 1,
	class: "divide-y divide-outline-gray-1 rounded-lg border border-outline-gray-2"
}, Ej = { class: "flex-1 truncate text-ink-gray-8" }, Dj = {
	key: 0,
	class: "text-ink-gray-5"
}, Oj = { class: "text-sm text-ink-gray-6" }, kj = {
	key: 0,
	class: "rounded-lg border border-dashed border-outline-gray-2 px-4 py-3 text-base text-ink-gray-5"
}, Aj = {
	key: 1,
	class: "rounded-lg border border-dashed border-outline-gray-2 px-4 py-3 text-base text-ink-gray-5"
}, jj = { class: "flex items-center gap-3 border-b border-outline-gray-2 px-4 py-3" }, Mj = { class: "flex size-9 items-center justify-center rounded-lg bg-surface-gray-3" }, Nj = { class: "flex-1 text-base font-medium text-ink-gray-9" }, Pj = { class: "flex flex-col gap-4 px-4 py-4" }, Fj = {
	key: 0,
	class: "flex flex-col gap-3 rounded-lg border border-dashed border-outline-gray-3 px-4 py-3"
}, Ij = { class: "flex flex-wrap gap-2" }, Lj = {
	key: 1,
	class: "flex flex-col gap-4 rounded-lg bg-surface-gray-1 px-4 py-3"
}, Rj = {
	key: 0,
	class: "flex flex-col gap-2"
}, zj = { class: "text-sm text-ink-gray-6" }, Bj = { class: "flex flex-wrap gap-2" }, Vj = {
	key: 0,
	class: "flex gap-2"
}, Hj = {
	key: 2,
	class: "rounded-lg bg-surface-gray-1 px-4 py-3"
}, Uj = {
	key: 0,
	class: "grid grid-cols-1 gap-3 sm:grid-cols-2"
}, Wj = ["disabled", "onClick"], Gj = {
	key: 0,
	class: "size-2 rounded-full bg-surface-gray-7"
}, Kj = { class: "block text-base font-medium text-ink-gray-9" }, qj = { class: "block text-sm text-ink-gray-6" }, Jj = {
	key: 2,
	class: "text-sm text-ink-gray-6"
}, Yj = {
	key: 1,
	class: "text-sm text-ink-gray-6"
}, Xj = { class: "-mx-1 flex max-h-[65vh] flex-col gap-5 overflow-y-auto px-1" }, Zj = {
	key: 0,
	class: "border-b border-outline-gray-2 pb-1.5"
}, Qj = { class: "text-base font-semibold text-ink-gray-9" }, $j = {
	key: 0,
	class: "text-sm text-ink-gray-5"
}, eM = {
	key: 0,
	class: "text-sm text-ink-red-4"
}, tM = "Broadcast", nM = "msuite_campaigns.broadcast.api.v1.broadcast.launch_broadcast", rM = "Same for all channels", iM = "Per channel", aM = "msuite_campaigns.broadcast.api.v1.broadcast.get_broadcast_recipients", oM = "msuite_campaigns.broadcast.api.v1.broadcast.get_available_channels", sM = 100, cM = {
	__name: "BroadcastForm",
	props: { docname: {
		type: String,
		required: !0
	} },
	setup(e) {
		let t = e, n = ["Recipient List", "Individual"], r = ["Draft", "Scheduled"], i = [
			"",
			"Awareness",
			"Traffic",
			"Engagement",
			"Re-engagement",
			"Leads",
			"Sales",
			"App Promotion",
			"Custom"
		], a = [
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
		], o = (e) => !!e.recurrence_pattern, s = [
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
						options: a
					},
					{
						fieldname: "objective",
						label: "Objective",
						type: "select",
						options: i,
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
						showIf: o,
						description: "e.g. 2 with Weekly is every other week."
					},
					{
						fieldname: "recurrence_end_at",
						label: "Repeat until",
						type: "datetime",
						showIf: o
					}
				]
			}
		], c = [{
			later: !1,
			label: "Send now",
			hint: "Starts as soon as you launch"
		}, {
			later: !0,
			label: "Schedule for later",
			hint: "Pick a date and time"
		}], l = [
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
		], u = [{
			fieldname: "delivery_engine",
			label: "Delivery engine",
			type: "select",
			options: ["Standard", "AWS"]
		}, {
			fieldname: "use_batched_enqueue",
			label: "Send in batches",
			type: "check"
		}], d = [
			{
				channel: "WhatsApp",
				hint: "Approved WhatsApp template message",
				icon: tj,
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
				stats: [...l, {
					fieldname: "read_count",
					label: "Read"
				}]
			},
			{
				channel: "Email",
				hint: "Email from one of your mail accounts",
				icon: ej,
				fields: [
					{
						fieldname: "email_account",
						label: "Send from",
						type: "link",
						doctype: "Email Account",
						required: !0
					},
					{
						fieldname: "email_template",
						label: "Template",
						type: "link",
						doctype: "Email Template",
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
					...l,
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
				icon: nj,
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
					...l,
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
						case "link": return $(ZA, {
							...n,
							doctype: t.doctype,
							modelValue: i || "",
							placeholder: __("Select {0}", [__(t.doctype)]),
							"onUpdate:modelValue": r
						});
						case "select": return $(mw, {
							...n,
							type: "select",
							options: t.options,
							modelValue: i || "",
							"onUpdate:modelValue": r
						});
						case "check": return $("div", { class: "flex h-full items-end pb-1.5" }, [$(Ob, {
							label: n.label,
							disabled: e.disabled,
							modelValue: !!i,
							"onUpdate:modelValue": (e) => r(+!!e)
						})]);
						case "datetime": return $("div", { class: "flex flex-col gap-1.5" }, [
							$("label", { class: "text-xs text-ink-gray-5" }, [n.label, t.required && $("span", { class: "text-ink-red-3" }, " *")]),
							$(pw, {
								modelValue: i || "",
								disabled: e.disabled,
								placeholder: __("Pick date and time"),
								"onUpdate:modelValue": r
							}),
							n.description && $("p", { class: "text-xs text-ink-gray-5" }, n.description)
						]);
						case "textarea": return $(mw, {
							...n,
							type: "textarea",
							rows: t.rows || 3,
							modelValue: i || "",
							"onUpdate:modelValue": r
						});
						case "number": return $(mw, {
							...n,
							type: "number",
							modelValue: i ?? "",
							"onUpdate:modelValue": (e) => r(e === "" || e === null ? null : Number(e))
						});
						default: return $(mw, {
							...n,
							modelValue: i || "",
							"onUpdate:modelValue": r
						});
					}
				}
				return () => $("div", { class: "grid grid-cols-1 gap-4 sm:grid-cols-2" }, e.fields.filter((t) => !t.showIf || t.showIf(e.row)).map((e) => e.wide ? $("div", { class: "sm:col-span-2" }, [t(e)]) : t(e)));
			}
		}), m = Gv(), { $dialog: h } = SO(), g = Q(() => t.docname === "new"), _ = /* @__PURE__ */ L(!0), v = /* @__PURE__ */ L(""), y = /* @__PURE__ */ L(!1), b = /* @__PURE__ */ L(null), x = /* @__PURE__ */ L([]), S = /* @__PURE__ */ L(""), C = null, w = /* @__PURE__ */ L(null), T = /* @__PURE__ */ Gt({
			title: "",
			campaign: "",
			description: "",
			status: "Draft",
			recipient_source: "Recipient List",
			recipient_list: "",
			reference_doctype: "",
			schedule_mode: rM,
			scheduled_time: "",
			launched_at: "",
			total_recipients: 0,
			launch_error: "",
			template_variable_map: [],
			products: [],
			legacy_doctype: "",
			legacy_name: ""
		}), E = /* @__PURE__ */ Gt(Object.fromEntries(d.map((e) => [e.channel, {
			enabled: !1,
			channel: e.channel,
			status: "Draft",
			delivery_engine: "Standard"
		}]))), D = /* @__PURE__ */ L(null), O = Q(() => d.filter((e) => E[e.channel].enabled || D.value?.includes(e.channel.toLowerCase()))), k = Q(() => O.value.length === 1);
		B(() => [k.value, _.value], () => {
			if (!k.value || _.value) return;
			let e = E[O.value[0].channel];
			!e.enabled && _e.value && (e.enabled = !0);
		});
		let A = /* @__PURE__ */ L([]), j = /* @__PURE__ */ Gt({
			name: "",
			address: ""
		}), ee = Q(() => {
			let e = Ce().map((e) => e.channel);
			return e.length === 1 && e[0] === "Email" ? __("Email address") : e.length && !e.includes("Email") ? __("Phone number") : __("Email or phone number");
		});
		function te() {
			let e = j.address.trim();
			if (e) {
				if (A.value.some((t) => t.address.toLowerCase() === e.toLowerCase())) {
					rO.error(__("{0} is already added.", [e]));
					return;
				}
				A.value.push({
					recipient_name: j.name.trim(),
					address: e
				}), j.name = "", j.address = "";
			}
		}
		let ne = /* @__PURE__ */ L([]), re = /* @__PURE__ */ L(0), M = /* @__PURE__ */ L(!1);
		async function ie() {
			let e = !g.value && Ce().some((e) => E[e.channel].status !== "Draft");
			M.value = e, ne.value = [], re.value = 0;
			try {
				if (e) {
					let e = await DE(aM, {
						name: t.docname,
						length: sM
					});
					ne.value = (e?.rows || []).map((e) => ({
						name: e.recipient_name,
						address: e.address,
						channel: e.channel,
						status: e.status,
						failure_reason: e.failure_reason,
						opened_at: e.opened_at || e.read_at
					})), re.value = e?.total || ne.value.length;
					return;
				}
				if (T.recipient_source !== "Recipient List" || !T.recipient_list) return;
				let n = T.recipient_list, r = await DE("frappe.client.get_list", {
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
					limit_page_length: sM
				});
				if (n !== T.recipient_list) return;
				ne.value = (r || []).map((e) => ({
					name: e.full_name,
					phone: e.phone_e164 || e.raw_phone,
					email: e.email_normalized || e.raw_email
				})), re.value = b.value ?? ne.value.length;
			} catch {
				ne.value = [];
			}
		}
		let ae = Q(() => O.value.filter((e) => !E[e.channel].enabled)), oe = Q(() => ae.value.map((e) => ({
			label: __(e.channel),
			onClick: () => E[e.channel].enabled = !0
		}))), se = /* @__PURE__ */ Gt({});
		function ce(e, t) {
			return !!se[`${e}:${t}`];
		}
		function le(e, t) {
			se[`${e}:${t}`] = !ce(e, t);
		}
		function ue(e) {
			T.schedule_mode = e ? iM : rM;
		}
		let N = /* @__PURE__ */ Gt({
			open: !1,
			saving: !1,
			error: "",
			values: {}
		});
		async function de() {
			let e = N.values;
			if (!e.campaign_name?.trim()) {
				N.error = __("Give the campaign a name.");
				return;
			}
			N.saving = !0, N.error = "";
			try {
				let t = await DE("frappe.client.insert", { doc: {
					doctype: "Marketing Campaign",
					...Object.fromEntries(Object.entries(e).map(([e, t]) => [e, t === "" ? null : t])),
					campaign_name: e.campaign_name.trim()
				} });
				T.campaign = t.name, N.open = !1, rO.success(__("Campaign {0} created", [t.campaign_name]));
			} catch (e) {
				N.error = e.messages?.[0] || __("Could not create the campaign");
			} finally {
				N.saving = !1;
			}
		}
		let fe = Q(() => {
			if (T.recipient_source === "Individual") {
				let e = A.value.length;
				return e ? e === 1 ? __("1 person") : __("{0} people", [e]) : __("No one yet");
			}
			return T.recipient_list ? b.value === null ? T.recipient_list : b.value === 1 ? __("1 contact") : __("{0} contacts", [b.value]) : __("No one yet");
		}), pe = /* @__PURE__ */ L(!1), me = !1;
		B([
			T,
			E,
			A,
			y
		], () => {
			me && (pe.value = !0);
		}, { deep: !0 });
		function F() {
			me = !1, pe.value = !1, Jn(() => me = !0);
		}
		async function he() {
			try {
				let e = await DE(oM);
				D.value = e?.channels || [];
			} catch {
				D.value = [];
			}
		}
		he();
		let ge = Q(() => !g.value && !_.value && w.value && !_e.value), _e = Q(() => g.value || r.includes(T.status)), ve = Q(() => T.schedule_mode === iM ? [{
			fieldname: "scheduled_time",
			label: "Send at (empty: right away)",
			type: "datetime"
		}] : []), ye = Q(() => T.schedule_mode === iM ? Ce().some((e) => E[e.channel].scheduled_time) : y.value), be = Q(() => __("Launch Broadcast")), xe = Q(() => [{
			label: __("Broadcasts"),
			route: { name: "Broadcasts" }
		}, { label: g.value ? __("New Broadcast") : T.title || t.docname }]);
		function Se(e) {
			return f[e] || "gray";
		}
		function Ce() {
			return d.filter((e) => E[e.channel].enabled);
		}
		function we(e) {
			let t = E[e].status;
			return _e.value && (!t || r.includes(t));
		}
		function Te(e) {
			return !!E[e].name && !we(e);
		}
		function Ee(e) {
			y.value = e, e || (T.scheduled_time = "");
		}
		function De(e) {
			T.reference_doctype = e || "", T.template_variable_map = [];
		}
		function Oe() {
			let e = S.value.trim();
			e && (T.products.some((t) => t.item_code === e) || T.products.push({ item_code: e }), S.value = "");
		}
		function ke(e) {
			return {
				enabled: !1,
				channel: e,
				status: "Draft",
				delivery_engine: "Standard"
			};
		}
		function Ae(e) {
			C = e, w.value = e;
			for (let t of Object.keys(T)) e[t] !== void 0 && e[t] !== null && (T[t] = e[t]);
			T.template_variable_map = (e.template_variable_map || []).map(({ variable: e, field: t }) => ({
				variable: e,
				field: t
			})), T.products = (e.products || []).map(({ item_code: e }) => ({ item_code: e }));
			for (let t of d) {
				let n = (e.channels || []).find((e) => e.channel === t.channel);
				E[t.channel] = n ? {
					...n,
					enabled: !0
				} : ke(t.channel);
			}
			y.value = !!T.scheduled_time, F();
		}
		async function je({ silent: e = !1 } = {}) {
			if (g.value) {
				_.value = !1;
				return;
			}
			e || (_.value = !0);
			try {
				Ae(await DE("frappe.client.get", {
					doctype: tM,
					name: t.docname
				}));
			} catch (e) {
				rO.error(e.messages?.[0] || __("Could not load the broadcast"));
			} finally {
				_.value = !1;
			}
		}
		je().then(() => g.value && F()), B(() => [T.recipient_source, T.recipient_list], async ([e, t]) => {
			if (b.value = null, e !== "Recipient List" || !t) return;
			let n = await DE("frappe.client.get_value", {
				doctype: "Recipient List",
				filters: { name: t },
				fieldname: "total_contacts"
			});
			b.value = n?.total_contacts ?? null, !M.value && t === T.recipient_list && (re.value = b.value ?? re.value);
		}, { immediate: !0 }), B(() => [
			_.value,
			T.recipient_source,
			T.recipient_list,
			T.status
		], () => {
			_.value || ie();
		}, { immediate: !0 }), B(() => T.reference_doctype, async (e) => {
			if (x.value = [], !e) return;
			let t = await DE("crm.api.doc.get_fields", { doctype: e });
			x.value = [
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
		function Me() {
			if (!T.title?.trim()) return __("Give the broadcast a title.");
			if (T.recipient_source === "Recipient List" && !T.recipient_list) return __("Pick a recipient list.");
			let e = Ce();
			if (!e.length) return __("Turn on at least one channel.");
			for (let t of e) for (let e of t.fields.filter((e) => e.required)) if (!E[t.channel][e.fieldname]) return __("{0}: fill in {1}.", [__(t.channel), __(e.label)]);
			return T.schedule_mode === rM && y.value && !T.scheduled_time ? __("Pick when to send it, or choose Send now.") : "";
		}
		function Ne() {
			let e = T.schedule_mode === rM, t = Ce().map((t, n) => {
				let { enabled: r, ...i } = E[t.channel];
				return {
					...i,
					doctype: "Broadcast Channel",
					idx: n + 1,
					scheduled_time: e ? null : i.scheduled_time || null
				};
			});
			return {
				...C || {},
				doctype: tM,
				title: T.title,
				campaign: T.campaign || null,
				description: T.description,
				recipient_source: T.recipient_source,
				recipient_list: T.recipient_source === "Recipient List" ? T.recipient_list : null,
				reference_doctype: T.reference_doctype || null,
				schedule_mode: T.schedule_mode,
				scheduled_time: e ? y.value ? T.scheduled_time : null : T.scheduled_time,
				template_variable_map: T.template_variable_map.filter((e) => e.variable && e.field).map((e) => ({
					...e,
					doctype: "Broadcast Template Variable"
				})),
				products: T.products.map((e) => ({
					...e,
					doctype: "Broadcast Product"
				})),
				channels: t,
				...g.value && { status: "Draft" }
			};
		}
		async function Pe() {
			let e = Me();
			if (e) return rO.error(e), "";
			let t = await DE(g.value ? "frappe.client.insert" : "frappe.client.save", { doc: Ne() });
			return Ae(t), t.name;
		}
		function Fe(e) {
			g.value && m.replace({
				name: "Broadcast",
				params: { docname: e }
			});
		}
		async function Ie() {
			v.value = "save";
			try {
				let e = await Pe();
				if (!e) return;
				rO.success(__("Draft saved")), Fe(e);
			} catch (e) {
				rO.error(e.messages?.[0] || __("Could not save the broadcast"));
			} finally {
				v.value = "";
			}
		}
		async function Le() {
			v.value = "launch";
			try {
				let e = await Pe();
				if (!e) return;
				try {
					await DE(nM, {
						name: e,
						individual_rows: T.recipient_source === "Individual" ? JSON.stringify(A.value) : "[]"
					});
				} catch (t) {
					rO.error(t.messages?.[0] || __("Saved, but could not launch the broadcast")), Fe(e);
					return;
				}
				let t = await DE("frappe.client.get", {
					doctype: tM,
					name: e
				});
				Ae(t), t.launch_error ? rO.error(t.launch_error) : (t.channels || []).some((e) => e.status === "Draft") ? rO.warning(__("No reachable recipients were found for one or more channels, so they stay in Draft.")) : rO.success(__("Broadcast launched to {0} recipients", [t.total_recipients || 0])), Fe(e);
			} catch (e) {
				rO.error(e.messages?.[0] || __("Could not save the broadcast"));
			} finally {
				v.value = "";
			}
		}
		function Re() {
			let e = Me() || (T.recipient_source === "Individual" && !A.value.length ? __("Add at least one person to send to.") : "");
			if (e) {
				rO.error(e);
				return;
			}
			let t = T.recipient_source === "Recipient List" ? b.value ? b.value === 1 ? __("It goes to the 1 contact in {0}.", [T.recipient_list]) : __("It goes to the {0} contacts in {1}.", [b.value, T.recipient_list]) : __("It goes to everyone in {0}.", [T.recipient_list]) : A.value.length === 1 ? __("It goes to the 1 person you added.") : __("It goes to the {0} people you added.", [A.value.length]);
			h({
				title: __("Launch this broadcast?"),
				message: ye.value ? `${t} ${__("It goes out at the scheduled time.")}` : `${t} ${__("It goes out right away.")}`,
				size: "sm",
				actions: [{
					label: __("Cancel"),
					onClick: ({ close: e }) => e()
				}, {
					label: __("Launch"),
					variant: "solid",
					onClick: ({ close: e }) => {
						e(), Le();
					}
				}]
			});
		}
		return (e, t) => {
			let r = Zi("Button");
			return ge.value ? (W(), K(pk, {
				key: 0,
				broadcast: w.value,
				onReload: t[0] ||= (e) => je({ silent: !0 })
			}, null, 8, ["broadcast"])) : (W(), G(U, { key: 1 }, [
				J(uu, null, {
					"left-header": z(() => [q("div", aj, [J(R(zD), { items: xe.value }, null, 8, ["items"]), g.value || pe.value ? (W(), K(R(rD), {
						key: 0,
						variant: "subtle",
						label: e.__("Not saved")
					}, null, 8, ["label"])) : (W(), K(R(rD), {
						key: 1,
						variant: "subtle",
						theme: Se(T.status),
						label: e.__(T.status)
					}, null, 8, ["theme", "label"]))])]),
					"right-header": z(() => [_e.value ? (W(), G(U, { key: 0 }, [J(r, {
						label: e.__("Save Draft"),
						loading: v.value === "save",
						disabled: !!v.value,
						onClick: t[1] ||= (e) => Ie()
					}, null, 8, [
						"label",
						"loading",
						"disabled"
					]), J(r, {
						variant: "solid",
						label: be.value,
						loading: v.value === "launch",
						disabled: !!v.value,
						onClick: Re
					}, null, 8, [
						"label",
						"loading",
						"disabled"
					])], 64)) : X("", !0)]),
					_: 1
				}),
				q("div", oj, [_.value ? (W(), G("div", sj, [J(R(Zv), { class: "size-5" })])) : (W(), G("div", cj, [q("div", lj, [
					T.launch_error ? (W(), G("div", uj, I(T.launch_error), 1)) : X("", !0),
					q("div", dj, [q("label", fj, [fs(I(e.__("Broadcast title")) + " ", 1), t[11] ||= q("span", { class: "text-ink-red-3" }, "*", -1)]), J(R(Ny), {
						modelValue: T.title,
						"onUpdate:modelValue": t[2] ||= (e) => T.title = e,
						size: "xl",
						class: "text-xl",
						placeholder: e.__("e.g. Diwali offer"),
						disabled: !_e.value
					}, null, 8, [
						"modelValue",
						"placeholder",
						"disabled"
					])]),
					J(R(QA), {
						step: 1,
						title: e.__("Recipients")
					}, {
						aside: z(() => [q("span", pj, I(fe.value), 1)]),
						default: z(() => [
							q("div", mj, [J(R(mw), {
								modelValue: T.recipient_source,
								"onUpdate:modelValue": t[3] ||= (e) => T.recipient_source = e,
								type: "select",
								label: e.__("Recipients from"),
								options: n,
								disabled: !_e.value
							}, null, 8, [
								"modelValue",
								"label",
								"disabled"
							]), T.recipient_source === "Recipient List" ? (W(), K(ZA, {
								key: 0,
								modelValue: T.recipient_list,
								"onUpdate:modelValue": t[4] ||= (e) => T.recipient_list = e,
								doctype: "Recipient List",
								label: e.__("Recipient List"),
								placeholder: e.__("Select a list"),
								disabled: !_e.value,
								required: ""
							}, null, 8, [
								"modelValue",
								"label",
								"placeholder",
								"disabled"
							])) : X("", !0)]),
							T.recipient_source === "Recipient List" && ne.value.length ? (W(), G("div", hj, [q("div", gj, [q("div", _j, [
								q("span", null, I(e.__("Name")), 1),
								q("span", null, I(e.__("Phone")), 1),
								q("span", null, I(e.__("Email")), 1)
							]), q("div", vj, [(W(!0), G(U, null, ra(ne.value, (e, t) => (W(), G("div", {
								key: t,
								class: "grid grid-cols-[minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,2fr)] items-center gap-3 border-t border-outline-gray-1 px-3 py-2 text-base text-ink-gray-8"
							}, [
								q("span", yj, I(e.name || "—"), 1),
								q("span", bj, I(e.phone || "—"), 1),
								q("span", xj, I(e.email || "—"), 1)
							]))), 128))])]), re.value > ne.value.length ? (W(), G("p", Sj, I(e.__("Showing the first {0} of {1}.", [ne.value.length, re.value])), 1)) : X("", !0)])) : X("", !0),
							T.recipient_source === "Individual" ? (W(), G("div", Cj, [
								_e.value ? (W(), G("div", wj, [
									J(R(mw), {
										modelValue: j.name,
										"onUpdate:modelValue": t[5] ||= (e) => j.name = e,
										placeholder: e.__("Name (optional)"),
										onKeydown: Gl(Ul(te, ["prevent"]), ["enter"])
									}, null, 8, [
										"modelValue",
										"placeholder",
										"onKeydown"
									]),
									J(R(mw), {
										modelValue: j.address,
										"onUpdate:modelValue": t[6] ||= (e) => j.address = e,
										placeholder: ee.value,
										onKeydown: Gl(Ul(te, ["prevent"]), ["enter"])
									}, null, 8, [
										"modelValue",
										"placeholder",
										"onKeydown"
									]),
									J(r, {
										label: e.__("Add"),
										onClick: te
									}, null, 8, ["label"])
								])) : X("", !0),
								A.value.length ? (W(), G("div", Tj, [(W(!0), G(U, null, ra(A.value, (e, t) => (W(), G("div", {
									key: e.address,
									class: "flex items-center gap-3 px-3 py-2 text-base"
								}, [q("span", Ej, [fs(I(e.recipient_name || e.address) + " ", 1), e.recipient_name ? (W(), G("span", Dj, " · " + I(e.address), 1)) : X("", !0)]), _e.value ? (W(), K(r, {
									key: 0,
									variant: "ghost",
									icon: "x",
									onClick: (e) => A.value.splice(t, 1)
								}, null, 8, ["onClick"])) : X("", !0)]))), 128))])) : X("", !0),
								q("p", Oj, I(e.__("They are sent with the launch and are not saved with the draft.")), 1)
							])) : X("", !0)
						]),
						_: 1
					}, 8, ["title"]),
					J(R(QA), {
						step: 2,
						title: e.__("Channels")
					}, {
						aside: z(() => [_e.value && ae.value.length ? (W(), K(R(AD), {
							key: 0,
							options: oe.value
						}, {
							default: z(() => [J(r, { label: e.__("Add channel") }, {
								prefix: z(() => [J(R(du), { class: "size-4" })]),
								_: 1
							}, 8, ["label"])]),
							_: 1
						}, 8, ["options"])) : X("", !0)]),
						default: z(() => [D.value && !O.value.length ? (W(), G("p", kj, I(e.__("No broadcast channel is included in your plan.")), 1)) : Ce().length ? X("", !0) : (W(), G("p", Aj, I(e.__("Add a channel to choose what people get.")), 1)), (W(!0), G(U, null, ra(Ce(), (n, i) => (W(), G("div", {
							key: n.channel,
							class: "rounded-lg border border-outline-gray-2"
						}, [q("div", jj, [
							q("span", Mj, [(W(), K($i(n.icon), { class: "size-4 text-ink-gray-8" }))]),
							q("span", Nj, I(e.__(n.channel)), 1),
							!k.value && !Te(n.channel) && _e.value ? (W(), K(r, {
								key: 0,
								variant: "ghost",
								"aria-label": e.__("Remove {0}", [e.__(n.channel)]),
								onClick: (e) => E[n.channel].enabled = !1
							}, {
								default: z(() => [J(R(rj), { class: "size-4" })]),
								_: 1
							}, 8, ["aria-label", "onClick"])) : X("", !0)
						]), q("div", Pj, [
							J(R(p), {
								fields: n.fields,
								row: E[n.channel],
								disabled: !we(n.channel)
							}, null, 8, [
								"fields",
								"row",
								"disabled"
							]),
							J(R(p), {
								fields: ve.value,
								row: E[n.channel],
								disabled: !we(n.channel)
							}, null, 8, [
								"fields",
								"row",
								"disabled"
							]),
							i === 0 ? (W(), G("div", Fj, [J(ZA, {
								modelValue: T.reference_doctype,
								doctype: "DocType",
								label: e.__("Fill template variables from · optional"),
								placeholder: e.__("e.g. CRM Lead"),
								disabled: !_e.value,
								"onUpdate:modelValue": De
							}, null, 8, [
								"modelValue",
								"label",
								"placeholder",
								"disabled"
							]), T.reference_doctype ? (W(), G(U, { key: 0 }, [(W(!0), G(U, null, ra(T.template_variable_map, (t, n) => (W(), G("div", {
								key: n,
								class: "flex items-end gap-2"
							}, [
								J(R(mw), {
									modelValue: t.variable,
									"onUpdate:modelValue": (e) => t.variable = e,
									class: "flex-1",
									label: n === 0 ? e.__("Variable") : "",
									placeholder: e.__("e.g. 1"),
									disabled: !_e.value
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label",
									"placeholder",
									"disabled"
								]),
								J(R(mw), {
									modelValue: t.field,
									"onUpdate:modelValue": (e) => t.field = e,
									class: "flex-1",
									type: "select",
									label: n === 0 ? e.__("Fill with") : "",
									options: x.value,
									disabled: !_e.value
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label",
									"options",
									"disabled"
								]),
								_e.value ? (W(), K(r, {
									key: 0,
									variant: "ghost",
									"aria-label": e.__("Remove"),
									onClick: (e) => T.template_variable_map.splice(n, 1)
								}, {
									default: z(() => [J(R(ij), { class: "size-4" })]),
									_: 1
								}, 8, ["aria-label", "onClick"])) : X("", !0)
							]))), 128)), _e.value ? (W(), K(r, {
								key: 0,
								class: "self-start",
								label: e.__("Add variable"),
								onClick: t[7] ||= (e) => T.template_variable_map.push({
									variable: "",
									field: ""
								})
							}, {
								prefix: z(() => [J(R(du), { class: "size-4" })]),
								_: 1
							}, 8, ["label"])) : X("", !0)], 64)) : X("", !0)])) : X("", !0),
							q("div", Ij, [n.more ? (W(), K(r, {
								key: 0,
								label: e.__("More options"),
								onClick: (e) => le(n.channel, "more")
							}, {
								prefix: z(() => [J(R($A), { class: P(["size-4 transition-transform", ce(n.channel, "more") && "rotate-90"]) }, null, 8, ["class"])]),
								_: 2
							}, 1032, ["label", "onClick"])) : X("", !0), J(r, {
								label: e.__("Delivery settings"),
								onClick: (e) => le(n.channel, "delivery")
							}, {
								prefix: z(() => [J(R($A), { class: P(["size-4 transition-transform", ce(n.channel, "delivery") && "rotate-90"]) }, null, 8, ["class"])]),
								_: 2
							}, 1032, ["label", "onClick"])]),
							n.more && ce(n.channel, "more") ? (W(), G("div", Lj, [J(R(p), {
								fields: n.more,
								row: E[n.channel],
								disabled: !we(n.channel)
							}, null, 8, [
								"fields",
								"row",
								"disabled"
							]), n.channel === "WhatsApp" ? (W(), G("div", Rj, [
								q("span", zj, I(e.__("Products · optional")), 1),
								q("div", Bj, [(W(!0), G(U, null, ra(T.products, (t, n) => (W(), G("span", {
									key: n,
									class: "flex items-center gap-1 rounded-full bg-surface-gray-3 py-1 pl-3 pr-1 text-sm text-ink-gray-8"
								}, [fs(I(t.item_code) + " ", 1), _e.value ? (W(), K(r, {
									key: 0,
									variant: "ghost",
									size: "sm",
									"aria-label": e.__("Remove"),
									onClick: (e) => T.products.splice(n, 1)
								}, {
									default: z(() => [J(R(ij), { class: "size-3" })]),
									_: 1
								}, 8, ["aria-label", "onClick"])) : X("", !0)]))), 128))]),
								_e.value ? (W(), G("div", Vj, [J(R(mw), {
									modelValue: S.value,
									"onUpdate:modelValue": t[8] ||= (e) => S.value = e,
									class: "flex-1",
									placeholder: e.__("Product Retailer ID"),
									onKeydown: Gl(Ul(Oe, ["prevent"]), ["enter"])
								}, null, 8, [
									"modelValue",
									"placeholder",
									"onKeydown"
								]), J(r, {
									label: e.__("Add"),
									onClick: Oe
								}, null, 8, ["label"])])) : X("", !0)
							])) : X("", !0)])) : X("", !0),
							ce(n.channel, "delivery") ? (W(), G("div", Hj, [J(R(p), {
								fields: u,
								row: E[n.channel],
								disabled: !we(n.channel)
							}, null, 8, ["row", "disabled"])])) : X("", !0)
						])]))), 128))]),
						_: 1
					}, 8, ["title"]),
					J(R(QA), {
						step: 3,
						title: e.__("Schedule")
					}, {
						default: z(() => [
							T.schedule_mode === rM ? (W(), G("div", Uj, [(W(), G(U, null, ra(c, (t) => q("button", {
								key: t.later,
								type: "button",
								class: P(["flex items-start gap-3 rounded-lg border px-4 py-3 text-left", y.value === t.later ? "border-outline-gray-5 bg-surface-gray-1" : "border-outline-gray-2 hover:bg-surface-gray-1"]),
								disabled: !_e.value,
								onClick: (e) => Ee(t.later)
							}, [q("span", { class: P(["mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border", y.value === t.later ? "border-outline-gray-5" : "border-outline-gray-4"]) }, [y.value === t.later ? (W(), G("span", Gj)) : X("", !0)], 2), q("span", null, [q("span", Kj, I(e.__(t.label)), 1), q("span", qj, I(e.__(t.hint)), 1)])], 10, Wj)), 64))])) : X("", !0),
							T.schedule_mode === rM && y.value ? (W(), K(R(pw), {
								key: 1,
								modelValue: T.scheduled_time,
								"onUpdate:modelValue": t[9] ||= (e) => T.scheduled_time = e,
								placeholder: e.__("Pick date and time"),
								disabled: !_e.value
							}, null, 8, [
								"modelValue",
								"placeholder",
								"disabled"
							])) : X("", !0),
							T.schedule_mode === iM ? (W(), G("p", Jj, I(e.__("Each channel above has its own send time. Leave one empty to send it right away.")), 1)) : X("", !0),
							J(R(Ob), {
								modelValue: T.schedule_mode === iM,
								label: e.__("Set a different time for each channel"),
								disabled: !_e.value,
								"onUpdate:modelValue": ue
							}, null, 8, [
								"modelValue",
								"label",
								"disabled"
							])
						]),
						_: 1
					}, 8, ["title"]),
					T.legacy_doctype || T.legacy_name ? (W(), G("div", Yj, I(e.__("Migrated from {0} {1}", [T.legacy_doctype, T.legacy_name])), 1)) : X("", !0)
				])]))]),
				J(R(ZD), {
					open: N.open,
					"onUpdate:open": t[10] ||= (e) => N.open = e,
					title: e.__("New campaign"),
					size: "2xl"
				}, {
					default: z(() => [q("div", Xj, [(W(), G(U, null, ra(s, (t) => q("div", {
						key: t.title,
						class: "flex flex-col gap-3"
					}, [t.title ? (W(), G("div", Zj, [q("div", Qj, I(e.__(t.title)), 1), t.hint ? (W(), G("div", $j, I(e.__(t.hint)), 1)) : X("", !0)])) : X("", !0), J(R(p), {
						fields: t.fields,
						row: N.values
					}, null, 8, ["fields", "row"])])), 64)), N.error ? (W(), G("p", eM, I(N.error), 1)) : X("", !0)])]),
					actions: z(() => [J(r, {
						class: "w-full",
						variant: "solid",
						label: e.__("Create"),
						loading: N.saving,
						onClick: de
					}, null, 8, ["label", "loading"])]),
					_: 1
				}, 8, ["open", "title"])
			], 64));
		};
	}
}, lM = {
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
}, uM = {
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
}, dM = {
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
}, fM = {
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
}, pM = {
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
}, mM = { class: "flex items-center gap-2" }, hM = { class: "flex-1 overflow-y-auto" }, gM = {
	key: 0,
	class: "flex justify-center py-16 text-ink-gray-5"
}, _M = {
	key: 1,
	class: "flex flex-col gap-4 px-6 py-5"
}, vM = { class: "flex flex-col gap-4" }, yM = { class: "flex flex-col gap-1.5" }, bM = { class: "text-sm text-ink-gray-6" }, xM = { class: "flex gap-1 rounded-lg bg-surface-gray-2 p-1" }, SM = ["onClick"], CM = { class: "grid grid-cols-1 gap-4 md:grid-cols-2" }, wM = {
	key: 0,
	class: "flex flex-col gap-2"
}, TM = { class: "text-base font-medium text-ink-gray-8" }, EM = { class: "grid grid-cols-1 gap-4 md:grid-cols-3" }, DM = {
	key: 0,
	class: "rounded-lg bg-surface-amber-1 px-3 py-2 text-sm text-ink-amber-3"
}, OM = { class: "flex flex-col gap-2 border-t border-outline-gray-2 pt-4" }, kM = { class: "text-base font-medium text-ink-gray-8" }, AM = { key: 0 }, jM = { class: "flex items-center gap-3" }, MM = {
	key: 0,
	class: "text-base text-ink-gray-6"
}, NM = { class: "flex flex-col gap-2" }, PM = { class: "text-base font-medium text-ink-gray-8" }, FM = { class: "font-normal text-ink-gray-5" }, IM = {
	key: 0,
	class: "flex flex-wrap gap-2"
}, LM = { class: "flex items-center justify-between gap-3 rounded-lg border border-outline-gray-2 bg-surface-gray-1 px-4 py-3" }, RM = { class: "text-base text-ink-gray-7" }, zM = { class: "font-semibold text-ink-gray-9" }, BM = ["onClick"], VM = { key: 0 }, HM = { key: 1 }, UM = { key: 2 }, WM = { class: "text-sm text-ink-gray-5" }, GM = { class: "text-base font-medium text-ink-gray-8" }, KM = { class: "grid grid-cols-1 gap-4 md:grid-cols-3" }, qM = { class: "flex items-center justify-between gap-3 rounded-lg border border-outline-gray-2 bg-surface-gray-1 px-4 py-3" }, JM = { class: "text-base text-ink-gray-7" }, YM = { class: "font-semibold text-ink-gray-9" }, XM = {
	key: 2,
	class: "grid grid-cols-1 items-end gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
}, ZM = { class: "ml-1 text-base font-normal text-ink-gray-5" }, QM = { class: "grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" }, $M = { class: "ml-1 font-normal text-ink-gray-5" }, eN = {
	key: 0,
	class: "flex flex-col items-center gap-3 px-5 py-10"
}, tN = { class: "flex size-11 items-center justify-center rounded-full bg-surface-gray-3" }, nN = { class: "text-base font-medium text-ink-gray-9" }, rN = { class: "grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,2fr)_auto] gap-3 border-b border-outline-gray-2 px-5 py-2 text-sm text-ink-gray-6" }, iN = { class: "truncate" }, aN = { class: "flex min-w-0 items-center gap-2" }, oN = { class: "truncate" }, sN = { class: "flex min-w-0 items-center gap-2" }, cN = { class: "truncate" }, lN = {
	key: 0,
	class: "px-5 py-4 text-base text-ink-gray-5"
}, uN = "Recipient List", dN = "msuite_campaigns.audience.api.v1.recipient_list", fN = "DocType Import", pN = "CSV Upload", mN = "Manual", hN = 50, gN = [{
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
					source: fN,
					label: "From records",
					icon: lM
				},
				{
					source: pN,
					label: "Upload a file",
					icon: uM
				},
				{
					source: mN,
					label: "Add by hand",
					icon: fM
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
				ok: "green",
				catch_all: "orange",
				unknown: "gray",
				disposable: "red",
				invalid: "red"
			}, o = Gv(), s = Q(() => t.docname === "new"), c = /* @__PURE__ */ L(!0), l = /* @__PURE__ */ L(""), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(""), f = /* @__PURE__ */ L(hN), p = /* @__PURE__ */ L([]), m = /* @__PURE__ */ L([]), h = /* @__PURE__ */ L(null), g = /* @__PURE__ */ L(null), _ = /* @__PURE__ */ Gt({
				name_column: "",
				phone_column: "",
				email_column: ""
			}), v = /* @__PURE__ */ Gt({
				full_name: "",
				raw_phone: "",
				raw_email: ""
			}), y = /* @__PURE__ */ L([]), b = /* @__PURE__ */ L([]), x = null, S = 0, C = /* @__PURE__ */ Gt({
				list_name: "",
				description: "",
				source: fN,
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
			}), w = Q(() => [{
				label: __("Recipients"),
				route: { name: "Recipient Lists" }
			}, { label: s.value ? __("New Recipient List") : C.list_name || t.docname }]), T = Q(() => [{
				label: __("None"),
				value: ""
			}, ...(g.value?.columns || []).map((e) => ({
				label: e,
				value: e
			}))]), E = Q(() => {
				let e = d.value.trim().toLowerCase();
				return e ? C.contacts.filter((t) => [
					t.full_name,
					t.raw_phone,
					t.phone_e164,
					t.raw_email,
					t.email_normalized
				].filter(Boolean).some((t) => String(t).toLowerCase().includes(e))) : C.contacts;
			}), D = Q(() => E.value.slice(0, f.value)), O = Q(() => s.value ? __("Create list") : __("Save list")), k = /* @__PURE__ */ L(null), A = null;
			B(() => [
				C.source,
				C.doctype_to_import,
				JSON.stringify(y.value)
			], () => {
				clearTimeout(A), k.value = null, !(C.source !== fN || !C.doctype_to_import) && (A = setTimeout(j, 400));
			}, { immediate: !0 });
			async function j() {
				let e = C.doctype_to_import, t = JSON.stringify(y.value);
				try {
					let n = await DE("frappe.client.get_count", {
						doctype: e,
						filters: M().map(([, t, n, r]) => [
							e,
							t,
							n,
							r
						])
					});
					e === C.doctype_to_import && t === JSON.stringify(y.value) && (k.value = n);
				} catch {
					k.value = null;
				}
			}
			B(() => [
				C.list_name,
				C.description,
				C.default_region
			], () => {
				if (c.value) return;
				let e = x || {};
				[
					"list_name",
					"description",
					"default_region"
				].some((t) => (C[t] || "") !== (e[t] || "")) && (u.value = !0);
			}), B(d, () => f.value = hN);
			function ee(e) {
				return p.value.find((t) => t.value === e)?.label || e;
			}
			function te(e) {
				return {
					...e,
					_key: e.name || `new-${S++}`
				};
			}
			function ne(e, t) {
				if (!e) return t;
				if (typeof e != "string") return e;
				try {
					return JSON.parse(e);
				} catch {
					return t;
				}
			}
			function re(e) {
				let t = ne(e, []);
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
			function M() {
				return y.value.filter((e) => e.field && e.operator).map((e) => {
					if (e.operator === "is set") return [
						C.doctype_to_import,
						e.field,
						"is",
						"set"
					];
					if (e.operator === "is not set") return [
						C.doctype_to_import,
						e.field,
						"is",
						"not set"
					];
					let t = e.operator.includes("like") && !String(e.value).includes("%") ? `%${e.value}%` : e.value;
					return [
						C.doctype_to_import,
						e.field,
						e.operator,
						t
					];
				});
			}
			function ie(e) {
				x = e;
				for (let t of Object.keys(C)) e[t] !== void 0 && e[t] !== null && (C[t] = e[t]);
				C.contacts = (e.contacts || []).map(te), (!C.source || C.source === "Segment") && (C.source = mN), y.value = re(e.import_filters).map((e) => e.operator === "is" ? {
					...e,
					operator: e.value === "set" ? "is set" : "is not set",
					value: ""
				} : e), b.value = ne(e.data_fields, []), u.value = !1;
			}
			async function ae() {
				if (!s.value) try {
					ie(await DE("frappe.client.get", {
						doctype: uN,
						name: t.docname
					}));
				} catch (e) {
					rO.error(e.messages?.[0] || __("Could not load the list"));
				}
				c.value = !1;
			}
			ae(), B(() => C.doctype_to_import, async (e) => {
				if (p.value = [], m.value = [], !e) return;
				let t = await DE("crm.api.doc.get_fields", { doctype: e });
				e === C.doctype_to_import && (m.value = t, p.value = [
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
				], ce(t));
			}, { immediate: !0 });
			let oe = {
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
			}, se = [
				"Data",
				"Small Text",
				"Text",
				"Phone",
				"Link",
				"Dynamic Link"
			];
			function ce(e) {
				let t = e.map((e) => e.fieldname), n = e.filter((e) => se.includes(e.fieldtype));
				for (let [e, r] of Object.entries(oe)) C[e] && (C[e] === "name" || t.includes(C[e])) || (C[e] = n.find(r.test)?.fieldname || r.names.find((e) => t.includes(e)) || n.find((e) => r.words.some((t) => e.fieldname.includes(t)))?.fieldname || "");
			}
			let le = Q(() => C.source === fN && m.value.length > 0 && !C.phone_field && !C.email_field);
			function ue(e) {
				return m.value.find((t) => t.fieldname === e);
			}
			let N = ["like", "not like"], de = [">", "<"];
			function fe(e) {
				let t = ue(e)?.fieldtype;
				return r.filter((e) => [
					"Select",
					"Check",
					"Link"
				].includes(t) ? !de.includes(e.value) && !N.includes(e.value) : [
					"Int",
					"Float",
					"Currency",
					"Percent",
					"Date",
					"Datetime"
				].includes(t) ? !N.includes(e.value) : !de.includes(e.value));
			}
			function pe(e) {
				let t = ue(e);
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
			function me(e, t) {
				e.field = t, e.value = "", fe(t).some((t) => t.value === e.operator) || (e.operator = "=");
			}
			function F(e) {
				C.doctype_to_import = e || "", C.phone_field = "", C.email_field = "", C.name_field = "", y.value = [], b.value = [];
			}
			function he() {
				return {
					...x || {},
					...C,
					doctype: uN,
					import_filters: JSON.stringify(M()),
					data_fields: JSON.stringify(b.value),
					contacts: C.contacts.map(({ _key: e, ...t }) => t)
				};
			}
			function ge({ contacts: e = [], skipped: t = 0 }) {
				C.contacts.push(...e.map(te)), e.length && (u.value = !0);
				let n = __("{0} contact(s) added", [e.length]) + (t ? ` · ${__("{0} skipped (empty or already in the list)", [t])}` : "");
				e.length ? rO.success(n) : rO.warning(n);
			}
			async function _e() {
				if (!C.doctype_to_import) return rO.error(__("Pick the records to import from."));
				if (!C.phone_field && !C.email_field) return rO.error(__("Pick a phone field or an email field."));
				l.value = "import";
				try {
					ge(await DE(`${dN}.preview_doctype_import`, { doc: JSON.stringify(he()) }));
				} catch (e) {
					rO.error(e.messages?.[0] || __("Could not import contacts"));
				} finally {
					l.value = "";
				}
			}
			async function ve(e) {
				h.value = e, g.value = null;
				try {
					let t = await DE(`${dN}.preview_file`, { file_url: e.file_url });
					g.value = t, _.name_column = t.name_column, _.phone_column = t.phone_column, _.email_column = t.email_column;
				} catch (e) {
					rO.error(e.messages?.[0] || __("Could not read the file"));
				}
			}
			async function ye() {
				if (!_.phone_column && !_.email_column) return rO.error(__("Pick a phone column or an email column."));
				l.value = "import";
				let e = Object.values(_).filter(Boolean);
				try {
					ge(await DE(`${dN}.preview_file_import`, {
						doc: JSON.stringify(he()),
						file_url: h.value.file_url,
						..._,
						data_columns: JSON.stringify((g.value.columns || []).filter((t) => !e.includes(t)))
					}));
				} catch (e) {
					rO.error(e.messages?.[0] || __("Could not import contacts"));
				} finally {
					l.value = "";
				}
			}
			function be() {
				let e = {
					full_name: v.full_name.trim(),
					raw_phone: v.raw_phone.trim(),
					raw_email: v.raw_email.trim()
				};
				if (!e.raw_phone && !e.raw_email) return rO.error(__("Enter a phone number or an email."));
				if (C.contacts.some((t) => e.raw_phone && [t.raw_phone, t.phone_e164].includes(e.raw_phone) || e.raw_email && [t.raw_email, t.email_normalized].includes(e.raw_email.toLowerCase()))) return rO.warning(__("This contact is already in the list."));
				C.contacts.push(te({
					...e,
					phone_status: "Pending",
					email_status: "Pending"
				})), Object.assign(v, {
					full_name: "",
					raw_phone: "",
					raw_email: ""
				}), u.value = !0;
			}
			function xe(e) {
				C.contacts.splice(C.contacts.indexOf(e), 1), u.value = !0;
			}
			function Se() {
				return {
					...x || {},
					doctype: uN,
					list_name: C.list_name,
					description: C.description,
					source: C.source,
					default_region: C.default_region,
					doctype_to_import: C.doctype_to_import,
					phone_field: C.phone_field,
					email_field: C.email_field,
					name_field: C.name_field,
					import_filters: JSON.stringify(M()),
					data_fields: JSON.stringify(b.value),
					contacts: C.contacts.map(({ _key: e, ...t }, n) => ({
						...t,
						doctype: "Recipient Contact",
						idx: n + 1
					}))
				};
			}
			async function Ce() {
				if (!C.list_name?.trim()) return rO.error(__("Give the list a name."));
				if (s.value && !C.contacts.length) return rO.error(__("Add at least one contact."));
				l.value = "save";
				try {
					let e = await DE(s.value ? "frappe.client.insert" : "frappe.client.save", { doc: Se() });
					ie(e), rO.success(s.value ? __("List created") : __("List saved")), s.value && o.replace({
						name: "Recipient List",
						params: { docname: e.name }
					});
				} catch (e) {
					rO.error(e.messages?.[0] || __("Could not save the list"));
				} finally {
					l.value = "";
				}
			}
			async function we() {
				l.value = "validate";
				try {
					let e = await DE(`${dN}.validate_recipient_list`, {
						recipient_list: t.docname,
						force: 1
					});
					e.queued ? rO.info(__("Checking {0} contacts in the background.", [e.total])) : (ie(await DE("frappe.client.get", {
						doctype: uN,
						name: t.docname
					})), rO.success(__("Contacts checked")));
				} catch (e) {
					rO.error(e.messages?.[0] || __("Could not check the contacts"));
				} finally {
					l.value = "";
				}
			}
			return (e, t) => {
				let r = Zi("Button");
				return W(), G(U, null, [J(uu, null, {
					"left-header": z(() => [q("div", mM, [J(R(zD), { items: w.value }, null, 8, ["items"]), s.value || u.value ? (W(), K(R(rD), {
						key: 0,
						variant: "subtle",
						label: e.__("Not saved")
					}, null, 8, ["label"])) : X("", !0)])]),
					"right-header": z(() => [s.value ? X("", !0) : (W(), K(r, {
						key: 0,
						label: e.__("Validate contacts"),
						loading: l.value === "validate",
						disabled: !!l.value || u.value,
						tooltip: u.value ? e.__("Save first") : "",
						onClick: we
					}, null, 8, [
						"label",
						"loading",
						"disabled",
						"tooltip"
					])), J(r, {
						variant: "solid",
						label: O.value,
						loading: l.value === "save",
						disabled: !!l.value,
						onClick: Ce
					}, null, 8, [
						"label",
						"loading",
						"disabled"
					])]),
					_: 1
				}), q("div", hM, [c.value ? (W(), G("div", gM, [J(R(Zv), { class: "size-5" })])) : (W(), G("div", _M, [q("div", vM, [
					q("div", yM, [q("label", bM, [fs(I(e.__("List name")) + " ", 1), t[16] ||= q("span", { class: "text-ink-red-3" }, "*", -1)]), J(R(Ny), {
						modelValue: C.list_name,
						"onUpdate:modelValue": t[0] ||= (e) => C.list_name = e,
						size: "xl",
						placeholder: e.__("e.g. Diwali leads")
					}, null, 8, ["modelValue", "placeholder"])]),
					J(R(QA), {
						step: 1,
						title: e.__("Add contacts")
					}, {
						default: z(() => [q("div", xM, [(W(), G(U, null, ra(n, (t) => q("button", {
							key: t.source,
							type: "button",
							class: P(["flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-1.5 text-base", C.source === t.source ? "bg-surface-gray-5 font-medium text-ink-gray-9 shadow-sm" : "text-ink-gray-6 hover:bg-surface-gray-3 hover:text-ink-gray-8"]),
							onClick: (e) => C.source = t.source
						}, [(W(), K($i(t.icon), { class: "size-4" })), fs(" " + I(e.__(t.label)), 1)], 10, SM)), 64))]), C.source === fN ? (W(), G(U, { key: 0 }, [
							q("div", CM, [J(ZA, {
								modelValue: C.doctype_to_import,
								doctype: "DocType",
								label: e.__("Records"),
								placeholder: e.__("e.g. CRM Lead"),
								"onUpdate:modelValue": F
							}, null, 8, [
								"modelValue",
								"label",
								"placeholder"
							])]),
							C.doctype_to_import ? (W(), G("div", wM, [
								q("div", TM, I(e.__("Which field holds…")), 1),
								q("div", EM, [
									J(R(mw), {
										modelValue: C.name_field,
										"onUpdate:modelValue": t[1] ||= (e) => C.name_field = e,
										type: "select",
										label: e.__("Name"),
										options: p.value
									}, null, 8, [
										"modelValue",
										"label",
										"options"
									]),
									J(R(mw), {
										modelValue: C.email_field,
										"onUpdate:modelValue": t[2] ||= (e) => C.email_field = e,
										type: "select",
										label: e.__("Email"),
										options: p.value
									}, null, 8, [
										"modelValue",
										"label",
										"options"
									]),
									J(R(mw), {
										modelValue: C.phone_field,
										"onUpdate:modelValue": t[3] ||= (e) => C.phone_field = e,
										type: "select",
										label: e.__("Phone"),
										options: p.value
									}, null, 8, [
										"modelValue",
										"label",
										"options"
									])
								]),
								le.value ? (W(), G("div", DM, I(e.__("No phone or email field was found on {0}. Pick one above, or choose records that have one, like CRM Lead or Contact.", [e.__(C.doctype_to_import)])), 1)) : X("", !0)
							])) : X("", !0),
							C.doctype_to_import ? (W(), G(U, { key: 1 }, [
								q("div", OM, [
									q("div", kM, I(e.__("Only records where")), 1),
									(W(!0), G(U, null, ra(y.value, (t, n) => (W(), G("div", {
										key: n,
										class: "grid grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_minmax(0,2fr)_auto] items-center gap-2"
									}, [
										J(R(mw), {
											modelValue: t.field,
											type: "select",
											options: p.value,
											"onUpdate:modelValue": (e) => me(t, e)
										}, null, 8, [
											"modelValue",
											"options",
											"onUpdate:modelValue"
										]),
										J(R(mw), {
											modelValue: t.operator,
											"onUpdate:modelValue": (e) => t.operator = e,
											type: "select",
											options: fe(t.field)
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"options"
										]),
										["is set", "is not set"].includes(t.operator) ? (W(), G("div", AM)) : pe(t.field) ? (W(), K(R(mw), {
											key: 1,
											modelValue: t.value,
											"onUpdate:modelValue": (e) => t.value = e,
											type: "select",
											options: pe(t.field)
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"options"
										])) : ue(t.field)?.fieldtype === "Link" ? (W(), K(ZA, {
											key: 2,
											modelValue: t.value,
											"onUpdate:modelValue": (e) => t.value = e,
											doctype: ue(t.field).options,
											placeholder: e.__("Value")
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"doctype",
											"placeholder"
										])) : ["Date", "Datetime"].includes(ue(t.field)?.fieldtype) ? (W(), K(R(mw), {
											key: 3,
											modelValue: t.value,
											"onUpdate:modelValue": (e) => t.value = e,
											type: "date"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])) : (W(), K(R(mw), {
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
											onClick: (e) => y.value.splice(n, 1)
										}, {
											default: z(() => [J(R(ij), { class: "size-4" })]),
											_: 1
										}, 8, ["aria-label", "onClick"])
									]))), 128)),
									q("div", jM, [q("button", {
										type: "button",
										class: "flex items-center gap-1.5 rounded-lg border border-dashed border-outline-gray-3 px-3 py-1.5 text-base text-ink-gray-8 hover:bg-surface-gray-2",
										onClick: t[4] ||= (e) => y.value.push({
											field: "",
											operator: "=",
											value: ""
										})
									}, [J(R(du), { class: "size-4" }), fs(" " + I(e.__("Add filter")), 1)]), y.value.length ? X("", !0) : (W(), G("span", MM, I(e.__("No filter, so every {0} is included", [e.__(C.doctype_to_import)])), 1))])
								]),
								q("div", NM, [
									q("div", PM, [fs(I(e.__("Extra data to keep")) + " ", 1), q("span", FM, "· " + I(e.__("optional, for template variables")), 1)]),
									b.value.length ? (W(), G("div", IM, [(W(!0), G(U, null, ra(b.value, (t) => (W(), G("span", {
										key: t,
										class: "flex items-center gap-1 rounded-full bg-surface-gray-3 py-1 pl-3 pr-1 text-sm text-ink-gray-8"
									}, [fs(I(ee(t)) + " ", 1), J(r, {
										variant: "ghost",
										size: "sm",
										"aria-label": e.__("Remove"),
										onClick: (e) => b.value.splice(b.value.indexOf(t), 1)
									}, {
										default: z(() => [J(R(ij), { class: "size-3" })]),
										_: 1
									}, 8, ["aria-label", "onClick"])]))), 128))])) : X("", !0),
									J(R(mw), {
										type: "select",
										modelValue: "",
										options: [{
											label: e.__("+ Add field"),
											value: ""
										}, ...p.value.filter((e) => e.value && !b.value.includes(e.value))],
										"onUpdate:modelValue": t[5] ||= (e) => e && b.value.push(e)
									}, null, 8, ["options"])
								]),
								q("div", LM, [q("span", RM, [fs(I(e.__("Matching records")) + ": ", 1), q("span", zM, I(k.value ?? "…"), 1)]), J(r, {
									variant: "solid",
									label: e.__("Add to list"),
									loading: l.value === "import",
									disabled: !!l.value || k.value === 0,
									onClick: _e
								}, {
									prefix: z(() => [J(R(_O), { class: "size-4" })]),
									_: 1
								}, 8, [
									"label",
									"loading",
									"disabled"
								])])
							], 64)) : X("", !0)
						], 64)) : C.source === pN ? (W(), G(U, { key: 1 }, [J(R(XD), {
							fileTypes: [
								".csv",
								".xlsx",
								".xls"
							],
							onSuccess: ve
						}, {
							default: z(({ openFileSelector: t, uploading: n, progress: r }) => [q("button", {
								type: "button",
								class: "flex w-full flex-col items-center gap-1 rounded-lg border border-dashed border-outline-gray-3 px-4 py-6 text-base text-ink-gray-7 hover:bg-surface-gray-1",
								onClick: (e) => t()
							}, [
								J(R(dM), { class: "size-5" }),
								n ? (W(), G("span", VM, I(e.__("Uploading {0}%", [r])), 1)) : h.value ? (W(), G("span", HM, I(h.value.file_name), 1)) : (W(), G("span", UM, I(e.__("Choose a CSV or Excel file")), 1)),
								q("span", WM, I(e.__("First row must be column names, like name, mobile, email")), 1)
							], 8, BM)]),
							_: 1
						}), g.value ? (W(), G(U, { key: 0 }, [
							q("div", GM, I(e.__("Which column holds…")), 1),
							q("div", KM, [
								J(R(mw), {
									modelValue: _.name_column,
									"onUpdate:modelValue": t[6] ||= (e) => _.name_column = e,
									type: "select",
									label: e.__("Name"),
									options: T.value
								}, null, 8, [
									"modelValue",
									"label",
									"options"
								]),
								J(R(mw), {
									modelValue: _.email_column,
									"onUpdate:modelValue": t[7] ||= (e) => _.email_column = e,
									type: "select",
									label: e.__("Email"),
									options: T.value
								}, null, 8, [
									"modelValue",
									"label",
									"options"
								]),
								J(R(mw), {
									modelValue: _.phone_column,
									"onUpdate:modelValue": t[8] ||= (e) => _.phone_column = e,
									type: "select",
									label: e.__("Phone"),
									options: T.value
								}, null, 8, [
									"modelValue",
									"label",
									"options"
								])
							]),
							q("div", qM, [q("span", JM, [fs(I(e.__("Rows in file")) + ": ", 1), q("span", YM, I(g.value.total_rows), 1)]), J(r, {
								variant: "solid",
								label: e.__("Add to list"),
								loading: l.value === "import",
								disabled: !!l.value,
								onClick: ye
							}, {
								prefix: z(() => [J(R(_O), { class: "size-4" })]),
								_: 1
							}, 8, [
								"label",
								"loading",
								"disabled"
							])])
						], 64)) : X("", !0)], 64)) : (W(), G("div", XM, [
							J(R(mw), {
								modelValue: v.full_name,
								"onUpdate:modelValue": t[9] ||= (e) => v.full_name = e,
								label: e.__("Name"),
								onKeydown: Gl(Ul(be, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"label",
								"onKeydown"
							]),
							J(R(mw), {
								modelValue: v.raw_email,
								"onUpdate:modelValue": t[10] ||= (e) => v.raw_email = e,
								label: e.__("Email"),
								onKeydown: Gl(Ul(be, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"label",
								"onKeydown"
							]),
							J(R(mw), {
								modelValue: v.raw_phone,
								"onUpdate:modelValue": t[11] ||= (e) => v.raw_phone = e,
								label: e.__("Phone"),
								onKeydown: Gl(Ul(be, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"label",
								"onKeydown"
							]),
							J(r, {
								label: e.__("Add to list"),
								onClick: be
							}, {
								prefix: z(() => [J(R(du), { class: "size-4" })]),
								_: 1
							}, 8, ["label"])
						]))]),
						_: 1
					}, 8, ["title"]),
					J(R(QA), { title: e.__("Details") }, {
						badge: z(() => [q("span", ZM, "· " + I(e.__("optional")), 1)]),
						default: z(() => [q("div", QM, [J(R(mw), {
							modelValue: C.description,
							"onUpdate:modelValue": t[12] ||= (e) => C.description = e,
							type: "textarea",
							rows: 3,
							label: e.__("Description"),
							placeholder: e.__("Who is in this list and why")
						}, null, 8, [
							"modelValue",
							"label",
							"placeholder"
						]), J(R(mw), {
							modelValue: C.default_region,
							"onUpdate:modelValue": t[13] ||= (e) => C.default_region = e,
							label: e.__("Default phone country"),
							placeholder: e.__("e.g. IN")
						}, null, 8, [
							"modelValue",
							"label",
							"placeholder"
						])])]),
						_: 1
					}, 8, ["title"]),
					J(R(QA), {
						step: 2,
						title: e.__("Contacts in this list"),
						flush: ""
					}, {
						badge: z(() => [q("span", $M, "· " + I(C.contacts.length), 1)]),
						aside: z(() => [C.contacts.length ? (W(), K(R(Ny), {
							key: 0,
							modelValue: d.value,
							"onUpdate:modelValue": t[14] ||= (e) => d.value = e,
							class: "w-60",
							placeholder: e.__("Search contacts")
						}, {
							prefix: z(() => [J(R(fu), { class: "size-4 text-ink-gray-5" })]),
							_: 1
						}, 8, ["modelValue", "placeholder"])) : X("", !0)]),
						default: z(() => [C.contacts.length ? (W(), G(U, { key: 1 }, [
							q("div", rN, [
								q("span", null, I(e.__("Name")), 1),
								q("span", null, I(e.__("Email")), 1),
								q("span", null, I(e.__("Phone")), 1),
								t[17] ||= q("span", { class: "w-7" }, null, -1)
							]),
							(W(!0), G(U, null, ra(D.value, (t) => (W(), G("div", {
								key: t._key,
								class: "grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,2fr)_auto] items-center gap-3 border-b border-outline-gray-1 px-5 py-2 text-base text-ink-gray-8 last:border-b-0"
							}, [
								q("span", iN, I(t.full_name || "—"), 1),
								q("span", aN, [q("span", oN, I(t.email_normalized || t.raw_email || "—"), 1), t.raw_email && t.email_status ? (W(), K(R(rD), {
									key: 0,
									variant: "subtle",
									size: "sm",
									theme: a[t.email_status] || "gray",
									label: e.__(t.email_status)
								}, null, 8, ["theme", "label"])) : X("", !0)]),
								q("span", sN, [q("span", cN, I(t.phone_e164 || t.raw_phone || "—"), 1), t.raw_phone && t.phone_status ? (W(), K(R(rD), {
									key: 0,
									variant: "subtle",
									size: "sm",
									theme: i[t.phone_status] || "gray",
									label: e.__(t.phone_status)
								}, null, 8, ["theme", "label"])) : X("", !0)]),
								J(r, {
									variant: "ghost",
									"aria-label": e.__("Remove"),
									onClick: (e) => xe(t)
								}, {
									default: z(() => [J(R(rj), { class: "size-4" })]),
									_: 1
								}, 8, ["aria-label", "onClick"])
							]))), 128)),
							E.value.length ? X("", !0) : (W(), G("p", lN, I(e.__("No one matches your search.")), 1)),
							E.value.length > D.value.length ? (W(), G("button", {
								key: 1,
								type: "button",
								class: "w-full border-t border-outline-gray-1 py-2 text-sm text-ink-gray-7 hover:bg-surface-gray-1",
								onClick: t[15] ||= (e) => f.value += hN
							}, I(e.__("Show more ({0} left)", [E.value.length - D.value.length])), 1)) : X("", !0)
						], 64)) : (W(), G("div", eN, [q("span", tN, [J(R(pM), { class: "size-5 text-ink-gray-7" })]), q("span", nN, I(e.__("No contacts yet")), 1)]))]),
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
	form: cM,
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
}], _N = gN.flatMap((e) => [{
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
function vN(e) {
	return _N.find((t) => t.name === e);
}
//#endregion
//#region src/App.vue
var yN = {
	__name: "App",
	props: { state: {
		type: Object,
		required: !0
	} },
	setup(e) {
		let t = e, n = Q(() => t.state.route && vN(t.state.route.name)), r = Q(() => t.state.route?.params?.docname);
		return (e, t) => (W(), K(R(SE), null, {
			default: z(() => [n.value ? (W(), G(U, { key: 0 }, [n.value.kind === "list" ? (W(), K(mO, {
				key: n.value.name,
				section: n.value.section
			}, null, 8, ["section"])) : (W(), K($i(n.value.section.form), {
				key: r.value,
				docname: r.value
			}, null, 8, ["docname"]))], 64)) : X("", !0), J(R(xO))]),
			_: 1
		}));
	}
}, bN = {
	users: pM,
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
	}
}, xN = "Call Logs", SN = "data-msuite-item", CN = [
	"bg-surface-elevation-3",
	"text-ink-gray-8",
	"shadow-sm"
], wN = ["text-ink-gray-6", "hover:bg-surface-gray-2"], TN = (e) => window.__ ? window.__(e) : e;
function EN(e) {
	let t = !1, n = () => {
		t || (t = !0, requestAnimationFrame(() => {
			t = !1, kN(e);
		}));
	};
	new MutationObserver((e) => {
		e.every((e) => DN(e.target)) || n();
	}).observe(document.body, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["class", "data-state"]
	}), e.afterEach(n), n();
}
function DN(e) {
	return !!(e.nodeType === Node.ELEMENT_NODE ? e : e.parentElement)?.closest(`[${SN}]`);
}
function ON() {
	return [...document.querySelectorAll("[data-slot=\"sidebar-item\"]")].filter((e) => !e.hasAttribute(SN));
}
function kN(e) {
	let t = ON(), n = t.find((e) => e.textContent.trim() === TN(xN)), r = [...document.querySelectorAll(`[${SN}]`)];
	if (!n) {
		r.forEach((e) => e.remove());
		return;
	}
	let i = t.map((e) => e.textContent.trim()), a = gN.filter((e) => !i.includes(TN(e.label))), o = AN(n);
	if (!(r.length === a.length && r.every((e, t) => e.getAttribute(SN) === a[t].listRoute) && (r.length === 0 || n.nextElementSibling === r[0]) && r.every((e) => e.dataset.shape === o))) {
		r.forEach((e) => e.remove());
		let t = n;
		for (let r of a) {
			let i = jN(n, r, e, o);
			t.after(i), t = i;
		}
	}
	let s = e.currentRoute.value.name;
	for (let e of document.querySelectorAll(`[${SN}]`)) {
		let t = gN.find((t) => t.listRoute === e.getAttribute(SN));
		MN(e, [t.listRoute, t.recordRoute].includes(s));
	}
}
function AN(e) {
	return e.querySelector("span.flex-1")?.className || "";
}
function jN(e, t, n, r) {
	let i = e.cloneNode(!0);
	i.setAttribute(SN, t.listRoute), i.dataset.shape = r;
	for (let e of [i, ...i.querySelectorAll("*")]) for (let t of [
		"id",
		"aria-describedby",
		"aria-controls",
		"aria-current",
		"accesskey"
	]) e.removeAttribute(t);
	(i.querySelector("a") || i).setAttribute("href", n.resolve({ name: t.listRoute }).href);
	let a = i.querySelector("span.truncate");
	a && (a.textContent = TN(t.label));
	let o = i.querySelector("span.grid") || i.querySelector("svg")?.parentElement;
	return o && (o.textContent = "", Zl($(bN[t.icon], { class: "size-4 text-ink-gray-7" }), o)), i.addEventListener("click", (e) => {
		e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || (e.preventDefault(), n.push({ name: t.listRoute }));
	}), i;
}
function MN(e, t) {
	let n = t ? "active" : "inactive";
	if (e.dataset.state === n) return;
	e.dataset.state = n, e.classList.remove(...t ? wN : CN), e.classList.add(...t ? CN : wN);
	let r = e.querySelector("a");
	t ? r?.setAttribute("aria-current", "page") : r?.removeAttribute("aria-current");
}
//#endregion
//#region src/main.js
var NN = {
	Alert: nD,
	Badge: rD,
	Button: sy,
	Dialog: ZD,
	ErrorMessage: bT,
	FormControl: mw,
	TextInput: Ny
}, PN = {
	name: "MsuiteCampaignsPage",
	render: () => null
}, FN = /* @__PURE__ */ Gt({ route: null }), IN = null;
LN(() => document.getElementById("app")?.__vue_app__?.config.globalProperties.$router).then(RN);
function LN(e, t = 6e4) {
	return new Promise((n) => {
		let r = Date.now();
		(function i() {
			let a = e();
			if (a) return n(a);
			Date.now() - r < t && setTimeout(i, 100);
		})();
	});
}
function RN(e) {
	Wv(e);
	for (let t of _N) e.hasRoute(t.name) || e.addRoute({
		path: t.path,
		name: t.name,
		component: PN,
		meta: { msuite: !0 }
	});
	e.afterEach((e) => zN(e));
	let t = window.location.pathname.replace(/^\/crm/, "") || "/", n = e.resolve(t + window.location.search + window.location.hash);
	n.meta?.msuite && e.currentRoute.value.name !== n.name ? e.replace(n.fullPath).catch(() => {}) : zN(e.currentRoute.value), EN(e);
}
function zN(e) {
	if (document.documentElement.toggleAttribute("data-msuite-page", !!e.meta?.msuite), !e.meta?.msuite) {
		FN.route = null, IN && (IN.style.display = "none");
		return;
	}
	FN.route = {
		name: e.name,
		params: { ...e.params },
		fullPath: e.fullPath
	}, LN(BN, 1e4).then(VN);
}
function BN() {
	return document.getElementById("app-header")?.parentElement?.parentElement;
}
function VN(e) {
	IN || (IN = document.createElement("div"), IN.className = "flex min-h-0 flex-1 flex-col", IN.setAttribute("data-msuite-pages", ""), HN().mount(IN)), IN.parentElement !== e && e.appendChild(IN), IN.style.display = FN.route ? "" : "none";
}
function HN() {
	Tu("resourceFetcher", EE);
	let e = $l(yN, { state: FN });
	for (let [t, n] of Object.entries(NN)) e.component(t, n);
	return e.component("RouterLink", Jv), e.config.globalProperties.__ = (...e) => window.__ ? window.__(...e) : e[0], e;
}
//#endregion
