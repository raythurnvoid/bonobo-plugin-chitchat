var Fx = Object.create,
	Tw = Object.defineProperty,
	Qx = Object.getOwnPropertyDescriptor,
	Yx = Object.getOwnPropertyNames,
	Kx = Object.getPrototypeOf,
	xw = Object.prototype.hasOwnProperty,
	sr = (e, n) => () => (n || (e((n = { exports: {} }).exports, n, n.exports), (e = null)), n.exports),
	Gx = (e, n, i, o) => {
		if ((n && typeof n == "object") || typeof n == "function")
			for (var u = Yx(n), l = 0, f = u.length, h; l < f; l++)
				((h = u[l]),
					!xw.call(e, h) &&
						h !== i &&
						Tw(e, h, { get: ((m) => n[m]).bind(null, h), enumerable: !(o = Qx(n, h)) || o.enumerable }));
		return e;
	},
	Xx = (e, n, i) => (
		(i = e != null ? Fx(Kx(e)) : {}),
		Gx(n || !e || !e.__esModule || !xw.call(e, "default") ? Tw(i, "default", { value: e, enumerable: !0 }) : i, e)
	);
(function () {
	const n = document.createElement("link").relList;
	if (n && n.supports && n.supports("modulepreload")) return;
	for (const u of document.querySelectorAll('link[rel="modulepreload"]')) o(u);
	new MutationObserver((u) => {
		for (const l of u)
			if (l.type === "childList")
				for (const f of l.addedNodes) f.tagName === "LINK" && f.rel === "modulepreload" && o(f);
	}).observe(document, { childList: !0, subtree: !0 });
	function i(u) {
		const l = {};
		return (
			u.integrity && (l.integrity = u.integrity),
			u.referrerPolicy && (l.referrerPolicy = u.referrerPolicy),
			u.crossOrigin === "use-credentials"
				? (l.credentials = "include")
				: u.crossOrigin === "anonymous"
					? (l.credentials = "omit")
					: (l.credentials = "same-origin"),
			l
		);
	}
	function o(u) {
		if (u.ep) return;
		u.ep = !0;
		const l = i(u);
		fetch(u.href, l);
	}
})();
var Jx = sr((e) => {
		var n = Symbol.for("react.transitional.element"),
			i = Symbol.for("react.portal"),
			o = Symbol.for("react.fragment"),
			u = Symbol.for("react.strict_mode"),
			l = Symbol.for("react.profiler"),
			f = Symbol.for("react.consumer"),
			h = Symbol.for("react.context"),
			m = Symbol.for("react.forward_ref"),
			g = Symbol.for("react.suspense"),
			p = Symbol.for("react.memo"),
			b = Symbol.for("react.lazy"),
			y = Symbol.for("react.activity"),
			w = Symbol.for("react.view_transition"),
			E = Symbol.iterator;
		function T(k) {
			return k === null || typeof k != "object"
				? null
				: ((k = (E && k[E]) || k["@@iterator"]), typeof k == "function" ? k : null);
		}
		var x = {
				isMounted: function () {
					return !1;
				},
				enqueueForceUpdate: function () {},
				enqueueReplaceState: function () {},
				enqueueSetState: function () {},
			},
			z = Object.assign,
			j = {};
		function A(k, ae, W) {
			((this.props = k), (this.context = ae), (this.refs = j), (this.updater = W || x));
		}
		((A.prototype.isReactComponent = {}),
			(A.prototype.setState = function (k, ae) {
				if (typeof k != "object" && typeof k != "function" && k != null)
					throw Error(
						"takes an object of state variables to update or a function which returns an object of state variables.",
					);
				this.updater.enqueueSetState(this, k, ae, "setState");
			}),
			(A.prototype.forceUpdate = function (k) {
				this.updater.enqueueForceUpdate(this, k, "forceUpdate");
			}));
		function q() {}
		q.prototype = A.prototype;
		function N(k, ae, W) {
			((this.props = k), (this.context = ae), (this.refs = j), (this.updater = W || x));
		}
		var I = (N.prototype = new q());
		((I.constructor = N), z(I, A.prototype), (I.isPureReactComponent = !0));
		var O = Array.isArray;
		function L() {}
		var $ = { H: null, A: null, T: null, S: null },
			ne = Object.prototype.hasOwnProperty;
		function M(k, ae, W) {
			var fe = W.ref;
			return { $$typeof: n, type: k, key: ae, ref: fe !== void 0 ? fe : null, props: W };
		}
		function R(k, ae) {
			return M(k.type, ae, k.props);
		}
		function P(k) {
			return typeof k == "object" && k !== null && k.$$typeof === n;
		}
		function Z(k) {
			var ae = { "=": "=0", ":": "=2" };
			return (
				"$" +
				k.replace(/[=:]/g, function (W) {
					return ae[W];
				})
			);
		}
		var G = /\/+/g;
		function V(k, ae) {
			return typeof k == "object" && k !== null && k.key != null ? Z("" + k.key) : ae.toString(36);
		}
		function ee(k) {
			switch (k.status) {
				case "fulfilled":
					return k.value;
				case "rejected":
					throw k.reason;
				default:
					switch (
						(typeof k.status == "string"
							? k.then(L, L)
							: ((k.status = "pending"),
								k.then(
									function (ae) {
										k.status === "pending" && ((k.status = "fulfilled"), (k.value = ae));
									},
									function (ae) {
										k.status === "pending" && ((k.status = "rejected"), (k.reason = ae));
									},
								)),
						k.status)
					) {
						case "fulfilled":
							return k.value;
						case "rejected":
							throw k.reason;
					}
			}
			throw k;
		}
		function re(k, ae, W, fe, Ee) {
			var _e = typeof k;
			(_e === "undefined" || _e === "boolean") && (k = null);
			var Ce = !1;
			if (k === null) Ce = !0;
			else
				switch (_e) {
					case "bigint":
					case "string":
					case "number":
						Ce = !0;
						break;
					case "object":
						switch (k.$$typeof) {
							case n:
							case i:
								Ce = !0;
								break;
							case b:
								return ((Ce = k._init), re(Ce(k._payload), ae, W, fe, Ee));
						}
				}
			if (Ce)
				return (
					(Ee = Ee(k)),
					(Ce = fe === "" ? "." + V(k, 0) : fe),
					O(Ee)
						? ((W = ""),
							Ce != null && (W = Ce.replace(G, "$&/") + "/"),
							re(Ee, ae, W, "", function (Ge) {
								return Ge;
							}))
						: Ee != null &&
							(P(Ee) &&
								(Ee = R(
									Ee,
									W + (Ee.key == null || (k && k.key === Ee.key) ? "" : ("" + Ee.key).replace(G, "$&/") + "/") + Ce,
								)),
							ae.push(Ee)),
					1
				);
			Ce = 0;
			var ce = fe === "" ? "." : fe + ":";
			if (O(k))
				for (var ve = 0; ve < k.length; ve++) ((fe = k[ve]), (_e = ce + V(fe, ve)), (Ce += re(fe, ae, W, _e, Ee)));
			else if (((ve = T(k)), typeof ve == "function"))
				for (k = ve.call(k), ve = 0; !(fe = k.next()).done;)
					((fe = fe.value), (_e = ce + V(fe, ve++)), (Ce += re(fe, ae, W, _e, Ee)));
			else if (_e === "object") {
				if (typeof k.then == "function") return re(ee(k), ae, W, fe, Ee);
				throw (
					(ae = String(k)),
					Error(
						"Objects are not valid as a React child (found: " +
							(ae === "[object Object]" ? "object with keys {" + Object.keys(k).join(", ") + "}" : ae) +
							"). If you meant to render a collection of children, use an array instead.",
					)
				);
			}
			return Ce;
		}
		function U(k, ae, W) {
			if (k == null) return k;
			var fe = [],
				Ee = 0;
			return (
				re(k, fe, "", "", function (_e) {
					return ae.call(W, _e, Ee++);
				}),
				fe
			);
		}
		function te(k) {
			if (k._status === -1) {
				var ae = k._result,
					W = ae();
				(W.then(
					function (fe) {
						(k._status === 0 || k._status === -1) &&
							((k._status = 1), (k._result = fe), W.status === void 0 && ((W.status = "fulfilled"), (W.value = fe)));
					},
					function (fe) {
						(k._status === 0 || k._status === -1) &&
							((k._status = 2), (k._result = fe), W.status === void 0 && ((W.status = "rejected"), (W.reason = fe)));
					},
				),
					k._status === -1 && ((k._status = 0), (k._result = W)));
			}
			if (k._status === 1) return k._result.default;
			throw k._result;
		}
		var Y =
			typeof reportError == "function"
				? reportError
				: function (k) {
						if (typeof window == "object" && typeof window.ErrorEvent == "function") {
							var ae = new window.ErrorEvent("error", {
								bubbles: !0,
								cancelable: !0,
								message:
									typeof k == "object" && k !== null && typeof k.message == "string" ? String(k.message) : String(k),
								error: k,
							});
							if (!window.dispatchEvent(ae)) return;
						} else if (typeof process == "object" && typeof process.emit == "function") {
							process.emit("uncaughtException", k);
							return;
						}
						console.error(k);
					};
		function ue(k) {
			var ae = $.T,
				W = {};
			((W.types = ae !== null ? ae.types : null), ($.T = W));
			try {
				var fe = k(),
					Ee = $.S;
				(Ee !== null && Ee(W, fe),
					typeof fe == "object" && fe !== null && typeof fe.then == "function" && fe.then(L, Y));
			} catch (_e) {
				Y(_e);
			} finally {
				(ae !== null && W.types !== null && (ae.types = W.types), ($.T = ae));
			}
		}
		function xe(k) {
			var ae = $.T;
			if (ae !== null) {
				var W = ae.types;
				W === null ? (ae.types = [k]) : W.indexOf(k) === -1 && W.push(k);
			} else ue(xe.bind(null, k));
		}
		var me = {
			map: U,
			forEach: function (k, ae, W) {
				U(
					k,
					function () {
						ae.apply(this, arguments);
					},
					W,
				);
			},
			count: function (k) {
				var ae = 0;
				return (
					U(k, function () {
						ae++;
					}),
					ae
				);
			},
			toArray: function (k) {
				return (
					U(k, function (ae) {
						return ae;
					}) || []
				);
			},
			only: function (k) {
				if (!P(k)) throw Error("React.Children.only expected to receive a single React element child.");
				return k;
			},
		};
		((e.Activity = y),
			(e.Children = me),
			(e.Component = A),
			(e.Fragment = o),
			(e.Profiler = l),
			(e.PureComponent = N),
			(e.StrictMode = u),
			(e.Suspense = g),
			(e.ViewTransition = w),
			(e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $),
			(e.__COMPILER_RUNTIME = {
				__proto__: null,
				c: function (k) {
					return $.H.useMemoCache(k);
				},
			}),
			(e.addTransitionType = xe),
			(e.cache = function (k) {
				return function () {
					return k.apply(null, arguments);
				};
			}),
			(e.cacheSignal = function () {
				return null;
			}),
			(e.cloneElement = function (k, ae, W) {
				if (k == null) throw Error("The argument must be a React element, but you passed " + k + ".");
				var fe = z({}, k.props),
					Ee = k.key;
				if (ae != null)
					for (_e in (ae.key !== void 0 && (Ee = "" + ae.key), ae))
						!ne.call(ae, _e) ||
							_e === "key" ||
							_e === "__self" ||
							_e === "__source" ||
							(_e === "ref" && ae.ref === void 0) ||
							(fe[_e] = ae[_e]);
				var _e = arguments.length - 2;
				if (_e === 1) fe.children = W;
				else if (1 < _e) {
					for (var Ce = Array(_e), ce = 0; ce < _e; ce++) Ce[ce] = arguments[ce + 2];
					fe.children = Ce;
				}
				return M(k.type, Ee, fe);
			}),
			(e.createContext = function (k) {
				return (
					(k = { $$typeof: h, _currentValue: k, _currentValue2: k, _threadCount: 0, Provider: null, Consumer: null }),
					(k.Provider = k),
					(k.Consumer = { $$typeof: f, _context: k }),
					k
				);
			}),
			(e.createElement = function (k, ae, W) {
				var fe,
					Ee = {},
					_e = null;
				if (ae != null)
					for (fe in (ae.key !== void 0 && (_e = "" + ae.key), ae))
						ne.call(ae, fe) && fe !== "key" && fe !== "__self" && fe !== "__source" && (Ee[fe] = ae[fe]);
				var Ce = arguments.length - 2;
				if (Ce === 1) Ee.children = W;
				else if (1 < Ce) {
					for (var ce = Array(Ce), ve = 0; ve < Ce; ve++) ce[ve] = arguments[ve + 2];
					Ee.children = ce;
				}
				if (k && k.defaultProps) for (fe in ((Ce = k.defaultProps), Ce)) Ee[fe] === void 0 && (Ee[fe] = Ce[fe]);
				return M(k, _e, Ee);
			}),
			(e.createRef = function () {
				return { current: null };
			}),
			(e.forwardRef = function (k) {
				return { $$typeof: m, render: k };
			}),
			(e.isValidElement = P),
			(e.lazy = function (k) {
				return { $$typeof: b, _payload: { _status: -1, _result: k }, _init: te };
			}),
			(e.memo = function (k, ae) {
				return { $$typeof: p, type: k, compare: ae === void 0 ? null : ae };
			}),
			(e.startTransition = ue),
			(e.unstable_useCacheRefresh = function () {
				return $.H.useCacheRefresh();
			}),
			(e.use = function (k) {
				return $.H.use(k);
			}),
			(e.useActionState = function (k, ae, W) {
				return $.H.useActionState(k, ae, W);
			}),
			(e.useCallback = function (k, ae) {
				return $.H.useCallback(k, ae);
			}),
			(e.useContext = function (k) {
				return $.H.useContext(k);
			}),
			(e.useDebugValue = function () {}),
			(e.useDeferredValue = function (k, ae) {
				return $.H.useDeferredValue(k, ae);
			}),
			(e.useEffect = function (k, ae) {
				return $.H.useEffect(k, ae);
			}),
			(e.useEffectEvent = function (k) {
				return $.H.useEffectEvent(k);
			}),
			(e.useId = function () {
				return $.H.useId();
			}),
			(e.useImperativeHandle = function (k, ae, W) {
				return $.H.useImperativeHandle(k, ae, W);
			}),
			(e.useInsertionEffect = function (k, ae) {
				return $.H.useInsertionEffect(k, ae);
			}),
			(e.useLayoutEffect = function (k, ae) {
				return $.H.useLayoutEffect(k, ae);
			}),
			(e.useMemo = function (k, ae) {
				return $.H.useMemo(k, ae);
			}),
			(e.useOptimistic = function (k, ae) {
				return $.H.useOptimistic(k, ae);
			}),
			(e.useReducer = function (k, ae, W) {
				return $.H.useReducer(k, ae, W);
			}),
			(e.useRef = function (k) {
				return $.H.useRef(k);
			}),
			(e.useState = function (k) {
				return $.H.useState(k);
			}),
			(e.useSyncExternalStore = function (k, ae, W) {
				return $.H.useSyncExternalStore(k, ae, W);
			}),
			(e.useTransition = function () {
				return $.H.useTransition();
			}),
			(e.version = "19.3.1"));
	}),
	nf = sr((e, n) => {
		n.exports = Jx();
	}),
	Dr = [],
	ir = [],
	Wx = Uint8Array,
	nm = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var jo = 0, eO = nm.length; jo < eO; ++jo) ((Dr[jo] = nm[jo]), (ir[nm.charCodeAt(jo)] = jo));
ir[45] = 62;
ir[95] = 63;
function tO(e) {
	var n = e.length;
	if (n % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
	var i = e.indexOf("=");
	i === -1 && (i = n);
	var o = i === n ? 0 : 4 - (i % 4);
	return [i, o];
}
function nO(e, n, i) {
	return ((n + i) * 3) / 4 - i;
}
function lu(e) {
	for (
		var n, i = tO(e), o = i[0], u = i[1], l = new Wx(nO(e, o, u)), f = 0, h = u > 0 ? o - 4 : o, m = 0;
		m < h;
		m += 4
	)
		((n =
			(ir[e.charCodeAt(m)] << 18) |
			(ir[e.charCodeAt(m + 1)] << 12) |
			(ir[e.charCodeAt(m + 2)] << 6) |
			ir[e.charCodeAt(m + 3)]),
			(l[f++] = (n >> 16) & 255),
			(l[f++] = (n >> 8) & 255),
			(l[f++] = n & 255));
	return (
		u === 2 && ((n = (ir[e.charCodeAt(m)] << 2) | (ir[e.charCodeAt(m + 1)] >> 4)), (l[f++] = n & 255)),
		u === 1 &&
			((n = (ir[e.charCodeAt(m)] << 10) | (ir[e.charCodeAt(m + 1)] << 4) | (ir[e.charCodeAt(m + 2)] >> 2)),
			(l[f++] = (n >> 8) & 255),
			(l[f++] = n & 255)),
		l
	);
}
function rO(e) {
	return Dr[(e >> 18) & 63] + Dr[(e >> 12) & 63] + Dr[(e >> 6) & 63] + Dr[e & 63];
}
function iO(e, n, i) {
	for (var o, u = [], l = n; l < i; l += 3)
		((o = ((e[l] << 16) & 16711680) + ((e[l + 1] << 8) & 65280) + (e[l + 2] & 255)), u.push(rO(o)));
	return u.join("");
}
function cu(e) {
	for (var n, i = e.length, o = i % 3, u = [], l = 16383, f = 0, h = i - o; f < h; f += l)
		u.push(iO(e, f, f + l > h ? h : f + l));
	return (
		o === 1
			? ((n = e[i - 1]), u.push(Dr[n >> 2] + Dr[(n << 4) & 63] + "=="))
			: o === 2 &&
				((n = (e[i - 2] << 8) + e[i - 1]), u.push(Dr[n >> 10] + Dr[(n >> 4) & 63] + Dr[(n << 2) & 63] + "=")),
		u.join("")
	);
}
function ai(e) {
	if (e === void 0) return {};
	if (!Ow(e)) throw new Error(`The arguments to a Convex function must be an object. Received: ${e}`);
	return e;
}
function aO(e) {
	if (typeof e > "u")
		throw new Error(
			"Client created with undefined deployment address. If you used an environment variable, check that it's set.",
		);
	if (typeof e != "string") throw new Error(`Invalid deployment address: found ${e}".`);
	if (!(e.startsWith("http:") || e.startsWith("https:")))
		throw new Error(`Invalid deployment address: Must start with "https://" or "http://". Found "${e}".`);
	try {
		new URL(e);
	} catch {
		throw new Error(
			`Invalid deployment address: "${e}" is not a valid URL. If you believe this URL is correct, use the \`skipConvexDeploymentUrlCheck\` option to bypass this.`,
		);
	}
	if (e.endsWith(".convex.site"))
		throw new Error(
			`Invalid deployment address: "${e}" ends with .convex.site, which is used for HTTP Actions. Convex deployment URLs typically end with .convex.cloud? If you believe this URL is correct, use the \`skipConvexDeploymentUrlCheck\` option to bypass this.`,
		);
}
function Ow(e) {
	const n = typeof e == "object",
		i = Object.getPrototypeOf(e),
		o = i === null || i === Object.prototype || i?.constructor?.name === "Object";
	return n && o;
}
var Aw = !0,
	Ho = BigInt("-9223372036854775808"),
	ng = BigInt("9223372036854775807"),
	Am = BigInt("0"),
	oO = BigInt("8"),
	sO = BigInt("256"),
	rm =
		"This commit timestamp is unresolved: its value is assigned when the mutation commits. Read the document after the mutation completes to get its value.",
	Rw = class {
		[Symbol.toPrimitive](e) {
			if (e === "string") return this.toString();
			throw new Error(rm);
		}
		valueOf() {
			throw new Error(rm);
		}
		toJSON() {
			throw new Error(rm);
		}
		toString() {
			return "[unresolved commit timestamp]";
		}
	},
	uO = new Rw();
function Nw(e) {
	return Number.isNaN(e) || !Number.isFinite(e) || Object.is(e, -0);
}
function lO(e) {
	e < Am && (e -= Ho + Ho);
	let n = e.toString(16);
	n.length % 2 === 1 && (n = "0" + n);
	const i = new Uint8Array(new ArrayBuffer(8));
	let o = 0;
	for (const u of n.match(/.{2}/g).reverse()) (i.set([parseInt(u, 16)], o++), (e >>= oO));
	return cu(i);
}
function cO(e) {
	const n = lu(e);
	if (n.byteLength !== 8) throw new Error(`Received ${n.byteLength} bytes, expected 8 for $integer`);
	let i = Am,
		o = Am;
	for (const u of n) ((i += BigInt(u) * sO ** o), o++);
	return (i > ng && (i += Ho + Ho), i);
}
function fO(e) {
	if (e < Ho || ng < e) throw new Error(`BigInt ${e} does not fit into a 64-bit signed integer.`);
	const n = new ArrayBuffer(8);
	return (new DataView(n).setBigInt64(0, e, !0), cu(new Uint8Array(n)));
}
function dO(e) {
	const n = lu(e);
	if (n.byteLength !== 8) throw new Error(`Received ${n.byteLength} bytes, expected 8 for $integer`);
	return new DataView(n.buffer).getBigInt64(0, !0);
}
var hO = DataView.prototype.setBigInt64 ? fO : lO,
	mO = DataView.prototype.getBigInt64 ? dO : cO,
	Sb = 1024;
function Rm(e) {
	if (e.length > Sb) throw new Error(`Field name ${e} exceeds maximum field name length ${Sb}.`);
	if (e.startsWith("$")) throw new Error(`Field name ${e} starts with a '$', which is reserved.`);
	for (let n = 0; n < e.length; n += 1) {
		const i = e.charCodeAt(n);
		if (i < 32 || i >= 127)
			throw new Error(
				`Field name ${e} has invalid character '${e[n]}': Field names can only contain non-control ASCII characters`,
			);
	}
}
function Zo(e) {
	if (e === null || typeof e == "boolean" || typeof e == "number" || typeof e == "string") return e;
	if (Array.isArray(e)) return e.map((o) => Zo(o));
	if (typeof e != "object") throw new Error(`Unexpected type of ${e}`);
	const n = Object.entries(e);
	if (n.length === 1) {
		const o = n[0][0];
		if (o === "$bytes") {
			if (typeof e.$bytes != "string") throw new Error(`Malformed $bytes field on ${e}`);
			return lu(e.$bytes).buffer;
		}
		if (o === "$integer") {
			if (typeof e.$integer != "string") throw new Error(`Malformed $integer field on ${e}`);
			return mO(e.$integer);
		}
		if (o === "$float") {
			if (typeof e.$float != "string") throw new Error(`Malformed $float field on ${e}`);
			const u = lu(e.$float);
			if (u.byteLength !== 8) throw new Error(`Received ${u.byteLength} bytes, expected 8 for $float`);
			const l = new DataView(u.buffer).getFloat64(0, Aw);
			if (!Nw(l)) throw new Error(`Float ${l} should be encoded as a number`);
			return l;
		}
		if (o === "$commitTs") {
			if (e.$commitTs !== null) throw new Error(`Malformed $commitTs field on ${e}`);
			return uO;
		}
		if (o === "$set") throw new Error("Received a Set which is no longer supported as a Convex type.");
		if (o === "$map") throw new Error("Received a Map which is no longer supported as a Convex type.");
	}
	const i = {};
	for (const [o, u] of Object.entries(e)) (Rm(o), (i[o] = Zo(u)));
	return i;
}
var gO = 16384;
function Bo(e) {
	const n = JSON.stringify(e, (i, o) =>
		o === void 0
			? "undefined"
			: typeof o == "function"
				? "[Function]"
				: typeof o == "symbol"
					? String(o)
					: typeof o == "bigint"
						? `${o.toString()}n`
						: o,
	);
	if (n.length > gO) {
		const i = "[...truncated]";
		let o = 16370;
		const u = n.codePointAt(o - 1);
		return (u !== void 0 && u > 65535 && (o -= 1), n.substring(0, o) + i);
	}
	return n;
}
function Dc(e, n, i, o) {
	if (e === void 0) {
		const f = i && ` (present at path ${i} in original object ${Bo(n)})`;
		throw new Error(
			`undefined is not a valid Convex value${f}. To learn about Convex's supported types, see https://docs.convex.dev/using/types.`,
		);
	}
	if (e === null) return e;
	if (typeof e == "bigint") {
		if (e < Ho || ng < e) throw new Error(`BigInt ${e} does not fit into a 64-bit signed integer.`);
		return { $integer: hO(e) };
	}
	if (typeof e == "number")
		if (Nw(e)) {
			const f = new ArrayBuffer(8);
			return (new DataView(f).setFloat64(0, e, Aw), { $float: cu(new Uint8Array(f)) });
		} else return e;
	if (typeof e == "boolean" || typeof e == "string") return e;
	if (e instanceof ArrayBuffer) return { $bytes: cu(new Uint8Array(e)) };
	if (e instanceof Rw) return { $commitTs: null };
	if (Array.isArray(e)) return e.map((f, h) => Dc(f, n, i + `[${h}]`, !1));
	if (e instanceof Set) throw new Error(im(i, "Set", [...e], n));
	if (e instanceof Map) throw new Error(im(i, "Map", [...e], n));
	if (!Ow(e)) {
		const f = e?.constructor?.name,
			h = f ? `${f} ` : "";
		throw new Error(im(i, h, e, n));
	}
	const u = {},
		l = Object.entries(e);
	l.sort(([f, h], [m, g]) => (f === m ? 0 : f < m ? -1 : 1));
	for (const [f, h] of l)
		h !== void 0 ? (Rm(f), (u[f] = Dc(h, n, i + `.${f}`, !1))) : o && (Rm(f), (u[f] = vO(h, n, i + `.${f}`)));
	return u;
}
function im(e, n, i, o) {
	return e
		? `${n}${Bo(i)} is not a supported Convex type (present at path ${e} in original object ${Bo(o)}). To learn about Convex's supported types, see https://docs.convex.dev/using/types.`
		: `${n}${Bo(i)} is not a supported Convex type.`;
}
function vO(e, n, i) {
	if (e === void 0) return { $undefined: null };
	if (n === void 0) throw new Error(`Programming error. Current value is ${Bo(e)} but original value is undefined`);
	return Dc(e, n, i, !1);
}
function gr(e) {
	return Dc(e, e, "", !1);
}
var yO = Object.defineProperty,
	pO = (e, n, i) => (n in e ? yO(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	bt = (e, n, i) => pO(e, typeof n != "symbol" ? n + "" : n, i),
	bO = "https://docs.convex.dev/error#undefined-validator";
function fu(e, n) {
	const i = n !== void 0 ? ` for field "${n}"` : "";
	throw new Error(
		`A validator is undefined${i} in ${e}. This is often caused by circular imports. See ${bO} for details.`,
	);
}
var In = class {
		constructor({ isOptional: e }) {
			(bt(this, "type"),
				bt(this, "fieldPaths"),
				bt(this, "isOptional"),
				bt(this, "isConvexValidator"),
				(this.isOptional = e),
				(this.isConvexValidator = !0));
		}
	},
	SO = class Mw extends In {
		constructor({ isOptional: n, tableName: i }) {
			if ((super({ isOptional: n }), bt(this, "tableName"), bt(this, "kind", "id"), typeof i != "string"))
				throw new Error("v.id(tableName) requires a string");
			this.tableName = i;
		}
		get json() {
			return { type: "id", tableName: this.tableName };
		}
		optional() {
			return new Mw({ isOptional: "optional", tableName: this.tableName });
		}
		asOptional() {
			return this.optional();
		}
	},
	wb = class Dw extends In {
		constructor() {
			(super(...arguments), bt(this, "kind", "float64"));
		}
		get json() {
			return { type: "number" };
		}
		optional() {
			return new Dw({ isOptional: "optional" });
		}
		asOptional() {
			return this.optional();
		}
	},
	Eb = class zw extends In {
		constructor() {
			(super(...arguments), bt(this, "kind", "int64"));
		}
		get json() {
			return { type: "bigint" };
		}
		optional() {
			return new zw({ isOptional: "optional" });
		}
		asOptional() {
			return this.optional();
		}
	},
	wO = class Iw extends In {
		constructor() {
			(super(...arguments), bt(this, "kind", "commitTs"));
		}
		get json() {
			return { type: this.kind };
		}
		optional() {
			return new Iw({ isOptional: "optional" });
		}
		asOptional() {
			return this.optional();
		}
	},
	EO = class kw extends In {
		constructor() {
			(super(...arguments), bt(this, "kind", "boolean"));
		}
		get json() {
			return { type: this.kind };
		}
		optional() {
			return new kw({ isOptional: "optional" });
		}
		asOptional() {
			return this.optional();
		}
	},
	_O = class jw extends In {
		constructor() {
			(super(...arguments), bt(this, "kind", "bytes"));
		}
		get json() {
			return { type: this.kind };
		}
		optional() {
			return new jw({ isOptional: "optional" });
		}
		asOptional() {
			return this.optional();
		}
	},
	CO = class qw extends In {
		constructor() {
			(super(...arguments), bt(this, "kind", "string"));
		}
		get json() {
			return { type: this.kind };
		}
		optional() {
			return new qw({ isOptional: "optional" });
		}
		asOptional() {
			return this.optional();
		}
	},
	TO = class Lw extends In {
		constructor() {
			(super(...arguments), bt(this, "kind", "null"));
		}
		get json() {
			return { type: this.kind };
		}
		optional() {
			return new Lw({ isOptional: "optional" });
		}
		asOptional() {
			return this.optional();
		}
	},
	xO = class Uw extends In {
		constructor() {
			(super(...arguments), bt(this, "kind", "any"));
		}
		get json() {
			return { type: this.kind };
		}
		optional() {
			return new Uw({ isOptional: "optional" });
		}
		asOptional() {
			return this.optional();
		}
	},
	OO = class qo extends In {
		constructor({ isOptional: n, fields: i }) {
			(super({ isOptional: n }),
				bt(this, "fields"),
				bt(this, "kind", "object"),
				globalThis.Object.entries(i).forEach(([o, u]) => {
					if ((u === void 0 && fu("v.object()", o), !u.isConvexValidator))
						throw new Error("v.object() entries must be validators");
				}),
				(this.fields = i));
		}
		get json() {
			return {
				type: this.kind,
				value: globalThis.Object.fromEntries(
					globalThis.Object.entries(this.fields).map(([n, i]) => [
						n,
						{ fieldType: i.json, optional: i.isOptional === "optional" },
					]),
				),
			};
		}
		optional() {
			return new qo({ isOptional: "optional", fields: this.fields });
		}
		asOptional() {
			return this.optional();
		}
		omit(...n) {
			const i = { ...this.fields };
			for (const o of n) delete i[o];
			return new qo({ isOptional: this.isOptional, fields: i });
		}
		pick(...n) {
			const i = {};
			for (const o of n) i[o] = this.fields[o];
			return new qo({ isOptional: this.isOptional, fields: i });
		}
		partial() {
			const n = {};
			for (const [i, o] of globalThis.Object.entries(this.fields)) n[i] = o.asOptional();
			return new qo({ isOptional: this.isOptional, fields: n });
		}
		extend(n) {
			return new qo({ isOptional: this.isOptional, fields: { ...this.fields, ...n } });
		}
	},
	AO = class Vw extends In {
		constructor({ isOptional: n, value: i }) {
			if (
				(super({ isOptional: n }),
				bt(this, "value"),
				bt(this, "kind", "literal"),
				typeof i != "string" && typeof i != "boolean" && typeof i != "number" && typeof i != "bigint")
			)
				throw new Error("v.literal(value) must be a string, number, or boolean");
			this.value = i;
		}
		get json() {
			return { type: this.kind, value: gr(this.value) };
		}
		optional() {
			return new Vw({ isOptional: "optional", value: this.value });
		}
		asOptional() {
			return this.optional();
		}
	},
	RO = class Bw extends In {
		constructor({ isOptional: n, element: i }) {
			(super({ isOptional: n }),
				bt(this, "element"),
				bt(this, "kind", "array"),
				i === void 0 && fu("v.array()"),
				(this.element = i));
		}
		get json() {
			return { type: this.kind, value: this.element.json };
		}
		optional() {
			return new Bw({ isOptional: "optional", element: this.element });
		}
		asOptional() {
			return this.optional();
		}
	},
	NO = class Pw extends In {
		constructor({ isOptional: n, key: i, value: o }) {
			if (
				(super({ isOptional: n }),
				bt(this, "key"),
				bt(this, "value"),
				bt(this, "kind", "record"),
				i === void 0 && fu("v.record()", "key"),
				o === void 0 && fu("v.record()", "value"),
				i.isOptional === "optional")
			)
				throw new Error("Record validator cannot have optional keys");
			if (o.isOptional === "optional") throw new Error("Record validator cannot have optional values");
			if (!i.isConvexValidator || !o.isConvexValidator)
				throw new Error("Key and value of v.record() must be validators");
			((this.key = i), (this.value = o));
		}
		get json() {
			return { type: this.kind, keys: this.key.json, values: { fieldType: this.value.json, optional: !1 } };
		}
		optional() {
			return new Pw({ isOptional: "optional", key: this.key, value: this.value });
		}
		asOptional() {
			return this.optional();
		}
	},
	MO = class $w extends In {
		constructor({ isOptional: n, members: i }) {
			(super({ isOptional: n }),
				bt(this, "members"),
				bt(this, "kind", "union"),
				i.forEach((o, u) => {
					if ((o === void 0 && fu("v.union()", `member at index ${u}`), !o.isConvexValidator))
						throw new Error("All members of v.union() must be validators");
				}),
				(this.members = i));
		}
		get json() {
			return { type: this.kind, value: this.members.map((n) => n.json) };
		}
		optional() {
			return new $w({ isOptional: "optional", members: this.members });
		}
		asOptional() {
			return this.optional();
		}
	},
	be = {
		id: (e) => new SO({ isOptional: "required", tableName: e }),
		null: () => new TO({ isOptional: "required" }),
		number: () => new wb({ isOptional: "required" }),
		float64: () => new wb({ isOptional: "required" }),
		bigint: () => new Eb({ isOptional: "required" }),
		int64: () => new Eb({ isOptional: "required" }),
		commitTs: () => new wO({ isOptional: "required" }),
		boolean: () => new EO({ isOptional: "required" }),
		string: () => new CO({ isOptional: "required" }),
		bytes: () => new _O({ isOptional: "required" }),
		literal: (e) => new AO({ isOptional: "required", value: e }),
		array: (e) => new RO({ isOptional: "required", element: e }),
		object: (e) => new OO({ isOptional: "required", fields: e }),
		record: (e, n) => new NO({ isOptional: "required", key: e, value: n }),
		union: (...e) => new MO({ isOptional: "required", members: e }),
		any: () => new xO({ isOptional: "required" }),
		optional: (e) => e.asOptional(),
		nullable: (e) => be.union(e, be.null()),
	},
	DO = Object.defineProperty,
	zO = (e, n, i) => (n in e ? DO(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	am = (e, n, i) => zO(e, typeof n != "symbol" ? n + "" : n, i),
	_b,
	Cb,
	IO = Symbol.for("ConvexError"),
	Nm = class extends ((Cb = Error), (_b = IO), Cb) {
		constructor(e) {
			(super(typeof e == "string" ? e : Bo(e)),
				am(this, "name", "ConvexError"),
				am(this, "data"),
				am(this, _b, !0),
				(this.data = e));
		}
	},
	Tb = "1.47.0",
	kO = Object.defineProperty,
	jO = (e, n, i) => (n in e ? kO(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	xb = (e, n, i) => jO(e, typeof n != "symbol" ? n + "" : n, i),
	qO = "color:rgb(0, 145, 255)";
function Hw(e) {
	switch (e) {
		case "query":
			return "Q";
		case "mutation":
			return "M";
		case "action":
			return "A";
		case "any":
			return "?";
	}
}
var Zw = class {
	constructor(e) {
		(xb(this, "_onLogLineFuncs"), xb(this, "_verbose"), (this._onLogLineFuncs = {}), (this._verbose = e.verbose));
	}
	addLogLineListener(e) {
		let n = Math.random().toString(36).substring(2, 15);
		for (let i = 0; i < 10 && this._onLogLineFuncs[n] !== void 0; i++) n = Math.random().toString(36).substring(2, 15);
		return (
			(this._onLogLineFuncs[n] = e),
			() => {
				delete this._onLogLineFuncs[n];
			}
		);
	}
	logVerbose(...e) {
		if (this._verbose)
			for (const n of Object.values(this._onLogLineFuncs)) n("debug", `${new Date().toISOString()}`, ...e);
	}
	log(...e) {
		for (const n of Object.values(this._onLogLineFuncs)) n("info", ...e);
	}
	warn(...e) {
		for (const n of Object.values(this._onLogLineFuncs)) n("warn", ...e);
	}
	error(...e) {
		for (const n of Object.values(this._onLogLineFuncs)) n("error", ...e);
	}
};
function Fw(e) {
	const n = new Zw(e);
	return (
		n.addLogLineListener((i, ...o) => {
			switch (i) {
				case "debug":
					console.debug(...o);
					break;
				case "info":
					console.log(...o);
					break;
				case "warn":
					console.warn(...o);
					break;
				case "error":
					console.error(...o);
					break;
				default:
					console.log(...o);
			}
		}),
		n
	);
}
function Qw(e) {
	return new Zw(e);
}
function zc(e, n, i, o, u) {
	const l = Hw(i);
	if ((typeof u == "object" && (u = `ConvexError ${JSON.stringify(u.errorData, null, 2)}`), n === "info")) {
		const f = u.match(/^\[.*?\] /);
		if (f === null) {
			e.error(`[CONVEX ${l}(${o})] Could not parse console.log`);
			return;
		}
		const h = u.slice(1, f[0].length - 2),
			m = u.slice(f[0].length);
		e.log(`%c[CONVEX ${l}(${o})] [${h}]`, qO, m);
	} else e.error(`[CONVEX ${l}(${o})] ${u}`);
}
function LO(e, n) {
	const i = `[CONVEX FATAL ERROR] ${n}`;
	return (e.error(i), new Error(i));
}
function Vo(e, n, i) {
	return `[CONVEX ${Hw(e)}(${n})] ${i.errorMessage}
  Called by client`;
}
function Mm(e, n) {
	return ((n.data = e.errorData), n);
}
function Ia(e) {
	const n = e.split(":");
	let i, o;
	return (
		n.length === 1 ? ((i = n[0]), (o = "default")) : ((i = n.slice(0, n.length - 1).join(":")), (o = n[n.length - 1])),
		i.endsWith(".js") && (i = i.slice(0, -3)),
		`${i}:${o}`
	);
}
function Na(e, n) {
	return JSON.stringify({ udfPath: Ia(e), args: gr(n) });
}
function Ob(e, n, i) {
	const { initialNumItems: o, id: u } = i;
	return JSON.stringify({ type: "paginated", udfPath: Ia(e), args: gr(n), options: gr({ initialNumItems: o, id: u }) });
}
var UO = Object.defineProperty,
	VO = (e, n, i) => (n in e ? UO(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	Mr = (e, n, i) => VO(e, typeof n != "symbol" ? n + "" : n, i),
	BO = class {
		constructor() {
			(Mr(this, "nextQueryId"),
				Mr(this, "querySetVersion"),
				Mr(this, "querySet"),
				Mr(this, "queryIdToToken"),
				Mr(this, "identityVersion"),
				Mr(this, "auth"),
				Mr(this, "outstandingQueriesOlderThanRestart"),
				Mr(this, "outstandingAuthOlderThanRestart"),
				Mr(this, "paused"),
				Mr(this, "pendingQuerySetModifications"),
				(this.nextQueryId = 0),
				(this.querySetVersion = 0),
				(this.identityVersion = 0),
				(this.querySet = new Map()),
				(this.queryIdToToken = new Map()),
				(this.outstandingQueriesOlderThanRestart = new Set()),
				(this.outstandingAuthOlderThanRestart = !1),
				(this.paused = !1),
				(this.pendingQuerySetModifications = new Map()));
		}
		hasSyncedPastLastReconnect() {
			return this.outstandingQueriesOlderThanRestart.size === 0 && !this.outstandingAuthOlderThanRestart;
		}
		markAuthCompletion() {
			this.outstandingAuthOlderThanRestart = !1;
		}
		subscribe(e, n, i, o) {
			const u = Ia(e),
				l = Na(u, n),
				f = this.querySet.get(l);
			if (f !== void 0)
				return (
					(f.numSubscribers += 1),
					{ queryToken: l, modification: null, unsubscribe: () => this.removeSubscriber(l) }
				);
			{
				const h = this.nextQueryId++,
					m = { id: h, canonicalizedUdfPath: u, args: n, numSubscribers: 1, journal: i, componentPath: o };
				(this.querySet.set(l, m), this.queryIdToToken.set(h, l));
				const g = this.querySetVersion,
					p = this.querySetVersion + 1,
					b = { type: "Add", queryId: h, udfPath: u, args: [gr(n)], journal: i, componentPath: o };
				return (
					this.paused ? this.pendingQuerySetModifications.set(h, b) : (this.querySetVersion = p),
					{
						queryToken: l,
						modification: { type: "ModifyQuerySet", baseVersion: g, newVersion: p, modifications: [b] },
						unsubscribe: () => this.removeSubscriber(l),
					}
				);
			}
		}
		transition(e) {
			for (const n of e.modifications)
				switch (n.type) {
					case "QueryUpdated":
					case "QueryFailed": {
						this.outstandingQueriesOlderThanRestart.delete(n.queryId);
						const i = n.journal;
						if (i !== void 0) {
							const o = this.queryIdToToken.get(n.queryId);
							o !== void 0 && (this.querySet.get(o).journal = i);
						}
						break;
					}
					case "QueryRemoved":
						this.outstandingQueriesOlderThanRestart.delete(n.queryId);
						break;
					default:
						throw new Error(`Invalid modification ${n.type}`);
				}
		}
		queryId(e, n) {
			const i = Ia(e),
				o = Na(i, n),
				u = this.querySet.get(o);
			return u !== void 0 ? u.id : null;
		}
		isCurrentOrNewerAuthVersion(e) {
			return e >= this.identityVersion;
		}
		getAuth() {
			return this.auth;
		}
		setAuth(e) {
			this.auth = { tokenType: "User", value: e };
			const n = this.identityVersion;
			return (this.paused || (this.identityVersion = n + 1), { type: "Authenticate", baseVersion: n, ...this.auth });
		}
		setAdminAuth(e, n) {
			const i = { tokenType: "Admin", value: e, impersonating: n };
			this.auth = i;
			const o = this.identityVersion;
			return (this.paused || (this.identityVersion = o + 1), { type: "Authenticate", baseVersion: o, ...i });
		}
		clearAuth() {
			((this.auth = void 0), this.markAuthCompletion());
			const e = this.identityVersion;
			return (
				this.paused || (this.identityVersion = e + 1),
				{ type: "Authenticate", tokenType: "None", baseVersion: e }
			);
		}
		hasAuth() {
			return !!this.auth;
		}
		isNewAuth(e) {
			return this.auth?.value !== e;
		}
		queryPath(e) {
			const n = this.queryIdToToken.get(e);
			return n ? this.querySet.get(n).canonicalizedUdfPath : null;
		}
		queryArgs(e) {
			const n = this.queryIdToToken.get(e);
			return n ? this.querySet.get(n).args : null;
		}
		queryToken(e) {
			return this.queryIdToToken.get(e) ?? null;
		}
		queryJournal(e) {
			return this.querySet.get(e)?.journal;
		}
		restart() {
			(this.unpause(), this.outstandingQueriesOlderThanRestart.clear());
			const e = [];
			for (const o of this.querySet.values()) {
				const u = {
					type: "Add",
					queryId: o.id,
					udfPath: o.canonicalizedUdfPath,
					args: [gr(o.args)],
					journal: o.journal,
					componentPath: o.componentPath,
				};
				(e.push(u), this.outstandingQueriesOlderThanRestart.add(o.id));
			}
			this.querySetVersion = 1;
			const n = { type: "ModifyQuerySet", baseVersion: 0, newVersion: 1, modifications: e };
			if (!this.auth) return ((this.identityVersion = 0), [n, void 0]);
			this.outstandingAuthOlderThanRestart = !0;
			const i = { type: "Authenticate", baseVersion: 0, ...this.auth };
			return ((this.identityVersion = 1), [n, i]);
		}
		pause() {
			this.paused = !0;
		}
		resume() {
			const e =
					this.pendingQuerySetModifications.size > 0
						? {
								type: "ModifyQuerySet",
								baseVersion: this.querySetVersion,
								newVersion: ++this.querySetVersion,
								modifications: Array.from(this.pendingQuerySetModifications.values()),
							}
						: void 0,
				n = this.auth !== void 0 ? { type: "Authenticate", baseVersion: this.identityVersion++, ...this.auth } : void 0;
			return (this.unpause(), [e, n]);
		}
		unpause() {
			((this.paused = !1), this.pendingQuerySetModifications.clear());
		}
		removeSubscriber(e) {
			const n = this.querySet.get(e);
			if (n.numSubscribers > 1) return ((n.numSubscribers -= 1), null);
			{
				(this.querySet.delete(e),
					this.queryIdToToken.delete(n.id),
					this.outstandingQueriesOlderThanRestart.delete(n.id));
				const i = this.querySetVersion,
					o = this.querySetVersion + 1,
					u = { type: "Remove", queryId: n.id };
				return (
					this.paused
						? this.pendingQuerySetModifications.has(n.id)
							? this.pendingQuerySetModifications.delete(n.id)
							: this.pendingQuerySetModifications.set(n.id, u)
						: (this.querySetVersion = o),
					{ type: "ModifyQuerySet", baseVersion: i, newVersion: o, modifications: [u] }
				);
			}
		}
	},
	PO = Object.defineProperty,
	$O = (e, n, i) => (n in e ? PO(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	dc = (e, n, i) => $O(e, typeof n != "symbol" ? n + "" : n, i),
	HO = class {
		constructor(e, n) {
			((this.logger = e),
				(this.markConnectionStateDirty = n),
				dc(this, "inflightRequests"),
				dc(this, "requestsOlderThanRestart"),
				dc(this, "inflightMutationsCount", 0),
				dc(this, "inflightActionsCount", 0),
				(this.inflightRequests = new Map()),
				(this.requestsOlderThanRestart = new Set()));
		}
		request(e, n) {
			const i = new Promise((o) => {
				const u = n ? "Requested" : "NotSent";
				(this.inflightRequests.set(e.requestId, {
					message: e,
					status: { status: u, requestedAt: new Date(), onResult: o },
				}),
					e.type === "Mutation" ? this.inflightMutationsCount++ : e.type === "Action" && this.inflightActionsCount++);
			});
			return (this.markConnectionStateDirty(), i);
		}
		onResponse(e) {
			const n = this.inflightRequests.get(e.requestId);
			if (n === void 0 || n.status.status === "Completed") return null;
			const i = n.message.type === "Mutation" ? "mutation" : "action",
				o = n.message.udfPath;
			for (const h of e.logLines) zc(this.logger, "info", i, o, h);
			const u = n.status;
			let l, f;
			if (e.success) ((l = { success: !0, logLines: e.logLines, value: Zo(e.result) }), (f = () => u.onResult(l)));
			else {
				const h = e.result,
					{ errorData: m } = e;
				(zc(this.logger, "error", i, o, h),
					(l = { success: !1, errorMessage: h, errorData: m !== void 0 ? Zo(m) : void 0, logLines: e.logLines }),
					(f = () => u.onResult(l)));
			}
			return e.type === "ActionResponse" || !e.success
				? (f(),
					this.inflightRequests.delete(e.requestId),
					this.requestsOlderThanRestart.delete(e.requestId),
					n.message.type === "Action"
						? this.inflightActionsCount--
						: n.message.type === "Mutation" && this.inflightMutationsCount--,
					this.markConnectionStateDirty(),
					{ requestId: e.requestId, result: l })
				: ((n.status = { status: "Completed", result: l, ts: e.ts, onResolve: f }), null);
		}
		removeCompleted(e) {
			const n = new Map();
			for (const [i, o] of this.inflightRequests.entries()) {
				const u = o.status;
				u.status === "Completed" &&
					u.ts.lessThanOrEqual(e) &&
					(u.onResolve(),
					n.set(i, u.result),
					o.message.type === "Mutation"
						? this.inflightMutationsCount--
						: o.message.type === "Action" && this.inflightActionsCount--,
					this.inflightRequests.delete(i),
					this.requestsOlderThanRestart.delete(i));
			}
			return (n.size > 0 && this.markConnectionStateDirty(), n);
		}
		restart() {
			this.requestsOlderThanRestart = new Set(this.inflightRequests.keys());
			const e = [];
			for (const [n, i] of this.inflightRequests) {
				if (i.status.status === "NotSent") {
					((i.status.status = "Requested"), e.push(i.message));
					continue;
				}
				if (i.message.type === "Mutation") e.push(i.message);
				else if (i.message.type === "Action") {
					if (
						(this.inflightRequests.delete(n),
						this.requestsOlderThanRestart.delete(n),
						this.inflightActionsCount--,
						i.status.status === "Completed")
					)
						throw new Error("Action should never be in 'Completed' state");
					i.status.onResult({ success: !1, errorMessage: "Connection lost while action was in flight", logLines: [] });
				}
			}
			return (this.markConnectionStateDirty(), e);
		}
		resume() {
			const e = [];
			for (const [, n] of this.inflightRequests)
				if (n.status.status === "NotSent") {
					((n.status.status = "Requested"), e.push(n.message));
					continue;
				}
			return e;
		}
		hasIncompleteRequests() {
			for (const e of this.inflightRequests.values()) if (e.status.status === "Requested") return !0;
			return !1;
		}
		hasInflightRequests() {
			return this.inflightRequests.size > 0;
		}
		hasSyncedPastLastReconnect() {
			return this.requestsOlderThanRestart.size === 0;
		}
		timeOfOldestInflightRequest() {
			if (this.inflightRequests.size === 0) return null;
			let e = Date.now();
			for (const n of this.inflightRequests.values())
				n.status.status !== "Completed" && n.status.requestedAt.getTime() < e && (e = n.status.requestedAt.getTime());
			return new Date(e);
		}
		inflightMutations() {
			return this.inflightMutationsCount;
		}
		inflightActions() {
			return this.inflightActionsCount;
		}
	},
	du = Symbol.for("functionName"),
	Yw = Symbol.for("toReferencePath");
function ZO(e) {
	return e[Yw] ?? null;
}
function FO(e) {
	return e.startsWith("function://");
}
function QO(e) {
	let n;
	if (typeof e == "string") FO(e) ? (n = { functionHandle: e }) : (n = { name: e });
	else if (e[du]) n = { name: e[du] };
	else {
		const i = ZO(e);
		if (!i) throw new Error(`${e} is not a functionReference`);
		n = { reference: i };
	}
	return n;
}
function yn(e) {
	const n = QO(e);
	if (n.name === void 0)
		throw n.functionHandle !== void 0
			? new Error(
					`Expected function reference like "api.file.func" or "internal.file.func", but received function handle ${n.functionHandle}`,
				)
			: n.reference !== void 0
				? new Error(
						`Expected function reference in the current component like "api.file.func" or "internal.file.func", but received reference ${n.reference}`,
					)
				: new Error(
						`Expected function reference like "api.file.func" or "internal.file.func", but received ${JSON.stringify(n)}`,
					);
	if (typeof e == "string") return e;
	const i = e[du];
	if (!i) throw new Error(`${e} is not a functionReference`);
	return i;
}
function rg(e) {
	return { [du]: e };
}
function Kw(e = []) {
	return new Proxy(
		{},
		{
			get(n, i) {
				if (typeof i == "string") return Kw([...e, i]);
				if (i === du) {
					if (e.length < 2) {
						const l = ["api", ...e].join(".");
						throw new Error(`API path is expected to be of the form \`api.moduleName.functionName\`. Found: \`${l}\``);
					}
					const o = e.slice(0, -1).join("/"),
						u = e[e.length - 1];
					return u === "default" ? o : o + ":" + u;
				} else return i === Symbol.toStringTag ? "FunctionReference" : void 0;
			},
		},
	);
}
var Gw = Kw(),
	YO = Object.defineProperty,
	KO = (e, n, i) => (n in e ? YO(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	Ic = (e, n, i) => KO(e, typeof n != "symbol" ? n + "" : n, i),
	Ab = class Dm {
		constructor(n) {
			(Ic(this, "queryResults"), Ic(this, "modifiedQueries"), (this.queryResults = n), (this.modifiedQueries = []));
		}
		getQuery(n, ...i) {
			const o = ai(i[0]),
				u = yn(n),
				l = this.queryResults.get(Na(u, o));
			if (l !== void 0) return Dm.queryValue(l.result);
		}
		getAllQueries(n) {
			const i = [],
				o = yn(n);
			for (const u of this.queryResults.values())
				u.udfPath === Ia(o) && i.push({ args: u.args, value: Dm.queryValue(u.result) });
			return i;
		}
		setQuery(n, i, o) {
			const u = ai(i),
				l = yn(n),
				f = Na(l, u);
			let h;
			o === void 0 ? (h = void 0) : (h = { success: !0, value: o, logLines: [] });
			const m = { udfPath: l, args: u, result: h };
			(this.queryResults.set(f, m), this.modifiedQueries.push(f));
		}
		static queryValue(n) {
			if (n !== void 0) return n.success ? n.value : void 0;
		}
	},
	GO = class {
		constructor() {
			(Ic(this, "queryResults"),
				Ic(this, "optimisticUpdates"),
				(this.queryResults = new Map()),
				(this.optimisticUpdates = []));
		}
		ingestQueryResultsFromServer(e, n) {
			this.optimisticUpdates = this.optimisticUpdates.filter((l) => !n.has(l.mutationId));
			const i = this.queryResults;
			this.queryResults = new Map(e);
			const o = new Ab(this.queryResults);
			for (const l of this.optimisticUpdates) l.update(o);
			const u = [];
			for (const [l, f] of this.queryResults) {
				const h = i.get(l);
				(h === void 0 || h.result !== f.result) && u.push(l);
			}
			return u;
		}
		applyOptimisticUpdate(e, n) {
			this.optimisticUpdates.push({ update: e, mutationId: n });
			const i = new Ab(this.queryResults);
			return (e(i), i.modifiedQueries);
		}
		rawQueryResult(e) {
			const n = this.queryResults.get(e);
			if (n !== void 0) return n.result;
		}
		queryResult(e) {
			const n = this.queryResults.get(e);
			if (n === void 0) return;
			const i = n.result;
			if (i !== void 0) {
				if (i.success) return i.value;
				throw i.errorData !== void 0 ? Mm(i, new Nm(Vo("query", n.udfPath, i))) : new Error(Vo("query", n.udfPath, i));
			}
		}
		hasQueryResult(e) {
			return this.queryResults.get(e) !== void 0;
		}
		queryLogs(e) {
			return this.queryResults.get(e)?.result?.logLines;
		}
	},
	XO = Object.defineProperty,
	JO = (e, n, i) => (n in e ? XO(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	om = (e, n, i) => JO(e, typeof n != "symbol" ? n + "" : n, i),
	wu = class ri {
		constructor(n, i) {
			(om(this, "low"),
				om(this, "high"),
				om(this, "__isUnsignedLong__"),
				(this.low = n | 0),
				(this.high = i | 0),
				(this.__isUnsignedLong__ = !0));
		}
		static isLong(n) {
			return (n && n.__isUnsignedLong__) === !0;
		}
		static fromBytesLE(n) {
			return new ri(n[0] | (n[1] << 8) | (n[2] << 16) | (n[3] << 24), n[4] | (n[5] << 8) | (n[6] << 16) | (n[7] << 24));
		}
		toBytesLE() {
			const n = this.high,
				i = this.low;
			return [
				i & 255,
				(i >>> 8) & 255,
				(i >>> 16) & 255,
				i >>> 24,
				n & 255,
				(n >>> 8) & 255,
				(n >>> 16) & 255,
				n >>> 24,
			];
		}
		static fromNumber(n) {
			return isNaN(n) || n < 0 ? Rb : n >= WO ? eA : new ri((n % au) | 0, (n / au) | 0);
		}
		toString() {
			return (BigInt(this.high) * BigInt(au) + BigInt(this.low)).toString();
		}
		equals(n) {
			return (
				ri.isLong(n) || (n = ri.fromValue(n)),
				this.high >>> 31 === 1 && n.high >>> 31 === 1 ? !1 : this.high === n.high && this.low === n.low
			);
		}
		notEquals(n) {
			return !this.equals(n);
		}
		comp(n) {
			return (
				ri.isLong(n) || (n = ri.fromValue(n)),
				this.equals(n)
					? 0
					: n.high >>> 0 > this.high >>> 0 || (n.high === this.high && n.low >>> 0 > this.low >>> 0)
						? -1
						: 1
			);
		}
		lessThanOrEqual(n) {
			return this.comp(n) <= 0;
		}
		static fromValue(n) {
			return typeof n == "number" ? ri.fromNumber(n) : new ri(n.low, n.high);
		}
	},
	Rb = new wu(0, 0),
	Nb = 65536,
	au = Nb * Nb,
	WO = au * au,
	eA = new wu(-1, -1),
	tA = Object.defineProperty,
	nA = (e, n, i) => (n in e ? tA(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	hc = (e, n, i) => nA(e, typeof n != "symbol" ? n + "" : n, i),
	Mb = class {
		constructor(e, n) {
			(hc(this, "version"),
				hc(this, "remoteQuerySet"),
				hc(this, "queryPath"),
				hc(this, "logger"),
				(this.version = { querySet: 0, ts: wu.fromNumber(0), identity: 0 }),
				(this.remoteQuerySet = new Map()),
				(this.queryPath = e),
				(this.logger = n));
		}
		transition(e) {
			const n = e.startVersion;
			if (
				this.version.querySet !== n.querySet ||
				this.version.ts.notEquals(n.ts) ||
				this.version.identity !== n.identity
			)
				throw new Error(
					`Invalid start version: ${n.ts.toString()}:${n.querySet}:${n.identity}, transitioning from ${this.version.ts.toString()}:${this.version.querySet}:${this.version.identity}`,
				);
			for (const i of e.modifications)
				switch (i.type) {
					case "QueryUpdated": {
						const o = this.queryPath(i.queryId);
						if (o) for (const l of i.logLines) zc(this.logger, "info", "query", o, l);
						const u = Zo(i.value ?? null);
						this.remoteQuerySet.set(i.queryId, { success: !0, value: u, logLines: i.logLines });
						break;
					}
					case "QueryFailed": {
						const o = this.queryPath(i.queryId);
						if (o) for (const l of i.logLines) zc(this.logger, "info", "query", o, l);
						const { errorData: u } = i;
						this.remoteQuerySet.set(i.queryId, {
							success: !1,
							errorMessage: i.errorMessage,
							errorData: u !== void 0 ? Zo(u) : void 0,
							logLines: i.logLines,
						});
						break;
					}
					case "QueryRemoved":
						this.remoteQuerySet.delete(i.queryId);
						break;
					default:
						throw new Error(`Invalid modification ${i.type}`);
				}
			this.version = e.endVersion;
		}
		remoteQueryResults() {
			return this.remoteQuerySet;
		}
		timestamp() {
			return this.version.ts;
		}
	};
function sm(e) {
	const n = lu(e);
	return wu.fromBytesLE(Array.from(n));
}
function rA(e) {
	const n = new Uint8Array(e.toBytesLE());
	return cu(n);
}
function Db(e) {
	switch (e.type) {
		case "FatalError":
		case "AuthError":
		case "ActionResponse":
		case "TransitionChunk":
		case "Ping":
			return { ...e };
		case "MutationResponse":
			return e.success ? { ...e, ts: sm(e.ts) } : { ...e };
		case "Transition":
			return {
				...e,
				startVersion: { ...e.startVersion, ts: sm(e.startVersion.ts) },
				endVersion: { ...e.endVersion, ts: sm(e.endVersion.ts) },
			};
	}
}
function iA(e) {
	switch (e.type) {
		case "Authenticate":
		case "ModifyQuerySet":
		case "Mutation":
		case "Action":
		case "Event":
			return { ...e };
		case "Connect":
			return e.maxObservedTimestamp !== void 0
				? { ...e, maxObservedTimestamp: rA(e.maxObservedTimestamp) }
				: { ...e, maxObservedTimestamp: void 0 };
	}
}
var aA = Object.defineProperty,
	oA = (e, n, i) => (n in e ? aA(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	Pt = (e, n, i) => oA(e, typeof n != "symbol" ? n + "" : n, i),
	sA = 1e3,
	uA = 1001,
	lA = 1005,
	cA = 4040,
	Tc;
function Lo() {
	return (
		Tc === void 0 && (Tc = Date.now()),
		typeof performance > "u" || !performance.now ? Date.now() : Math.round(Tc + performance.now())
	);
}
function zb() {
	return `t=${Math.round((Lo() - Tc) / 100) / 10}s`;
}
var Xw = {
	InternalServerError: { timeout: 1e3 },
	SubscriptionsWorkerFullError: { timeout: 3e3 },
	TooManyConcurrentRequests: { timeout: 3e3 },
	CommitterFullError: { timeout: 3e3 },
	AwsTooManyRequestsException: { timeout: 3e3 },
	ExecuteFullError: { timeout: 3e3 },
	SystemTimeoutError: { timeout: 3e3 },
	ExpiredInQueue: { timeout: 3e3 },
	VectorIndexesUnavailable: { timeout: 1e3 },
	SearchIndexesUnavailable: { timeout: 1e3 },
	TableSummariesUnavailable: { timeout: 1e3 },
	VectorIndexTooLarge: { timeout: 3e3 },
	SearchIndexTooLarge: { timeout: 3e3 },
	TooManyWritesInTimePeriod: { timeout: 3e3 },
};
function fA(e) {
	if (e === void 0) return "Unknown";
	for (const n of Object.keys(Xw)) if (e.startsWith(n)) return n;
	return "Unknown";
}
var dA = class {
	constructor(e, n, i, o, u, l) {
		((this.markConnectionStateDirty = u),
			(this.debug = l),
			Pt(this, "socket"),
			Pt(this, "connectionCount"),
			Pt(this, "_hasEverConnected", !1),
			Pt(this, "lastCloseReason"),
			Pt(this, "transitionChunkBuffer", null),
			Pt(this, "defaultInitialBackoff"),
			Pt(this, "maxBackoff"),
			Pt(this, "retries"),
			Pt(this, "serverInactivityThreshold"),
			Pt(this, "reconnectDueToServerInactivityTimeout"),
			Pt(this, "scheduledReconnect", null),
			Pt(this, "networkOnlineHandler", null),
			Pt(this, "pendingNetworkRecoveryInfo", null),
			Pt(this, "uri"),
			Pt(this, "onOpen"),
			Pt(this, "onResume"),
			Pt(this, "onMessage"),
			Pt(this, "webSocketConstructor"),
			Pt(this, "logger"),
			Pt(this, "onServerDisconnectError"),
			(this.webSocketConstructor = i),
			(this.socket = { state: "disconnected" }),
			(this.connectionCount = 0),
			(this.lastCloseReason = "InitialConnect"),
			(this.defaultInitialBackoff = 1e3),
			(this.maxBackoff = 16e3),
			(this.retries = 0),
			(this.serverInactivityThreshold = 6e4),
			(this.reconnectDueToServerInactivityTimeout = null),
			(this.uri = e),
			(this.onOpen = n.onOpen),
			(this.onResume = n.onResume),
			(this.onMessage = n.onMessage),
			(this.onServerDisconnectError = n.onServerDisconnectError),
			(this.logger = o),
			this.setupNetworkListener(),
			this.connect());
	}
	setSocketState(e) {
		((this.socket = e),
			this._logVerbose(
				`socket state changed: ${this.socket.state}, paused: ${"paused" in this.socket ? this.socket.paused : void 0}`,
			),
			this.markConnectionStateDirty());
	}
	setupNetworkListener() {
		typeof window > "u" ||
			typeof window.addEventListener != "function" ||
			(this.networkOnlineHandler === null &&
				((this.networkOnlineHandler = () => {
					(this._logVerbose("network online event detected"), this.tryReconnectImmediately());
				}),
				window.addEventListener("online", this.networkOnlineHandler),
				this._logVerbose("network online event listener registered")));
	}
	cleanupNetworkListener() {
		this.networkOnlineHandler &&
			typeof window < "u" &&
			typeof window.removeEventListener == "function" &&
			(window.removeEventListener("online", this.networkOnlineHandler),
			(this.networkOnlineHandler = null),
			this._logVerbose("network online event listener removed"));
	}
	assembleTransition(e) {
		if (
			e.partNumber < 0 ||
			e.partNumber >= e.totalParts ||
			e.totalParts === 0 ||
			(this.transitionChunkBuffer &&
				(this.transitionChunkBuffer.totalParts !== e.totalParts ||
					this.transitionChunkBuffer.transitionId !== e.transitionId))
		)
			throw ((this.transitionChunkBuffer = null), new Error("Invalid TransitionChunk"));
		if (
			(this.transitionChunkBuffer === null &&
				(this.transitionChunkBuffer = { chunks: [], totalParts: e.totalParts, transitionId: e.transitionId }),
			e.partNumber !== this.transitionChunkBuffer.chunks.length)
		) {
			const n = this.transitionChunkBuffer.chunks.length;
			throw (
				(this.transitionChunkBuffer = null),
				new Error(`TransitionChunk received out of order: expected part ${n}, got ${e.partNumber}`)
			);
		}
		if ((this.transitionChunkBuffer.chunks.push(e.chunk), this.transitionChunkBuffer.chunks.length === e.totalParts)) {
			const n = this.transitionChunkBuffer.chunks.join("");
			this.transitionChunkBuffer = null;
			const i = Db(JSON.parse(n));
			if (i.type !== "Transition") throw new Error(`Expected Transition, got ${i.type} after assembling chunks`);
			return i;
		}
		return null;
	}
	connect() {
		if (this.socket.state === "terminated") return;
		if (this.socket.state !== "disconnected" && this.socket.state !== "stopped")
			throw new Error("Didn't start connection from disconnected state: " + this.socket.state);
		const e = new this.webSocketConstructor(this.uri);
		(this._logVerbose("constructed WebSocket"),
			this.setSocketState({ state: "connecting", ws: e, paused: "no" }),
			this.resetServerInactivityTimeout(),
			(e.onopen = () => {
				if ((this.logger.logVerbose("begin ws.onopen"), this.socket.state !== "connecting"))
					throw new Error("onopen called with socket not in connecting state");
				if (
					(this.setSocketState({
						state: "ready",
						ws: e,
						paused: this.socket.paused === "yes" ? "uninitialized" : "no",
					}),
					this.resetServerInactivityTimeout(),
					this.socket.paused === "no" &&
						((this._hasEverConnected = !0),
						this.onOpen({
							connectionCount: this.connectionCount,
							lastCloseReason: this.lastCloseReason,
							clientTs: Lo(),
						})),
					this.lastCloseReason !== "InitialConnect" &&
						(this.lastCloseReason
							? this.logger.log("WebSocket reconnected at", zb(), "after disconnect due to", this.lastCloseReason)
							: this.logger.log("WebSocket reconnected at", zb())),
					(this.connectionCount += 1),
					(this.lastCloseReason = null),
					this.pendingNetworkRecoveryInfo !== null)
				) {
					const { timeSavedMs: n } = this.pendingNetworkRecoveryInfo;
					((this.pendingNetworkRecoveryInfo = null),
						this.sendMessage({ type: "Event", eventType: "NetworkRecoveryReconnect", event: { timeSavedMs: n } }),
						this.logger.log(`Network recovery reconnect saved ~${Math.round(n / 1e3)}s of waiting`));
				}
			}),
			(e.onerror = (n) => {
				this.transitionChunkBuffer = null;
				const i = n.message;
				i && this.logger.log(`WebSocket error message: ${i}`);
			}),
			(e.onmessage = (n) => {
				this.resetServerInactivityTimeout();
				const i = n.data.length;
				let o = Db(JSON.parse(n.data));
				if ((this._logVerbose(`received ws message with type ${o.type}`), o.type !== "Ping")) {
					if (o.type === "TransitionChunk") {
						const u = this.assembleTransition(o);
						if (!u) return;
						((o = u), this._logVerbose(`assembled full ws message of type ${o.type}`));
					}
					(this.transitionChunkBuffer !== null &&
						((this.transitionChunkBuffer = null),
						this.logger.log(`Received unexpected ${o.type} while buffering TransitionChunks`)),
						o.type === "Transition" && this.reportLargeTransition({ messageLength: i, transition: o }),
						this.onMessage(o).hasSyncedPastLastReconnect && ((this.retries = 0), this.markConnectionStateDirty()));
				}
			}),
			(e.onclose = (n) => {
				if (
					(this._logVerbose("begin ws.onclose"),
					(this.transitionChunkBuffer = null),
					this.lastCloseReason === null && (this.lastCloseReason = n.reason || `closed with code ${n.code}`),
					n.code !== sA && n.code !== uA && n.code !== lA && n.code !== cA)
				) {
					let o = `WebSocket closed with code ${n.code}`;
					(n.reason && (o += `: ${n.reason}`),
						this.logger.log(o),
						this.onServerDisconnectError && n.reason && this.onServerDisconnectError(o));
				}
				const i = fA(n.reason);
				this.scheduleReconnect(i);
			}));
	}
	socketState() {
		return this.socket.state;
	}
	sendMessage(e) {
		const n = {
			type: e.type,
			...(e.type === "Authenticate" && e.tokenType === "User" ? { value: `...${e.value.slice(-7)}` } : {}),
		};
		if (this.socket.state === "ready" && this.socket.paused === "no") {
			const i = iA(e),
				o = JSON.stringify(i);
			let u = !1;
			try {
				(this.socket.ws.send(o), (u = !0));
			} catch (l) {
				(this.logger.log(`Failed to send message on WebSocket, reconnecting: ${l}`),
					this.closeAndReconnect("FailedToSendMessage"));
			}
			return (
				this._logVerbose(`${u ? "sent" : "failed to send"} message with type ${e.type}: ${JSON.stringify(n)}`),
				!0
			);
		}
		return (
			this._logVerbose(
				`message not sent (socket state: ${this.socket.state}, paused: ${"paused" in this.socket ? this.socket.paused : void 0}): ${JSON.stringify(n)}`,
			),
			!1
		);
	}
	resetServerInactivityTimeout() {
		this.socket.state !== "terminated" &&
			(this.reconnectDueToServerInactivityTimeout !== null &&
				(clearTimeout(this.reconnectDueToServerInactivityTimeout), (this.reconnectDueToServerInactivityTimeout = null)),
			(this.reconnectDueToServerInactivityTimeout = setTimeout(() => {
				this.closeAndReconnect("InactiveServer");
			}, this.serverInactivityThreshold)));
	}
	scheduleReconnect(e) {
		(this.scheduledReconnect && (clearTimeout(this.scheduledReconnect.timeout), (this.scheduledReconnect = null)),
			(this.socket = { state: "disconnected" }));
		const n = this.nextBackoff(e);
		(this.markConnectionStateDirty(), this.logger.log(`Attempting reconnect in ${Math.round(n)}ms`));
		const i = Lo(),
			o = setTimeout(() => {
				this.scheduledReconnect?.timeout === o && ((this.scheduledReconnect = null), this.connect());
			}, n);
		this.scheduledReconnect = { timeout: o, scheduledAt: i, backoffMs: n };
	}
	closeAndReconnect(e) {
		switch ((this._logVerbose(`begin closeAndReconnect with reason ${e}`), this.socket.state)) {
			case "disconnected":
			case "terminated":
			case "stopped":
				return;
			case "connecting":
			case "ready":
				((this.lastCloseReason = e), this.close(), this.scheduleReconnect("client"));
				return;
			default:
				this.socket;
		}
	}
	close() {
		switch (((this.transitionChunkBuffer = null), this.socket.state)) {
			case "disconnected":
			case "terminated":
			case "stopped":
				return Promise.resolve();
			case "connecting": {
				const e = this.socket.ws;
				return (
					(e.onmessage = (n) => {
						this._logVerbose("Ignoring message received after close");
					}),
					new Promise((n) => {
						((e.onclose = () => {
							(this._logVerbose("Closed after connecting"), n());
						}),
							(e.onopen = () => {
								(this._logVerbose("Opened after connecting"), e.close());
							}));
					})
				);
			}
			case "ready": {
				this._logVerbose("ws.close called");
				const e = this.socket.ws;
				e.onmessage = (i) => {
					this._logVerbose("Ignoring message received after close");
				};
				const n = new Promise((i) => {
					e.onclose = () => {
						i();
					};
				});
				return (e.close(), n);
			}
			default:
				return (this.socket, Promise.resolve());
		}
	}
	terminate() {
		switch (
			(this.reconnectDueToServerInactivityTimeout && clearTimeout(this.reconnectDueToServerInactivityTimeout),
			this.scheduledReconnect && (clearTimeout(this.scheduledReconnect.timeout), (this.scheduledReconnect = null)),
			this.cleanupNetworkListener(),
			this.socket.state)
		) {
			case "terminated":
			case "stopped":
			case "disconnected":
			case "connecting":
			case "ready": {
				const e = this.close();
				return (this.setSocketState({ state: "terminated" }), e);
			}
			default:
				throw (this.socket, new Error(`Invalid websocket state: ${this.socket.state}`));
		}
	}
	stop() {
		switch (this.socket.state) {
			case "terminated":
				return Promise.resolve();
			case "connecting":
			case "stopped":
			case "disconnected":
			case "ready": {
				this.cleanupNetworkListener();
				const e = this.close();
				return ((this.socket = { state: "stopped" }), e);
			}
			default:
				return (this.socket, Promise.resolve());
		}
	}
	tryRestart() {
		switch (this.socket.state) {
			case "stopped":
				break;
			case "terminated":
			case "connecting":
			case "ready":
			case "disconnected":
				this.logger.logVerbose("Restart called without stopping first");
				return;
			default:
				this.socket;
		}
		(this.setupNetworkListener(), this.connect());
	}
	pause() {
		switch (this.socket.state) {
			case "disconnected":
			case "stopped":
			case "terminated":
				return;
			case "connecting":
			case "ready":
				this.socket = { ...this.socket, paused: "yes" };
				return;
			default:
				this.socket;
				return;
		}
	}
	tryReconnectImmediately() {
		if ((this._logVerbose("tryReconnectImmediately called"), this.socket.state !== "disconnected")) {
			this._logVerbose(`tryReconnectImmediately called but socket state is ${this.socket.state}, no action taken`);
			return;
		}
		let e = null;
		if (this.scheduledReconnect) {
			const n = Lo() - this.scheduledReconnect.scheduledAt;
			((e = Math.max(0, this.scheduledReconnect.backoffMs - n)),
				this._logVerbose(
					`would have waited ${Math.round(e)}ms more (backoff was ${Math.round(this.scheduledReconnect.backoffMs)}ms, elapsed ${Math.round(n)}ms)`,
				),
				clearTimeout(this.scheduledReconnect.timeout),
				(this.scheduledReconnect = null),
				this._logVerbose("canceled scheduled reconnect"));
		}
		(this.logger.log("Network recovery detected, reconnecting immediately"),
			(this.pendingNetworkRecoveryInfo = e !== null ? { timeSavedMs: e } : null),
			this.connect());
	}
	resume() {
		switch (this.socket.state) {
			case "connecting":
				this.socket = { ...this.socket, paused: "no" };
				return;
			case "ready":
				this.socket.paused === "uninitialized"
					? ((this.socket = { ...this.socket, paused: "no" }),
						(this._hasEverConnected = !0),
						this.onOpen({
							connectionCount: this.connectionCount,
							lastCloseReason: this.lastCloseReason,
							clientTs: Lo(),
						}))
					: this.socket.paused === "yes" && ((this.socket = { ...this.socket, paused: "no" }), this.onResume());
				return;
			case "terminated":
			case "stopped":
			case "disconnected":
				return;
			default:
				this.socket;
		}
		this.connect();
	}
	connectionState() {
		return {
			isConnected: this.socket.state === "ready",
			hasEverConnected: this._hasEverConnected,
			connectionCount: this.connectionCount,
			connectionRetries: this.retries,
		};
	}
	_logVerbose(e) {
		this.logger.logVerbose(e);
	}
	nextBackoff(e) {
		const n =
			(e === "client" ? 100 : e === "Unknown" ? this.defaultInitialBackoff : Xw[e].timeout) * Math.pow(2, this.retries);
		this.retries += 1;
		const i = Math.min(n, this.maxBackoff);
		return i + i * (Math.random() - 0.5);
	}
	reportLargeTransition({ transition: e, messageLength: n }) {
		if (e.clientClockSkew === void 0 || e.serverTs === void 0) return;
		const i = Lo() - e.clientClockSkew - e.serverTs / 1e6,
			o = `${Math.round(i)}ms`,
			u = `${Math.round(n / 1e4) / 100}MB`,
			l = n / (i / 1e3),
			f = `${Math.round(l / 1e4) / 100}MB per second`;
		(this._logVerbose(`received ${u} transition in ${o} at ${f}`),
			n > 2e7
				? this.logger.log(
						`received query results totaling more that 20MB (${u}) which will take a long time to download on slower connections`,
					)
				: i > 2e4 && this.logger.log(`received query results totaling ${u} which took more than 20s to arrive (${o})`),
			this.debug &&
				this.sendMessage({
					type: "Event",
					eventType: "ClientReceivedTransition",
					event: { transitionTransitTime: i, messageLength: n },
				}));
	}
};
function hA() {
	return mA();
}
function mA() {
	return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
		const n = (Math.random() * 16) | 0;
		return (e === "x" ? n : (n & 3) | 8).toString(16);
	});
}
var nu = class extends Error {};
nu.prototype.name = "InvalidTokenError";
function gA(e) {
	return decodeURIComponent(
		atob(e).replace(/(.)/g, (n, i) => {
			let o = i.charCodeAt(0).toString(16).toUpperCase();
			return (o.length < 2 && (o = "0" + o), "%" + o);
		}),
	);
}
function vA(e) {
	let n = e.replace(/-/g, "+").replace(/_/g, "/");
	switch (n.length % 4) {
		case 0:
			break;
		case 2:
			n += "==";
			break;
		case 3:
			n += "=";
			break;
		default:
			throw new Error("base64 string is not of the correct length");
	}
	try {
		return gA(n);
	} catch {
		return atob(n);
	}
}
function Jw(e, n) {
	if (typeof e != "string") throw new nu("Invalid token specified: must be a string");
	n || (n = {});
	const i = n.header === !0 ? 0 : 1,
		o = e.split(".")[i];
	if (typeof o != "string") throw new nu(`Invalid token specified: missing part #${i + 1}`);
	let u;
	try {
		u = vA(o);
	} catch (l) {
		throw new nu(`Invalid token specified: invalid base64 for part #${i + 1} (${l.message})`);
	}
	try {
		return JSON.parse(u);
	} catch (l) {
		throw new nu(`Invalid token specified: invalid json for part #${i + 1} (${l.message})`);
	}
}
var yA = Object.defineProperty,
	pA = (e, n, i) => (n in e ? yA(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	Nn = (e, n, i) => pA(e, typeof n != "symbol" ? n + "" : n, i),
	bA = 1728e6,
	Ib = 2,
	SA = class {
		constructor(e, n, i) {
			(Nn(this, "authState", { state: "noAuth" }),
				Nn(this, "configVersion", 0),
				Nn(this, "syncState"),
				Nn(this, "authenticate"),
				Nn(this, "stopSocket"),
				Nn(this, "tryRestartSocket"),
				Nn(this, "pauseSocket"),
				Nn(this, "resumeSocket"),
				Nn(this, "clearAuth"),
				Nn(this, "logger"),
				Nn(this, "refreshTokenLeewaySeconds"),
				Nn(this, "initialAuthTokenReuse"),
				Nn(this, "lastRefreshChange"),
				Nn(this, "tokenConfirmationAttempts", 0),
				(this.syncState = e),
				(this.authenticate = n.authenticate),
				(this.stopSocket = n.stopSocket),
				(this.tryRestartSocket = n.tryRestartSocket),
				(this.pauseSocket = n.pauseSocket),
				(this.resumeSocket = n.resumeSocket),
				(this.clearAuth = n.clearAuth),
				(this.logger = i.logger),
				(this.refreshTokenLeewaySeconds = i.refreshTokenLeewaySeconds),
				(this.initialAuthTokenReuse = i.initialAuthTokenReuse),
				(this.lastRefreshChange = !1));
		}
		notifyRefreshChange(e) {
			this.authState.state !== "noAuth" &&
				this.authState.state !== "initialRefetch" &&
				this.authState.config.onRefreshChange &&
				this.lastRefreshChange !== e &&
				((this.lastRefreshChange = e), this.authState.config.onRefreshChange(e));
		}
		async setConfig(e, n, i) {
			(this.resetAuthState(), this._logVerbose("pausing WS for auth token fetch"), this.pauseSocket());
			const o = await this.fetchTokenAndGuardAgainstRace(e, { forceRefreshToken: !1 });
			if (o.isFromOutdatedConfig) return;
			const u = { fetchToken: e, onAuthChange: n, onRefreshChange: i };
			(o.value
				? (this.setAuthState({ state: "waitingForServerConfirmationOfCachedToken", config: u, hasRetried: !1 }),
					this.authenticate(o.value))
				: (this.setAuthState({ state: "initialRefetch", config: u }), await this.refetchToken()),
				this._logVerbose("resuming WS after auth token fetch"),
				this.resumeSocket());
		}
		onTransition(e) {
			if (
				this.syncState.isCurrentOrNewerAuthVersion(e.endVersion.identity) &&
				!(e.endVersion.identity <= e.startVersion.identity)
			) {
				if (
					(this._logVerbose(`auth state is ${this.authState.state} when handling transition`),
					this.syncState.markAuthCompletion(),
					this.authState.state === "waitingForServerConfirmationOfCachedToken")
				) {
					this._logVerbose("server confirmed auth token is valid");
					const n = this.syncState.getAuth()?.value;
					(this.initialAuthTokenReuse && n ? this.scheduleTokenRefetch(n, e.clientClockSkew) : this.refetchToken(),
						this.authState.config.onAuthChange(!0));
					return;
				}
				this.authState.state === "waitingForServerConfirmationOfFreshToken" &&
					(this._logVerbose("server confirmed new auth token is valid"),
					this.notifyRefreshChange(!1),
					this.scheduleTokenRefetch(this.authState.token),
					(this.tokenConfirmationAttempts = 0),
					this.authState.hadAuth || this.authState.config.onAuthChange(!0));
			}
		}
		onAuthError(e) {
			if (
				e.authUpdateAttempted === !1 &&
				(this.authState.state === "waitingForServerConfirmationOfFreshToken" ||
					this.authState.state === "waitingForServerConfirmationOfCachedToken")
			) {
				this._logVerbose("ignoring non-auth token expired error");
				return;
			}
			const { baseVersion: n } = e;
			if (!this.syncState.isCurrentOrNewerAuthVersion(n + 1)) {
				this._logVerbose("ignoring auth error for previous auth attempt");
				return;
			}
			this.tryToReauthenticate(e);
		}
		async tryToReauthenticate(e) {
			if (
				(this._logVerbose(`attempting to reauthenticate: ${e.error}`),
				this.authState.state === "noAuth" ||
					(this.authState.state === "waitingForServerConfirmationOfFreshToken" && this.tokenConfirmationAttempts >= Ib))
			) {
				(this.logger.error(`Failed to authenticate: "${e.error}", check your server auth config`),
					this.syncState.hasAuth() && this.syncState.clearAuth(),
					this.authState.state !== "noAuth" && this.setAndReportAuthFailed(this.authState.config.onAuthChange));
				return;
			}
			if (
				(this.authState.state === "waitingForServerConfirmationOfFreshToken" &&
					(this.tokenConfirmationAttempts++,
					this._logVerbose(`retrying reauthentication, ${Ib - this.tokenConfirmationAttempts} attempts remaining`)),
				this.notifyRefreshChange(!0),
				await this.stopSocket(),
				this.authState.state === "noAuth")
			)
				return;
			const n = await this.fetchTokenAndGuardAgainstRace(this.authState.config.fetchToken, { forceRefreshToken: !0 });
			n.isFromOutdatedConfig ||
				(n.value && this.syncState.isNewAuth(n.value)
					? (this.authenticate(n.value),
						this.setAuthState({
							state: "waitingForServerConfirmationOfFreshToken",
							config: this.authState.config,
							token: n.value,
							hadAuth:
								this.authState.state === "notRefetching" || this.authState.state === "waitingForScheduledRefetch",
						}))
					: (this._logVerbose("reauthentication failed, could not fetch a new token"),
						this.syncState.hasAuth() && this.syncState.clearAuth(),
						this.setAndReportAuthFailed(this.authState.config.onAuthChange)),
				this.tryRestartSocket());
		}
		async refetchToken() {
			if (this.authState.state === "noAuth") return;
			this._logVerbose("refetching auth token");
			const e = await this.fetchTokenAndGuardAgainstRace(this.authState.config.fetchToken, { forceRefreshToken: !0 });
			e.isFromOutdatedConfig ||
				(e.value
					? this.syncState.isNewAuth(e.value)
						? (this.setAuthState({
								state: "waitingForServerConfirmationOfFreshToken",
								hadAuth: this.syncState.hasAuth(),
								token: e.value,
								config: this.authState.config,
							}),
							this.authenticate(e.value))
						: this.setAuthState({ state: "notRefetching", config: this.authState.config })
					: (this._logVerbose("refetching token failed"),
						this.syncState.hasAuth() && this.clearAuth(),
						this.setAndReportAuthFailed(this.authState.config.onAuthChange)),
				this._logVerbose("restarting WS after auth token fetch (if currently stopped)"),
				this.tryRestartSocket());
		}
		scheduleTokenRefetch(e, n) {
			if (this.authState.state === "noAuth") return;
			const i = this.decodeToken(e);
			if (!i) {
				this.logger.error("Auth token is not a valid JWT, cannot refetch the token");
				return;
			}
			const { iat: o, exp: u } = i;
			if (!o || !u) {
				this.logger.error("Auth token does not have required fields, cannot refetch the token");
				return;
			}
			const l = u - o;
			if (l <= 2) {
				this.logger.error("Auth token does not live long enough, cannot refetch the token");
				return;
			}
			let f;
			n !== void 0 ? ((f = u - (Date.now() - n) / 1e3), f <= 0 && (f = 0)) : (f = l);
			let h = Math.min(bA, (f - this.refreshTokenLeewaySeconds) * 1e3);
			h <= 0 &&
				(this.logger.warn(
					`Refetching auth token immediately, configured leeway ${this.refreshTokenLeewaySeconds}s is larger than the token's lifetime ${f}s`,
				),
				(h = 0));
			const m = setTimeout(() => {
				(this._logVerbose("running scheduled token refetch"), this.refetchToken());
			}, h);
			(this.setAuthState({
				state: "waitingForScheduledRefetch",
				refetchTokenTimeoutId: m,
				config: this.authState.config,
			}),
				this._logVerbose(`scheduled preemptive auth token refetching in ${h}ms`));
		}
		async fetchTokenAndGuardAgainstRace(e, n) {
			const i = ++this.configVersion;
			this._logVerbose(`fetching token with config version ${i}`);
			const o = await e(n);
			return this.configVersion !== i
				? (this._logVerbose(`stale config version, expected ${i}, got ${this.configVersion}`),
					{ isFromOutdatedConfig: !0 })
				: { isFromOutdatedConfig: !1, value: o };
		}
		stop() {
			(this.resetAuthState(), this.configVersion++, this._logVerbose(`config version bumped to ${this.configVersion}`));
		}
		setAndReportAuthFailed(e) {
			(e(!1), this.resetAuthState());
		}
		resetAuthState() {
			(this.notifyRefreshChange(!1), this.setAuthState({ state: "noAuth" }));
		}
		setAuthState(e) {
			const n =
				e.state === "waitingForServerConfirmationOfFreshToken"
					? { hadAuth: e.hadAuth, state: e.state, token: `...${e.token.slice(-7)}` }
					: { state: e.state };
			switch ((this._logVerbose(`setting auth state to ${JSON.stringify(n)}`), e.state)) {
				case "waitingForScheduledRefetch":
				case "notRefetching":
				case "noAuth":
					this.tokenConfirmationAttempts = 0;
			}
			(this.authState.state === "waitingForScheduledRefetch" && clearTimeout(this.authState.refetchTokenTimeoutId),
				(this.authState = e));
		}
		decodeToken(e) {
			try {
				return Jw(e);
			} catch (n) {
				return (this._logVerbose(`Error decoding token: ${n instanceof Error ? n.message : "Unknown error"}`), null);
			}
		}
		_logVerbose(e) {
			this.logger.logVerbose(`${e} [v${this.configVersion}]`);
		}
	},
	wA = ["convexClientConstructed", "convexWebSocketOpen", "convexFirstMessageReceived"];
function EA(e, n) {
	const i = { sessionId: n };
	typeof performance > "u" || !performance.mark || performance.mark(e, { detail: i });
}
function _A(e) {
	let n = e.name.slice(6);
	return ((n = n.charAt(0).toLowerCase() + n.slice(1)), { name: n, startTime: e.startTime });
}
function CA(e) {
	if (typeof performance > "u" || !performance.getEntriesByName) return [];
	const n = [];
	for (const i of wA) {
		const o = performance
			.getEntriesByName(i)
			.filter((u) => u.entryType === "mark")
			.filter((u) => u.detail.sessionId === e);
		n.push(...o);
	}
	return n.map(_A);
}
var TA = Object.defineProperty,
	xA = (e, n, i) => (n in e ? TA(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	$t = (e, n, i) => xA(e, typeof n != "symbol" ? n + "" : n, i),
	OA = class {
		constructor(e, n, i) {
			if (
				($t(this, "address"),
				$t(this, "state"),
				$t(this, "requestManager"),
				$t(this, "webSocketManager"),
				$t(this, "authenticationManager"),
				$t(this, "remoteQuerySet"),
				$t(this, "optimisticQueryResults"),
				$t(this, "_transitionHandlerCounter", 0),
				$t(this, "_nextRequestId"),
				$t(this, "_onTransitionFns", new Map()),
				$t(this, "_sessionId"),
				$t(this, "firstMessageReceived", !1),
				$t(this, "debug"),
				$t(this, "logger"),
				$t(this, "maxObservedTimestamp"),
				$t(this, "connectionStateSubscribers", new Map()),
				$t(this, "nextConnectionStateSubscriberId", 0),
				$t(this, "_lastPublishedConnectionState"),
				$t(this, "markConnectionStateDirty", () => {
					Promise.resolve().then(() => {
						const y = this.connectionState();
						if (JSON.stringify(y) !== JSON.stringify(this._lastPublishedConnectionState)) {
							this._lastPublishedConnectionState = y;
							for (const w of this.connectionStateSubscribers.values()) w(y);
						}
					});
				}),
				$t(this, "mark", (y) => {
					this.debug && EA(y, this.sessionId);
				}),
				typeof e == "object")
			)
				throw new Error(
					"Passing a ClientConfig object is no longer supported. Pass the URL of the Convex deployment as a string directly.",
				);
			(i?.skipConvexDeploymentUrlCheck !== !0 && aO(e), (i = { ...i }));
			const o = i.authRefreshTokenLeewaySeconds ?? 10;
			let u = i.webSocketConstructor;
			if (!u && typeof WebSocket > "u")
				throw new Error(
					"No WebSocket global variable defined! To use Convex in an environment without WebSocket try the HTTP client: https://docs.convex.dev/api/classes/browser.ConvexHttpClient",
				);
			((u = u || WebSocket),
				(this.debug = i.reportDebugInfoToConvex ?? !1),
				(this.address = e),
				(this.logger =
					i.logger === !1
						? Qw({ verbose: i.verbose ?? !1 })
						: i.logger !== !0 && i.logger
							? i.logger
							: Fw({ verbose: i.verbose ?? !1 })));
			const l = e.search("://");
			if (l === -1) throw new Error("Provided address was not an absolute URL.");
			const f = e.substring(l + 3),
				h = e.substring(0, l);
			let m;
			if (h === "http") m = "ws";
			else if (h === "https") m = "wss";
			else throw new Error(`Unknown parent protocol ${h}`);
			const g = `${m}://${f}/api/${Tb}/sync`;
			((this.state = new BO()),
				(this.remoteQuerySet = new Mb((y) => this.state.queryPath(y), this.logger)),
				(this.requestManager = new HO(this.logger, this.markConnectionStateDirty)));
			const p = () => {
				(this.webSocketManager.pause(), this.state.pause());
			};
			((this.authenticationManager = new SA(
				this.state,
				{
					authenticate: (y) => {
						const w = this.state.setAuth(y);
						return (this.webSocketManager.sendMessage(w), w.baseVersion);
					},
					stopSocket: () => this.webSocketManager.stop(),
					tryRestartSocket: () => this.webSocketManager.tryRestart(),
					pauseSocket: p,
					resumeSocket: () => this.webSocketManager.resume(),
					clearAuth: () => {
						this.clearAuth();
					},
				},
				{ logger: this.logger, refreshTokenLeewaySeconds: o, initialAuthTokenReuse: i.initialAuthTokenReuse ?? !1 },
			)),
				(this.optimisticQueryResults = new GO()),
				this.addOnTransitionHandler((y) => {
					n(y.queries.map((w) => w.token));
				}),
				(this._nextRequestId = 0),
				(this._sessionId = hA()));
			const { unsavedChangesWarning: b } = i;
			if (typeof window > "u" || typeof window.addEventListener > "u") {
				if (b === !0)
					throw new Error(
						"unsavedChangesWarning requested, but window.addEventListener not found! Remove {unsavedChangesWarning: true} from Convex client options.",
					);
			} else
				b !== !1 &&
					window.addEventListener("beforeunload", (y) => {
						if (this.requestManager.hasIncompleteRequests()) {
							y.preventDefault();
							const w = "Are you sure you want to leave? Your changes may not be saved.";
							return (((y || window.event).returnValue = w), w);
						}
					});
			((this.webSocketManager = new dA(
				g,
				{
					onOpen: (y) => {
						(this.mark("convexWebSocketOpen"),
							this.webSocketManager.sendMessage({
								...y,
								type: "Connect",
								sessionId: this._sessionId,
								maxObservedTimestamp: this.maxObservedTimestamp,
							}),
							(this.remoteQuerySet = new Mb((T) => this.state.queryPath(T), this.logger)));
						const [w, E] = this.state.restart();
						(E && this.webSocketManager.sendMessage(E), this.webSocketManager.sendMessage(w));
						for (const T of this.requestManager.restart()) this.webSocketManager.sendMessage(T);
					},
					onResume: () => {
						const [y, w] = this.state.resume();
						(w && this.webSocketManager.sendMessage(w), y && this.webSocketManager.sendMessage(y));
						for (const E of this.requestManager.resume()) this.webSocketManager.sendMessage(E);
					},
					onMessage: (y) => {
						switch (
							(this.firstMessageReceived ||
								((this.firstMessageReceived = !0), this.mark("convexFirstMessageReceived"), this.reportMarks()),
							y.type)
						) {
							case "Transition": {
								(this.observedTimestamp(y.endVersion.ts),
									this.authenticationManager.onTransition(y),
									this.remoteQuerySet.transition(y),
									this.state.transition(y));
								const w = this.requestManager.removeCompleted(this.remoteQuerySet.timestamp());
								this.notifyOnQueryResultChanges(w);
								break;
							}
							case "MutationResponse": {
								y.success && this.observedTimestamp(y.ts);
								const w = this.requestManager.onResponse(y);
								w !== null && this.notifyOnQueryResultChanges(new Map([[w.requestId, w.result]]));
								break;
							}
							case "ActionResponse":
								this.requestManager.onResponse(y);
								break;
							case "AuthError":
								this.authenticationManager.onAuthError(y);
								break;
							case "FatalError": {
								const w = LO(this.logger, y.error);
								throw (this.webSocketManager.terminate(), w);
							}
						}
						return { hasSyncedPastLastReconnect: this.hasSyncedPastLastReconnect() };
					},
					onServerDisconnectError: i.onServerDisconnectError,
				},
				u,
				this.logger,
				this.markConnectionStateDirty,
				this.debug,
			)),
				this.mark("convexClientConstructed"),
				i.expectAuth && p());
		}
		hasSyncedPastLastReconnect() {
			return this.requestManager.hasSyncedPastLastReconnect() && this.state.hasSyncedPastLastReconnect();
		}
		observedTimestamp(e) {
			(this.maxObservedTimestamp === void 0 || this.maxObservedTimestamp.lessThanOrEqual(e)) &&
				(this.maxObservedTimestamp = e);
		}
		getMaxObservedTimestamp() {
			return this.maxObservedTimestamp;
		}
		notifyOnQueryResultChanges(e) {
			const n = this.remoteQuerySet.remoteQueryResults(),
				i = new Map();
			for (const [u, l] of n) {
				const f = this.state.queryToken(u);
				if (f !== null) {
					const h = { result: l, udfPath: this.state.queryPath(u), args: this.state.queryArgs(u) };
					i.set(f, h);
				}
			}
			const o = this.optimisticQueryResults.ingestQueryResultsFromServer(i, new Set(e.keys()));
			this.handleTransition({
				queries: o.map((u) => ({
					token: u,
					modification: { kind: "Updated", result: this.optimisticQueryResults.rawQueryResult(u) },
				})),
				reflectedMutations: Array.from(e).map(([u, l]) => ({ requestId: u, result: l })),
				timestamp: this.remoteQuerySet.timestamp(),
			});
		}
		handleTransition(e) {
			for (const n of this._onTransitionFns.values()) n(e);
		}
		addOnTransitionHandler(e) {
			const n = this._transitionHandlerCounter++;
			return (this._onTransitionFns.set(n, e), () => this._onTransitionFns.delete(n));
		}
		getCurrentAuthClaims() {
			const e = this.state.getAuth();
			let n = {};
			if (e && e.tokenType === "User")
				try {
					n = e ? Jw(e.value) : {};
				} catch {
					n = {};
				}
			else return;
			return { token: e.value, decoded: n };
		}
		setAuth(e, n, i) {
			this.authenticationManager.setConfig(e, n, i);
		}
		hasAuth() {
			return this.state.hasAuth();
		}
		setAdminAuth(e, n) {
			const i = this.state.setAdminAuth(e, n);
			this.webSocketManager.sendMessage(i);
		}
		clearAuth() {
			const e = this.state.clearAuth();
			this.webSocketManager.sendMessage(e);
		}
		subscribe(e, n, i) {
			const o = ai(n),
				{ modification: u, queryToken: l, unsubscribe: f } = this.state.subscribe(e, o, i?.journal, i?.componentPath);
			return (
				u !== null && this.webSocketManager.sendMessage(u),
				{
					queryToken: l,
					unsubscribe: () => {
						const h = f();
						h && this.webSocketManager.sendMessage(h);
					},
				}
			);
		}
		localQueryResult(e, n) {
			const i = ai(n),
				o = Na(e, i);
			return this.optimisticQueryResults.queryResult(o);
		}
		localQueryResultByToken(e) {
			return this.optimisticQueryResults.queryResult(e);
		}
		hasLocalQueryResultByToken(e) {
			return this.optimisticQueryResults.hasQueryResult(e);
		}
		localQueryLogs(e, n) {
			const i = ai(n),
				o = Na(e, i);
			return this.optimisticQueryResults.queryLogs(o);
		}
		queryJournal(e, n) {
			const i = ai(n),
				o = Na(e, i);
			return this.state.queryJournal(o);
		}
		connectionState() {
			const e = this.webSocketManager.connectionState();
			return {
				hasInflightRequests: this.requestManager.hasInflightRequests(),
				isWebSocketConnected: e.isConnected,
				hasEverConnected: e.hasEverConnected,
				connectionCount: e.connectionCount,
				connectionRetries: e.connectionRetries,
				timeOfOldestInflightRequest: this.requestManager.timeOfOldestInflightRequest(),
				inflightMutations: this.requestManager.inflightMutations(),
				inflightActions: this.requestManager.inflightActions(),
			};
		}
		subscribeToConnectionState(e) {
			const n = this.nextConnectionStateSubscriberId++;
			return (
				this.connectionStateSubscribers.set(n, e),
				() => {
					this.connectionStateSubscribers.delete(n);
				}
			);
		}
		async mutation(e, n, i) {
			const o = await this.mutationInternal(e, n, i);
			if (!o.success)
				throw o.errorData !== void 0 ? Mm(o, new Nm(Vo("mutation", e, o))) : new Error(Vo("mutation", e, o));
			return o.value;
		}
		async mutationInternal(e, n, i, o) {
			const { mutationPromise: u } = this.enqueueMutation(e, n, i, o);
			return u;
		}
		enqueueMutation(e, n, i, o) {
			const u = ai(n);
			this.tryReportLongDisconnect();
			const l = this.nextRequestId;
			if ((this._nextRequestId++, i !== void 0)) {
				const m = i.optimisticUpdate;
				if (m !== void 0) {
					const g = (b) => {
							m(b, u) instanceof Promise &&
								this.logger.warn(
									"Optimistic update handler returned a Promise. Optimistic updates should be synchronous.",
								);
						},
						p = this.optimisticQueryResults.applyOptimisticUpdate(g, l).map((b) => {
							const y = this.localQueryResultByToken(b);
							return {
								token: b,
								modification: {
									kind: "Updated",
									result: y === void 0 ? void 0 : { success: !0, value: y, logLines: [] },
								},
							};
						});
					this.handleTransition({ queries: p, reflectedMutations: [], timestamp: this.remoteQuerySet.timestamp() });
				}
			}
			const f = { type: "Mutation", requestId: l, udfPath: e, componentPath: o, args: [gr(u)] },
				h = this.webSocketManager.sendMessage(f);
			return { requestId: l, mutationPromise: this.requestManager.request(f, h) };
		}
		async action(e, n) {
			const i = await this.actionInternal(e, n);
			if (!i.success) throw i.errorData !== void 0 ? Mm(i, new Nm(Vo("action", e, i))) : new Error(Vo("action", e, i));
			return i.value;
		}
		async actionInternal(e, n, i) {
			const o = ai(n),
				u = this.nextRequestId;
			(this._nextRequestId++, this.tryReportLongDisconnect());
			const l = { type: "Action", requestId: u, udfPath: e, componentPath: i, args: [gr(o)] },
				f = this.webSocketManager.sendMessage(l);
			return this.requestManager.request(l, f);
		}
		async close() {
			return (this.authenticationManager.stop(), this.webSocketManager.terminate());
		}
		get url() {
			return this.address;
		}
		get nextRequestId() {
			return this._nextRequestId;
		}
		get sessionId() {
			return this._sessionId;
		}
		reportMarks() {
			if (this.debug) {
				const e = CA(this.sessionId);
				this.webSocketManager.sendMessage({ type: "Event", eventType: "ClientConnect", event: e });
			}
		}
		tryReportLongDisconnect() {
			if (!this.debug) return;
			const e = this.connectionState().timeOfOldestInflightRequest;
			if (e === null || Date.now() - e.getTime() <= 6e4) return;
			const n = `${this.address}/api/debug_event`;
			fetch(n, {
				method: "POST",
				headers: { "Content-Type": "application/json", "Convex-Client": `npm-${Tb}` },
				body: JSON.stringify({ event: "LongWebsocketDisconnect" }),
			})
				.then((i) => {
					i.ok || this.logger.warn("Analytics request failed with response:", i.body);
				})
				.catch((i) => {
					this.logger.warn("Analytics response failed with error:", i);
				});
		}
	};
function um(e) {
	if (
		typeof e != "object" ||
		e === null ||
		!Array.isArray(e.page) ||
		typeof e.isDone != "boolean" ||
		typeof e.continueCursor != "string"
	)
		throw new Error(`Not a valid paginated query result: ${e?.toString()}`);
	return e;
}
var AA = Object.defineProperty,
	RA = (e, n, i) => (n in e ? AA(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	kb = (e, n, i) => RA(e, typeof n != "symbol" ? n + "" : n, i),
	NA = class {
		constructor(e, n) {
			((this.client = e),
				(this.onTransition = n),
				kb(this, "paginatedQuerySet", new Map()),
				kb(this, "lastTransitionTs"),
				(this.lastTransitionTs = wu.fromNumber(0)),
				this.client.addOnTransitionHandler((i) => this.onBaseTransition(i)));
		}
		subscribe(e, n, i) {
			const o = Ia(e),
				u = Ob(o, n, i),
				l = () => this.removePaginatedQuerySubscriber(u),
				f = this.paginatedQuerySet.get(u);
			return f
				? ((f.numSubscribers += 1), { paginatedQueryToken: u, unsubscribe: l })
				: (this.paginatedQuerySet.set(u, {
						token: u,
						canonicalizedUdfPath: o,
						args: n,
						numSubscribers: 1,
						options: { initialNumItems: i.initialNumItems },
						nextPageKey: 0,
						pageKeys: [],
						pageKeyToQuery: new Map(),
						ongoingSplits: new Map(),
						skip: !1,
						id: i.id,
					}),
					this.addPageToPaginatedQuery(u, null, i.initialNumItems),
					{ paginatedQueryToken: u, unsubscribe: l });
		}
		localQueryResult(e, n, i) {
			const o = Ia(e),
				u = Ob(o, n, i);
			return this.localQueryResultByToken(u);
		}
		localQueryResultByToken(e) {
			const n = this.paginatedQuerySet.get(e);
			if (!n) return;
			const i = this.activePageQueryTokens(n);
			if (i.length === 0)
				return { results: [], status: "LoadingFirstPage", loadMore: (h) => this.loadMoreOfPaginatedQuery(e, h) };
			let o = [],
				u = !1,
				l = !1;
			for (const h of i) {
				const m = this.client.localQueryResultByToken(h);
				if (m === void 0) {
					((u = !0), (l = !1));
					continue;
				}
				const g = um(m);
				((o = o.concat(g.page)), (l = !!g.isDone));
			}
			let f;
			return (
				u ? (f = o.length === 0 ? "LoadingFirstPage" : "LoadingMore") : l ? (f = "Exhausted") : (f = "CanLoadMore"),
				{ results: o, status: f, loadMore: (h) => this.loadMoreOfPaginatedQuery(e, h) }
			);
		}
		onBaseTransition(e) {
			const n = e.queries.map((l) => l.token),
				i = this.queriesContainingTokens(n);
			let o = [];
			i.length > 0 &&
				(this.processPaginatedQuerySplits(i, (l) => this.client.localQueryResultByToken(l)),
				(o = i.map((l) => ({ token: l, modification: { kind: "Updated", result: this.localQueryResultByToken(l) } }))));
			const u = { ...e, paginatedQueries: o };
			this.onTransition(u);
		}
		loadMoreOfPaginatedQuery(e, n) {
			this.mustGetPaginatedQuery(e);
			const i = this.queryTokenForLastPageOfPaginatedQuery(e),
				o = this.client.localQueryResultByToken(i);
			if (!o) return !1;
			const u = um(o);
			if (u.isDone) return !1;
			this.addPageToPaginatedQuery(e, u.continueCursor, n);
			const l = {
				timestamp: this.lastTransitionTs,
				reflectedMutations: [],
				queries: [],
				paginatedQueries: [{ token: e, modification: { kind: "Updated", result: this.localQueryResultByToken(e) } }],
			};
			return (this.onTransition(l), !0);
		}
		queriesContainingTokens(e) {
			if (e.length === 0) return [];
			const n = [],
				i = new Set(e);
			for (const [o, u] of this.paginatedQuerySet)
				for (const l of this.allQueryTokens(u))
					if (i.has(l)) {
						n.push(o);
						break;
					}
			return n;
		}
		processPaginatedQuerySplits(e, n) {
			for (const i of e) {
				const o = this.mustGetPaginatedQuery(i),
					{ ongoingSplits: u, pageKeyToQuery: l, pageKeys: f } = o;
				for (const [h, [m, g]] of u)
					n(l.get(m).queryToken) !== void 0 &&
						n(l.get(g).queryToken) !== void 0 &&
						this.completePaginatedQuerySplit(o, h, m, g);
				for (const h of f) {
					if (u.has(h)) continue;
					const m = l.get(h);
					if (!m) throw new Error(`No page query for active pageKey ${h}`);
					const g = n(m.queryToken);
					if (!g) continue;
					const p = um(g);
					p.splitCursor &&
						(p.pageStatus === "SplitRecommended" ||
							p.pageStatus === "SplitRequired" ||
							p.page.length > o.options.initialNumItems * 2) &&
						this.splitPaginatedQueryPage(o, h, m.cursor, p.splitCursor, p.continueCursor);
				}
			}
		}
		splitPaginatedQueryPage(e, n, i, o, u) {
			const l = e.nextPageKey++,
				f = e.nextPageKey++,
				h = { numItems: e.options.initialNumItems, id: e.id },
				m = this.client.subscribe(e.canonicalizedUdfPath, {
					...e.args,
					paginationOpts: { ...h, cursor: i, endCursor: o },
				});
			e.pageKeyToQuery.set(l, { ...m, cursor: i });
			const g = this.client.subscribe(e.canonicalizedUdfPath, {
				...e.args,
				paginationOpts: { ...h, cursor: o, endCursor: u },
			});
			(e.pageKeyToQuery.set(f, { ...g, cursor: o }), e.ongoingSplits.set(n, [l, f]));
		}
		addPageToPaginatedQuery(e, n, i) {
			const o = this.mustGetPaginatedQuery(e),
				u = o.nextPageKey++,
				l = { cursor: n, numItems: i, id: o.id },
				f = { ...o.args, paginationOpts: l },
				h = this.client.subscribe(o.canonicalizedUdfPath, f);
			return (o.pageKeys.push(u), o.pageKeyToQuery.set(u, { ...h, cursor: n }), h);
		}
		removePaginatedQuerySubscriber(e) {
			const n = this.paginatedQuerySet.get(e);
			if (n && ((n.numSubscribers -= 1), !(n.numSubscribers > 0))) {
				for (const i of n.pageKeyToQuery.values()) i.unsubscribe();
				this.paginatedQuerySet.delete(e);
			}
		}
		completePaginatedQuerySplit(e, n, i, o) {
			const u = e.pageKeyToQuery.get(n);
			e.pageKeyToQuery.delete(n);
			const l = e.pageKeys.indexOf(n);
			(e.pageKeys.splice(l, 1, i, o), e.ongoingSplits.delete(n), u.unsubscribe());
		}
		activePageQueryTokens(e) {
			return e.pageKeys.map((n) => e.pageKeyToQuery.get(n).queryToken);
		}
		allQueryTokens(e) {
			return Array.from(e.pageKeyToQuery.values()).map((n) => n.queryToken);
		}
		queryTokenForLastPageOfPaginatedQuery(e) {
			const n = this.mustGetPaginatedQuery(e),
				i = n.pageKeys[n.pageKeys.length - 1];
			if (i === void 0) throw new Error(`No pages for paginated query ${e}`);
			return n.pageKeyToQuery.get(i).queryToken;
		}
		mustGetPaginatedQuery(e) {
			const n = this.paginatedQuerySet.get(e);
			if (!n) throw new Error("paginated query no longer exists for token " + e);
			return n;
		}
	},
	_ = Xx(nf(), 1);
function Ww({ getCurrentValue: e, subscribe: n }) {
	const [i, o] = (0, _.useState)(() => ({ getCurrentValue: e, subscribe: n, value: e() }));
	let u = i.value;
	return (
		(i.getCurrentValue !== e || i.subscribe !== n) && ((u = e()), o({ getCurrentValue: e, subscribe: n, value: u })),
		(0, _.useEffect)(() => {
			let l = !1;
			const f = () => {
					l ||
						o((m) => {
							if (m.getCurrentValue !== e || m.subscribe !== n) return m;
							const g = e();
							return m.value === g ? m : { ...m, value: g };
						});
				},
				h = n(f);
			return (
				f(),
				() => {
					((l = !0), h());
				}
			);
		}, [e, n]),
		u
	);
}
var MA = Object.defineProperty,
	DA = (e, n, i) => (n in e ? MA(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	ni = (e, n, i) => DA(e, typeof n != "symbol" ? n + "" : n, i),
	zA = 5e3;
if (typeof _.default > "u") throw new Error("Required dependency 'react' not found");
function eE(e, n, i) {
	function o(u) {
		return (qA(u), n.mutation(e, u, { optimisticUpdate: i }));
	}
	return (
		(o.withOptimisticUpdate = function (l) {
			if (i !== void 0) throw new Error(`Already specified optimistic update for mutation ${yn(e)}`);
			return eE(e, n, l);
		}),
		o
	);
}
function IA(e, n) {
	return function (i) {
		return n.action(e, i);
	};
}
var tE = class {
		constructor(e, n) {
			if (
				(ni(this, "address"),
				ni(this, "cachedSync"),
				ni(this, "cachedPaginatedQueryClient"),
				ni(this, "listeners"),
				ni(this, "options"),
				ni(this, "closed", !1),
				ni(this, "_logger"),
				ni(this, "adminAuth"),
				ni(this, "fakeUserIdentity"),
				e === void 0)
			)
				throw new Error(
					"No address provided to ConvexReactClient.\nIf trying to deploy to production, make sure to follow all the instructions found at https://docs.convex.dev/production/hosting/\nIf running locally, make sure to run `convex dev` and ensure the .env.local file is populated.",
				);
			if (typeof e != "string")
				throw new Error(
					`ConvexReactClient requires a URL like 'https://happy-otter-123.convex.cloud', received something of type ${typeof e} instead.`,
				);
			if (!e.includes("://")) throw new Error("Provided address was not an absolute URL.");
			((this.address = e),
				(this.listeners = new Map()),
				(this._logger =
					n?.logger === !1
						? Qw({ verbose: n?.verbose ?? !1 })
						: n?.logger !== !0 && n?.logger
							? n.logger
							: Fw({ verbose: n?.verbose ?? !1 })),
				(this.options = { ...n, logger: this._logger }));
		}
		get url() {
			return this.address;
		}
		get sync() {
			if (this.closed) throw new Error("ConvexReactClient has already been closed.");
			return this.cachedSync
				? this.cachedSync
				: ((this.cachedSync = this.options.baseClient ?? new OA(this.address, () => {}, this.options)),
					this.adminAuth && this.cachedSync.setAdminAuth(this.adminAuth, this.fakeUserIdentity),
					(this.cachedPaginatedQueryClient = new NA(this.cachedSync, (e) => this.handleTransition(e))),
					this.cachedSync);
		}
		get paginatedQueryClient() {
			if ((this.sync, this.cachedPaginatedQueryClient)) return this.cachedPaginatedQueryClient;
			throw new Error("Should already be instantiated");
		}
		setAuth(e, n, i) {
			if (typeof e == "string")
				throw new Error(
					"Passing a string to ConvexReactClient.setAuth is no longer supported, please upgrade to passing in an async function to handle reauthentication.",
				);
			this.sync.setAuth(e, n ?? (() => {}), i);
		}
		clearAuth() {
			this.sync.clearAuth();
		}
		setAdminAuth(e, n) {
			if (((this.adminAuth = e), (this.fakeUserIdentity = n), this.closed))
				throw new Error("ConvexReactClient has already been closed.");
			this.cachedSync && this.sync.setAdminAuth(e, n);
		}
		watchQuery(e, ...n) {
			const [i, o] = n,
				u = yn(e);
			return {
				onUpdate: (l) => {
					const { queryToken: f, unsubscribe: h } = this.sync.subscribe(u, i, o),
						m = this.listeners.get(f);
					return (
						m !== void 0 ? m.add(l) : this.listeners.set(f, new Set([l])),
						() => {
							if (this.closed) return;
							const g = this.listeners.get(f);
							(g.delete(l), g.size === 0 && this.listeners.delete(f), h());
						}
					);
				},
				localQueryResult: () => {
					if (this.cachedSync) return this.cachedSync.localQueryResult(u, i);
				},
				localQueryLogs: () => {
					if (this.cachedSync) return this.cachedSync.localQueryLogs(u, i);
				},
				journal: () => {
					if (this.cachedSync) return this.cachedSync.queryJournal(u, i);
				},
			};
		}
		prewarmQuery(e) {
			const n = e.extendSubscriptionFor ?? zA,
				i = this.watchQuery(e.query, e.args || {}).onUpdate(() => {});
			setTimeout(i, n);
		}
		watchPaginatedQuery(e, n, i) {
			const o = yn(e);
			return {
				onUpdate: (u) => {
					const { paginatedQueryToken: l, unsubscribe: f } = this.paginatedQueryClient.subscribe(o, n || {}, i),
						h = this.listeners.get(l);
					return (
						h !== void 0 ? h.add(u) : this.listeners.set(l, new Set([u])),
						() => {
							if (this.closed) return;
							const m = this.listeners.get(l);
							(m.delete(u), m.size === 0 && this.listeners.delete(l), f());
						}
					);
				},
				localQueryResult: () => this.paginatedQueryClient.localQueryResult(o, n, i),
			};
		}
		mutation(e, ...n) {
			const [i, o] = n,
				u = yn(e);
			return this.sync.mutation(u, i, o);
		}
		action(e, ...n) {
			const i = yn(e);
			return this.sync.action(i, ...n);
		}
		query(e, ...n) {
			const i = this.watchQuery(e, ...n),
				o = i.localQueryResult();
			return o !== void 0
				? Promise.resolve(o)
				: new Promise((u, l) => {
						const f = i.onUpdate(() => {
							f();
							try {
								u(i.localQueryResult());
							} catch (h) {
								l(h);
							}
						});
					});
		}
		connectionState() {
			return this.sync.connectionState();
		}
		subscribeToConnectionState(e) {
			return this.sync.subscribeToConnectionState(e);
		}
		get logger() {
			return this._logger;
		}
		async close() {
			if (
				((this.closed = !0),
				(this.listeners = new Map()),
				this.cachedPaginatedQueryClient && (this.cachedPaginatedQueryClient = void 0),
				this.cachedSync)
			) {
				const e = this.cachedSync;
				((this.cachedSync = void 0), await e.close());
			}
		}
		handleTransition(e) {
			const n = e.queries.map((o) => o.token),
				i = e.paginatedQueries.map((o) => o.token);
			this.transition([...n, ...i]);
		}
		transition(e) {
			for (const n of e) {
				const i = this.listeners.get(n);
				if (i) for (const o of i) o();
			}
		}
	},
	Eu = _.createContext(void 0);
function Ba() {
	return (0, _.useContext)(Eu);
}
var kA = ({ client: e, children: n }) => _.createElement(Eu.Provider, { value: e }, n);
function Po(e, ...n) {
	const i = n[0] === "skip",
		o = n[0] === "skip" ? {} : ai(n[0]),
		u = typeof e == "string" ? rg(e) : e,
		l = yn(u),
		f = (0, _.useMemo)(() => (i ? {} : { query: { query: u, args: o } }), [JSON.stringify(gr(o)), l, i]),
		h = ig(f).query;
	if (h instanceof Error) throw h;
	return h;
}
function Ma(e) {
	const n = typeof e == "string" ? rg(e) : e,
		i = (0, _.useContext)(Eu);
	if (i === void 0)
		throw new Error(
			"Could not find Convex client! `useMutation` must be used in the React component tree under `ConvexProvider`. Did you forget it? See https://docs.convex.dev/quick-start#set-up-convex-in-your-react-app",
		);
	return (0, _.useMemo)(() => eE(n, i), [i, yn(n)]);
}
function nE(e) {
	const n = (0, _.useContext)(Eu),
		i = typeof e == "string" ? rg(e) : e;
	if (n === void 0)
		throw new Error(
			"Could not find Convex client! `useAction` must be used in the React component tree under `ConvexProvider`. Did you forget it? See https://docs.convex.dev/quick-start#set-up-convex-in-your-react-app",
		);
	return (0, _.useMemo)(() => IA(i, n), [n, yn(i)]);
}
function jA() {
	const e = (0, _.useContext)(Eu);
	if (e === void 0)
		throw new Error(
			"Could not find Convex client! `useConvexConnectionState` must be used in the React component tree under `ConvexProvider`. Did you forget it? See https://docs.convex.dev/quick-start#set-up-convex-in-your-react-app",
		);
	const n = (0, _.useCallback)(() => e.connectionState(), [e]),
		i = (0, _.useCallback)(
			(o) =>
				e.subscribeToConnectionState(() => {
					o();
				}),
			[e],
		);
	return Ww({ getCurrentValue: n, subscribe: i });
}
function qA(e) {
	if (typeof e == "object" && e !== null && "bubbles" in e && "persist" in e && "isDefaultPrevented" in e)
		throw new Error(
			"Convex function called with SyntheticEvent object. Did you use a Convex function as an event handler directly? Event handlers like onClick receive an event object as their first argument. These SyntheticEvent objects are not valid Convex values. Try wrapping the function like `const handler = () => myMutation();` and using `handler` in the event handler.",
		);
}
var LA = Object.defineProperty,
	UA = (e, n, i) => (n in e ? LA(e, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : (e[n] = i)),
	lm = (e, n, i) => UA(e, typeof n != "symbol" ? n + "" : n, i),
	VA = class {
		constructor(e) {
			(lm(this, "createWatch"),
				lm(this, "queries"),
				lm(this, "listeners"),
				(this.createWatch = e),
				(this.queries = {}),
				(this.listeners = new Set()));
		}
		setQueries(e) {
			for (const n of Object.keys(e)) {
				const { query: i, args: o, paginationOptions: u } = e[n];
				if ((yn(i), this.queries[n] === void 0)) this.addQuery(n, i, o, u ? { paginationOptions: u } : {});
				else {
					const l = this.queries[n];
					(yn(i) !== yn(l.query) ||
						JSON.stringify(gr(o)) !== JSON.stringify(gr(l.args)) ||
						JSON.stringify(u) !== JSON.stringify(l.paginationOptions)) &&
						(this.removeQuery(n), this.addQuery(n, i, o, u ? { paginationOptions: u } : {}));
				}
			}
			for (const n of Object.keys(this.queries)) e[n] === void 0 && this.removeQuery(n);
		}
		subscribe(e) {
			return (
				this.listeners.add(e),
				() => {
					this.listeners.delete(e);
				}
			);
		}
		getLocalResults(e) {
			const n = {};
			for (const i of Object.keys(e)) {
				const { query: o, args: u } = e[i],
					l = e[i].paginationOptions;
				yn(o);
				const f = this.createWatch(o, u, l ? { paginationOptions: l } : {});
				let h;
				try {
					h = f.localQueryResult();
				} catch (m) {
					if (m instanceof Error) h = m;
					else throw m;
				}
				n[i] = h;
			}
			return n;
		}
		setCreateWatch(e) {
			this.createWatch = e;
			for (const n of Object.keys(this.queries)) {
				const { query: i, args: o, watch: u, paginationOptions: l } = this.queries[n],
					f = "journal" in u ? u.journal() : void 0;
				(this.removeQuery(n),
					this.addQuery(n, i, o, { ...(f ? { journal: f } : []), ...(l ? { paginationOptions: l } : {}) }));
			}
		}
		destroy() {
			for (const e of Object.keys(this.queries)) this.removeQuery(e);
			this.listeners = new Set();
		}
		addQuery(e, n, i, { paginationOptions: o, journal: u }) {
			if (this.queries[e] !== void 0)
				throw new Error(`Tried to add a new query with identifier ${e} when it already exists.`);
			const l = this.createWatch(n, i, { ...(u ? { journal: u } : []), ...(o ? { paginationOptions: o } : {}) }),
				f = l.onUpdate(() => this.notifyListeners());
			this.queries[e] = { query: n, args: i, watch: l, unsubscribe: f, ...(o ? { paginationOptions: o } : {}) };
		}
		removeQuery(e) {
			const n = this.queries[e];
			if (n === void 0) throw new Error(`No query found with identifier ${e}.`);
			(n.unsubscribe(), delete this.queries[e]);
		}
		notifyListeners() {
			for (const e of this.listeners) e();
		}
	};
function ig(e) {
	const n = Ba();
	if (n === void 0)
		throw new Error(
			"Could not find Convex client! `useQuery` must be used in the React component tree under `ConvexProvider`. Did you forget it? See https://docs.convex.dev/quick-start#set-up-convex-in-your-react-app",
		);
	return BA(
		e,
		(0, _.useMemo)(
			() =>
				(i, o, { journal: u, paginationOptions: l }) =>
					l ? n.watchPaginatedQuery(i, o, l) : n.watchQuery(i, o, u ? { journal: u } : {}),
			[n],
		),
	);
}
function BA(e, n) {
	const [i] = (0, _.useState)(() => new VA(n));
	(i.createWatch !== n && i.setCreateWatch(n), (0, _.useEffect)(() => () => i.destroy(), [i]));
	const o = (0, _.useMemo)(
		() => ({ getCurrentValue: () => i.getLocalResults(e), subscribe: (u) => (i.setQueries(e), i.subscribe(u)) }),
		[i, e],
	);
	return Ww(o);
}
function rE(e, n) {
	return new Proxy(
		{},
		{
			get(i, o) {
				if (typeof o == "string") return rE(e, [...n, o]);
				if (o === Yw) {
					if (n.length < 1) {
						const u = [e, ...n].join(".");
						throw new Error(
							`API path is expected to be of the form \`${e}.childComponent.functionName\`. Found: \`${u}\``,
						);
					}
					return "_reference/childComponent/" + n.join("/");
				} else return;
			},
		},
	);
}
var PA = () => rE("components", []),
	$A = Gw,
	jb = 6e4,
	HA = 500,
	ZA = 1e4,
	FA = 1e3,
	QA = 3e4,
	YA = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function qb(e) {
	if (typeof e != "object" || e === null) return null;
	const n = e;
	if ((n.mode !== "light" && n.mode !== "dark") || typeof n.tokens != "object" || n.tokens === null) return null;
	const i = {};
	for (const [o, u] of Object.entries(n.tokens)) {
		if (typeof u != "string") return null;
		i[o] = u;
	}
	return { mode: n.mode, tokens: i };
}
function Lb(e) {
	const n = document.documentElement;
	for (const [i, o] of Object.entries(e.tokens)) n.style.setProperty(i, o);
	(n.classList.toggle("light", e.mode === "light"), n.classList.toggle("dark", e.mode === "dark"));
}
function KA(e) {
	if (typeof e != "object" || e === null) return !1;
	const n = e;
	if (
		typeof n.pluginName != "string" ||
		typeof n.userId != "string" ||
		typeof n.organizationId != "string" ||
		typeof n.workspaceId != "string"
	)
		return !1;
	if (n.kind === "page") return typeof n.pageId == "string" && typeof n.pageTitle == "string";
	if (n.kind === "file_view") {
		if (
			typeof n.fileViewId != "string" ||
			typeof n.fileViewTitle != "string" ||
			typeof n.file != "object" ||
			n.file === null
		)
			return !1;
		const i = n.file;
		return (
			typeof i.fileNodeId == "string" &&
			typeof i.name == "string" &&
			typeof i.path == "string" &&
			typeof i.contentType == "string"
		);
	}
	return !1;
}
function GA() {
	const e = window.location.hash.slice(1);
	if (!e) throw new Error("Missing host bridge fragment — this plugin frame must be embedded by the Bonobo host app");
	const n = new URLSearchParams(e),
		i = n.getAll("parentOrigin"),
		o = n.getAll("nonce");
	if (n.size !== 2 || i.length !== 1 || o.length !== 1) throw new Error("Invalid host bridge fragment");
	const u = i[0],
		l = o[0];
	let f;
	try {
		f = new URL(u);
	} catch {
		throw new Error("Invalid host bridge parent origin");
	}
	if ((f.protocol !== "http:" && f.protocol !== "https:") || f.origin !== u)
		throw new Error("Invalid host bridge parent origin");
	if (!YA.test(l)) throw new Error("Invalid host bridge nonce");
	return { parentOrigin: u, nonce: l };
}
async function XA() {
	const { parentOrigin: e, nonce: n } = GA();
	let i = "",
		o = "",
		u = 0,
		l = "",
		f = 0,
		h = null;
	const m = new Set(),
		g = new Map(),
		p = new Map();
	let b = null;
	async function y() {
		return Date.now() >= u - jb ? w() : o;
	}
	function w() {
		if (b) return b;
		const N = crypto.randomUUID();
		return (
			(b = new Promise((I, O) => {
				const L = setTimeout(() => {
					(p.delete(N), O(new Error("Plugin frame token refresh timed out")));
				}, ZA);
				p.set(N, { resolve: I, reject: O, timeout: L });
				try {
					window.parent.postMessage({ type: "bonobo:token-refresh-request", nonce: n, requestId: N }, e);
				} catch ($) {
					(clearTimeout(L), p.delete(N), O($));
				}
			}).finally(() => {
				b = null;
			})),
			b
		);
	}
	const E = () => l !== "" && Date.now() < f - jb,
		T = (N) => {
			typeof N.jwt == "string" && typeof N.jwtExpiresAt == "number" && Number.isFinite(N.jwtExpiresAt)
				? ((l = N.jwt), (f = N.jwtExpiresAt))
				: ((l = ""), (f = 0));
		};
	async function x(N, I, O) {
		const L = JSON.stringify(I),
			$ = (R) => {
				const P = new Headers(O?.headers);
				return (
					P.set("Authorization", `Bearer ${R}`),
					P.set("Content-Type", "application/json"),
					fetch(i + N, { ...O, method: "POST", body: L, headers: P, redirect: "error" })
				);
			},
			ne = await y();
		let M = await $(ne);
		return (M.status === 401 && (await M.body?.cancel(), (M = await $(o !== ne ? o : await w()))), M);
	}
	async function z(N, I, O) {
		const L = new Headers(O?.headers);
		L.set("Accept", "application/json");
		const $ = await x(N, I, { ...O, headers: L }),
			ne = await $.text();
		let M = null;
		try {
			M = JSON.parse(ne);
		} catch {}
		return { status: $.status, body: M };
	}
	async function j(N) {
		const I = new Headers(N);
		return (I.set("Authorization", `Bearer ${await y()}`), I);
	}
	const A = (N) =>
		fetch(i + "/plugins-ui/session-jwt", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ token: N }),
		});
	async function q(N) {
		const I = N?.forceRefreshToken === !0;
		for (let O = 0; ; O += 1) {
			if (E() && !I) return l;
			let L = null;
			try {
				if (l !== "" && (await w(), E())) return l;
				((L = await A(await y())), L.status === 401 && (L = await A(await w())));
			} catch {
				L = null;
			}
			if (L?.ok) {
				const $ = await L.json().catch(() => null),
					ne = $?._yay?.jwt,
					M = $?._yay?.sessionExpiresAt;
				return typeof ne != "string" || typeof M != "number" ? null : ((u = M), (l = ne), (f = M), ne);
			}
			if (!(L === null || L.status === 429 || L.status >= 500) || O >= 2) return null;
			await new Promise(($) => setTimeout($, 1e3 * (O + 1)));
		}
	}
	return new Promise((N) => {
		let I = !1,
			O;
		const L = () => {
				window.parent.postMessage({ type: "bonobo:ready", nonce: n }, e);
			},
			$ = () => {
				clearInterval(O);
			},
			ne = (M) => {
				if (M.source !== window.parent || M.origin !== e) return;
				const R = M.data;
				if (!(typeof R != "object" || R === null)) {
					if (
						R.type === "bonobo:init" &&
						!I &&
						R.nonce === n &&
						typeof R.apiOrigin == "string" &&
						typeof R.convexUrl == "string" &&
						typeof R.token == "string" &&
						typeof R.tokenExpiresAt == "number" &&
						Number.isFinite(R.tokenExpiresAt) &&
						KA(R.context)
					) {
						((I = !0),
							$(),
							window.removeEventListener("pagehide", $),
							(i = R.apiOrigin),
							(o = R.token),
							(u = R.tokenExpiresAt),
							T(R));
						const P = new tE(R.convexUrl, { expectAuth: !0, unsavedChangesWarning: !1, initialAuthTokenReuse: !0 });
						let Z = Date.now();
						const G = setInterval(() => {
							const V = Date.now();
							(V - Z >= QA && P.setAuth(q), (Z = V));
						}, FA);
						(P.setAuth(q),
							window.addEventListener(
								"pagehide",
								() => {
									(clearInterval(G), P.close());
								},
								{ once: !0 },
							),
							(h = qb(R.theme)),
							h && Lb(h),
							N({
								context: R.context,
								apiOrigin: i,
								getToken: y,
								refreshToken: w,
								fetchRaw: x,
								fetchJson: z,
								authorize: j,
								convex: P,
								api: $A,
								session: { expiresAt: () => u, fetchJwt: q },
								theme: {
									current: () => h,
									subscribe(V) {
										return (
											m.add(V),
											() => {
												m.delete(V);
											}
										);
									},
								},
								agent: {
									registerTool(V, ee) {
										return (
											g.set(V, ee),
											() => {
												g.get(V) === ee && g.delete(V);
											}
										);
									},
								},
							}));
					} else if (
						I &&
						R.nonce === n &&
						R.type === "bonobo:token" &&
						typeof R.requestId == "string" &&
						typeof R.token == "string" &&
						typeof R.tokenExpiresAt == "number" &&
						Number.isFinite(R.tokenExpiresAt)
					) {
						const P = p.get(R.requestId);
						P &&
							(p.delete(R.requestId),
							clearTimeout(P.timeout),
							(o = R.token),
							(u = R.tokenExpiresAt),
							T(R),
							P.resolve(R.token));
					} else if (I && R.nonce === n && R.type === "bonobo:theme") {
						const P = qb(R.theme);
						if (P) {
							((h = P), Lb(P));
							for (const Z of m) Z(P);
						}
					} else if (
						I &&
						R.nonce === n &&
						R.type === "bonobo:token-error" &&
						typeof R.requestId == "string" &&
						typeof R.message == "string"
					) {
						const P = p.get(R.requestId);
						P && (p.delete(R.requestId), clearTimeout(P.timeout), P.reject(new Error(R.message)));
					} else if (
						I &&
						R.nonce === n &&
						R.type === "bonobo:agent-tool-call" &&
						typeof R.callId == "string" &&
						typeof R.toolName == "string"
					) {
						const P = R.callId,
							Z = (V) => {
								try {
									window.parent.postMessage({ type: "bonobo:agent-tool-result", nonce: n, callId: P, ...V }, e);
								} catch {
									window.parent.postMessage(
										{
											type: "bonobo:agent-tool-result",
											nonce: n,
											callId: P,
											ok: !1,
											error: "The tool output could not be sent",
										},
										e,
									);
								}
							},
							G = g.get(R.toolName);
						G
							? Promise.resolve()
									.then(() => G(R.input))
									.then(
										(V) => Z({ ok: !0, output: V }),
										(V) => Z({ ok: !1, error: V instanceof Error ? V.message : String(V) }),
									)
							: Z({ ok: !1, error: `This page has no tool named ${R.toolName}` });
					}
				}
			};
		(window.addEventListener("message", ne),
			window.addEventListener("pagehide", $, { once: !0 }),
			L(),
			(O = setInterval(L, HA)));
	});
}
var JA = sr((e) => {
		function n(V, ee) {
			var re = V.length;
			V.push(ee);
			e: for (; 0 < re;) {
				var U = (re - 1) >>> 1,
					te = V[U];
				if (0 < u(te, ee)) ((V[U] = ee), (V[re] = te), (re = U));
				else break e;
			}
		}
		function i(V) {
			return V.length === 0 ? null : V[0];
		}
		function o(V) {
			if (V.length === 0) return null;
			var ee = V[0],
				re = V.pop();
			if (re !== ee) {
				V[0] = re;
				e: for (var U = 0, te = V.length, Y = te >>> 1; U < Y;) {
					var ue = 2 * (U + 1) - 1,
						xe = V[ue],
						me = ue + 1,
						k = V[me];
					if (0 > u(xe, re))
						me < te && 0 > u(k, xe) ? ((V[U] = k), (V[me] = re), (U = me)) : ((V[U] = xe), (V[ue] = re), (U = ue));
					else if (me < te && 0 > u(k, re)) ((V[U] = k), (V[me] = re), (U = me));
					else break e;
				}
			}
			return ee;
		}
		function u(V, ee) {
			var re = V.sortIndex - ee.sortIndex;
			return re !== 0 ? re : V.id - ee.id;
		}
		if (((e.unstable_now = void 0), typeof performance == "object" && typeof performance.now == "function")) {
			var l = performance;
			e.unstable_now = function () {
				return l.now();
			};
		} else {
			var f = Date,
				h = f.now();
			e.unstable_now = function () {
				return f.now() - h;
			};
		}
		var m = [],
			g = [],
			p = 1,
			b = null,
			y = 3,
			w = !1,
			E = !1,
			T = !1,
			x = !1,
			z = typeof setTimeout == "function" ? setTimeout : null,
			j = typeof clearTimeout == "function" ? clearTimeout : null,
			A = typeof setImmediate < "u" ? setImmediate : null;
		function q(V) {
			for (var ee = i(g); ee !== null;) {
				if (ee.callback === null) o(g);
				else if (ee.startTime <= V) (o(g), (ee.sortIndex = ee.expirationTime), n(m, ee));
				else break;
				ee = i(g);
			}
		}
		function N(V) {
			if (((T = !1), q(V), !E))
				if (i(m) !== null) ((E = !0), I || ((I = !0), R()));
				else {
					var ee = i(g);
					ee !== null && G(N, ee.startTime - V);
				}
		}
		var I = !1,
			O = -1,
			L = 5,
			$ = -1;
		function ne() {
			return x ? !0 : !(e.unstable_now() - $ < L);
		}
		function M() {
			if (((x = !1), I)) {
				var V = e.unstable_now();
				$ = V;
				var ee = !0;
				try {
					e: {
						((E = !1), T && ((T = !1), j(O), (O = -1)), (w = !0));
						var re = y;
						try {
							t: {
								for (q(V), b = i(m); b !== null && !(b.expirationTime > V && ne());) {
									var U = b.callback;
									if (typeof U == "function") {
										((b.callback = null), (y = b.priorityLevel));
										var te = U(b.expirationTime <= V);
										if (((V = e.unstable_now()), typeof te == "function")) {
											((b.callback = te), q(V), (ee = !0));
											break t;
										}
										(b === i(m) && o(m), q(V));
									} else o(m);
									b = i(m);
								}
								if (b !== null) ee = !0;
								else {
									var Y = i(g);
									(Y !== null && G(N, Y.startTime - V), (ee = !1));
								}
							}
							break e;
						} finally {
							((b = null), (y = re), (w = !1));
						}
						ee = void 0;
					}
				} finally {
					ee ? R() : (I = !1);
				}
			}
		}
		var R;
		if (typeof A == "function")
			R = function () {
				A(M);
			};
		else if (typeof MessageChannel < "u") {
			var P = new MessageChannel(),
				Z = P.port2;
			((P.port1.onmessage = M),
				(R = function () {
					Z.postMessage(null);
				}));
		} else
			R = function () {
				z(M, 0);
			};
		function G(V, ee) {
			O = z(function () {
				V(e.unstable_now());
			}, ee);
		}
		((e.unstable_IdlePriority = 5),
			(e.unstable_ImmediatePriority = 1),
			(e.unstable_LowPriority = 4),
			(e.unstable_NormalPriority = 3),
			(e.unstable_Profiling = null),
			(e.unstable_UserBlockingPriority = 2),
			(e.unstable_cancelCallback = function (V) {
				V.callback = null;
			}),
			(e.unstable_forceFrameRate = function (V) {
				0 > V || 125 < V
					? console.error(
							"forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
						)
					: (L = 0 < V ? Math.floor(1e3 / V) : 5);
			}),
			(e.unstable_getCurrentPriorityLevel = function () {
				return y;
			}),
			(e.unstable_next = function (V) {
				switch (y) {
					case 1:
					case 2:
					case 3:
						var ee = 3;
						break;
					default:
						ee = y;
				}
				var re = y;
				y = ee;
				try {
					return V();
				} finally {
					y = re;
				}
			}),
			(e.unstable_requestPaint = function () {
				x = !0;
			}),
			(e.unstable_runWithPriority = function (V, ee) {
				switch (V) {
					case 1:
					case 2:
					case 3:
					case 4:
					case 5:
						break;
					default:
						V = 3;
				}
				var re = y;
				y = V;
				try {
					return ee();
				} finally {
					y = re;
				}
			}),
			(e.unstable_scheduleCallback = function (V, ee, re) {
				var U = e.unstable_now();
				switch (
					(typeof re == "object" && re !== null
						? ((re = re.delay), (re = typeof re == "number" && 0 < re ? U + re : U))
						: (re = U),
					V)
				) {
					case 1:
						var te = -1;
						break;
					case 2:
						te = 250;
						break;
					case 5:
						te = 1073741823;
						break;
					case 4:
						te = 1e4;
						break;
					default:
						te = 5e3;
				}
				return (
					(te = re + te),
					(V = { id: p++, callback: ee, priorityLevel: V, startTime: re, expirationTime: te, sortIndex: -1 }),
					re > U
						? ((V.sortIndex = re),
							n(g, V),
							i(m) === null && V === i(g) && (T ? (j(O), (O = -1)) : (T = !0), G(N, re - U)))
						: ((V.sortIndex = te), n(m, V), E || w || ((E = !0), I || ((I = !0), R()))),
					V
				);
			}),
			(e.unstable_shouldYield = ne),
			(e.unstable_wrapCallback = function (V) {
				var ee = y;
				return function () {
					var re = y;
					y = ee;
					try {
						return V.apply(this, arguments);
					} finally {
						y = re;
					}
				};
			}));
	}),
	WA = sr((e, n) => {
		n.exports = JA();
	}),
	eR = sr((e) => {
		var n = nf();
		function i(b) {
			var y = "https://react.dev/errors/" + b;
			if (1 < arguments.length) {
				y += "?args[]=" + encodeURIComponent(arguments[1]);
				for (var w = 2; w < arguments.length; w++) y += "&args[]=" + encodeURIComponent(arguments[w]);
			}
			return (
				"Minified React error #" +
				b +
				"; visit " +
				y +
				" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
			);
		}
		function o() {}
		var u = {
				d: {
					f: o,
					r: function () {
						throw Error(i(522));
					},
					D: o,
					C: o,
					L: o,
					m: o,
					X: o,
					S: o,
					M: o,
				},
				p: 0,
				findDOMNode: null,
			},
			l = Symbol.for("react.portal"),
			f = Symbol.for("react.recoverable"),
			h = Symbol.for("react.optimistic_key");
		function m(b, y, w) {
			var E = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: l,
				key: E == null ? null : E === h ? h : "" + E,
				children: b,
				containerInfo: y,
				implementation: w,
			};
		}
		var g = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		function p(b, y) {
			if (b === "font") return "";
			if (typeof y == "string") return y === "use-credentials" ? y : "";
		}
		((e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u),
			(e.browser = function (b) {
				return { $$typeof: f, _reason: b };
			}),
			(e.createPortal = function (b, y) {
				var w = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
				if (!y || (y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)) throw Error(i(299));
				return m(b, y, null, w);
			}),
			(e.flushSync = function (b) {
				var y = g.T,
					w = u.p;
				try {
					if (((g.T = null), (u.p = 2), b)) return b();
				} finally {
					((g.T = y), (u.p = w), u.d.f());
				}
			}),
			(e.preconnect = function (b, y) {
				typeof b == "string" &&
					(y
						? ((y = y.crossOrigin), (y = typeof y == "string" ? (y === "use-credentials" ? y : "") : void 0))
						: (y = null),
					u.d.C(b, y));
			}),
			(e.prefetchDNS = function (b) {
				typeof b == "string" && u.d.D(b);
			}),
			(e.preinit = function (b, y) {
				if (typeof b == "string" && y && typeof y.as == "string") {
					var w = y.as,
						E = p(w, y.crossOrigin),
						T = typeof y.integrity == "string" ? y.integrity : void 0,
						x = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
					w === "style"
						? u.d.S(b, typeof y.precedence == "string" ? y.precedence : void 0, {
								crossOrigin: E,
								integrity: T,
								fetchPriority: x,
							})
						: w === "script" &&
							u.d.X(b, {
								crossOrigin: E,
								integrity: T,
								fetchPriority: x,
								nonce: typeof y.nonce == "string" ? y.nonce : void 0,
							});
				}
			}),
			(e.preinitModule = function (b, y) {
				if (typeof b == "string")
					if (typeof y == "object" && y !== null) {
						if (y.as == null || y.as === "script") {
							var w = p(y.as, y.crossOrigin);
							u.d.M(b, {
								crossOrigin: w,
								integrity: typeof y.integrity == "string" ? y.integrity : void 0,
								nonce: typeof y.nonce == "string" ? y.nonce : void 0,
								fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
							});
						}
					} else y ?? u.d.M(b);
			}),
			(e.preload = function (b, y) {
				if (typeof b == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
					var w = y.as,
						E = p(w, y.crossOrigin);
					u.d.L(b, w, {
						crossOrigin: E,
						integrity: typeof y.integrity == "string" ? y.integrity : void 0,
						nonce: typeof y.nonce == "string" ? y.nonce : void 0,
						type: typeof y.type == "string" ? y.type : void 0,
						fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
						referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
						imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
						imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
						media: typeof y.media == "string" ? y.media : void 0,
					});
				}
			}),
			(e.preloadModule = function (b, y) {
				if (typeof b == "string")
					if (y) {
						var w = p(y.as, y.crossOrigin);
						u.d.m(b, {
							as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
							crossOrigin: w,
							integrity: typeof y.integrity == "string" ? y.integrity : void 0,
							nonce: typeof y.nonce == "string" ? y.nonce : void 0,
							fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
						});
					} else u.d.m(b);
			}),
			(e.requestFormReset = function (b) {
				u.d.r(b);
			}),
			(e.unstable_batchedUpdates = function (b, y) {
				return b(y);
			}),
			(e.useFormState = function (b, y, w) {
				return g.H.useFormState(b, y, w);
			}),
			(e.useFormStatus = function () {
				return g.H.useHostTransitionStatus();
			}),
			(e.version = "19.3.1"));
	}),
	iE = sr((e, n) => {
		function i() {
			if (!(
				typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
			))
				try {
					__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
				} catch (o) {
					console.error(o);
				}
		}
		(i(), (n.exports = eR()));
	}),
	tR = sr((e) => {
		var n = WA(),
			i = nf(),
			o = iE();
		function u(t) {
			var r = "https://react.dev/errors/" + t;
			if (1 < arguments.length) {
				r += "?args[]=" + encodeURIComponent(arguments[1]);
				for (var a = 2; a < arguments.length; a++) r += "&args[]=" + encodeURIComponent(arguments[a]);
			}
			return (
				"Minified React error #" +
				t +
				"; visit " +
				r +
				" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
			);
		}
		function l(t) {
			return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
		}
		function f(t) {
			for (var r = t, a = r; a && !a.alternate;) ((r = a), (r.flags & 4098) !== 0 && (t = r.return), (a = r.return));
			for (; r.return;) r = r.return;
			return r.tag === 3 ? t : null;
		}
		function h(t) {
			if (t.tag === 13) {
				var r = t.memoizedState;
				if ((r === null && ((t = t.alternate), t !== null && (r = t.memoizedState)), r !== null)) return r.dehydrated;
			}
			return null;
		}
		function m(t) {
			if (t.tag === 31) {
				var r = t.memoizedState;
				if ((r === null && ((t = t.alternate), t !== null && (r = t.memoizedState)), r !== null)) return r.dehydrated;
			}
			return null;
		}
		function g(t) {
			if (f(t) !== t) throw Error(u(188));
		}
		function p(t) {
			var r = t.alternate;
			if (!r) {
				if (((r = f(t)), r === null)) throw Error(u(188));
				return r !== t ? null : t;
			}
			for (var a = t, s = r; ;) {
				var c = a.return;
				if (c === null) break;
				var d = c.alternate;
				if (d === null) {
					if (((s = c.return), s !== null)) {
						a = s;
						continue;
					}
					break;
				}
				if (c.child === d.child) {
					for (d = c.child; d;) {
						if (d === a) return (g(c), t);
						if (d === s) return (g(c), r);
						d = d.sibling;
					}
					throw Error(u(188));
				}
				if (a.return !== s.return) ((a = c), (s = d));
				else {
					for (var v = !1, C = c.child; C;) {
						if (C === a) {
							((v = !0), (a = c), (s = d));
							break;
						}
						if (C === s) {
							((v = !0), (s = c), (a = d));
							break;
						}
						C = C.sibling;
					}
					if (!v) {
						for (C = d.child; C;) {
							if (C === a) {
								((v = !0), (a = d), (s = c));
								break;
							}
							if (C === s) {
								((v = !0), (s = d), (a = c));
								break;
							}
							C = C.sibling;
						}
						if (!v) throw Error(u(189));
					}
				}
				if (a.alternate !== s) throw Error(u(190));
			}
			if (a.tag !== 3) throw Error(u(188));
			return a.stateNode.current === a ? t : r;
		}
		function b(t) {
			var r = t.tag;
			if (r === 5 || r === 26 || r === 27 || r === 6) return t;
			for (t = t.child; t !== null;) {
				if (((r = b(t)), r !== null)) return r;
				t = t.sibling;
			}
			return null;
		}
		function y(t, r, a, s, c, d) {
			for (; t !== null;) {
				if (
					((t.tag === 5 || t.tag === 27 || t.tag === 6) && a(t, s, c, d)) ||
					((t.tag !== 22 || t.memoizedState === null) &&
						(r || (t.tag !== 5 && t.tag !== 27)) &&
						y(t.child, r, a, s, c, d))
				)
					return !0;
				t = t.sibling;
			}
			return !1;
		}
		function w(t) {
			for (t = t.return; t !== null;) {
				if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
				t = t.return;
			}
			return null;
		}
		function E(t) {
			var r = !1;
			for (t = t.return; t !== null && (t.tag === 4 && (r = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27));)
				t = t.return;
			return r;
		}
		function T(t) {
			var r = [null, null],
				a = w(t);
			return (a === null || x(r, t, a.child, { foundSelf: !1 }), r);
		}
		function x(t, r, a, s) {
			for (; a !== null;) {
				if (a === r) s.foundSelf = !0;
				else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
					if (s.foundSelf) return ((t[1] = a), !0);
					t[0] = a;
				} else if ((a.tag !== 22 || a.memoizedState === null) && x(t, r, a.child, s)) return !0;
				a = a.sibling;
			}
			return !1;
		}
		function z(t) {
			switch (t.tag) {
				case 5:
				case 27:
				case 6:
					return t.stateNode;
				case 3:
					return t.stateNode.containerInfo;
				default:
					throw Error(u(559));
			}
		}
		var j = null,
			A = null;
		function q(t, r, a) {
			return t === a ? !0 : t === r ? ((j = t), !0) : !1;
		}
		function N(t, r, a) {
			return t === a ? ((A = t), !1) : t === r ? (A !== null && (j = t), !0) : !1;
		}
		function I(t) {
			if (t === null) return null;
			do t = t === null ? null : t.return;
			while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
			return t || null;
		}
		function O(t, r, a) {
			for (var s = 0, c = t; c; c = a(c)) s++;
			c = 0;
			for (var d = r; d; d = a(d)) c++;
			for (; 0 < s - c;) ((t = a(t)), s--);
			for (; 0 < c - s;) ((r = a(r)), c--);
			for (; s--;) {
				if (t === r || (r !== null && t === r.alternate)) return t;
				((t = a(t)), (r = a(r)));
			}
			return null;
		}
		var L = Object.assign,
			$ = Symbol.for("react.element"),
			ne = Symbol.for("react.transitional.element"),
			M = Symbol.for("react.portal"),
			R = Symbol.for("react.fragment"),
			P = Symbol.for("react.strict_mode"),
			Z = Symbol.for("react.profiler"),
			G = Symbol.for("react.consumer"),
			V = Symbol.for("react.context"),
			ee = Symbol.for("react.forward_ref"),
			re = Symbol.for("react.suspense"),
			U = Symbol.for("react.suspense_list"),
			te = Symbol.for("react.memo"),
			Y = Symbol.for("react.lazy"),
			ue = Symbol.for("react.activity"),
			xe = Symbol.for("react.legacy_hidden"),
			me = Symbol.for("react.memo_cache_sentinel"),
			k = Symbol.for("react.view_transition"),
			ae = Symbol.for("react.recoverable"),
			W = Symbol.iterator;
		function fe(t) {
			return t === null || typeof t != "object"
				? null
				: ((t = (W && t[W]) || t["@@iterator"]), typeof t == "function" ? t : null);
		}
		var Ee = Symbol.for("react.client.reference");
		function _e(t) {
			if (t == null) return null;
			if (typeof t == "function") return t.$$typeof === Ee ? null : t.displayName || t.name || null;
			if (typeof t == "string") return t;
			switch (t) {
				case R:
					return "Fragment";
				case Z:
					return "Profiler";
				case P:
					return "StrictMode";
				case re:
					return "Suspense";
				case U:
					return "SuspenseList";
				case ue:
					return "Activity";
				case k:
					return "ViewTransition";
			}
			if (typeof t == "object")
				switch (t.$$typeof) {
					case M:
						return "Portal";
					case V:
						return t.displayName || "Context";
					case G:
						return (t._context.displayName || "Context") + ".Consumer";
					case ee:
						var r = t.render;
						return (
							(t = t.displayName),
							t || ((t = r.displayName || r.name || ""), (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
							t
						);
					case te:
						return ((r = t.displayName || null), r !== null ? r : _e(t.type) || "Memo");
					case Y:
						((r = t._payload), (t = t._init));
						try {
							return _e(t(r));
						} catch {}
				}
			return null;
		}
		var Ce = Array.isArray,
			ce = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
			ve = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
			Ge = { pending: !1, data: null, method: null, action: null },
			ct = [],
			mt = -1;
		function Et(t) {
			return { current: t };
		}
		function et(t) {
			0 > mt || ((t.current = ct[mt]), (ct[mt] = null), mt--);
		}
		function Ue(t, r) {
			(mt++, (ct[mt] = t.current), (t.current = r));
		}
		var Qe = Et(null),
			dn = Et(null),
			At = Et(null),
			Fn = Et(null);
		function Qn(t, r) {
			switch ((Ue(At, r), Ue(dn, t), Ue(Qe, null), r.nodeType)) {
				case 9:
				case 11:
					t = (t = r.documentElement) && (t = t.namespaceURI) ? Mp(t) : 0;
					break;
				default:
					if (((t = r.tagName), (r = r.namespaceURI))) ((r = Mp(r)), (t = Dp(r, t)));
					else
						switch (t) {
							case "svg":
								t = 1;
								break;
							case "math":
								t = 2;
								break;
							default:
								t = 0;
						}
			}
			(et(Qe), Ue(Qe, t));
		}
		function _t() {
			(et(Qe), et(dn), et(At));
		}
		function qt(t) {
			var r = t.memoizedState;
			(r !== null && ((zo._currentValue = r.memoizedState), Ue(Fn, t)), (r = Qe.current));
			var a = Dp(r, t.type);
			r !== a && (Ue(dn, t), Ue(Qe, a));
		}
		function hn(t) {
			(dn.current === t && (et(Qe), et(dn)), Fn.current === t && (et(Fn), (zo._currentValue = Ge)));
		}
		var Qt, ge;
		function Te(t) {
			if (Qt === void 0)
				try {
					throw Error();
				} catch (a) {
					var r = a.stack.trim().match(/\n( *(at )?)/);
					((Qt = (r && r[1]) || ""),
						(ge =
							-1 <
							a.stack.indexOf(`
    at`)
								? " (<anonymous>)"
								: -1 < a.stack.indexOf("@")
									? "@unknown:0:0"
									: ""));
				}
			return (
				`
` +
				Qt +
				t +
				ge
			);
		}
		var pt = !1;
		function Ct(t, r) {
			if (!t || pt) return "";
			pt = !0;
			var a = Error.prepareStackTrace;
			Error.prepareStackTrace = void 0;
			try {
				var s = {
					DetermineComponentFrameRoot: function () {
						try {
							if (r) {
								var oe = function () {
									throw Error();
								};
								if (
									(Object.defineProperty(oe.prototype, "props", {
										set: function () {
											throw Error();
										},
									}),
									typeof Reflect == "object" && Reflect.construct)
								) {
									try {
										Reflect.construct(oe, []);
									} catch (he) {
										var H = he;
									}
									Reflect.construct(t, [], oe);
								} else {
									try {
										oe.call();
									} catch (he) {
										H = he;
									}
									oe = !1;
									try {
										var X = Object.getOwnPropertyDescriptor(t.prototype, "props");
										(Object.defineProperty(t.prototype, "props", {
											configurable: !0,
											set: function () {
												throw Error();
											},
										}),
											(oe = !0),
											new t());
									} finally {
										oe && (X !== void 0 ? Object.defineProperty(t.prototype, "props", X) : delete t.prototype.props);
									}
								}
							} else {
								try {
									throw Error();
								} catch (he) {
									H = he;
								}
								(oe = t()) && typeof oe.catch == "function" && oe.catch(function () {});
							}
						} catch (he) {
							if (he && H && typeof he.stack == "string") return [he.stack, H.stack];
						}
						return [null, null];
					},
				};
				s.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
				var c = Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot, "name");
				c &&
					c.configurable &&
					Object.defineProperty(s.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
				var d = s.DetermineComponentFrameRoot(),
					v = d[0],
					C = d[1];
				if (v && C) {
					var D = v.split(`
`),
						Q = C.split(`
`);
					for (c = s = 0; s < D.length && !D[s].includes("DetermineComponentFrameRoot");) s++;
					for (; c < Q.length && !Q[c].includes("DetermineComponentFrameRoot");) c++;
					if (s === D.length || c === Q.length)
						for (s = D.length - 1, c = Q.length - 1; 1 <= s && 0 <= c && D[s] !== Q[c];) c--;
					for (; 1 <= s && 0 <= c; s--, c--)
						if (D[s] !== Q[c]) {
							if (s !== 1 || c !== 1)
								do
									if ((s--, c--, 0 > c || D[s] !== Q[c])) {
										var J =
											`
` + D[s].replace(" at new ", " at ");
										return (
											t.displayName && J.includes("<anonymous>") && (J = J.replace("<anonymous>", t.displayName)),
											J
										);
									}
								while (1 <= s && 0 <= c);
							break;
						}
				}
			} finally {
				((pt = !1), (Error.prepareStackTrace = a));
			}
			return (a = t ? t.displayName || t.name : "") ? Te(a) : "";
		}
		function ea(t, r) {
			switch (t.tag) {
				case 26:
				case 27:
				case 5:
					return Te(t.type);
				case 16:
					return Te("Lazy");
				case 13:
					return t.child !== r && r !== null ? Te("Suspense Fallback") : Te("Suspense");
				case 19:
					return Te("SuspenseList");
				case 0:
				case 15:
					return Ct(t.type, !1);
				case 11:
					return Ct(t.type.render, !1);
				case 1:
					return Ct(t.type, !0);
				case 31:
					return Te("Activity");
				case 30:
					return Te("ViewTransition");
				default:
					return "";
			}
		}
		function Fa(t) {
			try {
				var r = "",
					a = null;
				do ((r += ea(t, a)), (a = t), (t = t.return));
				while (t);
				return r;
			} catch (s) {
				return (
					`
Error generating stack: ` +
					s.message +
					`
` +
					s.stack
				);
			}
		}
		var ta = Object.prototype.hasOwnProperty,
			hi = n.unstable_scheduleCallback,
			pr = n.unstable_cancelCallback,
			mi = n.unstable_shouldYield,
			br = n.unstable_requestPaint,
			tn = n.unstable_now,
			de = n.unstable_getCurrentPriorityLevel,
			Be = n.unstable_ImmediatePriority,
			Rt = n.unstable_UserBlockingPriority,
			ft = n.unstable_NormalPriority,
			pn = n.unstable_LowPriority,
			mn = n.unstable_IdlePriority,
			jn = n.log,
			le = n.unstable_setDisableYieldValue,
			Oe = null,
			ze = null;
		function ye(t) {
			if ((typeof jn == "function" && le(t), ze && typeof ze.setStrictMode == "function"))
				try {
					ze.setStrictMode(Oe, t);
				} catch {}
		}
		var Me = Math.clz32 ? Math.clz32 : gi,
			Yt = Math.log,
			Sr = Math.LN2;
		function gi(t) {
			return ((t >>>= 0), t === 0 ? 32 : (31 - ((Yt(t) / Sr) | 0)) | 0);
		}
		var gn = 256,
			Bu = 262144,
			Pu = 4194304;
		function na(t) {
			var r = t & 42;
			if (r !== 0) return r;
			switch (t & -t) {
				case 1:
					return 1;
				case 2:
					return 2;
				case 4:
					return 4;
				case 8:
					return 8;
				case 16:
					return 16;
				case 32:
					return 32;
				case 64:
					return 64;
				case 128:
					return 128;
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
					return t & -t;
				case 262144:
				case 524288:
				case 1048576:
				case 2097152:
					return t & 3932160;
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432:
					return t & 62914560;
				case 67108864:
					return 67108864;
				case 134217728:
					return 134217728;
				case 268435456:
					return 268435456;
				case 536870912:
					return 536870912;
				case 1073741824:
					return 0;
				default:
					return t;
			}
		}
		function $u(t, r, a) {
			var s = t.pendingLanes;
			if (s === 0) return 0;
			var c = 0,
				d = t.suspendedLanes,
				v = t.pingedLanes;
			t = t.warmLanes;
			var C = s & 134217727;
			return (
				C !== 0
					? ((s = C & ~d),
						s !== 0 ? (c = na(s)) : ((v &= C), v !== 0 ? (c = na(v)) : a || ((a = C & ~t), a !== 0 && (c = na(a)))))
					: ((C = s & ~d), C !== 0 ? (c = na(C)) : v !== 0 ? (c = na(v)) : a || ((a = s & ~t), a !== 0 && (c = na(a)))),
				c === 0
					? 0
					: r !== 0 &&
						  r !== c &&
						  (r & d) === 0 &&
						  ((d = c & -c), (a = r & -r), d >= a || (d === 32 && (a & 4194048) !== 0))
						? r
						: c
			);
		}
		function os(t, r) {
			return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & r) === 0;
		}
		function iv(t, r) {
			(r & 8) !== 0 && (r |= r & 32);
			var a = t.entangledLanes;
			if (a !== 0)
				for (t = t.entanglements, a &= r; 0 < a;) {
					var s = 31 - Me(a),
						c = 1 << s;
					((r |= t[s]), (a &= ~c));
				}
			return r;
		}
		function mC(t, r) {
			switch (t) {
				case 1:
				case 2:
				case 4:
				case 8:
				case 64:
					return r + 250;
				case 16:
				case 32:
				case 128:
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
				case 262144:
				case 524288:
				case 1048576:
				case 2097152:
					return r + 5e3;
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432:
					return -1;
				case 67108864:
				case 134217728:
				case 268435456:
				case 536870912:
				case 1073741824:
					return -1;
				default:
					return -1;
			}
		}
		function av() {
			var t = Pu;
			return ((Pu <<= 1), (Pu & 62914560) === 0 && (Pu = 4194304), t);
		}
		function Nf(t) {
			for (var r = [], a = 0; 31 > a; a++) r.push(t);
			return r;
		}
		function Hu(t, r) {
			((t.pendingLanes |= r), r !== 268435456 && ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
		}
		function gC(t, r, a, s, c, d) {
			var v = t.pendingLanes;
			((t.pendingLanes = a),
				(t.suspendedLanes = 0),
				(t.pingedLanes = 0),
				(t.warmLanes = 0),
				(t.expiredLanes &= a),
				(t.entangledLanes &= a),
				(t.errorRecoveryDisabledLanes &= a),
				(t.shellSuspendCounter = 0));
			var C = t.entanglements,
				D = t.expirationTimes,
				Q = t.hiddenUpdates;
			for (a = v & ~a; 0 < a;) {
				var J = 31 - Me(a),
					oe = 1 << J;
				((C[J] = 0), (D[J] = -1));
				var H = Q[J];
				if (H !== null)
					for (Q[J] = null, J = 0; J < H.length; J++) {
						var X = H[J];
						X !== null && (X.lane &= -536870913);
					}
				a &= ~oe;
			}
			(s !== 0 && ov(t, s, 0), d !== 0 && c === 0 && t.tag !== 0 && (t.suspendedLanes |= d & ~(v & ~r)));
		}
		function ov(t, r, a) {
			((t.pendingLanes |= r), (t.suspendedLanes &= ~r));
			var s = 31 - Me(r);
			((t.entangledLanes |= r), (t.entanglements[s] = t.entanglements[s] | 1073741824 | (a & 261930)));
		}
		function sv(t, r) {
			var a = (t.entangledLanes |= r);
			for (t = t.entanglements; a;) {
				var s = 31 - Me(a),
					c = 1 << s;
				((c & r) | (t[s] & r) && (t[s] |= r), (a &= ~c));
			}
		}
		function uv(t, r) {
			var a = r & -r;
			return ((a = (a & 42) !== 0 ? 1 : lv(a)), (a & (t.suspendedLanes | r)) !== 0 ? 0 : a);
		}
		function lv(t) {
			switch (t) {
				case 2:
					t = 1;
					break;
				case 8:
					t = 4;
					break;
				case 32:
					t = 16;
					break;
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
				case 262144:
				case 524288:
				case 1048576:
				case 2097152:
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432:
					t = 128;
					break;
				case 268435456:
					t = 134217728;
					break;
				default:
					t = 0;
			}
			return t;
		}
		function Mf(t) {
			return ((t &= -t), 2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2);
		}
		function cv() {
			var t = ve.p;
			return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : mb(t.type));
		}
		function fv(t, r) {
			var a = ve.p;
			try {
				return ((ve.p = t), r());
			} finally {
				ve.p = a;
			}
		}
		var Vr = Math.random().toString(36).slice(2),
			nn = "__reactFiber$" + Vr,
			Cn = "__reactProps$" + Vr,
			ss = "__reactContainer$" + Vr,
			dv = "__reactEvents$" + Vr,
			vC = "__reactListeners$" + Vr,
			yC = "__reactHandles$" + Vr,
			hv = "__reactResources$" + Vr,
			us = "__reactMarker$" + Vr,
			Zu = "__reactLoad$" + Vr;
		function Fu(t) {
			(delete t[nn], delete t[Cn], delete t[vC], delete t[yC]);
		}
		function ra(t) {
			var r;
			if ((r = t[nn])) return r;
			for (var a = t.parentNode; a;) {
				if ((r = a[ss] || a[nn])) {
					if (((a = r.alternate), r.child !== null || (a !== null && a.child !== null)))
						for (t = Gp(t); t !== null;) {
							if ((a = t[nn])) return a;
							t = Gp(t);
						}
					return r;
				}
				((t = a), (a = t.parentNode));
			}
			return null;
		}
		function Qa(t) {
			if ((t = t[nn] || t[ss])) {
				var r = t.tag;
				if (r === 5 || r === 6 || r === 13 || r === 31 || r === 26 || r === 27 || r === 3) return t;
			}
			return null;
		}
		function ls(t) {
			var r = t.tag;
			if (r === 5 || r === 26 || r === 27 || r === 6) return t.stateNode;
			throw Error(u(33));
		}
		function Ya(t) {
			var r = t[hv];
			return (r || (r = t[hv] = { hoistableStyles: new Map(), hoistableScripts: new Map() }), r);
		}
		function Kt(t) {
			t[us] = !0;
		}
		function mv(t) {
			t[Zu] = void 0;
		}
		var gv = new Set(),
			vv = {};
		function ia(t, r) {
			(Ka(t, r), Ka(t + "Capture", r));
		}
		function Ka(t, r) {
			for (vv[t] = r, t = 0; t < r.length; t++) gv.add(r[t]);
		}
		var pC = RegExp(
				"^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
			),
			yv = {},
			pv = {};
		function bC(t) {
			return ta.call(pv, t) ? !0 : ta.call(yv, t) ? !1 : pC.test(t) ? (pv[t] = !0) : ((yv[t] = !0), !1);
		}
		var Xe = !1;
		function bv() {
			var t = Xe;
			return ((Xe = !1), t);
		}
		function Qu(t, r, a) {
			if (bC(r))
				if (a === null) t.removeAttribute(r);
				else {
					switch (typeof a) {
						case "undefined":
						case "function":
						case "symbol":
							t.removeAttribute(r);
							return;
						case "boolean":
							var s = r.toLowerCase().slice(0, 5);
							if (s !== "data-" && s !== "aria-") {
								t.removeAttribute(r);
								return;
							}
					}
					t.setAttribute(r, a);
				}
		}
		function Yu(t, r, a) {
			if (a === null) t.removeAttribute(r);
			else {
				switch (typeof a) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						t.removeAttribute(r);
						return;
				}
				t.setAttribute(r, a);
			}
		}
		function Br(t, r, a, s) {
			if (s === null) t.removeAttribute(a);
			else {
				switch (typeof s) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						t.removeAttribute(a);
						return;
				}
				t.setAttributeNS(r, a, s);
			}
		}
		function qn(t) {
			switch (typeof t) {
				case "bigint":
				case "boolean":
				case "number":
				case "string":
				case "undefined":
					return t;
				case "object":
					return t;
				default:
					return "";
			}
		}
		function Sv(t) {
			var r = t.type;
			return (t = t.nodeName) && t.toLowerCase() === "input" && (r === "checkbox" || r === "radio");
		}
		function SC(t, r, a) {
			var s = Object.getOwnPropertyDescriptor(t.constructor.prototype, r);
			if (!t.hasOwnProperty(r) && typeof s < "u" && typeof s.get == "function" && typeof s.set == "function") {
				var c = s.get,
					d = s.set;
				return (
					Object.defineProperty(t, r, {
						configurable: !0,
						get: function () {
							return c.call(this);
						},
						set: function (v) {
							((a = "" + v), d.call(this, v));
						},
					}),
					Object.defineProperty(t, r, { enumerable: s.enumerable }),
					{
						getValue: function () {
							return a;
						},
						setValue: function (v) {
							a = "" + v;
						},
						stopTracking: function () {
							((t._valueTracker = null), delete t[r]);
						},
					}
				);
			}
		}
		function Df(t) {
			if (!t._valueTracker) {
				var r = Sv(t) ? "checked" : "value";
				t._valueTracker = SC(t, r, "" + t[r]);
			}
		}
		function wv(t) {
			if (!t) return !1;
			var r = t._valueTracker;
			if (!r) return !0;
			var a = r.getValue(),
				s = "";
			return (t && (s = Sv(t) ? (t.checked ? "true" : "false") : t.value), (t = s), t !== a ? (r.setValue(t), !0) : !1);
		}
		var wC = /[\n"\\]/g;
		function Yn(t) {
			return t.replace(wC, function (r) {
				return "\\" + r.charCodeAt(0).toString(16) + " ";
			});
		}
		function zf(t, r, a, s, c, d, v, C) {
			((t.name = ""),
				v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean"
					? (t.type = v)
					: t.removeAttribute("type"),
				r != null
					? v === "number"
						? ((r === 0 && t.value === "") || t.value != r) && (t.value = "" + qn(r))
						: t.value !== "" + qn(r) && (t.value = "" + qn(r))
					: (v !== "submit" && v !== "reset") || t.removeAttribute("value"),
				r != null
					? v === "number" && t.value == r
						? If(t, qn(t.value))
						: If(t, qn(r))
					: a != null
						? If(t, qn(a))
						: s != null && t.removeAttribute("value"),
				c == null && d != null && (t.defaultChecked = !!d),
				c != null && (t.checked = c && typeof c != "function" && typeof c != "symbol"),
				C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean"
					? (t.name = "" + qn(C))
					: t.removeAttribute("name"));
		}
		function Ev(t, r, a, s, c, d, v, C) {
			if (
				(d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (t.type = d),
				r != null || a != null)
			) {
				if (!((d !== "submit" && d !== "reset") || r != null)) {
					Df(t);
					return;
				}
				((a = a != null ? "" + qn(a) : ""),
					(r = r != null ? "" + qn(r) : a),
					C || r === t.value || (t.value = r),
					(t.defaultValue = r));
			}
			((s = s ?? c),
				(s = typeof s != "function" && typeof s != "symbol" && !!s),
				(t.checked = C ? t.checked : !!s),
				(t.defaultChecked = !!s),
				v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (t.name = v),
				Df(t));
		}
		function If(t, r) {
			t.defaultValue !== "" + r && (t.defaultValue = "" + r);
		}
		function Ga(t, r, a, s) {
			if (((t = t.options), r)) {
				r = {};
				for (var c = 0; c < a.length; c++) r["$" + a[c]] = !0;
				for (a = 0; a < t.length; a++)
					((c = r.hasOwnProperty("$" + t[a].value)),
						t[a].selected !== c && (t[a].selected = c),
						c && s && (t[a].defaultSelected = !0));
			} else {
				for (a = "" + qn(a), r = null, c = 0; c < t.length; c++) {
					if (t[c].value === a) {
						((t[c].selected = !0), s && (t[c].defaultSelected = !0));
						return;
					}
					r !== null || t[c].disabled || (r = t[c]);
				}
				r !== null && (r.selected = !0);
			}
		}
		function _v(t, r, a) {
			if (r != null && ((r = "" + qn(r)), r !== t.value && (t.value = r), a == null)) {
				t.defaultValue !== r && (t.defaultValue = r);
				return;
			}
			t.defaultValue = a != null ? "" + qn(a) : "";
		}
		function Cv(t, r, a, s) {
			if (r == null) {
				if (s != null) {
					if (a != null) throw Error(u(92));
					if (Ce(s)) {
						if (1 < s.length) throw Error(u(93));
						s = s[0];
					}
					a = s;
				}
				((a ??= ""), (r = a));
			}
			((a = qn(r)),
				(t.defaultValue = a),
				(s = t.textContent),
				s === a && s !== "" && s !== null && (t.value = s),
				Df(t));
		}
		function Xa(t, r) {
			if (r) {
				var a = t.firstChild;
				if (a && a === t.lastChild && a.nodeType === 3) {
					a.nodeValue = r;
					return;
				}
			}
			t.textContent = r;
		}
		var EC = new Set(
			"animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
				" ",
			),
		);
		function Tv(t, r, a) {
			var s = r.indexOf("--") === 0;
			a == null || typeof a == "boolean" || a === ""
				? s
					? t.setProperty(r, "")
					: r === "float"
						? (t.cssFloat = "")
						: (t[r] = "")
				: s
					? t.setProperty(r, a)
					: typeof a != "number" || a === 0 || EC.has(r)
						? r === "float"
							? (t.cssFloat = a)
							: (t[r] = ("" + a).trim())
						: (t[r] = a + "px");
		}
		function xv(t, r, a) {
			if (r != null && typeof r != "object") throw Error(u(62));
			if (((t = t.style), a != null)) {
				for (var s in a)
					!a.hasOwnProperty(s) ||
						(r != null && r.hasOwnProperty(s)) ||
						(s.indexOf("--") === 0 ? t.setProperty(s, "") : s === "float" ? (t.cssFloat = "") : (t[s] = ""), (Xe = !0));
				for (var c in r) ((s = r[c]), r.hasOwnProperty(c) && a[c] !== s && (Tv(t, c, s), (Xe = !0)));
			} else for (var d in r) r.hasOwnProperty(d) && Tv(t, d, r[d]);
		}
		function kf(t) {
			if (t.indexOf("-") === -1) return !1;
			switch (t) {
				case "annotation-xml":
				case "color-profile":
				case "font-face":
				case "font-face-src":
				case "font-face-uri":
				case "font-face-format":
				case "font-face-name":
				case "missing-glyph":
					return !1;
				default:
					return !0;
			}
		}
		var _C = new Map([
				["acceptCharset", "accept-charset"],
				["htmlFor", "for"],
				["httpEquiv", "http-equiv"],
				["crossOrigin", "crossorigin"],
				["accentHeight", "accent-height"],
				["alignmentBaseline", "alignment-baseline"],
				["arabicForm", "arabic-form"],
				["baselineShift", "baseline-shift"],
				["capHeight", "cap-height"],
				["clipPath", "clip-path"],
				["clipRule", "clip-rule"],
				["colorInterpolation", "color-interpolation"],
				["colorInterpolationFilters", "color-interpolation-filters"],
				["colorProfile", "color-profile"],
				["colorRendering", "color-rendering"],
				["dominantBaseline", "dominant-baseline"],
				["enableBackground", "enable-background"],
				["fillOpacity", "fill-opacity"],
				["fillRule", "fill-rule"],
				["floodColor", "flood-color"],
				["floodOpacity", "flood-opacity"],
				["fontFamily", "font-family"],
				["fontSize", "font-size"],
				["fontSizeAdjust", "font-size-adjust"],
				["fontStretch", "font-stretch"],
				["fontStyle", "font-style"],
				["fontVariant", "font-variant"],
				["fontWeight", "font-weight"],
				["glyphName", "glyph-name"],
				["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
				["glyphOrientationVertical", "glyph-orientation-vertical"],
				["horizAdvX", "horiz-adv-x"],
				["horizOriginX", "horiz-origin-x"],
				["imageRendering", "image-rendering"],
				["letterSpacing", "letter-spacing"],
				["lightingColor", "lighting-color"],
				["markerEnd", "marker-end"],
				["markerMid", "marker-mid"],
				["markerStart", "marker-start"],
				["maskType", "mask-type"],
				["overlinePosition", "overline-position"],
				["overlineThickness", "overline-thickness"],
				["paintOrder", "paint-order"],
				["panose-1", "panose-1"],
				["pointerEvents", "pointer-events"],
				["renderingIntent", "rendering-intent"],
				["shapeRendering", "shape-rendering"],
				["stopColor", "stop-color"],
				["stopOpacity", "stop-opacity"],
				["strikethroughPosition", "strikethrough-position"],
				["strikethroughThickness", "strikethrough-thickness"],
				["strokeDasharray", "stroke-dasharray"],
				["strokeDashoffset", "stroke-dashoffset"],
				["strokeLinecap", "stroke-linecap"],
				["strokeLinejoin", "stroke-linejoin"],
				["strokeMiterlimit", "stroke-miterlimit"],
				["strokeOpacity", "stroke-opacity"],
				["strokeWidth", "stroke-width"],
				["textAnchor", "text-anchor"],
				["textDecoration", "text-decoration"],
				["textRendering", "text-rendering"],
				["transformOrigin", "transform-origin"],
				["underlinePosition", "underline-position"],
				["underlineThickness", "underline-thickness"],
				["unicodeBidi", "unicode-bidi"],
				["unicodeRange", "unicode-range"],
				["unitsPerEm", "units-per-em"],
				["vAlphabetic", "v-alphabetic"],
				["vHanging", "v-hanging"],
				["vIdeographic", "v-ideographic"],
				["vMathematical", "v-mathematical"],
				["vectorEffect", "vector-effect"],
				["vertAdvY", "vert-adv-y"],
				["vertOriginX", "vert-origin-x"],
				["vertOriginY", "vert-origin-y"],
				["wordSpacing", "word-spacing"],
				["writingMode", "writing-mode"],
				["xmlnsXlink", "xmlns:xlink"],
				["xHeight", "x-height"],
			]),
			CC =
				/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
		function Ku(t) {
			return CC.test("" + t)
				? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
				: t;
		}
		function wr() {}
		var jf = null;
		function qf(t) {
			return (
				(t = t.target || t.srcElement || window),
				t.correspondingUseElement && (t = t.correspondingUseElement),
				t.nodeType === 3 ? t.parentNode : t
			);
		}
		var Ja = null,
			Wa = null;
		function Ov(t) {
			var r = Qa(t);
			if (r && (t = r.stateNode)) {
				var a = t[Cn] || null;
				e: switch (((t = r.stateNode), r.type)) {
					case "input":
						if (
							(zf(t, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name),
							(r = a.name),
							a.type === "radio" && r != null)
						) {
							for (a = t; a.parentNode;) a = a.parentNode;
							for (a = a.querySelectorAll('input[name="' + Yn("" + r) + '"][type="radio"]'), r = 0; r < a.length; r++) {
								var s = a[r];
								if (s !== t && s.form === t.form) {
									var c = s[Cn] || null;
									if (!c) throw Error(u(90));
									zf(s, c.value, c.defaultValue, c.defaultValue, c.checked, c.defaultChecked, c.type, c.name);
								}
							}
							for (r = 0; r < a.length; r++) ((s = a[r]), s.form === t.form && wv(s));
						}
						break e;
					case "textarea":
						_v(t, a.value, a.defaultValue);
						break e;
					case "select":
						((r = a.value), r != null && Ga(t, !!a.multiple, r, !1));
				}
			}
		}
		var Lf = !1;
		function Av(t, r, a) {
			if (Lf) return t(r, a);
			Lf = !0;
			try {
				return t(r);
			} finally {
				if (((Lf = !1), (Ja !== null || Wa !== null) && (Kl(), Ja && ((r = Ja), (t = Wa), (Wa = Ja = null), Ov(r), t))))
					for (r = 0; r < t.length; r++) Ov(t[r]);
			}
		}
		function cs(t, r) {
			var a = t.stateNode;
			if (a === null) return null;
			var s = a[Cn] || null;
			if (s === null) return null;
			a = s[r];
			e: switch (r) {
				case "onClick":
				case "onClickCapture":
				case "onDoubleClick":
				case "onDoubleClickCapture":
				case "onMouseDown":
				case "onMouseDownCapture":
				case "onMouseMove":
				case "onMouseMoveCapture":
				case "onMouseUp":
				case "onMouseUpCapture":
				case "onMouseEnter":
					((s = !s.disabled) ||
						((t = t.type), (s = !(t === "button" || t === "input" || t === "select" || t === "textarea"))),
						(t = !s));
					break e;
				default:
					t = !1;
			}
			if (t) return null;
			if (a && typeof a != "function") throw Error(u(231, r, typeof a));
			return a;
		}
		var Pr = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
			Uf = !1;
		if (Pr)
			try {
				var fs = {};
				(Object.defineProperty(fs, "passive", {
					get: function () {
						Uf = !0;
					},
				}),
					window.addEventListener("test", fs, fs),
					window.removeEventListener("test", fs, fs));
			} catch {
				Uf = !1;
			}
		var vi = null,
			Vf = null,
			Gu = null;
		function Rv() {
			if (Gu) return Gu;
			var t,
				r = Vf,
				a = r.length,
				s,
				c = "value" in vi ? vi.value : vi.textContent,
				d = c.length;
			for (t = 0; t < a && r[t] === c[t]; t++);
			var v = a - t;
			for (s = 1; s <= v && r[a - s] === c[d - s]; s++);
			return (Gu = c.slice(t, 1 < s ? 1 - s : void 0));
		}
		function Xu(t) {
			var r = t.keyCode;
			return (
				"charCode" in t ? ((t = t.charCode), t === 0 && r === 13 && (t = 13)) : (t = r),
				t === 10 && (t = 13),
				32 <= t || t === 13 ? t : 0
			);
		}
		function Ju() {
			return !0;
		}
		function Nv() {
			return !1;
		}
		function bn(t) {
			function r(a, s, c, d, v) {
				((this._reactName = a),
					(this._targetInst = c),
					(this.type = s),
					(this.nativeEvent = d),
					(this.target = v),
					(this.currentTarget = null));
				for (var C in t) t.hasOwnProperty(C) && ((a = t[C]), (this[C] = a ? a(d) : d[C]));
				return (
					(this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1)
						? Ju
						: Nv),
					(this.isPropagationStopped = Nv),
					this
				);
			}
			return (
				L(r.prototype, {
					preventDefault: function () {
						this.defaultPrevented = !0;
						var a = this.nativeEvent;
						a &&
							(a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1),
							(this.isDefaultPrevented = Ju));
					},
					stopPropagation: function () {
						var a = this.nativeEvent;
						a &&
							(a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
							(this.isPropagationStopped = Ju));
					},
					persist: function () {},
					isPersistent: Ju,
				}),
				r
			);
		}
		var yi = {
				eventPhase: 0,
				bubbles: 0,
				cancelable: 0,
				timeStamp: function (t) {
					return t.timeStamp || Date.now();
				},
				defaultPrevented: 0,
				isTrusted: 0,
			},
			Wu = bn(yi),
			ds = L({}, yi, { view: 0, detail: 0 }),
			TC = bn(ds),
			Bf,
			Pf,
			hs,
			el = L({}, ds, {
				screenX: 0,
				screenY: 0,
				clientX: 0,
				clientY: 0,
				pageX: 0,
				pageY: 0,
				ctrlKey: 0,
				shiftKey: 0,
				altKey: 0,
				metaKey: 0,
				getModifierState: Hf,
				button: 0,
				buttons: 0,
				relatedTarget: function (t) {
					return t.relatedTarget === void 0
						? t.fromElement === t.srcElement
							? t.toElement
							: t.fromElement
						: t.relatedTarget;
				},
				movementX: function (t) {
					return "movementX" in t
						? t.movementX
						: (t !== hs &&
								(hs && t.type === "mousemove"
									? ((Bf = t.screenX - hs.screenX), (Pf = t.screenY - hs.screenY))
									: (Pf = Bf = 0),
								(hs = t)),
							Bf);
				},
				movementY: function (t) {
					return "movementY" in t ? t.movementY : Pf;
				},
			}),
			Mv = bn(el),
			xC = bn(L({}, el, { dataTransfer: 0 })),
			$f = bn(L({}, ds, { relatedTarget: 0 })),
			OC = bn(L({}, yi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })),
			AC = bn(
				L({}, yi, {
					clipboardData: function (t) {
						return "clipboardData" in t ? t.clipboardData : window.clipboardData;
					},
				}),
			),
			Dv = bn(L({}, yi, { data: 0 })),
			RC = {
				Esc: "Escape",
				Spacebar: " ",
				Left: "ArrowLeft",
				Up: "ArrowUp",
				Right: "ArrowRight",
				Down: "ArrowDown",
				Del: "Delete",
				Win: "OS",
				Menu: "ContextMenu",
				Apps: "ContextMenu",
				Scroll: "ScrollLock",
				MozPrintableKey: "Unidentified",
			},
			NC = {
				8: "Backspace",
				9: "Tab",
				12: "Clear",
				13: "Enter",
				16: "Shift",
				17: "Control",
				18: "Alt",
				19: "Pause",
				20: "CapsLock",
				27: "Escape",
				32: " ",
				33: "PageUp",
				34: "PageDown",
				35: "End",
				36: "Home",
				37: "ArrowLeft",
				38: "ArrowUp",
				39: "ArrowRight",
				40: "ArrowDown",
				45: "Insert",
				46: "Delete",
				112: "F1",
				113: "F2",
				114: "F3",
				115: "F4",
				116: "F5",
				117: "F6",
				118: "F7",
				119: "F8",
				120: "F9",
				121: "F10",
				122: "F11",
				123: "F12",
				144: "NumLock",
				145: "ScrollLock",
				224: "Meta",
			},
			MC = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
		function DC(t) {
			var r = this.nativeEvent;
			return r.getModifierState ? r.getModifierState(t) : (t = MC[t]) ? !!r[t] : !1;
		}
		function Hf() {
			return DC;
		}
		var zC = bn(
				L({}, ds, {
					key: function (t) {
						if (t.key) {
							var r = RC[t.key] || t.key;
							if (r !== "Unidentified") return r;
						}
						return t.type === "keypress"
							? ((t = Xu(t)), t === 13 ? "Enter" : String.fromCharCode(t))
							: t.type === "keydown" || t.type === "keyup"
								? NC[t.keyCode] || "Unidentified"
								: "";
					},
					code: 0,
					location: 0,
					ctrlKey: 0,
					shiftKey: 0,
					altKey: 0,
					metaKey: 0,
					repeat: 0,
					locale: 0,
					getModifierState: Hf,
					charCode: function (t) {
						return t.type === "keypress" ? Xu(t) : 0;
					},
					keyCode: function (t) {
						return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
					},
					which: function (t) {
						return t.type === "keypress" ? Xu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
					},
				}),
			),
			zv = bn(
				L({}, el, {
					pointerId: 0,
					width: 0,
					height: 0,
					pressure: 0,
					tangentialPressure: 0,
					tiltX: 0,
					tiltY: 0,
					twist: 0,
					pointerType: 0,
					isPrimary: 0,
				}),
			),
			IC = bn(L({}, yi, { submitter: 0 })),
			kC = bn(
				L({}, ds, {
					touches: 0,
					targetTouches: 0,
					changedTouches: 0,
					altKey: 0,
					metaKey: 0,
					ctrlKey: 0,
					shiftKey: 0,
					getModifierState: Hf,
				}),
			),
			jC = bn(L({}, yi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
			qC = bn(
				L({}, el, {
					deltaX: function (t) {
						return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
					},
					deltaY: function (t) {
						return "deltaY" in t
							? t.deltaY
							: "wheelDeltaY" in t
								? -t.wheelDeltaY
								: "wheelDelta" in t
									? -t.wheelDelta
									: 0;
					},
					deltaZ: 0,
					deltaMode: 0,
				}),
			),
			LC = bn(L({}, yi, { newState: 0, oldState: 0, source: 0 })),
			UC = [9, 13, 27, 32],
			Zf = Pr && "CompositionEvent" in window,
			ms = null;
		Pr && "documentMode" in document && (ms = document.documentMode);
		var VC = Pr && "TextEvent" in window && !ms,
			Iv = Pr && (!Zf || (ms && 8 < ms && 11 >= ms)),
			kv = " ",
			jv = !1;
		function qv(t, r) {
			switch (t) {
				case "keyup":
					return UC.indexOf(r.keyCode) !== -1;
				case "keydown":
					return r.keyCode !== 229;
				case "keypress":
				case "mousedown":
				case "focusout":
					return !0;
				default:
					return !1;
			}
		}
		function Lv(t) {
			return ((t = t.detail), typeof t == "object" && "data" in t ? t.data : null);
		}
		var eo = !1;
		function BC(t, r) {
			switch (t) {
				case "compositionend":
					return Lv(r);
				case "keypress":
					return r.which !== 32 ? null : ((jv = !0), kv);
				case "textInput":
					return ((t = r.data), t === kv && jv ? null : t);
				default:
					return null;
			}
		}
		function PC(t, r) {
			if (eo)
				return t === "compositionend" || (!Zf && qv(t, r)) ? ((t = Rv()), (Gu = Vf = vi = null), (eo = !1), t) : null;
			switch (t) {
				case "paste":
					return null;
				case "keypress":
					if (!(r.ctrlKey || r.altKey || r.metaKey) || (r.ctrlKey && r.altKey)) {
						if (r.char && 1 < r.char.length) return r.char;
						if (r.which) return String.fromCharCode(r.which);
					}
					return null;
				case "compositionend":
					return Iv && r.locale !== "ko" ? null : r.data;
				default:
					return null;
			}
		}
		var $C = {
			color: !0,
			date: !0,
			datetime: !0,
			"datetime-local": !0,
			email: !0,
			month: !0,
			number: !0,
			password: !0,
			range: !0,
			search: !0,
			tel: !0,
			text: !0,
			time: !0,
			url: !0,
			week: !0,
		};
		function Uv(t) {
			var r = t && t.nodeName && t.nodeName.toLowerCase();
			return r === "input" ? !!$C[t.type] : r === "textarea";
		}
		function Vv(t, r, a, s) {
			(Ja ? (Wa ? Wa.push(s) : (Wa = [s])) : (Ja = s),
				(r = tc(r, "onChange")),
				0 < r.length && ((a = new Wu("onChange", "change", null, a, s)), t.push({ event: a, listeners: r })));
		}
		var gs = null,
			vs = null;
		function HC(t) {
			Cp(t, 0);
		}
		function tl(t) {
			if (wv(ls(t))) return t;
		}
		function Bv(t, r) {
			if (t === "change") return r;
		}
		var Pv = !1;
		if (Pr) {
			var Ff;
			if (Pr) {
				var Qf = "oninput" in document;
				if (!Qf) {
					var $v = document.createElement("div");
					($v.setAttribute("oninput", "return;"), (Qf = typeof $v.oninput == "function"));
				}
				Ff = Qf;
			} else Ff = !1;
			Pv = Ff && (!document.documentMode || 9 < document.documentMode);
		}
		function Hv() {
			gs && (gs.detachEvent("onpropertychange", Zv), (vs = gs = null));
		}
		function Zv(t) {
			if (t.propertyName === "value" && tl(vs)) {
				var r = [];
				(Vv(r, vs, t, qf(t)), Av(HC, r));
			}
		}
		function ZC(t, r, a) {
			t === "focusin" ? (Hv(), (gs = r), (vs = a), gs.attachEvent("onpropertychange", Zv)) : t === "focusout" && Hv();
		}
		function FC(t) {
			if (t === "selectionchange" || t === "keyup" || t === "keydown") return tl(vs);
		}
		function QC(t, r) {
			if (t === "click") return tl(r);
		}
		function YC(t, r) {
			if (t === "input" || t === "change") return tl(r);
		}
		function KC(t, r) {
			return (t === r && (t !== 0 || 1 / t === 1 / r)) || (t !== t && r !== r);
		}
		var Ln = typeof Object.is == "function" ? Object.is : KC;
		function ys(t, r) {
			if (Ln(t, r)) return !0;
			if (typeof t != "object" || t === null || typeof r != "object" || r === null) return !1;
			var a = Object.keys(t),
				s = Object.keys(r);
			if (a.length !== s.length) return !1;
			for (s = 0; s < a.length; s++) {
				var c = a[s];
				if (!ta.call(r, c) || !Ln(t[c], r[c])) return !1;
			}
			return !0;
		}
		function Yf(t) {
			if (((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")) return null;
			try {
				return t.activeElement || t.body;
			} catch {
				return t.body;
			}
		}
		function Fv(t) {
			for (; t && t.firstChild;) t = t.firstChild;
			return t;
		}
		function Qv(t, r) {
			var a = Fv(t);
			t = 0;
			for (var s; a;) {
				if (a.nodeType === 3) {
					if (((s = t + a.textContent.length), t <= r && s >= r)) return { node: a, offset: r - t };
					t = s;
				}
				e: {
					for (; a;) {
						if (a.nextSibling) {
							a = a.nextSibling;
							break e;
						}
						a = a.parentNode;
					}
					a = void 0;
				}
				a = Fv(a);
			}
		}
		function Yv(t, r) {
			return t && r
				? t === r
					? !0
					: t && t.nodeType === 3
						? !1
						: r && r.nodeType === 3
							? Yv(t, r.parentNode)
							: "contains" in t
								? t.contains(r)
								: t.compareDocumentPosition
									? !!(t.compareDocumentPosition(r) & 16)
									: !1
				: !1;
		}
		function Kv(t) {
			t =
				t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null
					? t.ownerDocument.defaultView
					: window;
			for (var r = Yf(t.document); r instanceof t.HTMLIFrameElement;) {
				try {
					var a = typeof r.contentWindow.location.href == "string";
				} catch {
					a = !1;
				}
				if (a) t = r.contentWindow;
				else break;
				r = Yf(t.document);
			}
			return r;
		}
		function Kf(t) {
			var r = t && t.nodeName && t.nodeName.toLowerCase();
			return (
				r &&
				((r === "input" &&
					(t.type === "text" ||
						t.type === "search" ||
						t.type === "tel" ||
						t.type === "url" ||
						t.type === "password")) ||
					r === "textarea" ||
					t.contentEditable === "true")
			);
		}
		var GC = Pr && "documentMode" in document && 11 >= document.documentMode,
			to = null,
			Gf = null,
			ps = null,
			Xf = !1;
		function Gv(t, r, a) {
			var s = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
			Xf ||
				to == null ||
				to !== Yf(s) ||
				((s = to),
				"selectionStart" in s && Kf(s)
					? (s = { start: s.selectionStart, end: s.selectionEnd })
					: ((s = ((s.ownerDocument && s.ownerDocument.defaultView) || window).getSelection()),
						(s = {
							anchorNode: s.anchorNode,
							anchorOffset: s.anchorOffset,
							focusNode: s.focusNode,
							focusOffset: s.focusOffset,
						})),
				(ps && ys(ps, s)) ||
					((ps = s),
					(s = tc(Gf, "onSelect")),
					0 < s.length &&
						((r = new Wu("onSelect", "select", null, r, a)), t.push({ event: r, listeners: s }), (r.target = to))));
		}
		function aa(t, r) {
			var a = {};
			return ((a[t.toLowerCase()] = r.toLowerCase()), (a["Webkit" + t] = "webkit" + r), (a["Moz" + t] = "moz" + r), a);
		}
		var no = {
				animationend: aa("Animation", "AnimationEnd"),
				animationiteration: aa("Animation", "AnimationIteration"),
				animationstart: aa("Animation", "AnimationStart"),
				transitionrun: aa("Transition", "TransitionRun"),
				transitionstart: aa("Transition", "TransitionStart"),
				transitioncancel: aa("Transition", "TransitionCancel"),
				transitionend: aa("Transition", "TransitionEnd"),
			},
			Jf = {},
			Xv = {};
		Pr &&
			((Xv = document.createElement("div").style),
			"AnimationEvent" in window ||
				(delete no.animationend.animation, delete no.animationiteration.animation, delete no.animationstart.animation),
			"TransitionEvent" in window || delete no.transitionend.transition);
		function oa(t) {
			if (Jf[t]) return Jf[t];
			if (!no[t]) return t;
			var r = no[t],
				a;
			for (a in r) if (r.hasOwnProperty(a) && a in Xv) return (Jf[t] = r[a]);
			return t;
		}
		var Jv = oa("animationend"),
			Wv = oa("animationiteration"),
			ey = oa("animationstart"),
			XC = oa("transitionrun"),
			JC = oa("transitionstart"),
			WC = oa("transitioncancel"),
			ty = oa("transitionend"),
			ny = new Map(),
			Wf =
				"abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
					" ",
				);
		Wf.push("scrollEnd");
		function lr(t, r) {
			(ny.set(t, r), ia(r, [t]));
		}
		var eT = 0;
		function $r(t, r) {
			if (t.name != null && t.name !== "auto") return t.name;
			if (r.autoName !== null) return r.autoName;
			t = hr.identifierPrefix;
			var a = eT++;
			return ((t = "_" + t + "t_" + a.toString(32) + "_"), (r.autoName = t));
		}
		function ry(t) {
			if (t == null || typeof t == "string") return t;
			var r = null,
				a = _o;
			if (a !== null)
				for (var s = 0; s < a.length; s++) {
					var c = t[a[s]];
					if (c != null) {
						if (c === "none") return "none";
						r = r == null ? c : r + (" " + c);
					}
				}
			return r ?? t.default;
		}
		function Hr(t, r) {
			return ((t = ry(t)), (r = ry(r)), r == null ? (t === "auto" ? null : t) : r === "auto" ? null : r);
		}
		var nl =
				typeof reportError == "function"
					? reportError
					: function (t) {
							if (typeof window == "object" && typeof window.ErrorEvent == "function") {
								var r = new window.ErrorEvent("error", {
									bubbles: !0,
									cancelable: !0,
									message:
										typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
									error: t,
								});
								if (!window.dispatchEvent(r)) return;
							} else if (typeof process == "object" && typeof process.emit == "function") {
								process.emit("uncaughtException", t);
								return;
							}
							console.error(t);
						},
			Kn = [],
			ro = 0,
			ed = 0;
		function rl() {
			for (var t = ro, r = (ed = ro = 0); r < t;) {
				var a = Kn[r];
				Kn[r++] = null;
				var s = Kn[r];
				Kn[r++] = null;
				var c = Kn[r];
				Kn[r++] = null;
				var d = Kn[r];
				if (((Kn[r++] = null), s !== null && c !== null)) {
					var v = s.pending;
					(v === null ? (c.next = c) : ((c.next = v.next), (v.next = c)), (s.pending = c));
				}
				d !== 0 && iy(a, c, d);
			}
		}
		function il(t, r, a, s) {
			((Kn[ro++] = t),
				(Kn[ro++] = r),
				(Kn[ro++] = a),
				(Kn[ro++] = s),
				(ed |= s),
				(t.lanes |= s),
				(t = t.alternate),
				t !== null && (t.lanes |= s));
		}
		function td(t, r, a, s) {
			return (il(t, r, a, s), al(t));
		}
		function sa(t, r) {
			return (il(t, null, null, r), al(t));
		}
		function iy(t, r, a) {
			t.lanes |= a;
			var s = t.alternate;
			s !== null && (s.lanes |= a);
			for (var c = !1, d = t.return; d !== null;)
				((d.childLanes |= a),
					(s = d.alternate),
					s !== null && (s.childLanes |= a),
					d.tag === 22 && ((t = d.stateNode), t === null || t._visibility & 1 || (c = !0)),
					(t = d),
					(d = d.return));
			return t.tag === 3
				? ((d = t.stateNode),
					c &&
						r !== null &&
						((c = 31 - Me(a)),
						(t = d.hiddenUpdates),
						(s = t[c]),
						s === null ? (t[c] = [r]) : s.push(r),
						(r.lane = a | 536870912)),
					d)
				: null;
		}
		function al(t) {
			if (50 < Vs) throw ((Vs = 0), (Yl = null), Error(u(185)));
			for (var r = t.return; r !== null;) ((t = r), (r = t.return));
			return t.tag === 3 ? t.stateNode : null;
		}
		var io = {};
		function tT(t, r, a, s) {
			((this.tag = t),
				(this.key = a),
				(this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null),
				(this.index = 0),
				(this.refCleanup = this.ref = null),
				(this.pendingProps = r),
				(this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
				(this.mode = s),
				(this.subtreeFlags = this.flags = 0),
				(this.deletions = null),
				(this.childLanes = this.lanes = 0),
				(this.alternate = null));
		}
		function Tn(t, r, a, s) {
			return new tT(t, r, a, s);
		}
		function nd(t) {
			return ((t = t.prototype), !(!t || !t.isReactComponent));
		}
		function Zr(t, r) {
			var a = t.alternate;
			return (
				a === null
					? ((a = Tn(t.tag, r, t.key, t.mode)),
						(a.elementType = t.elementType),
						(a.type = t.type),
						(a.stateNode = t.stateNode),
						(a.alternate = t),
						(t.alternate = a))
					: ((a.pendingProps = r), (a.type = t.type), (a.flags = 0), (a.subtreeFlags = 0), (a.deletions = null)),
				(a.flags = t.flags & 1206910976),
				(a.childLanes = t.childLanes),
				(a.lanes = t.lanes),
				(a.child = t.child),
				(a.memoizedProps = t.memoizedProps),
				(a.memoizedState = t.memoizedState),
				(a.updateQueue = t.updateQueue),
				(r = t.dependencies),
				(a.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }),
				(a.sibling = t.sibling),
				(a.index = t.index),
				(a.ref = t.ref),
				(a.refCleanup = t.refCleanup),
				a
			);
		}
		function ay(t, r) {
			t.flags &= 1206910978;
			var a = t.alternate;
			return (
				a === null
					? ((t.childLanes = 0),
						(t.lanes = r),
						(t.child = null),
						(t.subtreeFlags = 0),
						(t.memoizedProps = null),
						(t.memoizedState = null),
						(t.updateQueue = null),
						(t.dependencies = null),
						(t.stateNode = null))
					: ((t.childLanes = a.childLanes),
						(t.lanes = a.lanes),
						(t.child = a.child),
						(t.subtreeFlags = 0),
						(t.deletions = null),
						(t.memoizedProps = a.memoizedProps),
						(t.memoizedState = a.memoizedState),
						(t.updateQueue = a.updateQueue),
						(t.type = a.type),
						(r = a.dependencies),
						(t.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext })),
				t
			);
		}
		function ol(t, r, a, s, c, d) {
			var v = 0;
			if (((s = t), typeof s == "function")) nd(s) && (v = 1);
			else if (typeof s == "string")
				v = Nx(t, a, Qe.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
			else
				e: switch (s) {
					case ue:
						return ((t = Tn(31, a, r, c)), (t.elementType = ue), (t.lanes = d), t);
					case R:
						return ua(a.children, c, d, r);
					case P:
						((v = 8), (c |= 24));
						break;
					case Z:
						return ((t = Tn(12, a, r, c | 2)), (t.elementType = Z), (t.lanes = d), t);
					case re:
						return ((t = Tn(13, a, r, c)), (t.elementType = re), (t.lanes = d), t);
					case U:
						return ((t = Tn(19, a, r, c)), (t.elementType = U), (t.lanes = d), t);
					case xe:
					case k:
						return (
							(t = c | 32),
							(t = Tn(30, a, r, t)),
							(t.elementType = k),
							(t.lanes = d),
							(t.stateNode = { autoName: null, paired: null, clones: null, ref: null }),
							t
						);
					default:
						if (typeof s == "object" && s !== null)
							switch (s.$$typeof) {
								case V:
									v = 10;
									break e;
								case G:
									v = 9;
									break e;
								case ee:
									v = 11;
									break e;
								case te:
									v = 14;
									break e;
								case Y:
									((v = 16), (s = null));
									break e;
							}
						((v = 29), (a = Error(u(130, t === null ? "null" : typeof t, ""))), (s = null));
				}
			return ((r = Tn(v, a, r, c)), (r.elementType = t), (r.type = s), (r.lanes = d), r);
		}
		function ua(t, r, a, s) {
			return ((t = Tn(7, t, s, r)), (t.lanes = a), t);
		}
		function rd(t, r, a) {
			return ((t = Tn(6, t, null, r)), (t.lanes = a), t);
		}
		function oy(t) {
			var r = Tn(18, null, null, 0);
			return ((r.stateNode = t), r);
		}
		function id(t, r, a) {
			return (
				(r = Tn(4, t.children !== null ? t.children : [], t.key, r)),
				(r.lanes = a),
				(r.stateNode = { containerInfo: t.containerInfo, pendingChildren: null, implementation: t.implementation }),
				r
			);
		}
		var sy = new WeakMap();
		function Gn(t, r) {
			if (typeof t == "object" && t !== null) {
				var a = sy.get(t);
				return a !== void 0 ? a : ((r = { value: t, source: r, stack: Fa(r) }), sy.set(t, r), r);
			}
			return { value: t, source: r, stack: Fa(r) };
		}
		var ao = [],
			oo = 0,
			sl = null,
			bs = 0,
			Xn = [],
			Jn = 0,
			pi = null,
			Er = 1,
			_r = "";
		function Fr(t, r) {
			((ao[oo++] = bs), (ao[oo++] = sl), (sl = t), (bs = r));
		}
		function uy(t, r, a) {
			((Xn[Jn++] = Er), (Xn[Jn++] = _r), (Xn[Jn++] = pi), (pi = t));
			var s = Er;
			t = _r;
			var c = 32 - Me(s) - 1;
			((s &= ~(1 << c)), (a += 1));
			var d = 32 - Me(r) + c;
			if (30 < d) {
				var v = c - (c % 5);
				((d = (s & ((1 << v) - 1)).toString(32)),
					(s >>= v),
					(c -= v),
					(Er = (1 << (32 - Me(r) + c)) | (a << c) | s),
					(_r = d + t));
			} else ((Er = (1 << d) | (a << c) | s), (_r = t));
		}
		function ul(t) {
			t.return !== null && (Fr(t, 1), uy(t, 1, 0));
		}
		function ad(t) {
			for (; t === sl;) ((sl = ao[--oo]), (ao[oo] = null), (bs = ao[--oo]), (ao[oo] = null));
			for (; t === pi;)
				((pi = Xn[--Jn]), (Xn[Jn] = null), (_r = Xn[--Jn]), (Xn[Jn] = null), (Er = Xn[--Jn]), (Xn[Jn] = null));
		}
		function ly(t, r) {
			((Xn[Jn++] = Er), (Xn[Jn++] = _r), (Xn[Jn++] = pi), (Er = r.id), (_r = r.overflow), (pi = t));
		}
		var Gt = null,
			gt = null,
			Ve = !1,
			bi = null,
			Wn = !1,
			od = Error(u(519));
		function Si(t) {
			throw (
				Ss(Gn(Error(u(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), t)),
				od
			);
		}
		function cy(t) {
			var r = t.stateNode,
				a = t.type,
				s = t.memoizedProps;
			switch (((r[nn] = t), (r[Cn] = s), a)) {
				case "dialog":
					($e("cancel", r), $e("close", r));
					break;
				case "iframe":
				case "object":
				case "embed":
					$e("load", r);
					break;
				case "video":
				case "audio":
					for (a = 0; a < Ps.length; a++) $e(Ps[a], r);
					break;
				case "source":
					$e("error", r);
					break;
				case "img":
				case "image":
				case "link":
					($e("error", r), $e("load", r));
					break;
				case "details":
					$e("toggle", r);
					break;
				case "input":
					($e("invalid", r), Ev(r, s.value, s.defaultValue, s.checked, s.defaultChecked, s.type, s.name, !0));
					break;
				case "select":
					$e("invalid", r);
					break;
				case "textarea":
					($e("invalid", r), Cv(r, s.value, s.defaultValue, s.children));
			}
			((a = s.children),
				(typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
				r.textContent === "" + a ||
				s.suppressHydrationWarning === !0 ||
				Rp(r.textContent, a)
					? (s.popover != null && ($e("beforetoggle", r), $e("toggle", r)),
						s.onScroll != null && $e("scroll", r),
						s.onScrollEnd != null && $e("scrollend", r),
						s.onClick != null && (r.onclick = wr),
						(r = !0))
					: (r = !1),
				r || Si(t, !0));
		}
		function ll(t) {
			for (Gt = t.return; Gt;)
				switch (Gt.tag) {
					case 5:
					case 31:
					case 13:
						Wn = !1;
						return;
					case 27:
					case 3:
						Wn = !0;
						return;
					default:
						Gt = Gt.return;
				}
		}
		function so(t) {
			if (t !== Gt) return !1;
			if (!Ve) return (ll(t), (Ve = !0), !1);
			var r = t.tag,
				a;
			if (
				((a = r !== 3 && r !== 27) &&
					((a = r === 5) && ((a = t.type), (a = !(a !== "form" && a !== "button") || kh(t.type, t.memoizedProps))),
					(a = !a)),
				a && gt && Si(t),
				ll(t),
				r === 13)
			) {
				if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t)) throw Error(u(317));
				gt = Kp(t);
			} else if (r === 31) {
				if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t)) throw Error(u(317));
				gt = Kp(t);
			} else
				r === 27
					? ((r = gt), Ii(t.type) ? ((t = Hh), (Hh = null), (gt = t)) : (gt = r))
					: (gt = Gt ? nr(t.stateNode.nextSibling) : null);
			return !0;
		}
		function la() {
			((gt = Gt = null), (Ve = !1));
		}
		function sd() {
			var t = bi;
			return (t !== null && (An === null ? (An = t) : An.push.apply(An, t), (bi = null)), t);
		}
		function Ss(t) {
			bi === null ? (bi = [t]) : bi.push(t);
		}
		var ud = Et(null),
			ca = null,
			Qr = null;
		function wi(t, r, a) {
			(Ue(ud, r._currentValue), (r._currentValue = a));
		}
		function Yr(t) {
			((t._currentValue = ud.current), et(ud));
		}
		function cl(t, r, a) {
			for (; t !== null;) {
				var s = t.alternate;
				if (
					((t.childLanes & r) !== r
						? ((t.childLanes |= r), s !== null && (s.childLanes |= r))
						: s !== null && (s.childLanes & r) !== r && (s.childLanes |= r),
					t === a)
				)
					break;
				t = t.return;
			}
		}
		function ld(t, r, a, s) {
			var c = t.child;
			for (c !== null && (c.return = t); c !== null;) {
				var d = c.dependencies;
				if (d !== null) {
					var v = c.child;
					d = d.firstContext;
					e: for (; d !== null;) {
						var C = d;
						d = c;
						for (var D = 0; D < r.length; D++)
							if (C.context === r[D]) {
								((d.lanes |= a), (C = d.alternate), C !== null && (C.lanes |= a), cl(d.return, a, t), s || (v = null));
								break e;
							}
						d = C.next;
					}
				} else if (c.tag === 18) {
					if (((v = c.return), v === null)) throw Error(u(341));
					((v.lanes |= a), (d = v.alternate), d !== null && (d.lanes |= a), cl(v, a, t), (v = null));
				} else
					c.tag === 13 && c.memoizedState !== null && c.memoizedState.dehydrated === null
						? ((c.lanes |= a),
							(v = c.alternate),
							v !== null && (v.lanes |= a),
							cl(c.return, a, t),
							(v = c.child),
							(v = v !== null ? v.sibling : null))
						: (v = c.child);
				if (v !== null) v.return = c;
				else
					for (v = c; v !== null;) {
						if (v === t) {
							v = null;
							break;
						}
						if (((c = v.sibling), c !== null)) {
							((c.return = v.return), (v = c));
							break;
						}
						v = v.return;
					}
				c = v;
			}
		}
		function fa(t, r, a, s) {
			t = null;
			for (var c = r, d = !1; c !== null;) {
				if (!d) {
					if ((c.flags & 524288) !== 0) d = !0;
					else if ((c.flags & 262144) !== 0) break;
				}
				if (c.tag === 10) {
					var v = c.alternate;
					if (v === null) throw Error(u(387));
					if (((v = v.memoizedProps), v !== null)) {
						var C = c.type;
						Ln(c.pendingProps.value, v.value) || (t !== null ? t.push(C) : (t = [C]));
					}
				} else if (c === Fn.current) {
					if (((v = c.alternate), v === null)) throw Error(u(387));
					v.memoizedState.memoizedState !== c.memoizedState.memoizedState && (t !== null ? t.push(zo) : (t = [zo]));
				}
				c = c.return;
			}
			return (t !== null && ld(r, t, a, s), (r.flags |= 262144), t !== null);
		}
		function fl(t) {
			for (t = t.firstContext; t !== null;) {
				if (!Ln(t.context._currentValue, t.memoizedValue)) return !0;
				t = t.next;
			}
			return !1;
		}
		function da(t) {
			((ca = t), (Qr = null), (t = t.dependencies), t !== null && (t.firstContext = null));
		}
		function rn(t) {
			return fy(ca, t);
		}
		function dl(t, r) {
			return (ca === null && da(t), fy(t, r));
		}
		function fy(t, r) {
			var a = r._currentValue;
			if (((r = { context: r, memoizedValue: a, next: null }), Qr === null)) {
				if (t === null) throw Error(u(308));
				((Qr = r), (t.dependencies = { lanes: 0, firstContext: r }), (t.flags |= 524288));
			} else Qr = Qr.next = r;
			return a;
		}
		var nT =
				typeof AbortController < "u"
					? AbortController
					: function () {
							var t = [],
								r = (this.signal = {
									aborted: !1,
									addEventListener: function (a, s) {
										t.push(s);
									},
								});
							this.abort = function () {
								((r.aborted = !0),
									t.forEach(function (a) {
										return a();
									}));
							};
						},
			rT = n.unstable_scheduleCallback,
			iT = n.unstable_NormalPriority,
			Lt = { $$typeof: V, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
		function cd() {
			return { controller: new nT(), data: new Map(), refCount: 0 };
		}
		function ws(t) {
			(t.refCount--,
				t.refCount === 0 &&
					rT(iT, function () {
						t.controller.abort();
					}));
		}
		function dy(t, r) {
			if ((t.pendingLanes & 4194048) !== 0) {
				var a = t.transitionTypes;
				for (a === null && (a = t.transitionTypes = []), t = 0; t < r.length; t++) {
					var s = r[t];
					a.indexOf(s) === -1 && a.push(s);
				}
			}
		}
		var Es = null;
		function aT(t) {
			var r = t.transitionTypes;
			return ((t.transitionTypes = null), r);
		}
		var _s = null,
			fd = 0,
			ha = 0,
			uo = null;
		function oT(t, r) {
			if (_s === null) {
				var a = (_s = []);
				((fd = 0),
					(ha = Oh()),
					(uo = {
						status: "pending",
						value: void 0,
						then: function (s) {
							a.push(s);
						},
					}));
			}
			return (fd++, r.then(hy, hy), r);
		}
		function hy() {
			if (--fd === 0 && ((Es = null), _s !== null)) {
				uo !== null && (uo.status = "fulfilled");
				var t = _s;
				((_s = null), (ha = 0), (uo = null));
				for (var r = 0; r < t.length; r++) (0, t[r])();
			}
		}
		function sT(t, r) {
			var a = [],
				s = {
					status: "pending",
					value: null,
					reason: null,
					then: function (c) {
						a.push(c);
					},
				};
			return (
				t.then(
					function () {
						((s.status = "fulfilled"), (s.value = r));
						for (var c = 0; c < a.length; c++) (0, a[c])(r);
					},
					function (c) {
						for (s.status = "rejected", s.reason = c, c = 0; c < a.length; c++) (0, a[c])(void 0);
					},
				),
				s
			);
		}
		var my = ce.S;
		ce.S = function (t, r) {
			if (((rp = tn()), typeof r == "object" && r !== null && typeof r.then == "function" && oT(t, r), Es !== null))
				for (var a = Oo; a !== null;) (dy(a, Es), (a = a.next));
			if (((a = t.types), a !== null)) {
				for (var s = Oo; s !== null;) (dy(s, a), (s = s.next));
				if (ha !== 0) {
					((s = Es), s === null && (s = Es = []));
					for (var c = 0; c < a.length; c++) {
						var d = a[c];
						s.indexOf(d) === -1 && s.push(d);
					}
				}
			}
			my !== null && my(t, r);
		};
		var ma = Et(null);
		function dd() {
			var t = ma.current;
			return t !== null ? t : dt.pooledCache;
		}
		function hl(t, r) {
			r === null ? Ue(ma, ma.current) : Ue(ma, r.pool);
		}
		function gy() {
			var t = dd();
			return t === null ? null : { parent: Lt._currentValue, pool: t };
		}
		var lo = Error(u(460)),
			hd = Error(u(474)),
			ml = Error(u(542)),
			gl = { then: function () {} };
		function vy(t) {
			return ((t = t.status), t === "fulfilled" || t === "rejected");
		}
		function yy(t, r, a) {
			switch (((a = t[a]), a === void 0 ? t.push(r) : a !== r && (r.then(wr, wr), (r = a)), r.status)) {
				case "fulfilled":
					return r.value;
				case "rejected":
					throw ((t = r.reason), by(t), t === void 0 && !("reason" in r) ? Error(u(600)) : t);
				default:
					if (typeof r.status == "string") r.then(wr, wr);
					else {
						if (((t = dt), t !== null && 100 < t.shellSuspendCounter)) throw Error(u(482));
						((t = r),
							(t.status = "pending"),
							t.then(
								function (s) {
									if (r.status === "pending") {
										var c = r;
										((c.status = "fulfilled"), (c.value = s));
									}
								},
								function (s) {
									if (r.status === "pending") {
										var c = r;
										((c.status = "rejected"), (c.reason = s));
									}
								},
							));
					}
					switch (r.status) {
						case "fulfilled":
							return r.value;
						case "rejected":
							throw ((t = r.reason), by(t), t);
					}
					throw ((va = r), lo);
			}
		}
		function ga(t) {
			try {
				var r = t._init;
				return r(t._payload);
			} catch (a) {
				throw a !== null && typeof a == "object" && typeof a.then == "function" ? ((va = a), lo) : a;
			}
		}
		var va = null;
		function py() {
			if (va === null) throw Error(u(459));
			var t = va;
			return ((va = null), t);
		}
		function by(t) {
			if (t === lo || t === ml) throw Error(u(483));
		}
		var co = null,
			Cs = 0;
		function vl(t) {
			var r = Cs;
			return ((Cs += 1), co === null && (co = []), yy(co, t, r));
		}
		function Ei(t, r) {
			((r = r.props.ref), (t.ref = r !== void 0 ? r : null));
		}
		function yl(t, r) {
			throw r.$$typeof === $
				? Error(u(525))
				: ((t = Object.prototype.toString.call(r)),
					Error(u(31, t === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : t)));
		}
		function Sy(t) {
			function r(F, B) {
				if (t) {
					var K = F.deletions;
					K === null ? ((F.deletions = [B]), (F.flags |= 16)) : K.push(B);
				}
			}
			function a(F, B) {
				if (!t) return null;
				for (; B !== null;) (r(F, B), (B = B.sibling));
				return null;
			}
			function s(F) {
				for (var B = new Map(); F !== null;) (F.key === null ? B.set(F.index, F) : B.set(F.key, F), (F = F.sibling));
				return B;
			}
			function c(F, B) {
				return ((F = Zr(F, B)), (F.index = 0), (F.sibling = null), F);
			}
			function d(F, B, K) {
				return (
					(F.index = K),
					t
						? ((K = F.alternate),
							K !== null ? ((K = K.index), K < B ? ((F.flags |= 2), B) : K) : ((F.flags |= 134217730), B))
						: ((F.flags |= 1048576), B)
				);
			}
			function v(F) {
				return (t && F.alternate === null && (F.flags |= 134217730), F);
			}
			function C(F, B, K, ie) {
				return B === null || B.tag !== 6
					? ((B = rd(K, F.mode, ie)), (B.return = F), B)
					: ((B = c(B, K)), (B.return = F), B);
			}
			function D(F, B, K, ie) {
				var Se = K.type;
				return Se === R
					? ((F = J(F, B, K.props.children, ie, K.key)), Ei(F, K), F)
					: B !== null &&
						  (B.elementType === Se || (typeof Se == "object" && Se !== null && Se.$$typeof === Y && ga(Se) === B.type))
						? ((B = c(B, K.props)), Ei(B, K), (B.return = F), B)
						: ((B = ol(K.type, K.key, K.props, null, F.mode, ie)), Ei(B, K), (B.return = F), B);
			}
			function Q(F, B, K, ie) {
				return B === null ||
					B.tag !== 4 ||
					B.stateNode.containerInfo !== K.containerInfo ||
					B.stateNode.implementation !== K.implementation
					? ((B = id(K, F.mode, ie)), (B.return = F), B)
					: ((B = c(B, K.children || [])), (B.return = F), B);
			}
			function J(F, B, K, ie, Se) {
				return B === null || B.tag !== 7
					? ((B = ua(K, F.mode, ie, Se)), (B.return = F), B)
					: ((B = c(B, K)), (B.return = F), B);
			}
			function oe(F, B, K) {
				if ((typeof B == "string" && B !== "") || typeof B == "number" || typeof B == "bigint")
					return ((B = rd("" + B, F.mode, K)), (B.return = F), B);
				if (typeof B == "object" && B !== null) {
					switch (B.$$typeof) {
						case ne:
							return ((K = ol(B.type, B.key, B.props, null, F.mode, K)), Ei(K, B), (K.return = F), K);
						case M:
							return ((B = id(B, F.mode, K)), (B.return = F), B);
						case Y:
							return ((B = ga(B)), oe(F, B, K));
					}
					if (Ce(B) || fe(B)) return ((B = ua(B, F.mode, K, null)), (B.return = F), B);
					if (typeof B.then == "function") return oe(F, vl(B), K);
					if (B.$$typeof === V) return oe(F, dl(F, B), K);
					yl(F, B);
				}
				return null;
			}
			function H(F, B, K, ie) {
				var Se = B !== null ? B.key : null;
				if ((typeof K == "string" && K !== "") || typeof K == "number" || typeof K == "bigint")
					return Se !== null ? null : C(F, B, "" + K, ie);
				if (typeof K == "object" && K !== null) {
					switch (K.$$typeof) {
						case ne:
							return K.key === Se ? D(F, B, K, ie) : null;
						case M:
							return K.key === Se ? Q(F, B, K, ie) : null;
						case Y:
							return ((K = ga(K)), H(F, B, K, ie));
					}
					if (Ce(K) || fe(K)) return Se !== null ? null : J(F, B, K, ie, null);
					if (typeof K.then == "function") return H(F, B, vl(K), ie);
					if (K.$$typeof === V) return H(F, B, dl(F, K), ie);
					yl(F, K);
				}
				return null;
			}
			function X(F, B, K, ie, Se) {
				if ((typeof ie == "string" && ie !== "") || typeof ie == "number" || typeof ie == "bigint")
					return ((F = F.get(K) || null), C(B, F, "" + ie, Se));
				if (typeof ie == "object" && ie !== null) {
					switch (ie.$$typeof) {
						case ne:
							return ((F = F.get(ie.key === null ? K : ie.key) || null), D(B, F, ie, Se));
						case M:
							return ((F = F.get(ie.key === null ? K : ie.key) || null), Q(B, F, ie, Se));
						case Y:
							return ((ie = ga(ie)), X(F, B, K, ie, Se));
					}
					if (Ce(ie) || fe(ie)) return ((F = F.get(K) || null), J(B, F, ie, Se, null));
					if (typeof ie.then == "function") return X(F, B, K, vl(ie), Se);
					if (ie.$$typeof === V) return X(F, B, K, dl(B, ie), Se);
					yl(B, ie);
				}
				return null;
			}
			function he(F, B, K, ie) {
				for (var Se = null, Ze = null, Re = B, Ie = (B = 0), Bt = null; Re !== null && Ie < K.length; Ie++) {
					Re.index > Ie ? ((Bt = Re), (Re = null)) : (Bt = Re.sibling);
					var Ye = H(F, Re, K[Ie], ie);
					if (Ye === null) {
						Re === null && (Re = Bt);
						break;
					}
					(t && Re && Ye.alternate === null && r(F, Re),
						(B = d(Ye, B, Ie)),
						Ze === null ? (Se = Ye) : (Ze.sibling = Ye),
						(Ze = Ye),
						(Re = Bt));
				}
				if (Ie === K.length) return (a(F, Re), Ve && Fr(F, Ie), Se);
				if (Re === null) {
					for (; Ie < K.length; Ie++)
						((Re = oe(F, K[Ie], ie)),
							Re !== null && ((B = d(Re, B, Ie)), Ze === null ? (Se = Re) : (Ze.sibling = Re), (Ze = Re)));
					return (Ve && Fr(F, Ie), Se);
				}
				for (Re = s(Re); Ie < K.length; Ie++)
					((Bt = X(Re, F, Ie, K[Ie], ie)),
						Bt !== null &&
							(t && ((Ye = Bt.alternate), Ye !== null && Re.delete(Ye.key === null ? Ie : Ye.key)),
							(B = d(Bt, B, Ie)),
							Ze === null ? (Se = Bt) : (Ze.sibling = Bt),
							(Ze = Bt)));
				return (
					t &&
						Re.forEach(function (Ui) {
							return r(F, Ui);
						}),
					Ve && Fr(F, Ie),
					Se
				);
			}
			function we(F, B, K, ie) {
				if (K == null) throw Error(u(151));
				for (
					var Se = null, Ze = null, Re = B, Ie = (B = 0), Bt = null, Ye = K.next();
					Re !== null && !Ye.done;
					Ie++, Ye = K.next()
				) {
					Re.index > Ie ? ((Bt = Re), (Re = null)) : (Bt = Re.sibling);
					var Ui = H(F, Re, Ye.value, ie);
					if (Ui === null) {
						Re === null && (Re = Bt);
						break;
					}
					(t && Re && Ui.alternate === null && r(F, Re),
						(B = d(Ui, B, Ie)),
						Ze === null ? (Se = Ui) : (Ze.sibling = Ui),
						(Ze = Ui),
						(Re = Bt));
				}
				if (Ye.done) return (a(F, Re), Ve && Fr(F, Ie), Se);
				if (Re === null) {
					for (; !Ye.done; Ie++, Ye = K.next())
						((Ye = oe(F, Ye.value, ie)),
							Ye !== null && ((B = d(Ye, B, Ie)), Ze === null ? (Se = Ye) : (Ze.sibling = Ye), (Ze = Ye)));
					return (Ve && Fr(F, Ie), Se);
				}
				for (Re = s(Re); !Ye.done; Ie++, Ye = K.next())
					((Ye = X(Re, F, Ie, Ye.value, ie)),
						Ye !== null &&
							(t && ((Bt = Ye.alternate), Bt !== null && Re.delete(Bt.key === null ? Ie : Bt.key)),
							(B = d(Ye, B, Ie)),
							Ze === null ? (Se = Ye) : (Ze.sibling = Ye),
							(Ze = Ye)));
				return (
					t &&
						Re.forEach(function (Zx) {
							return r(F, Zx);
						}),
					Ve && Fr(F, Ie),
					Se
				);
			}
			function Le(F, B, K, ie) {
				if (
					(typeof K == "object" &&
						K !== null &&
						K.type === R &&
						K.key === null &&
						K.props.ref === void 0 &&
						(K = K.props.children),
					typeof K == "object" && K !== null)
				) {
					switch (K.$$typeof) {
						case ne:
							e: {
								for (var Se = K.key; B !== null;) {
									if (B.key === Se) {
										if (((Se = K.type), Se === R)) {
											if (B.tag === 7) {
												(a(F, B.sibling), (ie = c(B, K.props.children)), Ei(ie, K), (ie.return = F), (F = ie));
												break e;
											}
										} else if (
											B.elementType === Se ||
											(typeof Se == "object" && Se !== null && Se.$$typeof === Y && ga(Se) === B.type)
										) {
											(a(F, B.sibling), (ie = c(B, K.props)), Ei(ie, K), (ie.return = F), (F = ie));
											break e;
										}
										a(F, B);
										break;
									} else r(F, B);
									B = B.sibling;
								}
								K.type === R
									? ((ie = ua(K.props.children, F.mode, ie, K.key)), Ei(ie, K), (ie.return = F), (F = ie))
									: ((ie = ol(K.type, K.key, K.props, null, F.mode, ie)), Ei(ie, K), (ie.return = F), (F = ie));
							}
							return v(F);
						case M:
							e: {
								for (Se = K.key; B !== null;) {
									if (B.key === Se)
										if (
											B.tag === 4 &&
											B.stateNode.containerInfo === K.containerInfo &&
											B.stateNode.implementation === K.implementation
										) {
											(a(F, B.sibling), (ie = c(B, K.children || [])), (ie.return = F), (F = ie));
											break e;
										} else {
											a(F, B);
											break;
										}
									else r(F, B);
									B = B.sibling;
								}
								((ie = id(K, F.mode, ie)), (ie.return = F), (F = ie));
							}
							return v(F);
						case Y:
							return ((K = ga(K)), Le(F, B, K, ie));
					}
					if (Ce(K)) return he(F, B, K, ie);
					if (fe(K)) {
						if (((Se = fe(K)), typeof Se != "function")) throw Error(u(150));
						return ((K = Se.call(K)), we(F, B, K, ie));
					}
					if (typeof K.then == "function") return Le(F, B, vl(K), ie);
					if (K.$$typeof === V) return Le(F, B, dl(F, K), ie);
					yl(F, K);
				}
				return (typeof K == "string" && K !== "") || typeof K == "number" || typeof K == "bigint"
					? ((K = "" + K),
						B !== null && B.tag === 6
							? (a(F, B.sibling), (ie = c(B, K)), (ie.return = F), (F = ie))
							: (a(F, B), (ie = rd(K, F.mode, ie)), (ie.return = F), (F = ie)),
						v(F))
					: a(F, B);
			}
			return function (F, B, K, ie) {
				try {
					Cs = 0;
					var Se = Le(F, B, K, ie);
					return ((co = null), Se);
				} catch (Re) {
					if (Re === lo || Re === ml) throw Re;
					var Ze = Tn(29, Re, null, F.mode);
					return ((Ze.lanes = ie), (Ze.return = F), Ze);
				}
			};
		}
		var ya = Sy(!0),
			wy = Sy(!1),
			_i = !1;
		function md(t) {
			t.updateQueue = {
				baseState: t.memoizedState,
				firstBaseUpdate: null,
				lastBaseUpdate: null,
				shared: { pending: null, lanes: 0, hiddenCallbacks: null },
				callbacks: null,
			};
		}
		function gd(t, r) {
			((t = t.updateQueue),
				r.updateQueue === t &&
					(r.updateQueue = {
						baseState: t.baseState,
						firstBaseUpdate: t.firstBaseUpdate,
						lastBaseUpdate: t.lastBaseUpdate,
						shared: t.shared,
						callbacks: null,
					}));
		}
		function pa(t) {
			return { lane: t, tag: 0, payload: null, callback: null, next: null };
		}
		function ba(t, r, a) {
			var s = t.updateQueue;
			if (s === null) return null;
			if (((s = s.shared), (tt & 2) !== 0)) {
				var c = s.pending;
				return (
					c === null ? (r.next = r) : ((r.next = c.next), (c.next = r)),
					(s.pending = r),
					(r = al(t)),
					iy(t, null, a),
					r
				);
			}
			return (il(t, s, r, a), al(t));
		}
		function Ts(t, r, a) {
			if (((r = r.updateQueue), r !== null && ((r = r.shared), (a & 4194048) !== 0))) {
				var s = r.lanes;
				((s &= t.pendingLanes), (a |= s), (r.lanes = a), sv(t, a));
			}
		}
		function vd(t, r) {
			var a = t.updateQueue,
				s = t.alternate;
			if (s !== null && ((s = s.updateQueue), a === s)) {
				var c = null,
					d = null;
				if (((a = a.firstBaseUpdate), a !== null)) {
					do {
						var v = { lane: a.lane, tag: a.tag, payload: a.payload, callback: null, next: null };
						(d === null ? (c = d = v) : (d = d.next = v), (a = a.next));
					} while (a !== null);
					d === null ? (c = d = r) : (d = d.next = r);
				} else c = d = r;
				((a = {
					baseState: s.baseState,
					firstBaseUpdate: c,
					lastBaseUpdate: d,
					shared: s.shared,
					callbacks: s.callbacks,
				}),
					(t.updateQueue = a));
				return;
			}
			((t = a.lastBaseUpdate), t === null ? (a.firstBaseUpdate = r) : (t.next = r), (a.lastBaseUpdate = r));
		}
		var yd = !1;
		function xs() {
			if (yd) {
				var t = uo;
				if (t !== null) throw t;
			}
		}
		function Os(t, r, a, s) {
			yd = !1;
			var c = t.updateQueue;
			_i = !1;
			var d = c.firstBaseUpdate,
				v = c.lastBaseUpdate,
				C = c.shared.pending;
			if (C !== null) {
				c.shared.pending = null;
				var D = C,
					Q = D.next;
				((D.next = null), v === null ? (d = Q) : (v.next = Q), (v = D));
				var J = t.alternate;
				J !== null &&
					((J = J.updateQueue),
					(C = J.lastBaseUpdate),
					C !== v && (C === null ? (J.firstBaseUpdate = Q) : (C.next = Q), (J.lastBaseUpdate = D)));
			}
			if (d !== null) {
				var oe = c.baseState;
				((v = 0), (J = Q = D = null), (C = d));
				do {
					var H = C.lane & -536870913,
						X = H !== C.lane;
					if (X ? (He & H) === H : (s & H) === H) {
						(H !== 0 && H === ha && (yd = !0),
							J !== null && (J = J.next = { lane: 0, tag: C.tag, payload: C.payload, callback: null, next: null }));
						e: {
							var he = t,
								we = C;
							H = r;
							var Le = a;
							switch (we.tag) {
								case 1:
									if (((he = we.payload), typeof he == "function")) {
										oe = he.call(Le, oe, H);
										break e;
									}
									oe = he;
									break e;
								case 3:
									he.flags = (he.flags & -65537) | 128;
								case 0:
									if (((he = we.payload), (H = typeof he == "function" ? he.call(Le, oe, H) : he), H == null)) break e;
									oe = L({}, oe, H);
									break e;
								case 2:
									_i = !0;
							}
						}
						((H = C.callback),
							H !== null &&
								((t.flags |= 64),
								X && (t.flags |= 8192),
								(X = c.callbacks),
								X === null ? (c.callbacks = [H]) : X.push(H)));
					} else
						((X = { lane: H, tag: C.tag, payload: C.payload, callback: C.callback, next: null }),
							J === null ? ((Q = J = X), (D = oe)) : (J = J.next = X),
							(v |= H));
					if (((C = C.next), C === null)) {
						if (((C = c.shared.pending), C === null)) break;
						((X = C), (C = X.next), (X.next = null), (c.lastBaseUpdate = X), (c.shared.pending = null));
					}
				} while (!0);
				(J === null && (D = oe),
					(c.baseState = D),
					(c.firstBaseUpdate = Q),
					(c.lastBaseUpdate = J),
					d === null && (c.shared.lanes = 0),
					(Ni |= v),
					(t.lanes = v),
					(t.memoizedState = oe));
			}
		}
		function Ey(t, r) {
			if (typeof t != "function") throw Error(u(191, t));
			t.call(r);
		}
		function _y(t, r) {
			var a = t.callbacks;
			if (a !== null) for (t.callbacks = null, t = 0; t < a.length; t++) Ey(a[t], r);
		}
		var Ci = Et(null),
			pl = Et(0);
		function Cy(t, r) {
			((t = Wr), Ue(pl, t), Ue(Ci, r), (Wr = t | r.baseLanes));
		}
		function pd() {
			(Ue(pl, Wr), Ue(Ci, Ci.current));
		}
		function bd() {
			((Wr = pl.current), et(Ci), et(pl));
		}
		var an = Et(null),
			vn = null;
		function Ti(t) {
			var r = t.alternate;
			(Ue(on, on.current & 1),
				Ue(an, t),
				vn === null && (r === null || Ci.current !== null || r.memoizedState !== null) && (vn = t));
		}
		function Sd(t) {
			(Ue(on, on.current), Ue(an, t), vn === null && (vn = t));
		}
		function Ty(t) {
			t.tag === 22 ? (Ue(on, on.current), Ue(an, t), vn === null && (vn = t)) : xi();
		}
		function xi() {
			(Ue(on, on.current), Ue(an, an.current));
		}
		function Un(t) {
			(et(an), vn === t && (vn = null), et(on));
		}
		var on = Et(0);
		function As(t, r) {
			(Ue(an, an.current), Ue(on, r));
		}
		function wd(t) {
			(et(on), et(an), vn === t && (vn = null));
		}
		function bl(t) {
			for (var r = t; r !== null;) {
				if (r.tag === 13) {
					var a = r.memoizedState;
					if (a !== null && ((a = a.dehydrated), a === null || Ph(a) || $h(a))) return r;
				} else if (r.tag === 19 && r.memoizedProps.revealOrder !== "independent") {
					if ((r.flags & 128) !== 0) return r;
				} else if (r.child !== null) {
					((r.child.return = r), (r = r.child));
					continue;
				}
				if (r === t) break;
				for (; r.sibling === null;) {
					if (r.return === null || r.return === t) return null;
					r = r.return;
				}
				((r.sibling.return = r.return), (r = r.sibling));
			}
			return null;
		}
		var Kr = 0,
			qe = null,
			lt = null,
			Ut = null,
			Sl = !1,
			fo = !1,
			Sa = !1,
			wl = 0,
			Rs = 0,
			ho = null,
			uT = 0;
		function Nt() {
			throw Error(u(321));
		}
		function Ed(t, r) {
			if (r === null) return !1;
			for (var a = 0; a < r.length && a < t.length; a++) if (!Ln(t[a], r[a])) return !1;
			return !0;
		}
		function _d(t, r, a, s, c, d) {
			return (
				(Kr = d),
				(qe = r),
				(r.memoizedState = null),
				(r.updateQueue = null),
				(r.lanes = 0),
				(ce.H = t === null || t.memoizedState === null ? u0 : l0),
				(Sa = !1),
				(d = a(s, c)),
				(Sa = !1),
				fo && (d = Oy(r, a, s, c)),
				xy(t),
				d
			);
		}
		function xy(t) {
			ce.H = Al;
			var r = lt !== null && lt.next !== null;
			if (((Kr = 0), (Ut = lt = qe = null), (Sl = !1), (Rs = 0), (ho = null), r)) throw Error(u(300));
			t === null || Vt || ((t = t.dependencies), t !== null && fl(t) && (Vt = !0));
		}
		function Oy(t, r, a, s) {
			qe = t;
			var c = 0;
			do {
				if ((fo && (ho = null), (Rs = 0), (fo = !1), 25 <= c)) throw Error(u(301));
				if (((c += 1), (Ut = lt = null), t.updateQueue != null)) {
					var d = t.updateQueue;
					((d.lastEffect = null), (d.events = null), (d.stores = null), d.memoCache != null && (d.memoCache.index = 0));
				}
				((ce.H = vT), (d = r(a, s)));
			} while (fo);
			return d;
		}
		function lT() {
			var t = ce.H,
				r = t.useState()[0];
			return (
				(r = typeof r.then == "function" ? Ns(r) : r),
				(t = t.useState()[0]),
				(lt !== null ? lt.memoizedState : null) !== t && (qe.flags |= 1024),
				r
			);
		}
		function Cd() {
			var t = wl !== 0;
			return ((wl = 0), t);
		}
		function Td(t, r, a) {
			((r.updateQueue = t.updateQueue), (r.flags &= -2053), (t.lanes &= ~a));
		}
		function xd(t) {
			if (Sl) {
				for (t = t.memoizedState; t !== null;) {
					var r = t.queue;
					(r !== null && (r.pending = null), (t = t.next));
				}
				Sl = !1;
			}
			((Kr = 0), (Ut = lt = qe = null), (fo = !1), (Rs = wl = 0), (ho = null));
		}
		function Sn() {
			var t = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
			return (Ut === null ? (qe.memoizedState = Ut = t) : (Ut = Ut.next = t), Ut);
		}
		function zt() {
			if (lt === null) {
				var t = qe.alternate;
				t = t !== null ? t.memoizedState : null;
			} else t = lt.next;
			var r = Ut === null ? qe.memoizedState : Ut.next;
			if (r !== null) ((Ut = r), (lt = t));
			else {
				if (t === null) throw qe.alternate === null ? Error(u(467)) : Error(u(310));
				((lt = t),
					(t = {
						memoizedState: lt.memoizedState,
						baseState: lt.baseState,
						baseQueue: lt.baseQueue,
						queue: lt.queue,
						next: null,
					}),
					Ut === null ? (qe.memoizedState = Ut = t) : (Ut = Ut.next = t));
			}
			return Ut;
		}
		function El() {
			return { lastEffect: null, events: null, stores: null, memoCache: null };
		}
		function Ns(t) {
			var r = Rs;
			return (
				(Rs += 1),
				ho === null && (ho = []),
				(t = yy(ho, t, r)),
				(r = qe),
				(Ut === null ? r.memoizedState : Ut.next) === null &&
					((r = r.alternate), (ce.H = r === null || r.memoizedState === null ? u0 : l0)),
				t
			);
		}
		function _l(t) {
			if (t !== null && typeof t == "object") {
				if (typeof t.then == "function") return Ns(t);
				if (t.$$typeof === ae) return;
				if (t.$$typeof === V) return rn(t);
			}
			throw Error(u(438, String(t)));
		}
		function Od(t) {
			var r = null,
				a = qe.updateQueue;
			if ((a !== null && (r = a.memoCache), r == null)) {
				var s = qe.alternate;
				s !== null &&
					((s = s.updateQueue),
					s !== null &&
						((s = s.memoCache),
						s != null &&
							(r = {
								data: s.data.map(function (c) {
									return c.slice();
								}),
								index: 0,
							})));
			}
			if (
				((r ??= { data: [], index: 0 }),
				a === null && ((a = El()), (qe.updateQueue = a)),
				(a.memoCache = r),
				(a = r.data[r.index]),
				a === void 0)
			)
				for (a = r.data[r.index] = Array(t), s = 0; s < t; s++) a[s] = me;
			return (r.index++, a);
		}
		function Gr(t, r) {
			return typeof r == "function" ? r(t) : r;
		}
		function Cl(t) {
			return Ad(zt(), lt, t);
		}
		function Ad(t, r, a) {
			var s = t.queue;
			if (s === null) throw Error(u(311));
			s.lastRenderedReducer = a;
			var c = t.baseQueue,
				d = s.pending;
			if (d !== null) {
				if (c !== null) {
					var v = c.next;
					((c.next = d.next), (d.next = v));
				}
				((r.baseQueue = c = d), (s.pending = null));
			}
			if (((d = t.baseState), c === null)) t.memoizedState = d;
			else {
				r = c.next;
				var C = (v = null),
					D = null,
					Q = r,
					J = !1;
				do {
					var oe = Q.lane & -536870913;
					if (oe !== Q.lane ? (He & oe) === oe : (Kr & oe) === oe) {
						var H = Q.revertLane;
						if (H === 0)
							(D !== null &&
								(D = D.next =
									{
										lane: 0,
										revertLane: 0,
										gesture: null,
										action: Q.action,
										hasEagerState: Q.hasEagerState,
										eagerState: Q.eagerState,
										next: null,
									}),
								oe === ha && (J = !0));
						else if ((Kr & H) === H) {
							((Q = Q.next), H === ha && (J = !0));
							continue;
						} else
							((oe = {
								lane: 0,
								revertLane: Q.revertLane,
								gesture: null,
								action: Q.action,
								hasEagerState: Q.hasEagerState,
								eagerState: Q.eagerState,
								next: null,
							}),
								D === null ? ((C = D = oe), (v = d)) : (D = D.next = oe),
								(qe.lanes |= H),
								(Ni |= H));
						((oe = Q.action), Sa && a(d, oe), (d = Q.hasEagerState ? Q.eagerState : a(d, oe)));
					} else
						((H = {
							lane: oe,
							revertLane: Q.revertLane,
							gesture: Q.gesture,
							action: Q.action,
							hasEagerState: Q.hasEagerState,
							eagerState: Q.eagerState,
							next: null,
						}),
							D === null ? ((C = D = H), (v = d)) : (D = D.next = H),
							(qe.lanes |= oe),
							(Ni |= oe));
					Q = Q.next;
				} while (Q !== null && Q !== r);
				if ((D === null ? (v = d) : (D.next = C), !Ln(d, t.memoizedState) && ((Vt = !0), J && ((a = uo), a !== null))))
					throw a;
				((t.memoizedState = d), (t.baseState = v), (t.baseQueue = D), (s.lastRenderedState = d));
			}
			return (c === null && (s.lanes = 0), [t.memoizedState, s.dispatch]);
		}
		function Rd(t) {
			var r = zt(),
				a = r.queue;
			if (a === null) throw Error(u(311));
			a.lastRenderedReducer = t;
			var s = a.dispatch,
				c = a.pending,
				d = r.memoizedState;
			if (c !== null) {
				a.pending = null;
				var v = (c = c.next);
				do ((d = t(d, v.action)), (v = v.next));
				while (v !== c);
				(Ln(d, r.memoizedState) || (Vt = !0),
					(r.memoizedState = d),
					r.baseQueue === null && (r.baseState = d),
					(a.lastRenderedState = d));
			}
			return [d, s];
		}
		function Ay(t, r, a) {
			var s = qe,
				c = zt(),
				d = Ve;
			if (d) {
				if (a === void 0) throw Error(u(407));
				a = a();
			} else a = r();
			var v = !Ln((lt || c).memoizedState, a);
			if (
				(v && ((c.memoizedState = a), (Vt = !0)),
				(c = c.queue),
				Dd(My.bind(null, s, c, t), [t]),
				(t = c.getSnapshot !== r || v || (Ut !== null && (Ut.memoizedState.tag & 1) !== 0)),
				mo(t ? 9 : 8, { destroy: void 0 }, Ny.bind(null, s, c, a, r), null),
				t)
			) {
				if (((s.flags |= 2048), dt === null)) throw Error(u(349));
				d || (Kr & 127) !== 0 || Ry(s, r, a);
			}
			return a;
		}
		function Ry(t, r, a) {
			((t.flags |= 16384),
				(t = { getSnapshot: r, value: a }),
				(r = qe.updateQueue),
				r === null
					? ((r = El()), (qe.updateQueue = r), (r.stores = [t]))
					: ((a = r.stores), a === null ? (r.stores = [t]) : a.push(t)));
		}
		function Ny(t, r, a, s) {
			((r.value = a), (r.getSnapshot = s), Dy(r) && zy(t));
		}
		function My(t, r, a) {
			return a(function () {
				Dy(r) && zy(t);
			});
		}
		function Dy(t) {
			var r = t.getSnapshot;
			t = t.value;
			try {
				var a = r();
				return !Ln(t, a);
			} catch {
				return !0;
			}
		}
		function zy(t) {
			var r = sa(t, 2);
			r !== null && Rn(r, t, 2);
		}
		function Nd(t) {
			var r = Sn();
			if (typeof t == "function") {
				var a = t;
				if (((t = a()), Sa)) {
					ye(!0);
					try {
						a();
					} finally {
						ye(!1);
					}
				}
			}
			return (
				(r.memoizedState = r.baseState = t),
				(r.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Gr, lastRenderedState: t }),
				r
			);
		}
		function Iy(t, r, a, s) {
			return ((t.baseState = a), Ad(t, lt, typeof s == "function" ? s : Gr));
		}
		function cT(t, r, a, s, c) {
			if (Ol(t)) throw Error(u(485));
			if (((t = r.action), t !== null)) {
				var d = {
					payload: c,
					action: t,
					next: null,
					isTransition: !0,
					status: "pending",
					value: null,
					reason: null,
					listeners: [],
					then: function (v) {
						d.listeners.push(v);
					},
				};
				(ce.T !== null ? a(!0) : (d.isTransition = !1),
					s(d),
					(a = r.pending),
					a === null ? ((d.next = r.pending = d), ky(r, d)) : ((d.next = a.next), (r.pending = a.next = d)));
			}
		}
		function ky(t, r) {
			var a = r.action,
				s = r.payload,
				c = t.state;
			if (r.isTransition) {
				var d = ce.T,
					v = {};
				((v.types = d !== null ? d.types : null), (ce.T = v));
				try {
					var C = a(c, s),
						D = ce.S;
					(D !== null && D(v, C), jy(t, r, C));
				} catch (Q) {
					Md(t, r, Q);
				} finally {
					(d !== null && v.types !== null && (d.types = v.types), (ce.T = d));
				}
			} else
				try {
					((d = a(c, s)), jy(t, r, d));
				} catch (Q) {
					Md(t, r, Q);
				}
		}
		function jy(t, r, a) {
			a !== null && typeof a == "object" && typeof a.then == "function"
				? a.then(
						function (s) {
							qy(t, r, s);
						},
						function (s) {
							return Md(t, r, s);
						},
					)
				: qy(t, r, a);
		}
		function qy(t, r, a) {
			((r.status = "fulfilled"),
				(r.value = a),
				Ly(r),
				(t.state = a),
				(r = t.pending),
				r !== null && ((a = r.next), a === r ? (t.pending = null) : ((a = a.next), (r.next = a), ky(t, a))));
		}
		function Md(t, r, a) {
			var s = t.pending;
			if (((t.pending = null), s !== null)) {
				s = s.next;
				do ((r.status = "rejected"), (r.reason = a), Ly(r), (r = r.next));
				while (r !== s);
			}
			t.action = null;
		}
		function Ly(t) {
			t = t.listeners;
			for (var r = 0; r < t.length; r++) (0, t[r])();
		}
		function Uy(t, r) {
			return r;
		}
		function Vy(t, r) {
			if (Ve) {
				var a = dt.formState;
				if (a !== null) {
					e: {
						var s = qe;
						if (Ve) {
							if (gt) {
								t: {
									for (var c = gt, d = Wn; c.nodeType !== 8;) {
										if (!d) {
											c = null;
											break t;
										}
										if (((c = nr(c.nextSibling)), c === null)) {
											c = null;
											break t;
										}
									}
									((d = c.data), (c = d === "F!" || d === "F" ? c : null));
								}
								if (c) {
									((gt = nr(c.nextSibling)), (s = c.data === "F!"));
									break e;
								}
							}
							Si(s);
						}
						s = !1;
					}
					s && (r = a[0]);
				}
			}
			return (
				(a = Sn()),
				(a.memoizedState = a.baseState = r),
				(s = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Uy, lastRenderedState: r }),
				(a.queue = s),
				(a = a0.bind(null, qe, s)),
				(s.dispatch = a),
				(s = Nd(!1)),
				(d = qd.bind(null, qe, !1, s.queue)),
				(s = Sn()),
				(c = { state: r, dispatch: null, action: t, pending: null }),
				(s.queue = c),
				(a = cT.bind(null, qe, c, d, a)),
				(c.dispatch = a),
				(s.memoizedState = t),
				[r, a, !1]
			);
		}
		function By(t) {
			return Py(zt(), lt, t);
		}
		function Py(t, r, a) {
			if (((r = Ad(t, r, Uy)[0]), (t = Cl(Gr)[0]), typeof r == "object" && r !== null && typeof r.then == "function"))
				try {
					var s = Ns(r);
				} catch (v) {
					throw v === lo ? ml : v;
				}
			else s = r;
			r = zt();
			var c = r.queue,
				d = c.dispatch;
			return (
				a !== r.memoizedState && ((qe.flags |= 2048), mo(9, { destroy: void 0 }, fT.bind(null, c, a), null)),
				[s, d, t]
			);
		}
		function fT(t, r) {
			t.action = r;
		}
		function $y(t) {
			var r = zt(),
				a = lt;
			if (a !== null) return Py(r, a, t);
			(zt(), (r = r.memoizedState), (a = zt()));
			var s = a.queue.dispatch;
			return ((a.memoizedState = t), [r, s, !1]);
		}
		function mo(t, r, a, s) {
			return (
				(t = { tag: t, create: a, deps: s, inst: r, next: null }),
				(r = qe.updateQueue),
				r === null && ((r = El()), (qe.updateQueue = r)),
				(a = r.lastEffect),
				a === null ? (r.lastEffect = t.next = t) : ((s = a.next), (a.next = t), (t.next = s), (r.lastEffect = t)),
				t
			);
		}
		function Hy() {
			return zt().memoizedState;
		}
		function Tl(t, r, a, s) {
			var c = Sn();
			((qe.flags |= t), (c.memoizedState = mo(1 | r, { destroy: void 0 }, a, s === void 0 ? null : s)));
		}
		function xl(t, r, a, s) {
			var c = zt();
			s = s === void 0 ? null : s;
			var d = c.memoizedState.inst;
			lt !== null && s !== null && Ed(s, lt.memoizedState.deps)
				? (c.memoizedState = mo(r, d, a, s))
				: ((qe.flags |= t), (c.memoizedState = mo(1 | r, d, a, s)));
		}
		function Zy(t, r) {
			Tl(8390656, 8, t, r);
		}
		function Dd(t, r) {
			xl(2048, 8, t, r);
		}
		function dT(t) {
			qe.flags |= 4;
			var r = qe.updateQueue;
			if (r === null) ((r = El()), (qe.updateQueue = r), (r.events = [t]));
			else {
				var a = r.events;
				a === null ? (r.events = [t]) : a.push(t);
			}
		}
		function Fy(t) {
			var r = zt().memoizedState;
			return (
				dT({ ref: r, nextImpl: t }),
				function () {
					if ((tt & 2) !== 0) throw Error(u(440));
					return r.impl.apply(void 0, arguments);
				}
			);
		}
		function Qy(t, r) {
			return xl(4, 2, t, r);
		}
		function Yy(t, r) {
			return xl(4, 4, t, r);
		}
		function Ky(t, r) {
			if (typeof r == "function") {
				t = t();
				var a = r(t);
				return function () {
					typeof a == "function" ? a() : r(null);
				};
			}
			if (r != null)
				return (
					(t = t()),
					(r.current = t),
					function () {
						r.current = null;
					}
				);
		}
		function Gy(t, r, a) {
			((a = a != null ? a.concat([t]) : null), xl(4, 4, Ky.bind(null, r, t), a));
		}
		function zd() {}
		function Xy(t, r) {
			var a = zt();
			r = r === void 0 ? null : r;
			var s = a.memoizedState;
			return r !== null && Ed(r, s[1]) ? s[0] : ((a.memoizedState = [t, r]), t);
		}
		function Jy(t, r) {
			var a = zt();
			r = r === void 0 ? null : r;
			var s = a.memoizedState;
			if (r !== null && Ed(r, s[1])) return s[0];
			if (((s = t()), Sa)) {
				ye(!0);
				try {
					t();
				} finally {
					ye(!1);
				}
			}
			return ((a.memoizedState = [s, r]), s);
		}
		function Id(t, r, a) {
			return a === void 0 || ((Kr & 1073741824) !== 0 && (He & 261930) === 0)
				? (t.memoizedState = r)
				: ((t.memoizedState = a), (t = ap()), (qe.lanes |= t), (Ni |= t), a);
		}
		function Wy(t, r, a, s) {
			return Ln(a, r)
				? a
				: Ci.current !== null
					? ((t = Id(t, a, s)), Ln(t, r) || (Vt = !0), t)
					: (Kr & 106) === 0 || ((Kr & 1073741824) !== 0 && (He & 261930) === 0)
						? ((Vt = !0), (t.memoizedState = a))
						: ((t = ap()), (qe.lanes |= t), (Ni |= t), r);
		}
		function e0(t, r, a, s, c) {
			var d = ve.p;
			ve.p = d !== 0 && 8 > d ? d : 8;
			var v = ce.T,
				C = {};
			((C.types = v !== null ? v.types : null), (ce.T = C), qd(t, !1, r, a));
			try {
				var D = c(),
					Q = ce.S;
				(Q !== null && Q(C, D),
					D !== null && typeof D == "object" && typeof D.then == "function"
						? Ms(t, r, sT(D, s), tr(t))
						: Ms(t, r, s, tr(t)));
			} catch (J) {
				Ms(t, r, { then: function () {}, status: "rejected", reason: J }, tr());
			} finally {
				((ve.p = d), v !== null && C.types !== null && (v.types = C.types), (ce.T = v));
			}
		}
		function hT() {}
		function kd(t, r, a, s) {
			if (t.tag !== 5) throw Error(u(476));
			var c = t0(t).queue;
			e0(
				t,
				c,
				r,
				Ge,
				a === null
					? hT
					: function () {
							return (n0(t), a(s));
						},
			);
		}
		function t0(t) {
			var r = t.memoizedState;
			if (r !== null) return r;
			r = {
				memoizedState: Ge,
				baseState: Ge,
				baseQueue: null,
				queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Gr, lastRenderedState: Ge },
				next: null,
			};
			var a = {};
			return (
				(r.next = {
					memoizedState: a,
					baseState: a,
					baseQueue: null,
					queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Gr, lastRenderedState: a },
					next: null,
				}),
				(t.memoizedState = r),
				(t = t.alternate),
				t !== null && (t.memoizedState = r),
				r
			);
		}
		function n0(t) {
			var r = t0(t);
			(r.next === null && (r = t.alternate.memoizedState), Ms(t, r.next.queue, {}, tr()));
		}
		function jd() {
			return rn(zo);
		}
		function r0() {
			return zt().memoizedState;
		}
		function i0() {
			return zt().memoizedState;
		}
		function mT(t) {
			for (var r = t.return; r !== null;) {
				switch (r.tag) {
					case 24:
					case 3:
						var a = tr();
						t = pa(a);
						var s = ba(r, t, a);
						(s !== null && (Rn(s, r, a), Ts(s, r, a)), (r = { cache: cd() }), (t.payload = r));
						return;
				}
				r = r.return;
			}
		}
		function gT(t, r, a) {
			var s = tr();
			((a = { lane: s, revertLane: 0, gesture: null, action: a, hasEagerState: !1, eagerState: null, next: null }),
				Ol(t) ? o0(r, a) : ((a = td(t, r, a, s)), a !== null && (Rn(a, t, s), s0(a, r, s))));
		}
		function a0(t, r, a) {
			Ms(t, r, a, tr());
		}
		function Ms(t, r, a, s) {
			var c = { lane: s, revertLane: 0, gesture: null, action: a, hasEagerState: !1, eagerState: null, next: null };
			if (Ol(t)) o0(r, c);
			else {
				var d = t.alternate;
				if (t.lanes === 0 && (d === null || d.lanes === 0) && ((d = r.lastRenderedReducer), d !== null))
					try {
						var v = r.lastRenderedState,
							C = d(v, a);
						if (((c.hasEagerState = !0), (c.eagerState = C), Ln(C, v)))
							return (il(t, r, c, 0), dt === null && rl(), !1);
					} catch {}
				if (((a = td(t, r, c, s)), a !== null)) return (Rn(a, t, s), s0(a, r, s), !0);
			}
			return !1;
		}
		function qd(t, r, a, s) {
			if (
				((s = { lane: 2, revertLane: Oh(), gesture: null, action: s, hasEagerState: !1, eagerState: null, next: null }),
				Ol(t))
			) {
				if (r) throw Error(u(479));
			} else ((r = td(t, a, s, 2)), r !== null && Rn(r, t, 2));
		}
		function Ol(t) {
			var r = t.alternate;
			return t === qe || (r !== null && r === qe);
		}
		function o0(t, r) {
			fo = Sl = !0;
			var a = t.pending;
			(a === null ? (r.next = r) : ((r.next = a.next), (a.next = r)), (t.pending = r));
		}
		function s0(t, r, a) {
			if ((a & 4194048) !== 0) {
				var s = r.lanes;
				((s &= t.pendingLanes), (a |= s), (r.lanes = a), sv(t, a));
			}
		}
		var Al = {
				readContext: rn,
				use: _l,
				useCallback: Nt,
				useContext: Nt,
				useEffect: Nt,
				useImperativeHandle: Nt,
				useLayoutEffect: Nt,
				useInsertionEffect: Nt,
				useMemo: Nt,
				useReducer: Nt,
				useRef: Nt,
				useState: Nt,
				useDebugValue: Nt,
				useDeferredValue: Nt,
				useTransition: Nt,
				useSyncExternalStore: Nt,
				useId: Nt,
				useHostTransitionStatus: Nt,
				useFormState: Nt,
				useActionState: Nt,
				useOptimistic: Nt,
				useMemoCache: Nt,
				useCacheRefresh: Nt,
				useEffectEvent: Nt,
			},
			u0 = {
				readContext: rn,
				use: _l,
				useCallback: function (t, r) {
					return ((Sn().memoizedState = [t, r === void 0 ? null : r]), t);
				},
				useContext: rn,
				useEffect: Zy,
				useImperativeHandle: function (t, r, a) {
					((a = a != null ? a.concat([t]) : null), Tl(4194308, 4, Ky.bind(null, r, t), a));
				},
				useLayoutEffect: function (t, r) {
					return Tl(4194308, 4, t, r);
				},
				useInsertionEffect: function (t, r) {
					Tl(4, 2, t, r);
				},
				useMemo: function (t, r) {
					var a = Sn();
					r = r === void 0 ? null : r;
					var s = t();
					if (Sa) {
						ye(!0);
						try {
							t();
						} finally {
							ye(!1);
						}
					}
					return ((a.memoizedState = [s, r]), s);
				},
				useReducer: function (t, r, a) {
					var s = Sn();
					if (a !== void 0) {
						var c = a(r);
						if (Sa) {
							ye(!0);
							try {
								a(r);
							} finally {
								ye(!1);
							}
						}
					} else c = r;
					return (
						(s.memoizedState = s.baseState = c),
						(t = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: t, lastRenderedState: c }),
						(s.queue = t),
						(t = t.dispatch = gT.bind(null, qe, t)),
						[s.memoizedState, t]
					);
				},
				useRef: function (t) {
					var r = Sn();
					return ((t = { current: t }), (r.memoizedState = t));
				},
				useState: function (t) {
					t = Nd(t);
					var r = t.queue,
						a = a0.bind(null, qe, r);
					return ((r.dispatch = a), [t.memoizedState, a]);
				},
				useDebugValue: zd,
				useDeferredValue: function (t, r) {
					return Id(Sn(), t, r);
				},
				useTransition: function () {
					var t = Nd(!1);
					return ((t = e0.bind(null, qe, t.queue, !0, !1)), (Sn().memoizedState = t), [!1, t]);
				},
				useSyncExternalStore: function (t, r, a) {
					var s = qe,
						c = Sn();
					if (Ve) {
						if (a === void 0) throw Error(u(407));
						a = a();
					} else {
						if (((a = r()), dt === null)) throw Error(u(349));
						(He & 127) !== 0 || Ry(s, r, a);
					}
					c.memoizedState = a;
					var d = { value: a, getSnapshot: r };
					return (
						(c.queue = d),
						Zy(My.bind(null, s, d, t), [t]),
						(s.flags |= 2048),
						mo(9, { destroy: void 0 }, Ny.bind(null, s, d, a, r), null),
						a
					);
				},
				useId: function () {
					var t = Sn(),
						r = dt.identifierPrefix;
					if (Ve) {
						var a = _r,
							s = Er;
						((a = (s & ~(1 << (32 - Me(s) - 1))).toString(32) + a),
							(r = "_" + r + "R_" + a),
							(a = wl++),
							0 < a && (r += "H" + a.toString(32)),
							(r += "_"));
					} else ((a = uT++), (r = "_" + r + "r_" + a.toString(32) + "_"));
					return (t.memoizedState = r);
				},
				useHostTransitionStatus: jd,
				useFormState: Vy,
				useActionState: Vy,
				useOptimistic: function (t) {
					var r = Sn();
					r.memoizedState = r.baseState = t;
					var a = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
					return ((r.queue = a), (r = qd.bind(null, qe, !0, a)), (a.dispatch = r), [t, r]);
				},
				useMemoCache: Od,
				useCacheRefresh: function () {
					return (Sn().memoizedState = mT.bind(null, qe));
				},
				useEffectEvent: function (t) {
					var r = Sn(),
						a = { impl: t };
					return (
						(r.memoizedState = a),
						function () {
							if ((tt & 2) !== 0) throw Error(u(440));
							return a.impl.apply(void 0, arguments);
						}
					);
				},
			},
			l0 = {
				readContext: rn,
				use: _l,
				useCallback: Xy,
				useContext: rn,
				useEffect: Dd,
				useImperativeHandle: Gy,
				useInsertionEffect: Qy,
				useLayoutEffect: Yy,
				useMemo: Jy,
				useReducer: Cl,
				useRef: Hy,
				useState: function () {
					return Cl(Gr);
				},
				useDebugValue: zd,
				useDeferredValue: function (t, r) {
					return Wy(zt(), lt.memoizedState, t, r);
				},
				useTransition: function () {
					var t = Cl(Gr)[0],
						r = zt().memoizedState;
					return [typeof t == "boolean" ? t : Ns(t), r];
				},
				useSyncExternalStore: Ay,
				useId: r0,
				useHostTransitionStatus: jd,
				useFormState: By,
				useActionState: By,
				useOptimistic: function (t, r) {
					return Iy(zt(), lt, t, r);
				},
				useMemoCache: Od,
				useCacheRefresh: i0,
				useEffectEvent: Fy,
			},
			vT = {
				readContext: rn,
				use: _l,
				useCallback: Xy,
				useContext: rn,
				useEffect: Dd,
				useImperativeHandle: Gy,
				useInsertionEffect: Qy,
				useLayoutEffect: Yy,
				useMemo: Jy,
				useReducer: Rd,
				useRef: Hy,
				useState: function () {
					return Rd(Gr);
				},
				useDebugValue: zd,
				useDeferredValue: function (t, r) {
					var a = zt();
					return lt === null ? Id(a, t, r) : Wy(a, lt.memoizedState, t, r);
				},
				useTransition: function () {
					var t = Rd(Gr)[0],
						r = zt().memoizedState;
					return [typeof t == "boolean" ? t : Ns(t), r];
				},
				useSyncExternalStore: Ay,
				useId: r0,
				useHostTransitionStatus: jd,
				useFormState: $y,
				useActionState: $y,
				useOptimistic: function (t, r) {
					var a = zt();
					return lt !== null ? Iy(a, lt, t, r) : ((a.baseState = t), [t, a.queue.dispatch]);
				},
				useMemoCache: Od,
				useCacheRefresh: i0,
				useEffectEvent: Fy,
			};
		function Ld(t, r, a, s) {
			((r = t.memoizedState),
				(a = a(s, r)),
				(a = a == null ? r : L({}, r, a)),
				(t.memoizedState = a),
				t.lanes === 0 && (t.updateQueue.baseState = a));
		}
		var Ud = {
			enqueueSetState: function (t, r, a) {
				t = t._reactInternals;
				var s = tr(),
					c = pa(s);
				((c.payload = r), a != null && (c.callback = a), (r = ba(t, c, s)), r !== null && (Rn(r, t, s), Ts(r, t, s)));
			},
			enqueueReplaceState: function (t, r, a) {
				t = t._reactInternals;
				var s = tr(),
					c = pa(s);
				((c.tag = 1),
					(c.payload = r),
					a != null && (c.callback = a),
					(r = ba(t, c, s)),
					r !== null && (Rn(r, t, s), Ts(r, t, s)));
			},
			enqueueForceUpdate: function (t, r) {
				t = t._reactInternals;
				var a = tr(),
					s = pa(a);
				((s.tag = 2), r != null && (s.callback = r), (r = ba(t, s, a)), r !== null && (Rn(r, t, a), Ts(r, t, a)));
			},
		};
		function c0(t, r, a, s, c, d, v) {
			return (
				(t = t.stateNode),
				typeof t.shouldComponentUpdate == "function"
					? t.shouldComponentUpdate(s, d, v)
					: r.prototype && r.prototype.isPureReactComponent
						? !ys(a, s) || !ys(c, d)
						: !0
			);
		}
		function f0(t, r, a, s) {
			((t = r.state),
				typeof r.componentWillReceiveProps == "function" && r.componentWillReceiveProps(a, s),
				typeof r.UNSAFE_componentWillReceiveProps == "function" && r.UNSAFE_componentWillReceiveProps(a, s),
				r.state !== t && Ud.enqueueReplaceState(r, r.state, null));
		}
		function wa(t, r) {
			var a = r;
			if ("ref" in r) {
				a = {};
				for (var s in r) s !== "ref" && (a[s] = r[s]);
			}
			if ((t = t.defaultProps)) {
				a === r && (a = L({}, a));
				for (var c in t) a[c] === void 0 && (a[c] = t[c]);
			}
			return a;
		}
		function yT(t) {
			nl(t);
		}
		function pT(t) {
			console.error(t);
		}
		function bT(t) {
			nl(t);
		}
		function Rl(t, r) {
			try {
				var a = t.onUncaughtError;
				a(r.value, { componentStack: r.stack });
			} catch (s) {
				setTimeout(function () {
					throw s;
				});
			}
		}
		function d0(t, r, a) {
			try {
				var s = t.onCaughtError;
				s(a.value, { componentStack: a.stack, errorBoundary: r.tag === 1 ? r.stateNode : null });
			} catch (c) {
				setTimeout(function () {
					throw c;
				});
			}
		}
		function Vd(t, r, a) {
			return (
				(a = pa(a)),
				(a.tag = 3),
				(a.payload = { element: null }),
				(a.callback = function () {
					Rl(t, r);
				}),
				a
			);
		}
		function h0(t) {
			return ((t = pa(t)), (t.tag = 3), t);
		}
		function m0(t, r, a, s) {
			var c = a.type.getDerivedStateFromError;
			if (typeof c == "function") {
				var d = s.value;
				((t.payload = function () {
					return c(d);
				}),
					(t.callback = function () {
						d0(r, a, s);
					}));
			}
			var v = a.stateNode;
			v !== null &&
				typeof v.componentDidCatch == "function" &&
				(t.callback = function () {
					(d0(r, a, s), typeof c != "function" && (Mi === null ? (Mi = new Set([this])) : Mi.add(this)));
					var C = s.stack;
					this.componentDidCatch(s.value, { componentStack: C !== null ? C : "" });
				});
		}
		function ST(t, r, a, s, c) {
			if (((a.flags |= 32768), s !== null && typeof s == "object" && typeof s.then == "function")) {
				if (((r = a.alternate), r !== null && fa(r, a, c, !0), (a = an.current), a !== null)) {
					switch (a.tag) {
						case 31:
						case 13:
						case 19:
							return (
								vn === null ? Gl() : a.alternate === null && Mt === 0 && (Mt = 3),
								(a.flags &= -257),
								(a.flags |= 65536),
								(a.lanes = c),
								s === gl
									? (a.flags |= 16384)
									: ((r = a.updateQueue), r === null ? (a.updateQueue = new Set([s])) : r.add(s), Ch(t, s, c)),
								!1
							);
						case 22:
							return (
								(a.flags |= 65536),
								s === gl
									? (a.flags |= 16384)
									: ((r = a.updateQueue),
										r === null
											? ((r = { transitions: null, markerInstances: null, retryQueue: new Set([s]) }),
												(a.updateQueue = r))
											: ((a = r.retryQueue), a === null ? (r.retryQueue = new Set([s])) : a.add(s)),
										Ch(t, s, c)),
								!1
							);
					}
					throw Error(u(435, a.tag));
				}
				return (Ch(t, s, c), Gl(), !1);
			}
			if (Ve)
				return (
					(r = an.current),
					r !== null
						? ((r.flags & 65536) === 0 && (r.flags |= 256),
							(r.flags |= 65536),
							(r.lanes = c),
							s !== od && ((t = Error(u(422), { cause: s })), Ss(Gn(t, a))))
						: (s !== od && ((r = Error(u(423), { cause: s })), Ss(Gn(r, a))),
							(t = t.current.alternate),
							(t.flags |= 65536),
							(c &= -c),
							(t.lanes |= c),
							(s = Gn(s, a)),
							(c = Vd(t.stateNode, s, c)),
							vd(t, c),
							Mt !== 4 && (Mt = 2)),
					!1
				);
			var d = Error(u(520), { cause: s });
			if (((d = Gn(d, a)), Us === null ? (Us = [d]) : Us.push(d), Mt !== 4 && (Mt = 2), r === null)) return !0;
			((s = Gn(s, a)), (a = r));
			do {
				switch (a.tag) {
					case 3:
						return ((a.flags |= 65536), (t = c & -c), (a.lanes |= t), (t = Vd(a.stateNode, s, t)), vd(a, t), !1);
					case 1:
						if (
							((r = a.type),
							(d = a.stateNode),
							(a.flags & 128) === 0 &&
								(typeof r.getDerivedStateFromError == "function" ||
									(d !== null && typeof d.componentDidCatch == "function" && (Mi === null || !Mi.has(d)))))
						)
							return ((a.flags |= 65536), (c &= -c), (a.lanes |= c), (c = h0(c)), m0(c, t, a, s), vd(a, c), !1);
						break;
					case 22:
						if (a.memoizedState !== null) return ((a.flags |= 65536), !1);
				}
				a = a.return;
			} while (a !== null);
			return !1;
		}
		var Bd = Error(u(461)),
			Vt = !1;
		function Ft(t, r, a, s) {
			r.child = t === null ? wy(r, null, a, s) : ya(r, t.child, a, s);
		}
		function g0(t, r, a, s, c) {
			a = a.render;
			var d = r.ref;
			if ("ref" in s) {
				var v = {};
				for (var C in s) C !== "ref" && (v[C] = s[C]);
			} else v = s;
			return (
				da(r),
				(s = _d(t, r, a, v, d, c)),
				(C = Cd()),
				t !== null && !Vt ? (Td(t, r, c), Xr(t, r, c)) : (Ve && C && ul(r), (r.flags |= 1), Ft(t, r, s, c), r.child)
			);
		}
		function v0(t, r, a, s, c) {
			if (t === null) {
				var d = a.type;
				return typeof d == "function" && !nd(d) && d.defaultProps === void 0 && a.compare === null
					? ((r.tag = 15), (r.type = d), y0(t, r, d, s, c))
					: ((t = ol(a.type, null, s, r, r.mode, c)), (t.ref = r.ref), (t.return = r), (r.child = t));
			}
			if (((d = t.child), !Kd(t, c))) {
				var v = d.memoizedProps;
				if (((a = a.compare), (a = a !== null ? a : ys), a(v, s) && t.ref === r.ref)) return Xr(t, r, c);
			}
			return ((r.flags |= 1), (t = Zr(d, s)), (t.ref = r.ref), (t.return = r), (r.child = t));
		}
		function y0(t, r, a, s, c) {
			if (t !== null) {
				var d = t.memoizedProps;
				if (ys(d, s) && t.ref === r.ref)
					if (((Vt = !1), (r.pendingProps = s = d), Kd(t, c))) (t.flags & 131072) !== 0 && (Vt = !0);
					else return ((r.lanes = t.lanes), Xr(t, r, c));
			}
			return Pd(t, r, a, s, c);
		}
		function p0(t, r, a, s) {
			var c = s.children,
				d = t !== null ? t.memoizedState : null;
			if (
				(t === null &&
					r.stateNode === null &&
					(r.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }),
				s.mode === "hidden")
			) {
				if ((r.flags & 128) !== 0) {
					if (((d = d !== null ? d.baseLanes | a : a), t !== null)) {
						for (s = r.child = t.child, c = 0; s !== null;) ((c = c | s.lanes | s.childLanes), (s = s.sibling));
						s = c & ~d;
					} else ((s = 0), (r.child = null));
					return b0(t, r, d, a, s);
				}
				if ((a & 536870912) !== 0)
					((r.memoizedState = { baseLanes: 0, cachePool: null }),
						t !== null && hl(r, d !== null ? d.cachePool : null),
						d !== null ? Cy(r, d) : pd(),
						Ty(r));
				else return ((s = r.lanes = 536870912), b0(t, r, d !== null ? d.baseLanes | a : a, a, s));
			} else
				d !== null
					? (hl(r, d.cachePool), Cy(r, d), xi(), (r.memoizedState = null))
					: (t !== null && hl(r, null), pd(), xi());
			return (Ft(t, r, c, a), r.child);
		}
		function Ds(t, r) {
			return (
				(t !== null && t.tag === 22) ||
					r.stateNode !== null ||
					(r.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }),
				r.sibling
			);
		}
		function b0(t, r, a, s, c) {
			var d = dd();
			return (
				(d = d === null ? null : { parent: Lt._currentValue, pool: d }),
				(r.memoizedState = { baseLanes: a, cachePool: d }),
				t !== null && hl(r, null),
				pd(),
				Ty(r),
				t !== null && fa(t, r, s, !0),
				(r.childLanes = c),
				null
			);
		}
		function Nl(t, r) {
			return (
				(r = Ml({ mode: r.mode, children: r.children }, t.mode)),
				(r.ref = t.ref),
				(t.child = r),
				(r.return = t),
				r
			);
		}
		function S0(t, r, a) {
			return (ya(r, t.child, null, a), (t = Nl(r, r.pendingProps)), (t.flags |= 2), Un(r), (r.memoizedState = null), t);
		}
		function wT(t, r, a) {
			var s = r.pendingProps,
				c = (r.flags & 128) !== 0;
			if (((r.flags &= -129), t === null)) {
				if (Ve) {
					if (s.mode === "hidden")
						return (
							(t = Nl(r, s)),
							(r.lanes = 536870912),
							(t.memoizedState = { baseLanes: 0, cachePool: null }),
							Ds(null, t)
						);
					if (
						(Sd(r),
						(t = gt)
							? ((t = Yp(t, Wn)),
								(t = t !== null && t.data === "&" ? t : null),
								t !== null &&
									((r.memoizedState = {
										dehydrated: t,
										treeContext: pi !== null ? { id: Er, overflow: _r } : null,
										retryLane: 536870912,
										hydrationErrors: null,
									}),
									(a = oy(t)),
									(a.return = r),
									(r.child = a),
									(Gt = r),
									(gt = null)))
							: (t = null),
						t === null)
					)
						throw Si(r);
					return ((r.lanes = 536870912), null);
				}
				return Nl(r, s);
			}
			var d = t.memoizedState;
			if (d !== null) {
				var v = d.dehydrated;
				if ((Sd(r), c))
					if (r.flags & 256) ((r.flags &= -257), (r = S0(t, r, a)));
					else if (r.memoizedState !== null) ((r.child = t.child), (r.flags |= 128), (r = null));
					else throw Error(u(558));
				else if ((Vt || fa(t, r, a, !1), (c = (a & t.childLanes) !== 0), Vt || c)) {
					if (Ci.current === null) {
						if (((s = dt), s !== null && ((v = uv(s, a)), v !== 0 && v !== d.retryLane)))
							throw ((d.retryLane = v), sa(t, v), Rn(s, t, v), Bd);
						Gl();
					}
					r = S0(t, r, a);
				} else
					((t = d.treeContext),
						(gt = nr(v.nextSibling)),
						(Gt = r),
						(Ve = !0),
						(bi = null),
						(Wn = !1),
						t !== null && ly(r, t),
						(r = Nl(r, s)),
						(r.flags |= 134221824));
				return r;
			}
			return (
				(t = Zr(t.child, { mode: s.mode, children: s.children })),
				(t.ref = r.ref),
				(r.child = t),
				(t.return = r),
				t
			);
		}
		function go(t, r) {
			var a = r.ref;
			if (a === null) t !== null && t.ref !== null && (r.flags |= 4194816);
			else {
				if (typeof a != "function" && typeof a != "object") throw Error(u(284));
				(t === null || t.ref !== a) && (r.flags |= 4194816);
			}
		}
		function Pd(t, r, a, s, c) {
			return (
				da(r),
				(a = _d(t, r, a, s, void 0, c)),
				(s = Cd()),
				t !== null && !Vt ? (Td(t, r, c), Xr(t, r, c)) : (Ve && s && ul(r), (r.flags |= 1), Ft(t, r, a, c), r.child)
			);
		}
		function w0(t, r, a, s, c, d) {
			return (
				da(r),
				(r.updateQueue = null),
				(a = Oy(r, s, a, c)),
				xy(t),
				(s = Cd()),
				t !== null && !Vt ? (Td(t, r, d), Xr(t, r, d)) : (Ve && s && ul(r), (r.flags |= 1), Ft(t, r, a, d), r.child)
			);
		}
		function E0(t, r, a, s, c) {
			if ((da(r), r.stateNode === null)) {
				var d = io,
					v = a.contextType;
				(typeof v == "object" && v !== null && (d = rn(v)),
					(d = new a(s, d)),
					(r.memoizedState = d.state !== null && d.state !== void 0 ? d.state : null),
					(d.updater = Ud),
					(r.stateNode = d),
					(d._reactInternals = r),
					(d = r.stateNode),
					(d.props = s),
					(d.state = r.memoizedState),
					(d.refs = {}),
					md(r),
					(v = a.contextType),
					(d.context = typeof v == "object" && v !== null ? rn(v) : io),
					(d.state = r.memoizedState),
					(v = a.getDerivedStateFromProps),
					typeof v == "function" && (Ld(r, a, v, s), (d.state = r.memoizedState)),
					typeof a.getDerivedStateFromProps == "function" ||
						typeof d.getSnapshotBeforeUpdate == "function" ||
						(typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function") ||
						((v = d.state),
						typeof d.componentWillMount == "function" && d.componentWillMount(),
						typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount(),
						v !== d.state && Ud.enqueueReplaceState(d, d.state, null),
						Os(r, s, d, c),
						xs(),
						(d.state = r.memoizedState)),
					typeof d.componentDidMount == "function" && (r.flags |= 4194308),
					(s = !0));
			} else if (t === null) {
				d = r.stateNode;
				var C = r.memoizedProps,
					D = wa(a, C);
				d.props = D;
				var Q = d.context,
					J = a.contextType;
				((v = io), typeof J == "object" && J !== null && (v = rn(J)));
				var oe = a.getDerivedStateFromProps;
				((J = typeof oe == "function" || typeof d.getSnapshotBeforeUpdate == "function"),
					(C = r.pendingProps !== C),
					J ||
						(typeof d.UNSAFE_componentWillReceiveProps != "function" &&
							typeof d.componentWillReceiveProps != "function") ||
						((C || Q !== v) && f0(r, d, s, v)),
					(_i = !1));
				var H = r.memoizedState;
				((d.state = H),
					Os(r, s, d, c),
					xs(),
					(Q = r.memoizedState),
					C || H !== Q || _i
						? (typeof oe == "function" && (Ld(r, a, oe, s), (Q = r.memoizedState)),
							(D = _i || c0(r, a, D, s, H, Q, v))
								? (J ||
										(typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function") ||
										(typeof d.componentWillMount == "function" && d.componentWillMount(),
										typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount()),
									typeof d.componentDidMount == "function" && (r.flags |= 4194308))
								: (typeof d.componentDidMount == "function" && (r.flags |= 4194308),
									(r.memoizedProps = s),
									(r.memoizedState = Q)),
							(d.props = s),
							(d.state = Q),
							(d.context = v),
							(s = D))
						: (typeof d.componentDidMount == "function" && (r.flags |= 4194308), (s = !1)));
			} else {
				((d = r.stateNode),
					gd(t, r),
					(v = r.memoizedProps),
					(J = wa(a, v)),
					(d.props = J),
					(oe = r.pendingProps),
					(H = d.context),
					(Q = a.contextType),
					(D = io),
					typeof Q == "object" && Q !== null && (D = rn(Q)),
					(C = a.getDerivedStateFromProps),
					(Q = typeof C == "function" || typeof d.getSnapshotBeforeUpdate == "function") ||
						(typeof d.UNSAFE_componentWillReceiveProps != "function" &&
							typeof d.componentWillReceiveProps != "function") ||
						((v !== oe || H !== D) && f0(r, d, s, D)),
					(_i = !1),
					(H = r.memoizedState),
					(d.state = H),
					Os(r, s, d, c),
					xs());
				var X = r.memoizedState;
				v !== oe || H !== X || _i || (t !== null && t.dependencies !== null && fl(t.dependencies))
					? (typeof C == "function" && (Ld(r, a, C, s), (X = r.memoizedState)),
						(J = _i || c0(r, a, J, s, H, X, D) || (t !== null && t.dependencies !== null && fl(t.dependencies)))
							? (Q ||
									(typeof d.UNSAFE_componentWillUpdate != "function" && typeof d.componentWillUpdate != "function") ||
									(typeof d.componentWillUpdate == "function" && d.componentWillUpdate(s, X, D),
									typeof d.UNSAFE_componentWillUpdate == "function" && d.UNSAFE_componentWillUpdate(s, X, D)),
								typeof d.componentDidUpdate == "function" && (r.flags |= 4),
								typeof d.getSnapshotBeforeUpdate == "function" && (r.flags |= 1024))
							: (typeof d.componentDidUpdate != "function" ||
									(v === t.memoizedProps && H === t.memoizedState) ||
									(r.flags |= 4),
								typeof d.getSnapshotBeforeUpdate != "function" ||
									(v === t.memoizedProps && H === t.memoizedState) ||
									(r.flags |= 1024),
								(r.memoizedProps = s),
								(r.memoizedState = X)),
						(d.props = s),
						(d.state = X),
						(d.context = D),
						(s = J))
					: (typeof d.componentDidUpdate != "function" ||
							(v === t.memoizedProps && H === t.memoizedState) ||
							(r.flags |= 4),
						typeof d.getSnapshotBeforeUpdate != "function" ||
							(v === t.memoizedProps && H === t.memoizedState) ||
							(r.flags |= 1024),
						(s = !1));
			}
			return (
				(d = s),
				go(t, r),
				(s = (r.flags & 128) !== 0),
				d || s
					? ((d = r.stateNode),
						(a = s && typeof a.getDerivedStateFromError != "function" ? null : d.render()),
						(r.flags |= 1),
						t !== null && s ? ((r.child = ya(r, t.child, null, c)), (r.child = ya(r, null, a, c))) : Ft(t, r, a, c),
						(r.memoizedState = d.state),
						(t = r.child))
					: (t = Xr(t, r, c)),
				t
			);
		}
		function _0(t, r, a, s) {
			return (la(), (r.flags |= 256), Ft(t, r, a, s), r.child);
		}
		var $d = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
		function Hd(t) {
			return { baseLanes: t, cachePool: gy() };
		}
		function Zd(t, r, a) {
			return ((t = t !== null ? t.childLanes & ~a : 0), r && (t |= Pn), t);
		}
		function C0(t, r, a) {
			var s = r.pendingProps,
				c = !1,
				d = (r.flags & 128) !== 0,
				v;
			if (
				((v = d) || (v = t !== null && t.memoizedState === null ? !1 : (on.current & 2) !== 0),
				v && ((c = !0), (r.flags &= -129)),
				(v = (r.flags & 32) !== 0),
				(r.flags &= -33),
				t === null)
			) {
				if (Ve) {
					if (
						(c ? Ti(r) : xi(),
						(t = gt)
							? ((t = Yp(t, Wn)),
								(t = t !== null && t.data !== "&" ? t : null),
								t !== null &&
									((r.memoizedState = {
										dehydrated: t,
										treeContext: pi !== null ? { id: Er, overflow: _r } : null,
										retryLane: 536870912,
										hydrationErrors: null,
									}),
									(a = oy(t)),
									(a.return = r),
									(r.child = a),
									(Gt = r),
									(gt = null)))
							: (t = null),
						t === null)
					)
						throw Si(r);
					return ($h(t) ? (r.lanes = 32) : (r.lanes = 536870912), null);
				}
				return (
					(d = s.children),
					(s = s.fallback),
					c
						? (xi(),
							(c = r.mode),
							(d = Ml({ mode: "hidden", children: d }, c)),
							(s = ua(s, c, a, null)),
							(d.return = r),
							(s.return = r),
							(d.sibling = s),
							(r.child = d),
							(s = r.child),
							(s.memoizedState = Hd(a)),
							(s.childLanes = Zd(t, v, a)),
							(r.memoizedState = $d),
							Ds(null, s))
						: (Ti(r), Fd(r, d))
				);
			}
			var C = t.memoizedState;
			if (C !== null) {
				var D = C.dehydrated;
				if (D !== null) return ET(t, r, d, v, s, D, C, a);
			}
			return c
				? (xi(),
					(c = s.fallback),
					(d = r.mode),
					(C = t.child),
					(D = C.sibling),
					(s = Zr(C, { mode: "hidden", children: s.children })),
					(s.subtreeFlags = C.subtreeFlags & 1206910976),
					D !== null ? (c = Zr(D, c)) : ((c = ua(c, d, a, null)), (c.flags |= 2)),
					(c.return = r),
					(s.return = r),
					(s.sibling = c),
					(r.child = s),
					Ds(null, s),
					(s = r.child),
					(c = t.child.memoizedState),
					c === null
						? (c = Hd(a))
						: ((d = c.cachePool),
							d !== null ? ((C = Lt._currentValue), (d = d.parent !== C ? { parent: C, pool: C } : d)) : (d = gy()),
							(c = { baseLanes: c.baseLanes | a, cachePool: d })),
					(s.memoizedState = c),
					(s.childLanes = Zd(t, v, a)),
					(r.memoizedState = $d),
					Ds(t.child, s))
				: (Ti(r),
					(a = t.child),
					(t = a.sibling),
					(a = Zr(a, { mode: "visible", children: s.children })),
					(a.return = r),
					(a.sibling = null),
					t !== null && ((v = r.deletions), v === null ? ((r.deletions = [t]), (r.flags |= 16)) : v.push(t)),
					(r.child = a),
					(r.memoizedState = null),
					a);
		}
		function Fd(t, r) {
			return ((r = Ml({ mode: "visible", children: r }, t.mode)), (r.return = t), (t.child = r));
		}
		function Ml(t, r) {
			return ((t = Tn(22, t, null, r)), (t.lanes = 0), t);
		}
		function Dl(t, r, a) {
			return (
				ya(r, t.child, null, a),
				(t = Fd(r, r.pendingProps.children)),
				(t.flags |= 2),
				(r.memoizedState = null),
				t
			);
		}
		function ET(t, r, a, s, c, d, v, C) {
			if (a)
				return r.flags & 256
					? (Ti(r), (r.flags &= -257), Dl(t, r, C))
					: r.memoizedState !== null
						? (xi(), (r.child = t.child), (r.flags |= 128), null)
						: (xi(),
							(d = c.fallback),
							(v = r.mode),
							(c = Ml({ mode: "visible", children: c.children }, v)),
							(d = ua(d, v, C, null)),
							(d.flags |= 2),
							(c.return = r),
							(d.return = r),
							(c.sibling = d),
							(r.child = c),
							ya(r, t.child, null, C),
							(c = r.child),
							(c.memoizedState = Hd(C)),
							(c.childLanes = Zd(t, s, C)),
							(r.memoizedState = $d),
							Ds(null, c));
			if ((Ti(r), $h(d))) {
				if (((s = d.nextSibling && d.nextSibling.dataset), s)) var D = s.dgst;
				return (
					(s = D),
					s !== "" &&
						((c = Error(u(419))), (c.stack = ""), (c.digest = s), Ss({ value: c, source: null, stack: null })),
					Dl(t, r, C)
				);
			}
			if ((Vt || fa(t, r, C, !1), (s = (C & t.childLanes) !== 0), Vt || s)) {
				if (Ci.current !== null) return Dl(t, r, C);
				if (((s = dt), s !== null && ((c = uv(s, C)), c !== 0 && c !== v.retryLane)))
					throw ((v.retryLane = c), sa(t, c), Rn(s, t, c), Bd);
				return (Ph(d) || Gl(), Dl(t, r, C));
			}
			return Ph(d)
				? ((r.flags |= 192), (r.child = t.child), null)
				: ((t = v.treeContext),
					(gt = nr(d.nextSibling)),
					(Gt = r),
					(Ve = !0),
					(bi = null),
					(Wn = !1),
					t !== null && ly(r, t),
					(r = Fd(r, c.children)),
					(r.flags |= 134221824),
					r);
		}
		function T0(t, r, a) {
			t.lanes |= r;
			var s = t.alternate;
			(s !== null && (s.lanes |= r), cl(t.return, r, a));
		}
		function x0(t) {
			for (var r = null; t !== null;) {
				var a = t.alternate;
				(a !== null && bl(a) === null && (r = t), (t = t.sibling));
			}
			return r;
		}
		function zl(t, r, a, s, c, d) {
			var v = t.memoizedState;
			v === null
				? (t.memoizedState = {
						isBackwards: r,
						rendering: null,
						renderingStartTime: 0,
						last: s,
						tail: a,
						tailMode: c,
						treeForkCount: d,
					})
				: ((v.isBackwards = r),
					(v.rendering = null),
					(v.renderingStartTime = 0),
					(v.last = s),
					(v.tail = a),
					(v.tailMode = c),
					(v.treeForkCount = d));
		}
		function Qd(t) {
			var r = t.child;
			for (t.child = null; r !== null;) {
				var a = r.sibling;
				((r.sibling = t.child), (t.child = r), (r = a));
			}
		}
		function Yd(t, r, a) {
			var s = r.pendingProps,
				c = s.revealOrder,
				d = s.tail;
			s = s.children;
			var v = on.current;
			if (r.flags & 128) return (As(r, v), null);
			var C = (v & 2) !== 0;
			if (
				(C ? ((v = (v & 1) | 2), (r.flags |= 128)) : (v &= 1),
				As(r, v),
				c === "backwards" && t !== null ? (Qd(t), Ft(t, r, s, a), Qd(t)) : Ft(t, r, s, a),
				(s = Ve ? bs : 0),
				!C && t !== null && (t.flags & 128) !== 0)
			)
				e: for (t = r.child; t !== null;) {
					if (t.tag === 13) t.memoizedState !== null && T0(t, a, r);
					else if (t.tag === 19) T0(t, a, r);
					else if (t.child !== null) {
						((t.child.return = t), (t = t.child));
						continue;
					}
					if (t === r) break e;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === r) break e;
						t = t.return;
					}
					((t.sibling.return = t.return), (t = t.sibling));
				}
			switch (c) {
				case "backwards":
					((a = x0(r.child)),
						a === null ? ((c = r.child), (r.child = null)) : ((c = a.sibling), (a.sibling = null), Qd(r)),
						zl(r, !0, c, null, d, s));
					break;
				case "unstable_legacy-backwards":
					for (a = null, c = r.child, r.child = null; c !== null;) {
						if (((t = c.alternate), t !== null && bl(t) === null)) {
							r.child = c;
							break;
						}
						((t = c.sibling), (c.sibling = a), (a = c), (c = t));
					}
					zl(r, !0, a, null, d, s);
					break;
				case "together":
					zl(r, !1, null, null, void 0, s);
					break;
				case "independent":
					r.memoizedState = null;
					break;
				default:
					((a = x0(r.child)),
						a === null ? ((c = r.child), (r.child = null)) : ((c = a.sibling), (a.sibling = null)),
						zl(r, !1, c, a, d, s));
			}
			return r.child;
		}
		function O0(t, r, a) {
			var s = r.pendingProps;
			return (wi(r, r.type, s.value), Ft(t, r, s.children, a), r.child);
		}
		function Xr(t, r, a) {
			if ((t !== null && (r.dependencies = t.dependencies), (Ni |= r.lanes), (a & r.childLanes) === 0))
				if (t !== null) {
					if ((fa(t, r, a, !1), (a & r.childLanes) === 0)) return null;
				} else return null;
			if (t !== null && r.child !== t.child) throw Error(u(153));
			if (r.child !== null) {
				for (t = r.child, a = Zr(t, t.pendingProps), r.child = a, a.return = r; t.sibling !== null;)
					((t = t.sibling), (a = a.sibling = Zr(t, t.pendingProps)), (a.return = r));
				a.sibling = null;
			}
			return r.child;
		}
		function Kd(t, r) {
			return (t.lanes & r) !== 0 ? !0 : ((t = t.dependencies), !!(t !== null && fl(t)));
		}
		function _T(t, r, a) {
			switch (r.tag) {
				case 3:
					(Qn(r, r.stateNode.containerInfo), wi(r, Lt, t.memoizedState.cache), la());
					break;
				case 27:
				case 5:
					qt(r);
					break;
				case 4:
					Qn(r, r.stateNode.containerInfo);
					break;
				case 10:
					wi(r, r.type, r.memoizedProps.value);
					break;
				case 31:
					if (r.memoizedState !== null) return ((r.flags |= 128), Sd(r), null);
					break;
				case 13:
					var s = r.memoizedState;
					if (s !== null) {
						if (s.dehydrated !== null) return (Ti(r), (r.flags |= 128), null);
						s = fa(t, r, a, !1);
						var c = r.child.childLanes;
						return s || (a & c) !== 0 ? C0(t, r, a) : (Ti(r), (t = Xr(t, r, a)), t !== null ? t.sibling : null);
					}
					Ti(r);
					break;
				case 19:
					if (r.flags & 128) return Yd(t, r, a);
					if (
						((c = (t.flags & 128) !== 0),
						(s = (a & r.childLanes) !== 0),
						s || (fa(t, r, a, !1), (s = (a & r.childLanes) !== 0)),
						c)
					) {
						if (s) return Yd(t, r, a);
						r.flags |= 128;
					}
					if (
						((c = r.memoizedState),
						c !== null && ((c.rendering = null), (c.tail = null), (c.lastEffect = null)),
						As(r, on.current),
						s)
					)
						break;
					return null;
				case 22:
					return ((r.lanes = 0), p0(t, r, a, r.pendingProps));
				case 24:
					wi(r, Lt, t.memoizedState.cache);
			}
			return Xr(t, r, a);
		}
		function A0(t, r, a) {
			if (t !== null)
				if (t.memoizedProps !== r.pendingProps) Vt = !0;
				else {
					if (!Kd(t, a) && (r.flags & 128) === 0) return ((Vt = !1), _T(t, r, a));
					Vt = (t.flags & 131072) !== 0;
				}
			else ((Vt = !1), Ve && (r.flags & 1048576) !== 0 && uy(r, bs, r.index));
			switch (((r.lanes = 0), r.tag)) {
				case 16:
					e: {
						var s = r.pendingProps;
						if (((t = ga(r.elementType)), (r.type = t), typeof t == "function"))
							nd(t)
								? ((s = wa(t, s)), (r.tag = 1), (r = E0(null, r, t, s, a)))
								: ((r.tag = 0), (r = Pd(null, r, t, s, a)));
						else {
							if (t != null) {
								var c = t.$$typeof;
								if (c === ee) {
									((r.tag = 11), (r = g0(null, r, t, s, a)));
									break e;
								} else if (c === te) {
									((r.tag = 14), (r = v0(null, r, t, s, a)));
									break e;
								} else if (c === V) {
									((r.tag = 10), (r.type = t), (r = O0(null, r, a)));
									break e;
								}
							}
							throw ((r = _e(t) || t), Error(u(306, r, "")));
						}
					}
					return r;
				case 0:
					return Pd(t, r, r.type, r.pendingProps, a);
				case 1:
					return ((s = r.type), (c = wa(s, r.pendingProps)), E0(t, r, s, c, a));
				case 3:
					e: {
						if ((Qn(r, r.stateNode.containerInfo), t === null)) throw Error(u(387));
						s = r.pendingProps;
						var d = r.memoizedState;
						((c = d.element), gd(t, r), Os(r, s, null, a));
						var v = r.memoizedState;
						if (
							((s = v.cache), wi(r, Lt, s), s !== d.cache && ld(r, [Lt], a, !0), xs(), (s = v.element), d.isDehydrated)
						)
							if (
								((d = { element: s, isDehydrated: !1, cache: v.cache }),
								(r.updateQueue.baseState = d),
								(r.memoizedState = d),
								r.flags & 256)
							) {
								r = _0(t, r, s, a);
								break e;
							} else if (s !== c) {
								((c = Gn(Error(u(424)), r)), Ss(c), (r = _0(t, r, s, a)));
								break e;
							} else {
								switch (((t = r.stateNode.containerInfo), t.nodeType)) {
									case 9:
										t = t.body;
										break;
									default:
										t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
								}
								for (gt = nr(t.firstChild), Gt = r, Ve = !0, bi = null, Wn = !0, a = wy(r, null, s, a), r.child = a; a;)
									((a.flags = (a.flags & -3) | 134221824), (a = a.sibling));
							}
						else {
							if ((la(), s === c)) {
								r = Xr(t, r, a);
								break e;
							}
							Ft(t, r, s, a);
						}
						r = r.child;
					}
					return r;
				case 26:
					return (
						go(t, r),
						t === null
							? (a = tb(r.type, null, r.pendingProps, null))
								? (r.memoizedState = a)
								: Ve || (r.stateNode = zp(r.type, r.pendingProps, At.current, r))
							: (r.memoizedState = tb(r.type, t.memoizedProps, r.pendingProps, t.memoizedState)),
						null
					);
				case 27:
					return (
						qt(r),
						t === null &&
							Ve &&
							((s = r.stateNode = Xp(r.type, r.pendingProps, At.current)),
							(Gt = r),
							(Wn = !0),
							(c = gt),
							Ii(r.type) ? ((Hh = c), (gt = nr(s.firstChild))) : (gt = c)),
						Ft(t, r, r.pendingProps.children, a),
						go(t, r),
						t === null && (r.flags |= 4194304),
						r.child
					);
				case 5:
					return (
						t === null &&
							Ve &&
							((c = s = gt) &&
								((s = gx(s, r.type, r.pendingProps, Wn)),
								s !== null ? ((r.stateNode = s), (Gt = r), (gt = nr(s.firstChild)), (Wn = !1), (c = !0)) : (c = !1)),
							c || Si(r)),
						qt(r),
						(c = r.type),
						(d = r.pendingProps),
						(v = t !== null ? t.memoizedProps : null),
						(s = d.children),
						kh(c, d) ? (s = null) : v !== null && kh(c, v) && (r.flags |= 32),
						r.memoizedState !== null && ((c = _d(t, r, lT, null, null, a)), (zo._currentValue = c)),
						go(t, r),
						Ft(t, r, s, a),
						r.child
					);
				case 6:
					return (
						t === null &&
							Ve &&
							((t = a = gt) &&
								((a = vx(a, r.pendingProps, Wn)),
								a !== null ? ((r.stateNode = a), (Gt = r), (gt = null), (t = !0)) : (t = !1)),
							t || Si(r)),
						null
					);
				case 13:
					return C0(t, r, a);
				case 4:
					return (
						Qn(r, r.stateNode.containerInfo),
						(s = r.pendingProps),
						t === null ? (r.child = ya(r, null, s, a)) : Ft(t, r, s, a),
						r.child
					);
				case 11:
					return g0(t, r, r.type, r.pendingProps, a);
				case 7:
					return ((s = r.pendingProps), go(t, r), Ft(t, r, s, a), r.child);
				case 8:
					return (Ft(t, r, r.pendingProps.children, a), r.child);
				case 12:
					return (Ft(t, r, r.pendingProps.children, a), r.child);
				case 10:
					return O0(t, r, a);
				case 9:
					return (
						(c = r.type._context),
						(s = r.pendingProps.children),
						da(r),
						(c = rn(c)),
						(s = s(c)),
						(r.flags |= 1),
						Ft(t, r, s, a),
						r.child
					);
				case 14:
					return v0(t, r, r.type, r.pendingProps, a);
				case 15:
					return y0(t, r, r.type, r.pendingProps, a);
				case 19:
					return Yd(t, r, a);
				case 31:
					return wT(t, r, a);
				case 22:
					return p0(t, r, a, r.pendingProps);
				case 24:
					return (
						da(r),
						(s = rn(Lt)),
						t === null
							? ((c = dd()),
								c === null &&
									((c = dt),
									(d = cd()),
									(c.pooledCache = d),
									d.refCount++,
									d !== null && (c.pooledCacheLanes |= a),
									(c = d)),
								(r.memoizedState = { parent: s, cache: c }),
								md(r),
								wi(r, Lt, c))
							: ((t.lanes & a) !== 0 && (gd(t, r), Os(r, null, null, a), xs()),
								(c = t.memoizedState),
								(d = r.memoizedState),
								c.parent !== s
									? ((c = { parent: s, cache: s }),
										(r.memoizedState = c),
										r.lanes === 0 && (r.memoizedState = r.updateQueue.baseState = c),
										wi(r, Lt, s))
									: ((s = d.cache), wi(r, Lt, s), s !== c.cache && ld(r, [Lt], a, !0))),
						Ft(t, r, r.pendingProps.children, a),
						r.child
					);
				case 30:
					return (
						r.stateNode === null && (r.stateNode = { autoName: null, paired: null, clones: null, ref: null }),
						(s = r.pendingProps),
						s.name != null && s.name !== "auto" ? (r.flags |= t === null ? 18882560 : 18874368) : Ve && ul(r),
						t !== null && t.memoizedProps.name !== s.name ? (r.flags |= 4194816) : go(t, r),
						Ft(t, r, s.children, a),
						r.child
					);
				case 29:
					throw r.pendingProps;
			}
			throw Error(u(156, r.tag));
		}
		function Jr(t) {
			t.flags |= 4;
		}
		function Gd(t, r, a, s, c) {
			var d;
			if (
				((d = (t.mode & 32) !== 0) &&
					(d = a === null ? ab(r, s) : ab(r, s) && (s.src !== a.src || s.srcSet !== a.srcSet)),
				d)
			) {
				if (((t.flags |= 16777216), (c & 335544128) === c))
					if (t.stateNode.complete) t.flags |= 8192;
					else if (lp()) t.flags |= 8192;
					else throw ((va = gl), hd);
			} else t.flags &= -16777217;
		}
		function R0(t, r) {
			if (r.type !== "stylesheet" || (r.state.loading & 4) !== 0) t.flags &= -16777217;
			else if (((t.flags |= 16777216), !ob(r)))
				if (lp()) t.flags |= 8192;
				else throw ((va = gl), hd);
		}
		function Il(t, r) {
			(r !== null && (t.flags |= 4),
				t.flags & 16384 && ((r = t.tag !== 22 ? av() : 536870912), (t.lanes |= r), (So |= r)));
		}
		function zs(t, r) {
			if (!Ve)
				switch (t.tailMode) {
					case "visible":
						break;
					case "collapsed":
						for (var a = t.tail, s = null; a !== null;) (a.alternate !== null && (s = a), (a = a.sibling));
						s === null ? (r || t.tail === null ? (t.tail = null) : (t.tail.sibling = null)) : (s.sibling = null);
						break;
					default:
						for (r = t.tail, a = null; r !== null;) (r.alternate !== null && (a = r), (r = r.sibling));
						a === null ? (t.tail = null) : (a.sibling = null);
				}
		}
		function vt(t) {
			var r = t.alternate !== null && t.alternate.child === t.child,
				a = 0,
				s = 0;
			if (r)
				for (var c = t.child; c !== null;)
					((a |= c.lanes | c.childLanes),
						(s |= c.subtreeFlags & 1206910976),
						(s |= c.flags & 1206910976),
						(c.return = t),
						(c = c.sibling));
			else
				for (c = t.child; c !== null;)
					((a |= c.lanes | c.childLanes), (s |= c.subtreeFlags), (s |= c.flags), (c.return = t), (c = c.sibling));
			return ((t.subtreeFlags |= s), (t.childLanes = a), r);
		}
		function CT(t, r, a) {
			var s = r.pendingProps;
			switch ((ad(r), r.tag)) {
				case 16:
				case 15:
				case 0:
				case 11:
				case 7:
				case 8:
				case 12:
				case 9:
				case 14:
					return (vt(r), null);
				case 1:
					return (vt(r), null);
				case 3:
					return (
						(a = r.stateNode),
						(s = null),
						t !== null && (s = t.memoizedState.cache),
						r.memoizedState.cache !== s && (r.flags |= 2048),
						Yr(Lt),
						_t(),
						a.pendingContext && ((a.context = a.pendingContext), (a.pendingContext = null)),
						(t === null || t.child === null) &&
							(so(r)
								? Jr(r)
								: t === null || (t.memoizedState.isDehydrated && (r.flags & 256) === 0) || ((r.flags |= 1024), sd())),
						vt(r),
						null
					);
				case 26:
					var c = r.type,
						d = r.memoizedState;
					return (
						t === null
							? (Jr(r), d !== null ? (vt(r), R0(r, d)) : (vt(r), Gd(r, c, null, s, a)))
							: d
								? d !== t.memoizedState
									? (Jr(r), vt(r), R0(r, d))
									: (vt(r), (r.flags &= -16777217))
								: ((t = t.memoizedProps), t !== s && Jr(r), vt(r), Gd(r, c, t, s, a)),
						null
					);
				case 27:
					if ((hn(r), (a = At.current), (c = r.type), t !== null && r.stateNode != null))
						t.memoizedProps !== s && Jr(r);
					else {
						if (!s) {
							if (r.stateNode === null) throw Error(u(166));
							return (vt(r), (r.subtreeFlags &= -33554433), null);
						}
						((t = Qe.current), so(r) ? cy(r, t) : ((t = Xp(c, s, a)), (r.stateNode = t), Jr(r)));
					}
					return (vt(r), (r.subtreeFlags &= -33554433), null);
				case 5:
					if ((hn(r), (c = r.type), t !== null && r.stateNode != null)) t.memoizedProps !== s && Jr(r);
					else {
						if (!s) {
							if (r.stateNode === null) throw Error(u(166));
							return (vt(r), (r.subtreeFlags &= -33554433), null);
						}
						if (((d = Qe.current), so(r))) cy(r, d);
						else {
							var v = Hs(At.current);
							switch (d) {
								case 1:
									d = v.createElementNS("http://www.w3.org/2000/svg", c);
									break;
								case 2:
									d = v.createElementNS("http://www.w3.org/1998/Math/MathML", c);
									break;
								default:
									switch (c) {
										case "svg":
											d = v.createElementNS("http://www.w3.org/2000/svg", c);
											break;
										case "math":
											d = v.createElementNS("http://www.w3.org/1998/Math/MathML", c);
											break;
										case "script":
											((d = v.createElement("div")),
												(d.innerHTML = "<script><\/script>"),
												(d = d.removeChild(d.firstChild)));
											break;
										case "select":
											((d =
												typeof s.is == "string" ? v.createElement("select", { is: s.is }) : v.createElement("select")),
												s.multiple ? (d.multiple = !0) : s.size && (d.size = s.size));
											break;
										default:
											d = typeof s.is == "string" ? v.createElement(c, { is: s.is }) : v.createElement(c);
									}
							}
							((d[nn] = r), (d[Cn] = s));
							e: for (v = r.child; v !== null;) {
								if (v.tag === 5 || v.tag === 6) d.appendChild(v.stateNode);
								else if (v.tag !== 4 && v.tag !== 27 && v.child !== null) {
									((v.child.return = v), (v = v.child));
									continue;
								}
								if (v === r) break e;
								for (; v.sibling === null;) {
									if (v.return === null || v.return === r) break e;
									v = v.return;
								}
								((v.sibling.return = v.return), (v = v.sibling));
							}
							r.stateNode = d;
							e: switch ((un(d, c, s), c)) {
								case "button":
								case "input":
								case "select":
								case "textarea":
									s = !!s.autoFocus;
									break e;
								case "img":
									s = !0;
									break e;
								default:
									s = !1;
							}
							s && Jr(r);
						}
					}
					return (
						vt(r),
						(r.subtreeFlags &= -33554433),
						Gd(r, r.type, t === null ? null : t.memoizedProps, r.pendingProps, a),
						null
					);
				case 6:
					if (t && r.stateNode != null) t.memoizedProps !== s && Jr(r);
					else {
						if (typeof s != "string" && r.stateNode === null) throw Error(u(166));
						if (((t = At.current), so(r))) {
							if (((t = r.stateNode), (a = r.memoizedProps), (s = null), (c = Gt), c !== null))
								switch (c.tag) {
									case 27:
									case 5:
										s = c.memoizedProps;
								}
							((t[nn] = r),
								(t = !!(t.nodeValue === a || (s !== null && s.suppressHydrationWarning === !0) || Rp(t.nodeValue, a))),
								t || Si(r, !0));
						} else ((t = Hs(t).createTextNode(s)), (t[nn] = r), (r.stateNode = t));
					}
					return (vt(r), null);
				case 31:
					if (((a = r.memoizedState), t === null || t.memoizedState !== null)) {
						if (((s = so(r)), a !== null)) {
							if (t === null) {
								if (!s) throw Error(u(318));
								if (((t = r.memoizedState), (t = t !== null ? t.dehydrated : null), !t)) throw Error(u(557));
								t[nn] = r;
							} else (la(), (r.flags & 128) === 0 && (r.memoizedState = null), (r.flags |= 4));
							(vt(r), (t = !1));
						} else
							((a = sd()), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), (t = !0));
						if (!t) return r.flags & 256 ? (Un(r), r) : (Un(r), null);
						if ((r.flags & 128) !== 0) throw Error(u(558));
					}
					return (vt(r), null);
				case 13:
					if (
						((s = r.memoizedState), t === null || (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
					) {
						if (((c = so(r)), s !== null && s.dehydrated !== null)) {
							if (t === null) {
								if (!c) throw Error(u(318));
								if (((c = r.memoizedState), (c = c !== null ? c.dehydrated : null), !c)) throw Error(u(317));
								c[nn] = r;
							} else (la(), (r.flags & 128) === 0 && (r.memoizedState = null), (r.flags |= 4));
							(vt(r), (c = !1));
						} else
							((c = sd()), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = c), (c = !0));
						if (!c) return r.flags & 256 ? (Un(r), r) : (Un(r), null);
					}
					return (
						Un(r),
						(r.flags & 128) !== 0
							? ((r.lanes = a), r)
							: ((a = s !== null),
								(t = t !== null && t.memoizedState !== null),
								a &&
									((s = r.child),
									(c = null),
									s.alternate !== null &&
										s.alternate.memoizedState !== null &&
										s.alternate.memoizedState.cachePool !== null &&
										(c = s.alternate.memoizedState.cachePool.pool),
									(d = null),
									s.memoizedState !== null &&
										s.memoizedState.cachePool !== null &&
										(d = s.memoizedState.cachePool.pool),
									d !== c && (s.flags |= 2048)),
								a !== t && a && (r.child.flags |= 8192),
								Il(r, r.updateQueue),
								vt(r),
								null)
					);
				case 4:
					return (_t(), t === null && Tp(r.stateNode.containerInfo), (r.flags |= 67108864), vt(r), null);
				case 10:
					return (Yr(r.type), vt(r), null);
				case 19:
					if ((wd(r), (s = r.memoizedState), s === null)) return (vt(r), null);
					if (((c = (r.flags & 128) !== 0), (d = s.rendering), d === null))
						if (c) zs(s, !1);
						else {
							if (Mt !== 0 || (t !== null && (t.flags & 128) !== 0))
								for (t = r.child; t !== null;) {
									if (((d = bl(t)), d !== null)) {
										for (
											r.flags |= 128,
												zs(s, !1),
												t = d.updateQueue,
												r.updateQueue = t,
												Il(r, t),
												r.subtreeFlags = 0,
												t = a,
												a = r.child;
											a !== null;
										)
											(ay(a, t), (a = a.sibling));
										return (As(r, (on.current & 1) | 2), Ve && Fr(r, s.treeForkCount), r.child);
									}
									t = t.sibling;
								}
							s.tail !== null && tn() > Fl && ((r.flags |= 128), (c = !0), zs(s, !1), (r.lanes = 4194304));
						}
					else {
						if (!c)
							if (((t = bl(d)), t !== null)) {
								if (
									((r.flags |= 128),
									(c = !0),
									(t = t.updateQueue),
									(r.updateQueue = t),
									Il(r, t),
									zs(s, !0),
									s.tail === null && s.tailMode !== "collapsed" && s.tailMode !== "visible" && !d.alternate && !Ve)
								)
									return (vt(r), null);
							} else
								2 * tn() - s.renderingStartTime > Fl &&
									a !== 536870912 &&
									((r.flags |= 128), (c = !0), zs(s, !1), (r.lanes = 4194304));
						s.isBackwards
							? ((d.sibling = r.child), (r.child = d))
							: ((t = s.last), t !== null ? (t.sibling = d) : (r.child = d), (s.last = d));
					}
					if (s.tail !== null) {
						t = s.tail;
						e: {
							for (a = t; a !== null;) {
								if (a.alternate !== null) {
									a = !1;
									break e;
								}
								a = a.sibling;
							}
							a = !0;
						}
						return (
							(s.rendering = t),
							(s.tail = t.sibling),
							(s.renderingStartTime = tn()),
							(t.sibling = null),
							(d = on.current),
							(d = c ? (d & 1) | 2 : d & 1),
							s.tailMode === "visible" || s.tailMode === "collapsed" || !a || Ve
								? As(r, d)
								: ((a = d), Ue(an, r), Ue(on, a), vn === null && (vn = r)),
							Ve && Fr(r, s.treeForkCount),
							t
						);
					}
					return (vt(r), null);
				case 22:
				case 23:
					return (
						Un(r),
						bd(),
						(s = r.memoizedState !== null),
						t !== null ? (t.memoizedState !== null) !== s && (r.flags |= 8192) : s && (r.flags |= 8192),
						s
							? (a & 536870912) !== 0 && (r.flags & 128) === 0 && (vt(r), r.subtreeFlags & 6 && (r.flags |= 8192))
							: vt(r),
						(a = r.updateQueue),
						a !== null && Il(r, a.retryQueue),
						(a = null),
						t !== null &&
							t.memoizedState !== null &&
							t.memoizedState.cachePool !== null &&
							(a = t.memoizedState.cachePool.pool),
						(s = null),
						r.memoizedState !== null && r.memoizedState.cachePool !== null && (s = r.memoizedState.cachePool.pool),
						s !== a && (r.flags |= 2048),
						t !== null && et(ma),
						null
					);
				case 24:
					return (
						(a = null),
						t !== null && (a = t.memoizedState.cache),
						r.memoizedState.cache !== a && (r.flags |= 2048),
						Yr(Lt),
						vt(r),
						null
					);
				case 25:
					return null;
				case 30:
					return ((r.flags |= 33554432), vt(r), null);
			}
			throw Error(u(156, r.tag));
		}
		function TT(t, r) {
			switch ((ad(r), r.tag)) {
				case 1:
					return ((t = r.flags), t & 65536 ? ((r.flags = (t & -65537) | 128), r) : null);
				case 3:
					return (
						Yr(Lt),
						_t(),
						(t = r.flags),
						(t & 65536) !== 0 && (t & 128) === 0 ? ((r.flags = (t & -65537) | 128), r) : null
					);
				case 26:
				case 27:
				case 5:
					return (hn(r), null);
				case 31:
					if (r.memoizedState !== null) {
						if ((Un(r), r.alternate === null)) throw Error(u(340));
						la();
					}
					return ((t = r.flags), t & 65536 ? ((r.flags = (t & -65537) | 128), r) : null);
				case 13:
					if ((Un(r), (t = r.memoizedState), t !== null && t.dehydrated !== null)) {
						if (r.alternate === null) throw Error(u(340));
						la();
					}
					return ((t = r.flags), t & 65536 ? ((r.flags = (t & -65537) | 128), r) : null);
				case 19:
					return (
						wd(r),
						(t = r.flags),
						t & 65536
							? ((r.flags = (t & -65537) | 128),
								(t = r.memoizedState),
								t !== null && ((t.rendering = null), (t.tail = null)),
								(r.flags |= 4),
								r)
							: null
					);
				case 4:
					return (_t(), null);
				case 10:
					return (Yr(r.type), null);
				case 22:
				case 23:
					return (
						Un(r),
						bd(),
						t !== null && et(ma),
						(t = r.flags),
						t & 65536 ? ((r.flags = (t & -65537) | 128), r) : null
					);
				case 24:
					return (Yr(Lt), null);
				case 25:
					return null;
				default:
					return null;
			}
		}
		function N0(t, r) {
			switch ((ad(r), r.tag)) {
				case 3:
					(Yr(Lt), _t());
					break;
				case 26:
				case 27:
				case 5:
					hn(r);
					break;
				case 4:
					_t();
					break;
				case 31:
					r.memoizedState !== null && Un(r);
					break;
				case 13:
					Un(r);
					break;
				case 19:
					wd(r);
					break;
				case 10:
					Yr(r.type);
					break;
				case 22:
				case 23:
					(Un(r), bd(), t !== null && et(ma));
					break;
				case 24:
					Yr(Lt);
			}
		}
		function Is(t, r) {
			try {
				var a = r.updateQueue,
					s = a !== null ? a.lastEffect : null;
				if (s !== null) {
					var c = s.next;
					a = c;
					do {
						if ((a.tag & t) === t) {
							s = void 0;
							var d = a.create,
								v = a.inst;
							((s = d()), (v.destroy = s));
						}
						a = a.next;
					} while (a !== c);
				}
			} catch (C) {
				ot(r, r.return, C);
			}
		}
		function Oi(t, r, a) {
			try {
				var s = r.updateQueue,
					c = s !== null ? s.lastEffect : null;
				if (c !== null) {
					var d = c.next;
					s = d;
					do {
						if ((s.tag & t) === t) {
							var v = s.inst,
								C = v.destroy;
							if (C !== void 0) {
								((v.destroy = void 0), (c = r));
								var D = a,
									Q = C;
								try {
									Q();
								} catch (J) {
									ot(c, D, J);
								}
							}
						}
						s = s.next;
					} while (s !== d);
				}
			} catch (J) {
				ot(r, r.return, J);
			}
		}
		function M0(t) {
			var r = t.updateQueue;
			if (r !== null) {
				var a = t.stateNode;
				try {
					_y(r, a);
				} catch (s) {
					ot(t, t.return, s);
				}
			}
		}
		function D0(t, r, a) {
			((a.props = wa(t.type, t.memoizedProps)), (a.state = t.memoizedState));
			try {
				a.componentWillUnmount();
			} catch (s) {
				ot(t, r, s);
			}
		}
		function Cr(t, r) {
			try {
				var a = t.ref;
				if (a !== null) {
					switch (t.tag) {
						case 26:
						case 27:
						case 5:
							var s = t.stateNode;
							break;
						case 30:
							var c = t.stateNode,
								d = $r(t.memoizedProps, c);
							((c.ref === null || c.ref.name !== d) && (c.ref = Bp(d)), (s = c.ref));
							break;
						case 7:
							if (t.stateNode === null) {
								var v = new $n(t);
								(y(t.child, !1, hx, v, void 0, void 0), (t.stateNode = v));
							}
							s = t.stateNode;
							break;
						default:
							s = t.stateNode;
					}
					typeof a == "function" ? (t.refCleanup = a(s)) : (a.current = s);
				}
			} catch (C) {
				ot(t, r, C);
			}
		}
		function sn(t, r) {
			var a = t.ref,
				s = t.refCleanup;
			if (a !== null)
				if (typeof s == "function")
					try {
						s();
					} catch (c) {
						ot(t, r, c);
					} finally {
						((t.refCleanup = null), (t = t.alternate), t != null && (t.refCleanup = null));
					}
				else if (typeof a == "function")
					try {
						a(null);
					} catch (c) {
						ot(t, r, c);
					}
				else a.current = null;
		}
		function kl(t, r) {
			if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && r !== null)
				for (var a = 0; a < r.length; a++) Qp(t.stateNode, r[a]);
		}
		function z0(t) {
			for (var r = t.return; r !== null && (Jd(r) && Qp(t.stateNode, r.stateNode), !Xd(r));) r = r.return;
		}
		function ks(t) {
			for (var r = t.return; r !== null && (Jd(r) && mx(t.stateNode, r.stateNode), !Xd(r));) r = r.return;
		}
		function Xd(t) {
			return t.tag === 5 || t.tag === 3 || t.tag === 27;
		}
		function Jd(t) {
			return t && t.tag === 7 && t.stateNode !== null;
		}
		function Wd(t) {
			var r = t.type,
				a = t.memoizedProps,
				s = t.stateNode;
			try {
				e: switch (r) {
					case "button":
					case "input":
					case "select":
					case "textarea":
						a.autoFocus && s.focus();
						break e;
					case "img":
						a.src ? (s.src = a.src) : a.srcSet && (s.srcset = a.srcSet);
				}
			} catch (c) {
				ot(t, t.return, c);
			}
		}
		function eh(t, r, a) {
			try {
				var s = t.stateNode;
				(KT(s, t.type, a, r), (s[Cn] = r));
			} catch (c) {
				ot(t, t.return, c);
			}
		}
		function I0(t) {
			return t.tag === 5 || t.tag === 3 || t.tag === 26 || (t.tag === 27 && Ii(t.type)) || t.tag === 4;
		}
		function th(t) {
			e: for (;;) {
				for (; t.sibling === null;) {
					if (t.return === null || I0(t.return)) return null;
					t = t.return;
				}
				for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
					if ((t.tag === 27 && Ii(t.type)) || t.flags & 2 || t.child === null || t.tag === 4) continue e;
					((t.child.return = t), (t = t.child));
				}
				if (!(t.flags & 2)) return t.stateNode;
			}
		}
		function nh(t, r, a, s) {
			var c = t.tag;
			if (c === 5 || c === 6)
				((c = t.stateNode),
					r
						? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(c, r)
						: ((r = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a),
							r.appendChild(c),
							(a = a._reactRootContainer),
							a != null || r.onclick !== null || (r.onclick = wr)),
					kl(t, s),
					(Xe = !0));
			else if (
				c !== 4 &&
				(c === 27 && (kl(t, s), (s = null), Ii(t.type) && ((a = t.stateNode), (r = null))), (t = t.child), t !== null)
			)
				for (nh(t, r, a, s), t = t.sibling; t !== null;) (nh(t, r, a, s), (t = t.sibling));
		}
		function jl(t, r, a, s) {
			var c = t.tag;
			if (c === 5 || c === 6) ((c = t.stateNode), r ? a.insertBefore(c, r) : a.appendChild(c), kl(t, s), (Xe = !0));
			else if (
				c !== 4 &&
				(c === 27 && (kl(t, s), (s = null), Ii(t.type) && (a = t.stateNode)), (t = t.child), t !== null)
			)
				for (jl(t, r, a, s), t = t.sibling; t !== null;) (jl(t, r, a, s), (t = t.sibling));
		}
		function k0(t) {
			var r = t.stateNode,
				a = t.memoizedProps;
			try {
				for (var s = t.type, c = r.attributes; c.length;) r.removeAttributeNode(c[0]);
				(un(r, s, a), (r[nn] = t), (r[Cn] = a));
			} catch (d) {
				ot(t, t.return, d);
			}
		}
		var ql = !1,
			Vn = null;
		function j0(t) {
			(t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (ql = !0);
		}
		var Tr = null;
		function q0() {
			var t = Tr;
			return ((Tr = null), t);
		}
		var xn = 0;
		function vo(t, r, a, s, c) {
			return ((xn = 0), L0(t.child, r, a, s, c));
		}
		function L0(t, r, a, s, c) {
			for (var d = !1; t !== null;) {
				if (t.tag === 5) {
					var v = t.stateNode;
					if (s !== null) {
						var C = Lh(v);
						(s.push(C), C.view && (d = !0));
					} else d || (Lh(v).view && (d = !0));
					((ql = !0), Lp(v, xn === 0 ? r : r + "_" + xn, a), xn++);
				} else
					(t.tag !== 22 || t.memoizedState === null) && ((t.tag === 30 && c) || (L0(t.child, r, a, s, c) && (d = !0)));
				t = t.sibling;
			}
			return d;
		}
		function xr(t, r) {
			for (; t !== null;)
				(t.tag === 5
					? Up(t.stateNode, t.memoizedProps)
					: (t.tag !== 22 || t.memoizedState === null) && ((t.tag === 30 && r) || xr(t.child, r)),
					(t = t.sibling));
		}
		function Ll(t) {
			if ((t.subtreeFlags & 18874368) !== 0)
				for (t = t.child; t !== null;) {
					if (
						(t.tag !== 22 || t.memoizedState === null) &&
						(Ll(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
					) {
						var r = t.memoizedProps;
						if (r.name == null || r.name === "auto") throw Error(u(544));
						var a = r.name;
						((r = Hr(r.default, r.share)), r !== "none" && (vo(t, a, r, null, !1) || xr(t.child, !1)));
					}
					t = t.sibling;
				}
		}
		function rh(t, r) {
			if (t.tag === 30) {
				var a = t.stateNode,
					s = t.memoizedProps,
					c = $r(s, a),
					d = Hr(s.default, a.paired ? s.share : s.enter);
				d !== "none" ? (vo(t, c, d, null, !1) ? (Ll(t), a.paired || r || Co(t, s.onEnter)) : xr(t.child, !1)) : Ll(t);
			} else if ((t.subtreeFlags & 33554432) !== 0) for (t = t.child; t !== null;) (rh(t, r), (t = t.sibling));
			else Ll(t);
		}
		function ih(t) {
			if (Vn !== null && Vn.size !== 0) {
				var r = Vn;
				if ((t.subtreeFlags & 18874368) !== 0)
					for (t = t.child; t !== null;) {
						if (t.tag !== 22 || t.memoizedState === null) {
							if (t.tag === 30 && (t.flags & 18874368) !== 0) {
								var a = t.memoizedProps,
									s = a.name;
								if (s != null && s !== "auto") {
									var c = r.get(s);
									if (c !== void 0) {
										var d = Hr(a.default, a.share);
										if (
											(d !== "none" &&
												(vo(t, s, d, null, !1)
													? ((d = t.stateNode), (c.paired = d), (d.paired = c), Co(t, a.onShare))
													: xr(t.child, !1)),
											r.delete(s),
											r.size === 0)
										)
											break;
									}
								}
							}
							ih(t);
						}
						t = t.sibling;
					}
			}
		}
		function ah(t) {
			if (t.tag === 30) {
				var r = t.memoizedProps,
					a = $r(r, t.stateNode),
					s = Vn !== null ? Vn.get(a) : void 0,
					c = Hr(r.default, s !== void 0 ? r.share : r.exit);
				(c !== "none" &&
					(vo(t, a, c, null, !1)
						? s !== void 0
							? ((c = t.stateNode), (s.paired = c), (c.paired = s), Vn.delete(a), Co(t, r.onShare))
							: Co(t, r.onExit)
						: xr(t.child, !1)),
					Vn !== null && ih(t));
			} else if ((t.subtreeFlags & 33554432) !== 0) for (t = t.child; t !== null;) (ah(t), (t = t.sibling));
			else Vn !== null && ih(t);
		}
		function U0(t) {
			for (t = t.child; t !== null;) {
				if (t.tag === 30) {
					var r = t.memoizedProps,
						a = $r(r, t.stateNode);
					((r = Hr(r.default, r.update)), (t.flags &= -5), r !== "none" && vo(t, a, r, (t.memoizedState = []), !1));
				} else (t.subtreeFlags & 33554432) !== 0 && U0(t);
				t = t.sibling;
			}
		}
		function oh(t) {
			if ((t.subtreeFlags & 18874368) !== 0)
				for (t = t.child; t !== null;) {
					if (t.tag !== 22 || t.memoizedState === null) {
						if (t.tag === 30 && (t.flags & 18874368) !== 0) {
							var r = t.stateNode;
							r.paired !== null && ((r.paired = null), xr(t.child, !1));
						}
						oh(t);
					}
					t = t.sibling;
				}
		}
		function Ul(t) {
			if (t.tag === 30) ((t.stateNode.paired = null), xr(t.child, !1), oh(t));
			else if ((t.subtreeFlags & 33554432) !== 0) for (t = t.child; t !== null;) (Ul(t), (t = t.sibling));
			else oh(t);
		}
		function V0(t) {
			for (t = t.child; t !== null;)
				(t.tag === 30 ? xr(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && V0(t), (t = t.sibling));
		}
		function sh(t, r, a, s, c, d, v) {
			for (var C = !1; r !== null;) {
				if (r.tag === 5) {
					var D = r.stateNode;
					if (d !== null && xn < d.length) {
						var Q = d[xn],
							J = Lh(D);
						(Q.view || J.view) && (C = !0);
						var oe;
						if ((oe = (t.flags & 4) === 0))
							if (J.clip) oe = !0;
							else {
								oe = Q.rect;
								var H = J.rect;
								oe = oe.y !== H.y || oe.x !== H.x || oe.height !== H.height || oe.width !== H.width;
							}
						(oe && (t.flags |= 4),
							J.abs ? (J = !Q.abs) : ((Q = Q.rect), (J = J.rect), (J = Q.height !== J.height || Q.width !== J.width)),
							J && (t.flags |= 32));
					} else t.flags |= 32;
					((t.flags & 4) !== 0 && Lp(D, xn === 0 ? a : a + "_" + xn, c),
						(C && (t.flags & 4) !== 0) ||
							(Tr === null && (Tr = []), Tr.push(D, xn === 0 ? s : s + "_" + xn, r.memoizedProps)),
						xn++);
				} else
					(r.tag !== 22 || r.memoizedState === null) &&
						(r.tag === 30 && v ? (t.flags |= r.flags & 32) : sh(t, r.child, a, s, c, d, v) && (C = !0));
				r = r.sibling;
			}
			return C;
		}
		function B0(t, r) {
			for (t = t.child; t !== null;) {
				if (t.tag === 30) {
					var a = t.memoizedProps,
						s = t.stateNode,
						c = $r(a, s),
						d = Hr(a.default, a.update);
					if (r) {
						s = s.clones;
						var v = s === null ? null : s.map(tx);
					} else ((v = t.memoizedState), (t.memoizedState = null));
					s = t;
					var C = t.child;
					((xn = 0), (c = sh(s, C, c, c, d, v, !1)), (t.flags & 4) !== 0 && c && (r || Co(t, a.onUpdate)));
				} else (t.subtreeFlags & 33554432) !== 0 && B0(t, r);
				t = t.sibling;
			}
		}
		var Xt = !1,
			rt = !1,
			Or = !1,
			uh = !1,
			P0 = typeof WeakSet == "function" ? WeakSet : Set,
			Jt = null,
			Ar = !1,
			js = !1,
			Vl = !1,
			lh = !1;
		function xT(t, r, a) {
			if (((t = t.containerInfo), (zh = Io), (t = Kv(t)), Kf(t))) {
				if ("selectionStart" in t) var s = { start: t.selectionStart, end: t.selectionEnd };
				else
					e: {
						s = ((s = t.ownerDocument) && s.defaultView) || window;
						var c = s.getSelection && s.getSelection();
						if (c && c.rangeCount !== 0) {
							s = c.anchorNode;
							var d = c.anchorOffset,
								v = c.focusNode;
							c = c.focusOffset;
							try {
								(s.nodeType, v.nodeType);
							} catch {
								s = null;
								break e;
							}
							var C = 0,
								D = -1,
								Q = -1,
								J = 0,
								oe = 0,
								H = t,
								X = null;
							t: for (;;) {
								for (
									var he;
									H !== s || (d !== 0 && H.nodeType !== 3) || (D = C + d),
										H !== v || (c !== 0 && H.nodeType !== 3) || (Q = C + c),
										H.nodeType === 3 && (C += H.nodeValue.length),
										(he = H.firstChild) !== null;
								)
									((X = H), (H = he));
								for (;;) {
									if (H === t) break t;
									if (
										(X === s && ++J === d && (D = C), X === v && ++oe === c && (Q = C), (he = H.nextSibling) !== null)
									)
										break;
									((H = X), (X = H.parentNode));
								}
								H = he;
							}
							s = D === -1 || Q === -1 ? null : { start: D, end: Q };
						} else s = null;
					}
				s = s || { start: 0, end: 0 };
			} else s = null;
			for (
				Ih = { focusedElem: t, selectionRange: s }, Io = !1, a = (a & 335544064) === a, Jt = r, r = a ? 9270 : 1024;
				Jt !== null;
			) {
				if (((t = Jt), a && ((s = t.deletions), s !== null))) for (d = 0; d < s.length; d++) a && ah(s[d]);
				if (t.alternate === null && (t.flags & 2) !== 0) (a && j0(t), Bl(a));
				else {
					if (t.tag === 22) {
						if (((s = t.alternate), t.memoizedState !== null)) {
							(s !== null && s.memoizedState === null && a && ah(s), Bl(a));
							continue;
						} else if (s !== null && s.memoizedState !== null) {
							(a && j0(t), Bl(a));
							continue;
						}
					}
					((s = t.child), (t.subtreeFlags & r) !== 0 && s !== null ? ((s.return = t), (Jt = s)) : (a && U0(t), Bl(a)));
				}
			}
			Vn = null;
		}
		function Bl(t) {
			for (; Jt !== null;) {
				var r = Jt,
					a = t,
					s = r.alternate,
					c = r.flags;
				switch (r.tag) {
					case 0:
					case 11:
					case 15:
						break;
					case 1:
						if ((c & 1024) !== 0 && s !== null) {
							((a = void 0), (c = s.memoizedProps), (s = s.memoizedState));
							var d = r.stateNode;
							try {
								var v = wa(r.type, c);
								((a = d.getSnapshotBeforeUpdate(v, s)), (d.__reactInternalSnapshotBeforeUpdate = a));
							} catch (C) {
								ot(r, r.return, C);
							}
						}
						break;
					case 3:
						if ((c & 1024) !== 0) {
							if (((s = r.stateNode.containerInfo), (a = s.nodeType), a === 9)) Bh(s);
							else if (a === 1)
								switch (s.nodeName) {
									case "HEAD":
									case "HTML":
									case "BODY":
										Bh(s);
										break;
									default:
										s.textContent = "";
								}
						}
						break;
					case 5:
					case 26:
					case 27:
					case 6:
					case 4:
					case 17:
						break;
					case 30:
						a &&
							s !== null &&
							((a = $r(s.memoizedProps, s.stateNode)),
							(c = r.memoizedProps),
							(c = Hr(c.default, c.update)),
							c !== "none" && vo(s, a, c, (s.memoizedState = []), !0));
						break;
					default:
						if ((c & 1024) !== 0) throw Error(u(163));
				}
				if (((s = r.sibling), s !== null)) {
					((s.return = r.return), (Jt = s));
					break;
				}
				Jt = r.return;
			}
		}
		function $0(t, r, a) {
			var s = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					(Rr(t, a), s & 4 && Is(5, a));
					break;
				case 1:
					if ((Rr(t, a), s & 4))
						if (((t = a.stateNode), r === null))
							try {
								t.componentDidMount();
							} catch (v) {
								ot(a, a.return, v);
							}
						else {
							var c = wa(a.type, r.memoizedProps);
							r = r.memoizedState;
							try {
								t.componentDidUpdate(c, r, t.__reactInternalSnapshotBeforeUpdate);
							} catch (v) {
								ot(a, a.return, v);
							}
						}
					(s & 64 && M0(a), s & 512 && Cr(a, a.return));
					break;
				case 3:
					if ((Rr(t, a), s & 64 && ((t = a.updateQueue), t !== null))) {
						if (((r = null), a.child !== null))
							switch (a.child.tag) {
								case 27:
								case 5:
									r = a.child.stateNode;
									break;
								case 1:
									r = a.child.stateNode;
							}
						try {
							_y(t, r);
						} catch (v) {
							ot(a, a.return, v);
						}
					}
					break;
				case 27:
					r === null && s & 4 && k0(a);
				case 26:
				case 5:
					(Rr(t, a), r === null && s & 4 && Wd(a), s & 512 && Cr(a, a.return));
					break;
				case 12:
					Rr(t, a);
					break;
				case 31:
					(Rr(t, a), s & 4 && Q0(t, a));
					break;
				case 13:
					(Rr(t, a),
						s & 4 && Y0(t, a),
						s & 64 &&
							((t = a.memoizedState),
							t !== null && ((t = t.dehydrated), t !== null && ((a = LT.bind(null, a)), yx(t, a)))));
					break;
				case 22:
					if (((s = a.memoizedState !== null || Xt), !s)) {
						var d = (r !== null && r.memoizedState !== null) || rt;
						((r = Xt),
							(c = rt),
							(Xt = s),
							(rt = d) && !c ? ((s = 2), (a.subtreeFlags & 8772) !== 0 && (s |= 1), dr(t, a, s)) : Rr(t, a),
							(Xt = r),
							(rt = c));
					}
					break;
				case 30:
					(Rr(t, a), s & 512 && Cr(a, a.return));
					break;
				case 7:
					s & 512 && Cr(a, a.return);
				default:
					Rr(t, a);
			}
		}
		function ch(t, r) {
			for (t = t.child; t !== null;) (H0(t, r), (t = t.sibling));
		}
		function H0(t, r) {
			switch (t.tag) {
				case 5:
				case 26:
					try {
						var a = t.stateNode;
						if (r) {
							var s = a.style;
							typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : (s.display = "none");
						} else {
							var c = t.stateNode,
								d = t.memoizedProps.style,
								v = d != null && d.hasOwnProperty("display") ? d.display : null;
							c.style.display = v == null || typeof v == "boolean" ? "" : ("" + v).trim();
						}
					} catch (D) {
						ot(t, t.return, D);
					}
					fh(t, r);
					break;
				case 6:
					try {
						((t.stateNode.nodeValue = r ? "" : t.memoizedProps), (Xe = !0));
					} catch (D) {
						ot(t, t.return, D);
					}
					break;
				case 18:
					try {
						var C = t.stateNode;
						r ? qp(C, !0) : qp(t.stateNode, !1);
					} catch (D) {
						ot(t, t.return, D);
					}
					break;
				case 22:
				case 23:
					t.memoizedState === null && ch(t, r);
					break;
				default:
					ch(t, r);
			}
		}
		function fh(t, r) {
			if (t.subtreeFlags & 67108864)
				for (t = t.child; t !== null;) {
					e: {
						var a = t,
							s = r;
						switch (a.tag) {
							case 4:
								H0(a, s);
								break e;
							case 22:
								a.memoizedState === null && fh(a, s);
								break e;
							default:
								fh(a, s);
						}
					}
					t = t.sibling;
				}
		}
		function Z0(t) {
			var r = t.alternate;
			(r !== null && ((t.alternate = null), Z0(r)),
				(t.child = null),
				(t.deletions = null),
				(t.sibling = null),
				t.tag === 5 && ((r = t.stateNode), r !== null && Fu(r)),
				(t.stateNode = null),
				(t.return = null),
				(t.dependencies = null),
				(t.memoizedProps = null),
				(t.memoizedState = null),
				(t.pendingProps = null),
				(t.stateNode = null),
				(t.updateQueue = null));
		}
		var St = null,
			On = !1;
		function cr(t, r, a) {
			for (a = a.child; a !== null;) (F0(t, r, a), (a = a.sibling));
		}
		function F0(t, r, a) {
			if (ze && typeof ze.onCommitFiberUnmount == "function")
				try {
					ze.onCommitFiberUnmount(Oe, a);
				} catch {}
			switch (a.tag) {
				case 26:
					(rt || sn(a, r),
						cr(t, r, a),
						a.memoizedState
							? a.memoizedState.count--
							: a.stateNode && !rt && ((a = a.stateNode), a.parentNode.removeChild(a)));
					break;
				case 27:
					(rt || sn(a, r), ks(a));
					var s = St,
						c = On;
					(Ii(a.type) && ((St = a.stateNode), (On = !1)),
						cr(t, r, a),
						Jp(a.stateNode, a.type, a.memoizedProps),
						(St = s),
						(On = c));
					break;
				case 5:
					(rt || sn(a, r), ks(a));
				case 6:
					if ((a.tag === 6 && ks(a), (s = St), (c = On), (St = null), cr(t, r, a), (St = s), (On = c), St !== null))
						if (On)
							try {
								((St.nodeType === 9 ? St.body : St.nodeName === "HTML" ? St.ownerDocument.body : St).removeChild(
									a.stateNode,
								),
									(Xe = !0));
							} catch (d) {
								ot(a, r, d);
							}
						else
							try {
								(St.removeChild(a.stateNode), (Xe = !0));
							} catch (d) {
								ot(a, r, d);
							}
					break;
				case 18:
					St !== null &&
						(On
							? ((t = St),
								jp(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.stateNode),
								ko(t))
							: jp(St, a.stateNode));
					break;
				case 4:
					((s = St), (c = On), (St = a.stateNode.containerInfo), (On = !0), cr(t, r, a), (St = s), (On = c));
					break;
				case 0:
				case 11:
				case 14:
				case 15:
					(Oi(2, a, r), rt || Oi(4, a, r), cr(t, r, a));
					break;
				case 1:
					(rt || (sn(a, r), (s = a.stateNode), typeof s.componentWillUnmount == "function" && D0(a, r, s)),
						cr(t, r, a));
					break;
				case 21:
					cr(t, r, a);
					break;
				case 22:
					((rt = (s = rt) || a.memoizedState !== null), cr(t, r, a), (rt = s));
					break;
				case 30:
					(sn(a, r), cr(t, r, a));
					break;
				case 7:
					(rt || sn(a, r), cr(t, r, a));
					break;
				default:
					cr(t, r, a);
			}
		}
		function Q0(t, r) {
			if (r.memoizedState === null && ((t = r.alternate), t !== null && ((t = t.memoizedState), t !== null))) {
				t = t.dehydrated;
				try {
					ko(t);
				} catch (a) {
					ot(r, r.return, a);
				}
			}
		}
		function Y0(t, r) {
			if (
				r.memoizedState === null &&
				((t = r.alternate), t !== null && ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
			)
				try {
					ko(t);
				} catch (a) {
					ot(r, r.return, a);
				}
		}
		function OT(t) {
			switch (t.tag) {
				case 31:
				case 13:
				case 19:
					var r = t.stateNode;
					return (r === null && (r = t.stateNode = new P0()), r);
				case 22:
					return ((t = t.stateNode), (r = t._retryCache), r === null && (r = t._retryCache = new P0()), r);
				default:
					throw Error(u(435, t.tag));
			}
		}
		function Pl(t, r) {
			var a = OT(t);
			r.forEach(function (s) {
				if (!a.has(s)) {
					a.add(s);
					var c = UT.bind(null, t, s);
					s.then(c, c);
				}
			});
		}
		function wn(t, r, a) {
			var s = r.deletions;
			if (s !== null)
				for (var c = 0; c < s.length; c++) {
					var d = s[c],
						v = t,
						C = r,
						D = C;
					e: for (; D !== null;) {
						switch (D.tag) {
							case 27:
								if (Ii(D.type)) {
									((St = D.stateNode), (On = !1));
									break e;
								}
								break;
							case 5:
								((St = D.stateNode), (On = !1));
								break e;
							case 3:
							case 4:
								((St = D.stateNode.containerInfo), (On = !0));
								break e;
						}
						D = D.return;
					}
					if (St === null) throw Error(u(160));
					(F0(v, C, d), (St = null), (On = !1), (v = d.alternate), v !== null && (v.return = null), (d.return = null));
				}
			if (r.subtreeFlags & 13886) for (r = r.child; r !== null;) (K0(r, t, a), (r = r.sibling));
		}
		var fr = null;
		function K0(t, r, a) {
			var s = t.alternate,
				c = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					if (c & 4 && ((s = t.updateQueue), (s = s !== null ? s.events : null), s !== null))
						for (var d = 0; d < s.length; d++) {
							var v = s[d];
							v.ref.impl = v.nextImpl;
						}
					(wn(r, t, a), En(t), c & 4 && (Oi(3, t, t.return), Is(3, t), Oi(5, t, t.return)));
					break;
				case 1:
					(wn(r, t, a),
						En(t),
						c & 512 && (rt || s === null || sn(s, s.return)),
						c & 64 &&
							Xt &&
							((t = t.updateQueue),
							t !== null &&
								((r = t.callbacks),
								r !== null &&
									((a = t.shared.hiddenCallbacks), (t.shared.hiddenCallbacks = a === null ? r : a.concat(r))))));
					break;
				case 26:
					if (((d = fr), wn(r, t, a), En(t), c & 512 && (rt || s === null || sn(s, s.return)), c & 4))
						if (((c = s !== null ? s.memoizedState : null), (a = t.memoizedState), s === null))
							if (a === null)
								if (t.stateNode === null)
									if (Xt) t.stateNode = zp(t.type, t.memoizedProps, r.containerInfo, t);
									else {
										e: {
											((r = t.type), (a = t.memoizedProps), (c = d.ownerDocument || d));
											t: switch (r) {
												case "title":
													((s = c.getElementsByTagName("title")[0]),
														(!s ||
															s[us] ||
															s[nn] ||
															s.namespaceURI === "http://www.w3.org/2000/svg" ||
															s.hasAttribute("itemprop")) &&
															((s = c.createElement(r)), c.head.insertBefore(s, c.querySelector("head > title"))),
														un(s, r, a),
														(s[nn] = t),
														Kt(s),
														(r = s));
													break e;
												case "link":
													if ((d = ib("link", "href", c).get(r + (a.href || "")))) {
														for (v = 0; v < d.length; v++)
															if (
																((s = d[v]),
																s.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) &&
																	s.getAttribute("rel") === (a.rel == null ? null : a.rel) &&
																	s.getAttribute("title") === (a.title == null ? null : a.title) &&
																	s.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin))
															) {
																d.splice(v, 1);
																break t;
															}
													}
													((s = c.createElement(r)), un(s, r, a), c.head.appendChild(s));
													break;
												case "meta":
													if ((d = ib("meta", "content", c).get(r + (a.content || "")))) {
														for (v = 0; v < d.length; v++)
															if (
																((s = d[v]),
																s.getAttribute("content") === (a.content == null ? null : "" + a.content) &&
																	s.getAttribute("name") === (a.name == null ? null : a.name) &&
																	s.getAttribute("property") === (a.property == null ? null : a.property) &&
																	s.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) &&
																	s.getAttribute("charset") === (a.charSet == null ? null : a.charSet))
															) {
																d.splice(v, 1);
																break t;
															}
													}
													((s = c.createElement(r)), un(s, r, a), c.head.appendChild(s));
													break;
												default:
													throw Error(u(468, r));
											}
											((s[nn] = t), Kt(s), (r = s));
										}
										t.stateNode = r;
									}
								else Xt || Yh(d, t.type, t.stateNode);
							else t.stateNode = rb(d, a, t.memoizedProps);
						else
							c !== a
								? (c === null ? ((r = s.stateNode), r === null || rt || r.parentNode.removeChild(r)) : c.count--,
									a === null ? Xt || Yh(d, t.type, t.stateNode) : rb(d, a, t.memoizedProps))
								: a === null && t.stateNode !== null && eh(t, t.memoizedProps, s.memoizedProps);
					break;
				case 27:
					(wn(r, t, a),
						En(t),
						c & 512 && (rt || s === null || sn(s, s.return)),
						s !== null && c & 4 && eh(t, t.memoizedProps, s.memoizedProps));
					break;
				case 5:
					if (
						((d = Or),
						(Or = !1),
						wn(r, t, a),
						(Or = d),
						En(t),
						c & 512 && (rt || s === null || sn(s, s.return)),
						t.flags & 32)
					) {
						r = t.stateNode;
						try {
							(Xa(r, ""), (Xe = !0));
						} catch (J) {
							ot(t, t.return, J);
						}
					}
					(c & 4 && t.stateNode != null && ((r = t.memoizedProps), eh(t, r, s !== null ? s.memoizedProps : r)),
						c & 1024 && (uh = !0));
					break;
				case 6:
					if ((wn(r, t, a), En(t), c & 4)) {
						if (t.stateNode === null) throw Error(u(162));
						((r = t.memoizedProps), (a = t.stateNode));
						try {
							((a.nodeValue = r), (Xe = !0));
						} catch (J) {
							ot(t, t.return, J);
						}
					}
					break;
				case 3:
					if (
						((Xe = !1),
						(rc = null),
						(d = fr),
						(fr = Zs(r.containerInfo)),
						wn(r, t, a),
						(fr = d),
						En(t),
						c & 4 && s !== null && s.memoizedState.isDehydrated)
					)
						try {
							ko(r.containerInfo);
						} catch (J) {
							ot(t, t.return, J);
						}
					(uh && ((uh = !1), G0(t)), (Xe = !1));
					break;
				case 4:
					((c = Or),
						(Or = Xt),
						(s = bv()),
						(d = fr),
						(fr = Zs(t.stateNode.containerInfo)),
						wn(r, t, a),
						En(t),
						(fr = d),
						Xe && js && (Vl = !0),
						(Xe = s),
						(Or = c));
					break;
				case 12:
					(wn(r, t, a), En(t));
					break;
				case 31:
					(wn(r, t, a), En(t), c & 4 && ((r = t.updateQueue), r !== null && ((t.updateQueue = null), Pl(t, r))));
					break;
				case 13:
					(wn(r, t, a),
						En(t),
						t.child.flags & 8192 &&
							(t.memoizedState !== null) != (s !== null && s.memoizedState !== null) &&
							(Zl = tn()),
						c & 4 && ((r = t.updateQueue), r !== null && ((t.updateQueue = null), Pl(t, r))));
					break;
				case 22:
					((d = t.memoizedState !== null), (v = s !== null && s.memoizedState !== null));
					var C = Xt,
						D = rt,
						Q = Or;
					((Xt = C || d),
						(Or = Q || d),
						(rt = D || v),
						wn(r, t, a),
						(rt = D),
						(Or = Q),
						(Xt = C),
						En(t),
						c & 8192 &&
							((r = t.stateNode),
							(r._visibility = d ? r._visibility & -2 : r._visibility | 1),
							!d ||
								s === null ||
								v ||
								Xt ||
								rt ||
								((r = v || rt), (a = Xt), (s = rt), (Xt = d || Xt), (rt = r), Ai(t, 2), (Xt = a), (rt = s)),
							(!d && Or) || ch(t, d)),
						c & 4 &&
							((r = t.updateQueue),
							r !== null && ((a = r.retryQueue), a !== null && ((r.retryQueue = null), Pl(t, a)))));
					break;
				case 19:
					(wn(r, t, a), En(t), c & 4 && ((r = t.updateQueue), r !== null && ((t.updateQueue = null), Pl(t, r))));
					break;
				case 30:
					(c & 512 && (rt || s === null || sn(s, s.return)),
						(c = bv()),
						(d = js),
						(v = (a & 335544064) === a),
						(C = t.memoizedProps),
						(js = v && Hr(C.default, C.update) !== "none"),
						wn(r, t, a),
						En(t),
						v && s !== null && Xe && (t.flags |= 4),
						(js = d),
						(Xe = c));
					break;
				case 21:
					break;
				case 7:
					(c & 512 && (rt || s === null || sn(s, s.return)),
						s && s.stateNode !== null && (s.stateNode._fragmentFiber = t));
				default:
					(wn(r, t, a), En(t));
			}
		}
		function En(t) {
			var r = t.flags;
			if (r & 2) {
				try {
					for (var a, s = t.return; s !== null;) {
						if (I0(s)) {
							a = s;
							break;
						}
						s = s.return;
					}
					s = null;
					for (var c = t.return; c !== null;) {
						if (Jd(c)) {
							var d = c.stateNode;
							s === null ? (s = [d]) : s.push(d);
						}
						if (Xd(c)) break;
						c = c.return;
					}
					var v = s;
					if (a == null) throw Error(u(160));
					switch (a.tag) {
						case 27:
							var C = a.stateNode;
							jl(t, th(t), C, v);
							break;
						case 5:
							var D = a.stateNode;
							(a.flags & 32 && (Xa(D, ""), (a.flags &= -33)), jl(t, th(t), D, v));
							break;
						case 3:
						case 4:
							var Q = a.stateNode.containerInfo;
							nh(t, th(t), Q, v);
							break;
						default:
							throw Error(u(161));
					}
				} catch (J) {
					ot(t, t.return, J);
				}
				t.flags &= -3;
			}
			r & 4096 && (t.flags &= -4097);
		}
		function G0(t) {
			if (t.subtreeFlags & 1024)
				for (t = t.child; t !== null;) {
					var r = t;
					(G0(r),
						r.tag === 5 && r.flags & 1024 && ((r = r.stateNode), (Io = !0), r.reset(), (Io = !1)),
						(t = t.sibling));
				}
		}
		function yo(t, r) {
			if (r.subtreeFlags & 9270) for (r = r.child; r !== null;) (X0(r, t), (r = r.sibling));
			else B0(r, !1);
		}
		function X0(t, r) {
			var a = t.alternate;
			if (a === null) rh(t, !1);
			else
				switch (t.tag) {
					case 3:
						if (((lh = Ar = !1), q0(), yo(r, t), !Ar && !Vl)) {
							if (((t = Tr), t !== null))
								for (var s = 0; s < t.length; s += 3) {
									a = t[s];
									var c = t[s + 1];
									(Up(a, t[s + 2]),
										(a = a.ownerDocument.documentElement),
										a !== null &&
											a.animate(
												{ opacity: [0, 0], pointerEvents: ["none", "none"] },
												{ duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(" + c + ")" },
											));
								}
							((t = r.containerInfo),
								(t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement),
								t !== null &&
									t.style.viewTransitionName === "" &&
									((t.style.viewTransitionName = "none"),
									t.animate(
										{ opacity: [0, 0], pointerEvents: ["none", "none"] },
										{ duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(root)" },
									),
									t.animate(
										{ width: [0, 0], height: [0, 0] },
										{ duration: 0, fill: "forwards", pseudoElement: "::view-transition" },
									)),
								(lh = !0));
						}
						Tr = null;
						break;
					case 5:
						yo(r, t);
						break;
					case 4:
						((s = Ar), (Ar = !1), yo(r, t), Ar && (Vl = !0), (Ar = s));
						break;
					case 22:
						t.memoizedState === null && (a.memoizedState !== null ? rh(t, !1) : yo(r, t));
						break;
					case 30:
						((s = Ar), (c = q0()), (Ar = !1), yo(r, t), Ar && (t.flags |= 4));
						var d = t.memoizedProps,
							v = t.stateNode;
						((r = $r(d, v)), (v = $r(a.memoizedProps, v)));
						var C = Hr(d.default, d.update);
						(C === "none"
							? (r = !1)
							: ((d = a.memoizedState),
								(a.memoizedState = null),
								(a = t.child),
								(xn = 0),
								(r = sh(t, a, r, v, C, d, !0)),
								xn !== (d === null ? 0 : d.length) && (t.flags |= 32)),
							(t.flags & 4) !== 0 && r
								? (Co(t, t.memoizedProps.onUpdate), (Tr = c))
								: c !== null && (c.push.apply(c, Tr), (Tr = c)),
							(Ar = (t.flags & 32) !== 0 ? !0 : s));
						break;
					default:
						yo(r, t);
				}
		}
		function Rr(t, r) {
			if (r.subtreeFlags & 8772) for (r = r.child; r !== null;) ($0(t, r.alternate, r), (r = r.sibling));
		}
		function Ai(t, r) {
			for (t = t.child; t !== null;) {
				var a = t,
					s = r;
				switch (a.tag) {
					case 0:
					case 11:
					case 14:
					case 15:
						(Oi(4, a, a.return), Ai(a, s));
						break;
					case 1:
						sn(a, a.return);
						var c = a.stateNode;
						(typeof c.componentWillUnmount == "function" && D0(a, a.return, c), Ai(a, s));
						break;
					case 27:
						(s & 2) !== 0 && Jp(a.stateNode, a.type, a.memoizedProps);
					case 5:
						(sn(a, a.return), (a.tag !== 5 && a.tag !== 27) || ks(a), Ai(a, s));
						break;
					case 6:
						ks(a);
						break;
					case 26:
						(sn(a, a.return),
							(c = a.stateNode),
							a.memoizedState !== null || c === null || rt || c.parentNode.removeChild(c),
							Ai(a, s));
						break;
					case 22:
						a.memoizedState === null && Ai(a, s);
						break;
					case 30:
						(sn(a, a.return), Ai(a, s));
						break;
					case 7:
						sn(a, a.return);
					default:
						Ai(a, s);
				}
				t = t.sibling;
			}
		}
		function dr(t, r, a) {
			for (a = (r.subtreeFlags & 8772) !== 0 ? a : a & -2, r = r.child; r !== null;) {
				var s = r.alternate,
					c = t,
					d = r,
					v = d.flags,
					C = (a & 1) !== 0;
				switch (d.tag) {
					case 0:
					case 11:
					case 15:
						(dr(c, d, a), Is(4, d));
						break;
					case 1:
						if ((dr(c, d, a), (s = d), (c = s.stateNode), typeof c.componentDidMount == "function"))
							try {
								c.componentDidMount();
							} catch (J) {
								ot(s, s.return, J);
							}
						if (((s = d), (c = s.updateQueue), c !== null)) {
							var D = s.stateNode;
							try {
								var Q = c.shared.hiddenCallbacks;
								if (Q !== null) for (c.shared.hiddenCallbacks = null, c = 0; c < Q.length; c++) Ey(Q[c], D);
							} catch (J) {
								ot(s, s.return, J);
							}
						}
						(C && v & 64 && M0(d), Cr(d, d.return));
						break;
					case 27:
						(a & 2) !== 0 && k0(d);
					case 5:
						((d.tag !== 5 && d.tag !== 27) || z0(d), dr(c, d, a), C && s === null && v & 4 && Wd(d), Cr(d, d.return));
						break;
					case 6:
						z0(d);
						break;
					case 26:
						((D = d.stateNode),
							d.memoizedState !== null || D === null || Xt || Yh(Zs(D.ownerDocument), d.type, D),
							dr(c, d, a),
							C && s === null && v & 4 && Wd(d),
							Cr(d, d.return));
						break;
					case 12:
						dr(c, d, a);
						break;
					case 31:
						(dr(c, d, a), C && v & 4 && Q0(c, d));
						break;
					case 13:
						(dr(c, d, a), C && v & 4 && Y0(c, d));
						break;
					case 22:
						(d.memoizedState === null && dr(c, d, a), Cr(d, d.return));
						break;
					case 30:
						(dr(c, d, a), Cr(d, d.return));
						break;
					case 7:
						Cr(d, d.return);
					default:
						dr(c, d, a);
				}
				r = r.sibling;
			}
		}
		function dh(t, r) {
			var a = null;
			(t !== null &&
				t.memoizedState !== null &&
				t.memoizedState.cachePool !== null &&
				(a = t.memoizedState.cachePool.pool),
				(t = null),
				r.memoizedState !== null && r.memoizedState.cachePool !== null && (t = r.memoizedState.cachePool.pool),
				t !== a && (t != null && t.refCount++, a != null && ws(a)));
		}
		function hh(t, r) {
			((t = null),
				r.alternate !== null && (t = r.alternate.memoizedState.cache),
				(r = r.memoizedState.cache),
				r !== t && (r.refCount++, t != null && ws(t)));
		}
		function er(t, r, a, s) {
			var c = (a & 335544064) === a;
			if (r.subtreeFlags & (c ? 10262 : 10256)) for (r = r.child; r !== null;) (J0(t, r, a, s), (r = r.sibling));
			else c && V0(r);
		}
		function J0(t, r, a, s) {
			var c = (a & 335544064) === a;
			c && r.alternate === null && r.return !== null && r.return.alternate !== null && Ul(r);
			var d = r.flags;
			switch (r.tag) {
				case 0:
				case 11:
				case 15:
					(er(t, r, a, s), d & 2048 && Is(9, r));
					break;
				case 1:
					er(t, r, a, s);
					break;
				case 3:
					(er(t, r, a, s),
						c &&
							lh &&
							((t = t.containerInfo),
							(t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t),
							t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""),
							(t = t.ownerDocument.documentElement),
							t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")),
						d & 2048 &&
							((d = null),
							r.alternate !== null && (d = r.alternate.memoizedState.cache),
							(r = r.memoizedState.cache),
							r !== d && (r.refCount++, d != null && ws(d))));
					break;
				case 12:
					if (d & 2048) {
						(er(t, r, a, s), (d = r.stateNode));
						try {
							var v = r.memoizedProps,
								C = v.id,
								D = v.onPostCommit;
							typeof D == "function" && D(C, r.alternate === null ? "mount" : "update", d.passiveEffectDuration, -0);
						} catch (Q) {
							ot(r, r.return, Q);
						}
					} else er(t, r, a, s);
					break;
				case 31:
					er(t, r, a, s);
					break;
				case 13:
					er(t, r, a, s);
					break;
				case 23:
					break;
				case 22:
					((v = r.stateNode),
						(C = r.alternate),
						r.memoizedState !== null
							? (c && C !== null && C.memoizedState === null && Ul(C), v._visibility & 2 ? er(t, r, a, s) : qs(t, r))
							: (c && C !== null && C.memoizedState !== null && Ul(r),
								v._visibility & 2
									? er(t, r, a, s)
									: ((v._visibility |= 2), po(t, r, a, s, (r.subtreeFlags & 10256) !== 0 || !1))),
						d & 2048 && dh(C, r));
					break;
				case 24:
					(er(t, r, a, s), d & 2048 && hh(r.alternate, r));
					break;
				case 30:
					(c && ((d = r.alternate), d !== null && (xr(d.child, !0), xr(r.child, !0))), er(t, r, a, s));
					break;
				default:
					er(t, r, a, s);
			}
		}
		function po(t, r, a, s, c) {
			for (c = c && ((r.subtreeFlags & 10256) !== 0 || !1), r = r.child; r !== null;) {
				var d = t,
					v = r,
					C = a,
					D = s,
					Q = v.flags;
				switch (v.tag) {
					case 0:
					case 11:
					case 15:
						(po(d, v, C, D, c), Is(8, v));
						break;
					case 23:
						break;
					case 22:
						var J = v.stateNode;
						(v.memoizedState !== null
							? J._visibility & 2
								? po(d, v, C, D, c)
								: qs(d, v)
							: ((J._visibility |= 2), po(d, v, C, D, c)),
							c && Q & 2048 && dh(v.alternate, v));
						break;
					case 24:
						(po(d, v, C, D, c), c && Q & 2048 && hh(v.alternate, v));
						break;
					default:
						po(d, v, C, D, c);
				}
				r = r.sibling;
			}
		}
		function qs(t, r) {
			if (r.subtreeFlags & 10256)
				for (r = r.child; r !== null;) {
					var a = t,
						s = r,
						c = s.flags;
					switch (s.tag) {
						case 22:
							(qs(a, s), c & 2048 && dh(s.alternate, s));
							break;
						case 24:
							(qs(a, s), c & 2048 && hh(s.alternate, s));
							break;
						default:
							qs(a, s);
					}
					r = r.sibling;
				}
		}
		var Ea = 8192;
		function _a(t, r, a) {
			if (t.subtreeFlags & Ea) for (t = t.child; t !== null;) (W0(t, r, a), (t = t.sibling));
		}
		function W0(t, r, a) {
			switch (t.tag) {
				case 26:
					(_a(t, r, a),
						t.flags & Ea &&
							(t.memoizedState !== null
								? Mx(a, fr, t.memoizedState, t.memoizedProps)
								: ((t = t.stateNode), (r & 335544128) === r && ub(a, t))));
					break;
				case 5:
					(_a(t, r, a), t.flags & Ea && ((t = t.stateNode), (r & 335544128) === r && ub(a, t)));
					break;
				case 3:
				case 4:
					var s = fr;
					((fr = Zs(t.stateNode.containerInfo)), _a(t, r, a), (fr = s));
					break;
				case 22:
					t.memoizedState === null &&
						((s = t.alternate),
						s !== null && s.memoizedState !== null ? ((s = Ea), (Ea = 16777216), _a(t, r, a), (Ea = s)) : _a(t, r, a));
					break;
				case 30:
					if ((t.flags & Ea) !== 0 && ((s = t.memoizedProps.name), s != null && s !== "auto")) {
						var c = t.stateNode;
						((c.paired = null), Vn === null && (Vn = new Map()), Vn.set(s, c));
					}
					_a(t, r, a);
					break;
				default:
					_a(t, r, a);
			}
		}
		function ep(t) {
			var r = t.alternate;
			if (r !== null && ((t = r.child), t !== null)) {
				r.child = null;
				do ((r = t.sibling), (t.sibling = null), (t = r));
				while (t !== null);
			}
		}
		function Ls(t) {
			var r = t.deletions;
			if ((t.flags & 16) !== 0) {
				if (r !== null)
					for (var a = 0; a < r.length; a++) {
						var s = r[a];
						((Jt = s), np(s, t));
					}
				ep(t);
			}
			if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) (tp(t), (t = t.sibling));
		}
		function tp(t) {
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					(Ls(t), t.flags & 2048 && Oi(9, t, t.return));
					break;
				case 3:
					Ls(t);
					break;
				case 12:
					Ls(t);
					break;
				case 22:
					var r = t.stateNode;
					t.memoizedState !== null && r._visibility & 2 && (t.return === null || t.return.tag !== 13)
						? ((r._visibility &= -3), $l(t))
						: Ls(t);
					break;
				default:
					Ls(t);
			}
		}
		function $l(t) {
			var r = t.deletions;
			if ((t.flags & 16) !== 0) {
				if (r !== null)
					for (var a = 0; a < r.length; a++) {
						var s = r[a];
						((Jt = s), np(s, t));
					}
				ep(t);
			}
			for (t = t.child; t !== null;) {
				switch (((r = t), r.tag)) {
					case 0:
					case 11:
					case 15:
						(Oi(8, r, r.return), $l(r));
						break;
					case 22:
						((a = r.stateNode), a._visibility & 2 && ((a._visibility &= -3), $l(r)));
						break;
					default:
						$l(r);
				}
				t = t.sibling;
			}
		}
		function np(t, r) {
			for (; Jt !== null;) {
				var a = Jt;
				switch (a.tag) {
					case 0:
					case 11:
					case 15:
						Oi(8, a, r);
						break;
					case 23:
					case 22:
						if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
							var s = a.memoizedState.cachePool.pool;
							s != null && s.refCount++;
						}
						break;
					case 24:
						ws(a.memoizedState.cache);
				}
				if (((s = a.child), s !== null)) ((s.return = a), (Jt = s));
				else
					e: for (a = t; Jt !== null;) {
						s = Jt;
						var c = s.sibling,
							d = s.return;
						if ((Z0(s), s === a)) {
							Jt = null;
							break e;
						}
						if (c !== null) {
							((c.return = d), (Jt = c));
							break e;
						}
						Jt = d;
					}
			}
		}
		var AT = {
				getCacheForType: function (t) {
					var r = rn(Lt),
						a = r.data.get(t);
					return (a === void 0 && ((a = t()), r.data.set(t, a)), a);
				},
				cacheSignal: function () {
					return rn(Lt).controller.signal;
				},
			},
			RT = typeof WeakMap == "function" ? WeakMap : Map,
			tt = 0,
			dt = null,
			Pe = null,
			He = 0,
			at = 0,
			Bn = null,
			Ri = !1,
			bo = !1,
			mh = !1,
			Wr = 0,
			Mt = 0,
			Ni = 0,
			Ca = 0,
			Hl = 0,
			Pn = 0,
			So = 0,
			Us = null,
			An = null,
			gh = !1,
			Zl = 0,
			rp = 0,
			Fl = 1 / 0,
			Ql = null,
			Mi = null,
			Tt = 0,
			hr = null,
			Ta = null,
			Nr = 0,
			vh = 0,
			yh = null,
			ip = null,
			wo = null,
			Eo = null,
			_o = null,
			Vs = 0,
			Yl = null;
		function tr() {
			return (tt & 2) !== 0 && He !== 0 ? He & -He : ce.T !== null ? Oh() : cv();
		}
		function ap() {
			if (Pn === 0)
				if ((He & 536870912) === 0 || Ve) {
					var t = Bu;
					((Bu <<= 1), (Bu & 3932160) === 0 && (Bu = 262144), (Pn = t));
				} else Pn = 536870912;
			return ((t = an.current), t !== null && (t.flags |= 32), Pn);
		}
		function Co(t, r) {
			if (r != null) {
				var a = t.stateNode,
					s = a.ref;
				(s === null && (s = a.ref = Bp($r(t.memoizedProps, a))), Eo === null && (Eo = []), Eo.push(r.bind(null, s)));
			}
		}
		function Rn(t, r, a) {
			(((t === dt && (at === 2 || at === 9)) || t.cancelPendingCommit !== null) && (To(t, 0), Di(t, He, Pn, !1)),
				Hu(t, a),
				((tt & 2) === 0 || t !== dt) &&
					(t === dt && ((tt & 2) === 0 && (Ca |= a), Mt === 4 && Di(t, He, Pn, !1)), ei(t)));
		}
		function op(t, r, a) {
			if ((tt & 6) !== 0) throw Error(u(327));
			var s = (!a && (r & 127) === 0 && (r & t.expiredLanes) === 0) || os(t, r),
				c = s ? DT(t, r) : bh(t, r, !0),
				d = s;
			do {
				if (c === 0) {
					bo && !s && Di(t, r, 0, !1);
					break;
				} else {
					if (((a = t.current.alternate), d && !NT(a))) {
						((c = bh(t, r, !1)), (d = !1));
						continue;
					}
					if (c === 2) {
						if (((d = r), t.errorRecoveryDisabledLanes & d)) var v = 0;
						else ((v = t.pendingLanes & -536870913), (v = v !== 0 ? v : v & 536870912 ? 536870912 : 0));
						if (v !== 0) {
							r = v;
							e: {
								var C = t;
								c = Us;
								var D = C.current.memoizedState.isDehydrated;
								if ((D && (To(C, v).flags |= 256), (v = bh(C, v, !1)), v !== 2 && v !== 6)) {
									if (mh && !D) {
										((C.errorRecoveryDisabledLanes |= d), (Ca |= d), (c = 4));
										break e;
									}
									((d = An), (An = c), d !== null && (An === null ? (An = d) : An.push.apply(An, d)));
								}
								c = v;
							}
							if (((d = !1), c !== 2)) continue;
						}
					}
					if (c === 1) {
						(To(t, 0), Di(t, r, 0, !0));
						break;
					}
					e: {
						switch (((s = t), (d = c), d)) {
							case 0:
							case 1:
								throw Error(u(345));
							case 4:
								if ((r & 4194048) !== r && (r & 62914560) !== r) break;
							case 6:
								Di(s, r, Pn, !Ri);
								break e;
							case 2:
								An = null;
								break;
							case 3:
							case 5:
								break;
							default:
								throw Error(u(329));
						}
						if ((r & 62914560) === r && ((c = Zl + 300 - tn()), 10 < c)) {
							if ((Di(s, r, Pn, !Ri), $u(s, 0, !0) !== 0)) break e;
							((Nr = r),
								(s.timeoutHandle = qh(sp.bind(null, s, a, An, Ql, gh, r, Pn, Ca, So, Ri, d, "Throttled", -0, 0), c)));
							break e;
						}
						sp(s, a, An, Ql, gh, r, Pn, Ca, So, Ri, d, null, -0, 0);
					}
				}
				break;
			} while (!0);
			ei(t);
		}
		function sp(t, r, a, s, c, d, v, C, D, Q, J, oe, H, X) {
			t.timeoutHandle = -1;
			var he = r.subtreeFlags,
				we = (d & 335544064) === d;
			if (
				((oe = null),
				(we || he & 8192 || (he & 16785408) === 16785408) &&
					((oe = {
						stylesheets: null,
						count: 0,
						imgCount: 0,
						imgBytes: 0,
						suspenseyImages: [],
						waitingForImages: !0,
						waitingForViewTransition: !1,
						unsuspend: wr,
					}),
					(Vn = null),
					W0(r, d, oe),
					we &&
						((he = oe),
						(we = t.containerInfo),
						(we = (we.nodeType === 9 ? we : we.ownerDocument).__reactViewTransition),
						we != null &&
							(he.count++, (he.waitingForViewTransition = !0), (he = Ys.bind(he)), we.finished.then(he, he))),
					(he = (d & 62914560) === d ? Zl - tn() : (d & 4194048) === d ? rp - tn() : 0),
					(he = Dx(oe, he)),
					he !== null))
			) {
				((Nr = d),
					(t.cancelPendingCommit = he(gp.bind(null, t, r, d, a, s, c, v, C, D, Q, J, oe, null, H, X))),
					Di(t, d, v, !Q));
				return;
			}
			gp(t, r, d, a, s, c, v, C, D, Q, J, oe);
		}
		function NT(t) {
			for (var r = t; ;) {
				var a = r.tag;
				if (
					(a === 0 || a === 11 || a === 15) &&
					r.flags & 16384 &&
					((a = r.updateQueue), a !== null && ((a = a.stores), a !== null))
				)
					for (var s = 0; s < a.length; s++) {
						var c = a[s],
							d = c.getSnapshot;
						c = c.value;
						try {
							if (!Ln(d(), c)) return !1;
						} catch {
							return !1;
						}
					}
				if (((a = r.child), r.subtreeFlags & 16384 && a !== null)) ((a.return = r), (r = a));
				else {
					if (r === t) break;
					for (; r.sibling === null;) {
						if (r.return === null || r.return === t) return !0;
						r = r.return;
					}
					((r.sibling.return = r.return), (r = r.sibling));
				}
			}
			return !0;
		}
		function Di(t, r, a, s) {
			((r = iv(t, r)),
				(r &= ~Hl),
				(r &= ~Ca),
				(t.suspendedLanes |= r),
				(t.pingedLanes &= ~r),
				s && (t.warmLanes |= r),
				(s = t.expirationTimes));
			for (var c = r; 0 < c;) {
				var d = 31 - Me(c),
					v = 1 << d;
				((s[d] = -1), (c &= ~v));
			}
			a !== 0 && ov(t, a, r);
		}
		function Kl() {
			return (tt & 6) === 0 ? (Bs(0, !1), !1) : !0;
		}
		function ph() {
			if (Pe !== null) {
				if (at === 0) var t = Pe.return;
				else ((t = Pe), (Qr = ca = null), xd(t), (co = null), (Cs = 0), (t = Pe));
				for (; t !== null;) (N0(t.alternate, t), (t = t.return));
				Pe = null;
			}
		}
		function To(t, r) {
			var a = t.timeoutHandle;
			return (
				a !== -1 && ((t.timeoutHandle = -1), JT(a)),
				(a = t.cancelPendingCommit),
				a !== null && ((t.cancelPendingCommit = null), a()),
				(Nr = 0),
				ph(),
				(dt = t),
				(Pe = a = Zr(t.current, null)),
				(He = r),
				(at = 0),
				(Bn = null),
				(Ri = !1),
				(bo = os(t, r)),
				(mh = !1),
				(So = Pn = Hl = Ca = Ni = Mt = 0),
				(An = Us = null),
				(gh = !1),
				(Wr = iv(t, r)),
				rl(),
				a
			);
		}
		function up(t, r) {
			((qe = null),
				(ce.H = Al),
				r === lo || r === ml
					? ((r = py()), (at = 3))
					: r === hd
						? ((r = py()), (at = 4))
						: (at = r === Bd ? 8 : r !== null && typeof r == "object" && typeof r.then == "function" ? 6 : 1),
				(Bn = r),
				Pe === null && ((Mt = 1), Rl(t, Gn(r, t.current))));
		}
		function lp() {
			var t = an.current;
			return t === null
				? !0
				: (He & 4194048) === He
					? vn === null
					: (He & 62914560) === He || (He & 536870912) !== 0
						? t === vn
						: !1;
		}
		function cp() {
			var t = ce.H;
			return ((ce.H = Al), t === null ? Al : t);
		}
		function fp() {
			var t = ce.A;
			return ((ce.A = AT), t);
		}
		function Gl() {
			((Mt = 4),
				Ri || ((He & 4194048) !== He && an.current !== null) || (bo = !0),
				((Ni & 134217727) === 0 && (Ca & 134217727) === 0) || dt === null || Di(dt, He, Pn, !1));
		}
		function bh(t, r, a) {
			var s = tt;
			tt |= 2;
			var c = cp(),
				d = fp();
			((dt !== t || He !== r) && ((Ql = null), To(t, r)), (r = !1));
			var v = Mt;
			e: do
				try {
					if (at !== 0 && Pe !== null) {
						var C = Pe,
							D = Bn;
						switch (at) {
							case 8:
								(ph(), (v = 6));
								break e;
							case 3:
							case 2:
							case 9:
							case 6:
								an.current === null && (r = !0);
								var Q = at;
								if (((at = 0), (Bn = null), xo(t, C, D, Q), a && bo)) {
									v = 0;
									break e;
								}
								break;
							default:
								((Q = at), (at = 0), (Bn = null), xo(t, C, D, Q));
						}
					}
					(MT(), (v = Mt));
					break;
				} catch (J) {
					up(t, J);
				}
			while (!0);
			return (
				r && t.shellSuspendCounter++,
				(Qr = ca = null),
				(tt = s),
				(ce.H = c),
				(ce.A = d),
				Pe === null && ((dt = null), (He = 0), rl()),
				v
			);
		}
		function MT() {
			for (; Pe !== null;) dp(Pe);
		}
		function DT(t, r) {
			var a = tt;
			tt |= 2;
			var s = cp(),
				c = fp();
			dt !== t || He !== r ? ((Ql = null), (Fl = tn() + 500), To(t, r)) : (bo = os(t, r));
			e: do
				try {
					if (at !== 0 && Pe !== null) {
						r = Pe;
						var d = Bn;
						t: switch (at) {
							case 1:
								((at = 0), (Bn = null), xo(t, r, d, 1));
								break;
							case 2:
							case 9:
								if (vy(d)) {
									((at = 0), (Bn = null), hp(r));
									break;
								}
								((r = function () {
									((at !== 2 && at !== 9) || dt !== t || (at = 7), ei(t));
								}),
									d.then(r, r));
								break e;
							case 3:
								at = 7;
								break e;
							case 4:
								at = 5;
								break e;
							case 7:
								vy(d) ? ((at = 0), (Bn = null), hp(r)) : ((at = 0), (Bn = null), xo(t, r, d, 7));
								break;
							case 5:
								var v = null;
								switch (Pe.tag) {
									case 26:
										v = Pe.memoizedState;
									case 5:
									case 27:
										var C = Pe;
										if (v ? ob(v) : C.stateNode.complete) {
											((at = 0), (Bn = null));
											var D = C.sibling;
											if (D !== null) Pe = D;
											else {
												var Q = C.return;
												Q !== null ? ((Pe = Q), Xl(Q)) : (Pe = null);
											}
											break t;
										}
								}
								((at = 0), (Bn = null), xo(t, r, d, 5));
								break;
							case 6:
								((at = 0), (Bn = null), xo(t, r, d, 6));
								break;
							case 8:
								(ph(), (Mt = 6));
								break e;
							default:
								throw Error(u(462));
						}
					}
					zT();
					break;
				} catch (J) {
					up(t, J);
				}
			while (!0);
			return ((Qr = ca = null), (ce.H = s), (ce.A = c), (tt = a), Pe !== null ? 0 : ((dt = null), (He = 0), rl(), Mt));
		}
		function zT() {
			for (; Pe !== null && !mi();) dp(Pe);
		}
		function dp(t) {
			var r = A0(t.alternate, t, Wr);
			((t.memoizedProps = t.pendingProps), r === null ? Xl(t) : (Pe = r));
		}
		function hp(t) {
			var r = t,
				a = r.alternate;
			switch (r.tag) {
				case 15:
				case 0:
					r = w0(a, r, r.pendingProps, r.type, void 0, He);
					break;
				case 11:
					r = w0(a, r, r.pendingProps, r.type.render, r.ref, He);
					break;
				case 5:
					xd(r);
					var s = r;
					s === Gt && (Ve ? (ll(s), s.tag === 5 && s.stateNode != null && (gt = s.stateNode)) : (ll(s), (Ve = !0)));
				default:
					(N0(a, r), (r = Pe = ay(r, Wr)), (r = A0(a, r, Wr)));
			}
			((t.memoizedProps = t.pendingProps), r === null ? Xl(t) : (Pe = r));
		}
		function xo(t, r, a, s) {
			((Qr = ca = null), xd(r), (co = null), (Cs = 0));
			var c = r.return;
			try {
				if (ST(t, c, r, a, He)) {
					((Mt = 1), Rl(t, Gn(a, t.current)), (Pe = null));
					return;
				}
			} catch (d) {
				if (c !== null) throw ((Pe = c), d);
				((Mt = 1), Rl(t, Gn(a, t.current)), (Pe = null));
				return;
			}
			r.flags & 32768
				? (Ve || s === 1
						? (t = !0)
						: bo || (He & 536870912) !== 0
							? (t = !1)
							: ((Ri = t = !0),
								(s === 2 || s === 9 || s === 3 || s === 6) &&
									((s = an.current), s !== null && s.tag === 13 && (s.flags |= 16384))),
					mp(r, t))
				: Xl(r);
		}
		function Xl(t) {
			var r = t;
			do {
				if ((r.flags & 32768) !== 0) {
					mp(r, Ri);
					return;
				}
				t = r.return;
				var a = CT(r.alternate, r, Wr);
				if (a !== null) {
					Pe = a;
					return;
				}
				if (((r = r.sibling), r !== null)) {
					Pe = r;
					return;
				}
				Pe = r = t;
			} while (r !== null);
			Mt === 0 && (Mt = 5);
		}
		function mp(t, r) {
			do {
				var a = TT(t.alternate, t);
				if (a !== null) {
					((a.flags &= 32767), (Pe = a));
					return;
				}
				if (
					((a = t.return),
					a !== null && ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
					!r && ((t = t.sibling), t !== null))
				) {
					Pe = t;
					return;
				}
				Pe = t = a;
			} while (t !== null);
			((Mt = 6), (Pe = null));
		}
		function gp(t, r, a, s, c, d, v, C, D, Q, J, oe) {
			t.cancelPendingCommit = null;
			do Jl();
			while (Tt !== 0);
			if ((tt & 6) !== 0) throw Error(u(327));
			if (r !== null) {
				if (r === t.current) throw Error(u(177));
				(t === dt && ((Pe = dt = null), (He = 0)),
					(Ta = r),
					(hr = t),
					(Nr = a),
					(yh = c),
					(ip = s),
					IT(t, r, a, v, C, D, oe));
			}
		}
		function IT(t, r, a, s, c, d, v) {
			var C = r.lanes | r.childLanes;
			if (
				((vh = C),
				(C |= ed),
				gC(t, a, C, s, c, d),
				(Eo = null),
				(a & 335544064) === a ? ((_o = aT(t)), (s = 10262)) : ((_o = null), (s = 10256)),
				(r.subtreeFlags & s) !== 0 || (r.flags & s) !== 0
					? ((t.callbackNode = null),
						(t.callbackPriority = 0),
						VT(ft, function () {
							return (_h(), null);
						}))
					: ((t.callbackNode = null), (t.callbackPriority = 0)),
				(ql = !1),
				(s = (r.flags & 13878) !== 0),
				(r.subtreeFlags & 13878) !== 0 || s)
			) {
				((s = ce.T), (ce.T = null), (c = ve.p), (ve.p = 2), (d = tt), (tt |= 4));
				try {
					xT(t, r, a);
				} finally {
					((tt = d), (ve.p = c), (ce.T = s));
				}
			}
			((Tt = 1), ql ? (wo = ix(v, t.containerInfo, _o, Sh, wh, jT, Eh, _h, kT, null, null)) : (Sh(), wh(), Eh()));
		}
		function kT(t) {
			if (Tt !== 0) {
				var r = hr.onRecoverableError;
				r(t, { componentStack: null });
			}
		}
		function jT() {
			Tt === 3 && ((Tt = 0), X0(Ta, hr), (Tt = 4));
		}
		function Sh() {
			if (Tt === 1) {
				Tt = 0;
				var t = hr,
					r = Ta,
					a = Nr,
					s = (r.flags & 13878) !== 0;
				if ((r.subtreeFlags & 13878) !== 0 || s) {
					((s = ce.T), (ce.T = null));
					var c = ve.p;
					ve.p = 2;
					var d = tt;
					tt |= 4;
					try {
						((js = Vl = !1), K0(r, t, a), (a = Ih));
						var v = Kv(t.containerInfo),
							C = a.focusedElem,
							D = a.selectionRange;
						if (v !== C && C && C.ownerDocument && Yv(C.ownerDocument.documentElement, C)) {
							if (D !== null && Kf(C)) {
								var Q = D.start,
									J = D.end;
								if ((J === void 0 && (J = Q), "selectionStart" in C))
									((C.selectionStart = Q), (C.selectionEnd = Math.min(J, C.value.length)));
								else {
									var oe = C.ownerDocument || document,
										H = (oe && oe.defaultView) || window;
									if (H.getSelection) {
										var X = H.getSelection(),
											he = C.textContent.length,
											we = Math.min(D.start, he),
											Le = D.end === void 0 ? we : Math.min(D.end, he);
										!X.extend && we > Le && ((v = Le), (Le = we), (we = v));
										var F = Qv(C, we),
											B = Qv(C, Le);
										if (
											F &&
											B &&
											(X.rangeCount !== 1 ||
												X.anchorNode !== F.node ||
												X.anchorOffset !== F.offset ||
												X.focusNode !== B.node ||
												X.focusOffset !== B.offset)
										) {
											var K = oe.createRange();
											(K.setStart(F.node, F.offset),
												X.removeAllRanges(),
												we > Le
													? (X.addRange(K), X.extend(B.node, B.offset))
													: (K.setEnd(B.node, B.offset), X.addRange(K)));
										}
									}
								}
							}
							for (oe = [], X = C; (X = X.parentNode);)
								X.nodeType === 1 && oe.push({ element: X, left: X.scrollLeft, top: X.scrollTop });
							for (typeof C.focus == "function" && C.focus(), C = 0; C < oe.length; C++) {
								var ie = oe[C];
								((ie.element.scrollLeft = ie.left), (ie.element.scrollTop = ie.top));
							}
						}
						((Io = !!zh), (Ih = zh = null));
					} finally {
						((tt = d), (ve.p = c), (ce.T = s));
					}
				}
				((t.current = r), (Tt = 2));
			}
		}
		function wh() {
			if (Tt === 2) {
				Tt = 0;
				var t = hr,
					r = Ta,
					a = (r.flags & 8772) !== 0;
				if ((r.subtreeFlags & 8772) !== 0 || a) {
					((a = ce.T), (ce.T = null));
					var s = ve.p;
					ve.p = 2;
					var c = tt;
					tt |= 4;
					try {
						$0(t, r.alternate, r);
					} finally {
						((tt = c), (ve.p = s), (ce.T = a));
					}
				}
				Tt = 3;
			}
		}
		function Eh() {
			if (Tt === 4 || Tt === 3) {
				Tt = 0;
				var t = wo;
				((wo = null), br());
				var r = hr,
					a = Ta,
					s = Nr,
					c = ip,
					d = (s & 335544064) === s ? 10262 : 10256;
				if (
					((a.subtreeFlags & d) !== 0 || (a.flags & d) !== 0
						? (Tt = 5)
						: ((Tt = 0), (Ta = hr = null), vp(r, r.pendingLanes)),
					(d = r.pendingLanes),
					d === 0 && (Mi = null),
					Mf(s),
					(a = a.stateNode),
					ze && typeof ze.onCommitFiberRoot == "function")
				)
					try {
						ze.onCommitFiberRoot(Oe, a, void 0, (a.current.flags & 128) === 128);
					} catch {}
				if (c !== null) {
					((a = ce.T), (d = ve.p), (ve.p = 2), (ce.T = null));
					try {
						for (var v = r.onRecoverableError, C = 0; C < c.length; C++) {
							var D = c[C];
							v(D.value, { componentStack: D.stack });
						}
					} finally {
						((ce.T = a), (ve.p = d));
					}
				}
				if (((c = Eo), (v = _o), (_o = null), c !== null && ((Eo = null), v === null && (v = []), t !== null)))
					for (D = 0; D < c.length; D++) ((a = (0, c[D])(v)), a !== void 0 && t.finished.finally(a));
				((Nr & 3) !== 0 && Jl(),
					ei(r),
					(d = r.pendingLanes),
					(s & 261930) !== 0 && (d & 42) !== 0 ? (r === Yl ? Vs++ : ((Vs = 0), (Yl = r))) : ((Vs = 0), (Yl = null)),
					Bs(0, !1));
			}
		}
		function vp(t, r) {
			(t.pooledCacheLanes &= r) === 0 && ((r = t.pooledCache), r != null && ((t.pooledCache = null), ws(r)));
		}
		function Jl() {
			return (wo !== null && (wo.skipTransition(), (wo = null)), Sh(), wh(), Eh(), _h());
		}
		function _h() {
			if (Tt !== 5) return !1;
			var t = hr,
				r = vh;
			vh = 0;
			var a = Mf(Nr),
				s = ce.T,
				c = ve.p;
			try {
				((ve.p = 32 > a ? 32 : a), (ce.T = null), (a = yh), (yh = null));
				var d = hr,
					v = Nr;
				if (((Tt = 0), (Ta = hr = null), (Nr = 0), (tt & 6) !== 0)) throw Error(u(331));
				var C = tt;
				if (
					((tt |= 4),
					tp(d.current),
					J0(d, d.current, v, a),
					(tt = C),
					Bs(0, !1),
					ze && typeof ze.onPostCommitFiberRoot == "function")
				)
					try {
						ze.onPostCommitFiberRoot(Oe, d);
					} catch {}
				return !0;
			} finally {
				((ve.p = c), (ce.T = s), vp(t, r));
			}
		}
		function yp(t, r, a) {
			((r = Gn(a, r)), (r = Vd(t.stateNode, r, 2)), (t = ba(t, r, 2)), t !== null && (Hu(t, 2), ei(t)));
		}
		function ot(t, r, a) {
			if (t.tag === 3) yp(t, t, a);
			else
				for (; r !== null;) {
					if (r.tag === 3) {
						yp(r, t, a);
						break;
					} else if (r.tag === 1) {
						var s = r.stateNode;
						if (
							typeof r.type.getDerivedStateFromError == "function" ||
							(typeof s.componentDidCatch == "function" && (Mi === null || !Mi.has(s)))
						) {
							((t = Gn(a, t)), (a = h0(2)), (s = ba(r, a, 2)), s !== null && (m0(a, s, r, t), Hu(s, 2), ei(s)));
							break;
						}
					}
					r = r.return;
				}
		}
		function Ch(t, r, a) {
			var s = t.pingCache;
			if (s === null) {
				s = t.pingCache = new RT();
				var c = new Set();
				s.set(r, c);
			} else ((c = s.get(r)), c === void 0 && ((c = new Set()), s.set(r, c)));
			c.has(a) || ((mh = !0), c.add(a), (t = qT.bind(null, t, r, a)), r.then(t, t));
		}
		function qT(t, r, a) {
			var s = t.pingCache;
			(s !== null && s.delete(r),
				(t.pingedLanes |= t.suspendedLanes & a),
				(t.warmLanes &= ~a),
				dt === t &&
					(He & a) === a &&
					((Mt === 4 || (Mt === 3 && (He & 62914560) === He && 300 > tn() - Zl)) && (tt & 2) === 0
						? To(t, 0)
						: (Hl |= a),
					So === He && (So = 0)),
				ei(t));
		}
		function pp(t, r) {
			(r === 0 && (r = av()), (t = sa(t, r)), t !== null && (Hu(t, r), ei(t)));
		}
		function LT(t) {
			var r = t.memoizedState,
				a = 0;
			(r !== null && (a = r.retryLane), pp(t, a));
		}
		function UT(t, r) {
			var a = 0;
			switch (t.tag) {
				case 31:
				case 13:
					var s = t.stateNode,
						c = t.memoizedState;
					c !== null && (a = c.retryLane);
					break;
				case 19:
					s = t.stateNode;
					break;
				case 22:
					s = t.stateNode._retryCache;
					break;
				default:
					throw Error(u(314));
			}
			(s !== null && s.delete(r), pp(t, a));
		}
		function VT(t, r) {
			return hi(t, r);
		}
		var Oo = null,
			Ao = null,
			Th = !1,
			Wl = !1,
			xh = !1,
			zi = 0;
		function ei(t) {
			(t !== Ao && t.next === null && (Ao === null ? (Oo = Ao = t) : (Ao = Ao.next = t)),
				(Wl = !0),
				Th || ((Th = !0), PT()));
		}
		function Bs(t, r) {
			if (!xh && Wl) {
				xh = !0;
				do
					for (var a = !1, s = Oo; s !== null;) {
						if (!r)
							if (t !== 0) {
								var c = s.pendingLanes;
								if (c === 0) var d = 0;
								else {
									var v = s.suspendedLanes,
										C = s.pingedLanes;
									((d = (1 << (31 - Me(42 | t) + 1)) - 1),
										(d &= c & ~(v & ~C)),
										(d = d & 201326741 ? (d & 201326741) | 1 : d ? d | 2 : 0));
								}
								d !== 0 && ((a = !0), Ep(s, d));
							} else
								((d = He),
									(d = $u(s, s === dt ? d : 0, s.cancelPendingCommit !== null || s.timeoutHandle !== -1)),
									(d & 3) === 0 || os(s, d) || ((a = !0), Ep(s, d)));
						s = s.next;
					}
				while (a);
				xh = !1;
			}
		}
		function BT() {
			bp();
		}
		function bp() {
			Wl = Th = !1;
			var t = 0;
			zi !== 0 && XT() && (t = zi);
			for (var r = tn(), a = null, s = Oo; s !== null;) {
				var c = s.next,
					d = Sp(s, r);
				(d === 0
					? ((s.next = null), a === null ? (Oo = c) : (a.next = c), c === null && (Ao = a))
					: ((a = s), (t !== 0 || (d & 3) !== 0) && (Wl = !0)),
					(s = c));
			}
			((Tt !== 0 && Tt !== 5) || Bs(t, !1), zi !== 0 && (zi = 0));
		}
		function Sp(t, r) {
			for (var a = t.suspendedLanes, s = t.pingedLanes, c = t.expirationTimes, d = t.pendingLanes & -62914561; 0 < d;) {
				var v = 31 - Me(d),
					C = 1 << v,
					D = c[v];
				(D === -1 ? ((C & a) === 0 || (C & s) !== 0) && (c[v] = mC(C, r)) : D <= r && (t.expiredLanes |= C), (d &= ~C));
			}
			if (
				((r = dt),
				(a = He),
				(a = $u(t, t === r ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1)),
				(s = t.callbackNode),
				a === 0 || (t === r && (at === 2 || at === 9)) || t.cancelPendingCommit !== null)
			)
				return (s !== null && s !== null && pr(s), (t.callbackNode = null), (t.callbackPriority = 0));
			if ((a & 3) === 0 || os(t, a)) {
				if (((r = a & -a), r === t.callbackPriority)) return r;
				switch ((s !== null && pr(s), Mf(a))) {
					case 2:
					case 8:
						a = Rt;
						break;
					case 32:
						a = ft;
						break;
					case 268435456:
						a = mn;
						break;
					default:
						a = ft;
				}
				return ((s = wp.bind(null, t)), (a = hi(a, s)), (t.callbackPriority = r), (t.callbackNode = a), r);
			}
			return (s !== null && s !== null && pr(s), (t.callbackPriority = 2), (t.callbackNode = null), 2);
		}
		function wp(t, r) {
			if (Tt !== 0 && Tt !== 5) return ((t.callbackNode = null), (t.callbackPriority = 0), null);
			var a = t.callbackNode;
			if (Jl() && t.callbackNode !== a) return null;
			var s = He;
			return (
				(s = $u(t, t === dt ? s : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1)),
				s === 0
					? null
					: (op(t, s, r), Sp(t, tn()), t.callbackNode != null && t.callbackNode === a ? wp.bind(null, t) : null)
			);
		}
		function Ep(t, r) {
			if (Jl()) return null;
			op(t, r, !0);
		}
		function PT() {
			WT(function () {
				(tt & 6) !== 0 ? hi(Be, BT) : bp();
			});
		}
		function Oh() {
			if (zi === 0) {
				var t = ha;
				(t === 0 && ((t = gn), (gn <<= 1), (gn & 261888) === 0 && (gn = 256)), (zi = t));
			}
			return zi;
		}
		function _p(t) {
			return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ku(t);
		}
		function $T(t, r, a, s, c) {
			if (r === "submit" && a && a.stateNode === c) {
				var d = _p((c[Cn] || null).action),
					v = s.submitter;
				v &&
					((r = (r = v[Cn] || null) ? _p(r.formAction) : v.getAttribute("formAction")),
					r !== null && ((d = r), (v = null)));
				var C = new Wu("action", "action", null, s, c);
				t.push({
					event: C,
					listeners: [
						{
							instance: null,
							listener: function () {
								if (s.defaultPrevented) {
									if (zi !== 0) {
										var D = new FormData(c, v);
										kd(a, { pending: !0, data: D, method: c.method, action: d }, null, D);
									}
								} else
									typeof d == "function" &&
										(C.preventDefault(),
										(D = new FormData(c, v)),
										kd(a, { pending: !0, data: D, method: c.method, action: d }, d, D));
							},
							currentTarget: c,
						},
					],
				});
			}
		}
		for (var Ah = 0; Ah < Wf.length; Ah++) {
			var Rh = Wf[Ah];
			lr(Rh.toLowerCase(), "on" + (Rh[0].toUpperCase() + Rh.slice(1)));
		}
		(lr(Jv, "onAnimationEnd"),
			lr(Wv, "onAnimationIteration"),
			lr(ey, "onAnimationStart"),
			lr("dblclick", "onDoubleClick"),
			lr("focusin", "onFocus"),
			lr("focusout", "onBlur"),
			lr(XC, "onTransitionRun"),
			lr(JC, "onTransitionStart"),
			lr(WC, "onTransitionCancel"),
			lr(ty, "onTransitionEnd"),
			Ka("onMouseEnter", ["mouseout", "mouseover"]),
			Ka("onMouseLeave", ["mouseout", "mouseover"]),
			Ka("onPointerEnter", ["pointerout", "pointerover"]),
			Ka("onPointerLeave", ["pointerout", "pointerover"]),
			ia("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
			ia("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
			ia("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
			ia("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
			ia("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
			ia("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" ")));
		var Ps =
				"abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
					" ",
				),
			HT = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ps));
		function Cp(t, r) {
			r = (r & 4) !== 0;
			for (var a = 0; a < t.length; a++) {
				var s = t[a],
					c = s.event;
				s = s.listeners;
				e: {
					var d = void 0;
					if (r)
						for (var v = s.length - 1; 0 <= v; v--) {
							var C = s[v],
								D = C.instance,
								Q = C.currentTarget;
							if (((C = C.listener), D !== d && c.isPropagationStopped())) break e;
							((d = C), (c.currentTarget = Q));
							try {
								d(c);
							} catch (J) {
								nl(J);
							}
							((c.currentTarget = null), (d = D));
						}
					else
						for (v = 0; v < s.length; v++) {
							if (
								((C = s[v]),
								(D = C.instance),
								(Q = C.currentTarget),
								(C = C.listener),
								D !== d && c.isPropagationStopped())
							)
								break e;
							((d = C), (c.currentTarget = Q));
							try {
								d(c);
							} catch (J) {
								nl(J);
							}
							((c.currentTarget = null), (d = D));
						}
				}
			}
		}
		function $e(t, r) {
			var a = r[dv];
			a === void 0 && (a = r[dv] = new Set());
			var s = t + "__bubble";
			a.has(s) || (xp(r, t, 2, !1), a.add(s));
		}
		function Nh(t, r, a) {
			var s = 0;
			(r && (s |= 4), xp(a, t, s, r));
		}
		var ec = "_reactListening" + Math.random().toString(36).slice(2);
		function Tp(t) {
			if (!t[ec]) {
				((t[ec] = !0),
					gv.forEach(function (a) {
						a !== "selectionchange" && (HT.has(a) || Nh(a, !1, t), Nh(a, !0, t));
					}));
				var r = t.nodeType === 9 ? t : t.ownerDocument;
				r === null || r[ec] || ((r[ec] = !0), Nh("selectionchange", !1, r));
			}
		}
		function xp(t, r, a, s) {
			switch (mb(r)) {
				case 2:
					var c = Lx;
					break;
				case 8:
					c = Ux;
					break;
				default:
					c = Gh;
			}
			((a = c.bind(null, r, a, t)),
				(c = void 0),
				!Uf || (r !== "touchstart" && r !== "touchmove" && r !== "wheel") || (c = !0),
				s
					? c !== void 0
						? t.addEventListener(r, a, { capture: !0, passive: c })
						: t.addEventListener(r, a, !0)
					: c !== void 0
						? t.addEventListener(r, a, { passive: c })
						: t.addEventListener(r, a, !1));
		}
		function Mh(t, r, a, s, c) {
			var d = s;
			if ((r & 1) === 0 && (r & 2) === 0 && s !== null)
				e: for (;;) {
					if (s === null) return;
					var v = s.tag;
					if (v === 3 || v === 4) {
						var C = s.stateNode.containerInfo;
						if (C === c) break;
						if (v === 4)
							for (v = s.return; v !== null;) {
								var D = v.tag;
								if ((D === 3 || D === 4) && v.stateNode.containerInfo === c) return;
								v = v.return;
							}
						for (; C !== null;) {
							if (((v = ra(C)), v === null)) return;
							if (((D = v.tag), D === 5 || D === 6 || D === 26 || D === 27)) {
								s = d = v;
								continue e;
							}
							C = C.parentNode;
						}
					}
					s = s.return;
				}
			Av(function () {
				var Q = d,
					J = qf(a),
					oe = [];
				e: {
					var H = ny.get(t);
					if (H !== void 0) {
						var X = Wu,
							he = t;
						switch (t) {
							case "keypress":
								if (Xu(a) === 0) break e;
							case "keydown":
							case "keyup":
								X = zC;
								break;
							case "focusin":
								((he = "focus"), (X = $f));
								break;
							case "focusout":
								((he = "blur"), (X = $f));
								break;
							case "beforeblur":
							case "afterblur":
								X = $f;
								break;
							case "click":
								if (a.button === 2) break e;
							case "auxclick":
							case "dblclick":
							case "mousedown":
							case "mousemove":
							case "mouseup":
							case "mouseout":
							case "mouseover":
							case "contextmenu":
								X = Mv;
								break;
							case "drag":
							case "dragend":
							case "dragenter":
							case "dragexit":
							case "dragleave":
							case "dragover":
							case "dragstart":
							case "drop":
								X = xC;
								break;
							case "touchcancel":
							case "touchend":
							case "touchmove":
							case "touchstart":
								X = kC;
								break;
							case Jv:
							case Wv:
							case ey:
								X = OC;
								break;
							case ty:
								X = jC;
								break;
							case "scroll":
							case "scrollend":
								X = TC;
								break;
							case "wheel":
								X = qC;
								break;
							case "copy":
							case "cut":
							case "paste":
								X = AC;
								break;
							case "gotpointercapture":
							case "lostpointercapture":
							case "pointercancel":
							case "pointerdown":
							case "pointermove":
							case "pointerout":
							case "pointerover":
							case "pointerup":
								X = zv;
								break;
							case "submit":
								X = IC;
								break;
							case "toggle":
							case "beforetoggle":
								X = LC;
						}
						var we = (r & 4) !== 0,
							Le = !we && (t === "scroll" || t === "scrollend"),
							F = we ? (H !== null ? H + "Capture" : null) : H;
						we = [];
						for (var B = Q, K; B !== null;) {
							var ie = B;
							if (
								((K = ie.stateNode),
								(ie = ie.tag),
								(ie !== 5 && ie !== 26 && ie !== 27) ||
									K === null ||
									F === null ||
									((ie = cs(B, F)), ie != null && we.push($s(B, ie, K))),
								Le)
							)
								break;
							B = B.return;
						}
						0 < we.length && ((H = new X(H, he, null, a, J)), oe.push({ event: H, listeners: we }));
					}
				}
				if ((r & 7) === 0) {
					e: {
						if (
							((X = t === "mouseover" || t === "pointerover"),
							(H = t === "mouseout" || t === "pointerout"),
							X && a !== jf && (he = a.relatedTarget || a.fromElement) && (ra(he) || he[ss]))
						)
							break e;
						(H || X) &&
							((he = J.window === J ? J : (X = J.ownerDocument) ? X.defaultView || X.parentWindow : window),
							H
								? ((X = a.relatedTarget || a.toElement),
									(H = Q),
									(X = X ? ra(X) : null),
									X !== null &&
										((Le = f(X)), (we = X.tag), X !== Le || (we !== 5 && we !== 27 && we !== 6)) &&
										(X = null))
								: ((H = null), (X = Q)),
							H !== X &&
								((we = Mv),
								(ie = "onMouseLeave"),
								(F = "onMouseEnter"),
								(B = "mouse"),
								(t === "pointerout" || t === "pointerover") &&
									((we = zv), (ie = "onPointerLeave"), (F = "onPointerEnter"), (B = "pointer")),
								(Le = H == null ? he : ls(H)),
								(K = X == null ? he : ls(X)),
								(he = new we(ie, B + "leave", H, a, J)),
								(he.target = Le),
								(he.relatedTarget = K),
								(ie = null),
								ra(J) === Q &&
									((we = new we(F, B + "enter", X, a, J)), (we.target = K), (we.relatedTarget = Le), (ie = we)),
								(Le = ie),
								(we = H && X ? O(H, X, ZT) : null),
								H !== null && Op(oe, he, H, we, !1),
								X !== null && Le !== null && Op(oe, Le, X, we, !0)));
					}
					e: {
						if (
							((H = Q ? ls(Q) : window),
							(X = H.nodeName && H.nodeName.toLowerCase()),
							X === "select" || (X === "input" && H.type === "file"))
						)
							var Se = Bv;
						else if (Uv(H))
							if (Pv) Se = YC;
							else {
								Se = FC;
								var Ze = ZC;
							}
						else
							((X = H.nodeName),
								!X || X.toLowerCase() !== "input" || (H.type !== "checkbox" && H.type !== "radio")
									? Q && kf(Q.elementType) && (Se = Bv)
									: (Se = QC));
						if (Se && (Se = Se(t, Q))) {
							Vv(oe, Se, a, J);
							break e;
						}
						Ze && Ze(t, H, Q);
					}
					switch (((Ze = Q ? ls(Q) : window), t)) {
						case "focusin":
							(Uv(Ze) || Ze.contentEditable === "true") && ((to = Ze), (Gf = Q), (ps = null));
							break;
						case "focusout":
							ps = Gf = to = null;
							break;
						case "mousedown":
							Xf = !0;
							break;
						case "contextmenu":
						case "mouseup":
						case "dragend":
							((Xf = !1), Gv(oe, a, J));
							break;
						case "selectionchange":
							if (GC) break;
						case "keydown":
						case "keyup":
							Gv(oe, a, J);
					}
					var Re;
					if (Zf)
						e: {
							switch (t) {
								case "compositionstart":
									var Ie = "onCompositionStart";
									break e;
								case "compositionend":
									Ie = "onCompositionEnd";
									break e;
								case "compositionupdate":
									Ie = "onCompositionUpdate";
									break e;
							}
							Ie = void 0;
						}
					else
						eo
							? qv(t, a) && (Ie = "onCompositionEnd")
							: t === "keydown" && a.keyCode === 229 && (Ie = "onCompositionStart");
					(Ie &&
						(Iv &&
							a.locale !== "ko" &&
							(eo || Ie !== "onCompositionStart"
								? Ie === "onCompositionEnd" && eo && (Re = Rv())
								: ((vi = J), (Vf = "value" in vi ? vi.value : vi.textContent), (eo = !0))),
						(Ze = tc(Q, Ie)),
						0 < Ze.length &&
							((Ie = new Dv(Ie, t, null, a, J)),
							oe.push({ event: Ie, listeners: Ze }),
							Re ? (Ie.data = Re) : ((Re = Lv(a)), Re !== null && (Ie.data = Re)))),
						(Re = VC ? BC(t, a) : PC(t, a)) &&
							((Ie = tc(Q, "onBeforeInput")),
							0 < Ie.length &&
								((Ze = new Dv("onBeforeInput", "beforeinput", null, a, J)),
								oe.push({ event: Ze, listeners: Ie }),
								(Ze.data = Re))),
						$T(oe, t, Q, a, J));
				}
				Cp(oe, r);
			});
		}
		function $s(t, r, a) {
			return { instance: t, listener: r, currentTarget: a };
		}
		function tc(t, r) {
			for (var a = r + "Capture", s = []; t !== null;) {
				var c = t,
					d = c.stateNode;
				if (
					((c = c.tag),
					(c !== 5 && c !== 26 && c !== 27) ||
						d === null ||
						((c = cs(t, a)), c != null && s.unshift($s(t, c, d)), (c = cs(t, r)), c != null && s.push($s(t, c, d))),
					t.tag === 3)
				)
					return s;
				t = t.return;
			}
			return [];
		}
		function ZT(t) {
			if (t === null) return null;
			do t = t.return;
			while (t && t.tag !== 5 && t.tag !== 27);
			return t || null;
		}
		function Op(t, r, a, s, c) {
			for (var d = r._reactName, v = []; a !== null && a !== s;) {
				var C = a,
					D = C.alternate,
					Q = C.stateNode;
				if (((C = C.tag), D !== null && D === s)) break;
				((C !== 5 && C !== 26 && C !== 27) ||
					Q === null ||
					((D = Q),
					c
						? ((Q = cs(a, d)), Q != null && v.unshift($s(a, Q, D)))
						: c || ((Q = cs(a, d)), Q != null && v.push($s(a, Q, D)))),
					(a = a.return));
			}
			v.length !== 0 && t.push({ event: r, listeners: v });
		}
		var FT = /\r\n?/g,
			QT = /\u0000|\uFFFD/g;
		function Ap(t) {
			return (typeof t == "string" ? t : "" + t)
				.replace(
					FT,
					`
`,
				)
				.replace(QT, "");
		}
		function Rp(t, r) {
			return ((r = Ap(r)), Ap(t) === r);
		}
		function st(t, r, a, s, c, d) {
			switch (a) {
				case "children":
					if (typeof s == "string") r === "body" || (r === "textarea" && s === "") || Xa(t, s);
					else if (typeof s == "number" || typeof s == "bigint") r !== "body" && Xa(t, "" + s);
					else return;
					break;
				case "className":
					Yu(t, "class", s);
					break;
				case "tabIndex":
					Yu(t, "tabindex", s);
					break;
				case "dir":
				case "role":
				case "viewBox":
				case "width":
				case "height":
					Yu(t, a, s);
					break;
				case "style":
					xv(t, s, d);
					return;
				case "data":
					if (r !== "object") {
						Yu(t, "data", s);
						break;
					}
				case "src":
				case "href":
					if (s === "" && (r !== "a" || a !== "href")) {
						t.removeAttribute(a);
						break;
					}
					if (s == null || typeof s == "function" || typeof s == "symbol" || typeof s == "boolean") {
						t.removeAttribute(a);
						break;
					}
					((s = Ku(s)), t.setAttribute(a, s));
					break;
				case "action":
				case "formAction":
					if (typeof s == "function") {
						t.setAttribute(
							a,
							"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
						);
						break;
					} else
						typeof d == "function" &&
							(a === "formAction"
								? (r !== "input" && st(t, r, "name", c.name, c, null),
									st(t, r, "formEncType", c.formEncType, c, null),
									st(t, r, "formMethod", c.formMethod, c, null),
									st(t, r, "formTarget", c.formTarget, c, null))
								: (st(t, r, "encType", c.encType, c, null),
									st(t, r, "method", c.method, c, null),
									st(t, r, "target", c.target, c, null)));
					if (s == null || typeof s == "symbol" || typeof s == "boolean") {
						t.removeAttribute(a);
						break;
					}
					((s = Ku(s)), t.setAttribute(a, s));
					break;
				case "onClick":
					s != null && (t.onclick = wr);
					return;
				case "onScroll":
					s != null && $e("scroll", t);
					return;
				case "onScrollEnd":
					s != null && $e("scrollend", t);
					return;
				case "dangerouslySetInnerHTML":
					if (s != null) {
						if (typeof s != "object" || !("__html" in s)) throw Error(u(61));
						if (((a = s.__html), a != null)) {
							if (c.children != null) throw Error(u(60));
							d?.__html !== a && (t.innerHTML = a);
						}
					}
					break;
				case "multiple":
					t.multiple = s && typeof s != "function" && typeof s != "symbol";
					break;
				case "muted":
					t.muted = s && typeof s != "function" && typeof s != "symbol";
					break;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref":
					break;
				case "autoFocus":
					break;
				case "xlinkHref":
					if (s == null || typeof s == "function" || typeof s == "boolean" || typeof s == "symbol") {
						t.removeAttribute("xlink:href");
						break;
					}
					((a = Ku(s)), t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
					break;
				case "contentEditable":
				case "spellCheck":
				case "draggable":
				case "value":
				case "autoReverse":
				case "externalResourcesRequired":
				case "focusable":
				case "preserveAlpha":
					s != null && typeof s != "function" && typeof s != "symbol" ? t.setAttribute(a, s) : t.removeAttribute(a);
					break;
				case "inert":
				case "allowFullScreen":
				case "async":
				case "autoPlay":
				case "controls":
				case "credentialless":
				case "default":
				case "defer":
				case "disabled":
				case "disablePictureInPicture":
				case "disableRemotePlayback":
				case "formNoValidate":
				case "hidden":
				case "loop":
				case "noModule":
				case "noValidate":
				case "open":
				case "playsInline":
				case "readOnly":
				case "required":
				case "reversed":
				case "scoped":
				case "seamless":
				case "itemScope":
					s && typeof s != "function" && typeof s != "symbol" ? t.setAttribute(a, "") : t.removeAttribute(a);
					break;
				case "capture":
				case "download":
					s === !0
						? t.setAttribute(a, "")
						: s !== !1 && s != null && typeof s != "function" && typeof s != "symbol"
							? t.setAttribute(a, s)
							: t.removeAttribute(a);
					break;
				case "cols":
				case "rows":
				case "size":
				case "span":
					s != null && typeof s != "function" && typeof s != "symbol" && !isNaN(s) && 1 <= s
						? t.setAttribute(a, s)
						: t.removeAttribute(a);
					break;
				case "rowSpan":
				case "start":
					s == null || typeof s == "function" || typeof s == "symbol" || isNaN(s)
						? t.removeAttribute(a)
						: t.setAttribute(a, s);
					break;
				case "popover":
					($e("beforetoggle", t), $e("toggle", t), Qu(t, "popover", s));
					break;
				case "xlinkActuate":
					Br(t, "http://www.w3.org/1999/xlink", "xlink:actuate", s);
					break;
				case "xlinkArcrole":
					Br(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", s);
					break;
				case "xlinkRole":
					Br(t, "http://www.w3.org/1999/xlink", "xlink:role", s);
					break;
				case "xlinkShow":
					Br(t, "http://www.w3.org/1999/xlink", "xlink:show", s);
					break;
				case "xlinkTitle":
					Br(t, "http://www.w3.org/1999/xlink", "xlink:title", s);
					break;
				case "xlinkType":
					Br(t, "http://www.w3.org/1999/xlink", "xlink:type", s);
					break;
				case "xmlBase":
					Br(t, "http://www.w3.org/XML/1998/namespace", "xml:base", s);
					break;
				case "xmlLang":
					Br(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", s);
					break;
				case "xmlSpace":
					Br(t, "http://www.w3.org/XML/1998/namespace", "xml:space", s);
					break;
				case "is":
					Qu(t, "is", s);
					break;
				case "innerText":
				case "textContent":
					return;
				default:
					if (!(2 < a.length) || (a[0] !== "o" && a[0] !== "O") || (a[1] !== "n" && a[1] !== "N"))
						((a = _C.get(a) || a), Qu(t, a, s));
					else return;
			}
			Xe = !0;
		}
		function Dh(t, r, a, s, c, d) {
			switch (a) {
				case "style":
					xv(t, s, d);
					return;
				case "dangerouslySetInnerHTML":
					if (s != null) {
						if (typeof s != "object" || !("__html" in s)) throw Error(u(61));
						if (((a = s.__html), a != null)) {
							if (c.children != null) throw Error(u(60));
							d?.__html !== a && (t.innerHTML = a);
						}
					}
					break;
				case "children":
					if (typeof s == "string") Xa(t, s);
					else if (typeof s == "number" || typeof s == "bigint") Xa(t, "" + s);
					else return;
					break;
				case "onScroll":
					s != null && $e("scroll", t);
					return;
				case "onScrollEnd":
					s != null && $e("scrollend", t);
					return;
				case "onClick":
					s != null && (t.onclick = wr);
					return;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "innerHTML":
				case "ref":
					return;
				case "innerText":
				case "textContent":
					return;
				default:
					if (!vv.hasOwnProperty(a))
						e: {
							if (
								a[0] === "o" &&
								a[1] === "n" &&
								((c = a.endsWith("Capture")),
								(d = a.slice(2, c ? a.length - 7 : void 0)),
								(r = t[Cn] || null),
								(r = r != null ? r[a] : null),
								typeof r == "function" && t.removeEventListener(d, r, c),
								typeof s == "function")
							) {
								(typeof r != "function" &&
									r !== null &&
									(a in t ? (t[a] = null) : t.hasAttribute(a) && t.removeAttribute(a)),
									t.addEventListener(d, s, c));
								break e;
							}
							((Xe = !0), a in t ? (t[a] = s) : s === !0 ? t.setAttribute(a, "") : Qu(t, a, s));
						}
					return;
			}
			Xe = !0;
		}
		function un(t, r, a) {
			switch (r) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li":
					break;
				case "img":
					($e("error", t), $e("load", t));
					var s = !1,
						c = !1,
						d;
					for (d in a)
						if (a.hasOwnProperty(d)) {
							var v = a[d];
							if (v != null)
								switch (d) {
									case "src":
										s = !0;
										break;
									case "srcSet":
										c = !0;
										break;
									case "children":
									case "dangerouslySetInnerHTML":
										throw Error(u(137, r));
									default:
										st(t, r, d, v, a, null);
								}
						}
					(c && st(t, r, "srcSet", a.srcSet, a, null), s && st(t, r, "src", a.src, a, null));
					return;
				case "input":
					$e("invalid", t);
					var C = (d = v = c = null),
						D = null,
						Q = null;
					for (s in a)
						if (a.hasOwnProperty(s)) {
							var J = a[s];
							if (J != null)
								switch (s) {
									case "name":
										c = J;
										break;
									case "type":
										v = J;
										break;
									case "checked":
										D = J;
										break;
									case "defaultChecked":
										Q = J;
										break;
									case "value":
										d = J;
										break;
									case "defaultValue":
										C = J;
										break;
									case "children":
									case "dangerouslySetInnerHTML":
										if (J != null) throw Error(u(137, r));
										break;
									default:
										st(t, r, s, J, a, null);
								}
						}
					Ev(t, d, C, D, Q, v, c, !1);
					return;
				case "select":
					($e("invalid", t), (s = v = d = null));
					for (c in a)
						if (a.hasOwnProperty(c) && ((C = a[c]), C != null))
							switch (c) {
								case "value":
									d = C;
									break;
								case "defaultValue":
									v = C;
									break;
								case "multiple":
									s = C;
								default:
									st(t, r, c, C, a, null);
							}
					((r = d), (a = v), (t.multiple = !!s), r != null ? Ga(t, !!s, r, !1) : a != null && Ga(t, !!s, a, !0));
					return;
				case "textarea":
					($e("invalid", t), (d = c = s = null));
					for (v in a)
						if (a.hasOwnProperty(v) && ((C = a[v]), C != null))
							switch (v) {
								case "value":
									s = C;
									break;
								case "defaultValue":
									c = C;
									break;
								case "children":
									d = C;
									break;
								case "dangerouslySetInnerHTML":
									if (C != null) throw Error(u(91));
									break;
								default:
									st(t, r, v, C, a, null);
							}
					Cv(t, s, c, d);
					return;
				case "option":
					for (D in a)
						if (a.hasOwnProperty(D) && ((s = a[D]), s != null))
							switch (D) {
								case "selected":
									t.selected = s && typeof s != "function" && typeof s != "symbol";
									break;
								default:
									st(t, r, D, s, a, null);
							}
					return;
				case "dialog":
					($e("beforetoggle", t), $e("toggle", t), $e("cancel", t), $e("close", t));
					break;
				case "iframe":
				case "object":
					$e("load", t);
					break;
				case "video":
				case "audio":
					for (s = 0; s < Ps.length; s++) $e(Ps[s], t);
					break;
				case "image":
					($e("error", t), $e("load", t));
					break;
				case "details":
					$e("toggle", t);
					break;
				case "embed":
				case "source":
				case "link":
					($e("error", t), $e("load", t));
				case "area":
				case "base":
				case "br":
				case "col":
				case "hr":
				case "keygen":
				case "meta":
				case "param":
				case "track":
				case "wbr":
				case "menuitem":
					for (Q in a)
						if (a.hasOwnProperty(Q) && ((s = a[Q]), s != null))
							switch (Q) {
								case "children":
								case "dangerouslySetInnerHTML":
									throw Error(u(137, r));
								default:
									st(t, r, Q, s, a, null);
							}
					return;
				default:
					if (kf(r)) {
						for (J in a) a.hasOwnProperty(J) && ((s = a[J]), s !== void 0 && Dh(t, r, J, s, a, void 0));
						return;
					}
			}
			for (C in a) a.hasOwnProperty(C) && ((s = a[C]), s != null && st(t, r, C, s, a, null));
		}
		var YT = {};
		function KT(t, r, a, s) {
			switch (r) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li":
					break;
				case "input":
					var c = null,
						d = null,
						v = null,
						C = null,
						D = null,
						Q = null,
						J = null;
					for (X in a) {
						var oe = a[X];
						if (a.hasOwnProperty(X) && oe != null)
							switch (X) {
								case "checked":
									break;
								case "value":
									break;
								case "defaultValue":
									D = oe;
								default:
									s.hasOwnProperty(X) || st(t, r, X, null, s, oe);
							}
					}
					for (var H in s) {
						var X = s[H];
						if (((oe = a[H]), s.hasOwnProperty(H) && (X != null || oe != null)))
							switch (H) {
								case "type":
									(X !== oe && (Xe = !0), (d = X));
									break;
								case "name":
									(X !== oe && (Xe = !0), (c = X));
									break;
								case "checked":
									(X !== oe && (Xe = !0), (Q = X));
									break;
								case "defaultChecked":
									(X !== oe && (Xe = !0), (J = X));
									break;
								case "value":
									(X !== oe && (Xe = !0), (v = X));
									break;
								case "defaultValue":
									(X !== oe && (Xe = !0), (C = X));
									break;
								case "children":
								case "dangerouslySetInnerHTML":
									if (X != null) throw Error(u(137, r));
									break;
								default:
									X !== oe && st(t, r, H, X, s, oe);
							}
					}
					zf(t, v, C, D, Q, J, d, c);
					return;
				case "select":
					X = v = C = H = null;
					for (d in a)
						if (((D = a[d]), a.hasOwnProperty(d) && D != null))
							switch (d) {
								case "value":
									break;
								case "multiple":
									X = D;
								default:
									s.hasOwnProperty(d) || st(t, r, d, null, s, D);
							}
					for (c in s)
						if (((d = s[c]), (D = a[c]), s.hasOwnProperty(c) && (d != null || D != null)))
							switch (c) {
								case "value":
									(d !== D && (Xe = !0), (H = d));
									break;
								case "defaultValue":
									(d !== D && (Xe = !0), (C = d));
									break;
								case "multiple":
									(d !== D && (Xe = !0), (v = d));
								default:
									d !== D && st(t, r, c, d, s, D);
							}
					((r = C),
						(a = v),
						(s = X),
						H != null
							? Ga(t, !!a, H, !1)
							: !!s != !!a && (r != null ? Ga(t, !!a, r, !0) : Ga(t, !!a, a ? [] : "", !1)));
					return;
				case "textarea":
					X = H = null;
					for (C in a)
						if (((c = a[C]), a.hasOwnProperty(C) && c != null && !s.hasOwnProperty(C)))
							switch (C) {
								case "value":
									break;
								case "children":
									break;
								default:
									st(t, r, C, null, s, c);
							}
					for (v in s)
						if (((c = s[v]), (d = a[v]), s.hasOwnProperty(v) && (c != null || d != null)))
							switch (v) {
								case "value":
									(c !== d && (Xe = !0), (H = c));
									break;
								case "defaultValue":
									(c !== d && (Xe = !0), (X = c));
									break;
								case "children":
									break;
								case "dangerouslySetInnerHTML":
									if (c != null) throw Error(u(91));
									break;
								default:
									c !== d && st(t, r, v, c, s, d);
							}
					_v(t, H, X);
					return;
				case "option":
					for (var he in a)
						if (((H = a[he]), a.hasOwnProperty(he) && H != null && !s.hasOwnProperty(he)))
							switch (he) {
								case "selected":
									t.selected = !1;
									break;
								default:
									st(t, r, he, null, s, H);
							}
					for (D in s)
						if (((H = s[D]), (X = a[D]), s.hasOwnProperty(D) && H !== X && (H != null || X != null)))
							switch (D) {
								case "selected":
									(H !== X && (Xe = !0), (t.selected = H && typeof H != "function" && typeof H != "symbol"));
									break;
								default:
									st(t, r, D, H, s, X);
							}
					return;
				case "img":
				case "link":
				case "area":
				case "base":
				case "br":
				case "col":
				case "embed":
				case "hr":
				case "keygen":
				case "meta":
				case "param":
				case "source":
				case "track":
				case "wbr":
				case "menuitem":
					for (var we in a)
						((H = a[we]), a.hasOwnProperty(we) && H != null && !s.hasOwnProperty(we) && st(t, r, we, null, s, H));
					for (Q in s)
						if (((H = s[Q]), (X = a[Q]), s.hasOwnProperty(Q) && H !== X && (H != null || X != null)))
							switch (Q) {
								case "children":
								case "dangerouslySetInnerHTML":
									if (H != null) throw Error(u(137, r));
									break;
								default:
									st(t, r, Q, H, s, X);
							}
					return;
				default:
					if (kf(r)) {
						for (var Le in a)
							((H = a[Le]),
								a.hasOwnProperty(Le) && H !== void 0 && !s.hasOwnProperty(Le) && Dh(t, r, Le, void 0, s, H));
						for (J in s)
							((H = s[J]),
								(X = a[J]),
								!s.hasOwnProperty(J) || H === X || (H === void 0 && X === void 0) || Dh(t, r, J, H, s, X));
						return;
					}
			}
			for (var F in a)
				((H = a[F]), a.hasOwnProperty(F) && H != null && !s.hasOwnProperty(F) && st(t, r, F, null, s, H));
			for (oe in s)
				((H = s[oe]),
					(X = a[oe]),
					!s.hasOwnProperty(oe) || H === X || (H == null && X == null) || st(t, r, oe, H, s, X));
		}
		function Np(t) {
			switch (t) {
				case "css":
				case "script":
				case "font":
				case "img":
				case "image":
				case "input":
				case "link":
					return !0;
				default:
					return !1;
			}
		}
		function GT() {
			if (typeof performance.getEntriesByType == "function") {
				for (var t = 0, r = 0, a = performance.getEntriesByType("resource"), s = 0; s < a.length; s++) {
					var c = a[s],
						d = c.transferSize,
						v = c.initiatorType,
						C = c.duration;
					if (d && C && Np(v)) {
						for (v = 0, C = c.responseEnd, s += 1; s < a.length; s++) {
							var D = a[s],
								Q = D.startTime;
							if (Q > C) break;
							var J = D.transferSize,
								oe = D.initiatorType;
							J && Np(oe) && ((D = D.responseEnd), (v += J * (D < C ? 1 : (C - Q) / (D - Q))));
						}
						if ((--s, (r += (8 * (d + v)) / (c.duration / 1e3)), t++, 10 < t)) break;
					}
				}
				if (0 < t) return r / t / 1e6;
			}
			return navigator.connection && ((t = navigator.connection.downlink), typeof t == "number") ? t : 5;
		}
		var zh = null,
			Ih = null;
		function Hs(t) {
			return t.nodeType === 9 ? t : t.ownerDocument;
		}
		function Mp(t) {
			switch (t) {
				case "http://www.w3.org/2000/svg":
					return 1;
				case "http://www.w3.org/1998/Math/MathML":
					return 2;
				default:
					return 0;
			}
		}
		function Dp(t, r) {
			if (t === 0)
				switch (r) {
					case "svg":
						return 1;
					case "math":
						return 2;
					default:
						return 0;
				}
			return t === 1 && r === "foreignObject" ? 0 : t;
		}
		function zp(t, r, a, s) {
			return ((a = Hs(a).createElement(t)), (a[nn] = s), (a[Cn] = r), un(a, t, r), Kt(a), a);
		}
		function kh(t, r) {
			return (
				t === "textarea" ||
				t === "noscript" ||
				typeof r.children == "string" ||
				typeof r.children == "number" ||
				typeof r.children == "bigint" ||
				(typeof r.dangerouslySetInnerHTML == "object" &&
					r.dangerouslySetInnerHTML !== null &&
					r.dangerouslySetInnerHTML.__html != null)
			);
		}
		var jh = null;
		function XT() {
			var t = window.event;
			return t && t.type === "popstate" ? (t === jh ? !1 : ((jh = t), !0)) : ((jh = null), !1);
		}
		var qh = typeof setTimeout == "function" ? setTimeout : void 0,
			JT = typeof clearTimeout == "function" ? clearTimeout : void 0,
			Ip = typeof Promise == "function" ? Promise : void 0,
			kp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : qh,
			WT =
				typeof queueMicrotask == "function"
					? queueMicrotask
					: typeof Ip < "u"
						? function (t) {
								return Ip.resolve(null).then(t).catch(ex);
							}
						: qh;
		function ex(t) {
			setTimeout(function () {
				throw t;
			});
		}
		function Ii(t) {
			return t === "head";
		}
		function jp(t, r) {
			var a = r,
				s = 0;
			do {
				var c = a.nextSibling;
				if ((t.removeChild(a), c && c.nodeType === 8))
					if (((a = c.data), a === "/$" || a === "/&")) {
						if (s === 0) {
							(t.removeChild(c), ko(r));
							return;
						}
						s--;
					} else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") s++;
					else if (a === "html") Zh(t.ownerDocument.documentElement);
					else if (a === "head") {
						((a = t.ownerDocument.head), Zh(a));
						for (var d = a.firstChild; d;) {
							var v = d.nextSibling,
								C = d.nodeName;
							(d[us] ||
								C === "SCRIPT" ||
								C === "STYLE" ||
								(C === "LINK" && d.rel.toLowerCase() === "stylesheet") ||
								a.removeChild(d),
								(d = v));
						}
					} else a === "body" && Zh(t.ownerDocument.body);
				a = c;
			} while (a);
			ko(r);
		}
		function qp(t, r) {
			var a = t;
			t = 0;
			do {
				var s = a.nextSibling;
				if (
					(a.nodeType === 1
						? r
							? ((a._stashedDisplay = a.style.display), (a.style.display = "none"))
							: ((a.style.display = a._stashedDisplay || ""),
								a.getAttribute("style") === "" && a.removeAttribute("style"))
						: a.nodeType === 3 &&
							(r ? ((a._stashedText = a.nodeValue), (a.nodeValue = "")) : (a.nodeValue = a._stashedText || "")),
					s && s.nodeType === 8)
				)
					if (((a = s.data), a === "/$")) {
						if (t === 0) break;
						t--;
					} else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || t++;
				a = s;
			} while (a);
		}
		function Lp(t, r, a) {
			if (
				((r = CSS.escape(r) !== r ? "r-" + btoa(r).replace(/=/g, "") : r),
				(t.style.viewTransitionName = r),
				a != null && (t.style.viewTransitionClass = a),
				(a = getComputedStyle(t)),
				a.display === "inline")
			) {
				if (((r = t.getClientRects()), r.length === 1)) var s = 1;
				else
					for (var c = (s = 0); c < r.length; c++) {
						var d = r[c];
						0 < d.width && 0 < d.height && s++;
					}
				s === 1 &&
					((t = t.style),
					(t.display = r.length === 1 ? "inline-block" : "block"),
					(t.marginTop = "-" + a.paddingTop),
					(t.marginBottom = "-" + a.paddingBottom));
			}
		}
		function Up(t, r) {
			((t = t.style), (r = r.style));
			var a =
				r != null
					? r.hasOwnProperty("viewTransitionName")
						? r.viewTransitionName
						: r.hasOwnProperty("view-transition-name")
							? r["view-transition-name"]
							: null
					: null;
			((t.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim()),
				(a =
					r != null
						? r.hasOwnProperty("viewTransitionClass")
							? r.viewTransitionClass
							: r.hasOwnProperty("view-transition-class")
								? r["view-transition-class"]
								: null
						: null),
				(t.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim()),
				t.display === "inline-block" &&
					(r == null
						? (t.display = t.margin = "")
						: ((a = r.display),
							(t.display = a == null || typeof a == "boolean" ? "" : a),
							(a = r.margin),
							a != null
								? (t.margin = a)
								: ((a = r.hasOwnProperty("marginTop") ? r.marginTop : r["margin-top"]),
									(t.marginTop = a == null || typeof a == "boolean" ? "" : a),
									(r = r.hasOwnProperty("marginBottom") ? r.marginBottom : r["margin-bottom"]),
									(t.marginBottom = r == null || typeof r == "boolean" ? "" : r)))));
		}
		function Vp(t, r, a) {
			return (
				(a = a.ownerDocument.defaultView),
				{
					rect: t,
					abs: r.position === "absolute" || r.position === "fixed",
					clip:
						r.clipPath !== "none" ||
						r.overflow !== "visible" ||
						r.filter !== "none" ||
						r.mask !== "none" ||
						r.mask !== "none" ||
						r.borderRadius !== "0px",
					view: 0 <= t.bottom && 0 <= t.right && t.top <= a.innerHeight && t.left <= a.innerWidth,
				}
			);
		}
		function Lh(t) {
			return Vp(t.getBoundingClientRect(), getComputedStyle(t), t);
		}
		function tx(t) {
			var r = t.getBoundingClientRect();
			r = new DOMRect(r.x + 2e4, r.y + 2e4, r.width, r.height);
			var a = getComputedStyle(t);
			return Vp(r, a, t);
		}
		function nx(t) {
			return t.documentElement.clientHeight;
		}
		function rx(t) {
			(this.addEventListener("load", t), this.addEventListener("error", t));
		}
		function ix(t, r, a, s, c, d, v, C, D) {
			var Q = r.nodeType === 9 ? r : r.ownerDocument;
			try {
				var J = Q.startViewTransition({
					update: function () {
						var H = Q.defaultView,
							X = H.navigation && H.navigation.transition,
							he = Q.fonts.status;
						s();
						var we = [];
						if (
							(he === "loaded" && (nx(Q), Q.fonts.status === "loading" && we.push(Q.fonts.ready)),
							(he = we.length),
							t !== null)
						)
							for (var Le = t.suspenseyImages, F = 0, B = 0; B < Le.length; B++) {
								var K = Le[B];
								if (!K.complete) {
									var ie = K.getBoundingClientRect();
									if (0 < ie.bottom && 0 < ie.right && ie.top < H.innerHeight && ie.left < H.innerWidth) {
										if (((F += sb(K)), F > ic)) {
											we.length = he;
											break;
										}
										((K = new Promise(rx.bind(K))), we.push(K));
									}
								}
							}
						if (0 < we.length)
							return (
								(H = Promise.race([
									Promise.all(we),
									new Promise(function (Se) {
										return setTimeout(Se, 500);
									}),
								]).then(c, c)),
								(X ? Promise.allSettled([X.finished, H]) : H).then(d, d)
							);
						if ((c(), X)) return X.finished.then(d, d);
						d();
					},
					types: a,
				});
				Q.__reactViewTransition = J;
				var oe = [];
				return (
					J.ready.then(
						function () {
							for (var H = Q.documentElement.getAnimations({ subtree: !0 }), X = 0; X < H.length; X++) {
								var he = H[X],
									we = he.effect,
									Le = we.pseudoElement;
								if (Le != null && Le.startsWith("::view-transition")) {
									(oe.push(he), (he = we.getKeyframes()));
									for (var F = (Le = void 0), B = !0, K = 0; K < he.length; K++) {
										var ie = he[K],
											Se = ie.width;
										if (Le === void 0) Le = Se;
										else if (Le !== Se) {
											B = !1;
											break;
										}
										if (((Se = ie.height), F === void 0)) F = Se;
										else if (F !== Se) {
											B = !1;
											break;
										}
										(delete ie.width, delete ie.height, ie.transform === "none" && delete ie.transform);
									}
									B &&
										Le !== void 0 &&
										F !== void 0 &&
										(we.setKeyframes(he),
										(B = getComputedStyle(we.target, we.pseudoElement)),
										B.width !== Le || B.height !== F) &&
										((B = he[0]),
										(B.width = Le),
										(B.height = F),
										(B = he[he.length - 1]),
										(B.width = Le),
										(B.height = F),
										we.setKeyframes(he));
								}
							}
							v();
						},
						function (H) {
							Q.__reactViewTransition === J && (Q.__reactViewTransition = null);
							try {
								if (typeof H == "object" && H !== null)
									switch (H.name) {
										case "InvalidStateError":
											(H.message === "View transition was skipped because document visibility state is hidden." ||
												H.message === "Skipping view transition because document visibility state has become hidden." ||
												H.message === "Skipping view transition because viewport size changed." ||
												H.message === "Transition was aborted because of invalid state") &&
												(H = null);
									}
								H !== null && D(H);
							} finally {
								(s(), c(), v());
							}
						},
					),
					J.finished.finally(function () {
						for (var H = 0; H < oe.length; H++) oe[H].cancel();
						(Q.__reactViewTransition === J && (Q.__reactViewTransition = null), C());
					}),
					J
				);
			} catch {
				return (s(), c(), v(), null);
			}
		}
		function xa(t, r) {
			((this._scope = document.documentElement), (this._selector = "::view-transition-" + t + "(" + r + ")"));
		}
		((xa.prototype.animate = function (t, r) {
			return (
				(r = typeof r == "number" ? { duration: r } : L({}, r)),
				(r.pseudoElement = this._selector),
				this._scope.animate(t, r)
			);
		}),
			(xa.prototype.getAnimations = function () {
				for (
					var t = this._scope, r = this._selector, a = t.getAnimations({ subtree: !0 }), s = [], c = 0;
					c < a.length;
					c++
				) {
					var d = a[c].effect;
					d !== null && d.target === t && d.pseudoElement === r && s.push(a[c]);
				}
				return s;
			}),
			(xa.prototype.getComputedStyle = function () {
				return getComputedStyle(this._scope, this._selector);
			}));
		function Bp(t) {
			return {
				name: t,
				group: new xa("group", t),
				imagePair: new xa("image-pair", t),
				old: new xa("old", t),
				new: new xa("new", t),
			};
		}
		function $n(t) {
			((this._fragmentFiber = t), (this._observers = this._eventListeners = null));
		}
		$n.prototype.addEventListener = function (t, r, a) {
			var s = null,
				c = null;
			if (!(a != null && typeof a != "boolean" && ((s = a.signal || null), s !== null && s.aborted))) {
				this._eventListeners === null && (this._eventListeners = []);
				var d = this._eventListeners;
				if ($p(d, t, r, a) === -1) {
					var v = this,
						C = r;
					(a != null &&
						typeof a != "boolean" &&
						a.once === !0 &&
						(C = function (D) {
							(v.removeEventListener(t, r, a), typeof r == "function" ? r.call(this, D) : r.handleEvent(D));
						}),
						s !== null &&
							((c = v.removeEventListener.bind(v, t, r, a)),
							s.addEventListener("abort", c, { once: !0 }),
							(c = s.removeEventListener.bind(s, "abort", c))),
						(s = Ro(a)),
						d.push({ type: t, listener: r, optionsOrUseCapture: a, attachedListener: C, cleanup: c }),
						y(this._fragmentFiber.child, !1, ax, t, C, s));
				}
				this._eventListeners = d;
			}
		};
		function ax(t, r, a, s) {
			return (z(t).addEventListener(r, a, s), !1);
		}
		$n.prototype.removeEventListener = function (t, r, a) {
			var s = this._eventListeners;
			if (s !== null && ((r = $p(s, t, r, a)), r !== -1)) {
				var c = s[r];
				a = c.attachedListener;
				var d = c.cleanup;
				((c = Ro(c.optionsOrUseCapture)),
					y(this._fragmentFiber.child, !1, ox, t, a, c),
					s.splice(r, 1),
					d !== null && d());
			}
		};
		function ox(t, r, a, s) {
			return (z(t).removeEventListener(r, a, s), !1);
		}
		function Ro(t) {
			return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal)
				? { capture: t.capture, passive: t.passive }
				: t;
		}
		function Pp(t) {
			return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
		}
		function $p(t, r, a, s) {
			if (t.length === 0) return -1;
			s = Pp(s);
			for (var c = 0; c < t.length; c++) {
				var d = t[c];
				if (d.type === r && d.listener === a && Pp(d.optionsOrUseCapture) === s) return c;
			}
			return -1;
		}
		(($n.prototype.dispatchEvent = function (t) {
			var r = w(this._fragmentFiber);
			if (r === null) return !0;
			r = z(r);
			var a = this._eventListeners;
			if ((a !== null && 0 < a.length) || !t.bubbles) {
				var s = r.nodeType === 9 ? r.createComment("") : document.createTextNode("");
				if (a)
					for (var c = 0; c < a.length; c++) {
						var d = a[c];
						s.addEventListener(d.type, d.attachedListener, Ro(d.optionsOrUseCapture));
					}
				if ((r.appendChild(s), (t = s.dispatchEvent(t)), a))
					for (c = 0; c < a.length; c++)
						((d = a[c]), s.removeEventListener(d.type, d.attachedListener, Ro(d.optionsOrUseCapture)));
				return (r.removeChild(s), t);
			}
			return r.dispatchEvent(t);
		}),
			($n.prototype.focus = function (t) {
				y(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
			}));
		function Hp(t, r) {
			return t.tag === 6 ? !1 : ((t = z(t)), px(t, r));
		}
		$n.prototype.focusLast = function (t) {
			var r = [];
			y(this._fragmentFiber.child, !0, Uh, r, void 0, void 0);
			for (var a = r.length - 1; 0 <= a && !Hp(r[a], t); a--);
		};
		function Uh(t, r) {
			return (r.push(t), !1);
		}
		$n.prototype.blur = function () {
			var t = w(this._fragmentFiber);
			t !== null &&
				((t = z(t)), (t = Hs(t).activeElement), t !== null && y(this._fragmentFiber.child, !1, sx, t, void 0, void 0));
		};
		function sx(t, r) {
			return t.tag === 6 ? !1 : ((t = z(t)), t === r || t.contains(r) ? (r.blur(), !0) : !1);
		}
		$n.prototype.observeUsing = function (t) {
			(this._observers === null && (this._observers = new Set()),
				this._observers.add(t),
				y(this._fragmentFiber.child, !1, ux, t, void 0, void 0));
		};
		function ux(t, r) {
			return (t.tag === 6 || ((t = z(t)), r.observe(t)), !1);
		}
		$n.prototype.unobserveUsing = function (t) {
			var r = this._observers;
			if (r !== null && r.has(t)) {
				(r.delete(t), y(this._fragmentFiber.child, !1, lx, t, void 0, void 0));
				for (var a = (r = 0); a < mr.length; a++) {
					var s = mr[a];
					s.fragmentInstance === this && s.observer === t ? t.unobserve(s.instance) : (mr[r++] = s);
				}
				mr.length = r;
			}
		};
		function lx(t, r) {
			return (t.tag === 6 || ((t = z(t)), r.unobserve(t)), !1);
		}
		var mr = [],
			Vh = !1;
		function cx(t, r, a) {
			(mr.push({ fragmentInstance: t, observer: r, instance: a }),
				Vh ||
					((Vh = !0),
					bx(function () {
						Vh = !1;
						var s = mr;
						mr = [];
						for (var c = 0; c < s.length; c++) {
							var d = s[c];
							d.observer.unobserve(d.instance);
						}
					})));
		}
		$n.prototype.getClientRects = function () {
			var t = [];
			return (y(this._fragmentFiber.child, !1, fx, t, void 0, void 0), t);
		};
		function fx(t, r) {
			if (t.tag === 6) {
				t = t.stateNode;
				var a = t.ownerDocument.createRange();
				(a.selectNodeContents(t), r.push.apply(r, a.getClientRects()));
			} else ((t = z(t)), r.push.apply(r, t.getClientRects()));
			return !1;
		}
		(($n.prototype.getRootNode = function (t) {
			var r = w(this._fragmentFiber);
			return r === null ? this : z(r).getRootNode(t);
		}),
			($n.prototype.compareDocumentPosition = function (t) {
				var r = w(this._fragmentFiber);
				if (r === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
				var a = [];
				y(this._fragmentFiber.child, !1, Uh, a, void 0, void 0);
				var s = z(r);
				if (a.length === 0) {
					if (((a = s), E(this._fragmentFiber))) {
						e: {
							for (r = this._fragmentFiber.return; r !== null;) {
								if (r.tag === 4) {
									r = r.stateNode.containerInfo;
									break e;
								}
								if (r.tag === 3 || r.tag === 5 || r.tag === 27) break;
								r = r.return;
							}
							r = null;
						}
						r != null && (a = r);
					}
					r = this._fragmentFiber;
					var c = (s = a.compareDocumentPosition(t));
					return (
						a === t
							? (c = Node.DOCUMENT_POSITION_CONTAINS)
							: s & Node.DOCUMENT_POSITION_CONTAINED_BY &&
								((a = T(r)[1]),
								a === null
									? (c = Node.DOCUMENT_POSITION_PRECEDING)
									: ((t = z(a).compareDocumentPosition(t)),
										(c =
											t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
												? Node.DOCUMENT_POSITION_FOLLOWING
												: Node.DOCUMENT_POSITION_PRECEDING))),
						(c |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
					);
				}
				((r = z(a[0])), (c = z(a[a.length - 1])));
				var d = E(this._fragmentFiber) ? r.parentElement : s;
				if (d == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
				((s = d.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_CONTAINED_BY),
					(d = d.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_CONTAINED_BY));
				var v = r.compareDocumentPosition(t),
					C = c.compareDocumentPosition(t),
					D = v & Node.DOCUMENT_POSITION_CONTAINED_BY || C & Node.DOCUMENT_POSITION_CONTAINED_BY;
				return (
					(C = s && d && v & Node.DOCUMENT_POSITION_FOLLOWING && C & Node.DOCUMENT_POSITION_PRECEDING),
					(r =
						(s && r === t) || (d && c === t) || D || C
							? Node.DOCUMENT_POSITION_CONTAINED_BY
							: (!s && r === t) || (!d && c === t)
								? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
								: v),
					r & Node.DOCUMENT_POSITION_DISCONNECTED ||
					r & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
					dx(r, this._fragmentFiber, a[0], a[a.length - 1], t)
						? r
						: Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
				);
			}));
		function dx(t, r, a, s, c) {
			var d = ra(c);
			if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
				if ((a = !!d))
					e: {
						for (; d !== null;) {
							if (d.tag === 7 && (d === r || d.alternate === r)) {
								a = !0;
								break e;
							}
							d = d.return;
						}
						a = !1;
					}
				return a;
			}
			if (t & Node.DOCUMENT_POSITION_CONTAINS) {
				if (d === null) return ((d = c.ownerDocument), c === d || c === d.documentElement || c === d.body);
				e: {
					for (d = r, r = w(r); d !== null;) {
						if (!((d.tag !== 5 && d.tag !== 3 && d.tag !== 27) || (d !== r && d.alternate !== r))) {
							d = !0;
							break e;
						}
						d = d.return;
					}
					d = !1;
				}
				return d;
			}
			return t & Node.DOCUMENT_POSITION_PRECEDING
				? ((r = !!d) &&
						!(r = d === a) &&
						((r = O(a, d, I)), r === null ? (r = !1) : (y(r, !0, q, d, a), (d = j), (j = null), (r = d !== null))),
					r)
				: t & Node.DOCUMENT_POSITION_FOLLOWING
					? ((r = !!d) &&
							!(r = d === s) &&
							((r = O(s, d, I)),
							r === null ? (r = !1) : (y(r, !0, N, d, s), (d = j), (A = j = null), (r = d !== null))),
						r)
					: !1;
		}
		function Zp(t, r) {
			var a = t.ownerDocument.createRange();
			(a.selectNodeContents(t),
				(t = a.getBoundingClientRect()),
				window.scrollTo(
					window.scrollX + t.left,
					r ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight,
				));
		}
		$n.prototype.scrollIntoView = function (t) {
			if (typeof t == "object") throw Error(u(566));
			var r = [];
			y(this._fragmentFiber.child, !1, Uh, r, void 0, void 0);
			var a = t !== !1;
			if (r.length === 0) {
				var s = T(this._fragmentFiber);
				if (((s = a ? s[1] || s[0] || w(this._fragmentFiber) : s[0] || s[1]), s === null)) return;
				if (s.tag === 6) {
					((t = z(s)), Zp(t, a));
					return;
				}
				if (((s = z(s)), s.nodeType !== 9)) {
					if (s.nodeType === 11) {
						((a = "host" in s ? s.host : null), a !== null && a.scrollIntoView(t));
						return;
					}
					s.scrollIntoView(t);
				}
			}
			for (s = a ? r.length - 1 : 0; s !== (a ? -1 : r.length);) {
				var c = r[s];
				(c.tag === 6 ? ((c = z(c)), Zp(c, a)) : z(c).scrollIntoView(t), (s += a ? -1 : 1));
			}
		};
		function hx(t, r) {
			return ((t = z(t)), Fp(t, r), !1);
		}
		function Fp(t, r) {
			((t.reactFragments ??= new Set()), t.reactFragments.add(r));
		}
		function Qp(t, r) {
			var a = r._eventListeners;
			if (a !== null)
				for (var s = 0; s < a.length; s++) {
					var c = a[s];
					t.addEventListener(c.type, c.attachedListener, Ro(c.optionsOrUseCapture));
				}
			t.nodeType !== 3 &&
				((a = r._observers),
				a !== null &&
					a.forEach(function (d) {
						for (var v = 0, C = 0; C < mr.length; C++) {
							var D = mr[C];
							(D.fragmentInstance !== r || D.observer !== d || D.instance !== t) && (mr[v++] = D);
						}
						((mr.length = v), d.observe(t));
					}),
				Fp(t, r));
		}
		function mx(t, r) {
			var a = r._eventListeners;
			if (a !== null)
				for (var s = 0; s < a.length; s++) {
					var c = a[s];
					t.removeEventListener(c.type, c.attachedListener, Ro(c.optionsOrUseCapture));
				}
			t.nodeType !== 3 &&
				((a = r._observers),
				a !== null &&
					a.forEach(function (d) {
						typeof d.rootMargin == "string" ? cx(r, d, t) : d.unobserve(t);
					}),
				t.reactFragments != null && t.reactFragments.delete(r));
		}
		function Bh(t) {
			var r = t.firstChild;
			for (r && r.nodeType === 10 && (r = r.nextSibling); r;) {
				var a = r;
				switch (((r = r.nextSibling), a.nodeName)) {
					case "HTML":
					case "HEAD":
					case "BODY":
						(Bh(a), Fu(a));
						continue;
					case "SCRIPT":
					case "STYLE":
						continue;
					case "LINK":
						if (a.rel.toLowerCase() === "stylesheet") continue;
				}
				t.removeChild(a);
			}
		}
		function gx(t, r, a, s) {
			for (; t.nodeType === 1;) {
				var c = a;
				if (t.nodeName.toLowerCase() !== r.toLowerCase()) {
					if (!s && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
				} else if (s) {
					if (!t[us])
						switch (r) {
							case "meta":
								if (!t.hasAttribute("itemprop")) break;
								return t;
							case "link":
								if (((d = t.getAttribute("rel")), d === "stylesheet" && t.hasAttribute("data-precedence"))) break;
								if (
									d !== c.rel ||
									t.getAttribute("href") !== (c.href == null || c.href === "" ? null : c.href) ||
									t.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin) ||
									t.getAttribute("title") !== (c.title == null ? null : c.title)
								)
									break;
								return t;
							case "style":
								if (t.hasAttribute("data-precedence")) break;
								return t;
							case "script":
								if (
									((d = t.getAttribute("src")),
									(d !== (c.src == null ? null : c.src) ||
										t.getAttribute("type") !== (c.type == null ? null : c.type) ||
										t.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin)) &&
										d &&
										t.hasAttribute("async") &&
										!t.hasAttribute("itemprop"))
								)
									break;
								return t;
							default:
								return t;
						}
				} else if (r === "input" && t.type === "hidden") {
					var d = c.name == null ? null : "" + c.name;
					if (c.type === "hidden" && t.getAttribute("name") === d) return t;
				} else return t;
				if (((t = nr(t.nextSibling)), t === null)) break;
			}
			return null;
		}
		function vx(t, r, a) {
			if (r === "") return null;
			for (; t.nodeType !== 3;)
				if (
					((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a) ||
					((t = nr(t.nextSibling)), t === null)
				)
					return null;
			return t;
		}
		function Yp(t, r) {
			for (; t.nodeType !== 8;)
				if (
					((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !r) ||
					((t = nr(t.nextSibling)), t === null)
				)
					return null;
			return t;
		}
		function Ph(t) {
			return t.data === "$?" || t.data === "$~";
		}
		function $h(t) {
			return t.data === "$!" || (t.data === "$?" && t.ownerDocument.readyState !== "loading");
		}
		function yx(t, r) {
			var a = t.ownerDocument;
			if (t.data === "$~") t._reactRetry = r;
			else if (t.data !== "$?" || a.readyState !== "loading") r();
			else {
				var s = function () {
					(r(), a.removeEventListener("DOMContentLoaded", s));
				};
				(a.addEventListener("DOMContentLoaded", s), (t._reactRetry = s));
			}
		}
		function nr(t) {
			for (; t != null; t = t.nextSibling) {
				var r = t.nodeType;
				if (r === 1 || r === 3) break;
				if (r === 8) {
					if (
						((r = t.data), r === "$" || r === "$!" || r === "$?" || r === "$~" || r === "&" || r === "F!" || r === "F")
					)
						break;
					if (r === "/$" || r === "/&") return null;
				}
			}
			return t;
		}
		var Hh = null;
		function Kp(t) {
			t = t.nextSibling;
			for (var r = 0; t;) {
				if (t.nodeType === 8) {
					var a = t.data;
					if (a === "/$" || a === "/&") {
						if (r === 0) return nr(t.nextSibling);
						r--;
					} else (a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&") || r++;
				}
				t = t.nextSibling;
			}
			return null;
		}
		function Gp(t) {
			t = t.previousSibling;
			for (var r = 0; t;) {
				if (t.nodeType === 8) {
					var a = t.data;
					if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
						if (r === 0) return t;
						r--;
					} else (a !== "/$" && a !== "/&") || r++;
				}
				t = t.previousSibling;
			}
			return null;
		}
		function px(t, r) {
			function a() {
				s = !0;
			}
			if (t.ownerDocument.activeElement === t) return !0;
			var s = !1;
			try {
				(t.ownerDocument.addEventListener("focus", a, !0), (t.focus || HTMLElement.prototype.focus).call(t, r));
			} finally {
				t.ownerDocument.removeEventListener("focus", a, !0);
			}
			return s;
		}
		function bx(t) {
			kp(function () {
				kp(function (r) {
					return t(r);
				});
			});
		}
		function Xp(t, r, a) {
			switch (((r = Hs(a)), t)) {
				case "html":
					if (((t = r.documentElement), !t)) throw Error(u(452));
					return t;
				case "head":
					if (((t = r.head), !t)) throw Error(u(453));
					return t;
				case "body":
					if (((t = r.body), !t)) throw Error(u(454));
					return t;
				default:
					throw Error(u(451));
			}
		}
		function Jp(t, r, a) {
			for (var s in a) {
				var c = a[s];
				a.hasOwnProperty(s) && c != null && st(t, r, s, null, YT, c);
			}
			(a.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === wr && (t.onclick = null), Fu(t));
		}
		function Zh(t) {
			for (var r = t.attributes; r.length;) t.removeAttributeNode(r[0]);
			Fu(t);
		}
		var rr = new Map(),
			Wp = new Set();
		function Zs(t) {
			if (typeof t.getRootNode == "function") {
				var r = t.getRootNode();
				if (r.nodeType === 9 || r.nodeType === 11) return r;
			}
			return t.nodeType === 9 ? t : t.ownerDocument;
		}
		var ti = ve.d;
		ve.d = { f: Sx, r: wx, D: Ex, C: _x, L: Cx, m: Tx, X: Ox, S: xx, M: Ax };
		function Sx() {
			var t = ti.f(),
				r = Kl();
			return t || r;
		}
		function wx(t) {
			var r = Qa(t);
			r !== null && r.tag === 5 && r.type === "form" ? n0(r) : ti.r(t);
		}
		var No = typeof document > "u" ? null : document;
		function eb(t, r, a) {
			var s = No;
			if (s && typeof r == "string" && r) {
				var c = Yn(r);
				((c = 'link[rel="' + t + '"][href="' + c + '"]'),
					typeof a == "string" && (c += '[crossorigin="' + a + '"]'),
					Wp.has(c) ||
						(Wp.add(c),
						(t = { rel: t, crossOrigin: a, href: r }),
						s.querySelector(c) === null &&
							((r = s.createElement("link")), un(r, "link", t), Kt(r), s.head.appendChild(r))));
			}
		}
		function Ex(t) {
			(ti.D(t), eb("dns-prefetch", t, null));
		}
		function _x(t, r) {
			(ti.C(t, r), eb("preconnect", t, r));
		}
		function Cx(t, r, a) {
			ti.L(t, r, a);
			var s = No;
			if (s && t && r) {
				var c = 'link[rel="preload"][as="' + Yn(r) + '"]';
				r === "image" && a && a.imageSrcSet
					? ((c += '[imagesrcset="' + Yn(a.imageSrcSet) + '"]'),
						typeof a.imageSizes == "string" && (c += '[imagesizes="' + Yn(a.imageSizes) + '"]'))
					: (c += '[href="' + Yn(t) + '"]');
				var d = c;
				switch (r) {
					case "style":
						d = Mo(t);
						break;
					case "script":
						d = Do(t);
				}
				if (!(
					rr.has(d) ||
					((t = L({ rel: "preload", href: r === "image" && a && a.imageSrcSet ? void 0 : t, as: r }, a)),
					rr.set(d, t),
					s.querySelector(c) !== null ||
						(r === "style" && s.querySelector(Fs(d))) ||
						(r === "script" && s.querySelector(Qs(d))))
				)) {
					var v = s.createElement("link");
					(un(v, "link", t),
						r === "style" &&
							((v[Zu] = !0),
							(v.onload = v.onerror =
								function () {
									mv(v);
								})),
						Kt(v),
						s.head.appendChild(v));
				}
			}
		}
		function Tx(t, r) {
			ti.m(t, r);
			var a = No;
			if (a && t) {
				var s = r && typeof r.as == "string" ? r.as : "script",
					c = 'link[rel="modulepreload"][as="' + Yn(s) + '"][href="' + Yn(t) + '"]',
					d = c;
				switch (s) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script":
						d = Do(t);
				}
				if (!rr.has(d) && ((t = L({ rel: "modulepreload", href: t }, r)), rr.set(d, t), a.querySelector(c) === null)) {
					switch (s) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script":
							if (a.querySelector(Qs(d))) return;
					}
					((s = a.createElement("link")), un(s, "link", t), Kt(s), a.head.appendChild(s));
				}
			}
		}
		function xx(t, r, a) {
			ti.S(t, r, a);
			var s = No;
			if (s && t) {
				var c = Ya(s).hoistableStyles,
					d = Mo(t);
				r = r || "default";
				var v = c.get(d);
				if (!v) {
					var C = { loading: 0, preload: null };
					if ((v = s.querySelector(Fs(d)))) C.loading = 5;
					else {
						((t = L({ rel: "stylesheet", href: t, "data-precedence": r }, a)), (a = rr.get(d)) && Fh(t, a));
						var D = (v = s.createElement("link"));
						(Kt(D),
							un(D, "link", t),
							(D._p = new Promise(function (Q, J) {
								((D.onload = Q), (D.onerror = J));
							})),
							D.addEventListener("load", function () {
								C.loading |= 1;
							}),
							D.addEventListener("error", function () {
								C.loading |= 2;
							}),
							(C.loading |= 4),
							nc(v, r, s));
					}
					((v = { type: "stylesheet", instance: v, count: 1, state: C }), c.set(d, v));
				}
			}
		}
		function Ox(t, r) {
			ti.X(t, r);
			var a = No;
			if (a && t) {
				var s = Ya(a).hoistableScripts,
					c = Do(t),
					d = s.get(c);
				d ||
					((d = a.querySelector(Qs(c))),
					d ||
						((t = L({ src: t, async: !0 }, r)),
						(r = rr.get(c)) && Qh(t, r),
						(d = a.createElement("script")),
						Kt(d),
						un(d, "link", t),
						a.head.appendChild(d)),
					(d = { type: "script", instance: d, count: 1, state: null }),
					s.set(c, d));
			}
		}
		function Ax(t, r) {
			ti.M(t, r);
			var a = No;
			if (a && t) {
				var s = Ya(a).hoistableScripts,
					c = Do(t),
					d = s.get(c);
				d ||
					((d = a.querySelector(Qs(c))),
					d ||
						((t = L({ src: t, async: !0, type: "module" }, r)),
						(r = rr.get(c)) && Qh(t, r),
						(d = a.createElement("script")),
						Kt(d),
						un(d, "link", t),
						a.head.appendChild(d)),
					(d = { type: "script", instance: d, count: 1, state: null }),
					s.set(c, d));
			}
		}
		function tb(t, r, a, s) {
			var c = (c = At.current) ? Zs(c) : null;
			if (!c) throw Error(u(446));
			switch (t) {
				case "meta":
				case "title":
					return null;
				case "style":
					return typeof a.precedence == "string" && typeof a.href == "string"
						? ((a = Mo(a.href)),
							(r = Ya(c).hoistableStyles),
							(s = r.get(a)),
							s || ((s = { type: "style", instance: null, count: 0, state: null }), r.set(a, s)),
							s)
						: { type: "void", instance: null, count: 0, state: null };
				case "link":
					if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
						t = Mo(a.href);
						var d = Ya(c).hoistableStyles,
							v = d.get(t);
						if (
							(v ||
								((c = c.ownerDocument || c),
								(v = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }),
								d.set(t, v),
								(d = c.querySelector(Fs(t)))
									? d._p || ((v.instance = d), (v.state.loading = 5))
									: ((d = rr.get(t)),
										d ||
											((d = {
												rel: "preload",
												as: "style",
												href: a.href,
												crossOrigin: a.crossOrigin,
												integrity: a.integrity,
												media: a.media,
												hrefLang: a.hrefLang,
												referrerPolicy: a.referrerPolicy,
											}),
											rr.set(t, d)),
										Rx(c, t, d, v.state))),
							r && s === null)
						)
							throw Error(u(528, ""));
						return v;
					}
					if (r && s !== null) throw Error(u(529, ""));
					return null;
				case "script":
					return (
						(r = a.async),
						(a = a.src),
						typeof a == "string" && r && typeof r != "function" && typeof r != "symbol"
							? ((a = Do(a)),
								(r = Ya(c).hoistableScripts),
								(s = r.get(a)),
								s || ((s = { type: "script", instance: null, count: 0, state: null }), r.set(a, s)),
								s)
							: { type: "void", instance: null, count: 0, state: null }
					);
				default:
					throw Error(u(444, t));
			}
		}
		function Mo(t) {
			return 'href="' + Yn(t) + '"';
		}
		function Fs(t) {
			return 'link[rel="stylesheet"][' + t + "]";
		}
		function nb(t) {
			return L({}, t, { "data-precedence": t.precedence, precedence: null });
		}
		function Rx(t, r, a, s) {
			if ((r = t.querySelector('link[rel="preload"][as="style"][' + r + "]"))) {
				if (r[Zu] !== !0) {
					s.loading = 1;
					return;
				}
			} else
				((r = t.createElement("link")),
					(r[Zu] = !0),
					(r.onload = r.onerror = mv.bind(null, r)),
					un(r, "link", a),
					Kt(r),
					t.head.appendChild(r));
			((s.preload = r),
				r.addEventListener("load", function () {
					return (s.loading |= 1);
				}),
				r.addEventListener("error", function () {
					return (s.loading |= 2);
				}));
		}
		function Do(t) {
			return '[src="' + Yn(t) + '"]';
		}
		function Qs(t) {
			return "script[async]" + t;
		}
		function rb(t, r, a) {
			if ((r.count++, r.instance === null))
				switch (r.type) {
					case "style":
						var s = t.querySelector('style[data-href~="' + Yn(a.href) + '"]');
						if (s) return ((r.instance = s), Kt(s), s);
						var c = L({}, a, { "data-href": a.href, "data-precedence": a.precedence, href: null, precedence: null });
						return (
							(s = (t.ownerDocument || t).createElement("style")),
							Kt(s),
							un(s, "style", c),
							nc(s, a.precedence, t),
							(r.instance = s)
						);
					case "stylesheet":
						c = Mo(a.href);
						var d = t.querySelector(Fs(c));
						if (d) return ((r.state.loading |= 4), (r.instance = d), Kt(d), d);
						((s = nb(a)), (c = rr.get(c)) && Fh(s, c), (d = (t.ownerDocument || t).createElement("link")), Kt(d));
						var v = d;
						return (
							(v._p = new Promise(function (C, D) {
								((v.onload = C), (v.onerror = D));
							})),
							un(d, "link", s),
							(r.state.loading |= 4),
							nc(d, a.precedence, t),
							(r.instance = d)
						);
					case "script":
						return (
							(d = Do(a.src)),
							(c = t.querySelector(Qs(d)))
								? ((r.instance = c), Kt(c), c)
								: ((s = a),
									(c = rr.get(d)) && ((s = L({}, a)), Qh(s, c)),
									(t = t.ownerDocument || t),
									(c = t.createElement("script")),
									Kt(c),
									un(c, "link", s),
									t.head.appendChild(c),
									(r.instance = c))
						);
					case "void":
						return null;
					default:
						throw Error(u(443, r.type));
				}
			else
				r.type === "stylesheet" &&
					(r.state.loading & 4) === 0 &&
					((s = r.instance), (r.state.loading |= 4), nc(s, a.precedence, t));
			return r.instance;
		}
		function nc(t, r, a) {
			for (
				var s = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),
					c = s.length ? s[s.length - 1] : null,
					d = c,
					v = 0;
				v < s.length;
				v++
			) {
				var C = s[v];
				if (C.dataset.precedence === r) d = C;
				else if (d !== c) break;
			}
			d
				? d.parentNode.insertBefore(t, d.nextSibling)
				: ((r = a.nodeType === 9 ? a.head : a), r.insertBefore(t, r.firstChild));
		}
		function Fh(t, r) {
			((t.crossOrigin ??= r.crossOrigin), (t.referrerPolicy ??= r.referrerPolicy), (t.title ??= r.title));
		}
		function Qh(t, r) {
			((t.crossOrigin ??= r.crossOrigin), (t.referrerPolicy ??= r.referrerPolicy), (t.integrity ??= r.integrity));
		}
		var rc = null;
		function ib(t, r, a) {
			if (rc === null) {
				var s = new Map(),
					c = (rc = new Map());
				c.set(a, s);
			} else ((c = rc), (s = c.get(a)), s || ((s = new Map()), c.set(a, s)));
			if (s.has(t)) return s;
			for (s.set(t, null), a = a.getElementsByTagName(t), c = 0; c < a.length; c++) {
				var d = a[c];
				if (
					!(d[us] || d[nn] || (t === "link" && d.getAttribute("rel") === "stylesheet")) &&
					d.namespaceURI !== "http://www.w3.org/2000/svg"
				) {
					var v = d.getAttribute(r) || "";
					v = t + v;
					var C = s.get(v);
					C ? C.push(d) : s.set(v, [d]);
				}
			}
			return s;
		}
		function Yh(t, r, a) {
			((t = t.ownerDocument || t), t.head.insertBefore(a, r === "title" ? t.querySelector("head > title") : null));
		}
		function Nx(t, r, a) {
			if (a === 1 || r.itemProp != null) return !1;
			switch (t) {
				case "meta":
				case "title":
					return !0;
				case "style":
					if (typeof r.precedence != "string" || typeof r.href != "string" || r.href === "") break;
					return !0;
				case "link":
					if (typeof r.rel != "string" || typeof r.href != "string" || r.href === "" || r.onLoad || r.onError) break;
					switch (r.rel) {
						case "stylesheet":
							return ((t = r.disabled), typeof r.precedence == "string" && t == null);
						default:
							return !0;
					}
				case "script":
					if (
						r.async &&
						typeof r.async != "function" &&
						typeof r.async != "symbol" &&
						!r.onLoad &&
						!r.onError &&
						r.src &&
						typeof r.src == "string"
					)
						return !0;
			}
			return !1;
		}
		function ab(t, r) {
			return t === "img" && r.src != null && r.src !== "" && r.onLoad == null && r.loading !== "lazy";
		}
		function ob(t) {
			return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
		}
		function sb(t) {
			return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
		}
		function ub(t, r) {
			typeof r.decode == "function" &&
				(t.imgCount++,
				r.complete || ((t.imgBytes += sb(r)), t.suspenseyImages.push(r)),
				(t = zx.bind(t)),
				r.decode().then(t, t));
		}
		function Mx(t, r, a, s) {
			if (
				a.type === "stylesheet" &&
				(typeof s.media != "string" || matchMedia(s.media).matches !== !1) &&
				(a.state.loading & 4) === 0
			) {
				if (a.instance === null) {
					var c = Mo(s.href),
						d = r.querySelector(Fs(c));
					if (d) {
						((r = d._p),
							r !== null &&
								typeof r == "object" &&
								typeof r.then == "function" &&
								(t.count++, (t = Ys.bind(t)), r.then(t, t)),
							(a.state.loading |= 4),
							(a.instance = d),
							Kt(d));
						return;
					}
					((d = r.ownerDocument || r), (s = nb(s)), (c = rr.get(c)) && Fh(s, c), (d = d.createElement("link")), Kt(d));
					var v = d;
					((v._p = new Promise(function (C, D) {
						((v.onload = C), (v.onerror = D));
					})),
						un(d, "link", s),
						(a.instance = d));
				}
				(t.stylesheets === null && (t.stylesheets = new Map()),
					t.stylesheets.set(a, r),
					(r = a.state.preload) &&
						(a.state.loading & 3) === 0 &&
						(t.count++, (a = Ys.bind(t)), r.addEventListener("load", a), r.addEventListener("error", a)));
			}
		}
		var ic = 0;
		function Dx(t, r) {
			return (
				t.stylesheets && t.count === 0 && oc(t, t.stylesheets),
				0 < t.count || 0 < t.imgCount
					? function (a) {
							var s = setTimeout(function () {
								if ((t.stylesheets && oc(t, t.stylesheets), t.unsuspend)) {
									var d = t.unsuspend;
									((t.unsuspend = null), d());
								}
							}, 6e4 + r);
							0 < t.imgBytes && ic === 0 && (ic = 62500 * GT());
							var c = setTimeout(
								function () {
									if (
										((t.waitingForImages = !1), t.count === 0 && (t.stylesheets && oc(t, t.stylesheets), t.unsuspend))
									) {
										var d = t.unsuspend;
										((t.unsuspend = null), d());
									}
								},
								(t.imgBytes > ic ? 50 : 800) + r,
							);
							return (
								(t.unsuspend = a),
								function () {
									((t.unsuspend = null), clearTimeout(s), clearTimeout(c));
								}
							);
						}
					: null
			);
		}
		function lb(t) {
			if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
				if (t.stylesheets) oc(t, t.stylesheets);
				else if (t.unsuspend) {
					var r = t.unsuspend;
					((t.unsuspend = null), r());
				}
			}
		}
		function Ys() {
			(this.count--, lb(this));
		}
		function zx() {
			(this.imgCount--, lb(this));
		}
		var ac = null;
		function oc(t, r) {
			((t.stylesheets = null),
				t.unsuspend !== null && (t.count++, (ac = new Map()), r.forEach(Ix, t), (ac = null), Ys.call(t)));
		}
		function Ix(t, r) {
			if (!(r.state.loading & 4)) {
				var a = ac.get(t);
				if (a) var s = a.get(null);
				else {
					((a = new Map()), ac.set(t, a));
					for (var c = t.querySelectorAll("link[data-precedence],style[data-precedence]"), d = 0; d < c.length; d++) {
						var v = c[d];
						(v.nodeName === "LINK" || v.getAttribute("media") !== "not all") &&
							(a.set(v.dataset.precedence, v), (s = v));
					}
					s && a.set(null, s);
				}
				((c = r.instance),
					(v = c.getAttribute("data-precedence")),
					(d = a.get(v) || s),
					d === s && a.set(null, c),
					a.set(v, c),
					this.count++,
					(s = Ys.bind(this)),
					c.addEventListener("load", s),
					c.addEventListener("error", s),
					d
						? d.parentNode.insertBefore(c, d.nextSibling)
						: ((t = t.nodeType === 9 ? t.head : t), t.insertBefore(c, t.firstChild)),
					(r.state.loading |= 4));
			}
		}
		var zo = { $$typeof: V, Provider: null, Consumer: null, _currentValue: Ge, _currentValue2: Ge, _threadCount: 0 };
		function kx(t, r, a, s, c, d, v, C, D) {
			((this.tag = 1),
				(this.containerInfo = t),
				(this.pingCache = this.current = this.pendingChildren = null),
				(this.timeoutHandle = -1),
				(this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null),
				(this.callbackPriority = 0),
				(this.expirationTimes = Nf(-1)),
				(this.entangledLanes =
					this.shellSuspendCounter =
					this.errorRecoveryDisabledLanes =
					this.expiredLanes =
					this.warmLanes =
					this.pingedLanes =
					this.suspendedLanes =
					this.pendingLanes =
						0),
				(this.entanglements = Nf(0)),
				(this.hiddenUpdates = Nf(null)),
				(this.identifierPrefix = s),
				(this.onUncaughtError = c),
				(this.onCaughtError = d),
				(this.onRecoverableError = v),
				(this.pooledCache = null),
				(this.pooledCacheLanes = 0),
				(this.formState = D),
				(this.transitionTypes = null),
				(this.incompleteTransitions = new Map()));
		}
		function jx(t, r, a, s, c, d, v, C, D, Q, J, oe) {
			return (
				(t = new kx(t, r, a, v, D, Q, J, oe, C)),
				(r = 1),
				d === !0 && (r |= 24),
				(d = Tn(3, null, null, r)),
				(t.current = d),
				(d.stateNode = t),
				(r = cd()),
				r.refCount++,
				(t.pooledCache = r),
				r.refCount++,
				(d.memoizedState = { element: s, isDehydrated: a, cache: r }),
				md(d),
				t
			);
		}
		function qx(t) {
			return t ? ((t = io), t) : io;
		}
		function cb(t, r, a, s, c, d) {
			((c = qx(c)),
				s.context === null ? (s.context = c) : (s.pendingContext = c),
				(s = pa(r)),
				(s.payload = { element: a }),
				(d = d === void 0 ? null : d),
				d !== null && (s.callback = d),
				(a = ba(t, s, r)),
				a !== null && (Rn(a, t, r), Ts(a, t, r)));
		}
		function fb(t, r) {
			if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
				var a = t.retryLane;
				t.retryLane = a !== 0 && a < r ? a : r;
			}
		}
		function Kh(t, r) {
			(fb(t, r), (t = t.alternate) && fb(t, r));
		}
		function db(t) {
			if (t.tag === 13 || t.tag === 31) {
				var r = sa(t, 67108864);
				(r !== null && Rn(r, t, 67108864), Kh(t, 67108864));
			}
		}
		function hb(t) {
			if (t.tag === 13 || t.tag === 31) {
				var r = tr();
				r = lv(r);
				var a = sa(t, r);
				(a !== null && Rn(a, t, r), Kh(t, r));
			}
		}
		var Io = !0;
		function Lx(t, r, a, s) {
			var c = ce.T;
			ce.T = null;
			var d = ve.p;
			try {
				((ve.p = 2), Gh(t, r, a, s));
			} finally {
				((ve.p = d), (ce.T = c));
			}
		}
		function Ux(t, r, a, s) {
			var c = ce.T;
			ce.T = null;
			var d = ve.p;
			try {
				((ve.p = 8), Gh(t, r, a, s));
			} finally {
				((ve.p = d), (ce.T = c));
			}
		}
		function Gh(t, r, a, s) {
			if (Io) {
				var c = Xh(s);
				if (c === null) (Mh(t, r, s, sc, a), gb(t, s));
				else if (Bx(c, t, r, a, s)) s.stopPropagation();
				else if ((gb(t, s), r & 4 && -1 < Vx.indexOf(t))) {
					for (; c !== null;) {
						var d = Qa(c);
						if (d !== null)
							switch (d.tag) {
								case 3:
									if (((d = d.stateNode), d.current.memoizedState.isDehydrated)) {
										var v = na(d.pendingLanes);
										if (v !== 0) {
											var C = d;
											for (C.pendingLanes |= 2, C.entangledLanes |= 2; v;) {
												var D = 1 << (31 - Me(v));
												((C.entanglements[1] |= D), (v &= ~D));
											}
											(ei(d), (tt & 6) === 0 && ((Fl = tn() + 500), Bs(0, !1)));
										}
									}
									break;
								case 31:
								case 13:
									((C = sa(d, 2)), C !== null && Rn(C, d, 2), Kl(), Kh(d, 2));
							}
						if (((d = Xh(s)), d === null && Mh(t, r, s, sc, a), d === c)) break;
						c = d;
					}
					c !== null && s.stopPropagation();
				} else Mh(t, r, s, null, a);
			}
		}
		function Xh(t) {
			return ((t = qf(t)), Jh(t));
		}
		var sc = null;
		function Jh(t) {
			if (((sc = null), (t = ra(t)), t !== null)) {
				var r = f(t);
				if (r === null) t = null;
				else {
					var a = r.tag;
					if (a === 13) {
						if (((t = h(r)), t !== null)) return t;
						t = null;
					} else if (a === 31) {
						if (((t = m(r)), t !== null)) return t;
						t = null;
					} else if (a === 3) {
						if (r.stateNode.current.memoizedState.isDehydrated) return r.tag === 3 ? r.stateNode.containerInfo : null;
						t = null;
					} else r !== t && (t = null);
				}
			}
			return ((sc = t), null);
		}
		function mb(t) {
			switch (t) {
				case "beforetoggle":
				case "cancel":
				case "click":
				case "close":
				case "contextmenu":
				case "copy":
				case "cut":
				case "auxclick":
				case "dblclick":
				case "dragend":
				case "dragstart":
				case "drop":
				case "focusin":
				case "focusout":
				case "input":
				case "invalid":
				case "keydown":
				case "keypress":
				case "keyup":
				case "mousedown":
				case "mouseup":
				case "paste":
				case "pause":
				case "play":
				case "pointercancel":
				case "pointerdown":
				case "pointerup":
				case "ratechange":
				case "reset":
				case "seeked":
				case "submit":
				case "toggle":
				case "touchcancel":
				case "touchend":
				case "touchstart":
				case "volumechange":
				case "change":
				case "selectionchange":
				case "textInput":
				case "compositionstart":
				case "compositionend":
				case "compositionupdate":
				case "beforeblur":
				case "afterblur":
				case "beforeinput":
				case "blur":
				case "fullscreenchange":
				case "fullscreenerror":
				case "focus":
				case "hashchange":
				case "popstate":
				case "select":
				case "selectstart":
					return 2;
				case "drag":
				case "dragenter":
				case "dragexit":
				case "dragleave":
				case "dragover":
				case "mousemove":
				case "mouseout":
				case "mouseover":
				case "pointermove":
				case "pointerout":
				case "pointerover":
				case "resize":
				case "scroll":
				case "touchmove":
				case "wheel":
				case "mouseenter":
				case "mouseleave":
				case "pointerenter":
				case "pointerleave":
					return 8;
				case "message":
					switch (de()) {
						case Be:
							return 2;
						case Rt:
							return 8;
						case ft:
						case pn:
							return 32;
						case mn:
							return 268435456;
						default:
							return 32;
					}
				default:
					return 32;
			}
		}
		var Wh = !1,
			ki = null,
			ji = null,
			qi = null,
			Ks = new Map(),
			Gs = new Map(),
			Li = [],
			Vx =
				"mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
					" ",
				);
		function gb(t, r) {
			switch (t) {
				case "focusin":
				case "focusout":
					ki = null;
					break;
				case "dragenter":
				case "dragleave":
					ji = null;
					break;
				case "mouseover":
				case "mouseout":
					qi = null;
					break;
				case "pointerover":
				case "pointerout":
					Ks.delete(r.pointerId);
					break;
				case "gotpointercapture":
				case "lostpointercapture":
					Gs.delete(r.pointerId);
			}
		}
		function Xs(t, r, a, s, c, d) {
			return t === null || t.nativeEvent !== d
				? ((t = { blockedOn: r, domEventName: a, eventSystemFlags: s, nativeEvent: d, targetContainers: [c] }),
					r !== null && ((r = Qa(r)), r !== null && db(r)),
					t)
				: ((t.eventSystemFlags |= s), (r = t.targetContainers), c !== null && r.indexOf(c) === -1 && r.push(c), t);
		}
		function Bx(t, r, a, s, c) {
			switch (r) {
				case "focusin":
					return ((ki = Xs(ki, t, r, a, s, c)), !0);
				case "dragenter":
					return ((ji = Xs(ji, t, r, a, s, c)), !0);
				case "mouseover":
					return ((qi = Xs(qi, t, r, a, s, c)), !0);
				case "pointerover":
					var d = c.pointerId;
					return (Ks.set(d, Xs(Ks.get(d) || null, t, r, a, s, c)), !0);
				case "gotpointercapture":
					return ((d = c.pointerId), Gs.set(d, Xs(Gs.get(d) || null, t, r, a, s, c)), !0);
			}
			return !1;
		}
		function vb(t) {
			var r = ra(t.target);
			if (r !== null) {
				var a = f(r);
				if (a !== null) {
					if (((r = a.tag), r === 13)) {
						if (((r = h(a)), r !== null)) {
							((t.blockedOn = r),
								fv(t.priority, function () {
									hb(a);
								}));
							return;
						}
					} else if (r === 31) {
						if (((r = m(a)), r !== null)) {
							((t.blockedOn = r),
								fv(t.priority, function () {
									hb(a);
								}));
							return;
						}
					} else if (r === 3 && a.stateNode.current.memoizedState.isDehydrated) {
						t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
						return;
					}
				}
			}
			t.blockedOn = null;
		}
		function uc(t) {
			if (t.blockedOn !== null) return !1;
			for (var r = t.targetContainers; 0 < r.length;) {
				var a = Xh(t.nativeEvent);
				if (a === null) {
					a = t.nativeEvent;
					var s = new a.constructor(a.type, a);
					((jf = s), a.target.dispatchEvent(s), (jf = null));
				} else return ((r = Qa(a)), r !== null && db(r), (t.blockedOn = a), !1);
				r.shift();
			}
			return !0;
		}
		function yb(t, r, a) {
			uc(t) && a.delete(r);
		}
		function Px() {
			((Wh = !1),
				ki !== null && uc(ki) && (ki = null),
				ji !== null && uc(ji) && (ji = null),
				qi !== null && uc(qi) && (qi = null),
				Ks.forEach(yb),
				Gs.forEach(yb));
		}
		function lc(t, r) {
			t.blockedOn === r &&
				((t.blockedOn = null), Wh || ((Wh = !0), n.unstable_scheduleCallback(n.unstable_NormalPriority, Px)));
		}
		var cc = null;
		function pb(t) {
			cc !== t &&
				((cc = t),
				n.unstable_scheduleCallback(n.unstable_NormalPriority, function () {
					cc === t && (cc = null);
					for (var r = 0; r < t.length; r += 3) {
						var a = t[r],
							s = t[r + 1],
							c = t[r + 2];
						if (typeof s != "function") {
							if (Jh(s || a) === null) continue;
							break;
						}
						var d = Qa(a);
						d !== null &&
							(t.splice(r, 3), (r -= 3), kd(d, { pending: !0, data: c, method: a.method, action: s }, s, c));
					}
				}));
		}
		function ko(t) {
			function r(D) {
				return lc(D, t);
			}
			(ki !== null && lc(ki, t), ji !== null && lc(ji, t), qi !== null && lc(qi, t), Ks.forEach(r), Gs.forEach(r));
			for (var a = 0; a < Li.length; a++) {
				var s = Li[a];
				s.blockedOn === t && (s.blockedOn = null);
			}
			for (; 0 < Li.length && ((a = Li[0]), a.blockedOn === null);) (vb(a), a.blockedOn === null && Li.shift());
			if (((a = (t.ownerDocument || t).$$reactFormReplay), a != null))
				for (s = 0; s < a.length; s += 3) {
					var c = a[s],
						d = a[s + 1],
						v = c[Cn] || null;
					if (typeof d == "function") v || pb(a);
					else if (v) {
						var C = null;
						if (d && d.hasAttribute("formAction")) {
							if (((c = d), (v = d[Cn] || null))) C = v.formAction;
							else if (Jh(c) !== null) continue;
						} else C = v.action;
						(typeof C == "function" ? (a[s + 1] = C) : (a.splice(s, 3), (s -= 3)), pb(a));
					}
				}
		}
		function $x() {
			function t(d) {
				d.canIntercept &&
					d.info === "react-transition" &&
					d.intercept({
						handler: function () {
							return new Promise(function (v) {
								return (c = v);
							});
						},
						focusReset: "manual",
						scroll: "manual",
					});
			}
			function r() {
				(c !== null && (c(), (c = null)), s || setTimeout(a, 20));
			}
			function a() {
				if (!s && !navigation.transition) {
					var d = navigation.currentEntry;
					d &&
						d.url != null &&
						navigation.navigate(d.url, { state: d.getState(), info: "react-transition", history: "replace" });
				}
			}
			if (typeof navigation == "object") {
				var s = !1,
					c = null;
				return (
					navigation.addEventListener("navigate", t),
					navigation.addEventListener("navigatesuccess", r),
					navigation.addEventListener("navigateerror", r),
					setTimeout(a, 100),
					function () {
						((s = !0),
							navigation.removeEventListener("navigate", t),
							navigation.removeEventListener("navigatesuccess", r),
							navigation.removeEventListener("navigateerror", r),
							c !== null && (c(), (c = null)));
					}
				);
			}
		}
		function em(t) {
			this._internalRoot = t;
		}
		((tm.prototype.render = em.prototype.render =
			function (t) {
				var r = this._internalRoot;
				if (r === null) throw Error(u(409));
				var a = r.current;
				cb(a, tr(), t, r, null, null);
			}),
			(tm.prototype.unmount = em.prototype.unmount =
				function () {
					var t = this._internalRoot;
					if (t !== null) {
						this._internalRoot = null;
						var r = t.containerInfo;
						(cb(t.current, 2, null, t, null, null), Kl(), (r[ss] = null));
					}
				}));
		function tm(t) {
			this._internalRoot = t;
		}
		tm.prototype.unstable_scheduleHydration = function (t) {
			if (t) {
				var r = cv();
				t = { blockedOn: null, target: t, priority: r };
				for (var a = 0; a < Li.length && r !== 0 && r < Li[a].priority; a++);
				(Li.splice(a, 0, t), a === 0 && vb(t));
			}
		};
		var bb = i.version;
		if (bb !== "19.3.1") throw Error(u(527, bb, "19.3.1"));
		ve.findDOMNode = function (t) {
			var r = t._reactInternals;
			if (r === void 0)
				throw typeof t.render == "function" ? Error(u(188)) : ((t = Object.keys(t).join(",")), Error(u(268, t)));
			return ((t = p(r)), (t = t !== null ? b(t) : null), (t = t === null ? null : t.stateNode), t);
		};
		var Hx = {
			bundleType: 0,
			version: "19.3.1",
			rendererPackageName: "react-dom",
			currentDispatcherRef: ce,
			reconcilerVersion: "19.3.1",
		};
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
			var fc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
			if (!fc.isDisabled && fc.supportsFiber)
				try {
					((Oe = fc.inject(Hx)), (ze = fc));
				} catch {}
		}
		e.createRoot = function (t, r) {
			if (!l(t)) throw Error(u(299));
			var a = !1,
				s = "",
				c = yT,
				d = pT,
				v = bT;
			return (
				r != null &&
					(r.unstable_strictMode === !0 && (a = !0),
					r.identifierPrefix !== void 0 && (s = r.identifierPrefix),
					r.onUncaughtError !== void 0 && (c = r.onUncaughtError),
					r.onCaughtError !== void 0 && (d = r.onCaughtError),
					r.onRecoverableError !== void 0 && (v = r.onRecoverableError)),
				(r = jx(t, 1, !1, null, null, a, s, null, c, d, v, $x)),
				(t[ss] = r.current),
				Tp(t),
				new em(r)
			);
		};
	}),
	nR = sr((e, n) => {
		function i() {
			if (!(
				typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
			))
				try {
					__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
				} catch (o) {
					console.error(o);
				}
		}
		(i(), (n.exports = tR()));
	}),
	rR = nR(),
	je = Gw,
	cL = PA(),
	iR = ["thumbs_up", "heart", "laugh", "wow", "sad", "party", "rocket", "eyes"],
	aE = { thumbs_up: "👍", heart: "❤️", laugh: "😂", wow: "😮", sad: "😢", party: "🎉", rocket: "🚀", eyes: "👀" },
	oE = {
		thumbs_up: "Thumbs up",
		heart: "Heart",
		laugh: "Laugh",
		wow: "Wow",
		sad: "Sad",
		party: "Party",
		rocket: "Rocket",
		eyes: "Eyes",
	},
	ag =
		"Only the people added here and the organization owner can read this channel. Chitchat does not save private channels to Files.",
	aR = "Someone with no name yet";
function sE(e) {
	return e !== null && e !== "" ? e : aR;
}
function oR(e, n) {
	const i = /(?:^|\s)@([^\s@]*)$/.exec(e.slice(0, n));
	if (i === null) return null;
	const o = i[1] ?? "";
	return { start: n - o.length - 1, query: o };
}
function sR(e, n, i) {
	const o = n.toLowerCase();
	return e
		.filter((u) => u.userId !== i)
		.map((u) => ({ ...u, label: sE(u.displayName) }))
		.filter((u) => u.label.toLowerCase().includes(o))
		.sort((u, l) => u.label.localeCompare(l.label));
}
function uR(e, n, i, o) {
	return { text: `${e.slice(0, n)}@${o} ${e.slice(i)}`, caret: n + o.length + 2 };
}
function lR(e, n) {
	const i = [];
	for (const [o, u] of e) n.includes(`@${u}`) && i.push(o);
	return i;
}
function rf(e, n) {
	const i = n - e;
	return i < 6e4
		? "just now"
		: i < 36e5
			? `${Math.floor(i / 6e4)}m ago`
			: i < 864e5
				? `${Math.floor(i / 36e5)}h ago`
				: i < 6048e5
					? new Date(e).toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" })
					: new Date(e).toLocaleDateString(void 0, { year: "numeric", month: "short", day: "numeric" });
}
function af(e) {
	return e instanceof Error ? e.message : String(e);
}
var cR = sr((e) => {
		var n = Symbol.for("react.transitional.element"),
			i = Symbol.for("react.fragment");
		function o(u, l, f) {
			var h = null;
			if ((f !== void 0 && (h = "" + f), l.key !== void 0 && (h = "" + l.key), "key" in l)) {
				f = {};
				for (var m in l) m !== "key" && (f[m] = l[m]);
			} else f = l;
			return ((l = f.ref), { $$typeof: n, type: u, key: h, ref: l !== void 0 ? l : null, props: f });
		}
		((e.Fragment = i), (e.jsx = o), (e.jsxs = o));
	}),
	fR = sr((e, n) => {
		n.exports = cR();
	}),
	S = fR();
function oi(e) {
	const [n, i] = (0, _.useState)({ key: e, cursor: null, previous: [], number: 1 });
	return (
		n.key !== e && i({ key: e, cursor: null, previous: [], number: 1 }),
		{
			cursor: n.key === e ? n.cursor : null,
			number: n.number,
			canGoBack: n.previous.length > 0,
			next: (o) =>
				i((u) => ({ key: e, cursor: o, previous: [...u.previous, u.cursor].slice(-20), number: u.number + 1 })),
			back: () =>
				i((o) =>
					o.previous.length === 0
						? o
						: {
								...o,
								cursor: o.previous[o.previous.length - 1],
								previous: o.previous.slice(0, -1),
								number: o.number - 1,
							},
				),
			first: () => i({ key: e, cursor: null, previous: [], number: 1 }),
		}
	);
}
function Pi(e) {
	return e.page.number === 1 && e.result?.isDone
		? null
		: (0, S.jsxs)("div", {
				className: "page-controls",
				"aria-label": `${e.label} pages`,
				children: [
					e.page.number > 1
						? (0, S.jsx)("button", { type: "button", className: "button", onClick: e.page.first, children: "First" })
						: null,
					(0, S.jsx)("button", {
						type: "button",
						className: "button",
						disabled: !e.page.canGoBack,
						onClick: e.page.back,
						children: "Previous",
					}),
					(0, S.jsxs)("span", { children: ["Page ", e.page.number] }),
					(0, S.jsx)("button", {
						type: "button",
						className: "button",
						disabled: !e.result || e.result.isDone,
						onClick: () => {
							e.result && e.page.next(e.result.continueCursor);
						},
						children: "Next",
					}),
				],
			});
}
function xt(e, n, ...i) {
	const o = Po(n, ...(e.ready || e.refreshing ? i : ["skip"])),
		u = JSON.stringify([
			yn(n),
			i,
			e.member?.hostUserId,
			e.member?.installationId,
			e.member?.generation,
			e.member?.membershipLifetime,
		]),
		[l, f] = (0, _.useState)({ key: u, value: e.refreshing ? void 0 : o }),
		h = e.refreshing ? (i[0] !== "skip" && l.key === u ? l.value : void 0) : o;
	return ((l.key !== u || l.value !== h) && f({ key: u, value: h }), h);
}
var hu = iE(),
	zm =
		'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
function Ub(e) {
	const n = e.querySelector("[data-dialog-initial]");
	return n?.matches(zm) ? n : (e.querySelector(zm) ?? e);
}
function Wo(e) {
	const n = (0, _.useRef)(null);
	((0, _.useEffect)(() => {
		const o = document.activeElement instanceof HTMLElement ? document.activeElement : null,
			u = n.current;
		return (
			(u === null ? null : Ub(u))?.focus(),
			() => {
				queueMicrotask(() => {
					if (
						o?.isConnected &&
						o !== document.body &&
						!o.closest("[inert]") &&
						(o.focus(), document.activeElement === o)
					)
						return;
					const l = document.querySelector(".thread");
					(l?.querySelector(".thread-head button:not([disabled])") ?? l)?.focus();
				});
			}
		);
	}, []),
		(0, _.useEffect)(() => {
			const o = n.current;
			if (!o) return;
			const u = () => {
					!o.isConnected || document.activeElement !== document.body || Ub(o).focus();
				},
				l = (f) => {
					f.relatedTarget === null && queueMicrotask(u);
				};
			return (o.addEventListener("focusout", l), () => o.removeEventListener("focusout", l));
		}, []));
	const i = (o) => {
		if (o.key === "Escape") {
			(o.stopPropagation(), e.onClose());
			return;
		}
		if (o.key !== "Tab") return;
		const u = n.current;
		if (!u) return;
		const l = [...u.querySelectorAll(zm)];
		if (l.length === 0) {
			(o.preventDefault(), u.focus());
			return;
		}
		const f = l[0],
			h = l[l.length - 1];
		document.activeElement === u
			? (o.preventDefault(), (o.shiftKey ? h : f).focus())
			: o.shiftKey && document.activeElement === f
				? (o.preventDefault(), h.focus())
				: !o.shiftKey && document.activeElement === h && (o.preventDefault(), f.focus());
	};
	return (0, hu.createPortal)(
		(0, S.jsx)("div", {
			className: "dialog-overlay",
			children: (0, S.jsx)("div", {
				ref: n,
				className: "dialog",
				role: "dialog",
				tabIndex: -1,
				"aria-modal": "true",
				"aria-labelledby": e.accessUnavailable ? void 0 : e.labelledBy,
				"aria-label": e.accessUnavailable ? "Channel access is unavailable" : void 0,
				onKeyDown: i,
				children: e.accessUnavailable
					? (0, S.jsxs)(S.Fragment, {
							children: [
								(0, S.jsx)("h2", { className: "dialog-title", children: "Channel access is unavailable" }),
								(0, S.jsx)("p", { children: "Your changes are kept. Reconnect to continue." }),
								(0, S.jsxs)("div", {
									className: "dialog-actions",
									children: [
										(0, S.jsx)("button", {
											type: "button",
											className: "button",
											onClick: e.onClose,
											children: "Close",
										}),
										(0, S.jsx)("button", {
											type: "button",
											className: "button",
											onClick: e.onReconnect,
											children: "Reconnect",
										}),
									],
								}),
							],
						})
					: e.children,
			}),
		}),
		document.body,
	);
}
function Im(e) {
	const n = Object.values(e).filter((i) => typeof i == "number");
	return Object.entries(e)
		.filter(([i, o]) => n.indexOf(+i) === -1)
		.map(([i, o]) => o);
}
function Vb(e, n = "|") {
	return e.map((i) => hE(i)).join(n);
}
function km(e, n) {
	return typeof n == "bigint" ? n.toString() : n;
}
var dR = class {
	constructor(e) {
		((this._getter = e), (this._value = void 0));
	}
	get value() {
		const e = this._getter;
		return (e !== void 0 && ((this._value = e()), (this._getter = void 0)), this._value);
	}
};
function og(e) {
	return new dR(e);
}
function hR(e) {
	return e == null;
}
function sg(e) {
	const n = e.startsWith("^") ? 1 : 0,
		i = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(n, i);
}
function mR(e, n) {
	const i = e / n,
		o = Math.round(i),
		u = 4 * Number.EPSILON * Math.max(Math.abs(i), 1);
	return Math.abs(i - o) < u ? 0 : i - o;
}
function Pa(e, n, i) {
	Object.defineProperty(e, n, { value: i, writable: !0, enumerable: !0, configurable: !0 });
}
function uE(e) {
	const n = Object.getOwnPropertyDescriptor(e, "shape");
	return n?.get ? n.get.raw : n?.value;
}
function ci(e) {
	return uE(e._zod.def) ?? e._zod.def.shape;
}
function lE(e, n, i) {
	Object.defineProperty(e, n, {
		get() {
			const o = i();
			return (Pa(this, n, o), o);
		},
		enumerable: !0,
		configurable: !0,
	});
}
function cE(e, n, i) {
	n in e ? Pa(e, n, i) : (e[n] = i);
}
function ka(e, n, i, o) {
	const u = ci(n);
	for (const l of i) {
		const f = Object.getOwnPropertyDescriptor(u, l);
		f.enumerable &&
			(f.get
				? lE(e, l, () => {
						const h = n._zod.def.shape[l];
						return o ? o(h, l) : h;
					})
				: cE(e, l, o ? o(f.value, l) : f.value));
	}
}
function gR(e, n) {
	for (const i of Reflect.ownKeys(n)) {
		const o = Object.getOwnPropertyDescriptor(n, i);
		o.enumerable && (o.get ? lE(e, i, () => n[i]) : cE(e, i, o.value));
	}
}
function Hn(...e) {
	const n = {};
	for (const i of e) {
		const o = Object.getOwnPropertyDescriptors(i);
		Object.assign(n, o);
	}
	return Object.defineProperties({}, n);
}
function vR(e) {
	return JSON.stringify(e);
}
function yR(e) {
	return e
		.toLowerCase()
		.trim()
		.replace(/[^\w\s-]/g, "")
		.replace(/[\s_-]+/g, "-")
		.replace(/^-+|-+$/g, "");
}
var fE = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function kc(e) {
	return typeof e == "object" && e !== null && !Array.isArray(e);
}
var pR = og(() => {
	if (kr.jitless || (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))) return !1;
	try {
		return !1;
	} catch {
		return !1;
	}
});
function mu(e) {
	if (kc(e) === !1) return !1;
	const n = e.constructor;
	if (n === void 0 || typeof n != "function") return !0;
	const i = n.prototype;
	return !(kc(i) === !1 || Object.prototype.hasOwnProperty.call(i, "isPrototypeOf") === !1);
}
function dE(e) {
	return mu(e)
		? { ...e }
		: Array.isArray(e)
			? [...e]
			: e instanceof Map
				? new Map(e)
				: e instanceof Set
					? new Set(e)
					: e;
}
var bR = new Set(["string", "number", "symbol"]);
function Fo(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Gi(e, n, i) {
	const o = new e._zod.constr(n ?? e._zod.def);
	return ((!n || i?.parent) && (o._zod.parent = e), o);
}
function De(e) {
	const n = e;
	if (!n) return {};
	if (typeof n == "string") return { error: () => n };
	if (n?.message !== void 0) {
		if (n?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
		n.error = n.message;
	}
	return (delete n.message, typeof n.error == "string" ? { ...n, error: () => n.error } : n);
}
function hE(e) {
	return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function SR(e) {
	return Object.keys(e).filter((n) => e[n]._zod.optin !== void 0 && e[n]._zod.optout === "optional");
}
var mE = {
		safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
		int32: [-2147483648, 2147483647],
		uint32: [0, 4294967295],
		float32: [-34028234663852886e22, 34028234663852886e22],
		float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
	},
	wR = {
		int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
		uint64: [BigInt(0), BigInt("18446744073709551615")],
	};
function ER(e, n) {
	const i = e._zod.def,
		o = i.checks;
	if (o && o.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
	const u = {};
	return (ka(u, e, of(e, n)), Gi(e, Hn(i, { shape: u, checks: [] })));
}
function of(e, n) {
	const i = ci(e),
		o = [];
	for (const u of Reflect.ownKeys(n)) {
		if (!Object.getOwnPropertyDescriptor(i, u)?.enumerable) throw new Error(`Unrecognized key: "${String(u)}"`);
		n[u] && o.push(u);
	}
	return o;
}
function _R(e, n) {
	const i = e._zod.def,
		o = i.checks;
	if (o && o.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
	const u = new Set(of(e, n)),
		l = {};
	return (
		ka(
			l,
			e,
			Reflect.ownKeys(ci(e)).filter((f) => !u.has(f)),
		),
		Gi(e, Hn(i, { shape: l, checks: [] }))
	);
}
function CR(e, n) {
	if (!mu(n)) throw new Error("Invalid input to extend: expected a plain object");
	const i = e._zod.def.checks;
	if (i && i.length > 0) {
		const o = ci(e);
		for (const u of Reflect.ownKeys(n))
			if (Object.getOwnPropertyDescriptor(o, u) !== void 0)
				throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return Gi(e, Hn(e._zod.def, { shape: gE(e, n) }));
}
function gE(e, n) {
	const i = {};
	return (ka(i, e, Reflect.ownKeys(ci(e))), gR(i, n), i);
}
function TR(e, n) {
	if (!mu(n)) throw new Error("Invalid input to safeExtend: expected a plain object");
	return Gi(e, Hn(e._zod.def, { shape: gE(e, n) }));
}
function xR(e, n) {
	if (!n?._zod?.def)
		throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (e._zod.def.checks?.length)
		throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	const i = {};
	return (
		ka(i, e, Reflect.ownKeys(ci(e))),
		ka(i, n, Reflect.ownKeys(ci(n))),
		Gi(
			e,
			Hn(e._zod.def, {
				shape: i,
				get catchall() {
					return n._zod.def.catchall;
				},
				checks: n._zod.def.checks ?? [],
			}),
		)
	);
}
function Bb(e, n, i, o = "partial") {
	const u = n._zod.def.checks;
	if (u && u.length > 0) throw new Error(`.${o}() cannot be used on object schemas containing refinements`);
	const l = i ? new Set(of(n, i)) : void 0,
		f = {};
	return (
		ka(f, n, Reflect.ownKeys(ci(n)), e && ((h, m) => (l && !l.has(m) ? h : new e({ type: "optional", innerType: h })))),
		Gi(n, Hn(n._zod.def, { shape: f, checks: [] }))
	);
}
function OR(e, n, i) {
	const o = i ? new Set(of(n, i)) : void 0,
		u = {};
	return (
		ka(u, n, Reflect.ownKeys(ci(n)), (l, f) => (o && !o.has(f) ? l : new e({ type: "nonoptional", innerType: l }))),
		Gi(n, Hn(n._zod.def, { shape: u }))
	);
}
function si(e, n = 0) {
	if (e.aborted === !0) return !0;
	for (let i = n; i < e.issues.length; i++) if (e.issues[i]?.continue !== !0) return !0;
	return !1;
}
function AR(e, n = 0) {
	if (e.aborted === !0) return !0;
	for (let i = n; i < e.issues.length; i++) if (e.issues[i]?.continue === !1) return !0;
	return !1;
}
function vE(e, n) {
	return n.map((i) => {
		var o;
		return ((o = i).path ?? (o.path = []), i.path.unshift(e), i);
	});
}
function Js(e) {
	return typeof e == "string" ? e : e?.message;
}
function Pb(e) {
	const n = [];
	for (const i of e ?? []) {
		const o = i._zod.def;
		if (!/_(length|size)$|_equals$/.test(o.check)) break;
		const u = o.maximum ?? o.length ?? o.size;
		u >= 0 && n.push([u, i]);
	}
	return n;
}
function jm(e, n, i) {
	var o;
	for (let u = n; u < e.length; u++) (o = e[u]).schema ?? (o.schema = i);
}
function es(e, n, i) {
	var o;
	const u = e.inst?._zod?.traits;
	u?.has("$ZodType") && (u.has("$ZodCheck") ? ((o = e).schema ?? (o.schema = e.inst)) : (e.schema = e.inst));
	const l = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0,
		f = e.message
			? e.message
			: (Js(e.inst?._zod.def?.error?.(e)) ??
				Js(l?.(e)) ??
				Js(n?.error?.(e)) ??
				Js(i.customError?.(e)) ??
				Js(i.localeError?.(e)) ??
				"Invalid input"),
		h = {};
	for (const m of Object.keys(e))
		m === "inst" || m === "schema" || m === "continue" || m === "input" || m === "__proto__" || (h[m] = e[m]);
	return (h.path ?? (h.path = []), (h.message = f), n?.reportInput && (h.input = e.input), h);
}
var RR = /[\uD800-\uDBFF]/;
function ug(e) {
	const n = e.length;
	if (!RR.test(e)) return n;
	let i = n;
	for (let o = 0; o < n - 1; o++)
		(e.charCodeAt(o) & 64512) === 55296 && (e.charCodeAt(o + 1) & 64512) === 56320 && (i--, o++);
	return i;
}
function lg(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function NR(e) {
	const n = typeof e;
	switch (n) {
		case "number":
			return Number.isNaN(e) ? "nan" : "number";
		case "object": {
			if (e === null) return "null";
			if (Array.isArray(e)) return "array";
			const i = e;
			if (i && Object.getPrototypeOf(i) !== Object.prototype && "constructor" in i && i.constructor)
				return i.constructor.name;
		}
	}
	return n;
}
function gu(...e) {
	const [n, i, o] = e;
	return typeof n == "string" ? { message: n, code: "custom", input: i, inst: o } : { ...n };
}
function MR(e, n) {
	for (const i in n) {
		const o = Object.getOwnPropertyDescriptor(n, i);
		o.get ? Object.defineProperty(e, i, { ...o, enumerable: !1 }) : DR(e, i, o.value);
	}
}
function Zi(e, n, i, o = !0) {
	return (Object.defineProperty(e, n, { configurable: !0, writable: !0, enumerable: o, value: i }), i);
}
function yE(e, n, i) {
	return Zi(e, n, i, !1);
}
function pE(e, n) {
	for (const i in e) {
		const o = e[i];
		Object.defineProperty(n, i, {
			configurable: !0,
			enumerable: !0,
			get() {
				return Zi(this, i, o(this));
			},
			set(u) {
				Zi(this, i, u);
			},
		});
	}
	return n;
}
function DR(e, n, i) {
	Object.defineProperty(e, n, {
		configurable: !0,
		get() {
			return this == null ? i : Zi(this, n, i.bind(this));
		},
		set(o) {
			Zi(this, n, o);
		},
	});
}
function zR(e, n) {
	const i = Object.getPrototypeOf(e);
	return n in i ? void 0 : i;
}
var cm,
	Bi = !1,
	IR = {
		configurable: !0,
		get() {
			Bi = !0;
		},
	};
function it(e, n, i) {
	const o = Object.getPrototypeOf(e._zod);
	if (n in o && cm !== e._zod) {
		cm = void 0;
		return;
	}
	((cm = e._zod),
		Object.defineProperty(o, n, {
			configurable: !0,
			get() {
				Object.defineProperty(this, n, IR);
				const u = Bi;
				Bi = !1;
				try {
					const l = i(this);
					return (
						Bi ? delete this[n] : Object.defineProperty(this, n, { configurable: !0, writable: !0, value: l }),
						(Bi = Bi || u),
						l
					);
				} catch (l) {
					throw (delete this[n], (Bi = Bi || u), l);
				}
			},
			set(u) {
				Object.defineProperty(this, n, { configurable: !0, writable: !0, value: u });
			},
		}));
}
function kR(e, n, i, o) {
	const u = zR(e, n);
	u &&
		Object.defineProperty(u, n, {
			configurable: !0,
			get() {
				const l = { configurable: !0, writable: !0, enumerable: o, value: void 0 };
				return (Object.defineProperty(this, n, l), (l.value = i(this)), Object.defineProperty(this, n, l), l.value);
			},
			set(l) {
				Object.defineProperty(this, n, { configurable: !0, writable: !0, enumerable: o, value: l });
			},
		});
}
var jR = "~constantCatch";
function qR(e) {
	const n = () => e;
	return ((n[jR] = !0), n);
}
var $b,
	fm = { value: void 0, enumerable: !1 },
	Hb = "captureStackTrace" in Error ? Error : null;
function LR(e) {
	const n = Hb;
	if (n) {
		const i = n.stackTraceLimit;
		if (typeof i == "number") {
			try {
				n.stackTraceLimit = 0;
			} catch {
				return ((Hb = null), new e());
			}
			try {
				return new e();
			} finally {
				n.stackTraceLimit = i;
			}
		}
	}
	return new e();
}
function se(e, n, i, o) {
	const u = {};
	function l(y) {
		((this.def = y), (this.constr = b), (this.traits = new Set()));
	}
	l.prototype = u;
	const f = i,
		h = f && new WeakSet();
	function m(y, w) {
		if (y._zod) {
			if (y._zod.traits.has(e)) return;
		} else {
			fm.value = new l(w);
			try {
				Object.defineProperty(y, "_zod", fm);
			} finally {
				fm.value = void 0;
			}
		}
		if ((y._zod.traits.add(e), n(y, w), h)) {
			const T = Object.getPrototypeOf(y),
				x = y._zod.constr.prototype;
			let z = T;
			for (; z && z !== x;) z = Object.getPrototypeOf(z);
			const j = z ?? T;
			h.has(j) || (h.add(j), MR(j, f));
		}
		const E = b.prototype;
		for (const T in E) Object.prototype.hasOwnProperty.call(E, T) && (T in y || (y[T] = E[T].bind(y)));
	}
	const g = o?.Parent ?? Object;
	class p extends g {}
	Object.defineProperty(p, "name", { value: e });
	function b(y) {
		const w = o?.Parent ? LR(p) : this;
		m(w, y);
		const E = w._zod.deferred;
		if (E) {
			for (const x of E) x();
			w._zod.deferred = void 0;
		}
		const T = globalThis.__zod_globalConfig?.postProcessor;
		return (T && T(w), w);
	}
	return (
		Object.defineProperty(b, "init", { value: m }),
		Object.defineProperty(b, Symbol.hasInstance, {
			value: (y) => (o?.Parent && y instanceof o.Parent ? !0 : y?._zod?.traits?.has(e)),
		}),
		Object.defineProperty(b, "name", { value: e }),
		b
	);
}
var Da = class extends Error {
		constructor() {
			super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
		}
	},
	bE = class extends Error {
		constructor(e) {
			(super(`Encountered unidirectional transform during encode: ${e}`), (this.name = "ZodEncodeError"));
		}
	};
($b = globalThis).__zod_globalConfig ?? ($b.__zod_globalConfig = {});
var kr = globalThis.__zod_globalConfig;
function Xi(e) {
	return (e && Object.assign(kr, e), kr);
}
function UR() {
	const e = this._zod;
	return (e.message ?? (e.message = JSON.stringify(e.def, km, 2)), e.message);
}
function VR(e) {
	this._zod.message = e;
}
var BR = { get: UR, set: VR, enumerable: !0, configurable: !0 },
	dm = { value: void 0, enumerable: !1 },
	Zb = new WeakSet([Object.prototype, Error.prototype]),
	PR = (e, n) => {
		((e.name = "$ZodError"),
			(dm.value = n),
			Object.defineProperty(e, "issues", dm),
			(dm.value = void 0),
			Object.defineProperty(e, "message", BR));
		const i = Object.getPrototypeOf(e);
		Zb.has(i) ||
			(Zb.add(i),
			Object.defineProperty(i, "toString", {
				configurable: !0,
				enumerable: !1,
				get() {
					const o = () => this.message;
					return (Object.defineProperty(this, "toString", { value: o, configurable: !0, writable: !0 }), o);
				},
				set(o) {
					Object.defineProperty(this, "toString", { value: o, configurable: !0, writable: !0 });
				},
			}));
	},
	$R = se("$ZodError", PR);
function HR(e, n, i) {
	return (
		Object.prototype.hasOwnProperty.call(e, n) ||
			(n === "__proto__"
				? Object.defineProperty(e, n, { value: i(), writable: !0, enumerable: !0, configurable: !0 })
				: (e[n] = i())),
		e[n]
	);
}
function ZR(e, n = (i) => i.message) {
	const i = {},
		o = [];
	for (const u of e.issues) u.path.length > 0 ? HR(i, u.path[0], () => []).push(n(u)) : o.push(n(u));
	return { formErrors: o, fieldErrors: i };
}
function FR(e, n = (i) => i.message) {
	const i = { _errors: [] },
		o = (u, l = []) => {
			for (const f of u.issues)
				if (f.code === "invalid_union" && f.errors.length) f.errors.map((h) => o({ issues: h }, [...l, ...f.path]));
				else if (f.code === "invalid_key") o({ issues: f.issues }, [...l, ...f.path]);
				else if (f.code === "invalid_element") o({ issues: f.issues }, [...l, ...f.path]);
				else {
					const h = [...l, ...f.path];
					if (h.length === 0) i._errors.push(n(f));
					else {
						let m = i,
							g = 0;
						for (; g < h.length;) {
							const p = h[g],
								b = g === h.length - 1;
							if (p === "_errors") {
								(b && m._errors.push(n(f)), g++);
								continue;
							}
							Object.prototype.hasOwnProperty.call(m, p) ||
								Object.defineProperty(m, p, { value: { _errors: [] }, enumerable: !0, writable: !0, configurable: !0 });
							const y = m[p];
							(b && y._errors.push(n(f)), (m = y), g++);
						}
					}
				}
		};
	return (o(e), i);
}
function sf(e, n) {
	return { callee: n?.callee ?? e, Err: n?.Err };
}
var cg = (e) => {
		const n = (i, o, u, l) => {
			const f = u ? { ...u, async: !1 } : { async: !1 },
				h = i._zod.run({ value: o, issues: [] }, f);
			if (h instanceof Promise) throw new Da();
			if (h.issues.length) {
				const m = new (l?.Err ?? e)(h.issues.map((g) => es(g, f, Xi())));
				throw (fE(m, l?.callee ?? n), m);
			}
			return h.value;
		};
		return n;
	},
	fg = (e) => {
		const n = async (i, o, u, l) => {
			const f = u ? { ...u, async: !0 } : { async: !0 };
			let h = i._zod.run({ value: o, issues: [] }, f);
			if ((h instanceof Promise && (h = await h), h.issues.length)) {
				const m = new (l?.Err ?? e)(h.issues.map((g) => es(g, f, Xi())));
				throw (fE(m, l?.callee ?? n), m);
			}
			return h.value;
		};
		return n;
	},
	dg = (e) => (n, i, o) => {
		const u = o ? { ...o, async: !1 } : { async: !1 },
			l = n._zod.run({ value: i, issues: [] }, u);
		if (l instanceof Promise) throw new Da();
		return l.issues.length ? SE(e, l.issues, u) : { success: !0, data: l.value };
	};
function SE(e, n, i) {
	let o;
	return {
		success: !1,
		get error() {
			return (o || ((o = new e(n.map((u) => es(u, i, Xi())))), (n = void 0), (i = void 0)), o);
		},
		set error(u) {
			((o = u), (n = void 0), (i = void 0));
		},
	};
}
var hg = (e) => async (n, i, o) => {
		const u = o ? { ...o, async: !0 } : { async: !0 };
		let l = n._zod.run({ value: i, issues: [] }, u);
		return (
			l instanceof Promise && (l = await l),
			l.issues.length ? SE(e, l.issues, u) : { success: !0, data: l.value }
		);
	},
	QR = Symbol.for("zod.compile.invalid"),
	YR = Symbol.for("zod.compile.fallback"),
	KR = (e, n, i) => {
		const o = e._zod.bag.validator;
		if (o !== void 0) {
			if (o(n) !== QR) return !0;
			if (o.definite === !0 && i === void 0) return !1;
		}
		return GR(e, n, i);
	};
function GR(e, n, i) {
	const o = i ? { ...i, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 },
		u = e._zod.bag.fallbackRun;
	let l;
	if (
		(u ? ((o[YR] = !0), (l = u({ value: n, issues: [] }, o))) : (l = e._zod.run({ value: n, issues: [] }, o)),
		l instanceof Promise)
	)
		throw new Da();
	return l.issues.length === 0;
}
var XR = async (e, n, i) => {
		const o = i ? { ...i, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 };
		let u = e._zod.run({ value: n, issues: [] }, o);
		return (u instanceof Promise && (u = await u), u.issues.length === 0);
	},
	JR = (e) => {
		const n = cg(e),
			i = (o, u, l, f) => {
				const h = l ? { ...l, direction: "backward" } : { direction: "backward" };
				return n(o, u, h, sf(i, f));
			};
		return i;
	},
	WR = (e) => {
		const n = cg(e),
			i = (o, u, l, f) => n(o, u, l, sf(i, f));
		return i;
	},
	eN = (e) => {
		const n = fg(e),
			i = async (o, u, l, f) => {
				const h = l ? { ...l, direction: "backward" } : { direction: "backward" };
				return await n(o, u, h, sf(i, f));
			};
		return i;
	},
	tN = (e) => {
		const n = fg(e),
			i = async (o, u, l, f) => await n(o, u, l, sf(i, f));
		return i;
	},
	nN = (e) => (n, i, o) => {
		const u = o ? { ...o, direction: "backward" } : { direction: "backward" };
		return dg(e)(n, i, u);
	},
	rN = (e) => (n, i, o) => dg(e)(n, i, o),
	iN = (e) => async (n, i, o) => {
		const u = o ? { ...o, direction: "backward" } : { direction: "backward" };
		return hg(e)(n, i, u);
	},
	aN = (e) => async (n, i, o) => hg(e)(n, i, o),
	oN = /^[cC][0-9a-z]{6,}$/,
	sN = /^[0-9a-z]+$/,
	uN = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
	lN = /^[0-9a-vA-V]{20}$/,
	cN = /^[A-Za-z0-9]{27}$/,
	fN = /^[a-zA-Z0-9_-]{21}$/;
function dN(e) {
	return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var hN = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
	mN = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
	Fb = (e) =>
		e
			? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`)
			: /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
	gN = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
	vN =
		"^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function yN() {
	return new RegExp(vN, "u");
}
var pN =
		/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
	bN =
		/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
	SN =
		/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
	wN =
		/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
	EN = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
	_N = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,
	CN = /^https?$/,
	TN = /^\+[1-9]\d{6,14}$/,
	wE =
		"(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function xN(e) {
	return new RegExp(`^${e}$`);
}
var ON = xN(wE);
function qm(e) {
	const n = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number"
		? e.precision === -1
			? `${n}`
			: e.precision === 0
				? `${n}:[0-5]\\d`
				: `${n}:[0-5]\\d\\.\\d{${e.precision}}`
		: e.seconds
			? `${n}:[0-5]\\d(?:\\.\\d+)?`
			: `${n}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function AN(e) {
	return new RegExp(`^${qm(e)}$`);
}
function RN(e) {
	const n = ["Z"];
	e.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
	const i = `${qm({ precision: e.precision, seconds: !0 })}(?:${n.join("|")})`,
		o = e.local ? `${i}|${qm({ precision: e.precision })}` : i;
	return new RegExp(`^${wE}T(?:${o})$`);
}
var NN = /^[\s\S]{0,}$/,
	MN = /^-?\d+(?:\.\d+)?$/,
	DN = /^[^A-Z]*$/,
	zN = /^[^a-z]*$/,
	kn = se("$ZodCheck", (e, n) => {
		var i;
		(e._zod ?? (e._zod = {}), (e._zod.def = n), (i = e._zod).onattach ?? (i.onattach = []));
	}),
	mg = (e) => {
		const n = e.value;
		return !hR(n) && n.length !== void 0;
	},
	jc = { number: "number", bigint: "bigint", object: "date" },
	EE = se("$ZodCheckLessThan", (e, n) => {
		kn.init(e, n);
		const i = jc[typeof n.value];
		e._zod.check = (o) => {
			(n.inclusive ? o.value <= n.value : o.value < n.value) ||
				o.issues.push({
					origin: jc[typeof o.value] ?? i,
					code: "too_big",
					maximum: typeof n.value == "object" ? n.value.getTime() : n.value,
					input: o.value,
					inclusive: n.inclusive,
					inst: e,
					continue: !n.abort,
				});
		};
	}),
	_E = se("$ZodCheckGreaterThan", (e, n) => {
		kn.init(e, n);
		const i = jc[typeof n.value];
		e._zod.check = (o) => {
			(n.inclusive ? o.value >= n.value : o.value > n.value) ||
				o.issues.push({
					origin: jc[typeof o.value] ?? i,
					code: "too_small",
					minimum: typeof n.value == "object" ? n.value.getTime() : n.value,
					input: o.value,
					inclusive: n.inclusive,
					inst: e,
					continue: !n.abort,
				});
		};
	}),
	IN = se("$ZodCheckMultipleOf", (e, n) => {
		(kn.init(e, n),
			(e._zod.check = (i) => {
				if (typeof i.value != typeof n.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
				(typeof i.value == "bigint"
					? n.value !== BigInt(0) && i.value % n.value === BigInt(0)
					: mR(i.value, n.value) === 0) ||
					i.issues.push({
						origin: typeof i.value,
						code: "not_multiple_of",
						divisor: n.value,
						input: i.value,
						inst: e,
						continue: !n.abort,
					});
			}));
	}),
	kN = se("$ZodCheckNumberFormat", (e, n) => {
		(kn.init(e, n), (n.format = n.format || "float64"));
		const i = n.format?.includes("int"),
			o = i ? "int" : "number",
			[u, l] = mE[n.format];
		e._zod.check = (f) => {
			const h = f.value;
			if (i) {
				if (!Number.isInteger(h)) {
					f.issues.push({ expected: o, format: n.format, code: "invalid_type", continue: !1, input: h, inst: e });
					return;
				}
				if (!Number.isSafeInteger(h)) {
					h > 0
						? f.issues.push({
								input: h,
								code: "too_big",
								maximum: Number.MAX_SAFE_INTEGER,
								note: "Integers must be within the safe integer range.",
								inst: e,
								origin: o,
								inclusive: !0,
								continue: !n.abort,
							})
						: f.issues.push({
								input: h,
								code: "too_small",
								minimum: Number.MIN_SAFE_INTEGER,
								note: "Integers must be within the safe integer range.",
								inst: e,
								origin: o,
								inclusive: !0,
								continue: !n.abort,
							});
					return;
				}
			}
			(h < u &&
				f.issues.push({
					origin: "number",
					input: h,
					code: "too_small",
					minimum: u,
					inclusive: !0,
					inst: e,
					continue: !n.abort,
				}),
				h > l &&
					f.issues.push({
						origin: "number",
						input: h,
						code: "too_big",
						maximum: l,
						inclusive: !0,
						inst: e,
						continue: !n.abort,
					}));
		};
	}),
	jN = se("$ZodCheckMaxLength", (e, n) => {
		var i;
		(kn.init(e, n),
			(i = e._zod.def).when ?? (i.when = mg),
			(e._zod.check = (o) => {
				const u = o.value,
					l = u.length;
				if ((typeof u == "string" && l > n.maximum ? ug(u) : l) <= n.maximum) return;
				const f = lg(u);
				o.issues.push({
					origin: f,
					code: "too_big",
					maximum: n.maximum,
					inclusive: !0,
					input: u,
					inst: e,
					continue: !n.abort,
				});
			}));
	}),
	qN = se("$ZodCheckMinLength", (e, n) => {
		var i;
		(kn.init(e, n),
			(i = e._zod.def).when ?? (i.when = mg),
			(e._zod.check = (o) => {
				const u = o.value,
					l = u.length;
				if ((typeof u == "string" && l >= n.minimum && l < n.minimum * 2 ? ug(u) : l) >= n.minimum) return;
				const f = lg(u);
				o.issues.push({
					origin: f,
					code: "too_small",
					minimum: n.minimum,
					inclusive: !0,
					input: u,
					inst: e,
					continue: !n.abort,
				});
			}));
	}),
	LN = se("$ZodCheckLengthEquals", (e, n) => {
		var i;
		(kn.init(e, n),
			(i = e._zod.def).when ?? (i.when = mg),
			(e._zod.check = (o) => {
				const u = o.value,
					l = u.length,
					f = typeof u == "string" && l >= n.length && l <= n.length * 2 ? ug(u) : l;
				if (f === n.length) return;
				const h = lg(u),
					m = f > n.length;
				o.issues.push({
					origin: h,
					...(m ? { code: "too_big", maximum: n.length } : { code: "too_small", minimum: n.length }),
					inclusive: !0,
					exact: !0,
					input: o.value,
					inst: e,
					continue: !n.abort,
				});
			}));
	}),
	uf = se("$ZodCheckStringFormat", (e, n) => {
		var i, o;
		(kn.init(e, n),
			n.pattern
				? ((i = e._zod).check ??
					(i.check = (u) => {
						((n.pattern.lastIndex = 0),
							!n.pattern.test(u.value) &&
								u.issues.push({
									origin: "string",
									code: "invalid_format",
									format: n.format,
									input: u.value,
									...(n.pattern ? { pattern: n.pattern.toString() } : {}),
									inst: e,
									continue: !n.abort,
								}));
					}))
				: ((o = e._zod).check ?? (o.check = () => {})));
	}),
	UN = se("$ZodCheckRegex", (e, n) => {
		(uf.init(e, n),
			(e._zod.check = (i) => {
				((n.pattern.lastIndex = 0),
					!n.pattern.test(i.value) &&
						i.issues.push({
							origin: "string",
							code: "invalid_format",
							format: "regex",
							input: i.value,
							pattern: n.pattern.toString(),
							inst: e,
							continue: !n.abort,
						}));
			}));
	}),
	VN = se("$ZodCheckLowerCase", (e, n) => {
		(n.pattern ?? (n.pattern = DN), uf.init(e, n));
	}),
	BN = se("$ZodCheckUpperCase", (e, n) => {
		(n.pattern ?? (n.pattern = zN), uf.init(e, n));
	}),
	PN = se("$ZodCheckIncludes", (e, n) => {
		kn.init(e, n);
		const i = Fo(n.includes);
		((n.pattern = new RegExp(typeof n.position == "number" ? `^.{${n.position},}${i}` : i)),
			(e._zod.check = (o) => {
				o.value.includes(n.includes, n.position) ||
					o.issues.push({
						origin: "string",
						code: "invalid_format",
						format: "includes",
						includes: n.includes,
						input: o.value,
						inst: e,
						continue: !n.abort,
					});
			}));
	}),
	$N = se("$ZodCheckStartsWith", (e, n) => {
		kn.init(e, n);
		const i = new RegExp(`^${Fo(n.prefix)}.*`);
		(n.pattern ?? (n.pattern = i),
			(e._zod.check = (o) => {
				o.value.startsWith(n.prefix) ||
					o.issues.push({
						origin: "string",
						code: "invalid_format",
						format: "starts_with",
						prefix: n.prefix,
						input: o.value,
						inst: e,
						continue: !n.abort,
					});
			}));
	}),
	HN = se("$ZodCheckEndsWith", (e, n) => {
		kn.init(e, n);
		const i = new RegExp(`.*${Fo(n.suffix)}$`);
		(n.pattern ?? (n.pattern = i),
			(e._zod.check = (o) => {
				o.value.endsWith(n.suffix) ||
					o.issues.push({
						origin: "string",
						code: "invalid_format",
						format: "ends_with",
						suffix: n.suffix,
						input: o.value,
						inst: e,
						continue: !n.abort,
					});
			}));
	}),
	ZN = se("$ZodCheckOverwrite", (e, n) => {
		(kn.init(e, n),
			(e._zod.check = (i) => {
				i.value = n.tx(i.value);
			}));
	}),
	FN = class {
		constructor(e = [], n = {}) {
			((this.content = []), (this.indent = 0), (this.args = e), (this.closed = n));
		}
		indented(e) {
			this.indent += 1;
			try {
				e(this);
			} finally {
				this.indent -= 1;
			}
		}
		write(e) {
			if (typeof e == "function") {
				(e(this, { execution: "sync" }), e(this, { execution: "async" }));
				return;
			}
			const n = e
					.split(
						`
`,
					)
					.filter((u) => u),
				i = Math.min(...n.map((u) => u.length - u.trimStart().length)),
				o = n.map((u) => u.slice(i)).map((u) => " ".repeat(this.indent * 2) + u);
			for (const u of o) this.content.push(u);
		}
		compile() {
			const e = Function,
				n = this?.content ?? [""];
			return new e(
				...Object.keys(this.closed),
				`return function (${this.args.join(", ")}) {
${n.join(`
`)}
};`,
			)(...Object.values(this.closed));
		}
	},
	QN = { major: 4, minor: 6, patch: 7 },
	It = se(
		"$ZodType",
		(e, n) => {
			var i;
			(e ?? (e = {}), (e._zod.def = n), (e._zod.bag = e._zod.bag || {}), (e._zod.version = QN));
			const o = e._zod.def.checks,
				u = e._zod.traits.has("$ZodCheck") ? [e, ...(o ?? [])] : o?.length ? [...o] : [];
			for (const l of u) for (const f of l._zod.onattach) f(e);
			if (u.length === 0)
				((i = e._zod).deferred ?? (i.deferred = []),
					e._zod.deferred?.push(() => {
						e._zod.run = e._zod.parse;
					}));
			else {
				const l = (h, m, g) => {
						if (h.memo) return h;
						let p = si(h),
							b;
						for (const y of m) {
							if (y._zod.def.when) {
								if (AR(h) || !y._zod.def.when(h)) continue;
							} else if (p) continue;
							const w = h.issues.length,
								E = y._zod.check(h);
							if (E instanceof Promise && g?.async === !1) throw new Da();
							if (b || E instanceof Promise)
								b = (b ?? Promise.resolve()).then(async () => {
									(await E, h.issues.length !== w && (jm(h.issues, w, e), p || (p = si(h, w))));
								});
							else {
								if (h.issues.length === w) continue;
								(jm(h.issues, w, e), p || (p = si(h, w)));
							}
						}
						return b ? b.then(() => h) : h;
					},
					f = (h, m, g) => {
						if (si(h)) return ((h.aborted = !0), h);
						const p = l(m, u, g);
						if (p instanceof Promise) {
							if (g.async === !1) throw new Da();
							return p.then((b) => e._zod.parse(b, g));
						}
						return e._zod.parse(p, g);
					};
				e._zod.run = (h, m) => {
					if (m.skipChecks) return e._zod.parse(h, m);
					if (m.direction === "backward") {
						const p = e._zod.parse({ value: h.value, issues: [] }, { ...m, skipChecks: !0 });
						return p instanceof Promise ? p.then((b) => f(b, h, m)) : f(p, h, m);
					}
					const g = e._zod.parse(h, m);
					if (g instanceof Promise) {
						if (m.async === !1) throw new Da();
						return g.then((p) => l(p, u, m));
					}
					return l(g, u, m);
				};
			}
		},
		{
			get "~standard"() {
				return yE(this, "~standard", TE(this));
			},
			set "~standard"(e) {
				Zi(this, "~standard", e);
			},
		},
	),
	CE = (e, n) => (e.issues.length ? { issues: e.issues.map((i) => es(i, n, Xi())) } : { value: e.value });
async function YN(e, n) {
	const i = { async: !0 };
	return CE(await e._zod.run({ value: n, issues: [] }, i), i);
}
function TE(e) {
	return {
		validate: (n) => {
			const i = { async: !1 };
			try {
				const o = e._zod.run({ value: n, issues: [] }, i);
				if (!(o instanceof Promise)) return CE(o, i);
			} catch {}
			return YN(e, n);
		},
		vendor: "zod",
		version: 1,
	};
}
var gg = se("$ZodString", (e, n) => {
		(It.init(e, n),
			(e._zod.pattern = n.pattern ?? NN),
			(e._zod.parse = (i, o) => {
				if (n.coerce)
					try {
						i.value = String(i.value);
					} catch {}
				return (
					typeof i.value == "string" ||
						i.issues.push({ expected: "string", code: "invalid_type", input: i.value, inst: e }),
					i
				);
			}));
	}),
	wt = se("$ZodStringFormat", (e, n) => {
		(uf.init(e, n), gg.init(e, n));
	}),
	KN = se("$ZodGUID", (e, n) => {
		(n.pattern ?? (n.pattern = mN), wt.init(e, n));
	}),
	GN = se("$ZodUUID", (e, n) => {
		if (n.version) {
			const i = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[n.version];
			if (i === void 0) throw new Error(`Invalid UUID version: "${n.version}"`);
			n.pattern ?? (n.pattern = Fb(i));
		} else n.pattern ?? (n.pattern = Fb());
		wt.init(e, n);
	}),
	XN = se("$ZodEmail", (e, n) => {
		(n.pattern ?? (n.pattern = gN), wt.init(e, n));
	});
function xE(e) {
	try {
		return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
	} catch {
		return !1;
	}
}
function JN(e, n) {
	return !("normalize" in n) && !("hostname" in n) && !("protocol" in n) ? xE(e) || 2 : WN(e, n);
}
function WN(e, n) {
	if (!n.normalize && n.protocol?.source === CN.source && !/^https?:\/\//i.test(e)) return 1;
	try {
		if (typeof URL < "u") {
			const i = URL;
			if (typeof i.parse == "function") return i.parse(e) ?? 2;
		}
		return new URL(e);
	} catch {
		return 2;
	}
}
var eM = /[\t\n\r]/g;
function Qb(e) {
	return e.replace(eM, "");
}
function tM(e, n) {
	return ((n.lastIndex = 0), n.test(e.hostname));
}
function nM(e, n) {
	return ((n.lastIndex = 0), n.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol));
}
var rM = se("$ZodURL", (e, n) => {
		(wt.init(e, n),
			(e._zod.check = (i) => {
				try {
					const o = i.value.trim(),
						u = JN(o, n);
					if (u === 1) {
						i.issues.push({
							code: "invalid_format",
							format: "url",
							note: "Invalid URL format",
							input: i.value,
							inst: e,
							continue: !n.abort,
						});
						return;
					}
					if (u === 2) {
						i.issues.push({ code: "invalid_format", format: "url", input: i.value, inst: e, continue: !n.abort });
						return;
					}
					if (u === !0) {
						i.value = Qb(o);
						return;
					}
					(n.hostname &&
						!tM(u, n.hostname) &&
						i.issues.push({
							code: "invalid_format",
							format: "url",
							note: "Invalid hostname",
							pattern: n.hostname.source,
							input: i.value,
							inst: e,
							continue: !n.abort,
						}),
						n.protocol &&
							!nM(u, n.protocol) &&
							i.issues.push({
								code: "invalid_format",
								format: "url",
								note: "Invalid protocol",
								pattern: n.protocol.source,
								input: i.value,
								inst: e,
								continue: !n.abort,
							}),
						(i.value = n.normalize ? u.href : Qb(o)));
					return;
				} catch {
					i.issues.push({ code: "invalid_format", format: "url", input: i.value, inst: e, continue: !n.abort });
				}
			}));
	}),
	iM = se("$ZodEmoji", (e, n) => {
		(n.pattern ?? (n.pattern = yN()), wt.init(e, n));
	}),
	aM = se("$ZodNanoID", (e, n) => {
		if (n.length !== void 0 && (!Number.isInteger(n.length) || n.length < 1))
			throw new Error(`Invalid nanoid length: ${n.length}`);
		(n.pattern ?? (n.pattern = n.length === void 0 ? fN : dN(n.length)), wt.init(e, n));
	}),
	oM = se("$ZodCUID", (e, n) => {
		(n.pattern ?? (n.pattern = oN), wt.init(e, n));
	}),
	sM = se("$ZodCUID2", (e, n) => {
		(n.pattern ?? (n.pattern = sN), wt.init(e, n));
	}),
	uM = se("$ZodULID", (e, n) => {
		(n.pattern ?? (n.pattern = uN), wt.init(e, n));
	}),
	lM = se("$ZodXID", (e, n) => {
		(n.pattern ?? (n.pattern = lN), wt.init(e, n));
	}),
	cM = se("$ZodKSUID", (e, n) => {
		(n.pattern ?? (n.pattern = cN), wt.init(e, n));
	}),
	fM = se("$ZodISODateTime", (e, n) => {
		(n.pattern ?? (n.pattern = RN(n)), wt.init(e, n));
	}),
	dM = se("$ZodISODate", (e, n) => {
		(n.pattern ?? (n.pattern = ON), wt.init(e, n));
	}),
	hM = se("$ZodISOTime", (e, n) => {
		(n.pattern ?? (n.pattern = AN(n)), wt.init(e, n));
	}),
	mM = se("$ZodISODuration", (e, n) => {
		(n.pattern ?? (n.pattern = hN), wt.init(e, n));
	}),
	gM = se("$ZodIPv4", (e, n) => {
		(n.pattern ?? (n.pattern = pN), wt.init(e, n));
	}),
	vM = /^[0-9a-fA-F:.]+$/;
function OE(e) {
	return vM.test(e) ? xE(`http://[${e}]`) : !1;
}
var yM = se("$ZodIPv6", (e, n) => {
		(n.pattern ?? (n.pattern = bN),
			wt.init(e, n),
			(e._zod.check = (i) => {
				OE(i.value) ||
					i.issues.push({ code: "invalid_format", format: "ipv6", input: i.value, inst: e, continue: !n.abort });
			}));
	}),
	pM = se("$ZodCIDRv4", (e, n) => {
		(n.pattern ?? (n.pattern = SN), wt.init(e, n));
	});
function bM(e) {
	const n = e.split("/");
	if (n.length !== 2) return !1;
	const [i, o] = n;
	if (!o) return !1;
	const u = Number(o);
	return `${u}` !== o || u < 0 || u > 128 ? !1 : OE(i);
}
var SM = se("$ZodCIDRv6", (e, n) => {
	(n.pattern ?? (n.pattern = wN),
		wt.init(e, n),
		(e._zod.check = (i) => {
			bM(i.value) ||
				i.issues.push({ code: "invalid_format", format: "cidrv6", input: i.value, inst: e, continue: !n.abort });
		}));
});
function AE(e) {
	if (e === "") return !0;
	if (/\s/.test(e) || e.length % 4 !== 0) return !1;
	try {
		return (atob(e), !0);
	} catch {
		return !1;
	}
}
var RE = /^[0-9a-zA-Z+/]*={0,2}$/,
	wM = se("$ZodBase64", (e, n) => {
		(n.pattern ?? (n.pattern = RE),
			wt.init(e, n),
			(e._zod.check = (i) => {
				AE(i.value) ||
					i.issues.push({ code: "invalid_format", format: "base64", input: i.value, inst: e, continue: !n.abort });
			}));
	}),
	vg = /^[A-Za-z0-9_-]*$/;
function EM(e) {
	if (!vg.test(e)) return !1;
	const n = e.replace(/[-_]/g, (i) => (i === "-" ? "+" : "/"));
	return AE(n.padEnd(Math.ceil(n.length / 4) * 4, "="));
}
var _M = se("$ZodBase64URL", (e, n) => {
		(n.pattern ?? (n.pattern = vg),
			wt.init(e, n),
			(e._zod.check = (i) => {
				EM(i.value) ||
					i.issues.push({ code: "invalid_format", format: "base64url", input: i.value, inst: e, continue: !n.abort });
			}));
	}),
	CM = se("$ZodE164", (e, n) => {
		(n.pattern ?? (n.pattern = TN), wt.init(e, n));
	});
function TM(e, n = null) {
	try {
		const i = e.split(".");
		if (i.length !== 3) return !1;
		const [o] = i;
		if (!o) return !1;
		const u = JSON.parse(atob(o));
		return !(("typ" in u && u?.typ !== "JWT") || !u.alg || (n && (!("alg" in u) || u.alg !== n)));
	} catch {
		return !1;
	}
}
var xM = se("$ZodJWT", (e, n) => {
		(wt.init(e, n),
			(e._zod.check = (i) => {
				TM(i.value, n.alg) ||
					i.issues.push({ code: "invalid_format", format: "jwt", input: i.value, inst: e, continue: !n.abort });
			}));
	}),
	NE = se("$ZodNumber", (e, n) => {
		(It.init(e, n),
			(e._zod.pattern = MN),
			(e._zod.parse = (i, o) => {
				if (n.coerce)
					try {
						i.value = Number(i.value);
					} catch {}
				const u = i.value;
				if (typeof u == "number" && !Number.isNaN(u) && Number.isFinite(u)) return i;
				const l = typeof u == "number" ? (Number.isNaN(u) ? "NaN" : Number.isFinite(u) ? void 0 : String(u)) : void 0;
				return (
					i.issues.push({ expected: "number", code: "invalid_type", input: u, inst: e, ...(l ? { received: l } : {}) }),
					i
				);
			}));
	}),
	OM = se("$ZodNumberFormat", (e, n) => {
		(kN.init(e, n), NE.init(e, n));
	}),
	AM = se("$ZodUnknown", (e, n) => {
		(It.init(e, n), (e._zod.parse = (i) => i));
	}),
	RM = se("$ZodNever", (e, n) => {
		(It.init(e, n),
			(e._zod.parse = (i, o) => (
				i.issues.push({ expected: "never", code: "invalid_type", input: i.value, inst: e }),
				i
			)));
	});
function NM(e, n) {
	const i = Pb(e._zod.def.checks);
	if (!i.length) return;
	const o = Math.min(...i.map((l) => l[0])),
		u = e._zod.parse;
	e._zod.parse = (l, f) => {
		const h = n(l.value);
		if (h > o && !f?.skipChecks && f?.direction !== "backward") {
			for (const [m, g] of Pb(e._zod.def.checks))
				if (h > m && g._zod.def.when(l)) {
					const p = l.issues.length;
					return (g._zod.check(l), (l.issues[p].continue = !1), jm(l.issues, p, e), l);
				}
		}
		return u(l, f);
	};
}
var MM = (e) => (Array.isArray(e) ? e.length : -1);
function Yb(e, n, i) {
	(e.issues.length && n.issues.push(...vE(i, e.issues)), (n.value[i] = e.value));
}
var DM = se("$ZodArray", (e, n) => {
	It.init(e, n);
	const i = kr.memoizer;
	(i?.attach(e),
		(e._zod.parse = (o, u) => {
			const l = o.value;
			if (!Array.isArray(l)) return (o.issues.push({ expected: "array", code: "invalid_type", input: l, inst: e }), o);
			o.value = i ? i.alloc(e, o, Array(l.length), u) : Array(l.length);
			const f = [],
				h = u?.abortEarly;
			for (let m = 0; m < l.length; m++) {
				const g = l[m],
					p = n.element._zod.run({ value: g, issues: [] }, u);
				if (p instanceof Promise) f.push(p.then((b) => Yb(b, o, m)));
				else if ((Yb(p, o, m), h && p.issues.length !== 0 && si(p))) break;
			}
			return f.length ? Promise.all(f).then(() => o) : o;
		}),
		NM(e, MM));
});
function qc(e, n, i, o, u, l) {
	const f = i in o,
		h = l === "optional";
	if (!(!f && h && u === "optional")) {
		if (e.issues.length) {
			if (u !== void 0 && h && !f) return;
			n.issues.push(...vE(i, e.issues));
		}
		if (!f && u === void 0) {
			e.issues.length || n.issues.push({ code: "invalid_type", expected: "nonoptional", input: void 0, path: [i] });
			return;
		}
		e.value === void 0 ? (f || (u === "defaulted" && !h)) && (n.value[i] = void 0) : (n.value[i] = e.value);
	}
}
var zM = [];
function ME(e) {
	const n = Object.keys(e.shape),
		i = Object.getOwnPropertySymbols(e.shape),
		o = i.length ? i : zM,
		u = o.length ? [...n, ...o] : n;
	for (const f of u)
		if (!e.shape?.[f]?._zod?.traits?.has("$ZodType"))
			throw new Error(`Invalid element at key "${String(f)}": expected a Zod schema`);
	const l = SR(e.shape);
	return { ...e, allKeys: u, symbolKeys: o, keySet: new Set(n), numKeys: n.length, optionalKeys: new Set(l) };
}
function DE(e, n, i, o, u, l, f) {
	const h = [],
		m = u.keySet,
		g = u.catchall._zod,
		p = g.def.type,
		b = g.optin,
		y = g.optout;
	let w = 0;
	for (const E in n) {
		if (f && i.issues.length !== w) {
			if (si(i, w)) break;
			w = i.issues.length;
		}
		if (m.has(E)) continue;
		if (E === "__proto__") {
			p === "never" && h.push(E);
			continue;
		}
		if (p === "never") {
			h.push(E);
			continue;
		}
		const T = g.run({ value: n[E], issues: [] }, o);
		T instanceof Promise ? e.push(T.then((x) => qc(x, i, E, n, b, y))) : qc(T, i, E, n, b, y);
	}
	return (
		h.length && i.issues.push({ code: "unrecognized_keys", keys: h, input: n, inst: l, continue: !0 }),
		e.length ? Promise.all(e).then(() => i) : i
	);
}
var IM = se("$ZodObject", (e, n) => {
		It.init(e, n);
		const i = Object.getOwnPropertyDescriptor(n, "shape"),
			o = i?.get ? i.get.raw : (n.shape ?? {});
		if (o) {
			const g = () => {
				const p = { ...o };
				return (Object.defineProperty(n, "shape", { value: p }), (g.raw = p), p);
			};
			((g.raw = o), Object.defineProperty(n, "shape", { get: g }));
		}
		const u = og(() => ME(n));
		it(e, "propValues", (g) => {
			const p = g.def.shape,
				b = {};
			for (const y in p) {
				const w = p[y]._zod;
				if (w.values) {
					Object.prototype.hasOwnProperty.call(b, y) || Pa(b, y, new Set());
					for (const E of w.values) b[y].add(E);
					w.optin !== void 0 && b[y].add(void 0);
				}
			}
			return b;
		});
		const l = kc,
			f = n.catchall;
		let h;
		const m = kr.memoizer;
		(m?.attach(e),
			(e._zod.parse = (g, p) => {
				h ?? (h = u.value);
				const b = g.value;
				if (!l(b)) return (g.issues.push({ expected: "object", code: "invalid_type", input: b, inst: e }), g);
				g.value = m ? m.alloc(e, g, {}, p) : {};
				const y = [],
					w = h.shape,
					E = p?.abortEarly;
				let T = g.issues.length;
				for (const x of h.allKeys) {
					if (E && g.issues.length !== T) {
						if (si(g, T)) break;
						T = g.issues.length;
					}
					if (x === "__proto__") continue;
					const z = w[x],
						j = z._zod.optin,
						A = z._zod.optout,
						q = z._zod.run({ value: b[x], issues: [] }, p);
					q instanceof Promise ? y.push(q.then((N) => qc(N, g, x, b, j, A))) : qc(q, g, x, b, j, A);
				}
				return f ? DE(y, b, g, p, u.value, e, E === !0) : y.length ? Promise.all(y).then(() => g) : g;
			}));
	}),
	kM = se("$ZodObjectJIT", (e, n) => {
		IM.init(e, n);
		const i = e._zod.parse,
			o = og(() => ME(n)),
			u = kr.memoizer,
			l = (w) => {
				const E = o.value,
					T = E.symbolKeys,
					x = new FN(["payload", "ctx"], { shape: w, inst: e, memo: u, syms: T }),
					z = (N) => `shape[${N}]._zod.run({ value: input[${N}], issues: [] }, ctx)`,
					j = (N, I) => `
          let ${N}_ab = false;
          for (let i = 0; i < ${N}.issues.length; i++) {
            const iss = ${N}.issues[i];
            iss.path = iss.path ? [${I}, ...iss.path] : [${I}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${N}_ab = true;
          }
          if (${N}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
				x.write("const input = payload.value;");
				const A = Object.create(null);
				let q = 0;
				for (const N of E.allKeys) A[N] = `key_${q++}`;
				x.write(u ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
				for (const N of E.allKeys) {
					if (N === "__proto__") continue;
					const I = A[N],
						O = typeof N == "symbol" ? `syms[${T.indexOf(N)}]` : vR(N),
						L = `${O} in input`,
						$ = w[N],
						ne = $?._zod?.optin,
						M = ne !== void 0,
						R = $?._zod?.optout === "optional";
					if ((x.write(`const ${I} = ${z(O)};`), M && R)) {
						const P = ne === "optional" ? `${I}_present` : `${I}.value !== undefined || ${I}_present`;
						x.write(`
        const ${I}_present = ${L};
        if (!${I}.issues.length || ${I}_present) {
          if (${I}.issues.length) {${j(I, O)}
          }

          if (${P}) {
            newResult[${O}] = ${I}.value;
          }
        }

      `);
					} else
						M
							? (x.write(`
        if (${I}.issues.length) {${j(I, O)}
        }
      `),
								ne === "defaulted"
									? x.write(`newResult[${O}] = ${I}.value;`)
									: x.write(`
        if (${I}.value !== undefined || ${L}) {
          newResult[${O}] = ${I}.value;
        }
      `))
							: x.write(`
        const ${I}_present = ${L};
        if (${I}.issues.length) {${j(I, O)}
        }
        if (!${I}_present && !${I}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${O}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${I}_present) {
          newResult[${O}] = ${I}.value;
        }

      `);
				}
				return (x.write("payload.value = newResult;"), x.write("return payload;"), x.compile());
			};
		let f;
		const h = kc,
			m = !kr.jitless,
			p = m && pR.value,
			b = n.catchall;
		let y;
		e._zod.parse = (w, E) => {
			y ?? (y = o.value);
			const T = w.value;
			return h(T)
				? m && p && E?.async === !1 && E.jitless !== !0
					? (f || (f = l(n.shape)), (w = f(w, E)), b ? DE([], T, w, E, y, e, E?.abortEarly === !0) : w)
					: i(w, E)
				: (w.issues.push({ expected: "object", code: "invalid_type", input: T, inst: e }), w);
		};
	});
function Kb(e, n, i, o) {
	for (const l of e) if (l.issues.length === 0) return ((n.value = l.value), n);
	const u = e.filter((l) => !si(l));
	return u.length === 1
		? ((n.value = u[0].value), u[0])
		: (n.issues.push({
				code: "invalid_union",
				input: n.value,
				inst: i,
				errors: e.map((l) => l.issues.map((f) => es(f, o, Xi()))),
			}),
			n);
}
var jM = se("$ZodUnion", (e, n) => {
		(It.init(e, n),
			it(e, "optin", (o) =>
				o.def.options.some((u) => u._zod.optin === "defaulted")
					? "defaulted"
					: o.def.options.some((u) => u._zod.optin !== void 0)
						? "optional"
						: void 0,
			),
			it(e, "optout", (o) => (o.def.options.some((u) => u._zod.optout === "optional") ? "optional" : void 0)),
			it(e, "values", (o) => {
				if (o.def.options.every((u) => u._zod.values))
					return new Set(o.def.options.flatMap((u) => Array.from(u._zod.values)));
			}),
			it(e, "pattern", (o) => {
				if (o.def.options.every((u) => u._zod.pattern)) {
					const u = o.def.options.map((l) => l._zod.pattern);
					return new RegExp(`^(${u.map((l) => sg(l.source)).join("|")})$`);
				}
			}));
		const i = n.options.length === 1 ? n.options[0]._zod.run : null;
		e._zod.parse = (o, u) => {
			if (i) return i(o, u);
			let l = !1;
			const f = [];
			for (const h of n.options) {
				const m = h._zod.run({ value: o.value, issues: [] }, u);
				if (m instanceof Promise) (f.push(m), (l = !0));
				else {
					if (m.issues.length === 0) return m;
					f.push(m);
				}
			}
			return l ? Promise.all(f).then((h) => Kb(h, o, e, u)) : Kb(f, o, e, u);
		};
	}),
	qM = se("$ZodIntersection", (e, n) => {
		(It.init(e, n),
			(e._zod.parse = (i, o) => {
				const u = i.value,
					l = n.left._zod.run({ value: u, issues: [] }, o),
					f = n.right._zod.run({ value: u, issues: [] }, o);
				return l instanceof Promise || f instanceof Promise
					? Promise.all([l, f]).then(([h, m]) => Gb(i, h, m))
					: Gb(i, l, f);
			}));
	});
function Lm(e, n) {
	if (e === n) return { valid: !0, data: e };
	if (e instanceof Date && n instanceof Date && +e == +n) return { valid: !0, data: e };
	if (mu(e) && mu(n)) {
		const i = Object.keys(n),
			o = Object.keys(e).filter((l) => i.indexOf(l) !== -1),
			u = { ...e, ...n };
		Object.prototype.hasOwnProperty.call(u, "__proto__") && delete u.__proto__;
		for (const l of o) {
			if (l === "__proto__") continue;
			const f = Lm(e[l], n[l]);
			if (!f.valid) return { valid: !1, mergeErrorPath: [l, ...f.mergeErrorPath] };
			u[l] = f.data;
		}
		return { valid: !0, data: u };
	}
	if (Array.isArray(e) && Array.isArray(n)) {
		if (e.length !== n.length) return { valid: !1, mergeErrorPath: [] };
		const i = [];
		for (let o = 0; o < e.length; o++) {
			const u = e[o],
				l = n[o],
				f = Lm(u, l);
			if (!f.valid) return { valid: !1, mergeErrorPath: [o, ...f.mergeErrorPath] };
			i.push(f.data);
		}
		return { valid: !0, data: i };
	}
	return { valid: !1, mergeErrorPath: [] };
}
function Gb(e, n, i) {
	const o = new Map();
	let u;
	const l = new Map(),
		f = (g, p) => {
			let b;
			if (g.code === "unrecognized_keys" && !g.path?.length) (u ?? (u = g), (b = g.keys));
			else if (g.code === "invalid_key" && g.origin === "record" && g.path?.length === 1) {
				const y = String(g.path[0]);
				(l.has(y) || l.set(y, g), (b = [y]));
			} else return !1;
			for (const y of b) (o.has(y) || o.set(y, {}), (o.get(y)[p] = !0));
			return !0;
		};
	for (const g of n.issues) f(g, "l") || e.issues.push(g);
	for (const g of i.issues) f(g, "r") || e.issues.push(g);
	const h = [...o].filter(([, g]) => g.l && g.r).map(([g]) => g);
	if (h.length) {
		const g = u ? h.filter((p) => u.keys.includes(p)) : [];
		g.length && e.issues.push({ ...u, keys: g });
		for (const p of h) !g.includes(p) && l.has(p) && e.issues.push(l.get(p));
	}
	const m = Lm(n.value, i.value);
	if (!m.valid) {
		if (si(e)) return e;
		throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(m.mergeErrorPath)}`);
	}
	return ((e.value = m.data), e);
}
var LM = se("$ZodEnum", (e, n) => {
		It.init(e, n);
		const i = Im(n.entries),
			o = new Set(i);
		((e._zod.values = o),
			it(e, "pattern", (u) => {
				const l = Im(u.def.entries).filter((f) => bR.has(typeof f));
				return new RegExp(l.length ? `^(${l.map((f) => Fo(f.toString())).join("|")})$` : "^[^\\s\\S]$");
			}),
			(e._zod.parse = (u, l) => {
				const f = u.value;
				return (o.has(f) || u.issues.push({ code: "invalid_value", values: i, input: f, inst: e }), u);
			}));
	}),
	UM = se("$ZodLiteral", (e, n) => {
		It.init(e, n);
		const i = new Set(n.values);
		((e._zod.values = i),
			it(e, "pattern", (o) => {
				const u = o.def.values;
				return new RegExp(
					u.length
						? `^(${u.map((l) => (typeof l == "string" ? Fo(l) : l ? Fo(l.toString()) : String(l))).join("|")})$`
						: "^[^\\s\\S]$",
				);
			}),
			(e._zod.parse = (o, u) => {
				const l = o.value;
				return (i.has(l) || o.issues.push({ code: "invalid_value", values: n.values, input: l, inst: e }), o);
			}));
	}),
	VM = se("$ZodTransform", (e, n) => {
		(It.init(e, n),
			(e._zod.optin = "optional"),
			kr.memoizer?.guard(e),
			(e._zod.parse = (i, o) => {
				if (o.direction === "backward") throw new bE(e.constructor.name);
				const u = n.transform(i.value, i);
				if (o.async) return (u instanceof Promise ? u : Promise.resolve(u)).then((l) => ((i.value = l), i));
				if (u instanceof Promise) throw new Da();
				return ((i.value = u), i);
			}));
	});
function Xb(e, n) {
	return ((e.value = n.issues.length ? void 0 : n.value), e);
}
var zE = se("$ZodOptional", (e, n) => {
		(It.init(e, n),
			it(e, "optin", (i) => (i.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional")),
			(e._zod.optout = "optional"),
			it(e, "values", (i) => {
				const o = i.def.innerType._zod.values;
				return o ? new Set([...o, void 0]) : void 0;
			}),
			it(e, "pattern", (i) => {
				const o = i.def.innerType._zod.pattern;
				return o ? new RegExp(`^(${sg(o.source)})?$`) : void 0;
			}),
			(e._zod.parse = (i, o) => {
				if (i.value === void 0) {
					if (n.innerType._zod.optin !== "defaulted") return i;
					const u = n.innerType._zod.run({ value: i.value, issues: [] }, o);
					return u instanceof Promise ? u.then((l) => Xb(i, l)) : Xb(i, u);
				}
				return n.innerType._zod.run(i, o);
			}));
	}),
	BM = se("$ZodExactOptional", (e, n) => {
		(zE.init(e, n),
			it(e, "values", (i) => i.def.innerType._zod.values),
			it(e, "pattern", (i) => i.def.innerType._zod.pattern),
			(e._zod.parse = (i, o) => n.innerType._zod.run(i, o)));
	}),
	PM = se("$ZodNullable", (e, n) => {
		(It.init(e, n),
			it(e, "optin", (i) => i.def.innerType._zod.optin),
			it(e, "optout", (i) => i.def.innerType._zod.optout),
			it(e, "pattern", (i) => {
				const o = i.def.innerType._zod.pattern;
				return o ? new RegExp(`^(${sg(o.source)}|null)$`) : void 0;
			}),
			it(e, "values", (i) => (i.def.innerType._zod.values ? new Set([...i.def.innerType._zod.values, null]) : void 0)),
			(e._zod.parse = (i, o) => (i.value === null ? i : n.innerType._zod.run(i, o))));
	}),
	$M = se("$ZodDefault", (e, n) => {
		(It.init(e, n),
			(e._zod.optin = "defaulted"),
			it(e, "values", (i) => i.def.innerType._zod.values),
			(e._zod.parse = (i, o) => {
				if (o.direction === "backward") return n.innerType._zod.run(i, o);
				if (i.value === void 0) return ((i.value = n.defaultValue), i);
				const u = n.innerType._zod.run(i, o);
				return u instanceof Promise ? u.then((l) => Jb(l, n)) : Jb(u, n);
			}));
	});
function Jb(e, n) {
	return (e.value === void 0 && (e.value = n.defaultValue), e);
}
var HM = se("$ZodPrefault", (e, n) => {
		(It.init(e, n),
			(e._zod.optin = "defaulted"),
			it(e, "values", (i) => i.def.innerType._zod.values),
			(e._zod.parse = (i, o) => (
				o.direction === "backward" || (i.value === void 0 && (i.value = n.defaultValue)),
				n.innerType._zod.run(i, o)
			)));
	}),
	ZM = se("$ZodNonOptional", (e, n) => {
		(It.init(e, n),
			it(e, "values", (i) => {
				const o = i.def.innerType._zod.values;
				return o ? new Set([...o].filter((u) => u !== void 0)) : void 0;
			}),
			(e._zod.parse = (i, o) => {
				const u = n.innerType._zod.run(i, o);
				return u instanceof Promise ? u.then((l) => Wb(l, e)) : Wb(u, e);
			}));
	});
function Wb(e, n) {
	return (
		!e.issues.length &&
			e.value === void 0 &&
			e.issues.push({ code: "invalid_type", expected: "nonoptional", input: e.value, inst: n }),
		e
	);
}
function eS(e, n, i, o) {
	return n.issues.length
		? ((e.value = i.catchValue({
				...n,
				value: e.value,
				error: { issues: n.issues.map((u) => es(u, o, Xi())) },
				input: e.value,
			})),
			e)
		: ((e.value = n.value), n.memo && (e.memo = !0), e);
}
var FM = se("$ZodCatch", (e, n) => {
		(It.init(e, n),
			it(e, "optin", (i) => (i.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional")),
			it(e, "optout", (i) => i.def.innerType._zod.optout),
			it(e, "values", (i) => i.def.innerType._zod.values),
			(e._zod.parse = (i, o) => {
				if (o.direction === "backward") return n.innerType._zod.run(i, o);
				const u = n.innerType._zod.run({ value: i.value, issues: [] }, o);
				return u instanceof Promise ? u.then((l) => eS(i, l, n, o)) : eS(i, u, n, o);
			}));
	}),
	QM = se("$ZodPipe", (e, n) => {
		(It.init(e, n),
			it(e, "values", (i) => i.def.in._zod.values),
			it(e, "optin", (i) => i.def.in._zod.optin),
			it(e, "optout", (i) => i.def.out._zod.optout),
			it(e, "propValues", (i) => i.def.in._zod.propValues),
			(e._zod.parse = (i, o) => {
				if (o.direction === "backward") {
					const l = n.out._zod.run(i, o);
					return l instanceof Promise ? l.then((f) => mc(f, n.in, o)) : mc(l, n.in, o);
				}
				const u = n.in._zod.run(i, o);
				return u instanceof Promise ? u.then((l) => mc(l, n.out, o)) : mc(u, n.out, o);
			}));
	});
function mc(e, n, i) {
	return e.issues.some((o) => o.code !== "unrecognized_keys")
		? ((e.aborted = !0), e)
		: n._zod.run({ value: e.value, issues: e.issues }, i);
}
var YM = se("$ZodReadonly", (e, n) => {
	(It.init(e, n),
		it(e, "propValues", (i) => i.def.innerType._zod.propValues),
		it(e, "values", (i) => i.def.innerType._zod.values),
		it(e, "optin", (i) => i.def.innerType?._zod?.optin),
		it(e, "optout", (i) => i.def.innerType?._zod?.optout),
		(e._zod.parse = (i, o) => {
			if (o.direction === "backward") return n.innerType._zod.run(i, o);
			const u = n.innerType._zod.run(i, o);
			return u instanceof Promise ? u.then(tS) : tS(u);
		}));
});
function tS(e) {
	return (e.memo || (e.value = Object.freeze(e.value)), e);
}
var KM = se("$ZodCustom", (e, n) => {
	(kn.init(e, n),
		It.init(e, n),
		(e._zod.parse = (i, o) => i),
		(e._zod.check = (i) => {
			const o = i.value,
				u = n.fn(o);
			if (u instanceof Promise) return u.then((l) => nS(l, i, o, e));
			nS(u, i, o, e);
		}));
});
function nS(e, n, i, o) {
	if (!e) {
		const u = { code: "custom", input: i, inst: o, path: [...(o._zod.def.path ?? [])], continue: !o._zod.def.abort };
		(o._zod.def.params && (u.params = o._zod.def.params), n.issues.push(gu(u)));
	}
}
var GM = class extends Error {
		constructor() {
			(super("Cannot parse a reference cycle that closes through a transform"), (this.name = "ZodCyclicError"));
		}
	},
	Um = "~memo",
	rS = [];
function IE(e) {
	return e !== null && typeof e == "object";
}
function hm(e) {
	return e.map((n) => (n.path ? { ...n, path: n.path.slice() } : { ...n }));
}
var kE = new WeakMap(),
	ru = 0,
	xc = 1,
	ou = 2;
function Oc(e, n, i) {
	const o = kE.get(e);
	if (o !== void 0) return o ? ou : ru;
	if (n.has(e)) return ou;
	n.add(e);
	let u = ru;
	const l = (g) => {
			if (u !== ou && g?._zod) {
				const p = Oc(g, n, i);
				p > u && (u = p);
			}
		},
		f = (g, p) => {
			let b = ru;
			for (const y of Reflect.ownKeys(g)) {
				const w = Object.getOwnPropertyDescriptor(g, y);
				if (p && !w.enumerable) continue;
				const E = w.get ? xc : w.value?._zod ? Oc(w.value, n, i) : ru;
				E > b && (b = E);
			}
			return b;
		},
		h = (g) => {
			g > u && (u = g);
		},
		m = e._zod.def;
	switch (m.type) {
		case "object": {
			const g = uE(m);
			(h(g ? f(g, !0) : xc), l(m.catchall));
			break;
		}
		case "array":
			l(m.element);
			break;
		case "tuple":
			for (const g of m.items) l(g);
			l(m.rest);
			break;
		case "record":
		case "map":
			(l(m.keyType), l(m.valueType));
			break;
		case "set":
			l(m.valueType);
			break;
		case "union":
			for (const g of m.options) l(g);
			break;
		case "intersection":
			(l(m.left), l(m.right));
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			l(m.innerType);
			break;
		case "pipe":
			(l(m.in), l(m.out));
			break;
		case "function":
			(l(m.input), l(m.output));
			break;
		case "lazy": {
			const g = m._cachedInner ?? (i ? e._zod.innerType : void 0);
			h(g ? Oc(g, n, !1) : xc);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom":
			break;
		default:
			for (const g in m) {
				const p = Object.getOwnPropertyDescriptor(m, g);
				if (!p || p.get) continue;
				const b = p.value;
				if (!(!b || typeof b != "object")) {
					if (b._zod) l(b);
					else if (Array.isArray(b)) for (const y of b) l(y);
				}
			}
	}
	return (n.delete(e), XM(e, u));
}
function XM(e, n) {
	return (n !== xc && kE.set(e, n === ou), n);
}
function JM(e, n) {
	let i = e.buckets.get(n);
	return (i || ((i = new WeakMap()), e.buckets.set(n, i)), i);
}
var gc,
	vc = [],
	WM = {
		alloc(e, n, i) {
			const o = gc;
			if (!o) return i;
			gc = void 0;
			const u = { value: i, issues: null };
			return (o.set(n.value, u), vc.push(u), i);
		},
		guard(e) {
			var n;
			((n = e._zod).deferred ?? (n.deferred = []),
				e._zod.deferred.push(() => {
					const i = e._zod.parse,
						o = (u, l) => {
							if (l.direction !== "backward" && tD(l, u.value)) throw new GM();
							return i(u, l);
						};
					((e._zod.parse = o), e._zod.run === i && (e._zod.run = o));
				}));
		},
		attach(e) {
			var n;
			let i,
				o = !1,
				u,
				l;
			((n = e._zod).deferred ?? (n.deferred = []),
				e._zod.deferred.push(() => {
					const f = e._zod.parse,
						h = (m, g) => {
							if (i === void 0) {
								const z = Oc(e, new Set(), !1);
								if (z === ru) return ((e._zod.parse = f), e._zod.run === h && (e._zod.run = f), f(m, g));
								z === ou || o ? (i = !0) : (o = !0);
							}
							const p = m.value;
							if (!IE(p)) return f(m, g);
							let b = g[Um];
							b || ((b = { buckets: new WeakMap(), backEdges: void 0 }), (g[Um] = b));
							let y;
							u === g ? (y = l) : ((y = JM(b, e)), (u = g), (l = y));
							const w = y.get(p);
							if (w)
								return (
									(m.value = w.value),
									w.issues
										? w.issues.length && m.issues.push(...hm(w.issues))
										: ((m.memo = !0), b.backEdges ?? (b.backEdges = new WeakSet()), b.backEdges.add(w.value)),
									m
								);
							gc = y;
							const E = vc.length,
								T = f(m, g);
							gc = void 0;
							const x = vc.length > E ? vc.pop() : void 0;
							return T instanceof Promise
								? T.then((z) => (x && (x.issues = z.issues.length ? hm(z.issues) : rS), z))
								: (x && (x.issues = T.issues.length ? hm(T.issues) : rS), T);
						};
					((e._zod.parse = h), e._zod.run === f && (e._zod.run = h));
				}));
		},
	};
function eD() {
	return WM;
}
function tD(e, n) {
	const i = e[Um]?.backEdges;
	return i !== void 0 && IE(n) && i.has(n);
}
var nD = () => {
	const e = {
		string: { unit: "characters", verb: "to have" },
		file: { unit: "bytes", verb: "to have" },
		array: { unit: "items", verb: "to have" },
		set: { unit: "items", verb: "to have" },
		map: { unit: "entries", verb: "to have" },
	};
	function n(l) {
		return e[l] ?? null;
	}
	const i = {
			regex: "input",
			email: "email address",
			url: "URL",
			emoji: "emoji",
			uuid: "UUID",
			uuidv4: "UUIDv4",
			uuidv6: "UUIDv6",
			nanoid: "nanoid",
			guid: "GUID",
			cuid: "cuid",
			cuid2: "cuid2",
			ulid: "ULID",
			xid: "XID",
			ksuid: "KSUID",
			datetime: "ISO datetime",
			date: "ISO date",
			time: "ISO time",
			duration: "ISO duration",
			ipv4: "IPv4 address",
			ipv6: "IPv6 address",
			mac: "MAC address",
			cidrv4: "IPv4 range",
			cidrv6: "IPv6 range",
			base64: "base64-encoded string",
			base64url: "base64url-encoded string",
			json_string: "JSON string",
			e164: "E.164 number",
			currency_code: "currency code",
			credit_card: "credit card number",
			iban: "IBAN",
			jwt: "JWT",
			template_literal: "input",
		},
		o = { nan: "NaN" };
	function u(l, f) {
		return l === "number" && typeof f == "number" && !Number.isFinite(f) ? String(f) : (o[l] ?? l);
	}
	return (l) => {
		switch (l.code) {
			case "invalid_type":
				return `Invalid input: expected ${u(l.expected)}, received ${u(NR(l.input), l.input)}`;
			case "invalid_value":
				return l.values.length === 1
					? `Invalid input: expected ${hE(l.values[0])}`
					: `Invalid option: expected one of ${Vb(l.values, "|")}`;
			case "too_big": {
				const f = l.exact ? "exactly " : l.inclusive ? "<=" : "<",
					h = n(l.origin);
				return h
					? `Too big: expected ${l.origin ?? "value"} to have ${f}${l.maximum.toString()} ${h.unit ?? "elements"}`
					: `Too big: expected ${l.origin ?? "value"} to be ${f}${l.maximum.toString()}`;
			}
			case "too_small": {
				const f = l.exact ? "exactly " : l.inclusive ? ">=" : ">",
					h = n(l.origin);
				return h
					? `Too small: expected ${l.origin} to have ${f}${l.minimum.toString()} ${h.unit}`
					: `Too small: expected ${l.origin} to be ${f}${l.minimum.toString()}`;
			}
			case "invalid_format": {
				const f = l;
				return f.format === "starts_with"
					? `Invalid string: must start with "${f.prefix}"`
					: f.format === "ends_with"
						? `Invalid string: must end with "${f.suffix}"`
						: f.format === "includes"
							? `Invalid string: must include "${f.includes}"`
							: f.format === "regex"
								? `Invalid string: must match pattern ${f.pattern}`
								: `Invalid ${i[f.format] ?? l.format}`;
			}
			case "not_multiple_of":
				return `Invalid number: must be a multiple of ${l.divisor}`;
			case "unrecognized_keys":
				return `Unrecognized key${l.keys.length > 1 ? "s" : ""}: ${Vb(l.keys, ", ")}`;
			case "invalid_key":
				return `Invalid key in ${l.origin}`;
			case "invalid_union":
				return l.options && Array.isArray(l.options) && l.options.length > 0
					? `Invalid discriminator value. Expected ${l.options.map((f) => `'${f}'`).join(" | ")}`
					: l.inclusive === !1
						? "Invalid input: more than one option matched"
						: "Invalid input";
			case "invalid_element":
				return `Invalid value in ${l.origin}`;
			default:
				return "Invalid input";
		}
	};
};
function rD() {
	return { localeError: nD() };
}
var iS,
	iD = class {
		constructor() {
			((this._map = new WeakMap()), (this._idmap = new Map()));
		}
		add(e, ...n) {
			const i = n[0];
			return (this._map.set(e, i), i && typeof i == "object" && "id" in i && this._idmap.set(i.id, e), this);
		}
		clear() {
			return ((this._map = new WeakMap()), (this._idmap = new Map()), this);
		}
		remove(e) {
			const n = this._map.get(e);
			return (n && typeof n == "object" && "id" in n && this._idmap.delete(n.id), this._map.delete(e), this);
		}
		get(e) {
			const n = e._zod.parent;
			if (n) {
				const i = { ...(this.get(n) ?? {}) };
				delete i.id;
				const o = { ...i, ...this._map.get(e) };
				return Object.keys(o).length ? o : void 0;
			}
			return this._map.get(e);
		}
		has(e) {
			return this._map.has(e);
		}
	};
function aD() {
	return new iD();
}
(iS = globalThis).__zod_globalRegistry ?? (iS.__zod_globalRegistry = aD());
var iu = globalThis.__zod_globalRegistry;
function jE(e) {
	return (e.checks && (e.checks = [...e.checks]), e);
}
function oD(e, n) {
	return new e(jE({ type: "string", ...De(n) }));
}
function sD(e, n) {
	return new e({ type: "string", format: "email", check: "string_format", abort: !1, ...De(n) });
}
function uD(e, n) {
	return new e({ type: "string", format: "guid", check: "string_format", abort: !1, ...De(n) });
}
function lD(e, n) {
	return new e({ type: "string", format: "uuid", check: "string_format", abort: !1, ...De(n) });
}
function cD(e, n) {
	return new e({ type: "string", format: "uuid", check: "string_format", abort: !1, version: "v4", ...De(n) });
}
function fD(e, n) {
	return new e({ type: "string", format: "uuid", check: "string_format", abort: !1, version: "v6", ...De(n) });
}
function dD(e, n) {
	return new e({ type: "string", format: "uuid", check: "string_format", abort: !1, version: "v7", ...De(n) });
}
function hD(e, n) {
	return new e({ type: "string", format: "url", check: "string_format", abort: !1, ...De(n) });
}
function mD(e, n) {
	return new e({ type: "string", format: "emoji", check: "string_format", abort: !1, ...De(n) });
}
function gD(e, n) {
	return new e({ type: "string", format: "nanoid", check: "string_format", abort: !1, ...De(n) });
}
function vD(e, n) {
	return new e({ type: "string", format: "cuid", check: "string_format", abort: !1, ...De(n) });
}
function yD(e, n) {
	return new e({ type: "string", format: "cuid2", check: "string_format", abort: !1, ...De(n) });
}
function pD(e, n) {
	return new e({ type: "string", format: "ulid", check: "string_format", abort: !1, ...De(n) });
}
function bD(e, n) {
	return new e({ type: "string", format: "xid", check: "string_format", abort: !1, ...De(n) });
}
function SD(e, n) {
	return new e({ type: "string", format: "ksuid", check: "string_format", abort: !1, ...De(n) });
}
function wD(e, n) {
	return new e({ type: "string", format: "ipv4", check: "string_format", abort: !1, ...De(n) });
}
function ED(e, n) {
	return new e({ type: "string", format: "ipv6", check: "string_format", abort: !1, ...De(n) });
}
function _D(e, n) {
	return new e({ type: "string", format: "cidrv4", check: "string_format", abort: !1, ...De(n) });
}
function CD(e, n) {
	return new e({ type: "string", format: "cidrv6", check: "string_format", abort: !1, ...De(n) });
}
function TD(e, n) {
	return new e({ type: "string", format: "base64", check: "string_format", abort: !1, ...De(n) });
}
function xD(e, n) {
	return new e({ type: "string", format: "base64url", check: "string_format", abort: !1, ...De(n) });
}
function OD(e, n) {
	return new e({ type: "string", format: "e164", check: "string_format", abort: !1, ...De(n) });
}
function AD(e, n) {
	return new e({ type: "string", format: "jwt", check: "string_format", abort: !1, ...De(n) });
}
function RD(e, n) {
	return new e({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: !1,
		local: !1,
		precision: null,
		...De(n),
	});
}
function ND(e, n) {
	return new e({ type: "string", format: "date", check: "string_format", ...De(n) });
}
function MD(e, n) {
	return new e({ type: "string", format: "time", check: "string_format", precision: null, ...De(n) });
}
function DD(e, n) {
	return new e({ type: "string", format: "duration", check: "string_format", ...De(n) });
}
function zD(e, n) {
	return new e(jE({ type: "number", checks: [], ...De(n) }));
}
function ID(e, n) {
	return new e({ type: "number", check: "number_format", abort: !1, format: "safeint", ...De(n) });
}
function kD(e) {
	return new e({ type: "unknown" });
}
function jD(e, n) {
	return new e({ type: "never", ...De(n) });
}
function aS(e, n) {
	return new EE({ check: "less_than", ...De(n), value: e, inclusive: !1 });
}
function mm(e, n) {
	return new EE({ check: "less_than", ...De(n), value: e, inclusive: !0 });
}
function oS(e, n) {
	return new _E({ check: "greater_than", ...De(n), value: e, inclusive: !1 });
}
function gm(e, n) {
	return new _E({ check: "greater_than", ...De(n), value: e, inclusive: !0 });
}
function sS(e, n) {
	return new IN({ check: "multiple_of", ...De(n), value: e });
}
function qE(e, n) {
	return new jN({ check: "max_length", ...De(n), maximum: e });
}
function Lc(e, n) {
	return new qN({ check: "min_length", ...De(n), minimum: e });
}
function LE(e, n) {
	return new LN({ check: "length_equals", ...De(n), length: e });
}
function qD(e, n) {
	return new UN({ check: "string_format", format: "regex", ...De(n), pattern: e });
}
function LD(e) {
	return new VN({ check: "string_format", format: "lowercase", ...De(e) });
}
function UD(e) {
	return new BN({ check: "string_format", format: "uppercase", ...De(e) });
}
function VD(e, n) {
	return new PN({ check: "string_format", format: "includes", ...De(n), includes: e });
}
function BD(e, n) {
	return new $N({ check: "string_format", format: "starts_with", ...De(n), prefix: e });
}
function PD(e, n) {
	return new HN({ check: "string_format", format: "ends_with", ...De(n), suffix: e });
}
function ts(e) {
	return new ZN({ check: "overwrite", tx: e });
}
function $D(e) {
	return ts((n) => n.normalize(e));
}
function HD() {
	return ts((e) => e.trim());
}
function ZD() {
	return ts((e) => e.toLowerCase());
}
function FD() {
	return ts((e) => e.toUpperCase());
}
function QD() {
	return ts((e) => yR(e));
}
function YD(e, n, i) {
	return new e({ type: "array", element: n, ...De(i) });
}
function KD(e, n, i) {
	return new e({ type: "custom", check: "custom", fn: n, ...De(i) });
}
function GD(e, n) {
	const i = XD(
		(o) => (
			(o.addIssue = (u) => {
				if (typeof u == "string") o.issues.push(gu(u, o.value, i._zod.def));
				else {
					const l = u;
					(l.fatal && (l.continue = !1),
						l.code ?? (l.code = "custom"),
						"input" in l || (l.input = o.value),
						l.inst ?? (l.inst = i),
						l.continue ?? (l.continue = !i._zod.def.abort),
						o.issues.push(gu(l)));
				}
			}),
			e(o.value, o)
		),
		n,
	);
	return i;
}
function XD(e, n) {
	const i = new kn({ check: "custom", ...De(n) });
	return ((i._zod.check = e), i);
}
function su(e, ...n) {
	for (const i of n)
		for (const o of Reflect.ownKeys(i)) Object.prototype.propertyIsEnumerable.call(i, o) && Pa(e, o, i[o]);
	return e;
}
function UE(e) {
	let n = e?.target ?? "draft-2020-12";
	return (
		n === "draft-4" && (n = "draft-04"),
		n === "draft-7" && (n = "draft-07"),
		{
			processors: e.processors ?? {},
			metadataRegistry: e?.metadata ?? iu,
			target: n,
			unrepresentable: e?.unrepresentable ?? "throw",
			override: e?.override ?? (() => {}),
			io: e?.io ?? "output",
			counter: 0,
			seen: new Map(),
			sharedDefsExtractedFor: void 0,
			sharedEmitDoneFor: void 0,
			cycles: e?.cycles ?? "ref",
			reused: e?.reused ?? "inline",
			intersections: [],
			deferred: [],
			external: e?.external ?? void 0,
		}
	);
}
function Fi(e, n, i, o, u) {
	const l =
		typeof n.unrepresentable == "function"
			? n.unrepresentable({ zodSchema: e, path: o.path, message: u })
			: n.unrepresentable;
	if (l === "any") return !1;
	if (l === void 0 || l === "throw") throw new Error(u);
	return (Object.assign(i, l), !0);
}
function fn(e, n, i = { path: [], schemaPath: [] }) {
	var o;
	const u = e._zod.def,
		l = n.seen.get(e);
	if (l) return (l.count++, i.schemaPath.includes(e) && (l.cycle = i.path), l.schema);
	const f = { schema: {}, count: 1, cycle: void 0, path: i.path };
	(n.seen.set(e, f), (n.sharedDefsExtractedFor = void 0), (n.sharedEmitDoneFor = void 0));
	const h = e._zod.toJSONSchema?.();
	if (h) f.schema = h;
	else {
		const g = { ...i, schemaPath: [...i.schemaPath, e], path: i.path };
		if (e._zod.processJSONSchema) e._zod.processJSONSchema(n, f.schema, g);
		else {
			const b = f.schema,
				y = n.processors[u.type];
			if (!y) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${u.type}`);
			y(e, n, b, g);
		}
		const p = e._zod.parent;
		p && (f.ref || (f.ref = p), fn(p, n, g), (n.seen.get(p).isParent = !0));
	}
	const m = n.metadataRegistry.get(e);
	return (
		m && su(f.schema, m),
		n.io === "input" && _n(e) && (delete f.schema.examples, delete f.schema.default),
		n.io === "input" && "_prefault" in f.schema && ((o = f.schema).default ?? (o.default = f.schema._prefault)),
		delete f.schema._prefault,
		n.seen.get(e).schema
	);
}
function uS(e) {
	return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function VE(e, n) {
	const i = e.seen.get(n);
	if (!i) throw new Error("Unprocessed schema. This is a bug in Zod.");
	if (e.external && e.sharedDefsExtractedFor === e.external) return;
	const o = new Map();
	for (const f of e.seen.entries()) {
		const h = e.metadataRegistry.get(f[0])?.id;
		if (h) {
			const m = o.get(h);
			if (m && m !== f[0])
				throw new Error(
					`Duplicate schema id "${h}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
				);
			o.set(h, f[0]);
		}
	}
	const u = (f) => {
			const h = e.target === "draft-2020-12" ? "$defs" : "definitions";
			if (e.external) {
				const b = e.external.registry.get(f[0])?.id,
					y = e.external.uri ?? ((E) => E);
				if (b) return { ref: y(b) };
				const w = f[1].defId ?? f[1].schema.id ?? `schema${e.counter++}`;
				return ((f[1].defId = w), { defId: w, ref: `${y("__shared")}#/${h}/${uS(w)}` });
			}
			const m = "#",
				g = `${m}/${h}/`;
			if (f[1] === i && !f[1].schema.id) return { ref: m };
			const p = f[1].schema.id ?? `__schema${e.counter++}`;
			return { defId: p, ref: g + uS(p) };
		},
		l = (f) => {
			if (f[1].schema.$ref) return;
			const h = f[1],
				{ ref: m, defId: g } = u(f);
			((h.def = { ...h.schema }), g && (h.defId = g));
			const p = h.schema;
			for (const b in p) delete p[b];
			p.$ref = m;
		};
	if (e.cycles === "throw")
		for (const f of e.seen.entries()) {
			const h = f[1];
			if (h.cycle)
				throw new Error(`Cycle detected: #/${h.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
		}
	for (const f of e.seen.entries()) {
		const h = f[1];
		if (n === f[0]) {
			l(f);
			continue;
		}
		if (e.external) {
			const m = e.external.registry.get(f[0])?.id;
			if (n !== f[0] && m) {
				l(f);
				continue;
			}
		}
		if (e.metadataRegistry.get(f[0])?.id) {
			l(f);
			continue;
		}
		if (h.cycle) {
			l(f);
			continue;
		}
		h.count > 1 && e.reused === "ref" && l(f);
	}
	e.external && (e.sharedDefsExtractedFor = e.external);
}
function BE(e) {
	const n = e.anyOf;
	if (!Array.isArray(n) || n.length === 0 || e.type !== void 0) return;
	const i = [];
	for (const o of n) {
		if (!o || typeof o != "object") return;
		BE(o);
		const u = Object.keys(o);
		if (u.length !== 1 || u[0] !== "type") return;
		const l = o.type;
		for (const f of Array.isArray(l) ? l : [l]) {
			if (typeof f != "string") return;
			i.includes(f) || i.push(f);
		}
	}
	(delete e.anyOf, (e.type = i.length === 1 ? i[0] : i));
}
var PE = new Set(["type", "properties", "required", "additionalProperties"]),
	lS = ["oneOf", "anyOf"];
function cS(e) {
	const n = e.additionalProperties;
	return n === void 0 || n === !1 || typeof n != "object" || n === null ? null : Object.keys(n).length ? n : null;
}
function Vm(e) {
	const n = [];
	for (const l of e) {
		if (typeof l != "object" || l.type !== "object") return null;
		for (const f in l) if (!PE.has(f)) return null;
		n.push(l);
	}
	const i = {},
		o = new Set();
	for (const l of n) {
		for (const f in l.properties) {
			if (Object.prototype.hasOwnProperty.call(i, f)) continue;
			const h = [];
			for (const g of n) {
				const p = g.properties?.[f] ?? cS(g);
				p != null && (h.some((b) => JSON.stringify(b) === JSON.stringify(p)) || h.push(p));
			}
			const m = h.length === 1 ? h[0] : (Vm(h) ?? { allOf: h });
			Pa(i, f, m);
		}
		for (const f of l.required ?? []) o.add(f);
	}
	const u = { type: "object", properties: i };
	if ((o.size && (u.required = [...o]), n.every((l) => l.additionalProperties === !1))) u.additionalProperties = !1;
	else {
		const l = [];
		for (const f of n) {
			const h = cS(f);
			h && !l.some((m) => JSON.stringify(m) === JSON.stringify(h)) && l.push(h);
		}
		l.length === 1 ? (u.additionalProperties = l[0]) : l.length > 1 && (u.additionalProperties = { allOf: l });
	}
	return u;
}
function JD(e) {
	const n = e.allOf;
	if (!Array.isArray(n) || n.length < 2) return;
	for (const u of PE) if (u in e) return;
	const i = n.filter((u) => lS.some((l) => Array.isArray(u[l])));
	let o = null;
	if (!i.length) o = Vm(n);
	else {
		const u = i[0],
			l = lS.find((m) => Array.isArray(u[m]));
		if (Object.keys(u).length !== 1) return;
		const f = n.filter((m) => m !== u),
			h = u[l].map((m) => Vm([...f, m]));
		if (h.some((m) => !m)) return;
		o = { [l]: h };
	}
	o && (delete e.allOf, su(e, o));
}
function $E(e, n) {
	const i = e.seen.get(n);
	if (!i) throw new Error("Unprocessed schema. This is a bug in Zod.");
	const o = (h) => {
		const m = e.seen.get(h);
		if (m.ref === null) return;
		const g = m.def ?? m.schema,
			p = { ...g },
			b = m.ref;
		if (((m.ref = null), b)) {
			o(b);
			const w = e.seen.get(b),
				E = w.schema;
			if (
				(E.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0")
					? ((g.allOf = g.allOf ?? []), g.allOf.push(E))
					: su(g, E),
				su(g, p),
				h._zod.parent === b)
			)
				for (const T in g) T === "$ref" || T === "allOf" || T in p || delete g[T];
			if (E.$ref && w.def)
				for (const T in g)
					T === "$ref" ||
						T === "allOf" ||
						(T in w.def && JSON.stringify(g[T]) === JSON.stringify(w.def[T]) && delete g[T]);
		}
		const y = h._zod.parent;
		if (y && y !== b) {
			o(y);
			const w = e.seen.get(y);
			if (w?.schema.$ref && ((g.$ref = w.schema.$ref), w.def))
				for (const E in g)
					E === "$ref" ||
						E === "allOf" ||
						(E in w.def && JSON.stringify(g[E]) === JSON.stringify(w.def[E]) && delete g[E]);
		}
		e.override({ zodSchema: h, jsonSchema: g, path: m.path ?? [] });
	};
	if (!e.external || e.sharedEmitDoneFor !== e.external) {
		for (const h of [...e.seen.entries()].reverse()) o(h[0]);
		if (e.target !== "openapi-3.0") for (const h of e.seen.entries()) BE(h[1].def ?? h[1].schema);
		for (const h of e.deferred) h();
		if (e.intersections.length) {
			const h = new Map();
			for (const m of e.seen.values())
				for (const g of [m.schema, m.def]) {
					const p = g?.allOf;
					if (!Array.isArray(p)) continue;
					const b = h.get(p);
					b ? b.push(g) : h.set(p, [g]);
				}
			for (const m of e.intersections) for (const g of h.get(m) ?? []) JD(g);
		}
	}
	const u = {};
	if (
		(e.target === "draft-2020-12"
			? (u.$schema = "https://json-schema.org/draft/2020-12/schema")
			: e.target === "draft-07"
				? (u.$schema = "http://json-schema.org/draft-07/schema#")
				: e.target === "draft-04"
					? (u.$schema = "http://json-schema.org/draft-04/schema#")
					: e.target,
		e.external?.uri)
	) {
		const h = e.external.registry.get(n)?.id;
		if (!h) throw new Error("Schema is missing an `id` property");
		u.$id = e.external.uri(h);
	}
	su(u, i.defId ? i.schema : (i.def ?? i.schema));
	const l = e.metadataRegistry.get(n)?.id;
	l !== void 0 && u.id === l && delete u.id;
	const f = e.external?.defs ?? {};
	if (!e.external || e.sharedEmitDoneFor !== e.external)
		for (const h of e.seen.entries()) {
			const m = h[1];
			m.def && m.defId && (m.def.id === m.defId && delete m.def.id, Pa(f, m.defId, m.def));
		}
	(e.external && (e.sharedEmitDoneFor = e.external),
		e.external || (Object.keys(f).length > 0 && (e.target === "draft-2020-12" ? (u.$defs = f) : (u.definitions = f))));
	try {
		const h = JSON.parse(JSON.stringify(u));
		return (
			Object.defineProperty(h, "~standard", {
				value: {
					...n["~standard"],
					jsonSchema: { input: Uc(n, "input", e.processors), output: Uc(n, "output", e.processors) },
				},
				enumerable: !1,
				writable: !1,
			}),
			h
		);
	} catch {
		throw new Error("Error converting schema to JSON.");
	}
}
function _n(e, n) {
	const i = n ?? { seen: new Set() };
	if (i.seen.has(e)) return !1;
	i.seen.add(e);
	const o = e._zod.def;
	if (o.type === "transform") return !0;
	if (o.type === "array") return _n(o.element, i);
	if (o.type === "set") return _n(o.valueType, i);
	if (o.type === "lazy") return _n(o.getter(), i);
	if (
		o.type === "promise" ||
		o.type === "optional" ||
		o.type === "nonoptional" ||
		o.type === "nullable" ||
		o.type === "readonly" ||
		o.type === "default" ||
		o.type === "prefault" ||
		o.type === "catch"
	)
		return _n(o.innerType, i);
	if (o.type === "intersection") return _n(o.left, i) || _n(o.right, i);
	if (o.type === "record" || o.type === "map") return _n(o.keyType, i) || _n(o.valueType, i);
	if (o.type === "pipe") return e._zod.traits.has("$ZodCodec") ? !0 : _n(o.in, i) || _n(o.out, i);
	if (o.type === "object") {
		for (const u in o.shape) if (_n(o.shape[u], i)) return !0;
		return !1;
	}
	if (o.type === "union") {
		for (const u of o.options) if (_n(u, i)) return !0;
		return !1;
	}
	if (o.type === "tuple") {
		for (const u of o.items) if (_n(u, i)) return !0;
		return !!(o.rest && _n(o.rest, i));
	}
	return !1;
}
var WD =
		(e, n = {}) =>
		(i) => {
			const o = UE({ ...i, processors: n });
			return (fn(e, o), VE(o, e), $E(o, e));
		},
	Uc =
		(e, n, i = {}) =>
		(o) => {
			const { libraryOptions: u, target: l } = o ?? {},
				f = UE({ ...(u ?? {}), target: l, io: n, processors: i });
			return (fn(e, f), VE(f, e), $E(f, e));
		},
	Qo = (e, n, i) => {
		(e[n] === void 0 || i > e[n]) && (e[n] = i);
	},
	Yo = (e, n, i) => {
		(e[n] === void 0 || i < e[n]) && (e[n] = i);
	},
	fS = (e, n) => {
		(Qo(e, "minimum", n), Yo(e, "maximum", n));
	},
	HE = (e, n) => {
		(e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(n) || e.multipleOf.push(n));
	},
	ZE = (e, n) => {
		(e.patterns ?? (e.patterns = new Set()), e.patterns.add(n));
	},
	FE = (e, n) => {
		e.mime = e.mime ? e.mime.filter((i) => n.includes(i)) : [...n];
	},
	QE = (e, n) => {
		((e.format = n), n.includes("int") && (e.isInt = !0));
	},
	dS = (e, n) => Qo(e, "minimum", n.minimum),
	hS = (e, n) => Yo(e, "maximum", n.maximum),
	mS = (e) => (n, i) => {
		QE(n, i.format);
		const [o, u] = e[i.format];
		(Qo(n, "minimum", o), Yo(n, "maximum", u));
	},
	ez = {
		greater_than: (e, n) => Qo(e, n.inclusive ? "minimum" : "exclusiveMinimum", n.value),
		less_than: (e, n) => Yo(e, n.inclusive ? "maximum" : "exclusiveMaximum", n.value),
		multiple_of: (e, n) => HE(e, n.value),
		number_format: mS(mE),
		bigint_format: mS(wR),
		min_length: dS,
		max_length: hS,
		length_equals: (e, n) => fS(e, n.length),
		min_size: dS,
		max_size: hS,
		size_equals: (e, n) => fS(e, n.size),
		string_format: (e, n) => {
			(QE(e, n.format),
				n.pattern && ZE(e, n.pattern),
				(n.format === "base64" || n.format === "base64url") && (e.contentEncoding = n.format),
				(n.local || n.precision === -1) && (e.laxFormat = !0));
		},
		mime_type: (e, n) => FE(e, n.mime),
	};
function zr(e) {
	const n = {},
		i = e._zod.def,
		o = e._zod.traits.has("$ZodCheck") ? [e, ...(i.checks ?? [])] : (i.checks ?? []);
	for (const l of o) ez[l._zod.def.check]?.(n, l._zod.def);
	const u = e._zod.bag;
	(u.minimum !== void 0 && Qo(n, "minimum", u.minimum),
		u.exclusiveMinimum !== void 0 && Qo(n, "exclusiveMinimum", u.exclusiveMinimum),
		u.maximum !== void 0 && Yo(n, "maximum", u.maximum),
		u.exclusiveMaximum !== void 0 && Yo(n, "exclusiveMaximum", u.exclusiveMaximum),
		u.multipleOf !== void 0 && HE(n, u.multipleOf),
		u.format !== void 0 && (n.format ?? (n.format = u.format), u.format.includes("int") && (n.isInt = !0)),
		u.mime && FE(n, u.mime));
	for (const l of u.patterns ?? []) ZE(n, l);
	return n;
}
var tz = { guid: "uuid", url: "uri", datetime: "date-time", json_string: "json-string", regex: "" },
	nz = new Map([
		[RE, EN],
		[vg, _N],
	]),
	rz = (e) => nz.get(e) ?? e,
	iz = (e, n, i, o) => {
		const u = i;
		u.type = "string";
		const { minimum: l, maximum: f, format: h, patterns: m, contentEncoding: g, laxFormat: p } = zr(e);
		if (
			(typeof l == "number" && (u.minLength = l),
			typeof f == "number" && (u.maxLength = f),
			h && ((u.format = tz[h] ?? h), u.format === "" && delete u.format, (h === "time" || p) && delete u.format),
			g && (u.contentEncoding = g),
			m && m.size > 0)
		) {
			const b = [...m].map(rz);
			b.length === 1
				? (u.pattern = b[0].source)
				: b.length > 1 &&
					(u.allOf = [
						...b.map((y) => ({
							...(n.target === "draft-07" || n.target === "draft-04" || n.target === "openapi-3.0"
								? { type: "string" }
								: {}),
							pattern: y.source,
						})),
					]);
		}
	},
	az = (e, n, i, o) => {
		const u = i,
			{ minimum: l, maximum: f, multipleOf: h, exclusiveMaximum: m, exclusiveMinimum: g, isInt: p } = zr(e);
		u.type = p ? "integer" : "number";
		const b = typeof g == "number" && g >= (l ?? Number.NEGATIVE_INFINITY),
			y = typeof m == "number" && m <= (f ?? Number.POSITIVE_INFINITY),
			w = n.target === "draft-04" || n.target === "openapi-3.0";
		if (
			(b
				? w
					? ((u.minimum = g), (u.exclusiveMinimum = !0))
					: (u.exclusiveMinimum = g)
				: typeof l == "number" && (u.minimum = l),
			y
				? w
					? ((u.maximum = m), (u.exclusiveMaximum = !0))
					: (u.exclusiveMaximum = m)
				: typeof f == "number" && (u.maximum = f),
			h)
		) {
			const E = new Set();
			for (const z of h)
				Number.isFinite(z) && z !== 0
					? E.add(Math.abs(z))
					: Fi(e, n, u, o, `A multipleOf divisor of ${z} cannot be represented in JSON Schema`);
			const [T, ...x] = E;
			(T !== void 0 && (u.multipleOf = T),
				x.length && (u.allOf = [...(u.allOf ?? []), ...x.map((z) => ({ multipleOf: z }))]));
		}
	},
	oz = (e, n, i, o) => {
		i.not = {};
	},
	sz = (e, n, i, o) => {},
	uz = (e, n, i, o) => {
		const u = e._zod.def,
			l = Im(u.entries);
		if (l.length === 0) {
			i.not = {};
			return;
		}
		(l.every((f) => typeof f == "number") && (i.type = "number"),
			l.every((f) => typeof f == "string") && (i.type = "string"),
			(i.enum = l));
	},
	lz = (e, n, i, o) => {
		const u = e._zod.def;
		if (u.values.length === 0) {
			i.not = {};
			return;
		}
		const l = [];
		for (const f of u.values)
			if (f === void 0) {
				if (Fi(e, n, i, o, "Literal `undefined` cannot be represented in JSON Schema")) return;
			} else if (typeof f == "bigint") {
				if (Fi(e, n, i, o, "BigInt literals cannot be represented in JSON Schema")) return;
				l.push(Number(f));
			} else l.push(f);
		if (l.length !== 0)
			if (l.length === 1) {
				const f = l[0];
				((i.type = f === null ? "null" : typeof f),
					n.target === "draft-04" || n.target === "openapi-3.0" ? (i.enum = [f]) : (i.const = f));
			} else
				(l.every((f) => typeof f == "number") && (i.type = "number"),
					l.every((f) => typeof f == "string") && (i.type = "string"),
					l.every((f) => typeof f == "boolean") && (i.type = "boolean"),
					l.every((f) => f === null) && (i.type = "null"),
					(i.enum = l));
	},
	cz = (e, n, i, o) => {
		Fi(e, n, i, o, "Custom types cannot be represented in JSON Schema");
	},
	fz = (e, n, i, o) => {
		Fi(e, n, i, o, "Transforms cannot be represented in JSON Schema");
	},
	dz = (e, n, i, o) => {
		const u = i,
			l = e._zod.def,
			{ minimum: f, maximum: h } = zr(e);
		(typeof f == "number" && (u.minItems = f),
			typeof h == "number" && (u.maxItems = h),
			(u.type = "array"),
			(u.items = fn(l.element, n, { ...o, path: [...o.path, "items"] })));
	};
function Bm(e) {
	const n = e._zod.def;
	return n.type === "pipe" && n.in._zod.traits.has("$ZodTransform")
		? Bm(n.out)
		: n.type === "catch"
			? Bm(n.innerType)
			: e._zod.optin;
}
var hz = (e, n, i, o) => {
		const u = i,
			l = e._zod.def,
			f = l.shape;
		if (Object.getOwnPropertySymbols(f).length && Fi(e, n, u, o, "Symbol keys cannot be represented in JSON Schema"))
			return;
		((u.type = "object"), (u.properties = {}));
		for (const m in f) Pa(u.properties, m, fn(f[m], n, { ...o, path: [...o.path, "properties", m] }));
		const h = [];
		for (const m of Object.keys(f)) {
			const g = l.shape[m];
			(n.io === "input" ? Bm(g) === void 0 : g._zod.optout === void 0) && h.push(m);
		}
		(h.length > 0 && (u.required = h),
			l.catchall?._zod.def.type === "never"
				? (u.additionalProperties = !1)
				: l.catchall
					? l.catchall &&
						(u.additionalProperties = fn(l.catchall, n, { ...o, path: [...o.path, "additionalProperties"] }))
					: n.io === "output" && (u.additionalProperties = !1));
	},
	mz = (e, n, i, o) => {
		const u = e._zod.def,
			l = u.inclusive === !1,
			f = u.options.map((h, m) => fn(h, n, { ...o, path: [...o.path, l ? "oneOf" : "anyOf", m] }));
		l ? (i.oneOf = f) : (i.anyOf = f);
	},
	gz = (e, n, i, o) => {
		const u = e._zod.def,
			l = fn(u.left, n, { ...o, path: [...o.path, "allOf", 0] }),
			f = fn(u.right, n, { ...o, path: [...o.path, "allOf", 1] }),
			h = (g) => "allOf" in g && Object.keys(g).length === 1,
			m = [...(h(l) ? l.allOf : [l]), ...(h(f) ? f.allOf : [f])];
		((i.allOf = m), n.intersections.push(m));
	},
	vz = (e, n, i, o) => {
		const u = e._zod.def,
			l = fn(u.innerType, n, o),
			f = n.seen.get(e);
		n.target === "openapi-3.0" ? ((f.ref = u.innerType), (i.nullable = !0)) : (i.anyOf = [l, { type: "null" }]);
	},
	yz = (e, n, i, o) => {
		const u = e._zod.def;
		fn(u.innerType, n, o);
		const l = n.seen.get(e);
		l.ref = u.innerType;
	},
	yg = Symbol();
function YE(e, n, i, o, u) {
	let l = !1;
	const f = JSON.stringify(e, (h, m) => (typeof m != "bigint" ? m : ((l = !0), null)));
	return l ? (Fi(n, i, o, u, "BigInt defaults cannot be represented in JSON Schema"), yg) : JSON.parse(f);
}
var pz = (e, n, i, o) => {
		const u = e._zod.def;
		fn(u.innerType, n, o);
		const l = n.seen.get(e);
		l.ref = u.innerType;
		const f = YE(u.defaultValue, e, n, i, o);
		f !== yg && (i.default = f);
	},
	bz = (e, n, i, o) => {
		const u = e._zod.def;
		fn(u.innerType, n, o);
		const l = n.seen.get(e);
		if (((l.ref = u.innerType), n.io !== "input")) return;
		const f = YE(u.defaultValue, e, n, i, o);
		f !== yg && (i._prefault = f);
	},
	Sz = (e, n, i, o) => {
		const u = e._zod.def;
		fn(u.innerType, n, o);
		const l = n.seen.get(e);
		l.ref = u.innerType;
		let f;
		try {
			f = u.catchValue(void 0);
		} catch {
			Fi(e, n, i, o, "Dynamic catch values are not supported in JSON Schema");
			return;
		}
		i.default = f;
	},
	wz = (e, n, i, o) => {
		const u = e._zod.def,
			l = u.in._zod.traits.has("$ZodTransform"),
			f = n.io === "input" ? (l ? u.out : u.in) : u.out;
		fn(f, n, o);
		const h = n.seen.get(e);
		h.ref = f;
	},
	Ez = (e, n, i, o) => {
		const u = e._zod.def;
		fn(u.innerType, n, o);
		const l = n.seen.get(e);
		((l.ref = u.innerType), (i.readOnly = !0));
	},
	KE = (e, n, i, o) => {
		const u = e._zod.def;
		fn(u.innerType, n, o);
		const l = n.seen.get(e);
		l.ref = u.innerType;
	},
	gS = new WeakSet([Object.prototype, Error.prototype]);
function yc(e, n, i) {
	Object.defineProperty(e, n, {
		configurable: !0,
		enumerable: !1,
		get() {
			const o = i(this);
			return (Object.defineProperty(this, n, { value: o, configurable: !0, writable: !0 }), o);
		},
		set(o) {
			Object.defineProperty(this, n, { value: o, configurable: !0, writable: !0 });
		},
	});
}
var _z = (e, n) => {
		($R.init(e, n), (e.name = "ZodError"));
		const i = Object.getPrototypeOf(e);
		gS.has(i) ||
			(gS.add(i),
			yc(i, "format", (o) => (u) => FR(o, u)),
			yc(i, "flatten", (o) => (u) => ZR(o, u)),
			yc(i, "addIssue", (o) => (u) => {
				(o.issues.push(u), (o.message = JSON.stringify(o.issues, km, 2)));
			}),
			yc(i, "addIssues", (o) => (u) => {
				(o.issues.push(...u), (o.message = JSON.stringify(o.issues, km, 2)));
			}),
			Object.defineProperty(i, "isEmpty", {
				configurable: !0,
				enumerable: !1,
				get() {
					return this.issues.length === 0;
				},
			}));
	},
	ur = se("ZodError", _z, void 0, { Parent: Error }),
	Cz = cg(ur),
	Tz = fg(ur),
	xz = dg(ur),
	Oz = hg(ur),
	Az = JR(ur),
	Rz = WR(ur),
	Nz = eN(ur),
	Mz = tN(ur),
	Dz = nN(ur),
	zz = rN(ur),
	Iz = iN(ur),
	kz = aN(ur);
function jz() {
	kr.localeError || Xi(rD());
}
function pg() {
	kr.memoizer || Xi({ memoizer: eD() });
}
var kt = se("ZodType", (e, n) => (jz(), It.init(e, n), (e.def = n), (e.type = n.type), e), {
		check(...e) {
			const n = this.def;
			return this.clone(
				Hn(n, {
					checks: [
						...(n.checks ?? []),
						...e.map((i) =>
							typeof i == "function" ? { _zod: { check: i, def: { check: "custom" }, onattach: [] } } : i,
						),
					],
				}),
				{ parent: !0 },
			);
		},
		with(...e) {
			return this.check(...e);
		},
		clone(e, n) {
			return Gi(this, e, n);
		},
		brand() {
			return this;
		},
		register(e, n) {
			return (e.add(this, n), this);
		},
		refine(e, n) {
			return this.check(k2(e, n));
		},
		superRefine(e, n) {
			return this.check(j2(e, n));
		},
		overwrite(e) {
			return this.check(ts(e));
		},
		optional() {
			return bS(this);
		},
		exactOptional() {
			return E2(this);
		},
		nullable() {
			return SS(this);
		},
		nullish() {
			return bS(SS(this));
		},
		nonoptional(e) {
			return A2(this, e);
		},
		array() {
			return d2(this);
		},
		or(e) {
			return g2([this, e]);
		},
		and(e) {
			return y2(this, e);
		},
		transform(e) {
			return wS(this, w2(e));
		},
		default(e) {
			return T2(this, e);
		},
		prefault(e) {
			return O2(this, e);
		},
		catch(e) {
			return N2(this, e);
		},
		pipe(e) {
			return wS(this, e);
		},
		readonly() {
			return z2(this);
		},
		describe(e) {
			const n = this.clone();
			return (iu.add(n, { description: e }), n);
		},
		meta(...e) {
			if (e.length === 0) return iu.get(this);
			const n = this.clone();
			return (iu.add(n, e[0]), n);
		},
		isOptional() {
			return this.safeParse(void 0).success;
		},
		isNullable() {
			return this.safeParse(null).success;
		},
		apply(e, ...n) {
			return n.length === 0 ? e(this) : e(this, ...n);
		},
		get "~standard"() {
			return yE(this, "~standard", {
				...TE(this),
				jsonSchema: { input: Uc(this, "input"), output: Uc(this, "output") },
			});
		},
		set "~standard"(e) {
			Zi(this, "~standard", e);
		},
		parse: function e(n, i) {
			return Cz(this, n, i, { callee: e });
		},
		parseAsync: async function e(n, i) {
			return await Tz(this, n, i, { callee: e });
		},
		safeParse(e, n) {
			return xz(this, e, n);
		},
		async safeParseAsync(e, n) {
			return Oz(this, e, n);
		},
		get spa() {
			return this?.safeParseAsync;
		},
		set spa(e) {
			Zi(this, "spa", e);
		},
		validate(e, n) {
			return KR(this, e, n);
		},
		validateAsync(e, n) {
			return XR(this, e, n);
		},
		encode: function e(n, i) {
			return Az(this, n, i, { callee: e });
		},
		decode: function e(n, i) {
			return Rz(this, n, i, { callee: e });
		},
		encodeAsync: async function e(n, i) {
			return await Nz(this, n, i, { callee: e });
		},
		decodeAsync: async function e(n, i) {
			return await Mz(this, n, i, { callee: e });
		},
		safeEncode(e, n) {
			return Dz(this, e, n);
		},
		safeDecode(e, n) {
			return zz(this, e, n);
		},
		async safeEncodeAsync(e, n) {
			return Iz(this, e, n);
		},
		async safeDecodeAsync(e, n) {
			return kz(this, e, n);
		},
		toJSONSchema(e) {
			return WD(this, {})(e);
		},
		get description() {
			return iu.get(this)?.description;
		},
		get _def() {
			return this._zod.def;
		},
	}),
	GE = se(
		"_ZodString",
		(e, n) => {
			(gg.init(e, n), kt.init(e, n), (e._zod.processJSONSchema = (i, o, u) => iz(e, i, o, u)));
		},
		pE(
			{
				format: (e) => zr(e).format ?? null,
				minLength: (e) => zr(e).minimum ?? null,
				maxLength: (e) => zr(e).maximum ?? null,
			},
			{
				regex(...e) {
					return this.check(qD(...e));
				},
				includes(...e) {
					return this.check(VD(...e));
				},
				startsWith(...e) {
					return this.check(BD(...e));
				},
				endsWith(...e) {
					return this.check(PD(...e));
				},
				min(...e) {
					return this.check(Lc(...e));
				},
				max(...e) {
					return this.check(qE(...e));
				},
				length(...e) {
					return this.check(LE(...e));
				},
				nonempty(...e) {
					return this.check(Lc(1, ...e));
				},
				lowercase(e) {
					return this.check(LD(e));
				},
				uppercase(e) {
					return this.check(UD(e));
				},
				trim() {
					return this.check(HD());
				},
				normalize(...e) {
					return this.check($D(...e));
				},
				toLowerCase() {
					return this.check(ZD());
				},
				toUpperCase() {
					return this.check(FD());
				},
				slugify() {
					return this.check(QD());
				},
			},
		),
	),
	qz = se(
		"ZodString",
		(e, n) => {
			(gg.init(e, n), GE.init(e, n));
		},
		{
			email(e) {
				return this.check(sD($z, e));
			},
			url(e) {
				return this.check(hD(Zz, e));
			},
			jwt(e) {
				return this.check(AD(o2, e));
			},
			emoji(e) {
				return this.check(mD(Fz, e));
			},
			guid(e) {
				return this.check(uD(Hz, e));
			},
			uuid(e) {
				return this.check(lD(pc, e));
			},
			uuidv4(e) {
				return this.check(cD(pc, e));
			},
			uuidv6(e) {
				return this.check(fD(pc, e));
			},
			uuidv7(e) {
				return this.check(dD(pc, e));
			},
			nanoid(e) {
				return this.check(gD(Qz, e));
			},
			cuid(e) {
				return this.check(vD(Yz, e));
			},
			cuid2(e) {
				return this.check(yD(Kz, e));
			},
			ulid(e) {
				return this.check(pD(Gz, e));
			},
			base64(e) {
				return this.check(TD(r2, e));
			},
			base64url(e) {
				return this.check(xD(i2, e));
			},
			xid(e) {
				return this.check(bD(Xz, e));
			},
			ksuid(e) {
				return this.check(SD(Jz, e));
			},
			ipv4(e) {
				return this.check(wD(Wz, e));
			},
			ipv6(e) {
				return this.check(ED(e2, e));
			},
			cidrv4(e) {
				return this.check(_D(t2, e));
			},
			cidrv6(e) {
				return this.check(CD(n2, e));
			},
			e164(e) {
				return this.check(OD(a2, e));
			},
			datetime(e) {
				return this.check(RD(Uz, e));
			},
			date(e) {
				return this.check(ND(Vz, e));
			},
			time(e) {
				return this.check(MD(Bz, e));
			},
			duration(e) {
				return this.check(DD(Pz, e));
			},
		},
	);
function Lz(e) {
	return oD(qz, e);
}
var Ot = se("ZodStringFormat", (e, n) => {
		(wt.init(e, n), GE.init(e, n));
	}),
	Uz = se("ZodISODateTime", (e, n) => {
		(fM.init(e, n), Ot.init(e, n));
	}),
	Vz = se("ZodISODate", (e, n) => {
		(dM.init(e, n), Ot.init(e, n));
	}),
	Bz = se("ZodISOTime", (e, n) => {
		(hM.init(e, n), Ot.init(e, n));
	}),
	Pz = se("ZodISODuration", (e, n) => {
		(mM.init(e, n), Ot.init(e, n));
	}),
	$z = se("ZodEmail", (e, n) => {
		(XN.init(e, n), Ot.init(e, n));
	}),
	Hz = se("ZodGUID", (e, n) => {
		(KN.init(e, n), Ot.init(e, n));
	}),
	pc = se("ZodUUID", (e, n) => {
		(GN.init(e, n), Ot.init(e, n));
	}),
	Zz = se("ZodURL", (e, n) => {
		(rM.init(e, n), Ot.init(e, n));
	}),
	Fz = se("ZodEmoji", (e, n) => {
		(iM.init(e, n), Ot.init(e, n));
	}),
	Qz = se("ZodNanoID", (e, n) => {
		(aM.init(e, n), Ot.init(e, n));
	}),
	Yz = se("ZodCUID", (e, n) => {
		(oM.init(e, n), Ot.init(e, n));
	}),
	Kz = se("ZodCUID2", (e, n) => {
		(sM.init(e, n), Ot.init(e, n));
	}),
	Gz = se("ZodULID", (e, n) => {
		(uM.init(e, n), Ot.init(e, n));
	}),
	Xz = se("ZodXID", (e, n) => {
		(lM.init(e, n), Ot.init(e, n));
	}),
	Jz = se("ZodKSUID", (e, n) => {
		(cM.init(e, n), Ot.init(e, n));
	}),
	Wz = se("ZodIPv4", (e, n) => {
		(gM.init(e, n), Ot.init(e, n));
	}),
	e2 = se("ZodIPv6", (e, n) => {
		(yM.init(e, n), Ot.init(e, n));
	}),
	t2 = se("ZodCIDRv4", (e, n) => {
		(pM.init(e, n), Ot.init(e, n));
	}),
	n2 = se("ZodCIDRv6", (e, n) => {
		(SM.init(e, n), Ot.init(e, n));
	}),
	r2 = se("ZodBase64", (e, n) => {
		(wM.init(e, n), Ot.init(e, n));
	}),
	i2 = se("ZodBase64URL", (e, n) => {
		(_M.init(e, n), Ot.init(e, n));
	}),
	a2 = se("ZodE164", (e, n) => {
		(CM.init(e, n), Ot.init(e, n));
	}),
	o2 = se("ZodJWT", (e, n) => {
		(xM.init(e, n), Ot.init(e, n));
	}),
	XE = se(
		"ZodNumber",
		(e, n) => {
			(NE.init(e, n), kt.init(e, n), (e._zod.processJSONSchema = (i, o, u) => az(e, i, o, u)), (e.isFinite = !0));
		},
		pE(
			{
				minValue: (e) => {
					const { minimum: n, exclusiveMinimum: i } = zr(e);
					return Math.max(n ?? Number.NEGATIVE_INFINITY, i ?? Number.NEGATIVE_INFINITY);
				},
				maxValue: (e) => {
					const { maximum: n, exclusiveMaximum: i } = zr(e);
					return Math.min(n ?? Number.POSITIVE_INFINITY, i ?? Number.POSITIVE_INFINITY);
				},
				isInt: (e) => {
					const { isInt: n, multipleOf: i } = zr(e);
					return !!n || !!i?.some(Number.isSafeInteger);
				},
				format: (e) => zr(e).format ?? null,
			},
			{
				gt(e, n) {
					return this.check(oS(e, n));
				},
				gte(e, n) {
					return this.check(gm(e, n));
				},
				min(e, n) {
					return this.check(gm(e, n));
				},
				lt(e, n) {
					return this.check(aS(e, n));
				},
				lte(e, n) {
					return this.check(mm(e, n));
				},
				max(e, n) {
					return this.check(mm(e, n));
				},
				int(e) {
					return this.check(vS(e));
				},
				safe(e) {
					return this.check(vS(e));
				},
				positive(e) {
					return this.check(oS(0, e));
				},
				nonnegative(e) {
					return this.check(gm(0, e));
				},
				negative(e) {
					return this.check(aS(0, e));
				},
				nonpositive(e) {
					return this.check(mm(0, e));
				},
				multipleOf(e, n) {
					return this.check(sS(e, n));
				},
				step(e, n) {
					return this.check(sS(e, n));
				},
				finite() {
					return this;
				},
			},
		),
	);
function vm(e) {
	return zD(XE, e);
}
var s2 = se("ZodNumberFormat", (e, n) => {
	(OM.init(e, n), XE.init(e, n));
});
function vS(e) {
	return ID(s2, e);
}
var u2 = se("ZodUnknown", (e, n) => {
	(AM.init(e, n), kt.init(e, n), (e._zod.processJSONSchema = (i, o, u) => sz(e, i, o, u)));
});
function yS() {
	return kD(u2);
}
var l2 = se("ZodNever", (e, n) => {
	(RM.init(e, n), kt.init(e, n), (e._zod.processJSONSchema = (i, o, u) => oz(e, i, o, u)));
});
function c2(e) {
	return jD(l2, e);
}
var f2 = se(
	"ZodArray",
	(e, n) => {
		(pg(),
			DM.init(e, n),
			kt.init(e, n),
			(e._zod.processJSONSchema = (i, o, u) => dz(e, i, o, u)),
			(e.element = n.element));
	},
	{
		min(e, n) {
			return this.check(Lc(e, n));
		},
		nonempty(e) {
			return this.check(Lc(1, e));
		},
		max(e, n) {
			return this.check(qE(e, n));
		},
		length(e, n) {
			return this.check(LE(e, n));
		},
		unwrap() {
			return this.element;
		},
	},
);
function d2(e, n) {
	return YD(f2, e, n);
}
var h2 = se(
	"ZodObject",
	(e, n) => {
		(pg(),
			kM.init(e, n),
			kt.init(e, n),
			(e._zod.processJSONSchema = (i, o, u) => hz(e, i, o, u)),
			kR(e, "shape", (i) => i._zod.def.shape, !1));
	},
	{
		keyof() {
			return JE(Object.keys(this._zod.def.shape));
		},
		catchall(e) {
			return this.clone(Hn(this._zod.def, { catchall: e }));
		},
		passthrough() {
			return this.clone(Hn(this._zod.def, { catchall: yS() }));
		},
		loose() {
			return this.clone(Hn(this._zod.def, { catchall: yS() }));
		},
		strict() {
			return this.clone(Hn(this._zod.def, { catchall: c2() }));
		},
		strip() {
			return this.clone(Hn(this._zod.def, { catchall: void 0 }));
		},
		extend(e) {
			return CR(this, e);
		},
		safeExtend(e) {
			return TR(this, e);
		},
		merge(e) {
			return xR(this, e);
		},
		pick(e) {
			return ER(this, e);
		},
		omit(e) {
			return _R(this, e);
		},
		partial(...e) {
			return Bb(WE, this, e[0]);
		},
		exactPartial(...e) {
			return Bb(e_, this, e[0], "exactPartial");
		},
		required(...e) {
			return OR(t_, this, e[0]);
		},
	},
);
function pS(e, n) {
	const i = { type: "object", shape: e ?? {}, ...De(n) };
	return new h2(i);
}
var m2 = se("ZodUnion", (e, n) => {
	(jM.init(e, n), kt.init(e, n), (e._zod.processJSONSchema = (i, o, u) => mz(e, i, o, u)), (e.options = n.options));
});
function g2(e, n) {
	return new m2({ type: "union", options: e, ...De(n) });
}
var v2 = se("ZodIntersection", (e, n) => {
	(qM.init(e, n), kt.init(e, n), (e._zod.processJSONSchema = (i, o, u) => gz(e, i, o, u)));
});
function y2(e, n) {
	return new v2({ type: "intersection", left: e, right: n });
}
var Pm = se("ZodEnum", (e, n) => {
	(LM.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (o, u, l) => uz(e, o, u, l)),
		(e.enum = n.entries),
		(e.options = [...e._zod.values]));
	const i = new Set(Object.keys(n.entries));
	((e.extract = (o, u) => {
		const l = {};
		for (const f of o)
			if (i.has(f)) l[f] = n.entries[f];
			else throw new Error(`Key ${f} not found in enum`);
		return new Pm({ ...n, checks: [], ...De(u), entries: l });
	}),
		(e.exclude = (o, u) => {
			const l = { ...n.entries };
			for (const f of o)
				if (i.has(f)) delete l[f];
				else throw new Error(`Key ${f} not found in enum`);
			return new Pm({ ...n, checks: [], ...De(u), entries: l });
		}));
});
function JE(e, n) {
	const i = Array.isArray(e) ? Object.fromEntries(e.map((o) => [o, o])) : e;
	return new Pm({ type: "enum", entries: i, ...De(n) });
}
var p2 = se("ZodLiteral", (e, n) => {
	(UM.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (i, o, u) => lz(e, i, o, u)),
		(e.values = new Set(n.values)),
		Object.defineProperty(e, "value", {
			get() {
				if (n.values.length > 1)
					throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
				return n.values[0];
			},
		}));
});
function b2(e, n) {
	return new p2({ type: "literal", values: Array.isArray(e) ? e : [e], ...De(n) });
}
var S2 = se("ZodTransform", (e, n) => {
	(pg(),
		VM.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (i, o, u) => fz(e, i, o, u)),
		(e._zod.parse = (i, o) => {
			if (o.direction === "backward") throw new bE(e.constructor.name);
			i.addIssue = (l) => {
				if (typeof l == "string") i.issues.push(gu(l, i.value, n));
				else {
					const f = l;
					(f.fatal && (f.continue = !1),
						f.code ?? (f.code = "custom"),
						"input" in f || (f.input = i.value),
						f.inst ?? (f.inst = e),
						i.issues.push(gu(f)));
				}
			};
			const u = n.transform(i.value, i);
			return u instanceof Promise ? u.then((l) => ((i.value = l), i)) : ((i.value = u), i);
		}));
});
function w2(e) {
	return new S2({ type: "transform", transform: e });
}
var WE = se("ZodOptional", (e, n) => {
	(zE.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (i, o, u) => KE(e, i, o, u)),
		(e.unwrap = () => e._zod.def.innerType));
});
function bS(e) {
	return new WE({ type: "optional", innerType: e });
}
var e_ = se("ZodExactOptional", (e, n) => {
	(BM.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (i, o, u) => KE(e, i, o, u)),
		(e.unwrap = () => e._zod.def.innerType));
});
function E2(e) {
	return new e_({ type: "optional", innerType: e });
}
var _2 = se("ZodNullable", (e, n) => {
	(PM.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (i, o, u) => vz(e, i, o, u)),
		(e.unwrap = () => e._zod.def.innerType));
});
function SS(e) {
	return new _2({ type: "nullable", innerType: e });
}
var C2 = se("ZodDefault", (e, n) => {
	($M.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (i, o, u) => pz(e, i, o, u)),
		(e.unwrap = () => e._zod.def.innerType),
		(e.removeDefault = e.unwrap));
});
function T2(e, n) {
	return new C2({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof n == "function" ? n() : dE(n);
		},
	});
}
var x2 = se("ZodPrefault", (e, n) => {
	(HM.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (i, o, u) => bz(e, i, o, u)),
		(e.unwrap = () => e._zod.def.innerType));
});
function O2(e, n) {
	return new x2({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof n == "function" ? n() : dE(n);
		},
	});
}
var t_ = se("ZodNonOptional", (e, n) => {
	(ZM.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (i, o, u) => yz(e, i, o, u)),
		(e.unwrap = () => e._zod.def.innerType));
});
function A2(e, n) {
	return new t_({ type: "nonoptional", innerType: e, ...De(n) });
}
var R2 = se("ZodCatch", (e, n) => {
	(FM.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (i, o, u) => Sz(e, i, o, u)),
		(e.unwrap = () => e._zod.def.innerType),
		(e.removeCatch = e.unwrap));
});
function N2(e, n) {
	return new R2({ type: "catch", innerType: e, catchValue: typeof n == "function" ? n : qR(n) });
}
var M2 = se("ZodPipe", (e, n) => {
	(QM.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (i, o, u) => wz(e, i, o, u)),
		(e.in = n.in),
		(e.out = n.out));
});
function wS(e, n) {
	return new M2({ type: "pipe", in: e, out: n });
}
var D2 = se("ZodReadonly", (e, n) => {
	(YM.init(e, n),
		kt.init(e, n),
		(e._zod.processJSONSchema = (i, o, u) => Ez(e, i, o, u)),
		(e.unwrap = () => e._zod.def.innerType));
});
function z2(e) {
	return new D2({ type: "readonly", innerType: e });
}
var I2 = se("ZodCustom", (e, n) => {
	(KM.init(e, n), kt.init(e, n), (e._zod.processJSONSchema = (i, o, u) => cz(e, i, o, u)));
});
function k2(e, n = {}) {
	return KD(I2, e, n);
}
function j2(e, n) {
	return GD(e, n);
}
var q2 = {
		"https://grand-finch-267.convex.site": {
			convexUrl: "https://exuberant-hippopotamus-790.convex.cloud",
			siteUrl: "https://exuberant-hippopotamus-790.convex.site",
		},
		"https://dev-site.bonobo-senate.com": {
			convexUrl: "https://dev-chitchat-api.bonobo-senate.com",
			siteUrl: "https://dev-chitchat-site.bonobo-senate.com",
		},
		"https://laptop-rt0-site.bonobo-senate.com": {
			convexUrl: "https://laptop-rt0-chitchat-api.bonobo-senate.com",
			siteUrl: "https://laptop-rt0-chitchat-site.bonobo-senate.com",
		},
	},
	L2 = "Getting the member list ready… Chitchat will open by itself.";
function U2(e) {
	return q2[new URL(e).origin] ?? null;
}
function V2(e, n) {
	const i = new tE(n.convexUrl, { authRefreshTokenLeewaySeconds: 15 });
	let o = { phase: "connecting", message: null, deadline: 0, refreshing: !1 };
	const u = new Set();
	let l = null,
		f = null,
		h = null,
		m = null,
		g = null,
		p = 0,
		b = !1,
		y = !1,
		w = null;
	function E(j) {
		if (!b) {
			o = { ...o, ...j };
			for (const A of u) A();
		}
	}
	function T(j) {
		((y = j),
			j && performance.now() < o.deadline
				? E({ phase: "ready", message: null })
				: !f &&
					o.phase !== "denied" &&
					o.phase !== "syncing" &&
					E({ phase: "unavailable", message: "Chitchat is reconnecting. Your draft is kept." }));
	}
	function x() {
		b ||
			f ||
			((l = null),
			g && clearTimeout(g),
			(g = null),
			o.phase !== "syncing" && E({ phase: "connecting", message: null }),
			i.setAuth(z, T));
	}
	function z(j) {
		return !j.forceRefreshToken && l && performance.now() < o.deadline
			? Promise.resolve(l)
			: f ||
					(E({ refreshing: !0 }),
					(f = (async () => {
						const A = performance.now();
						h = new AbortController();
						const q = setTimeout(() => h?.abort(), 25e3);
						let N = null;
						try {
							const I = await e.getToken(),
								O = `${n.siteUrl}/auth/lease`,
								L = {
									method: "POST",
									redirect: "error",
									headers: { "Content-Type": "application/json" },
									signal: h.signal,
								};
							let $ = await fetch(O, { ...L, body: JSON.stringify({ pressToken: I }) });
							if ($.status === 401) {
								const Z = await e.refreshToken();
								$ = await fetch(O, { ...L, body: JSON.stringify({ pressToken: Z }) });
							}
							const ne = await $.json(),
								M = pS({ jwt: Lz(), expiresAt: vm(), validForMs: vm().min(0).max(3e4) }).safeParse(ne),
								R = pS({ code: b2("syncing"), phase: JE(["members", "events"]), retryAfterMs: vm() }).safeParse(ne);
							if (
								((w = $.status === 503 && R.success ? (w ?? performance.now()) : null),
								R.success && w !== null && performance.now() - w < 12e4)
							)
								throw (
									(N = Math.min(3e4, Math.max(1e3, R.data.retryAfterMs))),
									E({ phase: "syncing", message: L2 }),
									new Error("Chitchat access is syncing")
								);
							if (!$.ok || !M.success) {
								const Z = $.status === 401 || $.status === 403;
								throw (
									E({
										phase: Z ? "denied" : "unavailable",
										message: Z
											? "Bonobo Senate no longer allows this Chitchat session."
											: "Chitchat is reconnecting. Your draft is kept.",
									}),
									new Error("Chitchat lease was refused")
								);
							}
							const P = A + M.data.validForMs;
							if (P <= performance.now()) throw new Error("Chitchat lease expired in transit");
							return (
								(l = M.data.jwt),
								(p = 0),
								m && clearTimeout(m),
								(m = setTimeout(
									() => {
										((l = null),
											E({ phase: "unavailable", message: "Chitchat is reconnecting. Your draft is kept." }),
											f || ((y = !1), i.clearAuth(), x()));
									},
									Math.max(0, P - performance.now()),
								)),
								E({ phase: y ? "ready" : "connecting", deadline: P, message: null }),
								l
							);
						} catch {
							return (
								(l = null),
								N !== null
									? ((g = setTimeout(x, Math.min(3e4, N * 2 ** Math.min(p, 4)))), (p += 1), null)
									: (o.phase !== "denied" &&
											E({ phase: "unavailable", message: "Chitchat is reconnecting. Your draft is kept." }),
										!b &&
											o.phase !== "denied" &&
											((p += 1), (g = setTimeout(x, Math.min(3e4, 2e3 * 2 ** Math.min(p, 4))))),
										null)
							);
						} finally {
							(clearTimeout(q), (h = null), (f = null), E({ refreshing: !1 }));
						}
					})()),
					f);
	}
	return {
		convex: i,
		start: () => i.setAuth(z, T),
		retry: () => {
			((w = null), x());
		},
		getSnapshot: () => o,
		subscribe: (j) => (
			u.add(j),
			() => {
				u.delete(j);
			}
		),
		can_request_now: () =>
			o.phase === "ready" &&
			!o.refreshing &&
			performance.now() < o.deadline &&
			i.connectionState().isWebSocketConnected,
		close: () => {
			((b = !0), h?.abort(), m && clearTimeout(m), g && clearTimeout(g), u.clear(), i.close());
		},
	};
}
var n_ = (0, _.createContext)(null);
function B2(e) {
	const [n] = (0, _.useState)(() => V2(e.client, e.backend));
	return (
		(0, _.useEffect)(() => {
			n.start();
			const i = () => {
				const o = n.getSnapshot().phase;
				o !== "ready" && o !== "syncing" && n.retry();
			};
			return (
				window.addEventListener("online", i),
				window.addEventListener("focus", i),
				() => {
					(window.removeEventListener("online", i), window.removeEventListener("focus", i), n.close());
				}
			);
		}, [n]),
		(0, S.jsx)(n_.Provider, { value: n, children: (0, S.jsx)(kA, { client: n.convex, children: e.children }) })
	);
}
function vr() {
	const e = (0, _.useContext)(n_);
	if (!e) throw new Error("Chitchat needs its session provider");
	const n = (0, _.useSyncExternalStore)(e.subscribe, e.getSnapshot),
		i = jA(),
		o = n.phase === "ready" && performance.now() < n.deadline,
		u = Po(je.sessions.current, o ? {} : "skip"),
		l = Po(je.sessions.status, o ? {} : "skip"),
		[f, h] = (0, _.useState)(u);
	(u && f !== u && h(u), (l === "denied" || n.phase === "denied") && f !== void 0 && h(void 0));
	const m = o && l === "refresh_required",
		g = m ? f : u,
		p = o && l === "ready" && u !== null && u !== void 0;
	return {
		member: g,
		ready: p,
		connection:
			n.phase === "denied" || l === "denied"
				? "denied"
				: n.phase === "syncing"
					? "syncing"
					: p
						? "ready"
						: "reconnecting",
		connected: o && l === "ready" && i.isWebSocketConnected,
		refreshing: m,
		canSend: o && l === "ready" && !!u?.canWrite && !n.refreshing && i.isWebSocketConnected,
		can_request_now: e.can_request_now,
		message:
			n.message ??
			(l === "denied"
				? "Your Chitchat access changed. Reconnect to continue."
				: o && !i.isWebSocketConnected
					? "Chitchat is disconnected. Your draft is kept."
					: null),
		retry: e.retry,
	};
}
function r_(e) {
	const n = vr(),
		i = oi(`${n.member?.generation}:${n.member?.membershipLifetime}`),
		o = xt(n, je.members.list, { paginationOpts: { numItems: 100, cursor: i.cursor } });
	return (0, S.jsxs)(S.Fragment, {
		children: [
			o
				? (0, S.jsx)("ul", {
						className: "people-list",
						children: o.page
							.filter((u) => u.userId !== e.selfUserId)
							.map((u) =>
								(0, S.jsx)(
									"li",
									{
										className: "people-item",
										children: (0, S.jsxs)("label", {
											children: [
												(0, S.jsx)("input", {
													type: "checkbox",
													checked: e.selected.includes(u.userId),
													disabled: e.disabled,
													onChange: (l) => e.onToggle(u.userId, l.currentTarget.checked),
												}),
												sE(u.displayName),
											],
										}),
									},
									u.userId,
								),
							),
					})
				: (0, S.jsx)("p", { className: "channel-status", role: "status", children: "Loading people…" }),
			o?.page.length === 0
				? (0, S.jsx)("p", { className: "channel-status", children: "No people on this page." })
				: null,
			(0, S.jsx)(Pi, { page: i, result: o, label: "People" }),
		],
	});
}
function ES(e) {
	const n = Ba(),
		i = vr(),
		o = (0, _.useId)(),
		u = (0, _.useId)(),
		l = (0, _.useId)(),
		f = (0, _.useId)(),
		h = xt(i, je.channels.permissions, e.channel ? { channelId: e.channel._id } : "skip"),
		[m, g] = (0, _.useState)(e.channel?.name ?? ""),
		[p, b] = (0, _.useState)(e.channel?.topic ?? ""),
		[y, w] = (0, _.useState)(!1),
		[E, T] = (0, _.useState)([]),
		[x, z] = (0, _.useState)(null),
		[j, A] = (0, _.useState)(!1),
		[q, N] = (0, _.useState)(null),
		I = j || x !== null,
		O = async () => {
			if (j) return;
			if (!i.can_request_now()) {
				N("Reconnect before saving. Your changes are kept.");
				return;
			}
			if (m.trim().length === 0 || m.trim().length > 64 || p.trim().length > 250) {
				N("Use a name of 1–64 characters and a topic of at most 250 characters.");
				return;
			}
			const L =
				x ??
				(e.channel
					? {
							kind: "rename",
							args: {
								channelId: e.channel._id,
								expectedRevision: e.channel.revision,
								clientRequestId: crypto.randomUUID(),
								name: m.trim(),
								topic: p.trim(),
							},
						}
					: {
							kind: "create",
							args: {
								clientRequestId: crypto.randomUUID(),
								name: m.trim(),
								topic: p.trim(),
								visibility: y ? "private" : "public",
								invitedUserIds: y ? E : [],
							},
						});
			(z(L), A(!0), N(null));
			try {
				const $ =
					L.kind === "create"
						? await n.mutation(je.channels.create, L.args)
						: await n.mutation(je.channels.update, L.args);
				if ($._nay) {
					(z(null), N($._nay.message));
					return;
				}
				$._yay.kind === "channel" && e.onSaved($._yay.channelId);
			} catch {
				N("The save may have reached Chitchat. Retry to check the same request.");
			} finally {
				A(!1);
			}
		};
	return (0, S.jsxs)(Wo, {
		labelledBy: o,
		accessUnavailable: !i.refreshing && (!i.ready || (e.channel !== null && h === null)),
		onReconnect: i.retry,
		onClose: () => {
			j || e.onClose();
		},
		children: [
			(0, S.jsx)("h2", {
				id: o,
				className: "dialog-title",
				children: e.channel ? `Rename #${e.channel.name}` : "Create channel",
			}),
			(0, S.jsxs)("form", {
				onSubmit: (L) => {
					(L.preventDefault(), O());
				},
				onKeyDown: (L) => {
					L.key === "Enter" && L.nativeEvent.isComposing && L.preventDefault();
				},
				children: [
					(0, S.jsxs)("div", {
						className: "field",
						children: [
							(0, S.jsx)("label", { htmlFor: u, children: "Channel name" }),
							(0, S.jsx)("input", {
								id: u,
								"data-dialog-initial": !0,
								value: m,
								required: !0,
								maxLength: 64,
								disabled: I,
								"aria-describedby": q ? f : void 0,
								onInput: (L) => g(L.currentTarget.value),
							}),
						],
					}),
					(0, S.jsxs)("div", {
						className: "field",
						children: [
							(0, S.jsx)("label", { htmlFor: l, children: "Topic (optional)" }),
							(0, S.jsx)("input", {
								id: l,
								value: p,
								maxLength: 250,
								disabled: I,
								onInput: (L) => b(L.currentTarget.value),
							}),
						],
					}),
					e.channel
						? null
						: (0, S.jsxs)("div", {
								className: "field",
								children: [
									(0, S.jsxs)("label", {
										className: "checkbox-label",
										children: [
											(0, S.jsx)("input", {
												type: "checkbox",
												checked: y,
												disabled: I,
												onChange: (L) => w(L.currentTarget.checked),
											}),
											"Private channel",
										],
									}),
									y
										? (0, S.jsxs)(S.Fragment, {
												children: [
													(0, S.jsx)("p", { className: "field-note", children: ag }),
													(0, S.jsx)("p", {
														className: "field-note",
														children:
															"Tick one person for a direct message, or several for a group. Up to 50 people can join.",
													}),
													(0, S.jsx)(r_, {
														selfUserId: e.selfUserId,
														selected: E,
														disabled: I,
														onToggle: (L, $) => T((ne) => ($ ? [...ne, L] : ne.filter((M) => M !== L))),
													}),
													(0, S.jsxs)("p", {
														className: "field-note",
														children: [E.length + 1, " people selected, including you."],
													}),
												],
											})
										: null,
								],
							}),
					q ? (0, S.jsx)("p", { id: f, className: "form-error", role: "alert", children: q }) : null,
					(0, S.jsxs)("div", {
						className: "dialog-actions",
						children: [
							(0, S.jsx)("button", {
								type: "button",
								className: "button",
								disabled: j,
								onClick: e.onClose,
								children: x ? "Stop checking" : "Cancel",
							}),
							(0, S.jsx)("button", {
								type: "submit",
								className: "button button-primary",
								disabled: j || !(x ? i.connected : i.canSend),
								children: j ? "Saving…" : x ? "Retry" : e.channel ? "Rename" : "Create",
							}),
						],
					}),
				],
			}),
		],
	});
}
function P2(e) {
	const n = Ba(),
		i = vr(),
		o = (0, _.useId)(),
		[u, l] = (0, _.useState)(null),
		[f, h] = (0, _.useState)(!1),
		[m, g] = (0, _.useState)(null),
		p = xt(i, je.channels.get, { channelId: e.channelId }),
		b = xt(i, je.channels.list_members, { channelId: e.channelId, paginationOpts: { numItems: 50, cursor: null } }),
		y = xt(i, je.channels.permissions, { channelId: e.channelId }),
		w = xt(i, je.members.resolve, b ? { userIds: b.page.map((x) => x.hostUserId) } : "skip"),
		E = async (x) => {
			if (!f) {
				if (!i.can_request_now()) {
					g("Reconnect before changing channel access.");
					return;
				}
				(l(x), h(!0), g(null));
				try {
					const z = await n.mutation(je.channel_members.change, x);
					(l(null), z._nay && g(z._nay.message));
				} catch {
					g("This change may have reached Chitchat. Retry to check it.");
				} finally {
					h(!1);
				}
			}
		},
		T = (x, z) => {
			b &&
				E({
					channelId: e.channelId,
					clientRequestId: crypto.randomUUID(),
					expectedMembershipRevision: b.membershipRevision,
					expectedPrincipalCount: b.memberCount,
					hostUserId: x,
					level: z,
				});
		};
	return (0, S.jsxs)(Wo, {
		labelledBy: o,
		accessUnavailable: !i.refreshing && (!i.ready || y === null),
		onReconnect: i.retry,
		onClose: () => {
			f || e.onClose();
		},
		children: [
			(0, S.jsx)("h2", { id: o, className: "dialog-title", children: p ? `People in #${p.name}` : "Channel access" }),
			(0, S.jsx)("p", { className: "field-note", children: ag }),
			b
				? (0, S.jsx)("ul", {
						className: "people-list current-people",
						"aria-label": "People in this channel",
						children: b.page.map((x) =>
							(0, S.jsxs)(
								"li",
								{
									className: "people-item",
									children: [
										(0, S.jsxs)("span", {
											children: [
												w?.[x.hostUserId] ?? "Unnamed member",
												x.level === "manage" ? " (can add people)" : x.level === "read" ? " (can read)" : "",
											],
										}),
										y?.canManage && x.hostUserId !== e.selfUserId
											? (0, S.jsxs)(S.Fragment, {
													children: [
														(0, S.jsxs)("select", {
															"aria-label": `Access for ${w?.[x.hostUserId] ?? "member"}`,
															value: x.level,
															disabled: f || u !== null,
															onChange: (z) => {
																const j = z.currentTarget.value;
																(j === "read" || j === "write" || j === "manage") && T(x.hostUserId, j);
															},
															children: [
																(0, S.jsx)("option", { value: "read", children: "Can read" }),
																(0, S.jsx)("option", { value: "write", children: "Can write" }),
																(0, S.jsx)("option", { value: "manage", children: "Can add people" }),
															],
														}),
														(0, S.jsx)("button", {
															type: "button",
															className: "button",
															disabled: f || u !== null,
															onClick: () => T(x.hostUserId, null),
															children: "Remove",
														}),
													],
												})
											: null,
									],
								},
								x.hostUserId,
							),
						),
					})
				: (0, S.jsx)("p", {
						className: "channel-status",
						role: "status",
						children: b === null ? "The people list is not currently available." : "Loading people…",
					}),
			y?.canManage && b
				? (0, S.jsxs)("div", {
						className: "field",
						children: [
							(0, S.jsx)("p", { className: "field-label", children: "Add people" }),
							(0, S.jsx)(r_, {
								selfUserId: e.selfUserId,
								selected: b.page.map((x) => x.hostUserId),
								disabled: f || u !== null,
								onToggle: (x, z) => T(x, z ? "write" : null),
							}),
						],
					})
				: null,
			m ? (0, S.jsx)("p", { className: "form-error", role: "alert", children: m }) : null,
			(0, S.jsxs)("div", {
				className: "dialog-actions",
				children: [
					u
						? (0, S.jsx)("button", {
								type: "button",
								className: "button",
								disabled: f || !i.canSend,
								onClick: () => void E(u),
								children: "Retry",
							})
						: null,
					(0, S.jsx)("button", {
						type: "button",
						className: "button",
						"data-dialog-initial": !0,
						disabled: f,
						onClick: e.onClose,
						children: "Close",
					}),
				],
			}),
		],
	});
}
function $2(e) {
	const n = Ba(),
		i = vr(),
		o = (0, _.useId)(),
		[u] = (0, _.useState)(() => crypto.randomUUID()),
		[l, f] = (0, _.useState)(!1),
		[h, m] = (0, _.useState)(!1),
		[g, p] = (0, _.useState)(null),
		b = xt(i, je.channels.permissions, { channelId: e.channel._id }),
		y =
			e.action === "archive"
				? "Archive"
				: e.action === "unarchive"
					? "Unarchive"
					: e.action === "leave"
						? "Leave"
						: "Delete",
		w = async () => {
			if (!l) {
				if (!i.can_request_now()) {
					p("Reconnect before changing this channel.");
					return;
				}
				(f(!0), m(!0), p(null));
				try {
					const T =
						e.action === "archive" || e.action === "unarchive"
							? await n.mutation(je.channels.archive, {
									channelId: e.channel._id,
									clientRequestId: u,
									expectedRevision: e.channel.revision,
									archived: e.action === "archive",
								})
							: e.action === "leave"
								? await n.mutation(je.channel_members.leave, {
										channelId: e.channel._id,
										clientRequestId: u,
										expectedMembershipRevision: e.channel.membershipRevision,
										expectedPrincipalCount: e.channel.memberCount,
									})
								: await n.mutation(je.channel_members.delete_channel, {
										channelId: e.channel._id,
										clientRequestId: u,
										expectedMembershipRevision: e.channel.membershipRevision,
										expectedPrincipalCount: e.channel.memberCount,
									});
					if (T._nay) {
						(m(!1), p(T._nay.message));
						return;
					}
					e.onDone();
				} catch {
					p("This change may have reached Chitchat. Retry to check the same request.");
				} finally {
					f(!1);
				}
			}
		},
		E = e.action === "delete" || (e.action === "leave" && e.channel.memberCount === 1);
	return (0, S.jsxs)(Wo, {
		labelledBy: o,
		accessUnavailable: !i.refreshing && (!i.ready || b === null),
		onReconnect: i.retry,
		onClose: () => {
			l || e.onClose();
		},
		children: [
			(0, S.jsxs)("h2", {
				id: o,
				className: "dialog-title",
				children: [y, " #", e.channel.name, e.action === "delete" ? " for everyone" : "", "?"],
			}),
			(0, S.jsx)("p", {
				children:
					e.action === "archive"
						? "The channel is hidden from the active list. Its messages stay stored and it can be unarchived any time."
						: e.action === "unarchive"
							? "The channel returns to the active list."
							: E
								? `This deletes the channel for all ${e.channel.memberCount} people in it. Nobody can open it again. This cannot be undone.`
								: "You stop seeing this channel and its messages. Other people keep it. Somebody who can add people has to add you back.",
			}),
			g ? (0, S.jsx)("p", { className: "form-error", role: "alert", children: g }) : null,
			(0, S.jsxs)("div", {
				className: "dialog-actions",
				children: [
					(0, S.jsx)("button", {
						type: "button",
						className: "button",
						"data-dialog-initial": !0,
						disabled: l,
						onClick: e.onClose,
						children: "Cancel",
					}),
					(0, S.jsx)("button", {
						type: "button",
						className: `button ${E || e.action === "archive" ? "button-danger" : "button-primary"}`,
						disabled: l || !(e.action === "leave" || h ? i.connected : i.canSend),
						onClick: () => void w(),
						children: l ? "Saving…" : h ? "Retry" : `${y} channel`,
					}),
				],
			}),
		],
	});
}
function i_(e) {
	const n = [];
	for (const i of e) n.push(...i);
	return n;
}
function a_(e) {
	return e.slice().reverse();
}
function za(...e) {}
function lf(e, n) {
	return H2(e) ? e(Z2(n) ? n() : n) : e;
}
function H2(e) {
	return typeof e == "function";
}
function Z2(e) {
	return typeof e == "function";
}
function zn(e, n) {
	return typeof Object.hasOwn == "function" ? Object.hasOwn(e, n) : Object.prototype.hasOwnProperty.call(e, n);
}
function en(...e) {
	return (...n) => {
		for (const i of e) typeof i == "function" && i(...n);
	};
}
function $m(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function F2(e, n) {
	const i = { ...e };
	for (const o of n) zn(i, o) && delete i[o];
	return i;
}
function Q2(e, n) {
	const i = {};
	for (const o of n) zn(e, o) && (i[o] = e[o]);
	return i;
}
function o_(e) {
	return e;
}
function Y2(e = za) {
	let n = requestAnimationFrame(() => {
		n = requestAnimationFrame(e);
	});
	return () => cancelAnimationFrame(n);
}
function Zt(e, n) {
	if (!e) throw typeof n != "string" ? new Error("Invariant failed") : new Error(n);
}
function s_(e) {
	return Object.keys(e);
}
function bg(e, ...n) {
	const i = typeof e == "function" ? e(...n) : e;
	return i == null ? !1 : !i;
}
function $a(e) {
	return e.disabled || e["aria-disabled"] === !0 || e["aria-disabled"] === "true";
}
function u_(e) {
	return e.getAttribute("aria-disabled") === "true" || ("disabled" in e && e.disabled === !0);
}
function cf(e) {
	const n = {};
	for (const i in e) zn(e, i) && i !== "__proto__" && e[i] !== void 0 && (n[i] = e[i]);
	return n;
}
function ke(...e) {
	for (const n of e) if (n !== void 0) return n;
}
var Ji = K2();
function K2() {
	return typeof window < "u" && !!window.document?.createElement;
}
function l_(e, n) {
	let i = e;
	for (; i;) {
		const o = Object.getOwnPropertyDescriptor(i, n);
		if (o?.get) return o.get;
		i = Object.getPrototypeOf(i);
	}
}
var _S = Ji ? l_(Object.getPrototypeOf(window.document), "nodeType") : void 0,
	CS = Ji ? l_(Object.getPrototypeOf(window.document), "activeElement") : void 0;
function Hm(e) {
	return e ? e.window === e : !1;
}
function TS(e) {
	if (!e) return !1;
	if (!_S) return e.nodeType === 9;
	try {
		return _S.call(e) === 9;
	} catch {
		return !1;
	}
}
function G2(e, n) {
	try {
		return e.document === n;
	} catch {
		return !1;
	}
}
function Ke(e) {
	if (!e) return document;
	if (TS(e)) return e;
	if (Hm(e)) return e.document;
	const n = e.ownerDocument;
	return TS(n) ? n : document;
}
function ar(e) {
	if (!e) return self;
	if (Hm(e)) return e;
	const n = Ke(e),
		{ defaultView: i } = n;
	return Hm(i) && G2(i, n) ? i : window;
}
function Zn(e, { frame: n = !0, activeDescendant: i = !1 } = {}) {
	const o = Ke(e),
		u = CS ? CS.call(o) : o.activeElement;
	if (!u?.nodeName) return null;
	if (n && vu(u) && u.contentDocument?.body) return Zn(u.contentDocument.body, { frame: n, activeDescendant: i });
	if (i) {
		const l = u.getAttribute("aria-activedescendant");
		if (l) {
			const f = Ke(u).getElementById(l);
			if (f) return f;
		}
	}
	return u;
}
function ht(e, n) {
	return e === n || e.contains(n);
}
function Mn(e) {
	return e?.nodeType === 1;
}
function Vc(e) {
	return typeof e?.nodeType == "number";
}
function vu(e) {
	return e.tagName === "IFRAME";
}
function ja(e) {
	const n = e.tagName.toLowerCase();
	return n === "button" ? !0 : n === "input" && e.type ? X2.indexOf(e.type) !== -1 : !1;
}
var X2 = ["button", "color", "file", "image", "reset", "submit"];
function Zm(e) {
	if (typeof e.checkVisibility == "function") return e.checkVisibility();
	const n = e;
	return n.offsetWidth > 0 || n.offsetHeight > 0 || e.getClientRects().length > 0;
}
function yr(e) {
	try {
		return e.tagName === "TEXTAREA" ? !0 : e.tagName !== "INPUT" ? !1 : e.selectionStart !== null;
	} catch {
		return !1;
	}
}
function Bc(e) {
	return e.isContentEditable || yr(e);
}
function c_(e) {
	if (yr(e)) return e.value;
	if (e.isContentEditable) {
		const n = Ke(e).createRange();
		return (n.selectNodeContents(e), n.toString());
	}
	return "";
}
function Pc(e) {
	let n = 0,
		i = 0;
	if (yr(e)) ((n = e.selectionStart || 0), (i = e.selectionEnd || 0));
	else if (e.isContentEditable) {
		const o = Ke(e).getSelection();
		if (o?.rangeCount && o.anchorNode && ht(e, o.anchorNode) && o.focusNode && ht(e, o.focusNode)) {
			const u = o.getRangeAt(0),
				l = u.cloneRange();
			(l.selectNodeContents(e),
				l.setEnd(u.startContainer, u.startOffset),
				(n = l.toString().length),
				l.setEnd(u.endContainer, u.endOffset),
				(i = l.toString().length));
		}
	}
	return { start: n, end: i };
}
var J2 = ["dialog", "menu", "listbox", "tree", "grid"],
	xS = { menu: "menuitem", listbox: "option", tree: "treeitem" };
function _u(e, n) {
	const i = e?.getAttribute("role");
	return i && J2.indexOf(i) !== -1 ? i : n;
}
function f_(e) {
	if (e != null && zn(xS, e)) return xS[e];
}
function d_(e, n) {
	const i = _u(e);
	return typeof i != "string" ? n : (f_(i) ?? n);
}
function Sg(e, n = {}) {
	if (!e) return null;
	const { axis: i, stopAt: o } = n;
	if (e === o) return e;
	const u = (f) => f === "auto" || f === "scroll";
	if (i !== "x" && e.clientHeight && e.scrollHeight > e.clientHeight) {
		const { overflowY: f } = getComputedStyle(e);
		if (u(f)) return e;
	}
	if (i !== "y" && e.clientWidth && e.scrollWidth > e.clientWidth) {
		const { overflowX: f } = getComputedStyle(e);
		if (u(f)) return e;
	}
	const l = Ke(e);
	return Sg(e.parentElement, n) || l.scrollingElement || l.body;
}
function ym(e, ...n) {
	/text|search|password|tel|url/i.test(e.type) && e.setSelectionRange(...n);
}
function W2(e, n) {
	const i = e.map((u, l) => [l, u]);
	let o = !1;
	return (
		i.sort(([u, l], [f, h]) => {
			const m = n(l),
				g = n(h);
			return m === g || !m || !g ? 0 : eI(m, g) ? (u > f && (o = !0), -1) : (u < f && (o = !0), 1);
		}),
		o ? i.map(([u, l]) => l) : e
	);
}
function eI(e, n) {
	return !!(n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
function h_() {
	return Ji && !!navigator.maxTouchPoints;
}
function ff() {
	return Ji ? /mac|iphone|ipad|ipod/i.test(navigator.platform) : !1;
}
function wg() {
	return Ji && ff() && /apple/i.test(navigator.vendor);
}
function tI() {
	return Ji && /firefox\//i.test(navigator.userAgent);
}
function nI() {
	return Ji && navigator.platform.startsWith("Mac") && !h_();
}
function rI(e) {
	const { currentTarget: n, target: i } = e;
	return n ? (Vc(i) ? !ht(n, i) : !0) : !1;
}
function cn(e) {
	return e.target === e.currentTarget;
}
function m_(e) {
	if (!Mn(e)) return !1;
	const n = e,
		i = n.tagName.toLowerCase();
	return i === "a" || (i === "button" && n.type === "submit") || (i === "input" && n.type === "submit");
}
function g_(e) {
	const n = ff();
	return (n && !e.metaKey) || (!n && !e.ctrlKey) ? !1 : m_(e.currentTarget);
}
function v_(e) {
	return e.altKey ? m_(e.currentTarget) : !1;
}
function iI(e, n, i) {
	const { Event: o } = ar(e),
		u = new o(n, i);
	return e.dispatchEvent(u);
}
function Uo(e, n) {
	const { FocusEvent: i } = ar(e),
		o = new i("blur", n),
		u = e.dispatchEvent(o),
		l = { ...n, bubbles: !0 };
	return (e.dispatchEvent(new i("focusout", l)), u);
}
var aI = {
	width: !0,
	height: !0,
	pressure: !0,
	tangentialPressure: !0,
	tiltX: !0,
	tiltY: !0,
	twist: !0,
	altitudeAngle: !0,
	azimuthAngle: !0,
	isPrimary: !0,
	coalescedEvents: !0,
	predictedEvents: !0,
	persistentDeviceId: !0,
};
function oI(e, n) {
	const i = n ?? {},
		o = e.Window,
		u = typeof o == "function" && e instanceof o ? e : null;
	return new Proxy(
		{},
		{
			get(l, f) {
				if (f === "view") return u;
				if (f === "composed") return !0;
				if (f === "pointerId") return i.pointerId ?? -1;
				if (f === "pointerType") return i.pointerType ?? "";
				if (!zn(aI, f)) return Reflect.get(i, f);
			},
		},
	);
}
function OS(e, n) {
	const i = ar(e),
		o = new (i.PointerEvent ?? i.MouseEvent)("click", oI(i, n));
	return e.dispatchEvent(o);
}
function Aa(e, n) {
	const i = n || e.currentTarget,
		o = e.relatedTarget;
	return !Vc(o) || !ht(i, o);
}
function sI(e) {
	return e.type === "input";
}
function $c(e, n, i, o) {
	const l = ((h) => {
			if (o) {
				const g = setTimeout(h, o);
				return () => clearTimeout(g);
			}
			const m = requestAnimationFrame(h);
			return () => cancelAnimationFrame(m);
		})(() => {
			(e.removeEventListener(n, f, !0), i());
		}),
		f = () => {
			(l(), i());
		};
	return (
		e.addEventListener(n, f, { once: !0, capture: !0 }),
		() => {
			(l(), e.removeEventListener(n, f, !0));
		}
	);
}
function Wt(e, n, i, o = window) {
	const u = [];
	try {
		o.document.addEventListener(e, n, i);
		for (const f of Array.from(o.frames)) u.push(Wt(e, n, i, f));
	} catch {}
	return () => {
		try {
			o.document.removeEventListener(e, n, i);
		} catch {}
		for (const f of u) f();
	};
}
var df =
	"input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], button:not([disabled]), [tabindex], summary, iframe, object, embed, area[href], audio[controls], video[controls], [contenteditable]:not([contenteditable='false'])";
function uI(e) {
	return Number.parseInt(e.getAttribute("tabindex") || "0", 10) < 0;
}
function ln(e) {
	return !(!e.matches(df) || !Zm(e) || e.closest("[inert]"));
}
function Ko(e) {
	if (!ln(e) || uI(e)) return !1;
	if (!("form" in e) || !e.form || e.checked || e.type !== "radio") return !0;
	const n = e.form.elements.namedItem(e.name);
	if (!n || !("length" in n)) return !0;
	const i = Zn(e);
	return !i || i === e || !("form" in i) || i.form !== e.form || !("name" in i) || i.name !== e.name;
}
function hf(e, n) {
	const i = Array.from(e.querySelectorAll(df));
	n && i.unshift(e);
	const o = i.filter(ln);
	return (
		o.forEach((u, l) => {
			if (!vu(u)) return;
			const f = u.contentDocument?.body;
			f && o.splice(l, 1, ...hf(f));
		}),
		o
	);
}
function lI(e, n) {
	const [i] = hf(e, n);
	return i || null;
}
function Eg(e, n, i) {
	const o = Array.from(e.querySelectorAll(df)).filter(Ko);
	return (
		n && Ko(e) && o.unshift(e),
		o.forEach((u, l) => {
			if (!vu(u)) return;
			const f = u.contentDocument?.body;
			if (!f) return;
			const h = Eg(f, !1, i);
			o.splice(l, 1, ...h);
		}),
		!o.length && i ? hf(e) : o
	);
}
function Fm(e, n, i) {
	if (n && Ko(e)) {
		if (!vu(e)) return e;
		const u = e.contentDocument?.body;
		if (!u) return e;
		const l = Fm(u, !1, i);
		if (l) return l;
	}
	const o = e.querySelectorAll(df);
	for (const u of o)
		if (Ko(u)) {
			if (vu(u)) {
				const l = u.contentDocument?.body;
				if (!l) return u;
				const f = Fm(l, !1, i);
				if (f) return f;
				continue;
			}
			return u;
		}
	return i ? lI(e) : null;
}
function y_({ container: e, includeContainer: n, reverse: i, fallbackToEdge: o, fallbackToFocusable: u }) {
	const l = Zn(e),
		f = hf(e, n);
	i && f.reverse();
	const h = f.indexOf(l),
		m = f.slice(h + 1);
	return m.find(Ko) || (o ? f.find(Ko) : null) || (u ? m[0] : null) || null;
}
function cI(e, n, i, o) {
	return y_({ container: e, includeContainer: n, fallbackToEdge: i, fallbackToFocusable: o });
}
function pm(e, n) {
	return cI(document.body, !1, e, n);
}
function fI(e, n, i, o) {
	return y_({ container: e, includeContainer: n, reverse: !0, fallbackToEdge: i, fallbackToFocusable: o });
}
function AS(e, n) {
	return fI(document.body, !1, e, n);
}
function ns(e) {
	const n = Zn(e);
	if (!n) return !1;
	if (n === e) return !0;
	const i = n.getAttribute("aria-activedescendant");
	return i ? i === e.id : !1;
}
function Hi(e) {
	const n = Zn(e);
	if (!n) return !1;
	if (ht(e, n)) return !0;
	const i = n.getAttribute("aria-activedescendant");
	return !i || !("id" in e) ? !1 : i === e.id ? !0 : !!e.querySelector(`#${CSS.escape(i)}`);
}
function dI(e) {
	const n = e.getAttribute("tabindex") ?? "";
	(e.setAttribute("data-tabindex", n), e.setAttribute("tabindex", "-1"));
}
function hI(e, n) {
	const i = Eg(e, n);
	for (const o of i) dI(o);
}
function mI(e) {
	const n = e.querySelectorAll("[data-tabindex]"),
		i = (o) => {
			const u = o.getAttribute("data-tabindex");
			(o.removeAttribute("data-tabindex"), u ? o.setAttribute("tabindex", u) : o.removeAttribute("tabindex"));
		};
	e.hasAttribute("data-tabindex") && i(e);
	for (const o of n) i(o);
}
function p_(e) {
	return async () => {
		const n = await e?.();
		return p_(async () => (await n?.(), e));
	};
}
var fL = gI();
function gI({ limit: e = 100 } = {}) {
	const n = [];
	let i = [],
		o = null;
	const u = () => n.length > 0,
		l = () => i.length > 0;
	return {
		canUndo: u,
		canRedo: l,
		undo: async () => {
			u() && ((o = null), i.push(await n.pop()?.()));
		},
		redo: async () => {
			l() && ((o = null), n.push(await i.pop()?.()));
		},
		execute: async (g, p) => {
			if (!g) return;
			const b = p === o;
			o = p ?? null;
			const y = b ? Math.max(0, n.length - 1) : n.length,
				w = await g();
			if (!w) return;
			i = [];
			const E = n[y];
			for (
				n[y] = p_(async () => {
					await w?.();
					const T = await E?.();
					return async () => {
						(await T?.(), await g?.());
					};
				});
				n.length > e;
			)
				n.shift();
		},
	};
}
var b_ = Symbol("accessibleWhenDisabled");
function vI(e) {
	return e.accessibleWhenDisabled ?? e.onLoadedMetadataCapture?.[b_];
}
var _g = "data-truly-disabled";
function yI(e) {
	return e.getAttribute(_g) === "true";
}
function pI(e) {
	const n = e.getAttribute(_g);
	if (n === "true") return !0;
	if (n === "false") return !1;
}
function S_(e) {
	return (
		e === "ArrowUp" ||
		e === "ArrowRight" ||
		e === "ArrowDown" ||
		e === "ArrowLeft" ||
		e === "Home" ||
		e === "End" ||
		e === "PageUp" ||
		e === "PageDown"
	);
}
function bI(e) {
	return e.nodeType === e.DOCUMENT_FRAGMENT_NODE && "host" in e;
}
function qa(e) {
	const n = e?.getRootNode();
	return n && bI(n) && n.activeElement ? n.activeElement : Zn(e);
}
function w_(e) {
	return ns(e) || qa(e) === e;
}
function E_(e, ...n) {
	if (!e) return !1;
	const i = e.getAttribute("data-backdrop");
	return i == null ? !1 : i === "" || i === "true" || !n.length ? !0 : n.some((o) => i === o);
}
var RS = new WeakMap();
function SI(e, n, i) {
	for (; i.length;) {
		const o = i[i.length - 1];
		if (!o) {
			e.delete(n);
			return;
		}
		if (!o.disposed) return;
		(i.pop(), o.cleanup());
	}
	e.delete(n);
}
function Cu(e, n, i) {
	let o = RS.get(e);
	o || ((o = new Map()), RS.set(e, o));
	const u = o.get(n) ?? [],
		l = { cleanup: i(), disposed: !1 };
	return (
		u.length || o.set(n, u),
		u.push(l),
		() => {
			u.includes(l) && ((l.disposed = !0), SI(o, n, u));
		}
	);
}
function Cg(e, n, i) {
	return Cu(e, n, () => {
		const u = e.getAttribute(n);
		return (
			e.setAttribute(n, i),
			() => {
				u == null ? e.removeAttribute(n) : e.setAttribute(n, u);
			}
		);
	});
}
function La(e, n, i) {
	return Cu(e, n, () => {
		const u = n in e,
			l = e[n];
		return (
			(e[n] = i),
			() => {
				u ? (e[n] = l) : delete e[n];
			}
		);
	});
}
function Ac(e, n) {
	return e
		? Cu(e, "style", () => {
				const o = e.style.cssText;
				return (
					Object.assign(e.style, n),
					() => {
						e.style.cssText = o;
					}
				);
			})
		: () => {};
}
function bc(e, n, i) {
	return e
		? Cu(e, n, () => {
				const u = e.style.getPropertyValue(n),
					l = e.style.getPropertyPriority(n);
				return (
					e.style.setProperty(n, i),
					() => {
						u ? e.style.setProperty(n, u, l) : e.style.removeProperty(n);
					}
				);
			})
		: () => {};
}
function NS(e, n) {
	if (!n) return !1;
	if (n.get(e)?.has("ancestorMark")) return !0;
	do {
		if (n.get(e)?.has("mark")) return !0;
		if (!e.parentElement) return !1;
		e = e.parentElement;
	} while (!0);
}
var Rc = new WeakMap();
function Go(e = "", n = "outside") {
	return `__ariakit-dialog-${n}${e ? `-${e}` : ""}`;
}
function wI(e, n = "") {
	return en(La(e, Go(), !0), La(e, Go(n), !0));
}
function __(e, n = "") {
	return en(La(e, Go("", "ancestor"), !0), La(e, Go(n, "ancestor"), !0));
}
function EI(e, n) {
	const i = new WeakSet();
	Rc.set(e, i);
	for (const o of n) o && i.add(o);
	return () => {
		Rc.get(e) === i && Rc.delete(e);
	};
}
function Tg(e, n) {
	const i = Rc.get(n);
	if (!i) return !1;
	do {
		if (i.has(e)) return !0;
		if (!e.parentElement) return !1;
		e = e.parentElement;
	} while (!0);
}
function mf(e, n) {
	const i = Go(n, "ancestor");
	if (e[i]) return !0;
	const o = Go(n);
	do {
		if (e[o]) return !0;
		if (!e.parentElement) return !1;
		e = e.parentElement;
	} while (!0);
}
function C_(e) {
	return { cleanups: new Map(), previousCleanups: e };
}
function gf({ walk: e, element: n, kind: i, setup: o }) {
	const u = e.cleanups.get(n) ?? new Map();
	if (u.has(i)) return;
	e.cleanups.set(n, u);
	const l = e.previousCleanups?.get(n),
		f = l?.get(i);
	(l?.delete(i), u.set(i, f ?? o()));
}
function T_(e) {
	return (e.previousCleanups && xg(e.previousCleanups), e.cleanups);
}
function x_({ walk: e, element: n, id: i, ids: o }) {
	E_(n, ...o) || gf({ walk: e, element: n, kind: "mark", setup: () => wI(n, i) });
}
function O_({ walk: e, ancestor: n, element: i, id: o }) {
	(i.hasAttribute("data-dialog") && i.id !== o) ||
		gf({ walk: e, element: n, kind: "ancestorMark", setup: () => __(n, o) });
}
function xg(e) {
	for (const n of e.values()) for (const i of n.values()) i();
	e.clear();
}
var A_ = (0, _.createContext)(!0);
function Hc(e, n) {
	if (typeof e == "function") {
		const i = e(n);
		if (typeof i == "function") return i;
	} else e && (e.current = n);
}
function _I(e) {
	return !e || !(0, _.isValidElement)(e) ? !1 : "ref" in e.props || "ref" in e;
}
function CI(e) {
	return _I(e) ? { ...e.props }.ref || e.ref : null;
}
function TI(e, n) {
	const i = { ...e };
	for (const o in n) {
		if (!zn(n, o) || o === "__proto__") continue;
		if (o === "className") {
			const l = "className",
				f = e[l],
				h = n[l];
			f && h ? (i[l] = `${f} ${h}`) : (i[l] = h || f);
			continue;
		}
		if (o === "style") {
			const l = "style";
			i[l] = e[l] ? { ...e[l], ...n[l] } : n[l];
			continue;
		}
		const u = n[o];
		if (u !== void 0) {
			if (o.startsWith("on")) {
				if (typeof u != "function") continue;
				const l = e[o];
				if (typeof l == "function") {
					i[o] = (...f) => {
						(u(...f), l(...f));
					};
					continue;
				}
			}
			i[o] = u;
		}
	}
	return i;
}
var Og = { ..._ },
	R_ = Og.useId,
	dL = Og.useDeferredValue,
	xI = Og.useInsertionEffect ?? ((e) => e()),
	Ne = Ji ? _.useLayoutEffect : _.useEffect;
function OI(e) {
	const [n] = (0, _.useState)(e);
	return n;
}
function yu(e) {
	const n = (0, _.useRef)(e);
	return (
		Ne(() => {
			n.current = e;
		}),
		n
	);
}
function Ae(e) {
	const n = (0, _.useRef)(() => {
		throw new Error("Cannot call an event handler while rendering.");
	});
	return (
		xI(() => {
			n.current = e;
		}),
		(0, _.useCallback)((...i) => n.current?.(...i), [])
	);
}
function N_(e) {
	const [n, i] = (0, _.useState)(null);
	return (
		Ne(() => {
			if (n == null || !e) return;
			let o = null;
			return (
				e((u) => ((o = u), n)),
				() => {
					e(o);
				}
			);
		}, [n, e]),
		[n, i]
	);
}
function jt(...e) {
	return (0, _.useMemo)(() => {
		if (e.some(Boolean))
			return (n) => {
				const i = [];
				for (const o of e) {
					if (!o) continue;
					const u = Hc(o, n);
					i.push({ ref: o, cleanup: typeof u == "function" ? u : void 0 });
				}
				if (i.some((o) => o.cleanup))
					return () => {
						for (const { ref: o, cleanup: u } of i) u ? u() : Hc(o, null);
					};
			};
	}, e);
}
function AI(e) {
	const [n, i] = (0, _.useState)(e);
	return (
		Ne(() => {
			if (e || n) return;
			const o = Math.random().toString(36).slice(2, 8);
			i(`id-${o}`);
		}, [e, n]),
		e || n
	);
}
function RI(e) {
	const n = R_();
	return e || n;
}
var NI = R_ ? RI : AI;
function Lr(e) {
	return NI(e);
}
function MI(e, n) {
	const i = (l) => {
			if (typeof l == "string") return l;
		},
		[o, u] = (0, _.useState)(() => i(n));
	return (
		Ne(() => {
			const l = e && "current" in e ? e.current : e;
			u(l?.tagName.toLowerCase() || i(n));
		}, [e, n]),
		o
	);
}
function MS(e, n, i) {
	const o = OI(i),
		[u, l] = (0, _.useState)(o);
	return (
		(0, _.useEffect)(() => {
			const f = e && "current" in e ? e.current : e;
			if (!f) return;
			const h = () => {
					const g = f.getAttribute(n);
					l(g ?? o);
				},
				m = new MutationObserver(h);
			return (m.observe(f, { attributeFilter: [n] }), h(), () => m.disconnect());
		}, [e, n, o]),
		u
	);
}
function rs(e, n) {
	const i = (0, _.useRef)(!1);
	((0, _.useEffect)(() => {
		if (i.current) return e();
		i.current = !0;
	}, n),
		(0, _.useEffect)(
			() => () => {
				i.current = !1;
			},
			[],
		));
}
function DI(e, n) {
	const i = (0, _.useRef)(!1);
	(Ne(() => {
		if (i.current) return e();
		i.current = !0;
	}, n),
		Ne(
			() => () => {
				i.current = !1;
			},
			[],
		));
}
function M_() {
	return (0, _.useReducer)(() => [], []);
}
function ut(e) {
	return Ae(typeof e == "function" ? e : () => e);
}
function Ht(e, n, i = []) {
	const o = (0, _.useCallback)((u) => (e.wrapElement && (u = e.wrapElement(u)), n(u)), [...i, e.wrapElement]);
	return { ...e, wrapElement: o };
}
function Ag(e = !1, n) {
	const [i, o] = (0, _.useState)(null);
	return { portalRef: jt(o, n), portalNode: i, domReady: !e || i };
}
function Rg(e, n, i) {
	const o = e.onLoadedMetadataCapture,
		u = (0, _.useMemo)(() => Object.assign(za.bind(null), o, ...(i !== void 0 ? [{ [n]: i }] : [])), [o, n, i]);
	return [o?.[n], { onLoadedMetadataCapture: u }];
}
var DS = !1;
function Ng() {
	return (
		(0, _.useEffect)(() => {
			DS ||
				(Wt("mousemove", II, !0),
				Wt("mousedown", Sc, !0),
				Wt("mouseup", Sc, !0),
				Wt("keydown", Sc, !0),
				Wt("scroll", Sc, !0),
				(DS = !0));
		}, []),
		Ae(() => Mg)
	);
}
var Mg = !1,
	zS = 0,
	IS = 0;
function zI(e) {
	const n = e.movementX || e.screenX - zS,
		i = e.movementY || e.screenY - IS;
	return ((zS = e.screenX), (IS = e.screenY), n || i || !1);
}
function II(e) {
	zI(e) && (Mg = !0);
}
function Sc() {
	Mg = !1;
}
function Fe(e) {
	const n = _.forwardRef((i, o) => e(cf({ ...i, ref: o })));
	return ((n.displayName = e.displayName || e.name), n);
}
function Tu(e, n) {
	return _.memo(e, n);
}
function Je(e, n) {
	const { wrapElement: i, render: o, ...u } = n,
		l = jt(n.ref, CI(o));
	let f;
	if (_.isValidElement(o)) {
		const h = { ...o.props, ref: l };
		f = _.cloneElement(o, TI(u, h));
	} else o ? (f = o(u)) : (f = (0, S.jsx)(e, { ...u }));
	return i ? i(f) : f;
}
function We(e) {
	const n = (i = {}) => e(i);
	return ((n.displayName = e.name), n);
}
function Ur(e = [], n = []) {
	const i = _.createContext(void 0),
		o = _.createContext(void 0),
		u = () => _.useContext(i),
		l = (g = !1) => {
			const p = _.useContext(o),
				b = u();
			return g ? p : p || b;
		},
		f = () => {
			const g = _.useContext(o),
				p = u();
			if (!(g && g === p)) return p;
		},
		h = (g) => e.reduceRight((p, b) => (0, S.jsx)(b, { ...g, children: p }), (0, S.jsx)(i.Provider, { ...g }));
	return {
		context: i,
		scopedContext: o,
		useContext: u,
		useScopedContext: l,
		useProviderContext: f,
		ContextProvider: h,
		ScopedContextProvider: (g) =>
			(0, S.jsx)(h, {
				...g,
				children: n.reduceRight((p, b) => (0, S.jsx)(b, { ...g, children: p }), (0, S.jsx)(o.Provider, { ...g })),
			}),
	};
}
var kI = "div",
	D_ = wg(),
	z_ = 1,
	I_ = 2,
	kS = 3,
	jI = [
		"text",
		"search",
		"url",
		"tel",
		"email",
		"password",
		"number",
		"date",
		"month",
		"week",
		"time",
		"datetime",
		"datetime-local",
	];
function qI(e) {
	const { tagName: n, readOnly: i, type: o } = e;
	return (n === "TEXTAREA" && !i) || (n === "SELECT" && !i)
		? !0
		: n === "INPUT" && !i
			? jI.includes(o)
			: !!(e.isContentEditable || (e.getAttribute("role") === "combobox" && e.dataset.name));
}
function LI(e) {
	return e ? e === "button" || e === "summary" || e === "input" || e === "select" || e === "textarea" || e === "a" : !0;
}
function UI(e) {
	return e ? e === "button" || e === "input" || e === "select" || e === "textarea" : !0;
}
function VI(e) {
	let n = 0;
	return (LI(e) && (n |= z_), UI(e) && (n |= I_), n);
}
function BI(e) {
	if (e.tagName === "BUTTON") {
		const { type: n } = e;
		return n === "submit";
	}
	if (e.tagName === "INPUT") {
		const { type: n } = e;
		return n === "submit" || n === "image";
	}
	return !1;
}
function PI({
	focusable: e,
	trulyDisabled: n,
	nativeTabbable: i,
	supportsDisabled: o,
	safariTabIndex: u,
	tabIndexProp: l,
}) {
	return e ? (n ? (i && !o ? -1 : void 0) : i ? (u && l == null ? 0 : l) : (l ?? 0)) : l;
}
function wc(e, n) {
	return Ae((i) => {
		(e?.(i), !i.defaultPrevented && n && (i.stopPropagation(), i.preventDefault()));
	});
}
var jS = !1,
	Zc = !0;
function $I(e) {
	const n = e.target;
	Mn(n) && !n.hasAttribute("data-focus-visible") && (Zc = !1);
}
function HI(e) {
	if (S_(e.key)) {
		Zc = !0;
		return;
	}
	e.metaKey || e.ctrlKey || (e.altKey && (!D_ || e.key !== "Tab")) || (Zc = !0);
}
var xu = We(function ({ focusable: n = !0, accessibleWhenDisabled: i, autoFocus: o, onFocusVisible: u, ...l }) {
		const f = (0, _.useRef)(null),
			[h, m] = Rg(l, b_, i);
		((i ??= h),
			(0, _.useEffect)(() => {
				n && (jS || (Wt("mousedown", $I, !0), Wt("keydown", HI, !0), (jS = !0)));
			}, [n]));
		const g = n && $a(l),
			p = g && !i,
			[b, y] = (0, _.useState)(!1),
			w = (0, _.useRef)(!1),
			E = (0, _.useRef)(null),
			T = Ae((Y) => {
				(E.current?.(), (E.current = null), (w.current = !1), Y?.removeAttribute("data-focus-visible"));
			});
		((0, _.useEffect)(() => {
			(n && !p) || (T(f.current), b && y(!1));
		}, [n, p, b, T]),
			(0, _.useEffect)(() => {
				if (!n || !b) return;
				const Y = f.current;
				if (!Y || typeof IntersectionObserver > "u") return;
				const ue = new IntersectionObserver(() => {
					ln(Y) || ((w.current = !1), y(!1));
				});
				return (ue.observe(Y), () => ue.disconnect());
			}, [n, b]),
			(0, _.useEffect)(() => () => E.current?.(), []));
		const x = wc(l.onKeyPressCapture, g),
			z = wc(l.onMouseDownCapture, g),
			j = wc(l.onClickCapture, g),
			A = wc(l.onAuxClickCapture, g),
			q = (Y, ue) => {
				if ((ue && (Y.currentTarget = ue), !n)) return;
				const xe = Y.currentTarget;
				if (xe && w_(xe) && (u?.(Y), !Y.defaultPrevented)) {
					if (((xe.dataset.focusVisible = "true"), (w.current = !0), BI(xe))) {
						if ((E.current?.(), (E.current = null), typeof IntersectionObserver < "u")) {
							const me = new IntersectionObserver(() => {
								ln(xe) || T(xe);
							});
							(me.observe(xe), (E.current = () => me.disconnect()));
						}
						return;
					}
					y(!0);
				}
			},
			N = l.onKeyDownCapture,
			I = Ae((Y) => {
				if (
					(N?.(Y),
					Y.defaultPrevented || !n || b || w.current || ((Y.metaKey || Y.altKey || Y.ctrlKey) && !S_(Y.key)) || !cn(Y))
				)
					return;
				const ue = Y.currentTarget;
				$c(ue, "focusout", () => q(Y, ue));
			}),
			O = l.onFocusCapture,
			L = Ae((Y) => {
				if ((O?.(Y), Y.defaultPrevented || !n)) return;
				if (!cn(Y)) {
					y(!1);
					return;
				}
				const ue = Y.currentTarget,
					xe = () => q(Y, ue);
				Zc || qI(Y.target) ? $c(Y.target, "focusout", xe) : y(!1);
			}),
			$ = l.onBlur,
			ne = Ae((Y) => {
				($?.(Y), n && Aa(Y) && (T(Y.currentTarget), y(!1)));
			}),
			M = (0, _.useContext)(A_),
			R = Ae((Y) => {
				n &&
					o &&
					Y &&
					M &&
					queueMicrotask(() => {
						ns(Y) || (ln(Y) && Y.focus());
					});
			}),
			[P, Z] = (0, _.useState)(kS);
		Ne(() => {
			const Y = f.current;
			if (!Y) return;
			const ue = VI(Y.tagName.toLowerCase());
			ue !== kS && Z(ue);
		}, []);
		const G = n && !!(P & z_),
			V = n && !!(P & I_),
			[ee, re] = (0, _.useState)(!1);
		D_ &&
			(0, _.useEffect)(() => {
				if (!n) return;
				const Y = f.current;
				if (!Y) return;
				const { type: ue } = Y,
					xe = Y.tagName === "INPUT" && (ue === "checkbox" || ue === "radio");
				re(ja(Y) || xe);
			}, [n]);
		const U = l.style,
			te = (0, _.useMemo)(() => (p ? { pointerEvents: "none", ...U } : U), [p, U]);
		return (
			(l = {
				"data-focus-visible": (n && b) || void 0,
				"data-autofocus": o || void 0,
				"aria-disabled": g || void 0,
				...l,
				...m,
				ref: jt(f, R, l.ref),
				style: te,
				tabIndex: PI({
					focusable: n,
					trulyDisabled: p,
					nativeTabbable: G,
					supportsDisabled: V,
					safariTabIndex: ee,
					tabIndexProp: l.tabIndex,
				}),
				disabled: V && p ? !0 : void 0,
				[_g]: g ? p : void 0,
				contentEditable: g ? void 0 : l.contentEditable,
				onKeyPressCapture: x,
				onClickCapture: j,
				onAuxClickCapture: A,
				onMouseDownCapture: z,
				onKeyDownCapture: I,
				onFocusCapture: L,
				onBlur: ne,
			}),
			cf(l)
		);
	}),
	hL = Fe(function (n) {
		const i = xu(n);
		return Je(kI, i);
	}),
	Ou = Ur(),
	mL = Ou.useContext,
	gL = Ou.useScopedContext,
	Dg = Ou.useProviderContext,
	ZI = Ou.ContextProvider,
	FI = Ou.ScopedContextProvider,
	Au = Ur([ZI], [FI]),
	vL = Au.useContext,
	yL = Au.useScopedContext,
	Ru = Au.useProviderContext,
	QI = Au.ContextProvider,
	zg = Au.ScopedContextProvider,
	k_ = (0, _.createContext)(void 0),
	YI = (0, _.createContext)(void 0),
	j_ = new WeakMap();
function KI(e, n, i) {
	const { KeyboardEvent: o } = ar(e),
		u = new o(n.type, i);
	return (j_.set(u, Qm(n)), e.dispatchEvent(u));
}
function Qm(e) {
	return j_.get(e) ?? e;
}
function Ha(e, n) {
	const i = e.__unstableInternals;
	return (Zt(i, "Invalid store"), i[n]);
}
function q_(e, n) {
	if (!e) return !0;
	for (const i of e)
		if (n instanceof Set) {
			if (n.has(i)) return !0;
		} else if (uu(i, n)) return !0;
	return !1;
}
function uu(e, n) {
	return e === n || (e !== e && n !== n);
}
function L_(e, n, i, o) {
	let u;
	for (const l of s_(n)) uu(n[l], i[l]) || (o !== void 0 && q_([l], o)) || ((u ??= { ...e }), (u[l] = n[l]));
	return u;
}
var GI = 100;
function XI(e, n, i) {
	if (n)
		for (const o of n) {
			let u = e.get(o);
			(u || ((u = new Set()), e.set(o, u)), u.add(i));
		}
}
function JI(e, n, i) {
	if (e && n)
		for (const o of n) {
			const u = e.get(o);
			u && (u.delete(i), u.size || e.delete(o));
		}
}
function U_(e) {
	const n = new Set(),
		i = e.currentListener;
	if (!i) return n;
	for (const o of e.keyedListeners) if ((n.add(o), o === i)) return n;
	return (n.clear(), n.add(i), n);
}
function Fc(e) {
	e.notifiedListeners ??= U_(e);
}
function Ig(e, n) {
	if (!e.currentListener) return !1;
	let i = !1;
	for (const u of e.keyedListeners) {
		if (u === e.currentListener) {
			i = !0;
			continue;
		}
		if (i && u === n) return !1;
	}
	let o = !1;
	for (const u of e.group.listeners) {
		if (u === e.currentListener) return o;
		u === n && (o = !0);
	}
	return !1;
}
function bm(e, n, i) {
	for (const o of e)
		if (o.group === n && !o.recovering && !(i && !o.keyedListeners.has(i))) {
			Fc(o);
			for (const u of o.group.listeners) {
				if (u === o.currentListener) break;
				Ig(o, u) && o.notifiedListeners?.add(u);
			}
		}
}
function WI(e, n, i) {
	for (const o of e) o.group === n && (o.recovering || (Ig(o, i) && (Fc(o), o.notifiedListeners?.add(i))));
}
function ek({ fastPathFrames: e, group: n, keys: i, listener: o }) {
	const u = n.listeners.has(o);
	for (const l of e)
		l.group === n &&
			(l.recovering ||
				(i.includes(l.updatedKey) &&
					(Ig(l, o) ? (Fc(l), l.notifiedListeners?.add(o)) : u && (Fc(l), (l.recoverToLive = !0)))));
}
function tk(e, n, i) {
	for (const o of e) o.group === n && o.notifiedListeners?.delete(i);
}
function nk({ fastPathFrames: e, group: n, keys: i, listener: o }) {
	for (const u of e) u.group === n && (u.recovering || (i.includes(u.updatedKey) && u.keyedListeners.add(o)));
}
function rk(e, n) {
	if (!e.disposables.size) return;
	const i = e.disposables.get(n);
	i && (e.disposables.delete(n), i());
}
function V_(e, n, i) {
	const o = e.disposables.get(n);
	if (!o) {
		e.disposables.set(n, i);
		return;
	}
	e.disposables.set(n, () => {
		(o(), i());
	});
}
function B_(e, n, i, o, u, l) {
	if (e.suspendCounts?.has(n)) return;
	const { disposables: f } = e,
		h = f.size ? f.get(n) : void 0;
	if (h) {
		f.delete(n);
		const g = i;
		(h(), (i = u?.() ?? i), i !== g && (o = L_(o, i, g, l) ?? o));
	}
	const m = n(i, o);
	m && V_(e, n, m);
}
function qS({ group: e, getState: n, prevState: i, updatedKey: o, notifiedListeners: u }) {
	const l = e.allKeysListeners;
	for (const f of e.listeners)
		u?.has(f) || (!l?.has(f) && !q_(e.listenerKeys.get(f), o)) || (u?.add(f), B_(e, f, n(), i, n, o));
}
function or(e, ...n) {
	let i = e,
		o = i,
		u = za,
		l = !1,
		f = !1,
		h = new Set();
	const m = new Set(),
		g = new Set(),
		p = { listeners: new Set(), disposables: new Map(), listenerKeys: new WeakMap() },
		b = { listeners: new Set(), disposables: new Map(), listenerKeys: new WeakMap() },
		y = (M) => (g.add(M), () => g.delete(M)),
		w = () => {
			const M = m.size,
				R = Symbol();
			m.add(R);
			const P = () => {
				m.delete(R) && (m.size || u());
			};
			if (M) return P;
			const Z = s_(i),
				G = [];
			for (const re of n) {
				const U = re?.getState?.();
				if (!U) continue;
				const te = Z.filter((Y) => zn(U, Y));
				if (te.length) {
					if (n.length === 1 || te.length === Z.length) {
						for (const Y of te)
							G.push(
								nt(re, [Y], (ue) => {
									$(Y, ue[Y], !0);
								}),
							);
						continue;
					}
					G.push(
						fi(re, te, (Y, ue) => {
							for (const xe of te) Y[xe] !== ue[xe] && $(xe, Y[xe], !0);
						}),
					);
					for (const Y of te) {
						const ue = re?.getState?.();
						ue && $(Y, ue[Y], !0);
					}
				}
			}
			const V = [];
			for (const re of g) V.push(re());
			const ee = n.map(kg);
			return ((u = en(...G, ...V, ...ee)), P);
		},
		E = (M, R, P) => {
			P !== void 0 && (P ? JI(M.listenersByKey, P, R) : M.allKeysListeners?.delete(R));
		},
		T = [],
		x = (M, R, P = p) => {
			const Z = M ? [...M] : null,
				G = P.listeners.has(R);
			return (
				G || tk(T, P, R),
				Z ? ek({ fastPathFrames: T, group: P, keys: Z, listener: R }) : (G && bm(T, P), WI(T, P, R)),
				G && (bm(T, P, R), E(P, R, P.listenerKeys.get(R))),
				P.listeners.add(R),
				Z
					? ((P.listenersByKey ??= new Map()),
						XI(P.listenersByKey, Z, R),
						nk({ fastPathFrames: T, group: P, keys: Z, listener: R }))
					: ((P.allKeysListeners ??= new Set()), P.allKeysListeners.add(R)),
				P.listenerKeys.set(R, Z),
				() => {
					const V = P.disposables.get(R);
					(P.disposables.delete(R), bm(T, P, R));
					const ee = P.listenerKeys.get(R);
					(E(P, R, Z), ee !== Z && E(P, R, ee), P.listenerKeys.delete(R), P.listeners.delete(R), V?.());
				}
			);
		},
		z = (M, R) => x(M, R),
		j = (M, R, P) => {
			const Z = M.listeners.has(R);
			if (Z) {
				M.suspendCounts ??= new Map();
				const V = M.suspendCounts.get(R) ?? 0;
				M.suspendCounts.set(R, V + 1);
			}
			let G;
			try {
				const V = i;
				(rk(M, R), i !== V && (G = L_(P, i, V)));
				const ee = R(i, G ?? P);
				ee && V_(M, R, ee);
			} finally {
				if (Z) {
					const V = M.suspendCounts,
						ee = V?.get(R);
					(ee && ee > 1 ? V?.set(R, ee - 1) : V?.delete(R), V?.size || delete M.suspendCounts);
				}
			}
		},
		A = (M, R) => (j(p, R, i), x(M, R)),
		q = (M, R) => (!b.listeners.size && !f && (o = i), j(b, R, o), x(M, R, b)),
		N = (M) => or(Q2(i, M), ne),
		I = (M) => or(F2(i, M), ne),
		O = () => i,
		L = (M, R, P) => {
			if (!(P instanceof Set) && !M.allKeysListeners?.size) {
				const Z = M.listenersByKey?.get(P);
				if (!Z) return;
				const G = { group: M, keyedListeners: Z, updatedKey: P, currentListener: null };
				T.push(G);
				try {
					for (const V of Z) {
						if (
							G.notifiedListeners?.has(V) ||
							((G.currentListener = V),
							G.notifiedListeners?.add(V),
							B_(M, V, i, R, O, P),
							!M.allKeysListeners?.size && !G.recoverToLive)
						)
							continue;
						const ee = G.notifiedListeners ?? U_(G);
						((G.notifiedListeners = ee),
							(G.recovering = !0),
							qS({ group: M, getState: O, prevState: R, updatedKey: P, notifiedListeners: ee }));
						return;
					}
				} finally {
					T.pop();
				}
				return;
			}
			qS({ group: M, getState: O, prevState: R, updatedKey: P });
		},
		$ = (M, R, P = !1) => {
			if (!zn(i, M)) return;
			const Z = i[M],
				G = lf(R, () => Z);
			if (uu(G, Z)) return;
			const V = f;
			f = !0;
			const ee = i,
				re = { ...i, [M]: G };
			i = re;
			let U = !1;
			try {
				if (!P && n.length) {
					for (const te of n)
						if ((te?.setState?.(M, G), !uu(i[M], G))) {
							U = !0;
							break;
						}
					if (U) {
						let te = 0;
						for (; te < GI; te += 1) {
							let Y = !1;
							for (const ue of n) {
								const xe = i[M];
								(ue?.setState?.(M, xe), uu(i[M], xe) || (Y = !0));
							}
							if (!Y) break;
						}
					}
				}
				if (!U) {
					const te = i === re ? ee : { ...i, [M]: ee[M] };
					L(p, te, M);
				}
			} finally {
				f = V;
			}
			if (!b.listeners.size) {
				f || (o = i);
				return;
			}
			(h.add(M),
				!l &&
					((l = !0),
					queueMicrotask(() => {
						l = !1;
						const te = i,
							Y = h;
						h = new Set();
						const ue = o;
						(L(b, ue, Y), o === ue && (o = te));
					})));
		},
		ne = {
			getState: O,
			setState: $,
			__unstableInternals: { setup: y, init: w, subscribe: z, sync: A, batch: q, pick: N, omit: I },
		};
	return ne;
}
function yt(e, ...n) {
	if (e) return Ha(e, "setup")(...n);
}
function kg(e, ...n) {
	if (e) return Ha(e, "init")(...n);
}
function fi(e, ...n) {
	if (e) return Ha(e, "subscribe")(...n);
}
function nt(e, ...n) {
	if (e) return Ha(e, "sync")(...n);
}
function pu(e, ...n) {
	if (e) return Ha(e, "batch")(...n);
}
function jg(e, ...n) {
	if (e) return Ha(e, "omit")(...n);
}
function P_(e, ...n) {
	if (e) return Ha(e, "pick")(...n);
}
function vf(...e) {
	const n = {};
	for (const o of e) {
		const u = o?.getState?.();
		u && Object.assign(n, u);
	}
	const i = or(n, ...e);
	return Object.assign({}, ...e, i);
}
var ik = sr((e) => {
		var n = nf();
		function i(y, w) {
			return (y === w && (y !== 0 || 1 / y === 1 / w)) || (y !== y && w !== w);
		}
		var o = typeof Object.is == "function" ? Object.is : i,
			u = n.useState,
			l = n.useEffect,
			f = n.useLayoutEffect,
			h = n.useDebugValue;
		function m(y, w) {
			var E = w(),
				T = u({ inst: { value: E, getSnapshot: w } }),
				x = T[0].inst,
				z = T[1];
			return (
				f(
					function () {
						((x.value = E), (x.getSnapshot = w), g(x) && z({ inst: x }));
					},
					[y, E, w],
				),
				l(
					function () {
						return (
							g(x) && z({ inst: x }),
							y(function () {
								g(x) && z({ inst: x });
							})
						);
					},
					[y],
				),
				h(E),
				E
			);
		}
		function g(y) {
			var w = y.getSnapshot;
			y = y.value;
			try {
				var E = w();
				return !o(y, E);
			} catch {
				return !0;
			}
		}
		function p(y, w) {
			return w();
		}
		var b = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? p : m;
		e.useSyncExternalStore = n.useSyncExternalStore !== void 0 ? n.useSyncExternalStore : b;
	}),
	ak = sr((e, n) => {
		n.exports = ik();
	}),
	$_ = ak(),
	Qc = () => () => {};
function Yc(e) {
	return Array.isArray(e);
}
function Ym(e, n) {
	return e === n || (e !== e && n !== n);
}
function ok(e, n) {
	if (e?.length !== n.length) return !1;
	for (let i = 0; i < e.length; i += 1) {
		const o = e[i];
		if (!Ym(o, n[i])) return !1;
	}
	return !0;
}
function H_(e) {
	const [n, i] = _.useState(() => (e === null ? null : [...e]));
	if (e === null) return (n !== null && i(null), null);
	if (ok(n, e)) return n;
	const o = [...e];
	return (i(o), o);
}
function pe(e, n = o_, i) {
	const o = H_(Yc(n) ? n : typeof n == "function" ? null : [n]),
		u = _.useCallback((f) => (!e || o?.length === 0 ? Qc() : fi(e, o, f)), [e, o]),
		l = () => {
			const f = e?.getState();
			if (Yc(n)) return i?.(f);
			if (typeof n == "function") return n(f);
			if (f && zn(f, n)) return f[n];
		};
	return (0, $_.useSyncExternalStore)(u, l, l);
}
function sk(e, n) {
	const i = [];
	let o = !1;
	for (const u in e) {
		const l = e[u];
		if (l !== void 0) {
			if (typeof l == "function") {
				o = !0;
				continue;
			}
			i.includes(l) || i.push(l);
		}
	}
	if (!o) return i;
	if (!n) return null;
	for (const u of n) i.includes(u) || i.push(u);
	return i;
}
function Kc(e, n, i) {
	const o = Yc(n) ? (i ?? {}) : n,
		u = Yc(n) ? n : void 0,
		l = _.useRef({}),
		f = H_(sk(o, u)),
		h = _.useCallback((g) => (!e || f?.length === 0 ? Qc() : fi(e, f, g)), [e, f]),
		m = () => {
			const g = e?.getState();
			let p = !1;
			const b = l.current;
			for (const y in o) {
				const w = o[y];
				if (w === void 0) continue;
				if (typeof w == "function") {
					const T = w(g);
					Object.is(T, b[y]) || ((b[y] = T), (p = !0));
				}
				if (typeof w == "function") continue;
				const E = g && zn(g, w) ? g[w] : void 0;
				Object.is(E, b[y]) || ((b[y] = E), (p = !0));
			}
			return (p && (l.current = { ...b }), l.current);
		};
	return (0, $_.useSyncExternalStore)(h, m, m);
}
function Dt(e, n, i, o) {
	const u = zn(n, i) ? n[i] : void 0,
		l = o ? n[o] : void 0,
		f = !!l,
		h = yu({ value: u, setValue: l });
	(Ne(() => {
		if (f)
			return fi(e, [i], (m, g) => {
				const { value: p, setValue: b } = h.current;
				b && (Ym(m[i], g[i]) || Ym(m[i], p) || b(m[i]));
			});
	}, [e, i, f, h]),
		Ne(() => {
			if (u !== void 0)
				return (
					e.setState(i, u),
					pu(e, [i], () => {
						u !== void 0 && e.setState(i, u);
					})
				);
		}));
}
function yf(e, n) {
	const [i, o] = _.useState(() => e(n));
	Ne(() => kg(i), [i]);
	const u = _.useCallback((l) => pe(i, l), [i]);
	return [
		_.useMemo(() => ({ ...i, useState: u }), [i, u]),
		Ae(() => {
			o((l) => e({ ...n, ...l.getState() }));
		}),
	];
}
var uk = "div";
function LS(e, n) {
	const i = setTimeout(n, e);
	return () => clearTimeout(i);
}
function US(e) {
	const n = e?.trim() || "0s",
		i = n.endsWith("ms") ? 1 : 1e3,
		o = Number.parseFloat(n) * i;
	return Number.isNaN(o) ? 0 : o;
}
function VS(e, n, i) {
	const o = e.split(","),
		u = n.split(","),
		l = i.split(",");
	let f = 0;
	for (const [h, m] of o.entries()) {
		if (m.trim() === "none") continue;
		const g = US(u[h % u.length]),
			p = US(l[h % l.length]);
		f = Math.max(f, g + p);
	}
	return f;
}
function lk(e) {
	const {
		transitionProperty: n,
		transitionDuration: i,
		transitionDelay: o,
		animationName: u,
		animationDuration: l,
		animationDelay: f,
	} = getComputedStyle(e);
	return Math.max(VS(n, o, i), VS(u, f, l));
}
function Nu(e, n, i) {
	return !i && n !== !1 && (!e || !!n);
}
var qg = We(function ({ store: n, alwaysVisible: i, unstable_otherElementRef: o, ...u }) {
		const l = Dg();
		((n = n || l), Zt(n, !1));
		const f = (0, _.useRef)(null),
			h = Lr(u.id),
			[m, g] = (0, _.useState)(null),
			{
				open: p,
				mounted: b,
				animated: y,
				contentElement: w,
			} = Kc(n, { open: "open", mounted: "mounted", animated: "animated", contentElement: "contentElement" }),
			E = pe(n.disclosure, "contentElement"),
			T = (0, _.useRef)(!1);
		(Ne(() => {
			f.current && n?.setContentElement(f.current);
		}, [n]),
			Ne(() => {
				let A;
				return (
					n?.setState("animated", (q) => ((A = q), !0)),
					() => {
						A !== void 0 && n?.setState("animated", A);
					}
				);
			}, [n]),
			Ne(() => {
				if (!y) {
					p ? T.current && ((T.current = !1), g("enter")) : ((T.current = !0), g(null));
					return;
				}
				if (!w?.isConnected) {
					g(null);
					return;
				}
				return Y2(() => {
					g(p ? "enter" : b ? "leave" : null);
				});
			}, [y, w, p, b]),
			Ne(() => {
				if (!n || !y || !m || !w) return;
				const A = () => n?.setState("animating", !1),
					q = () => (0, hu.flushSync)(A);
				if ((m === "leave" && p) || (m === "enter" && !p)) return;
				if (typeof y == "number") return LS(y, q);
				const N = [w];
				E && N.push(E);
				const I = o?.current;
				I && N.push(I);
				const O = Math.max(...N.map(lk));
				if (!O) {
					(m === "enter" && n.setState("animated", !1), A());
					return;
				}
				return LS(Math.max(O - 1e3 / 60, 0), q);
			}, [n, y, w, E, o, p, m]),
			(u = Ht(u, (A) => (0, S.jsx)(zg, { value: n, children: A }), [n])));
		const x = Nu(b, u.hidden, i),
			z = u.style,
			j = (0, _.useMemo)(() => (x ? { ...z, display: "none" } : z), [x, z]);
		return (
			(u = {
				"data-open": p || void 0,
				"data-enter": m === "enter" || void 0,
				"data-leave": m === "leave" || void 0,
				hidden: x,
				...u,
				id: h,
				ref: jt(h ? n.setContentElement : null, f, u.ref),
				style: j,
			}),
			cf(u)
		);
	}),
	ck = Fe(function (n) {
		const i = qg(n);
		return Je(uk, i);
	}),
	pL = Fe(function ({ unmountOnHide: n, ...i }) {
		const o = Dg(),
			u = i.store || o;
		return pe(u, ["mounted"], (l) => !n || l?.mounted) === !1 ? null : (0, S.jsx)(ck, { ...i });
	}),
	fk = "div",
	Z_ = We(function ({ autoFocusOnShow: n = !0, ...i }) {
		return ((i = Ht(i, (o) => (0, S.jsx)(A_.Provider, { value: n, children: o }), [n])), i);
	}),
	bL = Fe(function (n) {
		const i = Z_(n);
		return Je(fk, i);
	}),
	BS = (0, _.createContext)(0);
function dk({ level: e, children: n }) {
	const i = (0, _.useContext)(BS),
		o = Math.max(Math.min(e || i + 1, 6), 1);
	return (0, S.jsx)(BS.Provider, { value: o, children: n });
}
var hk = "span";
function F_(e) {
	return {
		borderWidth: 0,
		clipPath: "inset(50%)",
		height: "1px",
		margin: "-1px",
		overflow: "hidden",
		padding: 0,
		position: "absolute",
		whiteSpace: "nowrap",
		width: "1px",
		...e,
	};
}
var Q_ = We(function (n) {
		return ((n = { ...n, style: F_(n.style) }), n);
	}),
	SL = Fe(function (n) {
		const i = Q_(n);
		return Je(hk, i);
	}),
	mk = "span",
	gk = We(function (n) {
		return (
			(n = {
				"data-focus-trap": "",
				tabIndex: 0,
				"aria-hidden": !0,
				...n,
				style: { position: "fixed", top: 0, left: 0, ...n.style },
			}),
			(n = Q_(n)),
			n
		);
	}),
	Ec = Fe(function (n) {
		const i = gk(n);
		return Je(mk, i);
	}),
	PS = (0, _.createContext)(null),
	vk = "div";
function Y_(e, n) {
	const i = Ke(e),
		o = n || i.body,
		{ fullscreenElement: u } = i,
		l = ar(e).HTMLElement;
	return !l || !(u instanceof l) || ht(u, o) ? o : n && !ht(n, u) ? n : u;
}
function yk(e, n) {
	return n ? (typeof n == "function" ? n(e) : n) : Ke(e).createElement("div");
}
function pk(e, n) {
	const i = Ke(e),
		o = () => {
			const u = Y_(e, n);
			e.parentElement !== u && (ht(e, u) || u.appendChild(e));
		};
	return (
		i.addEventListener("fullscreenchange", o),
		() => {
			i.removeEventListener("fullscreenchange", o);
		}
	);
}
function bk(e = "id") {
	return `${e ? `${e}-` : ""}${Math.random().toString(36).slice(2, 8)}`;
}
function Vi(e) {
	queueMicrotask(() => {
		e?.focus();
	});
}
function $S(e, n) {
	return { ref: e, node: n, cleanup: Hc(e, n) };
}
function HS(e) {
	typeof e.cleanup == "function" ? e.cleanup() : Hc(e.ref, null);
}
var K_ = We(function ({
		preserveTabOrder: n,
		preserveTabOrderAnchor: i,
		portalElement: o,
		portalRef: u,
		portal: l = !0,
		...f
	}) {
		const h = (0, _.useRef)(null),
			m = jt(h, f.ref),
			g = (0, _.useContext)(PS),
			[p, b] = (0, _.useState)(null),
			[y, w] = (0, _.useState)(null),
			E = (0, _.useRef)(null),
			T = (0, _.useRef)(null),
			x = (0, _.useRef)(null),
			z = (0, _.useRef)(null),
			j = yu(u),
			A = (0, _.useRef)(null);
		return (
			Ne(() => {
				const q = h.current;
				if (!q || !l) {
					b(null);
					return;
				}
				const N = yk(q, o);
				if (!N) {
					b(null);
					return;
				}
				const I = N.isConnected;
				(I || Y_(q, g).appendChild(N),
					N.id || (N.id = q.id ? `portal/${q.id}` : bk()),
					b(N),
					(A.current = $S(j.current, N)));
				const O = o ? void 0 : pk(N, g);
				return () => {
					O?.();
					const L = A.current;
					(L && ((A.current = null), HS(L)), I || N.remove());
				};
			}, [l, o, g, j]),
			Ne(() => {
				const q = A.current;
				q && q.ref !== u && (HS(q), (A.current = $S(u, q.node)));
			}, [u]),
			Ne(() => {
				if (!l || !n || !i) return;
				const q = Ke(i).createElement("span");
				return (
					(q.style.position = "fixed"),
					i.insertAdjacentElement("afterend", q),
					w(q),
					() => {
						(q.remove(), w(null));
					}
				);
			}, [l, n, i]),
			(0, _.useEffect)(() => {
				if (!p || !n) return;
				let q = 0;
				const N = (I) => {
					if (!Aa(I)) return;
					const O = I.type === "focusin";
					if ((cancelAnimationFrame(q), O)) return mI(p);
					q = requestAnimationFrame(() => {
						hI(p, !0);
					});
				};
				return (
					p.addEventListener("focusin", N, !0),
					p.addEventListener("focusout", N, !0),
					() => {
						(cancelAnimationFrame(q),
							p.removeEventListener("focusin", N, !0),
							p.removeEventListener("focusout", N, !0));
					}
				);
			}, [p, n]),
			(f = Ht(
				f,
				(q) => {
					if (((q = (0, S.jsx)(PS.Provider, { value: p || g, children: q })), !l)) return q;
					if (!p) return (0, S.jsx)("span", { ref: m, id: f.id, style: { position: "fixed" }, hidden: !0 });
					((q = (0, S.jsxs)(S.Fragment, {
						children: [
							n &&
								(0, S.jsx)(Ec, {
									ref: T,
									"data-focus-trap": f.id,
									className: "__focus-trap-inner-before",
									onFocus: (I) => {
										Aa(I, p) ? Vi(pm()) : Vi(E.current);
									},
								}),
							q,
							n &&
								(0, S.jsx)(Ec, {
									ref: x,
									"data-focus-trap": f.id,
									className: "__focus-trap-inner-after",
									onFocus: (I) => {
										Aa(I, p) ? Vi(AS()) : Vi(z.current);
									},
								}),
						],
					})),
						(q = (0, hu.createPortal)(q, p)));
					let N = (0, S.jsxs)(S.Fragment, {
						children: [
							n &&
								(0, S.jsx)(Ec, {
									ref: E,
									"data-focus-trap": f.id,
									className: "__focus-trap-outer-before",
									onFocus: (I) => {
										I.relatedTarget !== z.current && Aa(I, p) ? Vi(T.current) : Vi(AS());
									},
								}),
							n && (0, S.jsx)("span", { "aria-owns": p.id, style: { position: "fixed" } }),
							n &&
								(0, S.jsx)(Ec, {
									ref: z,
									"data-focus-trap": f.id,
									className: "__focus-trap-outer-after",
									onFocus: (I) => {
										if (Aa(I, p)) Vi(x.current);
										else {
											const O = pm();
											if (O === T.current) {
												requestAnimationFrame(() => pm()?.focus());
												return;
											}
											Vi(O);
										}
									},
								}),
						],
					});
					return (y && n && (N = (0, hu.createPortal)(N, y)), (0, S.jsxs)(S.Fragment, { children: [N, q] }));
				},
				[p, g, l, f.id, n, y],
			)),
			(f = { ...f, ref: m }),
			f
		);
	}),
	wL = Fe(function (n) {
		const i = K_(n);
		return Je(vk, i);
	});
function Lg(e) {
	return `__ariakit-dialog-snapshot-${e}`;
}
function G_(e) {
	return `__ariakit-dialog-snapshotAncestor-${e}`;
}
function X_(e, n) {
	return J_(Lg(e), n);
}
function Sk(e, n) {
	return J_(G_(e), n);
}
function J_(e, n) {
	const i = [];
	for (const o of n) i.push(La(o, e, !0));
	return () => {
		for (const o of i) o();
	};
}
var wk = ["SCRIPT", "STYLE"];
function Ek(e, n) {
	const i = Ke(n),
		o = Lg(e);
	if (!i.body[o]) return !0;
	do {
		if (n === i.body) return !1;
		if (n[o]) return !0;
		if (!n.parentElement) return !1;
		n = n.parentElement;
	} while (!0);
}
function W_(e, n) {
	return n.some((i) => i && ht(e, i));
}
function _k(e, n, i) {
	return wk.includes(n.tagName) || !Ek(e, n) ? !1 : !W_(n, i);
}
function Ck(e, n, i) {
	return n[G_(e)] ? !W_(n, i) : !1;
}
function Ug(e, n, i, o) {
	for (let u of n) {
		if (!u?.isConnected) continue;
		const l = n.some((g) => (!g || g === u ? !1 : g.contains(u))),
			f = Ke(u),
			h = u,
			m = (g) => {
				for (const p of g.children) {
					if (_k(e, p, n)) {
						i(p, h);
						continue;
					}
					Ck(e, p, n) && (o?.(p, h), m(p));
				}
			};
		for (; u.parentElement && u !== f.body;) (o?.(u.parentElement, h), l || m(u.parentElement), (u = u.parentElement));
	}
}
function Tk(e, n) {
	const { body: i } = Ke(n[0]),
		o = [],
		u = [];
	return (
		Ug(
			e,
			n,
			(l) => {
				o.push(l);
			},
			(l) => {
				u.push(l);
			},
		),
		en(La(i, Lg(e), !0), X_(e, o), Sk(e, u))
	);
}
function xk(e, n, i) {
	const o = C_(i),
		u = n.map((l) => l?.id);
	return (
		Ug(
			e,
			n,
			(l) => {
				x_({ walk: o, element: l, id: e, ids: u });
			},
			(l, f) => {
				O_({ walk: o, ancestor: l, element: f, id: e });
			},
		),
		T_(o)
	);
}
function Ok(e) {
	const n = e?.unstable_onHideRequest,
		i = e?.unstable_requestHide;
	if (n && i) return { onHideRequest: n, requestHide: i };
}
function e1(e = {}) {
	const n = e.store || e.disclosure ? vf(e.store, jg(e.disclosure, ["contentElement", "disclosureElement"])) : void 0;
	const i = n?.getState(),
		o = ke(e.open, i?.open, e.defaultOpen, !1),
		u = ke(e.animated, i?.animated, !1),
		l = {
			open: o,
			animated: u,
			animating: !!u && o,
			mounted: o,
			contentElement: ke(i?.contentElement, null),
			disclosureElement: ke(i?.disclosureElement, null),
		},
		f = n ? or(l, n) : or(l);
	(yt(f, () =>
		nt(f, ["animated", "animating"], (y) => {
			y.animated || f.setState("animating", !1);
		}),
	),
		yt(f, () =>
			fi(f, ["open"], () => {
				f.getState().animated && f.setState("animating", !0);
			}),
		),
		yt(f, () =>
			nt(f, ["open", "animating"], (y) => {
				f.setState("mounted", y.open || y.animating);
			}),
		));
	const h = Ok(e.store),
		m = new Map(),
		g =
			h?.onHideRequest ??
			((y) =>
				y === p
					? () => {}
					: (m.set(y, (m.get(y) ?? 0) + 1),
						() => {
							const w = m.get(y);
							if (w != null) {
								if (w > 1) {
									m.set(y, w - 1);
									return;
								}
								m.delete(y);
							}
						})),
		p =
			h?.requestHide ??
			((y) => {
				const w = [...m.keys()],
					E = (T) => {
						const x = w[T];
						if (!x) {
							y();
							return;
						}
						x(() => E(T + 1));
					};
				E(0);
			});
	yt(f, () => {
		if (e.disclosure) return g(e.disclosure.unstable_requestHide);
	});
	const b = (y) => {
		const { open: w } = f.getState(),
			E = lf(y, w);
		if (!w || E) {
			f.setState("open", E);
			return;
		}
		p(() => f.setState("open", !1));
	};
	return {
		...f,
		disclosure: e.disclosure,
		setOpen: b,
		show: () => f.setState("open", !0),
		hide: () => b(!1),
		toggle: () => b((y) => !y),
		unstable_onHideRequest: g,
		unstable_requestHide: p,
		stopAnimation: () => f.setState("animating", !1),
		setContentElement: (y) => f.setState("contentElement", y),
		setDisclosureElement: (y) => f.setState("disclosureElement", y),
	};
}
function t1(e, n, i) {
	return (
		rs(n, [i.store, i.disclosure, n]),
		Dt(e, i, "open", "setOpen"),
		Dt(e, i, "mounted", "setMounted"),
		Dt(e, i, "animated"),
		Object.assign(e, { disclosure: i.disclosure })
	);
}
function Ak(e = {}) {
	const [n, i] = yf(e1, e);
	return t1(n, i, e);
}
var Rk = [
		"a",
		"abbr",
		"address",
		"area",
		"article",
		"aside",
		"audio",
		"b",
		"base",
		"bdi",
		"bdo",
		"blockquote",
		"body",
		"br",
		"button",
		"canvas",
		"caption",
		"cite",
		"code",
		"col",
		"colgroup",
		"data",
		"datalist",
		"dd",
		"del",
		"details",
		"dfn",
		"dialog",
		"div",
		"dl",
		"dt",
		"em",
		"embed",
		"fieldset",
		"figcaption",
		"figure",
		"footer",
		"form",
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6",
		"head",
		"header",
		"hgroup",
		"hr",
		"html",
		"i",
		"iframe",
		"img",
		"input",
		"ins",
		"kbd",
		"label",
		"legend",
		"li",
		"link",
		"main",
		"map",
		"mark",
		"menu",
		"meta",
		"meter",
		"nav",
		"noscript",
		"object",
		"ol",
		"optgroup",
		"option",
		"output",
		"p",
		"picture",
		"pre",
		"progress",
		"q",
		"rp",
		"rt",
		"ruby",
		"s",
		"samp",
		"script",
		"section",
		"select",
		"slot",
		"small",
		"source",
		"span",
		"strong",
		"style",
		"sub",
		"summary",
		"sup",
		"table",
		"tbody",
		"td",
		"template",
		"textarea",
		"tfoot",
		"th",
		"thead",
		"time",
		"title",
		"tr",
		"track",
		"u",
		"ul",
		"var",
		"video",
		"wbr",
		"svg",
	],
	Nk = "div",
	EL = We(function (n) {
		return n;
	}),
	Gc = Fe(function (n) {
		return Je(Nk, n);
	});
Object.assign(
	Gc,
	Rk.reduce(
		(e, n) => (
			(e[n] = Fe(function (o) {
				return Je(n, o);
			})),
			e
		),
		{},
	),
);
function Mk({ store: e, backdrop: n, backdropRef: i, onElementChange: o, alwaysVisible: u, hidden: l }) {
	const [f, h] = (0, _.useState)(null),
		m = Ak({ disclosure: e }),
		g = pe(e, "contentElement");
	(Ne(() => {
		const y = g;
		if (!f || !y) return;
		const { zIndex: w } = getComputedStyle(y);
		f.style.setProperty("z-index", w);
	}, [g, f]),
		Ne(() => {
			const y = g?.id;
			if (y && f) return __(f, y);
		}, [g, f]),
		Ne(() => {
			f && o?.();
		}, [f, o]));
	const p = qg({
		ref: jt(h, i),
		store: m,
		role: "presentation",
		"data-backdrop": g?.id || "",
		alwaysVisible: u,
		...(l != null && { hidden: l }),
		style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0 },
	});
	if (!n) return null;
	if ((0, _.isValidElement)(n)) return (0, S.jsx)(Gc, { ...p, render: n });
	const b = typeof n != "boolean" ? n : "div";
	return (0, S.jsx)(Gc, { ...p, render: (0, S.jsx)(b, {}) });
}
function n1(e = {}) {
	return e1(e);
}
function r1(e, n, i) {
	return t1(e, n, i);
}
function i1(e = {}) {
	const [n, i] = yf(n1, e);
	return r1(n, i, e);
}
function pf(e, ...n) {
	if (!e) return !1;
	const i = e.getAttribute("data-dialog-hidden-dismiss");
	return i == null ? !1 : i === "" || !n.length ? !0 : n.some((o) => i === o);
}
function Vg() {
	return "inert" in HTMLElement.prototype;
}
function Dk(e) {
	return Cg(e, "aria-hidden", "true");
}
function zk(e, ...n) {
	if (!e) return !1;
	const i = e.getAttribute("data-focus-trap");
	return i == null ? !1 : n.length ? (i === "" ? !1 : n.some((o) => i === o)) : !0;
}
function a1(e, n) {
	if (!("style" in e)) return za;
	if (Vg()) return La(e, "inert", !0);
	const i = Eg(e, !0).map((o) => {
		if (n?.some((l) => l && ht(l, o))) return za;
		const u = Cu(
			o,
			"focus",
			() => (
				(o.focus = za),
				() => {
					delete o.focus;
				}
			),
		);
		return en(Cg(o, "tabindex", "-1"), u);
	});
	return en(...i, Dk(e), Ac(e, { pointerEvents: "none", userSelect: "none", cursor: "default" }));
}
function Ik({ walk: e, element: n, elements: i, ids: o }) {
	E_(n, ...o) || zk(n, ...o) || pf(n, ...o) || gf({ walk: e, element: n, kind: "disable", setup: () => a1(n, i) });
}
function kk(e, n, i) {
	n.hasAttribute("role") &&
		(i.some((o) => o && ht(o, n)) || gf({ walk: e, element: n, kind: "role", setup: () => Cg(n, "role", "none") }));
}
function jk(e, n, i) {
	i && !Vg() && xg(i);
	const o = C_(i),
		u = n.map((l) => l?.id);
	return (
		Ug(
			e,
			n,
			(l) => {
				(x_({ walk: o, element: l, id: e, ids: u }), Ik({ walk: o, element: l, elements: n, ids: u }));
			},
			(l, f) => {
				(O_({ walk: o, ancestor: l, element: f, id: e }), kk(o, l, n));
			},
		),
		T_(o)
	);
}
function o1(e) {
	const n = [e];
	for (;;) {
		let i;
		try {
			i = ar(e).frameElement;
		} catch {
			return n;
		}
		if (!Mn(i)) return n;
		(n.push(i), (e = i));
	}
}
function s1(e, n) {
	const i = e.composedPath().filter(Mn);
	!i.length && Mn(e.target) && i.push(e.target);
	const o = i[0];
	if (o) for (const l of o1(o).slice(1)) i.includes(l) || i.push(l);
	const u = n?.getRootNode();
	return { elements: i, rootTarget: u ? i.find((l) => l.getRootNode() === u) || e.target : i[0] || e.target };
}
function qk(e, n, i) {
	const o = (0, _.useRef)(null);
	return (
		(0, _.useEffect)(() => {
			if (!e) {
				o.current = null;
				return;
			}
			return Wt(
				"mousedown",
				(l) => {
					o.current = s1(l, i);
				},
				!0,
				n,
			);
		}, [e, n, i]),
		o
	);
}
function u1(e) {
	const n = o1(e).at(-1);
	return ar(n ?? e);
}
function ZS(e) {
	return e.isConnected;
}
function Lk(e, n) {
	if (!e) return !1;
	if (ht(e, n)) return !0;
	const i = n.getAttribute("aria-activedescendant");
	if (i) {
		const o = Ke(n).getElementById(i);
		if (o) return ht(e, o);
	}
	return !1;
}
function Uk(e, n) {
	if (!("clientY" in e)) return !1;
	const i = n.getBoundingClientRect();
	return i.width === 0 || i.height === 0
		? !1
		: i.top <= e.clientY && e.clientY <= i.top + i.height && i.left <= e.clientX && e.clientX <= i.left + i.width;
}
function Vk(e, n, i) {
	return ht(n, e) || Lk(i, e) || e.hasAttribute("data-focus-trap") || pf(e, n.id) ? !0 : Tg(e, n);
}
function l1(e, n, i) {
	return e.elements.some((o) => Vk(o, n, i));
}
function Sm({ store: e, type: n, listener: i, capture: o, open: u, contentElement: l, focusedRef: f }) {
	const h = Ae(i);
	(0, _.useEffect)(() => {
		if (!u) return;
		const m = (p) => {
				const { contentElement: b, disclosureElement: y } = e.getState();
				if (!b) return;
				const w = s1(p, b),
					E = w.elements[0],
					T = w.rootTarget;
				if (!Mn(T) || (E && !ZS(E)) || !ZS(T) || l1(w, b, y)) return;
				const x = Ke(b);
				if (Ke(T) !== x) {
					h(p);
					return;
				}
				(Ke(E ?? T) === x && Uk(p, b)) || (f.current && !mf(T, b.id)) || h(p);
			},
			g = l ? u1(l) : void 0;
		return Wt(n, m, o, g);
	}, [u, o, e, n, h, l, f]);
}
function wm(e, n) {
	return typeof e == "function" ? e(n) : !!e;
}
function Bk({ store: e, hideOnInteractOutside: n, domReady: i, interactedOutsideRef: o, focusedStoreRef: u }) {
	const l = pe(e, "open"),
		f = pe(e, "contentElement"),
		h = f ? u1(f) : void 0,
		m = qk(l, h, f),
		g = (0, _.useRef)(!1);
	(Ne(() => {
		l && (g.current = !1);
	}, [l, e]),
		Ne(() => {
			if (!l || !i || !f) return;
			const y = () => {
				((g.current = !0), (u.current = e));
			};
			return (f.addEventListener("focusin", y, !0), () => f.removeEventListener("focusin", y, !0));
		}, [l, i, f, e, u]));
	const p = { store: e, capture: !0, open: l, contentElement: f, focusedRef: g },
		b = () => {
			(e.hide(), e.getState().open && (o.current = !1));
		};
	(Sm({
		...p,
		type: "click",
		listener: (y) => {
			const { contentElement: w, disclosureElement: E } = e.getState(),
				T = m.current;
			if (!T || !w || l1(T, w, E)) return;
			const x = T.rootTarget;
			Mn(x) && ((Ke(x) === Ke(w) && !mf(x, w.id)) || (wm(n, y) && ((o.current = !0), b())));
		},
	}),
		Sm({
			...p,
			type: "focusin",
			listener: (y) => {
				const { contentElement: w } = e.getState();
				if (!w || y.target === Ke(w) || !wm(n, y)) return;
				const E = y.target;
				(Mn(E) && Ke(E) !== Ke(w) && (o.current = !0), b());
			},
		}),
		Sm({
			...p,
			type: "contextmenu",
			listener: (y) => {
				wm(n, y) && ((o.current = !0), b());
			},
		}));
}
var FS = (0, _.createContext)({});
function Pk(e) {
	const n = (0, _.useContext)(FS),
		[i, o] = (0, _.useState)([]),
		u = (0, _.useCallback)(
			(f) => (
				o((h) => [...h, f]),
				en(n.add?.(f), () => {
					o((h) => h.filter((m) => m !== f));
				})
			),
			[n],
		);
	Ne(
		() =>
			nt(e, ["open", "contentElement"], (f) => {
				if (f.open && f.contentElement) return n.add?.(e);
			}),
		[e, n],
	);
	const l = (0, _.useMemo)(() => ({ store: e, add: u }), [e, u]);
	return {
		wrapElement: (0, _.useCallback)((f) => (0, S.jsx)(FS.Provider, { value: l, children: f }), [l]),
		nestedDialogs: i,
	};
}
function $k({ attribute: e, contentId: n, contentElement: i, enabled: o }) {
	const [u, l] = M_(),
		f = (0, _.useCallback)(() => {
			if (!o || !i) return !1;
			const { body: h } = Ke(i),
				m = h.getAttribute(e);
			return !m || m === n;
		}, [u, o, i, e, n]);
	return (
		Ne(() => {
			if (!o || !n || !i) return;
			const { body: h } = Ke(i);
			if (f()) return (h.setAttribute(e, n), () => h.removeAttribute(e));
			const m = new MutationObserver(() => (0, hu.flushSync)(l));
			return (m.observe(h, { attributeFilter: [e] }), () => m.disconnect());
		}, [u, o, n, i, f, e, l]),
		f
	);
}
var c1 = ff() && !nI(),
	Hk = c1 ? _.useEffect : Ne;
function Zk(e) {
	const { CSS: n } = e;
	return !!n?.supports("scrollbar-gutter", "stable");
}
function QS(e) {
	const n = e.getBoundingClientRect().left;
	return Math.round(n) + e.scrollLeft ? "paddingLeft" : "paddingRight";
}
function Fk(e, n, i) {
	const o = $k({ attribute: "data-dialog-prevent-body-scroll", contentElement: e, contentId: n, enabled: i });
	Hk(() => {
		if (!o() || !e) return;
		const u = Ke(e),
			l = ar(e),
			{ documentElement: f, body: h } = u,
			m = f.style.getPropertyValue("--scrollbar-width"),
			g = m ? Number.parseInt(m, 10) : l.innerWidth - f.clientWidth,
			p = () => {
				const w = l.getComputedStyle(f),
					E = w.getPropertyValue("scrollbar-gutter"),
					T = E.includes("stable"),
					x = (q) => !q || q === "visible",
					z = !x(w.getPropertyValue("overflow-x")) || !x(w.getPropertyValue("overflow-y")),
					j = () => en(bc(f, "overflow-x", "hidden"), bc(f, "overflow-y", "hidden")),
					A = (q) => (z ? en(q, j()) : q);
				return !T && !g
					? A(Ac(h, { overflow: "hidden" }))
					: T || Zk(l)
						? en(bc(f, "scrollbar-gutter", T ? E : "stable"), j())
						: A(en(bc(f, "--scrollbar-width", `${g}px`), Ac(h, { overflow: "hidden", [QS(f)]: `${g}px` })));
			},
			b = () => {
				const { scrollX: w, scrollY: E, visualViewport: T } = l,
					x = T?.offsetLeft ?? 0,
					z = T?.offsetTop ?? 0,
					j = Ac(h, {
						position: "fixed",
						overflow: "hidden",
						top: `${-(E - Math.floor(z))}px`,
						left: `${-(w - Math.floor(x))}px`,
						right: "0",
						[QS(f)]: `${g}px`,
					});
				return () => {
					(j(), l.scrollTo({ left: w, top: E, behavior: "instant" }));
				};
			};
		if (c1) return b();
		const y = p();
		return () => {
			queueMicrotask(y);
		};
	}, [o, e]);
}
var f1 = new WeakSet();
function Qk(e) {
	f1.add(e);
}
function d1(e) {
	return f1.has(e);
}
var Xo = new Map();
function Yk(e, n = {}) {
	Xo.set(e, n);
}
function Kk(e) {
	Xo.delete(e);
}
function Gk(e) {
	const n = [],
		i = e.current;
	for (const [o, u] of Xo) {
		if (o === e) break;
		const l = [
			u.getPortalNode?.(),
			u.getWrapperElement?.(),
			u.getBackdropElement?.(),
			u.getHiddenDismissElement?.(),
			o.current,
		];
		for (const f of l) f?.isConnected && ((i && ht(f, i)) || n.push(f));
	}
	return n;
}
function Em(e) {
	let n = !1;
	for (const [i, o] of Xo) {
		if (i === e) {
			n = !0;
			continue;
		}
		n && o.onEarlierDialogElementChange?.();
	}
}
function Xk(e) {
	const n = e.current;
	if (!n || !mf(n)) return !1;
	const i = Xo.get(e)?.getOutsideCleanups?.();
	let o = !1,
		u = !1;
	for (const [l, f] of Xo) {
		if (l === e) {
			o = !0;
			continue;
		}
		const h = l.current;
		if (h && NS(n, f.getOutsideCleanups?.())) {
			if (o || !NS(h, i)) return !0;
			u = !0;
		}
	}
	return !(o && u);
}
var Jk = "div",
	Wk = wg(),
	Km = new WeakSet(),
	YS = new WeakSet();
function ej(e) {
	const n = Zn(e);
	return !n || (e && ht(e, n)) || pf(n, e?.id) ? !1 : !!ln(n);
}
function tj(e) {
	let n = e;
	for (; n.shadowRoot;) {
		const i = n.shadowRoot.activeElement;
		if (!Mn(i)) break;
		n = i;
	}
	return n;
}
function KS(e, n, i) {
	return ht(n, e) || (i && ht(i, e)) ? !0 : Tg(e, n);
}
function nj(e) {
	const n = e.querySelectorAll("[data-dialog-dismiss]");
	for (const i of n) if (i.closest("[data-dialog]") === e) return !0;
	return !1;
}
function GS(e, n = !1) {
	if (!e) return null;
	const i = "current" in e ? e.current : e;
	return i ? (n ? (ln(i) ? i : null) : i) : null;
}
function rj(e) {
	if (!e.isConnected) return [];
	const n = e.getRootNode(),
		i = n.querySelectorAll("[data-dialog][data-dialog-portal][data-open]"),
		o = [];
	let u = !1;
	for (const l of i) {
		if (l === e) {
			u = !0;
			continue;
		}
		if (!u) continue;
		const f = l.getAttribute("data-dialog-portal");
		if (!f) continue;
		const h = n.getElementById(f);
		!h || !ht(h, l) || Km.has(h) || o.push(h);
	}
	return o;
}
var h1 = We(function ({
	store: n,
	open: i,
	onClose: o,
	focusable: u = !0,
	modal: l = !0,
	portal: f = l,
	backdrop: h = l,
	hideOnEscape: m = !0,
	hideOnInteractOutside: g = !0,
	getPersistentElements: p,
	preventBodyScroll: b = l,
	autoFocusOnShow: y = !0,
	autoFocusOnHide: w = !0,
	initialFocus: E,
	finalFocus: T,
	unmountOnHide: x,
	unstable_treeSnapshotKey: z,
	unstable_wrapperElement: j,
	...A
}) {
	const q = Ru(),
		N = (0, _.useRef)(null),
		I = (0, _.useRef)(null),
		O = (0, _.useRef)(null),
		L = l && f && !A.portalElement,
		$ = (0, _.useRef)(!1),
		ne = Ae(() => {
			const le = N.current;
			if (!le) return !0;
			const Oe = new Event("close", { bubbles: !1, cancelable: !0 });
			return (o && le.addEventListener("close", o, { once: !0 }), le.dispatchEvent(Oe), !Oe.defaultPrevented);
		}),
		M = i1({
			store: n || q,
			open: i,
			setOpen(le) {
				le || $.current || ne() || M.setOpen(!0);
			},
		});
	Ne(
		() =>
			M.unstable_onHideRequest((le) => {
				if (!$.current) {
					$.current = !0;
					try {
						if (!ne()) return;
						le();
					} finally {
						$.current = !1;
					}
				}
			}),
		[M, ne],
	);
	const { portalRef: R, portalNode: P, domReady: Z } = Ag(f, A.portalRef),
		G = yu(P),
		V = yu(j),
		ee = A.preserveTabOrder,
		re = pe(M, ["mounted"], (le) => ee && !l && le.mounted),
		U = Lr(A.id),
		te = pe(M, "open"),
		Y = pe(M, "mounted"),
		ue = pe(M, "contentElement"),
		xe = Nu(Y, A.hidden, A.alwaysVisible);
	Fk(ue, U, b && !xe);
	const me = (0, _.useRef)(!1),
		k = (0, _.useRef)(null);
	(Ne(
		() =>
			nt(M, ["open"], (le) => {
				if (!le.open) {
					k.current = null;
					return;
				}
				((me.current = !1), k.current !== M && (k.current = null));
			}),
		[M],
	),
		Bk({ store: M, hideOnInteractOutside: g, domReady: Z, interactedOutsideRef: me, focusedStoreRef: k }));
	const { wrapElement: ae, nestedDialogs: W } = Pk(M);
	A = Ht(A, ae, [ae]);
	const fe = (0, _.useRef)(null);
	(Wk &&
		(0, _.useEffect)(() => {
			if (!Z) return;
			const le = N.current;
			if (!le) return;
			const Oe = Ke(le),
				ze = (ye) => {
					fe.current = ye.target;
				};
			return (
				Oe.addEventListener("mousedown", ze, !0),
				() => {
					Oe.removeEventListener("mousedown", ze, !0);
				}
			);
		}, [Z]),
		Ne(() => {
			if (!te || k.current === M) return;
			const le = N.current;
			if (
				(() => {
					const { disclosureElement: Me } = M.getState();
					return !(!Me || d1(Me) || !Me.isConnected || (le && ht(le, Me)));
				})()
			)
				return;
			const ze = (Me) => {
					(Qk(Me), M.setDisclosureElement(Me));
				},
				ye = Zn(le, { activeDescendant: !0 });
			if (ye) {
				if (ye.tagName === "BODY") {
					const Me = fe.current;
					if (((fe.current = null), !Me?.isConnected || !ln(Me) || (le && ht(le, Me)))) return;
					ze(Me);
					return;
				}
				(le && ht(le, ye)) || ze(ye);
			}
		}, [M, te]),
		(0, _.useEffect)(() => {
			if (!Y || !Z) return;
			const le = N.current;
			if (!le) return;
			const Oe = ar(le),
				ze = Oe.visualViewport || Oe,
				ye = () => {
					const Me = Oe.visualViewport?.height ?? Oe.innerHeight;
					le.style.setProperty("--dialog-viewport-height", `${Me}px`);
				};
			return (
				ye(),
				ze.addEventListener("resize", ye),
				() => {
					ze.removeEventListener("resize", ye);
				}
			);
		}, [Y, Z]));
	const [Ee, _e] = (0, _.useState)(!1);
	(Ne(() => {
		if (!(l && te && Z) || !ue) {
			_e(!1);
			return;
		}
		const le = () => {
			_e(!nj(ue));
		};
		le();
		const { MutationObserver: Oe } = ar(ue),
			ze = new Oe(le);
		return (ze.observe(ue, { childList: !0, subtree: !0 }), () => ze.disconnect());
	}, [l, te, Z, ue]),
		Ne(() => {
			if (!Vg() || te || !Y || !Z) return;
			const le = N.current;
			if (le) return a1(le);
		}, [te, Y, Z]));
	const Ce = te && Z,
		ce = (0, _.useRef)(null);
	Ne(() => {
		if (!U || !L || !Ce || !P) {
			ce.current = null;
			return;
		}
		const le = N.current;
		if (!le || !ht(P, le)) {
			ce.current = null;
			return;
		}
		return (
			ce.current?.portal !== P && (ce.current = { portal: P, peers: rj(le) }),
			Km.add(P),
			() => {
				Km.delete(P);
			}
		);
	}, [U, Ce, L, P]);
	const ve = !!Ce,
		[Ge, ct] = (0, _.useState)(0);
	(Ne(() => {
		ve &&
			Yk(N, {
				getOutsideCleanups: () => Qe.current?.outsideCleanups,
				getPortalNode: () => G.current,
				getWrapperElement: () => V.current,
				getBackdropElement: () => I.current,
				getHiddenDismissElement: () => O.current,
				onEarlierDialogElementChange: () => {
					ct((le) => le + 1);
				},
			});
	}, [ve, G, V]),
		Ne(() => {
			if (te) return () => Kk(N);
		}, [te]));
	const mt = (0, _.useRef)(null);
	Ne(() => {
		if (!ve) {
			mt.current = null;
			return;
		}
		if (!ue) return;
		const le = mt.current;
		((mt.current = ue), le && le !== ue && Em(N));
	}, [ve, ue]);
	const Et = (0, _.useCallback)(() => {
		Em(N);
	}, []);
	Ne(() => {
		Ee && Em(N);
	}, [Ee]);
	const et = (0, _.useRef)(null);
	(Ne(() => {
		if (!U || !Ce) return;
		const le = N.current;
		if (!le) return;
		const Oe = le.getRootNode(),
			ze = et.current;
		if (ze?.rootNode === Oe) return;
		ze?.restore();
		const ye = Tk(U, [le]);
		et.current = { rootNode: Oe, restore: ye };
	}, [U, Ce, z]),
		Ne(() => {
			if (te)
				return () => {
					(et.current?.restore(), (et.current = null));
				};
		}, [U, te, z]),
		Ne(() => {
			if (!U || !Ce) return;
			const le = Gk(N);
			return X_(U, le);
		}, [U, Ce, Ge]));
	const Ue = Ae(p),
		Qe = (0, _.useRef)(null);
	(Ne(
		() => () => {
			const le = Qe.current;
			le && ((Qe.current = null), le.restoreInsideMarks(), xg(le.outsideCleanups));
		},
		[U, M, Ce, ue, l, L, Ue, z],
	),
		Ne(() => {
			if (!U || !Ce) return;
			const { disclosureElement: le } = M.getState(),
				Oe = ue ?? N.current;
			if (!Oe) return;
			const ze = [Oe, ...(Ue() || []), ...(ce.current?.peers || []), ...W.map((Sr) => Sr.getState().contentElement)],
				ye = Qe.current;
			ye?.restoreInsideMarks();
			const Me = EI(Oe, ze),
				Yt = l ? jk(U, ze, ye?.outsideCleanups) : xk(U, [le, ...ze], ye?.outsideCleanups);
			Qe.current = { restoreInsideMarks: Me, outsideCleanups: Yt };
		}, [U, M, Ce, ue, l, L, Ue, W, z, Ge]));
	const dn = !!y,
		At = ut(y),
		[Fn, Qn] = (0, _.useState)(!1);
	(0, _.useEffect)(() => {
		if (!te || !dn || !Z || !ue?.isConnected) return;
		const le = GS(E, !0) || ue.querySelector("[data-autofocus=true],[autofocus]") || Fm(ue, !0, f && re) || ue,
			Oe = ln(le);
		At(Oe ? le : null) &&
			(Qn(!0),
			queueMicrotask(() => {
				const { open: ze, disclosureElement: ye } = M.getState();
				if (!ze) return;
				const Me = Zn(ue, { frame: !1 }),
					Yt = Me && tj(Me);
				(k.current === M && Me && Yt && ln(Yt) && !KS(Me, ue, ye) && !KS(Yt, ue, ye)) ||
					(ln(le) && le.scrollIntoView({ block: "nearest", inline: "nearest" }), le.focus({ preventScroll: !0 }));
			}));
	}, [te, dn, Z, ue, E, f, re, M, At, k]);
	const _t = !!w,
		qt = ut(w),
		[hn, Qt] = (0, _.useState)(!1);
	Ne(() => {
		if (te) return (Qt(!0), () => Qt(!1));
	}, [te]);
	const ge = (0, _.useCallback)(
			(le, Oe = !0) => {
				if (me.current) return;
				const { disclosureElement: ze } = M.getState();
				if (ej(le)) return;
				let ye = GS(T) || ze;
				if (ye?.id) {
					const Yt = Ke(ye),
						Sr = `[aria-activedescendant="${ye.id}"]`,
						gi = Yt.querySelector(Sr);
					gi && (ye = gi);
				}
				if (ye && !ln(ye)) {
					const Yt = ye.closest("[data-dialog]");
					if (Yt?.id) {
						const Sr = Ke(Yt),
							gi = `[aria-controls~="${Yt.id}"]`,
							gn = Sr.querySelector(gi);
						gn && (ye = gn);
					}
				}
				const Me = ye && ln(ye);
				if (!Me && Oe) {
					requestAnimationFrame(() => ge(le, !1));
					return;
				}
				qt(Me ? ye : null) && Me && ye?.focus();
			},
			[M, T, qt],
		),
		Te = (0, _.useRef)(!1);
	(Ne(() => {
		if (te || !hn || !_t) return;
		const le = N.current;
		((Te.current = !0), ge(le));
	}, [te, hn, Z, _t, ge]),
		(0, _.useEffect)(() => {
			if (!hn || !_t) return;
			const le = N.current;
			return () => {
				if (Te.current) {
					Te.current = !1;
					return;
				}
				ge(le);
			};
		}, [hn, _t, ge]));
	const pt = ut(m),
		[Ct] = (0, _.useState)(() => new WeakMap()),
		[ea] = (0, _.useState)(() => new WeakMap()),
		Fa = A.onKeyDown,
		ta = A.onKeyDownCapture,
		hi = A.onFocusCapture,
		pr = Ae((le) => {
			if ((hi?.(le), !M.getState().open)) return;
			const Oe = le.target;
			Vc(Oe) && ht(le.currentTarget, Oe) && (k.current = M);
		}),
		mi = Ae((le) => {
			if (le.key !== "Escape" || !le.bubbles) return !1;
			const Oe = Ct.get(le);
			if (Oe) return le.defaultPrevented && !Oe.defaultPrevented ? !1 : Oe.accepted;
			if (le.defaultPrevented) return !1;
			const ze = N.current;
			if (!Y || !ze) return !1;
			const ye = Qm(le);
			let Me = ea.get(ye);
			return (
				Me || ((Me = { accepted: !Xk(N) && !YS.has(ye) && pt(le), hidden: !1 }), ea.set(ye, Me)),
				Ct.set(le, { accepted: Me.accepted, defaultPrevented: le.defaultPrevented }),
				Me.accepted
			);
		}),
		br = Ae((le) => {
			const Oe = mi(le);
			if ((Ct.delete(le), !Oe)) return !1;
			const ze = Qm(le),
				ye = ea.get(ze);
			return (ye?.hidden || (ye && (ye.hidden = !0), YS.add(ze), M.hide()), !0);
		}),
		tn = Ae((le) => {
			const Oe = le.nativeEvent,
				ze = Oe.cancelBubble;
			if ((Fa?.(le), ze)) {
				Ct.delete(Oe);
				return;
			}
			br(Oe) && le.stopPropagation();
		}),
		de = Ae((le) => {
			const Oe = le.nativeEvent,
				ze = Oe.cancelBubble;
			if ((ta?.(le), ze)) {
				Ct.delete(Oe);
				return;
			}
			mi(Oe) && (le.isPropagationStopped() || Oe.cancelBubble) && br(Oe);
		});
	((0, _.useEffect)(() => {
		if (!Z || !Y) return;
		const le = (ye) => {
				if (ye.key !== "Escape" || !ye.bubbles) return;
				if (ye.cancelBubble) {
					Ct.delete(ye);
					return;
				}
				if (Ct.has(ye)) return;
				const Me = N.current;
				if (!Me) return;
				const Yt = [ye.target, ye.composedPath()[0]].filter(Vc),
					{ disclosureElement: Sr } = M.getState(),
					gi = (gn) =>
						!!(
							(Mn(gn) && gn.tagName === "BODY") ||
							ht(Me, gn) ||
							!Sr ||
							ht(Sr, gn) ||
							(Mn(gn) && mf(gn, Me.id)) ||
							(Mn(gn) && pf(gn, Me.id))
						);
				Yt.some(gi) && mi(ye) && ye.cancelBubble && br(ye);
			},
			Oe = (ye) => {
				if (Ct.has(ye)) {
					if (ye.cancelBubble) {
						Ct.delete(ye);
						return;
					}
					br(ye) && ye.stopPropagation();
				}
			},
			ze = ue ? ar(ue) : void 0;
		return en(Wt("keydown", le, !0, ze), Wt("keydown", Oe, !1, ze));
	}, [M, Z, Y, ue, br, mi, Ct]),
		(A = Ht(A, (le) => (0, S.jsx)(dk, { level: l ? 1 : void 0, children: le }), [l])));
	const Be = A.hidden,
		Rt = A.alwaysVisible;
	((A = Ht(
		A,
		(le) =>
			(0, S.jsxs)(S.Fragment, {
				children: [
					Ee &&
						(0, S.jsx)("button", {
							ref: O,
							type: "button",
							tabIndex: -1,
							"data-dialog-hidden-dismiss": U || "",
							style: F_(),
							onClick: M.hide,
							children: "Dismiss popup",
						}),
					le,
				],
			}),
		[Ee, U, M],
	)),
		(A = Ht(
			A,
			(le) =>
				(0, S.jsxs)(S.Fragment, {
					children: [
						!!h &&
							(0, S.jsx)(Mk, {
								store: M,
								backdrop: h,
								backdropRef: I,
								onElementChange: Et,
								hidden: Be,
								alwaysVisible: Rt,
							}),
						le,
					],
				}),
			[M, h, Et, Be, Rt],
		)));
	const [ft, pn] = (0, _.useState)(),
		[mn, jn] = (0, _.useState)();
	return (
		(A = Ht(
			A,
			(le) =>
				(0, S.jsx)(zg, {
					value: M,
					children: (0, S.jsx)(k_.Provider, {
						value: pn,
						children: (0, S.jsx)(YI.Provider, { value: jn, children: le }),
					}),
				}),
			[M],
		)),
		(A = {
			"data-dialog": "",
			role: "dialog",
			tabIndex: u ? -1 : void 0,
			"aria-labelledby": A["aria-label"] != null ? void 0 : ft,
			"aria-describedby": mn,
			...A,
			"data-dialog-portal": L ? P?.id : void 0,
			id: U,
			ref: jt(N, A.ref),
			onFocusCapture: pr,
			onKeyDown: tn,
			onKeyDownCapture: de,
		}),
		(A = Z_({ ...A, autoFocusOnShow: Fn })),
		(A = qg({ store: M, ...A, unstable_otherElementRef: I })),
		(A = xu({ ...A, focusable: u })),
		(A = K_({ portal: f, ...A, portalRef: R, preserveTabOrder: re })),
		A
	);
});
function Mu(e, n = Ru) {
	return Fe(function (o) {
		const u = n(),
			l = o.store || u;
		return pe(l, ["mounted"], (f) => !o.unmountOnHide || f?.mounted || !!o.open) ? (0, S.jsx)(e, { ...o }) : null;
	});
}
var m1 = Mu(
		Fe(function (n) {
			const i = h1(n);
			return Je(Jk, i);
		}),
		Ru,
	),
	ij = Fe(function (n) {
		const i = i1({ open: n.open });
		return (0, S.jsx)(m1, { ...n, store: i });
	}),
	_L = Fe(function (n) {
		const i = Ru();
		return n.store || i || !n.unmountOnHide ? (0, S.jsx)(m1, { ...n }) : (0, S.jsx)(ij, { ...n });
	}),
	Du = Ur([QI], [zg]),
	CL = Du.useContext,
	TL = Du.useScopedContext,
	Bg = Du.useProviderContext,
	g1 = Du.ContextProvider,
	bf = Du.ScopedContextProvider;
function Pg(e) {
	return e.split("-")[0];
}
var Qi = Math.min,
	ui = Math.max,
	Xc = Math.round,
	_c = Math.floor,
	li = (e) => ({ x: e, y: e }),
	aj = { left: "right", right: "left", bottom: "top", top: "bottom" };
function v1(e, n, i) {
	return ui(e, Qi(n, i));
}
function Yi(e, n) {
	return typeof e == "function" ? e(n) : e;
}
function Ki(e) {
	return e.split("-")[0];
}
function is(e) {
	return e.split("-")[1];
}
function $g(e) {
	return e === "x" ? "y" : "x";
}
function Hg(e) {
	return e === "y" ? "height" : "width";
}
function Ir(e) {
	const n = e[0];
	return n === "t" || n === "b" ? "y" : "x";
}
function Zg(e) {
	return $g(Ir(e));
}
function oj(e, n, i) {
	i === void 0 && (i = !1);
	const o = is(e),
		u = Zg(e),
		l = Hg(u);
	let f = u === "x" ? (o === (i ? "end" : "start") ? "right" : "left") : o === "start" ? "bottom" : "top";
	return (n.reference[l] > n.floating[l] && (f = Jc(f)), [f, Jc(f)]);
}
function sj(e) {
	const n = Jc(e);
	return [Gm(e), n, Gm(n)];
}
function Gm(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var XS = ["left", "right"],
	JS = ["right", "left"],
	uj = ["top", "bottom"],
	lj = ["bottom", "top"];
function cj(e, n, i) {
	switch (e) {
		case "top":
		case "bottom":
			return i ? (n ? JS : XS) : n ? XS : JS;
		case "left":
		case "right":
			return n ? uj : lj;
		default:
			return [];
	}
}
function fj(e, n, i, o) {
	const u = is(e);
	let l = cj(Ki(e), i === "start", o);
	return (u && ((l = l.map((f) => f + "-" + u)), n && (l = l.concat(l.map(Gm)))), l);
}
function Jc(e) {
	const n = Ki(e);
	return aj[n] + e.slice(n.length);
}
function dj(e) {
	var n, i, o, u;
	return {
		top: (n = e.top) != null ? n : 0,
		right: (i = e.right) != null ? i : 0,
		bottom: (o = e.bottom) != null ? o : 0,
		left: (u = e.left) != null ? u : 0,
	};
}
function y1(e) {
	return typeof e != "number" ? dj(e) : { top: e, right: e, bottom: e, left: e };
}
function Wc(e) {
	const { x: n, y: i, width: o, height: u } = e;
	return { width: o, height: u, top: i, left: n, right: n + o, bottom: i + u, x: n, y: i };
}
function WS(e, n, i) {
	let { reference: o, floating: u } = e;
	const l = Ir(n),
		f = Zg(n),
		h = Hg(f),
		m = Ki(n),
		g = l === "y",
		p = o.x + o.width / 2 - u.width / 2,
		b = o.y + o.height / 2 - u.height / 2,
		y = o[h] / 2 - u[h] / 2;
	let w;
	switch (m) {
		case "top":
			w = { x: p, y: o.y - u.height };
			break;
		case "bottom":
			w = { x: p, y: o.y + o.height };
			break;
		case "right":
			w = { x: o.x + o.width, y: b };
			break;
		case "left":
			w = { x: o.x - u.width, y: b };
			break;
		default:
			w = { x: o.x, y: o.y };
	}
	const E = is(n);
	return (E && (w[f] += y * (E === "end" ? 1 : -1) * (i && g ? -1 : 1)), w);
}
async function hj(e, n) {
	var i;
	n === void 0 && (n = {});
	const { x: o, y: u, platform: l, rects: f, elements: h, strategy: m } = e,
		{
			boundary: g = "clippingAncestors",
			rootBoundary: p = "viewport",
			elementContext: b = "floating",
			altBoundary: y = !1,
			padding: w = 0,
		} = Yi(n, e),
		E = y1(w),
		T = h[y ? (b === "floating" ? "reference" : "floating") : b],
		x = Wc(
			await l.getClippingRect({
				element:
					(i = await (l.isElement == null ? void 0 : l.isElement(T))) == null || i
						? T
						: T.contextElement || (await (l.getDocumentElement == null ? void 0 : l.getDocumentElement(h.floating))),
				boundary: g,
				rootBoundary: p,
				strategy: m,
			}),
		),
		z = b === "floating" ? { x: o, y: u, width: f.floating.width, height: f.floating.height } : f.reference,
		j = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(h.floating)),
		A = ((await (l.isElement == null ? void 0 : l.isElement(j))) &&
			(await (l.getScale == null ? void 0 : l.getScale(j)))) || { x: 1, y: 1 },
		q = Wc(
			l.convertOffsetParentRelativeRectToViewportRelativeRect
				? await l.convertOffsetParentRelativeRectToViewportRelativeRect({
						elements: h,
						rect: z,
						offsetParent: j,
						strategy: m,
					})
				: z,
		);
	return {
		top: (x.top - q.top + E.top) / A.y,
		bottom: (q.bottom - x.bottom + E.bottom) / A.y,
		left: (x.left - q.left + E.left) / A.x,
		right: (q.right - x.right + E.right) / A.x,
	};
}
var mj = 50,
	gj = async (e, n, i) => {
		const { placement: o = "bottom", strategy: u = "absolute", middleware: l = [], platform: f } = i,
			h = f.detectOverflow ? f : { ...f, detectOverflow: hj },
			m = await (f.isRTL == null ? void 0 : f.isRTL(n));
		let g = await f.getElementRects({ reference: e, floating: n, strategy: u }),
			{ x: p, y: b } = WS(g, o, m),
			y = o,
			w = 0;
		const E = {};
		for (let T = 0; T < l.length; T++) {
			const x = l[T];
			if (!x) continue;
			const { name: z, fn: j } = x,
				{
					x: A,
					y: q,
					data: N,
					reset: I,
				} = await j({
					x: p,
					y: b,
					initialPlacement: o,
					placement: y,
					strategy: u,
					middlewareData: E,
					rects: g,
					platform: h,
					elements: { reference: e, floating: n },
				});
			((p = A ?? p),
				(b = q ?? b),
				(E[z] = { ...E[z], ...N }),
				I &&
					w < mj &&
					(w++,
					typeof I == "object" &&
						(I.placement && (y = I.placement),
						I.rects &&
							(g = I.rects === !0 ? await f.getElementRects({ reference: e, floating: n, strategy: u }) : I.rects),
						({ x: p, y: b } = WS(g, y, m))),
					(T = -1)));
		}
		return { x: p, y: b, placement: y, strategy: u, middlewareData: E };
	},
	vj = (e) => ({
		name: "arrow",
		options: e,
		async fn(n) {
			const { x: i, y: o, placement: u, rects: l, platform: f, elements: h, middlewareData: m } = n,
				{ element: g, padding: p = 0 } = Yi(e, n) || {};
			if (g == null) return {};
			const b = y1(p),
				y = { x: i, y: o },
				w = Zg(u),
				E = Hg(w),
				T = await f.getDimensions(g),
				x = w === "y",
				z = x ? "top" : "left",
				j = x ? "bottom" : "right",
				A = x ? "clientHeight" : "clientWidth",
				q = l.reference[E] + l.reference[w] - y[w] - l.floating[E],
				N = y[w] - l.reference[w],
				I = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(g));
			let O = I ? I[A] : 0;
			(!O || !(await (f.isElement == null ? void 0 : f.isElement(I)))) && (O = h.floating[A] || l.floating[E]);
			const L = q / 2 - N / 2,
				$ = O / 2 - T[E] / 2 - 1,
				ne = Qi(b[z], $),
				M = Qi(b[j], $),
				R = O - T[E] - M,
				P = O / 2 - T[E] / 2 + L,
				Z = v1(ne, P, R),
				G = !m.arrow && is(u) != null && P !== Z && l.reference[E] / 2 - (P < ne ? ne : M) - T[E] / 2 < 0,
				V = G ? (P < ne ? P - ne : P - R) : 0;
			return { [w]: y[w] + V, data: { [w]: Z, centerOffset: P - Z - V, ...(G && { alignmentOffset: V }) }, reset: G };
		},
	}),
	yj = function (e) {
		return (
			e === void 0 && (e = {}),
			{
				name: "flip",
				options: e,
				async fn(n) {
					var i, o;
					const { placement: u, middlewareData: l, rects: f, initialPlacement: h, platform: m, elements: g } = n,
						{
							mainAxis: p = !0,
							crossAxis: b = !0,
							fallbackPlacements: y,
							fallbackStrategy: w = "bestFit",
							fallbackAxisSideDirection: E = "none",
							flipAlignment: T = !0,
							...x
						} = Yi(e, n);
					if ((i = l.arrow) != null && i.alignmentOffset) return {};
					const z = Ki(u),
						j = Ir(h),
						A = Ki(h) === h,
						q = await (m.isRTL == null ? void 0 : m.isRTL(g.floating)),
						N = y || (A || !T ? [Jc(h)] : sj(h)),
						I = E !== "none";
					!y && I && N.push(...fj(h, T, E, q));
					const O = [h, ...N],
						L = await m.detectOverflow(n, x),
						$ = [];
					let ne = ((o = l.flip) == null ? void 0 : o.overflows) || [];
					if ((p && $.push(L[z]), b)) {
						const Z = oj(u, f, q);
						$.push(L[Z[0]], L[Z[1]]);
					}
					if (((ne = [...ne, { placement: u, overflows: $ }]), !$.every((Z) => Z <= 0))) {
						var M, R;
						const Z = (((M = l.flip) == null ? void 0 : M.index) || 0) + 1,
							G = O[Z];
						if (
							G &&
							(!(b === "alignment" && j !== Ir(G)) ||
								ne.every((ee) => (Ir(ee.placement) === j ? ee.overflows[0] > 0 : !0)))
						)
							return { data: { index: Z, overflows: ne }, reset: { placement: G } };
						let V =
							(R = ne.filter((ee) => ee.overflows[0] <= 0).sort((ee, re) => ee.overflows[1] - re.overflows[1])[0]) ==
							null
								? void 0
								: R.placement;
						if (!V)
							switch (w) {
								case "bestFit": {
									var P;
									const ee =
										(P = ne
											.filter((re) => {
												if (I) {
													const U = Ir(re.placement);
													return U === j || U === "y";
												}
												return !0;
											})
											.map((re) => [re.placement, re.overflows.filter((U) => U > 0).reduce((U, te) => U + te, 0)])
											.sort((re, U) => re[1] - U[1])[0]) == null
											? void 0
											: P[0];
									ee && (V = ee);
									break;
								}
								case "initialPlacement":
									V = h;
							}
						if (u !== V) return { reset: { placement: V } };
					}
					return {};
				},
			}
		);
	},
	p1 = new Set(["left", "top"]);
async function pj(e, n) {
	const { placement: i, platform: o, elements: u } = e,
		l = await (o.isRTL == null ? void 0 : o.isRTL(u.floating)),
		f = Ki(i),
		h = is(i),
		m = Ir(i) === "y",
		g = p1.has(f) ? -1 : 1,
		p = l && m ? -1 : 1,
		b = Yi(n, e);
	let {
		mainAxis: y,
		crossAxis: w,
		alignmentAxis: E,
	} = typeof b == "number"
		? { mainAxis: b, crossAxis: 0, alignmentAxis: null }
		: { mainAxis: b.mainAxis || 0, crossAxis: b.crossAxis || 0, alignmentAxis: b.alignmentAxis };
	return (
		h && typeof E == "number" && (w = h === "end" ? E * -1 : E),
		m ? { x: w * p, y: y * g } : { x: y * g, y: w * p }
	);
}
var bj = function (e) {
		return (
			e === void 0 && (e = 0),
			{
				name: "offset",
				options: e,
				async fn(n) {
					var i, o;
					const { x: u, y: l, placement: f, middlewareData: h } = n,
						m = await pj(n, e);
					return f === ((i = h.offset) == null ? void 0 : i.placement) && (o = h.arrow) != null && o.alignmentOffset
						? {}
						: { x: u + m.x, y: l + m.y, data: { ...m, placement: f } };
				},
			}
		);
	},
	Sj = function (e) {
		return (
			e === void 0 && (e = {}),
			{
				name: "shift",
				options: e,
				async fn(n) {
					const { x: i, y: o, placement: u, platform: l } = n,
						{
							mainAxis: f = !0,
							crossAxis: h = !1,
							limiter: m = {
								fn: (j) => {
									let { x: A, y: q } = j;
									return { x: A, y: q };
								},
							},
							...g
						} = Yi(e, n),
						p = { x: i, y: o },
						b = await l.detectOverflow(n, g),
						y = Ir(u),
						w = $g(y);
					let E = p[w],
						T = p[y];
					const x = (j, A) => v1(A + b[j === "y" ? "top" : "left"], A, A - b[j === "y" ? "bottom" : "right"]);
					(f && (E = x(w, E)), h && (T = x(y, T)));
					const z = m.fn({ ...n, [w]: E, [y]: T });
					return { ...z, data: { x: z.x - i, y: z.y - o, enabled: { [w]: f, [y]: h } } };
				},
			}
		);
	},
	wj = function (e) {
		return (
			e === void 0 && (e = {}),
			{
				options: e,
				fn(n) {
					var i, o;
					const { x: u, y: l, placement: f, rects: h, middlewareData: m } = n,
						{ offset: g = 0, mainAxis: p = !0, crossAxis: b = !0 } = Yi(e, n),
						y = { x: u, y: l },
						w = Ir(f),
						E = $g(w);
					let T = y[E],
						x = y[w];
					const z = Yi(g, n),
						j =
							typeof z == "number"
								? { mainAxis: z, crossAxis: 0 }
								: { mainAxis: (i = z.mainAxis) != null ? i : 0, crossAxis: (o = z.crossAxis) != null ? o : 0 };
					if (p) {
						const N = E === "y" ? "height" : "width",
							I = h.reference[E] - h.floating[N] + j.mainAxis,
							O = h.reference[E] + h.reference[N] - j.mainAxis;
						T < I ? (T = I) : T > O && (T = O);
					}
					if (b) {
						var A, q;
						const N = E === "y" ? "width" : "height",
							I = p1.has(Ki(f)),
							O =
								h.reference[w] -
								h.floating[N] +
								((I && ((A = m.offset) == null ? void 0 : A[w])) || 0) +
								(I ? 0 : j.crossAxis),
							L =
								h.reference[w] +
								h.reference[N] +
								(I ? 0 : ((q = m.offset) == null ? void 0 : q[w]) || 0) -
								(I ? j.crossAxis : 0);
						x < O ? (x = O) : x > L && (x = L);
					}
					return { [E]: T, [w]: x };
				},
			}
		);
	},
	Ej = function (e) {
		return (
			e === void 0 && (e = {}),
			{
				name: "size",
				options: e,
				async fn(n) {
					const { placement: i, rects: o, platform: u, elements: l } = n,
						{ apply: f = () => {}, ...h } = Yi(e, n),
						m = await u.detectOverflow(n, h),
						g = Ki(i),
						p = is(i),
						b = Ir(i) === "y",
						{ width: y, height: w } = o.floating;
					let E, T;
					g === "top" || g === "bottom"
						? ((E = g),
							(T =
								p === ((await (u.isRTL == null ? void 0 : u.isRTL(l.floating))) ? "start" : "end") ? "left" : "right"))
						: ((T = g), (E = p === "end" ? "top" : "bottom"));
					const x = w - m.top - m.bottom,
						z = y - m.left - m.right,
						j = Qi(w - m[E], x),
						A = Qi(y - m[T], z),
						q = n.middlewareData.shift,
						N = !q;
					let I = j,
						O = A;
					(q != null && q.enabled.x && (O = z),
						q != null && q.enabled.y && (I = x),
						N && !p && (b ? (O = y - 2 * ui(m.left, m.right)) : (I = w - 2 * ui(m.top, m.bottom))),
						await f({ ...n, availableWidth: O, availableHeight: I }));
					const L = await u.getDimensions(l.floating);
					return y !== L.width || w !== L.height ? { reset: { rects: !0 } } : {};
				},
			}
		);
	};
function Sf() {
	return typeof window < "u";
}
function as(e) {
	return b1(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Dn(e) {
	var n;
	return (e == null || (n = e.ownerDocument) == null ? void 0 : n.defaultView) || window;
}
function di(e) {
	var n;
	return (n = (b1(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : n.documentElement;
}
function b1(e) {
	return Sf() ? e instanceof Node || e instanceof Dn(e).Node : !1;
}
function jr(e) {
	return Sf() ? e instanceof Element || e instanceof Dn(e).Element : !1;
}
function Wi(e) {
	return Sf() ? e instanceof HTMLElement || e instanceof Dn(e).HTMLElement : !1;
}
function ew(e) {
	return !Sf() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Dn(e).ShadowRoot;
}
function wf(e) {
	const { overflow: n, overflowX: i, overflowY: o, display: u } = qr(e);
	return /auto|scroll|overlay|hidden|clip/.test(n + o + i) && u !== "inline" && u !== "contents";
}
function _j(e) {
	return /^(table|td|th)$/.test(as(e));
}
function Ef(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var Cj = /transform|translate|scale|rotate|perspective|filter/,
	Tj = /paint|layout|strict|content/,
	Oa = (e) => !!e && e !== "none",
	_m;
function Fg(e) {
	const n = jr(e) ? qr(e) : e;
	return (
		Oa(n.transform) ||
		Oa(n.translate) ||
		Oa(n.scale) ||
		Oa(n.rotate) ||
		Oa(n.perspective) ||
		(!Qg() && (Oa(n.backdropFilter) || Oa(n.filter))) ||
		Cj.test(n.willChange || "") ||
		Tj.test(n.contain || "")
	);
}
function xj(e) {
	let n = Ua(e);
	for (; Wi(n) && !bu(n);) {
		if (Fg(n)) return n;
		if (Ef(n)) return null;
		n = Ua(n);
	}
	return null;
}
function Qg() {
	return (_m == null && (_m = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), _m);
}
function bu(e) {
	return /^(html|body|#document)$/.test(as(e));
}
function qr(e) {
	return Dn(e).getComputedStyle(e);
}
function _f(e) {
	return jr(e) ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop } : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function Ua(e) {
	if (as(e) === "html") return e;
	const n = e.assignedSlot || e.parentNode || (ew(e) && e.host) || di(e);
	return ew(n) ? n.host : n;
}
function S1(e) {
	const n = Ua(e);
	return bu(n) ? (e.ownerDocument || e).body : Wi(n) && wf(n) ? n : S1(n);
}
function Su(e, n, i) {
	var o;
	(n === void 0 && (n = []), i === void 0 && (i = !0));
	const u = S1(e),
		l = u === ((o = e.ownerDocument) == null ? void 0 : o.body),
		f = Dn(u);
	if (l) {
		const h = Xm(f);
		return n.concat(f, f.visualViewport || [], wf(u) ? u : [], h && i ? Su(h) : []);
	} else return n.concat(u, Su(u, [], i));
}
function Xm(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function w1(e) {
	const n = qr(e);
	let i = parseFloat(n.width) || 0,
		o = parseFloat(n.height) || 0;
	const u = Wi(e),
		l = u ? e.offsetWidth : i,
		f = u ? e.offsetHeight : o,
		h = Xc(i) !== l || Xc(o) !== f;
	return (h && ((i = l), (o = f)), { width: i, height: o, $: h });
}
function Yg(e) {
	return jr(e) ? e : e.contextElement;
}
function $o(e) {
	const n = Yg(e);
	if (!Wi(n)) return li(1);
	const i = n.getBoundingClientRect(),
		{ width: o, height: u, $: l } = w1(n);
	let f = (l ? Xc(i.width) : i.width) / o,
		h = (l ? Xc(i.height) : i.height) / u;
	return ((!f || !Number.isFinite(f)) && (f = 1), (!h || !Number.isFinite(h)) && (h = 1), { x: f, y: h });
}
var Oj = li(0);
function E1(e) {
	const n = Dn(e);
	return !Qg() || !n.visualViewport ? Oj : { x: n.visualViewport.offsetLeft, y: n.visualViewport.offsetTop };
}
function Aj(e, n, i) {
	return (n === void 0 && (n = !1), !!i && n && i === Dn(e));
}
function Va(e, n, i, o) {
	(n === void 0 && (n = !1), i === void 0 && (i = !1));
	const u = e.getBoundingClientRect(),
		l = Yg(e);
	let f = li(1);
	n && (o ? jr(o) && (f = $o(o)) : (f = $o(e)));
	const h = Aj(l, i, o) ? E1(l) : li(0);
	let m = (u.left + h.x) / f.x,
		g = (u.top + h.y) / f.y,
		p = u.width / f.x,
		b = u.height / f.y;
	if (l && o) {
		const y = Dn(l),
			w = jr(o) ? Dn(o) : o;
		let E = y,
			T = Xm(E);
		for (; T && w !== E;) {
			const x = $o(T),
				z = T.getBoundingClientRect(),
				j = qr(T),
				A = z.left + (T.clientLeft + parseFloat(j.paddingLeft)) * x.x,
				q = z.top + (T.clientTop + parseFloat(j.paddingTop)) * x.y;
			((m *= x.x), (g *= x.y), (p *= x.x), (b *= x.y), (m += A), (g += q), (E = Dn(T)), (T = Xm(E)));
		}
	}
	return Wc({ width: p, height: b, x: m, y: g });
}
function Cf(e, n) {
	const i = _f(e).scrollLeft;
	return n ? n.left + i : Va(di(e)).left + i;
}
function _1(e, n) {
	const i = e.getBoundingClientRect();
	return { x: i.left + n.scrollLeft - Cf(e, i), y: i.top + n.scrollTop };
}
function Rj(e) {
	let { elements: n, rect: i, offsetParent: o, strategy: u } = e;
	const l = u === "fixed",
		f = di(o),
		h = n ? Ef(n.floating) : !1;
	if (o === f || (h && l)) return i;
	let m = { scrollLeft: 0, scrollTop: 0 },
		g = li(1);
	const p = li(0),
		b = Wi(o);
	if ((b || !l) && ((as(o) !== "body" || wf(f)) && (m = _f(o)), b)) {
		const w = Va(o);
		((g = $o(o)), (p.x = w.x + o.clientLeft), (p.y = w.y + o.clientTop));
	}
	const y = f && !b && !l ? _1(f, m) : li(0);
	return {
		width: i.width * g.x,
		height: i.height * g.y,
		x: i.x * g.x - m.scrollLeft * g.x + p.x + y.x,
		y: i.y * g.y - m.scrollTop * g.y + p.y + y.y,
	};
}
function Nj(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Mj(e) {
	const n = _f(e),
		i = e.ownerDocument.body,
		o = ui(e.scrollWidth, e.clientWidth, i.scrollWidth, i.clientWidth),
		u = ui(e.scrollHeight, e.clientHeight, i.scrollHeight, i.clientHeight);
	let l = -n.scrollLeft + Cf(e);
	const f = -n.scrollTop;
	return (
		qr(i).direction === "rtl" && (l += ui(e.clientWidth, i.clientWidth) - o),
		{ width: o, height: u, x: l, y: f }
	);
}
var Dj = 25;
function zj(e, n, i) {
	i === void 0 && (i = "viewport");
	const o = i === "layoutViewport",
		u = Dn(e),
		l = di(e),
		f = u.visualViewport;
	let h = l.clientWidth,
		m = l.clientHeight,
		g = 0,
		p = 0;
	if (f) {
		const b = !Qg() || n === "fixed";
		o
			? b || ((g = -f.offsetLeft), (p = -f.offsetTop))
			: ((h = f.width), (m = f.height), b && ((g = f.offsetLeft), (p = f.offsetTop)));
	}
	if (Cf(l) <= 0) {
		const b = l.ownerDocument,
			y = b.body,
			w = getComputedStyle(y),
			E = (b.compatMode === "CSS1Compat" && parseFloat(w.marginLeft) + parseFloat(w.marginRight)) || 0,
			T = Math.abs(l.clientWidth - y.clientWidth - E),
			x = getComputedStyle(l).scrollbarGutter === "stable both-edges" ? T / 2 : T;
		x <= Dj && (h -= x);
	}
	return { width: h, height: m, x: g, y: p };
}
function Ij(e, n) {
	const i = Va(e, !0, n === "fixed"),
		o = i.top + e.clientTop,
		u = i.left + e.clientLeft,
		l = $o(e);
	return { width: e.clientWidth * l.x, height: e.clientHeight * l.y, x: u * l.x, y: o * l.y };
}
function tw(e, n, i) {
	let o;
	if (n === "viewport" || n === "layoutViewport") o = zj(e, i, n);
	else if (n === "document") o = Mj(di(e));
	else if (jr(n)) o = Ij(n, i);
	else {
		const u = E1(e);
		o = { x: n.x - u.x, y: n.y - u.y, width: n.width, height: n.height };
	}
	return Wc(o);
}
function kj(e, n) {
	const i = n.get(e);
	if (i) return i;
	let o = Su(e, [], !1).filter((h) => jr(h) && as(h) !== "body"),
		u = null;
	const l = qr(e).position === "fixed";
	let f = l ? Ua(e) : e;
	for (; jr(f) && !bu(f);) {
		const h = qr(f),
			m = Fg(f),
			g = u ? u.position : l ? "fixed" : "";
		(!m && (g === "fixed" || (g === "absolute" && h.position === "static")) ? (o = o.filter((p) => p !== f)) : (u = h),
			(f = Ua(f)));
	}
	return (n.set(e, o), o);
}
function jj(e) {
	let { element: n, boundary: i, rootBoundary: o, strategy: u } = e;
	const l = [...(i === "clippingAncestors" ? (Ef(n) ? [] : kj(n, this._c)) : [].concat(i)), o],
		f = tw(n, l[0], u);
	let h = f.top,
		m = f.right,
		g = f.bottom,
		p = f.left;
	for (let b = 1; b < l.length; b++) {
		const y = tw(n, l[b], u);
		((h = ui(y.top, h)), (m = Qi(y.right, m)), (g = Qi(y.bottom, g)), (p = ui(y.left, p)));
	}
	return { width: m - p, height: g - h, x: p, y: h };
}
function qj(e) {
	const { width: n, height: i } = w1(e);
	return { width: n, height: i };
}
function Lj(e, n, i) {
	const o = Wi(n),
		u = di(n),
		l = i === "fixed",
		f = Va(e, !0, l, n);
	let h = { scrollLeft: 0, scrollTop: 0 };
	const m = li(0);
	if ((o || !l) && ((as(n) !== "body" || wf(u)) && (h = _f(n)), o)) {
		const p = Va(n, !0, l, n);
		((m.x = p.x + n.clientLeft), (m.y = p.y + n.clientTop));
	}
	!o && u && (m.x = Cf(u));
	const g = u && !o && !l ? _1(u, h) : li(0);
	return { x: f.left + h.scrollLeft - m.x - g.x, y: f.top + h.scrollTop - m.y - g.y, width: f.width, height: f.height };
}
function Cm(e) {
	return qr(e).position === "static";
}
function nw(e, n) {
	if (!Wi(e) || qr(e).position === "fixed") return null;
	if (n) return n(e);
	let i = e.offsetParent;
	return (di(e) === i && (i = i.ownerDocument.body), i);
}
function C1(e, n) {
	const i = Dn(e);
	if (Ef(e)) return i;
	if (!Wi(e)) {
		let u = Ua(e);
		for (; u && !bu(u);) {
			if (jr(u) && !Cm(u)) return u;
			u = Ua(u);
		}
		return i;
	}
	let o = nw(e, n);
	for (; o && _j(o) && Cm(o);) o = nw(o, n);
	return o && bu(o) && Cm(o) && !Fg(o) ? i : o || xj(e) || i;
}
var Uj = async function (e) {
	const n = this.getOffsetParent || C1,
		i = this.getDimensions,
		o = await i(e.floating);
	return {
		reference: Lj(e.reference, await n(e.floating), e.strategy),
		floating: { x: 0, y: 0, width: o.width, height: o.height },
	};
};
function Vj(e) {
	return qr(e).direction === "rtl";
}
var Bj = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Rj,
	getDocumentElement: di,
	getClippingRect: jj,
	getOffsetParent: C1,
	getElementRects: Uj,
	getClientRects: Nj,
	getDimensions: qj,
	getScale: $o,
	isElement: jr,
	isRTL: Vj,
};
function T1(e, n) {
	return e.x === n.x && e.y === n.y && e.width === n.width && e.height === n.height;
}
function Pj(e, n, i) {
	let o = null,
		u;
	const l = di(e);
	function f() {
		var p;
		(clearTimeout(u), (p = o) == null || p.disconnect(), (o = null));
	}
	function h(p, b) {
		(p === void 0 && (p = !1), b === void 0 && (b = 1), f());
		const y = e.getBoundingClientRect(),
			{ left: w, top: E, width: T, height: x } = y;
		if ((p || n(), !T || !x)) return;
		const z = _c(E),
			j = _c(l.clientWidth - (w + T)),
			A = _c(l.clientHeight - (E + x)),
			q = _c(w),
			N = { rootMargin: -z + "px " + -j + "px " + -A + "px " + -q + "px", threshold: ui(0, Qi(1, b)) || 1 };
		let I = !0;
		function O(L) {
			const $ = L[0].intersectionRatio;
			if (!T1(y, e.getBoundingClientRect())) return h();
			if ($ !== b) {
				if (!I) return h();
				$
					? h(!1, $)
					: (u = setTimeout(() => {
							h(!1, 1e-7);
						}, 1e3));
			}
			I = !1;
		}
		try {
			o = new IntersectionObserver(O, { ...N, root: l.ownerDocument });
		} catch {
			o = new IntersectionObserver(O, N);
		}
		o.observe(e);
	}
	const m = Dn(e),
		g = () => h(i);
	return (
		m.addEventListener("resize", g),
		h(!0),
		() => {
			(m.removeEventListener("resize", g), f());
		}
	);
}
function $j(e, n, i, o) {
	o === void 0 && (o = {});
	const {
			ancestorScroll: u = !0,
			ancestorResize: l = !0,
			elementResize: f = typeof ResizeObserver == "function",
			layoutShift: h = typeof IntersectionObserver == "function",
			animationFrame: m = !1,
		} = o,
		g = Yg(e),
		p = u || l ? [...(g ? Su(g) : []), ...(n ? Su(n) : [])] : [];
	p.forEach((z) => {
		(u && z.addEventListener("scroll", i), l && z.addEventListener("resize", i));
	});
	const b = g && h ? Pj(g, i, l) : null;
	let y = -1,
		w = null;
	f &&
		((w = new ResizeObserver((z) => {
			let [j] = z;
			(j &&
				j.target === g &&
				w &&
				n &&
				(w.unobserve(n),
				cancelAnimationFrame(y),
				(y = requestAnimationFrame(() => {
					var A;
					(A = w) == null || A.observe(n);
				}))),
				i());
		})),
		g && !m && w.observe(g),
		n && w.observe(n));
	let E,
		T = m ? Va(e) : null;
	m && x();
	function x() {
		const z = Va(e);
		(T && !T1(T, z) && i(), (T = z), (E = requestAnimationFrame(x)));
	}
	return (
		i(),
		() => {
			var z;
			(p.forEach((j) => {
				(u && j.removeEventListener("scroll", i), l && j.removeEventListener("resize", i));
			}),
				b?.(),
				(z = w) == null || z.disconnect(),
				(w = null),
				m && cancelAnimationFrame(E));
		}
	);
}
var Hj = bj,
	Zj = Sj,
	Fj = yj,
	Qj = Ej,
	Yj = vj,
	Kj = wj,
	Gj = (e, n, i) => {
		const o = new Map(),
			u = i ?? {},
			l = { ...Bj, ...u.platform, _c: o };
		return gj(e, n, { ...u, platform: l });
	},
	Xj = "div",
	Ws = new WeakMap();
function rw(e = 0, n = 0, i = 0, o = 0) {
	if (typeof DOMRect == "function") return new DOMRect(e, n, i, o);
	const u = { x: e, y: n, width: i, height: o, top: n, right: e + i, bottom: n + o, left: e };
	return { ...u, toJSON: () => u };
}
function Jj(e) {
	if (!e) return rw();
	const { x: n, y: i, width: o, height: u } = e;
	return rw(n, i, o, u);
}
function Wj(e, n) {
	return {
		contextElement: e || void 0,
		getBoundingClientRect: () => {
			const i = e,
				o = n?.(i);
			return o || !i ? Jj(o) : i.getBoundingClientRect();
		},
	};
}
function e4(e) {
	return /^(?:top|bottom|left|right)(?:-(?:start|end))?$/.test(e);
}
function iw(e) {
	const n = window.devicePixelRatio || 1;
	return Math.round(e * n) / n;
}
function t4(e) {
	return typeof e == "number" ? e : Math.max(e.left ?? 0, e.right ?? 0);
}
function n4(e, n) {
	return Hj(({ placement: i }) => {
		const o = (e?.clientHeight || 0) / 2,
			u = typeof n.gutter == "number" ? n.gutter + o : (n.gutter ?? o);
		return { crossAxis: i.split("-")[1] ? void 0 : n.shift, mainAxis: u, alignmentAxis: n.shift };
	});
}
function r4(e) {
	if (e.flip === !1) return;
	const n = typeof e.flip == "string" ? e.flip.split(" ") : void 0;
	return (Zt(!n || n.every(e4), !1), Fj({ padding: e.overflowPadding, fallbackPlacements: n }));
}
function i4(e) {
	if (!(!e.slide && !e.overlap))
		return Zj({ mainAxis: e.slide, crossAxis: e.overlap, padding: e.overflowPadding, limiter: Kj() });
}
function a4(e, n) {
	return Qj({
		padding: e.overflowPadding,
		apply({ elements: i, availableWidth: o, availableHeight: u, rects: l }) {
			if (n?.()) return;
			const f = i.floating,
				h = Math.round(l.reference.width);
			((o = Math.floor(o)),
				(u = Math.floor(u)),
				f.style.setProperty("--popover-anchor-width", `${h}px`),
				f.style.setProperty("--popover-available-width", `${o}px`),
				f.style.setProperty("--popover-available-height", `${u}px`),
				e.sameWidth && (f.style.width = `${h}px`),
				e.fitViewport && ((f.style.maxWidth = `${o}px`), (f.style.maxHeight = `${u}px`)));
		},
	});
}
function o4(e, n) {
	if (e) return Yj({ element: e, padding: n.arrowPadding });
}
var Kg = We(function ({
		store: n,
		modal: i = !1,
		portal: o = i,
		preserveTabOrder: u = !0,
		autoFocusOnShow: l = !0,
		wrapperProps: f,
		fixed: h = !1,
		flip: m = !0,
		shift: g = 0,
		slide: p = !0,
		overlap: b = !1,
		sameWidth: y = !1,
		fitViewport: w = !1,
		gutter: E,
		arrowPadding: T = 4,
		overflowPadding: x = 8,
		getAnchorRect: z,
		updatePosition: j,
		...A
	}) {
		const q = Bg();
		((n = n || q), Zt(n, !1));
		const N = pe(n, "arrowElement"),
			I = pe(n, "anchorElement"),
			O = u && o && !i,
			L = pe(n, O ? ["disclosureElement"] : [], (ce) => (O ? ce.disclosureElement : null)),
			$ = pe(n, "popoverElement"),
			ne = pe(n, "unstable_placing"),
			M = pe(n, "contentElement"),
			R = pe(n, "placement"),
			P = pe(n, "mounted"),
			Z = pe(n, "rendered"),
			G = (0, _.useRef)(null),
			V = (0, _.useRef)(null),
			ee = !!$ && V.current === $,
			re = !ne || ee,
			U = ut(l),
			te = Ae((ce) => {
				const ve = U(ce);
				return (n?.getState().unstable_placing || (V.current = $), ve);
			});
		Ne(
			() =>
				nt(n, ["open"], () => {
					V.current = null;
				}),
			[n],
		);
		const { portalRef: Y, domReady: ue } = Ag(o, A.portalRef),
			xe = Ae(z),
			me = Ae(j),
			k = !!j,
			ae = typeof x == "number" ? x : (x.top ?? 0),
			W = typeof x == "number" ? x : (x.right ?? 0),
			fe = typeof x == "number" ? x : (x.bottom ?? 0),
			Ee = typeof x == "number" ? x : (x.left ?? 0),
			_e = !P && Nu(P, A.hidden, A.alwaysVisible);
		(Ne(() => {
			if ((P && n?.setState("unstable_placing", !0), !$?.isConnected)) return;
			const ce = { top: ae, right: W, bottom: fe, left: Ee };
			if (($.style.setProperty("--popover-overflow-padding", `${t4(ce)}px`), _e && !k)) return;
			const ve = Wj(I, xe);
			let Ge = !1,
				ct = !1;
			const mt = () => !!(Ge || !$.isConnected),
				Et = async () => {
					if (mt() || !P) return;
					N || (G.current = G.current || document.createElement("div"));
					const Qe = N || G.current,
						dn = [
							n4(Qe, { gutter: E, shift: g }),
							r4({ flip: m, overflowPadding: ce }),
							i4({ slide: p, shift: g, overlap: b, overflowPadding: ce }),
							o4(Qe, { arrowPadding: T }),
							a4({ sameWidth: y, fitViewport: w, overflowPadding: ce }, mt),
						],
						At = await Gj(ve, $, { placement: R, strategy: h ? "fixed" : "absolute", middleware: dn });
					if (mt()) return;
					n?.setState("currentPlacement", At.placement);
					const Fn = iw(At.x),
						Qn = iw(At.y);
					if (
						(Object.assign($.style, { top: "0", left: "0", transform: `translate3d(${Fn}px,${Qn}px,0)` }),
						(ct = !0),
						Qe && At.middlewareData.arrow)
					) {
						const { x: _t, y: qt } = At.middlewareData.arrow,
							hn = Pg(At.placement),
							Qt = Qe.clientWidth / 2,
							ge = Qe.clientHeight / 2,
							Te = _t != null ? _t + Qt : -Qt,
							pt = qt != null ? qt + ge : -ge;
						($.style.setProperty(
							"--popover-transform-origin",
							{
								top: `${Te}px calc(100% + ${ge}px)`,
								bottom: `${Te}px ${-ge}px`,
								left: `calc(100% + ${Qt}px) ${pt}px`,
								right: `${-Qt}px ${pt}px`,
							}[hn],
						),
							Object.assign(Qe.style, {
								left: _t != null ? `${_t}px` : "",
								top: qt != null ? `${qt}px` : "",
								right: "",
								bottom: "",
								[hn]: "100%",
							}));
					}
				},
				Ue = $j(
					ve,
					$,
					async () => {
						if (!mt()) {
							try {
								k ? await me({ updatePosition: Et }) : await Et();
							} catch (Qe) {
								throw (ct && !mt() && n?.setState("unstable_placing", !1), Qe);
							}
							mt() || n?.setState("unstable_placing", !1);
						}
					},
					{ elementResize: typeof ResizeObserver == "function" },
				);
			return () => {
				((Ge = !0), Ue());
			};
		}, [n, Z, $, N, I, R, P, _e, ue, h, m, g, p, b, y, w, E, T, ae, W, fe, Ee, xe, k, me]),
			Ne(() => {
				if (!P || !ue || !$?.isConnected || !M?.isConnected) return;
				const ce = () => {
					$.style.zIndex = getComputedStyle(M).zIndex;
				};
				ce();
				let ve = requestAnimationFrame(() => {
					ve = requestAnimationFrame(ce);
				});
				return () => cancelAnimationFrame(ve);
			}, [P, ue, $, M]),
			Ne(() => {
				if (!n) return;
				const ce = n;
				Ws.set(ce, (Ws.get(ce) ?? 0) + 1);
				const ve = nt(ce, ["mounted"], (Ge) => {
					ce.setState("unstable_placing", Ge.mounted);
				});
				return () => {
					(ve(),
						Ws.set(ce, (Ws.get(ce) ?? 1) - 1),
						queueMicrotask(() => {
							Ws.get(ce) || ce.setState("unstable_placing", !1);
						}));
				};
			}, [n]));
		const Ce = h ? "fixed" : "absolute";
		return (
			(A = Ht(
				A,
				(ce) =>
					(0, S.jsx)("div", {
						...f,
						style: { position: Ce, top: 0, left: 0, width: "max-content", ...f?.style },
						ref: n?.setPopoverElement,
						children: ce,
					}),
				[n, Ce, f],
			)),
			(A = Ht(A, (ce) => (0, S.jsx)(bf, { value: n, children: ce }), [n])),
			(A = { "data-placing": ne || void 0, ...A, style: { position: "relative", ...A.style } }),
			(A = h1({
				store: n,
				modal: i,
				portal: o,
				preserveTabOrder: u,
				preserveTabOrderAnchor: L || I,
				autoFocusOnShow: re && !!l && te,
				...A,
				portalRef: Y,
				unstable_wrapperElement: $,
			})),
			A
		);
	}),
	xL = Mu(
		Fe(function (n) {
			const i = Kg(n);
			return Je(Xj, i);
		}),
		Bg,
	),
	zu = Ur([g1], [bf]),
	OL = zu.useContext,
	AL = zu.useScopedContext,
	x1 = zu.useProviderContext,
	s4 = zu.ContextProvider,
	O1 = zu.ScopedContextProvider;
function A1(e) {
	return [e.clientX, e.clientY];
}
function u4(e, n) {
	const [i, o] = e;
	let u = !1;
	const l = n.length;
	for (let f = l, h = 0, m = f - 1; h < f; m = h++) {
		const g = n[h],
			p = n[m],
			b = n[m === 0 ? f - 1 : m - 1];
		if (g == null || p == null || b == null) return !1;
		const [y, w] = g,
			[E, T] = p,
			[, x] = b,
			z = (w - T) * (i - y) - (y - E) * (o - w);
		if (T < w) {
			if (o >= T && o < w) {
				if (z === 0) return !0;
				z > 0 && (o === T ? o > x && (u = !u) : (u = !u));
			}
		} else if (w < T) {
			if (o > w && o <= T) {
				if (z === 0) return !0;
				z < 0 && (o === T ? o < x && (u = !u) : (u = !u));
			}
		} else if (o === w && ((i >= E && i <= y) || (i >= y && i <= E))) return !0;
	}
	return u;
}
function l4(e, n) {
	const { top: i, right: o, bottom: u, left: l } = n,
		[f, h] = e;
	return [f < l ? "left" : f > o ? "right" : null, h < i ? "top" : h > u ? "bottom" : null];
}
function c4(e, n) {
	const i = e.getBoundingClientRect(),
		{ top: o, right: u, bottom: l, left: f } = i,
		[h, m] = l4(n, i),
		g = [n];
	return (
		h
			? (m !== "top" && g.push([h === "left" ? f : u, o]),
				g.push([h === "left" ? u : f, o]),
				g.push([h === "left" ? u : f, l]),
				m !== "bottom" && g.push([h === "left" ? f : u, l]))
			: m === "top"
				? (g.push([f, o]), g.push([f, l]), g.push([u, l]), g.push([u, o]))
				: (g.push([f, l]), g.push([f, o]), g.push([u, o]), g.push([u, l])),
		g
	);
}
function R1({ hideOnEscape: e, onClose: n, onEscapeClose: i }) {
	const o = (0, _.useRef)(null);
	return {
		hideOnEscape: Ae((u) => {
			if (bg(e, u)) return !1;
			const l = {};
			return (
				(o.current = l),
				setTimeout(() => {
					o.current === l && (o.current = null);
				}),
				!0
			);
		}),
		onClose: Ae((u) => {
			const l = o.current;
			((o.current = null), n?.(u), !u.defaultPrevented && l && i());
		}),
	};
}
var f4 = "div";
function d4(e, n, i, o) {
	return !!(Hi(n) || e.includes(n) || i.some((u) => u && e.includes(u)) || o?.some((u) => Hi(u) || e.includes(u)));
}
function aw({ event: e, element: n, enterPointRef: i, disablePointerEvents: o, refreshEnterPoint: u = !1 }) {
	const l = i.current;
	if (!l) return !1;
	const f = A1(e),
		h = c4(n, l);
	return u4(f, h) ? (u && (i.current = f), o(e) && (e.preventDefault(), e.stopPropagation()), !0) : !1;
}
function h4({ store: e, ...n }) {
	const [i, o] = (0, _.useState)(!1),
		u = pe(e, "mounted");
	(0, _.useEffect)(() => {
		u || o(!1);
	}, [u]);
	const l = n.onFocus,
		f = Ae((m) => {
			(l?.(m), !m.defaultPrevented && o(!0));
		}),
		h = (0, _.useRef)(null);
	return (
		(0, _.useEffect)(
			() =>
				nt(e, ["anchorElement"], (m) => {
					h.current = m.anchorElement;
				}),
			[e],
		),
		(n = { autoFocusOnHide: i, finalFocus: h, ...n, onFocus: f }),
		n
	);
}
var ow = (0, _.createContext)(null),
	N1 = We(function ({
		store: n,
		modal: i = !1,
		portal: o = i,
		hideOnEscape: u = !0,
		hideOnHoverOutside: l = !0,
		disablePointerEventsOnApproach: f = !!l,
		...h
	}) {
		const m = x1();
		((n = n || m), Zt(n, !1));
		const g = (0, _.useRef)(null),
			p = (0, _.useRef)([]),
			b = (0, _.useRef)(0),
			y = (0, _.useRef)(null),
			{ portalRef: w, domReady: E } = Ag(o, h.portalRef),
			T = Ng(),
			x = !!l,
			z = ut(l),
			j = !!f,
			A = ut(f),
			q = pe(n, "open"),
			N = pe(n, "mounted"),
			I = (0, _.useCallback)(() => {
				(window.clearTimeout(b.current), (b.current = 0));
			}, []);
		((0, _.useEffect)(() => {
			if (!E || !N || (!x && !j)) return;
			const R = g.current;
			return R
				? en(
						Wt(
							"mousemove",
							(Z) => {
								if (!n || !T()) return;
								const { anchorElement: G, disclosureElement: V, hideTimeout: ee, timeout: re } = n.getState(),
									U = Z.composedPath(),
									te = [G, V],
									Y = te.find((ue) => ue && U.includes(ue));
								if (d4(U, R, te, p.current)) {
									((y.current = Y ? A1(Z) : null), I());
									return;
								}
								b.current ||
									aw({ event: Z, element: R, enterPointRef: y, disablePointerEvents: A, refreshEnterPoint: !0 }) ||
									(z(Z) &&
										(b.current = window.setTimeout(() => {
											((b.current = 0), n?.hide());
										}, ee ?? re)));
							},
							!0,
						),
						I,
					)
				: void 0;
		}, [n, T, E, N, x, j, p, I, A, z]),
			(0, _.useEffect)(() => {
				if (!E || !N || !j) return;
				const R = (P) => {
					const Z = g.current;
					Z && aw({ event: P, element: Z, enterPointRef: y, disablePointerEvents: A });
				};
				return en(Wt("mouseenter", R, !0), Wt("mouseover", R, !0), Wt("mouseout", R, !0), Wt("mouseleave", R, !0));
			}, [E, N, j, A]),
			(0, _.useEffect)(() => {
				E && (q || n?.setAutoFocusOnShow(!1));
			}, [n, E, q]));
		const O = yu(q);
		(0, _.useEffect)(() => {
			if (E)
				return () => {
					O.current || n?.setAutoFocusOnShow(!1);
				};
		}, [n, E]);
		const L = (0, _.useContext)(ow);
		Ne(() => {
			if (i || !o || !N || !E) return;
			const R = g.current;
			if (R) return L?.(R);
		}, [i, o, N, E, L]);
		const $ = (0, _.useCallback)(
			(R) => {
				(I(), (p.current = [...p.current, R]));
				const P = L?.(R);
				return () => {
					(I(), (p.current = p.current.filter((Z) => Z !== R)), P?.());
				};
			},
			[I, L],
		);
		((h = Ht(h, (R) => (0, S.jsx)(O1, { value: n, children: (0, S.jsx)(ow.Provider, { value: $, children: R }) }), [
			n,
			$,
		])),
			(h = { ...h, ref: jt(g, h.ref) }),
			(h = h4({ store: n, ...h })));
		const ne = pe(n, ["autoFocusOnShow"], (R) => i || R.autoFocusOnShow),
			M = R1({
				hideOnEscape: u,
				onClose: h.onClose,
				onEscapeClose() {
					requestAnimationFrame(() => {
						requestAnimationFrame(() => {
							n?.getState().open && n.hide();
						});
					});
				},
			});
		return (
			(h = Kg({
				store: n,
				modal: i,
				portal: o,
				autoFocusOnShow: ne,
				...h,
				portalRef: w,
				hideOnEscape: M.hideOnEscape,
				onClose: M.onClose,
			})),
			h
		);
	}),
	RL = Mu(
		Fe(function (n) {
			const i = N1(n);
			return Je(f4, i);
		}),
		x1,
	),
	Iu = Ur(),
	m4 = Iu.useContext,
	NL = Iu.useScopedContext,
	ML = Iu.useProviderContext,
	g4 = Iu.ContextProvider,
	v4 = Iu.ScopedContextProvider,
	ku = Ur([g4], [v4]),
	DL = ku.useContext,
	Tf = ku.useScopedContext,
	y4 = ku.useProviderContext,
	xf = ku.ContextProvider,
	ju = ku.ScopedContextProvider,
	p4 = (0, _.createContext)(void 0),
	b4 = (0, _.createContext)(void 0),
	qu = Ur([xf], [ju]),
	S4 = qu.useContext,
	w4 = qu.useScopedContext,
	zL = qu.useProviderContext,
	IL = qu.ContextProvider,
	kL = qu.ScopedContextProvider,
	Lu = Ur([xf, s4], [ju, O1]),
	M1 = Lu.useContext,
	E4 = Lu.useScopedContext,
	Of = Lu.useProviderContext,
	D1 = Lu.ContextProvider,
	_4 = Lu.ScopedContextProvider,
	jL = (0, _.createContext)(void 0),
	z1 = (0, _.createContext)(!1),
	C4 = new WeakMap();
function T4(e) {
	const n = [];
	let i = e.element.parentElement;
	for (; i;) {
		const o = C4.get(i)?.(e);
		(o && n.push(o), (i = i.parentElement));
	}
	return () => {
		for (const o of n) o();
	};
}
function x4(e) {
	const n = e.find((u) => !!u.element),
		i = [...e].reverse().find((u) => !!u.element)?.element;
	let o = n?.element?.parentElement;
	if (!i) return Ke(o).body;
	for (; o;) {
		if (o.contains(i)) return o;
		o = o.parentElement;
	}
	return Ke(o).body;
}
function O4(e) {
	return e?.__unstablePrivateStore;
}
var ef = 64;
function sw(e, n) {
	if (e.length < ef) {
		n.ids && ((n.items = void 0), (n.ids = void 0));
		return;
	}
	if (n.items === e) return n.ids;
	const i = new Set();
	for (const o of e) i.add(o.id);
	return ((n.items = e), (n.ids = i), i);
}
function Tm(e, n, i) {
	if (e.length < ef) {
		n.ids && ((n.items = void 0), (n.ids = void 0));
		return;
	}
	if (!i) {
		i = new Set();
		for (const o of e) i.add(o.id);
	}
	((n.items = e), (n.ids = i));
}
function A4(e = {}) {
	e.store;
	const n = e.store?.getState(),
		i = ke(e.items, n?.items, e.defaultItems, []),
		o = O4(e.store),
		u = o?.__unstableCollectionLookup ?? {
			controlledItems: new Map(i.map((j) => [j.id, j])),
			registeredItems: new Map(),
			controlledItemsSource: i,
			propagatedItems: i,
		},
		{ controlledItems: l, registeredItems: f } = u,
		h = {},
		m = {},
		g = { items: i, renderedItems: ke(n?.renderedItems, []) },
		p = or(g, e.store),
		b = Object.assign(or({ items: i, renderedItems: g.renderedItems }, o), { __unstableCollectionLookup: u }),
		y = (j) => {
			const A = W2(j, (q) => q.element);
			(b.setState("renderedItems", A), p.setState("renderedItems", A));
		},
		w = (j) => {
			if (j !== u.controlledItemsSource) {
				((u.controlledItemsSource = j), l.clear());
				for (const A of j) l.set(A.id, A);
			}
		},
		E = (j, A) => {
			if (j !== "items") {
				p.setState(j, A);
				return;
			}
			p.setState("items", (q) => {
				const N = lf(A, q);
				return N === q ? q : ((u.propagatedItems = N), w(N), N);
			});
		};
	(yt(p, () => kg(b)),
		o ||
			(fi(p, ["items"], ({ items: j }) => {
				j !== u.propagatedItems && ((u.propagatedItems = j), w(j));
			}),
			yt(b, () =>
				pu(b, ["items"], ({ items: j }) => {
					((u.propagatedItems = j), p.setState("items", j));
				}),
			)),
		yt(b, () =>
			pu(b, ["renderedItems"], (j) => {
				if (
					(j.renderedItems !== p.getState().renderedItems && y(j.renderedItems),
					typeof IntersectionObserver != "function")
				)
					return;
				let A = !0,
					q = 0;
				const N = () => {
						if (A) {
							A = !1;
							return;
						}
						(cancelAnimationFrame(q), (q = requestAnimationFrame(() => y(j.renderedItems))));
					},
					I = x4(j.renderedItems),
					O = new IntersectionObserver(N, { root: I });
				for (const L of j.renderedItems) L.element && O.observe(L.element);
				return () => {
					(cancelAnimationFrame(q), O.disconnect());
				};
			}),
		));
	const T = (j, A, q) => {
			const N = q?.registeredItems,
				I = q?.controlledItems;
			return (O) => {
				const L = N?.get(O.id),
					$ = !!L || !!I?.has(O.id);
				let ne;
				return (
					b.setState(j, (R) => {
						const P = A.ids || (R.length >= ef && !$) ? sw(R, A) : void 0,
							Z = P && !P.has(O.id) ? -1 : R.findIndex(({ id: V }) => V === O.id),
							G = R.slice();
						if (Z !== -1) {
							ne = R[Z];
							const V = { ...ne, ...O };
							((G[Z] = V), N?.set(O.id, V));
						} else (G.push(O), N?.set(O.id, O), P?.add(O.id));
						return ((A.ids || (Z === -1 && G.length >= ef)) && Tm(G, A, P), G);
					}),
					() => {
						(N && (L ? N.set(O.id, L) : N.delete(O.id)),
							b.setState(j, (R) => {
								const P = A.ids ? sw(R, A) : void 0;
								if (!ne) {
									const V = R.filter(({ id: ee }) => ee !== O.id);
									return (P?.delete(O.id), A.ids && Tm(V, A, P), V);
								}
								const Z = R.findIndex(({ id: V }) => V === O.id);
								if (Z === -1) return R;
								const G = R.slice();
								return ((G[Z] = ne), A.ids && Tm(G, A, P), G);
							}));
					}
				);
			};
		},
		x = T("items", h, u),
		z = T("renderedItems", m);
	return {
		...p,
		setState: E,
		registerItem: x,
		renderItem: (j) => en(x(j), z(j)),
		item: (j) => (j ? (f.size ? (f.get(j) ?? l.get(j) ?? null) : (l.get(j) ?? null)) : null),
		__unstablePrivateStore: b,
	};
}
var R4 = { id: null };
function ii(e, n) {
	return e.find((i) => (n ? !i.disabled && i.id !== n : !i.disabled));
}
function N4(e) {
	for (let n = e.length - 1; n >= 0; n -= 1) {
		const i = e[n];
		if (i && !i.disabled) return i;
	}
}
function M4(e, n) {
	return e.filter((i) => (n ? !i.disabled && i.id !== n : !i.disabled));
}
function uw(e, n) {
	return e.filter((i) => i.rowId === n);
}
function lw({ items: e, fromIndex: n, step: i, rowId: o, excludeId: u }) {
	for (let l = n; l >= 0 && l < e.length; l += i) {
		const f = e[l];
		if (!f || f.rowId !== o || f.disabled) continue;
		const h = f.id;
		if (!(u != null && h === u)) return h;
	}
}
function I1(e, n, i = !1) {
	const o = e.findIndex((u) => u.id === n);
	return [...e.slice(o + 1), ...(i ? [R4] : []), ...e.slice(0, o)];
}
var D4 = 48,
	z4 = 4;
function I4(e) {
	const n = [];
	let i, o;
	for (const u of e) {
		const l = u.rowId;
		if (i && o === l) {
			i.push(u);
			continue;
		}
		const f = n.find((h) => h[0]?.rowId === l);
		(f ? (f.push(u), (i = f)) : ((i = [u]), n.push(i)), (o = l));
	}
	return n;
}
function k4(e) {
	const n = e[0];
	if (!n) return [];
	let i = 1;
	for (; i < e.length && e[i]?.rowId === n.rowId;) i += 1;
	const o = e.slice(0, i);
	if (i === e.length) return [o];
	const u = [o];
	let l;
	for (; i < e.length; i += 1) {
		const f = e[i];
		if (!f) continue;
		const h = l ? l.get(f.rowId) : u.find((g) => g[0]?.rowId === f.rowId);
		if (h) {
			h.push(f);
			continue;
		}
		const m = [f];
		(u.push(m), l ? l.set(f.rowId, m) : u.length === z4 && (l = new Map(u.map((g) => [g[0]?.rowId, g]))));
	}
	return u;
}
function Gg(e) {
	return e.length >= D4 ? k4(e) : I4(e);
}
function k1(e) {
	let n = 0;
	for (const { length: i } of e) i > n && (n = i);
	return n;
}
function j4(e) {
	return { id: "__EMPTY_ITEM__", disabled: !0, rowId: e };
}
function q4(e, n, i) {
	const o = k1(e);
	for (const u of e)
		for (let l = 0; l < o; l += 1) {
			const f = u[l];
			if (!f || (i && f.disabled)) {
				const h = l === 0 && i ? ii(u) : u[l - 1];
				u[l] = h && n !== h.id && i ? h : j4(h?.rowId);
			}
		}
	return e;
}
function L4(e) {
	const n = Gg(e),
		i = k1(n),
		o = [];
	for (let u = 0; u < i; u += 1)
		for (const l of n) {
			const f = l[u];
			f && o.push({ ...f, rowId: f.rowId ? `${u}` : void 0 });
		}
	return o;
}
function j1(e = {}) {
	const n = e.store?.getState(),
		i = A4(e),
		o = ke(e.activeId, n?.activeId, e.defaultActiveId),
		u = ke(n?.compositeElement, n?.baseElement, null),
		l = ke(
			e.compositeElementInFocusOrder,
			e.includesBaseElement,
			n?.compositeElementInFocusOrder,
			n?.includesBaseElement,
			o === null,
		),
		f = {
			...i.getState(),
			id: ke(e.id, n?.id) ?? `id-${Math.random().toString(36).slice(2, 8)}`,
			activeId: o,
			compositeElement: u,
			baseElement: u,
			compositeElementInFocusOrder: l,
			includesBaseElement: l,
			moves: ke(n?.moves, 0),
			orientation: ke(e.orientation, n?.orientation, "both"),
			rtl: ke(e.rtl, n?.rtl, !1),
			virtualFocus: ke(e.virtualFocus, n?.virtualFocus, !1),
			focusLoop: ke(e.focusLoop, n?.focusLoop, !1),
			focusWrap: ke(e.focusWrap, n?.focusWrap, !1),
			focusShift: ke(e.focusShift, n?.focusShift, !1),
		},
		h = or(f, i, e.store);
	(yt(h, () =>
		en(
			nt(h, ["compositeElement"], (p) => {
				h.setState("baseElement", p.compositeElement);
			}),
			nt(h, ["baseElement"], (p) => {
				h.setState("compositeElement", p.baseElement);
			}),
			nt(h, ["compositeElementInFocusOrder"], (p) => {
				h.setState("includesBaseElement", p.compositeElementInFocusOrder);
			}),
			nt(h, ["includesBaseElement"], (p) => {
				h.setState("compositeElementInFocusOrder", p.includesBaseElement);
			}),
		),
	),
		yt(h, () =>
			nt(h, ["renderedItems", "activeId"], (p) => {
				h.setState("activeId", (b) => (b !== void 0 ? b : ii(p.renderedItems)?.id));
			}),
		));
	const m = (p = "next", b = {}) => {
			const y = h.getState(),
				w = ke(b.compositeElementInFocusOrder, b.includesBaseElement, y.compositeElementInFocusOrder),
				{
					skip: E = 0,
					activeId: T = y.activeId,
					focusShift: x = y.focusShift,
					focusLoop: z = y.focusLoop,
					focusWrap: j = y.focusWrap,
					renderedItems: A = y.renderedItems,
					rtl: q = y.rtl,
				} = b,
				N = p === "up" || p === "down",
				I = p === "next" || p === "down",
				O = I ? q && !N : !q || N,
				L = x && !E;
			if (!E && !j && !w && T != null && (!N || (!L && !A.some((U) => U.rowId != null)))) {
				let U = -1;
				if (A === y.renderedItems) {
					const Y = A[0];
					if (Y && i.item(Y.id) === Y) {
						const ue = i.item(T);
						ue?.id === T && (U = A.indexOf(ue));
					}
				}
				U === -1 && (U = A.findIndex((Y) => Y.id === T));
				const te = A[U];
				if (te) {
					const Y = O ? -1 : 1,
						ue = lw({ items: A, fromIndex: U + Y, step: Y, rowId: te.rowId, excludeId: T });
					return ue !== void 0
						? ue
						: z && (N ? z !== "horizontal" : z !== "vertical")
							? lw({ items: A, fromIndex: Y === 1 ? 0 : A.length - 1, step: Y, rowId: te.rowId, excludeId: T })
							: void 0;
				}
			}
			let $ = N ? i_(q4(Gg(A), T, L)) : A;
			if ((($ = O ? a_($) : $), ($ = N ? L4($) : $), T == null)) return ii($)?.id;
			const ne = $.find((U) => U.id === T);
			if (!ne) return ii($)?.id;
			const M = $.some((U) => U.rowId),
				R = $.indexOf(ne),
				P = $.slice(R + 1),
				Z = uw(P, ne.rowId);
			if (E) {
				const U = M4(Z, T);
				return (U.slice(E)[0] || U[U.length - 1])?.id;
			}
			const G = z && (N ? z !== "horizontal" : z !== "vertical"),
				V = M && j && (N ? j !== "horizontal" : j !== "vertical"),
				ee = I ? (!M || N) && G && w : N ? w : !1;
			if (G) return ii(I1(V && !ee ? $ : uw($, ne.rowId), T, ee), T)?.id;
			if (V) {
				const U = ii(ee ? Z : P, T);
				return ee ? U?.id || null : U?.id;
			}
			const re = ii(Z, T);
			return !re && ee ? null : re?.id;
		},
		g = (p, b) => (typeof b == "number" ? m(p, { skip: b }) : m(p, b));
	return {
		...i,
		...h,
		setCompositeElement: (p) => h.setState("compositeElement", p),
		setBaseElement: (p) => h.setState("compositeElement", p),
		setActiveId: (p) => h.setState("activeId", p),
		move: (p) => {
			p !== void 0 && (h.setState("activeId", p), h.setState("moves", (b) => b + 1));
		},
		first: () => ii(h.getState().renderedItems)?.id,
		last: () => N4(h.getState().renderedItems)?.id,
		next: (p) => g("next", p),
		previous: (p) => g("previous", p),
		down: (p) => g("down", p),
		up: (p) => g("up", p),
	};
}
var U4 = I1,
	V4 = ii,
	B4 = Gg,
	tf = new WeakSet();
function P4(e) {
	Zn(e) === e && (tf.add(e), queueMicrotask(() => tf.delete(e)));
}
function $4(e) {
	tf.delete(e);
}
function H4(e, n) {
	const { virtualFocus: i, compositeElement: o } = e.getState();
	if (!i || !o || !yr(o)) {
		n();
		return;
	}
	const u = o.scrollLeft,
		l = o.scrollTop;
	(n(), (o.scrollLeft = u), (o.scrollTop = l));
}
function q1(e) {
	const n = e.getState();
	return "contentElement" in n ? n.contentElement : null;
}
function L1(e) {
	const { compositeElement: n } = e.getState(),
		i = qa(n);
	return i ? (n?.contains(i) || $i(e, i) ? !0 : !!q1(e)?.contains(i)) : !1;
}
function Z4({
	store: e,
	id: n,
	focus: i,
	markedOnly: o,
	requireFocus: u,
	focusOwner: l,
	scrollIntoView: f,
	onConsume: h,
}) {
	let m = null,
		g,
		p = !1,
		b = !1,
		y = !1,
		w = !1,
		E = !1;
	const T = e.getState().compositeElement,
		x = qa(T),
		z = u ? l || x : null,
		j = !!T?.contains(x),
		A = (G) => {
			if (!z) return !0;
			const V = qa(z);
			return V === z || V === G ? !0 : L1(e);
		},
		q = (G) => {
			if ("mounted" in G) {
				if (G.mounted) w = !0;
				else if (w) return !0;
			}
			if ("open" in G) {
				if (G.open) E = !0;
				else if (E) return !0;
			}
			return n != null && G.activeId != null && G.activeId !== n;
		},
		N = (G, V) => {
			if (!("open" in G) || G.open) return !1;
			const ee = q1(e);
			if (!ee?.contains(V)) return !1;
			const { compositeElement: re } = G;
			return !re || ee.contains(re) ? !1 : Zm(V);
		},
		I = (G) => {
			const V = Ra(e, g ?? (n === void 0 ? G.activeId : n));
			return V?.element?.isConnected ? ((g = V.id), V.element) : null;
		};
	let O, L, $;
	const ne = () => {
		((y = !0), O?.(), L?.(), $?.());
	};
	let M = !1;
	const R = () => {
			M || ((M = !0), h?.());
		},
		P = () => {
			if ((L?.(), !y)) return (R(), ne());
		},
		Z = () => {
			if (y) return;
			const G = e.getState();
			if (q(G)) return P();
			let V = !1;
			if (m) {
				if (!m.isConnected && ((V = p && !b && Zn(m) === Ke(m).body), (m = I(G)), !m)) return P();
			} else if (((m = I(G)), !m)) return;
			if (V) p = !1;
			else if (!A(m)) return P();
			const ee = i && j && N(G, m);
			if (ee) {
				const { activeId: U } = G;
				if (U != null && U !== g) return P();
			}
			if (i && !p && !ee) {
				((p = !0), R(), (b = !1));
				const U = m;
				O?.();
				const te = () => {
						b = !tf.has(U);
					},
					Y = () => {
						b = !1;
					};
				if (
					(U.addEventListener("blur", te),
					U.addEventListener("focus", Y),
					(O = () => {
						(U.removeEventListener("blur", te), U.removeEventListener("focus", Y));
					}),
					H4(e, () => {
						U.focus({ preventScroll: !0 });
					}),
					y)
				)
					return;
			}
			if (o && !m.hasAttribute("data-autofocus")) return ee ? void 0 : P();
			if (!Zm(m) || ("unstable_placing" in G && G.unstable_placing)) return;
			ee || P();
			const re = m;
			if (
				(L?.(),
				(L = T4({
					element: re,
					isCurrent: () => {
						const U = e.getState();
						return q(U) || U.activeId !== g ? !1 : A(re);
					},
				})),
				f)
			) {
				f(m);
				return;
			}
			m.scrollIntoView({ block: "nearest", inline: "nearest" });
		};
	return (
		($ = fi(e, ["activeId", "items", "mounted", "open", "unstable_placing"], Z)),
		Z(),
		Object.assign(ne, { settle: P })
	);
}
function U1(e) {
	const n = (0, _.useRef)(null),
		i = (0, _.useRef)(e),
		o = (0, _.useCallback)(() => {
			(n.current?.(), (n.current = null));
		}, []),
		u = (0, _.useCallback)(
			(l) => {
				if (!e || i.current !== e) return;
				(n.current?.settle(), (n.current = null));
				const f = Z4({ store: e, ...l });
				return ((n.current = f), f);
			},
			[e],
		);
	return (
		Ne(
			() => (
				(i.current = e),
				() => {
					((i.current = void 0), o());
				}
			),
			[e, o],
		),
		u
	);
}
function Ra(e, n) {
	return (n && e.item(n)) || null;
}
function F4(e, n = !1) {
	if (yr(e)) e.setSelectionRange(n ? e.value.length : 0, e.value.length);
	else if (e.isContentEditable) {
		const i = Ke(e).getSelection();
		(i?.selectAllChildren(e), n && i?.collapseToEnd());
	}
}
var Jm = Symbol("FOCUS_SILENTLY");
function Q4(e) {
	((e[Jm] = !0), e.focus({ preventScroll: !0 }));
}
function Y4(e) {
	const n = e[Jm];
	return (delete e[Jm], n);
}
function $i(e, n, i) {
	if (!n || n === i) return !1;
	const o = e.item(n.id);
	return !(!o || (i && o.element === i));
}
var K4 = Symbol("cancelled"),
	xm = new WeakMap();
function Jo(e, n) {
	const i = e.getState,
		o = xm.get(i);
	if (o) return o;
	const u = n?.getState();
	if (n && u && zn(u, "moves") && zn(u, "activeId")) {
		const f = Jo(n);
		return (xm.set(i, f), f);
	}
	const l = { consumedBy: null, targetId: e.getState().activeId };
	return (
		xm.set(i, l),
		nt(e, ["moves", "activeId"], (f, h) => {
			if (f.moves !== h.moves) {
				((l.consumedBy = null), (l.targetId = f.activeId));
				return;
			}
			f.activeId !== h.activeId && (l.targetId = K4);
		}),
		l
	);
}
var G4 = "div";
function X4(e) {
	return e.some((n) => !!n.rowId);
}
function J4(e) {
	const n = e.target;
	return n && !yr(n) ? !1 : e.key.length === 1 && !e.ctrlKey && !e.metaKey;
}
function W4(e) {
	return e.key === "Shift" || e.key === "Control" || e.key === "Alt" || e.key === "Meta";
}
function cw(e, n, i) {
	return Ae((o) => {
		if ((n?.(o), o.defaultPrevented || o.isPropagationStopped() || !cn(o) || W4(o) || J4(o))) return;
		const u = e.getState(),
			l = Ra(e, u.activeId)?.element;
		if (!l) return;
		const { view: f, ...h } = o;
		(l !== i?.current && l.focus({ preventScroll: !0 }),
			KI(l, o.nativeEvent, h) || o.preventDefault(),
			o.currentTarget.contains(l) && o.stopPropagation());
	});
}
function e3(e) {
	return V4(i_(a_(B4(e))));
}
function fw(e, n) {
	const { consumedBy: i } = Jo(e);
	return !i || i === n;
}
function dw(e, n, i) {
	e.getState().moves === i && (Jo(e).consumedBy = n);
}
var t3 = Tu(function ({ store: n, focusOnMove: i, previousElementRef: o, present: u, scrollIntoView: l }) {
		const f = pe(n, "moves"),
			h = pe(n, "compositeElement"),
			m = (0, _.useMemo)(() => ({}), [n.getState]);
		return (
			(0, _.useEffect)(() => {
				const g = Jo(n);
				if (!f || !i || !fw(n, m)) return;
				const { activeId: p } = n.getState();
				if (p != null && p === g.targetId)
					return u({ id: p, requireFocus: L1(n), focus: !0, scrollIntoView: l, onConsume: () => dw(n, m, f) });
			}, [n, f, i, h, u, l, m]),
			Ne(() => {
				const g = Jo(n);
				if (!f || !h || !fw(n, m)) return;
				const { activeId: p } = n.getState();
				if (p !== null || p !== g.targetId) return;
				dw(n, m, f);
				const b = o.current;
				((o.current = null),
					b && Uo(b, { relatedTarget: h }),
					ns(h) ||
						(ln(h) && h.scrollIntoView({ block: "nearest", inline: "nearest" }), h.focus({ preventScroll: !0 })));
			}, [n, f, h, o, m]),
			null
		);
	}),
	Xg = We(function ({
		store: n,
		composite: i = !0,
		focusOnMove: o = i,
		moveOnKeyPress: u = !0,
		unstable_scrollIntoView: l,
		...f
	}) {
		const h = y4();
		((n = n || h), Zt(n, !1));
		const m = (0, _.useRef)(null),
			g = (0, _.useRef)(null),
			p = U1(n),
			b = (0, _.useRef)(void 0);
		Ne(() => {
			if (!i) return;
			let M = null,
				R = !1,
				P = !1;
			const Z = () => {
					if (((R = !1), P)) return;
					const { activeId: ee, compositeElement: re } = n.getState(),
						U = !!re && re === m.current && qa(re) === re,
						te = n.item(ee)?.element,
						Y = U && te?.isConnected && te !== re ? te : null;
					M !== Y && (M?.removeAttribute("data-focus"), Y?.setAttribute("data-focus", "true"), (M = Y));
				},
				G = () => {
					R || ((R = !0), queueMicrotask(Z));
				};
			b.current = G;
			const V = fi(n, ["activeId", "items", "compositeElement"], G);
			return (
				G(),
				() => {
					((P = !0), (b.current = void 0), V(), M?.removeAttribute("data-focus"));
				}
			);
		}, [n, i]);
		const [, y] = N_(i ? n.setCompositeElement : null),
			w = pe(n, "virtualFocus"),
			E = pe(n, i && w ? ["activeId"] : [], (M) => (i && w ? M.activeId : null));
		Ne(() => {
			if (!n || !i || !w) return;
			const M = g.current;
			if (((g.current = null), !M)) return;
			const R = Ra(n, E)?.element || Zn(M);
			R !== M && Uo(M, { relatedTarget: R });
		}, [n, E, w, i]);
		const T = cw(n, f.onKeyDownCapture, g),
			x = cw(n, f.onKeyUpCapture, g),
			z = f.onFocusCapture,
			j = Ae((M) => {
				if ((b.current?.(), z?.(M), M.defaultPrevented || !n)) return;
				const { virtualFocus: R } = n.getState();
				if (!R) return;
				const P = M.relatedTarget,
					Z = Y4(M.currentTarget);
				cn(M) && Z && (M.stopPropagation(), (g.current = P));
			}),
			A = f.onFocus,
			q = Ae((M) => {
				if ((A?.(M), M.defaultPrevented || !i || !n)) return;
				const { relatedTarget: R } = M,
					{ virtualFocus: P } = n.getState();
				if (P)
					cn(M) &&
						!$i(n, R) &&
						queueMicrotask(() => p({ focus: !0, markedOnly: !0, requireFocus: !0, scrollIntoView: l }));
				else if (cn(M)) {
					if (!$i(n, R)) {
						const { activeId: Z } = n.getState();
						Z != null && p({ id: Z, markedOnly: !0, requireFocus: !0, scrollIntoView: l });
					}
					n.setActiveId(null);
				}
			}),
			N = f.onBlurCapture,
			I = Ae((M) => {
				if ((b.current?.(), N?.(M), M.defaultPrevented || !n)) return;
				const { virtualFocus: R, activeId: P, compositeElement: Z } = n.getState();
				if (!R || M.currentTarget !== Z) return;
				const G = Ra(n, P)?.element,
					V = M.relatedTarget,
					ee = $i(n, V),
					re = g.current;
				((g.current = null),
					cn(M) && ee
						? (V === G ? re && re !== V && Uo(re, M) : G ? Uo(G, M) : re && Uo(re, M), M.stopPropagation())
						: !$i(n, M.target) && G && Uo(G, M));
			}),
			O = f.onKeyDown,
			L = ut(u),
			$ = Ae((M) => {
				if ((O?.(M), M.nativeEvent.isComposing || M.defaultPrevented || !n || !cn(M))) return;
				const { orientation: R, items: P, renderedItems: Z, activeId: G, rtl: V } = n.getState(),
					ee = Ra(n, G);
				if (ee?.element?.isConnected) return;
				const re = ee && G != null,
					U = re ? P : Z,
					te = R !== "horizontal",
					Y = R !== "vertical",
					ue = X4(U);
				if (
					(M.key === "ArrowLeft" || M.key === "ArrowRight" || M.key === "Home" || M.key === "End") &&
					yr(M.currentTarget)
				)
					return;
				const W = {
					ArrowUp: (ue || te) && (() => (re ? n.up({ activeId: G, renderedItems: U }) : ue ? e3(Z)?.id : n?.last())),
					ArrowRight: (ue || Y) && (() => (re ? n.next({ activeId: G, renderedItems: U }) : V ? n.last() : n.first())),
					ArrowDown: (ue || te) && (() => (re ? n.down({ activeId: G, renderedItems: U }) : n.first())),
					ArrowLeft:
						(ue || Y) && (() => (re ? n.previous({ activeId: G, renderedItems: U }) : V ? n.first() : n.last())),
					Home: n.first,
					End: n.last,
					PageUp: n.first,
					PageDown: n.last,
				}[M.key];
				if (W) {
					const fe = W();
					if (fe !== void 0) {
						if (!L(M)) return;
						(M.preventDefault(), n.move(fe));
					}
				}
			});
		((f = Ht(
			f,
			(M) =>
				(0, S.jsxs)(ju, {
					value: n,
					children: [
						M,
						i && (0, S.jsx)(t3, { store: n, focusOnMove: o, previousElementRef: g, present: p, scrollIntoView: l }),
					],
				}),
			[n, i, o, p],
		)),
			(f = {
				"aria-activedescendant": pe(n, i && w ? ["items"] : [], () => {
					if (n && i && w) return Ra(n, E)?.id;
				}),
				...f,
				ref: jt(m, y, f.ref),
				onKeyDownCapture: T,
				onKeyUpCapture: x,
				onFocusCapture: j,
				onFocus: q,
				onBlurCapture: I,
				onKeyDown: $,
			}));
		const ne = pe(n, i && !w ? ["activeId"] : [], (M) => i && (w || M.activeId === null));
		return ((f = xu({ focusable: ne, ...f })), f);
	}),
	qL = Fe(function (n) {
		const i = Xg(n);
		return Je(G4, i);
	}),
	n3 = "div",
	hw = new WeakMap();
function r3(e) {
	let n = hw.get(e);
	return (n || ((n = { chars: "", cleanupTimeout: 0 }), hw.set(e, n)), n);
}
function Cc(e) {
	e.chars = "";
}
function i3(e, n) {
	const i = e.target;
	return i && yr(i)
		? !1
		: e.key === " " && n.chars.length
			? !0
			: e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey && /^[\p{Letter}\p{Number}]$/u.test(e.key);
}
function a3(e, n) {
	if (cn(e)) return !0;
	const i = e.target;
	return i ? n.some((o) => o.element === i) : !1;
}
function o3(e) {
	return e.filter((n) => !n.disabled);
}
function Nc(e, n) {
	const i = e.typeaheadText ?? (e.element?.textContent || e.children || ("value" in e && e.value));
	return i ? $m(i).trim().toLowerCase().startsWith(n.toLowerCase()) : !1;
}
function s3({ activeId: e, char: n, items: i, typeaheadState: o }) {
	if (!e) return i;
	const u = i.find((f) => f.id === e);
	if (!u || !Nc(u, n)) return i;
	const { chars: l } = o;
	return l !== n && Nc(u, l)
		? i
		: ((o.chars = n),
			U4(
				i.filter((f) => Nc(f, n)),
				e,
			).filter((f) => f.id !== e));
}
var Af = We(function ({ store: n, typeahead: i = !0, ...o }) {
		const u = Tf();
		((n = n || u), Zt(n, !1));
		const l = o.onKeyDownCapture,
			f = Ae((h) => {
				if ((l?.(h), h.defaultPrevented || !i || !n)) return;
				const m = r3(n);
				if (!i3(h, m)) return Cc(m);
				const { renderedItems: g, items: p, activeId: b } = n.getState();
				let y = o3(p.length > g.length ? p : g);
				if (!a3(h, y)) return Cc(m);
				(h.preventDefault(),
					window.clearTimeout(m.cleanupTimeout),
					(m.cleanupTimeout = window.setTimeout(() => {
						Cc(m);
					}, 500)));
				const w = h.key.toLowerCase();
				((m.chars += w), (y = s3({ activeId: b, char: w, items: y, typeaheadState: m })));
				const E = y.find((T) => Nc(T, m.chars));
				E ? n.move(E.id) : Cc(m);
			});
		return ((o = { ...o, onKeyDownCapture: f }), cf(o));
	}),
	LL = Fe(function (n) {
		const i = Af(n);
		return Je(n3, i);
	}),
	u3 = "div";
function l3({ store: e, ...n }) {
	const [i, o] = (0, _.useState)(void 0),
		u = n["aria-label"],
		l = pe(e, "disclosureElement"),
		f = pe(e, "contentElement");
	return (
		(0, _.useEffect)(() => {
			const h = f;
			if (!h) return;
			const m = u || h.hasAttribute("aria-label") ? void 0 : l?.id || void 0;
			o(m);
		}, [u, l, f]),
		i
	);
}
var V1 = We(function ({ store: n, alwaysVisible: i, composite: o, ...u }) {
		const l = Of();
		((n = n || l), Zt(n, !1));
		const f = n.parent,
			h = n.menubar,
			m = !!f,
			g = Lr(u.id),
			p = u.onKeyDown,
			b = pe(n, ["placement"], (N) => Pg(N.placement)),
			y = pe(n, ["orientation"], (N) => (N.orientation === "both" ? void 0 : N.orientation)),
			w = y !== "vertical",
			E = pe(h, ["orientation"], (N) => !!N && N.orientation !== "vertical"),
			T = Ae((N) => {
				if ((p?.(N), N.defaultPrevented)) return;
				const I = N.target;
				if (!(!cn(N) && !$i(n, I))) {
					if (Bc(I)) {
						const O = Pc(I),
							L = N.key === "ArrowLeft" || N.key === "ArrowUp",
							$ = N.key === "ArrowRight" || N.key === "ArrowDown";
						if ((L && O.start !== 0) || ($ && O.end !== c_(I).length)) return;
					}
					if (m || (h && !w)) {
						const O = {
							ArrowRight: () => b === "left" && !w,
							ArrowLeft: () => b === "right" && !w,
							ArrowUp: () => b === "bottom" && w,
							ArrowDown: () => b === "top" && w,
						}[N.key];
						if (O?.()) return (N.stopPropagation(), N.preventDefault(), n?.hide());
					}
					if (h) {
						const O = {
								ArrowRight: () => {
									if (E) return h.next();
								},
								ArrowLeft: () => {
									if (E) return h.previous();
								},
								ArrowDown: () => {
									if (!E) return h.down();
								},
								ArrowUp: () => {
									if (!E) return h.up();
								},
							}[N.key],
							L = O?.();
						L !== void 0 && (N.stopPropagation(), N.preventDefault(), h.move(L));
					}
				}
			});
		u = Ht(u, (N) => (0, S.jsx)(_4, { value: n, children: N }), [n]);
		const x = l3({ store: n, ...u }),
			z = pe(n, "mounted"),
			j = Nu(z, u.hidden, i),
			A = j ? { ...u.style, display: "none" } : u.style;
		((u = Ht(u, (N) => (0, S.jsx)(z1.Provider, { value: j, children: N }), [j])),
			(u = {
				"aria-labelledby": x,
				hidden: j,
				...u,
				id: g,
				ref: jt(g ? n.setContentElement : null, u.ref),
				style: A,
				onKeyDown: T,
			}));
		const q = !!n.combobox;
		return (
			(o = o ?? !q),
			o && (u = { role: "menu", "aria-orientation": y, ...u }),
			(u = Xg({ store: n, composite: o, ...u })),
			(u = Af({ store: n, typeahead: !q, ...u })),
			u
		);
	}),
	UL = Fe(function (n) {
		const i = V1(n);
		return Je(u3, i);
	}),
	c3 = "div";
function f3(e, n) {
	const i = qa(e);
	return !i || !Tg(i, e) || !ln(i)
		? !1
		: i !== n.compositeElement
			? !0
			: n.renderedItems.some((o) => o.id === n.activeId && !o.disabled);
}
var d3 = We(function ({
		store: n,
		modal: i = !1,
		portal: o = i,
		hideOnEscape: u = !0,
		autoFocusOnShow: l = !0,
		hideOnHoverOutside: f,
		alwaysVisible: h,
		getPersistentElements: m,
		unstable_treeSnapshotKey: g,
		...p
	}) {
		const b = Of();
		((n = n || b), Zt(n, !1));
		const y = (0, _.useRef)(null),
			w = n.parent,
			E = n.menubar,
			T = !!w,
			x = !!E && !T,
			z = T ? !1 : i;
		p = { ...p, ref: jt(y, p.ref) };
		const { "aria-labelledby": j, ...A } = V1({ store: n, alwaysVisible: h, ...p });
		p = A;
		const [q, N] = (0, _.useState)(),
			I = (0, _.useRef)(!0),
			O = pe(n, "open"),
			L = pe(n, ["autoFocusOnShow", "initialFocus", "renderedItems", "compositeElement"], (U) => {
				if (!U.autoFocusOnShow) return;
				const te = (Y) => !Y.disabled && !!Y.element;
				switch (U.initialFocus) {
					case "first":
						return U.renderedItems.find(te)?.element || null;
					case "last":
						for (let Y = U.renderedItems.length - 1; Y >= 0; Y -= 1) {
							const ue = U.renderedItems[Y];
							if (ue && te(ue)) return ue.element;
						}
						return null;
					default:
						return U.compositeElement;
				}
			});
		(0, _.useEffect)(() => {
			let U = !1;
			const te = y.current,
				Y = !I.current && !!te && f3(te, n.getState());
			return (
				(I.current = !O || (L === null && !Y)),
				N((ue) => {
					if (U) return;
					if (z && O && L === void 0) return ue;
					if (L === void 0) return;
					if (L && L === ue?.current) return ue;
					if (Y && ue) return ((ue.current = L), ue);
					const xe = (0, _.createRef)();
					return ((xe.current = L), xe);
				}),
				() => {
					U = !0;
				}
			);
		}, [n, z, O, L]);
		const $ = !!q || !!p.initialFocus || z,
			ne = l === !1 ? !1 : $ && l,
			M = pe(n, ["disclosureElement", "anchorElement"], (U) => U.disclosureElement || U.anchorElement),
			R = pe(n, ["disclosureElement", "contentElement"], (U) => {
				const { disclosureElement: te, contentElement: Y } = U;
				return !te?.isConnected || d1(te) || Y?.contains(te) ? null : te;
			}),
			P = z ? R : null,
			Z = (0, _.useMemo)(() => [g, P], [g, P]),
			G = pe(n.combobox || n, "contentElement"),
			V = pe(w?.combobox || w, "contentElement"),
			ee = (0, _.useMemo)(() => {
				if (!V || !G) return;
				const U = G.getAttribute("role"),
					te = V.getAttribute("role");
				if (!((te === "menu" || te === "menubar") && U === "menu")) return V;
			}, [G, V]);
		ee !== void 0 && (p = { preserveTabOrderAnchor: ee, ...p });
		const re = R1({ hideOnEscape: u, onClose: p.onClose, onEscapeClose: () => w?.hideAll() });
		return (
			(p = N1({
				store: n,
				alwaysVisible: h,
				initialFocus: q,
				autoFocusOnShow: ne,
				finalFocus: M,
				...p,
				hideOnEscape: re.hideOnEscape,
				onClose: re.onClose,
				hideOnHoverOutside(U) {
					const te = n?.getState().disclosureElement;
					return (typeof f == "function" ? f(U) : (f ?? (T ? !0 : x ? (te ? !Hi(te) : !0) : !1)))
						? U.defaultPrevented || !T || !te || (iI(te, "mouseout", U), !Hi(te))
							? !0
							: (requestAnimationFrame(() => {
									Hi(te) || n?.hide();
								}),
								!1)
						: !1;
				},
				getPersistentElements() {
					const U = m?.() || [];
					return !z || !R ? U : [...U, R];
				},
				unstable_treeSnapshotKey: Z,
				modal: z,
				portal: o,
				backdrop: T ? !1 : p.backdrop,
			})),
			(p = { "aria-labelledby": j, ...p }),
			p
		);
	}),
	h3 = Mu(
		Fe(function (n) {
			const i = d3(n);
			return Je(c3, i);
		}),
		Of,
	);
function m3(e, n, i) {
	return (rs(n, [i.store, n]), Dt(e, i, "items", "setItems"), e);
}
function g3(e) {
	return { id: Lr(e.id), ...e };
}
function B1(e, n, i) {
	((e = m3(e, n, i)), Jo(e, i.store), Dt(e, i, "activeId", "setActiveId"));
	const o = { compositeElementInFocusOrder: i.compositeElementInFocusOrder ?? i.includesBaseElement };
	return (
		Dt(e, o, "compositeElementInFocusOrder"),
		Dt(e, i, "virtualFocus"),
		Dt(e, i, "orientation"),
		Dt(e, i, "rtl"),
		Dt(e, i, "focusLoop"),
		Dt(e, i, "focusWrap"),
		Dt(e, i, "focusShift"),
		e
	);
}
function Za(e) {
	const { render: n, type: i } = e;
	return n || i !== void 0 ? e : { ...e, type: "button" };
}
var v3 = "button";
function mw(e) {
	if (!e.isTrusted) return !1;
	const n = e.currentTarget;
	return e.key === "Enter"
		? ja(n) || n.tagName === "SUMMARY" || n.tagName === "A"
		: e.key === " "
			? ja(n) || n.tagName === "SUMMARY" || n.tagName === "INPUT" || n.tagName === "SELECT"
			: !1;
}
var y3 = Symbol("command"),
	Jg = We(function ({ clickOnEnter: n = !0, clickOnSpace: i = !0, ...o }) {
		const u = (0, _.useRef)(null),
			[l, f] = (0, _.useState)(!1),
			h = o.type;
		(0, _.useEffect)(() => {
			const q = u.current;
			if (!q) return;
			const N = ja(q);
			(h !== void 0 && N && q.type === "button") || f(N);
		}, [h]);
		const [m, g] = (0, _.useState)(!1),
			p = (0, _.useRef)(!1),
			b = $a(o),
			[y, w] = Rg(o, y3, !0);
		Ne(() => {
			b && ((p.current = !1), g(!1));
		}, [b]);
		const E = o.onKeyDown,
			T = Ae((q) => {
				E?.(q);
				const N = q.currentTarget;
				if (q.defaultPrevented || y || b || !cn(q) || yr(N) || N.isContentEditable) return;
				const I = n && q.key === "Enter",
					O = i && q.key === " ",
					L = q.key === "Enter" && !n,
					$ = q.key === " " && !i;
				if (L || $) {
					q.preventDefault();
					return;
				}
				if (I || O) {
					const ne = mw(q);
					if (I) {
						if (!ne) {
							q.preventDefault();
							const { view: M, ...R } = q,
								P = () => OS(N, R);
							tI() ? $c(N, "keyup", P) : queueMicrotask(P);
						}
					} else O && ((p.current = !0), ne || (q.preventDefault(), g(!0)));
				}
			}),
			x = o.onKeyUp,
			z = Ae((q) => {
				if ((x?.(q), y)) return;
				const N = i && q.key === " ";
				if (!p.current || !N) return;
				const I = mw(q);
				if (((p.current = !1), I || g(!1), q.defaultPrevented || !cn(q) || b || q.metaKey || I)) return;
				q.preventDefault();
				const O = q.currentTarget,
					{ view: L, ...$ } = q;
				queueMicrotask(() => OS(O, $));
			}),
			j = o.onBlur,
			A = Ae((q) => {
				(j?.(q), p.current && ((p.current = !1), g(!1)));
			});
		return (
			(o = {
				"data-active": m || void 0,
				type: l ? "button" : void 0,
				...w,
				...o,
				ref: jt(u, o.ref),
				onKeyDown: T,
				onKeyUp: z,
				onBlur: A,
			}),
			(o = xu(o)),
			o
		);
	}),
	VL = Fe(function (n) {
		const i = Jg(Za(n));
		return Je(v3, i);
	}),
	P1 = "button",
	$1 = We(function (n) {
		const i = (0, _.useRef)(null),
			o = MI(i, P1),
			[u, l] = (0, _.useState)(() => !!o && ja({ tagName: o, type: n.type }));
		return (
			(0, _.useEffect)(() => {
				i.current && l(ja(i.current));
			}, []),
			(n = { role: !u && o !== "a" ? "button" : void 0, ...n, ref: jt(i, n.ref) }),
			(n = Jg(n)),
			n
		);
	}),
	BL = Fe(function (n) {
		const i = $1(Za(n));
		return Je(P1, i);
	}),
	p3 = "button",
	b3 = Symbol("disclosure"),
	H1 = We(function ({ store: n, toggleOnClick: i = !0, ...o }) {
		const u = Dg();
		((n = n || u), Zt(n, !1));
		const l = (0, _.useRef)(null),
			[f, h] = (0, _.useState)(!1),
			m = pe(n, "disclosureElement"),
			g = pe(n, "open"),
			p = (0, _.useCallback)(
				(x) => {
					const z = l.current;
					if (((l.current = x), x)) {
						n?.getState().disclosureElement?.isConnected || n.setDisclosureElement(x);
						return;
					}
					n?.getState().disclosureElement === z && n.setDisclosureElement(null);
				},
				[n],
			);
		(0, _.useEffect)(() => {
			let x = m === l.current;
			(m?.isConnected || (n?.setDisclosureElement(l.current), (x = !0)), h(g && x));
		}, [m, n, g]);
		const b = o.onClick,
			y = ut(i),
			[w, E] = Rg(o, b3, !0),
			T = Ae((x) => {
				(b?.(x), !x.defaultPrevented && (w || (y(x) && (n?.setDisclosureElement(x.currentTarget), n?.toggle()))));
			});
		return (
			(o = {
				"aria-expanded": f,
				"aria-controls": pe(n, "contentElement")?.id,
				...E,
				...o,
				ref: jt(p, o.ref),
				onClick: T,
			}),
			(o = $1(o)),
			o
		);
	}),
	PL = Fe(function (n) {
		const i = H1(Za(n));
		return Je(p3, i);
	}),
	S3 = "button",
	Z1 = We(function ({ store: n, ...i }) {
		const o = Ru();
		((n = n || o), Zt(n, !1));
		const u = pe(n, "contentElement");
		return ((i = { "aria-haspopup": _u(u, "dialog"), ...i }), (i = H1({ store: n, ...i })), i);
	}),
	$L = Fe(function (n) {
		const i = Z1(Za(n));
		return Je(S3, i);
	}),
	w3 = "button",
	F1 = We(function ({ store: n, ...i }) {
		const o = Bg();
		return (
			(n = n || o),
			Zt(n, !1),
			(i = Ht(i, (u) => (0, S.jsx)(bf, { value: n, children: u }), [n])),
			(i = Z1({ store: n, ...i })),
			i
		);
	}),
	HL = Fe(function (n) {
		const i = F1(Za(n));
		return Je(w3, i);
	}),
	E3 = We(function ({
		store: n,
		showOnHover: i = !0,
		unstable_showOnHoverWhenDisabled: o = !0,
		setAnchorElement: u = !1,
		...l
	}) {
		const f = $a(l),
			h = l.focusable !== !1,
			m = (0, _.useRef)(null),
			g = (0, _.useRef)(0),
			p = Ae((A) => (f && !h ? !0 : yI(A)));
		((0, _.useEffect)(() => () => window.clearTimeout(g.current), []),
			(0, _.useEffect)(
				() =>
					Wt(
						"mouseleave",
						(q) => {
							const N = m.current;
							N && q.target === N && (window.clearTimeout(g.current), (g.current = 0));
						},
						!0,
					),
				[],
			));
		const b = l.onMouseMove,
			y = ut(i),
			w = ut(o),
			E = Ng(),
			T = Ae((A) => {
				if ((b?.(A), A.defaultPrevented || g.current || !E())) return;
				const q = A.currentTarget;
				if (p(q) || ((f || u_(q)) && !w(A)) || !y(A)) return;
				(u && n.setAnchorElement(q), n.setDisclosureElement(q));
				const { showTimeout: N, timeout: I } = n.getState(),
					O = () => {
						((g.current = 0),
							E() &&
								(p(q) ||
									(u && n.setAnchorElement(q),
									n.show(),
									queueMicrotask(() => {
										n.setDisclosureElement(q);
									}))));
					},
					L = N ?? I;
				L === 0 ? O() : (g.current = window.setTimeout(O, L));
			}),
			x = l.onClick,
			z = Ae((A) => {
				(x?.(A), window.clearTimeout(g.current), (g.current = 0));
			}),
			j = (0, _.useCallback)(
				(A) => {
					if (((m.current = A), !u)) return;
					const { anchorElement: q } = n.getState();
					q?.isConnected || n.setAnchorElement(A);
				},
				[n, u],
			);
		return ((l = { ...l, ref: jt(j, l.ref), onMouseMove: T, onClick: z }), (l = xu(l)), l);
	}),
	_3 = "button";
function C3(e, n) {
	return {
		ArrowDown: n === "bottom" || n === "top" ? "first" : !1,
		ArrowUp: n === "bottom" || n === "top" ? "last" : !1,
		ArrowRight: n === "right" ? "first" : !1,
		ArrowLeft: n === "left" ? "first" : !1,
	}[e.key];
}
function gw(e, n) {
	return !!e?.some((i) => (!i.element || i.element === n ? !1 : i.element.getAttribute("aria-expanded") === "true"));
}
var T3 = We(function ({
		store: n,
		focusable: i,
		accessibleWhenDisabled: o,
		showOnHover: u,
		unstable_showOnHoverWhenDisabled: l = !1,
		...f
	}) {
		const h = Of();
		((n = n || h), Zt(n, !1));
		const m = (0, _.useRef)(null),
			g = n.parent,
			p = n.menubar,
			b = !!g,
			y = !!p && !b,
			w = $a(f),
			E = (R) => w || u_(R),
			T = () => {
				const R = m.current;
				R && (n?.setDisclosureElement(R), n?.show());
			},
			x = f.onFocus,
			z = Ae((R) => {
				if (
					(x?.(R),
					E(R.currentTarget) || R.defaultPrevented || (n?.setAutoFocusOnShow(!1), n?.setActiveId(null), !p) || !y)
				)
					return;
				const { items: P } = p.getState();
				gw(P, R.currentTarget) && T();
			}),
			j = pe(n, ["placement"], (R) => Pg(R.placement)),
			A = f.onKeyDown,
			q = Ae((R) => {
				if ((A?.(R), E(R.currentTarget) || R.defaultPrevented)) return;
				const P = C3(R, j);
				if (P) {
					R.preventDefault();
					const { open: Z } = n.getState();
					if (Z) {
						const G = P === "last" ? n.last() : n.first();
						n.move(G);
						return;
					}
					(T(), n?.setAutoFocusOnShow(!0), n?.setInitialFocus(P));
				}
			}),
			N = f.onClick,
			I = Ae((R) => {
				if ((N?.(R), R.defaultPrevented || !n)) return;
				const P = !R.detail,
					{ open: Z } = n.getState();
				((!Z || P) && ((!b || P) && n.setAutoFocusOnShow(!0), n.setInitialFocus(P ? "first" : "container")), b && T());
			});
		((f = Ht(f, (R) => (0, S.jsx)(D1, { value: n, children: R }), [n])),
			b && (f = { ...f, render: (0, S.jsx)(Gc.div, { render: f.render }) }));
		const O = Lr(f.id),
			L = pe(g?.combobox || g, "contentElement"),
			$ = b || y ? d_(L, "menuitem") : void 0,
			ne = pe(n, "contentElement"),
			M = !!n.combobox;
		return (
			(f = {
				role: $,
				"aria-haspopup": _u(ne, M ? "dialog" : "menu"),
				...f,
				id: O,
				ref: jt(m, f.ref),
				onFocus: z,
				onKeyDown: q,
				onClick: I,
			}),
			(f = E3({
				store: n,
				focusable: i,
				accessibleWhenDisabled: o,
				...f,
				unstable_showOnHoverWhenDisabled: l,
				showOnHover: (R) => {
					if (
						!(() => {
							if (typeof u == "function") return u(R);
							if (u != null) return u;
							if (b) return !0;
							if (!p) return !1;
							const { items: G } = p.getState();
							return y && gw(G);
						})()
					)
						return !1;
					const Z = y ? p : g;
					return (Z && Z.setActiveId(R.currentTarget.id), !0);
				},
			})),
			(f = F1({ store: n, toggleOnClick: !b, focusable: i, accessibleWhenDisabled: o, ...f })),
			(f = Af({ store: n, typeahead: y, ...f })),
			f
		);
	}),
	x3 = Fe(function (n) {
		const i = T3(n);
		return Je(_3, Za(i));
	}),
	O3 = "div";
function A3(e) {
	const n = e.relatedTarget;
	return Mn(n) ? ht(e.currentTarget, n) : !1;
}
var Wm = Symbol("composite-hover");
function R3(e) {
	const { relatedTarget: n } = e;
	if (!Mn(n)) return !1;
	let i = n;
	do {
		if (zn(i, Wm) && i[Wm]) return !0;
		i = i.parentElement;
	} while (i);
	return !1;
}
var Wg = We(function ({ store: n, focusOnHover: i = !0, blurOnHoverEnd: o = !!i, ...u }) {
		const l = Tf();
		((n = n || l), Zt(n, !1));
		const f = Ng(),
			h = u.onMouseMove,
			m = ut(i),
			g = Ae((E) => {
				if ((h?.(E), !E.defaultPrevented && f() && m(E))) {
					if (!Hi(E.currentTarget)) {
						const T = n?.getState().compositeElement;
						T && !ns(T) && T.focus({ preventScroll: !0 });
					}
					n?.setActiveId(E.currentTarget.id);
				}
			}),
			p = u.onMouseLeave,
			b = ut(o),
			y = Ae((E) => {
				(p?.(E),
					!E.defaultPrevented &&
						f() &&
						(A3(E) ||
							R3(E) ||
							(m(E) && b(E) && (n?.setActiveId(null), n?.getState().compositeElement?.focus({ preventScroll: !0 })))));
			}),
			w = (0, _.useCallback)((E) => {
				E && (E[Wm] = !0);
			}, []);
		return ((u = { ...u, ref: jt(w, u.ref), onMouseMove: g, onMouseLeave: y }), u);
	}),
	ZL = Tu(
		Fe(function (n) {
			const i = Wg(n);
			return Je(O3, i);
		}),
	),
	N3 = "div",
	Q1 = We(function ({ store: n, shouldRegisterItem: i = !0, getItem: o = o_, element: u, ...l }) {
		const f = m4();
		n = n || f;
		const h = Lr(l.id),
			m = (0, _.useRef)(u);
		return (
			(0, _.useEffect)(() => {
				const g = m.current;
				if (!h || !g || !i) return;
				const p = o({ id: h, element: g });
				return n?.renderItem(p);
			}, [h, i, o, n]),
			(l = { ...l, ref: jt(m, l.ref) }),
			l
		);
	}),
	FL = Fe(function (n) {
		const i = Q1(n);
		return Je(N3, i);
	}),
	M3 = "button";
function D3(e) {
	return Bc(e) ? !0 : e.tagName === "INPUT" && !ja(e);
}
function z3(e, n = !1) {
	const i = e.clientHeight,
		{ top: o } = e.getBoundingClientRect(),
		u = Math.max(i * 0.875, i - 40) * 1.5,
		l = n ? i - u + o : u + o;
	return e.tagName === "HTML" ? l + e.scrollTop : l;
}
function I3(e, n = !1) {
	const { top: i } = e.getBoundingClientRect();
	return n ? i + e.clientHeight : i;
}
function vw(e, n, i, o = !1) {
	if (!n || !i) return;
	const { renderedItems: u } = n.getState(),
		l = Sg(e);
	if (!l) return;
	const f = z3(l, o);
	let h, m;
	for (let g = 0; g < u.length; g += 1) {
		const p = h;
		if (((h = i(g)), !h)) break;
		if (h === p) continue;
		const b = Ra(n, h)?.element;
		if (!b) continue;
		const y = I3(b, o) - f,
			w = Math.abs(y);
		if ((o && y <= 0) || (!o && y >= 0)) {
			m !== void 0 && m < w && (h = p);
			break;
		}
		m = w;
	}
	return h;
}
function k3(e, n) {
	return cn(e) ? !1 : $i(n, e.target);
}
var ev = We(function ({
		store: n,
		rowId: i,
		preventScrollOnKeyDown: o = !1,
		moveOnKeyPress: u = !0,
		tabbable: l = !1,
		getItem: f,
		typeaheadText: h,
		"aria-setsize": m,
		"aria-posinset": g,
		unstable_scrollIntoView: p,
		...b
	}) {
		const y = Tf();
		n = n || y;
		const w = vI(b),
			E = Lr(b.id),
			T = (0, _.useRef)(null),
			x = (0, _.useRef)(null),
			z = (0, _.useCallback)((W) => {
				const fe = x.current;
				(!W && fe && P4(fe), W && $4(W), (x.current = W));
			}, []),
			j = (0, _.useContext)(b4),
			A = $a(b),
			q = A && !w,
			N = A && b.focusable === !1,
			I = b.shouldRegisterItem,
			O = (W) => {
				if (i) return i;
				if (W && j?.compositeElement && j.compositeElement === W.compositeElement) return j.id;
			},
			{
				rowId: L,
				compositeElement: $,
				ariaSetSize: ne,
				ariaPosInSet: M,
			} = Kc(n, ["compositeElement", "renderedItems"], {
				rowId: O,
				compositeElement(W) {
					return W?.compositeElement || void 0;
				},
				ariaSetSize(W) {
					if (m != null) return m;
					if (W && j?.ariaSetSize && j.compositeElement === W.compositeElement) return j.ariaSetSize;
				},
				ariaPosInSet(W) {
					if (g != null) return g;
					if (!W || !j?.ariaPosInSet || j.compositeElement !== W.compositeElement) return;
					const fe = O(W),
						Ee = W.renderedItems.filter((_e) => _e.rowId === fe);
					return j.ariaPosInSet + Ee.findIndex((_e) => _e.id === E);
				},
			}),
			{ isActiveItem: R, isTabbable: P } = Kc(
				n,
				["activeId", "compositeElement", "renderedItems", "virtualFocus", "items"],
				{
					isActiveItem(W) {
						return !!W && W.activeId === E;
					},
					isTabbable(W) {
						if (!W || (!W.compositeElement && !W.renderedItems.length)) return !0;
						if (W.virtualFocus) return !1;
						if (!W.renderedItems.length || l) return !0;
						if (W.activeId === null) return !1;
						const fe = n?.item(W.activeId);
						return fe?.disabled || !fe?.element ? !0 : W.activeId === E;
					},
				},
			),
			Z = (0, _.useCallback)(
				(W) => {
					const fe = (W.element ? pI(W.element) : void 0) ?? (N || q),
						Ee = { ...W, id: E || W.id, rowId: L, disabled: fe, children: W.element?.textContent, typeaheadText: h };
					return f ? f(Ee) : Ee;
				},
				[E, L, N, q, h, f],
			),
			G = b.onFocus,
			V = (0, _.useRef)(!1),
			ee = (0, _.useRef)(null),
			re = U1(n),
			U = Ae((W) => {
				if ((G?.(W), W.defaultPrevented || rI(W) || !E || !n || k3(W, n))) return;
				const { virtualFocus: fe, compositeElement: Ee } = n.getState();
				if ((n.setActiveId(E), Bc(W.currentTarget) && F4(W.currentTarget), !fe)) {
					cn(W) && n.item(E) && re({ id: E, markedOnly: !0, requireFocus: !0, scrollIntoView: p });
					return;
				}
				if (!cn(W) || D3(W.currentTarget)) return;
				const _e = (Ge, ct) => {
					if (!ln(ct)) return;
					const mt = Ge === ct || $i(n, Ge);
					(n.item(E) && re({ id: E, markedOnly: !0, requireFocus: !0, scrollIntoView: p }),
						(V.current = !0),
						mt ? Q4(ct) : ct.focus({ preventScroll: !0 }));
				};
				if (Ee?.isConnected) {
					_e(W.relatedTarget, Ee);
					return;
				}
				if (I === !1) return;
				const { currentTarget: Ce, relatedTarget: ce } = W,
					ve = () => {
						(ee.current?.(), (ee.current = null));
					};
				(ve(),
					(ee.current = fi(n, null, () => {
						if (Zn(Ce) !== Ce) {
							ve();
							return;
						}
						const Ge = n.getState(),
							ct = Ge.compositeElement;
						ct?.isConnected && (ve(), Ge.virtualFocus && _e(ce, ct));
					})));
			}),
			te = b.onBlurCapture,
			Y = Ae((W) => {
				(te?.(W),
					!W.defaultPrevented &&
						n?.getState()?.virtualFocus &&
						V.current &&
						((V.current = !1), W.preventDefault(), W.stopPropagation()));
			}),
			ue = b.onKeyDown,
			xe = ut(o),
			me = ut(u),
			k = Ae((W) => {
				if ((ue?.(W), W.defaultPrevented || !cn(W) || !n)) return;
				const { currentTarget: fe } = W,
					Ee = n.getState(),
					_e = !!n.item(E)?.rowId,
					Ce = Ee.orientation !== "horizontal",
					ce = Ee.orientation !== "vertical",
					ve = () => !!(_e || ce || !Ee.compositeElement || !yr(Ee.compositeElement)),
					Ge = {
						ArrowUp: (_e || Ce) && n.up,
						ArrowRight: (_e || ce) && n.next,
						ArrowDown: (_e || Ce) && n.down,
						ArrowLeft: (_e || ce) && n.previous,
						Home: () => {
							if (ve()) return !_e || W.ctrlKey ? n?.first() : n?.previous(-1);
						},
						End: () => {
							if (ve()) return !_e || W.ctrlKey ? n?.last() : n?.next(-1);
						},
						PageUp: () => vw(fe, n, n?.up, !0),
						PageDown: () => vw(fe, n, n?.down),
					}[W.key];
				if (Ge) {
					if (Bc(fe)) {
						const mt = Pc(fe),
							Et = ce && W.key === "ArrowLeft",
							et = ce && W.key === "ArrowRight",
							Ue = Ce && W.key === "ArrowUp",
							Qe = Ce && W.key === "ArrowDown";
						if (et || Qe) {
							const { length: dn } = c_(fe);
							if (mt.end !== dn) return;
						} else if ((Et || Ue) && mt.start !== 0) return;
					}
					const ct = Ge();
					if (xe(W) || ct !== void 0) {
						if (!me(W)) return;
						(W.preventDefault(), n.move(ct));
					}
				}
			}),
			ae = (0, _.useMemo)(() => ({ id: E, compositeElement: $ }), [E, $]);
		return (
			(b = Ht(b, (W) => (0, S.jsx)(p4.Provider, { value: ae, children: W }), [ae])),
			(b = {
				"data-active-item": R || void 0,
				...b,
				id: E,
				ref: jt(T, z, b.ref),
				tabIndex: P ? b.tabIndex : -1,
				onFocus: U,
				onBlurCapture: Y,
				onKeyDown: k,
			}),
			(b = Jg(b)),
			(b = Q1({ store: n, ...b, getItem: Z, shouldRegisterItem: E ? I : !1 })),
			{ ...b, "aria-setsize": ne, "aria-posinset": M }
		);
	}),
	QL = Tu(
		Fe(function (n) {
			const i = ev(Za(n));
			return Je(M3, i);
		}),
	),
	j3 = "div";
function q3(e, n, i) {
	if (!e) return !1;
	if (Hi(e)) return !0;
	const o = n
		?.find((l) => (l.element === i ? !1 : l.element?.getAttribute("aria-expanded") === "true"))
		?.element?.getAttribute("aria-controls");
	if (!o) return !1;
	const u = Ke(e).getElementById(o);
	return u ? (Hi(u) ? !0 : !!u.querySelector("[role=menuitem][aria-expanded=true]")) : !1;
}
var L3 = We(function ({
		store: n,
		hideOnClick: i = !0,
		preventScrollOnKeyDown: o = !0,
		focusOnHover: u,
		blurOnHoverEnd: l,
		...f
	}) {
		const h = E4(!0),
			m = w4();
		((n = n || h || m), Zt(n, !1));
		const g = f.onClick,
			p = ut(i),
			b = "hideAll" in n ? n.hideAll : void 0,
			y = !!b,
			w = Ae((x) => {
				if ((g?.(x), x.defaultPrevented || v_(x) || g_(x) || !b)) return;
				const z = x.currentTarget.getAttribute("aria-haspopup");
				(z && z !== "false") || (p(x) && b());
			}),
			E = pe(n, ["contentElement"], (x) => ("contentElement" in x ? x.contentElement : null)),
			T = (0, _.useContext)(z1);
		return (
			(f = { role: d_(E, "menuitem"), ...f, onClick: w }),
			(f = ev({ store: n, preventScrollOnKeyDown: o, ...f, shouldRegisterItem: T ? !1 : f.shouldRegisterItem })),
			(f = Wg({
				store: n,
				...f,
				focusOnHover(x) {
					const z = () => (typeof u == "function" ? u(x) : (u ?? !0));
					if (!n || !z()) return !1;
					const { compositeElement: j, items: A } = n.getState();
					return y
						? (x.currentTarget.hasAttribute("aria-expanded") && x.currentTarget.focus({ preventScroll: !0 }), !0)
						: q3(j, A, x.currentTarget)
							? (x.currentTarget.focus({ preventScroll: !0 }), !0)
							: !1;
				},
				blurOnHoverEnd(x) {
					return typeof l == "function" ? l(x) : (l ?? y);
				},
			})),
			f
		);
	}),
	U3 = Tu(
		Fe(function (n) {
			const i = L3(n);
			return Je(j3, i);
		}),
	),
	Y1 = (0, _.createContext)(null),
	Uu = Ur([g1, xf], [bf, ju]),
	V3 = Uu.useContext,
	tv = Uu.useScopedContext,
	Rf = Uu.useProviderContext,
	YL = Uu.ContextProvider,
	B3 = Uu.ScopedContextProvider,
	P3 = (0, _.createContext)(void 0),
	$3 = (0, _.createContext)(!1),
	yw = (0, _.createContext)(null);
function K1({ popover: e, ...n } = {}) {
	const i = vf(
		n.store,
		jg(e, [
			"arrowElement",
			"anchorElement",
			"contentElement",
			"popoverElement",
			"disclosureElement",
			"unstable_placing",
		]),
	);
	const o = i?.getState(),
		u = n1({ ...n, store: i }),
		l = ke(n.placement, o?.placement, "bottom"),
		f = {
			...u.getState(),
			placement: l,
			currentPlacement: l,
			anchorElement: ke(o?.anchorElement, null),
			popoverElement: ke(o?.popoverElement, null),
			arrowElement: ke(o?.arrowElement, null),
			rendered: Symbol("rendered"),
			unstable_placing: !1,
		},
		h = or(f, u, i);
	let m = f.anchorElement === f.disclosureElement ? f.anchorElement : null;
	return (
		yt(h, () =>
			nt(h, ["anchorElement", "disclosureElement"], (g) => {
				if (g.anchorElement && g.anchorElement !== m) {
					m = null;
					return;
				}
				((m = g.disclosureElement), h.setState("anchorElement", m));
			}),
		),
		yt(h, () => e?.unstable_onHideRequest(u.unstable_requestHide)),
		{
			...u,
			...h,
			setAnchorElement: (g) => h.setState("anchorElement", g),
			setPopoverElement: (g) => h.setState("popoverElement", g),
			setArrowElement: (g) => h.setState("arrowElement", g),
			render: () => h.setState("rendered", Symbol("rendered")),
		}
	);
}
function G1(e, n, i) {
	return (rs(n, [i.popover, n]), Dt(e, i, "placement"), r1(e, n, i));
}
function H3(e = {}) {
	const n = e.store?.getState(),
		i = K1({ ...e, placement: ke(e.placement, n?.placement, "bottom") }),
		o = ke(e.timeout, n?.timeout, 500),
		u = {
			...i.getState(),
			timeout: o,
			showTimeout: ke(e.showTimeout, n?.showTimeout),
			hideTimeout: ke(e.hideTimeout, n?.hideTimeout),
			autoFocusOnShow: ke(n?.autoFocusOnShow, !1),
		},
		l = or(u, i, e.store);
	return { ...i, ...l, setAutoFocusOnShow: (f) => l.setState("autoFocusOnShow", f) };
}
function Z3(e, n, i) {
	return (Dt(e, i, "timeout"), Dt(e, i, "showTimeout"), Dt(e, i, "hideTimeout"), G1(e, n, i));
}
function F3({ combobox: e, parent: n, menubar: i, ...o } = {}) {
	const u = !!i && !n,
		l = vf(
			o.store,
			P_(n, ["values"]),
			jg(e, [
				"arrowElement",
				"anchorElement",
				"contentElement",
				"popoverElement",
				"disclosureElement",
				"placement",
				"currentPlacement",
			]),
		);
	const f = l.getState(),
		h = (n || i)?.getState().orientation === "vertical" ? "right-start" : "bottom-start",
		m = j1({ ...o, store: l, orientation: ke(o.orientation, f.orientation, "vertical") }),
		g = H3({
			...o,
			store: l,
			placement: ke(o.placement, f.placement, h),
			timeout: ke(o.timeout, f.timeout, u ? 0 : 150),
			hideTimeout: ke(o.hideTimeout, f.hideTimeout, 0),
		}),
		p = {
			...m.getState(),
			...g.getState(),
			initialFocus: ke(f.initialFocus, "container"),
			values: ke(o.values, f.values, o.defaultValues, {}),
		},
		b = or(p, m, g, l);
	return (
		yt(b, () => e?.unstable_onHideRequest(g.unstable_requestHide)),
		yt(b, () =>
			nt(b, ["mounted"], (y) => {
				y.mounted || b.setState("activeId", null);
			}),
		),
		{
			...m,
			...g,
			...b,
			combobox: e,
			parent: n,
			menubar: i,
			hideAll: () => {
				(g.hide(), n?.hideAll());
			},
			setInitialFocus: (y) => b.setState("initialFocus", y),
			setValues: (y) => b.setState("values", y),
			setValue: (y, w) => {
				y !== "__proto__" &&
					y !== "constructor" &&
					(Array.isArray(y) ||
						b.setState("values", (E) => {
							const T = E[y],
								x = lf(w, T);
							return x === T ? E : { ...E, [y]: x !== void 0 && x };
						}));
			},
		}
	);
}
function Q3(e, n, i) {
	return (
		rs(n, [i.combobox, i.parent, i.menubar, n]),
		Dt(e, i, "values", "setValues"),
		Object.assign(Z3(B1(e, n, i), n, i), { combobox: i.combobox, parent: i.parent, menubar: i.menubar })
	);
}
function Y3(e = {}) {
	const n = M1(),
		i = S4(),
		o = Rf();
	e = {
		...e,
		parent: e.parent !== void 0 ? e.parent : n,
		menubar: e.menubar !== void 0 ? e.menubar : i,
		combobox: e.combobox !== void 0 ? e.combobox : o,
	};
	const [u, l] = yf(F3, e);
	return Q3(u, l, e);
}
function K3(e = {}) {
	const n = Y3(e);
	return (0, S.jsx)(D1, { value: n, children: e.children });
}
var G3 = "hr",
	X1 = We(function ({ orientation: n = "horizontal", ...i }) {
		return ((i = { role: "separator", "aria-orientation": n, ...i }), i);
	}),
	KL = Fe(function (n) {
		const i = X1(n);
		return Je(G3, i);
	}),
	X3 = "hr",
	J1 = We(function ({ store: n, orientation: i, ...o }) {
		const u = Tf();
		((n = n || u), Zt(n, !1));
		const l = pe(n, ["orientation"], (f) => i ?? (f.orientation === "horizontal" ? "vertical" : "horizontal"));
		return ((o = X1({ ...o, orientation: l })), o);
	}),
	GL = Fe(function (n) {
		const i = J1(n);
		return Je(X3, i);
	}),
	J3 = "hr",
	W3 = We(function ({ store: n, ...i }) {
		const o = M1();
		return ((n = n || o), (i = J1({ store: n, ...i })), i);
	}),
	eq = Fe(function (n) {
		const i = W3(n);
		return Je(J3, i);
	}),
	tq = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
	nq = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (n, i, o) => (o ? o.toUpperCase() : i.toLowerCase())),
	pw = (e) => {
		const n = nq(e);
		return n.charAt(0).toUpperCase() + n.slice(1);
	},
	W1 = (...e) =>
		e
			.filter((n, i, o) => !!n && n.trim() !== "" && o.indexOf(n) === i)
			.join(" ")
			.trim(),
	rq = (e) => {
		for (const n in e) if (n.startsWith("aria-") || n === "role" || n === "title") return !0;
	},
	iq = {
		xmlns: "http://www.w3.org/2000/svg",
		width: 24,
		height: 24,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
	},
	aq = (0, _.forwardRef)(
		(
			{
				color: e = "currentColor",
				size: n = 24,
				strokeWidth: i = 2,
				absoluteStrokeWidth: o,
				className: u = "",
				children: l,
				iconNode: f,
				...h
			},
			m,
		) =>
			(0, _.createElement)(
				"svg",
				{
					ref: m,
					...iq,
					width: n,
					height: n,
					stroke: e,
					strokeWidth: o ? (Number(i) * 24) / Number(n) : i,
					className: W1("lucide", u),
					...(!l && !rq(h) && { "aria-hidden": "true" }),
					...h,
				},
				[...f.map(([g, p]) => (0, _.createElement)(g, p)), ...(Array.isArray(l) ? l : [l])],
			),
	),
	nv = (e, n) => {
		const i = (0, _.forwardRef)(({ className: o, ...u }, l) =>
			(0, _.createElement)(aq, { ref: l, iconNode: n, className: W1(`lucide-${tq(pw(e))}`, `lucide-${e}`, o), ...u }),
		);
		return ((i.displayName = pw(e)), i);
	},
	oq = [
		["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
		["path", { d: "M12 19V5", key: "x0mq9r" }],
	],
	sq = nv("arrow-up", oq),
	uq = [
		["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
		["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
		["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }],
	],
	lq = nv("ellipsis", uq),
	cq = [
		[
			"path",
			{
				d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
				key: "1miecu",
			},
		],
	],
	fq = nv("paperclip", cq),
	dq = (0, _.memo)(function (n) {
		const { channelName: i, items: o } = n;
		return (0, S.jsxs)(K3, {
			placement: "bottom-end",
			children: [
				(0, S.jsx)(x3, {
					className: "ChannelRowMenu-trigger",
					"aria-label": `Actions for #${i}`,
					children: (0, S.jsx)(lq, { size: 16, "aria-hidden": "true" }),
				}),
				(0, S.jsx)(h3, {
					portal: !0,
					unmountOnHide: !0,
					gutter: 4,
					className: "ChannelRowMenu-popover",
					"aria-label": `Actions for #${i}`,
					children: o.map((u) =>
						"separator" in u
							? (0, S.jsx)(eq, { className: "ChannelRowMenu-separator" }, u.id)
							: (0, S.jsx)(
									U3,
									{
										className: u.danger ? "ChannelRowMenu-item ChannelRowMenu-item-danger" : "ChannelRowMenu-item",
										onClick: u.onSelect,
										children: u.label,
									},
									u.id,
								),
					),
				}),
			],
		});
	}),
	eC = new WeakMap(),
	bw = new WeakMap(),
	Sw = new WeakMap();
function eu(e) {
	e.scrollIntoView({ block: "nearest", inline: "nearest" });
}
function hq(e, n) {
	const i = ar(e);
	if (!i.getComputedStyle(n).writingMode.startsWith("horizontal")) return null;
	let o = null,
		u = null,
		l = e.parentElement;
	for (; l && n.contains(l);) {
		const f = i.getComputedStyle(l);
		if (f.overflowY !== "visible" && f.overflowY !== "clip" && l.scrollHeight > l.clientHeight) {
			if (o) return null;
			o = l;
		}
		if (f.overflowX !== "visible" && f.overflowX !== "clip" && l.scrollWidth > l.clientWidth) {
			if (u) return null;
			u = l;
		}
		if (l === n) break;
		l = l.parentElement;
	}
	return u && u !== o ? null : o;
}
function mq(e, n) {
	const i = e.getBoundingClientRect(),
		o = n.getBoundingClientRect(),
		u = o.width / n.offsetWidth || 1,
		l = o.left + n.clientLeft * u,
		f = l + n.clientWidth * u,
		h = n.clientWidth * u,
		m = i.left < l,
		g = i.right > f,
		p = (m && !g && i.width < h) || (g && !m && i.width > h),
		b = (m && !g && i.width > h) || (g && !m && i.width < h);
	let y = 0;
	p ? (y = (i.left - l) / u) : b && (y = (i.right - f) / u);
	const w = o.height / n.offsetHeight || 1,
		E = (i.top + i.height / 2 - (o.top + (n.clientTop + n.clientHeight / 2) * w)) / w;
	n.scrollBy({ left: y, top: E });
}
function tC(e) {
	if (!e) return eu;
	const n = bw.get(e);
	if (n) return n;
	const i = (o) => {
		const { contentElement: u, moves: l, selectElement: f } = e.getState();
		if (!f || l !== eC.get(f) || !u?.contains(o)) return eu(o);
		const h = hq(o, u);
		if (!h) return eu(o);
		mq(o, h);
	};
	return (bw.set(e, i), i);
}
function gq(e) {
	const n = Sw.get(e);
	if (n) return n;
	const i = {
		get current() {
			const { activeId: o, contentElement: u, moves: l, selectElement: f } = e.getState();
			if (!f) return null;
			const h = eC.get(f),
				m = h != null && l !== h,
				g = e.item(o)?.element;
			return m && g ? g : !u || u.querySelector("[data-autofocus=true],[autofocus]") ? null : g || u;
		},
	};
	return (Sw.set(e, i), i);
}
var vq = "input";
function yq(e, n, i) {
	return i ? e.find((o) => !o.disabled && o.value)?.value === n : !1;
}
function ww(e, n) {
	if (!n || e == null) return !1;
	const i = $m(e),
		o = $m(n);
	return i.length !== e.length || o.length !== n.length
		? !1
		: o.length > i.length && o.toLowerCase().startsWith(i.toLowerCase());
}
function pq(e) {
	return e === "inline" || e === "list" || e === "both" || e === "none";
}
function bq(e) {
	return e.find((n) => (n.disabled ? !1 : n.element?.getAttribute("role") !== "tab"))?.id;
}
var Sq = We(function ({
		store: n,
		focusable: i = !0,
		autoSelect: o = !1,
		getAutoSelectId: u,
		setValueOnChange: l,
		showMinLength: f = 0,
		showOnChange: h,
		showOnMouseDown: m,
		showOnClick: g = m,
		showOnKeyDown: p,
		showOnKeyPress: b = p,
		blurActiveItemOnClick: y,
		setValueOnClick: w = !0,
		moveOnKeyPress: E = !0,
		autoComplete: T = "list",
		name: x,
		form: z,
		disabled: j,
		...A
	}) {
		const q = tv(!0),
			N = Rf();
		((n = n || N || q), Zt(n, !1));
		const I = (0, _.useRef)(null),
			[O, L] = M_(),
			$ = (0, _.useRef)(!1),
			ne = (0, _.useRef)(!1),
			M = (0, _.useRef)(null),
			R = () => {
				const de = M.current;
				de != null && (cancelAnimationFrame(de), (M.current = null));
			},
			P = pe(n, ["virtualFocus"], (de) => de.virtualFocus && o),
			Z = T === "inline" || T === "both",
			[G, V] = (0, _.useState)(Z);
		DI(() => {
			Z && V(!0);
		}, [Z]);
		const ee = pe(n, "inputValue"),
			re = pe(n, ["selectedValue"], (de) => {
				if (x && Array.isArray(de.selectedValue)) return de.selectedValue;
			}),
			U = Array.isArray(re),
			te = (0, _.useRef)(void 0);
		(0, _.useEffect)(
			() =>
				nt(n, ["selectedValue", "activeId"], (de, Be) => {
					te.current = Be.selectedValue;
				}),
			[n],
		);
		const Y = pe(n, ["activeValue", "selectedValue", "activeId"], (de) => {
				if (
					Z &&
					G &&
					!(
						de.activeValue &&
						Array.isArray(de.selectedValue) &&
						(de.selectedValue.includes(de.activeValue) || te.current?.includes(de.activeValue))
					)
				)
					return de.activeValue;
			}),
			ue = pe(n, "renderedItems"),
			xe = pe(n, "open"),
			me = pe(n, "contentElement"),
			k = pe(n, "unstable_placing"),
			ae = yq(ue, Y, P),
			W = (0, _.useMemo)(() => {
				if (!Z || !G) return ee;
				if (ae) {
					if (ww(ee, Y)) {
						const de = Y?.slice(ee.length) || "";
						return ee + de;
					}
					return ee;
				}
				return Y || ee;
			}, [Z, G, ae, Y, ee]);
		((0, _.useEffect)(() => {
			const de = I.current;
			if (!de) return;
			const Be = () => V(!0);
			return (
				de.addEventListener("combobox-item-move", Be),
				() => {
					de.removeEventListener("combobox-item-move", Be);
				}
			);
		}, []),
			(0, _.useEffect)(() => {
				if (!Z || !G || !Y || !ae || !ww(ee, Y)) return;
				let de = za;
				return (
					queueMicrotask(() => {
						const Be = I.current;
						if (!Be) return;
						const { start: Rt, end: ft } = Pc(Be),
							pn = ee.length,
							mn = Y.length;
						(ym(Be, pn, mn),
							(de = () => {
								if (!ns(Be)) return;
								const { start: jn, end: le } = Pc(Be);
								jn === pn && le === mn && ym(Be, Rt, ft);
							}));
					}),
					() => de()
				);
			}, [O, Z, G, Y, ae, ee]));
		const fe = Ae(u),
			Ee = (0, _.useRef)(null),
			_e = (0, _.useRef)(void 0),
			Ce = (0, _.useRef)(!1),
			ce = (0, _.useRef)(!1);
		((0, _.useEffect)(() => {
			if (!xe || !me) return;
			const de = Sg(me);
			if (!de) return;
			const Be = () => {
					(($.current = !1), (Ce.current = !0));
				},
				Rt = () => {
					if ((ce.current || (Ce.current = !0), !n || !$.current)) return;
					const { activeId: pn } = n.getState();
					pn !== null && pn !== Ee.current && ($.current = !1);
				},
				ft = { passive: !0, capture: !0 };
			return (
				de.addEventListener("wheel", Be, ft),
				de.addEventListener("touchmove", Be, ft),
				de.addEventListener("scroll", Rt, ft),
				() => {
					(de.removeEventListener("wheel", Be, !0),
						de.removeEventListener("touchmove", Be, !0),
						de.removeEventListener("scroll", Rt, !0));
				}
			);
		}, [xe, me, n]),
			Ne(() => {
				((Ce.current = !1), ee && (ne.current || ($.current = !0)));
			}, [ee]),
			Ne(() => {
				(P !== "always" && xe) || ($.current = xe);
			}, [P, xe]),
			Ne(() => {
				xe || (_e.current = void 0);
			}, [xe]));
		const ve = pe(n, "resetValueOnSelect");
		(rs(() => {
			const de = $.current;
			if (!n || !xe || ne.current || (!de && (!ve || Ce.current))) return;
			const Be = n.getState(),
				{ compositeElement: Rt, activeId: ft, selectElement: pn, selectedValue: mn } = Be;
			if ((Rt && !w_(Rt)) || Be.unstable_placing) return;
			const jn = n.item(ft)?.value,
				le = jn != null && (Array.isArray(mn) ? mn.includes(jn) : mn === jn);
			if (P && de && !(pn && !ee && le)) {
				const Oe = fe(ue),
					ze = Oe !== void 0 ? Oe : (bq(ue) ?? n.first());
				Ee.current = ze;
				const ye = ze ?? null,
					Me = n.item(ye)?.value,
					Yt = _e.current;
				ye !== ft || Yt?.id !== ye || Yt?.value !== Me
					? ((_e.current = { id: ye, value: Me }), n.move(ye))
					: n.setState("activeValue", Me);
			} else {
				const Oe = n.item(ft || n.first())?.element;
				Oe &&
					"scrollIntoView" in Oe &&
					((ce.current = !0),
					Oe.scrollIntoView({ block: "nearest", inline: "nearest" }),
					requestAnimationFrame(() => {
						ce.current = !1;
					}));
			}
		}, [n, xe, k, O, ee, P, ve, fe, ue]),
			(0, _.useEffect)(() => {
				if (!Z) return;
				const de = I.current;
				if (!de) return;
				const Be = [de, me].filter((ft) => !!ft),
					Rt = (ft) => {
						Be.every((pn) => Aa(ft, pn)) && n?.setInputValue(W);
					};
				for (const ft of Be) ft.addEventListener("focusout", Rt);
				return () => {
					for (const ft of Be) ft.removeEventListener("focusout", Rt);
				};
			}, [Z, me, n, W]));
		const Ge = (de) => de.currentTarget.value.length >= f,
			ct = A.onChange,
			mt = ut(h ?? Ge),
			Et = ut(l ?? !n.tag),
			et = Ae((de) => {
				if ((ct?.(de), de.defaultPrevented || !n)) return;
				const Be = de.currentTarget,
					{ value: Rt, selectionStart: ft, selectionEnd: pn } = Be,
					mn = de.nativeEvent;
				if ((($.current = !0), sI(mn) && (mn.isComposing && (($.current = !1), (ne.current = !0)), Z))) {
					const jn = mn.inputType === "insertText" || mn.inputType === "insertCompositionText",
						le = ft === Rt.length;
					V(jn && le);
				}
				if (Et(de)) {
					const jn = Rt === n.getState().inputValue;
					(n.setInputValue(Rt),
						queueMicrotask(() => {
							ym(Be, ft, pn);
						}),
						Z && P && jn && L());
				}
				(mt(de) && n.show(), (!P || !$.current) && n.setActiveId(null));
			});
		(0, _.useEffect)(() => R, []);
		const Ue = A.onCompositionStart,
			Qe = Ae((de) => {
				(R(), ($.current = !1), (ne.current = !0), Ue?.(de));
			}),
			dn = A.onCompositionEnd,
			At = Ae((de) => {
				(($.current = !0),
					(ne.current = !1),
					dn?.(de),
					!de.defaultPrevented &&
						P &&
						(R(),
						(M.current = requestAnimationFrame(() => {
							((M.current = null), !ne.current && L());
						}))));
			}),
			Fn = A.onMouseDown,
			Qn = ut(y ?? (() => n.getState().compositeElementInFocusOrder)),
			_t = ut(w),
			qt = ut(g ?? Ge),
			hn = Ae((de) => {
				(Fn?.(de),
					!de.defaultPrevented &&
						(de.button ||
							de.ctrlKey ||
							(n &&
								(Qn(de) && n.setActiveId(null),
								_t(de) && n.setInputValue(W),
								qt(de) && $c(de.currentTarget, "mouseup", n.show)))));
			}),
			Qt = A.onKeyDown,
			ge = ut(b ?? Ge),
			Te = Ae((de) => {
				if ((Qt?.(de), de.repeat || ($.current = !1), de.defaultPrevented || !n)) return;
				const { open: Be } = n.getState();
				if (Be && de.key === "Enter") {
					de.preventDefault();
					return;
				}
				de.ctrlKey ||
					de.altKey ||
					de.shiftKey ||
					de.metaKey ||
					Be ||
					((de.key === "ArrowUp" || de.key === "ArrowDown") && ge(de) && (de.preventDefault(), n.show()));
			}),
			pt = A.onBlur,
			Ct = Ae((de) => {
				(($.current = !1), pt?.(de));
			}),
			ea = Lr(A.id),
			Fa = pq(T) ? T : void 0,
			ta = pe(n, ["activeId"], (de) => de.activeId === null),
			hi = $a({ disabled: j, "aria-disabled": A["aria-disabled"] }),
			pr = A.composite !== !1,
			[, mi] = N_(pr ? null : n.setCompositeElement),
			br = pe(n, U ? ["compositeElement"] : [], (de) => (U ? de.compositeElement : null));
		((A = Ht(
			A,
			(de) =>
				!x || !Array.isArray(re) || (pr && !br)
					? de
					: (0, S.jsxs)(S.Fragment, {
							children: [
								de,
								re.map((Be, Rt) =>
									(0, S.jsx)("input", { type: "hidden", name: x, form: z, disabled: hi, value: Be }, Rt),
								),
							],
						}),
			[x, z, hi, pr, br, re],
		)),
			(A = {
				role: "combobox",
				"aria-autocomplete": Fa,
				"aria-haspopup": _u(me, "listbox"),
				"aria-expanded": xe,
				"aria-controls": me?.id,
				"data-active-item": ta || void 0,
				value: W,
				...A,
				id: ea,
				name: U ? void 0 : x,
				form: z,
				disabled: j,
				ref: jt(I, n.setInputElement, pr ? void 0 : mi, A.ref),
				onChange: et,
				onCompositionStart: Qe,
				onCompositionEnd: At,
				onMouseDown: hn,
				onKeyDown: Te,
				onBlur: Ct,
			}));
		const tn = tC(n);
		return (
			(A = Xg({
				store: n,
				unstable_scrollIntoView: tn,
				focusable: i,
				...A,
				moveOnKeyPress: (de) => (bg(E, de) ? !1 : (Z && V(!0), !0)),
			})),
			{ autoComplete: "off", ...A }
		);
	}),
	wq = Fe(function (n) {
		const i = Sq(n);
		return Je(vq, i);
	}),
	Eq = "div";
function _q(e, n) {
	if (n != null) return e == null ? !1 : Array.isArray(e) ? e.includes(n) : e === n;
}
function Cq(e) {
	return f_(e) ?? "option";
}
var Tq = We(function ({
		store: n,
		value: i,
		hideOnClick: o,
		setValueOnClick: u,
		selectValueOnClick: l = !0,
		resetValueOnSelect: f,
		focusOnHover: h,
		moveOnKeyPress: m = !0,
		preventScrollOnKeyDown: g,
		getItem: p,
		...b
	}) {
		const y = tv();
		((n = n || y), Zt(n, !1));
		const w = Lr(b.id),
			E = (0, _.useContext)(Y1),
			T = E?.store === n,
			{
				resetValueOnSelectState: x,
				multiSelectable: z,
				selected: j,
				autoFocusSelected: A,
				selectElement: q,
				contentElement: N,
			} = Kc(n, ["selectedValue"], {
				resetValueOnSelectState: "resetValueOnSelect",
				multiSelectable(me) {
					return Array.isArray(me.selectedValue);
				},
				selected(me) {
					return _q(me.selectedValue, i);
				},
				autoFocusSelected(me) {
					return i == null
						? !1
						: Array.isArray(me.selectedValue)
							? me.selectedValue[me.selectedValue.length - 1] === i
							: me.selectedValue === i;
				},
				selectElement: "selectElement",
				contentElement: "contentElement",
			}),
			I = !!q,
			O = !!q,
			L = $a(b),
			$ = (0, _.useCallback)(
				(me) => {
					const k = { ...me, value: O && L ? void 0 : i };
					return p ? p(k) : k;
				},
				[O, L, i, p],
			);
		((u = u ?? (!O && !z)), (o = o ?? (i != null && !z)), (g = g ?? O));
		const ne = T ? E?.role : _u(N),
			M = Cq(typeof ne == "string" ? ne : void 0),
			R = b.onClick,
			P = ut(u),
			Z = ut(l),
			G = ut(f ?? x),
			V = ut(o),
			ee = Ae((me) => {
				(R?.(me),
					!me.defaultPrevented &&
						(v_(me) ||
							g_(me) ||
							(i != null &&
								(Z(me) &&
									(G(me) && n?.resetInputValue(),
									n?.setSelectedValue((k) =>
										Array.isArray(k) ? (k.includes(i) ? k.filter((ae) => ae !== i) : [...k, i]) : i,
									)),
								P(me) && n?.setInputValue(i)),
							V(me) && n?.hide())));
			}),
			re = b.onKeyDown,
			U = Ae((me) => {
				if ((re?.(me), me.defaultPrevented)) return;
				const k = n?.getState().compositeElement;
				if (!k || ns(k)) return;
				const ae = me.key.length === 1 && !me.ctrlKey && !me.metaKey,
					W = (ff() ? me.metaKey : me.ctrlKey) && me.key.toLowerCase() === "v",
					fe = me.key === "Backspace" || me.key === "Delete";
				if (ae || W || fe) {
					if (k === q) return;
					if (yr(k)) {
						(queueMicrotask(() => k.focus()), n?.setInputValue(k.value));
						return;
					}
					(k.focus(), "value" in k && typeof k.value == "string" && n?.setInputValue(k.value));
				}
			});
		((O || z) && j != null && (b = { "aria-selected": j, ...b }),
			(b = Ht(
				b,
				(me) =>
					(0, S.jsx)(P3.Provider, { value: i, children: (0, S.jsx)($3.Provider, { value: j ?? !1, children: me }) }),
				[i, j],
			)));
		const te = I ? A : void 0;
		((b = { role: M, children: i, ...b, id: w, onClick: ee, onKeyDown: U }),
			b.autoFocus === void 0 && te !== void 0 && ((b.autoFocus = !1), (b["data-autofocus"] = te || void 0)));
		const Y = ut(m),
			ue = tC(n);
		b = ev({
			store: n,
			unstable_scrollIntoView: ue,
			...b,
			getItem: $,
			preventScrollOnKeyDown: g,
			moveOnKeyPress: (me) => {
				if (!Y(me)) return !1;
				const k = new Event("combobox-item-move");
				return (n?.getState().compositeElement?.dispatchEvent(k), !0);
			},
		});
		const xe = ut(h ?? O);
		return (
			(b = Wg({
				store: n,
				...b,
				focusOnHover(me) {
					return !n.getState().open || !xe(me) ? !1 : n.getState().open;
				},
			})),
			b
		);
	}),
	xq = Tu(
		Fe(function (n) {
			const i = Tq(n);
			return Je(Eq, i);
		}),
	),
	Oq = "div",
	nC = We(function ({ store: n, alwaysVisible: i, ...o }) {
		const u = tv(!0),
			l = V3();
		n = n || l;
		const f = !!n && n === u;
		Zt(n, !1);
		const h = o.onFocus,
			m = Ae((P) => {
				if ((h?.(P), P.defaultPrevented || !cn(P))) return;
				const Z = n.getState().compositeElement;
				if (!Z || !ln(Z)) return;
				const G = P.currentTarget;
				queueMicrotask(() => {
					qa(G) === G && Z.focus();
				});
			}),
			g = (0, _.useRef)(null),
			p = Lr(o.id),
			b = pe(n, "mounted"),
			y = Nu(b, o.hidden, i),
			w = y ? { ...o.style, display: "none" } : o.style,
			E = pe(n, ["selectedValue"], (P) => Array.isArray(P.selectedValue)),
			T = MS(g, "role", o.role),
			x = (0, _.useMemo)(() => ({ store: n, role: T }), [n, T]),
			z = ((T === "listbox" || T === "tree" || T === "grid") && E) || void 0,
			[j, A] = (0, _.useState)(!1),
			q = pe(n, "contentElement"),
			N = (0, _.useContext)(yw),
			I = (0, _.useState)(),
			[O, L] = N || I,
			$ = (0, _.useMemo)(() => [O, L], [O, L]);
		(Ne(() => {
			if (!b) return;
			const P = g.current;
			if (!P || q !== P) return;
			const Z = () => {
					A(!!P.querySelector("[data-combobox-list]"));
				},
				G = new MutationObserver(Z);
			return (G.observe(P, { subtree: !0, childList: !0 }), Z(), () => G.disconnect());
		}, [b, q]),
			j || (o = { role: "listbox", "aria-multiselectable": z, ...o }),
			(o = Ht(
				o,
				(P) =>
					(0, S.jsx)(B3, {
						value: n,
						children: (0, S.jsx)(yw.Provider, {
							value: $,
							children: (0, S.jsx)(k_.Provider, {
								value: L,
								children: (0, S.jsx)(Y1.Provider, { value: x, children: P }),
							}),
						}),
					}),
				[n, x, $],
			)));
		const ne = p && (!u || !f) ? n.setContentElement : null,
			M = pe(n, ["labelElement", "selectLabelElement"], (P) => (O ? null : P.selectLabelElement || P.labelElement));
		MS(M, "id");
		const R = O || M?.id;
		return (
			(o = {
				"data-combobox-list": "",
				"aria-labelledby": o["aria-label"] != null ? void 0 : R,
				hidden: y,
				...o,
				id: p,
				onFocus: m,
				ref: jt(ne, g, o.ref),
				style: w,
				tabIndex: -1,
			}),
			o
		);
	}),
	XL = Fe(function (n) {
		const i = nC(n);
		return Je(Oq, i);
	}),
	Aq = "div";
function Rq(e, ...n) {
	if (!e) return !1;
	if ("id" in e) {
		const i = n
			.filter(Boolean)
			.map((o) => `[aria-controls~="${o}"]`)
			.join(", ");
		return i ? e.matches(i) : !1;
	}
	return !1;
}
var Nq = We(function ({
		store: n,
		modal: i,
		tabIndex: o,
		alwaysVisible: u,
		resetOnEscape: l,
		autoFocusOnHide: f = !0,
		hideOnInteractOutside: h = !0,
		unstable_treeSnapshotKey: m,
		...g
	}) {
		const p = Rf();
		((n = n || p), Zt(n, !1));
		const b = pe(n, "compositeElement"),
			y = pe(n, "inputElement"),
			w = pe(n, "selectElement"),
			E = (0, _.useRef)(!1),
			T = !!w,
			x = pe(n, "selectOnMove"),
			z = (0, _.useRef)(null),
			j = (0, _.useRef)(!1),
			A = (0, _.useRef)(!1),
			q = (0, _.useRef)(null),
			N = (0, _.useRef)(n.getState().selectedValue);
		(0, _.useEffect)(() => {
			const Z = n.getState();
			j.current = Z.open;
			let G = Z.moves;
			return (
				(N.current = Z.selectedValue),
				nt(n, ["open", "moves", "selectedValue"], (V, ee) => {
					if (!V.open) {
						(ee.open && (A.current = j.current), (j.current = !1));
						return;
					}
					if (!ee.open) {
						const re = q.current;
						(re !== null ? ((j.current = re), (q.current = null)) : (j.current = !0), (G = V.moves));
					}
					(V.moves !== G && (j.current = !1), j.current && (N.current = V.selectedValue));
				})
			);
		}, [n]);
		const I = ut(l ?? x),
			O = pe(n.tag, ["renderedItems"], (Z) => Z?.renderedItems.length),
			L = (0, _.useMemo)(() => [m, O], [m, O]);
		((g = nC({ store: n, alwaysVisible: u, ...g })), (g = Af({ store: n, typeahead: !y, ...g })));
		const $ = ut(g.hideOnEscape ?? !0),
			ne = g.onClose,
			M = g.getPersistentElements,
			R = Ae((Z) => {
				if (!$(Z)) return !1;
				const G = { event: Z, defaultPrevented: Z.defaultPrevented, cancelBubble: Z.cancelBubble };
				return (
					(z.current = G),
					setTimeout(() => {
						z.current === G && (z.current = null);
					}),
					!0
				);
			}),
			P = Ae((Z) => {
				const G = z.current;
				if (((z.current = null), ne?.(Z), Z.defaultPrevented)) {
					if (n.getState().open) return;
					((q.current = A.current),
						queueMicrotask(() => {
							q.current = null;
						}));
					return;
				}
				G &&
					((G.event.defaultPrevented && !G.defaultPrevented) ||
						(G.event.cancelBubble && !G.cancelBubble) ||
						Array.isArray(n.getState().selectedValue) ||
						(I(G.event) && n.setSelectedValue(N.current)));
			});
		return (
			(g = Kg({
				store: n,
				modal: i,
				alwaysVisible: u,
				backdrop: !1,
				autoFocusOnShow: T,
				initialFocus: T ? y || gq(n) : void 0,
				finalFocus: w || b,
				preserveTabOrderAnchor: null,
				...g,
				unstable_treeSnapshotKey: L,
				hideOnEscape: R,
				onClose: P,
				getPersistentElements() {
					const Z = M?.() || [];
					if (!i || !n) return Z;
					const { compositeElement: G, contentElement: V, inputElement: ee, selectElement: re } = n.getState(),
						U = [G, ee, re],
						te = re || ee || G;
					if (!te) return Z;
					const Y = new Set(Z),
						ue = (ae) => {
							ae && (V?.contains(ae) || Y.add(ae));
						};
					U.forEach(ue);
					const xe = Ke(te),
						me = new Set();
					for (const ae of [V, ...U]) ae?.id && me.add(`[aria-controls~="${ae.id}"]`);
					if (!me.size) return [...Y];
					const k = [...me].join(",");
					return (xe.querySelectorAll(k).forEach(ue), [...Y]);
				},
				autoFocusOnHide(Z) {
					return bg(f, Z) ? !1 : E.current ? ((E.current = !1), !1) : !0;
				},
				hideOnInteractOutside(Z) {
					const G = n?.getState(),
						V = G?.contentElement?.id,
						ee = G?.compositeElement?.id;
					if (Rq(Z.target, V, ee)) return !1;
					const re = typeof h == "function" ? h(Z) : h;
					return (re && (E.current = Z.type === "click"), re);
				},
			})),
			g
		);
	}),
	Mq = Mu(
		Fe(function (n) {
			const i = Nq(n);
			return Je(Aq, i);
		}),
		Rf,
	),
	JL = (0, _.createContext)(null),
	WL = (0, _.createContext)(null),
	Vu = Ur([xf], [ju]),
	Dq = Vu.useContext,
	e6 = Vu.useScopedContext,
	t6 = Vu.useProviderContext,
	n6 = Vu.ContextProvider,
	r6 = Vu.ScopedContextProvider,
	zq = wg() && h_();
function Iq({ tag: e, ...n } = {}) {
	const i = vf(n.store, P_(e, ["value", "rtl"])),
		o = ke(n.defaultInputValue, n.defaultValue);
	({ ...n });
	const u = e?.getState(),
		l = i?.getState(),
		f = ke(n.activeId, l?.activeId, n.defaultActiveId, null),
		h = j1({
			...n,
			activeId: f,
			compositeElementInFocusOrder: ke(
				n.compositeElementInFocusOrder,
				n.includesBaseElement,
				l?.compositeElementInFocusOrder,
				l?.includesBaseElement,
				!0,
			),
			orientation: ke(n.orientation, l?.orientation, "vertical"),
			focusLoop: ke(n.focusLoop, l?.focusLoop, !0),
			focusWrap: ke(n.focusWrap, l?.focusWrap, !0),
			virtualFocus: ke(n.virtualFocus, l?.virtualFocus, !0),
		}),
		m = K1({ ...n, placement: ke(n.placement, l?.placement, "bottom-start") }),
		g = ke(n.inputValue, n.value, l?.inputValue, l?.value, o, ""),
		p = ke(n.selectedValue, l?.selectedValue, u?.values, n.defaultSelectedValue, "");
	let b =
		n.selectedValue === void 0 &&
		l?.selectedValue === void 0 &&
		u?.values === void 0 &&
		n.defaultSelectedValue === void 0;
	const y = Array.isArray(p),
		w = {
			...h.getState(),
			...m.getState(),
			inputValue: g,
			value: g,
			selectedValue: p,
			resetValueOnSelect: ke(n.resetValueOnSelect, l?.resetValueOnSelect, y),
			resetValueOnHide: ke(n.resetValueOnHide, l?.resetValueOnHide, y && !e),
			selectOnMove: ke(n.selectOnMove, l?.selectOnMove, !1),
			activeValue: l?.activeValue,
			inputElement: ke(l?.inputElement, null),
			labelElement: ke(l?.labelElement, null),
			selectElement: ke(l?.selectElement, null),
			selectLabelElement: ke(l?.selectLabelElement, null),
		},
		E = or(w, h, m, i);
	yt(E, () =>
		en(
			nt(E, ["inputValue"], (O) => {
				E.setState("value", O.inputValue);
			}),
			nt(E, ["value"], (O) => {
				E.setState("inputValue", O.value);
			}),
		),
	);
	let T = !1;
	const x = new Set();
	(n.focusLoop === void 0 && l?.focusLoop === void 0 && x.add("focusLoop"),
		n.focusWrap === void 0 && l?.focusWrap === void 0 && x.add("focusWrap"),
		n.compositeElementInFocusOrder === void 0 &&
			n.includesBaseElement === void 0 &&
			l?.compositeElementInFocusOrder === void 0 &&
			l?.includesBaseElement === void 0 &&
			x.add("compositeElementInFocusOrder"),
		n.resetValueOnSelect === void 0 && l?.resetValueOnSelect === void 0 && x.add("resetValueOnSelect"));
	let z = w.compositeElement === w.selectElement ? w.selectElement : null;
	const j = w.selectElement || w.compositeElement || w.disclosureElement;
	let A = w.anchorElement === j ? w.anchorElement : null;
	(yt(E, () =>
		nt(E, ["compositeElement", "selectElement"], (O) => {
			if (!(!O.selectElement && !z)) {
				if (O.compositeElement && O.compositeElement === O.selectElement) {
					z = O.selectElement;
					return;
				}
				if (O.compositeElement && O.compositeElement !== z) {
					z = null;
					return;
				}
				((z = O.selectElement), E.setState("compositeElement", z));
			}
		}),
	),
		yt(E, () =>
			nt(E, ["selectElement"], (O) => {
				if (!O.selectElement) return;
				const { focusLoop: L, focusWrap: $, compositeElementInFocusOrder: ne, resetValueOnSelect: M } = E.getState();
				return (
					x.has("focusLoop") && h.setState("focusLoop", !1),
					x.has("focusWrap") && h.setState("focusWrap", !1),
					x.has("compositeElementInFocusOrder") && h.setState("compositeElementInFocusOrder", !1),
					x.has("resetValueOnSelect") && E.setState("resetValueOnSelect", !0),
					() => {
						const R = E.getState();
						(x.has("focusLoop") && !R.focusLoop && h.setState("focusLoop", L),
							x.has("focusWrap") && !R.focusWrap && h.setState("focusWrap", $),
							x.has("compositeElementInFocusOrder") &&
								!R.compositeElementInFocusOrder &&
								h.setState("compositeElementInFocusOrder", ne),
							x.has("resetValueOnSelect") && R.resetValueOnSelect && E.setState("resetValueOnSelect", M));
					}
				);
			}),
		),
		yt(E, () =>
			nt(E, ["anchorElement", "compositeElement", "disclosureElement", "selectElement"], (O) => {
				if (O.anchorElement && O.anchorElement !== A) {
					A = null;
					return;
				}
				((A = O.selectElement || O.compositeElement || O.disclosureElement), E.setState("anchorElement", A));
			}),
		),
		yt(E, () =>
			nt(E, ["items", "selectedValue", "selectElement"], (O, L) => {
				if (b) {
					if (O.selectedValue !== L.selectedValue) {
						b = !1;
						return;
					}
					O.selectElement &&
						queueMicrotask(() => {
							if (!b) return;
							const $ = E.getState();
							if (!$.selectElement) return;
							const ne = $.items.find((M) => !M.disabled && M.value != null);
							ne?.value != null && ((b = !1), E.setState("selectedValue", ne.value));
						});
				}
			}),
		),
		zq &&
			yt(E, () =>
				nt(E, ["virtualFocus"], () => {
					E.setState("virtualFocus", !1);
				}),
			),
		yt(E, () => {
			if (e)
				return en(
					nt(E, ["selectedValue"], (O) => {
						Array.isArray(O.selectedValue) && e.setValues(O.selectedValue);
					}),
					nt(e, ["values"], (O) => {
						E.setState("selectedValue", O.values);
					}),
				);
		}),
		yt(E, () =>
			nt(E, ["resetValueOnHide", "mounted"], (O) => {
				O.resetValueOnHide && (O.mounted || E.setState("inputValue", g));
			}),
		),
		yt(E, () =>
			nt(E, ["open"], (O) => {
				if (O.open) {
					T = !0;
					return;
				}
				((T = !1), E.setState("activeId", f), E.setState("moves", 0));
			}),
		),
		yt(E, () =>
			nt(E, ["moves", "activeId"], (O, L) => {
				(O.moves !== L.moves && (T = !1),
					O.activeId !== L.activeId && (T = !1),
					O.moves === L.moves && E.setState("activeValue", void 0));
			}),
		),
		yt(E, () =>
			pu(E, ["moves", "renderedItems"], (O, L) => {
				if (O.moves === L.moves) return;
				const { activeId: $ } = E.getState(),
					ne = h.item($);
				E.setState("activeValue", ne?.value);
			}),
		),
		yt(E, () =>
			nt(E, ["items", "mounted", "open", "selectedValue", "selectElement"], (O) => {
				if (!O.selectElement || (O.mounted && !T)) return;
				const L = Array.isArray(O.selectedValue) ? O.selectedValue : [O.selectedValue],
					$ = L[L.length - 1];
				if ($ == null) return;
				const ne = O.items.find((M) => !M.disabled && M.value === $);
				ne && ((T = !1), E.setState("activeId", ne.id));
			}),
		),
		yt(E, () =>
			pu(E, ["selectOnMove", "moves"], (O) => {
				const { activeId: L, open: $, selectedValue: ne, selectElement: M } = E.getState();
				if (!M || (!O.selectOnMove && $) || Array.isArray(ne) || !O.moves || !L) return;
				const R = h.item(L);
				!R || R.disabled || R.value == null || E.setState("selectedValue", R.value);
			}),
		));
	const q = (O) => {
			E.setState("inputValue", O);
		},
		N = () => q(w.inputValue),
		I = (O, L) => {
			(x.delete(O),
				O === "includesBaseElement" && x.delete("compositeElementInFocusOrder"),
				O === "selectedValue" && (b = !1),
				E.setState(O, L));
		};
	return {
		...m,
		...h,
		...E,
		setState: I,
		tag: e,
		setInputValue: q,
		resetInputValue: N,
		setValue: q,
		resetValue: N,
		setSelectedValue: (O) => I("selectedValue", O),
		setInputElement: (O) => E.setState("inputElement", O),
		setLabelElement: (O) => E.setState("labelElement", O),
		setSelectElement: (O) => E.setState("selectElement", O),
		setSelectLabelElement: (O) => E.setState("selectLabelElement", O),
	};
}
function kq(e) {
	const n = Dq();
	return ((e = { ...e, tag: e.tag !== void 0 ? e.tag : n }), g3(e));
}
function jq(e, n, i) {
	rs(n, [i.tag, n]);
	const o = { inputValue: i.inputValue ?? i.value, setInputValue: i.setInputValue ?? i.setValue };
	return (
		Dt(e, o, "inputValue", "setInputValue"),
		Dt(e, i, "selectedValue", "setSelectedValue"),
		Dt(e, i, "selectOnMove"),
		Dt(e, i, "resetValueOnHide"),
		Dt(e, i, "resetValueOnSelect"),
		Object.assign(B1(G1(e, n, i), n, i), { tag: i.tag })
	);
}
function qq(e = {}) {
	e = kq(e);
	const [n, i] = yf(Iq, e);
	return jq(n, i, e);
}
var Lq = be.union(
		be.literal("thumbs_up"),
		be.literal("heart"),
		be.literal("laugh"),
		be.literal("wow"),
		be.literal("sad"),
		be.literal("party"),
		be.literal("rocket"),
		be.literal("eyes"),
	),
	i6 = be.object({ fileNodeId: be.string(), name: be.string() }),
	a6 = be.union(be.literal("read"), be.literal("write"), be.literal("manage")),
	Uq = be.object({ message: be.string(), name: be.optional(be.string()) }),
	Vq = be.union(
		be.object({
			kind: be.literal("message"),
			messageId: be.id("messages"),
			revision: be.number(),
			sequence: be.number(),
		}),
		be.object({ kind: be.literal("channel"), channelId: be.id("channels"), revision: be.number() }),
		be.object({ kind: be.literal("reaction"), messageId: be.id("messages"), token: Lq, on: be.boolean() }),
		be.object({
			kind: be.literal("membership"),
			channelId: be.id("channels"),
			membershipRevision: be.number(),
			left: be.boolean(),
			deleted: be.boolean(),
		}),
	),
	o6 = be.union(be.object({ _yay: Vq }), be.object({ _nay: Uq })),
	s6 = be.union(
		be.object({
			kind: be.literal("block"),
			messageId: be.id("messages"),
			rootSequence: be.number(),
			replySequence: be.number(),
			renderedBlock: be.string(),
			sourceRevision: be.number(),
		}),
		be.object({ kind: be.literal("header"), name: be.string(), topic: be.string() }),
		be.object({ kind: be.literal("archive"), archived: be.boolean() }),
	),
	u6 = be.union(
		be.literal("auth_expired"),
		be.literal("permission"),
		be.literal("sponsor_gone"),
		be.literal("conflict"),
		be.literal("too_large"),
		be.literal("temporary"),
	),
	l6 = be.object({ failures: be.number(), since: be.number() });
function rC(e) {
	if (e.text.trim() === "" && e.attachments.length === 0) return "Enter a message or attach a file.";
	if (e.attachments.length > 20 || e.attachments.some((i) => !i.fileNodeId || !i.name))
		return "A message can attach up to 20 named files.";
	if (e.mentions.length > 50 || e.mentions.some((i) => !i)) return "A message can mention up to 50 people.";
	const n = {
		text: e.text,
		attachments: e.attachments,
		editedAt: null,
		deletedAt: null,
		...(e.mentions.length > 0 ? { mentions: e.mentions } : {}),
		...(e.authorName !== null ? { authorName: e.authorName } : {}),
	};
	return new TextEncoder().encode(JSON.stringify(n)).byteLength > 16384
		? "This message is too long to store. Shorten it and send again."
		: null;
}
var Bq = { text: "", attachments: [], mentions: [], pending: [] },
	Ew = new WeakMap();
function Pq() {
	const e = new Map(),
		n = new Set();
	return {
		get: (i) => e.get(i) ?? Bq,
		subscribe: (i) => (
			n.add(i),
			() => {
				n.delete(i);
			}
		),
		set: (i, o) => {
			if (o.text.length > 16384) return "This draft is too long. Shorten it before adding more text.";
			if (o.mentions.length > 50) return "A message can mention up to 50 people.";
			const u = o.text !== "" || o.attachments.length > 0 || o.pending.length > 0;
			if (u && !e.has(i) && e.size >= 20) return "You have 20 saved drafts. Send or clear one before starting another.";
			if (
				o.pending.length > 5 ||
				[...e.entries()].reduce((l, [f, h]) => l + (f === i ? 0 : h.pending.length), o.pending.length) > 20
			)
				return "Retry or remove an unconfirmed message before sending another.";
			u ? e.set(i, o) : e.delete(i);
			for (const l of n) l();
			return null;
		},
	};
}
function iC(e, n) {
	let i = Ew.get(e);
	i || ((i = Pq()), Ew.set(e, i));
	const o = i;
	return {
		value: (0, _.useSyncExternalStore)(o.subscribe, () => o.get(n)),
		get: () => o.get(n),
		set: (u) => o.set(n, u),
	};
}
function aC(e) {
	const n = "rootMessageId" in e.target,
		i = 3112960 - (n ? 32768 : 0),
		o = e.enabled || e.retain,
		[u, l] = (0, _.useState)(null),
		f = Po(je.messages.get, o && u ? { messageId: u._id } : "skip"),
		h = Po(je.messages.latest_roots, o && "channelId" in e.target ? e.target : "skip"),
		m = Po(je.messages.latest_replies, o && "rootMessageId" in e.target ? e.target : "skip"),
		g = n ? m : h,
		[p, b] = (0, _.useState)(null),
		y = (0, _.useRef)(0),
		w = (0, _.useRef)(new Map()),
		E = (0, _.useRef)({ head: null, rows: [] }),
		T = "rootMessageId" in e.target ? e.target.rootMessageId : e.target.channelId,
		x = o && (g !== null || e.retain),
		z = (0, _.useMemo)(
			() =>
				Object.fromEntries(
					(x ? (p?.pages ?? []) : []).map((U) => [
						String(U.id),
						{
							query: n ? je.messages.list_replies : je.messages.list_roots,
							args: {
								...(n ? { rootMessageId: T } : { channelId: T }),
								anchorSequence: p.anchor,
								paginationOpts: { numItems: 50, cursor: U.cursor, ...(U.endCursor ? { endCursor: U.endCursor } : {}) },
							},
						},
					]),
				),
			[x, p, n, T],
		),
		j = ig(z),
		A = e.retain ? E.current.head : (g ?? null),
		q = g === null && !e.retain,
		N = new Set(p?.pages.map((U) => U.id));
	for (const U of w.current.keys()) (!N.has(U) || q || !o) && w.current.delete(U);
	const I =
			p?.pages.map((U) => {
				const te = j[String(U.id)];
				return (
					e.enabled && g !== null && te && !(te instanceof Error) && w.current.set(U.id, te),
					{ descriptor: U, result: te ?? w.current.get(U.id) }
				);
			}) ?? [],
		O = I.find((U) => U.result instanceof Error)?.result,
		L = I.filter((U) => U.result !== void 0 && !(U.result instanceof Error)),
		$ = p === null ? (A?.messages ?? []) : L.flatMap((U) => U.result.page),
		ne = f === void 0 ? u : f,
		M =
			ne &&
			("rootMessageId" in e.target ? ne.rootMessageId === e.target.rootMessageId : ne.rootMessageId === null) &&
			ne.deletedAt === null &&
			!$.some((U) => U._id === ne._id)
				? [...$, ne].sort((U, te) => te.sequence - U.sequence)
				: $,
		R = e.retain ? E.current.rows : q ? [] : e.enabled ? M : [],
		P = new TextEncoder().encode(JSON.stringify({ rows: R, head: A })).byteLength,
		Z = L.at(-1),
		G = e.enabled && g !== null && (A === null || I.some((U) => j[String(U.descriptor.id)] === void 0));
	((0, _.useEffect)(() => {
		((!e.enabled && !e.retain) || q || (!e.retain && (f === null || f?.deletedAt != null))) && l(null);
	}, [e.enabled, e.retain, q, f]),
		(0, _.useEffect)(() => {
			!e.enabled && !e.retain
				? ((E.current = { head: null, rows: [] }), b(null))
				: e.enabled && (E.current = { head: A, rows: R });
		}, [e.enabled, e.retain, A, R]),
		(0, _.useEffect)(() => {
			if (!p || !e.enabled) return;
			const U = L.some(({ descriptor: te, result: Y }) => !te.endCursor && !Y.isDone);
			if (L.some(({ result: te }) => te.pageStatus === "SplitRequired")) {
				const te = $[0]?.sequence ?? p.anchor;
				b({ anchor: te, pages: [{ id: ++y.current, cursor: null }], newerAnchor: p.newerAnchor, extend: !1 });
			} else
				P > i && p.pages.length > 1
					? b({ ...p, pages: p.pages.slice(1), newerAnchor: $[0]?.sequence ?? p.anchor })
					: p.extend && Z
						? b({
								...p,
								extend: !1,
								pages: Z.result.isDone
									? p.pages
									: [
											...p.pages.map((te) => ({ ...te, endCursor: Z.result.continueCursor })),
											{ id: ++y.current, cursor: Z.result.continueCursor },
										],
							})
						: U &&
							b({
								...p,
								pages: p.pages.map((te) => {
									const Y = j[String(te.id)];
									return !te.endCursor && Y && !(Y instanceof Error) && !Y.isDone
										? { ...te, endCursor: Y.continueCursor }
										: te;
								}),
							});
		}, [p, e.enabled, j, P]));
	const V = () => b(null),
		ee = () => {
			if (!e.enabled || G || !A) return;
			if (!p) {
				(A.messages.at(-1)?.sequence ?? 0) > 1 &&
					b({ anchor: A.sequence, pages: [{ id: ++y.current, cursor: null }], newerAnchor: A.sequence, extend: !0 });
				return;
			}
			if (!Z || Z.result.isDone) return;
			const U = [...p.pages, { id: ++y.current, cursor: Z.result.continueCursor }],
				te = n ? 2 : 5;
			b({ ...p, pages: U.slice(-te), newerAnchor: U.length > te ? ($[0]?.sequence ?? p.anchor) : p.newerAnchor });
		},
		re = () => {
			!p?.newerAnchor ||
				!e.enabled ||
				G ||
				(p.newerAnchor >= (A?.sequence ?? 0)
					? V()
					: b({
							anchor: p.newerAnchor,
							pages: [{ id: ++y.current, cursor: null }],
							newerAnchor: Math.min(A?.sequence ?? p.newerAnchor, p.newerAnchor + 50),
							extend: !1,
						}));
		};
	return {
		rows: R,
		editingMessageId: u?._id ?? null,
		setEditingMessage: l,
		denied: q,
		loading: G,
		error: q ? "Messages are unavailable. Your access may have changed." : O instanceof Error ? O.message : null,
		sequence: A?.sequence ?? 0,
		atLatest: p === null,
		hasOlder: p === null ? (A?.messages.at(-1)?.sequence ?? 0) > 1 : !!Z && !Z.result.isDone,
		hasNewer: p !== null,
		newCount: p ? Math.max(0, (A?.sequence ?? 0) - p.anchor) : 0,
		older: ee,
		newer: re,
		latest: V,
	};
}
var _w = 128;
function $q(e) {
	return new TextEncoder().encode(e).byteLength;
}
function Hq(e) {
	if (e === null) return null;
	const n = e
		.replace(/[\p{Cc}\p{Cf}]+/gu, " ")
		.replace(/\\/g, "\\\\")
		.replace(/\*/g, "\\*")
		.trim();
	if (n === "") return null;
	if ($q(n) <= _w) return n;
	const i = new TextEncoder().encode(n).slice(0, _w);
	return new TextDecoder().decode(i).replace(/�$/, "");
}
function oC(e) {
	const n = vr(),
		i = Ma(je.messages.send),
		o = Ma(je.messages.reply),
		u = nE(je.files.authorize_selection),
		l = (0, _.useRef)(new Set()),
		f = (0, _.useRef)(e.onRequestSettled);
	f.current = e.onRequestSettled;
	const [h, m] = (0, _.useState)(null),
		g = async (b) => {
			if (l.current.has(b.clientRequestId)) return;
			if (!n.ready || !n.can_request_now()) {
				e.draft.set({
					...e.draft.get(),
					pending: e.draft
						.get()
						.pending.map((E) =>
							E.clientRequestId === b.clientRequestId
								? { ...E, status: "failed", error: "Chitchat is reconnecting. Retry when it is ready." }
								: E,
						),
				});
				return;
			}
			(l.current.add(b.clientRequestId),
				e.onRequestStart(),
				e.draft.set({
					...e.draft.get(),
					pending: e.draft
						.get()
						.pending.map((E) =>
							E.clientRequestId === b.clientRequestId ? { ...E, status: "sending", error: null } : E,
						),
				}));
			const y = { clientRequestId: b.clientRequestId, text: b.text, attachments: b.attachments, mentions: b.mentions },
				w = () => (e.rootMessageId ? o({ ...y, rootMessageId: e.rootMessageId }) : i({ ...y, channelId: e.channelId }));
			try {
				let E = await w();
				if (E._nay?.message === "Check attachment access again before sending.") {
					const T = await u({
						pressToken: await e.client.getToken(),
						fileNodeIds: b.attachments.map((x) => x.fileNodeId),
					});
					if (T._nay) throw new Error(T._nay.message);
					if (b.attachments.some((x) => !T._yay.some((z) => z.fileNodeId === x.fileNodeId && z.name === x.name)))
						throw new Error("An attachment was renamed. Remove this pending send and select the file again.");
					if (!n.can_request_now()) throw new Error("Chitchat is reconnecting. Retry when it is ready.");
					E = await w();
				}
				if (E._nay) throw new Error(E._nay.message);
				e.draft.set({
					...e.draft.get(),
					pending: e.draft.get().pending.filter((T) => T.clientRequestId !== b.clientRequestId),
				});
			} catch (E) {
				e.draft.set({
					...e.draft.get(),
					pending: e.draft
						.get()
						.pending.map((T) =>
							T.clientRequestId === b.clientRequestId ? { ...T, status: "failed", error: af(E) } : T,
						),
				});
			} finally {
				(l.current.delete(b.clientRequestId), f.current());
			}
		};
	return {
		enqueue: (b, y, w) => {
			if (!e.canWrite || !n.canSend || !n.can_request_now())
				return (m("Chitchat is reconnecting or read-only. Your draft is kept."), !1);
			const E = rC({ text: b, attachments: y, mentions: w, authorName: Hq(n.member?.displayName ?? null) });
			if (E) return (m(E), !1);
			const T = {
					clientRequestId: crypto.randomUUID(),
					text: b,
					attachments: y,
					mentions: w,
					status: "sending",
					error: null,
				},
				x = e.draft.set({
					...e.draft.get(),
					text: "",
					attachments: [],
					mentions: [],
					pending: [...e.draft.get().pending, T],
				});
			return x ? (m(x), !1) : (m(null), g(T), !0);
		},
		retry: (b) => void g(b),
		error: h,
		busy: e.draft.value.pending.some((b) => b.status === "sending"),
	};
}
function Zq(e) {
	const [n, i] = (0, _.useState)({}),
		[o, u] = (0, _.useState)(!1),
		[l, f] = (0, _.useState)(null),
		h = (0, _.useRef)(new Map()),
		m = (0, _.useRef)(null);
	(0, _.useEffect)(() => {
		m.current && (h.current.get(m.current)?.focus(), (m.current = null));
	}, [n]);
	const g = async (p) => {
		(u(!0), f(null), (m.current = p));
		try {
			const b = await e.client.fetchJson("/api/v1/files/download-urls", {
				fileNodeIds: e.attachments.map((w) => w.fileNodeId),
				download: !0,
			});
			if (b.status !== 200 || !b.body) throw new Error(b.body?.message ?? "The file links are unavailable.");
			i(Object.fromEntries(b.body.items.map((w) => [w.fileNodeId, { url: w.url, expiresAt: w.expiresAt }])));
			const y = b.body.errors.find((w) => w.fileNodeId === p);
			y && f(y.message);
		} catch (b) {
			f(af(b));
		} finally {
			u(!1);
		}
	};
	return (0, S.jsxs)("div", {
		className: "message-attachments",
		children: [
			e.attachments.map((p) =>
				(0, S.jsx)(
					"span",
					{
						className: "attachment",
						children: n[p.fileNodeId]
							? (0, S.jsxs)(S.Fragment, {
									children: [
										(0, S.jsx)("a", {
											ref: (b) => {
												b ? h.current.set(p.fileNodeId, b) : h.current.delete(p.fileNodeId);
											},
											className: "attachment-link",
											href: n[p.fileNodeId].url,
											download: p.name,
											rel: "noreferrer",
											onClick: (b) => {
												n[p.fileNodeId].expiresAt <= Date.now() &&
													(b.preventDefault(), f("This download link expired. Use Refresh link to try again."));
											},
											children: p.name,
										}),
										(0, S.jsx)("button", {
											type: "button",
											className: "attachment-button",
											disabled: o,
											onClick: () => void g(p.fileNodeId),
											children: "Refresh link",
										}),
									],
								})
							: (0, S.jsx)("button", {
									type: "button",
									className: "attachment-button",
									disabled: o,
									onClick: () => void g(p.fileNodeId),
									children: o ? `Getting link for ${p.name}…` : p.name,
								}),
					},
					p.fileNodeId,
				),
			),
			l ? (0, S.jsx)("span", { className: "attachment-error", role: "alert", children: l }) : null,
		],
	});
}
function Fq(e) {
	const n = (0, _.useId)(),
		[i, o] = (0, _.useState)([]),
		[u, l] = (0, _.useState)(null),
		[f, h] = (0, _.useState)(null),
		[m, g] = (0, _.useState)(!1),
		[p, b] = (0, _.useState)(!0),
		[y, w] = (0, _.useState)(null),
		[E, T] = (0, _.useState)(0);
	return (
		(0, _.useEffect)(() => {
			let x = !1;
			return (
				b(!0),
				w(null),
				o([]),
				e.client
					.fetchJson("/api/v1/files/list", {
						path: "/",
						recursive: !0,
						kind: "file",
						limit: 100,
						scanLimit: 1e4,
						contentTypePrefixes: ["image/", "video/", "audio/", "application/", "text/"],
						cursor: u,
					})
					.then((z) => {
						if (!x) {
							if (z.status !== 200) {
								w(z.body?.message ?? "Files could not be loaded.");
								return;
							}
							if (!z.body) {
								w("Files could not be loaded.");
								return;
							}
							(o(z.body.items), h(z.body.cursor), g(z.body.isDone));
						}
					})
					.catch((z) => {
						x || w(af(z));
					})
					.finally(() => {
						x || b(!1);
					}),
				() => {
					x = !0;
				}
			);
		}, [e.client, u, E]),
		(0, S.jsxs)(Wo, {
			labelledBy: n,
			onClose: e.onClose,
			children: [
				(0, S.jsx)("h2", { id: n, className: "dialog-title", children: "Attach a file" }),
				(0, S.jsx)("button", {
					type: "button",
					className: "button",
					"data-dialog-initial": !0,
					onClick: e.onClose,
					children: "Cancel",
				}),
				(0, S.jsx)("ul", {
					className: "picker-list",
					children: i.map((x) =>
						(0, S.jsx)(
							"li",
							{
								children: (0, S.jsxs)("button", {
									type: "button",
									className: "picker-item",
									onClick: () => e.onPick({ fileNodeId: x.nodeId, name: x.name }),
									children: [
										(0, S.jsx)("span", { className: "picker-item-name", children: x.name }),
										(0, S.jsx)("span", { className: "picker-item-path", children: x.path }),
									],
								}),
							},
							x.nodeId,
						),
					),
				}),
				p ? (0, S.jsx)("p", { role: "status", children: "Loading files…" }) : null,
				y
					? (0, S.jsxs)("p", {
							role: "alert",
							children: [y, " ", (0, S.jsx)("button", { type: "button", onClick: () => T(E + 1), children: "Retry" })],
						})
					: null,
				!p && !y && i.length === 0
					? (0, S.jsx)("p", { children: m ? "No files found." : "No matching files on this page." })
					: null,
				u !== null
					? (0, S.jsx)("button", {
							type: "button",
							className: "button",
							disabled: p,
							onClick: () => l(null),
							children: "First page",
						})
					: null,
				m
					? null
					: (0, S.jsx)("button", {
							type: "button",
							className: "button",
							disabled: p || !!y,
							onClick: () => l(f),
							children: "Next files",
						}),
			],
		})
	);
}
function sC(e) {
	const n = (0, _.useId)(),
		i = (0, _.useId)(),
		o = vr(),
		[u, l] = (0, _.useState)(!1),
		[f, h] = (0, _.useState)(null),
		[m, g] = (0, _.useState)(null),
		[p, b] = (0, _.useState)(null),
		y = xt(o, je.members.list, m !== null ? { paginationOpts: { numItems: 100, cursor: p } } : "skip"),
		w = e.draft.value.text,
		E = (0, _.useRef)(null),
		T = (0, _.useRef)(null),
		x = qq({
			placement: "top-start",
			resetValueOnHide: !1,
			setOpen: (O) => {
				O || g(null);
			},
		}),
		z = m && y ? sR(y.page, m.query, e.userId).slice(0, 8) : [],
		j = m !== null && (o.ready || o.refreshing),
		A = (O) => h(e.draft.set({ ...e.draft.get(), ...O })),
		q = (O) => {
			if (!m) return;
			const L = uR(w, m.start, E.current?.selectionStart ?? w.length, O.label),
				$ = new Map(e.draft.value.mentions);
			($.set(O.userId, O.label), A({ text: L.text, mentions: [...$] }), (T.current = L.caret), x.hide());
		},
		N = () => {
			if (e.busy || e.disabled) return;
			const O = w.trim();
			(!O && e.draft.value.attachments.length === 0) ||
				(e.onSend(O, e.draft.value.attachments, lR(e.draft.value.mentions, O)) && x.hide());
		},
		I = (O) => {
			if (!(O.nativeEvent.isComposing || O.keyCode === 229)) {
				if (j) {
					if (O.key === "ArrowLeft" || O.key === "ArrowRight") {
						x.hide();
						return;
					}
					if (O.key === "Escape") {
						(O.preventDefault(), O.stopPropagation(), x.hide());
						return;
					}
					if ((O.key === "Enter" || O.key === "Tab") && !O.shiftKey && z.length) {
						(O.preventDefault(), q(z.find((L) => `${i}-${L.userId}` === x.getState().activeId) ?? z[0]));
						return;
					}
				}
				O.key === "Enter" && !O.shiftKey && (O.preventDefault(), N());
			}
		};
	return (
		(0, _.useLayoutEffect)(() => {
			x.setOpen(j);
		}, [x, j]),
		(0, _.useLayoutEffect)(() => {
			T.current !== null &&
				E.current &&
				(E.current.focus(), E.current.setSelectionRange(T.current, T.current), (T.current = null));
		}, [w]),
		(0, S.jsxs)("div", {
			className: "composer",
			inert: e.inert || void 0,
			children: [
				e.draft.value.attachments.length
					? (0, S.jsx)("ul", {
							className: "composer-attachments",
							children: e.draft.value.attachments.map((O) =>
								(0, S.jsxs)(
									"li",
									{
										className: "composer-attachment",
										children: [
											(0, S.jsx)("span", { children: O.name }),
											(0, S.jsx)("button", {
												type: "button",
												className: "composer-attachment-remove",
												"aria-label": `Remove attachment ${O.name}`,
												onClick: () =>
													A({ attachments: e.draft.value.attachments.filter((L) => L.fileNodeId !== O.fileNodeId) }),
												children: "×",
											}),
										],
									},
									O.fileNodeId,
								),
							),
						})
					: null,
				(0, S.jsxs)("div", {
					className: "composer-bar",
					children: [
						(0, S.jsx)(wq, {
							store: x,
							autoSelect: !0,
							value: w,
							showOnClick: !1,
							showOnChange: !1,
							showOnKeyPress: !1,
							setValueOnChange: !1,
							render: (0, S.jsx)("textarea", {
								ref: E,
								className: "composer-input",
								"aria-label": e.label,
								"aria-describedby": n,
								placeholder: e.label,
								rows: 1,
								onChange: (O) => {
									const L = O.currentTarget.value;
									A({ text: L });
									const $ = oR(L, O.currentTarget.selectionStart);
									(g($), x.setValue($?.query ?? ""));
								},
								onKeyDown: I,
								onPointerDown: x.hide,
								onScroll: x.render,
							}),
						}),
						(0, S.jsx)("button", {
							type: "button",
							className: "composer-action",
							"aria-label": "Attach file",
							disabled: e.disabled || e.draft.value.attachments.length >= 20,
							onClick: () => l(!0),
							children: (0, S.jsx)(fq, { size: 18, "aria-hidden": "true" }),
						}),
						(0, S.jsx)("button", {
							type: "button",
							className: "composer-action composer-send",
							"aria-label": e.busy ? "Sending…" : "Send",
							disabled: e.busy || e.disabled,
							onClick: N,
							children: (0, S.jsx)(sq, { size: 18, "aria-hidden": "true" }),
						}),
					],
				}),
				(0, S.jsxs)(Mq, {
					store: x,
					portal: !0,
					unmountOnHide: !0,
					gutter: 4,
					fitViewport: !0,
					hidden: !j,
					getAnchorRect: () => E.current?.getBoundingClientRect() ?? null,
					className: "mention-menu",
					"aria-label": "Mention somebody",
					children: [
						y ? null : (0, S.jsx)("div", { role: "status", children: "Loading people…" }),
						y && z.length === 0 ? (0, S.jsx)("div", { role: "status", children: "No match on this page." }) : null,
						z.map((O) =>
							(0, S.jsx)(
								xq,
								{
									id: `${i}-${O.userId}`,
									value: O.label,
									setValueOnClick: !1,
									focusOnHover: !0,
									className: "mention-option",
									onMouseDown: (L) => L.preventDefault(),
									onClick: () => q(O),
									children: O.label,
								},
								O.userId,
							),
						),
						p !== null
							? (0, S.jsx)("button", { type: "button", onClick: () => b(null), children: "First people" })
							: null,
						y && !y.isDone
							? (0, S.jsx)("button", { type: "button", onClick: () => b(y.continueCursor), children: "Next people" })
							: null,
					],
				}),
				(0, S.jsx)("span", { id: n, className: "composer-hint", children: "Enter sends · Shift+Enter for a new line" }),
				f ? (0, S.jsx)("p", { className: "form-error", role: "alert", children: f }) : null,
				u
					? (0, S.jsx)(Fq, {
							client: e.client,
							onClose: () => l(!1),
							onPick: (O) => {
								(e.draft.value.attachments.some((L) => L.fileNodeId === O.fileNodeId) ||
									A({ attachments: [...e.draft.value.attachments, O] }),
									l(!1));
							},
						})
					: null,
			],
		})
	);
}
function Qq(e) {
	const [n, i] = (0, _.useState)(!1),
		o = (0, _.useRef)(null),
		u = (0, _.useRef)([]);
	(0, _.useEffect)(() => {
		n && u.current[0]?.focus();
	}, [n]);
	const l = () => {
		(i(!1), o.current?.focus());
	};
	return (0, S.jsxs)("span", {
		className: "add-reaction",
		children: [
			(0, S.jsx)("button", {
				ref: o,
				type: "button",
				className: "button message-action",
				disabled: e.disabled,
				"aria-expanded": n,
				onClick: () => (n ? l() : i(!0)),
				children: "Add reaction",
			}),
			n
				? (0, S.jsx)("span", {
						className: "reaction-palette",
						role: "group",
						"aria-label": "Choose a reaction",
						children: iR.map((f, h) => {
							const m = e.groups.some((g) => g.token === f && g.reactedByMe);
							return (0, S.jsx)(
								"button",
								{
									ref: (g) => {
										u.current[h] = g;
									},
									type: "button",
									className: "reaction-palette-item",
									"aria-pressed": m,
									"aria-label": oE[f],
									onKeyDown: (g) => {
										g.key === "Escape"
											? (g.preventDefault(), g.stopPropagation(), l())
											: ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(g.key) &&
												(g.preventDefault(),
												u.current[(h + (["ArrowRight", "ArrowDown"].includes(g.key) ? 1 : 7)) % 8]?.focus());
									},
									onClick: () => {
										(e.onPick(f, m), l());
									},
									children: (0, S.jsx)("span", { "aria-hidden": "true", children: aE[f] }),
								},
								f,
							);
						}),
					})
				: null,
		],
	});
}
var uC = 864e5;
function eg(e) {
	return new Date(e).toLocaleDateString(void 0, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}
function Yq(e) {
	const n = new Date(e).toDateString();
	return n === new Date().toDateString()
		? "Today"
		: n === new Date(Date.now() - uC).toDateString()
			? "Yesterday"
			: eg(e);
}
function Kq(e) {
	const n = e?.trim().split(/\s+/u);
	return n?.[0] ? `${n[0][0]}${n.length > 1 ? n.at(-1)[0] : ""}`.toUpperCase() : "•";
}
function Gq(e, n, i) {
	const o = e.mentions
			.map((f) => ({ id: f, name: n.get(f) }))
			.filter((f) => typeof f.name == "string" && f.name !== "")
			.sort((f, h) => h.name.length - f.name.length),
		u = [];
	let l = e.text;
	for (; l;) {
		const f = o
			.map((h) => ({ ...h, at: l.indexOf(`@${h.name}`) }))
			.filter((h) => h.at >= 0)
			.sort((h, m) => h.at - m.at)[0];
		if (!f) {
			u.push(l);
			break;
		}
		(f.at && u.push(l.slice(0, f.at)), u.push(f), (l = l.slice(f.at + f.name.length + 1)));
	}
	return u.map((f, h) =>
		typeof f == "string"
			? f
			: (0, S.jsxs)("span", { className: f.id === i ? "mention mention-self" : "mention", children: ["@", f.name] }, h),
	);
}
function lC(e) {
	const { doc: n } = e,
		i = vr(),
		o = xt(i, je.reactions.get_for_message, { messageId: n._id }),
		u = xt(i, je.threads.get_summary, e.onOpenThread ? { rootMessageId: n._id } : "skip"),
		l = Ma(je.messages.edit),
		f = Ma(je.messages.remove),
		h = Ma(je.reactions.set),
		[m, g] = (0, _.useState)(!1),
		[p, b] = (0, _.useState)(""),
		y = (0, _.useRef)(null),
		[w, E] = (0, _.useState)(!1),
		[T, x] = (0, _.useState)(!1),
		[z, j] = (0, _.useState)(null),
		[A, q] = (0, _.useState)(!1),
		N = (0, _.useRef)(null),
		I = (0, _.useRef)(null),
		O = (0, _.useRef)(null),
		L = (0, _.useRef)(null),
		$ = (0, _.useId)(),
		ne = n.deletedAt !== null,
		M = e.canWrite && i.canSend;
	((0, _.useEffect)(() => {
		m && I.current?.focus();
	}, [m]),
		(0, _.useEffect)(() => {
			if (ne) {
				const U = O.current?.contains(document.activeElement);
				(g(!1), b(""), (y.current = null), m && e.onEditingChange?.(null), E(!1), U && O.current?.focus());
			}
		}, [ne]));
	const R = async () => {
			if (!(T || !N.current || !i.can_request_now())) {
				(x(!0), j(null), e.onRequestStart());
				try {
					const U = await N.current();
					if (U._nay) {
						(j(U._nay.message), (N.current = null), q(!1));
						return;
					}
					((N.current = null),
						q(!1),
						g(!1),
						b(""),
						(y.current = null),
						m && e.onEditingChange?.(null),
						E(!1),
						queueMicrotask(() => (ne ? O.current : L.current)?.focus()));
				} catch (U) {
					(j(af(U)), q(!0));
				} finally {
					(x(!1), e.onRequestSettled());
				}
			}
		},
		P = () => {
			if (!(!M && !N.current)) {
				if (!N.current) {
					const U = y.current,
						te = U.mentions.filter((xe) => {
							const me = e.memberNames.get(xe);
							return !!me && p.includes(`@${me}`);
						}),
						Y = rC({ ...n, text: p.trim(), mentions: te });
					if (Y) {
						j(Y);
						return;
					}
					const ue = {
						messageId: n._id,
						clientRequestId: crypto.randomUUID(),
						expectedRevision: U.revision,
						text: p.trim(),
						mentions: te,
					};
					N.current = () => l(ue);
				}
				R();
			}
		},
		Z = () => {
			if (!(!M && !N.current)) {
				if (!N.current) {
					const U = { messageId: n._id, clientRequestId: crypto.randomUUID(), expectedRevision: n.revision };
					N.current = () => f(U);
				}
				R();
			}
		},
		G = (U, te) => {
			if (!M || T || N.current || !i.can_request_now()) return;
			const Y = { messageId: n._id, clientRequestId: crypto.randomUUID(), token: U, on: !te };
			((N.current = () => h(Y)), R());
		},
		V = () => {
			T ||
				((N.current = null),
				q(!1),
				g(!1),
				b(""),
				(y.current = null),
				m && e.onEditingChange?.(null),
				E(!1),
				j(null),
				queueMicrotask(() => L.current?.focus()));
		},
		ee = e.memberNames.get(n.authorHostUserId),
		re = Date.now() - n.createdAt < 7 * uC;
	return (0, S.jsxs)("li", {
		ref: O,
		className: e.isContinuation ? "message is-continuation" : "message is-leader",
		"data-key": n._id,
		tabIndex: -1,
		children: [
			(0, S.jsx)("span", { className: "message-avatar", "aria-hidden": "true", children: Kq(ee) }),
			(0, S.jsxs)("div", {
				className: e.isContinuation ? "message-head visually-hidden" : "message-head",
				children: [
					(0, S.jsx)("span", { className: "message-author", children: ee === null ? "Former member" : (ee ?? "…") }),
					(0, S.jsxs)("time", {
						className: "message-time",
						dateTime: new Date(n.createdAt).toISOString(),
						children: [
							re ? (0, S.jsxs)("span", { className: "visually-hidden", children: [eg(n.createdAt), " "] }) : null,
							(0, S.jsx)("span", {
								className: "message-clock",
								children: re
									? new Date(n.createdAt).toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" })
									: eg(n.createdAt),
							}),
						],
					}),
				],
			}),
			ne
				? (0, S.jsx)("p", { className: "message-text is-deleted", children: "Message deleted" })
				: m
					? (0, S.jsxs)("div", {
							className: "message-edit",
							children: [
								(0, S.jsx)("textarea", {
									ref: I,
									className: "composer-input",
									"aria-label": "Edit message",
									value: p,
									readOnly: T || A,
									onChange: (U) => b(U.currentTarget.value),
									onKeyDown: (U) => {
										U.nativeEvent.isComposing ||
											U.keyCode === 229 ||
											(U.key === "Escape"
												? (U.preventDefault(), U.stopPropagation(), V())
												: U.key === "Enter" && !U.shiftKey && (U.preventDefault(), P()));
									},
								}),
								(0, S.jsxs)("div", {
									className: "message-edit-actions",
									children: [
										(0, S.jsx)("button", {
											type: "button",
											className: "button",
											disabled: T,
											onClick: V,
											children: "Cancel",
										}),
										(0, S.jsx)("button", {
											type: "button",
											className: "button button-primary",
											disabled: T || (!M && !A),
											onClick: P,
											children: T ? "Saving…" : A ? "Retry" : "Save",
										}),
									],
								}),
							],
						})
					: (0, S.jsxs)(S.Fragment, {
							children: [
								(0, S.jsxs)("p", {
									className: "message-text",
									children: [
										Gq(n, e.memberNames, e.userId),
										n.editedAt !== null
											? (0, S.jsx)("span", { className: "message-edited", children: " (edited)" })
											: null,
									],
								}),
								n.attachments.length ? (0, S.jsx)(Zq, { client: e.client, attachments: n.attachments }) : null,
								o?.length
									? (0, S.jsx)("div", {
											className: "message-reactions",
											children: o.map((U) =>
												(0, S.jsxs)(
													"button",
													{
														type: "button",
														disabled: !M || T,
														className: U.reactedByMe ? "reaction-chip is-mine" : "reaction-chip",
														"aria-pressed": U.reactedByMe,
														"aria-label": `${oE[U.token]}, ${U.count} ${U.count === 1 ? "reaction" : "reactions"}`,
														onClick: () => G(U.token, U.reactedByMe),
														children: [
															(0, S.jsx)("span", { "aria-hidden": "true", children: aE[U.token] }),
															(0, S.jsx)("span", { className: "reaction-chip-count", children: U.count }),
														],
													},
													U.token,
												),
											),
										})
									: null,
							],
						}),
			e.onOpenThread && (u?.totalReplyCount ?? 0) > 0
				? (0, S.jsxs)("button", {
						ref: e.replyTriggerRef,
						type: "button",
						className: "message-thread-summary",
						disabled: e.threadDisabled,
						onClick: () => e.onOpenThread?.(n._id),
						children: [
							(0, S.jsx)("span", { className: "message-thread-summary-icon", "aria-hidden": "true", children: "↳" }),
							(0, S.jsxs)("span", {
								className: "message-thread-summary-count",
								children: [u.totalReplyCount, " ", u.totalReplyCount === 1 ? "reply" : "replies"],
							}),
							u?.latestReplyAt
								? (0, S.jsxs)("span", {
										className: "message-thread-summary-recency",
										children: ["Last reply ", rf(u.latestReplyAt, Date.now())],
									})
								: null,
						],
					})
				: null,
			!ne && !m
				? (0, S.jsxs)("div", {
						className: "message-actions",
						children: [
							e.onOpenThread && !u?.totalReplyCount
								? (0, S.jsx)("button", {
										ref: e.replyTriggerRef,
										type: "button",
										className: "button message-action",
										disabled: e.threadDisabled,
										onClick: () => e.onOpenThread?.(n._id),
										children: u === void 0 ? "View thread" : "Reply in thread",
									})
								: null,
							(0, S.jsx)(Qq, { groups: o ?? [], disabled: !M || T, onPick: G }),
							n.authorHostUserId === e.userId && e.canWrite
								? (0, S.jsxs)(S.Fragment, {
										children: [
											(0, S.jsx)("button", {
												ref: L,
												type: "button",
												className: "button message-action",
												disabled: T || A || (e.editingMessageId != null && e.editingMessageId !== n._id),
												onClick: () => {
													((y.current = { revision: n.revision, mentions: n.mentions }),
														b(n.text),
														g(!0),
														e.onEditingChange?.(n),
														j(null));
												},
												children: "Edit",
											}),
											(0, S.jsx)("button", {
												type: "button",
												className: "button message-action button-danger",
												disabled: T || A,
												onClick: () => E(!0),
												children: "Delete",
											}),
										],
									})
								: null,
						],
					})
				: null,
			z && !w
				? (0, S.jsxs)("p", {
						className: "form-error",
						role: "alert",
						children: [
							z,
							A && !m
								? (0, S.jsxs)(S.Fragment, {
										children: [
											(0, S.jsx)("button", {
												type: "button",
												className: "button",
												disabled: T || !i.ready,
												onClick: () => void R(),
												children: "Retry change",
											}),
											(0, S.jsx)("button", {
												type: "button",
												className: "button",
												disabled: T,
												onClick: V,
												children: "Dismiss",
											}),
										],
									})
								: null,
						],
					})
				: null,
			w
				? (0, S.jsxs)(Wo, {
						labelledBy: $,
						onClose: V,
						children: [
							(0, S.jsx)("h2", { id: $, className: "dialog-title", children: "Delete message?" }),
							(0, S.jsx)("p", { children: "The message is replaced by a “Message deleted” placeholder for everyone." }),
							z ? (0, S.jsx)("p", { className: "form-error", role: "alert", children: z }) : null,
							(0, S.jsxs)("div", {
								className: "dialog-actions",
								children: [
									(0, S.jsx)("button", {
										type: "button",
										className: "button",
										"data-dialog-initial": !0,
										disabled: T,
										onClick: V,
										children: "Cancel",
									}),
									(0, S.jsx)("button", {
										type: "button",
										className: "button button-danger",
										disabled: T || (!M && !A),
										onClick: Z,
										children: T ? "Deleting…" : A ? "Retry delete" : "Delete message",
									}),
								],
							}),
						],
					})
				: null,
		],
	});
}
function cC(e) {
	return (0, S.jsx)(S.Fragment, {
		children: e.draft.value.pending.map((n) =>
			(0, S.jsxs)(
				"li",
				{
					className: n.status === "failed" ? "message is-leader is-pending is-failed" : "message is-leader is-pending",
					children: [
						(0, S.jsx)("span", { className: "message-avatar", "aria-hidden": "true", children: "•" }),
						(0, S.jsxs)("div", {
							className: "message-head",
							children: [
								(0, S.jsx)("span", { className: "message-author", children: "You" }),
								(0, S.jsx)("span", {
									className: "message-time",
									children: n.status === "sending" ? "Sending…" : "Not confirmed",
								}),
							],
						}),
						(0, S.jsx)("p", { className: "message-text", children: n.text }),
						n.attachments.length
							? (0, S.jsx)("p", { className: "message-text", children: n.attachments.map((i) => i.name).join(", ") })
							: null,
						n.status === "failed"
							? (0, S.jsxs)("div", {
									className: "message-send-error",
									role: "alert",
									children: [
										(0, S.jsx)("span", { children: n.error }),
										(0, S.jsx)("button", {
											type: "button",
											className: "button",
											disabled: e.disabled || e.queue.busy,
											onClick: () => e.queue.retry(n),
											children: "Retry sending message",
										}),
										(0, S.jsx)("button", {
											type: "button",
											className: "button",
											onClick: () =>
												e.draft.set({
													...e.draft.get(),
													pending: e.draft.get().pending.filter((i) => i.clientRequestId !== n.clientRequestId),
												}),
											children: "Remove pending message",
										}),
									],
								})
							: null,
					],
				},
				n.clientRequestId,
			),
		),
	});
}
function fC(e) {
	return (0, S.jsxs)("div", {
		className: "log-older",
		children: [
			e.window.hasOlder
				? (0, S.jsx)("button", {
						type: "button",
						className: "button",
						disabled: e.disabled || e.window.loading,
						onClick: e.window.older,
						children: "Load older",
					})
				: null,
			e.window.hasNewer
				? (0, S.jsxs)(S.Fragment, {
						children: [
							(0, S.jsx)("button", {
								type: "button",
								className: "button",
								disabled: e.disabled || e.window.loading,
								onClick: e.window.newer,
								children: "Newer messages",
							}),
							(0, S.jsxs)("button", {
								type: "button",
								className: "button",
								disabled: e.disabled,
								onClick: e.window.latest,
								children: ["Latest messages", e.window.newCount ? ` (${e.window.newCount} newer)` : ""],
							}),
						],
					})
				: null,
			e.window.error
				? (0, S.jsxs)("p", {
						className: "form-error",
						role: "alert",
						children: [
							e.window.error,
							(0, S.jsx)("button", { type: "button", onClick: e.window.latest, children: "Reload messages" }),
						],
					})
				: null,
		],
	});
}
function dC(e) {
	const n = [...e.rows].reverse();
	let i = !1;
	return (0, S.jsx)(S.Fragment, {
		children: n.map((o, u) => {
			const l = n[u - 1],
				f = l && new Date(l.createdAt).toDateString() !== new Date(o.createdAt).toDateString(),
				h =
					!i &&
					e.readSequence !== void 0 &&
					o.sequence > e.readSequence &&
					o.authorHostUserId !== e.userId &&
					o.deletedAt === null;
			h && (i = !0);
			const m = !!l && !f && !h && l.authorHostUserId === o.authorHostUserId && o.createdAt - l.createdAt <= 3e5;
			return (0, S.jsx)(
				Xq,
				{
					...e,
					doc: o,
					isContinuation: m,
					newDay: f ? Yq(o.createdAt) : null,
					newMark: h,
					replyTriggerRef: e.setReplyTrigger ? (g) => e.setReplyTrigger?.(o._id, g) : void 0,
				},
				o._id,
			);
		}),
	});
}
function Xq(e) {
	return (0, S.jsxs)(S.Fragment, {
		children: [
			e.newDay ? (0, S.jsx)("li", { className: "day-divider", children: e.newDay }) : null,
			e.newMark
				? (0, S.jsx)("li", {
						className: "new-divider",
						children: (0, S.jsx)("span", { className: "new-divider-label", children: "New messages" }),
					})
				: null,
			(0, S.jsx)(lC, { ...e }),
		],
	});
}
function Jq(e) {
	const n = vr(),
		i = n.ready && e.channel !== null,
		o = xt(n, je.messages.get, i || n.refreshing ? { messageId: e.rootMessageId } : "skip"),
		u = aC({ target: { rootMessageId: e.rootMessageId }, enabled: i && o !== null, retain: n.refreshing }),
		l = iC(e.client, `${e.userId}:${e.channelId}:${e.rootMessageId}`),
		f = oC({
			...e,
			rootMessageId: e.rootMessageId,
			draft: l,
			canWrite: e.canWrite && !u.denied && e.channel?.archivedAt === null,
		}),
		h = (0, _.useRef)(null),
		m = (0, _.useRef)(null),
		g = (0, _.useRef)(!0),
		p = (0, _.useRef)(null),
		[b, y] = (0, _.useState)(0);
	return (
		(0, _.useEffect)(() => {
			h.current?.focus();
		}, []),
		(0, _.useEffect)(() => {
			const w = o ? [o, ...u.rows] : u.rows,
				E = [...new Set(w.map((x) => x.authorHostUserId))],
				T = [...new Set([...E, ...w.flatMap((x) => x.mentions)])];
			T.length && e.memberNames.resolve(T, E);
		}, [u.rows, o, e.memberNames]),
		(0, _.useLayoutEffect)(() => {
			if (m.current) {
				if (g.current && u.atLatest) ((m.current.scrollTop = m.current.scrollHeight), y(u.sequence));
				else if (p.current) {
					const w = [...m.current.querySelectorAll("[data-key]")].find((E) => E.dataset.key === p.current.id);
					w && (m.current.scrollTop += w.getBoundingClientRect().top - p.current.top);
				}
			}
		}, [u.rows, u.atLatest, u.sequence]),
		(0, _.useEffect)(() => {
			const w = () => {
				i &&
					o &&
					!u.denied &&
					u.atLatest &&
					g.current &&
					document.visibilityState === "visible" &&
					b === u.sequence &&
					e.onObservedThreadRead({ rootMessageId: e.rootMessageId, replySequence: b });
			};
			return (
				w(),
				document.addEventListener("visibilitychange", w),
				() => document.removeEventListener("visibilitychange", w)
			);
		}, [i, o, u.denied, u.atLatest, b, u.sequence, e.rootMessageId, e.onObservedThreadRead]),
		(0, S.jsxs)("section", {
			className: "thread",
			"aria-label": "Thread",
			tabIndex: -1,
			onKeyDown: (w) => {
				w.key === "Escape" &&
					(w.stopPropagation(),
					e.sendInFlight
						? e.announce("Wait for pending message changes to finish before closing the thread.")
						: e.onClose());
			},
			children: [
				(0, S.jsxs)("div", {
					className: "thread-head",
					children: [
						(0, S.jsx)("h3", { className: "thread-title", children: "Thread" }),
						(0, S.jsx)("button", {
							ref: h,
							type: "button",
							className: "button",
							disabled: e.sendInFlight,
							onClick: e.onClose,
							children: e.isNarrow ? "Back to messages" : "Close thread",
						}),
					],
				}),
				o
					? (0, S.jsx)("ul", {
							className: "message-list thread-root",
							children: (0, S.jsx)(lC, {
								...e,
								doc: o,
								isContinuation: !1,
								editingMessageId: u.editingMessageId,
								onEditingChange: u.setEditingMessage,
							}),
						})
					: (0, S.jsx)("p", {
							className: "channel-status",
							children: i && o === void 0 ? "Loading thread…" : "This thread is unavailable.",
						}),
				(0, S.jsxs)("div", {
					ref: m,
					className: "thread-replies",
					onScroll: () => {
						const w = m.current;
						if (!w) return;
						((g.current = w.scrollHeight - w.scrollTop - w.clientHeight < 80),
							g.current && u.atLatest && y(u.sequence));
						const E = [...w.querySelectorAll("[data-key]")].find(
							(T) => T.getBoundingClientRect().bottom >= w.getBoundingClientRect().top,
						);
						p.current = E ? { id: E.dataset.key, top: E.getBoundingClientRect().top } : null;
					},
					children: [
						(0, S.jsx)(fC, { window: u, disabled: e.sendInFlight || !i }),
						u.loading
							? (0, S.jsx)("p", { className: "channel-status", role: "status", children: "Loading replies…" })
							: null,
						i && !u.denied && !u.loading && !u.rows.length
							? (0, S.jsx)("p", { className: "channel-status", children: "No replies yet" })
							: null,
						(0, S.jsxs)("ul", {
							className: "message-list",
							children: [
								(0, S.jsx)(dC, {
									...e,
									rows: u.rows,
									editingMessageId: u.editingMessageId,
									onEditingChange: u.setEditingMessage,
								}),
								(0, S.jsx)(cC, { draft: l, queue: f, disabled: !n.ready || !n.can_request_now() }),
							],
						}),
					],
				}),
				f.error ? (0, S.jsx)("p", { className: "form-error", role: "alert", children: f.error }) : null,
				(0, S.jsx)(sC, {
					client: e.client,
					userId: e.userId,
					draft: l,
					label: "Reply in thread",
					busy: f.busy,
					disabled: !i || !o || u.denied || !e.canWrite || !n.canSend || e.channel?.archivedAt !== null,
					onSend: f.enqueue,
				}),
			],
		})
	);
}
var Wq = 420,
	tu = 244,
	Om = 340;
function eL(e) {
	return (0, S.jsx)(tL, { ...e }, `${e.userId}:${e.channelId}`);
}
function tL(e) {
	const n = vr(),
		i = n.ready && e.channel !== null,
		o = e.isNarrow && e.threadRootId !== null,
		u = aC({ target: { channelId: e.channelId }, enabled: i, retain: n.refreshing }),
		l = iC(e.client, `${e.userId}:${e.channelId}`),
		f = oC({
			...e,
			rootMessageId: null,
			draft: l,
			canWrite: e.canWrite && !u.denied && e.channel?.archivedAt === null,
		}),
		h = (0, _.useRef)(null),
		m = (0, _.useRef)(null),
		g = (0, _.useRef)(new Map()),
		p = (0, _.useRef)(!0),
		b = (0, _.useRef)(null),
		y = (0, _.useRef)(null),
		[w, E] = (0, _.useState)(0),
		[T, x] = (0, _.useState)(Om),
		[z, j] = (0, _.useState)(0),
		A = Math.max(tu, w - Wq),
		q = Math.min(A, Math.max(tu, T));
	((0, _.useEffect)(() => {
		if (!e.threadRootId || !h.current) return;
		const I = h.current;
		E(I.clientWidth);
		const O = new ResizeObserver(() => E(I.clientWidth));
		return (O.observe(I), () => O.disconnect());
	}, [e.threadRootId]),
		(0, _.useEffect)(() => {
			const I = [...new Set(u.rows.map((L) => L.authorHostUserId))],
				O = [...new Set([...I, ...u.rows.flatMap((L) => L.mentions)])];
			O.length && e.memberNames.resolve(O, I);
		}, [u.rows, e.memberNames]),
		(0, _.useLayoutEffect)(() => {
			if (!(!m.current || o)) {
				if (p.current && u.atLatest) ((m.current.scrollTop = m.current.scrollHeight), j(u.sequence));
				else if (b.current) {
					const I = [...m.current.querySelectorAll("[data-key]")].find((O) => O.dataset.key === b.current.id);
					I && (m.current.scrollTop += I.getBoundingClientRect().top - b.current.top);
				}
			}
		}, [u.rows, u.atLatest, u.sequence, o]),
		(0, _.useEffect)(() => {
			(y.current !== null && u.sequence > y.current && u.atLatest && e.announce("New messages in this channel."),
				(y.current = u.sequence));
		}, [u.sequence, u.atLatest, e.announce]),
		(0, _.useEffect)(() => {
			const I = () => {
				i &&
					!o &&
					!u.denied &&
					u.atLatest &&
					p.current &&
					document.visibilityState === "visible" &&
					z === u.sequence &&
					e.onObservedRead({ rootSequence: z });
			};
			return (
				I(),
				document.addEventListener("visibilitychange", I),
				() => document.removeEventListener("visibilitychange", I)
			);
		}, [i, u.atLatest, z, u.sequence, o, u.denied, e.onObservedRead]));
	const N = () => {
		if (e.sendInFlight) return;
		const I = e.threadRootId;
		(e.setThreadRootId(null), I && queueMicrotask(() => (g.current.get(I) ?? m.current)?.focus()));
	};
	return (0, S.jsxs)("div", {
		className: "channel",
		children: [
			(0, S.jsxs)("header", {
				className: "channel-head",
				inert: o || void 0,
				children: [
					(0, S.jsxs)("div", {
						className: "channel-head-main",
						children: [
							(0, S.jsx)("h2", {
								className: "channel-title",
								children: e.channel ? `#${e.channel.name}` : "Channel unavailable",
							}),
							e.channel?.topic ? (0, S.jsx)("p", { className: "channel-topic", children: e.channel.topic }) : null,
							e.channel?.visibility === "private"
								? (0, S.jsx)("p", { className: "channel-privacy", children: ag })
								: null,
						],
					}),
					e.channel?.archivedAt
						? (0, S.jsx)("span", { className: "channel-archived-badge", children: "Archived" })
						: null,
				],
			}),
			(0, S.jsxs)("div", {
				ref: h,
				className: "channel-body",
				style: { "--thread-width": `${q}px` },
				children: [
					(0, S.jsxs)("div", {
						ref: m,
						className: "message-log",
						inert: o || void 0,
						role: "log",
						tabIndex: 0,
						"aria-live": "off",
						"aria-label": e.channel ? `Messages in #${e.channel.name}` : "Messages",
						onScroll: () => {
							const I = m.current;
							if (!I) return;
							((p.current = I.scrollHeight - I.scrollTop - I.clientHeight < 80),
								p.current && u.atLatest && j(u.sequence));
							const O = [...I.querySelectorAll("[data-key]")].find(
								(L) => L.getBoundingClientRect().bottom >= I.getBoundingClientRect().top,
							);
							b.current = O ? { id: O.dataset.key, top: O.getBoundingClientRect().top } : null;
						},
						children: [
							!i && !n.refreshing
								? (0, S.jsx)("p", {
										className: "channel-status",
										role: "status",
										children: "Messages are hidden until Chitchat can confirm your access. Your draft is kept.",
									})
								: null,
							(0, S.jsx)(fC, { window: u, disabled: e.sendInFlight || !i }),
							u.loading
								? (0, S.jsx)("p", { className: "channel-status", role: "status", children: "Loading messages…" })
								: null,
							i && !u.denied && !u.loading && !u.rows.length && !l.value.pending.length
								? (0, S.jsx)("p", { className: "channel-status", children: "No messages yet" })
								: null,
							(0, S.jsxs)("ul", {
								className: "message-list",
								children: [
									(0, S.jsx)(dC, {
										...e,
										rows: u.rows,
										editingMessageId: u.editingMessageId,
										onEditingChange: u.setEditingMessage,
										readSequence: e.openedAtReadSequence,
										onOpenThread: (I) => {
											e.sendInFlight || e.setThreadRootId(I);
										},
										threadDisabled: e.sendInFlight,
										setReplyTrigger: (I, O) => {
											O ? g.current.set(I, O) : g.current.delete(I);
										},
									}),
									(0, S.jsx)(cC, { draft: l, queue: f, disabled: !n.ready || !n.can_request_now() }),
								],
							}),
						],
					}),
					e.threadRootId
						? (0, S.jsxs)(S.Fragment, {
								children: [
									(0, S.jsx)("div", {
										className: "thread-resize",
										inert: o || void 0,
										role: "separator",
										tabIndex: 0,
										"aria-orientation": "vertical",
										"aria-label": "Resize thread panel",
										"aria-valuenow": q,
										"aria-valuemin": tu,
										"aria-valuemax": A,
										onKeyDown: (I) => {
											["ArrowLeft", "ArrowRight", "Home"].includes(I.key) &&
												(I.preventDefault(),
												x(Math.min(A, Math.max(tu, I.key === "Home" ? Om : q + (I.key === "ArrowLeft" ? 16 : -16)))));
										},
										onPointerDown: (I) => {
											(I.preventDefault(), I.currentTarget.setPointerCapture(I.pointerId));
										},
										onPointerMove: (I) => {
											I.currentTarget.hasPointerCapture(I.pointerId) &&
												h.current &&
												x(Math.min(A, Math.max(tu, h.current.getBoundingClientRect().right - I.clientX)));
										},
										onDoubleClick: () => x(Om),
									}),
									(0, S.jsx)(Jq, { ...e, rootMessageId: e.threadRootId, onClose: N }, e.threadRootId),
								],
							})
						: null,
				],
			}),
			e.sendInFlight
				? (0, S.jsx)("p", {
						className: "channel-status",
						role: "status",
						children: "Wait for pending message changes to finish before leaving this channel or thread.",
					})
				: null,
			f.error ? (0, S.jsx)("p", { className: "form-error", role: "alert", children: f.error }) : null,
			(0, S.jsx)(sC, {
				client: e.client,
				userId: e.userId,
				draft: l,
				label: e.channel ? `Message #${e.channel.name}` : "Message draft",
				busy: f.busy,
				disabled: !i || u.denied || !e.canWrite || !n.canSend || !e.online || e.channel?.archivedAt !== null,
				inert: o,
				onSend: f.enqueue,
			}),
		],
	});
}
function nL(e) {
	const n = vr(),
		i = xt(n, je.transcripts.status, { channelId: e.channelId }),
		o = nE(je.transcripts.connect),
		u = Ma(je.transcripts.retry),
		l = Ma(je.transcripts.reconcile),
		[f, h] = (0, _.useState)(!1),
		[m, g] = (0, _.useState)(null),
		[p, b] = (0, _.useState)(!1),
		[y, w] = (0, _.useState)(!1),
		E = (0, _.useRef)(null),
		T = (0, _.useRef)(null),
		x = (0, _.useId)(),
		z = (0, _.useId)(),
		j = async () => {
			if (!f) {
				if (!n.can_request_now()) {
					g("Chitchat is reconnecting. Try again shortly.");
					return;
				}
				((E.current ??= crypto.randomUUID()), h(!0), g(null));
				try {
					const ne = await e.client.getToken();
					if (!n.can_request_now()) {
						g("Chitchat is reconnecting. Try again shortly.");
						return;
					}
					const M = await o({ channelId: e.channelId, pluginToken: ne, clientRequestId: E.current });
					M._nay ? g(M._nay.message) : (E.current = null);
				} catch {
					g("Could not confirm the Files connection. Retry to check it.");
				} finally {
					h(!1);
				}
			}
		},
		A = async () => {
			if (!f) {
				if (!n.can_request_now()) {
					g("Chitchat is reconnecting. Try again shortly.");
					return;
				}
				(h(!0), g(null));
				try {
					const ne = await u({ channelId: e.channelId });
					ne._nay && g(ne._nay.message);
				} catch {
					g("Could not restart transcript sync. Try again.");
				} finally {
					h(!1);
				}
			}
		},
		q = async () => {
			if (!(f || !y || !i?.canReconcile)) {
				if (!n.can_request_now()) {
					g("Chitchat is reconnecting. Try again shortly.");
					return;
				}
				if (n.canSend) {
					((T.current ??= crypto.randomUUID()), h(!0), g(null));
					try {
						const ne = await l({ channelId: e.channelId, clientRequestId: T.current });
						ne._nay ? g(ne._nay.message) : ((T.current = null), b(!1), w(!1));
					} catch {
						g("Could not confirm the rebuild request. Retry to check it.");
					} finally {
						h(!1);
					}
				}
			}
		},
		N = i?.status === "blocked" ? i.errorCode : i?.indexStatus === "blocked" ? i.indexErrorCode : null,
		I = N === "auth_expired" || N === "sponsor_gone",
		O = !!i && i.status !== "blocked" && i.retryingSince !== null && Date.now() - i.retryingSince >= 3e5,
		L = i ? `#${i.channelName}` : "",
		$ = i
			? i.status === "ready"
				? i.indexStatus === "blocked"
					? i.indexErrorCode === "auth_expired"
						? "Chat is saved. The channel list file (README.md) is paused because its Files connection expired. Reconnect Files from any channel."
						: "Chat is saved. The channel index needs attention."
					: i.indexStatus === "ready"
						? "Saved in Files"
						: "Channel saved. Updating the channel index…"
				: i.status === "not_connected"
					? "Chat is saved. Connect Files to keep Markdown copies."
					: i.status === "blocked"
						? i.errorCode === "auth_expired"
							? `Chat is saved. Saving ${L} to Files is paused because the Files connection expired.${i.canConnect ? " Reconnect Files to continue. New messages will be copied after you reconnect." : " Ask a channel manager to reconnect Files."}`
							: i.errorCode === "permission"
								? `Chat is saved. Saving ${L} to Files is paused. Chitchat can no longer write to ${i.folderPath ?? "its folder"}.${i.canConnect ? " Check Chitchat's My file permissions. Wait for your choice to apply, then choose Reconnect Files." : " Ask a channel manager to fix the folder access."}`
								: i.errorCode === "sponsor_gone"
									? `Chat is saved. The person who connected Files no longer has access.${i.canConnect ? " Reconnect Files to use your own connection." : " Ask a channel manager to reconnect Files."}`
									: `Chat is saved. Transcript sync needs attention.${i.canConnect ? "" : " Ask a channel manager to check it."}`
						: O
							? i.nextAttemptAt === null
								? "Chat is saved. Saving to Files is delayed. Chitchat keeps trying."
								: `Chat is saved. Saving to Files is delayed. Next try at ${new Date(i.nextAttemptAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`
							: "Chat is saved. Updating Files…"
			: "Checking transcript access…";
	return (0, S.jsxs)(S.Fragment, {
		children: [
			(0, S.jsxs)("div", {
				className: "transcript-status",
				children: [
					(0, S.jsx)("span", { role: "status", children: $ }),
					i?.canConnect
						? (0, S.jsx)("button", {
								type: "button",
								className: "button",
								disabled: f || !n.connected,
								onClick: () => void j(),
								children: f ? "Connecting…" : i.status === "not_connected" ? "Connect Files" : "Reconnect Files",
							})
						: null,
					(i?.status === "blocked" || i?.indexStatus === "blocked" || O) && i.canConnect && !I
						? (0, S.jsx)("button", {
								type: "button",
								className: "button",
								disabled: f || !n.connected,
								onClick: () => void A(),
								children: O ? "Retry now" : "Retry sync",
							})
						: null,
					i
						? (0, S.jsxs)("details", {
								children: [
									(0, S.jsx)("summary", { children: "Transcript details" }),
									i.folderPath
										? (0, S.jsxs)("p", {
												children: [
													i.folderNodeId ? "Folder in Bonobo Senate Files" : "Planned folder in Bonobo Senate Files",
													":",
													" ",
													(0, S.jsx)("code", { children: i.folderPath }),
												],
											})
										: null,
									i.error ? (0, S.jsx)("p", { role: "alert", children: i.error }) : null,
									(0, S.jsxs)("p", {
										children: [
											"Channel index:",
											" ",
											i.indexStatus === "ready"
												? "saved"
												: i.indexStatus === "blocked"
													? "needs attention"
													: "updating",
											".",
										],
									}),
									i.indexError ? (0, S.jsx)("p", { role: "alert", children: i.indexError }) : null,
									i.status === "blocked" && i.folderPath && (i.errorCode === null || i.errorCode === "permission")
										? (0, S.jsx)("p", {
												children: i.folderNodeId
													? "In Chitchat's My file permissions, choose Can edit for this folder. Wait until it applies, then choose Reconnect Files. You also need your normal Files access."
													: "A channel manager must connect Files. In Chitchat's My file permissions, choose Whole workspace with Can edit. Wait until it applies, then choose Reconnect Files. You also need your normal Files access.",
											})
										: null,
									i.canReconcile
										? (0, S.jsx)("button", {
												type: "button",
												className: "button",
												disabled: f || !n.connected,
												onClick: () => {
													(b(!0), g(null));
												},
												children: "Rebuild copies",
											})
										: null,
								],
							})
						: null,
					m && !p ? (0, S.jsx)("span", { role: "alert", children: m }) : null,
				],
			}),
			p
				? (0, S.jsxs)(Wo, {
						labelledBy: x,
						accessUnavailable: !n.refreshing && (!n.ready || i === null),
						onReconnect: n.retry,
						onClose: () => {
							f || b(!1);
						},
						children: [
							(0, S.jsx)("h2", { id: x, className: "dialog-title", children: "Rebuild transcript copies?" }),
							(0, S.jsx)("p", {
								children:
									"This replaces the generated Markdown copies from saved chat. Edits made directly to those copies will be replaced. File sharing and write permissions still apply.",
							}),
							(0, S.jsxs)("label", {
								htmlFor: z,
								children: [
									(0, S.jsx)("input", {
										id: z,
										type: "checkbox",
										checked: y,
										disabled: f,
										onChange: (ne) => w(ne.currentTarget.checked),
									}),
									"Replace edits in the generated transcripts",
								],
							}),
							m ? (0, S.jsx)("p", { className: "form-error", role: "alert", children: m }) : null,
							(0, S.jsxs)("div", {
								className: "dialog-actions",
								children: [
									(0, S.jsx)("button", {
										type: "button",
										className: "button",
										"data-dialog-initial": !0,
										disabled: f,
										onClick: () => b(!1),
										children: "Cancel",
									}),
									(0, S.jsx)("button", {
										type: "button",
										className: "button button-danger",
										disabled: f || !y || !n.connected,
										onClick: () => void q(),
										children: f ? "Starting…" : "Rebuild copies",
									}),
								],
							}),
						],
					})
				: null,
		],
	});
}
function rL(e, n) {
	const i = Ba(),
		o = (0, _.useRef)(new Map()),
		u = (0, _.useRef)(new Map()),
		l = (0, _.useRef)(0),
		[, f] = (0, _.useState)(0);
	(0, _.useEffect)(() => {
		((l.current += 1), o.current.clear(), u.current.clear());
	}, [e, n]);
	const h = (0, _.useCallback)(
		async (m, g = []) => {
			if (!n) return;
			const p = l.current,
				b = new Set(g);
			for (const T of g) {
				const x = o.current.get(T);
				x && (o.current.delete(T), o.current.set(T, { ...x, author: !0 }));
			}
			const y = [...new Set(m)]
					.slice(0, 1e3)
					.filter((T) => !o.current.has(T) || Date.now() - o.current.get(T).at >= 3e5),
				w = new Set(),
				E = [];
			for (const T of y) {
				const x = u.current.get(T);
				x ? (b.has(T) && (x.author = !0), w.add(x.promise)) : E.push(T);
			}
			for (let T = 0; T < E.length; T += 50) {
				const x = E.slice(T, T + 50),
					z = i
						.query(je.members.resolve, { userIds: x })
						.then((j) => {
							if (!(l.current !== p || !j)) {
								for (const A of x) {
									const q = u.current.get(A)?.author === !0 || o.current.get(A)?.author === !0;
									(o.current.delete(A), o.current.set(A, { name: j[A] ?? null, at: Date.now(), author: q }));
								}
								for (; o.current.size > 1e3;) {
									const A = [...o.current].find(([, q]) => !q.author)?.[0] ?? o.current.keys().next().value;
									A !== void 0 && o.current.delete(A);
								}
							}
						})
						.catch(() => {})
						.finally(() => {
							if (l.current === p) for (const j of x) u.current.delete(j);
						});
				for (const j of x) u.current.set(j, { promise: z, author: b.has(j) });
				w.add(z);
			}
			w.size > 0 && (await Promise.all(w), l.current === p && f((T) => T + 1));
		},
		[i, n],
	);
	return (
		(0, _.useEffect)(() => {
			if (!n) return;
			const m = setInterval(() => {
				h([...o.current.keys()]);
			}, 6e4);
			return () => clearInterval(m);
		}, [h, n]),
		(0, _.useMemo)(() => ({ get: (m) => o.current.get(m)?.name, resolve: h }), [h])
	);
}
function rv(e, n) {
	const i = e.get(n);
	return i === void 0 ? "…" : (i ?? "Former member");
}
function iL(e) {
	const n = oi(`${e.scopeKey}:public`),
		i = oi(`${e.scopeKey}:private`),
		o = xt(e.session, je.views.unreads, { visibility: "public", paginationOpts: { numItems: 50, cursor: n.cursor } }),
		u = xt(e.session, je.views.unreads, { visibility: "private", paginationOpts: { numItems: 50, cursor: i.cursor } });
	(0, _.useEffect)(() => {
		e.memberNames.resolve((o?.page ?? []).flatMap((f) => (f.latest ? [f.latest.authorHostUserId] : [])));
	}, [o, e.memberNames]);
	const l = n.number === 1 && i.number === 1 && o?.isDone && u?.isDone && o.page.length === 0 && u.page.length === 0;
	return (0, S.jsxs)("section", {
		className: "view",
		"aria-label": "Unreads",
		children: [
			(0, S.jsx)("header", {
				className: "view-head",
				children: (0, S.jsx)("h2", { className: "view-title", children: "Unreads" }),
			}),
			(0, S.jsx)("p", {
				className: "view-note",
				children: "Unread channels across this workspace. Private channels show their name only.",
			}),
			l
				? (0, S.jsx)("p", { className: "channel-status", children: "You are all caught up." })
				: (0, S.jsx)(S.Fragment, {
						children: [
							{ label: "Public channels", page: n, result: o },
							{ label: "Private channels", page: i, result: u },
						].map(({ label: f, page: h, result: m }) =>
							(0, S.jsxs)(
								"section",
								{
									className: "view-group",
									children: [
										(0, S.jsx)("h3", { className: "view-group-title", children: f }),
										m
											? m.page.length === 0
												? (0, S.jsx)("p", { className: "channel-status", children: "No unread channels on this page." })
												: (0, S.jsx)("ul", {
														className: "view-rows",
														children: m.page.map((g) =>
															(0, S.jsx)(
																"li",
																{
																	className: "view-row",
																	children: (0, S.jsxs)("button", {
																		type: "button",
																		className: "view-row-button",
																		onClick: () => e.onOpen(g.channel),
																		children: [
																			(0, S.jsxs)("span", {
																				className: "view-row-title",
																				children: [
																					"#",
																					g.channel.name,
																					g.mentionCount > 0
																						? (0, S.jsxs)("span", {
																								className: "mention-badge",
																								children: [
																									g.mentionCount >= 100 ? "99+" : g.mentionCount,
																									(0, S.jsx)("span", {
																										className: "visually-hidden",
																										children: " mentions of you",
																									}),
																								],
																							})
																						: null,
																				],
																			}),
																			(0, S.jsx)("span", {
																				className: "view-row-time",
																				children: rf(g.lastActivityAt, Date.now()),
																			}),
																			g.latest
																				? (0, S.jsxs)("span", {
																						className: "view-row-preview",
																						children: [
																							rv(e.memberNames, g.latest.authorHostUserId),
																							":",
																							" ",
																							g.latest.text.slice(0, 160),
																						],
																					})
																				: null,
																		],
																	}),
																},
																g.channel._id,
															),
														),
													})
											: (0, S.jsx)("p", { className: "channel-status", role: "status", children: "Loading unreads…" }),
										(0, S.jsx)(Pi, { page: h, result: m, label: f }),
									],
								},
								f,
							),
						),
					}),
		],
	});
}
function aL(e) {
	const n = oi(e.scopeKey),
		i = xt(e.session, je.views.activity, { paginationOpts: { numItems: 50, cursor: n.cursor } });
	(0, _.useEffect)(() => {
		e.memberNames.resolve((i?.page ?? []).map((u) => u.message.authorHostUserId));
	}, [i, e.memberNames]);
	const o = [];
	for (const u of i?.page ?? []) {
		const l = o[o.length - 1];
		l?.channel._id === u.channel._id
			? l.messages.push(u.message)
			: o.push({ channel: u.channel, messages: [u.message] });
	}
	return (0, S.jsxs)("section", {
		className: "view",
		"aria-label": "Activity",
		children: [
			(0, S.jsx)("header", {
				className: "view-head",
				children: (0, S.jsx)("h2", { className: "view-title", children: "Activity" }),
			}),
			(0, S.jsx)("p", {
				className: "view-note",
				children: "Public messages, newest first. Private channels are not shown here.",
			}),
			i
				? o.length === 0
					? (0, S.jsx)("p", { className: "channel-status", children: "No public messages on this page." })
					: (0, S.jsx)("div", {
							className: "view-groups",
							children: o.map((u, l) =>
								(0, S.jsxs)(
									"section",
									{
										className: "view-group",
										children: [
											(0, S.jsx)("h3", {
												className: "view-group-title",
												children: (0, S.jsxs)("button", {
													type: "button",
													className: "view-group-link",
													onClick: () => e.onOpen(u.channel),
													children: ["#", u.channel.name],
												}),
											}),
											(0, S.jsx)("ul", {
												className: "view-rows",
												children: u.messages.map((f) =>
													(0, S.jsxs)(
														"li",
														{
															className: f.mentions.includes(e.userId) ? "view-row mention-self" : "view-row",
															children: [
																(0, S.jsx)("span", {
																	className: "view-row-title",
																	children: rv(e.memberNames, f.authorHostUserId),
																}),
																(0, S.jsx)("span", {
																	className: "view-row-time",
																	children: rf(f.createdAt, Date.now()),
																}),
																(0, S.jsx)("span", { className: "view-row-preview", children: f.text.slice(0, 160) }),
															],
														},
														f._id,
													),
												),
											}),
										],
									},
									`${u.channel._id}:${l}`,
								),
							),
						})
				: (0, S.jsx)("p", { className: "channel-status", role: "status", children: "Loading activity…" }),
			(0, S.jsx)(Pi, { page: n, result: i, label: "Activity" }),
		],
	});
}
function oL(e) {
	const n = oi(e.scopeKey),
		i = xt(e.session, je.views.threads, { paginationOpts: { numItems: 50, cursor: n.cursor } });
	return (
		(0, _.useEffect)(() => {
			e.memberNames.resolve((i?.page ?? []).map((o) => o.latest.authorHostUserId));
		}, [i, e.memberNames]),
		(0, S.jsxs)("section", {
			className: "view",
			"aria-label": "Threads",
			children: [
				(0, S.jsx)("header", {
					className: "view-head",
					children: (0, S.jsx)("h2", { className: "view-title", children: "Threads" }),
				}),
				(0, S.jsx)("p", {
					className: "view-note",
					children: "Public threads with replies. Private channels are not shown here.",
				}),
				i
					? i.page.length === 0
						? (0, S.jsx)("p", { className: "channel-status", children: "No thread activity on this page." })
						: (0, S.jsx)("ul", {
								className: "view-rows",
								children: i.page.map((o) =>
									(0, S.jsx)(
										"li",
										{
											className: "view-row",
											children: (0, S.jsxs)("button", {
												type: "button",
												className: "view-row-button",
												onClick: () => e.onOpen(o.channel, o.summary.rootMessageId),
												children: [
													(0, S.jsxs)("span", { className: "view-row-title", children: ["#", o.channel.name] }),
													(0, S.jsx)("span", {
														className: "view-row-time",
														children: rf(o.latest.createdAt, Date.now()),
													}),
													(0, S.jsxs)("span", {
														className: "view-row-preview",
														children: [
															o.summary.activeReplyCount,
															" ",
															o.summary.activeReplyCount === 1 ? "reply" : "replies",
															" ·",
															" ",
															rv(e.memberNames, o.latest.authorHostUserId),
															": ",
															o.latest.text.slice(0, 160),
														],
													}),
												],
											}),
										},
										o.summary._id,
									),
								),
							})
					: (0, S.jsx)("p", { className: "channel-status", role: "status", children: "Loading threads…" }),
				(0, S.jsx)(Pi, { page: n, result: i, label: "Threads" }),
			],
		})
	);
}
function sL(e) {
	const n = xt(e.session, je.channels.permissions, { channelId: e.channel._id }),
		i = e.unread instanceof Error ? null : e.unread,
		o = e.channel;
	return (0, S.jsxs)("li", {
		className: "channel-item",
		"data-channel-key": o._id,
		children: [
			(0, S.jsxs)("button", {
				type: "button",
				className: i?.hasUnread || i?.mentionCount ? "channel-link is-unread" : "channel-link",
				"aria-current": e.selected ? "page" : void 0,
				disabled: e.blocked,
				onClick: () => e.onOpen(o),
				children: [
					(0, S.jsx)("span", {
						className: "channel-initial",
						"aria-hidden": "true",
						children: o.name.slice(0, 1).toUpperCase(),
					}),
					(0, S.jsxs)("span", {
						className: "channel-name",
						children: [
							"#",
							o.name,
							o.visibility === "private" ? " (private)" : "",
							o.archivedAt !== null ? " (archived)" : "",
						],
					}),
					i && i.mentionCount > 0
						? (0, S.jsxs)("span", {
								className: "mention-badge",
								children: [
									i.mentionCount >= 100 ? "99+" : i.mentionCount,
									(0, S.jsx)("span", { className: "visually-hidden", children: " unread mentions" }),
								],
							})
						: i?.hasUnread
							? (0, S.jsxs)(S.Fragment, {
									children: [
										(0, S.jsx)("span", { className: "unread-dot", "aria-hidden": "true" }),
										(0, S.jsx)("span", { className: "visually-hidden", children: "unread" }),
									],
								})
							: null,
				],
			}),
			(0, S.jsx)("span", {
				className: "channel-item-actions",
				children: (0, S.jsx)(dq, {
					channelName: o.name,
					items: [
						...(o.visibility === "private"
							? [
									{
										id: "people",
										label: `People in #${o.name}`,
										onSelect: () => e.onDialog({ kind: "people", channel: o }),
									},
								]
							: []),
						...(n?.canWrite
							? [
									{
										id: "rename",
										label: `Rename #${o.name}`,
										onSelect: () => e.onDialog({ kind: "rename", channel: o }),
									},
									{
										id: "archive",
										label: `${o.archivedAt === null ? "Archive" : "Unarchive"} #${o.name}`,
										onSelect: () => e.onDialog({ kind: o.archivedAt === null ? "archive" : "unarchive", channel: o }),
									},
								]
							: []),
						...(o.visibility === "private"
							? [
									{
										id: "leave",
										label: `Leave #${o.name}`,
										danger: !0,
										onSelect: () => e.onDialog({ kind: "leave", channel: o }),
									},
								]
							: []),
						...(o.visibility === "private" && n?.canManage
							? [
									{
										id: "delete",
										label: `Delete #${o.name} for everyone`,
										danger: !0,
										onSelect: () => e.onDialog({ kind: "delete", channel: o }),
									},
								]
							: []),
					],
				}),
			}),
		],
	});
}
var uL = class extends _.Component {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidCatch(e, n) {
		console.error("Chitchat could not render", { error: e.message, componentStack: n.componentStack });
	}
	render() {
		return this.state.failed
			? (0, S.jsxs)("main", {
					className: "page-dead",
					role: "alert",
					children: [
						(0, S.jsx)("h1", { children: "Chitchat" }),
						(0, S.jsx)("p", { children: "Chitchat could not load this view. Bonobo Senate is still available." }),
						(0, S.jsx)("button", {
							type: "button",
							className: "button",
							onClick: () => this.setState({ failed: !1 }),
							children: "Retry Chitchat",
						}),
					],
				})
			: this.props.children;
	}
};
function Cw(e, n) {
	const i = Ba(),
		[o, u] = (0, _.useState)(0),
		l = (0, _.useRef)(0),
		f = (0, _.useRef)(null);
	(0, _.useEffect)(() => {
		if (!e || !n) return;
		const h = JSON.stringify(e);
		if (f.current === h) return;
		let m = !1,
			g;
		const p = () => {
			m ||
				((l.current += 1),
				(g = setTimeout(() => u((b) => b + 1), Math.min(3e4, 1e3 * 2 ** Math.min(l.current - 1, 5)))));
		};
		return (
			("rootMessageId" in e
				? i.mutation(je.read_states.mark_thread_read, {
						rootMessageId: e.rootMessageId,
						replySequence: e.replySequence,
					})
				: i.mutation(je.read_states.mark_read, { channelId: e.channelId, rootSequence: e.rootSequence })
			)
				.then((b) => {
					"_nay" in b ? p() : m || ((f.current = h), (l.current = 0));
				})
				.catch(p),
			() => {
				((m = !0), g && clearTimeout(g));
			}
		);
	}, [i, e, n, o]);
}
function lL(e) {
	const n = Ba(),
		i = vr(),
		o = e.client.context.userId,
		u = `${i.member?.generation ?? "loading"}:${i.member?.membershipLifetime ?? 0}`,
		l = rL(u, i.ready || i.refreshing),
		f = oi(`${u}:public`),
		h = oi(`${u}:private`),
		m = oi(`${u}:archived`),
		g = oi(`${u}:archived-private`),
		[p, b] = (0, _.useState)(!1),
		y = xt(i, je.channels.list_public, { archived: !1, paginationOpts: { numItems: 50, cursor: f.cursor } }),
		w = xt(i, je.channels.list_mine, { archived: !1, paginationOpts: { numItems: 50, cursor: h.cursor } }),
		E = xt(i, je.channels.list_mine, p ? { archived: !0, paginationOpts: { numItems: 50, cursor: g.cursor } } : "skip"),
		T = xt(
			i,
			je.channels.list_public,
			p ? { archived: !0, paginationOpts: { numItems: 50, cursor: m.cursor } } : "skip",
		),
		[x, z] = (0, _.useState)(null),
		[j, A] = (0, _.useState)(null),
		[q, N] = (0, _.useState)(null),
		[I, O] = (0, _.useState)(!1),
		[L, $] = (0, _.useState)(!1),
		[ne, M] = (0, _.useState)(() => window.matchMedia("(max-width: 719px)").matches),
		[R, P] = (0, _.useState)(0),
		[Z, G] = (0, _.useState)({ sequence: 0, text: "" }),
		[V, ee] = (0, _.useState)(null),
		[re, U] = (0, _.useState)(null),
		te = ne && j !== null,
		Y = x?.kind === "channel" ? x.id : null,
		ue = xt(i, je.channels.get, Y ? { channelId: Y } : "skip"),
		xe = xt(i, je.channels.permissions, Y ? { channelId: Y } : "skip"),
		me = ue ?? null,
		k = (0, _.useRef)(null),
		ae = (0, _.useRef)(null),
		W = (0, _.useRef)(null),
		fe = (0, _.useRef)(null),
		Ee = (0, _.useRef)(null),
		_e = (0, _.useRef)(0);
	(0, _.useEffect)(() => {
		_e.current += 1;
	}, [i.ready, u]);
	const Ce = (0, _.useId)(),
		ce = (0, _.useId)(),
		ve = (0, _.useId)(),
		Ge = (0, _.useId)(),
		ct = (0, _.useMemo)(
			() => [...(y?.page ?? []), ...(w?.page ?? []), ...(T?.page ?? []), ...(E?.page ?? [])],
			[y, w, T, E],
		),
		mt = (0, _.useMemo)(
			() =>
				Object.fromEntries(
					ct.map((ge) => [ge._id, { query: je.read_states.get_for_channel, args: { channelId: ge._id } }]),
				),
			[ct],
		),
		Et = ig(mt),
		et = ct.filter((ge) => {
			const Te = Et[ge._id];
			return ge.archivedAt === null && !(Te instanceof Error) && Te?.hasUnread;
		}).length,
		Ue = !y?.isDone || !w?.isDone || f.number > 1 || h.number > 1,
		Qe = (0, _.useCallback)((ge) => G((Te) => ({ sequence: Te.sequence + 1, text: ge })), []),
		dn = (0, _.useCallback)(() => P((ge) => ge + 1), []),
		At = (0, _.useCallback)(() => P((ge) => Math.max(0, ge - 1)), []),
		Fn = (0, _.useCallback)(
			(ge) => {
				Y &&
					ee((Te) =>
						Te?.channelId === Y && Te.scopeKey === u && Te.rootSequence >= ge.rootSequence
							? Te
							: {
									scopeKey: u,
									channelId: Y,
									rootSequence: Math.max(
										Te?.channelId === Y && Te.scopeKey === u ? Te.rootSequence : 0,
										ge.rootSequence,
									),
								},
					);
			},
			[Y, u],
		),
		Qn = (0, _.useCallback)(
			(ge) => {
				U((Te) =>
					Te?.scopeKey === u && Te.rootMessageId === ge.rootMessageId && Te.replySequence >= ge.replySequence
						? Te
						: { scopeKey: u, ...ge },
				);
			},
			[u],
		);
	(Cw(V, V?.scopeKey === u && i.connected && i.can_request_now() && V?.channelId === ue?._id),
		Cw(re, re?.scopeKey === u && i.connected && i.can_request_now() && !!ue && re?.rootMessageId === j));
	const _t = (0, _.useCallback)(
			async (ge, Te) => {
				if (R > 0 || !i.ready) return;
				const pt = ++_e.current;
				try {
					const Ct = await n.query(je.read_states.get_for_channel, { channelId: ge._id });
					if (pt !== _e.current) return;
					(z({ kind: "channel", id: ge._id, openedAtReadSequence: Ct?.state?.rootSequence ?? 0 }),
						A(Te ?? null),
						O(!1),
						$(!1),
						Qe(`Opened #${ge.name}`));
				} catch {
					Qe("Could not open this channel. Try again.");
				}
			},
			[n, R, i.ready, Qe],
		),
		qt = (0, _.useCallback)(() => {
			(N(null), (Ee.current = "selected"));
		}, []),
		hn = (0, _.useCallback)(() => {
			(N(null), b(!0), (Ee.current = "selected"));
		}, []);
	((0, _.useEffect)(() => {
		const ge = (pt) => {
				pt.target instanceof Node && !k.current?.contains(pt.target) && (fe.current = null);
			},
			Te = () => {
				fe.current = null;
			};
		return (
			document.addEventListener("focusin", ge),
			window.addEventListener("blur", Te),
			() => {
				(document.removeEventListener("focusin", ge), window.removeEventListener("blur", Te));
			}
		);
	}, []),
		(0, _.useEffect)(() => {
			const ge = window.matchMedia("(max-width: 719px)"),
				Te = (pt) => {
					((Ee.current = pt.matches
						? j && fe.current !== null
							? "thread"
							: fe.current === "sidebar" && !I
								? "drawer"
								: null
						: fe.current === "drawer"
							? "selected"
							: null),
						pt.matches && j && O(!1),
						M(pt.matches));
				};
			return (ge.addEventListener("change", Te), () => ge.removeEventListener("change", Te));
		}, [I, j]),
		(0, _.useLayoutEffect)(() => {
			if (document.querySelector(".dialog-overlay")) return;
			const ge = Ee.current;
			if (((Ee.current = null), ge === "thread" || (ge !== null && ne && j))) {
				const Te = k.current?.querySelector(".thread"),
					pt = Te?.querySelector(".thread-head button:not([disabled])");
				pt ? pt.focus() : Te ? Te.focus() : W.current?.focus();
			} else if (ge === "drawer" || (ge === "selected" && ne && !I)) W.current?.focus();
			else if (ge === "selected") {
				const Te = ae.current?.querySelector('[aria-current="page"]');
				Te && !Te.disabled ? Te.focus() : ae.current?.focus();
			}
		}, [q, ne, j, I]));
	const Qt = (ge, Te, pt) =>
		pt.length === 0
			? null
			: (0, S.jsxs)("div", {
					className: "channel-section",
					children: [
						(0, S.jsx)("h2", { id: Te, className: "channel-section-title", children: ge }),
						(0, S.jsx)("ul", {
							className: "channel-list",
							"aria-labelledby": Te,
							children: pt.map((Ct) =>
								(0, S.jsx)(
									sL,
									{
										channel: Ct,
										selected: Y === Ct._id,
										blocked: R > 0,
										session: i,
										unread: Et[Ct._id],
										onOpen: _t,
										onDialog: N,
									},
									Ct._id,
								),
							),
						}),
					],
				});
	return (0, S.jsxs)("div", {
		ref: k,
		className: "chitchat",
		"data-chitchat-connection": i.connection,
		onFocusCapture: (ge) => {
			const Te = ge.target;
			fe.current =
				Te === W.current
					? "drawer"
					: ae.current?.contains(Te)
						? "sidebar"
						: Te.classList.contains("thread-resize")
							? "separator"
							: k.current?.contains(Te) && !Te.closest(".thread")
								? "main"
								: null;
		},
		children: [
			(0, S.jsxs)("header", {
				className: "app-bar",
				inert: te || void 0,
				children: [
					(0, S.jsx)("h1", { className: "visually-hidden", children: "Chitchat" }),
					(0, S.jsx)("button", {
						ref: W,
						type: "button",
						className: "button drawer-toggle",
						"aria-expanded": I,
						onClick: () => O((ge) => !ge),
						children: "Channels",
					}),
				],
			}),
			(0, S.jsx)("nav", {
				ref: ae,
				inert: te || void 0,
				className: ["sidebar", I && "is-open", L && "is-expanded"].filter(Boolean).join(" "),
				"aria-label": "Channels",
				tabIndex: -1,
				onKeyDown: (ge) => {
					ge.key === "Escape" && ne && I && (O(!1), W.current?.focus());
				},
				children: (0, S.jsxs)("div", {
					className: "sidebar-inner",
					inert: ne && !I ? !0 : void 0,
					children: [
						(0, S.jsxs)("div", {
							className: "sidebar-head",
							children: [
								(0, S.jsx)("p", { className: "sidebar-title", children: "Chitchat" }),
								(0, S.jsx)("button", {
									type: "button",
									className: "button sidebar-expand",
									"aria-expanded": L,
									"aria-label": L ? "Collapse channel rail" : "Expand channel rail",
									onClick: () => $((ge) => !ge),
									children: L ? "«" : "»",
								}),
								(0, S.jsx)("button", {
									type: "button",
									className: "button sidebar-create",
									disabled: R > 0 || !i.canSend,
									onClick: () => N({ kind: "create" }),
									children: "Create channel",
								}),
							],
						}),
						(0, S.jsx)("ul", {
							className: "view-list",
							"aria-label": "Views",
							children: ["unreads", "threads", "activity"].map((ge) =>
								(0, S.jsx)(
									"li",
									{
										className: "view-item",
										children: (0, S.jsxs)("button", {
											type: "button",
											className:
												ge === "unreads" && et > 0 ? "channel-link view-link is-unread" : "channel-link view-link",
											"aria-current": x?.kind === ge ? "page" : void 0,
											disabled: R > 0,
											onClick: () => {
												((_e.current += 1), z({ kind: ge }), A(null), O(!1), Qe(`Opened ${ge}`));
											},
											children: [
												(0, S.jsx)("span", {
													className: "channel-initial",
													"aria-hidden": "true",
													children: ge[0].toUpperCase(),
												}),
												(0, S.jsx)("span", { className: "channel-name", children: ge[0].toUpperCase() + ge.slice(1) }),
												ge === "unreads" && et > 0
													? (0, S.jsxs)("span", {
															className: "mention-badge",
															children: [
																et,
																Ue ? "+" : "",
																(0, S.jsx)("span", {
																	className: "visually-hidden",
																	children: " unread channels shown",
																}),
															],
														})
													: null,
											],
										}),
									},
									ge,
								),
							),
						}),
						(i.ready || i.refreshing) && y && w
							? (0, S.jsxs)(S.Fragment, {
									children: [
										Qt("Channels", Ce, y.page),
										(0, S.jsx)(Pi, { page: f, result: y, label: "Public channels" }),
										Qt("Private channels", ce, w.page),
										(0, S.jsx)(Pi, { page: h, result: w, label: "Private channels" }),
										ct.length === 0
											? (0, S.jsx)("p", { className: "channel-status", children: "No channels on this page" })
											: null,
										(0, S.jsx)("button", {
											type: "button",
											className: "button sidebar-archive-toggle",
											"aria-expanded": p,
											onClick: () => b((ge) => !ge),
											children: p ? "Hide archived channels" : "Show archived channels",
										}),
										p
											? (0, S.jsxs)(S.Fragment, {
													children: [
														Qt("Archived", ve, T?.page ?? []),
														(0, S.jsx)(Pi, { page: m, result: T, label: "Archived channels" }),
														Qt("Archived private channels", Ge, E?.page ?? []),
														(0, S.jsx)(Pi, { page: g, result: E, label: "Archived private channels" }),
													],
												})
											: null,
									],
								})
							: (0, S.jsx)("p", {
									className: "channel-status",
									role: "status",
									children:
										i.message && i.connection !== "syncing" ? "Channel access is unavailable." : "Loading channels…",
								}),
					],
				}),
			}),
			(0, S.jsxs)("main", {
				className: "main",
				tabIndex: -1,
				children: [
					(0, S.jsxs)("div", {
						className: "main-notices",
						inert: te || void 0,
						children: [
							Y && me?.visibility === "public"
								? (0, S.jsx)(nL, { client: e.client, channelId: Y }, `transcript:${Y}`)
								: null,
							i.connection === "syncing"
								? (0, S.jsx)("div", { className: "connection-status", role: "status", children: i.message })
								: i.message
									? (0, S.jsxs)("div", {
											className: "connection-status",
											role: "alert",
											children: [
												i.message,
												(0, S.jsx)("button", {
													type: "button",
													className: "button",
													onClick: i.retry,
													children: "Reconnect",
												}),
											],
										})
									: null,
						],
					}),
					x?.kind === "unreads"
						? (0, S.jsx)(iL, { scopeKey: u, session: i, memberNames: l, onOpen: _t })
						: x?.kind === "activity"
							? (0, S.jsx)(aL, { scopeKey: u, session: i, userId: o, memberNames: l, onOpen: _t })
							: x?.kind === "threads"
								? (0, S.jsx)(oL, { scopeKey: u, session: i, memberNames: l, onOpen: _t })
								: x?.kind === "channel"
									? (0, S.jsx)(
											eL,
											{
												client: e.client,
												channelId: x.id,
												channel: me,
												userId: o,
												memberNames: l,
												announce: Qe,
												threadRootId: j,
												setThreadRootId: (ge) => {
													(A(ge), ge && O(!1));
												},
												isNarrow: ne,
												canWrite: xe?.canWrite ?? !1,
												online: i.connected,
												openedAtReadSequence: x.openedAtReadSequence,
												onObservedRead: Fn,
												onObservedThreadRead: Qn,
												onRequestStart: dn,
												onRequestSettled: At,
												sendInFlight: R > 0,
											},
											`channel:${x.id}`,
										)
									: (0, S.jsx)("p", {
											className: "channel-status",
											children: i.ready
												? ct.length === 0
													? Ue
														? "No channels on this page. Use the page controls to continue."
														: "No channels yet — create the first one."
													: "Select a channel."
												: "Connecting to Chitchat…",
										}),
				],
			}),
			q?.kind === "create"
				? (0, S.jsx)(ES, {
						channel: null,
						selfUserId: o,
						onClose: qt,
						onSaved: (ge) => {
							(qt(), z({ kind: "channel", id: ge, openedAtReadSequence: 0 }), A(null));
						},
					})
				: null,
			q?.kind === "rename" ? (0, S.jsx)(ES, { channel: q.channel, selfUserId: o, onClose: qt, onSaved: qt }) : null,
			q?.kind === "people" ? (0, S.jsx)(P2, { channelId: q.channel._id, selfUserId: o, onClose: qt }) : null,
			q && q.kind !== "create" && q.kind !== "rename" && q.kind !== "people"
				? (0, S.jsx)($2, { channel: q.channel, action: q.kind, onClose: qt, onDone: hn })
				: null,
			(0, S.jsxs)("div", {
				className: "chitchat-announcer visually-hidden",
				role: "status",
				"aria-live": "polite",
				children: [(0, S.jsx)("span", { "data-announcement-sequence": Z.sequence }), Z.text],
			}),
		],
	});
}
function tg(e) {
	return (0, S.jsx)("div", {
		className: e.isError ? "boot-screen is-error" : "boot-screen",
		role: e.isError ? "alert" : "status",
		"aria-live": e.isError ? void 0 : "polite",
		children: e.message,
	});
}
var hC = document.getElementById("root");
if (!hC) throw new Error("index.html is missing the #root element");
var Mc = (0, rR.createRoot)(hC);
Mc.render((0, S.jsx)(tg, { message: "Connecting…" }));
XA().then(
	(e) => {
		e.context.kind === "page" && (document.title = e.context.pageTitle);
		const n = U2(e.apiOrigin);
		if (!n) {
			Mc.render((0, S.jsx)(tg, { message: `Chitchat has no backend for this host (${e.apiOrigin}).`, isError: !0 }));
			return;
		}
		Mc.render(
			(0, S.jsx)(uL, {
				client: e,
				children: (0, S.jsx)(B2, { client: e, backend: n, children: (0, S.jsx)(lL, { client: e }) }),
			}),
		);
	},
	(e) => {
		Mc.render((0, S.jsx)(tg, { message: e instanceof Error ? e.message : String(e), isError: !0 }));
	},
);
