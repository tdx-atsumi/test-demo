var Ry = Object.defineProperty;
var Py = (t, e, n) => e in t ? Ry(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var Jo = (t, e, n) => Py(t, typeof e != "symbol" ? e + "" : e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function po(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const n of t.split(",")) e[n] = 1;
  return (n) => n in e;
}
const He = process.env.NODE_ENV !== "production" ? Object.freeze({}) : {}, Vr = process.env.NODE_ENV !== "production" ? Object.freeze([]) : [], bt = () => {
}, Th = () => !1, as = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // uppercase letter
(t.charCodeAt(2) > 122 || t.charCodeAt(2) < 97), tl = (t) => t.startsWith("onUpdate:"), ft = Object.assign, Ad = (t, e) => {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}, $y = Object.prototype.hasOwnProperty, $e = (t, e) => $y.call(t, e), ve = Array.isArray, lr = (t) => cs(t) === "[object Map]", Qr = (t) => cs(t) === "[object Set]", Qu = (t) => cs(t) === "[object Date]", Ce = (t) => typeof t == "function", et = (t) => typeof t == "string", Bn = (t) => typeof t == "symbol", Fe = (t) => t !== null && typeof t == "object", _d = (t) => (Fe(t) || Ce(t)) && Ce(t.then) && Ce(t.catch), Nh = Object.prototype.toString, cs = (t) => Nh.call(t), Id = (t) => cs(t).slice(8, -1), Oh = (t) => cs(t) === "[object Object]", Dd = (t) => et(t) && t !== "NaN" && t[0] !== "-" && "" + parseInt(t, 10) === t, ki = /* @__PURE__ */ po(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ly = /* @__PURE__ */ po(
  "bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"
), aa = (t) => {
  const e = /* @__PURE__ */ Object.create(null);
  return (n) => e[n] || (e[n] = t(n));
}, Vy = /-\w/g, Sn = aa(
  (t) => t.replace(Vy, (e) => e.slice(1).toUpperCase())
), Fy = /\B([A-Z])/g, Lo = aa(
  (t) => t.replace(Fy, "-$1").toLowerCase()
), ca = aa((t) => t.charAt(0).toUpperCase() + t.slice(1)), Zo = aa(
  (t) => t ? `on${ca(t)}` : ""
), Ao = (t, e) => !Object.is(t, e), _r = (t, ...e) => {
  for (let n = 0; n < t.length; n++)
    t[n](...e);
}, nl = (t, e, n, o = !1) => {
  Object.defineProperty(t, e, {
    configurable: !0,
    enumerable: !1,
    writable: o,
    value: n
  });
}, ol = (t) => {
  const e = parseFloat(t);
  return isNaN(e) ? t : e;
};
let Zu;
const ds = () => Zu || (Zu = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function da(t) {
  if (ve(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++) {
      const o = t[n], r = et(o) ? Uy(o) : da(o);
      if (r)
        for (const i in r)
          e[i] = r[i];
    }
    return e;
  } else if (et(t) || Fe(t))
    return t;
}
const jy = /;(?![^(]*\))/g, By = /:([^]+)/, Hy = /\/\*[^]*?\*\//g;
function Uy(t) {
  const e = {};
  return t.replace(Hy, "").split(jy).forEach((n) => {
    if (n) {
      const o = n.split(By);
      o.length > 1 && (e[o[0].trim()] = o[1].trim());
    }
  }), e;
}
function Se(t) {
  let e = "";
  if (et(t))
    e = t;
  else if (ve(t))
    for (let n = 0; n < t.length; n++) {
      const o = Se(t[n]);
      o && (e += o + " ");
    }
  else if (Fe(t))
    for (const n in t)
      t[n] && (e += n + " ");
  return e.trim();
}
const Wy = "html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot", qy = "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view", Ky = "annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics", Gy = /* @__PURE__ */ po(Wy), Jy = /* @__PURE__ */ po(qy), Xy = /* @__PURE__ */ po(Ky), Yy = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Qy = /* @__PURE__ */ po(Yy);
function Mh(t) {
  return !!t || t === "";
}
function Zy(t, e) {
  if (t.length !== e.length) return !1;
  let n = !0;
  for (let o = 0; n && o < t.length; o++)
    n = vr(t[o], e[o]);
  return n;
}
function vr(t, e) {
  if (t === e) return !0;
  let n = Qu(t), o = Qu(e);
  if (n || o)
    return n && o ? t.getTime() === e.getTime() : !1;
  if (n = Bn(t), o = Bn(e), n || o)
    return t === e;
  if (n = ve(t), o = ve(e), n || o)
    return n && o ? Zy(t, e) : !1;
  if (n = Fe(t), o = Fe(e), n || o) {
    if (!n || !o)
      return !1;
    const r = Object.keys(t).length, i = Object.keys(e).length;
    if (r !== i)
      return !1;
    for (const s in t) {
      const l = t.hasOwnProperty(s), a = e.hasOwnProperty(s);
      if (l && !a || !l && a || !vr(t[s], e[s]))
        return !1;
    }
  }
  return String(t) === String(e);
}
function Rd(t, e) {
  return t.findIndex((n) => vr(n, e));
}
const Ah = (t) => !!(t && t.__v_isRef === !0), Re = (t) => et(t) ? t : t == null ? "" : ve(t) || Fe(t) && (t.toString === Nh || !Ce(t.toString)) ? Ah(t) ? Re(t.value) : JSON.stringify(t, _h, 2) : String(t), _h = (t, e) => Ah(e) ? _h(t, e.value) : lr(e) ? {
  [`Map(${e.size})`]: [...e.entries()].reduce(
    (n, [o, r], i) => (n[Fa(o, i) + " =>"] = r, n),
    {}
  )
} : Qr(e) ? {
  [`Set(${e.size})`]: [...e.values()].map((n) => Fa(n))
} : Bn(e) ? Fa(e) : Fe(e) && !ve(e) && !Oh(e) ? String(e) : e, Fa = (t, e = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Bn(t) ? `Symbol(${(n = t.description) != null ? n : e})` : t
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function zn(t, ...e) {
  console.warn(`[Vue warn] ${t}`, ...e);
}
let Xt;
class ev {
  constructor(e = !1) {
    this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Xt, !e && Xt && (this.index = (Xt.scopes || (Xt.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let e, n;
      if (this.scopes)
        for (e = 0, n = this.scopes.length; e < n; e++)
          this.scopes[e].pause();
      for (e = 0, n = this.effects.length; e < n; e++)
        this.effects[e].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let e, n;
      if (this.scopes)
        for (e = 0, n = this.scopes.length; e < n; e++)
          this.scopes[e].resume();
      for (e = 0, n = this.effects.length; e < n; e++)
        this.effects[e].resume();
    }
  }
  run(e) {
    if (this._active) {
      const n = Xt;
      try {
        return Xt = this, e();
      } finally {
        Xt = n;
      }
    } else process.env.NODE_ENV !== "production" && zn("cannot run an inactive effect scope.");
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Xt, Xt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Xt = this.prevScope, this.prevScope = void 0);
  }
  stop(e) {
    if (this._active) {
      this._active = !1;
      let n, o;
      for (n = 0, o = this.effects.length; n < o; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, o = this.cleanups.length; n < o; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, o = this.scopes.length; n < o; n++)
          this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !e) {
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function tv() {
  return Xt;
}
let Be;
const ja = /* @__PURE__ */ new WeakSet();
class Ih {
  constructor(e) {
    this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Xt && Xt.active && Xt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ja.has(this) && (ja.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Rh(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ef(this), Ph(this);
    const e = Be, n = Cn;
    Be = this, Cn = !0;
    try {
      return this.fn();
    } finally {
      process.env.NODE_ENV !== "production" && Be !== this && zn(
        "Active effect was not restored correctly - this is likely a Vue internal bug."
      ), $h(this), Be = e, Cn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let e = this.deps; e; e = e.nextDep)
        Ld(e);
      this.deps = this.depsTail = void 0, ef(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ja.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Mc(this) && this.run();
  }
  get dirty() {
    return Mc(this);
  }
}
let Dh = 0, Ei, Si;
function Rh(t, e = !1) {
  if (t.flags |= 8, e) {
    t.next = Si, Si = t;
    return;
  }
  t.next = Ei, Ei = t;
}
function Pd() {
  Dh++;
}
function $d() {
  if (--Dh > 0)
    return;
  if (Si) {
    let e = Si;
    for (Si = void 0; e; ) {
      const n = e.next;
      e.next = void 0, e.flags &= -9, e = n;
    }
  }
  let t;
  for (; Ei; ) {
    let e = Ei;
    for (Ei = void 0; e; ) {
      const n = e.next;
      if (e.next = void 0, e.flags &= -9, e.flags & 1)
        try {
          e.trigger();
        } catch (o) {
          t || (t = o);
        }
      e = n;
    }
  }
  if (t) throw t;
}
function Ph(t) {
  for (let e = t.deps; e; e = e.nextDep)
    e.version = -1, e.prevActiveLink = e.dep.activeLink, e.dep.activeLink = e;
}
function $h(t) {
  let e, n = t.depsTail, o = n;
  for (; o; ) {
    const r = o.prevDep;
    o.version === -1 ? (o === n && (n = r), Ld(o), nv(o)) : e = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = r;
  }
  t.deps = e, t.depsTail = n;
}
function Mc(t) {
  for (let e = t.deps; e; e = e.nextDep)
    if (e.dep.version !== e.version || e.dep.computed && (Lh(e.dep.computed) || e.dep.version !== e.version))
      return !0;
  return !!t._dirty;
}
function Lh(t) {
  if (t.flags & 4 && !(t.flags & 16) || (t.flags &= -17, t.globalVersion === Fi) || (t.globalVersion = Fi, !t.isSSR && t.flags & 128 && (!t.deps && !t._dirty || !Mc(t))))
    return;
  t.flags |= 2;
  const e = t.dep, n = Be, o = Cn;
  Be = t, Cn = !0;
  try {
    Ph(t);
    const r = t.fn(t._value);
    (e.version === 0 || Ao(r, t._value)) && (t.flags |= 128, t._value = r, e.version++);
  } catch (r) {
    throw e.version++, r;
  } finally {
    Be = n, Cn = o, $h(t), t.flags &= -3;
  }
}
function Ld(t, e = !1) {
  const { dep: n, prevSub: o, nextSub: r } = t;
  if (o && (o.nextSub = r, t.prevSub = void 0), r && (r.prevSub = o, t.nextSub = void 0), process.env.NODE_ENV !== "production" && n.subsHead === t && (n.subsHead = r), n.subs === t && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Ld(i, !0);
  }
  !e && !--n.sc && n.map && n.map.delete(n.key);
}
function nv(t) {
  const { prevDep: e, nextDep: n } = t;
  e && (e.nextDep = n, t.prevDep = void 0), n && (n.prevDep = e, t.nextDep = void 0);
}
let Cn = !0;
const Vh = [];
function Tn() {
  Vh.push(Cn), Cn = !1;
}
function Nn() {
  const t = Vh.pop();
  Cn = t === void 0 ? !0 : t;
}
function ef(t) {
  const { cleanup: e } = t;
  if (t.cleanup = void 0, e) {
    const n = Be;
    Be = void 0;
    try {
      e();
    } finally {
      Be = n;
    }
  }
}
let Fi = 0, ov = class {
  constructor(e, n) {
    this.sub = e, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
};
class ua {
  // TODO isolatedDeclarations "__v_skip"
  constructor(e) {
    this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0, process.env.NODE_ENV !== "production" && (this.subsHead = void 0);
  }
  track(e) {
    if (!Be || !Cn || Be === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Be)
      n = this.activeLink = new ov(Be, this), Be.deps ? (n.prevDep = Be.depsTail, Be.depsTail.nextDep = n, Be.depsTail = n) : Be.deps = Be.depsTail = n, Fh(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const o = n.nextDep;
      o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = Be.depsTail, n.nextDep = void 0, Be.depsTail.nextDep = n, Be.depsTail = n, Be.deps === n && (Be.deps = o);
    }
    return process.env.NODE_ENV !== "production" && Be.onTrack && Be.onTrack(
      ft(
        {
          effect: Be
        },
        e
      )
    ), n;
  }
  trigger(e) {
    this.version++, Fi++, this.notify(e);
  }
  notify(e) {
    Pd();
    try {
      if (process.env.NODE_ENV !== "production")
        for (let n = this.subsHead; n; n = n.nextSub)
          n.sub.onTrigger && !(n.sub.flags & 8) && n.sub.onTrigger(
            ft(
              {
                effect: n.sub
              },
              e
            )
          );
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      $d();
    }
  }
}
function Fh(t) {
  if (t.dep.sc++, t.sub.flags & 4) {
    const e = t.dep.computed;
    if (e && !t.dep.subs) {
      e.flags |= 20;
      for (let o = e.deps; o; o = o.nextDep)
        Fh(o);
    }
    const n = t.dep.subs;
    n !== t && (t.prevSub = n, n && (n.nextSub = t)), process.env.NODE_ENV !== "production" && t.dep.subsHead === void 0 && (t.dep.subsHead = t), t.dep.subs = t;
  }
}
const Ac = /* @__PURE__ */ new WeakMap(), ar = Symbol(
  process.env.NODE_ENV !== "production" ? "Object iterate" : ""
), _c = Symbol(
  process.env.NODE_ENV !== "production" ? "Map keys iterate" : ""
), ji = Symbol(
  process.env.NODE_ENV !== "production" ? "Array iterate" : ""
);
function gt(t, e, n) {
  if (Cn && Be) {
    let o = Ac.get(t);
    o || Ac.set(t, o = /* @__PURE__ */ new Map());
    let r = o.get(n);
    r || (o.set(n, r = new ua()), r.map = o, r.key = n), process.env.NODE_ENV !== "production" ? r.track({
      target: t,
      type: e,
      key: n
    }) : r.track();
  }
}
function Ln(t, e, n, o, r, i) {
  const s = Ac.get(t);
  if (!s) {
    Fi++;
    return;
  }
  const l = (a) => {
    a && (process.env.NODE_ENV !== "production" ? a.trigger({
      target: t,
      type: e,
      key: n,
      newValue: o,
      oldValue: r,
      oldTarget: i
    }) : a.trigger());
  };
  if (Pd(), e === "clear")
    s.forEach(l);
  else {
    const a = ve(t), c = a && Dd(n);
    if (a && n === "length") {
      const d = Number(o);
      s.forEach((u, f) => {
        (f === "length" || f === ji || !Bn(f) && f >= d) && l(u);
      });
    } else
      switch ((n !== void 0 || s.has(void 0)) && l(s.get(n)), c && l(s.get(ji)), e) {
        case "add":
          a ? c && l(s.get("length")) : (l(s.get(ar)), lr(t) && l(s.get(_c)));
          break;
        case "delete":
          a || (l(s.get(ar)), lr(t) && l(s.get(_c)));
          break;
        case "set":
          lr(t) && l(s.get(ar));
          break;
      }
  }
  $d();
}
function Tr(t) {
  const e = Te(t);
  return e === t ? e : (gt(e, "iterate", ji), Bt(t) ? e : e.map(Ct));
}
function fa(t) {
  return gt(t = Te(t), "iterate", ji), t;
}
const rv = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ba(this, Symbol.iterator, Ct);
  },
  concat(...t) {
    return Tr(this).concat(
      ...t.map((e) => ve(e) ? Tr(e) : e)
    );
  },
  entries() {
    return Ba(this, "entries", (t) => (t[1] = Ct(t[1]), t));
  },
  every(t, e) {
    return Xn(this, "every", t, e, void 0, arguments);
  },
  filter(t, e) {
    return Xn(this, "filter", t, e, (n) => n.map(Ct), arguments);
  },
  find(t, e) {
    return Xn(this, "find", t, e, Ct, arguments);
  },
  findIndex(t, e) {
    return Xn(this, "findIndex", t, e, void 0, arguments);
  },
  findLast(t, e) {
    return Xn(this, "findLast", t, e, Ct, arguments);
  },
  findLastIndex(t, e) {
    return Xn(this, "findLastIndex", t, e, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(t, e) {
    return Xn(this, "forEach", t, e, void 0, arguments);
  },
  includes(...t) {
    return Ha(this, "includes", t);
  },
  indexOf(...t) {
    return Ha(this, "indexOf", t);
  },
  join(t) {
    return Tr(this).join(t);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...t) {
    return Ha(this, "lastIndexOf", t);
  },
  map(t, e) {
    return Xn(this, "map", t, e, void 0, arguments);
  },
  pop() {
    return oi(this, "pop");
  },
  push(...t) {
    return oi(this, "push", t);
  },
  reduce(t, ...e) {
    return tf(this, "reduce", t, e);
  },
  reduceRight(t, ...e) {
    return tf(this, "reduceRight", t, e);
  },
  shift() {
    return oi(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(t, e) {
    return Xn(this, "some", t, e, void 0, arguments);
  },
  splice(...t) {
    return oi(this, "splice", t);
  },
  toReversed() {
    return Tr(this).toReversed();
  },
  toSorted(t) {
    return Tr(this).toSorted(t);
  },
  toSpliced(...t) {
    return Tr(this).toSpliced(...t);
  },
  unshift(...t) {
    return oi(this, "unshift", t);
  },
  values() {
    return Ba(this, "values", Ct);
  }
};
function Ba(t, e, n) {
  const o = fa(t), r = o[e]();
  return o !== t && !Bt(t) && (r._next = r.next, r.next = () => {
    const i = r._next();
    return i.done || (i.value = n(i.value)), i;
  }), r;
}
const iv = Array.prototype;
function Xn(t, e, n, o, r, i) {
  const s = fa(t), l = s !== t && !Bt(t), a = s[e];
  if (a !== iv[e]) {
    const u = a.apply(t, i);
    return l ? Ct(u) : u;
  }
  let c = n;
  s !== t && (l ? c = function(u, f) {
    return n.call(this, Ct(u), f, t);
  } : n.length > 2 && (c = function(u, f) {
    return n.call(this, u, f, t);
  }));
  const d = a.call(s, c, o);
  return l && r ? r(d) : d;
}
function tf(t, e, n, o) {
  const r = fa(t);
  let i = n;
  return r !== t && (Bt(t) ? n.length > 3 && (i = function(s, l, a) {
    return n.call(this, s, l, a, t);
  }) : i = function(s, l, a) {
    return n.call(this, s, Ct(l), a, t);
  }), r[e](i, ...o);
}
function Ha(t, e, n) {
  const o = Te(t);
  gt(o, "iterate", ji);
  const r = o[e](...n);
  return (r === -1 || r === !1) && rl(n[0]) ? (n[0] = Te(n[0]), o[e](...n)) : r;
}
function oi(t, e, n = []) {
  Tn(), Pd();
  const o = Te(t)[e].apply(t, n);
  return $d(), Nn(), o;
}
const sv = /* @__PURE__ */ po("__proto__,__v_isRef,__isVue"), jh = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((t) => t !== "arguments" && t !== "caller").map((t) => Symbol[t]).filter(Bn)
);
function lv(t) {
  Bn(t) || (t = String(t));
  const e = Te(this);
  return gt(e, "has", t), e.hasOwnProperty(t);
}
class Bh {
  constructor(e = !1, n = !1) {
    this._isReadonly = e, this._isShallow = n;
  }
  get(e, n, o) {
    if (n === "__v_skip") return e.__v_skip;
    const r = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !r;
    if (n === "__v_isReadonly")
      return r;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return o === (r ? i ? Gh : Kh : i ? qh : Wh).get(e) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(e) === Object.getPrototypeOf(o) ? e : void 0;
    const s = ve(e);
    if (!r) {
      let a;
      if (s && (a = rv[n]))
        return a;
      if (n === "hasOwnProperty")
        return lv;
    }
    const l = Reflect.get(
      e,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      ut(e) ? e : o
    );
    if ((Bn(n) ? jh.has(n) : sv(n)) || (r || gt(e, "get", n), i))
      return l;
    if (ut(l)) {
      const a = s && Dd(n) ? l : l.value;
      return r && Fe(a) ? Dc(a) : a;
    }
    return Fe(l) ? r ? Dc(l) : $n(l) : l;
  }
}
class Hh extends Bh {
  constructor(e = !1) {
    super(!1, e);
  }
  set(e, n, o, r) {
    let i = e[n];
    if (!this._isShallow) {
      const a = Hn(i);
      if (!Bt(o) && !Hn(o) && (i = Te(i), o = Te(o)), !ve(e) && ut(i) && !ut(o))
        return a ? (process.env.NODE_ENV !== "production" && zn(
          `Set operation on key "${String(n)}" failed: target is readonly.`,
          e[n]
        ), !0) : (i.value = o, !0);
    }
    const s = ve(e) && Dd(n) ? Number(n) < e.length : $e(e, n), l = Reflect.set(
      e,
      n,
      o,
      ut(e) ? e : r
    );
    return e === Te(r) && (s ? Ao(o, i) && Ln(e, "set", n, o, i) : Ln(e, "add", n, o)), l;
  }
  deleteProperty(e, n) {
    const o = $e(e, n), r = e[n], i = Reflect.deleteProperty(e, n);
    return i && o && Ln(e, "delete", n, void 0, r), i;
  }
  has(e, n) {
    const o = Reflect.has(e, n);
    return (!Bn(n) || !jh.has(n)) && gt(e, "has", n), o;
  }
  ownKeys(e) {
    return gt(
      e,
      "iterate",
      ve(e) ? "length" : ar
    ), Reflect.ownKeys(e);
  }
}
class Uh extends Bh {
  constructor(e = !1) {
    super(!0, e);
  }
  set(e, n) {
    return process.env.NODE_ENV !== "production" && zn(
      `Set operation on key "${String(n)}" failed: target is readonly.`,
      e
    ), !0;
  }
  deleteProperty(e, n) {
    return process.env.NODE_ENV !== "production" && zn(
      `Delete operation on key "${String(n)}" failed: target is readonly.`,
      e
    ), !0;
  }
}
const av = /* @__PURE__ */ new Hh(), cv = /* @__PURE__ */ new Uh(), dv = /* @__PURE__ */ new Hh(!0), uv = /* @__PURE__ */ new Uh(!0), Ic = (t) => t, Ss = (t) => Reflect.getPrototypeOf(t);
function fv(t, e, n) {
  return function(...o) {
    const r = this.__v_raw, i = Te(r), s = lr(i), l = t === "entries" || t === Symbol.iterator && s, a = t === "keys" && s, c = r[t](...o), d = n ? Ic : e ? il : Ct;
    return !e && gt(
      i,
      "iterate",
      a ? _c : ar
    ), {
      // iterator protocol
      next() {
        const { value: u, done: f } = c.next();
        return f ? { value: u, done: f } : {
          value: l ? [d(u[0]), d(u[1])] : d(u),
          done: f
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Cs(t) {
  return function(...e) {
    if (process.env.NODE_ENV !== "production") {
      const n = e[0] ? `on key "${e[0]}" ` : "";
      zn(
        `${ca(t)} operation ${n}failed: target is readonly.`,
        Te(this)
      );
    }
    return t === "delete" ? !1 : t === "clear" ? void 0 : this;
  };
}
function pv(t, e) {
  const n = {
    get(r) {
      const i = this.__v_raw, s = Te(i), l = Te(r);
      t || (Ao(r, l) && gt(s, "get", r), gt(s, "get", l));
      const { has: a } = Ss(s), c = e ? Ic : t ? il : Ct;
      if (a.call(s, r))
        return c(i.get(r));
      if (a.call(s, l))
        return c(i.get(l));
      i !== s && i.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !t && gt(Te(r), "iterate", ar), r.size;
    },
    has(r) {
      const i = this.__v_raw, s = Te(i), l = Te(r);
      return t || (Ao(r, l) && gt(s, "has", r), gt(s, "has", l)), r === l ? i.has(r) : i.has(r) || i.has(l);
    },
    forEach(r, i) {
      const s = this, l = s.__v_raw, a = Te(l), c = e ? Ic : t ? il : Ct;
      return !t && gt(a, "iterate", ar), l.forEach((d, u) => r.call(i, c(d), c(u), s));
    }
  };
  return ft(
    n,
    t ? {
      add: Cs("add"),
      set: Cs("set"),
      delete: Cs("delete"),
      clear: Cs("clear")
    } : {
      add(r) {
        !e && !Bt(r) && !Hn(r) && (r = Te(r));
        const i = Te(this);
        return Ss(i).has.call(i, r) || (i.add(r), Ln(i, "add", r, r)), this;
      },
      set(r, i) {
        !e && !Bt(i) && !Hn(i) && (i = Te(i));
        const s = Te(this), { has: l, get: a } = Ss(s);
        let c = l.call(s, r);
        c ? process.env.NODE_ENV !== "production" && nf(s, l, r) : (r = Te(r), c = l.call(s, r));
        const d = a.call(s, r);
        return s.set(r, i), c ? Ao(i, d) && Ln(s, "set", r, i, d) : Ln(s, "add", r, i), this;
      },
      delete(r) {
        const i = Te(this), { has: s, get: l } = Ss(i);
        let a = s.call(i, r);
        a ? process.env.NODE_ENV !== "production" && nf(i, s, r) : (r = Te(r), a = s.call(i, r));
        const c = l ? l.call(i, r) : void 0, d = i.delete(r);
        return a && Ln(i, "delete", r, void 0, c), d;
      },
      clear() {
        const r = Te(this), i = r.size !== 0, s = process.env.NODE_ENV !== "production" ? lr(r) ? new Map(r) : new Set(r) : void 0, l = r.clear();
        return i && Ln(
          r,
          "clear",
          void 0,
          void 0,
          s
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((r) => {
    n[r] = fv(r, t, e);
  }), n;
}
function pa(t, e) {
  const n = pv(t, e);
  return (o, r, i) => r === "__v_isReactive" ? !t : r === "__v_isReadonly" ? t : r === "__v_raw" ? o : Reflect.get(
    $e(n, r) && r in o ? n : o,
    r,
    i
  );
}
const hv = {
  get: /* @__PURE__ */ pa(!1, !1)
}, mv = {
  get: /* @__PURE__ */ pa(!1, !0)
}, gv = {
  get: /* @__PURE__ */ pa(!0, !1)
}, bv = {
  get: /* @__PURE__ */ pa(!0, !0)
};
function nf(t, e, n) {
  const o = Te(n);
  if (o !== n && e.call(t, o)) {
    const r = Id(t);
    zn(
      `Reactive ${r} contains both the raw and reactive versions of the same object${r === "Map" ? " as keys" : ""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`
    );
  }
}
const Wh = /* @__PURE__ */ new WeakMap(), qh = /* @__PURE__ */ new WeakMap(), Kh = /* @__PURE__ */ new WeakMap(), Gh = /* @__PURE__ */ new WeakMap();
function yv(t) {
  switch (t) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function vv(t) {
  return t.__v_skip || !Object.isExtensible(t) ? 0 : yv(Id(t));
}
function $n(t) {
  return Hn(t) ? t : ha(
    t,
    !1,
    av,
    hv,
    Wh
  );
}
function xv(t) {
  return ha(
    t,
    !1,
    dv,
    mv,
    qh
  );
}
function Dc(t) {
  return ha(
    t,
    !0,
    cv,
    gv,
    Kh
  );
}
function Vn(t) {
  return ha(
    t,
    !0,
    uv,
    bv,
    Gh
  );
}
function ha(t, e, n, o, r) {
  if (!Fe(t))
    return process.env.NODE_ENV !== "production" && zn(
      `value cannot be made ${e ? "readonly" : "reactive"}: ${String(
        t
      )}`
    ), t;
  if (t.__v_raw && !(e && t.__v_isReactive))
    return t;
  const i = vv(t);
  if (i === 0)
    return t;
  const s = r.get(t);
  if (s)
    return s;
  const l = new Proxy(
    t,
    i === 2 ? o : n
  );
  return r.set(t, l), l;
}
function cr(t) {
  return Hn(t) ? cr(t.__v_raw) : !!(t && t.__v_isReactive);
}
function Hn(t) {
  return !!(t && t.__v_isReadonly);
}
function Bt(t) {
  return !!(t && t.__v_isShallow);
}
function rl(t) {
  return t ? !!t.__v_raw : !1;
}
function Te(t) {
  const e = t && t.__v_raw;
  return e ? Te(e) : t;
}
function Jh(t) {
  return !$e(t, "__v_skip") && Object.isExtensible(t) && nl(t, "__v_skip", !0), t;
}
const Ct = (t) => Fe(t) ? $n(t) : t, il = (t) => Fe(t) ? Dc(t) : t;
function ut(t) {
  return t ? t.__v_isRef === !0 : !1;
}
function ue(t) {
  return Xh(t, !1);
}
function wv(t) {
  return Xh(t, !0);
}
function Xh(t, e) {
  return ut(t) ? t : new kv(t, e);
}
class kv {
  constructor(e, n) {
    this.dep = new ua(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? e : Te(e), this._value = n ? e : Ct(e), this.__v_isShallow = n;
  }
  get value() {
    return process.env.NODE_ENV !== "production" ? this.dep.track({
      target: this,
      type: "get",
      key: "value"
    }) : this.dep.track(), this._value;
  }
  set value(e) {
    const n = this._rawValue, o = this.__v_isShallow || Bt(e) || Hn(e);
    e = o ? e : Te(e), Ao(e, n) && (this._rawValue = e, this._value = o ? e : Ct(e), process.env.NODE_ENV !== "production" ? this.dep.trigger({
      target: this,
      type: "set",
      key: "value",
      newValue: e,
      oldValue: n
    }) : this.dep.trigger());
  }
}
function z(t) {
  return ut(t) ? t.value : t;
}
const Ev = {
  get: (t, e, n) => e === "__v_raw" ? t : z(Reflect.get(t, e, n)),
  set: (t, e, n, o) => {
    const r = t[e];
    return ut(r) && !ut(n) ? (r.value = n, !0) : Reflect.set(t, e, n, o);
  }
};
function Yh(t) {
  return cr(t) ? t : new Proxy(t, Ev);
}
class Sv {
  constructor(e) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new ua(), { get: o, set: r } = e(n.track.bind(n), n.trigger.bind(n));
    this._get = o, this._set = r;
  }
  get value() {
    return this._value = this._get();
  }
  set value(e) {
    this._set(e);
  }
}
function Cv(t) {
  return new Sv(t);
}
class zv {
  constructor(e, n, o) {
    this.fn = e, this.setter = n, this._value = void 0, this.dep = new ua(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Fi - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Be !== this)
      return Rh(this, !0), !0;
    process.env.NODE_ENV;
  }
  get value() {
    const e = process.env.NODE_ENV !== "production" ? this.dep.track({
      target: this,
      type: "get",
      key: "value"
    }) : this.dep.track();
    return Lh(this), e && (e.version = this.dep.version), this._value;
  }
  set value(e) {
    this.setter ? this.setter(e) : process.env.NODE_ENV !== "production" && zn("Write operation failed: computed value is readonly");
  }
}
function Tv(t, e, n = !1) {
  let o, r;
  Ce(t) ? o = t : (o = t.get, r = t.set);
  const i = new zv(o, r, n);
  return process.env.NODE_ENV, i;
}
const zs = {}, sl = /* @__PURE__ */ new WeakMap();
let er;
function Nv(t, e = !1, n = er) {
  if (n) {
    let o = sl.get(n);
    o || sl.set(n, o = []), o.push(t);
  } else process.env.NODE_ENV !== "production" && !e && zn(
    "onWatcherCleanup() was called when there was no active watcher to associate with."
  );
}
function Ov(t, e, n = He) {
  const { immediate: o, deep: r, once: i, scheduler: s, augmentJob: l, call: a } = n, c = (x) => {
    (n.onWarn || zn)(
      "Invalid watch source: ",
      x,
      "A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types."
    );
  }, d = (x) => r ? x : Bt(x) || r === !1 || r === 0 ? so(x, 1) : so(x);
  let u, f, p, h, m = !1, b = !1;
  if (ut(t) ? (f = () => t.value, m = Bt(t)) : cr(t) ? (f = () => d(t), m = !0) : ve(t) ? (b = !0, m = t.some((x) => cr(x) || Bt(x)), f = () => t.map((x) => {
    if (ut(x))
      return x.value;
    if (cr(x))
      return d(x);
    if (Ce(x))
      return a ? a(x, 2) : x();
    process.env.NODE_ENV !== "production" && c(x);
  })) : Ce(t) ? e ? f = a ? () => a(t, 2) : t : f = () => {
    if (p) {
      Tn();
      try {
        p();
      } finally {
        Nn();
      }
    }
    const x = er;
    er = u;
    try {
      return a ? a(t, 3, [h]) : t(h);
    } finally {
      er = x;
    }
  } : (f = bt, process.env.NODE_ENV !== "production" && c(t)), e && r) {
    const x = f, A = r === !0 ? 1 / 0 : r;
    f = () => so(x(), A);
  }
  const v = tv(), w = () => {
    u.stop(), v && v.active && Ad(v.effects, u);
  };
  if (i && e) {
    const x = e;
    e = (...A) => {
      x(...A), w();
    };
  }
  let C = b ? new Array(t.length).fill(zs) : zs;
  const T = (x) => {
    if (!(!(u.flags & 1) || !u.dirty && !x))
      if (e) {
        const A = u.run();
        if (r || m || (b ? A.some((S, I) => Ao(S, C[I])) : Ao(A, C))) {
          p && p();
          const S = er;
          er = u;
          try {
            const I = [
              A,
              // pass undefined as the old value when it's changed for the first time
              C === zs ? void 0 : b && C[0] === zs ? [] : C,
              h
            ];
            C = A, a ? a(e, 3, I) : (
              // @ts-expect-error
              e(...I)
            );
          } finally {
            er = S;
          }
        }
      } else
        u.run();
  };
  return l && l(T), u = new Ih(f), u.scheduler = s ? () => s(T, !1) : T, h = (x) => Nv(x, !1, u), p = u.onStop = () => {
    const x = sl.get(u);
    if (x) {
      if (a)
        a(x, 4);
      else
        for (const A of x) A();
      sl.delete(u);
    }
  }, process.env.NODE_ENV !== "production" && (u.onTrack = n.onTrack, u.onTrigger = n.onTrigger), e ? o ? T(!0) : C = u.run() : s ? s(T.bind(null, !0), !0) : u.run(), w.pause = u.pause.bind(u), w.resume = u.resume.bind(u), w.stop = w, w;
}
function so(t, e = 1 / 0, n) {
  if (e <= 0 || !Fe(t) || t.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(t) || 0) >= e))
    return t;
  if (n.set(t, e), e--, ut(t))
    so(t.value, e, n);
  else if (ve(t))
    for (let o = 0; o < t.length; o++)
      so(t[o], e, n);
  else if (Qr(t) || lr(t))
    t.forEach((o) => {
      so(o, e, n);
    });
  else if (Oh(t)) {
    for (const o in t)
      so(t[o], e, n);
    for (const o of Object.getOwnPropertySymbols(t))
      Object.prototype.propertyIsEnumerable.call(t, o) && so(t[o], e, n);
  }
  return t;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const dr = [];
function Bs(t) {
  dr.push(t);
}
function Hs() {
  dr.pop();
}
let Ua = !1;
function le(t, ...e) {
  if (Ua) return;
  Ua = !0, Tn();
  const n = dr.length ? dr[dr.length - 1].component : null, o = n && n.appContext.config.warnHandler, r = Mv();
  if (o)
    Zr(
      o,
      n,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        t + e.map((i) => {
          var s, l;
          return (l = (s = i.toString) == null ? void 0 : s.call(i)) != null ? l : JSON.stringify(i);
        }).join(""),
        n && n.proxy,
        r.map(
          ({ vnode: i }) => `at <${xa(n, i.type)}>`
        ).join(`
`),
        r
      ]
    );
  else {
    const i = [`[Vue warn]: ${t}`, ...e];
    r.length && i.push(`
`, ...Av(r)), console.warn(...i);
  }
  Nn(), Ua = !1;
}
function Mv() {
  let t = dr[dr.length - 1];
  if (!t)
    return [];
  const e = [];
  for (; t; ) {
    const n = e[0];
    n && n.vnode === t ? n.recurseCount++ : e.push({
      vnode: t,
      recurseCount: 0
    });
    const o = t.component && t.component.parent;
    t = o && o.vnode;
  }
  return e;
}
function Av(t) {
  const e = [];
  return t.forEach((n, o) => {
    e.push(...o === 0 ? [] : [`
`], ..._v(n));
  }), e;
}
function _v({ vnode: t, recurseCount: e }) {
  const n = e > 0 ? `... (${e} recursive calls)` : "", o = t.component ? t.component.parent == null : !1, r = ` at <${xa(
    t.component,
    t.type,
    o
  )}`, i = ">" + n;
  return t.props ? [r, ...Iv(t.props), i] : [r + i];
}
function Iv(t) {
  const e = [], n = Object.keys(t);
  return n.slice(0, 3).forEach((o) => {
    e.push(...Qh(o, t[o]));
  }), n.length > 3 && e.push(" ..."), e;
}
function Qh(t, e, n) {
  return et(e) ? (e = JSON.stringify(e), n ? e : [`${t}=${e}`]) : typeof e == "number" || typeof e == "boolean" || e == null ? n ? e : [`${t}=${e}`] : ut(e) ? (e = Qh(t, Te(e.value), !0), n ? e : [`${t}=Ref<`, e, ">"]) : Ce(e) ? [`${t}=fn${e.name ? `<${e.name}>` : ""}`] : (e = Te(e), n ? e : [`${t}=`, e]);
}
const Vd = {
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
function Zr(t, e, n, o) {
  try {
    return o ? t(...o) : t();
  } catch (r) {
    us(r, e, n);
  }
}
function Un(t, e, n, o) {
  if (Ce(t)) {
    const r = Zr(t, e, n, o);
    return r && _d(r) && r.catch((i) => {
      us(i, e, n);
    }), r;
  }
  if (ve(t)) {
    const r = [];
    for (let i = 0; i < t.length; i++)
      r.push(Un(t[i], e, n, o));
    return r;
  } else process.env.NODE_ENV !== "production" && le(
    `Invalid value type passed to callWithAsyncErrorHandling(): ${typeof t}`
  );
}
function us(t, e, n, o = !0) {
  const r = e ? e.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = e && e.appContext.config || He;
  if (e) {
    let l = e.parent;
    const a = e.proxy, c = process.env.NODE_ENV !== "production" ? Vd[n] : `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const d = l.ec;
      if (d) {
        for (let u = 0; u < d.length; u++)
          if (d[u](t, a, c) === !1)
            return;
      }
      l = l.parent;
    }
    if (i) {
      Tn(), Zr(i, null, 10, [
        t,
        a,
        c
      ]), Nn();
      return;
    }
  }
  Dv(t, n, r, o, s);
}
function Dv(t, e, n, o = !0, r = !1) {
  if (process.env.NODE_ENV !== "production") {
    const i = Vd[e];
    if (n && Bs(n), le(`Unhandled error${i ? ` during execution of ${i}` : ""}`), n && Hs(), o)
      throw t;
    console.error(t);
  } else {
    if (r)
      throw t;
    console.error(t);
  }
}
const Ft = [];
let In = -1;
const Fr = [];
let wo = null, Ir = 0;
const Zh = /* @__PURE__ */ Promise.resolve();
let ll = null;
const Rv = 100;
function We(t) {
  const e = ll || Zh;
  return t ? e.then(this ? t.bind(this) : t) : e;
}
function Pv(t) {
  let e = In + 1, n = Ft.length;
  for (; e < n; ) {
    const o = e + n >>> 1, r = Ft[o], i = Bi(r);
    i < t || i === t && r.flags & 2 ? e = o + 1 : n = o;
  }
  return e;
}
function ma(t) {
  if (!(t.flags & 1)) {
    const e = Bi(t), n = Ft[Ft.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(t.flags & 2) && e >= Bi(n) ? Ft.push(t) : Ft.splice(Pv(e), 0, t), t.flags |= 1, em();
  }
}
function em() {
  ll || (ll = Zh.then(om));
}
function tm(t) {
  ve(t) ? Fr.push(...t) : wo && t.id === -1 ? wo.splice(Ir + 1, 0, t) : t.flags & 1 || (Fr.push(t), t.flags |= 1), em();
}
function of(t, e, n = In + 1) {
  for (process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */ new Map()); n < Ft.length; n++) {
    const o = Ft[n];
    if (o && o.flags & 2) {
      if (t && o.id !== t.uid || process.env.NODE_ENV !== "production" && Fd(e, o))
        continue;
      Ft.splice(n, 1), n--, o.flags & 4 && (o.flags &= -2), o(), o.flags & 4 || (o.flags &= -2);
    }
  }
}
function nm(t) {
  if (Fr.length) {
    const e = [...new Set(Fr)].sort(
      (n, o) => Bi(n) - Bi(o)
    );
    if (Fr.length = 0, wo) {
      wo.push(...e);
      return;
    }
    for (wo = e, process.env.NODE_ENV !== "production" && (t = t || /* @__PURE__ */ new Map()), Ir = 0; Ir < wo.length; Ir++) {
      const n = wo[Ir];
      process.env.NODE_ENV !== "production" && Fd(t, n) || (n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2);
    }
    wo = null, Ir = 0;
  }
}
const Bi = (t) => t.id == null ? t.flags & 2 ? -1 : 1 / 0 : t.id;
function om(t) {
  process.env.NODE_ENV !== "production" && (t = t || /* @__PURE__ */ new Map());
  const e = process.env.NODE_ENV !== "production" ? (n) => Fd(t, n) : bt;
  try {
    for (In = 0; In < Ft.length; In++) {
      const n = Ft[In];
      if (n && !(n.flags & 8)) {
        if (process.env.NODE_ENV !== "production" && e(n))
          continue;
        n.flags & 4 && (n.flags &= -2), Zr(
          n,
          n.i,
          n.i ? 15 : 14
        ), n.flags & 4 || (n.flags &= -2);
      }
    }
  } finally {
    for (; In < Ft.length; In++) {
      const n = Ft[In];
      n && (n.flags &= -2);
    }
    In = -1, Ft.length = 0, nm(t), ll = null, (Ft.length || Fr.length) && om(t);
  }
}
function Fd(t, e) {
  const n = t.get(e) || 0;
  if (n > Rv) {
    const o = e.i, r = o && $m(o.type);
    return us(
      `Maximum recursive updates exceeded${r ? ` in component <${r}>` : ""}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`,
      null,
      10
    ), !0;
  }
  return t.set(e, n + 1), !1;
}
let wn = !1;
const Us = /* @__PURE__ */ new Map();
process.env.NODE_ENV !== "production" && (ds().__VUE_HMR_RUNTIME__ = {
  createRecord: Wa(rm),
  rerender: Wa(Vv),
  reload: Wa(Fv)
});
const xr = /* @__PURE__ */ new Map();
function $v(t) {
  const e = t.type.__hmrId;
  let n = xr.get(e);
  n || (rm(e, t.type), n = xr.get(e)), n.instances.add(t);
}
function Lv(t) {
  xr.get(t.type.__hmrId).instances.delete(t);
}
function rm(t, e) {
  return xr.has(t) ? !1 : (xr.set(t, {
    initialDef: al(e),
    instances: /* @__PURE__ */ new Set()
  }), !0);
}
function al(t) {
  return Lm(t) ? t.__vccOpts : t;
}
function Vv(t, e) {
  const n = xr.get(t);
  n && (n.initialDef.render = e, [...n.instances].forEach((o) => {
    e && (o.render = e, al(o.type).render = e), o.renderCache = [], wn = !0, o.job.flags & 8 || o.update(), wn = !1;
  }));
}
function Fv(t, e) {
  const n = xr.get(t);
  if (!n) return;
  e = al(e), rf(n.initialDef, e);
  const o = [...n.instances];
  for (let r = 0; r < o.length; r++) {
    const i = o[r], s = al(i.type);
    let l = Us.get(s);
    l || (s !== n.initialDef && rf(s, e), Us.set(s, l = /* @__PURE__ */ new Set())), l.add(i), i.appContext.propsCache.delete(i.type), i.appContext.emitsCache.delete(i.type), i.appContext.optionsCache.delete(i.type), i.ceReload ? (l.add(i), i.ceReload(e.styles), l.delete(i)) : i.parent ? ma(() => {
      i.job.flags & 8 || (wn = !0, i.parent.update(), wn = !1, l.delete(i));
    }) : i.appContext.reload ? i.appContext.reload() : typeof window < "u" ? window.location.reload() : console.warn(
      "[HMR] Root or manually mounted instance modified. Full reload required."
    ), i.root.ce && i !== i.root && i.root.ce._removeChildStyle(s);
  }
  tm(() => {
    Us.clear();
  });
}
function rf(t, e) {
  ft(t, e);
  for (const n in t)
    n !== "__file" && !(n in e) && delete t[n];
}
function Wa(t) {
  return (e, n) => {
    try {
      return t(e, n);
    } catch (o) {
      console.error(o), console.warn(
        "[HMR] Something went wrong during Vue component hot-reload. Full reload required."
      );
    }
  };
}
let xn, mi = [], Rc = !1;
function fs(t, ...e) {
  xn ? xn.emit(t, ...e) : Rc || mi.push({ event: t, args: e });
}
function jd(t, e) {
  var n, o;
  xn = t, xn ? (xn.enabled = !0, mi.forEach(({ event: r, args: i }) => xn.emit(r, ...i)), mi = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */ typeof window < "u" && // some envs mock window but not fully
  window.HTMLElement && // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((o = (n = window.navigator) == null ? void 0 : n.userAgent) != null && o.includes("jsdom")) ? ((e.__VUE_DEVTOOLS_HOOK_REPLAY__ = e.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((i) => {
    jd(i, e);
  }), setTimeout(() => {
    xn || (e.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, Rc = !0, mi = []);
  }, 3e3)) : (Rc = !0, mi = []);
}
function jv(t, e) {
  fs("app:init", t, e, {
    Fragment: Ue,
    Text: ps,
    Comment: on,
    Static: Ks
  });
}
function Bv(t) {
  fs("app:unmount", t);
}
const Hv = /* @__PURE__ */ Bd(
  "component:added"
  /* COMPONENT_ADDED */
), im = /* @__PURE__ */ Bd(
  "component:updated"
  /* COMPONENT_UPDATED */
), Uv = /* @__PURE__ */ Bd(
  "component:removed"
  /* COMPONENT_REMOVED */
), Wv = (t) => {
  xn && typeof xn.cleanupBuffer == "function" && // remove the component if it wasn't buffered
  !xn.cleanupBuffer(t) && Uv(t);
};
// @__NO_SIDE_EFFECTS__
function Bd(t) {
  return (e) => {
    fs(
      t,
      e.appContext.app,
      e.uid,
      e.parent ? e.parent.uid : void 0,
      e
    );
  };
}
const qv = /* @__PURE__ */ sm(
  "perf:start"
  /* PERFORMANCE_START */
), Kv = /* @__PURE__ */ sm(
  "perf:end"
  /* PERFORMANCE_END */
);
function sm(t) {
  return (e, n, o) => {
    fs(t, e.appContext.app, e.uid, e, n, o);
  };
}
function Gv(t, e, n) {
  fs(
    "component:emit",
    t.appContext.app,
    t,
    e,
    n
  );
}
let jt = null, lm = null;
function cl(t) {
  const e = jt;
  return jt = t, lm = t && t.type.__scopeId || null, e;
}
function Jv(t, e = jt, n) {
  if (!e || t._n)
    return t;
  const o = (...r) => {
    o._d && hl(-1);
    const i = cl(e);
    let s;
    try {
      s = t(...r);
    } finally {
      cl(i), o._d && hl(1);
    }
    return process.env.NODE_ENV !== "production" && im(e), s;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function am(t) {
  Ly(t) && le("Do not use built-in directive ids as custom directive id: " + t);
}
function ct(t, e) {
  if (jt === null)
    return process.env.NODE_ENV !== "production" && le("withDirectives can only be used inside render functions."), t;
  const n = va(jt), o = t.dirs || (t.dirs = []);
  for (let r = 0; r < e.length; r++) {
    let [i, s, l, a = He] = e[r];
    i && (Ce(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && so(s), o.push({
      dir: i,
      instance: n,
      value: s,
      oldValue: void 0,
      arg: l,
      modifiers: a
    }));
  }
  return t;
}
function Xo(t, e, n, o) {
  const r = t.dirs, i = e && e.dirs;
  for (let s = 0; s < r.length; s++) {
    const l = r[s];
    i && (l.oldValue = i[s].value);
    let a = l.dir[o];
    a && (Tn(), Un(a, n, 8, [
      t.el,
      l,
      t,
      e
    ]), Nn());
  }
}
const cm = Symbol("_vte"), Xv = (t) => t.__isTeleport, ur = (t) => t && (t.disabled || t.disabled === ""), sf = (t) => t && (t.defer || t.defer === ""), lf = (t) => typeof SVGElement < "u" && t instanceof SVGElement, af = (t) => typeof MathMLElement == "function" && t instanceof MathMLElement, Pc = (t, e) => {
  const n = t && t.to;
  if (et(n))
    if (e) {
      const o = e(n);
      return process.env.NODE_ENV !== "production" && !o && !ur(t) && le(
        `Failed to locate Teleport target with selector "${n}". Note the target element must exist before the component is mounted - i.e. the target cannot be rendered by the component itself, and ideally should be outside of the entire Vue component tree.`
      ), o;
    } else
      return process.env.NODE_ENV !== "production" && le(
        "Current renderer does not support string target for Teleports. (missing querySelector renderer option)"
      ), null;
  else
    return process.env.NODE_ENV !== "production" && !n && !ur(t) && le(`Invalid Teleport target: ${n}`), n;
}, dm = {
  name: "Teleport",
  __isTeleport: !0,
  process(t, e, n, o, r, i, s, l, a, c) {
    const {
      mc: d,
      pc: u,
      pbc: f,
      o: { insert: p, querySelector: h, createText: m, createComment: b }
    } = c, v = ur(e.props);
    let { shapeFlag: w, children: C, dynamicChildren: T } = e;
    if (process.env.NODE_ENV !== "production" && wn && (a = !1, T = null), t == null) {
      const x = e.el = process.env.NODE_ENV !== "production" ? b("teleport start") : m(""), A = e.anchor = process.env.NODE_ENV !== "production" ? b("teleport end") : m("");
      p(x, n, o), p(A, n, o);
      const S = (_, D) => {
        w & 16 && d(
          C,
          _,
          D,
          r,
          i,
          s,
          l,
          a
        );
      }, I = () => {
        const _ = e.target = Pc(e.props, h), D = um(_, e, m, p);
        _ ? (s !== "svg" && lf(_) ? s = "svg" : s !== "mathml" && af(_) && (s = "mathml"), r && r.isCE && (r.ce._teleportTargets || (r.ce._teleportTargets = /* @__PURE__ */ new Set())).add(_), v || (S(_, D), Ws(e, !1))) : process.env.NODE_ENV !== "production" && !v && le(
          "Invalid Teleport target on mount:",
          _,
          `(${typeof _})`
        );
      };
      v && (S(n, A), Ws(e, !0)), sf(e.props) ? (e.el.__isMounted = !1, Vt(() => {
        I(), delete e.el.__isMounted;
      }, i)) : I();
    } else {
      if (sf(e.props) && t.el.__isMounted === !1) {
        Vt(() => {
          dm.process(
            t,
            e,
            n,
            o,
            r,
            i,
            s,
            l,
            a,
            c
          );
        }, i);
        return;
      }
      e.el = t.el, e.targetStart = t.targetStart;
      const x = e.anchor = t.anchor, A = e.target = t.target, S = e.targetAnchor = t.targetAnchor, I = ur(t.props), _ = I ? n : A, D = I ? x : S;
      if (s === "svg" || lf(A) ? s = "svg" : (s === "mathml" || af(A)) && (s = "mathml"), T ? (f(
        t.dynamicChildren,
        T,
        _,
        r,
        i,
        s,
        l
      ), Ti(t, e, process.env.NODE_ENV === "production")) : a || u(
        t,
        e,
        _,
        D,
        r,
        i,
        s,
        l,
        !1
      ), v)
        I ? e.props && t.props && e.props.to !== t.props.to && (e.props.to = t.props.to) : Ts(
          e,
          n,
          x,
          c,
          1
        );
      else if ((e.props && e.props.to) !== (t.props && t.props.to)) {
        const P = e.target = Pc(
          e.props,
          h
        );
        P ? Ts(
          e,
          P,
          null,
          c,
          0
        ) : process.env.NODE_ENV !== "production" && le(
          "Invalid Teleport target on update:",
          A,
          `(${typeof A})`
        );
      } else I && Ts(
        e,
        A,
        S,
        c,
        1
      );
      Ws(e, v);
    }
  },
  remove(t, e, n, { um: o, o: { remove: r } }, i) {
    const {
      shapeFlag: s,
      children: l,
      anchor: a,
      targetStart: c,
      targetAnchor: d,
      target: u,
      props: f
    } = t;
    if (u && (r(c), r(d)), i && r(a), s & 16) {
      const p = i || !ur(f);
      for (let h = 0; h < l.length; h++) {
        const m = l[h];
        o(
          m,
          e,
          n,
          p,
          !!m.dynamicChildren
        );
      }
    }
  },
  move: Ts,
  hydrate: Yv
};
function Ts(t, e, n, { o: { insert: o }, m: r }, i = 2) {
  i === 0 && o(t.targetAnchor, e, n);
  const { el: s, anchor: l, shapeFlag: a, children: c, props: d } = t, u = i === 2;
  if (u && o(s, e, n), (!u || ur(d)) && a & 16)
    for (let f = 0; f < c.length; f++)
      r(
        c[f],
        e,
        n,
        2
      );
  u && o(l, e, n);
}
function Yv(t, e, n, o, r, i, {
  o: { nextSibling: s, parentNode: l, querySelector: a, insert: c, createText: d }
}, u) {
  function f(m, b, v, w) {
    b.anchor = u(
      s(m),
      b,
      l(m),
      n,
      o,
      r,
      i
    ), b.targetStart = v, b.targetAnchor = w;
  }
  const p = e.target = Pc(
    e.props,
    a
  ), h = ur(e.props);
  if (p) {
    const m = p._lpa || p.firstChild;
    if (e.shapeFlag & 16)
      if (h)
        f(
          t,
          e,
          m,
          m && s(m)
        );
      else {
        e.anchor = s(t);
        let b = m;
        for (; b; ) {
          if (b && b.nodeType === 8) {
            if (b.data === "teleport start anchor")
              e.targetStart = b;
            else if (b.data === "teleport anchor") {
              e.targetAnchor = b, p._lpa = e.targetAnchor && s(e.targetAnchor);
              break;
            }
          }
          b = s(b);
        }
        e.targetAnchor || um(p, e, d, c), u(
          m && s(m),
          e,
          p,
          n,
          o,
          r,
          i
        );
      }
    Ws(e, h);
  } else h && e.shapeFlag & 16 && f(t, e, t, s(t));
  return e.anchor && s(e.anchor);
}
const nr = dm;
function Ws(t, e) {
  const n = t.ctx;
  if (n && n.ut) {
    let o, r;
    for (e ? (o = t.el, r = t.anchor) : (o = t.targetStart, r = t.targetAnchor); o && o !== r; )
      o.nodeType === 1 && o.setAttribute("data-v-owner", n.uid), o = o.nextSibling;
    n.ut();
  }
}
function um(t, e, n, o) {
  const r = e.targetStart = n(""), i = e.targetAnchor = n("");
  return r[cm] = i, t && (o(r, t), o(i, t)), i;
}
const Qv = Symbol("_leaveCb");
function Hd(t, e) {
  t.shapeFlag & 6 && t.component ? (t.transition = e, Hd(t.component.subTree, e)) : t.shapeFlag & 128 ? (t.ssContent.transition = e.clone(t.ssContent), t.ssFallback.transition = e.clone(t.ssFallback)) : t.transition = e;
}
// @__NO_SIDE_EFFECTS__
function kt(t, e) {
  return Ce(t) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ft({ name: t.name }, e, { setup: t })
  ) : t;
}
function fm(t) {
  t.ids = [t.ids[0] + t.ids[2]++ + "-", 0, 0];
}
const cf = /* @__PURE__ */ new WeakSet(), dl = /* @__PURE__ */ new WeakMap();
function Ci(t, e, n, o, r = !1) {
  if (ve(t)) {
    t.forEach(
      (m, b) => Ci(
        m,
        e && (ve(e) ? e[b] : e),
        n,
        o,
        r
      )
    );
    return;
  }
  if (zi(o) && !r) {
    o.shapeFlag & 512 && o.type.__asyncResolved && o.component.subTree.component && Ci(t, e, n, o.component.subTree);
    return;
  }
  const i = o.shapeFlag & 4 ? va(o.component) : o.el, s = r ? null : i, { i: l, r: a } = t;
  if (process.env.NODE_ENV !== "production" && !l) {
    le(
      "Missing ref owner context. ref cannot be used on hoisted vnodes. A vnode with ref must be created inside the render function."
    );
    return;
  }
  const c = e && e.r, d = l.refs === He ? l.refs = {} : l.refs, u = l.setupState, f = Te(u), p = u === He ? Th : (m) => process.env.NODE_ENV !== "production" && ($e(f, m) && !ut(f[m]) && le(
    `Template ref "${m}" used on a non-ref value. It will not work in the production build.`
  ), cf.has(f[m])) ? !1 : $e(f, m), h = (m) => process.env.NODE_ENV === "production" || !cf.has(m);
  if (c != null && c !== a) {
    if (df(e), et(c))
      d[c] = null, p(c) && (u[c] = null);
    else if (ut(c)) {
      h(c) && (c.value = null);
      const m = e;
      m.k && (d[m.k] = null);
    }
  }
  if (Ce(a))
    Zr(a, l, 12, [s, d]);
  else {
    const m = et(a), b = ut(a);
    if (m || b) {
      const v = () => {
        if (t.f) {
          const w = m ? p(a) ? u[a] : d[a] : h(a) || !t.k ? a.value : d[t.k];
          if (r)
            ve(w) && Ad(w, i);
          else if (ve(w))
            w.includes(i) || w.push(i);
          else if (m)
            d[a] = [i], p(a) && (u[a] = d[a]);
          else {
            const C = [i];
            h(a) && (a.value = C), t.k && (d[t.k] = C);
          }
        } else m ? (d[a] = s, p(a) && (u[a] = s)) : b ? (h(a) && (a.value = s), t.k && (d[t.k] = s)) : process.env.NODE_ENV !== "production" && le("Invalid template ref type:", a, `(${typeof a})`);
      };
      if (s) {
        const w = () => {
          v(), dl.delete(t);
        };
        w.id = -1, dl.set(t, w), Vt(w, n);
      } else
        df(t), v();
    } else process.env.NODE_ENV !== "production" && le("Invalid template ref type:", a, `(${typeof a})`);
  }
}
function df(t) {
  const e = dl.get(t);
  e && (e.flags |= 8, dl.delete(t));
}
ds().requestIdleCallback;
ds().cancelIdleCallback;
const zi = (t) => !!t.type.__asyncLoader, Ud = (t) => t.type.__isKeepAlive;
function Zv(t, e) {
  pm(t, "a", e);
}
function ex(t, e) {
  pm(t, "da", e);
}
function pm(t, e, n = Ot) {
  const o = t.__wdc || (t.__wdc = () => {
    let r = n;
    for (; r; ) {
      if (r.isDeactivated)
        return;
      r = r.parent;
    }
    return t();
  });
  if (ga(e, o, n), n) {
    let r = n.parent;
    for (; r && r.parent; )
      Ud(r.parent.vnode) && tx(o, e, n, r), r = r.parent;
  }
}
function tx(t, e, n, o) {
  const r = ga(
    e,
    t,
    o,
    !0
    /* prepend */
  );
  ti(() => {
    Ad(o[e], r);
  }, n);
}
function ga(t, e, n = Ot, o = !1) {
  if (n) {
    const r = n[t] || (n[t] = []), i = e.__weh || (e.__weh = (...s) => {
      Tn();
      const l = hs(n), a = Un(e, n, t, s);
      return l(), Nn(), a;
    });
    return o ? r.unshift(i) : r.push(i), i;
  } else if (process.env.NODE_ENV !== "production") {
    const r = Zo(Vd[t].replace(/ hook$/, ""));
    le(
      `${r} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`
    );
  }
}
const ho = (t) => (e, n = Ot) => {
  (!Ui || t === "sp") && ga(t, (...o) => e(...o), n);
}, nx = ho("bm"), ei = ho("m"), ox = ho(
  "bu"
), rx = ho("u"), Wd = ho(
  "bum"
), ti = ho("um"), ix = ho(
  "sp"
), sx = ho("rtg"), lx = ho("rtc");
function ax(t, e = Ot) {
  ga("ec", t, e);
}
const cx = Symbol.for("v-ndc");
function It(t, e, n, o) {
  let r;
  const i = n, s = ve(t);
  if (s || et(t)) {
    const l = s && cr(t);
    let a = !1, c = !1;
    l && (a = !Bt(t), c = Hn(t), t = fa(t)), r = new Array(t.length);
    for (let d = 0, u = t.length; d < u; d++)
      r[d] = e(
        a ? c ? il(Ct(t[d])) : Ct(t[d]) : t[d],
        d,
        void 0,
        i
      );
  } else if (typeof t == "number") {
    process.env.NODE_ENV !== "production" && !Number.isInteger(t) && le(`The v-for range expect an integer value but got ${t}.`), r = new Array(t);
    for (let l = 0; l < t; l++)
      r[l] = e(l + 1, l, void 0, i);
  } else if (Fe(t))
    if (t[Symbol.iterator])
      r = Array.from(
        t,
        (l, a) => e(l, a, void 0, i)
      );
    else {
      const l = Object.keys(t);
      r = new Array(l.length);
      for (let a = 0, c = l.length; a < c; a++) {
        const d = l[a];
        r[a] = e(t[d], d, a, i);
      }
    }
  else
    r = [];
  return r;
}
const $c = (t) => t ? Rm(t) ? va(t) : $c(t.parent) : null, fr = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ft(/* @__PURE__ */ Object.create(null), {
    $: (t) => t,
    $el: (t) => t.vnode.el,
    $data: (t) => t.data,
    $props: (t) => process.env.NODE_ENV !== "production" ? Vn(t.props) : t.props,
    $attrs: (t) => process.env.NODE_ENV !== "production" ? Vn(t.attrs) : t.attrs,
    $slots: (t) => process.env.NODE_ENV !== "production" ? Vn(t.slots) : t.slots,
    $refs: (t) => process.env.NODE_ENV !== "production" ? Vn(t.refs) : t.refs,
    $parent: (t) => $c(t.parent),
    $root: (t) => $c(t.root),
    $host: (t) => t.ce,
    $emit: (t) => t.emit,
    $options: (t) => gm(t),
    $forceUpdate: (t) => t.f || (t.f = () => {
      ma(t.update);
    }),
    $nextTick: (t) => t.n || (t.n = We.bind(t.proxy)),
    $watch: (t) => Hx.bind(t)
  })
), qd = (t) => t === "_" || t === "$", qa = (t, e) => t !== He && !t.__isScriptSetup && $e(t, e), hm = {
  get({ _: t }, e) {
    if (e === "__v_skip")
      return !0;
    const { ctx: n, setupState: o, data: r, props: i, accessCache: s, type: l, appContext: a } = t;
    if (process.env.NODE_ENV !== "production" && e === "__isVue")
      return !0;
    let c;
    if (e[0] !== "$") {
      const p = s[e];
      if (p !== void 0)
        switch (p) {
          case 1:
            return o[e];
          case 2:
            return r[e];
          case 4:
            return n[e];
          case 3:
            return i[e];
        }
      else {
        if (qa(o, e))
          return s[e] = 1, o[e];
        if (r !== He && $e(r, e))
          return s[e] = 2, r[e];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = t.propsOptions[0]) && $e(c, e)
        )
          return s[e] = 3, i[e];
        if (n !== He && $e(n, e))
          return s[e] = 4, n[e];
        Lc && (s[e] = 0);
      }
    }
    const d = fr[e];
    let u, f;
    if (d)
      return e === "$attrs" ? (gt(t.attrs, "get", ""), process.env.NODE_ENV !== "production" && pl()) : process.env.NODE_ENV !== "production" && e === "$slots" && gt(t, "get", e), d(t);
    if (
      // css module (injected by vue-loader)
      (u = l.__cssModules) && (u = u[e])
    )
      return u;
    if (n !== He && $e(n, e))
      return s[e] = 4, n[e];
    if (
      // global properties
      f = a.config.globalProperties, $e(f, e)
    )
      return f[e];
    process.env.NODE_ENV !== "production" && jt && (!et(e) || // #1091 avoid internal isRef/isVNode checks on component instance leading
    // to infinite warning loop
    e.indexOf("__v") !== 0) && (r !== He && qd(e[0]) && $e(r, e) ? le(
      `Property ${JSON.stringify(
        e
      )} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`
    ) : t === jt && le(
      `Property ${JSON.stringify(e)} was accessed during render but is not defined on instance.`
    ));
  },
  set({ _: t }, e, n) {
    const { data: o, setupState: r, ctx: i } = t;
    return qa(r, e) ? (r[e] = n, !0) : process.env.NODE_ENV !== "production" && r.__isScriptSetup && $e(r, e) ? (le(`Cannot mutate <script setup> binding "${e}" from Options API.`), !1) : o !== He && $e(o, e) ? (o[e] = n, !0) : $e(t.props, e) ? (process.env.NODE_ENV !== "production" && le(`Attempting to mutate prop "${e}". Props are readonly.`), !1) : e[0] === "$" && e.slice(1) in t ? (process.env.NODE_ENV !== "production" && le(
      `Attempting to mutate public property "${e}". Properties starting with $ are reserved and readonly.`
    ), !1) : (process.env.NODE_ENV !== "production" && e in t.appContext.config.globalProperties ? Object.defineProperty(i, e, {
      enumerable: !0,
      configurable: !0,
      value: n
    }) : i[e] = n, !0);
  },
  has({
    _: { data: t, setupState: e, accessCache: n, ctx: o, appContext: r, propsOptions: i, type: s }
  }, l) {
    let a, c;
    return !!(n[l] || t !== He && l[0] !== "$" && $e(t, l) || qa(e, l) || (a = i[0]) && $e(a, l) || $e(o, l) || $e(fr, l) || $e(r.config.globalProperties, l) || (c = s.__cssModules) && c[l]);
  },
  defineProperty(t, e, n) {
    return n.get != null ? t._.accessCache[e] = 0 : $e(n, "value") && this.set(t, e, n.value, null), Reflect.defineProperty(t, e, n);
  }
};
process.env.NODE_ENV !== "production" && (hm.ownKeys = (t) => (le(
  "Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead."
), Reflect.ownKeys(t)));
function dx(t) {
  const e = {};
  return Object.defineProperty(e, "_", {
    configurable: !0,
    enumerable: !1,
    get: () => t
  }), Object.keys(fr).forEach((n) => {
    Object.defineProperty(e, n, {
      configurable: !0,
      enumerable: !1,
      get: () => fr[n](t),
      // intercepted by the proxy so no need for implementation,
      // but needed to prevent set errors
      set: bt
    });
  }), e;
}
function ux(t) {
  const {
    ctx: e,
    propsOptions: [n]
  } = t;
  n && Object.keys(n).forEach((o) => {
    Object.defineProperty(e, o, {
      enumerable: !0,
      configurable: !0,
      get: () => t.props[o],
      set: bt
    });
  });
}
function fx(t) {
  const { ctx: e, setupState: n } = t;
  Object.keys(Te(n)).forEach((o) => {
    if (!n.__isScriptSetup) {
      if (qd(o[0])) {
        le(
          `setup() return property ${JSON.stringify(
            o
          )} should not start with "$" or "_" which are reserved prefixes for Vue internals.`
        );
        return;
      }
      Object.defineProperty(e, o, {
        enumerable: !0,
        configurable: !0,
        get: () => n[o],
        set: bt
      });
    }
  });
}
function uf(t) {
  return ve(t) ? t.reduce(
    (e, n) => (e[n] = null, e),
    {}
  ) : t;
}
function px() {
  const t = /* @__PURE__ */ Object.create(null);
  return (e, n) => {
    t[n] ? le(`${e} property "${n}" is already defined in ${t[n]}.`) : t[n] = e;
  };
}
let Lc = !0;
function hx(t) {
  const e = gm(t), n = t.proxy, o = t.ctx;
  Lc = !1, e.beforeCreate && ff(e.beforeCreate, t, "bc");
  const {
    // state
    data: r,
    computed: i,
    methods: s,
    watch: l,
    provide: a,
    inject: c,
    // lifecycle
    created: d,
    beforeMount: u,
    mounted: f,
    beforeUpdate: p,
    updated: h,
    activated: m,
    deactivated: b,
    beforeDestroy: v,
    beforeUnmount: w,
    destroyed: C,
    unmounted: T,
    render: x,
    renderTracked: A,
    renderTriggered: S,
    errorCaptured: I,
    serverPrefetch: _,
    // public API
    expose: D,
    inheritAttrs: P,
    // assets
    components: U,
    directives: se,
    filters: $
  } = e, B = process.env.NODE_ENV !== "production" ? px() : null;
  if (process.env.NODE_ENV !== "production") {
    const [k] = t.propsOptions;
    if (k)
      for (const V in k)
        B("Props", V);
  }
  if (c && mx(c, o, B), s)
    for (const k in s) {
      const V = s[k];
      Ce(V) ? (process.env.NODE_ENV !== "production" ? Object.defineProperty(o, k, {
        value: V.bind(n),
        configurable: !0,
        enumerable: !0,
        writable: !0
      }) : o[k] = V.bind(n), process.env.NODE_ENV !== "production" && B("Methods", k)) : process.env.NODE_ENV !== "production" && le(
        `Method "${k}" has type "${typeof V}" in the component definition. Did you reference the function correctly?`
      );
    }
  if (r) {
    process.env.NODE_ENV !== "production" && !Ce(r) && le(
      "The data option must be a function. Plain object usage is no longer supported."
    );
    const k = r.call(n, n);
    if (process.env.NODE_ENV !== "production" && _d(k) && le(
      "data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>."
    ), !Fe(k))
      process.env.NODE_ENV !== "production" && le("data() should return an object.");
    else if (t.data = $n(k), process.env.NODE_ENV !== "production")
      for (const V in k)
        B("Data", V), qd(V[0]) || Object.defineProperty(o, V, {
          configurable: !0,
          enumerable: !0,
          get: () => k[V],
          set: bt
        });
  }
  if (Lc = !0, i)
    for (const k in i) {
      const V = i[k], te = Ce(V) ? V.bind(n, n) : Ce(V.get) ? V.get.bind(n, n) : bt;
      process.env.NODE_ENV !== "production" && te === bt && le(`Computed property "${k}" has no getter.`);
      const W = !Ce(V) && Ce(V.set) ? V.set.bind(n) : process.env.NODE_ENV !== "production" ? () => {
        le(
          `Write operation failed: computed property "${k}" is readonly.`
        );
      } : bt, ae = qe({
        get: te,
        set: W
      });
      Object.defineProperty(o, k, {
        enumerable: !0,
        configurable: !0,
        get: () => ae.value,
        set: (ce) => ae.value = ce
      }), process.env.NODE_ENV !== "production" && B("Computed", k);
    }
  if (l)
    for (const k in l)
      mm(l[k], o, n, k);
  if (a) {
    const k = Ce(a) ? a.call(n) : a;
    Reflect.ownKeys(k).forEach((V) => {
      wx(V, k[V]);
    });
  }
  d && ff(d, t, "c");
  function oe(k, V) {
    ve(V) ? V.forEach((te) => k(te.bind(n))) : V && k(V.bind(n));
  }
  if (oe(nx, u), oe(ei, f), oe(ox, p), oe(rx, h), oe(Zv, m), oe(ex, b), oe(ax, I), oe(lx, A), oe(sx, S), oe(Wd, w), oe(ti, T), oe(ix, _), ve(D))
    if (D.length) {
      const k = t.exposed || (t.exposed = {});
      D.forEach((V) => {
        Object.defineProperty(k, V, {
          get: () => n[V],
          set: (te) => n[V] = te,
          enumerable: !0
        });
      });
    } else t.exposed || (t.exposed = {});
  x && t.render === bt && (t.render = x), P != null && (t.inheritAttrs = P), U && (t.components = U), se && (t.directives = se), _ && fm(t);
}
function mx(t, e, n = bt) {
  ve(t) && (t = Vc(t));
  for (const o in t) {
    const r = t[o];
    let i;
    Fe(r) ? "default" in r ? i = qs(
      r.from || o,
      r.default,
      !0
    ) : i = qs(r.from || o) : i = qs(r), ut(i) ? Object.defineProperty(e, o, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : e[o] = i, process.env.NODE_ENV !== "production" && n("Inject", o);
  }
}
function ff(t, e, n) {
  Un(
    ve(t) ? t.map((o) => o.bind(e.proxy)) : t.bind(e.proxy),
    e,
    n
  );
}
function mm(t, e, n, o) {
  let r = o.includes(".") ? Tm(n, o) : () => n[o];
  if (et(t)) {
    const i = e[t];
    Ce(i) ? Ke(r, i) : process.env.NODE_ENV !== "production" && le(`Invalid watch handler specified by key "${t}"`, i);
  } else if (Ce(t))
    Ke(r, t.bind(n));
  else if (Fe(t))
    if (ve(t))
      t.forEach((i) => mm(i, e, n, o));
    else {
      const i = Ce(t.handler) ? t.handler.bind(n) : e[t.handler];
      Ce(i) ? Ke(r, i, t) : process.env.NODE_ENV !== "production" && le(`Invalid watch handler specified by key "${t.handler}"`, i);
    }
  else process.env.NODE_ENV !== "production" && le(`Invalid watch option: "${o}"`, t);
}
function gm(t) {
  const e = t.type, { mixins: n, extends: o } = e, {
    mixins: r,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = t.appContext, l = i.get(e);
  let a;
  return l ? a = l : !r.length && !n && !o ? a = e : (a = {}, r.length && r.forEach(
    (c) => ul(a, c, s, !0)
  ), ul(a, e, s)), Fe(e) && i.set(e, a), a;
}
function ul(t, e, n, o = !1) {
  const { mixins: r, extends: i } = e;
  i && ul(t, i, n, !0), r && r.forEach(
    (s) => ul(t, s, n, !0)
  );
  for (const s in e)
    if (o && s === "expose")
      process.env.NODE_ENV !== "production" && le(
        '"expose" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.'
      );
    else {
      const l = gx[s] || n && n[s];
      t[s] = l ? l(t[s], e[s]) : e[s];
    }
  return t;
}
const gx = {
  data: pf,
  props: hf,
  emits: hf,
  // objects
  methods: gi,
  computed: gi,
  // lifecycle
  beforeCreate: Lt,
  created: Lt,
  beforeMount: Lt,
  mounted: Lt,
  beforeUpdate: Lt,
  updated: Lt,
  beforeDestroy: Lt,
  beforeUnmount: Lt,
  destroyed: Lt,
  unmounted: Lt,
  activated: Lt,
  deactivated: Lt,
  errorCaptured: Lt,
  serverPrefetch: Lt,
  // assets
  components: gi,
  directives: gi,
  // watch
  watch: yx,
  // provide / inject
  provide: pf,
  inject: bx
};
function pf(t, e) {
  return e ? t ? function() {
    return ft(
      Ce(t) ? t.call(this, this) : t,
      Ce(e) ? e.call(this, this) : e
    );
  } : e : t;
}
function bx(t, e) {
  return gi(Vc(t), Vc(e));
}
function Vc(t) {
  if (ve(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++)
      e[t[n]] = t[n];
    return e;
  }
  return t;
}
function Lt(t, e) {
  return t ? [...new Set([].concat(t, e))] : e;
}
function gi(t, e) {
  return t ? ft(/* @__PURE__ */ Object.create(null), t, e) : e;
}
function hf(t, e) {
  return t ? ve(t) && ve(e) ? [.../* @__PURE__ */ new Set([...t, ...e])] : ft(
    /* @__PURE__ */ Object.create(null),
    uf(t),
    uf(e ?? {})
  ) : e;
}
function yx(t, e) {
  if (!t) return e;
  if (!e) return t;
  const n = ft(/* @__PURE__ */ Object.create(null), t);
  for (const o in e)
    n[o] = Lt(t[o], e[o]);
  return n;
}
function bm() {
  return {
    app: null,
    config: {
      isNativeTag: Th,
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
let vx = 0;
function xx(t, e) {
  return function(o, r = null) {
    Ce(o) || (o = ft({}, o)), r != null && !Fe(r) && (process.env.NODE_ENV !== "production" && le("root props passed to app.mount() must be an object."), r = null);
    const i = bm(), s = /* @__PURE__ */ new WeakSet(), l = [];
    let a = !1;
    const c = i.app = {
      _uid: vx++,
      _component: o,
      _props: r,
      _container: null,
      _context: i,
      _instance: null,
      version: Cf,
      get config() {
        return i.config;
      },
      set config(d) {
        process.env.NODE_ENV !== "production" && le(
          "app.config cannot be replaced. Modify individual options instead."
        );
      },
      use(d, ...u) {
        return s.has(d) ? process.env.NODE_ENV !== "production" && le("Plugin has already been applied to target app.") : d && Ce(d.install) ? (s.add(d), d.install(c, ...u)) : Ce(d) ? (s.add(d), d(c, ...u)) : process.env.NODE_ENV !== "production" && le(
          'A plugin must either be a function or an object with an "install" function.'
        ), c;
      },
      mixin(d) {
        return i.mixins.includes(d) ? process.env.NODE_ENV !== "production" && le(
          "Mixin has already been applied to target app" + (d.name ? `: ${d.name}` : "")
        ) : i.mixins.push(d), c;
      },
      component(d, u) {
        return process.env.NODE_ENV !== "production" && Uc(d, i.config), u ? (process.env.NODE_ENV !== "production" && i.components[d] && le(`Component "${d}" has already been registered in target app.`), i.components[d] = u, c) : i.components[d];
      },
      directive(d, u) {
        return process.env.NODE_ENV !== "production" && am(d), u ? (process.env.NODE_ENV !== "production" && i.directives[d] && le(`Directive "${d}" has already been registered in target app.`), i.directives[d] = u, c) : i.directives[d];
      },
      mount(d, u, f) {
        if (a)
          process.env.NODE_ENV !== "production" && le(
            "App has already been mounted.\nIf you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. `const createMyApp = () => createApp(App)`"
          );
        else {
          process.env.NODE_ENV !== "production" && d.__vue_app__ && le(
            "There is already an app instance mounted on the host container.\n If you want to mount another app on the same host container, you need to unmount the previous app by calling `app.unmount()` first."
          );
          const p = c._ceVNode || Z(o, r);
          return p.appContext = i, f === !0 ? f = "svg" : f === !1 && (f = void 0), process.env.NODE_ENV !== "production" && (i.reload = () => {
            const h = Vo(p);
            h.el = null, t(h, d, f);
          }), t(p, d, f), a = !0, c._container = d, d.__vue_app__ = c, process.env.NODE_ENV !== "production" && (c._instance = p.component, jv(c, Cf)), va(p.component);
        }
      },
      onUnmount(d) {
        process.env.NODE_ENV !== "production" && typeof d != "function" && le(
          `Expected function as first argument to app.onUnmount(), but got ${typeof d}`
        ), l.push(d);
      },
      unmount() {
        a ? (Un(
          l,
          c._instance,
          16
        ), t(null, c._container), process.env.NODE_ENV !== "production" && (c._instance = null, Bv(c)), delete c._container.__vue_app__) : process.env.NODE_ENV !== "production" && le("Cannot unmount an app that is not mounted.");
      },
      provide(d, u) {
        return process.env.NODE_ENV !== "production" && d in i.provides && ($e(i.provides, d) ? le(
          `App already provides property with key "${String(d)}". It will be overwritten with the new value.`
        ) : le(
          `App already provides property with key "${String(d)}" inherited from its parent element. It will be overwritten with the new value.`
        )), i.provides[d] = u, c;
      },
      runWithContext(d) {
        const u = jr;
        jr = c;
        try {
          return d();
        } finally {
          jr = u;
        }
      }
    };
    return c;
  };
}
let jr = null;
function wx(t, e) {
  if (!Ot)
    process.env.NODE_ENV !== "production" && le("provide() can only be used inside setup().");
  else {
    let n = Ot.provides;
    const o = Ot.parent && Ot.parent.provides;
    o === n && (n = Ot.provides = Object.create(o)), n[t] = e;
  }
}
function qs(t, e, n = !1) {
  const o = ya();
  if (o || jr) {
    let r = jr ? jr._context.provides : o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (r && t in r)
      return r[t];
    if (arguments.length > 1)
      return n && Ce(e) ? e.call(o && o.proxy) : e;
    process.env.NODE_ENV !== "production" && le(`injection "${String(t)}" not found.`);
  } else process.env.NODE_ENV !== "production" && le("inject() can only be used inside setup() or functional components.");
}
const ym = {}, vm = () => Object.create(ym), xm = (t) => Object.getPrototypeOf(t) === ym;
function kx(t, e, n, o = !1) {
  const r = {}, i = vm();
  t.propsDefaults = /* @__PURE__ */ Object.create(null), wm(t, e, r, i);
  for (const s in t.propsOptions[0])
    s in r || (r[s] = void 0);
  process.env.NODE_ENV !== "production" && Em(e || {}, r, t), n ? t.props = o ? r : xv(r) : t.type.props ? t.props = r : t.props = i, t.attrs = i;
}
function Ex(t) {
  for (; t; ) {
    if (t.type.__hmrId) return !0;
    t = t.parent;
  }
}
function Sx(t, e, n, o) {
  const {
    props: r,
    attrs: i,
    vnode: { patchFlag: s }
  } = t, l = Te(r), [a] = t.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    !(process.env.NODE_ENV !== "production" && Ex(t)) && (o || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const d = t.vnode.dynamicProps;
      for (let u = 0; u < d.length; u++) {
        let f = d[u];
        if (ba(t.emitsOptions, f))
          continue;
        const p = e[f];
        if (a)
          if ($e(i, f))
            p !== i[f] && (i[f] = p, c = !0);
          else {
            const h = Sn(f);
            r[h] = Fc(
              a,
              l,
              h,
              p,
              t,
              !1
            );
          }
        else
          p !== i[f] && (i[f] = p, c = !0);
      }
    }
  } else {
    wm(t, e, r, i) && (c = !0);
    let d;
    for (const u in l)
      (!e || // for camelCase
      !$e(e, u) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = Lo(u)) === u || !$e(e, d))) && (a ? n && // for camelCase
      (n[u] !== void 0 || // for kebab-case
      n[d] !== void 0) && (r[u] = Fc(
        a,
        l,
        u,
        void 0,
        t,
        !0
      )) : delete r[u]);
    if (i !== l)
      for (const u in i)
        (!e || !$e(e, u)) && (delete i[u], c = !0);
  }
  c && Ln(t.attrs, "set", ""), process.env.NODE_ENV !== "production" && Em(e || {}, r, t);
}
function wm(t, e, n, o) {
  const [r, i] = t.propsOptions;
  let s = !1, l;
  if (e)
    for (let a in e) {
      if (ki(a))
        continue;
      const c = e[a];
      let d;
      r && $e(r, d = Sn(a)) ? !i || !i.includes(d) ? n[d] = c : (l || (l = {}))[d] = c : ba(t.emitsOptions, a) || (!(a in o) || c !== o[a]) && (o[a] = c, s = !0);
    }
  if (i) {
    const a = Te(n), c = l || He;
    for (let d = 0; d < i.length; d++) {
      const u = i[d];
      n[u] = Fc(
        r,
        a,
        u,
        c[u],
        t,
        !$e(c, u)
      );
    }
  }
  return s;
}
function Fc(t, e, n, o, r, i) {
  const s = t[n];
  if (s != null) {
    const l = $e(s, "default");
    if (l && o === void 0) {
      const a = s.default;
      if (s.type !== Function && !s.skipFactory && Ce(a)) {
        const { propsDefaults: c } = r;
        if (n in c)
          o = c[n];
        else {
          const d = hs(r);
          o = c[n] = a.call(
            null,
            e
          ), d();
        }
      } else
        o = a;
      r.ce && r.ce._setProp(n, o);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !l ? o = !1 : s[
      1
      /* shouldCastTrue */
    ] && (o === "" || o === Lo(n)) && (o = !0));
  }
  return o;
}
const Cx = /* @__PURE__ */ new WeakMap();
function km(t, e, n = !1) {
  const o = n ? Cx : e.propsCache, r = o.get(t);
  if (r)
    return r;
  const i = t.props, s = {}, l = [];
  let a = !1;
  if (!Ce(t)) {
    const d = (u) => {
      a = !0;
      const [f, p] = km(u, e, !0);
      ft(s, f), p && l.push(...p);
    };
    !n && e.mixins.length && e.mixins.forEach(d), t.extends && d(t.extends), t.mixins && t.mixins.forEach(d);
  }
  if (!i && !a)
    return Fe(t) && o.set(t, Vr), Vr;
  if (ve(i))
    for (let d = 0; d < i.length; d++) {
      process.env.NODE_ENV !== "production" && !et(i[d]) && le("props must be strings when using array syntax.", i[d]);
      const u = Sn(i[d]);
      mf(u) && (s[u] = He);
    }
  else if (i) {
    process.env.NODE_ENV !== "production" && !Fe(i) && le("invalid props options", i);
    for (const d in i) {
      const u = Sn(d);
      if (mf(u)) {
        const f = i[d], p = s[u] = ve(f) || Ce(f) ? { type: f } : ft({}, f), h = p.type;
        let m = !1, b = !0;
        if (ve(h))
          for (let v = 0; v < h.length; ++v) {
            const w = h[v], C = Ce(w) && w.name;
            if (C === "Boolean") {
              m = !0;
              break;
            } else C === "String" && (b = !1);
          }
        else
          m = Ce(h) && h.name === "Boolean";
        p[
          0
          /* shouldCast */
        ] = m, p[
          1
          /* shouldCastTrue */
        ] = b, (m || $e(p, "default")) && l.push(u);
      }
    }
  }
  const c = [s, l];
  return Fe(t) && o.set(t, c), c;
}
function mf(t) {
  return t[0] !== "$" && !ki(t) ? !0 : (process.env.NODE_ENV !== "production" && le(`Invalid prop name: "${t}" is a reserved property.`), !1);
}
function zx(t) {
  return t === null ? "null" : typeof t == "function" ? t.name || "" : typeof t == "object" && t.constructor && t.constructor.name || "";
}
function Em(t, e, n) {
  const o = Te(e), r = n.propsOptions[0], i = Object.keys(t).map((s) => Sn(s));
  for (const s in r) {
    let l = r[s];
    l != null && Tx(
      s,
      o[s],
      l,
      process.env.NODE_ENV !== "production" ? Vn(o) : o,
      !i.includes(s)
    );
  }
}
function Tx(t, e, n, o, r) {
  const { type: i, required: s, validator: l, skipCheck: a } = n;
  if (s && r) {
    le('Missing required prop: "' + t + '"');
    return;
  }
  if (!(e == null && !s)) {
    if (i != null && i !== !0 && !a) {
      let c = !1;
      const d = ve(i) ? i : [i], u = [];
      for (let f = 0; f < d.length && !c; f++) {
        const { valid: p, expectedType: h } = Ox(e, d[f]);
        u.push(h || ""), c = p;
      }
      if (!c) {
        le(Mx(t, e, u));
        return;
      }
    }
    l && !l(e, o) && le('Invalid prop: custom validator check failed for prop "' + t + '".');
  }
}
const Nx = /* @__PURE__ */ po(
  "String,Number,Boolean,Function,Symbol,BigInt"
);
function Ox(t, e) {
  let n;
  const o = zx(e);
  if (o === "null")
    n = t === null;
  else if (Nx(o)) {
    const r = typeof t;
    n = r === o.toLowerCase(), !n && r === "object" && (n = t instanceof e);
  } else o === "Object" ? n = Fe(t) : o === "Array" ? n = ve(t) : n = t instanceof e;
  return {
    valid: n,
    expectedType: o
  };
}
function Mx(t, e, n) {
  if (n.length === 0)
    return `Prop type [] for prop "${t}" won't match anything. Did you mean to use type Array instead?`;
  let o = `Invalid prop: type check failed for prop "${t}". Expected ${n.map(ca).join(" | ")}`;
  const r = n[0], i = Id(e), s = gf(e, r), l = gf(e, i);
  return n.length === 1 && bf(r) && !Ax(r, i) && (o += ` with value ${s}`), o += `, got ${i} `, bf(i) && (o += `with value ${l}.`), o;
}
function gf(t, e) {
  return e === "String" ? `"${t}"` : e === "Number" ? `${Number(t)}` : `${t}`;
}
function bf(t) {
  return ["string", "number", "boolean"].some((n) => t.toLowerCase() === n);
}
function Ax(...t) {
  return t.some((e) => e.toLowerCase() === "boolean");
}
const Kd = (t) => t === "_" || t === "_ctx" || t === "$stable", Gd = (t) => ve(t) ? t.map(vn) : [vn(t)], _x = (t, e, n) => {
  if (e._n)
    return e;
  const o = Jv((...r) => (process.env.NODE_ENV !== "production" && Ot && !(n === null && jt) && !(n && n.root !== Ot.root) && le(
    `Slot "${t}" invoked outside of the render function: this will not track dependencies used in the slot. Invoke the slot function inside the render function instead.`
  ), Gd(e(...r))), n);
  return o._c = !1, o;
}, Sm = (t, e, n) => {
  const o = t._ctx;
  for (const r in t) {
    if (Kd(r)) continue;
    const i = t[r];
    if (Ce(i))
      e[r] = _x(r, i, o);
    else if (i != null) {
      process.env.NODE_ENV !== "production" && le(
        `Non-function value encountered for slot "${r}". Prefer function slots for better performance.`
      );
      const s = Gd(i);
      e[r] = () => s;
    }
  }
}, Cm = (t, e) => {
  process.env.NODE_ENV !== "production" && !Ud(t.vnode) && le(
    "Non-function value encountered for default slot. Prefer function slots for better performance."
  );
  const n = Gd(e);
  t.slots.default = () => n;
}, jc = (t, e, n) => {
  for (const o in e)
    (n || !Kd(o)) && (t[o] = e[o]);
}, Ix = (t, e, n) => {
  const o = t.slots = vm();
  if (t.vnode.shapeFlag & 32) {
    const r = e._;
    r ? (jc(o, e, n), n && nl(o, "_", r, !0)) : Sm(e, o);
  } else e && Cm(t, e);
}, Dx = (t, e, n) => {
  const { vnode: o, slots: r } = t;
  let i = !0, s = He;
  if (o.shapeFlag & 32) {
    const l = e._;
    l ? process.env.NODE_ENV !== "production" && wn ? (jc(r, e, n), Ln(t, "set", "$slots")) : n && l === 1 ? i = !1 : jc(r, e, n) : (i = !e.$stable, Sm(e, r)), s = e;
  } else e && (Cm(t, e), s = { default: 1 });
  if (i)
    for (const l in r)
      !Kd(l) && s[l] == null && delete r[l];
};
let ri, io;
function Nr(t, e) {
  t.appContext.config.performance && fl() && io.mark(`vue-${e}-${t.uid}`), process.env.NODE_ENV !== "production" && qv(t, e, fl() ? io.now() : Date.now());
}
function Or(t, e) {
  if (t.appContext.config.performance && fl()) {
    const n = `vue-${e}-${t.uid}`, o = n + ":end", r = `<${xa(t, t.type)}> ${e}`;
    io.mark(o), io.measure(r, n, o), io.clearMeasures(r), io.clearMarks(n), io.clearMarks(o);
  }
  process.env.NODE_ENV !== "production" && Kv(t, e, fl() ? io.now() : Date.now());
}
function fl() {
  return ri !== void 0 || (typeof window < "u" && window.performance ? (ri = !0, io = window.performance) : ri = !1), ri;
}
function Rx() {
  const t = [];
  if (process.env.NODE_ENV !== "production" && t.length) {
    const e = t.length > 1;
    console.warn(
      `Feature flag${e ? "s" : ""} ${t.join(", ")} ${e ? "are" : "is"} not explicitly defined. You are running the esm-bundler build of Vue, which expects these compile-time feature flags to be globally injected via the bundler config in order to get better tree-shaking in the production bundle.

For more details, see https://link.vuejs.org/feature-flags.`
    );
  }
}
const Vt = Yx;
function Px(t) {
  return $x(t);
}
function $x(t, e) {
  Rx();
  const n = ds();
  n.__VUE__ = !0, process.env.NODE_ENV !== "production" && jd(n.__VUE_DEVTOOLS_GLOBAL_HOOK__, n);
  const {
    insert: o,
    remove: r,
    patchProp: i,
    createElement: s,
    createText: l,
    createComment: a,
    setText: c,
    setElementText: d,
    parentNode: u,
    nextSibling: f,
    setScopeId: p = bt,
    insertStaticContent: h
  } = t, m = (y, E, M, F = null, j = null, R = null, J = void 0, Q = null, X = process.env.NODE_ENV !== "production" && wn ? !1 : !!E.dynamicChildren) => {
    if (y === E)
      return;
    y && !ii(y, E) && (F = ot(y), de(y, j, R, !0), y = null), E.patchFlag === -2 && (X = !1, E.dynamicChildren = null);
    const { type: Y, ref: ge, shapeFlag: re } = E;
    switch (Y) {
      case ps:
        b(y, E, M, F);
        break;
      case on:
        v(y, E, M, F);
        break;
      case Ks:
        y == null ? w(E, M, F, J) : process.env.NODE_ENV !== "production" && C(y, E, M, J);
        break;
      case Ue:
        se(
          y,
          E,
          M,
          F,
          j,
          R,
          J,
          Q,
          X
        );
        break;
      default:
        re & 1 ? A(
          y,
          E,
          M,
          F,
          j,
          R,
          J,
          Q,
          X
        ) : re & 6 ? $(
          y,
          E,
          M,
          F,
          j,
          R,
          J,
          Q,
          X
        ) : re & 64 || re & 128 ? Y.process(
          y,
          E,
          M,
          F,
          j,
          R,
          J,
          Q,
          X,
          L
        ) : process.env.NODE_ENV !== "production" && le("Invalid VNode type:", Y, `(${typeof Y})`);
    }
    ge != null && j ? Ci(ge, y && y.ref, R, E || y, !E) : ge == null && y && y.ref != null && Ci(y.ref, null, R, y, !0);
  }, b = (y, E, M, F) => {
    if (y == null)
      o(
        E.el = l(E.children),
        M,
        F
      );
    else {
      const j = E.el = y.el;
      E.children !== y.children && c(j, E.children);
    }
  }, v = (y, E, M, F) => {
    y == null ? o(
      E.el = a(E.children || ""),
      M,
      F
    ) : E.el = y.el;
  }, w = (y, E, M, F) => {
    [y.el, y.anchor] = h(
      y.children,
      E,
      M,
      F,
      y.el,
      y.anchor
    );
  }, C = (y, E, M, F) => {
    if (E.children !== y.children) {
      const j = f(y.anchor);
      x(y), [E.el, E.anchor] = h(
        E.children,
        M,
        j,
        F
      );
    } else
      E.el = y.el, E.anchor = y.anchor;
  }, T = ({ el: y, anchor: E }, M, F) => {
    let j;
    for (; y && y !== E; )
      j = f(y), o(y, M, F), y = j;
    o(E, M, F);
  }, x = ({ el: y, anchor: E }) => {
    let M;
    for (; y && y !== E; )
      M = f(y), r(y), y = M;
    r(E);
  }, A = (y, E, M, F, j, R, J, Q, X) => {
    E.type === "svg" ? J = "svg" : E.type === "math" && (J = "mathml"), y == null ? S(
      E,
      M,
      F,
      j,
      R,
      J,
      Q,
      X
    ) : D(
      y,
      E,
      j,
      R,
      J,
      Q,
      X
    );
  }, S = (y, E, M, F, j, R, J, Q) => {
    let X, Y;
    const { props: ge, shapeFlag: re, transition: pe, dirs: me } = y;
    if (X = y.el = s(
      y.type,
      R,
      ge && ge.is,
      ge
    ), re & 8 ? d(X, y.children) : re & 16 && _(
      y.children,
      X,
      null,
      F,
      j,
      Ka(y, R),
      J,
      Q
    ), me && Xo(y, null, F, "created"), I(X, y, y.scopeId, J, F), ge) {
      for (const De in ge)
        De !== "value" && !ki(De) && i(X, De, null, ge[De], R, F);
      "value" in ge && i(X, "value", null, ge.value, R), (Y = ge.onVnodeBeforeMount) && An(Y, F, y);
    }
    process.env.NODE_ENV !== "production" && (nl(X, "__vnode", y, !0), nl(X, "__vueParentComponent", F, !0)), me && Xo(y, null, F, "beforeMount");
    const ke = Lx(j, pe);
    ke && pe.beforeEnter(X), o(X, E, M), ((Y = ge && ge.onVnodeMounted) || ke || me) && Vt(() => {
      Y && An(Y, F, y), ke && pe.enter(X), me && Xo(y, null, F, "mounted");
    }, j);
  }, I = (y, E, M, F, j) => {
    if (M && p(y, M), F)
      for (let R = 0; R < F.length; R++)
        p(y, F[R]);
    if (j) {
      let R = j.subTree;
      if (process.env.NODE_ENV !== "production" && R.patchFlag > 0 && R.patchFlag & 2048 && (R = Xd(R.children) || R), E === R || Mm(R.type) && (R.ssContent === E || R.ssFallback === E)) {
        const J = j.vnode;
        I(
          y,
          J,
          J.scopeId,
          J.slotScopeIds,
          j.parent
        );
      }
    }
  }, _ = (y, E, M, F, j, R, J, Q, X = 0) => {
    for (let Y = X; Y < y.length; Y++) {
      const ge = y[Y] = Q ? ko(y[Y]) : vn(y[Y]);
      m(
        null,
        ge,
        E,
        M,
        F,
        j,
        R,
        J,
        Q
      );
    }
  }, D = (y, E, M, F, j, R, J) => {
    const Q = E.el = y.el;
    process.env.NODE_ENV !== "production" && (Q.__vnode = E);
    let { patchFlag: X, dynamicChildren: Y, dirs: ge } = E;
    X |= y.patchFlag & 16;
    const re = y.props || He, pe = E.props || He;
    let me;
    if (M && Yo(M, !1), (me = pe.onVnodeBeforeUpdate) && An(me, M, E, y), ge && Xo(E, y, M, "beforeUpdate"), M && Yo(M, !0), process.env.NODE_ENV !== "production" && wn && (X = 0, J = !1, Y = null), (re.innerHTML && pe.innerHTML == null || re.textContent && pe.textContent == null) && d(Q, ""), Y ? (P(
      y.dynamicChildren,
      Y,
      Q,
      M,
      F,
      Ka(E, j),
      R
    ), process.env.NODE_ENV !== "production" && Ti(y, E)) : J || te(
      y,
      E,
      Q,
      null,
      M,
      F,
      Ka(E, j),
      R,
      !1
    ), X > 0) {
      if (X & 16)
        U(Q, re, pe, M, j);
      else if (X & 2 && re.class !== pe.class && i(Q, "class", null, pe.class, j), X & 4 && i(Q, "style", re.style, pe.style, j), X & 8) {
        const ke = E.dynamicProps;
        for (let De = 0; De < ke.length; De++) {
          const Ie = ke[De], ht = re[Ie], lt = pe[Ie];
          (lt !== ht || Ie === "value") && i(Q, Ie, ht, lt, j, M);
        }
      }
      X & 1 && y.children !== E.children && d(Q, E.children);
    } else !J && Y == null && U(Q, re, pe, M, j);
    ((me = pe.onVnodeUpdated) || ge) && Vt(() => {
      me && An(me, M, E, y), ge && Xo(E, y, M, "updated");
    }, F);
  }, P = (y, E, M, F, j, R, J) => {
    for (let Q = 0; Q < E.length; Q++) {
      const X = y[Q], Y = E[Q], ge = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        X.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (X.type === Ue || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ii(X, Y) || // - In the case of a component, it could contain anything.
        X.shapeFlag & 198) ? u(X.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          M
        )
      );
      m(
        X,
        Y,
        ge,
        null,
        F,
        j,
        R,
        J,
        !0
      );
    }
  }, U = (y, E, M, F, j) => {
    if (E !== M) {
      if (E !== He)
        for (const R in E)
          !ki(R) && !(R in M) && i(
            y,
            R,
            E[R],
            null,
            j,
            F
          );
      for (const R in M) {
        if (ki(R)) continue;
        const J = M[R], Q = E[R];
        J !== Q && R !== "value" && i(y, R, Q, J, j, F);
      }
      "value" in M && i(y, "value", E.value, M.value, j);
    }
  }, se = (y, E, M, F, j, R, J, Q, X) => {
    const Y = E.el = y ? y.el : l(""), ge = E.anchor = y ? y.anchor : l("");
    let { patchFlag: re, dynamicChildren: pe, slotScopeIds: me } = E;
    process.env.NODE_ENV !== "production" && // #5523 dev root fragment may inherit directives
    (wn || re & 2048) && (re = 0, X = !1, pe = null), me && (Q = Q ? Q.concat(me) : me), y == null ? (o(Y, M, F), o(ge, M, F), _(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      E.children || [],
      M,
      ge,
      j,
      R,
      J,
      Q,
      X
    )) : re > 0 && re & 64 && pe && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    y.dynamicChildren ? (P(
      y.dynamicChildren,
      pe,
      M,
      j,
      R,
      J,
      Q
    ), process.env.NODE_ENV !== "production" ? Ti(y, E) : (
      // #2080 if the stable fragment has a key, it's a <template v-for> that may
      //  get moved around. Make sure all root level vnodes inherit el.
      // #2134 or if it's a component root, it may also get moved around
      // as the component is being moved.
      (E.key != null || j && E === j.subTree) && Ti(
        y,
        E,
        !0
        /* shallow */
      )
    )) : te(
      y,
      E,
      M,
      ge,
      j,
      R,
      J,
      Q,
      X
    );
  }, $ = (y, E, M, F, j, R, J, Q, X) => {
    E.slotScopeIds = Q, y == null ? E.shapeFlag & 512 ? j.ctx.activate(
      E,
      M,
      F,
      J,
      X
    ) : B(
      E,
      M,
      F,
      j,
      R,
      J,
      X
    ) : oe(y, E, X);
  }, B = (y, E, M, F, j, R, J) => {
    const Q = y.component = r0(
      y,
      F,
      j
    );
    if (process.env.NODE_ENV !== "production" && Q.type.__hmrId && $v(Q), process.env.NODE_ENV !== "production" && (Bs(y), Nr(Q, "mount")), Ud(y) && (Q.ctx.renderer = L), process.env.NODE_ENV !== "production" && Nr(Q, "init"), s0(Q, !1, J), process.env.NODE_ENV !== "production" && Or(Q, "init"), process.env.NODE_ENV !== "production" && wn && (y.el = null), Q.asyncDep) {
      if (j && j.registerDep(Q, k, J), !y.el) {
        const X = Q.subTree = Z(on);
        v(null, X, E, M), y.placeholder = X.el;
      }
    } else
      k(
        Q,
        y,
        E,
        M,
        j,
        R,
        J
      );
    process.env.NODE_ENV !== "production" && (Hs(), Or(Q, "mount"));
  }, oe = (y, E, M) => {
    const F = E.component = y.component;
    if (Jx(y, E, M))
      if (F.asyncDep && !F.asyncResolved) {
        process.env.NODE_ENV !== "production" && Bs(E), V(F, E, M), process.env.NODE_ENV !== "production" && Hs();
        return;
      } else
        F.next = E, F.update();
    else
      E.el = y.el, F.vnode = E;
  }, k = (y, E, M, F, j, R, J) => {
    const Q = () => {
      if (y.isMounted) {
        let { next: re, bu: pe, u: me, parent: ke, vnode: De } = y;
        {
          const mt = zm(y);
          if (mt) {
            re && (re.el = De.el, V(y, re, J)), mt.asyncDep.then(() => {
              y.isUnmounted || Q();
            });
            return;
          }
        }
        let Ie = re, ht;
        process.env.NODE_ENV !== "production" && Bs(re || y.vnode), Yo(y, !1), re ? (re.el = De.el, V(y, re, J)) : re = De, pe && _r(pe), (ht = re.props && re.props.onVnodeBeforeUpdate) && An(ht, ke, re, De), Yo(y, !0), process.env.NODE_ENV !== "production" && Nr(y, "render");
        const lt = vf(y);
        process.env.NODE_ENV !== "production" && Or(y, "render");
        const Pt = y.subTree;
        y.subTree = lt, process.env.NODE_ENV !== "production" && Nr(y, "patch"), m(
          Pt,
          lt,
          // parent may have changed if it's in a teleport
          u(Pt.el),
          // anchor may have changed if it's in a fragment
          ot(Pt),
          y,
          j,
          R
        ), process.env.NODE_ENV !== "production" && Or(y, "patch"), re.el = lt.el, Ie === null && Xx(y, lt.el), me && Vt(me, j), (ht = re.props && re.props.onVnodeUpdated) && Vt(
          () => An(ht, ke, re, De),
          j
        ), process.env.NODE_ENV !== "production" && im(y), process.env.NODE_ENV !== "production" && Hs();
      } else {
        let re;
        const { el: pe, props: me } = E, { bm: ke, m: De, parent: Ie, root: ht, type: lt } = y, Pt = zi(E);
        Yo(y, !1), ke && _r(ke), !Pt && (re = me && me.onVnodeBeforeMount) && An(re, Ie, E), Yo(y, !0);
        {
          ht.ce && // @ts-expect-error _def is private
          ht.ce._def.shadowRoot !== !1 && ht.ce._injectChildStyle(lt), process.env.NODE_ENV !== "production" && Nr(y, "render");
          const mt = y.subTree = vf(y);
          process.env.NODE_ENV !== "production" && Or(y, "render"), process.env.NODE_ENV !== "production" && Nr(y, "patch"), m(
            null,
            mt,
            M,
            F,
            y,
            j,
            R
          ), process.env.NODE_ENV !== "production" && Or(y, "patch"), E.el = mt.el;
        }
        if (De && Vt(De, j), !Pt && (re = me && me.onVnodeMounted)) {
          const mt = E;
          Vt(
            () => An(re, Ie, mt),
            j
          );
        }
        (E.shapeFlag & 256 || Ie && zi(Ie.vnode) && Ie.vnode.shapeFlag & 256) && y.a && Vt(y.a, j), y.isMounted = !0, process.env.NODE_ENV !== "production" && Hv(y), E = M = F = null;
      }
    };
    y.scope.on();
    const X = y.effect = new Ih(Q);
    y.scope.off();
    const Y = y.update = X.run.bind(X), ge = y.job = X.runIfDirty.bind(X);
    ge.i = y, ge.id = y.uid, X.scheduler = () => ma(ge), Yo(y, !0), process.env.NODE_ENV !== "production" && (X.onTrack = y.rtc ? (re) => _r(y.rtc, re) : void 0, X.onTrigger = y.rtg ? (re) => _r(y.rtg, re) : void 0), Y();
  }, V = (y, E, M) => {
    E.component = y;
    const F = y.vnode.props;
    y.vnode = E, y.next = null, Sx(y, E.props, F, M), Dx(y, E.children, M), Tn(), of(y), Nn();
  }, te = (y, E, M, F, j, R, J, Q, X = !1) => {
    const Y = y && y.children, ge = y ? y.shapeFlag : 0, re = E.children, { patchFlag: pe, shapeFlag: me } = E;
    if (pe > 0) {
      if (pe & 128) {
        ae(
          Y,
          re,
          M,
          F,
          j,
          R,
          J,
          Q,
          X
        );
        return;
      } else if (pe & 256) {
        W(
          Y,
          re,
          M,
          F,
          j,
          R,
          J,
          Q,
          X
        );
        return;
      }
    }
    me & 8 ? (ge & 16 && nt(Y, j, R), re !== Y && d(M, re)) : ge & 16 ? me & 16 ? ae(
      Y,
      re,
      M,
      F,
      j,
      R,
      J,
      Q,
      X
    ) : nt(Y, j, R, !0) : (ge & 8 && d(M, ""), me & 16 && _(
      re,
      M,
      F,
      j,
      R,
      J,
      Q,
      X
    ));
  }, W = (y, E, M, F, j, R, J, Q, X) => {
    y = y || Vr, E = E || Vr;
    const Y = y.length, ge = E.length, re = Math.min(Y, ge);
    let pe;
    for (pe = 0; pe < re; pe++) {
      const me = E[pe] = X ? ko(E[pe]) : vn(E[pe]);
      m(
        y[pe],
        me,
        M,
        null,
        j,
        R,
        J,
        Q,
        X
      );
    }
    Y > ge ? nt(
      y,
      j,
      R,
      !0,
      !1,
      re
    ) : _(
      E,
      M,
      F,
      j,
      R,
      J,
      Q,
      X,
      re
    );
  }, ae = (y, E, M, F, j, R, J, Q, X) => {
    let Y = 0;
    const ge = E.length;
    let re = y.length - 1, pe = ge - 1;
    for (; Y <= re && Y <= pe; ) {
      const me = y[Y], ke = E[Y] = X ? ko(E[Y]) : vn(E[Y]);
      if (ii(me, ke))
        m(
          me,
          ke,
          M,
          null,
          j,
          R,
          J,
          Q,
          X
        );
      else
        break;
      Y++;
    }
    for (; Y <= re && Y <= pe; ) {
      const me = y[re], ke = E[pe] = X ? ko(E[pe]) : vn(E[pe]);
      if (ii(me, ke))
        m(
          me,
          ke,
          M,
          null,
          j,
          R,
          J,
          Q,
          X
        );
      else
        break;
      re--, pe--;
    }
    if (Y > re) {
      if (Y <= pe) {
        const me = pe + 1, ke = me < ge ? E[me].el : F;
        for (; Y <= pe; )
          m(
            null,
            E[Y] = X ? ko(E[Y]) : vn(E[Y]),
            M,
            ke,
            j,
            R,
            J,
            Q,
            X
          ), Y++;
      }
    } else if (Y > pe)
      for (; Y <= re; )
        de(y[Y], j, R, !0), Y++;
    else {
      const me = Y, ke = Y, De = /* @__PURE__ */ new Map();
      for (Y = ke; Y <= pe; Y++) {
        const Ye = E[Y] = X ? ko(E[Y]) : vn(E[Y]);
        Ye.key != null && (process.env.NODE_ENV !== "production" && De.has(Ye.key) && le(
          "Duplicate keys found during update:",
          JSON.stringify(Ye.key),
          "Make sure keys are unique."
        ), De.set(Ye.key, Y));
      }
      let Ie, ht = 0;
      const lt = pe - ke + 1;
      let Pt = !1, mt = 0;
      const Gt = new Array(lt);
      for (Y = 0; Y < lt; Y++) Gt[Y] = 0;
      for (Y = me; Y <= re; Y++) {
        const Ye = y[Y];
        if (ht >= lt) {
          de(Ye, j, R, !0);
          continue;
        }
        let Mt;
        if (Ye.key != null)
          Mt = De.get(Ye.key);
        else
          for (Ie = ke; Ie <= pe; Ie++)
            if (Gt[Ie - ke] === 0 && ii(Ye, E[Ie])) {
              Mt = Ie;
              break;
            }
        Mt === void 0 ? de(Ye, j, R, !0) : (Gt[Mt - ke] = Y + 1, Mt >= mt ? mt = Mt : Pt = !0, m(
          Ye,
          E[Mt],
          M,
          null,
          j,
          R,
          J,
          Q,
          X
        ), ht++);
      }
      const it = Pt ? Vx(Gt) : Vr;
      for (Ie = it.length - 1, Y = lt - 1; Y >= 0; Y--) {
        const Ye = ke + Y, Mt = E[Ye], bo = E[Ye + 1], Wo = Ye + 1 < ge ? (
          // #13559, fallback to el placeholder for unresolved async component
          bo.el || bo.placeholder
        ) : F;
        Gt[Y] === 0 ? m(
          null,
          Mt,
          M,
          Wo,
          j,
          R,
          J,
          Q,
          X
        ) : Pt && (Ie < 0 || Y !== it[Ie] ? ce(Mt, M, Wo, 2) : Ie--);
      }
    }
  }, ce = (y, E, M, F, j = null) => {
    const { el: R, type: J, transition: Q, children: X, shapeFlag: Y } = y;
    if (Y & 6) {
      ce(y.component.subTree, E, M, F);
      return;
    }
    if (Y & 128) {
      y.suspense.move(E, M, F);
      return;
    }
    if (Y & 64) {
      J.move(y, E, M, L);
      return;
    }
    if (J === Ue) {
      o(R, E, M);
      for (let re = 0; re < X.length; re++)
        ce(X[re], E, M, F);
      o(y.anchor, E, M);
      return;
    }
    if (J === Ks) {
      T(y, E, M);
      return;
    }
    if (F !== 2 && Y & 1 && Q)
      if (F === 0)
        Q.beforeEnter(R), o(R, E, M), Vt(() => Q.enter(R), j);
      else {
        const { leave: re, delayLeave: pe, afterLeave: me } = Q, ke = () => {
          y.ctx.isUnmounted ? r(R) : o(R, E, M);
        }, De = () => {
          R._isLeaving && R[Qv](
            !0
            /* cancelled */
          ), re(R, () => {
            ke(), me && me();
          });
        };
        pe ? pe(R, ke, De) : De();
      }
    else
      o(R, E, M);
  }, de = (y, E, M, F = !1, j = !1) => {
    const {
      type: R,
      props: J,
      ref: Q,
      children: X,
      dynamicChildren: Y,
      shapeFlag: ge,
      patchFlag: re,
      dirs: pe,
      cacheIndex: me
    } = y;
    if (re === -2 && (j = !1), Q != null && (Tn(), Ci(Q, null, M, y, !0), Nn()), me != null && (E.renderCache[me] = void 0), ge & 256) {
      E.ctx.deactivate(y);
      return;
    }
    const ke = ge & 1 && pe, De = !zi(y);
    let Ie;
    if (De && (Ie = J && J.onVnodeBeforeUnmount) && An(Ie, E, y), ge & 6)
      st(y.component, M, F);
    else {
      if (ge & 128) {
        y.suspense.unmount(M, F);
        return;
      }
      ke && Xo(y, null, E, "beforeUnmount"), ge & 64 ? y.type.remove(
        y,
        E,
        M,
        L,
        F
      ) : Y && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !Y.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (R !== Ue || re > 0 && re & 64) ? nt(
        Y,
        E,
        M,
        !1,
        !0
      ) : (R === Ue && re & 384 || !j && ge & 16) && nt(X, E, M), F && Le(y);
    }
    (De && (Ie = J && J.onVnodeUnmounted) || ke) && Vt(() => {
      Ie && An(Ie, E, y), ke && Xo(y, null, E, "unmounted");
    }, M);
  }, Le = (y) => {
    const { type: E, el: M, anchor: F, transition: j } = y;
    if (E === Ue) {
      process.env.NODE_ENV !== "production" && y.patchFlag > 0 && y.patchFlag & 2048 && j && !j.persisted ? y.children.forEach((J) => {
        J.type === on ? r(J.el) : Le(J);
      }) : Ee(M, F);
      return;
    }
    if (E === Ks) {
      x(y);
      return;
    }
    const R = () => {
      r(M), j && !j.persisted && j.afterLeave && j.afterLeave();
    };
    if (y.shapeFlag & 1 && j && !j.persisted) {
      const { leave: J, delayLeave: Q } = j, X = () => J(M, R);
      Q ? Q(y.el, R, X) : X();
    } else
      R();
  }, Ee = (y, E) => {
    let M;
    for (; y !== E; )
      M = f(y), r(y), y = M;
    r(E);
  }, st = (y, E, M) => {
    process.env.NODE_ENV !== "production" && y.type.__hmrId && Lv(y);
    const { bum: F, scope: j, job: R, subTree: J, um: Q, m: X, a: Y } = y;
    yf(X), yf(Y), F && _r(F), j.stop(), R && (R.flags |= 8, de(J, y, E, M)), Q && Vt(Q, E), Vt(() => {
      y.isUnmounted = !0;
    }, E), process.env.NODE_ENV !== "production" && Wv(y);
  }, nt = (y, E, M, F = !1, j = !1, R = 0) => {
    for (let J = R; J < y.length; J++)
      de(y[J], E, M, F, j);
  }, ot = (y) => {
    if (y.shapeFlag & 6)
      return ot(y.component.subTree);
    if (y.shapeFlag & 128)
      return y.suspense.next();
    const E = f(y.anchor || y.el), M = E && E[cm];
    return M ? f(M) : E;
  };
  let K = !1;
  const G = (y, E, M) => {
    y == null ? E._vnode && de(E._vnode, null, null, !0) : m(
      E._vnode || null,
      y,
      E,
      null,
      null,
      null,
      M
    ), E._vnode = y, K || (K = !0, of(), nm(), K = !1);
  }, L = {
    p: m,
    um: de,
    m: ce,
    r: Le,
    mt: B,
    mc: _,
    pc: te,
    pbc: P,
    n: ot,
    o: t
  };
  return {
    render: G,
    hydrate: void 0,
    createApp: xx(G)
  };
}
function Ka({ type: t, props: e }, n) {
  return n === "svg" && t === "foreignObject" || n === "mathml" && t === "annotation-xml" && e && e.encoding && e.encoding.includes("html") ? void 0 : n;
}
function Yo({ effect: t, job: e }, n) {
  n ? (t.flags |= 32, e.flags |= 4) : (t.flags &= -33, e.flags &= -5);
}
function Lx(t, e) {
  return (!t || t && !t.pendingBranch) && e && !e.persisted;
}
function Ti(t, e, n = !1) {
  const o = t.children, r = e.children;
  if (ve(o) && ve(r))
    for (let i = 0; i < o.length; i++) {
      const s = o[i];
      let l = r[i];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = r[i] = ko(r[i]), l.el = s.el), !n && l.patchFlag !== -2 && Ti(s, l)), l.type === ps && // avoid cached text nodes retaining detached dom nodes
      l.patchFlag !== -1 && (l.el = s.el), l.type === on && !l.el && (l.el = s.el), process.env.NODE_ENV !== "production" && l.el && (l.el.__vnode = l);
    }
}
function Vx(t) {
  const e = t.slice(), n = [0];
  let o, r, i, s, l;
  const a = t.length;
  for (o = 0; o < a; o++) {
    const c = t[o];
    if (c !== 0) {
      if (r = n[n.length - 1], t[r] < c) {
        e[o] = r, n.push(o);
        continue;
      }
      for (i = 0, s = n.length - 1; i < s; )
        l = i + s >> 1, t[n[l]] < c ? i = l + 1 : s = l;
      c < t[n[i]] && (i > 0 && (e[o] = n[i - 1]), n[i] = o);
    }
  }
  for (i = n.length, s = n[i - 1]; i-- > 0; )
    n[i] = s, s = e[s];
  return n;
}
function zm(t) {
  const e = t.subTree.component;
  if (e)
    return e.asyncDep && !e.asyncResolved ? e : zm(e);
}
function yf(t) {
  if (t)
    for (let e = 0; e < t.length; e++)
      t[e].flags |= 8;
}
const Fx = Symbol.for("v-scx"), jx = () => {
  {
    const t = qs(Fx);
    return t || process.env.NODE_ENV !== "production" && le(
      "Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build."
    ), t;
  }
};
function Bx(t, e) {
  return Jd(t, null, e);
}
function Ke(t, e, n) {
  return process.env.NODE_ENV !== "production" && !Ce(e) && le(
    "`watch(fn, options?)` signature has been moved to a separate API. Use `watchEffect(fn, options?)` instead. `watch` now only supports `watch(source, cb, options?) signature."
  ), Jd(t, e, n);
}
function Jd(t, e, n = He) {
  const { immediate: o, deep: r, flush: i, once: s } = n;
  process.env.NODE_ENV !== "production" && !e && (o !== void 0 && le(
    'watch() "immediate" option is only respected when using the watch(source, callback, options?) signature.'
  ), r !== void 0 && le(
    'watch() "deep" option is only respected when using the watch(source, callback, options?) signature.'
  ), s !== void 0 && le(
    'watch() "once" option is only respected when using the watch(source, callback, options?) signature.'
  ));
  const l = ft({}, n);
  process.env.NODE_ENV !== "production" && (l.onWarn = le);
  const a = e && o || !e && i !== "post";
  let c;
  if (Ui) {
    if (i === "sync") {
      const p = jx();
      c = p.__watcherHandles || (p.__watcherHandles = []);
    } else if (!a) {
      const p = () => {
      };
      return p.stop = bt, p.resume = bt, p.pause = bt, p;
    }
  }
  const d = Ot;
  l.call = (p, h, m) => Un(p, d, h, m);
  let u = !1;
  i === "post" ? l.scheduler = (p) => {
    Vt(p, d && d.suspense);
  } : i !== "sync" && (u = !0, l.scheduler = (p, h) => {
    h ? p() : ma(p);
  }), l.augmentJob = (p) => {
    e && (p.flags |= 4), u && (p.flags |= 2, d && (p.id = d.uid, p.i = d));
  };
  const f = Ov(t, e, l);
  return Ui && (c ? c.push(f) : a && f()), f;
}
function Hx(t, e, n) {
  const o = this.proxy, r = et(t) ? t.includes(".") ? Tm(o, t) : () => o[t] : t.bind(o, o);
  let i;
  Ce(e) ? i = e : (i = e.handler, n = e);
  const s = hs(this), l = Jd(r, i.bind(o), n);
  return s(), l;
}
function Tm(t, e) {
  const n = e.split(".");
  return () => {
    let o = t;
    for (let r = 0; r < n.length && o; r++)
      o = o[n[r]];
    return o;
  };
}
const Ux = (t, e) => e === "modelValue" || e === "model-value" ? t.modelModifiers : t[`${e}Modifiers`] || t[`${Sn(e)}Modifiers`] || t[`${Lo(e)}Modifiers`];
function Wx(t, e, ...n) {
  if (t.isUnmounted) return;
  const o = t.vnode.props || He;
  if (process.env.NODE_ENV !== "production") {
    const {
      emitsOptions: d,
      propsOptions: [u]
    } = t;
    if (d)
      if (!(e in d))
        (!u || !(Zo(Sn(e)) in u)) && le(
          `Component emitted event "${e}" but it is neither declared in the emits option nor as an "${Zo(Sn(e))}" prop.`
        );
      else {
        const f = d[e];
        Ce(f) && (f(...n) || le(
          `Invalid event arguments: event validation failed for event "${e}".`
        ));
      }
  }
  let r = n;
  const i = e.startsWith("update:"), s = i && Ux(o, e.slice(7));
  if (s && (s.trim && (r = n.map((d) => et(d) ? d.trim() : d)), s.number && (r = n.map(ol))), process.env.NODE_ENV !== "production" && Gv(t, e, r), process.env.NODE_ENV !== "production") {
    const d = e.toLowerCase();
    d !== e && o[Zo(d)] && le(
      `Event "${d}" is emitted in component ${xa(
        t,
        t.type
      )} but the handler is registered for "${e}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${Lo(
        e
      )}" instead of "${e}".`
    );
  }
  let l, a = o[l = Zo(e)] || // also try camelCase event handler (#2249)
  o[l = Zo(Sn(e))];
  !a && i && (a = o[l = Zo(Lo(e))]), a && Un(
    a,
    t,
    6,
    r
  );
  const c = o[l + "Once"];
  if (c) {
    if (!t.emitted)
      t.emitted = {};
    else if (t.emitted[l])
      return;
    t.emitted[l] = !0, Un(
      c,
      t,
      6,
      r
    );
  }
}
const qx = /* @__PURE__ */ new WeakMap();
function Nm(t, e, n = !1) {
  const o = n ? qx : e.emitsCache, r = o.get(t);
  if (r !== void 0)
    return r;
  const i = t.emits;
  let s = {}, l = !1;
  if (!Ce(t)) {
    const a = (c) => {
      const d = Nm(c, e, !0);
      d && (l = !0, ft(s, d));
    };
    !n && e.mixins.length && e.mixins.forEach(a), t.extends && a(t.extends), t.mixins && t.mixins.forEach(a);
  }
  return !i && !l ? (Fe(t) && o.set(t, null), null) : (ve(i) ? i.forEach((a) => s[a] = null) : ft(s, i), Fe(t) && o.set(t, s), s);
}
function ba(t, e) {
  return !t || !as(e) ? !1 : (e = e.slice(2).replace(/Once$/, ""), $e(t, e[0].toLowerCase() + e.slice(1)) || $e(t, Lo(e)) || $e(t, e));
}
let Bc = !1;
function pl() {
  Bc = !0;
}
function vf(t) {
  const {
    type: e,
    vnode: n,
    proxy: o,
    withProxy: r,
    propsOptions: [i],
    slots: s,
    attrs: l,
    emit: a,
    render: c,
    renderCache: d,
    props: u,
    data: f,
    setupState: p,
    ctx: h,
    inheritAttrs: m
  } = t, b = cl(t);
  let v, w;
  process.env.NODE_ENV !== "production" && (Bc = !1);
  try {
    if (n.shapeFlag & 4) {
      const x = r || o, A = process.env.NODE_ENV !== "production" && p.__isScriptSetup ? new Proxy(x, {
        get(S, I, _) {
          return le(
            `Property '${String(
              I
            )}' was accessed via 'this'. Avoid using 'this' in templates.`
          ), Reflect.get(S, I, _);
        }
      }) : x;
      v = vn(
        c.call(
          A,
          x,
          d,
          process.env.NODE_ENV !== "production" ? Vn(u) : u,
          p,
          f,
          h
        )
      ), w = l;
    } else {
      const x = e;
      process.env.NODE_ENV !== "production" && l === u && pl(), v = vn(
        x.length > 1 ? x(
          process.env.NODE_ENV !== "production" ? Vn(u) : u,
          process.env.NODE_ENV !== "production" ? {
            get attrs() {
              return pl(), Vn(l);
            },
            slots: s,
            emit: a
          } : { attrs: l, slots: s, emit: a }
        ) : x(
          process.env.NODE_ENV !== "production" ? Vn(u) : u,
          null
        )
      ), w = e.props ? l : Kx(l);
    }
  } catch (x) {
    Ni.length = 0, us(x, t, 1), v = Z(on);
  }
  let C = v, T;
  if (process.env.NODE_ENV !== "production" && v.patchFlag > 0 && v.patchFlag & 2048 && ([C, T] = Om(v)), w && m !== !1) {
    const x = Object.keys(w), { shapeFlag: A } = C;
    if (x.length) {
      if (A & 7)
        i && x.some(tl) && (w = Gx(
          w,
          i
        )), C = Vo(C, w, !1, !0);
      else if (process.env.NODE_ENV !== "production" && !Bc && C.type !== on) {
        const S = Object.keys(l), I = [], _ = [];
        for (let D = 0, P = S.length; D < P; D++) {
          const U = S[D];
          as(U) ? tl(U) || I.push(U[2].toLowerCase() + U.slice(3)) : _.push(U);
        }
        _.length && le(
          `Extraneous non-props attributes (${_.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`
        ), I.length && le(
          `Extraneous non-emits event listeners (${I.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`
        );
      }
    }
  }
  return n.dirs && (process.env.NODE_ENV !== "production" && !xf(C) && le(
    "Runtime directive used on component with non-element root node. The directives will not function as intended."
  ), C = Vo(C, null, !1, !0), C.dirs = C.dirs ? C.dirs.concat(n.dirs) : n.dirs), n.transition && (process.env.NODE_ENV !== "production" && !xf(C) && le(
    "Component inside <Transition> renders non-element root node that cannot be animated."
  ), Hd(C, n.transition)), process.env.NODE_ENV !== "production" && T ? T(C) : v = C, cl(b), v;
}
const Om = (t) => {
  const e = t.children, n = t.dynamicChildren, o = Xd(e, !1);
  if (o) {
    if (process.env.NODE_ENV !== "production" && o.patchFlag > 0 && o.patchFlag & 2048)
      return Om(o);
  } else return [t, void 0];
  const r = e.indexOf(o), i = n ? n.indexOf(o) : -1, s = (l) => {
    e[r] = l, n && (i > -1 ? n[i] = l : l.patchFlag > 0 && (t.dynamicChildren = [...n, l]));
  };
  return [vn(o), s];
};
function Xd(t, e = !0) {
  let n;
  for (let o = 0; o < t.length; o++) {
    const r = t[o];
    if (Wr(r)) {
      if (r.type !== on || r.children === "v-if") {
        if (n)
          return;
        if (n = r, process.env.NODE_ENV !== "production" && e && n.patchFlag > 0 && n.patchFlag & 2048)
          return Xd(n.children);
      }
    } else
      return;
  }
  return n;
}
const Kx = (t) => {
  let e;
  for (const n in t)
    (n === "class" || n === "style" || as(n)) && ((e || (e = {}))[n] = t[n]);
  return e;
}, Gx = (t, e) => {
  const n = {};
  for (const o in t)
    (!tl(o) || !(o.slice(9) in e)) && (n[o] = t[o]);
  return n;
}, xf = (t) => t.shapeFlag & 7 || t.type === on;
function Jx(t, e, n) {
  const { props: o, children: r, component: i } = t, { props: s, children: l, patchFlag: a } = e, c = i.emitsOptions;
  if (process.env.NODE_ENV !== "production" && (r || l) && wn || e.dirs || e.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return o ? wf(o, s, c) : !!s;
    if (a & 8) {
      const d = e.dynamicProps;
      for (let u = 0; u < d.length; u++) {
        const f = d[u];
        if (s[f] !== o[f] && !ba(c, f))
          return !0;
      }
    }
  } else
    return (r || l) && (!l || !l.$stable) ? !0 : o === s ? !1 : o ? s ? wf(o, s, c) : !0 : !!s;
  return !1;
}
function wf(t, e, n) {
  const o = Object.keys(e);
  if (o.length !== Object.keys(t).length)
    return !0;
  for (let r = 0; r < o.length; r++) {
    const i = o[r];
    if (e[i] !== t[i] && !ba(n, i))
      return !0;
  }
  return !1;
}
function Xx({ vnode: t, parent: e }, n) {
  for (; e; ) {
    const o = e.subTree;
    if (o.suspense && o.suspense.activeBranch === t && (o.el = t.el), o === t)
      (t = e.vnode).el = n, e = e.parent;
    else
      break;
  }
}
const Mm = (t) => t.__isSuspense;
function Yx(t, e) {
  e && e.pendingBranch ? ve(t) ? e.effects.push(...t) : e.effects.push(t) : tm(t);
}
const Ue = Symbol.for("v-fgt"), ps = Symbol.for("v-txt"), on = Symbol.for("v-cmt"), Ks = Symbol.for("v-stc"), Ni = [];
let nn = null;
function H(t = !1) {
  Ni.push(nn = t ? null : []);
}
function Qx() {
  Ni.pop(), nn = Ni[Ni.length - 1] || null;
}
let Hi = 1;
function hl(t, e = !1) {
  Hi += t, t < 0 && nn && e && (nn.hasOnce = !0);
}
function Am(t) {
  return t.dynamicChildren = Hi > 0 ? nn || Vr : null, Qx(), Hi > 0 && nn && nn.push(t), t;
}
function q(t, e, n, o, r, i) {
  return Am(
    g(
      t,
      e,
      n,
      o,
      r,
      i,
      !0
    )
  );
}
function zt(t, e, n, o, r) {
  return Am(
    Z(
      t,
      e,
      n,
      o,
      r,
      !0
    )
  );
}
function Wr(t) {
  return t ? t.__v_isVNode === !0 : !1;
}
function ii(t, e) {
  if (process.env.NODE_ENV !== "production" && e.shapeFlag & 6 && t.component) {
    const n = Us.get(e.type);
    if (n && n.has(t.component))
      return t.shapeFlag &= -257, e.shapeFlag &= -513, !1;
  }
  return t.type === e.type && t.key === e.key;
}
const Zx = (...t) => Im(
  ...t
), _m = ({ key: t }) => t ?? null, Gs = ({
  ref: t,
  ref_key: e,
  ref_for: n
}) => (typeof t == "number" && (t = "" + t), t != null ? et(t) || ut(t) || Ce(t) ? { i: jt, r: t, k: e, f: !!n } : t : null);
function g(t, e = null, n = null, o = 0, r = null, i = t === Ue ? 0 : 1, s = !1, l = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t,
    props: e,
    key: e && _m(e),
    ref: e && Gs(e),
    scopeId: lm,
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
    shapeFlag: i,
    patchFlag: o,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: jt
  };
  return l ? (Yd(a, n), i & 128 && t.normalize(a)) : n && (a.shapeFlag |= et(n) ? 8 : 16), process.env.NODE_ENV !== "production" && a.key !== a.key && le("VNode created with invalid key (NaN). VNode type:", a.type), Hi > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  nn && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && nn.push(a), a;
}
const Z = process.env.NODE_ENV !== "production" ? Zx : Im;
function Im(t, e = null, n = null, o = 0, r = null, i = !1) {
  if ((!t || t === cx) && (process.env.NODE_ENV !== "production" && !t && le(`Invalid vnode type when creating vnode: ${t}.`), t = on), Wr(t)) {
    const l = Vo(
      t,
      e,
      !0
      /* mergeRef: true */
    );
    return n && Yd(l, n), Hi > 0 && !i && nn && (l.shapeFlag & 6 ? nn[nn.indexOf(t)] = l : nn.push(l)), l.patchFlag = -2, l;
  }
  if (Lm(t) && (t = t.__vccOpts), e) {
    e = e0(e);
    let { class: l, style: a } = e;
    l && !et(l) && (e.class = Se(l)), Fe(a) && (rl(a) && !ve(a) && (a = ft({}, a)), e.style = da(a));
  }
  const s = et(t) ? 1 : Mm(t) ? 128 : Xv(t) ? 64 : Fe(t) ? 4 : Ce(t) ? 2 : 0;
  return process.env.NODE_ENV !== "production" && s & 4 && rl(t) && (t = Te(t), le(
    "Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`.",
    `
Component that was made reactive: `,
    t
  )), g(
    t,
    e,
    n,
    o,
    r,
    s,
    i,
    !0
  );
}
function e0(t) {
  return t ? rl(t) || xm(t) ? ft({}, t) : t : null;
}
function Vo(t, e, n = !1, o = !1) {
  const { props: r, ref: i, patchFlag: s, children: l, transition: a } = t, c = e ? t0(r || {}, e) : r, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t.type,
    props: c,
    key: c && _m(c),
    ref: e && e.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? ve(i) ? i.concat(Gs(e)) : [i, Gs(e)] : Gs(e)
    ) : i,
    scopeId: t.scopeId,
    slotScopeIds: t.slotScopeIds,
    children: process.env.NODE_ENV !== "production" && s === -1 && ve(l) ? l.map(Dm) : l,
    target: t.target,
    targetStart: t.targetStart,
    targetAnchor: t.targetAnchor,
    staticCount: t.staticCount,
    shapeFlag: t.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: e && t.type !== Ue ? s === -1 ? 16 : s | 16 : s,
    dynamicProps: t.dynamicProps,
    dynamicChildren: t.dynamicChildren,
    appContext: t.appContext,
    dirs: t.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: t.component,
    suspense: t.suspense,
    ssContent: t.ssContent && Vo(t.ssContent),
    ssFallback: t.ssFallback && Vo(t.ssFallback),
    placeholder: t.placeholder,
    el: t.el,
    anchor: t.anchor,
    ctx: t.ctx,
    ce: t.ce
  };
  return a && o && Hd(
    d,
    a.clone(d)
  ), d;
}
function Dm(t) {
  const e = Vo(t);
  return ve(t.children) && (e.children = t.children.map(Dm)), e;
}
function eo(t = " ", e = 0) {
  return Z(ps, null, t, e);
}
function fe(t = "", e = !1) {
  return e ? (H(), zt(on, null, t)) : Z(on, null, t);
}
function vn(t) {
  return t == null || typeof t == "boolean" ? Z(on) : ve(t) ? Z(
    Ue,
    null,
    // #3666, avoid reference pollution when reusing vnode
    t.slice()
  ) : Wr(t) ? ko(t) : Z(ps, null, String(t));
}
function ko(t) {
  return t.el === null && t.patchFlag !== -1 || t.memo ? t : Vo(t);
}
function Yd(t, e) {
  let n = 0;
  const { shapeFlag: o } = t;
  if (e == null)
    e = null;
  else if (ve(e))
    n = 16;
  else if (typeof e == "object")
    if (o & 65) {
      const r = e.default;
      r && (r._c && (r._d = !1), Yd(t, r()), r._c && (r._d = !0));
      return;
    } else {
      n = 32;
      const r = e._;
      !r && !xm(e) ? e._ctx = jt : r === 3 && jt && (jt.slots._ === 1 ? e._ = 1 : (e._ = 2, t.patchFlag |= 1024));
    }
  else Ce(e) ? (e = { default: e, _ctx: jt }, n = 32) : (e = String(e), o & 64 ? (n = 16, e = [eo(e)]) : n = 8);
  t.children = e, t.shapeFlag |= n;
}
function t0(...t) {
  const e = {};
  for (let n = 0; n < t.length; n++) {
    const o = t[n];
    for (const r in o)
      if (r === "class")
        e.class !== o.class && (e.class = Se([e.class, o.class]));
      else if (r === "style")
        e.style = da([e.style, o.style]);
      else if (as(r)) {
        const i = e[r], s = o[r];
        s && i !== s && !(ve(i) && i.includes(s)) && (e[r] = i ? [].concat(i, s) : s);
      } else r !== "" && (e[r] = o[r]);
  }
  return e;
}
function An(t, e, n, o = null) {
  Un(t, e, 7, [
    n,
    o
  ]);
}
const n0 = bm();
let o0 = 0;
function r0(t, e, n) {
  const o = t.type, r = (e ? e.appContext : t.appContext) || n0, i = {
    uid: o0++,
    vnode: t,
    type: o,
    parent: e,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new ev(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: e ? e.provides : Object.create(r.provides),
    ids: e ? e.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: km(o, r),
    emitsOptions: Nm(o, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: He,
    // inheritAttrs
    inheritAttrs: o.inheritAttrs,
    // state
    ctx: He,
    data: He,
    props: He,
    attrs: He,
    slots: He,
    refs: He,
    setupState: He,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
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
  return process.env.NODE_ENV !== "production" ? i.ctx = dx(i) : i.ctx = { _: i }, i.root = e ? e.root : i, i.emit = Wx.bind(null, i), t.ce && t.ce(i), i;
}
let Ot = null;
const ya = () => Ot || jt;
let ml, Hc;
{
  const t = ds(), e = (n, o) => {
    let r;
    return (r = t[n]) || (r = t[n] = []), r.push(o), (i) => {
      r.length > 1 ? r.forEach((s) => s(i)) : r[0](i);
    };
  };
  ml = e(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ot = n
  ), Hc = e(
    "__VUE_SSR_SETTERS__",
    (n) => Ui = n
  );
}
const hs = (t) => {
  const e = Ot;
  return ml(t), t.scope.on(), () => {
    t.scope.off(), ml(e);
  };
}, kf = () => {
  Ot && Ot.scope.off(), ml(null);
}, i0 = /* @__PURE__ */ po("slot,component");
function Uc(t, { isNativeTag: e }) {
  (i0(t) || e(t)) && le(
    "Do not use built-in or reserved HTML elements as component id: " + t
  );
}
function Rm(t) {
  return t.vnode.shapeFlag & 4;
}
let Ui = !1;
function s0(t, e = !1, n = !1) {
  e && Hc(e);
  const { props: o, children: r } = t.vnode, i = Rm(t);
  kx(t, o, i, e), Ix(t, r, n || e);
  const s = i ? l0(t, e) : void 0;
  return e && Hc(!1), s;
}
function l0(t, e) {
  var n;
  const o = t.type;
  if (process.env.NODE_ENV !== "production") {
    if (o.name && Uc(o.name, t.appContext.config), o.components) {
      const i = Object.keys(o.components);
      for (let s = 0; s < i.length; s++)
        Uc(i[s], t.appContext.config);
    }
    if (o.directives) {
      const i = Object.keys(o.directives);
      for (let s = 0; s < i.length; s++)
        am(i[s]);
    }
    o.compilerOptions && a0() && le(
      '"compilerOptions" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.'
    );
  }
  t.accessCache = /* @__PURE__ */ Object.create(null), t.proxy = new Proxy(t.ctx, hm), process.env.NODE_ENV !== "production" && ux(t);
  const { setup: r } = o;
  if (r) {
    Tn();
    const i = t.setupContext = r.length > 1 ? d0(t) : null, s = hs(t), l = Zr(
      r,
      t,
      0,
      [
        process.env.NODE_ENV !== "production" ? Vn(t.props) : t.props,
        i
      ]
    ), a = _d(l);
    if (Nn(), s(), (a || t.sp) && !zi(t) && fm(t), a) {
      if (l.then(kf, kf), e)
        return l.then((c) => {
          Ef(t, c, e);
        }).catch((c) => {
          us(c, t, 0);
        });
      if (t.asyncDep = l, process.env.NODE_ENV !== "production" && !t.suspense) {
        const c = (n = o.name) != null ? n : "Anonymous";
        le(
          `Component <${c}>: setup function returned a promise, but no <Suspense> boundary was found in the parent component tree. A component with async setup() must be nested in a <Suspense> in order to be rendered.`
        );
      }
    } else
      Ef(t, l, e);
  } else
    Pm(t, e);
}
function Ef(t, e, n) {
  Ce(e) ? t.type.__ssrInlineRender ? t.ssrRender = e : t.render = e : Fe(e) ? (process.env.NODE_ENV !== "production" && Wr(e) && le(
    "setup() should not return VNodes directly - return a render function instead."
  ), process.env.NODE_ENV !== "production" && (t.devtoolsRawSetupState = e), t.setupState = Yh(e), process.env.NODE_ENV !== "production" && fx(t)) : process.env.NODE_ENV !== "production" && e !== void 0 && le(
    `setup() should return an object. Received: ${e === null ? "null" : typeof e}`
  ), Pm(t, n);
}
const a0 = () => !0;
function Pm(t, e, n) {
  const o = t.type;
  t.render || (t.render = o.render || bt);
  {
    const r = hs(t);
    Tn();
    try {
      hx(t);
    } finally {
      Nn(), r();
    }
  }
  process.env.NODE_ENV !== "production" && !o.render && t.render === bt && !e && (o.template ? le(
    'Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias "vue" to "vue/dist/vue.esm-bundler.js".'
  ) : le("Component is missing template or render function: ", o));
}
const Sf = process.env.NODE_ENV !== "production" ? {
  get(t, e) {
    return pl(), gt(t, "get", ""), t[e];
  },
  set() {
    return le("setupContext.attrs is readonly."), !1;
  },
  deleteProperty() {
    return le("setupContext.attrs is readonly."), !1;
  }
} : {
  get(t, e) {
    return gt(t, "get", ""), t[e];
  }
};
function c0(t) {
  return new Proxy(t.slots, {
    get(e, n) {
      return gt(t, "get", "$slots"), e[n];
    }
  });
}
function d0(t) {
  const e = (n) => {
    if (process.env.NODE_ENV !== "production" && (t.exposed && le("expose() should be called only once per setup()."), n != null)) {
      let o = typeof n;
      o === "object" && (ve(n) ? o = "array" : ut(n) && (o = "ref")), o !== "object" && le(
        `expose() should be passed a plain object, received ${o}.`
      );
    }
    t.exposed = n || {};
  };
  if (process.env.NODE_ENV !== "production") {
    let n, o;
    return Object.freeze({
      get attrs() {
        return n || (n = new Proxy(t.attrs, Sf));
      },
      get slots() {
        return o || (o = c0(t));
      },
      get emit() {
        return (r, ...i) => t.emit(r, ...i);
      },
      expose: e
    });
  } else
    return {
      attrs: new Proxy(t.attrs, Sf),
      slots: t.slots,
      emit: t.emit,
      expose: e
    };
}
function va(t) {
  return t.exposed ? t.exposeProxy || (t.exposeProxy = new Proxy(Yh(Jh(t.exposed)), {
    get(e, n) {
      if (n in e)
        return e[n];
      if (n in fr)
        return fr[n](t);
    },
    has(e, n) {
      return n in e || n in fr;
    }
  })) : t.proxy;
}
const u0 = /(?:^|[-_])\w/g, f0 = (t) => t.replace(u0, (e) => e.toUpperCase()).replace(/[-_]/g, "");
function $m(t, e = !0) {
  return Ce(t) ? t.displayName || t.name : t.name || e && t.__name;
}
function xa(t, e, n = !1) {
  let o = $m(e);
  if (!o && e.__file) {
    const r = e.__file.match(/([^/\\]+)\.\w+$/);
    r && (o = r[1]);
  }
  if (!o && t && t.parent) {
    const r = (i) => {
      for (const s in i)
        if (i[s] === e)
          return s;
    };
    o = r(
      t.components || t.parent.type.components
    ) || r(t.appContext.components);
  }
  return o ? f0(o) : n ? "App" : "Anonymous";
}
function Lm(t) {
  return Ce(t) && "__vccOpts" in t;
}
const qe = (t, e) => {
  const n = Tv(t, e, Ui);
  if (process.env.NODE_ENV !== "production") {
    const o = ya();
    o && o.appContext.config.warnRecursiveComputed && (n._warnRecursive = !0);
  }
  return n;
};
function gl(t, e, n) {
  try {
    hl(-1);
    const o = arguments.length;
    return o === 2 ? Fe(e) && !ve(e) ? Wr(e) ? Z(t, null, [e]) : Z(t, e) : Z(t, null, e) : (o > 3 ? n = Array.prototype.slice.call(arguments, 2) : o === 3 && Wr(n) && (n = [n]), Z(t, e, n));
  } finally {
    hl(1);
  }
}
function p0() {
  if (process.env.NODE_ENV === "production" || typeof window > "u")
    return;
  const t = { style: "color:#3ba776" }, e = { style: "color:#1677ff" }, n = { style: "color:#f5222d" }, o = { style: "color:#eb2f96" }, r = {
    __vue_custom_formatter: !0,
    header(u) {
      if (!Fe(u))
        return null;
      if (u.__isVue)
        return ["div", t, "VueInstance"];
      if (ut(u)) {
        Tn();
        const f = u.value;
        return Nn(), [
          "div",
          {},
          ["span", t, d(u)],
          "<",
          l(f),
          ">"
        ];
      } else {
        if (cr(u))
          return [
            "div",
            {},
            ["span", t, Bt(u) ? "ShallowReactive" : "Reactive"],
            "<",
            l(u),
            `>${Hn(u) ? " (readonly)" : ""}`
          ];
        if (Hn(u))
          return [
            "div",
            {},
            ["span", t, Bt(u) ? "ShallowReadonly" : "Readonly"],
            "<",
            l(u),
            ">"
          ];
      }
      return null;
    },
    hasBody(u) {
      return u && u.__isVue;
    },
    body(u) {
      if (u && u.__isVue)
        return [
          "div",
          {},
          ...i(u.$)
        ];
    }
  };
  function i(u) {
    const f = [];
    u.type.props && u.props && f.push(s("props", Te(u.props))), u.setupState !== He && f.push(s("setup", u.setupState)), u.data !== He && f.push(s("data", Te(u.data)));
    const p = a(u, "computed");
    p && f.push(s("computed", p));
    const h = a(u, "inject");
    return h && f.push(s("injected", h)), f.push([
      "div",
      {},
      [
        "span",
        {
          style: o.style + ";opacity:0.66"
        },
        "$ (internal): "
      ],
      ["object", { object: u }]
    ]), f;
  }
  function s(u, f) {
    return f = ft({}, f), Object.keys(f).length ? [
      "div",
      { style: "line-height:1.25em;margin-bottom:0.6em" },
      [
        "div",
        {
          style: "color:#476582"
        },
        u
      ],
      [
        "div",
        {
          style: "padding-left:1.25em"
        },
        ...Object.keys(f).map((p) => [
          "div",
          {},
          ["span", o, p + ": "],
          l(f[p], !1)
        ])
      ]
    ] : ["span", {}];
  }
  function l(u, f = !0) {
    return typeof u == "number" ? ["span", e, u] : typeof u == "string" ? ["span", n, JSON.stringify(u)] : typeof u == "boolean" ? ["span", o, u] : Fe(u) ? ["object", { object: f ? Te(u) : u }] : ["span", n, String(u)];
  }
  function a(u, f) {
    const p = u.type;
    if (Ce(p))
      return;
    const h = {};
    for (const m in u.ctx)
      c(p, m, f) && (h[m] = u.ctx[m]);
    return h;
  }
  function c(u, f, p) {
    const h = u[p];
    if (ve(h) && h.includes(f) || Fe(h) && f in h || u.extends && c(u.extends, f, p) || u.mixins && u.mixins.some((m) => c(m, f, p)))
      return !0;
  }
  function d(u) {
    return Bt(u) ? "ShallowRef" : u.effect ? "ComputedRef" : "Ref";
  }
  window.devtoolsFormatters ? window.devtoolsFormatters.push(r) : window.devtoolsFormatters = [r];
}
const Cf = "3.5.22", jn = process.env.NODE_ENV !== "production" ? le : bt;
process.env.NODE_ENV;
process.env.NODE_ENV;
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Wc;
const zf = typeof window < "u" && window.trustedTypes;
if (zf)
  try {
    Wc = /* @__PURE__ */ zf.createPolicy("vue", {
      createHTML: (t) => t
    });
  } catch (t) {
    process.env.NODE_ENV !== "production" && jn(`Error creating trusted types policy: ${t}`);
  }
const Vm = Wc ? (t) => Wc.createHTML(t) : (t) => t, h0 = "http://www.w3.org/2000/svg", m0 = "http://www.w3.org/1998/Math/MathML", oo = typeof document < "u" ? document : null, Tf = oo && /* @__PURE__ */ oo.createElement("template"), g0 = {
  insert: (t, e, n) => {
    e.insertBefore(t, n || null);
  },
  remove: (t) => {
    const e = t.parentNode;
    e && e.removeChild(t);
  },
  createElement: (t, e, n, o) => {
    const r = e === "svg" ? oo.createElementNS(h0, t) : e === "mathml" ? oo.createElementNS(m0, t) : n ? oo.createElement(t, { is: n }) : oo.createElement(t);
    return t === "select" && o && o.multiple != null && r.setAttribute("multiple", o.multiple), r;
  },
  createText: (t) => oo.createTextNode(t),
  createComment: (t) => oo.createComment(t),
  setText: (t, e) => {
    t.nodeValue = e;
  },
  setElementText: (t, e) => {
    t.textContent = e;
  },
  parentNode: (t) => t.parentNode,
  nextSibling: (t) => t.nextSibling,
  querySelector: (t) => oo.querySelector(t),
  setScopeId(t, e) {
    t.setAttribute(e, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(t, e, n, o, r, i) {
    const s = n ? n.previousSibling : e.lastChild;
    if (r && (r === i || r.nextSibling))
      for (; e.insertBefore(r.cloneNode(!0), n), !(r === i || !(r = r.nextSibling)); )
        ;
    else {
      Tf.innerHTML = Vm(
        o === "svg" ? `<svg>${t}</svg>` : o === "mathml" ? `<math>${t}</math>` : t
      );
      const l = Tf.content;
      if (o === "svg" || o === "mathml") {
        const a = l.firstChild;
        for (; a.firstChild; )
          l.appendChild(a.firstChild);
        l.removeChild(a);
      }
      e.insertBefore(l, n);
    }
    return [
      // first
      s ? s.nextSibling : e.firstChild,
      // last
      n ? n.previousSibling : e.lastChild
    ];
  }
}, b0 = Symbol("_vtc");
function y0(t, e, n) {
  const o = t[b0];
  o && (e = (e ? [e, ...o] : [...o]).join(" ")), e == null ? t.removeAttribute("class") : n ? t.setAttribute("class", e) : t.className = e;
}
const bl = Symbol("_vod"), Fm = Symbol("_vsh"), yl = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(t, { value: e }, { transition: n }) {
    t[bl] = t.style.display === "none" ? "" : t.style.display, n && e ? n.beforeEnter(t) : si(t, e);
  },
  mounted(t, { value: e }, { transition: n }) {
    n && e && n.enter(t);
  },
  updated(t, { value: e, oldValue: n }, { transition: o }) {
    !e != !n && (o ? e ? (o.beforeEnter(t), si(t, !0), o.enter(t)) : o.leave(t, () => {
      si(t, !1);
    }) : si(t, e));
  },
  beforeUnmount(t, { value: e }) {
    si(t, e);
  }
};
function si(t, e) {
  t.style.display = e ? t[bl] : "none", t[Fm] = !e;
}
const v0 = Symbol(process.env.NODE_ENV !== "production" ? "CSS_VAR_TEXT" : ""), x0 = /(?:^|;)\s*display\s*:/;
function w0(t, e, n) {
  const o = t.style, r = et(n);
  let i = !1;
  if (n && !r) {
    if (e)
      if (et(e))
        for (const s of e.split(";")) {
          const l = s.slice(0, s.indexOf(":")).trim();
          n[l] == null && Js(o, l, "");
        }
      else
        for (const s in e)
          n[s] == null && Js(o, s, "");
    for (const s in n)
      s === "display" && (i = !0), Js(o, s, n[s]);
  } else if (r) {
    if (e !== n) {
      const s = o[v0];
      s && (n += ";" + s), o.cssText = n, i = x0.test(n);
    }
  } else e && t.removeAttribute("style");
  bl in t && (t[bl] = i ? o.display : "", t[Fm] && (o.display = "none"));
}
const k0 = /[^\\];\s*$/, Nf = /\s*!important$/;
function Js(t, e, n) {
  if (ve(n))
    n.forEach((o) => Js(t, e, o));
  else if (n == null && (n = ""), process.env.NODE_ENV !== "production" && k0.test(n) && jn(
    `Unexpected semicolon at the end of '${e}' style value: '${n}'`
  ), e.startsWith("--"))
    t.setProperty(e, n);
  else {
    const o = E0(t, e);
    Nf.test(n) ? t.setProperty(
      Lo(o),
      n.replace(Nf, ""),
      "important"
    ) : t[o] = n;
  }
}
const Of = ["Webkit", "Moz", "ms"], Ga = {};
function E0(t, e) {
  const n = Ga[e];
  if (n)
    return n;
  let o = Sn(e);
  if (o !== "filter" && o in t)
    return Ga[e] = o;
  o = ca(o);
  for (let r = 0; r < Of.length; r++) {
    const i = Of[r] + o;
    if (i in t)
      return Ga[e] = i;
  }
  return e;
}
const Mf = "http://www.w3.org/1999/xlink";
function Af(t, e, n, o, r, i = Qy(e)) {
  o && e.startsWith("xlink:") ? n == null ? t.removeAttributeNS(Mf, e.slice(6, e.length)) : t.setAttributeNS(Mf, e, n) : n == null || i && !Mh(n) ? t.removeAttribute(e) : t.setAttribute(
    e,
    i ? "" : Bn(n) ? String(n) : n
  );
}
function _f(t, e, n, o, r) {
  if (e === "innerHTML" || e === "textContent") {
    n != null && (t[e] = e === "innerHTML" ? Vm(n) : n);
    return;
  }
  const i = t.tagName;
  if (e === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const l = i === "OPTION" ? t.getAttribute("value") || "" : t.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      t.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== a || !("_value" in t)) && (t.value = a), n == null && t.removeAttribute(e), t._value = n;
    return;
  }
  let s = !1;
  if (n === "" || n == null) {
    const l = typeof t[e];
    l === "boolean" ? n = Mh(n) : n == null && l === "string" ? (n = "", s = !0) : l === "number" && (n = 0, s = !0);
  }
  try {
    t[e] = n;
  } catch (l) {
    process.env.NODE_ENV !== "production" && !s && jn(
      `Failed setting prop "${e}" on <${i.toLowerCase()}>: value ${n} is invalid.`,
      l
    );
  }
  s && t.removeAttribute(r || e);
}
function lo(t, e, n, o) {
  t.addEventListener(e, n, o);
}
function S0(t, e, n, o) {
  t.removeEventListener(e, n, o);
}
const If = Symbol("_vei");
function C0(t, e, n, o, r = null) {
  const i = t[If] || (t[If] = {}), s = i[e];
  if (o && s)
    s.value = process.env.NODE_ENV !== "production" ? Rf(o, e) : o;
  else {
    const [l, a] = z0(e);
    if (o) {
      const c = i[e] = O0(
        process.env.NODE_ENV !== "production" ? Rf(o, e) : o,
        r
      );
      lo(t, l, c, a);
    } else s && (S0(t, l, s, a), i[e] = void 0);
  }
}
const Df = /(?:Once|Passive|Capture)$/;
function z0(t) {
  let e;
  if (Df.test(t)) {
    e = {};
    let o;
    for (; o = t.match(Df); )
      t = t.slice(0, t.length - o[0].length), e[o[0].toLowerCase()] = !0;
  }
  return [t[2] === ":" ? t.slice(3) : Lo(t.slice(2)), e];
}
let Ja = 0;
const T0 = /* @__PURE__ */ Promise.resolve(), N0 = () => Ja || (T0.then(() => Ja = 0), Ja = Date.now());
function O0(t, e) {
  const n = (o) => {
    if (!o._vts)
      o._vts = Date.now();
    else if (o._vts <= n.attached)
      return;
    Un(
      M0(o, n.value),
      e,
      5,
      [o]
    );
  };
  return n.value = t, n.attached = N0(), n;
}
function Rf(t, e) {
  return Ce(t) || ve(t) ? t : (jn(
    `Wrong type passed as event handler to ${e} - did you forget @ or : in front of your prop?
Expected function or array of functions, received type ${typeof t}.`
  ), bt);
}
function M0(t, e) {
  if (ve(e)) {
    const n = t.stopImmediatePropagation;
    return t.stopImmediatePropagation = () => {
      n.call(t), t._stopped = !0;
    }, e.map(
      (o) => (r) => !r._stopped && o && o(r)
    );
  } else
    return e;
}
const Pf = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // lowercase letter
t.charCodeAt(2) > 96 && t.charCodeAt(2) < 123, A0 = (t, e, n, o, r, i) => {
  const s = r === "svg";
  e === "class" ? y0(t, o, s) : e === "style" ? w0(t, n, o) : as(e) ? tl(e) || C0(t, e, n, o, i) : (e[0] === "." ? (e = e.slice(1), !0) : e[0] === "^" ? (e = e.slice(1), !1) : _0(t, e, o, s)) ? (_f(t, e, o), !t.tagName.includes("-") && (e === "value" || e === "checked" || e === "selected") && Af(t, e, o, s, i, e !== "value")) : /* #11081 force set props for possible async custom element */ t._isVueCE && (/[A-Z]/.test(e) || !et(o)) ? _f(t, Sn(e), o, i, e) : (e === "true-value" ? t._trueValue = o : e === "false-value" && (t._falseValue = o), Af(t, e, o, s));
};
function _0(t, e, n, o) {
  if (o)
    return !!(e === "innerHTML" || e === "textContent" || e in t && Pf(e) && Ce(n));
  if (e === "spellcheck" || e === "draggable" || e === "translate" || e === "autocorrect" || e === "form" || e === "list" && t.tagName === "INPUT" || e === "type" && t.tagName === "TEXTAREA")
    return !1;
  if (e === "width" || e === "height") {
    const r = t.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Pf(e) && et(n) ? !1 : e in t;
}
const Fo = (t) => {
  const e = t.props["onUpdate:modelValue"] || !1;
  return ve(e) ? (n) => _r(e, n) : e;
};
function I0(t) {
  t.target.composing = !0;
}
function $f(t) {
  const e = t.target;
  e.composing && (e.composing = !1, e.dispatchEvent(new Event("input")));
}
const hn = Symbol("_assign"), ao = {
  created(t, { modifiers: { lazy: e, trim: n, number: o } }, r) {
    t[hn] = Fo(r);
    const i = o || r.props && r.props.type === "number";
    lo(t, e ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let l = t.value;
      n && (l = l.trim()), i && (l = ol(l)), t[hn](l);
    }), n && lo(t, "change", () => {
      t.value = t.value.trim();
    }), e || (lo(t, "compositionstart", I0), lo(t, "compositionend", $f), lo(t, "change", $f));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(t, { value: e }) {
    t.value = e ?? "";
  },
  beforeUpdate(t, { value: e, oldValue: n, modifiers: { lazy: o, trim: r, number: i } }, s) {
    if (t[hn] = Fo(s), t.composing) return;
    const l = (i || t.type === "number") && !/^0\d/.test(t.value) ? ol(t.value) : t.value, a = e ?? "";
    l !== a && (document.activeElement === t && t.type !== "range" && (o && e === n || r && t.value.trim() === a) || (t.value = a));
  }
}, qc = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(t, e, n) {
    t[hn] = Fo(n), lo(t, "change", () => {
      const o = t._modelValue, r = qr(t), i = t.checked, s = t[hn];
      if (ve(o)) {
        const l = Rd(o, r), a = l !== -1;
        if (i && !a)
          s(o.concat(r));
        else if (!i && a) {
          const c = [...o];
          c.splice(l, 1), s(c);
        }
      } else if (Qr(o)) {
        const l = new Set(o);
        i ? l.add(r) : l.delete(r), s(l);
      } else
        s(jm(t, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Lf,
  beforeUpdate(t, e, n) {
    t[hn] = Fo(n), Lf(t, e, n);
  }
};
function Lf(t, { value: e, oldValue: n }, o) {
  t._modelValue = e;
  let r;
  if (ve(e))
    r = Rd(e, o.props.value) > -1;
  else if (Qr(e))
    r = e.has(o.props.value);
  else {
    if (e === n) return;
    r = vr(e, jm(t, !0));
  }
  t.checked !== r && (t.checked = r);
}
const D0 = {
  created(t, { value: e }, n) {
    t.checked = vr(e, n.props.value), t[hn] = Fo(n), lo(t, "change", () => {
      t[hn](qr(t));
    });
  },
  beforeUpdate(t, { value: e, oldValue: n }, o) {
    t[hn] = Fo(o), e !== n && (t.checked = vr(e, o.props.value));
  }
}, Kc = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(t, { value: e, modifiers: { number: n } }, o) {
    const r = Qr(e);
    lo(t, "change", () => {
      const i = Array.prototype.filter.call(t.options, (s) => s.selected).map(
        (s) => n ? ol(qr(s)) : qr(s)
      );
      t[hn](
        t.multiple ? r ? new Set(i) : i : i[0]
      ), t._assigning = !0, We(() => {
        t._assigning = !1;
      });
    }), t[hn] = Fo(o);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(t, { value: e }) {
    Vf(t, e);
  },
  beforeUpdate(t, e, n) {
    t[hn] = Fo(n);
  },
  updated(t, { value: e }) {
    t._assigning || Vf(t, e);
  }
};
function Vf(t, e) {
  const n = t.multiple, o = ve(e);
  if (n && !o && !Qr(e)) {
    process.env.NODE_ENV !== "production" && jn(
      `<select multiple v-model> expects an Array or Set value for its binding, but got ${Object.prototype.toString.call(e).slice(8, -1)}.`
    );
    return;
  }
  for (let r = 0, i = t.options.length; r < i; r++) {
    const s = t.options[r], l = qr(s);
    if (n)
      if (o) {
        const a = typeof l;
        a === "string" || a === "number" ? s.selected = e.some((c) => String(c) === String(l)) : s.selected = Rd(e, l) > -1;
      } else
        s.selected = e.has(l);
    else if (vr(qr(s), e)) {
      t.selectedIndex !== r && (t.selectedIndex = r);
      return;
    }
  }
  !n && t.selectedIndex !== -1 && (t.selectedIndex = -1);
}
function qr(t) {
  return "_value" in t ? t._value : t.value;
}
function jm(t, e) {
  const n = e ? "_trueValue" : "_falseValue";
  return n in t ? t[n] : e;
}
const R0 = ["ctrl", "shift", "alt", "meta"], P0 = {
  stop: (t) => t.stopPropagation(),
  prevent: (t) => t.preventDefault(),
  self: (t) => t.target !== t.currentTarget,
  ctrl: (t) => !t.ctrlKey,
  shift: (t) => !t.shiftKey,
  alt: (t) => !t.altKey,
  meta: (t) => !t.metaKey,
  left: (t) => "button" in t && t.button !== 0,
  middle: (t) => "button" in t && t.button !== 1,
  right: (t) => "button" in t && t.button !== 2,
  exact: (t, e) => R0.some((n) => t[`${n}Key`] && !e.includes(n))
}, je = (t, e) => {
  const n = t._withMods || (t._withMods = {}), o = e.join(".");
  return n[o] || (n[o] = (r, ...i) => {
    for (let s = 0; s < e.length; s++) {
      const l = P0[e[s]];
      if (l && l(r, e)) return;
    }
    return t(r, ...i);
  });
}, $0 = /* @__PURE__ */ ft({ patchProp: A0 }, g0);
let Ff;
function L0() {
  return Ff || (Ff = Px($0));
}
const vl = (...t) => {
  const e = L0().createApp(...t);
  process.env.NODE_ENV !== "production" && (F0(e), j0(e));
  const { mount: n } = e;
  return e.mount = (o) => {
    const r = B0(o);
    if (!r) return;
    const i = e._component;
    !Ce(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const s = n(r, !1, V0(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), s;
  }, e;
};
function V0(t) {
  if (t instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && t instanceof MathMLElement)
    return "mathml";
}
function F0(t) {
  Object.defineProperty(t.config, "isNativeTag", {
    value: (e) => Gy(e) || Jy(e) || Xy(e),
    writable: !1
  });
}
function j0(t) {
  {
    const e = t.config.isCustomElement;
    Object.defineProperty(t.config, "isCustomElement", {
      get() {
        return e;
      },
      set() {
        jn(
          "The `isCustomElement` config option is deprecated. Use `compilerOptions.isCustomElement` instead."
        );
      }
    });
    const n = t.config.compilerOptions, o = 'The `compilerOptions` config option is only respected when using a build of Vue.js that includes the runtime compiler (aka "full build"). Since you are using the runtime-only build, `compilerOptions` must be passed to `@vue/compiler-dom` in the build setup instead.\n- For vue-loader: pass it via vue-loader\'s `compilerOptions` loader option.\n- For vue-cli: see https://cli.vuejs.org/guide/webpack.html#modifying-options-of-a-loader\n- For vite: pass it via @vitejs/plugin-vue options. See https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#example-for-passing-options-to-vuecompiler-sfc';
    Object.defineProperty(t.config, "compilerOptions", {
      get() {
        return jn(o), n;
      },
      set() {
        jn(o);
      }
    });
  }
}
function B0(t) {
  if (et(t)) {
    const e = document.querySelector(t);
    return process.env.NODE_ENV !== "production" && !e && jn(
      `Failed to mount app: mount target selector "${t}" returned null.`
    ), e;
  }
  return process.env.NODE_ENV !== "production" && window.ShadowRoot && t instanceof window.ShadowRoot && t.mode === "closed" && jn(
    'mounting on a ShadowRoot with `{mode: "closed"}` may lead to unpredictable bugs'
  ), t;
}
/**
* vue v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function H0() {
  p0();
}
process.env.NODE_ENV !== "production" && H0();
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jf = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), U0 = (t) => t.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (e, n, o) => o ? o.toUpperCase() : n.toLowerCase()
), W0 = (t) => {
  const e = U0(t);
  return e.charAt(0).toUpperCase() + e.slice(1);
}, q0 = (...t) => t.filter((e, n, o) => !!e && e.trim() !== "" && o.indexOf(e) === n).join(" ").trim(), Bf = (t) => t === "";
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var li = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const K0 = ({
  name: t,
  iconNode: e,
  absoluteStrokeWidth: n,
  "absolute-stroke-width": o,
  strokeWidth: r,
  "stroke-width": i,
  size: s = li.width,
  color: l = li.stroke,
  ...a
}, { slots: c }) => gl(
  "svg",
  {
    ...li,
    ...a,
    width: s,
    height: s,
    stroke: l,
    "stroke-width": Bf(n) || Bf(o) || n === !0 || o === !0 ? Number(r || i || li["stroke-width"]) * 24 / Number(s) : r || i || li["stroke-width"],
    class: q0(
      "lucide",
      a.class,
      ...t ? [`lucide-${jf(W0(t))}-icon`, `lucide-${jf(t)}`] : ["lucide-icon"]
    )
  },
  [...e.map((d) => gl(...d)), ...c.default ? [c.default()] : []]
);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tt = (t, e) => (n, { slots: o, attrs: r }) => gl(
  K0,
  {
    ...r,
    ...n,
    iconNode: e,
    name: t
  },
  o
);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wi = tt("arrow-up-down", [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const G0 = tt("bold", [
  [
    "path",
    { d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8", key: "mg9rjx" }
  ]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qi = tt("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wa = tt("chevron-up", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gc = tt("circle-question-mark", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const J0 = tt("copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const X0 = tt("database", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y0 = tt("eye", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bm = tt("image", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q0 = tt("italic", [
  ["line", { x1: "19", x2: "10", y1: "4", y2: "4", key: "15jd3p" }],
  ["line", { x1: "14", x2: "5", y1: "20", y2: "20", key: "bu0au3" }],
  ["line", { x1: "15", x2: "9", y1: "4", y2: "20", key: "uljnxc" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Z0 = tt("link", [
  ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71", key: "1cjeqo" }],
  ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71", key: "19qd67" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const e1 = tt("list-ordered", [
  ["path", { d: "M11 5h10", key: "1cz7ny" }],
  ["path", { d: "M11 12h10", key: "1438ji" }],
  ["path", { d: "M11 19h10", key: "11t30w" }],
  ["path", { d: "M4 4h1v5", key: "10yrso" }],
  ["path", { d: "M4 9h2", key: "r1h2o0" }],
  ["path", { d: "M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02", key: "xtkcd5" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const t1 = tt("list", [
  ["path", { d: "M3 5h.01", key: "18ugdj" }],
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 19h.01", key: "noohij" }],
  ["path", { d: "M8 5h13", key: "1pao27" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 19h13", key: "m83p4d" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const n1 = tt("package", [
  [
    "path",
    {
      d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
      key: "1a0edw"
    }
  ],
  ["path", { d: "M12 22V12", key: "d0xqtd" }],
  ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
  ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hm = tt("pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pr = tt("plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Um = tt("save", [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wm = tt("settings", [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jc = tt("square-pen", [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const o1 = tt("strikethrough", [
  ["path", { d: "M16 4H9a3 3 0 0 0-2.83 4", key: "43sutm" }],
  ["path", { d: "M14 12a4 4 0 0 1 0 8H6", key: "nlfj13" }],
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _o = tt("trash-2", [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const r1 = tt("triangle-alert", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vt = tt("x", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-vue-next v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hf = tt("zoom-in", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
]), i1 = ["innerHTML"], s1 = {
  key: 0,
  class: "zcode-empty-state"
}, qm = /* @__PURE__ */ kt({
  __name: "PreviewArea",
  props: {
    cmsData: { type: Object },
    fullPageHtml: { type: String },
    onAddClick: { type: Function },
    allowDynamicContentInteraction: { type: Boolean }
  },
  setup(t, { expose: e }) {
    const n = t, o = ue(null), r = ue(null);
    let i = null, s = !1;
    const l = (a) => {
      if (n.allowDynamicContentInteraction === !1) {
        const c = a.target;
        (c.tagName === "A" || c.closest("a")) && (a.preventDefault(), a.stopPropagation());
      }
    };
    return Ke(
      () => n.fullPageHtml,
      () => {
        We(() => {
          r.value && (s = !0, i && i.disconnect(), i = new MutationObserver(() => {
            s && (s = !1, We(() => {
              window.dispatchEvent(new CustomEvent("zcode-dom-updated", {})), i && (i.disconnect(), i = null);
            }));
          }), i.observe(r.value, {
            childList: !0,
            subtree: !0,
            characterData: !0
          }));
        });
      },
      { immediate: !1 }
    ), ei(() => {
      We(() => {
        r.value && (window.dispatchEvent(new CustomEvent("zcode-dom-updated", {})), r.value.addEventListener("click", l, !0));
      });
    }), ti(() => {
      i && (i.disconnect(), i = null), r.value && r.value.removeEventListener("click", l, !0);
    }), e({
      previewArea: o
    }), (a, c) => (H(), q("div", {
      ref_key: "previewArea",
      ref: o
    }, [
      g("div", {
        ref_key: "htmlContainer",
        ref: r,
        innerHTML: t.fullPageHtml
      }, null, 8, i1),
      t.cmsData.page.length === 0 && t.onAddClick ? (H(), q("div", s1, [
        c[1] || (c[1] = g("p", null, "パーツを追加してください", -1)),
        g("button", {
          onClick: c[0] || (c[0] = (d) => t.onAddClick("page.0")),
          class: "zcode-add-btn"
        }, "+ パーツを追加")
      ])) : fe("", !0)
    ], 512));
  }
});
function Qd() {
  if (typeof window < "u" && typeof DOMParser < "u")
    return DOMParser;
  if (typeof require < "u")
    try {
      const { JSDOM: t } = require("jsdom");
      return new t().window.DOMParser;
    } catch {
      throw new Error(
        "jsdom is required for server-side rendering. Please install it: npm install jsdom"
      );
    }
  if (typeof DOMParser < "u")
    return DOMParser;
  throw new Error("DOMParser is not available in this environment");
}
function l1(t) {
  window.__zcmsShadowRoots || (window.__zcmsShadowRoots = /* @__PURE__ */ new Map());
  const e = `script-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  return window.__zcmsShadowRoots.set(e, t), `
    (function() {
      const scriptId = '${e}'
      const shadowRoot = window.__zcmsShadowRoots?.get(scriptId)
      if (!shadowRoot || !(shadowRoot instanceof ShadowRoot)) {
        return
      }

      if (shadowRoot.__zcmsJQueryExtended) {
        return
      }

      if (!shadowRoot.__zcmsEventListeners) {
        shadowRoot.__zcmsEventListeners = new Map()
      }

      shadowRoot.__zcmsSetAllowDynamicContentInteraction = function(value) {
        shadowRoot.__zcmsAllowDynamicContentInteraction = value !== false;
      };

      ;(function initAllowDynamicContentInteraction() {
        try {
          const raw = localStorage.getItem('zcode-user-settings')
          if (!raw) {
            shadowRoot.__zcmsAllowDynamicContentInteraction = false
            return
          }
          const parsed = JSON.parse(raw) || {}
          shadowRoot.__zcmsAllowDynamicContentInteraction =
            parsed?.cms?.allowDynamicContentInteraction === true
        } catch (e) {
          shadowRoot.__zcmsAllowDynamicContentInteraction = false
        }
      })();

      function extendJQuery() {
        if (typeof jQuery === 'undefined' || typeof window.jQuery === 'undefined') {
          setTimeout(extendJQuery, 50)
          return
        }

        if (shadowRoot.__zcmsJQueryExtended) {
          return
        }

        const $ = window.jQuery

        if (!$.fn.__zcmsOriginalInit) {
          $.fn.__zcmsOriginalInit = $.fn.init
        }
        const originalInit = $.fn.__zcmsOriginalInit

        $.fn.init = function(selector, context, root) {
          const result = originalInit.call(this, selector, context, root)

          if (typeof selector === 'string' && result.length === 0) {
            try {
              const shadowElements = shadowRoot.querySelectorAll(selector)
              if (shadowElements.length > 0) {
                return $(Array.from(shadowElements))
              }
            } catch (e) {
            }
          }

          return result
        }

        $.fn.init.prototype = originalInit.prototype
        if (!$.fn.__zcmsOriginalFind) {
          $.fn.__zcmsOriginalFind = $.fn.find
        }
        const originalFind = $.fn.__zcmsOriginalFind

        $.fn.find = function(selector) {
          const result = originalFind.call(this, selector)

          if (result.length === 0 && typeof selector === 'string') {
            try {
              const shadowElements = []
              let shouldSearchShadow = false

              this.each(function() {
                const element = this
                if (element === document || element === shadowRoot) {
                  shouldSearchShadow = true
                  return false
                }
                if (element.getRootNode && element.getRootNode() === shadowRoot) {
                  shouldSearchShadow = true
                  return false
                }
              })

              if (shouldSearchShadow) {
                const found = shadowRoot.querySelectorAll(selector)
                shadowElements.push(...Array.from(found))
              }

              if (shadowElements.length > 0) {
                return $(Array.from(new Set(shadowElements)))
              }
            } catch (e) {
            }
          }

          return result
        }
        if (!$.fn.__zcmsOriginalClosest) {
          $.fn.__zcmsOriginalClosest = $.fn.closest
        }
        const originalClosest = $.fn.__zcmsOriginalClosest

        $.fn.closest = function(selector) {
          const result = originalClosest.call(this, selector)

          if (result.length === 0 && typeof selector === 'string') {
            try {
              let found = null
              this.each(function() {
                const element = this
                if (element.getRootNode && element.getRootNode() === shadowRoot) {
                  let current = element
                  while (current && current !== shadowRoot) {
                    if (current.matches && current.matches(selector)) {
                      found = current
                      return false
                    }
                    current = current.parentElement
                  }
                }
              })

              if (found) {
                return $(found)
              }
            } catch (e) {
            }
          }

          return result
        }
        if (!$.fn.__zcmsOriginalOn) {
          $.fn.__zcmsOriginalOn = $.fn.on
        }
        const originalOn = $.fn.__zcmsOriginalOn

        $.fn.on = function(events, selector, data, handler) {
          let actualSelector = selector
          let actualData = data
          let actualHandler = handler

          if (typeof selector === 'function') {
            actualHandler = selector
            actualSelector = undefined
            actualData = undefined
          }
          else if (typeof data === 'function') {
            actualHandler = data
            actualData = undefined
          }

          if (this[0] === document && actualSelector && typeof actualSelector === 'string') {
            const eventKey = events + ':' + actualSelector
            const existingListeners = shadowRoot.__zcmsEventListeners.get(eventKey)
            if (existingListeners) {
              existingListeners.forEach(function(listener) {
                shadowRoot.removeEventListener(listener.eventName, listener.handler, true)
              })
            }

            const newListeners = []
            const eventNames = events.split(/s+/)

            let shadowContainer = null
            for (let i = 0; i < shadowRoot.children.length; i++) {
              const child = shadowRoot.children[i]
              if (child.tagName === 'DIV') {
                shadowContainer = child
                break
              }
            }
            if (!shadowContainer) {
              for (let i = 0; i < shadowRoot.children.length; i++) {
                const child = shadowRoot.children[i]
                if (child.tagName !== 'SCRIPT' && child.tagName !== 'STYLE' && child.tagName !== 'LINK') {
                  shadowContainer = child
                  break
                }
              }
            }
            if (!shadowContainer) {
              shadowContainer = shadowRoot
            }

            eventNames.forEach(function(eventName) {
              if (eventName) {
                const handler = function(event) {
                  if (shadowRoot.__zcmsAllowDynamicContentInteraction === false) {
                    return
                  }

                  let target = event.target
                  if (!target || !target.matches) {
                    return
                  }

                  const targetRoot = target.getRootNode ? target.getRootNode() : null
                  if (targetRoot !== shadowRoot) {
                    return
                  }

                  while (target && target !== shadowRoot) {
                    if (target.matches && target.matches(actualSelector)) {
                      const $target = $(target)
                      if (actualHandler) {
                        const jqEvent = $.Event(eventName, {
                          originalEvent: event,
                          target: target,
                          currentTarget: target
                        })
                        actualHandler.call(target, jqEvent)
                        if (jqEvent.isDefaultPrevented()) {
                          event.preventDefault()
                        }
                        if (jqEvent.isPropagationStopped()) {
                          event.stopPropagation()
                        }
                      }
                      break
                    }
                    target = target.parentElement
                  }
                }

                if (shadowContainer && shadowContainer.addEventListener) {
                  shadowContainer.addEventListener(eventName, handler, true)
                  newListeners.push({ eventName: eventName, handler: handler })
                }
              }
            })

            shadowRoot.__zcmsEventListeners.set(eventKey, newListeners)
          }

          return originalOn.call(this, events, selector, data, handler)
        }

        shadowRoot.__zcmsJQueryExtended = true
      }

      extendJQuery()
      let checkCount = 0
      const maxChecks = 20
      const checkInterval = setInterval(() => {
        checkCount++
        if (shadowRoot.__zcmsJQueryExtended || checkCount >= maxChecks) {
          clearInterval(checkInterval)
          return
        }
        extendJQuery()
      }, 50)

      if (!shadowRoot.__zcmsNativeAPIExtended) {
        if (!Document.prototype.__zcmsOriginalQuerySelector) {
          Document.prototype.__zcmsOriginalQuerySelector = Document.prototype.querySelector
          Document.prototype.__zcmsOriginalQuerySelectorAll = Document.prototype.querySelectorAll

          Document.prototype.querySelector = function(selector) {
            const result = Document.prototype.__zcmsOriginalQuerySelector.call(this, selector)
            if (result) {
              return result
            }

            if (!selector || typeof selector !== 'string') {
              return null
            }

            const currentScript = document.currentScript
            if (currentScript) {
              const rootNode = currentScript.getRootNode()
              if (rootNode instanceof ShadowRoot) {
                try {
                  const shadowElement = rootNode.querySelector(selector)
                  if (shadowElement) {
                    return shadowElement
                  }
                } catch (e) {
                }
              }
            }

            return null
          }

          Document.prototype.querySelectorAll = function(selector) {
            const result = Document.prototype.__zcmsOriginalQuerySelectorAll.call(this, selector)

            if (!selector || typeof selector !== 'string') {
              return result
            }

            const currentScript = document.currentScript
            if (currentScript) {
              const rootNode = currentScript.getRootNode()
              if (rootNode instanceof ShadowRoot) {
                try {
                  const shadowElements = rootNode.querySelectorAll(selector)
                  if (shadowElements.length > 0) {
                    const merged = new Set([...result, ...shadowElements])
                    return Array.from(merged)
                  }
                } catch (e) {
                }
              }
            }

            return result
          }
        }

        shadowRoot.__zcmsNativeAPIExtended = true
      }

      if (!window.__zcmsShadowHelpers) {
        window.__zcmsShadowHelpers = new Map()
      }
      window.__zcmsShadowHelpers.set(shadowRoot, {
        querySelector: function(selector) {
          return shadowRoot.querySelector(selector)
        },
        querySelectorAll: function(selector) {
          return shadowRoot.querySelectorAll(selector)
        }
      })
    })()
  `;
}
function Br(t, e = !1) {
  const n = t.querySelector("script[data-zcode-shadow-extension]");
  if (n)
    if (e) {
      if (t.__zcmsEventListeners) {
        const r = t.__zcmsEventListeners;
        r.forEach(function(i) {
          i.forEach(function(s) {
            t.removeEventListener(s.eventName, s.handler, !0);
          });
        }), r.clear();
      }
      n.remove(), t.__zcmsJQueryExtended && delete t.__zcmsJQueryExtended, t.__zcmsNativeAPIExtended && delete t.__zcmsNativeAPIExtended;
    } else
      return;
  const o = document.createElement("script");
  o.setAttribute("data-zcode-shadow-extension", "true"), o.textContent = l1(t), t.insertBefore(o, t.firstChild);
}
function a1() {
  if (typeof window > "u")
    return 20;
  try {
    let t = document.querySelector(".zcode-toolbar");
    if (!t) {
      const n = document.querySelectorAll("zcode-cms, zcode-editor");
      for (const o of Array.from(n)) {
        const r = o.shadowRoot;
        if (r) {
          const i = r.querySelector(".zcode-toolbar");
          if (i) {
            t = i;
            break;
          }
        }
      }
    }
    if (!t)
      return 20;
    const e = t.getBoundingClientRect();
    return e.height > 0 ? e.height : 20;
  } catch (t) {
    return console.warn("Failed to get toolbar height:", t), 20;
  }
}
function Ki(t, e = 0) {
  if (!(typeof window > "u" || !t))
    try {
      const n = t.getBoundingClientRect(), o = window.pageYOffset || document.documentElement.scrollTop, r = a1(), i = n.top + o - r - e;
      window.scrollTo({ top: Math.max(0, i), behavior: "smooth" });
    } catch (n) {
      console.warn("Failed to scroll to element:", n);
      try {
        const o = t.getBoundingClientRect(), r = window.pageYOffset || document.documentElement.scrollTop, i = o.top + r - 20;
        window.scrollTo({ top: Math.max(0, i), behavior: "smooth" });
      } catch (o) {
        console.error("Scroll fallback also failed:", o);
      }
    }
}
/*! @license DOMPurify 3.3.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.3.0/LICENSE */
const {
  entries: Km,
  setPrototypeOf: Uf,
  isFrozen: c1,
  getPrototypeOf: d1,
  getOwnPropertyDescriptor: u1
} = Object;
let {
  freeze: Ht,
  seal: bn,
  create: Xc
} = Object, {
  apply: Yc,
  construct: Qc
} = typeof Reflect < "u" && Reflect;
Ht || (Ht = function(e) {
  return e;
});
bn || (bn = function(e) {
  return e;
});
Yc || (Yc = function(e, n) {
  for (var o = arguments.length, r = new Array(o > 2 ? o - 2 : 0), i = 2; i < o; i++)
    r[i - 2] = arguments[i];
  return e.apply(n, r);
});
Qc || (Qc = function(e) {
  for (var n = arguments.length, o = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++)
    o[r - 1] = arguments[r];
  return new e(...o);
});
const Ns = Ut(Array.prototype.forEach), f1 = Ut(Array.prototype.lastIndexOf), Wf = Ut(Array.prototype.pop), ai = Ut(Array.prototype.push), p1 = Ut(Array.prototype.splice), Xs = Ut(String.prototype.toLowerCase), Xa = Ut(String.prototype.toString), Ya = Ut(String.prototype.match), ci = Ut(String.prototype.replace), h1 = Ut(String.prototype.indexOf), m1 = Ut(String.prototype.trim), yn = Ut(Object.prototype.hasOwnProperty), $t = Ut(RegExp.prototype.test), di = g1(TypeError);
function Ut(t) {
  return function(e) {
    e instanceof RegExp && (e.lastIndex = 0);
    for (var n = arguments.length, o = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++)
      o[r - 1] = arguments[r];
    return Yc(t, e, o);
  };
}
function g1(t) {
  return function() {
    for (var e = arguments.length, n = new Array(e), o = 0; o < e; o++)
      n[o] = arguments[o];
    return Qc(t, n);
  };
}
function _e(t, e) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Xs;
  Uf && Uf(t, null);
  let o = e.length;
  for (; o--; ) {
    let r = e[o];
    if (typeof r == "string") {
      const i = n(r);
      i !== r && (c1(e) || (e[o] = i), r = i);
    }
    t[r] = !0;
  }
  return t;
}
function b1(t) {
  for (let e = 0; e < t.length; e++)
    yn(t, e) || (t[e] = null);
  return t;
}
function to(t) {
  const e = Xc(null);
  for (const [n, o] of Km(t))
    yn(t, n) && (Array.isArray(o) ? e[n] = b1(o) : o && typeof o == "object" && o.constructor === Object ? e[n] = to(o) : e[n] = o);
  return e;
}
function ui(t, e) {
  for (; t !== null; ) {
    const o = u1(t, e);
    if (o) {
      if (o.get)
        return Ut(o.get);
      if (typeof o.value == "function")
        return Ut(o.value);
    }
    t = d1(t);
  }
  function n() {
    return null;
  }
  return n;
}
const qf = Ht(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "shadow", "slot", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), Qa = Ht(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "enterkeyhint", "exportparts", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "inputmode", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "part", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), Za = Ht(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), y1 = Ht(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), ec = Ht(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), v1 = Ht(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), Kf = Ht(["#text"]), Gf = Ht(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "exportparts", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inert", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "part", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "slot", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]), tc = Ht(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "mask-type", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), Jf = Ht(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), Os = Ht(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), x1 = bn(/\{\{[\w\W]*|[\w\W]*\}\}/gm), w1 = bn(/<%[\w\W]*|[\w\W]*%>/gm), k1 = bn(/\$\{[\w\W]*/gm), E1 = bn(/^data-[\-\w.\u00B7-\uFFFF]+$/), S1 = bn(/^aria-[\-\w]+$/), Gm = bn(
  /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i
  // eslint-disable-line no-useless-escape
), C1 = bn(/^(?:\w+script|data):/i), z1 = bn(
  /[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g
  // eslint-disable-line no-control-regex
), Jm = bn(/^html$/i), T1 = bn(/^[a-z][.\w]*(-[.\w]+)+$/i);
var Xf = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ARIA_ATTR: S1,
  ATTR_WHITESPACE: z1,
  CUSTOM_ELEMENT: T1,
  DATA_ATTR: E1,
  DOCTYPE_NAME: Jm,
  ERB_EXPR: w1,
  IS_ALLOWED_URI: Gm,
  IS_SCRIPT_OR_DATA: C1,
  MUSTACHE_EXPR: x1,
  TMPLIT_EXPR: k1
});
const fi = {
  element: 1,
  text: 3,
  // Deprecated
  progressingInstruction: 7,
  comment: 8,
  document: 9
}, N1 = function() {
  return typeof window > "u" ? null : window;
}, O1 = function(e, n) {
  if (typeof e != "object" || typeof e.createPolicy != "function")
    return null;
  let o = null;
  const r = "data-tt-policy-suffix";
  n && n.hasAttribute(r) && (o = n.getAttribute(r));
  const i = "dompurify" + (o ? "#" + o : "");
  try {
    return e.createPolicy(i, {
      createHTML(s) {
        return s;
      },
      createScriptURL(s) {
        return s;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + i + " could not be created."), null;
  }
}, Yf = function() {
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
function Xm() {
  let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : N1();
  const e = (xe) => Xm(xe);
  if (e.version = "3.3.0", e.removed = [], !t || !t.document || t.document.nodeType !== fi.document || !t.Element)
    return e.isSupported = !1, e;
  let {
    document: n
  } = t;
  const o = n, r = o.currentScript, {
    DocumentFragment: i,
    HTMLTemplateElement: s,
    Node: l,
    Element: a,
    NodeFilter: c,
    NamedNodeMap: d = t.NamedNodeMap || t.MozNamedAttrMap,
    HTMLFormElement: u,
    DOMParser: f,
    trustedTypes: p
  } = t, h = a.prototype, m = ui(h, "cloneNode"), b = ui(h, "remove"), v = ui(h, "nextSibling"), w = ui(h, "childNodes"), C = ui(h, "parentNode");
  if (typeof s == "function") {
    const xe = n.createElement("template");
    xe.content && xe.content.ownerDocument && (n = xe.content.ownerDocument);
  }
  let T, x = "";
  const {
    implementation: A,
    createNodeIterator: S,
    createDocumentFragment: I,
    getElementsByTagName: _
  } = n, {
    importNode: D
  } = o;
  let P = Yf();
  e.isSupported = typeof Km == "function" && typeof C == "function" && A && A.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: U,
    ERB_EXPR: se,
    TMPLIT_EXPR: $,
    DATA_ATTR: B,
    ARIA_ATTR: oe,
    IS_SCRIPT_OR_DATA: k,
    ATTR_WHITESPACE: V,
    CUSTOM_ELEMENT: te
  } = Xf;
  let {
    IS_ALLOWED_URI: W
  } = Xf, ae = null;
  const ce = _e({}, [...qf, ...Qa, ...Za, ...ec, ...Kf]);
  let de = null;
  const Le = _e({}, [...Gf, ...tc, ...Jf, ...Os]);
  let Ee = Object.seal(Xc(null, {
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
  })), st = null, nt = null;
  const ot = Object.seal(Xc(null, {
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
  }));
  let K = !0, G = !0, L = !1, N = !0, y = !1, E = !0, M = !1, F = !1, j = !1, R = !1, J = !1, Q = !1, X = !0, Y = !1;
  const ge = "user-content-";
  let re = !0, pe = !1, me = {}, ke = null;
  const De = _e({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let Ie = null;
  const ht = _e({}, ["audio", "video", "img", "source", "image", "track"]);
  let lt = null;
  const Pt = _e({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), mt = "http://www.w3.org/1998/Math/MathML", Gt = "http://www.w3.org/2000/svg", it = "http://www.w3.org/1999/xhtml";
  let Ye = it, Mt = !1, bo = null;
  const Wo = _e({}, [mt, Gt, it], Xa);
  let qo = _e({}, ["mi", "mo", "mn", "ms", "mtext"]), Ko = _e({}, ["annotation-xml"]);
  const Ne = _e({}, ["title", "style", "font", "a", "script"]);
  let Ae = null;
  const Qe = ["application/xhtml+xml", "text/html"], ln = "text/html";
  let Ve = null, en = null;
  const ks = n.createElement("form"), Es = function(O) {
    return O instanceof RegExp || O instanceof Function;
  }, $a = function() {
    let O = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!(en && en === O)) {
      if ((!O || typeof O != "object") && (O = {}), O = to(O), Ae = // eslint-disable-next-line unicorn/prefer-includes
      Qe.indexOf(O.PARSER_MEDIA_TYPE) === -1 ? ln : O.PARSER_MEDIA_TYPE, Ve = Ae === "application/xhtml+xml" ? Xa : Xs, ae = yn(O, "ALLOWED_TAGS") ? _e({}, O.ALLOWED_TAGS, Ve) : ce, de = yn(O, "ALLOWED_ATTR") ? _e({}, O.ALLOWED_ATTR, Ve) : Le, bo = yn(O, "ALLOWED_NAMESPACES") ? _e({}, O.ALLOWED_NAMESPACES, Xa) : Wo, lt = yn(O, "ADD_URI_SAFE_ATTR") ? _e(to(Pt), O.ADD_URI_SAFE_ATTR, Ve) : Pt, Ie = yn(O, "ADD_DATA_URI_TAGS") ? _e(to(ht), O.ADD_DATA_URI_TAGS, Ve) : ht, ke = yn(O, "FORBID_CONTENTS") ? _e({}, O.FORBID_CONTENTS, Ve) : De, st = yn(O, "FORBID_TAGS") ? _e({}, O.FORBID_TAGS, Ve) : to({}), nt = yn(O, "FORBID_ATTR") ? _e({}, O.FORBID_ATTR, Ve) : to({}), me = yn(O, "USE_PROFILES") ? O.USE_PROFILES : !1, K = O.ALLOW_ARIA_ATTR !== !1, G = O.ALLOW_DATA_ATTR !== !1, L = O.ALLOW_UNKNOWN_PROTOCOLS || !1, N = O.ALLOW_SELF_CLOSE_IN_ATTR !== !1, y = O.SAFE_FOR_TEMPLATES || !1, E = O.SAFE_FOR_XML !== !1, M = O.WHOLE_DOCUMENT || !1, R = O.RETURN_DOM || !1, J = O.RETURN_DOM_FRAGMENT || !1, Q = O.RETURN_TRUSTED_TYPE || !1, j = O.FORCE_BODY || !1, X = O.SANITIZE_DOM !== !1, Y = O.SANITIZE_NAMED_PROPS || !1, re = O.KEEP_CONTENT !== !1, pe = O.IN_PLACE || !1, W = O.ALLOWED_URI_REGEXP || Gm, Ye = O.NAMESPACE || it, qo = O.MATHML_TEXT_INTEGRATION_POINTS || qo, Ko = O.HTML_INTEGRATION_POINTS || Ko, Ee = O.CUSTOM_ELEMENT_HANDLING || {}, O.CUSTOM_ELEMENT_HANDLING && Es(O.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (Ee.tagNameCheck = O.CUSTOM_ELEMENT_HANDLING.tagNameCheck), O.CUSTOM_ELEMENT_HANDLING && Es(O.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (Ee.attributeNameCheck = O.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), O.CUSTOM_ELEMENT_HANDLING && typeof O.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (Ee.allowCustomizedBuiltInElements = O.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), y && (G = !1), J && (R = !0), me && (ae = _e({}, Kf), de = [], me.html === !0 && (_e(ae, qf), _e(de, Gf)), me.svg === !0 && (_e(ae, Qa), _e(de, tc), _e(de, Os)), me.svgFilters === !0 && (_e(ae, Za), _e(de, tc), _e(de, Os)), me.mathMl === !0 && (_e(ae, ec), _e(de, Jf), _e(de, Os))), O.ADD_TAGS && (typeof O.ADD_TAGS == "function" ? ot.tagCheck = O.ADD_TAGS : (ae === ce && (ae = to(ae)), _e(ae, O.ADD_TAGS, Ve))), O.ADD_ATTR && (typeof O.ADD_ATTR == "function" ? ot.attributeCheck = O.ADD_ATTR : (de === Le && (de = to(de)), _e(de, O.ADD_ATTR, Ve))), O.ADD_URI_SAFE_ATTR && _e(lt, O.ADD_URI_SAFE_ATTR, Ve), O.FORBID_CONTENTS && (ke === De && (ke = to(ke)), _e(ke, O.FORBID_CONTENTS, Ve)), re && (ae["#text"] = !0), M && _e(ae, ["html", "head", "body"]), ae.table && (_e(ae, ["tbody"]), delete st.tbody), O.TRUSTED_TYPES_POLICY) {
        if (typeof O.TRUSTED_TYPES_POLICY.createHTML != "function")
          throw di('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof O.TRUSTED_TYPES_POLICY.createScriptURL != "function")
          throw di('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        T = O.TRUSTED_TYPES_POLICY, x = T.createHTML("");
      } else
        T === void 0 && (T = O1(p, r)), T !== null && typeof x == "string" && (x = T.createHTML(""));
      Ht && Ht(O), en = O;
    }
  }, ju = _e({}, [...Qa, ...Za, ...y1]), Bu = _e({}, [...ec, ...v1]), Iy = function(O) {
    let ie = C(O);
    (!ie || !ie.tagName) && (ie = {
      namespaceURI: Ye,
      tagName: "template"
    });
    const ye = Xs(O.tagName), Ze = Xs(ie.tagName);
    return bo[O.namespaceURI] ? O.namespaceURI === Gt ? ie.namespaceURI === it ? ye === "svg" : ie.namespaceURI === mt ? ye === "svg" && (Ze === "annotation-xml" || qo[Ze]) : !!ju[ye] : O.namespaceURI === mt ? ie.namespaceURI === it ? ye === "math" : ie.namespaceURI === Gt ? ye === "math" && Ko[Ze] : !!Bu[ye] : O.namespaceURI === it ? ie.namespaceURI === Gt && !Ko[Ze] || ie.namespaceURI === mt && !qo[Ze] ? !1 : !Bu[ye] && (Ne[ye] || !ju[ye]) : !!(Ae === "application/xhtml+xml" && bo[O.namespaceURI]) : !1;
  }, Mn = function(O) {
    ai(e.removed, {
      element: O
    });
    try {
      C(O).removeChild(O);
    } catch {
      b(O);
    }
  }, Go = function(O, ie) {
    try {
      ai(e.removed, {
        attribute: ie.getAttributeNode(O),
        from: ie
      });
    } catch {
      ai(e.removed, {
        attribute: null,
        from: ie
      });
    }
    if (ie.removeAttribute(O), O === "is")
      if (R || J)
        try {
          Mn(ie);
        } catch {
        }
      else
        try {
          ie.setAttribute(O, "");
        } catch {
        }
  }, Hu = function(O) {
    let ie = null, ye = null;
    if (j)
      O = "<remove></remove>" + O;
    else {
      const at = Ya(O, /^[\r\n\t ]+/);
      ye = at && at[0];
    }
    Ae === "application/xhtml+xml" && Ye === it && (O = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + O + "</body></html>");
    const Ze = T ? T.createHTML(O) : O;
    if (Ye === it)
      try {
        ie = new f().parseFromString(Ze, Ae);
      } catch {
      }
    if (!ie || !ie.documentElement) {
      ie = A.createDocument(Ye, "template", null);
      try {
        ie.documentElement.innerHTML = Mt ? x : Ze;
      } catch {
      }
    }
    const At = ie.body || ie.documentElement;
    return O && ye && At.insertBefore(n.createTextNode(ye), At.childNodes[0] || null), Ye === it ? _.call(ie, M ? "html" : "body")[0] : M ? ie.documentElement : At;
  }, Uu = function(O) {
    return S.call(
      O.ownerDocument || O,
      O,
      // eslint-disable-next-line no-bitwise
      c.SHOW_ELEMENT | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION,
      null
    );
  }, La = function(O) {
    return O instanceof u && (typeof O.nodeName != "string" || typeof O.textContent != "string" || typeof O.removeChild != "function" || !(O.attributes instanceof d) || typeof O.removeAttribute != "function" || typeof O.setAttribute != "function" || typeof O.namespaceURI != "string" || typeof O.insertBefore != "function" || typeof O.hasChildNodes != "function");
  }, Wu = function(O) {
    return typeof l == "function" && O instanceof l;
  };
  function Gn(xe, O, ie) {
    Ns(xe, (ye) => {
      ye.call(e, O, ie, en);
    });
  }
  const qu = function(O) {
    let ie = null;
    if (Gn(P.beforeSanitizeElements, O, null), La(O))
      return Mn(O), !0;
    const ye = Ve(O.nodeName);
    if (Gn(P.uponSanitizeElement, O, {
      tagName: ye,
      allowedTags: ae
    }), E && O.hasChildNodes() && !Wu(O.firstElementChild) && $t(/<[/\w!]/g, O.innerHTML) && $t(/<[/\w!]/g, O.textContent) || O.nodeType === fi.progressingInstruction || E && O.nodeType === fi.comment && $t(/<[/\w]/g, O.data))
      return Mn(O), !0;
    if (!(ot.tagCheck instanceof Function && ot.tagCheck(ye)) && (!ae[ye] || st[ye])) {
      if (!st[ye] && Gu(ye) && (Ee.tagNameCheck instanceof RegExp && $t(Ee.tagNameCheck, ye) || Ee.tagNameCheck instanceof Function && Ee.tagNameCheck(ye)))
        return !1;
      if (re && !ke[ye]) {
        const Ze = C(O) || O.parentNode, At = w(O) || O.childNodes;
        if (At && Ze) {
          const at = At.length;
          for (let Jt = at - 1; Jt >= 0; --Jt) {
            const Jn = m(At[Jt], !0);
            Jn.__removalCount = (O.__removalCount || 0) + 1, Ze.insertBefore(Jn, v(O));
          }
        }
      }
      return Mn(O), !0;
    }
    return O instanceof a && !Iy(O) || (ye === "noscript" || ye === "noembed" || ye === "noframes") && $t(/<\/no(script|embed|frames)/i, O.innerHTML) ? (Mn(O), !0) : (y && O.nodeType === fi.text && (ie = O.textContent, Ns([U, se, $], (Ze) => {
      ie = ci(ie, Ze, " ");
    }), O.textContent !== ie && (ai(e.removed, {
      element: O.cloneNode()
    }), O.textContent = ie)), Gn(P.afterSanitizeElements, O, null), !1);
  }, Ku = function(O, ie, ye) {
    if (X && (ie === "id" || ie === "name") && (ye in n || ye in ks))
      return !1;
    if (!(G && !nt[ie] && $t(B, ie))) {
      if (!(K && $t(oe, ie))) {
        if (!(ot.attributeCheck instanceof Function && ot.attributeCheck(ie, O))) {
          if (!de[ie] || nt[ie]) {
            if (
              // First condition does a very basic check if a) it's basically a valid custom element tagname AND
              // b) if the tagName passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
              // and c) if the attribute name passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.attributeNameCheck
              !(Gu(O) && (Ee.tagNameCheck instanceof RegExp && $t(Ee.tagNameCheck, O) || Ee.tagNameCheck instanceof Function && Ee.tagNameCheck(O)) && (Ee.attributeNameCheck instanceof RegExp && $t(Ee.attributeNameCheck, ie) || Ee.attributeNameCheck instanceof Function && Ee.attributeNameCheck(ie, O)) || // Alternative, second condition checks if it's an `is`-attribute, AND
              // the value passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
              ie === "is" && Ee.allowCustomizedBuiltInElements && (Ee.tagNameCheck instanceof RegExp && $t(Ee.tagNameCheck, ye) || Ee.tagNameCheck instanceof Function && Ee.tagNameCheck(ye)))
            ) return !1;
          } else if (!lt[ie]) {
            if (!$t(W, ci(ye, V, ""))) {
              if (!((ie === "src" || ie === "xlink:href" || ie === "href") && O !== "script" && h1(ye, "data:") === 0 && Ie[O])) {
                if (!(L && !$t(k, ci(ye, V, "")))) {
                  if (ye)
                    return !1;
                }
              }
            }
          }
        }
      }
    }
    return !0;
  }, Gu = function(O) {
    return O !== "annotation-xml" && Ya(O, te);
  }, Ju = function(O) {
    Gn(P.beforeSanitizeAttributes, O, null);
    const {
      attributes: ie
    } = O;
    if (!ie || La(O))
      return;
    const ye = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: de,
      forceKeepAttr: void 0
    };
    let Ze = ie.length;
    for (; Ze--; ) {
      const At = ie[Ze], {
        name: at,
        namespaceURI: Jt,
        value: Jn
      } = At, zr = Ve(at), Va = Jn;
      let Et = at === "value" ? Va : m1(Va);
      if (ye.attrName = zr, ye.attrValue = Et, ye.keepAttr = !0, ye.forceKeepAttr = void 0, Gn(P.uponSanitizeAttribute, O, ye), Et = ye.attrValue, Y && (zr === "id" || zr === "name") && (Go(at, O), Et = ge + Et), E && $t(/((--!?|])>)|<\/(style|title|textarea)/i, Et)) {
        Go(at, O);
        continue;
      }
      if (zr === "attributename" && Ya(Et, "href")) {
        Go(at, O);
        continue;
      }
      if (ye.forceKeepAttr)
        continue;
      if (!ye.keepAttr) {
        Go(at, O);
        continue;
      }
      if (!N && $t(/\/>/i, Et)) {
        Go(at, O);
        continue;
      }
      y && Ns([U, se, $], (Yu) => {
        Et = ci(Et, Yu, " ");
      });
      const Xu = Ve(O.nodeName);
      if (!Ku(Xu, zr, Et)) {
        Go(at, O);
        continue;
      }
      if (T && typeof p == "object" && typeof p.getAttributeType == "function" && !Jt)
        switch (p.getAttributeType(Xu, zr)) {
          case "TrustedHTML": {
            Et = T.createHTML(Et);
            break;
          }
          case "TrustedScriptURL": {
            Et = T.createScriptURL(Et);
            break;
          }
        }
      if (Et !== Va)
        try {
          Jt ? O.setAttributeNS(Jt, at, Et) : O.setAttribute(at, Et), La(O) ? Mn(O) : Wf(e.removed);
        } catch {
          Go(at, O);
        }
    }
    Gn(P.afterSanitizeAttributes, O, null);
  }, Dy = function xe(O) {
    let ie = null;
    const ye = Uu(O);
    for (Gn(P.beforeSanitizeShadowDOM, O, null); ie = ye.nextNode(); )
      Gn(P.uponSanitizeShadowNode, ie, null), qu(ie), Ju(ie), ie.content instanceof i && xe(ie.content);
    Gn(P.afterSanitizeShadowDOM, O, null);
  };
  return e.sanitize = function(xe) {
    let O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, ie = null, ye = null, Ze = null, At = null;
    if (Mt = !xe, Mt && (xe = "<!-->"), typeof xe != "string" && !Wu(xe))
      if (typeof xe.toString == "function") {
        if (xe = xe.toString(), typeof xe != "string")
          throw di("dirty is not a string, aborting");
      } else
        throw di("toString is not a function");
    if (!e.isSupported)
      return xe;
    if (F || $a(O), e.removed = [], typeof xe == "string" && (pe = !1), pe) {
      if (xe.nodeName) {
        const Jn = Ve(xe.nodeName);
        if (!ae[Jn] || st[Jn])
          throw di("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (xe instanceof l)
      ie = Hu("<!---->"), ye = ie.ownerDocument.importNode(xe, !0), ye.nodeType === fi.element && ye.nodeName === "BODY" || ye.nodeName === "HTML" ? ie = ye : ie.appendChild(ye);
    else {
      if (!R && !y && !M && // eslint-disable-next-line unicorn/prefer-includes
      xe.indexOf("<") === -1)
        return T && Q ? T.createHTML(xe) : xe;
      if (ie = Hu(xe), !ie)
        return R ? null : Q ? x : "";
    }
    ie && j && Mn(ie.firstChild);
    const at = Uu(pe ? xe : ie);
    for (; Ze = at.nextNode(); )
      qu(Ze), Ju(Ze), Ze.content instanceof i && Dy(Ze.content);
    if (pe)
      return xe;
    if (R) {
      if (J)
        for (At = I.call(ie.ownerDocument); ie.firstChild; )
          At.appendChild(ie.firstChild);
      else
        At = ie;
      return (de.shadowroot || de.shadowrootmode) && (At = D.call(o, At, !0)), At;
    }
    let Jt = M ? ie.outerHTML : ie.innerHTML;
    return M && ae["!doctype"] && ie.ownerDocument && ie.ownerDocument.doctype && ie.ownerDocument.doctype.name && $t(Jm, ie.ownerDocument.doctype.name) && (Jt = "<!DOCTYPE " + ie.ownerDocument.doctype.name + `>
` + Jt), y && Ns([U, se, $], (Jn) => {
      Jt = ci(Jt, Jn, " ");
    }), T && Q ? T.createHTML(Jt) : Jt;
  }, e.setConfig = function() {
    let xe = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    $a(xe), F = !0;
  }, e.clearConfig = function() {
    en = null, F = !1;
  }, e.isValidAttribute = function(xe, O, ie) {
    en || $a({});
    const ye = Ve(xe), Ze = Ve(O);
    return Ku(ye, Ze, ie);
  }, e.addHook = function(xe, O) {
    typeof O == "function" && ai(P[xe], O);
  }, e.removeHook = function(xe, O) {
    if (O !== void 0) {
      const ie = f1(P[xe], O);
      return ie === -1 ? void 0 : p1(P[xe], ie, 1)[0];
    }
    return Wf(P[xe]);
  }, e.removeHooks = function(xe) {
    P[xe] = [];
  }, e.removeAllHooks = function() {
    P = Yf();
  }, e;
}
var M1 = Xm();
function A1(t) {
  return M1.sanitize(t, {
    ALLOWED_TAGS: ["p", "br", "strong", "em", "s", "u", "ul", "ol", "li", "a", "hr"],
    ALLOWED_ATTR: ["href", "target", "rel"],
    ALLOW_DATA_ATTR: !1,
    FORBID_TAGS: ["script", "iframe", "object", "embed", "form", "input", "button", "style"],
    FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus", "onblur"]
  });
}
function _n(t) {
  return typeof t != "string" ? "" : t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function yo(t) {
  if (!t || typeof t != "string")
    return "";
  const e = t.trim(), n = e.toLowerCase();
  return n.startsWith("javascript:") || n.startsWith("vbscript:") || n.startsWith("file:") ? "" : n.startsWith("data:") ? n.startsWith("data:image/") ? e : "" : e;
}
const be = {
  // グループ付きテキストフィールド: {$field.group:default}
  TEXT_FIELD_WITH_GROUP: /\{\$(\w+)\.(\w+):([^}]+)\}/g,
  // テキストフィールド: {$field:default}
  TEXT_FIELD: /\{\$(\w+):([^}]+)\}/g,
  // グループ付きリッチテキストフィールド: {$field.group:default:rich}
  RICH_TEXT_FIELD_WITH_GROUP: /\{\$(\w+)\.(\w+):(.+?):rich\}/g,
  // リッチテキストフィールド: {$field:default:rich}
  RICH_TEXT_FIELD: /\{\$(\w+):(.+?):rich\}/g,
  // グループ付きテキストエリアフィールド: {$field.group:default:textarea}
  TEXTAREA_FIELD_WITH_GROUP: /\{\$(\w+)\.(\w+):(.+?):textarea\}/g,
  // テキストエリアフィールド: {$field:default:textarea}
  TEXTAREA_FIELD: /\{\$(\w+):(.+?):textarea\}/g,
  // グループ付き画像フィールド: {$field.group:default:image}
  IMAGE_FIELD_WITH_GROUP: /\{\$(\w+)\.(\w+):(.+?):image\}/g,
  // 画像フィールド: {$field:default:image}
  IMAGE_FIELD: /\{\$(\w+):(.+?):image\}/g,
  // グループ付きセレクトボックス: ($field.group@:option1|option2) または ($field.group@:option1,option2)
  SELECT_FIELD_WITH_GROUP: /\(\$(\w+)\.(\w+)@:([^)]+)\)/g,
  // セレクトボックス: ($field@:option1|option2) または ($field@:option1,option2)
  SELECT_FIELD: /\(\$(\w+)@:([^)]+)\)/g,
  // グループ付きラジオボタン/チェックボックス: ($field.group:option1|option2) または ($field.group:option1,option2)
  RADIO_CHECKBOX_FIELD_WITH_GROUP: /\(\$(\w+)\.(\w+):([^)]+)\)/g,
  // ラジオボタン: ($field:option1|option2)
  RADIO_FIELD: /\(\$(\w+):([^)]+)\)/g
};
function hr(t) {
  const e = [], n = /* @__PURE__ */ new Set(), o = Qd(), s = new o().parseFromString(`<template>${t}</template>`, "text/html").querySelector("template");
  if (!s) return e;
  const l = (c) => {
    if (c.nodeType === Node.TEXT_NODE) {
      const d = c.textContent || "", u = new RegExp(
        be.RICH_TEXT_FIELD_WITH_GROUP.source,
        be.RICH_TEXT_FIELD_WITH_GROUP.flags
      );
      Array.from(d.matchAll(u)).forEach((k) => {
        if (k && k[1] && k[2] && k[3]) {
          const V = k[1], te = k[2];
          n.has(V) || (e.push({
            fieldName: V,
            groupName: te,
            type: "rich",
            defaultValue: k[3]
          }), n.add(V));
        }
      });
      const p = new RegExp(
        be.RICH_TEXT_FIELD.source,
        be.RICH_TEXT_FIELD.flags
      );
      Array.from(d.matchAll(p)).forEach((k) => {
        if (k && k[1] && k[2]) {
          const V = k[1];
          n.has(V) || (e.push({
            fieldName: V,
            type: "rich",
            defaultValue: k[2]
          }), n.add(V));
        }
      });
      const m = new RegExp(
        be.TEXTAREA_FIELD_WITH_GROUP.source,
        be.TEXTAREA_FIELD_WITH_GROUP.flags
      );
      Array.from(d.matchAll(m)).forEach((k) => {
        k && k[1] && k[2] && k[3] && !n.has(k[1]) && (e.push({
          fieldName: k[1],
          groupName: k[2],
          type: "textarea",
          defaultValue: k[3]
        }), n.add(k[1]));
      });
      const v = new RegExp(
        be.TEXTAREA_FIELD.source,
        be.TEXTAREA_FIELD.flags
      );
      Array.from(d.matchAll(v)).forEach((k) => {
        k && k[1] && k[2] && !n.has(k[1]) && (e.push({
          fieldName: k[1],
          type: "textarea",
          defaultValue: k[2]
        }), n.add(k[1]));
      });
      const C = new RegExp(
        be.IMAGE_FIELD_WITH_GROUP.source,
        be.IMAGE_FIELD_WITH_GROUP.flags
      );
      Array.from(d.matchAll(C)).forEach((k) => {
        k && k[1] && k[2] && k[3] && !n.has(k[1]) && (e.push({
          fieldName: k[1],
          groupName: k[2],
          type: "image",
          defaultValue: k[3]
        }), n.add(k[1]));
      });
      const x = new RegExp(
        be.IMAGE_FIELD.source,
        be.IMAGE_FIELD.flags
      );
      Array.from(d.matchAll(x)).forEach((k) => {
        k && k[1] && k[2] && !n.has(k[1]) && (e.push({
          fieldName: k[1],
          type: "image",
          defaultValue: k[2]
        }), n.add(k[1]));
      });
      const S = new RegExp(
        be.TEXT_FIELD_WITH_GROUP.source,
        be.TEXT_FIELD_WITH_GROUP.flags
      );
      Array.from(d.matchAll(S)).forEach((k) => {
        k && k[1] && k[2] && k[3] && !n.has(k[1]) && (e.push({
          fieldName: k[1],
          groupName: k[2],
          type: "text",
          defaultValue: k[3]
        }), n.add(k[1]));
      });
      const _ = new RegExp(
        be.TEXT_FIELD.source,
        be.TEXT_FIELD.flags
      );
      Array.from(d.matchAll(_)).forEach((k) => {
        k && k[0] && !k[0].endsWith(":rich}") && !k[0].endsWith(":image}") && !k[0].includes(".") && k[1] && k[2] && !n.has(k[1]) && (e.push({
          fieldName: k[1],
          type: "text",
          defaultValue: k[2]
        }), n.add(k[1]));
      });
      const P = new RegExp(
        be.SELECT_FIELD_WITH_GROUP.source,
        be.SELECT_FIELD_WITH_GROUP.flags
      );
      Array.from(d.matchAll(P)).forEach((k) => {
        if (k && k[1] && k[2] && k[3] && !n.has(k[1])) {
          const V = k[1], te = k[2], W = k[3];
          W.includes("|") ? e.push({
            fieldName: V,
            groupName: te,
            type: "select",
            options: W.split("|")
          }) : W.includes(",") && e.push({
            fieldName: V,
            groupName: te,
            type: "select-multiple",
            options: W.split(",")
          }), n.add(V);
        }
      }), (d.match(be.SELECT_FIELD) || []).forEach((k) => {
        const V = k.match(/\(\$(\w+)@:([^)]+)\)/);
        if (V && !n.has(V[1])) {
          const te = V[1], W = V[2];
          W.includes("|") ? e.push({
            fieldName: te,
            type: "select",
            options: W.split("|")
          }) : W.includes(",") && e.push({
            fieldName: te,
            type: "select-multiple",
            options: W.split(",")
          }), n.add(te);
        }
      });
      const $ = new RegExp(
        be.RADIO_CHECKBOX_FIELD_WITH_GROUP.source,
        be.RADIO_CHECKBOX_FIELD_WITH_GROUP.flags
      );
      Array.from(d.matchAll($)).forEach((k) => {
        if (k && k[1] && k[2] && k[3] && !n.has(k[1])) {
          const V = k[1], te = k[2], W = k[3];
          W.includes("|") ? e.push({
            fieldName: V,
            groupName: te,
            type: "radio",
            options: W.split("|")
          }) : W.includes(",") && e.push({
            fieldName: V,
            groupName: te,
            type: "checkbox",
            options: W.split(",")
          }), n.add(V);
        }
      }), (d.match(be.RADIO_FIELD) || []).forEach((k) => {
        const V = k.match(/\(\$(\w+):([^)]+)\)/);
        if (V && !n.has(V[1])) {
          const te = V[1], W = V[2];
          W.includes("|") ? e.push({
            fieldName: te,
            type: "radio",
            options: W.split("|")
          }) : W.includes(",") && e.push({
            fieldName: te,
            type: "checkbox",
            options: W.split(",")
          }), n.add(te);
        }
      });
      return;
    } else if (c.nodeType === Node.ELEMENT_NODE) {
      const d = c, u = d.getAttribute("z-if");
      u && !n.has(u) && (e.push({
        fieldName: u,
        type: "boolean",
        defaultValue: "true"
      }), n.add(u)), Array.from(d.attributes).forEach((p) => {
        const h = p.value, m = new RegExp(
          be.RICH_TEXT_FIELD_WITH_GROUP.source,
          be.RICH_TEXT_FIELD_WITH_GROUP.flags
        );
        Array.from(h.matchAll(m)).forEach((k) => {
          k && k[1] && k[2] && k[3] && !n.has(k[1]) && (e.push({
            fieldName: k[1],
            groupName: k[2],
            type: "rich",
            defaultValue: k[3]
          }), n.add(k[1]));
        });
        const v = new RegExp(
          be.RICH_TEXT_FIELD.source,
          be.RICH_TEXT_FIELD.flags
        );
        Array.from(h.matchAll(v)).forEach((k) => {
          k && k[1] && k[2] && !n.has(k[1]) && (e.push({
            fieldName: k[1],
            type: "rich",
            defaultValue: k[2]
          }), n.add(k[1]));
        });
        const C = new RegExp(
          be.IMAGE_FIELD_WITH_GROUP.source,
          be.IMAGE_FIELD_WITH_GROUP.flags
        );
        Array.from(h.matchAll(C)).forEach((k) => {
          k && k[1] && k[2] && k[3] && !n.has(k[1]) && (e.push({
            fieldName: k[1],
            groupName: k[2],
            type: "image",
            defaultValue: k[3]
          }), n.add(k[1]));
        });
        const x = new RegExp(
          be.IMAGE_FIELD.source,
          be.IMAGE_FIELD.flags
        );
        Array.from(h.matchAll(x)).forEach((k) => {
          k && k[1] && k[2] && !n.has(k[1]) && (e.push({
            fieldName: k[1],
            type: "image",
            defaultValue: k[2]
          }), n.add(k[1]));
        });
        const S = new RegExp(
          be.TEXT_FIELD_WITH_GROUP.source,
          be.TEXT_FIELD_WITH_GROUP.flags
        );
        Array.from(h.matchAll(S)).forEach((k) => {
          k && k[1] && k[2] && k[3] && !n.has(k[1]) && (e.push({
            fieldName: k[1],
            groupName: k[2],
            type: "text",
            defaultValue: k[3]
          }), n.add(k[1]));
        });
        const _ = new RegExp(
          be.TEXT_FIELD.source,
          be.TEXT_FIELD.flags
        );
        Array.from(h.matchAll(_)).forEach((k) => {
          k && k[0] && !k[0].endsWith(":rich}") && !k[0].endsWith(":image}") && !k[0].includes(".") && k[1] && k[2] && !n.has(k[1]) && (e.push({
            fieldName: k[1],
            type: "text",
            defaultValue: k[2]
          }), n.add(k[1]));
        });
        const P = new RegExp(
          be.SELECT_FIELD_WITH_GROUP.source,
          be.SELECT_FIELD_WITH_GROUP.flags
        );
        Array.from(h.matchAll(P)).forEach((k) => {
          if (k && k[1] && k[2] && k[3] && !n.has(k[1])) {
            const V = k[1], te = k[2], W = k[3];
            W.includes("|") ? e.push({
              fieldName: V,
              groupName: te,
              type: "select",
              options: W.split("|")
            }) : W.includes(",") && e.push({
              fieldName: V,
              groupName: te,
              type: "select-multiple",
              options: W.split(",")
            }), n.add(V);
          }
        }), (h.match(be.SELECT_FIELD) || []).forEach((k) => {
          const V = k.match(/\(\$(\w+)@:([^)]+)\)/);
          if (V && !n.has(V[1])) {
            const te = V[1], W = V[2];
            W.includes("|") ? e.push({
              fieldName: te,
              type: "select",
              options: W.split("|")
            }) : W.includes(",") && e.push({
              fieldName: te,
              type: "select-multiple",
              options: W.split(",")
            }), n.add(te);
          }
        });
        const $ = new RegExp(
          be.RADIO_CHECKBOX_FIELD_WITH_GROUP.source,
          be.RADIO_CHECKBOX_FIELD_WITH_GROUP.flags
        );
        Array.from(
          h.matchAll($)
        ).forEach((k) => {
          if (k && k[1] && k[2] && k[3] && !n.has(k[1])) {
            const V = k[1], te = k[2], W = k[3];
            W.includes("|") ? e.push({
              fieldName: V,
              groupName: te,
              type: "radio",
              options: W.split("|")
            }) : W.includes(",") && e.push({
              fieldName: V,
              groupName: te,
              type: "checkbox",
              options: W.split(",")
            }), n.add(V);
          }
        }), (h.match(be.RADIO_FIELD) || []).forEach((k) => {
          const V = k.match(/\(\$(\w+):([^)]+)\)/);
          if (V && !n.has(V[1])) {
            const te = V[1], W = V[2];
            W.includes("|") ? e.push({
              fieldName: te,
              type: "radio",
              options: W.split("|")
            }) : W.includes(",") && e.push({
              fieldName: te,
              type: "checkbox",
              options: W.split(",")
            }), n.add(te);
          }
        });
      }), Array.from(c.childNodes).forEach((p) => l(p));
      return;
    } else if (c.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
      Array.from(c.childNodes).forEach((u) => l(u));
      return;
    }
  };
  return Array.from(s.content.childNodes).forEach((c) => l(c)), e;
}
function Ym(t, e) {
  const n = Qd(), i = new n().parseFromString(`<template>${t}</template>`, "text/html").querySelector("template");
  if (!i || !i.content.firstElementChild)
    return console.warn("Failed to parse HTML:", t), t;
  const s = i.content.firstElementChild;
  return Object.entries(e).forEach(([l, a]) => {
    s.setAttribute(l, a);
  }), s.outerHTML;
}
function Qf(t, e, n, o) {
  const r = [...n, ...o];
  if (t) {
    const i = r.find((s) => s.id === t);
    if (i)
      return i.url;
  }
  if (e) {
    const i = r.find((s) => s.id === e);
    if (i)
      return console.warn(`Image not found: ${t}, using default: ${e}`), i.url;
  }
  return console.warn(`Image not found: ${t}, default: ${e}`), "";
}
function Zd(t, e, n, o, r, i = !0, s = [], l = []) {
  const a = Qd(), c = new a(), d = c.parseFromString(`<template>${t}</template>`, "text/html"), u = d.querySelector("template");
  if (!u || !u.content)
    return console.error("Failed to parse template HTML"), t;
  const f = (v) => {
    if (v.nodeType === Node.TEXT_NODE) {
      let w = v.textContent || "", T = new RegExp(
        be.RICH_TEXT_FIELD_WITH_GROUP.source,
        be.RICH_TEXT_FIELD_WITH_GROUP.flags
      ).exec(w), x = !1;
      if (T && v.parentNode ? x = !0 : T = new RegExp(
        be.RICH_TEXT_FIELD.source,
        be.RICH_TEXT_FIELD.flags
      ).exec(w), T && v.parentNode) {
        const _ = T[1], D = x ? T[3] : T[2];
        let P = e[_] || D;
        i || (P = A1(P));
        const U = v.parentNode, se = T.index || 0, $ = w.substring(0, se), B = w.substring(se + T[0].length);
        P ? P.trim().startsWith("<p") || (P = `<p>${P}</p>`) : P = "<p></p>";
        const oe = d.createElement("div");
        oe.innerHTML = P, $ && U.insertBefore(d.createTextNode($), v), Array.from(oe.childNodes).forEach((k) => {
          U.insertBefore(k.cloneNode(!0), v);
        }), B && U.insertBefore(d.createTextNode(B), v), v.parentNode && v.parentNode.removeChild(v);
        return;
      }
      let S = new RegExp(
        be.TEXTAREA_FIELD_WITH_GROUP.source,
        be.TEXTAREA_FIELD_WITH_GROUP.flags
      ).exec(w), I = !1;
      if (S && v.parentNode ? I = !0 : S = new RegExp(
        be.TEXTAREA_FIELD.source,
        be.TEXTAREA_FIELD.flags
      ).exec(w), S && v.parentNode) {
        const _ = S[1], D = I ? S[3] : S[2], P = e[_] ?? D ?? "", U = String(P), se = v.parentNode, $ = S.index || 0, B = w.substring(0, $), oe = w.substring($ + S[0].length);
        B && se.insertBefore(d.createTextNode(B), v);
        const k = U.split(`
`);
        if (k.forEach((V, te) => {
          V && se.insertBefore(d.createTextNode(V), v), te < k.length - 1 && se.insertBefore(d.createElement("br"), v);
        }), oe) {
          const V = d.createTextNode(oe);
          se.insertBefore(V, v), f(V);
        }
        v.parentNode && v.parentNode.removeChild(v);
        return;
      }
      w = w.replace(
        be.TEXT_FIELD_WITH_GROUP,
        (_, D, P, U) => e[D] || U
      ), w = w.replace(be.TEXT_FIELD, (_, D, P) => e[D] || P), v.textContent = w;
    } else if (v.nodeType === Node.ELEMENT_NODE) {
      const w = v;
      Array.from(w.attributes).forEach((C) => {
        let T = C.value;
        const x = C.name.toLowerCase();
        T = T.replace(
          be.RICH_TEXT_FIELD_WITH_GROUP,
          (A, S, I, _) => {
            const D = e[S] || _;
            return _n(String(D));
          }
        ), T = T.replace(be.RICH_TEXT_FIELD, (A, S, I) => {
          const _ = e[S] || I;
          return _n(String(_));
        }), T = T.replace(
          be.IMAGE_FIELD_WITH_GROUP,
          (A, S, I, _) => {
            const D = e[S] || _, P = Qf(
              D,
              _,
              s,
              l
            );
            return x === "href" || x === "src" ? yo(P || _) : _n(P || _);
          }
        ), T = T.replace(be.IMAGE_FIELD, (A, S, I) => {
          const _ = e[S] || I, D = Qf(_, I, s, l);
          return x === "href" || x === "src" ? yo(D || I) : _n(D || I);
        }), T = T.replace(
          be.TEXT_FIELD_WITH_GROUP,
          (A, S, I, _) => {
            const D = e[S] || _, P = String(D);
            return x === "href" || x === "src" || x === "action" ? yo(P) : _n(P);
          }
        ), T = T.replace(be.TEXT_FIELD, (A, S, I) => {
          const _ = e[S] || I, D = String(_);
          return x === "href" || x === "src" || x === "action" ? yo(D) : _n(D);
        }), C.value = T;
      });
    }
    Array.from(v.childNodes).forEach((w) => f(w));
  };
  f(u.content);
  const p = (v) => {
    if (v.nodeType === Node.TEXT_NODE) {
      let w = v.textContent || "";
      w = w.replace(
        be.SELECT_FIELD_WITH_GROUP,
        (C, T, x, A) => {
          if (A.includes("|"))
            return e[T] || A.split("|")[0];
          if (A.includes(",")) {
            const S = e[T] || [], I = A.split(",");
            return S.filter((_) => I.includes(_)).join(" ");
          }
          return e[T] || A;
        }
      ), w = w.replace(be.SELECT_FIELD, (C, T, x) => {
        if (x.includes("|"))
          return e[T] || x.split("|")[0];
        if (x.includes(",")) {
          const A = e[T] || [], S = x.split(",");
          return A.filter((I) => S.includes(I)).join(" ");
        }
        return e[T] || x;
      }), w = w.replace(
        be.RADIO_CHECKBOX_FIELD_WITH_GROUP,
        (C, T, x, A) => {
          if (A.includes("|"))
            return e[T] || A.split("|")[0];
          if (A.includes(",")) {
            const S = e[T] || [], I = A.split(",");
            return S.filter((_) => I.includes(_)).join(" ");
          }
          return e[T] || A;
        }
      ), w = w.replace(be.RADIO_FIELD, (C, T, x) => {
        if (x.includes("|"))
          return e[T] || x.split("|")[0];
        if (x.includes(",")) {
          const A = e[T] || [], S = x.split(",");
          return A.filter((I) => S.includes(I)).join(" ");
        }
        return e[T] || x;
      }), v.textContent = w;
    } else if (v.nodeType === Node.ELEMENT_NODE) {
      const w = v;
      Array.from(w.attributes).forEach((C) => {
        let T = C.value;
        const x = C.name.toLowerCase();
        T = T.replace(
          be.SELECT_FIELD_WITH_GROUP,
          (A, S, I, _) => {
            let D;
            if (_.includes("|"))
              D = e[S] || _.split("|")[0];
            else if (_.includes(",")) {
              const P = e[S] || [], U = _.split(",");
              D = P.filter((se) => U.includes(se)).join(" ");
            } else
              D = e[S] || _;
            return x === "href" || x === "src" || x === "action" ? yo(String(D)) : _n(String(D));
          }
        ), T = T.replace(be.SELECT_FIELD, (A, S, I) => {
          let _;
          if (I.includes("|"))
            _ = e[S] || I.split("|")[0];
          else if (I.includes(",")) {
            const D = e[S] || [], P = I.split(",");
            _ = D.filter((U) => P.includes(U)).join(" ");
          } else
            _ = e[S] || I;
          return x === "href" || x === "src" || x === "action" ? yo(String(_)) : _n(String(_));
        }), T = T.replace(
          be.RADIO_CHECKBOX_FIELD_WITH_GROUP,
          (A, S, I, _) => {
            let D;
            if (_.includes("|"))
              D = e[S] || _.split("|")[0];
            else if (_.includes(",")) {
              const P = e[S] || [], U = _.split(",");
              D = P.filter((se) => U.includes(se)).join(" ");
            } else
              D = e[S] || _;
            return x === "href" || x === "src" || x === "action" ? yo(String(D)) : _n(String(D));
          }
        ), T = T.replace(be.RADIO_FIELD, (A, S, I) => {
          let _;
          if (I.includes("|"))
            _ = e[S] || I.split("|")[0];
          else if (I.includes(",")) {
            const D = e[S] || [], P = I.split(",");
            _ = D.filter((U) => P.includes(U)).join(" ");
          } else
            _ = e[S] || I;
          return x === "href" || x === "src" || x === "action" ? yo(String(_)) : _n(String(_));
        }), C.value = T;
      });
    }
    v.childNodes.forEach((w) => p(w));
  };
  p(u.content), u.content.querySelectorAll("[z-if]").forEach((v) => {
    const w = v.getAttribute("z-if");
    w ? (e[w] !== void 0 ? e[w] : !0) ? v.removeAttribute("z-if") : v.remove() : v.removeAttribute("z-if");
  });
  const m = (v) => {
    v.forEach((w) => {
      var _;
      const C = w.getAttribute("z-slot") || "default", T = (_ = e.slots) == null ? void 0 : _[C];
      let x = [];
      if (Array.isArray(T) ? x = T : T && typeof T == "object" && T.children && (x = T.children), x.length === 0) {
        w.removeAttribute("z-slot"), i ? (w.setAttribute("data-zcode-empty-slot", C), w.setAttribute(
          "data-zcode-slot-path",
          n ? `${n}.slots.${C}` : `slots.${C}`
        ), w.innerHTML = `<div class="zcode-empty-slot" data-zcode-empty-slot-content>
            <button class="zcode-add-slot-btn" data-zcode-add-slot>+ パーツを追加</button>
          </div>`) : w.innerHTML = "";
        return;
      }
      const A = x.map((D, P) => {
        const U = n ? `${n}.slots.${C}.${P}` : `slots.${C}.${P}`;
        return r(D, U);
      }).join("");
      w.removeAttribute("z-slot");
      const I = c.parseFromString(`<template>${A}</template>`, "text/html").querySelector("template");
      if (I && I.content)
        for (w.innerHTML = ""; I.content.firstChild; )
          w.appendChild(I.content.firstChild);
      else
        w.innerHTML = A;
    });
  }, b = Array.from(u.content.querySelectorAll("[z-slot]"));
  return m(b), u.innerHTML;
}
function ka(t, e = !0) {
  function n(i) {
    const s = [...t.parts.common, ...t.parts.individual];
    for (const l of s) {
      const a = l.parts.find((c) => c.id === i);
      if (a)
        return a;
    }
    return null;
  }
  function o(i, s = "", l = /* @__PURE__ */ new Set()) {
    if (l.has(s))
      return console.warn(`循環参照を検出しました: ${s}`), `<div class="zcode-error-message">循環参照が検出されました: ${s}</div>`;
    l.add(s);
    const a = i.part_id, c = n(a);
    if (!c)
      return `<div class="zcode-error-message">パーツが見つかりません: ${a}</div>`;
    const d = Zd(
      c.body,
      i,
      s,
      n,
      (u, f) => o(u, f, l),
      e,
      t.images.common,
      t.images.individual
    );
    return e ? Ym(d, {
      "data-zcode-id": i.id,
      "data-zcode-path": s,
      "data-zcode-part": a
    }) : d;
  }
  return {
    fullPageHtml: qe(() => t.page.map((i, s) => (JSON.stringify(i), o(i, `page.${s}`))).join("")),
    renderComponentToHtml: o,
    findPart: n
  };
}
const Qm = /* @__PURE__ */ kt({
  __name: "ZeroCodePreview",
  props: {
    cmsData: { type: Object },
    allowDynamicContentInteraction: { type: Boolean }
  },
  setup(t, { expose: e }) {
    const n = t, { fullPageHtml: o } = ka(n.cmsData, !1), r = ue(null), i = qe(() => {
      var s;
      return ((s = r.value) == null ? void 0 : s.previewArea) || null;
    });
    return e({
      previewArea: i
    }), (s, l) => (H(), zt(qm, {
      ref_key: "previewAreaRef",
      ref: r,
      "cms-data": t.cmsData,
      "full-page-html": z(o),
      "allow-dynamic-content-interaction": t.allowDynamicContentInteraction
    }, null, 8, ["cms-data", "full-page-html", "allow-dynamic-content-interaction"]));
  }
}), _1 = { class: "zcode-toolbar" }, Zm = /* @__PURE__ */ kt({
  __name: "Toolbar",
  props: {
    currentMode: { type: String },
    viewMode: { type: String },
    availableModes: { type: Array },
    allowDynamicContentInteraction: { type: Boolean }
  },
  emits: ["switch-mode", "switch-view-mode", "open-settings", "toggle-dynamic-content"],
  setup(t, { emit: e }) {
    const n = t, o = e, r = (i) => {
      n.viewMode === "preview" ? (o("switch-view-mode", "manage"), We(() => {
        o("switch-mode", i);
      })) : o("switch-mode", i);
    };
    return (i, s) => (H(), q("div", _1, [
      g("button", {
        onClick: s[0] || (s[0] = (l) => i.$emit("switch-view-mode", t.viewMode === "preview" ? "manage" : "preview")),
        class: Se([{ active: t.viewMode === "preview" }, "zcode-view-mode-btn zcode-view-mode-preview"])
      }, [
        Z(z(Y0), { size: 16 }),
        s[6] || (s[6] = g("span", null, "表示", -1))
      ], 2),
      !t.availableModes || t.availableModes.includes("edit") ? (H(), q("button", {
        key: 0,
        onClick: s[1] || (s[1] = (l) => r("edit")),
        class: Se([{ active: t.currentMode === "edit" && t.viewMode === "manage" }, "zcode-mode-btn zcode-mode-edit"])
      }, [
        Z(z(Hm), { size: 16 }),
        s[7] || (s[7] = g("span", null, "編集", -1))
      ], 2)) : fe("", !0),
      !t.availableModes || t.availableModes.includes("add") ? (H(), q("button", {
        key: 1,
        onClick: s[2] || (s[2] = (l) => r("add")),
        class: Se([{ active: t.currentMode === "add" && t.viewMode === "manage" }, "zcode-mode-btn zcode-mode-add"])
      }, [
        Z(z(pr), { size: 16 }),
        s[8] || (s[8] = g("span", null, "追加", -1))
      ], 2)) : fe("", !0),
      !t.availableModes || t.availableModes.includes("reorder") ? (H(), q("button", {
        key: 2,
        onClick: s[3] || (s[3] = (l) => r("reorder")),
        class: Se([{ active: t.currentMode === "reorder" && t.viewMode === "manage" }, "zcode-mode-btn zcode-mode-reorder"])
      }, [
        Z(z(Wi), { size: 16 }),
        s[9] || (s[9] = g("span", null, "並べ替え", -1))
      ], 2)) : fe("", !0),
      !t.availableModes || t.availableModes.includes("delete") ? (H(), q("button", {
        key: 3,
        onClick: s[4] || (s[4] = (l) => r("delete")),
        class: Se([{ active: t.currentMode === "delete" && t.viewMode === "manage" }, "zcode-mode-btn zcode-mode-delete"])
      }, [
        Z(z(_o), { size: 16 }),
        s[10] || (s[10] = g("span", null, "削除", -1))
      ], 2)) : fe("", !0),
      g("button", {
        onClick: s[5] || (s[5] = (l) => i.$emit("open-settings")),
        class: "zcode-settings-btn",
        title: "設定"
      }, [
        Z(z(Wm), { size: 16 })
      ])
    ]));
  }
}), I1 = { class: "zcode-settings-panel-header" }, D1 = { class: "zcode-settings-panel-content" }, R1 = { key: 0 }, P1 = {
  key: 0,
  class: "zcode-setting-item"
}, $1 = { class: "zcode-setting-label" }, L1 = ["checked"], V1 = {
  key: 0,
  class: "zcode-setting-description"
}, F1 = {
  key: 1,
  class: "zcode-setting-item"
}, j1 = { class: "zcode-setting-label" }, B1 = ["checked"], H1 = {
  key: 0,
  class: "zcode-setting-description"
}, U1 = {
  key: 2,
  class: "zcode-setting-item"
}, W1 = { class: "zcode-setting-label" }, q1 = ["checked"], K1 = {
  key: 3,
  class: "zcode-setting-item"
}, G1 = {
  key: 1,
  class: "zcode-setting-item"
}, eg = /* @__PURE__ */ kt({
  __name: "SettingsPanel",
  props: {
    isOpen: { type: Boolean },
    viewMode: { type: String },
    mode: { type: String },
    allowDynamicContentInteraction: { type: Boolean },
    devRightPadding: { type: Boolean },
    enableContextMenu: { type: Boolean }
  },
  emits: ["close", "toggle-dynamic-content", "toggle-dev-padding", "toggle-context-menu"],
  setup(t) {
    const e = t, n = ue(!1), o = ue(!1), r = qe(() => e.devRightPadding !== void 0 ? e.devRightPadding : !1);
    return (i, s) => t.isOpen ? (H(), q("div", {
      key: 0,
      class: "zcode-settings-panel-overlay",
      onClick: s[7] || (s[7] = je((l) => i.$emit("close"), ["self"]))
    }, [
      g("div", {
        class: "zcode-settings-panel",
        onClick: s[6] || (s[6] = je(() => {
        }, ["stop"]))
      }, [
        g("div", I1, [
          s[8] || (s[8] = g("div", {
            class: "zcode-settings-panel-header-title",
            role: "heading",
            "aria-level": "3"
          }, "設定", -1)),
          g("button", {
            onClick: s[0] || (s[0] = (l) => i.$emit("close")),
            class: "zcode-close-btn",
            "aria-label": "閉じる"
          }, [
            Z(z(vt), { size: 18 })
          ])
        ]),
        g("div", D1, [
          t.viewMode === "manage" ? (H(), q("div", R1, [
            e.mode === "toolbar" || e.mode === void 0 ? (H(), q("div", P1, [
              g("label", $1, [
                g("input", {
                  type: "checkbox",
                  checked: e.allowDynamicContentInteraction ?? !1,
                  onChange: s[1] || (s[1] = (l) => i.$emit("toggle-dynamic-content", l.target.checked)),
                  class: "zcode-setting-checkbox"
                }, null, 40, L1),
                s[9] || (s[9] = g("span", null, "ページの動作を有効にする", -1)),
                g("button", {
                  onClick: s[2] || (s[2] = je((l) => n.value = !n.value, ["stop"])),
                  class: "zcode-info-btn",
                  type: "button",
                  title: "詳細情報"
                }, [
                  Z(z(Gc), { size: 16 })
                ])
              ]),
              n.value ? (H(), q("div", V1, " アコーディオン、タブ、モーダル、リンクなどの動的コンテンツの動作を有効にします。 ")) : fe("", !0)
            ])) : fe("", !0),
            e.mode === "toolbar" || e.mode === void 0 ? (H(), q("div", F1, [
              g("label", j1, [
                g("input", {
                  type: "checkbox",
                  checked: r.value,
                  onChange: s[3] || (s[3] = (l) => i.$emit("toggle-dev-padding", l.target.checked)),
                  class: "zcode-setting-checkbox"
                }, null, 40, B1),
                s[10] || (s[10] = g("span", null, "編集パネル分の余白をつける", -1)),
                g("button", {
                  onClick: s[4] || (s[4] = je((l) => o.value = !o.value, ["stop"])),
                  class: "zcode-info-btn",
                  type: "button",
                  title: "詳細情報"
                }, [
                  Z(z(Gc), { size: 16 })
                ])
              ]),
              o.value ? (H(), q("div", H1, " 編集パネル表示時にコンテンツの右側に余白を追加します。 ")) : fe("", !0)
            ])) : fe("", !0),
            e.mode === "toolbar" || e.mode === void 0 ? (H(), q("div", U1, [
              g("label", W1, [
                g("input", {
                  type: "checkbox",
                  checked: e.enableContextMenu ?? !1,
                  onChange: s[5] || (s[5] = (l) => i.$emit("toggle-context-menu", l.target.checked)),
                  class: "zcode-setting-checkbox"
                }, null, 40, q1),
                s[11] || (s[11] = g("span", null, "右クリックメニューを有効にする", -1))
              ])
            ])) : fe("", !0),
            e.mode === "dev-tabs" ? (H(), q("div", K1, [...s[12] || (s[12] = [
              g("div", { class: "zcode-setting-info" }, " 設定項目はありません。 ", -1)
            ])])) : fe("", !0)
          ])) : (H(), q("div", G1, [...s[13] || (s[13] = [
            g("div", { class: "zcode-setting-info" }, " 表示モードでは動的コンテンツ（アコーディオン、タブ、モーダル、リンクなど）は常に有効です。 ", -1)
          ])]))
        ])
      ])
    ])) : fe("", !0);
  }
});
function St(t) {
  this.content = t;
}
St.prototype = {
  constructor: St,
  find: function(t) {
    for (var e = 0; e < this.content.length; e += 2)
      if (this.content[e] === t) return e;
    return -1;
  },
  // :: (string) → ?any
  // Retrieve the value stored under `key`, or return undefined when
  // no such key exists.
  get: function(t) {
    var e = this.find(t);
    return e == -1 ? void 0 : this.content[e + 1];
  },
  // :: (string, any, ?string) → OrderedMap
  // Create a new map by replacing the value of `key` with a new
  // value, or adding a binding to the end of the map. If `newKey` is
  // given, the key of the binding will be replaced with that key.
  update: function(t, e, n) {
    var o = n && n != t ? this.remove(n) : this, r = o.find(t), i = o.content.slice();
    return r == -1 ? i.push(n || t, e) : (i[r + 1] = e, n && (i[r] = n)), new St(i);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(t) {
    var e = this.find(t);
    if (e == -1) return this;
    var n = this.content.slice();
    return n.splice(e, 2), new St(n);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(t, e) {
    return new St([t, e].concat(this.remove(t).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(t, e) {
    var n = this.remove(t).content.slice();
    return n.push(t, e), new St(n);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(t, e, n) {
    var o = this.remove(e), r = o.content.slice(), i = o.find(t);
    return r.splice(i == -1 ? r.length : i, 0, e, n), new St(r);
  },
  // :: ((key: string, value: any))
  // Call the given function for each key/value pair in the map, in
  // order.
  forEach: function(t) {
    for (var e = 0; e < this.content.length; e += 2)
      t(this.content[e], this.content[e + 1]);
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by prepending the keys in this map that don't
  // appear in `map` before the keys in `map`.
  prepend: function(t) {
    return t = St.from(t), t.size ? new St(t.content.concat(this.subtract(t).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(t) {
    return t = St.from(t), t.size ? new St(this.subtract(t).content.concat(t.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(t) {
    var e = this;
    t = St.from(t);
    for (var n = 0; n < t.content.length; n += 2)
      e = e.remove(t.content[n]);
    return e;
  },
  // :: () → Object
  // Turn ordered map into a plain object.
  toObject: function() {
    var t = {};
    return this.forEach(function(e, n) {
      t[e] = n;
    }), t;
  },
  // :: number
  // The amount of keys in this map.
  get size() {
    return this.content.length >> 1;
  }
};
St.from = function(t) {
  if (t instanceof St) return t;
  var e = [];
  if (t) for (var n in t) e.push(n, t[n]);
  return new St(e);
};
function tg(t, e, n) {
  for (let o = 0; ; o++) {
    if (o == t.childCount || o == e.childCount)
      return t.childCount == e.childCount ? null : n;
    let r = t.child(o), i = e.child(o);
    if (r == i) {
      n += r.nodeSize;
      continue;
    }
    if (!r.sameMarkup(i))
      return n;
    if (r.isText && r.text != i.text) {
      for (let s = 0; r.text[s] == i.text[s]; s++)
        n++;
      return n;
    }
    if (r.content.size || i.content.size) {
      let s = tg(r.content, i.content, n + 1);
      if (s != null)
        return s;
    }
    n += r.nodeSize;
  }
}
function ng(t, e, n, o) {
  for (let r = t.childCount, i = e.childCount; ; ) {
    if (r == 0 || i == 0)
      return r == i ? null : { a: n, b: o };
    let s = t.child(--r), l = e.child(--i), a = s.nodeSize;
    if (s == l) {
      n -= a, o -= a;
      continue;
    }
    if (!s.sameMarkup(l))
      return { a: n, b: o };
    if (s.isText && s.text != l.text) {
      let c = 0, d = Math.min(s.text.length, l.text.length);
      for (; c < d && s.text[s.text.length - c - 1] == l.text[l.text.length - c - 1]; )
        c++, n--, o--;
      return { a: n, b: o };
    }
    if (s.content.size || l.content.size) {
      let c = ng(s.content, l.content, n - 1, o - 1);
      if (c)
        return c;
    }
    n -= a, o -= a;
  }
}
class ee {
  /**
  @internal
  */
  constructor(e, n) {
    if (this.content = e, this.size = n || 0, n == null)
      for (let o = 0; o < e.length; o++)
        this.size += e[o].nodeSize;
  }
  /**
  Invoke a callback for all descendant nodes between the given two
  positions (relative to start of this fragment). Doesn't descend
  into a node when the callback returns `false`.
  */
  nodesBetween(e, n, o, r = 0, i) {
    for (let s = 0, l = 0; l < n; s++) {
      let a = this.content[s], c = l + a.nodeSize;
      if (c > e && o(a, r + l, i || null, s) !== !1 && a.content.size) {
        let d = l + 1;
        a.nodesBetween(Math.max(0, e - d), Math.min(a.content.size, n - d), o, r + d);
      }
      l = c;
    }
  }
  /**
  Call the given callback for every descendant node. `pos` will be
  relative to the start of the fragment. The callback may return
  `false` to prevent traversal of a given node's children.
  */
  descendants(e) {
    this.nodesBetween(0, this.size, e);
  }
  /**
  Extract the text between `from` and `to`. See the same method on
  [`Node`](https://prosemirror.net/docs/ref/#model.Node.textBetween).
  */
  textBetween(e, n, o, r) {
    let i = "", s = !0;
    return this.nodesBetween(e, n, (l, a) => {
      let c = l.isText ? l.text.slice(Math.max(e, a) - a, n - a) : l.isLeaf ? r ? typeof r == "function" ? r(l) : r : l.type.spec.leafText ? l.type.spec.leafText(l) : "" : "";
      l.isBlock && (l.isLeaf && c || l.isTextblock) && o && (s ? s = !1 : i += o), i += c;
    }, 0), i;
  }
  /**
  Create a new fragment containing the combined content of this
  fragment and the other.
  */
  append(e) {
    if (!e.size)
      return this;
    if (!this.size)
      return e;
    let n = this.lastChild, o = e.firstChild, r = this.content.slice(), i = 0;
    for (n.isText && n.sameMarkup(o) && (r[r.length - 1] = n.withText(n.text + o.text), i = 1); i < e.content.length; i++)
      r.push(e.content[i]);
    return new ee(r, this.size + e.size);
  }
  /**
  Cut out the sub-fragment between the two given positions.
  */
  cut(e, n = this.size) {
    if (e == 0 && n == this.size)
      return this;
    let o = [], r = 0;
    if (n > e)
      for (let i = 0, s = 0; s < n; i++) {
        let l = this.content[i], a = s + l.nodeSize;
        a > e && ((s < e || a > n) && (l.isText ? l = l.cut(Math.max(0, e - s), Math.min(l.text.length, n - s)) : l = l.cut(Math.max(0, e - s - 1), Math.min(l.content.size, n - s - 1))), o.push(l), r += l.nodeSize), s = a;
      }
    return new ee(o, r);
  }
  /**
  @internal
  */
  cutByIndex(e, n) {
    return e == n ? ee.empty : e == 0 && n == this.content.length ? this : new ee(this.content.slice(e, n));
  }
  /**
  Create a new fragment in which the node at the given index is
  replaced by the given node.
  */
  replaceChild(e, n) {
    let o = this.content[e];
    if (o == n)
      return this;
    let r = this.content.slice(), i = this.size + n.nodeSize - o.nodeSize;
    return r[e] = n, new ee(r, i);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new ee([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new ee(this.content.concat(e), this.size + e.nodeSize);
  }
  /**
  Compare this fragment to another one.
  */
  eq(e) {
    if (this.content.length != e.content.length)
      return !1;
    for (let n = 0; n < this.content.length; n++)
      if (!this.content[n].eq(e.content[n]))
        return !1;
    return !0;
  }
  /**
  The first child of the fragment, or `null` if it is empty.
  */
  get firstChild() {
    return this.content.length ? this.content[0] : null;
  }
  /**
  The last child of the fragment, or `null` if it is empty.
  */
  get lastChild() {
    return this.content.length ? this.content[this.content.length - 1] : null;
  }
  /**
  The number of child nodes in this fragment.
  */
  get childCount() {
    return this.content.length;
  }
  /**
  Get the child node at the given index. Raise an error when the
  index is out of range.
  */
  child(e) {
    let n = this.content[e];
    if (!n)
      throw new RangeError("Index " + e + " out of range for " + this);
    return n;
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(e) {
    return this.content[e] || null;
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(e) {
    for (let n = 0, o = 0; n < this.content.length; n++) {
      let r = this.content[n];
      e(r, o, n), o += r.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, n = 0) {
    return tg(this, e, n);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, n = this.size, o = e.size) {
    return ng(this, e, n, o);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Ms(0, e);
    if (e == this.size)
      return Ms(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let n = 0, o = 0; ; n++) {
      let r = this.child(n), i = o + r.nodeSize;
      if (i >= e)
        return i == e ? Ms(n + 1, i) : Ms(n, o);
      o = i;
    }
  }
  /**
  Return a debugging string that describes this fragment.
  */
  toString() {
    return "<" + this.toStringInner() + ">";
  }
  /**
  @internal
  */
  toStringInner() {
    return this.content.join(", ");
  }
  /**
  Create a JSON-serializeable representation of this fragment.
  */
  toJSON() {
    return this.content.length ? this.content.map((e) => e.toJSON()) : null;
  }
  /**
  Deserialize a fragment from its JSON representation.
  */
  static fromJSON(e, n) {
    if (!n)
      return ee.empty;
    if (!Array.isArray(n))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return new ee(n.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return ee.empty;
    let n, o = 0;
    for (let r = 0; r < e.length; r++) {
      let i = e[r];
      o += i.nodeSize, r && i.isText && e[r - 1].sameMarkup(i) ? (n || (n = e.slice(0, r)), n[n.length - 1] = i.withText(n[n.length - 1].text + i.text)) : n && n.push(i);
    }
    return new ee(n || e, o);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return ee.empty;
    if (e instanceof ee)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new ee([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
ee.empty = new ee([], 0);
const nc = { index: 0, offset: 0 };
function Ms(t, e) {
  return nc.index = t, nc.offset = e, nc;
}
function xl(t, e) {
  if (t === e)
    return !0;
  if (!(t && typeof t == "object") || !(e && typeof e == "object"))
    return !1;
  let n = Array.isArray(t);
  if (Array.isArray(e) != n)
    return !1;
  if (n) {
    if (t.length != e.length)
      return !1;
    for (let o = 0; o < t.length; o++)
      if (!xl(t[o], e[o]))
        return !1;
  } else {
    for (let o in t)
      if (!(o in e) || !xl(t[o], e[o]))
        return !1;
    for (let o in e)
      if (!(o in t))
        return !1;
  }
  return !0;
}
let Ge = class Zc {
  /**
  @internal
  */
  constructor(e, n) {
    this.type = e, this.attrs = n;
  }
  /**
  Given a set of marks, create a new set which contains this one as
  well, in the right position. If this mark is already in the set,
  the set itself is returned. If any marks that are set to be
  [exclusive](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) with this mark are present,
  those are replaced by this one.
  */
  addToSet(e) {
    let n, o = !1;
    for (let r = 0; r < e.length; r++) {
      let i = e[r];
      if (this.eq(i))
        return e;
      if (this.type.excludes(i.type))
        n || (n = e.slice(0, r));
      else {
        if (i.type.excludes(this.type))
          return e;
        !o && i.type.rank > this.type.rank && (n || (n = e.slice(0, r)), n.push(this), o = !0), n && n.push(i);
      }
    }
    return n || (n = e.slice()), o || n.push(this), n;
  }
  /**
  Remove this mark from the given set, returning a new set. If this
  mark is not in the set, the set itself is returned.
  */
  removeFromSet(e) {
    for (let n = 0; n < e.length; n++)
      if (this.eq(e[n]))
        return e.slice(0, n).concat(e.slice(n + 1));
    return e;
  }
  /**
  Test whether this mark is in the given set of marks.
  */
  isInSet(e) {
    for (let n = 0; n < e.length; n++)
      if (this.eq(e[n]))
        return !0;
    return !1;
  }
  /**
  Test whether this mark has the same type and attributes as
  another mark.
  */
  eq(e) {
    return this == e || this.type == e.type && xl(this.attrs, e.attrs);
  }
  /**
  Convert this mark to a JSON-serializeable representation.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let n in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return e;
  }
  /**
  Deserialize a mark from JSON.
  */
  static fromJSON(e, n) {
    if (!n)
      throw new RangeError("Invalid input for Mark.fromJSON");
    let o = e.marks[n.type];
    if (!o)
      throw new RangeError(`There is no mark type ${n.type} in this schema`);
    let r = o.create(n.attrs);
    return o.checkAttrs(r.attrs), r;
  }
  /**
  Test whether two sets of marks are identical.
  */
  static sameSet(e, n) {
    if (e == n)
      return !0;
    if (e.length != n.length)
      return !1;
    for (let o = 0; o < e.length; o++)
      if (!e[o].eq(n[o]))
        return !1;
    return !0;
  }
  /**
  Create a properly sorted mark set from null, a single mark, or an
  unsorted array of marks.
  */
  static setFrom(e) {
    if (!e || Array.isArray(e) && e.length == 0)
      return Zc.none;
    if (e instanceof Zc)
      return [e];
    let n = e.slice();
    return n.sort((o, r) => o.type.rank - r.type.rank), n;
  }
};
Ge.none = [];
class wl extends Error {
}
class he {
  /**
  Create a slice. When specifying a non-zero open depth, you must
  make sure that there are nodes of at least that depth at the
  appropriate side of the fragment—i.e. if the fragment is an
  empty paragraph node, `openStart` and `openEnd` can't be greater
  than 1.
  
  It is not necessary for the content of open nodes to conform to
  the schema's content constraints, though it should be a valid
  start/end/middle for such a node, depending on which sides are
  open.
  */
  constructor(e, n, o) {
    this.content = e, this.openStart = n, this.openEnd = o;
  }
  /**
  The size this slice would add when inserted into a document.
  */
  get size() {
    return this.content.size - this.openStart - this.openEnd;
  }
  /**
  @internal
  */
  insertAt(e, n) {
    let o = rg(this.content, e + this.openStart, n);
    return o && new he(o, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, n) {
    return new he(og(this.content, e + this.openStart, n + this.openStart), this.openStart, this.openEnd);
  }
  /**
  Tests whether this slice is equal to another slice.
  */
  eq(e) {
    return this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd;
  }
  /**
  @internal
  */
  toString() {
    return this.content + "(" + this.openStart + "," + this.openEnd + ")";
  }
  /**
  Convert a slice to a JSON-serializable representation.
  */
  toJSON() {
    if (!this.content.size)
      return null;
    let e = { content: this.content.toJSON() };
    return this.openStart > 0 && (e.openStart = this.openStart), this.openEnd > 0 && (e.openEnd = this.openEnd), e;
  }
  /**
  Deserialize a slice from its JSON representation.
  */
  static fromJSON(e, n) {
    if (!n)
      return he.empty;
    let o = n.openStart || 0, r = n.openEnd || 0;
    if (typeof o != "number" || typeof r != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new he(ee.fromJSON(e, n.content), o, r);
  }
  /**
  Create a slice from a fragment by taking the maximum possible
  open value on both side of the fragment.
  */
  static maxOpen(e, n = !0) {
    let o = 0, r = 0;
    for (let i = e.firstChild; i && !i.isLeaf && (n || !i.type.spec.isolating); i = i.firstChild)
      o++;
    for (let i = e.lastChild; i && !i.isLeaf && (n || !i.type.spec.isolating); i = i.lastChild)
      r++;
    return new he(e, o, r);
  }
}
he.empty = new he(ee.empty, 0, 0);
function og(t, e, n) {
  let { index: o, offset: r } = t.findIndex(e), i = t.maybeChild(o), { index: s, offset: l } = t.findIndex(n);
  if (r == e || i.isText) {
    if (l != n && !t.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return t.cut(0, e).append(t.cut(n));
  }
  if (o != s)
    throw new RangeError("Removing non-flat range");
  return t.replaceChild(o, i.copy(og(i.content, e - r - 1, n - r - 1)));
}
function rg(t, e, n, o) {
  let { index: r, offset: i } = t.findIndex(e), s = t.maybeChild(r);
  if (i == e || s.isText)
    return o && !o.canReplace(r, r, n) ? null : t.cut(0, e).append(n).append(t.cut(e));
  let l = rg(s.content, e - i - 1, n, s);
  return l && t.replaceChild(r, s.copy(l));
}
function J1(t, e, n) {
  if (n.openStart > t.depth)
    throw new wl("Inserted content deeper than insertion position");
  if (t.depth - n.openStart != e.depth - n.openEnd)
    throw new wl("Inconsistent open depths");
  return ig(t, e, n, 0);
}
function ig(t, e, n, o) {
  let r = t.index(o), i = t.node(o);
  if (r == e.index(o) && o < t.depth - n.openStart) {
    let s = ig(t, e, n, o + 1);
    return i.copy(i.content.replaceChild(r, s));
  } else if (n.content.size)
    if (!n.openStart && !n.openEnd && t.depth == o && e.depth == o) {
      let s = t.parent, l = s.content;
      return gr(s, l.cut(0, t.parentOffset).append(n.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = X1(n, t);
      return gr(i, lg(t, s, l, e, o));
    }
  else return gr(i, kl(t, e, o));
}
function sg(t, e) {
  if (!e.type.compatibleContent(t.type))
    throw new wl("Cannot join " + e.type.name + " onto " + t.type.name);
}
function ed(t, e, n) {
  let o = t.node(n);
  return sg(o, e.node(n)), o;
}
function mr(t, e) {
  let n = e.length - 1;
  n >= 0 && t.isText && t.sameMarkup(e[n]) ? e[n] = t.withText(e[n].text + t.text) : e.push(t);
}
function Oi(t, e, n, o) {
  let r = (e || t).node(n), i = 0, s = e ? e.index(n) : r.childCount;
  t && (i = t.index(n), t.depth > n ? i++ : t.textOffset && (mr(t.nodeAfter, o), i++));
  for (let l = i; l < s; l++)
    mr(r.child(l), o);
  e && e.depth == n && e.textOffset && mr(e.nodeBefore, o);
}
function gr(t, e) {
  return t.type.checkContent(e), t.copy(e);
}
function lg(t, e, n, o, r) {
  let i = t.depth > r && ed(t, e, r + 1), s = o.depth > r && ed(n, o, r + 1), l = [];
  return Oi(null, t, r, l), i && s && e.index(r) == n.index(r) ? (sg(i, s), mr(gr(i, lg(t, e, n, o, r + 1)), l)) : (i && mr(gr(i, kl(t, e, r + 1)), l), Oi(e, n, r, l), s && mr(gr(s, kl(n, o, r + 1)), l)), Oi(o, null, r, l), new ee(l);
}
function kl(t, e, n) {
  let o = [];
  if (Oi(null, t, n, o), t.depth > n) {
    let r = ed(t, e, n + 1);
    mr(gr(r, kl(t, e, n + 1)), o);
  }
  return Oi(e, null, n, o), new ee(o);
}
function X1(t, e) {
  let n = e.depth - t.openStart, r = e.node(n).copy(t.content);
  for (let i = n - 1; i >= 0; i--)
    r = e.node(i).copy(ee.from(r));
  return {
    start: r.resolveNoCache(t.openStart + n),
    end: r.resolveNoCache(r.content.size - t.openEnd - n)
  };
}
class Gi {
  /**
  @internal
  */
  constructor(e, n, o) {
    this.pos = e, this.path = n, this.parentOffset = o, this.depth = n.length / 3 - 1;
  }
  /**
  @internal
  */
  resolveDepth(e) {
    return e == null ? this.depth : e < 0 ? this.depth + e : e;
  }
  /**
  The parent node that the position points into. Note that even if
  a position points into a text node, that node is not considered
  the parent—text nodes are ‘flat’ in this model, and have no content.
  */
  get parent() {
    return this.node(this.depth);
  }
  /**
  The root node in which the position was resolved.
  */
  get doc() {
    return this.node(0);
  }
  /**
  The ancestor node at the given level. `p.node(p.depth)` is the
  same as `p.parent`.
  */
  node(e) {
    return this.path[this.resolveDepth(e) * 3];
  }
  /**
  The index into the ancestor at the given level. If this points
  at the 3rd node in the 2nd paragraph on the top level, for
  example, `p.index(0)` is 1 and `p.index(1)` is 2.
  */
  index(e) {
    return this.path[this.resolveDepth(e) * 3 + 1];
  }
  /**
  The index pointing after this position into the ancestor at the
  given level.
  */
  indexAfter(e) {
    return e = this.resolveDepth(e), this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1);
  }
  /**
  The (absolute) position at the start of the node at the given
  level.
  */
  start(e) {
    return e = this.resolveDepth(e), e == 0 ? 0 : this.path[e * 3 - 1] + 1;
  }
  /**
  The (absolute) position at the end of the node at the given
  level.
  */
  end(e) {
    return e = this.resolveDepth(e), this.start(e) + this.node(e).content.size;
  }
  /**
  The (absolute) position directly before the wrapping node at the
  given level, or, when `depth` is `this.depth + 1`, the original
  position.
  */
  before(e) {
    if (e = this.resolveDepth(e), !e)
      throw new RangeError("There is no position before the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1];
  }
  /**
  The (absolute) position directly after the wrapping node at the
  given level, or the original position when `depth` is `this.depth + 1`.
  */
  after(e) {
    if (e = this.resolveDepth(e), !e)
      throw new RangeError("There is no position after the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] + this.path[e * 3].nodeSize;
  }
  /**
  When this position points into a text node, this returns the
  distance between the position and the start of the text node.
  Will be zero for positions that point between nodes.
  */
  get textOffset() {
    return this.pos - this.path[this.path.length - 1];
  }
  /**
  Get the node directly after the position, if any. If the position
  points into a text node, only the part of that node after the
  position is returned.
  */
  get nodeAfter() {
    let e = this.parent, n = this.index(this.depth);
    if (n == e.childCount)
      return null;
    let o = this.pos - this.path[this.path.length - 1], r = e.child(n);
    return o ? e.child(n).cut(o) : r;
  }
  /**
  Get the node directly before the position, if any. If the
  position points into a text node, only the part of that node
  before the position is returned.
  */
  get nodeBefore() {
    let e = this.index(this.depth), n = this.pos - this.path[this.path.length - 1];
    return n ? this.parent.child(e).cut(0, n) : e == 0 ? null : this.parent.child(e - 1);
  }
  /**
  Get the position at the given index in the parent node at the
  given depth (which defaults to `this.depth`).
  */
  posAtIndex(e, n) {
    n = this.resolveDepth(n);
    let o = this.path[n * 3], r = n == 0 ? 0 : this.path[n * 3 - 1] + 1;
    for (let i = 0; i < e; i++)
      r += o.child(i).nodeSize;
    return r;
  }
  /**
  Get the marks at this position, factoring in the surrounding
  marks' [`inclusive`](https://prosemirror.net/docs/ref/#model.MarkSpec.inclusive) property. If the
  position is at the start of a non-empty node, the marks of the
  node after it (if any) are returned.
  */
  marks() {
    let e = this.parent, n = this.index();
    if (e.content.size == 0)
      return Ge.none;
    if (this.textOffset)
      return e.child(n).marks;
    let o = e.maybeChild(n - 1), r = e.maybeChild(n);
    if (!o) {
      let l = o;
      o = r, r = l;
    }
    let i = o.marks;
    for (var s = 0; s < i.length; s++)
      i[s].type.spec.inclusive === !1 && (!r || !i[s].isInSet(r.marks)) && (i = i[s--].removeFromSet(i));
    return i;
  }
  /**
  Get the marks after the current position, if any, except those
  that are non-inclusive and not present at position `$end`. This
  is mostly useful for getting the set of marks to preserve after a
  deletion. Will return `null` if this position is at the end of
  its parent node or its parent node isn't a textblock (in which
  case no marks should be preserved).
  */
  marksAcross(e) {
    let n = this.parent.maybeChild(this.index());
    if (!n || !n.isInline)
      return null;
    let o = n.marks, r = e.parent.maybeChild(e.index());
    for (var i = 0; i < o.length; i++)
      o[i].type.spec.inclusive === !1 && (!r || !o[i].isInSet(r.marks)) && (o = o[i--].removeFromSet(o));
    return o;
  }
  /**
  The depth up to which this position and the given (non-resolved)
  position share the same parent nodes.
  */
  sharedDepth(e) {
    for (let n = this.depth; n > 0; n--)
      if (this.start(n) <= e && this.end(n) >= e)
        return n;
    return 0;
  }
  /**
  Returns a range based on the place where this position and the
  given position diverge around block content. If both point into
  the same textblock, for example, a range around that textblock
  will be returned. If they point into different blocks, the range
  around those blocks in their shared ancestor is returned. You can
  pass in an optional predicate that will be called with a parent
  node to see if a range into that parent is acceptable.
  */
  blockRange(e = this, n) {
    if (e.pos < this.pos)
      return e.blockRange(this);
    for (let o = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); o >= 0; o--)
      if (e.pos <= this.end(o) && (!n || n(this.node(o))))
        return new El(this, e, o);
    return null;
  }
  /**
  Query whether the given position shares the same parent node.
  */
  sameParent(e) {
    return this.pos - this.parentOffset == e.pos - e.parentOffset;
  }
  /**
  Return the greater of this and the given position.
  */
  max(e) {
    return e.pos > this.pos ? e : this;
  }
  /**
  Return the smaller of this and the given position.
  */
  min(e) {
    return e.pos < this.pos ? e : this;
  }
  /**
  @internal
  */
  toString() {
    let e = "";
    for (let n = 1; n <= this.depth; n++)
      e += (e ? "/" : "") + this.node(n).type.name + "_" + this.index(n - 1);
    return e + ":" + this.parentOffset;
  }
  /**
  @internal
  */
  static resolve(e, n) {
    if (!(n >= 0 && n <= e.content.size))
      throw new RangeError("Position " + n + " out of range");
    let o = [], r = 0, i = n;
    for (let s = e; ; ) {
      let { index: l, offset: a } = s.content.findIndex(i), c = i - a;
      if (o.push(s, l, r + a), !c || (s = s.child(l), s.isText))
        break;
      i = c - 1, r += a + 1;
    }
    return new Gi(n, o, i);
  }
  /**
  @internal
  */
  static resolveCached(e, n) {
    let o = Zf.get(e);
    if (o)
      for (let i = 0; i < o.elts.length; i++) {
        let s = o.elts[i];
        if (s.pos == n)
          return s;
      }
    else
      Zf.set(e, o = new Y1());
    let r = o.elts[o.i] = Gi.resolve(e, n);
    return o.i = (o.i + 1) % Q1, r;
  }
}
class Y1 {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Q1 = 12, Zf = /* @__PURE__ */ new WeakMap();
class El {
  /**
  Construct a node range. `$from` and `$to` should point into the
  same node until at least the given `depth`, since a node range
  denotes an adjacent set of nodes in a single parent node.
  */
  constructor(e, n, o) {
    this.$from = e, this.$to = n, this.depth = o;
  }
  /**
  The position at the start of the range.
  */
  get start() {
    return this.$from.before(this.depth + 1);
  }
  /**
  The position at the end of the range.
  */
  get end() {
    return this.$to.after(this.depth + 1);
  }
  /**
  The parent node that the range points into.
  */
  get parent() {
    return this.$from.node(this.depth);
  }
  /**
  The start index of the range in the parent node.
  */
  get startIndex() {
    return this.$from.index(this.depth);
  }
  /**
  The end index of the range in the parent node.
  */
  get endIndex() {
    return this.$to.indexAfter(this.depth);
  }
}
const Z1 = /* @__PURE__ */ Object.create(null);
let Io = class td {
  /**
  @internal
  */
  constructor(e, n, o, r = Ge.none) {
    this.type = e, this.attrs = n, this.marks = r, this.content = o || ee.empty;
  }
  /**
  The array of this node's child nodes.
  */
  get children() {
    return this.content.content;
  }
  /**
  The size of this node, as defined by the integer-based [indexing
  scheme](https://prosemirror.net/docs/guide/#doc.indexing). For text nodes, this is the
  amount of characters. For other leaf nodes, it is one. For
  non-leaf nodes, it is the size of the content plus two (the
  start and end token).
  */
  get nodeSize() {
    return this.isLeaf ? 1 : 2 + this.content.size;
  }
  /**
  The number of children that the node has.
  */
  get childCount() {
    return this.content.childCount;
  }
  /**
  Get the child node at the given index. Raises an error when the
  index is out of range.
  */
  child(e) {
    return this.content.child(e);
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(e) {
    return this.content.maybeChild(e);
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(e) {
    this.content.forEach(e);
  }
  /**
  Invoke a callback for all descendant nodes recursively between
  the given two positions that are relative to start of this
  node's content. The callback is invoked with the node, its
  position relative to the original node (method receiver),
  its parent node, and its child index. When the callback returns
  false for a given node, that node's children will not be
  recursed over. The last parameter can be used to specify a
  starting position to count from.
  */
  nodesBetween(e, n, o, r = 0) {
    this.content.nodesBetween(e, n, o, r, this);
  }
  /**
  Call the given callback for every descendant node. Doesn't
  descend into a node when the callback returns `false`.
  */
  descendants(e) {
    this.nodesBetween(0, this.content.size, e);
  }
  /**
  Concatenates all the text nodes found in this fragment and its
  children.
  */
  get textContent() {
    return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
  }
  /**
  Get all text between positions `from` and `to`. When
  `blockSeparator` is given, it will be inserted to separate text
  from different block nodes. If `leafText` is given, it'll be
  inserted for every non-text leaf node encountered, otherwise
  [`leafText`](https://prosemirror.net/docs/ref/#model.NodeSpec.leafText) will be used.
  */
  textBetween(e, n, o, r) {
    return this.content.textBetween(e, n, o, r);
  }
  /**
  Returns this node's first child, or `null` if there are no
  children.
  */
  get firstChild() {
    return this.content.firstChild;
  }
  /**
  Returns this node's last child, or `null` if there are no
  children.
  */
  get lastChild() {
    return this.content.lastChild;
  }
  /**
  Test whether two nodes represent the same piece of document.
  */
  eq(e) {
    return this == e || this.sameMarkup(e) && this.content.eq(e.content);
  }
  /**
  Compare the markup (type, attributes, and marks) of this node to
  those of another. Returns `true` if both have the same markup.
  */
  sameMarkup(e) {
    return this.hasMarkup(e.type, e.attrs, e.marks);
  }
  /**
  Check whether this node's markup correspond to the given type,
  attributes, and marks.
  */
  hasMarkup(e, n, o) {
    return this.type == e && xl(this.attrs, n || e.defaultAttrs || Z1) && Ge.sameSet(this.marks, o || Ge.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new td(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new td(this.type, this.attrs, this.content, e);
  }
  /**
  Create a copy of this node with only the content between the
  given positions. If `to` is not given, it defaults to the end of
  the node.
  */
  cut(e, n = this.content.size) {
    return e == 0 && n == this.content.size ? this : this.copy(this.content.cut(e, n));
  }
  /**
  Cut out the part of the document between the given positions, and
  return it as a `Slice` object.
  */
  slice(e, n = this.content.size, o = !1) {
    if (e == n)
      return he.empty;
    let r = this.resolve(e), i = this.resolve(n), s = o ? 0 : r.sharedDepth(n), l = r.start(s), c = r.node(s).content.cut(r.pos - l, i.pos - l);
    return new he(c, r.depth - s, i.depth - s);
  }
  /**
  Replace the part of the document between the given positions with
  the given slice. The slice must 'fit', meaning its open sides
  must be able to connect to the surrounding content, and its
  content nodes must be valid children for the node they are placed
  into. If any of this is violated, an error of type
  [`ReplaceError`](https://prosemirror.net/docs/ref/#model.ReplaceError) is thrown.
  */
  replace(e, n, o) {
    return J1(this.resolve(e), this.resolve(n), o);
  }
  /**
  Find the node directly after the given position.
  */
  nodeAt(e) {
    for (let n = this; ; ) {
      let { index: o, offset: r } = n.content.findIndex(e);
      if (n = n.maybeChild(o), !n)
        return null;
      if (r == e || n.isText)
        return n;
      e -= r + 1;
    }
  }
  /**
  Find the (direct) child node after the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childAfter(e) {
    let { index: n, offset: o } = this.content.findIndex(e);
    return { node: this.content.maybeChild(n), index: n, offset: o };
  }
  /**
  Find the (direct) child node before the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childBefore(e) {
    if (e == 0)
      return { node: null, index: 0, offset: 0 };
    let { index: n, offset: o } = this.content.findIndex(e);
    if (o < e)
      return { node: this.content.child(n), index: n, offset: o };
    let r = this.content.child(n - 1);
    return { node: r, index: n - 1, offset: o - r.nodeSize };
  }
  /**
  Resolve the given position in the document, returning an
  [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
  */
  resolve(e) {
    return Gi.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Gi.resolve(this, e);
  }
  /**
  Test whether a given mark or mark type occurs in this document
  between the two given positions.
  */
  rangeHasMark(e, n, o) {
    let r = !1;
    return n > e && this.nodesBetween(e, n, (i) => (o.isInSet(i.marks) && (r = !0), !r)), r;
  }
  /**
  True when this is a block (non-inline node)
  */
  get isBlock() {
    return this.type.isBlock;
  }
  /**
  True when this is a textblock node, a block node with inline
  content.
  */
  get isTextblock() {
    return this.type.isTextblock;
  }
  /**
  True when this node allows inline content.
  */
  get inlineContent() {
    return this.type.inlineContent;
  }
  /**
  True when this is an inline node (a text node or a node that can
  appear among text).
  */
  get isInline() {
    return this.type.isInline;
  }
  /**
  True when this is a text node.
  */
  get isText() {
    return this.type.isText;
  }
  /**
  True when this is a leaf node.
  */
  get isLeaf() {
    return this.type.isLeaf;
  }
  /**
  True when this is an atom, i.e. when it does not have directly
  editable content. This is usually the same as `isLeaf`, but can
  be configured with the [`atom` property](https://prosemirror.net/docs/ref/#model.NodeSpec.atom)
  on a node's spec (typically used when the node is displayed as
  an uneditable [node view](https://prosemirror.net/docs/ref/#view.NodeView)).
  */
  get isAtom() {
    return this.type.isAtom;
  }
  /**
  Return a string representation of this node for debugging
  purposes.
  */
  toString() {
    if (this.type.spec.toDebugString)
      return this.type.spec.toDebugString(this);
    let e = this.type.name;
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), ag(this.marks, e);
  }
  /**
  Get the content match in this node at the given index.
  */
  contentMatchAt(e) {
    let n = this.type.contentMatch.matchFragment(this.content, 0, e);
    if (!n)
      throw new Error("Called contentMatchAt on a node with invalid content");
    return n;
  }
  /**
  Test whether replacing the range between `from` and `to` (by
  child index) with the given replacement fragment (which defaults
  to the empty fragment) would leave the node's content valid. You
  can optionally pass `start` and `end` indices into the
  replacement fragment.
  */
  canReplace(e, n, o = ee.empty, r = 0, i = o.childCount) {
    let s = this.contentMatchAt(e).matchFragment(o, r, i), l = s && s.matchFragment(this.content, n);
    if (!l || !l.validEnd)
      return !1;
    for (let a = r; a < i; a++)
      if (!this.type.allowsMarks(o.child(a).marks))
        return !1;
    return !0;
  }
  /**
  Test whether replacing the range `from` to `to` (by index) with
  a node of the given type would leave the node's content valid.
  */
  canReplaceWith(e, n, o, r) {
    if (r && !this.type.allowsMarks(r))
      return !1;
    let i = this.contentMatchAt(e).matchType(o), s = i && i.matchFragment(this.content, n);
    return s ? s.validEnd : !1;
  }
  /**
  Test whether the given node's content could be appended to this
  node. If that node is empty, this will only return true if there
  is at least one node type that can appear in both nodes (to avoid
  merging completely incompatible nodes).
  */
  canAppend(e) {
    return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type);
  }
  /**
  Check whether this node and its descendants conform to the
  schema, and raise an exception when they do not.
  */
  check() {
    this.type.checkContent(this.content), this.type.checkAttrs(this.attrs);
    let e = Ge.none;
    for (let n = 0; n < this.marks.length; n++) {
      let o = this.marks[n];
      o.type.checkAttrs(o.attrs), e = o.addToSet(e);
    }
    if (!Ge.sameSet(e, this.marks))
      throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((n) => n.type.name)}`);
    this.content.forEach((n) => n.check());
  }
  /**
  Return a JSON-serializeable representation of this node.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let n in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map((n) => n.toJSON())), e;
  }
  /**
  Deserialize a node from its JSON representation.
  */
  static fromJSON(e, n) {
    if (!n)
      throw new RangeError("Invalid input for Node.fromJSON");
    let o;
    if (n.marks) {
      if (!Array.isArray(n.marks))
        throw new RangeError("Invalid mark data for Node.fromJSON");
      o = n.marks.map(e.markFromJSON);
    }
    if (n.type == "text") {
      if (typeof n.text != "string")
        throw new RangeError("Invalid text node in JSON");
      return e.text(n.text, o);
    }
    let r = ee.fromJSON(e, n.content), i = e.nodeType(n.type).create(n.attrs, r, o);
    return i.type.checkAttrs(i.attrs), i;
  }
};
Io.prototype.text = void 0;
class Sl extends Io {
  /**
  @internal
  */
  constructor(e, n, o, r) {
    if (super(e, n, null, r), !o)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = o;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : ag(this.marks, JSON.stringify(this.text));
  }
  get textContent() {
    return this.text;
  }
  textBetween(e, n) {
    return this.text.slice(e, n);
  }
  get nodeSize() {
    return this.text.length;
  }
  mark(e) {
    return e == this.marks ? this : new Sl(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Sl(this.type, this.attrs, e, this.marks);
  }
  cut(e = 0, n = this.text.length) {
    return e == 0 && n == this.text.length ? this : this.withText(this.text.slice(e, n));
  }
  eq(e) {
    return this.sameMarkup(e) && this.text == e.text;
  }
  toJSON() {
    let e = super.toJSON();
    return e.text = this.text, e;
  }
}
function ag(t, e) {
  for (let n = t.length - 1; n >= 0; n--)
    e = t[n].type.name + "(" + e + ")";
  return e;
}
class wr {
  /**
  @internal
  */
  constructor(e) {
    this.validEnd = e, this.next = [], this.wrapCache = [];
  }
  /**
  @internal
  */
  static parse(e, n) {
    let o = new ew(e, n);
    if (o.next == null)
      return wr.empty;
    let r = cg(o);
    o.next && o.err("Unexpected trailing text");
    let i = lw(sw(r));
    return aw(i, o), i;
  }
  /**
  Match a node type, returning a match after that node if
  successful.
  */
  matchType(e) {
    for (let n = 0; n < this.next.length; n++)
      if (this.next[n].type == e)
        return this.next[n].next;
    return null;
  }
  /**
  Try to match a fragment. Returns the resulting match when
  successful.
  */
  matchFragment(e, n = 0, o = e.childCount) {
    let r = this;
    for (let i = n; r && i < o; i++)
      r = r.matchType(e.child(i).type);
    return r;
  }
  /**
  @internal
  */
  get inlineContent() {
    return this.next.length != 0 && this.next[0].type.isInline;
  }
  /**
  Get the first matching node type at this match position that can
  be generated.
  */
  get defaultType() {
    for (let e = 0; e < this.next.length; e++) {
      let { type: n } = this.next[e];
      if (!(n.isText || n.hasRequiredAttrs()))
        return n;
    }
    return null;
  }
  /**
  @internal
  */
  compatible(e) {
    for (let n = 0; n < this.next.length; n++)
      for (let o = 0; o < e.next.length; o++)
        if (this.next[n].type == e.next[o].type)
          return !0;
    return !1;
  }
  /**
  Try to match the given fragment, and if that fails, see if it can
  be made to match by inserting nodes in front of it. When
  successful, return a fragment of inserted nodes (which may be
  empty if nothing had to be inserted). When `toEnd` is true, only
  return a fragment if the resulting match goes to the end of the
  content expression.
  */
  fillBefore(e, n = !1, o = 0) {
    let r = [this];
    function i(s, l) {
      let a = s.matchFragment(e, o);
      if (a && (!n || a.validEnd))
        return ee.from(l.map((c) => c.createAndFill()));
      for (let c = 0; c < s.next.length; c++) {
        let { type: d, next: u } = s.next[c];
        if (!(d.isText || d.hasRequiredAttrs()) && r.indexOf(u) == -1) {
          r.push(u);
          let f = i(u, l.concat(d));
          if (f)
            return f;
        }
      }
      return null;
    }
    return i(this, []);
  }
  /**
  Find a set of wrapping node types that would allow a node of the
  given type to appear at this position. The result may be empty
  (when it fits directly) and will be null when no such wrapping
  exists.
  */
  findWrapping(e) {
    for (let o = 0; o < this.wrapCache.length; o += 2)
      if (this.wrapCache[o] == e)
        return this.wrapCache[o + 1];
    let n = this.computeWrapping(e);
    return this.wrapCache.push(e, n), n;
  }
  /**
  @internal
  */
  computeWrapping(e) {
    let n = /* @__PURE__ */ Object.create(null), o = [{ match: this, type: null, via: null }];
    for (; o.length; ) {
      let r = o.shift(), i = r.match;
      if (i.matchType(e)) {
        let s = [];
        for (let l = r; l.type; l = l.via)
          s.push(l.type);
        return s.reverse();
      }
      for (let s = 0; s < i.next.length; s++) {
        let { type: l, next: a } = i.next[s];
        !l.isLeaf && !l.hasRequiredAttrs() && !(l.name in n) && (!r.type || a.validEnd) && (o.push({ match: l.contentMatch, type: l, via: r }), n[l.name] = !0);
      }
    }
    return null;
  }
  /**
  The number of outgoing edges this node has in the finite
  automaton that describes the content expression.
  */
  get edgeCount() {
    return this.next.length;
  }
  /**
  Get the _n_​th outgoing edge from this node in the finite
  automaton that describes the content expression.
  */
  edge(e) {
    if (e >= this.next.length)
      throw new RangeError(`There's no ${e}th edge in this content match`);
    return this.next[e];
  }
  /**
  @internal
  */
  toString() {
    let e = [];
    function n(o) {
      e.push(o);
      for (let r = 0; r < o.next.length; r++)
        e.indexOf(o.next[r].next) == -1 && n(o.next[r].next);
    }
    return n(this), e.map((o, r) => {
      let i = r + (o.validEnd ? "*" : " ") + " ";
      for (let s = 0; s < o.next.length; s++)
        i += (s ? ", " : "") + o.next[s].type.name + "->" + e.indexOf(o.next[s].next);
      return i;
    }).join(`
`);
  }
}
wr.empty = new wr(!0);
class ew {
  constructor(e, n) {
    this.string = e, this.nodeTypes = n, this.inline = null, this.pos = 0, this.tokens = e.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
  }
  get next() {
    return this.tokens[this.pos];
  }
  eat(e) {
    return this.next == e && (this.pos++ || !0);
  }
  err(e) {
    throw new SyntaxError(e + " (in content expression '" + this.string + "')");
  }
}
function cg(t) {
  let e = [];
  do
    e.push(tw(t));
  while (t.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function tw(t) {
  let e = [];
  do
    e.push(nw(t));
  while (t.next && t.next != ")" && t.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function nw(t) {
  let e = iw(t);
  for (; ; )
    if (t.eat("+"))
      e = { type: "plus", expr: e };
    else if (t.eat("*"))
      e = { type: "star", expr: e };
    else if (t.eat("?"))
      e = { type: "opt", expr: e };
    else if (t.eat("{"))
      e = ow(t, e);
    else
      break;
  return e;
}
function ep(t) {
  /\D/.test(t.next) && t.err("Expected number, got '" + t.next + "'");
  let e = Number(t.next);
  return t.pos++, e;
}
function ow(t, e) {
  let n = ep(t), o = n;
  return t.eat(",") && (t.next != "}" ? o = ep(t) : o = -1), t.eat("}") || t.err("Unclosed braced range"), { type: "range", min: n, max: o, expr: e };
}
function rw(t, e) {
  let n = t.nodeTypes, o = n[e];
  if (o)
    return [o];
  let r = [];
  for (let i in n) {
    let s = n[i];
    s.isInGroup(e) && r.push(s);
  }
  return r.length == 0 && t.err("No node type or group '" + e + "' found"), r;
}
function iw(t) {
  if (t.eat("(")) {
    let e = cg(t);
    return t.eat(")") || t.err("Missing closing paren"), e;
  } else if (/\W/.test(t.next))
    t.err("Unexpected token '" + t.next + "'");
  else {
    let e = rw(t, t.next).map((n) => (t.inline == null ? t.inline = n.isInline : t.inline != n.isInline && t.err("Mixing inline and block content"), { type: "name", value: n }));
    return t.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function sw(t) {
  let e = [[]];
  return r(i(t, 0), n()), e;
  function n() {
    return e.push([]) - 1;
  }
  function o(s, l, a) {
    let c = { term: a, to: l };
    return e[s].push(c), c;
  }
  function r(s, l) {
    s.forEach((a) => a.to = l);
  }
  function i(s, l) {
    if (s.type == "choice")
      return s.exprs.reduce((a, c) => a.concat(i(c, l)), []);
    if (s.type == "seq")
      for (let a = 0; ; a++) {
        let c = i(s.exprs[a], l);
        if (a == s.exprs.length - 1)
          return c;
        r(c, l = n());
      }
    else if (s.type == "star") {
      let a = n();
      return o(l, a), r(i(s.expr, a), a), [o(a)];
    } else if (s.type == "plus") {
      let a = n();
      return r(i(s.expr, l), a), r(i(s.expr, a), a), [o(a)];
    } else {
      if (s.type == "opt")
        return [o(l)].concat(i(s.expr, l));
      if (s.type == "range") {
        let a = l;
        for (let c = 0; c < s.min; c++) {
          let d = n();
          r(i(s.expr, a), d), a = d;
        }
        if (s.max == -1)
          r(i(s.expr, a), a);
        else
          for (let c = s.min; c < s.max; c++) {
            let d = n();
            o(a, d), r(i(s.expr, a), d), a = d;
          }
        return [o(a)];
      } else {
        if (s.type == "name")
          return [o(l, void 0, s.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function dg(t, e) {
  return e - t;
}
function tp(t, e) {
  let n = [];
  return o(e), n.sort(dg);
  function o(r) {
    let i = t[r];
    if (i.length == 1 && !i[0].term)
      return o(i[0].to);
    n.push(r);
    for (let s = 0; s < i.length; s++) {
      let { term: l, to: a } = i[s];
      !l && n.indexOf(a) == -1 && o(a);
    }
  }
}
function lw(t) {
  let e = /* @__PURE__ */ Object.create(null);
  return n(tp(t, 0));
  function n(o) {
    let r = [];
    o.forEach((s) => {
      t[s].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let c;
        for (let d = 0; d < r.length; d++)
          r[d][0] == l && (c = r[d][1]);
        tp(t, a).forEach((d) => {
          c || r.push([l, c = []]), c.indexOf(d) == -1 && c.push(d);
        });
      });
    });
    let i = e[o.join(",")] = new wr(o.indexOf(t.length - 1) > -1);
    for (let s = 0; s < r.length; s++) {
      let l = r[s][1].sort(dg);
      i.next.push({ type: r[s][0], next: e[l.join(",")] || n(l) });
    }
    return i;
  }
}
function aw(t, e) {
  for (let n = 0, o = [t]; n < o.length; n++) {
    let r = o[n], i = !r.validEnd, s = [];
    for (let l = 0; l < r.next.length; l++) {
      let { type: a, next: c } = r.next[l];
      s.push(a.name), i && !(a.isText || a.hasRequiredAttrs()) && (i = !1), o.indexOf(c) == -1 && o.push(c);
    }
    i && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function ug(t) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let n in t) {
    let o = t[n];
    if (!o.hasDefault)
      return null;
    e[n] = o.default;
  }
  return e;
}
function fg(t, e) {
  let n = /* @__PURE__ */ Object.create(null);
  for (let o in t) {
    let r = e && e[o];
    if (r === void 0) {
      let i = t[o];
      if (i.hasDefault)
        r = i.default;
      else
        throw new RangeError("No value supplied for attribute " + o);
    }
    n[o] = r;
  }
  return n;
}
function pg(t, e, n, o) {
  for (let r in e)
    if (!(r in t))
      throw new RangeError(`Unsupported attribute ${r} for ${n} of type ${r}`);
  for (let r in t) {
    let i = t[r];
    i.validate && i.validate(e[r]);
  }
}
function hg(t, e) {
  let n = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let o in e)
      n[o] = new dw(t, o, e[o]);
  return n;
}
let np = class mg {
  /**
  @internal
  */
  constructor(e, n, o) {
    this.name = e, this.schema = n, this.spec = o, this.markSet = null, this.groups = o.group ? o.group.split(" ") : [], this.attrs = hg(e, o.attrs), this.defaultAttrs = ug(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(o.inline || e == "text"), this.isText = e == "text";
  }
  /**
  True if this is an inline type.
  */
  get isInline() {
    return !this.isBlock;
  }
  /**
  True if this is a textblock type, a block that contains inline
  content.
  */
  get isTextblock() {
    return this.isBlock && this.inlineContent;
  }
  /**
  True for node types that allow no content.
  */
  get isLeaf() {
    return this.contentMatch == wr.empty;
  }
  /**
  True when this node is an atom, i.e. when it does not have
  directly editable content.
  */
  get isAtom() {
    return this.isLeaf || !!this.spec.atom;
  }
  /**
  Return true when this node type is part of the given
  [group](https://prosemirror.net/docs/ref/#model.NodeSpec.group).
  */
  isInGroup(e) {
    return this.groups.indexOf(e) > -1;
  }
  /**
  The node type's [whitespace](https://prosemirror.net/docs/ref/#model.NodeSpec.whitespace) option.
  */
  get whitespace() {
    return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
  }
  /**
  Tells you whether this node type has any required attributes.
  */
  hasRequiredAttrs() {
    for (let e in this.attrs)
      if (this.attrs[e].isRequired)
        return !0;
    return !1;
  }
  /**
  Indicates whether this node allows some of the same content as
  the given node type.
  */
  compatibleContent(e) {
    return this == e || this.contentMatch.compatible(e.contentMatch);
  }
  /**
  @internal
  */
  computeAttrs(e) {
    return !e && this.defaultAttrs ? this.defaultAttrs : fg(this.attrs, e);
  }
  /**
  Create a `Node` of this type. The given attributes are
  checked and defaulted (you can pass `null` to use the type's
  defaults entirely, if no required attributes exist). `content`
  may be a `Fragment`, a node, an array of nodes, or
  `null`. Similarly `marks` may be `null` to default to the empty
  set of marks.
  */
  create(e = null, n, o) {
    if (this.isText)
      throw new Error("NodeType.create can't construct text nodes");
    return new Io(this, this.computeAttrs(e), ee.from(n), Ge.setFrom(o));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, n, o) {
    return n = ee.from(n), this.checkContent(n), new Io(this, this.computeAttrs(e), n, Ge.setFrom(o));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but see if it is
  necessary to add nodes to the start or end of the given fragment
  to make it fit the node. If no fitting wrapping can be found,
  return null. Note that, due to the fact that required nodes can
  always be created, this will always succeed if you pass null or
  `Fragment.empty` as content.
  */
  createAndFill(e = null, n, o) {
    if (e = this.computeAttrs(e), n = ee.from(n), n.size) {
      let s = this.contentMatch.fillBefore(n);
      if (!s)
        return null;
      n = s.append(n);
    }
    let r = this.contentMatch.matchFragment(n), i = r && r.fillBefore(ee.empty, !0);
    return i ? new Io(this, e, n.append(i), Ge.setFrom(o)) : null;
  }
  /**
  Returns true if the given fragment is valid content for this node
  type.
  */
  validContent(e) {
    let n = this.contentMatch.matchFragment(e);
    if (!n || !n.validEnd)
      return !1;
    for (let o = 0; o < e.childCount; o++)
      if (!this.allowsMarks(e.child(o).marks))
        return !1;
    return !0;
  }
  /**
  Throws a RangeError if the given fragment is not valid content for this
  node type.
  @internal
  */
  checkContent(e) {
    if (!this.validContent(e))
      throw new RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`);
  }
  /**
  @internal
  */
  checkAttrs(e) {
    pg(this.attrs, e, "node", this.name);
  }
  /**
  Check whether the given mark type is allowed in this node.
  */
  allowsMarkType(e) {
    return this.markSet == null || this.markSet.indexOf(e) > -1;
  }
  /**
  Test whether the given set of marks are allowed in this node.
  */
  allowsMarks(e) {
    if (this.markSet == null)
      return !0;
    for (let n = 0; n < e.length; n++)
      if (!this.allowsMarkType(e[n].type))
        return !1;
    return !0;
  }
  /**
  Removes the marks that are not allowed in this node from the given set.
  */
  allowedMarks(e) {
    if (this.markSet == null)
      return e;
    let n;
    for (let o = 0; o < e.length; o++)
      this.allowsMarkType(e[o].type) ? n && n.push(e[o]) : n || (n = e.slice(0, o));
    return n ? n.length ? n : Ge.none : e;
  }
  /**
  @internal
  */
  static compile(e, n) {
    let o = /* @__PURE__ */ Object.create(null);
    e.forEach((i, s) => o[i] = new mg(i, n, s));
    let r = n.spec.topNode || "doc";
    if (!o[r])
      throw new RangeError("Schema is missing its top node type ('" + r + "')");
    if (!o.text)
      throw new RangeError("Every schema needs a 'text' type");
    for (let i in o.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return o;
  }
};
function cw(t, e, n) {
  let o = n.split("|");
  return (r) => {
    let i = r === null ? "null" : typeof r;
    if (o.indexOf(i) < 0)
      throw new RangeError(`Expected value of type ${o} for attribute ${e} on type ${t}, got ${i}`);
  };
}
class dw {
  constructor(e, n, o) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(o, "default"), this.default = o.default, this.validate = typeof o.validate == "string" ? cw(e, n, o.validate) : o.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Ea {
  /**
  @internal
  */
  constructor(e, n, o, r) {
    this.name = e, this.rank = n, this.schema = o, this.spec = r, this.attrs = hg(e, r.attrs), this.excluded = null;
    let i = ug(this.attrs);
    this.instance = i ? new Ge(this, i) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Ge(this, fg(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, n) {
    let o = /* @__PURE__ */ Object.create(null), r = 0;
    return e.forEach((i, s) => o[i] = new Ea(i, r++, n, s)), o;
  }
  /**
  When there is a mark of this type in the given set, a new set
  without it is returned. Otherwise, the input set is returned.
  */
  removeFromSet(e) {
    for (var n = 0; n < e.length; n++)
      e[n].type == this && (e = e.slice(0, n).concat(e.slice(n + 1)), n--);
    return e;
  }
  /**
  Tests whether there is a mark of this type in the given set.
  */
  isInSet(e) {
    for (let n = 0; n < e.length; n++)
      if (e[n].type == this)
        return e[n];
  }
  /**
  @internal
  */
  checkAttrs(e) {
    pg(this.attrs, e, "mark", this.name);
  }
  /**
  Queries whether a given mark type is
  [excluded](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) by this one.
  */
  excludes(e) {
    return this.excluded.indexOf(e) > -1;
  }
}
class gg {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let n = this.spec = {};
    for (let r in e)
      n[r] = e[r];
    n.nodes = St.from(e.nodes), n.marks = St.from(e.marks || {}), this.nodes = np.compile(this.spec.nodes, this), this.marks = Ea.compile(this.spec.marks, this);
    let o = /* @__PURE__ */ Object.create(null);
    for (let r in this.nodes) {
      if (r in this.marks)
        throw new RangeError(r + " can not be both a node and a mark");
      let i = this.nodes[r], s = i.spec.content || "", l = i.spec.marks;
      if (i.contentMatch = o[s] || (o[s] = wr.parse(s, this.nodes)), i.inlineContent = i.contentMatch.inlineContent, i.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!i.isInline || !i.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = i;
      }
      i.markSet = l == "_" ? null : l ? op(this, l.split(" ")) : l == "" || !i.inlineContent ? [] : null;
    }
    for (let r in this.marks) {
      let i = this.marks[r], s = i.spec.excludes;
      i.excluded = s == null ? [i] : s == "" ? [] : op(this, s.split(" "));
    }
    this.nodeFromJSON = (r) => Io.fromJSON(this, r), this.markFromJSON = (r) => Ge.fromJSON(this, r), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  /**
  Create a node in this schema. The `type` may be a string or a
  `NodeType` instance. Attributes will be extended with defaults,
  `content` may be a `Fragment`, `null`, a `Node`, or an array of
  nodes.
  */
  node(e, n = null, o, r) {
    if (typeof e == "string")
      e = this.nodeType(e);
    else if (e instanceof np) {
      if (e.schema != this)
        throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(n, o, r);
  }
  /**
  Create a text node in the schema. Empty text nodes are not
  allowed.
  */
  text(e, n) {
    let o = this.nodes.text;
    return new Sl(o, o.defaultAttrs, e, Ge.setFrom(n));
  }
  /**
  Create a mark with the given type and attributes.
  */
  mark(e, n) {
    return typeof e == "string" && (e = this.marks[e]), e.create(n);
  }
  /**
  @internal
  */
  nodeType(e) {
    let n = this.nodes[e];
    if (!n)
      throw new RangeError("Unknown node type: " + e);
    return n;
  }
}
function op(t, e) {
  let n = [];
  for (let o = 0; o < e.length; o++) {
    let r = e[o], i = t.marks[r], s = i;
    if (i)
      n.push(i);
    else
      for (let l in t.marks) {
        let a = t.marks[l];
        (r == "_" || a.spec.group && a.spec.group.split(" ").indexOf(r) > -1) && n.push(s = a);
      }
    if (!s)
      throw new SyntaxError("Unknown mark type: '" + e[o] + "'");
  }
  return n;
}
function uw(t) {
  return t.tag != null;
}
function fw(t) {
  return t.style != null;
}
let Mi = class nd {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, n) {
    this.schema = e, this.rules = n, this.tags = [], this.styles = [];
    let o = this.matchedStyles = [];
    n.forEach((r) => {
      if (uw(r))
        this.tags.push(r);
      else if (fw(r)) {
        let i = /[^=]*/.exec(r.style)[0];
        o.indexOf(i) < 0 && o.push(i), this.styles.push(r);
      }
    }), this.normalizeLists = !this.tags.some((r) => {
      if (!/^(ul|ol)\b/.test(r.tag) || !r.node)
        return !1;
      let i = e.nodes[r.node];
      return i.contentMatch.matchType(i);
    });
  }
  /**
  Parse a document from the content of a DOM node.
  */
  parse(e, n = {}) {
    let o = new ip(this, n, !1);
    return o.addAll(e, Ge.none, n.from, n.to), o.finish();
  }
  /**
  Parses the content of the given DOM node, like
  [`parse`](https://prosemirror.net/docs/ref/#model.DOMParser.parse), and takes the same set of
  options. But unlike that method, which produces a whole node,
  this one returns a slice that is open at the sides, meaning that
  the schema constraints aren't applied to the start of nodes to
  the left of the input and the end of nodes at the end.
  */
  parseSlice(e, n = {}) {
    let o = new ip(this, n, !0);
    return o.addAll(e, Ge.none, n.from, n.to), he.maxOpen(o.finish());
  }
  /**
  @internal
  */
  matchTag(e, n, o) {
    for (let r = o ? this.tags.indexOf(o) + 1 : 0; r < this.tags.length; r++) {
      let i = this.tags[r];
      if (mw(e, i.tag) && (i.namespace === void 0 || e.namespaceURI == i.namespace) && (!i.context || n.matchesContext(i.context))) {
        if (i.getAttrs) {
          let s = i.getAttrs(e);
          if (s === !1)
            continue;
          i.attrs = s || void 0;
        }
        return i;
      }
    }
  }
  /**
  @internal
  */
  matchStyle(e, n, o, r) {
    for (let i = r ? this.styles.indexOf(r) + 1 : 0; i < this.styles.length; i++) {
      let s = this.styles[i], l = s.style;
      if (!(l.indexOf(e) != 0 || s.context && !o.matchesContext(s.context) || // Test that the style string either precisely matches the prop,
      // or has an '=' sign after the prop, followed by the given
      // value.
      l.length > e.length && (l.charCodeAt(e.length) != 61 || l.slice(e.length + 1) != n))) {
        if (s.getAttrs) {
          let a = s.getAttrs(n);
          if (a === !1)
            continue;
          s.attrs = a || void 0;
        }
        return s;
      }
    }
  }
  /**
  @internal
  */
  static schemaRules(e) {
    let n = [];
    function o(r) {
      let i = r.priority == null ? 50 : r.priority, s = 0;
      for (; s < n.length; s++) {
        let l = n[s];
        if ((l.priority == null ? 50 : l.priority) < i)
          break;
      }
      n.splice(s, 0, r);
    }
    for (let r in e.marks) {
      let i = e.marks[r].spec.parseDOM;
      i && i.forEach((s) => {
        o(s = sp(s)), s.mark || s.ignore || s.clearMark || (s.mark = r);
      });
    }
    for (let r in e.nodes) {
      let i = e.nodes[r].spec.parseDOM;
      i && i.forEach((s) => {
        o(s = sp(s)), s.node || s.ignore || s.mark || (s.node = r);
      });
    }
    return n;
  }
  /**
  Construct a DOM parser using the parsing rules listed in a
  schema's [node specs](https://prosemirror.net/docs/ref/#model.NodeSpec.parseDOM), reordered by
  [priority](https://prosemirror.net/docs/ref/#model.GenericParseRule.priority).
  */
  static fromSchema(e) {
    return e.cached.domParser || (e.cached.domParser = new nd(e, nd.schemaRules(e)));
  }
};
const bg = {
  address: !0,
  article: !0,
  aside: !0,
  blockquote: !0,
  canvas: !0,
  dd: !0,
  div: !0,
  dl: !0,
  fieldset: !0,
  figcaption: !0,
  figure: !0,
  footer: !0,
  form: !0,
  h1: !0,
  h2: !0,
  h3: !0,
  h4: !0,
  h5: !0,
  h6: !0,
  header: !0,
  hgroup: !0,
  hr: !0,
  li: !0,
  noscript: !0,
  ol: !0,
  output: !0,
  p: !0,
  pre: !0,
  section: !0,
  table: !0,
  tfoot: !0,
  ul: !0
}, pw = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, yg = { ol: !0, ul: !0 }, Ji = 1, od = 2, Ai = 4;
function rp(t, e, n) {
  return e != null ? (e ? Ji : 0) | (e === "full" ? od : 0) : t && t.whitespace == "pre" ? Ji | od : n & ~Ai;
}
class As {
  constructor(e, n, o, r, i, s) {
    this.type = e, this.attrs = n, this.marks = o, this.solid = r, this.options = s, this.content = [], this.activeMarks = Ge.none, this.match = i || (s & Ai ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let n = this.type.contentMatch.fillBefore(ee.from(e));
      if (n)
        this.match = this.type.contentMatch.matchFragment(n);
      else {
        let o = this.type.contentMatch, r;
        return (r = o.findWrapping(e.type)) ? (this.match = o, r) : null;
      }
    }
    return this.match.findWrapping(e.type);
  }
  finish(e) {
    if (!(this.options & Ji)) {
      let o = this.content[this.content.length - 1], r;
      if (o && o.isText && (r = /[ \t\r\n\u000c]+$/.exec(o.text))) {
        let i = o;
        o.text.length == r[0].length ? this.content.pop() : this.content[this.content.length - 1] = i.withText(i.text.slice(0, i.text.length - r[0].length));
      }
    }
    let n = ee.from(this.content);
    return !e && this.match && (n = n.append(this.match.fillBefore(ee.empty, !0))), this.type ? this.type.create(this.attrs, n, this.marks) : n;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !bg.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class ip {
  constructor(e, n, o) {
    this.parser = e, this.options = n, this.isOpen = o, this.open = 0, this.localPreserveWS = !1;
    let r = n.topNode, i, s = rp(null, n.preserveWhitespace, 0) | (o ? Ai : 0);
    r ? i = new As(r.type, r.attrs, Ge.none, !0, n.topMatch || r.type.contentMatch, s) : o ? i = new As(null, null, Ge.none, !0, null, s) : i = new As(e.schema.topNodeType, null, Ge.none, !0, null, s), this.nodes = [i], this.find = n.findPositions, this.needsBlock = !1;
  }
  get top() {
    return this.nodes[this.open];
  }
  // Add a DOM node to the content. Text is inserted as text node,
  // otherwise, the node is passed to `addElement` or, if it has a
  // `style` attribute, `addElementWithStyles`.
  addDOM(e, n) {
    e.nodeType == 3 ? this.addTextNode(e, n) : e.nodeType == 1 && this.addElement(e, n);
  }
  addTextNode(e, n) {
    let o = e.nodeValue, r = this.top, i = r.options & od ? "full" : this.localPreserveWS || (r.options & Ji) > 0, { schema: s } = this.parser;
    if (i === "full" || r.inlineContext(e) || /[^ \t\r\n\u000c]/.test(o)) {
      if (i)
        if (i === "full")
          o = o.replace(/\r\n?/g, `
`);
        else if (s.linebreakReplacement && /[\r\n]/.test(o) && this.top.findWrapping(s.linebreakReplacement.create())) {
          let l = o.split(/\r?\n|\r/);
          for (let a = 0; a < l.length; a++)
            a && this.insertNode(s.linebreakReplacement.create(), n, !0), l[a] && this.insertNode(s.text(l[a]), n, !/\S/.test(l[a]));
          o = "";
        } else
          o = o.replace(/\r?\n|\r/g, " ");
      else if (o = o.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(o) && this.open == this.nodes.length - 1) {
        let l = r.content[r.content.length - 1], a = e.previousSibling;
        (!l || a && a.nodeName == "BR" || l.isText && /[ \t\r\n\u000c]$/.test(l.text)) && (o = o.slice(1));
      }
      o && this.insertNode(s.text(o), n, !/\S/.test(o)), this.findInText(e);
    } else
      this.findInside(e);
  }
  // Try to find a handler for the given tag and use that to parse. If
  // none is found, the element's content nodes are added directly.
  addElement(e, n, o) {
    let r = this.localPreserveWS, i = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let s = e.nodeName.toLowerCase(), l;
    yg.hasOwnProperty(s) && this.parser.normalizeLists && hw(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, o));
    e: if (a ? a.ignore : pw.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, n);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let c, d = this.needsBlock;
      if (bg.hasOwnProperty(s))
        i.content.length && i.content[0].isInline && this.open && (this.open--, i = this.top), c = !0, i.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, n);
        break e;
      }
      let u = a && a.skip ? n : this.readStyles(e, n);
      u && this.addAll(e, u), c && this.sync(i), this.needsBlock = d;
    } else {
      let c = this.readStyles(e, n);
      c && this.addElementByRule(e, a, c, a.consuming === !1 ? l : void 0);
    }
    this.localPreserveWS = r;
  }
  // Called for leaf DOM nodes that would otherwise be ignored
  leafFallback(e, n) {
    e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), n);
  }
  // Called for ignored nodes
  ignoreFallback(e, n) {
    e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), n, !0);
  }
  // Run any style parser associated with the node's styles. Either
  // return an updated array of marks, or null to indicate some of the
  // styles had a rule with `ignore` set.
  readStyles(e, n) {
    let o = e.style;
    if (o && o.length)
      for (let r = 0; r < this.parser.matchedStyles.length; r++) {
        let i = this.parser.matchedStyles[r], s = o.getPropertyValue(i);
        if (s)
          for (let l = void 0; ; ) {
            let a = this.parser.matchStyle(i, s, this, l);
            if (!a)
              break;
            if (a.ignore)
              return null;
            if (a.clearMark ? n = n.filter((c) => !a.clearMark(c)) : n = n.concat(this.parser.schema.marks[a.mark].create(a.attrs)), a.consuming === !1)
              l = a;
            else
              break;
          }
      }
    return n;
  }
  // Look up a handler for the given node. If none are found, return
  // false. Otherwise, apply it, use its return value to drive the way
  // the node's content is wrapped, and return true.
  addElementByRule(e, n, o, r) {
    let i, s;
    if (n.node)
      if (s = this.parser.schema.nodes[n.node], s.isLeaf)
        this.insertNode(s.create(n.attrs), o, e.nodeName == "BR") || this.leafFallback(e, o);
      else {
        let a = this.enter(s, n.attrs || null, o, n.preserveWhitespace);
        a && (i = !0, o = a);
      }
    else {
      let a = this.parser.schema.marks[n.mark];
      o = o.concat(a.create(n.attrs));
    }
    let l = this.top;
    if (s && s.isLeaf)
      this.findInside(e);
    else if (r)
      this.addElement(e, o, r);
    else if (n.getContent)
      this.findInside(e), n.getContent(e, this.parser.schema).forEach((a) => this.insertNode(a, o, !1));
    else {
      let a = e;
      typeof n.contentElement == "string" ? a = e.querySelector(n.contentElement) : typeof n.contentElement == "function" ? a = n.contentElement(e) : n.contentElement && (a = n.contentElement), this.findAround(e, a, !0), this.addAll(a, o), this.findAround(e, a, !1);
    }
    i && this.sync(l) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, n, o, r) {
    let i = o || 0;
    for (let s = o ? e.childNodes[o] : e.firstChild, l = r == null ? null : e.childNodes[r]; s != l; s = s.nextSibling, ++i)
      this.findAtPoint(e, i), this.addDOM(s, n);
    this.findAtPoint(e, i);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, n, o) {
    let r, i;
    for (let s = this.open, l = 0; s >= 0; s--) {
      let a = this.nodes[s], c = a.findWrapping(e);
      if (c && (!r || r.length > c.length + l) && (r = c, i = a, !c.length))
        break;
      if (a.solid) {
        if (o)
          break;
        l += 2;
      }
    }
    if (!r)
      return null;
    this.sync(i);
    for (let s = 0; s < r.length; s++)
      n = this.enterInner(r[s], null, n, !1);
    return n;
  }
  // Try to insert the given node, adjusting the context when needed.
  insertNode(e, n, o) {
    if (e.isInline && this.needsBlock && !this.top.type) {
      let i = this.textblockFromContext();
      i && (n = this.enterInner(i, null, n));
    }
    let r = this.findPlace(e, n, o);
    if (r) {
      this.closeExtra();
      let i = this.top;
      i.match && (i.match = i.match.matchType(e.type));
      let s = Ge.none;
      for (let l of r.concat(e.marks))
        (i.type ? i.type.allowsMarkType(l.type) : lp(l.type, e.type)) && (s = l.addToSet(s));
      return i.content.push(e.mark(s)), !0;
    }
    return !1;
  }
  // Try to start a node of the given type, adjusting the context when
  // necessary.
  enter(e, n, o, r) {
    let i = this.findPlace(e.create(n), o, !1);
    return i && (i = this.enterInner(e, n, o, !0, r)), i;
  }
  // Open a node of the given type
  enterInner(e, n, o, r = !1, i) {
    this.closeExtra();
    let s = this.top;
    s.match = s.match && s.match.matchType(e);
    let l = rp(e, i, s.options);
    s.options & Ai && s.content.length == 0 && (l |= Ai);
    let a = Ge.none;
    return o = o.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : lp(c.type, e)) ? (a = c.addToSet(a), !1) : !0), this.nodes.push(new As(e, n, a, r, null, l)), this.open++, o;
  }
  // Make sure all nodes above this.open are finished and added to
  // their parents
  closeExtra(e = !1) {
    let n = this.nodes.length - 1;
    if (n > this.open) {
      for (; n > this.open; n--)
        this.nodes[n - 1].content.push(this.nodes[n].finish(e));
      this.nodes.length = this.open + 1;
    }
  }
  finish() {
    return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
  }
  sync(e) {
    for (let n = this.open; n >= 0; n--) {
      if (this.nodes[n] == e)
        return this.open = n, !0;
      this.localPreserveWS && (this.nodes[n].options |= Ji);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let e = 0;
    for (let n = this.open; n >= 0; n--) {
      let o = this.nodes[n].content;
      for (let r = o.length - 1; r >= 0; r--)
        e += o[r].nodeSize;
      n && e++;
    }
    return e;
  }
  findAtPoint(e, n) {
    if (this.find)
      for (let o = 0; o < this.find.length; o++)
        this.find[o].node == e && this.find[o].offset == n && (this.find[o].pos = this.currentPos);
  }
  findInside(e) {
    if (this.find)
      for (let n = 0; n < this.find.length; n++)
        this.find[n].pos == null && e.nodeType == 1 && e.contains(this.find[n].node) && (this.find[n].pos = this.currentPos);
  }
  findAround(e, n, o) {
    if (e != n && this.find)
      for (let r = 0; r < this.find.length; r++)
        this.find[r].pos == null && e.nodeType == 1 && e.contains(this.find[r].node) && n.compareDocumentPosition(this.find[r].node) & (o ? 2 : 4) && (this.find[r].pos = this.currentPos);
  }
  findInText(e) {
    if (this.find)
      for (let n = 0; n < this.find.length; n++)
        this.find[n].node == e && (this.find[n].pos = this.currentPos - (e.nodeValue.length - this.find[n].offset));
  }
  // Determines whether the given context string matches this context.
  matchesContext(e) {
    if (e.indexOf("|") > -1)
      return e.split(/\s*\|\s*/).some(this.matchesContext, this);
    let n = e.split("/"), o = this.options.context, r = !this.isOpen && (!o || o.parent.type == this.nodes[0].type), i = -(o ? o.depth + 1 : 0) + (r ? 0 : 1), s = (l, a) => {
      for (; l >= 0; l--) {
        let c = n[l];
        if (c == "") {
          if (l == n.length - 1 || l == 0)
            continue;
          for (; a >= i; a--)
            if (s(l - 1, a))
              return !0;
          return !1;
        } else {
          let d = a > 0 || a == 0 && r ? this.nodes[a].type : o && a >= i ? o.node(a - i).type : null;
          if (!d || d.name != c && !d.isInGroup(c))
            return !1;
          a--;
        }
      }
      return !0;
    };
    return s(n.length - 1, this.open);
  }
  textblockFromContext() {
    let e = this.options.context;
    if (e)
      for (let n = e.depth; n >= 0; n--) {
        let o = e.node(n).contentMatchAt(e.indexAfter(n)).defaultType;
        if (o && o.isTextblock && o.defaultAttrs)
          return o;
      }
    for (let n in this.parser.schema.nodes) {
      let o = this.parser.schema.nodes[n];
      if (o.isTextblock && o.defaultAttrs)
        return o;
    }
  }
}
function hw(t) {
  for (let e = t.firstChild, n = null; e; e = e.nextSibling) {
    let o = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    o && yg.hasOwnProperty(o) && n ? (n.appendChild(e), e = n) : o == "li" ? n = e : o && (n = null);
  }
}
function mw(t, e) {
  return (t.matches || t.msMatchesSelector || t.webkitMatchesSelector || t.mozMatchesSelector).call(t, e);
}
function sp(t) {
  let e = {};
  for (let n in t)
    e[n] = t[n];
  return e;
}
function lp(t, e) {
  let n = e.schema.nodes;
  for (let o in n) {
    let r = n[o];
    if (!r.allowsMarkType(t))
      continue;
    let i = [], s = (l) => {
      i.push(l);
      for (let a = 0; a < l.edgeCount; a++) {
        let { type: c, next: d } = l.edge(a);
        if (c == e || i.indexOf(d) < 0 && s(d))
          return !0;
      }
    };
    if (s(r.contentMatch))
      return !0;
  }
}
class Cr {
  /**
  Create a serializer. `nodes` should map node names to functions
  that take a node and return a description of the corresponding
  DOM. `marks` does the same for mark names, but also gets an
  argument that tells it whether the mark's content is block or
  inline content (for typical use, it'll always be inline). A mark
  serializer may be `null` to indicate that marks of that type
  should not be serialized.
  */
  constructor(e, n) {
    this.nodes = e, this.marks = n;
  }
  /**
  Serialize the content of this fragment to a DOM fragment. When
  not in the browser, the `document` option, containing a DOM
  document, should be passed so that the serializer can create
  nodes.
  */
  serializeFragment(e, n = {}, o) {
    o || (o = oc(n).createDocumentFragment());
    let r = o, i = [];
    return e.forEach((s) => {
      if (i.length || s.marks.length) {
        let l = 0, a = 0;
        for (; l < i.length && a < s.marks.length; ) {
          let c = s.marks[a];
          if (!this.marks[c.type.name]) {
            a++;
            continue;
          }
          if (!c.eq(i[l][0]) || c.type.spec.spanning === !1)
            break;
          l++, a++;
        }
        for (; l < i.length; )
          r = i.pop()[1];
        for (; a < s.marks.length; ) {
          let c = s.marks[a++], d = this.serializeMark(c, s.isInline, n);
          d && (i.push([c, r]), r.appendChild(d.dom), r = d.contentDOM || d.dom);
        }
      }
      r.appendChild(this.serializeNodeInner(s, n));
    }), o;
  }
  /**
  @internal
  */
  serializeNodeInner(e, n) {
    let { dom: o, contentDOM: r } = Ys(oc(n), this.nodes[e.type.name](e), null, e.attrs);
    if (r) {
      if (e.isLeaf)
        throw new RangeError("Content hole not allowed in a leaf node spec");
      this.serializeFragment(e.content, n, r);
    }
    return o;
  }
  /**
  Serialize this node to a DOM node. This can be useful when you
  need to serialize a part of a document, as opposed to the whole
  document. To serialize a whole document, use
  [`serializeFragment`](https://prosemirror.net/docs/ref/#model.DOMSerializer.serializeFragment) on
  its [content](https://prosemirror.net/docs/ref/#model.Node.content).
  */
  serializeNode(e, n = {}) {
    let o = this.serializeNodeInner(e, n);
    for (let r = e.marks.length - 1; r >= 0; r--) {
      let i = this.serializeMark(e.marks[r], e.isInline, n);
      i && ((i.contentDOM || i.dom).appendChild(o), o = i.dom);
    }
    return o;
  }
  /**
  @internal
  */
  serializeMark(e, n, o = {}) {
    let r = this.marks[e.type.name];
    return r && Ys(oc(o), r(e, n), null, e.attrs);
  }
  static renderSpec(e, n, o = null, r) {
    return Ys(e, n, o, r);
  }
  /**
  Build a serializer using the [`toDOM`](https://prosemirror.net/docs/ref/#model.NodeSpec.toDOM)
  properties in a schema's node and mark specs.
  */
  static fromSchema(e) {
    return e.cached.domSerializer || (e.cached.domSerializer = new Cr(this.nodesFromSchema(e), this.marksFromSchema(e)));
  }
  /**
  Gather the serializers in a schema's node specs into an object.
  This can be useful as a base to build a custom serializer from.
  */
  static nodesFromSchema(e) {
    let n = ap(e.nodes);
    return n.text || (n.text = (o) => o.text), n;
  }
  /**
  Gather the serializers in a schema's mark specs into an object.
  */
  static marksFromSchema(e) {
    return ap(e.marks);
  }
}
function ap(t) {
  let e = {};
  for (let n in t) {
    let o = t[n].spec.toDOM;
    o && (e[n] = o);
  }
  return e;
}
function oc(t) {
  return t.document || window.document;
}
const cp = /* @__PURE__ */ new WeakMap();
function gw(t) {
  let e = cp.get(t);
  return e === void 0 && cp.set(t, e = bw(t)), e;
}
function bw(t) {
  let e = null;
  function n(o) {
    if (o && typeof o == "object")
      if (Array.isArray(o))
        if (typeof o[0] == "string")
          e || (e = []), e.push(o);
        else
          for (let r = 0; r < o.length; r++)
            n(o[r]);
      else
        for (let r in o)
          n(o[r]);
  }
  return n(t), e;
}
function Ys(t, e, n, o) {
  if (typeof e == "string")
    return { dom: t.createTextNode(e) };
  if (e.nodeType != null)
    return { dom: e };
  if (e.dom && e.dom.nodeType != null)
    return e;
  let r = e[0], i;
  if (typeof r != "string")
    throw new RangeError("Invalid array passed to renderSpec");
  if (o && (i = gw(o)) && i.indexOf(e) > -1)
    throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
  let s = r.indexOf(" ");
  s > 0 && (n = r.slice(0, s), r = r.slice(s + 1));
  let l, a = n ? t.createElementNS(n, r) : t.createElement(r), c = e[1], d = 1;
  if (c && typeof c == "object" && c.nodeType == null && !Array.isArray(c)) {
    d = 2;
    for (let u in c)
      if (c[u] != null) {
        let f = u.indexOf(" ");
        f > 0 ? a.setAttributeNS(u.slice(0, f), u.slice(f + 1), c[u]) : u == "style" && a.style ? a.style.cssText = c[u] : a.setAttribute(u, c[u]);
      }
  }
  for (let u = d; u < e.length; u++) {
    let f = e[u];
    if (f === 0) {
      if (u < e.length - 1 || u > d)
        throw new RangeError("Content hole must be the only child of its parent node");
      return { dom: a, contentDOM: a };
    } else {
      let { dom: p, contentDOM: h } = Ys(t, f, n, o);
      if (a.appendChild(p), h) {
        if (l)
          throw new RangeError("Multiple content holes");
        l = h;
      }
    }
  }
  return { dom: a, contentDOM: l };
}
const vg = 65535, xg = Math.pow(2, 16);
function yw(t, e) {
  return t + e * xg;
}
function dp(t) {
  return t & vg;
}
function vw(t) {
  return (t - (t & vg)) / xg;
}
const wg = 1, kg = 2, Qs = 4, Eg = 8;
class rd {
  /**
  @internal
  */
  constructor(e, n, o) {
    this.pos = e, this.delInfo = n, this.recover = o;
  }
  /**
  Tells you whether the position was deleted, that is, whether the
  step removed the token on the side queried (via the `assoc`)
  argument from the document.
  */
  get deleted() {
    return (this.delInfo & Eg) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (wg | Qs)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (kg | Qs)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Qs) > 0;
  }
}
class tn {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, n = !1) {
    if (this.ranges = e, this.inverted = n, !e.length && tn.empty)
      return tn.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let n = 0, o = dp(e);
    if (!this.inverted)
      for (let r = 0; r < o; r++)
        n += this.ranges[r * 3 + 2] - this.ranges[r * 3 + 1];
    return this.ranges[o * 3] + n + vw(e);
  }
  mapResult(e, n = 1) {
    return this._map(e, n, !1);
  }
  map(e, n = 1) {
    return this._map(e, n, !0);
  }
  /**
  @internal
  */
  _map(e, n, o) {
    let r = 0, i = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? r : 0);
      if (a > e)
        break;
      let c = this.ranges[l + i], d = this.ranges[l + s], u = a + c;
      if (e <= u) {
        let f = c ? e == a ? -1 : e == u ? 1 : n : n, p = a + r + (f < 0 ? 0 : d);
        if (o)
          return p;
        let h = e == (n < 0 ? a : u) ? null : yw(l / 3, e - a), m = e == a ? kg : e == u ? wg : Qs;
        return (n < 0 ? e != a : e != u) && (m |= Eg), new rd(p, m, h);
      }
      r += d - c;
    }
    return o ? e + r : new rd(e + r, 0, null);
  }
  /**
  @internal
  */
  touches(e, n) {
    let o = 0, r = dp(n), i = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? o : 0);
      if (a > e)
        break;
      let c = this.ranges[l + i], d = a + c;
      if (e <= d && l == r * 3)
        return !0;
      o += this.ranges[l + s] - c;
    }
    return !1;
  }
  /**
  Calls the given function on each of the changed ranges included in
  this map.
  */
  forEach(e) {
    let n = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let r = 0, i = 0; r < this.ranges.length; r += 3) {
      let s = this.ranges[r], l = s - (this.inverted ? i : 0), a = s + (this.inverted ? 0 : i), c = this.ranges[r + n], d = this.ranges[r + o];
      e(l, l + c, a, a + d), i += d - c;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new tn(this.ranges, !this.inverted);
  }
  /**
  @internal
  */
  toString() {
    return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
  }
  /**
  Create a map that moves all positions by offset `n` (which may be
  negative). This can be useful when applying steps meant for a
  sub-document to a larger document, or vice-versa.
  */
  static offset(e) {
    return e == 0 ? tn.empty : new tn(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
tn.empty = new tn([]);
class Cl {
  /**
  Create a new mapping with the given position maps.
  */
  constructor(e, n, o = 0, r = e ? e.length : 0) {
    this.mirror = n, this.from = o, this.to = r, this._maps = e || [], this.ownData = !(e || n);
  }
  /**
  The step maps in this mapping.
  */
  get maps() {
    return this._maps;
  }
  /**
  Create a mapping that maps only through a part of this one.
  */
  slice(e = 0, n = this.maps.length) {
    return new Cl(this._maps, this.mirror, e, n);
  }
  /**
  Add a step map to the end of this mapping. If `mirrors` is
  given, it should be the index of the step map that is the mirror
  image of this one.
  */
  appendMap(e, n) {
    this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), n != null && this.setMirror(this._maps.length - 1, n);
  }
  /**
  Add all the step maps in a given mapping to this one (preserving
  mirroring information).
  */
  appendMapping(e) {
    for (let n = 0, o = this._maps.length; n < e._maps.length; n++) {
      let r = e.getMirror(n);
      this.appendMap(e._maps[n], r != null && r < n ? o + r : void 0);
    }
  }
  /**
  Finds the offset of the step map that mirrors the map at the
  given offset, in this mapping (as per the second argument to
  `appendMap`).
  */
  getMirror(e) {
    if (this.mirror) {
      for (let n = 0; n < this.mirror.length; n++)
        if (this.mirror[n] == e)
          return this.mirror[n + (n % 2 ? -1 : 1)];
    }
  }
  /**
  @internal
  */
  setMirror(e, n) {
    this.mirror || (this.mirror = []), this.mirror.push(e, n);
  }
  /**
  Append the inverse of the given mapping to this one.
  */
  appendMappingInverted(e) {
    for (let n = e.maps.length - 1, o = this._maps.length + e._maps.length; n >= 0; n--) {
      let r = e.getMirror(n);
      this.appendMap(e._maps[n].invert(), r != null && r > n ? o - r - 1 : void 0);
    }
  }
  /**
  Create an inverted version of this mapping.
  */
  invert() {
    let e = new Cl();
    return e.appendMappingInverted(this), e;
  }
  /**
  Map a position through this mapping.
  */
  map(e, n = 1) {
    if (this.mirror)
      return this._map(e, n, !0);
    for (let o = this.from; o < this.to; o++)
      e = this._maps[o].map(e, n);
    return e;
  }
  /**
  Map a position through this mapping, returning a mapping
  result.
  */
  mapResult(e, n = 1) {
    return this._map(e, n, !1);
  }
  /**
  @internal
  */
  _map(e, n, o) {
    let r = 0;
    for (let i = this.from; i < this.to; i++) {
      let s = this._maps[i], l = s.mapResult(e, n);
      if (l.recover != null) {
        let a = this.getMirror(i);
        if (a != null && a > i && a < this.to) {
          i = a, e = this._maps[a].recover(l.recover);
          continue;
        }
      }
      r |= l.delInfo, e = l.pos;
    }
    return o ? e : new rd(e, r, null);
  }
}
const rc = /* @__PURE__ */ Object.create(null);
class Rt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return tn.empty;
  }
  /**
  Try to merge this step with another one, to be applied directly
  after it. Returns the merged step when possible, null if the
  steps can't be merged.
  */
  merge(e) {
    return null;
  }
  /**
  Deserialize a step from its JSON representation. Will call
  through to the step class' own implementation of this method.
  */
  static fromJSON(e, n) {
    if (!n || !n.stepType)
      throw new RangeError("Invalid input for Step.fromJSON");
    let o = rc[n.stepType];
    if (!o)
      throw new RangeError(`No step type ${n.stepType} defined`);
    return o.fromJSON(e, n);
  }
  /**
  To be able to serialize steps to JSON, each step needs a string
  ID to attach to its JSON representation. Use this method to
  register an ID for your step classes. Try to pick something
  that's unlikely to clash with steps from other modules.
  */
  static jsonID(e, n) {
    if (e in rc)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return rc[e] = n, n.prototype.jsonID = e, n;
  }
}
class dt {
  /**
  @internal
  */
  constructor(e, n) {
    this.doc = e, this.failed = n;
  }
  /**
  Create a successful step result.
  */
  static ok(e) {
    return new dt(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new dt(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, n, o, r) {
    try {
      return dt.ok(e.replace(n, o, r));
    } catch (i) {
      if (i instanceof wl)
        return dt.fail(i.message);
      throw i;
    }
  }
}
function eu(t, e, n) {
  let o = [];
  for (let r = 0; r < t.childCount; r++) {
    let i = t.child(r);
    i.content.size && (i = i.copy(eu(i.content, e, i))), i.isInline && (i = e(i, n, r)), o.push(i);
  }
  return ee.fromArray(o);
}
class To extends Rt {
  /**
  Create a mark step.
  */
  constructor(e, n, o) {
    super(), this.from = e, this.to = n, this.mark = o;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), o = e.resolve(this.from), r = o.node(o.sharedDepth(this.to)), i = new he(eu(n.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), r), n.openStart, n.openEnd);
    return dt.fromReplace(e, this.from, this.to, i);
  }
  invert() {
    return new kn(this.from, this.to, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), o = e.mapResult(this.to, -1);
    return n.deleted && o.deleted || n.pos >= o.pos ? null : new To(n.pos, o.pos, this.mark);
  }
  merge(e) {
    return e instanceof To && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new To(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "addMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.from != "number" || typeof n.to != "number")
      throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new To(n.from, n.to, e.markFromJSON(n.mark));
  }
}
Rt.jsonID("addMark", To);
class kn extends Rt {
  /**
  Create a mark-removing step.
  */
  constructor(e, n, o) {
    super(), this.from = e, this.to = n, this.mark = o;
  }
  apply(e) {
    let n = e.slice(this.from, this.to), o = new he(eu(n.content, (r) => r.mark(this.mark.removeFromSet(r.marks)), e), n.openStart, n.openEnd);
    return dt.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new To(this.from, this.to, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), o = e.mapResult(this.to, -1);
    return n.deleted && o.deleted || n.pos >= o.pos ? null : new kn(n.pos, o.pos, this.mark);
  }
  merge(e) {
    return e instanceof kn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new kn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "removeMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.from != "number" || typeof n.to != "number")
      throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new kn(n.from, n.to, e.markFromJSON(n.mark));
  }
}
Rt.jsonID("removeMark", kn);
class No extends Rt {
  /**
  Create a node mark step.
  */
  constructor(e, n) {
    super(), this.pos = e, this.mark = n;
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n)
      return dt.fail("No node at mark step's position");
    let o = n.type.create(n.attrs, null, this.mark.addToSet(n.marks));
    return dt.fromReplace(e, this.pos, this.pos + 1, new he(ee.from(o), 0, n.isLeaf ? 0 : 1));
  }
  invert(e) {
    let n = e.nodeAt(this.pos);
    if (n) {
      let o = this.mark.addToSet(n.marks);
      if (o.length == n.marks.length) {
        for (let r = 0; r < n.marks.length; r++)
          if (!n.marks[r].isInSet(o))
            return new No(this.pos, n.marks[r]);
        return new No(this.pos, this.mark);
      }
    }
    return new kr(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new No(n.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.pos != "number")
      throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new No(n.pos, e.markFromJSON(n.mark));
  }
}
Rt.jsonID("addNodeMark", No);
class kr extends Rt {
  /**
  Create a mark-removing step.
  */
  constructor(e, n) {
    super(), this.pos = e, this.mark = n;
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n)
      return dt.fail("No node at mark step's position");
    let o = n.type.create(n.attrs, null, this.mark.removeFromSet(n.marks));
    return dt.fromReplace(e, this.pos, this.pos + 1, new he(ee.from(o), 0, n.isLeaf ? 0 : 1));
  }
  invert(e) {
    let n = e.nodeAt(this.pos);
    return !n || !this.mark.isInSet(n.marks) ? this : new No(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new kr(n.pos, this.mark);
  }
  toJSON() {
    return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.pos != "number")
      throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new kr(n.pos, e.markFromJSON(n.mark));
  }
}
Rt.jsonID("removeNodeMark", kr);
class xt extends Rt {
  /**
  The given `slice` should fit the 'gap' between `from` and
  `to`—the depths must line up, and the surrounding nodes must be
  able to be joined with the open sides of the slice. When
  `structure` is true, the step will fail if the content between
  from and to is not just a sequence of closing and then opening
  tokens (this is to guard against rebased replace steps
  overwriting something they weren't supposed to).
  */
  constructor(e, n, o, r = !1) {
    super(), this.from = e, this.to = n, this.slice = o, this.structure = r;
  }
  apply(e) {
    return this.structure && id(e, this.from, this.to) ? dt.fail("Structure replace would overwrite content") : dt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new tn([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new xt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let n = e.mapResult(this.from, 1), o = e.mapResult(this.to, -1);
    return n.deletedAcross && o.deletedAcross ? null : new xt(n.pos, Math.max(n.pos, o.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof xt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let n = this.slice.size + e.slice.size == 0 ? he.empty : new he(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new xt(this.from, this.to + (e.to - e.from), n, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let n = this.slice.size + e.slice.size == 0 ? he.empty : new he(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new xt(e.from, this.to, n, this.structure);
    } else
      return null;
  }
  toJSON() {
    let e = { stepType: "replace", from: this.from, to: this.to };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.from != "number" || typeof n.to != "number")
      throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new xt(n.from, n.to, he.fromJSON(e, n.slice), !!n.structure);
  }
}
Rt.jsonID("replace", xt);
class wt extends Rt {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, n, o, r, i, s, l = !1) {
    super(), this.from = e, this.to = n, this.gapFrom = o, this.gapTo = r, this.slice = i, this.insert = s, this.structure = l;
  }
  apply(e) {
    if (this.structure && (id(e, this.from, this.gapFrom) || id(e, this.gapTo, this.to)))
      return dt.fail("Structure gap-replace would overwrite content");
    let n = e.slice(this.gapFrom, this.gapTo);
    if (n.openStart || n.openEnd)
      return dt.fail("Gap is not a flat range");
    let o = this.slice.insertAt(this.insert, n.content);
    return o ? dt.fromReplace(e, this.from, this.to, o) : dt.fail("Content does not fit in gap");
  }
  getMap() {
    return new tn([
      this.from,
      this.gapFrom - this.from,
      this.insert,
      this.gapTo,
      this.to - this.gapTo,
      this.slice.size - this.insert
    ]);
  }
  invert(e) {
    let n = this.gapTo - this.gapFrom;
    return new wt(this.from, this.from + this.slice.size + n, this.from + this.insert, this.from + this.insert + n, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let n = e.mapResult(this.from, 1), o = e.mapResult(this.to, -1), r = this.from == this.gapFrom ? n.pos : e.map(this.gapFrom, -1), i = this.to == this.gapTo ? o.pos : e.map(this.gapTo, 1);
    return n.deletedAcross && o.deletedAcross || r < n.pos || i > o.pos ? null : new wt(n.pos, o.pos, r, i, this.slice, this.insert, this.structure);
  }
  toJSON() {
    let e = {
      stepType: "replaceAround",
      from: this.from,
      to: this.to,
      gapFrom: this.gapFrom,
      gapTo: this.gapTo,
      insert: this.insert
    };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.from != "number" || typeof n.to != "number" || typeof n.gapFrom != "number" || typeof n.gapTo != "number" || typeof n.insert != "number")
      throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new wt(n.from, n.to, n.gapFrom, n.gapTo, he.fromJSON(e, n.slice), n.insert, !!n.structure);
  }
}
Rt.jsonID("replaceAround", wt);
function id(t, e, n) {
  let o = t.resolve(e), r = n - e, i = o.depth;
  for (; r > 0 && i > 0 && o.indexAfter(i) == o.node(i).childCount; )
    i--, r--;
  if (r > 0) {
    let s = o.node(i).maybeChild(o.indexAfter(i));
    for (; r > 0; ) {
      if (!s || s.isLeaf)
        return !0;
      s = s.firstChild, r--;
    }
  }
  return !1;
}
function xw(t, e, n, o) {
  let r = [], i = [], s, l;
  t.doc.nodesBetween(e, n, (a, c, d) => {
    if (!a.isInline)
      return;
    let u = a.marks;
    if (!o.isInSet(u) && d.type.allowsMarkType(o.type)) {
      let f = Math.max(c, e), p = Math.min(c + a.nodeSize, n), h = o.addToSet(u);
      for (let m = 0; m < u.length; m++)
        u[m].isInSet(h) || (s && s.to == f && s.mark.eq(u[m]) ? s.to = p : r.push(s = new kn(f, p, u[m])));
      l && l.to == f ? l.to = p : i.push(l = new To(f, p, o));
    }
  }), r.forEach((a) => t.step(a)), i.forEach((a) => t.step(a));
}
function ww(t, e, n, o) {
  let r = [], i = 0;
  t.doc.nodesBetween(e, n, (s, l) => {
    if (!s.isInline)
      return;
    i++;
    let a = null;
    if (o instanceof Ea) {
      let c = s.marks, d;
      for (; d = o.isInSet(c); )
        (a || (a = [])).push(d), c = d.removeFromSet(c);
    } else o ? o.isInSet(s.marks) && (a = [o]) : a = s.marks;
    if (a && a.length) {
      let c = Math.min(l + s.nodeSize, n);
      for (let d = 0; d < a.length; d++) {
        let u = a[d], f;
        for (let p = 0; p < r.length; p++) {
          let h = r[p];
          h.step == i - 1 && u.eq(r[p].style) && (f = h);
        }
        f ? (f.to = c, f.step = i) : r.push({ style: u, from: Math.max(l, e), to: c, step: i });
      }
    }
  }), r.forEach((s) => t.step(new kn(s.from, s.to, s.style)));
}
function tu(t, e, n, o = n.contentMatch, r = !0) {
  let i = t.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < i.childCount; a++) {
    let c = i.child(a), d = l + c.nodeSize, u = o.matchType(c.type);
    if (!u)
      s.push(new xt(l, d, he.empty));
    else {
      o = u;
      for (let f = 0; f < c.marks.length; f++)
        n.allowsMarkType(c.marks[f].type) || t.step(new kn(l, d, c.marks[f]));
      if (r && c.isText && n.whitespace != "pre") {
        let f, p = /\r?\n|\r/g, h;
        for (; f = p.exec(c.text); )
          h || (h = new he(ee.from(n.schema.text(" ", n.allowedMarks(c.marks))), 0, 0)), s.push(new xt(l + f.index, l + f.index + f[0].length, h));
      }
    }
    l = d;
  }
  if (!o.validEnd) {
    let a = o.fillBefore(ee.empty, !0);
    t.replace(l, l, new he(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    t.step(s[a]);
}
function kw(t, e, n) {
  return (e == 0 || t.canReplace(e, t.childCount)) && (n == t.childCount || t.canReplace(0, n));
}
function ni(t) {
  let n = t.parent.content.cutByIndex(t.startIndex, t.endIndex);
  for (let o = t.depth, r = 0, i = 0; ; --o) {
    let s = t.$from.node(o), l = t.$from.index(o) + r, a = t.$to.indexAfter(o) - i;
    if (o < t.depth && s.canReplace(l, a, n))
      return o;
    if (o == 0 || s.type.spec.isolating || !kw(s, l, a))
      break;
    l && (r = 1), a < s.childCount && (i = 1);
  }
  return null;
}
function Ew(t, e, n) {
  let { $from: o, $to: r, depth: i } = e, s = o.before(i + 1), l = r.after(i + 1), a = s, c = l, d = ee.empty, u = 0;
  for (let h = i, m = !1; h > n; h--)
    m || o.index(h) > 0 ? (m = !0, d = ee.from(o.node(h).copy(d)), u++) : a--;
  let f = ee.empty, p = 0;
  for (let h = i, m = !1; h > n; h--)
    m || r.after(h + 1) < r.end(h) ? (m = !0, f = ee.from(r.node(h).copy(f)), p++) : c++;
  t.step(new wt(a, c, s, l, new he(d.append(f), u, p), d.size - u, !0));
}
function nu(t, e, n = null, o = t) {
  let r = Sw(t, e), i = r && Cw(o, e);
  return i ? r.map(up).concat({ type: e, attrs: n }).concat(i.map(up)) : null;
}
function up(t) {
  return { type: t, attrs: null };
}
function Sw(t, e) {
  let { parent: n, startIndex: o, endIndex: r } = t, i = n.contentMatchAt(o).findWrapping(e);
  if (!i)
    return null;
  let s = i.length ? i[0] : e;
  return n.canReplaceWith(o, r, s) ? i : null;
}
function Cw(t, e) {
  let { parent: n, startIndex: o, endIndex: r } = t, i = n.child(o), s = e.contentMatch.findWrapping(i.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = o; a && c < r; c++)
    a = a.matchType(n.child(c).type);
  return !a || !a.validEnd ? null : s;
}
function zw(t, e, n) {
  let o = ee.empty;
  for (let s = n.length - 1; s >= 0; s--) {
    if (o.size) {
      let l = n[s].type.contentMatch.matchFragment(o);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    o = ee.from(n[s].type.create(n[s].attrs, o));
  }
  let r = e.start, i = e.end;
  t.step(new wt(r, i, r, i, new he(o, 0, 0), n.length, !0));
}
function Tw(t, e, n, o, r) {
  if (!o.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let i = t.steps.length;
  t.doc.nodesBetween(e, n, (s, l) => {
    let a = typeof r == "function" ? r(s) : r;
    if (s.isTextblock && !s.hasMarkup(o, a) && Nw(t.doc, t.mapping.slice(i).map(l), o)) {
      let c = null;
      if (o.schema.linebreakReplacement) {
        let p = o.whitespace == "pre", h = !!o.contentMatch.matchType(o.schema.linebreakReplacement);
        p && !h ? c = !1 : !p && h && (c = !0);
      }
      c === !1 && Cg(t, s, l, i), tu(t, t.mapping.slice(i).map(l, 1), o, void 0, c === null);
      let d = t.mapping.slice(i), u = d.map(l, 1), f = d.map(l + s.nodeSize, 1);
      return t.step(new wt(u, f, u + 1, f - 1, new he(ee.from(o.create(a, null, s.marks)), 0, 0), 1, !0)), c === !0 && Sg(t, s, l, i), !1;
    }
  });
}
function Sg(t, e, n, o) {
  e.forEach((r, i) => {
    if (r.isText) {
      let s, l = /\r?\n|\r/g;
      for (; s = l.exec(r.text); ) {
        let a = t.mapping.slice(o).map(n + 1 + i + s.index);
        t.replaceWith(a, a + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function Cg(t, e, n, o) {
  e.forEach((r, i) => {
    if (r.type == r.type.schema.linebreakReplacement) {
      let s = t.mapping.slice(o).map(n + 1 + i);
      t.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Nw(t, e, n) {
  let o = t.resolve(e), r = o.index();
  return o.parent.canReplaceWith(r, r + 1, n);
}
function Ow(t, e, n, o, r) {
  let i = t.doc.nodeAt(e);
  if (!i)
    throw new RangeError("No node at given position");
  n || (n = i.type);
  let s = n.create(o, null, r || i.marks);
  if (i.isLeaf)
    return t.replaceWith(e, e + i.nodeSize, s);
  if (!n.validContent(i.content))
    throw new RangeError("Invalid content for node type " + n.name);
  t.step(new wt(e, e + i.nodeSize, e + 1, e + i.nodeSize - 1, new he(ee.from(s), 0, 0), 1, !0));
}
function uo(t, e, n = 1, o) {
  let r = t.resolve(e), i = r.depth - n, s = o && o[o.length - 1] || r.parent;
  if (i < 0 || r.parent.type.spec.isolating || !r.parent.canReplace(r.index(), r.parent.childCount) || !s.type.validContent(r.parent.content.cutByIndex(r.index(), r.parent.childCount)))
    return !1;
  for (let c = r.depth - 1, d = n - 2; c > i; c--, d--) {
    let u = r.node(c), f = r.index(c);
    if (u.type.spec.isolating)
      return !1;
    let p = u.content.cutByIndex(f, u.childCount), h = o && o[d + 1];
    h && (p = p.replaceChild(0, h.type.create(h.attrs)));
    let m = o && o[d] || u;
    if (!u.canReplace(f + 1, u.childCount) || !m.type.validContent(p))
      return !1;
  }
  let l = r.indexAfter(i), a = o && o[0];
  return r.node(i).canReplaceWith(l, l, a ? a.type : r.node(i + 1).type);
}
function Mw(t, e, n = 1, o) {
  let r = t.doc.resolve(e), i = ee.empty, s = ee.empty;
  for (let l = r.depth, a = r.depth - n, c = n - 1; l > a; l--, c--) {
    i = ee.from(r.node(l).copy(i));
    let d = o && o[c];
    s = ee.from(d ? d.type.create(d.attrs, s) : r.node(l).copy(s));
  }
  t.step(new xt(e, e, new he(i.append(s), n, n), !0));
}
function Ho(t, e) {
  let n = t.resolve(e), o = n.index();
  return zg(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(o, o + 1);
}
function Aw(t, e) {
  e.content.size || t.type.compatibleContent(e.type);
  let n = t.contentMatchAt(t.childCount), { linebreakReplacement: o } = t.type.schema;
  for (let r = 0; r < e.childCount; r++) {
    let i = e.child(r), s = i.type == o ? t.type.schema.nodes.text : i.type;
    if (n = n.matchType(s), !n || !t.type.allowsMarks(i.marks))
      return !1;
  }
  return n.validEnd;
}
function zg(t, e) {
  return !!(t && e && !t.isLeaf && Aw(t, e));
}
function Sa(t, e, n = -1) {
  let o = t.resolve(e);
  for (let r = o.depth; ; r--) {
    let i, s, l = o.index(r);
    if (r == o.depth ? (i = o.nodeBefore, s = o.nodeAfter) : n > 0 ? (i = o.node(r + 1), l++, s = o.node(r).maybeChild(l)) : (i = o.node(r).maybeChild(l - 1), s = o.node(r + 1)), i && !i.isTextblock && zg(i, s) && o.node(r).canReplace(l, l + 1))
      return e;
    if (r == 0)
      break;
    e = n < 0 ? o.before(r) : o.after(r);
  }
}
function _w(t, e, n) {
  let o = null, { linebreakReplacement: r } = t.doc.type.schema, i = t.doc.resolve(e - n), s = i.node().type;
  if (r && s.inlineContent) {
    let d = s.whitespace == "pre", u = !!s.contentMatch.matchType(r);
    d && !u ? o = !1 : !d && u && (o = !0);
  }
  let l = t.steps.length;
  if (o === !1) {
    let d = t.doc.resolve(e + n);
    Cg(t, d.node(), d.before(), l);
  }
  s.inlineContent && tu(t, e + n - 1, s, i.node().contentMatchAt(i.index()), o == null);
  let a = t.mapping.slice(l), c = a.map(e - n);
  if (t.step(new xt(c, a.map(e + n, -1), he.empty, !0)), o === !0) {
    let d = t.doc.resolve(c);
    Sg(t, d.node(), d.before(), t.steps.length);
  }
  return t;
}
function Iw(t, e, n) {
  let o = t.resolve(e);
  if (o.parent.canReplaceWith(o.index(), o.index(), n))
    return e;
  if (o.parentOffset == 0)
    for (let r = o.depth - 1; r >= 0; r--) {
      let i = o.index(r);
      if (o.node(r).canReplaceWith(i, i, n))
        return o.before(r + 1);
      if (i > 0)
        return null;
    }
  if (o.parentOffset == o.parent.content.size)
    for (let r = o.depth - 1; r >= 0; r--) {
      let i = o.indexAfter(r);
      if (o.node(r).canReplaceWith(i, i, n))
        return o.after(r + 1);
      if (i < o.node(r).childCount)
        return null;
    }
  return null;
}
function Dw(t, e, n) {
  let o = t.resolve(e);
  if (!n.content.size)
    return e;
  let r = n.content;
  for (let i = 0; i < n.openStart; i++)
    r = r.firstChild.content;
  for (let i = 1; i <= (n.openStart == 0 && n.size ? 2 : 1); i++)
    for (let s = o.depth; s >= 0; s--) {
      let l = s == o.depth ? 0 : o.pos <= (o.start(s + 1) + o.end(s + 1)) / 2 ? -1 : 1, a = o.index(s) + (l > 0 ? 1 : 0), c = o.node(s), d = !1;
      if (i == 1)
        d = c.canReplace(a, a, r);
      else {
        let u = c.contentMatchAt(a).findWrapping(r.firstChild.type);
        d = u && c.canReplaceWith(a, a, u[0]);
      }
      if (d)
        return l == 0 ? o.pos : l < 0 ? o.before(s + 1) : o.after(s + 1);
    }
  return null;
}
function Ca(t, e, n = e, o = he.empty) {
  if (e == n && !o.size)
    return null;
  let r = t.resolve(e), i = t.resolve(n);
  return Tg(r, i, o) ? new xt(e, n, o) : new Rw(r, i, o).fit();
}
function Tg(t, e, n) {
  return !n.openStart && !n.openEnd && t.start() == e.start() && t.parent.canReplace(t.index(), e.index(), n.content);
}
class Rw {
  constructor(e, n, o) {
    this.$from = e, this.$to = n, this.unplaced = o, this.frontier = [], this.placed = ee.empty;
    for (let r = 0; r <= e.depth; r++) {
      let i = e.node(r);
      this.frontier.push({
        type: i.type,
        match: i.contentMatchAt(e.indexAfter(r))
      });
    }
    for (let r = e.depth; r > 0; r--)
      this.placed = ee.from(e.node(r).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let c = this.findFittable();
      c ? this.placeNodes(c) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), n = this.placed.size - this.depth - this.$from.depth, o = this.$from, r = this.close(e < 0 ? this.$to : o.doc.resolve(e));
    if (!r)
      return null;
    let i = this.placed, s = o.depth, l = r.depth;
    for (; s && l && i.childCount == 1; )
      i = i.firstChild.content, s--, l--;
    let a = new he(i, s, l);
    return e > -1 ? new wt(o.pos, e, this.$to.pos, this.$to.end(), a, n) : a.size || o.pos != this.$to.pos ? new xt(o.pos, r.pos, a) : null;
  }
  // Find a position on the start spine of `this.unplaced` that has
  // content that can be moved somewhere on the frontier. Returns two
  // depths, one for the slice and one for the frontier.
  findFittable() {
    let e = this.unplaced.openStart;
    for (let n = this.unplaced.content, o = 0, r = this.unplaced.openEnd; o < e; o++) {
      let i = n.firstChild;
      if (n.childCount > 1 && (r = 0), i.type.spec.isolating && r <= o) {
        e = o;
        break;
      }
      n = i.content;
    }
    for (let n = 1; n <= 2; n++)
      for (let o = n == 1 ? e : this.unplaced.openStart; o >= 0; o--) {
        let r, i = null;
        o ? (i = ic(this.unplaced.content, o - 1).firstChild, r = i.content) : r = this.unplaced.content;
        let s = r.firstChild;
        for (let l = this.depth; l >= 0; l--) {
          let { type: a, match: c } = this.frontier[l], d, u = null;
          if (n == 1 && (s ? c.matchType(s.type) || (u = c.fillBefore(ee.from(s), !1)) : i && a.compatibleContent(i.type)))
            return { sliceDepth: o, frontierDepth: l, parent: i, inject: u };
          if (n == 2 && s && (d = c.findWrapping(s.type)))
            return { sliceDepth: o, frontierDepth: l, parent: i, wrap: d };
          if (i && c.matchType(i.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: n, openEnd: o } = this.unplaced, r = ic(e, n);
    return !r.childCount || r.firstChild.isLeaf ? !1 : (this.unplaced = new he(e, n + 1, Math.max(o, r.size + n >= e.size - o ? n + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: n, openEnd: o } = this.unplaced, r = ic(e, n);
    if (r.childCount <= 1 && n > 0) {
      let i = e.size - n <= n + r.size;
      this.unplaced = new he(bi(e, n - 1, 1), n - 1, i ? n - 1 : o);
    } else
      this.unplaced = new he(bi(e, n, 1), n, o);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: n, parent: o, inject: r, wrap: i }) {
    for (; this.depth > n; )
      this.closeFrontierNode();
    if (i)
      for (let m = 0; m < i.length; m++)
        this.openFrontierNode(i[m]);
    let s = this.unplaced, l = o ? o.content : s.content, a = s.openStart - e, c = 0, d = [], { match: u, type: f } = this.frontier[n];
    if (r) {
      for (let m = 0; m < r.childCount; m++)
        d.push(r.child(m));
      u = u.matchFragment(r);
    }
    let p = l.size + e - (s.content.size - s.openEnd);
    for (; c < l.childCount; ) {
      let m = l.child(c), b = u.matchType(m.type);
      if (!b)
        break;
      c++, (c > 1 || a == 0 || m.content.size) && (u = b, d.push(Ng(m.mark(f.allowedMarks(m.marks)), c == 1 ? a : 0, c == l.childCount ? p : -1)));
    }
    let h = c == l.childCount;
    h || (p = -1), this.placed = yi(this.placed, n, ee.from(d)), this.frontier[n].match = u, h && p < 0 && o && o.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let m = 0, b = l; m < p; m++) {
      let v = b.lastChild;
      this.frontier.push({ type: v.type, match: v.contentMatchAt(v.childCount) }), b = v.content;
    }
    this.unplaced = h ? e == 0 ? he.empty : new he(bi(s.content, e - 1, 1), e - 1, p < 0 ? s.openEnd : e - 1) : new he(bi(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], n;
    if (!e.type.isTextblock || !sc(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (n = this.findCloseLevel(this.$to)) && n.depth == this.depth)
      return -1;
    let { depth: o } = this.$to, r = this.$to.after(o);
    for (; o > 1 && r == this.$to.end(--o); )
      ++r;
    return r;
  }
  findCloseLevel(e) {
    e: for (let n = Math.min(this.depth, e.depth); n >= 0; n--) {
      let { match: o, type: r } = this.frontier[n], i = n < e.depth && e.end(n + 1) == e.pos + (e.depth - (n + 1)), s = sc(e, n, r, o, i);
      if (s) {
        for (let l = n - 1; l >= 0; l--) {
          let { match: a, type: c } = this.frontier[l], d = sc(e, l, c, a, !0);
          if (!d || d.childCount)
            continue e;
        }
        return { depth: n, fit: s, move: i ? e.doc.resolve(e.after(n + 1)) : e };
      }
    }
  }
  close(e) {
    let n = this.findCloseLevel(e);
    if (!n)
      return null;
    for (; this.depth > n.depth; )
      this.closeFrontierNode();
    n.fit.childCount && (this.placed = yi(this.placed, n.depth, n.fit)), e = n.move;
    for (let o = n.depth + 1; o <= e.depth; o++) {
      let r = e.node(o), i = r.type.contentMatch.fillBefore(r.content, !0, e.index(o));
      this.openFrontierNode(r.type, r.attrs, i);
    }
    return e;
  }
  openFrontierNode(e, n = null, o) {
    let r = this.frontier[this.depth];
    r.match = r.match.matchType(e), this.placed = yi(this.placed, this.depth, ee.from(e.create(n, o))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let n = this.frontier.pop().match.fillBefore(ee.empty, !0);
    n.childCount && (this.placed = yi(this.placed, this.frontier.length, n));
  }
}
function bi(t, e, n) {
  return e == 0 ? t.cutByIndex(n, t.childCount) : t.replaceChild(0, t.firstChild.copy(bi(t.firstChild.content, e - 1, n)));
}
function yi(t, e, n) {
  return e == 0 ? t.append(n) : t.replaceChild(t.childCount - 1, t.lastChild.copy(yi(t.lastChild.content, e - 1, n)));
}
function ic(t, e) {
  for (let n = 0; n < e; n++)
    t = t.firstChild.content;
  return t;
}
function Ng(t, e, n) {
  if (e <= 0)
    return t;
  let o = t.content;
  return e > 1 && (o = o.replaceChild(0, Ng(o.firstChild, e - 1, o.childCount == 1 ? n - 1 : 0))), e > 0 && (o = t.type.contentMatch.fillBefore(o).append(o), n <= 0 && (o = o.append(t.type.contentMatch.matchFragment(o).fillBefore(ee.empty, !0)))), t.copy(o);
}
function sc(t, e, n, o, r) {
  let i = t.node(e), s = r ? t.indexAfter(e) : t.index(e);
  if (s == i.childCount && !n.compatibleContent(i.type))
    return null;
  let l = o.fillBefore(i.content, !0, s);
  return l && !Pw(n, i.content, s) ? l : null;
}
function Pw(t, e, n) {
  for (let o = n; o < e.childCount; o++)
    if (!t.allowsMarks(e.child(o).marks))
      return !0;
  return !1;
}
function $w(t) {
  return t.spec.defining || t.spec.definingForContent;
}
function Lw(t, e, n, o) {
  if (!o.size)
    return t.deleteRange(e, n);
  let r = t.doc.resolve(e), i = t.doc.resolve(n);
  if (Tg(r, i, o))
    return t.step(new xt(e, n, o));
  let s = Mg(r, i);
  s[s.length - 1] == 0 && s.pop();
  let l = -(r.depth + 1);
  s.unshift(l);
  for (let f = r.depth, p = r.pos - 1; f > 0; f--, p--) {
    let h = r.node(f).type.spec;
    if (h.defining || h.definingAsContext || h.isolating)
      break;
    s.indexOf(f) > -1 ? l = f : r.before(f) == p && s.splice(1, 0, -f);
  }
  let a = s.indexOf(l), c = [], d = o.openStart;
  for (let f = o.content, p = 0; ; p++) {
    let h = f.firstChild;
    if (c.push(h), p == o.openStart)
      break;
    f = h.content;
  }
  for (let f = d - 1; f >= 0; f--) {
    let p = c[f], h = $w(p.type);
    if (h && !p.sameMarkup(r.node(Math.abs(l) - 1)))
      d = f;
    else if (h || !p.type.isTextblock)
      break;
  }
  for (let f = o.openStart; f >= 0; f--) {
    let p = (f + d + 1) % (o.openStart + 1), h = c[p];
    if (h)
      for (let m = 0; m < s.length; m++) {
        let b = s[(m + a) % s.length], v = !0;
        b < 0 && (v = !1, b = -b);
        let w = r.node(b - 1), C = r.index(b - 1);
        if (w.canReplaceWith(C, C, h.type, h.marks))
          return t.replace(r.before(b), v ? i.after(b) : n, new he(Og(o.content, 0, o.openStart, p), p, o.openEnd));
      }
  }
  let u = t.steps.length;
  for (let f = s.length - 1; f >= 0 && (t.replace(e, n, o), !(t.steps.length > u)); f--) {
    let p = s[f];
    p < 0 || (e = r.before(p), n = i.after(p));
  }
}
function Og(t, e, n, o, r) {
  if (e < n) {
    let i = t.firstChild;
    t = t.replaceChild(0, i.copy(Og(i.content, e + 1, n, o, i)));
  }
  if (e > o) {
    let i = r.contentMatchAt(0), s = i.fillBefore(t).append(t);
    t = s.append(i.matchFragment(s).fillBefore(ee.empty, !0));
  }
  return t;
}
function Vw(t, e, n, o) {
  if (!o.isInline && e == n && t.doc.resolve(e).parent.content.size) {
    let r = Iw(t.doc, e, o.type);
    r != null && (e = n = r);
  }
  t.replaceRange(e, n, new he(ee.from(o), 0, 0));
}
function Fw(t, e, n) {
  let o = t.doc.resolve(e), r = t.doc.resolve(n), i = Mg(o, r);
  for (let s = 0; s < i.length; s++) {
    let l = i[s], a = s == i.length - 1;
    if (a && l == 0 || o.node(l).type.contentMatch.validEnd)
      return t.delete(o.start(l), r.end(l));
    if (l > 0 && (a || o.node(l - 1).canReplace(o.index(l - 1), r.indexAfter(l - 1))))
      return t.delete(o.before(l), r.after(l));
  }
  for (let s = 1; s <= o.depth && s <= r.depth; s++)
    if (e - o.start(s) == o.depth - s && n > o.end(s) && r.end(s) - n != r.depth - s && o.start(s - 1) == r.start(s - 1) && o.node(s - 1).canReplace(o.index(s - 1), r.index(s - 1)))
      return t.delete(o.before(s), n);
  t.delete(e, n);
}
function Mg(t, e) {
  let n = [], o = Math.min(t.depth, e.depth);
  for (let r = o; r >= 0; r--) {
    let i = t.start(r);
    if (i < t.pos - (t.depth - r) || e.end(r) > e.pos + (e.depth - r) || t.node(r).type.spec.isolating || e.node(r).type.spec.isolating)
      break;
    (i == e.start(r) || r == t.depth && r == e.depth && t.parent.inlineContent && e.parent.inlineContent && r && e.start(r - 1) == i - 1) && n.push(r);
  }
  return n;
}
class Hr extends Rt {
  /**
  Construct an attribute step.
  */
  constructor(e, n, o) {
    super(), this.pos = e, this.attr = n, this.value = o;
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n)
      return dt.fail("No node at attribute step's position");
    let o = /* @__PURE__ */ Object.create(null);
    for (let i in n.attrs)
      o[i] = n.attrs[i];
    o[this.attr] = this.value;
    let r = n.type.create(o, null, n.marks);
    return dt.fromReplace(e, this.pos, this.pos + 1, new he(ee.from(r), 0, n.isLeaf ? 0 : 1));
  }
  getMap() {
    return tn.empty;
  }
  invert(e) {
    return new Hr(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new Hr(n.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, n) {
    if (typeof n.pos != "number" || typeof n.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Hr(n.pos, n.attr, n.value);
  }
}
Rt.jsonID("attr", Hr);
class Xi extends Rt {
  /**
  Construct an attribute step.
  */
  constructor(e, n) {
    super(), this.attr = e, this.value = n;
  }
  apply(e) {
    let n = /* @__PURE__ */ Object.create(null);
    for (let r in e.attrs)
      n[r] = e.attrs[r];
    n[this.attr] = this.value;
    let o = e.type.create(n, e.content, e.marks);
    return dt.ok(o);
  }
  getMap() {
    return tn.empty;
  }
  invert(e) {
    return new Xi(this.attr, e.attrs[this.attr]);
  }
  map(e) {
    return this;
  }
  toJSON() {
    return { stepType: "docAttr", attr: this.attr, value: this.value };
  }
  static fromJSON(e, n) {
    if (typeof n.attr != "string")
      throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new Xi(n.attr, n.value);
  }
}
Rt.jsonID("docAttr", Xi);
let Kr = class extends Error {
};
Kr = function t(e) {
  let n = Error.call(this, e);
  return n.__proto__ = t.prototype, n;
};
Kr.prototype = Object.create(Error.prototype);
Kr.prototype.constructor = Kr;
Kr.prototype.name = "TransformError";
class Ag {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Cl();
  }
  /**
  The starting document.
  */
  get before() {
    return this.docs.length ? this.docs[0] : this.doc;
  }
  /**
  Apply a new step in this transform, saving the result. Throws an
  error when the step fails.
  */
  step(e) {
    let n = this.maybeStep(e);
    if (n.failed)
      throw new Kr(n.failed);
    return this;
  }
  /**
  Try to apply a step in this transformation, ignoring it if it
  fails. Returns the step result.
  */
  maybeStep(e) {
    let n = e.apply(this.doc);
    return n.failed || this.addStep(e, n.doc), n;
  }
  /**
  True when the document has been changed (when there are any
  steps).
  */
  get docChanged() {
    return this.steps.length > 0;
  }
  /**
  @internal
  */
  addStep(e, n) {
    this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = n;
  }
  /**
  Replace the part of the document between `from` and `to` with the
  given `slice`.
  */
  replace(e, n = e, o = he.empty) {
    let r = Ca(this.doc, e, n, o);
    return r && this.step(r), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, n, o) {
    return this.replace(e, n, new he(ee.from(o), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, n) {
    return this.replace(e, n, he.empty);
  }
  /**
  Insert the given content at the given position.
  */
  insert(e, n) {
    return this.replaceWith(e, e, n);
  }
  /**
  Replace a range of the document with a given slice, using
  `from`, `to`, and the slice's
  [`openStart`](https://prosemirror.net/docs/ref/#model.Slice.openStart) property as hints, rather
  than fixed start and end points. This method may grow the
  replaced area or close open nodes in the slice in order to get a
  fit that is more in line with WYSIWYG expectations, by dropping
  fully covered parent nodes of the replaced region when they are
  marked [non-defining as
  context](https://prosemirror.net/docs/ref/#model.NodeSpec.definingAsContext), or including an
  open parent node from the slice that _is_ marked as [defining
  its content](https://prosemirror.net/docs/ref/#model.NodeSpec.definingForContent).
  
  This is the method, for example, to handle paste. The similar
  [`replace`](https://prosemirror.net/docs/ref/#transform.Transform.replace) method is a more
  primitive tool which will _not_ move the start and end of its given
  range, and is useful in situations where you need more precise
  control over what happens.
  */
  replaceRange(e, n, o) {
    return Lw(this, e, n, o), this;
  }
  /**
  Replace the given range with a node, but use `from` and `to` as
  hints, rather than precise positions. When from and to are the same
  and are at the start or end of a parent node in which the given
  node doesn't fit, this method may _move_ them out towards a parent
  that does allow the given node to be placed. When the given range
  completely covers a parent node, this method may completely replace
  that parent node.
  */
  replaceRangeWith(e, n, o) {
    return Vw(this, e, n, o), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, n) {
    return Fw(this, e, n), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, n) {
    return Ew(this, e, n), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, n = 1) {
    return _w(this, e, n), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, n) {
    return zw(this, e, n), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, n = e, o, r = null) {
    return Tw(this, e, n, o, r), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, n, o = null, r) {
    return Ow(this, e, n, o, r), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, n, o) {
    return this.step(new Hr(e, n, o)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, n) {
    return this.step(new Xi(e, n)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, n) {
    return this.step(new No(e, n)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, n) {
    let o = this.doc.nodeAt(e);
    if (!o)
      throw new RangeError("No node at position " + e);
    if (n instanceof Ge)
      n.isInSet(o.marks) && this.step(new kr(e, n));
    else {
      let r = o.marks, i, s = [];
      for (; i = n.isInSet(r); )
        s.push(new kr(e, i)), r = i.removeFromSet(r);
      for (let l = s.length - 1; l >= 0; l--)
        this.step(s[l]);
    }
    return this;
  }
  /**
  Split the node at the given position, and optionally, if `depth` is
  greater than one, any number of nodes above that. By default, the
  parts split off will inherit the node type of the original node.
  This can be changed by passing an array of types and attributes to
  use after the split (with the outermost nodes coming first).
  */
  split(e, n = 1, o) {
    return Mw(this, e, n, o), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, n, o) {
    return xw(this, e, n, o), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, n, o) {
    return ww(this, e, n, o), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, n, o) {
    return tu(this, e, n, o), this;
  }
}
const lc = /* @__PURE__ */ Object.create(null);
class Pe {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, n, o) {
    this.$anchor = e, this.$head = n, this.ranges = o || [new jw(e.min(n), e.max(n))];
  }
  /**
  The selection's anchor, as an unresolved position.
  */
  get anchor() {
    return this.$anchor.pos;
  }
  /**
  The selection's head.
  */
  get head() {
    return this.$head.pos;
  }
  /**
  The lower bound of the selection's main range.
  */
  get from() {
    return this.$from.pos;
  }
  /**
  The upper bound of the selection's main range.
  */
  get to() {
    return this.$to.pos;
  }
  /**
  The resolved lower  bound of the selection's main range.
  */
  get $from() {
    return this.ranges[0].$from;
  }
  /**
  The resolved upper bound of the selection's main range.
  */
  get $to() {
    return this.ranges[0].$to;
  }
  /**
  Indicates whether the selection contains any content.
  */
  get empty() {
    let e = this.ranges;
    for (let n = 0; n < e.length; n++)
      if (e[n].$from.pos != e[n].$to.pos)
        return !1;
    return !0;
  }
  /**
  Get the content of this selection as a slice.
  */
  content() {
    return this.$from.doc.slice(this.from, this.to, !0);
  }
  /**
  Replace the selection with a slice or, if no slice is given,
  delete the selection. Will append to the given transaction.
  */
  replace(e, n = he.empty) {
    let o = n.content.lastChild, r = null;
    for (let l = 0; l < n.openEnd; l++)
      r = o, o = o.lastChild;
    let i = e.steps.length, s = this.ranges;
    for (let l = 0; l < s.length; l++) {
      let { $from: a, $to: c } = s[l], d = e.mapping.slice(i);
      e.replaceRange(d.map(a.pos), d.map(c.pos), l ? he.empty : n), l == 0 && hp(e, i, (o ? o.isInline : r && r.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, n) {
    let o = e.steps.length, r = this.ranges;
    for (let i = 0; i < r.length; i++) {
      let { $from: s, $to: l } = r[i], a = e.mapping.slice(o), c = a.map(s.pos), d = a.map(l.pos);
      i ? e.deleteRange(c, d) : (e.replaceRangeWith(c, d, n), hp(e, o, n.isInline ? -1 : 1));
    }
  }
  /**
  Find a valid cursor or leaf node selection starting at the given
  position and searching back if `dir` is negative, and forward if
  positive. When `textOnly` is true, only consider cursor
  selections. Will return null when no valid selection position is
  found.
  */
  static findFrom(e, n, o = !1) {
    let r = e.parent.inlineContent ? new Me(e) : Dr(e.node(0), e.parent, e.pos, e.index(), n, o);
    if (r)
      return r;
    for (let i = e.depth - 1; i >= 0; i--) {
      let s = n < 0 ? Dr(e.node(0), e.node(i), e.before(i + 1), e.index(i), n, o) : Dr(e.node(0), e.node(i), e.after(i + 1), e.index(i) + 1, n, o);
      if (s)
        return s;
    }
    return null;
  }
  /**
  Find a valid cursor or leaf node selection near the given
  position. Searches forward first by default, but if `bias` is
  negative, it will search backwards first.
  */
  static near(e, n = 1) {
    return this.findFrom(e, n) || this.findFrom(e, -n) || new rn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Dr(e, e, 0, 0, 1) || new rn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Dr(e, e, e.content.size, e.childCount, -1) || new rn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, n) {
    if (!n || !n.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let o = lc[n.type];
    if (!o)
      throw new RangeError(`No selection type ${n.type} defined`);
    return o.fromJSON(e, n);
  }
  /**
  To be able to deserialize selections from JSON, custom selection
  classes must register themselves with an ID string, so that they
  can be disambiguated. Try to pick something that's unlikely to
  clash with classes from other modules.
  */
  static jsonID(e, n) {
    if (e in lc)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return lc[e] = n, n.prototype.jsonID = e, n;
  }
  /**
  Get a [bookmark](https://prosemirror.net/docs/ref/#state.SelectionBookmark) for this selection,
  which is a value that can be mapped without having access to a
  current document, and later resolved to a real selection for a
  given document again. (This is used mostly by the history to
  track and restore old selections.) The default implementation of
  this method just converts the selection to a text selection and
  returns the bookmark for that.
  */
  getBookmark() {
    return Me.between(this.$anchor, this.$head).getBookmark();
  }
}
Pe.prototype.visible = !0;
class jw {
  /**
  Create a range.
  */
  constructor(e, n) {
    this.$from = e, this.$to = n;
  }
}
let fp = !1;
function pp(t) {
  !fp && !t.parent.inlineContent && (fp = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + t.parent.type.name + ")"));
}
class Me extends Pe {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, n = e) {
    pp(e), pp(n), super(e, n);
  }
  /**
  Returns a resolved position if this is a cursor selection (an
  empty text selection), and null otherwise.
  */
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(e, n) {
    let o = e.resolve(n.map(this.head));
    if (!o.parent.inlineContent)
      return Pe.near(o);
    let r = e.resolve(n.map(this.anchor));
    return new Me(r.parent.inlineContent ? r : o, o);
  }
  replace(e, n = he.empty) {
    if (super.replace(e, n), n == he.empty) {
      let o = this.$from.marksAcross(this.$to);
      o && e.ensureMarks(o);
    }
  }
  eq(e) {
    return e instanceof Me && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new za(this.anchor, this.head);
  }
  toJSON() {
    return { type: "text", anchor: this.anchor, head: this.head };
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.anchor != "number" || typeof n.head != "number")
      throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new Me(e.resolve(n.anchor), e.resolve(n.head));
  }
  /**
  Create a text selection from non-resolved positions.
  */
  static create(e, n, o = n) {
    let r = e.resolve(n);
    return new this(r, o == n ? r : e.resolve(o));
  }
  /**
  Return a text selection that spans the given positions or, if
  they aren't text positions, find a text selection near them.
  `bias` determines whether the method searches forward (default)
  or backwards (negative number) first. Will fall back to calling
  [`Selection.near`](https://prosemirror.net/docs/ref/#state.Selection^near) when the document
  doesn't contain a valid text position.
  */
  static between(e, n, o) {
    let r = e.pos - n.pos;
    if ((!o || r) && (o = r >= 0 ? 1 : -1), !n.parent.inlineContent) {
      let i = Pe.findFrom(n, o, !0) || Pe.findFrom(n, -o, !0);
      if (i)
        n = i.$head;
      else
        return Pe.near(n, o);
    }
    return e.parent.inlineContent || (r == 0 ? e = n : (e = (Pe.findFrom(e, -o, !0) || Pe.findFrom(e, o, !0)).$anchor, e.pos < n.pos != r < 0 && (e = n))), new Me(e, n);
  }
}
Pe.jsonID("text", Me);
class za {
  constructor(e, n) {
    this.anchor = e, this.head = n;
  }
  map(e) {
    return new za(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return Me.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class ze extends Pe {
  /**
  Create a node selection. Does not verify the validity of its
  argument.
  */
  constructor(e) {
    let n = e.nodeAfter, o = e.node(0).resolve(e.pos + n.nodeSize);
    super(e, o), this.node = n;
  }
  map(e, n) {
    let { deleted: o, pos: r } = n.mapResult(this.anchor), i = e.resolve(r);
    return o ? Pe.near(i) : new ze(i);
  }
  content() {
    return new he(ee.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof ze && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new ou(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, n) {
    if (typeof n.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new ze(e.resolve(n.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, n) {
    return new ze(e.resolve(n));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
ze.prototype.visible = !1;
Pe.jsonID("node", ze);
class ou {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: n, pos: o } = e.mapResult(this.anchor);
    return n ? new za(o, o) : new ou(o);
  }
  resolve(e) {
    let n = e.resolve(this.anchor), o = n.nodeAfter;
    return o && ze.isSelectable(o) ? new ze(n) : Pe.near(n);
  }
}
class rn extends Pe {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, n = he.empty) {
    if (n == he.empty) {
      e.delete(0, e.doc.content.size);
      let o = Pe.atStart(e.doc);
      o.eq(e.selection) || e.setSelection(o);
    } else
      super.replace(e, n);
  }
  toJSON() {
    return { type: "all" };
  }
  /**
  @internal
  */
  static fromJSON(e) {
    return new rn(e);
  }
  map(e) {
    return new rn(e);
  }
  eq(e) {
    return e instanceof rn;
  }
  getBookmark() {
    return Bw;
  }
}
Pe.jsonID("all", rn);
const Bw = {
  map() {
    return this;
  },
  resolve(t) {
    return new rn(t);
  }
};
function Dr(t, e, n, o, r, i = !1) {
  if (e.inlineContent)
    return Me.create(t, n);
  for (let s = o - (r > 0 ? 0 : 1); r > 0 ? s < e.childCount : s >= 0; s += r) {
    let l = e.child(s);
    if (l.isAtom) {
      if (!i && ze.isSelectable(l))
        return ze.create(t, n - (r < 0 ? l.nodeSize : 0));
    } else {
      let a = Dr(t, l, n + r, r < 0 ? l.childCount : 0, r, i);
      if (a)
        return a;
    }
    n += l.nodeSize * r;
  }
  return null;
}
function hp(t, e, n) {
  let o = t.steps.length - 1;
  if (o < e)
    return;
  let r = t.steps[o];
  if (!(r instanceof xt || r instanceof wt))
    return;
  let i = t.mapping.maps[o], s;
  i.forEach((l, a, c, d) => {
    s == null && (s = d);
  }), t.setSelection(Pe.near(t.doc.resolve(s), n));
}
const mp = 1, _s = 2, gp = 4;
class Hw extends Ag {
  /**
  @internal
  */
  constructor(e) {
    super(e.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = /* @__PURE__ */ Object.create(null), this.time = Date.now(), this.curSelection = e.selection, this.storedMarks = e.storedMarks;
  }
  /**
  The transaction's current selection. This defaults to the editor
  selection [mapped](https://prosemirror.net/docs/ref/#state.Selection.map) through the steps in the
  transaction, but can be overwritten with
  [`setSelection`](https://prosemirror.net/docs/ref/#state.Transaction.setSelection).
  */
  get selection() {
    return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
  }
  /**
  Update the transaction's current selection. Will determine the
  selection that the editor gets when the transaction is applied.
  */
  setSelection(e) {
    if (e.$from.doc != this.doc)
      throw new RangeError("Selection passed to setSelection must point at the current document");
    return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | mp) & ~_s, this.storedMarks = null, this;
  }
  /**
  Whether the selection was explicitly updated by this transaction.
  */
  get selectionSet() {
    return (this.updated & mp) > 0;
  }
  /**
  Set the current stored marks.
  */
  setStoredMarks(e) {
    return this.storedMarks = e, this.updated |= _s, this;
  }
  /**
  Make sure the current stored marks or, if that is null, the marks
  at the selection, match the given set of marks. Does nothing if
  this is already the case.
  */
  ensureMarks(e) {
    return Ge.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this;
  }
  /**
  Add a mark to the set of stored marks.
  */
  addStoredMark(e) {
    return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
  }
  /**
  Remove a mark or mark type from the set of stored marks.
  */
  removeStoredMark(e) {
    return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
  }
  /**
  Whether the stored marks were explicitly set for this transaction.
  */
  get storedMarksSet() {
    return (this.updated & _s) > 0;
  }
  /**
  @internal
  */
  addStep(e, n) {
    super.addStep(e, n), this.updated = this.updated & ~_s, this.storedMarks = null;
  }
  /**
  Update the timestamp for the transaction.
  */
  setTime(e) {
    return this.time = e, this;
  }
  /**
  Replace the current selection with the given slice.
  */
  replaceSelection(e) {
    return this.selection.replace(this, e), this;
  }
  /**
  Replace the selection with the given node. When `inheritMarks` is
  true and the content is inline, it inherits the marks from the
  place where it is inserted.
  */
  replaceSelectionWith(e, n = !0) {
    let o = this.selection;
    return n && (e = e.mark(this.storedMarks || (o.empty ? o.$from.marks() : o.$from.marksAcross(o.$to) || Ge.none))), o.replaceWith(this, e), this;
  }
  /**
  Delete the selection.
  */
  deleteSelection() {
    return this.selection.replace(this), this;
  }
  /**
  Replace the given range, or the selection if no range is given,
  with a text node containing the given string.
  */
  insertText(e, n, o) {
    let r = this.doc.type.schema;
    if (n == null)
      return e ? this.replaceSelectionWith(r.text(e), !0) : this.deleteSelection();
    {
      if (o == null && (o = n), !e)
        return this.deleteRange(n, o);
      let i = this.storedMarks;
      if (!i) {
        let s = this.doc.resolve(n);
        i = o == n ? s.marks() : s.marksAcross(this.doc.resolve(o));
      }
      return this.replaceRangeWith(n, o, r.text(e, i)), !this.selection.empty && this.selection.to == n + e.length && this.setSelection(Pe.near(this.selection.$to)), this;
    }
  }
  /**
  Store a metadata property in this transaction, keyed either by
  name or by plugin.
  */
  setMeta(e, n) {
    return this.meta[typeof e == "string" ? e : e.key] = n, this;
  }
  /**
  Retrieve a metadata property for a given name or plugin.
  */
  getMeta(e) {
    return this.meta[typeof e == "string" ? e : e.key];
  }
  /**
  Returns true if this transaction doesn't contain any metadata,
  and can thus safely be extended.
  */
  get isGeneric() {
    for (let e in this.meta)
      return !1;
    return !0;
  }
  /**
  Indicate that the editor should scroll the selection into view
  when updated to the state produced by this transaction.
  */
  scrollIntoView() {
    return this.updated |= gp, this;
  }
  /**
  True when this transaction has had `scrollIntoView` called on it.
  */
  get scrolledIntoView() {
    return (this.updated & gp) > 0;
  }
}
function bp(t, e) {
  return !e || !t ? t : t.bind(e);
}
class vi {
  constructor(e, n, o) {
    this.name = e, this.init = bp(n.init, o), this.apply = bp(n.apply, o);
  }
}
const Uw = [
  new vi("doc", {
    init(t) {
      return t.doc || t.schema.topNodeType.createAndFill();
    },
    apply(t) {
      return t.doc;
    }
  }),
  new vi("selection", {
    init(t, e) {
      return t.selection || Pe.atStart(e.doc);
    },
    apply(t) {
      return t.selection;
    }
  }),
  new vi("storedMarks", {
    init(t) {
      return t.storedMarks || null;
    },
    apply(t, e, n, o) {
      return o.selection.$cursor ? t.storedMarks : null;
    }
  }),
  new vi("scrollToSelection", {
    init() {
      return 0;
    },
    apply(t, e) {
      return t.scrolledIntoView ? e + 1 : e;
    }
  })
];
class ac {
  constructor(e, n) {
    this.schema = e, this.plugins = [], this.pluginsByKey = /* @__PURE__ */ Object.create(null), this.fields = Uw.slice(), n && n.forEach((o) => {
      if (this.pluginsByKey[o.key])
        throw new RangeError("Adding different instances of a keyed plugin (" + o.key + ")");
      this.plugins.push(o), this.pluginsByKey[o.key] = o, o.spec.state && this.fields.push(new vi(o.key, o.spec.state, o));
    });
  }
}
class Lr {
  /**
  @internal
  */
  constructor(e) {
    this.config = e;
  }
  /**
  The schema of the state's document.
  */
  get schema() {
    return this.config.schema;
  }
  /**
  The plugins that are active in this state.
  */
  get plugins() {
    return this.config.plugins;
  }
  /**
  Apply the given transaction to produce a new state.
  */
  apply(e) {
    return this.applyTransaction(e).state;
  }
  /**
  @internal
  */
  filterTransaction(e, n = -1) {
    for (let o = 0; o < this.config.plugins.length; o++)
      if (o != n) {
        let r = this.config.plugins[o];
        if (r.spec.filterTransaction && !r.spec.filterTransaction.call(r, e, this))
          return !1;
      }
    return !0;
  }
  /**
  Verbose variant of [`apply`](https://prosemirror.net/docs/ref/#state.EditorState.apply) that
  returns the precise transactions that were applied (which might
  be influenced by the [transaction
  hooks](https://prosemirror.net/docs/ref/#state.PluginSpec.filterTransaction) of
  plugins) along with the new state.
  */
  applyTransaction(e) {
    if (!this.filterTransaction(e))
      return { state: this, transactions: [] };
    let n = [e], o = this.applyInner(e), r = null;
    for (; ; ) {
      let i = !1;
      for (let s = 0; s < this.config.plugins.length; s++) {
        let l = this.config.plugins[s];
        if (l.spec.appendTransaction) {
          let a = r ? r[s].n : 0, c = r ? r[s].state : this, d = a < n.length && l.spec.appendTransaction.call(l, a ? n.slice(a) : n, c, o);
          if (d && o.filterTransaction(d, s)) {
            if (d.setMeta("appendedTransaction", e), !r) {
              r = [];
              for (let u = 0; u < this.config.plugins.length; u++)
                r.push(u < s ? { state: o, n: n.length } : { state: this, n: 0 });
            }
            n.push(d), o = o.applyInner(d), i = !0;
          }
          r && (r[s] = { state: o, n: n.length });
        }
      }
      if (!i)
        return { state: o, transactions: n };
    }
  }
  /**
  @internal
  */
  applyInner(e) {
    if (!e.before.eq(this.doc))
      throw new RangeError("Applying a mismatched transaction");
    let n = new Lr(this.config), o = this.config.fields;
    for (let r = 0; r < o.length; r++) {
      let i = o[r];
      n[i.name] = i.apply(e, this[i.name], this, n);
    }
    return n;
  }
  /**
  Accessor that constructs and returns a new [transaction](https://prosemirror.net/docs/ref/#state.Transaction) from this state.
  */
  get tr() {
    return new Hw(this);
  }
  /**
  Create a new state.
  */
  static create(e) {
    let n = new ac(e.doc ? e.doc.type.schema : e.schema, e.plugins), o = new Lr(n);
    for (let r = 0; r < n.fields.length; r++)
      o[n.fields[r].name] = n.fields[r].init(e, o);
    return o;
  }
  /**
  Create a new state based on this one, but with an adjusted set
  of active plugins. State fields that exist in both sets of
  plugins are kept unchanged. Those that no longer exist are
  dropped, and those that are new are initialized using their
  [`init`](https://prosemirror.net/docs/ref/#state.StateField.init) method, passing in the new
  configuration object..
  */
  reconfigure(e) {
    let n = new ac(this.schema, e.plugins), o = n.fields, r = new Lr(n);
    for (let i = 0; i < o.length; i++) {
      let s = o[i].name;
      r[s] = this.hasOwnProperty(s) ? this[s] : o[i].init(e, r);
    }
    return r;
  }
  /**
  Serialize this state to JSON. If you want to serialize the state
  of plugins, pass an object mapping property names to use in the
  resulting JSON object to plugin objects. The argument may also be
  a string or number, in which case it is ignored, to support the
  way `JSON.stringify` calls `toString` methods.
  */
  toJSON(e) {
    let n = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
    if (this.storedMarks && (n.storedMarks = this.storedMarks.map((o) => o.toJSON())), e && typeof e == "object")
      for (let o in e) {
        if (o == "doc" || o == "selection")
          throw new RangeError("The JSON fields `doc` and `selection` are reserved");
        let r = e[o], i = r.spec.state;
        i && i.toJSON && (n[o] = i.toJSON.call(r, this[r.key]));
      }
    return n;
  }
  /**
  Deserialize a JSON representation of a state. `config` should
  have at least a `schema` field, and should contain array of
  plugins to initialize the state with. `pluginFields` can be used
  to deserialize the state of plugins, by associating plugin
  instances with the property names they use in the JSON object.
  */
  static fromJSON(e, n, o) {
    if (!n)
      throw new RangeError("Invalid input for EditorState.fromJSON");
    if (!e.schema)
      throw new RangeError("Required config field 'schema' missing");
    let r = new ac(e.schema, e.plugins), i = new Lr(r);
    return r.fields.forEach((s) => {
      if (s.name == "doc")
        i.doc = Io.fromJSON(e.schema, n.doc);
      else if (s.name == "selection")
        i.selection = Pe.fromJSON(i.doc, n.selection);
      else if (s.name == "storedMarks")
        n.storedMarks && (i.storedMarks = n.storedMarks.map(e.schema.markFromJSON));
      else {
        if (o)
          for (let l in o) {
            let a = o[l], c = a.spec.state;
            if (a.key == s.name && c && c.fromJSON && Object.prototype.hasOwnProperty.call(n, l)) {
              i[s.name] = c.fromJSON.call(a, e, n[l], i);
              return;
            }
          }
        i[s.name] = s.init(e, i);
      }
    }), i;
  }
}
function _g(t, e, n) {
  for (let o in t) {
    let r = t[o];
    r instanceof Function ? r = r.bind(e) : o == "handleDOMEvents" && (r = _g(r, e, {})), n[o] = r;
  }
  return n;
}
class sn {
  /**
  Create a plugin.
  */
  constructor(e) {
    this.spec = e, this.props = {}, e.props && _g(e.props, this, this.props), this.key = e.key ? e.key.key : Ig("plugin");
  }
  /**
  Extract the plugin's state field from an editor state.
  */
  getState(e) {
    return e[this.key];
  }
}
const cc = /* @__PURE__ */ Object.create(null);
function Ig(t) {
  return t in cc ? t + "$" + ++cc[t] : (cc[t] = 0, t + "$");
}
class Kn {
  /**
  Create a plugin key.
  */
  constructor(e = "key") {
    this.key = Ig(e);
  }
  /**
  Get the active plugin with this key, if any, from an editor
  state.
  */
  get(e) {
    return e.config.pluginsByKey[this.key];
  }
  /**
  Get the plugin's state from an editor state.
  */
  getState(e) {
    return e[this.key];
  }
}
const ru = (t, e) => t.selection.empty ? !1 : (e && e(t.tr.deleteSelection().scrollIntoView()), !0);
function Dg(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("backward", t) : n.parentOffset > 0) ? null : n;
}
const Rg = (t, e, n) => {
  let o = Dg(t, n);
  if (!o)
    return !1;
  let r = iu(o);
  if (!r) {
    let s = o.blockRange(), l = s && ni(s);
    return l == null ? !1 : (e && e(t.tr.lift(s, l).scrollIntoView()), !0);
  }
  let i = r.nodeBefore;
  if (Ug(t, r, e, -1))
    return !0;
  if (o.parent.content.size == 0 && (Gr(i, "end") || ze.isSelectable(i)))
    for (let s = o.depth; ; s--) {
      let l = Ca(t.doc, o.before(s), o.after(s), he.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let a = t.tr.step(l);
          a.setSelection(Gr(i, "end") ? Pe.findFrom(a.doc.resolve(a.mapping.map(r.pos, -1)), -1) : ze.create(a.doc, r.pos - i.nodeSize)), e(a.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || o.node(s - 1).childCount > 1)
        break;
    }
  return i.isAtom && r.depth == o.depth - 1 ? (e && e(t.tr.delete(r.pos - i.nodeSize, r.pos).scrollIntoView()), !0) : !1;
}, Ww = (t, e, n) => {
  let o = Dg(t, n);
  if (!o)
    return !1;
  let r = iu(o);
  return r ? Pg(t, r, e) : !1;
}, qw = (t, e, n) => {
  let o = Lg(t, n);
  if (!o)
    return !1;
  let r = su(o);
  return r ? Pg(t, r, e) : !1;
};
function Pg(t, e, n) {
  let o = e.nodeBefore, r = o, i = e.pos - 1;
  for (; !r.isTextblock; i--) {
    if (r.type.spec.isolating)
      return !1;
    let d = r.lastChild;
    if (!d)
      return !1;
    r = d;
  }
  let s = e.nodeAfter, l = s, a = e.pos + 1;
  for (; !l.isTextblock; a++) {
    if (l.type.spec.isolating)
      return !1;
    let d = l.firstChild;
    if (!d)
      return !1;
    l = d;
  }
  let c = Ca(t.doc, i, a, he.empty);
  if (!c || c.from != i || c instanceof xt && c.slice.size >= a - i)
    return !1;
  if (n) {
    let d = t.tr.step(c);
    d.setSelection(Me.create(d.doc, i)), n(d.scrollIntoView());
  }
  return !0;
}
function Gr(t, e, n = !1) {
  for (let o = t; o; o = e == "start" ? o.firstChild : o.lastChild) {
    if (o.isTextblock)
      return !0;
    if (n && o.childCount != 1)
      return !1;
  }
  return !1;
}
const $g = (t, e, n) => {
  let { $head: o, empty: r } = t.selection, i = o;
  if (!r)
    return !1;
  if (o.parent.isTextblock) {
    if (n ? !n.endOfTextblock("backward", t) : o.parentOffset > 0)
      return !1;
    i = iu(o);
  }
  let s = i && i.nodeBefore;
  return !s || !ze.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(ze.create(t.doc, i.pos - s.nodeSize)).scrollIntoView()), !0);
};
function iu(t) {
  if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) {
      if (t.index(e) > 0)
        return t.doc.resolve(t.before(e + 1));
      if (t.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function Lg(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("forward", t) : n.parentOffset < n.parent.content.size) ? null : n;
}
const Vg = (t, e, n) => {
  let o = Lg(t, n);
  if (!o)
    return !1;
  let r = su(o);
  if (!r)
    return !1;
  let i = r.nodeAfter;
  if (Ug(t, r, e, 1))
    return !0;
  if (o.parent.content.size == 0 && (Gr(i, "start") || ze.isSelectable(i))) {
    let s = Ca(t.doc, o.before(), o.after(), he.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = t.tr.step(s);
        l.setSelection(Gr(i, "start") ? Pe.findFrom(l.doc.resolve(l.mapping.map(r.pos)), 1) : ze.create(l.doc, l.mapping.map(r.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return i.isAtom && r.depth == o.depth - 1 ? (e && e(t.tr.delete(r.pos, r.pos + i.nodeSize).scrollIntoView()), !0) : !1;
}, Fg = (t, e, n) => {
  let { $head: o, empty: r } = t.selection, i = o;
  if (!r)
    return !1;
  if (o.parent.isTextblock) {
    if (n ? !n.endOfTextblock("forward", t) : o.parentOffset < o.parent.content.size)
      return !1;
    i = su(o);
  }
  let s = i && i.nodeAfter;
  return !s || !ze.isSelectable(s) ? !1 : (e && e(t.tr.setSelection(ze.create(t.doc, i.pos)).scrollIntoView()), !0);
};
function su(t) {
  if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) {
      let n = t.node(e);
      if (t.index(e) + 1 < n.childCount)
        return t.doc.resolve(t.after(e + 1));
      if (n.type.spec.isolating)
        break;
    }
  return null;
}
const Kw = (t, e) => {
  let n = t.selection, o = n instanceof ze, r;
  if (o) {
    if (n.node.isTextblock || !Ho(t.doc, n.from))
      return !1;
    r = n.from;
  } else if (r = Sa(t.doc, n.from, -1), r == null)
    return !1;
  if (e) {
    let i = t.tr.join(r);
    o && i.setSelection(ze.create(i.doc, r - t.doc.resolve(r).nodeBefore.nodeSize)), e(i.scrollIntoView());
  }
  return !0;
}, Gw = (t, e) => {
  let n = t.selection, o;
  if (n instanceof ze) {
    if (n.node.isTextblock || !Ho(t.doc, n.to))
      return !1;
    o = n.to;
  } else if (o = Sa(t.doc, n.to, 1), o == null)
    return !1;
  return e && e(t.tr.join(o).scrollIntoView()), !0;
}, Jw = (t, e) => {
  let { $from: n, $to: o } = t.selection, r = n.blockRange(o), i = r && ni(r);
  return i == null ? !1 : (e && e(t.tr.lift(r, i).scrollIntoView()), !0);
}, jg = (t, e) => {
  let { $head: n, $anchor: o } = t.selection;
  return !n.parent.type.spec.code || !n.sameParent(o) ? !1 : (e && e(t.tr.insertText(`
`).scrollIntoView()), !0);
};
function lu(t) {
  for (let e = 0; e < t.edgeCount; e++) {
    let { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs())
      return n;
  }
  return null;
}
const Xw = (t, e) => {
  let { $head: n, $anchor: o } = t.selection;
  if (!n.parent.type.spec.code || !n.sameParent(o))
    return !1;
  let r = n.node(-1), i = n.indexAfter(-1), s = lu(r.contentMatchAt(i));
  if (!s || !r.canReplaceWith(i, i, s))
    return !1;
  if (e) {
    let l = n.after(), a = t.tr.replaceWith(l, l, s.createAndFill());
    a.setSelection(Pe.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, Bg = (t, e) => {
  let n = t.selection, { $from: o, $to: r } = n;
  if (n instanceof rn || o.parent.inlineContent || r.parent.inlineContent)
    return !1;
  let i = lu(r.parent.contentMatchAt(r.indexAfter()));
  if (!i || !i.isTextblock)
    return !1;
  if (e) {
    let s = (!o.parentOffset && r.index() < r.parent.childCount ? o : r).pos, l = t.tr.insert(s, i.createAndFill());
    l.setSelection(Me.create(l.doc, s + 1)), e(l.scrollIntoView());
  }
  return !0;
}, Hg = (t, e) => {
  let { $cursor: n } = t.selection;
  if (!n || n.parent.content.size)
    return !1;
  if (n.depth > 1 && n.after() != n.end(-1)) {
    let i = n.before();
    if (uo(t.doc, i))
      return e && e(t.tr.split(i).scrollIntoView()), !0;
  }
  let o = n.blockRange(), r = o && ni(o);
  return r == null ? !1 : (e && e(t.tr.lift(o, r).scrollIntoView()), !0);
};
function Yw(t) {
  return (e, n) => {
    let { $from: o, $to: r } = e.selection;
    if (e.selection instanceof ze && e.selection.node.isBlock)
      return !o.parentOffset || !uo(e.doc, o.pos) ? !1 : (n && n(e.tr.split(o.pos).scrollIntoView()), !0);
    if (!o.depth)
      return !1;
    let i = [], s, l, a = !1, c = !1;
    for (let p = o.depth; ; p--)
      if (o.node(p).isBlock) {
        a = o.end(p) == o.pos + (o.depth - p), c = o.start(p) == o.pos - (o.depth - p), l = lu(o.node(p - 1).contentMatchAt(o.indexAfter(p - 1))), i.unshift(a && l ? { type: l } : null), s = p;
        break;
      } else {
        if (p == 1)
          return !1;
        i.unshift(null);
      }
    let d = e.tr;
    (e.selection instanceof Me || e.selection instanceof rn) && d.deleteSelection();
    let u = d.mapping.map(o.pos), f = uo(d.doc, u, i.length, i);
    if (f || (i[0] = l ? { type: l } : null, f = uo(d.doc, u, i.length, i)), !f)
      return !1;
    if (d.split(u, i.length, i), !a && c && o.node(s).type != l) {
      let p = d.mapping.map(o.before(s)), h = d.doc.resolve(p);
      l && o.node(s - 1).canReplaceWith(h.index(), h.index() + 1, l) && d.setNodeMarkup(d.mapping.map(o.before(s)), l);
    }
    return n && n(d.scrollIntoView()), !0;
  };
}
const Qw = Yw(), Zw = (t, e) => {
  let { $from: n, to: o } = t.selection, r, i = n.sharedDepth(o);
  return i == 0 ? !1 : (r = n.before(i), e && e(t.tr.setSelection(ze.create(t.doc, r))), !0);
};
function ek(t, e, n) {
  let o = e.nodeBefore, r = e.nodeAfter, i = e.index();
  return !o || !r || !o.type.compatibleContent(r.type) ? !1 : !o.content.size && e.parent.canReplace(i - 1, i) ? (n && n(t.tr.delete(e.pos - o.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(i, i + 1) || !(r.isTextblock || Ho(t.doc, e.pos)) ? !1 : (n && n(t.tr.join(e.pos).scrollIntoView()), !0);
}
function Ug(t, e, n, o) {
  let r = e.nodeBefore, i = e.nodeAfter, s, l, a = r.type.spec.isolating || i.type.spec.isolating;
  if (!a && ek(t, e, n))
    return !0;
  let c = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (l = r.contentMatchAt(r.childCount)).findWrapping(i.type)) && l.matchType(s[0] || i.type).validEnd) {
    if (n) {
      let p = e.pos + i.nodeSize, h = ee.empty;
      for (let v = s.length - 1; v >= 0; v--)
        h = ee.from(s[v].create(null, h));
      h = ee.from(r.copy(h));
      let m = t.tr.step(new wt(e.pos - 1, p, e.pos, p, new he(h, 1, 0), s.length, !0)), b = m.doc.resolve(p + 2 * s.length);
      b.nodeAfter && b.nodeAfter.type == r.type && Ho(m.doc, b.pos) && m.join(b.pos), n(m.scrollIntoView());
    }
    return !0;
  }
  let d = i.type.spec.isolating || o > 0 && a ? null : Pe.findFrom(e, 1), u = d && d.$from.blockRange(d.$to), f = u && ni(u);
  if (f != null && f >= e.depth)
    return n && n(t.tr.lift(u, f).scrollIntoView()), !0;
  if (c && Gr(i, "start", !0) && Gr(r, "end")) {
    let p = r, h = [];
    for (; h.push(p), !p.isTextblock; )
      p = p.lastChild;
    let m = i, b = 1;
    for (; !m.isTextblock; m = m.firstChild)
      b++;
    if (p.canReplace(p.childCount, p.childCount, m.content)) {
      if (n) {
        let v = ee.empty;
        for (let C = h.length - 1; C >= 0; C--)
          v = ee.from(h[C].copy(v));
        let w = t.tr.step(new wt(e.pos - h.length, e.pos + i.nodeSize, e.pos + b, e.pos + i.nodeSize - b, new he(v, h.length, 0), 0, !0));
        n(w.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Wg(t) {
  return function(e, n) {
    let o = e.selection, r = t < 0 ? o.$from : o.$to, i = r.depth;
    for (; r.node(i).isInline; ) {
      if (!i)
        return !1;
      i--;
    }
    return r.node(i).isTextblock ? (n && n(e.tr.setSelection(Me.create(e.doc, t < 0 ? r.start(i) : r.end(i)))), !0) : !1;
  };
}
const tk = Wg(-1), nk = Wg(1);
function ok(t, e = null) {
  return function(n, o) {
    let { $from: r, $to: i } = n.selection, s = r.blockRange(i), l = s && nu(s, t, e);
    return l ? (o && o(n.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function yp(t, e = null) {
  return function(n, o) {
    let r = !1;
    for (let i = 0; i < n.selection.ranges.length && !r; i++) {
      let { $from: { pos: s }, $to: { pos: l } } = n.selection.ranges[i];
      n.doc.nodesBetween(s, l, (a, c) => {
        if (r)
          return !1;
        if (!(!a.isTextblock || a.hasMarkup(t, e)))
          if (a.type == t)
            r = !0;
          else {
            let d = n.doc.resolve(c), u = d.index();
            r = d.parent.canReplaceWith(u, u + 1, t);
          }
      });
    }
    if (!r)
      return !1;
    if (o) {
      let i = n.tr;
      for (let s = 0; s < n.selection.ranges.length; s++) {
        let { $from: { pos: l }, $to: { pos: a } } = n.selection.ranges[s];
        i.setBlockType(l, a, t, e);
      }
      o(i.scrollIntoView());
    }
    return !0;
  };
}
function au(...t) {
  return function(e, n, o) {
    for (let r = 0; r < t.length; r++)
      if (t[r](e, n, o))
        return !0;
    return !1;
  };
}
au(ru, Rg, $g);
au(ru, Vg, Fg);
au(jg, Bg, Hg, Qw);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function rk(t, e = null) {
  return function(n, o) {
    let { $from: r, $to: i } = n.selection, s = r.blockRange(i);
    if (!s)
      return !1;
    let l = o ? n.tr : null;
    return ik(l, s, t, e) ? (o && o(l.scrollIntoView()), !0) : !1;
  };
}
function ik(t, e, n, o = null) {
  let r = !1, i = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(n) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    i = new El(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new El(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), r = !0;
  }
  let l = nu(i, n, o, e);
  return l ? (t && sk(t, e, l, r, n), !0) : !1;
}
function sk(t, e, n, o, r) {
  let i = ee.empty;
  for (let d = n.length - 1; d >= 0; d--)
    i = ee.from(n[d].type.create(n[d].attrs, i));
  t.step(new wt(e.start - (o ? 2 : 0), e.end, e.start, e.end, new he(i, 0, 0), n.length, !0));
  let s = 0;
  for (let d = 0; d < n.length; d++)
    n[d].type == r && (s = d + 1);
  let l = n.length - s, a = e.start + n.length - (o ? 2 : 0), c = e.parent;
  for (let d = e.startIndex, u = e.endIndex, f = !0; d < u; d++, f = !1)
    !f && uo(t.doc, a, l) && (t.split(a, l), a += 2 * l), a += c.child(d).nodeSize;
  return t;
}
function lk(t) {
  return function(e, n) {
    let { $from: o, $to: r } = e.selection, i = o.blockRange(r, (s) => s.childCount > 0 && s.firstChild.type == t);
    return i ? n ? o.node(i.depth - 1).type == t ? ak(e, n, t, i) : ck(e, n, i) : !0 : !1;
  };
}
function ak(t, e, n, o) {
  let r = t.tr, i = o.end, s = o.$to.end(o.depth);
  i < s && (r.step(new wt(i - 1, s, i, s, new he(ee.from(n.create(null, o.parent.copy())), 1, 0), 1, !0)), o = new El(r.doc.resolve(o.$from.pos), r.doc.resolve(s), o.depth));
  const l = ni(o);
  if (l == null)
    return !1;
  r.lift(o, l);
  let a = r.doc.resolve(r.mapping.map(i, -1) - 1);
  return Ho(r.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && r.join(a.pos), e(r.scrollIntoView()), !0;
}
function ck(t, e, n) {
  let o = t.tr, r = n.parent;
  for (let p = n.end, h = n.endIndex - 1, m = n.startIndex; h > m; h--)
    p -= r.child(h).nodeSize, o.delete(p - 1, p + 1);
  let i = o.doc.resolve(n.start), s = i.nodeAfter;
  if (o.mapping.map(n.end) != n.start + i.nodeAfter.nodeSize)
    return !1;
  let l = n.startIndex == 0, a = n.endIndex == r.childCount, c = i.node(-1), d = i.index(-1);
  if (!c.canReplace(d + (l ? 0 : 1), d + 1, s.content.append(a ? ee.empty : ee.from(r))))
    return !1;
  let u = i.pos, f = u + s.nodeSize;
  return o.step(new wt(u - (l ? 1 : 0), f + (a ? 1 : 0), u + 1, f - 1, new he((l ? ee.empty : ee.from(r.copy(ee.empty))).append(a ? ee.empty : ee.from(r.copy(ee.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(o.scrollIntoView()), !0;
}
function dk(t) {
  return function(e, n) {
    let { $from: o, $to: r } = e.selection, i = o.blockRange(r, (c) => c.childCount > 0 && c.firstChild.type == t);
    if (!i)
      return !1;
    let s = i.startIndex;
    if (s == 0)
      return !1;
    let l = i.parent, a = l.child(s - 1);
    if (a.type != t)
      return !1;
    if (n) {
      let c = a.lastChild && a.lastChild.type == l.type, d = ee.from(c ? t.create() : null), u = new he(ee.from(t.create(null, ee.from(l.type.create(null, d)))), c ? 3 : 1, 0), f = i.start, p = i.end;
      n(e.tr.step(new wt(f - (c ? 3 : 1), p, f, p, u, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
const Tt = function(t) {
  for (var e = 0; ; e++)
    if (t = t.previousSibling, !t)
      return e;
}, Jr = function(t) {
  let e = t.assignedSlot || t.parentNode;
  return e && e.nodeType == 11 ? e.host : e;
};
let sd = null;
const ro = function(t, e, n) {
  let o = sd || (sd = document.createRange());
  return o.setEnd(t, n ?? t.nodeValue.length), o.setStart(t, e || 0), o;
}, uk = function() {
  sd = null;
}, Er = function(t, e, n, o) {
  return n && (vp(t, e, n, o, -1) || vp(t, e, n, o, 1));
}, fk = /^(img|br|input|textarea|hr)$/i;
function vp(t, e, n, o, r) {
  for (var i; ; ) {
    if (t == n && e == o)
      return !0;
    if (e == (r < 0 ? 0 : fn(t))) {
      let s = t.parentNode;
      if (!s || s.nodeType != 1 || ms(t) || fk.test(t.nodeName) || t.contentEditable == "false")
        return !1;
      e = Tt(t) + (r < 0 ? 0 : 1), t = s;
    } else if (t.nodeType == 1) {
      let s = t.childNodes[e + (r < 0 ? -1 : 0)];
      if (s.nodeType == 1 && s.contentEditable == "false")
        if (!((i = s.pmViewDesc) === null || i === void 0) && i.ignoreForSelection)
          e += r;
        else
          return !1;
      else
        t = s, e = r < 0 ? fn(t) : 0;
    } else
      return !1;
  }
}
function fn(t) {
  return t.nodeType == 3 ? t.nodeValue.length : t.childNodes.length;
}
function pk(t, e) {
  for (; ; ) {
    if (t.nodeType == 3 && e)
      return t;
    if (t.nodeType == 1 && e > 0) {
      if (t.contentEditable == "false")
        return null;
      t = t.childNodes[e - 1], e = fn(t);
    } else if (t.parentNode && !ms(t))
      e = Tt(t), t = t.parentNode;
    else
      return null;
  }
}
function hk(t, e) {
  for (; ; ) {
    if (t.nodeType == 3 && e < t.nodeValue.length)
      return t;
    if (t.nodeType == 1 && e < t.childNodes.length) {
      if (t.contentEditable == "false")
        return null;
      t = t.childNodes[e], e = 0;
    } else if (t.parentNode && !ms(t))
      e = Tt(t) + 1, t = t.parentNode;
    else
      return null;
  }
}
function mk(t, e, n) {
  for (let o = e == 0, r = e == fn(t); o || r; ) {
    if (t == n)
      return !0;
    let i = Tt(t);
    if (t = t.parentNode, !t)
      return !1;
    o = o && i == 0, r = r && i == fn(t);
  }
}
function ms(t) {
  let e;
  for (let n = t; n && !(e = n.pmViewDesc); n = n.parentNode)
    ;
  return e && e.node && e.node.isBlock && (e.dom == t || e.contentDOM == t);
}
const Ta = function(t) {
  return t.focusNode && Er(t.focusNode, t.focusOffset, t.anchorNode, t.anchorOffset);
};
function tr(t, e) {
  let n = document.createEvent("Event");
  return n.initEvent("keydown", !0, !0), n.keyCode = t, n.key = n.code = e, n;
}
function gk(t) {
  let e = t.activeElement;
  for (; e && e.shadowRoot; )
    e = e.shadowRoot.activeElement;
  return e;
}
function bk(t, e, n) {
  if (t.caretPositionFromPoint)
    try {
      let o = t.caretPositionFromPoint(e, n);
      if (o)
        return { node: o.offsetNode, offset: Math.min(fn(o.offsetNode), o.offset) };
    } catch {
    }
  if (t.caretRangeFromPoint) {
    let o = t.caretRangeFromPoint(e, n);
    if (o)
      return { node: o.startContainer, offset: Math.min(fn(o.startContainer), o.startOffset) };
  }
}
const Wn = typeof navigator < "u" ? navigator : null, xp = typeof document < "u" ? document : null, Uo = Wn && Wn.userAgent || "", ld = /Edge\/(\d+)/.exec(Uo), qg = /MSIE \d/.exec(Uo), ad = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Uo), Qt = !!(qg || ad || ld), Do = qg ? document.documentMode : ad ? +ad[1] : ld ? +ld[1] : 0, mn = !Qt && /gecko\/(\d+)/i.test(Uo);
mn && +(/Firefox\/(\d+)/.exec(Uo) || [0, 0])[1];
const cd = !Qt && /Chrome\/(\d+)/.exec(Uo), Dt = !!cd, Kg = cd ? +cd[1] : 0, Wt = !Qt && !!Wn && /Apple Computer/.test(Wn.vendor), Xr = Wt && (/Mobile\/\w+/.test(Uo) || !!Wn && Wn.maxTouchPoints > 2), dn = Xr || (Wn ? /Mac/.test(Wn.platform) : !1), yk = Wn ? /Win/.test(Wn.platform) : !1, co = /Android \d/.test(Uo), gs = !!xp && "webkitFontSmoothing" in xp.documentElement.style, vk = gs ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
function xk(t) {
  let e = t.defaultView && t.defaultView.visualViewport;
  return e ? {
    left: 0,
    right: e.width,
    top: 0,
    bottom: e.height
  } : {
    left: 0,
    right: t.documentElement.clientWidth,
    top: 0,
    bottom: t.documentElement.clientHeight
  };
}
function Yn(t, e) {
  return typeof t == "number" ? t : t[e];
}
function wk(t) {
  let e = t.getBoundingClientRect(), n = e.width / t.offsetWidth || 1, o = e.height / t.offsetHeight || 1;
  return {
    left: e.left,
    right: e.left + t.clientWidth * n,
    top: e.top,
    bottom: e.top + t.clientHeight * o
  };
}
function wp(t, e, n) {
  let o = t.someProp("scrollThreshold") || 0, r = t.someProp("scrollMargin") || 5, i = t.dom.ownerDocument;
  for (let s = n || t.dom; s; ) {
    if (s.nodeType != 1) {
      s = Jr(s);
      continue;
    }
    let l = s, a = l == i.body, c = a ? xk(i) : wk(l), d = 0, u = 0;
    if (e.top < c.top + Yn(o, "top") ? u = -(c.top - e.top + Yn(r, "top")) : e.bottom > c.bottom - Yn(o, "bottom") && (u = e.bottom - e.top > c.bottom - c.top ? e.top + Yn(r, "top") - c.top : e.bottom - c.bottom + Yn(r, "bottom")), e.left < c.left + Yn(o, "left") ? d = -(c.left - e.left + Yn(r, "left")) : e.right > c.right - Yn(o, "right") && (d = e.right - c.right + Yn(r, "right")), d || u)
      if (a)
        i.defaultView.scrollBy(d, u);
      else {
        let p = l.scrollLeft, h = l.scrollTop;
        u && (l.scrollTop += u), d && (l.scrollLeft += d);
        let m = l.scrollLeft - p, b = l.scrollTop - h;
        e = { left: e.left - m, top: e.top - b, right: e.right - m, bottom: e.bottom - b };
      }
    let f = a ? "fixed" : getComputedStyle(s).position;
    if (/^(fixed|sticky)$/.test(f))
      break;
    s = f == "absolute" ? s.offsetParent : Jr(s);
  }
}
function kk(t) {
  let e = t.dom.getBoundingClientRect(), n = Math.max(0, e.top), o, r;
  for (let i = (e.left + e.right) / 2, s = n + 1; s < Math.min(innerHeight, e.bottom); s += 5) {
    let l = t.root.elementFromPoint(i, s);
    if (!l || l == t.dom || !t.dom.contains(l))
      continue;
    let a = l.getBoundingClientRect();
    if (a.top >= n - 20) {
      o = l, r = a.top;
      break;
    }
  }
  return { refDOM: o, refTop: r, stack: Gg(t.dom) };
}
function Gg(t) {
  let e = [], n = t.ownerDocument;
  for (let o = t; o && (e.push({ dom: o, top: o.scrollTop, left: o.scrollLeft }), t != n); o = Jr(o))
    ;
  return e;
}
function Ek({ refDOM: t, refTop: e, stack: n }) {
  let o = t ? t.getBoundingClientRect().top : 0;
  Jg(n, o == 0 ? 0 : o - e);
}
function Jg(t, e) {
  for (let n = 0; n < t.length; n++) {
    let { dom: o, top: r, left: i } = t[n];
    o.scrollTop != r + e && (o.scrollTop = r + e), o.scrollLeft != i && (o.scrollLeft = i);
  }
}
let Mr = null;
function Sk(t) {
  if (t.setActive)
    return t.setActive();
  if (Mr)
    return t.focus(Mr);
  let e = Gg(t);
  t.focus(Mr == null ? {
    get preventScroll() {
      return Mr = { preventScroll: !0 }, !0;
    }
  } : void 0), Mr || (Mr = !1, Jg(e, 0));
}
function Xg(t, e) {
  let n, o = 2e8, r, i = 0, s = e.top, l = e.top, a, c;
  for (let d = t.firstChild, u = 0; d; d = d.nextSibling, u++) {
    let f;
    if (d.nodeType == 1)
      f = d.getClientRects();
    else if (d.nodeType == 3)
      f = ro(d).getClientRects();
    else
      continue;
    for (let p = 0; p < f.length; p++) {
      let h = f[p];
      if (h.top <= s && h.bottom >= l) {
        s = Math.max(h.bottom, s), l = Math.min(h.top, l);
        let m = h.left > e.left ? h.left - e.left : h.right < e.left ? e.left - h.right : 0;
        if (m < o) {
          n = d, o = m, r = m && n.nodeType == 3 ? {
            left: h.right < e.left ? h.right : h.left,
            top: e.top
          } : e, d.nodeType == 1 && m && (i = u + (e.left >= (h.left + h.right) / 2 ? 1 : 0));
          continue;
        }
      } else h.top > e.top && !a && h.left <= e.left && h.right >= e.left && (a = d, c = { left: Math.max(h.left, Math.min(h.right, e.left)), top: h.top });
      !n && (e.left >= h.right && e.top >= h.top || e.left >= h.left && e.top >= h.bottom) && (i = u + 1);
    }
  }
  return !n && a && (n = a, r = c, o = 0), n && n.nodeType == 3 ? Ck(n, r) : !n || o && n.nodeType == 1 ? { node: t, offset: i } : Xg(n, r);
}
function Ck(t, e) {
  let n = t.nodeValue.length, o = document.createRange();
  for (let r = 0; r < n; r++) {
    o.setEnd(t, r + 1), o.setStart(t, r);
    let i = xo(o, 1);
    if (i.top != i.bottom && cu(e, i))
      return { node: t, offset: r + (e.left >= (i.left + i.right) / 2 ? 1 : 0) };
  }
  return { node: t, offset: 0 };
}
function cu(t, e) {
  return t.left >= e.left - 1 && t.left <= e.right + 1 && t.top >= e.top - 1 && t.top <= e.bottom + 1;
}
function zk(t, e) {
  let n = t.parentNode;
  return n && /^li$/i.test(n.nodeName) && e.left < t.getBoundingClientRect().left ? n : t;
}
function Tk(t, e, n) {
  let { node: o, offset: r } = Xg(e, n), i = -1;
  if (o.nodeType == 1 && !o.firstChild) {
    let s = o.getBoundingClientRect();
    i = s.left != s.right && n.left > (s.left + s.right) / 2 ? 1 : -1;
  }
  return t.docView.posFromDOM(o, r, i);
}
function Nk(t, e, n, o) {
  let r = -1;
  for (let i = e, s = !1; i != t.dom; ) {
    let l = t.docView.nearestDesc(i, !0), a;
    if (!l)
      return null;
    if (l.dom.nodeType == 1 && (l.node.isBlock && l.parent || !l.contentDOM) && // Ignore elements with zero-size bounding rectangles
    ((a = l.dom.getBoundingClientRect()).width || a.height) && (l.node.isBlock && l.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(l.dom.nodeName) && (!s && a.left > o.left || a.top > o.top ? r = l.posBefore : (!s && a.right < o.left || a.bottom < o.top) && (r = l.posAfter), s = !0), !l.contentDOM && r < 0 && !l.node.isText))
      return (l.node.isBlock ? o.top < (a.top + a.bottom) / 2 : o.left < (a.left + a.right) / 2) ? l.posBefore : l.posAfter;
    i = l.dom.parentNode;
  }
  return r > -1 ? r : t.docView.posFromDOM(e, n, -1);
}
function Yg(t, e, n) {
  let o = t.childNodes.length;
  if (o && n.top < n.bottom)
    for (let r = Math.max(0, Math.min(o - 1, Math.floor(o * (e.top - n.top) / (n.bottom - n.top)) - 2)), i = r; ; ) {
      let s = t.childNodes[i];
      if (s.nodeType == 1) {
        let l = s.getClientRects();
        for (let a = 0; a < l.length; a++) {
          let c = l[a];
          if (cu(e, c))
            return Yg(s, e, c);
        }
      }
      if ((i = (i + 1) % o) == r)
        break;
    }
  return t;
}
function Ok(t, e) {
  let n = t.dom.ownerDocument, o, r = 0, i = bk(n, e.left, e.top);
  i && ({ node: o, offset: r } = i);
  let s = (t.root.elementFromPoint ? t.root : n).elementFromPoint(e.left, e.top), l;
  if (!s || !t.dom.contains(s.nodeType != 1 ? s.parentNode : s)) {
    let c = t.dom.getBoundingClientRect();
    if (!cu(e, c) || (s = Yg(t.dom, e, c), !s))
      return null;
  }
  if (Wt)
    for (let c = s; o && c; c = Jr(c))
      c.draggable && (o = void 0);
  if (s = zk(s, e), o) {
    if (mn && o.nodeType == 1 && (r = Math.min(r, o.childNodes.length), r < o.childNodes.length)) {
      let d = o.childNodes[r], u;
      d.nodeName == "IMG" && (u = d.getBoundingClientRect()).right <= e.left && u.bottom > e.top && r++;
    }
    let c;
    gs && r && o.nodeType == 1 && (c = o.childNodes[r - 1]).nodeType == 1 && c.contentEditable == "false" && c.getBoundingClientRect().top >= e.top && r--, o == t.dom && r == o.childNodes.length - 1 && o.lastChild.nodeType == 1 && e.top > o.lastChild.getBoundingClientRect().bottom ? l = t.state.doc.content.size : (r == 0 || o.nodeType != 1 || o.childNodes[r - 1].nodeName != "BR") && (l = Nk(t, o, r, e));
  }
  l == null && (l = Tk(t, s, e));
  let a = t.docView.nearestDesc(s, !0);
  return { pos: l, inside: a ? a.posAtStart - a.border : -1 };
}
function kp(t) {
  return t.top < t.bottom || t.left < t.right;
}
function xo(t, e) {
  let n = t.getClientRects();
  if (n.length) {
    let o = n[e < 0 ? 0 : n.length - 1];
    if (kp(o))
      return o;
  }
  return Array.prototype.find.call(n, kp) || t.getBoundingClientRect();
}
const Mk = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function Qg(t, e, n) {
  let { node: o, offset: r, atom: i } = t.docView.domFromPos(e, n < 0 ? -1 : 1), s = gs || mn;
  if (o.nodeType == 3)
    if (s && (Mk.test(o.nodeValue) || (n < 0 ? !r : r == o.nodeValue.length))) {
      let a = xo(ro(o, r, r), n);
      if (mn && r && /\s/.test(o.nodeValue[r - 1]) && r < o.nodeValue.length) {
        let c = xo(ro(o, r - 1, r - 1), -1);
        if (c.top == a.top) {
          let d = xo(ro(o, r, r + 1), -1);
          if (d.top != a.top)
            return pi(d, d.left < c.left);
        }
      }
      return a;
    } else {
      let a = r, c = r, d = n < 0 ? 1 : -1;
      return n < 0 && !r ? (c++, d = -1) : n >= 0 && r == o.nodeValue.length ? (a--, d = 1) : n < 0 ? a-- : c++, pi(xo(ro(o, a, c), d), d < 0);
    }
  if (!t.state.doc.resolve(e - (i || 0)).parent.inlineContent) {
    if (i == null && r && (n < 0 || r == fn(o))) {
      let a = o.childNodes[r - 1];
      if (a.nodeType == 1)
        return dc(a.getBoundingClientRect(), !1);
    }
    if (i == null && r < fn(o)) {
      let a = o.childNodes[r];
      if (a.nodeType == 1)
        return dc(a.getBoundingClientRect(), !0);
    }
    return dc(o.getBoundingClientRect(), n >= 0);
  }
  if (i == null && r && (n < 0 || r == fn(o))) {
    let a = o.childNodes[r - 1], c = a.nodeType == 3 ? ro(a, fn(a) - (s ? 0 : 1)) : a.nodeType == 1 && (a.nodeName != "BR" || !a.nextSibling) ? a : null;
    if (c)
      return pi(xo(c, 1), !1);
  }
  if (i == null && r < fn(o)) {
    let a = o.childNodes[r];
    for (; a.pmViewDesc && a.pmViewDesc.ignoreForCoords; )
      a = a.nextSibling;
    let c = a ? a.nodeType == 3 ? ro(a, 0, s ? 0 : 1) : a.nodeType == 1 ? a : null : null;
    if (c)
      return pi(xo(c, -1), !0);
  }
  return pi(xo(o.nodeType == 3 ? ro(o) : o, -n), n >= 0);
}
function pi(t, e) {
  if (t.width == 0)
    return t;
  let n = e ? t.left : t.right;
  return { top: t.top, bottom: t.bottom, left: n, right: n };
}
function dc(t, e) {
  if (t.height == 0)
    return t;
  let n = e ? t.top : t.bottom;
  return { top: n, bottom: n, left: t.left, right: t.right };
}
function Zg(t, e, n) {
  let o = t.state, r = t.root.activeElement;
  o != e && t.updateState(e), r != t.dom && t.focus();
  try {
    return n();
  } finally {
    o != e && t.updateState(o), r != t.dom && r && r.focus();
  }
}
function Ak(t, e, n) {
  let o = e.selection, r = n == "up" ? o.$from : o.$to;
  return Zg(t, e, () => {
    let { node: i } = t.docView.domFromPos(r.pos, n == "up" ? -1 : 1);
    for (; ; ) {
      let l = t.docView.nearestDesc(i, !0);
      if (!l)
        break;
      if (l.node.isBlock) {
        i = l.contentDOM || l.dom;
        break;
      }
      i = l.dom.parentNode;
    }
    let s = Qg(t, r.pos, 1);
    for (let l = i.firstChild; l; l = l.nextSibling) {
      let a;
      if (l.nodeType == 1)
        a = l.getClientRects();
      else if (l.nodeType == 3)
        a = ro(l, 0, l.nodeValue.length).getClientRects();
      else
        continue;
      for (let c = 0; c < a.length; c++) {
        let d = a[c];
        if (d.bottom > d.top + 1 && (n == "up" ? s.top - d.top > (d.bottom - s.top) * 2 : d.bottom - s.bottom > (s.bottom - d.top) * 2))
          return !1;
      }
    }
    return !0;
  });
}
const _k = /[\u0590-\u08ac]/;
function Ik(t, e, n) {
  let { $head: o } = e.selection;
  if (!o.parent.isTextblock)
    return !1;
  let r = o.parentOffset, i = !r, s = r == o.parent.content.size, l = t.domSelection();
  return l ? !_k.test(o.parent.textContent) || !l.modify ? n == "left" || n == "backward" ? i : s : Zg(t, e, () => {
    let { focusNode: a, focusOffset: c, anchorNode: d, anchorOffset: u } = t.domSelectionRange(), f = l.caretBidiLevel;
    l.modify("move", n, "character");
    let p = o.depth ? t.docView.domAfterPos(o.before()) : t.dom, { focusNode: h, focusOffset: m } = t.domSelectionRange(), b = h && !p.contains(h.nodeType == 1 ? h : h.parentNode) || a == h && c == m;
    try {
      l.collapse(d, u), a && (a != d || c != u) && l.extend && l.extend(a, c);
    } catch {
    }
    return f != null && (l.caretBidiLevel = f), b;
  }) : o.pos == o.start() || o.pos == o.end();
}
let Ep = null, Sp = null, Cp = !1;
function Dk(t, e, n) {
  return Ep == e && Sp == n ? Cp : (Ep = e, Sp = n, Cp = n == "up" || n == "down" ? Ak(t, e, n) : Ik(t, e, n));
}
const gn = 0, zp = 1, or = 2, qn = 3;
class bs {
  constructor(e, n, o, r) {
    this.parent = e, this.children = n, this.dom = o, this.contentDOM = r, this.dirty = gn, o.pmViewDesc = this;
  }
  // Used to check whether a given description corresponds to a
  // widget/mark/node.
  matchesWidget(e) {
    return !1;
  }
  matchesMark(e) {
    return !1;
  }
  matchesNode(e, n, o) {
    return !1;
  }
  matchesHack(e) {
    return !1;
  }
  // When parsing in-editor content (in domchange.js), we allow
  // descriptions to determine the parse rules that should be used to
  // parse them.
  parseRule() {
    return null;
  }
  // Used by the editor's event handler to ignore events that come
  // from certain descs.
  stopEvent(e) {
    return !1;
  }
  // The size of the content represented by this desc.
  get size() {
    let e = 0;
    for (let n = 0; n < this.children.length; n++)
      e += this.children[n].size;
    return e;
  }
  // For block nodes, this represents the space taken up by their
  // start/end tokens.
  get border() {
    return 0;
  }
  destroy() {
    this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
    for (let e = 0; e < this.children.length; e++)
      this.children[e].destroy();
  }
  posBeforeChild(e) {
    for (let n = 0, o = this.posAtStart; ; n++) {
      let r = this.children[n];
      if (r == e)
        return o;
      o += r.size;
    }
  }
  get posBefore() {
    return this.parent.posBeforeChild(this);
  }
  get posAtStart() {
    return this.parent ? this.parent.posBeforeChild(this) + this.border : 0;
  }
  get posAfter() {
    return this.posBefore + this.size;
  }
  get posAtEnd() {
    return this.posAtStart + this.size - 2 * this.border;
  }
  localPosFromDOM(e, n, o) {
    if (this.contentDOM && this.contentDOM.contains(e.nodeType == 1 ? e : e.parentNode))
      if (o < 0) {
        let i, s;
        if (e == this.contentDOM)
          i = e.childNodes[n - 1];
        else {
          for (; e.parentNode != this.contentDOM; )
            e = e.parentNode;
          i = e.previousSibling;
        }
        for (; i && !((s = i.pmViewDesc) && s.parent == this); )
          i = i.previousSibling;
        return i ? this.posBeforeChild(s) + s.size : this.posAtStart;
      } else {
        let i, s;
        if (e == this.contentDOM)
          i = e.childNodes[n];
        else {
          for (; e.parentNode != this.contentDOM; )
            e = e.parentNode;
          i = e.nextSibling;
        }
        for (; i && !((s = i.pmViewDesc) && s.parent == this); )
          i = i.nextSibling;
        return i ? this.posBeforeChild(s) : this.posAtEnd;
      }
    let r;
    if (e == this.dom && this.contentDOM)
      r = n > Tt(this.contentDOM);
    else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM))
      r = e.compareDocumentPosition(this.contentDOM) & 2;
    else if (this.dom.firstChild) {
      if (n == 0)
        for (let i = e; ; i = i.parentNode) {
          if (i == this.dom) {
            r = !1;
            break;
          }
          if (i.previousSibling)
            break;
        }
      if (r == null && n == e.childNodes.length)
        for (let i = e; ; i = i.parentNode) {
          if (i == this.dom) {
            r = !0;
            break;
          }
          if (i.nextSibling)
            break;
        }
    }
    return r ?? o > 0 ? this.posAtEnd : this.posAtStart;
  }
  nearestDesc(e, n = !1) {
    for (let o = !0, r = e; r; r = r.parentNode) {
      let i = this.getDesc(r), s;
      if (i && (!n || i.node))
        if (o && (s = i.nodeDOM) && !(s.nodeType == 1 ? s.contains(e.nodeType == 1 ? e : e.parentNode) : s == e))
          o = !1;
        else
          return i;
    }
  }
  getDesc(e) {
    let n = e.pmViewDesc;
    for (let o = n; o; o = o.parent)
      if (o == this)
        return n;
  }
  posFromDOM(e, n, o) {
    for (let r = e; r; r = r.parentNode) {
      let i = this.getDesc(r);
      if (i)
        return i.localPosFromDOM(e, n, o);
    }
    return -1;
  }
  // Find the desc for the node after the given pos, if any. (When a
  // parent node overrode rendering, there might not be one.)
  descAt(e) {
    for (let n = 0, o = 0; n < this.children.length; n++) {
      let r = this.children[n], i = o + r.size;
      if (o == e && i != o) {
        for (; !r.border && r.children.length; )
          for (let s = 0; s < r.children.length; s++) {
            let l = r.children[s];
            if (l.size) {
              r = l;
              break;
            }
          }
        return r;
      }
      if (e < i)
        return r.descAt(e - o - r.border);
      o = i;
    }
  }
  domFromPos(e, n) {
    if (!this.contentDOM)
      return { node: this.dom, offset: 0, atom: e + 1 };
    let o = 0, r = 0;
    for (let i = 0; o < this.children.length; o++) {
      let s = this.children[o], l = i + s.size;
      if (l > e || s instanceof tb) {
        r = e - i;
        break;
      }
      i = l;
    }
    if (r)
      return this.children[o].domFromPos(r - this.children[o].border, n);
    for (let i; o && !(i = this.children[o - 1]).size && i instanceof eb && i.side >= 0; o--)
      ;
    if (n <= 0) {
      let i, s = !0;
      for (; i = o ? this.children[o - 1] : null, !(!i || i.dom.parentNode == this.contentDOM); o--, s = !1)
        ;
      return i && n && s && !i.border && !i.domAtom ? i.domFromPos(i.size, n) : { node: this.contentDOM, offset: i ? Tt(i.dom) + 1 : 0 };
    } else {
      let i, s = !0;
      for (; i = o < this.children.length ? this.children[o] : null, !(!i || i.dom.parentNode == this.contentDOM); o++, s = !1)
        ;
      return i && s && !i.border && !i.domAtom ? i.domFromPos(0, n) : { node: this.contentDOM, offset: i ? Tt(i.dom) : this.contentDOM.childNodes.length };
    }
  }
  // Used to find a DOM range in a single parent for a given changed
  // range.
  parseRange(e, n, o = 0) {
    if (this.children.length == 0)
      return { node: this.contentDOM, from: e, to: n, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
    let r = -1, i = -1;
    for (let s = o, l = 0; ; l++) {
      let a = this.children[l], c = s + a.size;
      if (r == -1 && e <= c) {
        let d = s + a.border;
        if (e >= d && n <= c - a.border && a.node && a.contentDOM && this.contentDOM.contains(a.contentDOM))
          return a.parseRange(e, n, d);
        e = s;
        for (let u = l; u > 0; u--) {
          let f = this.children[u - 1];
          if (f.size && f.dom.parentNode == this.contentDOM && !f.emptyChildAt(1)) {
            r = Tt(f.dom) + 1;
            break;
          }
          e -= f.size;
        }
        r == -1 && (r = 0);
      }
      if (r > -1 && (c > n || l == this.children.length - 1)) {
        n = c;
        for (let d = l + 1; d < this.children.length; d++) {
          let u = this.children[d];
          if (u.size && u.dom.parentNode == this.contentDOM && !u.emptyChildAt(-1)) {
            i = Tt(u.dom);
            break;
          }
          n += u.size;
        }
        i == -1 && (i = this.contentDOM.childNodes.length);
        break;
      }
      s = c;
    }
    return { node: this.contentDOM, from: e, to: n, fromOffset: r, toOffset: i };
  }
  emptyChildAt(e) {
    if (this.border || !this.contentDOM || !this.children.length)
      return !1;
    let n = this.children[e < 0 ? 0 : this.children.length - 1];
    return n.size == 0 || n.emptyChildAt(e);
  }
  domAfterPos(e) {
    let { node: n, offset: o } = this.domFromPos(e, 0);
    if (n.nodeType != 1 || o == n.childNodes.length)
      throw new RangeError("No node after pos " + e);
    return n.childNodes[o];
  }
  // View descs are responsible for setting any selection that falls
  // entirely inside of them, so that custom implementations can do
  // custom things with the selection. Note that this falls apart when
  // a selection starts in such a node and ends in another, in which
  // case we just use whatever domFromPos produces as a best effort.
  setSelection(e, n, o, r = !1) {
    let i = Math.min(e, n), s = Math.max(e, n);
    for (let p = 0, h = 0; p < this.children.length; p++) {
      let m = this.children[p], b = h + m.size;
      if (i > h && s < b)
        return m.setSelection(e - h - m.border, n - h - m.border, o, r);
      h = b;
    }
    let l = this.domFromPos(e, e ? -1 : 1), a = n == e ? l : this.domFromPos(n, n ? -1 : 1), c = o.root.getSelection(), d = o.domSelectionRange(), u = !1;
    if ((mn || Wt) && e == n) {
      let { node: p, offset: h } = l;
      if (p.nodeType == 3) {
        if (u = !!(h && p.nodeValue[h - 1] == `
`), u && h == p.nodeValue.length)
          for (let m = p, b; m; m = m.parentNode) {
            if (b = m.nextSibling) {
              b.nodeName == "BR" && (l = a = { node: b.parentNode, offset: Tt(b) + 1 });
              break;
            }
            let v = m.pmViewDesc;
            if (v && v.node && v.node.isBlock)
              break;
          }
      } else {
        let m = p.childNodes[h - 1];
        u = m && (m.nodeName == "BR" || m.contentEditable == "false");
      }
    }
    if (mn && d.focusNode && d.focusNode != a.node && d.focusNode.nodeType == 1) {
      let p = d.focusNode.childNodes[d.focusOffset];
      p && p.contentEditable == "false" && (r = !0);
    }
    if (!(r || u && Wt) && Er(l.node, l.offset, d.anchorNode, d.anchorOffset) && Er(a.node, a.offset, d.focusNode, d.focusOffset))
      return;
    let f = !1;
    if ((c.extend || e == n) && !(u && mn)) {
      c.collapse(l.node, l.offset);
      try {
        e != n && c.extend(a.node, a.offset), f = !0;
      } catch {
      }
    }
    if (!f) {
      if (e > n) {
        let h = l;
        l = a, a = h;
      }
      let p = document.createRange();
      p.setEnd(a.node, a.offset), p.setStart(l.node, l.offset), c.removeAllRanges(), c.addRange(p);
    }
  }
  ignoreMutation(e) {
    return !this.contentDOM && e.type != "selection";
  }
  get contentLost() {
    return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
  }
  // Remove a subtree of the element tree that has been touched
  // by a DOM change, so that the next update will redraw it.
  markDirty(e, n) {
    for (let o = 0, r = 0; r < this.children.length; r++) {
      let i = this.children[r], s = o + i.size;
      if (o == s ? e <= s && n >= o : e < s && n > o) {
        let l = o + i.border, a = s - i.border;
        if (e >= l && n <= a) {
          this.dirty = e == o || n == s ? or : zp, e == l && n == a && (i.contentLost || i.dom.parentNode != this.contentDOM) ? i.dirty = qn : i.markDirty(e - l, n - l);
          return;
        } else
          i.dirty = i.dom == i.contentDOM && i.dom.parentNode == this.contentDOM && !i.children.length ? or : qn;
      }
      o = s;
    }
    this.dirty = or;
  }
  markParentsDirty() {
    let e = 1;
    for (let n = this.parent; n; n = n.parent, e++) {
      let o = e == 1 ? or : zp;
      n.dirty < o && (n.dirty = o);
    }
  }
  get domAtom() {
    return !1;
  }
  get ignoreForCoords() {
    return !1;
  }
  get ignoreForSelection() {
    return !1;
  }
  isText(e) {
    return !1;
  }
}
class eb extends bs {
  constructor(e, n, o, r) {
    let i, s = n.type.toDOM;
    if (typeof s == "function" && (s = s(o, () => {
      if (!i)
        return r;
      if (i.parent)
        return i.parent.posBeforeChild(i);
    })), !n.type.spec.raw) {
      if (s.nodeType != 1) {
        let l = document.createElement("span");
        l.appendChild(s), s = l;
      }
      s.contentEditable = "false", s.classList.add("ProseMirror-widget");
    }
    super(e, [], s, null), this.widget = n, this.widget = n, i = this;
  }
  matchesWidget(e) {
    return this.dirty == gn && e.type.eq(this.widget.type);
  }
  parseRule() {
    return { ignore: !0 };
  }
  stopEvent(e) {
    let n = this.widget.spec.stopEvent;
    return n ? n(e) : !1;
  }
  ignoreMutation(e) {
    return e.type != "selection" || this.widget.spec.ignoreSelection;
  }
  destroy() {
    this.widget.type.destroy(this.dom), super.destroy();
  }
  get domAtom() {
    return !0;
  }
  get ignoreForSelection() {
    return !!this.widget.type.spec.relaxedSide;
  }
  get side() {
    return this.widget.type.side;
  }
}
class Rk extends bs {
  constructor(e, n, o, r) {
    super(e, [], n, null), this.textDOM = o, this.text = r;
  }
  get size() {
    return this.text.length;
  }
  localPosFromDOM(e, n) {
    return e != this.textDOM ? this.posAtStart + (n ? this.size : 0) : this.posAtStart + n;
  }
  domFromPos(e) {
    return { node: this.textDOM, offset: e };
  }
  ignoreMutation(e) {
    return e.type === "characterData" && e.target.nodeValue == e.oldValue;
  }
}
class Sr extends bs {
  constructor(e, n, o, r, i) {
    super(e, [], o, r), this.mark = n, this.spec = i;
  }
  static create(e, n, o, r) {
    let i = r.nodeViews[n.type.name], s = i && i(n, r, o);
    return (!s || !s.dom) && (s = Cr.renderSpec(document, n.type.spec.toDOM(n, o), null, n.attrs)), new Sr(e, n, s.dom, s.contentDOM || s.dom, s);
  }
  parseRule() {
    return this.dirty & qn || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
  }
  matchesMark(e) {
    return this.dirty != qn && this.mark.eq(e);
  }
  markDirty(e, n) {
    if (super.markDirty(e, n), this.dirty != gn) {
      let o = this.parent;
      for (; !o.node; )
        o = o.parent;
      o.dirty < this.dirty && (o.dirty = this.dirty), this.dirty = gn;
    }
  }
  slice(e, n, o) {
    let r = Sr.create(this.parent, this.mark, !0, o), i = this.children, s = this.size;
    n < s && (i = ud(i, n, s, o)), e > 0 && (i = ud(i, 0, e, o));
    for (let l = 0; l < i.length; l++)
      i[l].parent = r;
    return r.children = i, r;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
}
class Ro extends bs {
  constructor(e, n, o, r, i, s, l, a, c) {
    super(e, [], i, s), this.node = n, this.outerDeco = o, this.innerDeco = r, this.nodeDOM = l;
  }
  // By default, a node is rendered using the `toDOM` method from the
  // node type spec. But client code can use the `nodeViews` spec to
  // supply a custom node view, which can influence various aspects of
  // the way the node works.
  //
  // (Using subclassing for this was intentionally decided against,
  // since it'd require exposing a whole slew of finicky
  // implementation details to the user code that they probably will
  // never need.)
  static create(e, n, o, r, i, s) {
    let l = i.nodeViews[n.type.name], a, c = l && l(n, i, () => {
      if (!a)
        return s;
      if (a.parent)
        return a.parent.posBeforeChild(a);
    }, o, r), d = c && c.dom, u = c && c.contentDOM;
    if (n.isText) {
      if (!d)
        d = document.createTextNode(n.text);
      else if (d.nodeType != 3)
        throw new RangeError("Text must be rendered as a DOM text node");
    } else d || ({ dom: d, contentDOM: u } = Cr.renderSpec(document, n.type.spec.toDOM(n), null, n.attrs));
    !u && !n.isText && d.nodeName != "BR" && (d.hasAttribute("contenteditable") || (d.contentEditable = "false"), n.type.spec.draggable && (d.draggable = !0));
    let f = d;
    return d = rb(d, o, n), c ? a = new Pk(e, n, o, r, d, u || null, f, c, i, s + 1) : n.isText ? new Na(e, n, o, r, d, f, i) : new Ro(e, n, o, r, d, u || null, f, i, s + 1);
  }
  parseRule() {
    if (this.node.type.spec.reparseInView)
      return null;
    let e = { node: this.node.type.name, attrs: this.node.attrs };
    if (this.node.type.whitespace == "pre" && (e.preserveWhitespace = "full"), !this.contentDOM)
      e.getContent = () => this.node.content;
    else if (!this.contentLost)
      e.contentElement = this.contentDOM;
    else {
      for (let n = this.children.length - 1; n >= 0; n--) {
        let o = this.children[n];
        if (this.dom.contains(o.dom.parentNode)) {
          e.contentElement = o.dom.parentNode;
          break;
        }
      }
      e.contentElement || (e.getContent = () => ee.empty);
    }
    return e;
  }
  matchesNode(e, n, o) {
    return this.dirty == gn && e.eq(this.node) && zl(n, this.outerDeco) && o.eq(this.innerDeco);
  }
  get size() {
    return this.node.nodeSize;
  }
  get border() {
    return this.node.isLeaf ? 0 : 1;
  }
  // Syncs `this.children` to match `this.node.content` and the local
  // decorations, possibly introducing nesting for marks. Then, in a
  // separate step, syncs the DOM inside `this.contentDOM` to
  // `this.children`.
  updateChildren(e, n) {
    let o = this.node.inlineContent, r = n, i = e.composing ? this.localCompositionInfo(e, n) : null, s = i && i.pos > -1 ? i : null, l = i && i.pos < 0, a = new Lk(this, s && s.node, e);
    jk(this.node, this.innerDeco, (c, d, u) => {
      c.spec.marks ? a.syncToMarks(c.spec.marks, o, e) : c.type.side >= 0 && !u && a.syncToMarks(d == this.node.childCount ? Ge.none : this.node.child(d).marks, o, e), a.placeWidget(c, e, r);
    }, (c, d, u, f) => {
      a.syncToMarks(c.marks, o, e);
      let p;
      a.findNodeMatch(c, d, u, f) || l && e.state.selection.from > r && e.state.selection.to < r + c.nodeSize && (p = a.findIndexWithChild(i.node)) > -1 && a.updateNodeAt(c, d, u, p, e) || a.updateNextNode(c, d, u, e, f, r) || a.addNode(c, d, u, e, r), r += c.nodeSize;
    }), a.syncToMarks([], o, e), this.node.isTextblock && a.addTextblockHacks(), a.destroyRest(), (a.changed || this.dirty == or) && (s && this.protectLocalComposition(e, s), nb(this.contentDOM, this.children, e), Xr && Bk(this.dom));
  }
  localCompositionInfo(e, n) {
    let { from: o, to: r } = e.state.selection;
    if (!(e.state.selection instanceof Me) || o < n || r > n + this.node.content.size)
      return null;
    let i = e.input.compositionNode;
    if (!i || !this.dom.contains(i.parentNode))
      return null;
    if (this.node.inlineContent) {
      let s = i.nodeValue, l = Hk(this.node.content, s, o - n, r - n);
      return l < 0 ? null : { node: i, pos: l, text: s };
    } else
      return { node: i, pos: -1, text: "" };
  }
  protectLocalComposition(e, { node: n, pos: o, text: r }) {
    if (this.getDesc(n))
      return;
    let i = n;
    for (; i.parentNode != this.contentDOM; i = i.parentNode) {
      for (; i.previousSibling; )
        i.parentNode.removeChild(i.previousSibling);
      for (; i.nextSibling; )
        i.parentNode.removeChild(i.nextSibling);
      i.pmViewDesc && (i.pmViewDesc = void 0);
    }
    let s = new Rk(this, i, n, r);
    e.input.compositionNodes.push(s), this.children = ud(this.children, o, o + r.length, e, s);
  }
  // If this desc must be updated to match the given node decoration,
  // do so and return true.
  update(e, n, o, r) {
    return this.dirty == qn || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, n, o, r), !0);
  }
  updateInner(e, n, o, r) {
    this.updateOuterDeco(n), this.node = e, this.innerDeco = o, this.contentDOM && this.updateChildren(r, this.posAtStart), this.dirty = gn;
  }
  updateOuterDeco(e) {
    if (zl(e, this.outerDeco))
      return;
    let n = this.nodeDOM.nodeType != 1, o = this.dom;
    this.dom = ob(this.dom, this.nodeDOM, dd(this.outerDeco, this.node, n), dd(e, this.node, n)), this.dom != o && (o.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e;
  }
  // Mark this node as being the selected node.
  selectNode() {
    this.nodeDOM.nodeType == 1 && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
  }
  // Remove selected node marking from this node.
  deselectNode() {
    this.nodeDOM.nodeType == 1 && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
  }
  get domAtom() {
    return this.node.isAtom;
  }
}
function Tp(t, e, n, o, r) {
  rb(o, e, t);
  let i = new Ro(void 0, t, e, n, o, o, o, r, 0);
  return i.contentDOM && i.updateChildren(r, 0), i;
}
class Na extends Ro {
  constructor(e, n, o, r, i, s, l) {
    super(e, n, o, r, i, null, s, l, 0);
  }
  parseRule() {
    let e = this.nodeDOM.parentNode;
    for (; e && e != this.dom && !e.pmIsDeco; )
      e = e.parentNode;
    return { skip: e || !0 };
  }
  update(e, n, o, r) {
    return this.dirty == qn || this.dirty != gn && !this.inParent() || !e.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(n), (this.dirty != gn || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, r.trackWrites == this.nodeDOM && (r.trackWrites = null)), this.node = e, this.dirty = gn, !0);
  }
  inParent() {
    let e = this.parent.contentDOM;
    for (let n = this.nodeDOM; n; n = n.parentNode)
      if (n == e)
        return !0;
    return !1;
  }
  domFromPos(e) {
    return { node: this.nodeDOM, offset: e };
  }
  localPosFromDOM(e, n, o) {
    return e == this.nodeDOM ? this.posAtStart + Math.min(n, this.node.text.length) : super.localPosFromDOM(e, n, o);
  }
  ignoreMutation(e) {
    return e.type != "characterData" && e.type != "selection";
  }
  slice(e, n, o) {
    let r = this.node.cut(e, n), i = document.createTextNode(r.text);
    return new Na(this.parent, r, this.outerDeco, this.innerDeco, i, i, o);
  }
  markDirty(e, n) {
    super.markDirty(e, n), this.dom != this.nodeDOM && (e == 0 || n == this.nodeDOM.nodeValue.length) && (this.dirty = qn);
  }
  get domAtom() {
    return !1;
  }
  isText(e) {
    return this.node.text == e;
  }
}
class tb extends bs {
  parseRule() {
    return { ignore: !0 };
  }
  matchesHack(e) {
    return this.dirty == gn && this.dom.nodeName == e;
  }
  get domAtom() {
    return !0;
  }
  get ignoreForCoords() {
    return this.dom.nodeName == "IMG";
  }
}
class Pk extends Ro {
  constructor(e, n, o, r, i, s, l, a, c, d) {
    super(e, n, o, r, i, s, l, c, d), this.spec = a;
  }
  // A custom `update` method gets to decide whether the update goes
  // through. If it does, and there's a `contentDOM` node, our logic
  // updates the children.
  update(e, n, o, r) {
    if (this.dirty == qn)
      return !1;
    if (this.spec.update && (this.node.type == e.type || this.spec.multiType)) {
      let i = this.spec.update(e, n, o);
      return i && this.updateInner(e, n, o, r), i;
    } else return !this.contentDOM && !e.isLeaf ? !1 : super.update(e, n, o, r);
  }
  selectNode() {
    this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
  }
  deselectNode() {
    this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
  }
  setSelection(e, n, o, r) {
    this.spec.setSelection ? this.spec.setSelection(e, n, o.root) : super.setSelection(e, n, o, r);
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
  stopEvent(e) {
    return this.spec.stopEvent ? this.spec.stopEvent(e) : !1;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
}
function nb(t, e, n) {
  let o = t.firstChild, r = !1;
  for (let i = 0; i < e.length; i++) {
    let s = e[i], l = s.dom;
    if (l.parentNode == t) {
      for (; l != o; )
        o = Np(o), r = !0;
      o = o.nextSibling;
    } else
      r = !0, t.insertBefore(l, o);
    if (s instanceof Sr) {
      let a = o ? o.previousSibling : t.lastChild;
      nb(s.contentDOM, s.children, n), o = a ? a.nextSibling : t.firstChild;
    }
  }
  for (; o; )
    o = Np(o), r = !0;
  r && n.trackWrites == t && (n.trackWrites = null);
}
const _i = function(t) {
  t && (this.nodeName = t);
};
_i.prototype = /* @__PURE__ */ Object.create(null);
const rr = [new _i()];
function dd(t, e, n) {
  if (t.length == 0)
    return rr;
  let o = n ? rr[0] : new _i(), r = [o];
  for (let i = 0; i < t.length; i++) {
    let s = t[i].type.attrs;
    if (s) {
      s.nodeName && r.push(o = new _i(s.nodeName));
      for (let l in s) {
        let a = s[l];
        a != null && (n && r.length == 1 && r.push(o = new _i(e.isInline ? "span" : "div")), l == "class" ? o.class = (o.class ? o.class + " " : "") + a : l == "style" ? o.style = (o.style ? o.style + ";" : "") + a : l != "nodeName" && (o[l] = a));
      }
    }
  }
  return r;
}
function ob(t, e, n, o) {
  if (n == rr && o == rr)
    return e;
  let r = e;
  for (let i = 0; i < o.length; i++) {
    let s = o[i], l = n[i];
    if (i) {
      let a;
      l && l.nodeName == s.nodeName && r != t && (a = r.parentNode) && a.nodeName.toLowerCase() == s.nodeName || (a = document.createElement(s.nodeName), a.pmIsDeco = !0, a.appendChild(r), l = rr[0]), r = a;
    }
    $k(r, l || rr[0], s);
  }
  return r;
}
function $k(t, e, n) {
  for (let o in e)
    o != "class" && o != "style" && o != "nodeName" && !(o in n) && t.removeAttribute(o);
  for (let o in n)
    o != "class" && o != "style" && o != "nodeName" && n[o] != e[o] && t.setAttribute(o, n[o]);
  if (e.class != n.class) {
    let o = e.class ? e.class.split(" ").filter(Boolean) : [], r = n.class ? n.class.split(" ").filter(Boolean) : [];
    for (let i = 0; i < o.length; i++)
      r.indexOf(o[i]) == -1 && t.classList.remove(o[i]);
    for (let i = 0; i < r.length; i++)
      o.indexOf(r[i]) == -1 && t.classList.add(r[i]);
    t.classList.length == 0 && t.removeAttribute("class");
  }
  if (e.style != n.style) {
    if (e.style) {
      let o = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g, r;
      for (; r = o.exec(e.style); )
        t.style.removeProperty(r[1]);
    }
    n.style && (t.style.cssText += n.style);
  }
}
function rb(t, e, n) {
  return ob(t, t, rr, dd(e, n, t.nodeType != 1));
}
function zl(t, e) {
  if (t.length != e.length)
    return !1;
  for (let n = 0; n < t.length; n++)
    if (!t[n].type.eq(e[n].type))
      return !1;
  return !0;
}
function Np(t) {
  let e = t.nextSibling;
  return t.parentNode.removeChild(t), e;
}
class Lk {
  constructor(e, n, o) {
    this.lock = n, this.view = o, this.index = 0, this.stack = [], this.changed = !1, this.top = e, this.preMatch = Vk(e.node.content, e);
  }
  // Destroy and remove the children between the given indices in
  // `this.top`.
  destroyBetween(e, n) {
    if (e != n) {
      for (let o = e; o < n; o++)
        this.top.children[o].destroy();
      this.top.children.splice(e, n - e), this.changed = !0;
    }
  }
  // Destroy all remaining children in `this.top`.
  destroyRest() {
    this.destroyBetween(this.index, this.top.children.length);
  }
  // Sync the current stack of mark descs with the given array of
  // marks, reusing existing mark descs when possible.
  syncToMarks(e, n, o) {
    let r = 0, i = this.stack.length >> 1, s = Math.min(i, e.length);
    for (; r < s && (r == i - 1 ? this.top : this.stack[r + 1 << 1]).matchesMark(e[r]) && e[r].type.spec.spanning !== !1; )
      r++;
    for (; r < i; )
      this.destroyRest(), this.top.dirty = gn, this.index = this.stack.pop(), this.top = this.stack.pop(), i--;
    for (; i < e.length; ) {
      this.stack.push(this.top, this.index + 1);
      let l = -1;
      for (let a = this.index; a < Math.min(this.index + 3, this.top.children.length); a++) {
        let c = this.top.children[a];
        if (c.matchesMark(e[i]) && !this.isLocked(c.dom)) {
          l = a;
          break;
        }
      }
      if (l > -1)
        l > this.index && (this.changed = !0, this.destroyBetween(this.index, l)), this.top = this.top.children[this.index];
      else {
        let a = Sr.create(this.top, e[i], n, o);
        this.top.children.splice(this.index, 0, a), this.top = a, this.changed = !0;
      }
      this.index = 0, i++;
    }
  }
  // Try to find a node desc matching the given data. Skip over it and
  // return true when successful.
  findNodeMatch(e, n, o, r) {
    let i = -1, s;
    if (r >= this.preMatch.index && (s = this.preMatch.matches[r - this.preMatch.index]).parent == this.top && s.matchesNode(e, n, o))
      i = this.top.children.indexOf(s, this.index);
    else
      for (let l = this.index, a = Math.min(this.top.children.length, l + 5); l < a; l++) {
        let c = this.top.children[l];
        if (c.matchesNode(e, n, o) && !this.preMatch.matched.has(c)) {
          i = l;
          break;
        }
      }
    return i < 0 ? !1 : (this.destroyBetween(this.index, i), this.index++, !0);
  }
  updateNodeAt(e, n, o, r, i) {
    let s = this.top.children[r];
    return s.dirty == qn && s.dom == s.contentDOM && (s.dirty = or), s.update(e, n, o, i) ? (this.destroyBetween(this.index, r), this.index++, !0) : !1;
  }
  findIndexWithChild(e) {
    for (; ; ) {
      let n = e.parentNode;
      if (!n)
        return -1;
      if (n == this.top.contentDOM) {
        let o = e.pmViewDesc;
        if (o) {
          for (let r = this.index; r < this.top.children.length; r++)
            if (this.top.children[r] == o)
              return r;
        }
        return -1;
      }
      e = n;
    }
  }
  // Try to update the next node, if any, to the given data. Checks
  // pre-matches to avoid overwriting nodes that could still be used.
  updateNextNode(e, n, o, r, i, s) {
    for (let l = this.index; l < this.top.children.length; l++) {
      let a = this.top.children[l];
      if (a instanceof Ro) {
        let c = this.preMatch.matched.get(a);
        if (c != null && c != i)
          return !1;
        let d = a.dom, u, f = this.isLocked(d) && !(e.isText && a.node && a.node.isText && a.nodeDOM.nodeValue == e.text && a.dirty != qn && zl(n, a.outerDeco));
        if (!f && a.update(e, n, o, r))
          return this.destroyBetween(this.index, l), a.dom != d && (this.changed = !0), this.index++, !0;
        if (!f && (u = this.recreateWrapper(a, e, n, o, r, s)))
          return this.destroyBetween(this.index, l), this.top.children[this.index] = u, u.contentDOM && (u.dirty = or, u.updateChildren(r, s + 1), u.dirty = gn), this.changed = !0, this.index++, !0;
        break;
      }
    }
    return !1;
  }
  // When a node with content is replaced by a different node with
  // identical content, move over its children.
  recreateWrapper(e, n, o, r, i, s) {
    if (e.dirty || n.isAtom || !e.children.length || !e.node.content.eq(n.content) || !zl(o, e.outerDeco) || !r.eq(e.innerDeco))
      return null;
    let l = Ro.create(this.top, n, o, r, i, s);
    if (l.contentDOM) {
      l.children = e.children, e.children = [];
      for (let a of l.children)
        a.parent = l;
    }
    return e.destroy(), l;
  }
  // Insert the node as a newly created node desc.
  addNode(e, n, o, r, i) {
    let s = Ro.create(this.top, e, n, o, r, i);
    s.contentDOM && s.updateChildren(r, i + 1), this.top.children.splice(this.index++, 0, s), this.changed = !0;
  }
  placeWidget(e, n, o) {
    let r = this.index < this.top.children.length ? this.top.children[this.index] : null;
    if (r && r.matchesWidget(e) && (e == r.widget || !r.widget.type.toDOM.parentNode))
      this.index++;
    else {
      let i = new eb(this.top, e, n, o);
      this.top.children.splice(this.index++, 0, i), this.changed = !0;
    }
  }
  // Make sure a textblock looks and behaves correctly in
  // contentEditable.
  addTextblockHacks() {
    let e = this.top.children[this.index - 1], n = this.top;
    for (; e instanceof Sr; )
      n = e, e = n.children[n.children.length - 1];
    (!e || // Empty textblock
    !(e instanceof Na) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((Wt || Dt) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", n), this.addHackNode("BR", this.top));
  }
  addHackNode(e, n) {
    if (n == this.top && this.index < n.children.length && n.children[this.index].matchesHack(e))
      this.index++;
    else {
      let o = document.createElement(e);
      e == "IMG" && (o.className = "ProseMirror-separator", o.alt = ""), e == "BR" && (o.className = "ProseMirror-trailingBreak");
      let r = new tb(this.top, [], o, null);
      n != this.top ? n.children.push(r) : n.children.splice(this.index++, 0, r), this.changed = !0;
    }
  }
  isLocked(e) {
    return this.lock && (e == this.lock || e.nodeType == 1 && e.contains(this.lock.parentNode));
  }
}
function Vk(t, e) {
  let n = e, o = n.children.length, r = t.childCount, i = /* @__PURE__ */ new Map(), s = [];
  e: for (; r > 0; ) {
    let l;
    for (; ; )
      if (o) {
        let c = n.children[o - 1];
        if (c instanceof Sr)
          n = c, o = c.children.length;
        else {
          l = c, o--;
          break;
        }
      } else {
        if (n == e)
          break e;
        o = n.parent.children.indexOf(n), n = n.parent;
      }
    let a = l.node;
    if (a) {
      if (a != t.child(r - 1))
        break;
      --r, i.set(l, r), s.push(l);
    }
  }
  return { index: r, matched: i, matches: s.reverse() };
}
function Fk(t, e) {
  return t.type.side - e.type.side;
}
function jk(t, e, n, o) {
  let r = e.locals(t), i = 0;
  if (r.length == 0) {
    for (let c = 0; c < t.childCount; c++) {
      let d = t.child(c);
      o(d, r, e.forChild(i, d), c), i += d.nodeSize;
    }
    return;
  }
  let s = 0, l = [], a = null;
  for (let c = 0; ; ) {
    let d, u;
    for (; s < r.length && r[s].to == i; ) {
      let b = r[s++];
      b.widget && (d ? (u || (u = [d])).push(b) : d = b);
    }
    if (d)
      if (u) {
        u.sort(Fk);
        for (let b = 0; b < u.length; b++)
          n(u[b], c, !!a);
      } else
        n(d, c, !!a);
    let f, p;
    if (a)
      p = -1, f = a, a = null;
    else if (c < t.childCount)
      p = c, f = t.child(c++);
    else
      break;
    for (let b = 0; b < l.length; b++)
      l[b].to <= i && l.splice(b--, 1);
    for (; s < r.length && r[s].from <= i && r[s].to > i; )
      l.push(r[s++]);
    let h = i + f.nodeSize;
    if (f.isText) {
      let b = h;
      s < r.length && r[s].from < b && (b = r[s].from);
      for (let v = 0; v < l.length; v++)
        l[v].to < b && (b = l[v].to);
      b < h && (a = f.cut(b - i), f = f.cut(0, b - i), h = b, p = -1);
    } else
      for (; s < r.length && r[s].to < h; )
        s++;
    let m = f.isInline && !f.isLeaf ? l.filter((b) => !b.inline) : l.slice();
    o(f, m, e.forChild(i, f), p), i = h;
  }
}
function Bk(t) {
  if (t.nodeName == "UL" || t.nodeName == "OL") {
    let e = t.style.cssText;
    t.style.cssText = e + "; list-style: square !important", window.getComputedStyle(t).listStyle, t.style.cssText = e;
  }
}
function Hk(t, e, n, o) {
  for (let r = 0, i = 0; r < t.childCount && i <= o; ) {
    let s = t.child(r++), l = i;
    if (i += s.nodeSize, !s.isText)
      continue;
    let a = s.text;
    for (; r < t.childCount; ) {
      let c = t.child(r++);
      if (i += c.nodeSize, !c.isText)
        break;
      a += c.text;
    }
    if (i >= n) {
      if (i >= o && a.slice(o - e.length - l, o - l) == e)
        return o - e.length;
      let c = l < o ? a.lastIndexOf(e, o - l - 1) : -1;
      if (c >= 0 && c + e.length + l >= n)
        return l + c;
      if (n == o && a.length >= o + e.length - l && a.slice(o - l, o - l + e.length) == e)
        return o;
    }
  }
  return -1;
}
function ud(t, e, n, o, r) {
  let i = [];
  for (let s = 0, l = 0; s < t.length; s++) {
    let a = t[s], c = l, d = l += a.size;
    c >= n || d <= e ? i.push(a) : (c < e && i.push(a.slice(0, e - c, o)), r && (i.push(r), r = void 0), d > n && i.push(a.slice(n - c, a.size, o)));
  }
  return i;
}
function du(t, e = null) {
  let n = t.domSelectionRange(), o = t.state.doc;
  if (!n.focusNode)
    return null;
  let r = t.docView.nearestDesc(n.focusNode), i = r && r.size == 0, s = t.docView.posFromDOM(n.focusNode, n.focusOffset, 1);
  if (s < 0)
    return null;
  let l = o.resolve(s), a, c;
  if (Ta(n)) {
    for (a = s; r && !r.node; )
      r = r.parent;
    let u = r.node;
    if (r && u.isAtom && ze.isSelectable(u) && r.parent && !(u.isInline && mk(n.focusNode, n.focusOffset, r.dom))) {
      let f = r.posBefore;
      c = new ze(s == f ? l : o.resolve(f));
    }
  } else {
    if (n instanceof t.dom.ownerDocument.defaultView.Selection && n.rangeCount > 1) {
      let u = s, f = s;
      for (let p = 0; p < n.rangeCount; p++) {
        let h = n.getRangeAt(p);
        u = Math.min(u, t.docView.posFromDOM(h.startContainer, h.startOffset, 1)), f = Math.max(f, t.docView.posFromDOM(h.endContainer, h.endOffset, -1));
      }
      if (u < 0)
        return null;
      [a, s] = f == t.state.selection.anchor ? [f, u] : [u, f], l = o.resolve(s);
    } else
      a = t.docView.posFromDOM(n.anchorNode, n.anchorOffset, 1);
    if (a < 0)
      return null;
  }
  let d = o.resolve(a);
  if (!c) {
    let u = e == "pointer" || t.state.selection.head < l.pos && !i ? 1 : -1;
    c = uu(t, d, l, u);
  }
  return c;
}
function ib(t) {
  return t.editable ? t.hasFocus() : lb(t) && document.activeElement && document.activeElement.contains(t.dom);
}
function fo(t, e = !1) {
  let n = t.state.selection;
  if (sb(t, n), !!ib(t)) {
    if (!e && t.input.mouseDown && t.input.mouseDown.allowDefault && Dt) {
      let o = t.domSelectionRange(), r = t.domObserver.currentSelection;
      if (o.anchorNode && r.anchorNode && Er(o.anchorNode, o.anchorOffset, r.anchorNode, r.anchorOffset)) {
        t.input.mouseDown.delayedSelectionSync = !0, t.domObserver.setCurSelection();
        return;
      }
    }
    if (t.domObserver.disconnectSelection(), t.cursorWrapper)
      Wk(t);
    else {
      let { anchor: o, head: r } = n, i, s;
      Op && !(n instanceof Me) && (n.$from.parent.inlineContent || (i = Mp(t, n.from)), !n.empty && !n.$from.parent.inlineContent && (s = Mp(t, n.to))), t.docView.setSelection(o, r, t, e), Op && (i && Ap(i), s && Ap(s)), n.visible ? t.dom.classList.remove("ProseMirror-hideselection") : (t.dom.classList.add("ProseMirror-hideselection"), "onselectionchange" in document && Uk(t));
    }
    t.domObserver.setCurSelection(), t.domObserver.connectSelection();
  }
}
const Op = Wt || Dt && Kg < 63;
function Mp(t, e) {
  let { node: n, offset: o } = t.docView.domFromPos(e, 0), r = o < n.childNodes.length ? n.childNodes[o] : null, i = o ? n.childNodes[o - 1] : null;
  if (Wt && r && r.contentEditable == "false")
    return uc(r);
  if ((!r || r.contentEditable == "false") && (!i || i.contentEditable == "false")) {
    if (r)
      return uc(r);
    if (i)
      return uc(i);
  }
}
function uc(t) {
  return t.contentEditable = "true", Wt && t.draggable && (t.draggable = !1, t.wasDraggable = !0), t;
}
function Ap(t) {
  t.contentEditable = "false", t.wasDraggable && (t.draggable = !0, t.wasDraggable = null);
}
function Uk(t) {
  let e = t.dom.ownerDocument;
  e.removeEventListener("selectionchange", t.input.hideSelectionGuard);
  let n = t.domSelectionRange(), o = n.anchorNode, r = n.anchorOffset;
  e.addEventListener("selectionchange", t.input.hideSelectionGuard = () => {
    (n.anchorNode != o || n.anchorOffset != r) && (e.removeEventListener("selectionchange", t.input.hideSelectionGuard), setTimeout(() => {
      (!ib(t) || t.state.selection.visible) && t.dom.classList.remove("ProseMirror-hideselection");
    }, 20));
  });
}
function Wk(t) {
  let e = t.domSelection();
  if (!e)
    return;
  let n = t.cursorWrapper.dom, o = n.nodeName == "IMG";
  o ? e.collapse(n.parentNode, Tt(n) + 1) : e.collapse(n, 0), !o && !t.state.selection.visible && Qt && Do <= 11 && (n.disabled = !0, n.disabled = !1);
}
function sb(t, e) {
  if (e instanceof ze) {
    let n = t.docView.descAt(e.from);
    n != t.lastSelectedViewDesc && (_p(t), n && n.selectNode(), t.lastSelectedViewDesc = n);
  } else
    _p(t);
}
function _p(t) {
  t.lastSelectedViewDesc && (t.lastSelectedViewDesc.parent && t.lastSelectedViewDesc.deselectNode(), t.lastSelectedViewDesc = void 0);
}
function uu(t, e, n, o) {
  return t.someProp("createSelectionBetween", (r) => r(t, e, n)) || Me.between(e, n, o);
}
function Ip(t) {
  return t.editable && !t.hasFocus() ? !1 : lb(t);
}
function lb(t) {
  let e = t.domSelectionRange();
  if (!e.anchorNode)
    return !1;
  try {
    return t.dom.contains(e.anchorNode.nodeType == 3 ? e.anchorNode.parentNode : e.anchorNode) && (t.editable || t.dom.contains(e.focusNode.nodeType == 3 ? e.focusNode.parentNode : e.focusNode));
  } catch {
    return !1;
  }
}
function qk(t) {
  let e = t.docView.domFromPos(t.state.selection.anchor, 0), n = t.domSelectionRange();
  return Er(e.node, e.offset, n.anchorNode, n.anchorOffset);
}
function fd(t, e) {
  let { $anchor: n, $head: o } = t.selection, r = e > 0 ? n.max(o) : n.min(o), i = r.parent.inlineContent ? r.depth ? t.doc.resolve(e > 0 ? r.after() : r.before()) : null : r;
  return i && Pe.findFrom(i, e);
}
function Eo(t, e) {
  return t.dispatch(t.state.tr.setSelection(e).scrollIntoView()), !0;
}
function Dp(t, e, n) {
  let o = t.state.selection;
  if (o instanceof Me)
    if (n.indexOf("s") > -1) {
      let { $head: r } = o, i = r.textOffset ? null : e < 0 ? r.nodeBefore : r.nodeAfter;
      if (!i || i.isText || !i.isLeaf)
        return !1;
      let s = t.state.doc.resolve(r.pos + i.nodeSize * (e < 0 ? -1 : 1));
      return Eo(t, new Me(o.$anchor, s));
    } else if (o.empty) {
      if (t.endOfTextblock(e > 0 ? "forward" : "backward")) {
        let r = fd(t.state, e);
        return r && r instanceof ze ? Eo(t, r) : !1;
      } else if (!(dn && n.indexOf("m") > -1)) {
        let r = o.$head, i = r.textOffset ? null : e < 0 ? r.nodeBefore : r.nodeAfter, s;
        if (!i || i.isText)
          return !1;
        let l = e < 0 ? r.pos - i.nodeSize : r.pos;
        return i.isAtom || (s = t.docView.descAt(l)) && !s.contentDOM ? ze.isSelectable(i) ? Eo(t, new ze(e < 0 ? t.state.doc.resolve(r.pos - i.nodeSize) : r)) : gs ? Eo(t, new Me(t.state.doc.resolve(e < 0 ? l : l + i.nodeSize))) : !1 : !1;
      }
    } else return !1;
  else {
    if (o instanceof ze && o.node.isInline)
      return Eo(t, new Me(e > 0 ? o.$to : o.$from));
    {
      let r = fd(t.state, e);
      return r ? Eo(t, r) : !1;
    }
  }
}
function Tl(t) {
  return t.nodeType == 3 ? t.nodeValue.length : t.childNodes.length;
}
function Ii(t, e) {
  let n = t.pmViewDesc;
  return n && n.size == 0 && (e < 0 || t.nextSibling || t.nodeName != "BR");
}
function Ar(t, e) {
  return e < 0 ? Kk(t) : Gk(t);
}
function Kk(t) {
  let e = t.domSelectionRange(), n = e.focusNode, o = e.focusOffset;
  if (!n)
    return;
  let r, i, s = !1;
  for (mn && n.nodeType == 1 && o < Tl(n) && Ii(n.childNodes[o], -1) && (s = !0); ; )
    if (o > 0) {
      if (n.nodeType != 1)
        break;
      {
        let l = n.childNodes[o - 1];
        if (Ii(l, -1))
          r = n, i = --o;
        else if (l.nodeType == 3)
          n = l, o = n.nodeValue.length;
        else
          break;
      }
    } else {
      if (ab(n))
        break;
      {
        let l = n.previousSibling;
        for (; l && Ii(l, -1); )
          r = n.parentNode, i = Tt(l), l = l.previousSibling;
        if (l)
          n = l, o = Tl(n);
        else {
          if (n = n.parentNode, n == t.dom)
            break;
          o = 0;
        }
      }
    }
  s ? pd(t, n, o) : r && pd(t, r, i);
}
function Gk(t) {
  let e = t.domSelectionRange(), n = e.focusNode, o = e.focusOffset;
  if (!n)
    return;
  let r = Tl(n), i, s;
  for (; ; )
    if (o < r) {
      if (n.nodeType != 1)
        break;
      let l = n.childNodes[o];
      if (Ii(l, 1))
        i = n, s = ++o;
      else
        break;
    } else {
      if (ab(n))
        break;
      {
        let l = n.nextSibling;
        for (; l && Ii(l, 1); )
          i = l.parentNode, s = Tt(l) + 1, l = l.nextSibling;
        if (l)
          n = l, o = 0, r = Tl(n);
        else {
          if (n = n.parentNode, n == t.dom)
            break;
          o = r = 0;
        }
      }
    }
  i && pd(t, i, s);
}
function ab(t) {
  let e = t.pmViewDesc;
  return e && e.node && e.node.isBlock;
}
function Jk(t, e) {
  for (; t && e == t.childNodes.length && !ms(t); )
    e = Tt(t) + 1, t = t.parentNode;
  for (; t && e < t.childNodes.length; ) {
    let n = t.childNodes[e];
    if (n.nodeType == 3)
      return n;
    if (n.nodeType == 1 && n.contentEditable == "false")
      break;
    t = n, e = 0;
  }
}
function Xk(t, e) {
  for (; t && !e && !ms(t); )
    e = Tt(t), t = t.parentNode;
  for (; t && e; ) {
    let n = t.childNodes[e - 1];
    if (n.nodeType == 3)
      return n;
    if (n.nodeType == 1 && n.contentEditable == "false")
      break;
    t = n, e = t.childNodes.length;
  }
}
function pd(t, e, n) {
  if (e.nodeType != 3) {
    let i, s;
    (s = Jk(e, n)) ? (e = s, n = 0) : (i = Xk(e, n)) && (e = i, n = i.nodeValue.length);
  }
  let o = t.domSelection();
  if (!o)
    return;
  if (Ta(o)) {
    let i = document.createRange();
    i.setEnd(e, n), i.setStart(e, n), o.removeAllRanges(), o.addRange(i);
  } else o.extend && o.extend(e, n);
  t.domObserver.setCurSelection();
  let { state: r } = t;
  setTimeout(() => {
    t.state == r && fo(t);
  }, 50);
}
function Rp(t, e) {
  let n = t.state.doc.resolve(e);
  if (!(Dt || yk) && n.parent.inlineContent) {
    let r = t.coordsAtPos(e);
    if (e > n.start()) {
      let i = t.coordsAtPos(e - 1), s = (i.top + i.bottom) / 2;
      if (s > r.top && s < r.bottom && Math.abs(i.left - r.left) > 1)
        return i.left < r.left ? "ltr" : "rtl";
    }
    if (e < n.end()) {
      let i = t.coordsAtPos(e + 1), s = (i.top + i.bottom) / 2;
      if (s > r.top && s < r.bottom && Math.abs(i.left - r.left) > 1)
        return i.left > r.left ? "ltr" : "rtl";
    }
  }
  return getComputedStyle(t.dom).direction == "rtl" ? "rtl" : "ltr";
}
function Pp(t, e, n) {
  let o = t.state.selection;
  if (o instanceof Me && !o.empty || n.indexOf("s") > -1 || dn && n.indexOf("m") > -1)
    return !1;
  let { $from: r, $to: i } = o;
  if (!r.parent.inlineContent || t.endOfTextblock(e < 0 ? "up" : "down")) {
    let s = fd(t.state, e);
    if (s && s instanceof ze)
      return Eo(t, s);
  }
  if (!r.parent.inlineContent) {
    let s = e < 0 ? r : i, l = o instanceof rn ? Pe.near(s, e) : Pe.findFrom(s, e);
    return l ? Eo(t, l) : !1;
  }
  return !1;
}
function $p(t, e) {
  if (!(t.state.selection instanceof Me))
    return !0;
  let { $head: n, $anchor: o, empty: r } = t.state.selection;
  if (!n.sameParent(o))
    return !0;
  if (!r)
    return !1;
  if (t.endOfTextblock(e > 0 ? "forward" : "backward"))
    return !0;
  let i = !n.textOffset && (e < 0 ? n.nodeBefore : n.nodeAfter);
  if (i && !i.isText) {
    let s = t.state.tr;
    return e < 0 ? s.delete(n.pos - i.nodeSize, n.pos) : s.delete(n.pos, n.pos + i.nodeSize), t.dispatch(s), !0;
  }
  return !1;
}
function Lp(t, e, n) {
  t.domObserver.stop(), e.contentEditable = n, t.domObserver.start();
}
function Yk(t) {
  if (!Wt || t.state.selection.$head.parentOffset > 0)
    return !1;
  let { focusNode: e, focusOffset: n } = t.domSelectionRange();
  if (e && e.nodeType == 1 && n == 0 && e.firstChild && e.firstChild.contentEditable == "false") {
    let o = e.firstChild;
    Lp(t, o, "true"), setTimeout(() => Lp(t, o, "false"), 20);
  }
  return !1;
}
function Qk(t) {
  let e = "";
  return t.ctrlKey && (e += "c"), t.metaKey && (e += "m"), t.altKey && (e += "a"), t.shiftKey && (e += "s"), e;
}
function Zk(t, e) {
  let n = e.keyCode, o = Qk(e);
  if (n == 8 || dn && n == 72 && o == "c")
    return $p(t, -1) || Ar(t, -1);
  if (n == 46 && !e.shiftKey || dn && n == 68 && o == "c")
    return $p(t, 1) || Ar(t, 1);
  if (n == 13 || n == 27)
    return !0;
  if (n == 37 || dn && n == 66 && o == "c") {
    let r = n == 37 ? Rp(t, t.state.selection.from) == "ltr" ? -1 : 1 : -1;
    return Dp(t, r, o) || Ar(t, r);
  } else if (n == 39 || dn && n == 70 && o == "c") {
    let r = n == 39 ? Rp(t, t.state.selection.from) == "ltr" ? 1 : -1 : 1;
    return Dp(t, r, o) || Ar(t, r);
  } else {
    if (n == 38 || dn && n == 80 && o == "c")
      return Pp(t, -1, o) || Ar(t, -1);
    if (n == 40 || dn && n == 78 && o == "c")
      return Yk(t) || Pp(t, 1, o) || Ar(t, 1);
    if (o == (dn ? "m" : "c") && (n == 66 || n == 73 || n == 89 || n == 90))
      return !0;
  }
  return !1;
}
function fu(t, e) {
  t.someProp("transformCopied", (p) => {
    e = p(e, t);
  });
  let n = [], { content: o, openStart: r, openEnd: i } = e;
  for (; r > 1 && i > 1 && o.childCount == 1 && o.firstChild.childCount == 1; ) {
    r--, i--;
    let p = o.firstChild;
    n.push(p.type.name, p.attrs != p.type.defaultAttrs ? p.attrs : null), o = p.content;
  }
  let s = t.someProp("clipboardSerializer") || Cr.fromSchema(t.state.schema), l = hb(), a = l.createElement("div");
  a.appendChild(s.serializeFragment(o, { document: l }));
  let c = a.firstChild, d, u = 0;
  for (; c && c.nodeType == 1 && (d = pb[c.nodeName.toLowerCase()]); ) {
    for (let p = d.length - 1; p >= 0; p--) {
      let h = l.createElement(d[p]);
      for (; a.firstChild; )
        h.appendChild(a.firstChild);
      a.appendChild(h), u++;
    }
    c = a.firstChild;
  }
  c && c.nodeType == 1 && c.setAttribute("data-pm-slice", `${r} ${i}${u ? ` -${u}` : ""} ${JSON.stringify(n)}`);
  let f = t.someProp("clipboardTextSerializer", (p) => p(e, t)) || e.content.textBetween(0, e.content.size, `

`);
  return { dom: a, text: f, slice: e };
}
function cb(t, e, n, o, r) {
  let i = r.parent.type.spec.code, s, l;
  if (!n && !e)
    return null;
  let a = !!e && (o || i || !n);
  if (a) {
    if (t.someProp("transformPastedText", (f) => {
      e = f(e, i || o, t);
    }), i)
      return l = new he(ee.from(t.state.schema.text(e.replace(/\r\n?/g, `
`))), 0, 0), t.someProp("transformPasted", (f) => {
        l = f(l, t, !0);
      }), l;
    let u = t.someProp("clipboardTextParser", (f) => f(e, r, o, t));
    if (u)
      l = u;
    else {
      let f = r.marks(), { schema: p } = t.state, h = Cr.fromSchema(p);
      s = document.createElement("div"), e.split(/(?:\r\n?|\n)+/).forEach((m) => {
        let b = s.appendChild(document.createElement("p"));
        m && b.appendChild(h.serializeNode(p.text(m, f)));
      });
    }
  } else
    t.someProp("transformPastedHTML", (u) => {
      n = u(n, t);
    }), s = oE(n), gs && rE(s);
  let c = s && s.querySelector("[data-pm-slice]"), d = c && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(c.getAttribute("data-pm-slice") || "");
  if (d && d[3])
    for (let u = +d[3]; u > 0; u--) {
      let f = s.firstChild;
      for (; f && f.nodeType != 1; )
        f = f.nextSibling;
      if (!f)
        break;
      s = f;
    }
  if (l || (l = (t.someProp("clipboardParser") || t.someProp("domParser") || Mi.fromSchema(t.state.schema)).parseSlice(s, {
    preserveWhitespace: !!(a || d),
    context: r,
    ruleFromNode(f) {
      return f.nodeName == "BR" && !f.nextSibling && f.parentNode && !eE.test(f.parentNode.nodeName) ? { ignore: !0 } : null;
    }
  })), d)
    l = iE(Vp(l, +d[1], +d[2]), d[4]);
  else if (l = he.maxOpen(tE(l.content, r), !0), l.openStart || l.openEnd) {
    let u = 0, f = 0;
    for (let p = l.content.firstChild; u < l.openStart && !p.type.spec.isolating; u++, p = p.firstChild)
      ;
    for (let p = l.content.lastChild; f < l.openEnd && !p.type.spec.isolating; f++, p = p.lastChild)
      ;
    l = Vp(l, u, f);
  }
  return t.someProp("transformPasted", (u) => {
    l = u(l, t, a);
  }), l;
}
const eE = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
function tE(t, e) {
  if (t.childCount < 2)
    return t;
  for (let n = e.depth; n >= 0; n--) {
    let r = e.node(n).contentMatchAt(e.index(n)), i, s = [];
    if (t.forEach((l) => {
      if (!s)
        return;
      let a = r.findWrapping(l.type), c;
      if (!a)
        return s = null;
      if (c = s.length && i.length && ub(a, i, l, s[s.length - 1], 0))
        s[s.length - 1] = c;
      else {
        s.length && (s[s.length - 1] = fb(s[s.length - 1], i.length));
        let d = db(l, a);
        s.push(d), r = r.matchType(d.type), i = a;
      }
    }), s)
      return ee.from(s);
  }
  return t;
}
function db(t, e, n = 0) {
  for (let o = e.length - 1; o >= n; o--)
    t = e[o].create(null, ee.from(t));
  return t;
}
function ub(t, e, n, o, r) {
  if (r < t.length && r < e.length && t[r] == e[r]) {
    let i = ub(t, e, n, o.lastChild, r + 1);
    if (i)
      return o.copy(o.content.replaceChild(o.childCount - 1, i));
    if (o.contentMatchAt(o.childCount).matchType(r == t.length - 1 ? n.type : t[r + 1]))
      return o.copy(o.content.append(ee.from(db(n, t, r + 1))));
  }
}
function fb(t, e) {
  if (e == 0)
    return t;
  let n = t.content.replaceChild(t.childCount - 1, fb(t.lastChild, e - 1)), o = t.contentMatchAt(t.childCount).fillBefore(ee.empty, !0);
  return t.copy(n.append(o));
}
function hd(t, e, n, o, r, i) {
  let s = e < 0 ? t.firstChild : t.lastChild, l = s.content;
  return t.childCount > 1 && (i = 0), r < o - 1 && (l = hd(l, e, n, o, r + 1, i)), r >= n && (l = e < 0 ? s.contentMatchAt(0).fillBefore(l, i <= r).append(l) : l.append(s.contentMatchAt(s.childCount).fillBefore(ee.empty, !0))), t.replaceChild(e < 0 ? 0 : t.childCount - 1, s.copy(l));
}
function Vp(t, e, n) {
  return e < t.openStart && (t = new he(hd(t.content, -1, e, t.openStart, 0, t.openEnd), e, t.openEnd)), n < t.openEnd && (t = new he(hd(t.content, 1, n, t.openEnd, 0, 0), t.openStart, n)), t;
}
const pb = {
  thead: ["table"],
  tbody: ["table"],
  tfoot: ["table"],
  caption: ["table"],
  colgroup: ["table"],
  col: ["table", "colgroup"],
  tr: ["table", "tbody"],
  td: ["table", "tbody", "tr"],
  th: ["table", "tbody", "tr"]
};
let Fp = null;
function hb() {
  return Fp || (Fp = document.implementation.createHTMLDocument("title"));
}
let fc = null;
function nE(t) {
  let e = window.trustedTypes;
  return e ? (fc || (fc = e.defaultPolicy || e.createPolicy("ProseMirrorClipboard", { createHTML: (n) => n })), fc.createHTML(t)) : t;
}
function oE(t) {
  let e = /^(\s*<meta [^>]*>)*/.exec(t);
  e && (t = t.slice(e[0].length));
  let n = hb().createElement("div"), o = /<([a-z][^>\s]+)/i.exec(t), r;
  if ((r = o && pb[o[1].toLowerCase()]) && (t = r.map((i) => "<" + i + ">").join("") + t + r.map((i) => "</" + i + ">").reverse().join("")), n.innerHTML = nE(t), r)
    for (let i = 0; i < r.length; i++)
      n = n.querySelector(r[i]) || n;
  return n;
}
function rE(t) {
  let e = t.querySelectorAll(Dt ? "span:not([class]):not([style])" : "span.Apple-converted-space");
  for (let n = 0; n < e.length; n++) {
    let o = e[n];
    o.childNodes.length == 1 && o.textContent == " " && o.parentNode && o.parentNode.replaceChild(t.ownerDocument.createTextNode(" "), o);
  }
}
function iE(t, e) {
  if (!t.size)
    return t;
  let n = t.content.firstChild.type.schema, o;
  try {
    o = JSON.parse(e);
  } catch {
    return t;
  }
  let { content: r, openStart: i, openEnd: s } = t;
  for (let l = o.length - 2; l >= 0; l -= 2) {
    let a = n.nodes[o[l]];
    if (!a || a.hasRequiredAttrs())
      break;
    r = ee.from(a.create(o[l + 1], r)), i++, s++;
  }
  return new he(r, i, s);
}
const qt = {}, Kt = {}, sE = { touchstart: !0, touchmove: !0 };
class lE {
  constructor() {
    this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastClick = { time: 0, x: 0, y: 0, type: "", button: 0 }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = /* @__PURE__ */ Object.create(null), this.hideSelectionGuard = null;
  }
}
function aE(t) {
  for (let e in qt) {
    let n = qt[e];
    t.dom.addEventListener(e, t.input.eventHandlers[e] = (o) => {
      dE(t, o) && !pu(t, o) && (t.editable || !(o.type in Kt)) && n(t, o);
    }, sE[e] ? { passive: !0 } : void 0);
  }
  Wt && t.dom.addEventListener("input", () => null), md(t);
}
function Oo(t, e) {
  t.input.lastSelectionOrigin = e, t.input.lastSelectionTime = Date.now();
}
function cE(t) {
  t.domObserver.stop();
  for (let e in t.input.eventHandlers)
    t.dom.removeEventListener(e, t.input.eventHandlers[e]);
  clearTimeout(t.input.composingTimeout), clearTimeout(t.input.lastIOSEnterFallbackTimeout);
}
function md(t) {
  t.someProp("handleDOMEvents", (e) => {
    for (let n in e)
      t.input.eventHandlers[n] || t.dom.addEventListener(n, t.input.eventHandlers[n] = (o) => pu(t, o));
  });
}
function pu(t, e) {
  return t.someProp("handleDOMEvents", (n) => {
    let o = n[e.type];
    return o ? o(t, e) || e.defaultPrevented : !1;
  });
}
function dE(t, e) {
  if (!e.bubbles)
    return !0;
  if (e.defaultPrevented)
    return !1;
  for (let n = e.target; n != t.dom; n = n.parentNode)
    if (!n || n.nodeType == 11 || n.pmViewDesc && n.pmViewDesc.stopEvent(e))
      return !1;
  return !0;
}
function uE(t, e) {
  !pu(t, e) && qt[e.type] && (t.editable || !(e.type in Kt)) && qt[e.type](t, e);
}
Kt.keydown = (t, e) => {
  let n = e;
  if (t.input.shiftKey = n.keyCode == 16 || n.shiftKey, !gb(t, n) && (t.input.lastKeyCode = n.keyCode, t.input.lastKeyCodeTime = Date.now(), !(co && Dt && n.keyCode == 13)))
    if (n.keyCode != 229 && t.domObserver.forceFlush(), Xr && n.keyCode == 13 && !n.ctrlKey && !n.altKey && !n.metaKey) {
      let o = Date.now();
      t.input.lastIOSEnter = o, t.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
        t.input.lastIOSEnter == o && (t.someProp("handleKeyDown", (r) => r(t, tr(13, "Enter"))), t.input.lastIOSEnter = 0);
      }, 200);
    } else t.someProp("handleKeyDown", (o) => o(t, n)) || Zk(t, n) ? n.preventDefault() : Oo(t, "key");
};
Kt.keyup = (t, e) => {
  e.keyCode == 16 && (t.input.shiftKey = !1);
};
Kt.keypress = (t, e) => {
  let n = e;
  if (gb(t, n) || !n.charCode || n.ctrlKey && !n.altKey || dn && n.metaKey)
    return;
  if (t.someProp("handleKeyPress", (r) => r(t, n))) {
    n.preventDefault();
    return;
  }
  let o = t.state.selection;
  if (!(o instanceof Me) || !o.$from.sameParent(o.$to)) {
    let r = String.fromCharCode(n.charCode), i = () => t.state.tr.insertText(r).scrollIntoView();
    !/[\r\n]/.test(r) && !t.someProp("handleTextInput", (s) => s(t, o.$from.pos, o.$to.pos, r, i)) && t.dispatch(i()), n.preventDefault();
  }
};
function Oa(t) {
  return { left: t.clientX, top: t.clientY };
}
function fE(t, e) {
  let n = e.x - t.clientX, o = e.y - t.clientY;
  return n * n + o * o < 100;
}
function hu(t, e, n, o, r) {
  if (o == -1)
    return !1;
  let i = t.state.doc.resolve(o);
  for (let s = i.depth + 1; s > 0; s--)
    if (t.someProp(e, (l) => s > i.depth ? l(t, n, i.nodeAfter, i.before(s), r, !0) : l(t, n, i.node(s), i.before(s), r, !1)))
      return !0;
  return !1;
}
function Ur(t, e, n) {
  if (t.focused || t.focus(), t.state.selection.eq(e))
    return;
  let o = t.state.tr.setSelection(e);
  o.setMeta("pointer", !0), t.dispatch(o);
}
function pE(t, e) {
  if (e == -1)
    return !1;
  let n = t.state.doc.resolve(e), o = n.nodeAfter;
  return o && o.isAtom && ze.isSelectable(o) ? (Ur(t, new ze(n)), !0) : !1;
}
function hE(t, e) {
  if (e == -1)
    return !1;
  let n = t.state.selection, o, r;
  n instanceof ze && (o = n.node);
  let i = t.state.doc.resolve(e);
  for (let s = i.depth + 1; s > 0; s--) {
    let l = s > i.depth ? i.nodeAfter : i.node(s);
    if (ze.isSelectable(l)) {
      o && n.$from.depth > 0 && s >= n.$from.depth && i.before(n.$from.depth + 1) == n.$from.pos ? r = i.before(n.$from.depth) : r = i.before(s);
      break;
    }
  }
  return r != null ? (Ur(t, ze.create(t.state.doc, r)), !0) : !1;
}
function mE(t, e, n, o, r) {
  return hu(t, "handleClickOn", e, n, o) || t.someProp("handleClick", (i) => i(t, e, o)) || (r ? hE(t, n) : pE(t, n));
}
function gE(t, e, n, o) {
  return hu(t, "handleDoubleClickOn", e, n, o) || t.someProp("handleDoubleClick", (r) => r(t, e, o));
}
function bE(t, e, n, o) {
  return hu(t, "handleTripleClickOn", e, n, o) || t.someProp("handleTripleClick", (r) => r(t, e, o)) || yE(t, n, o);
}
function yE(t, e, n) {
  if (n.button != 0)
    return !1;
  let o = t.state.doc;
  if (e == -1)
    return o.inlineContent ? (Ur(t, Me.create(o, 0, o.content.size)), !0) : !1;
  let r = o.resolve(e);
  for (let i = r.depth + 1; i > 0; i--) {
    let s = i > r.depth ? r.nodeAfter : r.node(i), l = r.before(i);
    if (s.inlineContent)
      Ur(t, Me.create(o, l + 1, l + 1 + s.content.size));
    else if (ze.isSelectable(s))
      Ur(t, ze.create(o, l));
    else
      continue;
    return !0;
  }
}
function mu(t) {
  return Nl(t);
}
const mb = dn ? "metaKey" : "ctrlKey";
qt.mousedown = (t, e) => {
  let n = e;
  t.input.shiftKey = n.shiftKey;
  let o = mu(t), r = Date.now(), i = "singleClick";
  r - t.input.lastClick.time < 500 && fE(n, t.input.lastClick) && !n[mb] && t.input.lastClick.button == n.button && (t.input.lastClick.type == "singleClick" ? i = "doubleClick" : t.input.lastClick.type == "doubleClick" && (i = "tripleClick")), t.input.lastClick = { time: r, x: n.clientX, y: n.clientY, type: i, button: n.button };
  let s = t.posAtCoords(Oa(n));
  s && (i == "singleClick" ? (t.input.mouseDown && t.input.mouseDown.done(), t.input.mouseDown = new vE(t, s, n, !!o)) : (i == "doubleClick" ? gE : bE)(t, s.pos, s.inside, n) ? n.preventDefault() : Oo(t, "pointer"));
};
class vE {
  constructor(e, n, o, r) {
    this.view = e, this.pos = n, this.event = o, this.flushed = r, this.delayedSelectionSync = !1, this.mightDrag = null, this.startDoc = e.state.doc, this.selectNode = !!o[mb], this.allowDefault = o.shiftKey;
    let i, s;
    if (n.inside > -1)
      i = e.state.doc.nodeAt(n.inside), s = n.inside;
    else {
      let d = e.state.doc.resolve(n.pos);
      i = d.parent, s = d.depth ? d.before() : 0;
    }
    const l = r ? null : o.target, a = l ? e.docView.nearestDesc(l, !0) : null;
    this.target = a && a.nodeDOM.nodeType == 1 ? a.nodeDOM : null;
    let { selection: c } = e.state;
    (o.button == 0 && i.type.spec.draggable && i.type.spec.selectable !== !1 || c instanceof ze && c.from <= s && c.to > s) && (this.mightDrag = {
      node: i,
      pos: s,
      addAttr: !!(this.target && !this.target.draggable),
      setUneditable: !!(this.target && mn && !this.target.hasAttribute("contentEditable"))
    }), this.target && this.mightDrag && (this.mightDrag.addAttr || this.mightDrag.setUneditable) && (this.view.domObserver.stop(), this.mightDrag.addAttr && (this.target.draggable = !0), this.mightDrag.setUneditable && setTimeout(() => {
      this.view.input.mouseDown == this && this.target.setAttribute("contentEditable", "false");
    }, 20), this.view.domObserver.start()), e.root.addEventListener("mouseup", this.up = this.up.bind(this)), e.root.addEventListener("mousemove", this.move = this.move.bind(this)), Oo(e, "pointer");
  }
  done() {
    this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.mightDrag && this.target && (this.view.domObserver.stop(), this.mightDrag.addAttr && this.target.removeAttribute("draggable"), this.mightDrag.setUneditable && this.target.removeAttribute("contentEditable"), this.view.domObserver.start()), this.delayedSelectionSync && setTimeout(() => fo(this.view)), this.view.input.mouseDown = null;
  }
  up(e) {
    if (this.done(), !this.view.dom.contains(e.target))
      return;
    let n = this.pos;
    this.view.state.doc != this.startDoc && (n = this.view.posAtCoords(Oa(e))), this.updateAllowDefault(e), this.allowDefault || !n ? Oo(this.view, "pointer") : mE(this.view, n.pos, n.inside, e, this.selectNode) ? e.preventDefault() : e.button == 0 && (this.flushed || // Safari ignores clicks on draggable elements
    Wt && this.mightDrag && !this.mightDrag.node.isAtom || // Chrome will sometimes treat a node selection as a
    // cursor, but still report that the node is selected
    // when asked through getSelection. You'll then get a
    // situation where clicking at the point where that
    // (hidden) cursor is doesn't change the selection, and
    // thus doesn't get a reaction from ProseMirror. This
    // works around that.
    Dt && !this.view.state.selection.visible && Math.min(Math.abs(n.pos - this.view.state.selection.from), Math.abs(n.pos - this.view.state.selection.to)) <= 2) ? (Ur(this.view, Pe.near(this.view.state.doc.resolve(n.pos))), e.preventDefault()) : Oo(this.view, "pointer");
  }
  move(e) {
    this.updateAllowDefault(e), Oo(this.view, "pointer"), e.buttons == 0 && this.done();
  }
  updateAllowDefault(e) {
    !this.allowDefault && (Math.abs(this.event.x - e.clientX) > 4 || Math.abs(this.event.y - e.clientY) > 4) && (this.allowDefault = !0);
  }
}
qt.touchstart = (t) => {
  t.input.lastTouch = Date.now(), mu(t), Oo(t, "pointer");
};
qt.touchmove = (t) => {
  t.input.lastTouch = Date.now(), Oo(t, "pointer");
};
qt.contextmenu = (t) => mu(t);
function gb(t, e) {
  return t.composing ? !0 : Wt && Math.abs(e.timeStamp - t.input.compositionEndedAt) < 500 ? (t.input.compositionEndedAt = -2e8, !0) : !1;
}
const xE = co ? 5e3 : -1;
Kt.compositionstart = Kt.compositionupdate = (t) => {
  if (!t.composing) {
    t.domObserver.flush();
    let { state: e } = t, n = e.selection.$to;
    if (e.selection instanceof Me && (e.storedMarks || !n.textOffset && n.parentOffset && n.nodeBefore.marks.some((o) => o.type.spec.inclusive === !1)))
      t.markCursor = t.state.storedMarks || n.marks(), Nl(t, !0), t.markCursor = null;
    else if (Nl(t, !e.selection.empty), mn && e.selection.empty && n.parentOffset && !n.textOffset && n.nodeBefore.marks.length) {
      let o = t.domSelectionRange();
      for (let r = o.focusNode, i = o.focusOffset; r && r.nodeType == 1 && i != 0; ) {
        let s = i < 0 ? r.lastChild : r.childNodes[i - 1];
        if (!s)
          break;
        if (s.nodeType == 3) {
          let l = t.domSelection();
          l && l.collapse(s, s.nodeValue.length);
          break;
        } else
          r = s, i = -1;
      }
    }
    t.input.composing = !0;
  }
  bb(t, xE);
};
Kt.compositionend = (t, e) => {
  t.composing && (t.input.composing = !1, t.input.compositionEndedAt = e.timeStamp, t.input.compositionPendingChanges = t.domObserver.pendingRecords().length ? t.input.compositionID : 0, t.input.compositionNode = null, t.input.compositionPendingChanges && Promise.resolve().then(() => t.domObserver.flush()), t.input.compositionID++, bb(t, 20));
};
function bb(t, e) {
  clearTimeout(t.input.composingTimeout), e > -1 && (t.input.composingTimeout = setTimeout(() => Nl(t), e));
}
function yb(t) {
  for (t.composing && (t.input.composing = !1, t.input.compositionEndedAt = kE()); t.input.compositionNodes.length > 0; )
    t.input.compositionNodes.pop().markParentsDirty();
}
function wE(t) {
  let e = t.domSelectionRange();
  if (!e.focusNode)
    return null;
  let n = pk(e.focusNode, e.focusOffset), o = hk(e.focusNode, e.focusOffset);
  if (n && o && n != o) {
    let r = o.pmViewDesc, i = t.domObserver.lastChangedTextNode;
    if (n == i || o == i)
      return i;
    if (!r || !r.isText(o.nodeValue))
      return o;
    if (t.input.compositionNode == o) {
      let s = n.pmViewDesc;
      if (!(!s || !s.isText(n.nodeValue)))
        return o;
    }
  }
  return n || o;
}
function kE() {
  let t = document.createEvent("Event");
  return t.initEvent("event", !0, !0), t.timeStamp;
}
function Nl(t, e = !1) {
  if (!(co && t.domObserver.flushingSoon >= 0)) {
    if (t.domObserver.forceFlush(), yb(t), e || t.docView && t.docView.dirty) {
      let n = du(t), o = t.state.selection;
      return n && !n.eq(o) ? t.dispatch(t.state.tr.setSelection(n)) : (t.markCursor || e) && !o.$from.node(o.$from.sharedDepth(o.to)).inlineContent ? t.dispatch(t.state.tr.deleteSelection()) : t.updateState(t.state), !0;
    }
    return !1;
  }
}
function EE(t, e) {
  if (!t.dom.parentNode)
    return;
  let n = t.dom.parentNode.appendChild(document.createElement("div"));
  n.appendChild(e), n.style.cssText = "position: fixed; left: -10000px; top: 10px";
  let o = getSelection(), r = document.createRange();
  r.selectNodeContents(e), t.dom.blur(), o.removeAllRanges(), o.addRange(r), setTimeout(() => {
    n.parentNode && n.parentNode.removeChild(n), t.focus();
  }, 50);
}
const Yi = Qt && Do < 15 || Xr && vk < 604;
qt.copy = Kt.cut = (t, e) => {
  let n = e, o = t.state.selection, r = n.type == "cut";
  if (o.empty)
    return;
  let i = Yi ? null : n.clipboardData, s = o.content(), { dom: l, text: a } = fu(t, s);
  i ? (n.preventDefault(), i.clearData(), i.setData("text/html", l.innerHTML), i.setData("text/plain", a)) : EE(t, l), r && t.dispatch(t.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
};
function SE(t) {
  return t.openStart == 0 && t.openEnd == 0 && t.content.childCount == 1 ? t.content.firstChild : null;
}
function CE(t, e) {
  if (!t.dom.parentNode)
    return;
  let n = t.input.shiftKey || t.state.selection.$from.parent.type.spec.code, o = t.dom.parentNode.appendChild(document.createElement(n ? "textarea" : "div"));
  n || (o.contentEditable = "true"), o.style.cssText = "position: fixed; left: -10000px; top: 10px", o.focus();
  let r = t.input.shiftKey && t.input.lastKeyCode != 45;
  setTimeout(() => {
    t.focus(), o.parentNode && o.parentNode.removeChild(o), n ? Qi(t, o.value, null, r, e) : Qi(t, o.textContent, o.innerHTML, r, e);
  }, 50);
}
function Qi(t, e, n, o, r) {
  let i = cb(t, e, n, o, t.state.selection.$from);
  if (t.someProp("handlePaste", (a) => a(t, r, i || he.empty)))
    return !0;
  if (!i)
    return !1;
  let s = SE(i), l = s ? t.state.tr.replaceSelectionWith(s, o) : t.state.tr.replaceSelection(i);
  return t.dispatch(l.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
}
function vb(t) {
  let e = t.getData("text/plain") || t.getData("Text");
  if (e)
    return e;
  let n = t.getData("text/uri-list");
  return n ? n.replace(/\r?\n/g, " ") : "";
}
Kt.paste = (t, e) => {
  let n = e;
  if (t.composing && !co)
    return;
  let o = Yi ? null : n.clipboardData, r = t.input.shiftKey && t.input.lastKeyCode != 45;
  o && Qi(t, vb(o), o.getData("text/html"), r, n) ? n.preventDefault() : CE(t, n);
};
class xb {
  constructor(e, n, o) {
    this.slice = e, this.move = n, this.node = o;
  }
}
const zE = dn ? "altKey" : "ctrlKey";
function wb(t, e) {
  let n = t.someProp("dragCopies", (o) => !o(e));
  return n ?? !e[zE];
}
qt.dragstart = (t, e) => {
  let n = e, o = t.input.mouseDown;
  if (o && o.done(), !n.dataTransfer)
    return;
  let r = t.state.selection, i = r.empty ? null : t.posAtCoords(Oa(n)), s;
  if (!(i && i.pos >= r.from && i.pos <= (r instanceof ze ? r.to - 1 : r.to))) {
    if (o && o.mightDrag)
      s = ze.create(t.state.doc, o.mightDrag.pos);
    else if (n.target && n.target.nodeType == 1) {
      let u = t.docView.nearestDesc(n.target, !0);
      u && u.node.type.spec.draggable && u != t.docView && (s = ze.create(t.state.doc, u.posBefore));
    }
  }
  let l = (s || t.state.selection).content(), { dom: a, text: c, slice: d } = fu(t, l);
  (!n.dataTransfer.files.length || !Dt || Kg > 120) && n.dataTransfer.clearData(), n.dataTransfer.setData(Yi ? "Text" : "text/html", a.innerHTML), n.dataTransfer.effectAllowed = "copyMove", Yi || n.dataTransfer.setData("text/plain", c), t.dragging = new xb(d, wb(t, n), s);
};
qt.dragend = (t) => {
  let e = t.dragging;
  window.setTimeout(() => {
    t.dragging == e && (t.dragging = null);
  }, 50);
};
Kt.dragover = Kt.dragenter = (t, e) => e.preventDefault();
Kt.drop = (t, e) => {
  let n = e, o = t.dragging;
  if (t.dragging = null, !n.dataTransfer)
    return;
  let r = t.posAtCoords(Oa(n));
  if (!r)
    return;
  let i = t.state.doc.resolve(r.pos), s = o && o.slice;
  s ? t.someProp("transformPasted", (h) => {
    s = h(s, t, !1);
  }) : s = cb(t, vb(n.dataTransfer), Yi ? null : n.dataTransfer.getData("text/html"), !1, i);
  let l = !!(o && wb(t, n));
  if (t.someProp("handleDrop", (h) => h(t, n, s || he.empty, l))) {
    n.preventDefault();
    return;
  }
  if (!s)
    return;
  n.preventDefault();
  let a = s ? Dw(t.state.doc, i.pos, s) : i.pos;
  a == null && (a = i.pos);
  let c = t.state.tr;
  if (l) {
    let { node: h } = o;
    h ? h.replace(c) : c.deleteSelection();
  }
  let d = c.mapping.map(a), u = s.openStart == 0 && s.openEnd == 0 && s.content.childCount == 1, f = c.doc;
  if (u ? c.replaceRangeWith(d, d, s.content.firstChild) : c.replaceRange(d, d, s), c.doc.eq(f))
    return;
  let p = c.doc.resolve(d);
  if (u && ze.isSelectable(s.content.firstChild) && p.nodeAfter && p.nodeAfter.sameMarkup(s.content.firstChild))
    c.setSelection(new ze(p));
  else {
    let h = c.mapping.map(a);
    c.mapping.maps[c.mapping.maps.length - 1].forEach((m, b, v, w) => h = w), c.setSelection(uu(t, p, c.doc.resolve(h)));
  }
  t.focus(), t.dispatch(c.setMeta("uiEvent", "drop"));
};
qt.focus = (t) => {
  t.input.lastFocus = Date.now(), t.focused || (t.domObserver.stop(), t.dom.classList.add("ProseMirror-focused"), t.domObserver.start(), t.focused = !0, setTimeout(() => {
    t.docView && t.hasFocus() && !t.domObserver.currentSelection.eq(t.domSelectionRange()) && fo(t);
  }, 20));
};
qt.blur = (t, e) => {
  let n = e;
  t.focused && (t.domObserver.stop(), t.dom.classList.remove("ProseMirror-focused"), t.domObserver.start(), n.relatedTarget && t.dom.contains(n.relatedTarget) && t.domObserver.currentSelection.clear(), t.focused = !1);
};
qt.beforeinput = (t, e) => {
  if (Dt && co && e.inputType == "deleteContentBackward") {
    t.domObserver.flushSoon();
    let { domChangeCount: o } = t.input;
    setTimeout(() => {
      if (t.input.domChangeCount != o || (t.dom.blur(), t.focus(), t.someProp("handleKeyDown", (i) => i(t, tr(8, "Backspace")))))
        return;
      let { $cursor: r } = t.state.selection;
      r && r.pos > 0 && t.dispatch(t.state.tr.delete(r.pos - 1, r.pos).scrollIntoView());
    }, 50);
  }
};
for (let t in Kt)
  qt[t] = Kt[t];
function Zi(t, e) {
  if (t == e)
    return !0;
  for (let n in t)
    if (t[n] !== e[n])
      return !1;
  for (let n in e)
    if (!(n in t))
      return !1;
  return !0;
}
class Ol {
  constructor(e, n) {
    this.toDOM = e, this.spec = n || br, this.side = this.spec.side || 0;
  }
  map(e, n, o, r) {
    let { pos: i, deleted: s } = e.mapResult(n.from + r, this.side < 0 ? -1 : 1);
    return s ? null : new En(i - o, i - o, this);
  }
  valid() {
    return !0;
  }
  eq(e) {
    return this == e || e instanceof Ol && (this.spec.key && this.spec.key == e.spec.key || this.toDOM == e.toDOM && Zi(this.spec, e.spec));
  }
  destroy(e) {
    this.spec.destroy && this.spec.destroy(e);
  }
}
class Po {
  constructor(e, n) {
    this.attrs = e, this.spec = n || br;
  }
  map(e, n, o, r) {
    let i = e.map(n.from + r, this.spec.inclusiveStart ? -1 : 1) - o, s = e.map(n.to + r, this.spec.inclusiveEnd ? 1 : -1) - o;
    return i >= s ? null : new En(i, s, this);
  }
  valid(e, n) {
    return n.from < n.to;
  }
  eq(e) {
    return this == e || e instanceof Po && Zi(this.attrs, e.attrs) && Zi(this.spec, e.spec);
  }
  static is(e) {
    return e.type instanceof Po;
  }
  destroy() {
  }
}
class gu {
  constructor(e, n) {
    this.attrs = e, this.spec = n || br;
  }
  map(e, n, o, r) {
    let i = e.mapResult(n.from + r, 1);
    if (i.deleted)
      return null;
    let s = e.mapResult(n.to + r, -1);
    return s.deleted || s.pos <= i.pos ? null : new En(i.pos - o, s.pos - o, this);
  }
  valid(e, n) {
    let { index: o, offset: r } = e.content.findIndex(n.from), i;
    return r == n.from && !(i = e.child(o)).isText && r + i.nodeSize == n.to;
  }
  eq(e) {
    return this == e || e instanceof gu && Zi(this.attrs, e.attrs) && Zi(this.spec, e.spec);
  }
  destroy() {
  }
}
class En {
  /**
  @internal
  */
  constructor(e, n, o) {
    this.from = e, this.to = n, this.type = o;
  }
  /**
  @internal
  */
  copy(e, n) {
    return new En(e, n, this.type);
  }
  /**
  @internal
  */
  eq(e, n = 0) {
    return this.type.eq(e.type) && this.from + n == e.from && this.to + n == e.to;
  }
  /**
  @internal
  */
  map(e, n, o) {
    return this.type.map(e, this, n, o);
  }
  /**
  Creates a widget decoration, which is a DOM node that's shown in
  the document at the given position. It is recommended that you
  delay rendering the widget by passing a function that will be
  called when the widget is actually drawn in a view, but you can
  also directly pass a DOM node. `getPos` can be used to find the
  widget's current document position.
  */
  static widget(e, n, o) {
    return new En(e, e, new Ol(n, o));
  }
  /**
  Creates an inline decoration, which adds the given attributes to
  each inline node between `from` and `to`.
  */
  static inline(e, n, o, r) {
    return new En(e, n, new Po(o, r));
  }
  /**
  Creates a node decoration. `from` and `to` should point precisely
  before and after a node in the document. That node, and only that
  node, will receive the given attributes.
  */
  static node(e, n, o, r) {
    return new En(e, n, new gu(o, r));
  }
  /**
  The spec provided when creating this decoration. Can be useful
  if you've stored extra information in that object.
  */
  get spec() {
    return this.type.spec;
  }
  /**
  @internal
  */
  get inline() {
    return this.type instanceof Po;
  }
  /**
  @internal
  */
  get widget() {
    return this.type instanceof Ol;
  }
}
const Rr = [], br = {};
class yt {
  /**
  @internal
  */
  constructor(e, n) {
    this.local = e.length ? e : Rr, this.children = n.length ? n : Rr;
  }
  /**
  Create a set of decorations, using the structure of the given
  document. This will consume (modify) the `decorations` array, so
  you must make a copy if you want need to preserve that.
  */
  static create(e, n) {
    return n.length ? Ml(n, e, 0, br) : _t;
  }
  /**
  Find all decorations in this set which touch the given range
  (including decorations that start or end directly at the
  boundaries) and match the given predicate on their spec. When
  `start` and `end` are omitted, all decorations in the set are
  considered. When `predicate` isn't given, all decorations are
  assumed to match.
  */
  find(e, n, o) {
    let r = [];
    return this.findInner(e ?? 0, n ?? 1e9, r, 0, o), r;
  }
  findInner(e, n, o, r, i) {
    for (let s = 0; s < this.local.length; s++) {
      let l = this.local[s];
      l.from <= n && l.to >= e && (!i || i(l.spec)) && o.push(l.copy(l.from + r, l.to + r));
    }
    for (let s = 0; s < this.children.length; s += 3)
      if (this.children[s] < n && this.children[s + 1] > e) {
        let l = this.children[s] + 1;
        this.children[s + 2].findInner(e - l, n - l, o, r + l, i);
      }
  }
  /**
  Map the set of decorations in response to a change in the
  document.
  */
  map(e, n, o) {
    return this == _t || e.maps.length == 0 ? this : this.mapInner(e, n, 0, 0, o || br);
  }
  /**
  @internal
  */
  mapInner(e, n, o, r, i) {
    let s;
    for (let l = 0; l < this.local.length; l++) {
      let a = this.local[l].map(e, o, r);
      a && a.type.valid(n, a) ? (s || (s = [])).push(a) : i.onRemove && i.onRemove(this.local[l].spec);
    }
    return this.children.length ? TE(this.children, s || [], e, n, o, r, i) : s ? new yt(s.sort(yr), Rr) : _t;
  }
  /**
  Add the given array of decorations to the ones in the set,
  producing a new set. Consumes the `decorations` array. Needs
  access to the current document to create the appropriate tree
  structure.
  */
  add(e, n) {
    return n.length ? this == _t ? yt.create(e, n) : this.addInner(e, n, 0) : this;
  }
  addInner(e, n, o) {
    let r, i = 0;
    e.forEach((l, a) => {
      let c = a + o, d;
      if (d = Eb(n, l, c)) {
        for (r || (r = this.children.slice()); i < r.length && r[i] < a; )
          i += 3;
        r[i] == a ? r[i + 2] = r[i + 2].addInner(l, d, c + 1) : r.splice(i, 0, a, a + l.nodeSize, Ml(d, l, c + 1, br)), i += 3;
      }
    });
    let s = kb(i ? Sb(n) : n, -o);
    for (let l = 0; l < s.length; l++)
      s[l].type.valid(e, s[l]) || s.splice(l--, 1);
    return new yt(s.length ? this.local.concat(s).sort(yr) : this.local, r || this.children);
  }
  /**
  Create a new set that contains the decorations in this set, minus
  the ones in the given array.
  */
  remove(e) {
    return e.length == 0 || this == _t ? this : this.removeInner(e, 0);
  }
  removeInner(e, n) {
    let o = this.children, r = this.local;
    for (let i = 0; i < o.length; i += 3) {
      let s, l = o[i] + n, a = o[i + 1] + n;
      for (let d = 0, u; d < e.length; d++)
        (u = e[d]) && u.from > l && u.to < a && (e[d] = null, (s || (s = [])).push(u));
      if (!s)
        continue;
      o == this.children && (o = this.children.slice());
      let c = o[i + 2].removeInner(s, l + 1);
      c != _t ? o[i + 2] = c : (o.splice(i, 3), i -= 3);
    }
    if (r.length) {
      for (let i = 0, s; i < e.length; i++)
        if (s = e[i])
          for (let l = 0; l < r.length; l++)
            r[l].eq(s, n) && (r == this.local && (r = this.local.slice()), r.splice(l--, 1));
    }
    return o == this.children && r == this.local ? this : r.length || o.length ? new yt(r, o) : _t;
  }
  forChild(e, n) {
    if (this == _t)
      return this;
    if (n.isLeaf)
      return yt.empty;
    let o, r;
    for (let l = 0; l < this.children.length; l += 3)
      if (this.children[l] >= e) {
        this.children[l] == e && (o = this.children[l + 2]);
        break;
      }
    let i = e + 1, s = i + n.content.size;
    for (let l = 0; l < this.local.length; l++) {
      let a = this.local[l];
      if (a.from < s && a.to > i && a.type instanceof Po) {
        let c = Math.max(i, a.from) - i, d = Math.min(s, a.to) - i;
        c < d && (r || (r = [])).push(a.copy(c, d));
      }
    }
    if (r) {
      let l = new yt(r.sort(yr), Rr);
      return o ? new Co([l, o]) : l;
    }
    return o || _t;
  }
  /**
  @internal
  */
  eq(e) {
    if (this == e)
      return !0;
    if (!(e instanceof yt) || this.local.length != e.local.length || this.children.length != e.children.length)
      return !1;
    for (let n = 0; n < this.local.length; n++)
      if (!this.local[n].eq(e.local[n]))
        return !1;
    for (let n = 0; n < this.children.length; n += 3)
      if (this.children[n] != e.children[n] || this.children[n + 1] != e.children[n + 1] || !this.children[n + 2].eq(e.children[n + 2]))
        return !1;
    return !0;
  }
  /**
  @internal
  */
  locals(e) {
    return bu(this.localsInner(e));
  }
  /**
  @internal
  */
  localsInner(e) {
    if (this == _t)
      return Rr;
    if (e.inlineContent || !this.local.some(Po.is))
      return this.local;
    let n = [];
    for (let o = 0; o < this.local.length; o++)
      this.local[o].type instanceof Po || n.push(this.local[o]);
    return n;
  }
  forEachSet(e) {
    e(this);
  }
}
yt.empty = new yt([], []);
yt.removeOverlap = bu;
const _t = yt.empty;
class Co {
  constructor(e) {
    this.members = e;
  }
  map(e, n) {
    const o = this.members.map((r) => r.map(e, n, br));
    return Co.from(o);
  }
  forChild(e, n) {
    if (n.isLeaf)
      return yt.empty;
    let o = [];
    for (let r = 0; r < this.members.length; r++) {
      let i = this.members[r].forChild(e, n);
      i != _t && (i instanceof Co ? o = o.concat(i.members) : o.push(i));
    }
    return Co.from(o);
  }
  eq(e) {
    if (!(e instanceof Co) || e.members.length != this.members.length)
      return !1;
    for (let n = 0; n < this.members.length; n++)
      if (!this.members[n].eq(e.members[n]))
        return !1;
    return !0;
  }
  locals(e) {
    let n, o = !0;
    for (let r = 0; r < this.members.length; r++) {
      let i = this.members[r].localsInner(e);
      if (i.length)
        if (!n)
          n = i;
        else {
          o && (n = n.slice(), o = !1);
          for (let s = 0; s < i.length; s++)
            n.push(i[s]);
        }
    }
    return n ? bu(o ? n : n.sort(yr)) : Rr;
  }
  // Create a group for the given array of decoration sets, or return
  // a single set when possible.
  static from(e) {
    switch (e.length) {
      case 0:
        return _t;
      case 1:
        return e[0];
      default:
        return new Co(e.every((n) => n instanceof yt) ? e : e.reduce((n, o) => n.concat(o instanceof yt ? o : o.members), []));
    }
  }
  forEachSet(e) {
    for (let n = 0; n < this.members.length; n++)
      this.members[n].forEachSet(e);
  }
}
function TE(t, e, n, o, r, i, s) {
  let l = t.slice();
  for (let c = 0, d = i; c < n.maps.length; c++) {
    let u = 0;
    n.maps[c].forEach((f, p, h, m) => {
      let b = m - h - (p - f);
      for (let v = 0; v < l.length; v += 3) {
        let w = l[v + 1];
        if (w < 0 || f > w + d - u)
          continue;
        let C = l[v] + d - u;
        p >= C ? l[v + 1] = f <= C ? -2 : -1 : f >= d && b && (l[v] += b, l[v + 1] += b);
      }
      u += b;
    }), d = n.maps[c].map(d, -1);
  }
  let a = !1;
  for (let c = 0; c < l.length; c += 3)
    if (l[c + 1] < 0) {
      if (l[c + 1] == -2) {
        a = !0, l[c + 1] = -1;
        continue;
      }
      let d = n.map(t[c] + i), u = d - r;
      if (u < 0 || u >= o.content.size) {
        a = !0;
        continue;
      }
      let f = n.map(t[c + 1] + i, -1), p = f - r, { index: h, offset: m } = o.content.findIndex(u), b = o.maybeChild(h);
      if (b && m == u && m + b.nodeSize == p) {
        let v = l[c + 2].mapInner(n, b, d + 1, t[c] + i + 1, s);
        v != _t ? (l[c] = u, l[c + 1] = p, l[c + 2] = v) : (l[c + 1] = -2, a = !0);
      } else
        a = !0;
    }
  if (a) {
    let c = NE(l, t, e, n, r, i, s), d = Ml(c, o, 0, s);
    e = d.local;
    for (let u = 0; u < l.length; u += 3)
      l[u + 1] < 0 && (l.splice(u, 3), u -= 3);
    for (let u = 0, f = 0; u < d.children.length; u += 3) {
      let p = d.children[u];
      for (; f < l.length && l[f] < p; )
        f += 3;
      l.splice(f, 0, d.children[u], d.children[u + 1], d.children[u + 2]);
    }
  }
  return new yt(e.sort(yr), l);
}
function kb(t, e) {
  if (!e || !t.length)
    return t;
  let n = [];
  for (let o = 0; o < t.length; o++) {
    let r = t[o];
    n.push(new En(r.from + e, r.to + e, r.type));
  }
  return n;
}
function NE(t, e, n, o, r, i, s) {
  function l(a, c) {
    for (let d = 0; d < a.local.length; d++) {
      let u = a.local[d].map(o, r, c);
      u ? n.push(u) : s.onRemove && s.onRemove(a.local[d].spec);
    }
    for (let d = 0; d < a.children.length; d += 3)
      l(a.children[d + 2], a.children[d] + c + 1);
  }
  for (let a = 0; a < t.length; a += 3)
    t[a + 1] == -1 && l(t[a + 2], e[a] + i + 1);
  return n;
}
function Eb(t, e, n) {
  if (e.isLeaf)
    return null;
  let o = n + e.nodeSize, r = null;
  for (let i = 0, s; i < t.length; i++)
    (s = t[i]) && s.from > n && s.to < o && ((r || (r = [])).push(s), t[i] = null);
  return r;
}
function Sb(t) {
  let e = [];
  for (let n = 0; n < t.length; n++)
    t[n] != null && e.push(t[n]);
  return e;
}
function Ml(t, e, n, o) {
  let r = [], i = !1;
  e.forEach((l, a) => {
    let c = Eb(t, l, a + n);
    if (c) {
      i = !0;
      let d = Ml(c, l, n + a + 1, o);
      d != _t && r.push(a, a + l.nodeSize, d);
    }
  });
  let s = kb(i ? Sb(t) : t, -n).sort(yr);
  for (let l = 0; l < s.length; l++)
    s[l].type.valid(e, s[l]) || (o.onRemove && o.onRemove(s[l].spec), s.splice(l--, 1));
  return s.length || r.length ? new yt(s, r) : _t;
}
function yr(t, e) {
  return t.from - e.from || t.to - e.to;
}
function bu(t) {
  let e = t;
  for (let n = 0; n < e.length - 1; n++) {
    let o = e[n];
    if (o.from != o.to)
      for (let r = n + 1; r < e.length; r++) {
        let i = e[r];
        if (i.from == o.from) {
          i.to != o.to && (e == t && (e = t.slice()), e[r] = i.copy(i.from, o.to), jp(e, r + 1, i.copy(o.to, i.to)));
          continue;
        } else {
          i.from < o.to && (e == t && (e = t.slice()), e[n] = o.copy(o.from, i.from), jp(e, r, o.copy(i.from, o.to)));
          break;
        }
      }
  }
  return e;
}
function jp(t, e, n) {
  for (; e < t.length && yr(n, t[e]) > 0; )
    e++;
  t.splice(e, 0, n);
}
function pc(t) {
  let e = [];
  return t.someProp("decorations", (n) => {
    let o = n(t.state);
    o && o != _t && e.push(o);
  }), t.cursorWrapper && e.push(yt.create(t.state.doc, [t.cursorWrapper.deco])), Co.from(e);
}
const OE = {
  childList: !0,
  characterData: !0,
  characterDataOldValue: !0,
  attributes: !0,
  attributeOldValue: !0,
  subtree: !0
}, ME = Qt && Do <= 11;
class AE {
  constructor() {
    this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0;
  }
  set(e) {
    this.anchorNode = e.anchorNode, this.anchorOffset = e.anchorOffset, this.focusNode = e.focusNode, this.focusOffset = e.focusOffset;
  }
  clear() {
    this.anchorNode = this.focusNode = null;
  }
  eq(e) {
    return e.anchorNode == this.anchorNode && e.anchorOffset == this.anchorOffset && e.focusNode == this.focusNode && e.focusOffset == this.focusOffset;
  }
}
class _E {
  constructor(e, n) {
    this.view = e, this.handleDOMChange = n, this.queue = [], this.flushingSoon = -1, this.observer = null, this.currentSelection = new AE(), this.onCharData = null, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.observer = window.MutationObserver && new window.MutationObserver((o) => {
      for (let r = 0; r < o.length; r++)
        this.queue.push(o[r]);
      Qt && Do <= 11 && o.some((r) => r.type == "childList" && r.removedNodes.length || r.type == "characterData" && r.oldValue.length > r.target.nodeValue.length) ? this.flushSoon() : this.flush();
    }), ME && (this.onCharData = (o) => {
      this.queue.push({ target: o.target, type: "characterData", oldValue: o.prevValue }), this.flushSoon();
    }), this.onSelectionChange = this.onSelectionChange.bind(this);
  }
  flushSoon() {
    this.flushingSoon < 0 && (this.flushingSoon = window.setTimeout(() => {
      this.flushingSoon = -1, this.flush();
    }, 20));
  }
  forceFlush() {
    this.flushingSoon > -1 && (window.clearTimeout(this.flushingSoon), this.flushingSoon = -1, this.flush());
  }
  start() {
    this.observer && (this.observer.takeRecords(), this.observer.observe(this.view.dom, OE)), this.onCharData && this.view.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.connectSelection();
  }
  stop() {
    if (this.observer) {
      let e = this.observer.takeRecords();
      if (e.length) {
        for (let n = 0; n < e.length; n++)
          this.queue.push(e[n]);
        window.setTimeout(() => this.flush(), 20);
      }
      this.observer.disconnect();
    }
    this.onCharData && this.view.dom.removeEventListener("DOMCharacterDataModified", this.onCharData), this.disconnectSelection();
  }
  connectSelection() {
    this.view.dom.ownerDocument.addEventListener("selectionchange", this.onSelectionChange);
  }
  disconnectSelection() {
    this.view.dom.ownerDocument.removeEventListener("selectionchange", this.onSelectionChange);
  }
  suppressSelectionUpdates() {
    this.suppressingSelectionUpdates = !0, setTimeout(() => this.suppressingSelectionUpdates = !1, 50);
  }
  onSelectionChange() {
    if (Ip(this.view)) {
      if (this.suppressingSelectionUpdates)
        return fo(this.view);
      if (Qt && Do <= 11 && !this.view.state.selection.empty) {
        let e = this.view.domSelectionRange();
        if (e.focusNode && Er(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset))
          return this.flushSoon();
      }
      this.flush();
    }
  }
  setCurSelection() {
    this.currentSelection.set(this.view.domSelectionRange());
  }
  ignoreSelectionChange(e) {
    if (!e.focusNode)
      return !0;
    let n = /* @__PURE__ */ new Set(), o;
    for (let i = e.focusNode; i; i = Jr(i))
      n.add(i);
    for (let i = e.anchorNode; i; i = Jr(i))
      if (n.has(i)) {
        o = i;
        break;
      }
    let r = o && this.view.docView.nearestDesc(o);
    if (r && r.ignoreMutation({
      type: "selection",
      target: o.nodeType == 3 ? o.parentNode : o
    }))
      return this.setCurSelection(), !0;
  }
  pendingRecords() {
    if (this.observer)
      for (let e of this.observer.takeRecords())
        this.queue.push(e);
    return this.queue;
  }
  flush() {
    let { view: e } = this;
    if (!e.docView || this.flushingSoon > -1)
      return;
    let n = this.pendingRecords();
    n.length && (this.queue = []);
    let o = e.domSelectionRange(), r = !this.suppressingSelectionUpdates && !this.currentSelection.eq(o) && Ip(e) && !this.ignoreSelectionChange(o), i = -1, s = -1, l = !1, a = [];
    if (e.editable)
      for (let d = 0; d < n.length; d++) {
        let u = this.registerMutation(n[d], a);
        u && (i = i < 0 ? u.from : Math.min(u.from, i), s = s < 0 ? u.to : Math.max(u.to, s), u.typeOver && (l = !0));
      }
    if (mn && a.length) {
      let d = a.filter((u) => u.nodeName == "BR");
      if (d.length == 2) {
        let [u, f] = d;
        u.parentNode && u.parentNode.parentNode == f.parentNode ? f.remove() : u.remove();
      } else {
        let { focusNode: u } = this.currentSelection;
        for (let f of d) {
          let p = f.parentNode;
          p && p.nodeName == "LI" && (!u || RE(e, u) != p) && f.remove();
        }
      }
    }
    let c = null;
    i < 0 && r && e.input.lastFocus > Date.now() - 200 && Math.max(e.input.lastTouch, e.input.lastClick.time) < Date.now() - 300 && Ta(o) && (c = du(e)) && c.eq(Pe.near(e.state.doc.resolve(0), 1)) ? (e.input.lastFocus = 0, fo(e), this.currentSelection.set(o), e.scrollToSelection()) : (i > -1 || r) && (i > -1 && (e.docView.markDirty(i, s), IE(e)), this.handleDOMChange(i, s, l, a), e.docView && e.docView.dirty ? e.updateState(e.state) : this.currentSelection.eq(o) || fo(e), this.currentSelection.set(o));
  }
  registerMutation(e, n) {
    if (n.indexOf(e.target) > -1)
      return null;
    let o = this.view.docView.nearestDesc(e.target);
    if (e.type == "attributes" && (o == this.view.docView || e.attributeName == "contenteditable" || // Firefox sometimes fires spurious events for null/empty styles
    e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !o || o.ignoreMutation(e))
      return null;
    if (e.type == "childList") {
      for (let d = 0; d < e.addedNodes.length; d++) {
        let u = e.addedNodes[d];
        n.push(u), u.nodeType == 3 && (this.lastChangedTextNode = u);
      }
      if (o.contentDOM && o.contentDOM != o.dom && !o.contentDOM.contains(e.target))
        return { from: o.posBefore, to: o.posAfter };
      let r = e.previousSibling, i = e.nextSibling;
      if (Qt && Do <= 11 && e.addedNodes.length)
        for (let d = 0; d < e.addedNodes.length; d++) {
          let { previousSibling: u, nextSibling: f } = e.addedNodes[d];
          (!u || Array.prototype.indexOf.call(e.addedNodes, u) < 0) && (r = u), (!f || Array.prototype.indexOf.call(e.addedNodes, f) < 0) && (i = f);
        }
      let s = r && r.parentNode == e.target ? Tt(r) + 1 : 0, l = o.localPosFromDOM(e.target, s, -1), a = i && i.parentNode == e.target ? Tt(i) : e.target.childNodes.length, c = o.localPosFromDOM(e.target, a, 1);
      return { from: l, to: c };
    } else return e.type == "attributes" ? { from: o.posAtStart - o.border, to: o.posAtEnd + o.border } : (this.lastChangedTextNode = e.target, {
      from: o.posAtStart,
      to: o.posAtEnd,
      // An event was generated for a text change that didn't change
      // any text. Mark the dom change to fall back to assuming the
      // selection was typed over with an identical value if it can't
      // find another change.
      typeOver: e.target.nodeValue == e.oldValue
    });
  }
}
let Bp = /* @__PURE__ */ new WeakMap(), Hp = !1;
function IE(t) {
  if (!Bp.has(t) && (Bp.set(t, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(t.dom).whiteSpace) !== -1)) {
    if (t.requiresGeckoHackNode = mn, Hp)
      return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), Hp = !0;
  }
}
function Up(t, e) {
  let n = e.startContainer, o = e.startOffset, r = e.endContainer, i = e.endOffset, s = t.domAtPos(t.state.selection.anchor);
  return Er(s.node, s.offset, r, i) && ([n, o, r, i] = [r, i, n, o]), { anchorNode: n, anchorOffset: o, focusNode: r, focusOffset: i };
}
function DE(t, e) {
  if (e.getComposedRanges) {
    let r = e.getComposedRanges(t.root)[0];
    if (r)
      return Up(t, r);
  }
  let n;
  function o(r) {
    r.preventDefault(), r.stopImmediatePropagation(), n = r.getTargetRanges()[0];
  }
  return t.dom.addEventListener("beforeinput", o, !0), document.execCommand("indent"), t.dom.removeEventListener("beforeinput", o, !0), n ? Up(t, n) : null;
}
function RE(t, e) {
  for (let n = e.parentNode; n && n != t.dom; n = n.parentNode) {
    let o = t.docView.nearestDesc(n, !0);
    if (o && o.node.isBlock)
      return n;
  }
  return null;
}
function PE(t, e, n) {
  let { node: o, fromOffset: r, toOffset: i, from: s, to: l } = t.docView.parseRange(e, n), a = t.domSelectionRange(), c, d = a.anchorNode;
  if (d && t.dom.contains(d.nodeType == 1 ? d : d.parentNode) && (c = [{ node: d, offset: a.anchorOffset }], Ta(a) || c.push({ node: a.focusNode, offset: a.focusOffset })), Dt && t.input.lastKeyCode === 8)
    for (let b = i; b > r; b--) {
      let v = o.childNodes[b - 1], w = v.pmViewDesc;
      if (v.nodeName == "BR" && !w) {
        i = b;
        break;
      }
      if (!w || w.size)
        break;
    }
  let u = t.state.doc, f = t.someProp("domParser") || Mi.fromSchema(t.state.schema), p = u.resolve(s), h = null, m = f.parse(o, {
    topNode: p.parent,
    topMatch: p.parent.contentMatchAt(p.index()),
    topOpen: !0,
    from: r,
    to: i,
    preserveWhitespace: p.parent.type.whitespace == "pre" ? "full" : !0,
    findPositions: c,
    ruleFromNode: $E,
    context: p
  });
  if (c && c[0].pos != null) {
    let b = c[0].pos, v = c[1] && c[1].pos;
    v == null && (v = b), h = { anchor: b + s, head: v + s };
  }
  return { doc: m, sel: h, from: s, to: l };
}
function $E(t) {
  let e = t.pmViewDesc;
  if (e)
    return e.parseRule();
  if (t.nodeName == "BR" && t.parentNode) {
    if (Wt && /^(ul|ol)$/i.test(t.parentNode.nodeName)) {
      let n = document.createElement("div");
      return n.appendChild(document.createElement("li")), { skip: n };
    } else if (t.parentNode.lastChild == t || Wt && /^(tr|table)$/i.test(t.parentNode.nodeName))
      return { ignore: !0 };
  } else if (t.nodeName == "IMG" && t.getAttribute("mark-placeholder"))
    return { ignore: !0 };
  return null;
}
const LE = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function VE(t, e, n, o, r) {
  let i = t.input.compositionPendingChanges || (t.composing ? t.input.compositionID : 0);
  if (t.input.compositionPendingChanges = 0, e < 0) {
    let S = t.input.lastSelectionTime > Date.now() - 50 ? t.input.lastSelectionOrigin : null, I = du(t, S);
    if (I && !t.state.selection.eq(I)) {
      if (Dt && co && t.input.lastKeyCode === 13 && Date.now() - 100 < t.input.lastKeyCodeTime && t.someProp("handleKeyDown", (D) => D(t, tr(13, "Enter"))))
        return;
      let _ = t.state.tr.setSelection(I);
      S == "pointer" ? _.setMeta("pointer", !0) : S == "key" && _.scrollIntoView(), i && _.setMeta("composition", i), t.dispatch(_);
    }
    return;
  }
  let s = t.state.doc.resolve(e), l = s.sharedDepth(n);
  e = s.before(l + 1), n = t.state.doc.resolve(n).after(l + 1);
  let a = t.state.selection, c = PE(t, e, n), d = t.state.doc, u = d.slice(c.from, c.to), f, p;
  t.input.lastKeyCode === 8 && Date.now() - 100 < t.input.lastKeyCodeTime ? (f = t.state.selection.to, p = "end") : (f = t.state.selection.from, p = "start"), t.input.lastKeyCode = null;
  let h = BE(u.content, c.doc.content, c.from, f, p);
  if (h && t.input.domChangeCount++, (Xr && t.input.lastIOSEnter > Date.now() - 225 || co) && r.some((S) => S.nodeType == 1 && !LE.test(S.nodeName)) && (!h || h.endA >= h.endB) && t.someProp("handleKeyDown", (S) => S(t, tr(13, "Enter")))) {
    t.input.lastIOSEnter = 0;
    return;
  }
  if (!h)
    if (o && a instanceof Me && !a.empty && a.$head.sameParent(a.$anchor) && !t.composing && !(c.sel && c.sel.anchor != c.sel.head))
      h = { start: a.from, endA: a.to, endB: a.to };
    else {
      if (c.sel) {
        let S = Wp(t, t.state.doc, c.sel);
        if (S && !S.eq(t.state.selection)) {
          let I = t.state.tr.setSelection(S);
          i && I.setMeta("composition", i), t.dispatch(I);
        }
      }
      return;
    }
  t.state.selection.from < t.state.selection.to && h.start == h.endB && t.state.selection instanceof Me && (h.start > t.state.selection.from && h.start <= t.state.selection.from + 2 && t.state.selection.from >= c.from ? h.start = t.state.selection.from : h.endA < t.state.selection.to && h.endA >= t.state.selection.to - 2 && t.state.selection.to <= c.to && (h.endB += t.state.selection.to - h.endA, h.endA = t.state.selection.to)), Qt && Do <= 11 && h.endB == h.start + 1 && h.endA == h.start && h.start > c.from && c.doc.textBetween(h.start - c.from - 1, h.start - c.from + 1) == "  " && (h.start--, h.endA--, h.endB--);
  let m = c.doc.resolveNoCache(h.start - c.from), b = c.doc.resolveNoCache(h.endB - c.from), v = d.resolve(h.start), w = m.sameParent(b) && m.parent.inlineContent && v.end() >= h.endA;
  if ((Xr && t.input.lastIOSEnter > Date.now() - 225 && (!w || r.some((S) => S.nodeName == "DIV" || S.nodeName == "P")) || !w && m.pos < c.doc.content.size && (!m.sameParent(b) || !m.parent.inlineContent) && m.pos < b.pos && !/\S/.test(c.doc.textBetween(m.pos, b.pos, "", ""))) && t.someProp("handleKeyDown", (S) => S(t, tr(13, "Enter")))) {
    t.input.lastIOSEnter = 0;
    return;
  }
  if (t.state.selection.anchor > h.start && jE(d, h.start, h.endA, m, b) && t.someProp("handleKeyDown", (S) => S(t, tr(8, "Backspace")))) {
    co && Dt && t.domObserver.suppressSelectionUpdates();
    return;
  }
  Dt && h.endB == h.start && (t.input.lastChromeDelete = Date.now()), co && !w && m.start() != b.start() && b.parentOffset == 0 && m.depth == b.depth && c.sel && c.sel.anchor == c.sel.head && c.sel.head == h.endA && (h.endB -= 2, b = c.doc.resolveNoCache(h.endB - c.from), setTimeout(() => {
    t.someProp("handleKeyDown", function(S) {
      return S(t, tr(13, "Enter"));
    });
  }, 20));
  let C = h.start, T = h.endA, x = (S) => {
    let I = S || t.state.tr.replace(C, T, c.doc.slice(h.start - c.from, h.endB - c.from));
    if (c.sel) {
      let _ = Wp(t, I.doc, c.sel);
      _ && !(Dt && t.composing && _.empty && (h.start != h.endB || t.input.lastChromeDelete < Date.now() - 100) && (_.head == C || _.head == I.mapping.map(T) - 1) || Qt && _.empty && _.head == C) && I.setSelection(_);
    }
    return i && I.setMeta("composition", i), I.scrollIntoView();
  }, A;
  if (w)
    if (m.pos == b.pos) {
      Qt && Do <= 11 && m.parentOffset == 0 && (t.domObserver.suppressSelectionUpdates(), setTimeout(() => fo(t), 20));
      let S = x(t.state.tr.delete(C, T)), I = d.resolve(h.start).marksAcross(d.resolve(h.endA));
      I && S.ensureMarks(I), t.dispatch(S);
    } else if (
      // Adding or removing a mark
      h.endA == h.endB && (A = FE(m.parent.content.cut(m.parentOffset, b.parentOffset), v.parent.content.cut(v.parentOffset, h.endA - v.start())))
    ) {
      let S = x(t.state.tr);
      A.type == "add" ? S.addMark(C, T, A.mark) : S.removeMark(C, T, A.mark), t.dispatch(S);
    } else if (m.parent.child(m.index()).isText && m.index() == b.index() - (b.textOffset ? 0 : 1)) {
      let S = m.parent.textBetween(m.parentOffset, b.parentOffset), I = () => x(t.state.tr.insertText(S, C, T));
      t.someProp("handleTextInput", (_) => _(t, C, T, S, I)) || t.dispatch(I());
    } else
      t.dispatch(x());
  else
    t.dispatch(x());
}
function Wp(t, e, n) {
  return Math.max(n.anchor, n.head) > e.content.size ? null : uu(t, e.resolve(n.anchor), e.resolve(n.head));
}
function FE(t, e) {
  let n = t.firstChild.marks, o = e.firstChild.marks, r = n, i = o, s, l, a;
  for (let d = 0; d < o.length; d++)
    r = o[d].removeFromSet(r);
  for (let d = 0; d < n.length; d++)
    i = n[d].removeFromSet(i);
  if (r.length == 1 && i.length == 0)
    l = r[0], s = "add", a = (d) => d.mark(l.addToSet(d.marks));
  else if (r.length == 0 && i.length == 1)
    l = i[0], s = "remove", a = (d) => d.mark(l.removeFromSet(d.marks));
  else
    return null;
  let c = [];
  for (let d = 0; d < e.childCount; d++)
    c.push(a(e.child(d)));
  if (ee.from(c).eq(t))
    return { mark: l, type: s };
}
function jE(t, e, n, o, r) {
  if (
    // The content must have shrunk
    n - e <= r.pos - o.pos || // newEnd must point directly at or after the end of the block that newStart points into
    hc(o, !0, !1) < r.pos
  )
    return !1;
  let i = t.resolve(e);
  if (!o.parent.isTextblock) {
    let l = i.nodeAfter;
    return l != null && n == e + l.nodeSize;
  }
  if (i.parentOffset < i.parent.content.size || !i.parent.isTextblock)
    return !1;
  let s = t.resolve(hc(i, !0, !0));
  return !s.parent.isTextblock || s.pos > n || hc(s, !0, !1) < n ? !1 : o.parent.content.cut(o.parentOffset).eq(s.parent.content);
}
function hc(t, e, n) {
  let o = t.depth, r = e ? t.end() : t.pos;
  for (; o > 0 && (e || t.indexAfter(o) == t.node(o).childCount); )
    o--, r++, e = !1;
  if (n) {
    let i = t.node(o).maybeChild(t.indexAfter(o));
    for (; i && !i.isLeaf; )
      i = i.firstChild, r++;
  }
  return r;
}
function BE(t, e, n, o, r) {
  let i = t.findDiffStart(e, n);
  if (i == null)
    return null;
  let { a: s, b: l } = t.findDiffEnd(e, n + t.size, n + e.size);
  if (r == "end") {
    let a = Math.max(0, i - Math.min(s, l));
    o -= s + a - i;
  }
  if (s < i && t.size < e.size) {
    let a = o <= i && o >= s ? i - o : 0;
    i -= a, i && i < e.size && qp(e.textBetween(i - 1, i + 1)) && (i += a ? 1 : -1), l = i + (l - s), s = i;
  } else if (l < i) {
    let a = o <= i && o >= l ? i - o : 0;
    i -= a, i && i < t.size && qp(t.textBetween(i - 1, i + 1)) && (i += a ? 1 : -1), s = i + (s - l), l = i;
  }
  return { start: i, endA: s, endB: l };
}
function qp(t) {
  if (t.length != 2)
    return !1;
  let e = t.charCodeAt(0), n = t.charCodeAt(1);
  return e >= 56320 && e <= 57343 && n >= 55296 && n <= 56319;
}
class Cb {
  /**
  Create a view. `place` may be a DOM node that the editor should
  be appended to, a function that will place it into the document,
  or an object whose `mount` property holds the node to use as the
  document container. If it is `null`, the editor will not be
  added to the document.
  */
  constructor(e, n) {
    this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new lE(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = n, this.state = n.state, this.directPlugins = n.plugins || [], this.directPlugins.forEach(Yp), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = !0)), this.editable = Jp(this), Gp(this), this.nodeViews = Xp(this), this.docView = Tp(this.state.doc, Kp(this), pc(this), this.dom, this), this.domObserver = new _E(this, (o, r, i, s) => VE(this, o, r, i, s)), this.domObserver.start(), aE(this), this.updatePluginViews();
  }
  /**
  Holds `true` when a
  [composition](https://w3c.github.io/uievents/#events-compositionevents)
  is active.
  */
  get composing() {
    return this.input.composing;
  }
  /**
  The view's current [props](https://prosemirror.net/docs/ref/#view.EditorProps).
  */
  get props() {
    if (this._props.state != this.state) {
      let e = this._props;
      this._props = {};
      for (let n in e)
        this._props[n] = e[n];
      this._props.state = this.state;
    }
    return this._props;
  }
  /**
  Update the view's props. Will immediately cause an update to
  the DOM.
  */
  update(e) {
    e.handleDOMEvents != this._props.handleDOMEvents && md(this);
    let n = this._props;
    this._props = e, e.plugins && (e.plugins.forEach(Yp), this.directPlugins = e.plugins), this.updateStateInner(e.state, n);
  }
  /**
  Update the view by updating existing props object with the object
  given as argument. Equivalent to `view.update(Object.assign({},
  view.props, props))`.
  */
  setProps(e) {
    let n = {};
    for (let o in this._props)
      n[o] = this._props[o];
    n.state = this.state;
    for (let o in e)
      n[o] = e[o];
    this.update(n);
  }
  /**
  Update the editor's `state` prop, without touching any of the
  other props.
  */
  updateState(e) {
    this.updateStateInner(e, this._props);
  }
  updateStateInner(e, n) {
    var o;
    let r = this.state, i = !1, s = !1;
    e.storedMarks && this.composing && (yb(this), s = !0), this.state = e;
    let l = r.plugins != e.plugins || this._props.plugins != n.plugins;
    if (l || this._props.plugins != n.plugins || this._props.nodeViews != n.nodeViews) {
      let p = Xp(this);
      UE(p, this.nodeViews) && (this.nodeViews = p, i = !0);
    }
    (l || n.handleDOMEvents != this._props.handleDOMEvents) && md(this), this.editable = Jp(this), Gp(this);
    let a = pc(this), c = Kp(this), d = r.plugins != e.plugins && !r.doc.eq(e.doc) ? "reset" : e.scrollToSelection > r.scrollToSelection ? "to selection" : "preserve", u = i || !this.docView.matchesNode(e.doc, c, a);
    (u || !e.selection.eq(r.selection)) && (s = !0);
    let f = d == "preserve" && s && this.dom.style.overflowAnchor == null && kk(this);
    if (s) {
      this.domObserver.stop();
      let p = u && (Qt || Dt) && !this.composing && !r.selection.empty && !e.selection.empty && HE(r.selection, e.selection);
      if (u) {
        let h = Dt ? this.trackWrites = this.domSelectionRange().focusNode : null;
        this.composing && (this.input.compositionNode = wE(this)), (i || !this.docView.update(e.doc, c, a, this)) && (this.docView.updateOuterDeco(c), this.docView.destroy(), this.docView = Tp(e.doc, c, a, this.dom, this)), h && !this.trackWrites && (p = !0);
      }
      p || !(this.input.mouseDown && this.domObserver.currentSelection.eq(this.domSelectionRange()) && qk(this)) ? fo(this, p) : (sb(this, e.selection), this.domObserver.setCurSelection()), this.domObserver.start();
    }
    this.updatePluginViews(r), !((o = this.dragging) === null || o === void 0) && o.node && !r.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, r), d == "reset" ? this.dom.scrollTop = 0 : d == "to selection" ? this.scrollToSelection() : f && Ek(f);
  }
  /**
  @internal
  */
  scrollToSelection() {
    let e = this.domSelectionRange().focusNode;
    if (!(!e || !this.dom.contains(e.nodeType == 1 ? e : e.parentNode))) {
      if (!this.someProp("handleScrollToSelection", (n) => n(this))) if (this.state.selection instanceof ze) {
        let n = this.docView.domAfterPos(this.state.selection.from);
        n.nodeType == 1 && wp(this, n.getBoundingClientRect(), e);
      } else
        wp(this, this.coordsAtPos(this.state.selection.head, 1), e);
    }
  }
  destroyPluginViews() {
    let e;
    for (; e = this.pluginViews.pop(); )
      e.destroy && e.destroy();
  }
  updatePluginViews(e) {
    if (!e || e.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) {
      this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews();
      for (let n = 0; n < this.directPlugins.length; n++) {
        let o = this.directPlugins[n];
        o.spec.view && this.pluginViews.push(o.spec.view(this));
      }
      for (let n = 0; n < this.state.plugins.length; n++) {
        let o = this.state.plugins[n];
        o.spec.view && this.pluginViews.push(o.spec.view(this));
      }
    } else
      for (let n = 0; n < this.pluginViews.length; n++) {
        let o = this.pluginViews[n];
        o.update && o.update(this, e);
      }
  }
  updateDraggedNode(e, n) {
    let o = e.node, r = -1;
    if (this.state.doc.nodeAt(o.from) == o.node)
      r = o.from;
    else {
      let i = o.from + (this.state.doc.content.size - n.doc.content.size);
      (i > 0 && this.state.doc.nodeAt(i)) == o.node && (r = i);
    }
    this.dragging = new xb(e.slice, e.move, r < 0 ? void 0 : ze.create(this.state.doc, r));
  }
  someProp(e, n) {
    let o = this._props && this._props[e], r;
    if (o != null && (r = n ? n(o) : o))
      return r;
    for (let s = 0; s < this.directPlugins.length; s++) {
      let l = this.directPlugins[s].props[e];
      if (l != null && (r = n ? n(l) : l))
        return r;
    }
    let i = this.state.plugins;
    if (i)
      for (let s = 0; s < i.length; s++) {
        let l = i[s].props[e];
        if (l != null && (r = n ? n(l) : l))
          return r;
      }
  }
  /**
  Query whether the view has focus.
  */
  hasFocus() {
    if (Qt) {
      let e = this.root.activeElement;
      if (e == this.dom)
        return !0;
      if (!e || !this.dom.contains(e))
        return !1;
      for (; e && this.dom != e && this.dom.contains(e); ) {
        if (e.contentEditable == "false")
          return !1;
        e = e.parentElement;
      }
      return !0;
    }
    return this.root.activeElement == this.dom;
  }
  /**
  Focus the editor.
  */
  focus() {
    this.domObserver.stop(), this.editable && Sk(this.dom), fo(this), this.domObserver.start();
  }
  /**
  Get the document root in which the editor exists. This will
  usually be the top-level `document`, but might be a [shadow
  DOM](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Shadow_DOM)
  root if the editor is inside one.
  */
  get root() {
    let e = this._root;
    if (e == null) {
      for (let n = this.dom.parentNode; n; n = n.parentNode)
        if (n.nodeType == 9 || n.nodeType == 11 && n.host)
          return n.getSelection || (Object.getPrototypeOf(n).getSelection = () => n.ownerDocument.getSelection()), this._root = n;
    }
    return e || document;
  }
  /**
  When an existing editor view is moved to a new document or
  shadow tree, call this to make it recompute its root.
  */
  updateRoot() {
    this._root = null;
  }
  /**
  Given a pair of viewport coordinates, return the document
  position that corresponds to them. May return null if the given
  coordinates aren't inside of the editor. When an object is
  returned, its `pos` property is the position nearest to the
  coordinates, and its `inside` property holds the position of the
  inner node that the position falls inside of, or -1 if it is at
  the top level, not in any node.
  */
  posAtCoords(e) {
    return Ok(this, e);
  }
  /**
  Returns the viewport rectangle at a given document position.
  `left` and `right` will be the same number, as this returns a
  flat cursor-ish rectangle. If the position is between two things
  that aren't directly adjacent, `side` determines which element
  is used. When < 0, the element before the position is used,
  otherwise the element after.
  */
  coordsAtPos(e, n = 1) {
    return Qg(this, e, n);
  }
  /**
  Find the DOM position that corresponds to the given document
  position. When `side` is negative, find the position as close as
  possible to the content before the position. When positive,
  prefer positions close to the content after the position. When
  zero, prefer as shallow a position as possible.
  
  Note that you should **not** mutate the editor's internal DOM,
  only inspect it (and even that is usually not necessary).
  */
  domAtPos(e, n = 0) {
    return this.docView.domFromPos(e, n);
  }
  /**
  Find the DOM node that represents the document node after the
  given position. May return `null` when the position doesn't point
  in front of a node or if the node is inside an opaque node view.
  
  This is intended to be able to call things like
  `getBoundingClientRect` on that DOM node. Do **not** mutate the
  editor DOM directly, or add styling this way, since that will be
  immediately overriden by the editor as it redraws the node.
  */
  nodeDOM(e) {
    let n = this.docView.descAt(e);
    return n ? n.nodeDOM : null;
  }
  /**
  Find the document position that corresponds to a given DOM
  position. (Whenever possible, it is preferable to inspect the
  document structure directly, rather than poking around in the
  DOM, but sometimes—for example when interpreting an event
  target—you don't have a choice.)
  
  The `bias` parameter can be used to influence which side of a DOM
  node to use when the position is inside a leaf node.
  */
  posAtDOM(e, n, o = -1) {
    let r = this.docView.posFromDOM(e, n, o);
    if (r == null)
      throw new RangeError("DOM position not inside the editor");
    return r;
  }
  /**
  Find out whether the selection is at the end of a textblock when
  moving in a given direction. When, for example, given `"left"`,
  it will return true if moving left from the current cursor
  position would leave that position's parent textblock. Will apply
  to the view's current state by default, but it is possible to
  pass a different state.
  */
  endOfTextblock(e, n) {
    return Dk(this, n || this.state, e);
  }
  /**
  Run the editor's paste logic with the given HTML string. The
  `event`, if given, will be passed to the
  [`handlePaste`](https://prosemirror.net/docs/ref/#view.EditorProps.handlePaste) hook.
  */
  pasteHTML(e, n) {
    return Qi(this, "", e, !1, n || new ClipboardEvent("paste"));
  }
  /**
  Run the editor's paste logic with the given plain-text input.
  */
  pasteText(e, n) {
    return Qi(this, e, null, !0, n || new ClipboardEvent("paste"));
  }
  /**
  Serialize the given slice as it would be if it was copied from
  this editor. Returns a DOM element that contains a
  representation of the slice as its children, a textual
  representation, and the transformed slice (which can be
  different from the given input due to hooks like
  [`transformCopied`](https://prosemirror.net/docs/ref/#view.EditorProps.transformCopied)).
  */
  serializeForClipboard(e) {
    return fu(this, e);
  }
  /**
  Removes the editor from the DOM and destroys all [node
  views](https://prosemirror.net/docs/ref/#view.NodeView).
  */
  destroy() {
    this.docView && (cE(this), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], pc(this), this), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, uk());
  }
  /**
  This is true when the view has been
  [destroyed](https://prosemirror.net/docs/ref/#view.EditorView.destroy) (and thus should not be
  used anymore).
  */
  get isDestroyed() {
    return this.docView == null;
  }
  /**
  Used for testing.
  */
  dispatchEvent(e) {
    return uE(this, e);
  }
  /**
  @internal
  */
  domSelectionRange() {
    let e = this.domSelection();
    return e ? Wt && this.root.nodeType === 11 && gk(this.dom.ownerDocument) == this.dom && DE(this, e) || e : { focusNode: null, focusOffset: 0, anchorNode: null, anchorOffset: 0 };
  }
  /**
  @internal
  */
  domSelection() {
    return this.root.getSelection();
  }
}
Cb.prototype.dispatch = function(t) {
  let e = this._props.dispatchTransaction;
  e ? e.call(this, t) : this.updateState(this.state.apply(t));
};
function Kp(t) {
  let e = /* @__PURE__ */ Object.create(null);
  return e.class = "ProseMirror", e.contenteditable = String(t.editable), t.someProp("attributes", (n) => {
    if (typeof n == "function" && (n = n(t.state)), n)
      for (let o in n)
        o == "class" ? e.class += " " + n[o] : o == "style" ? e.style = (e.style ? e.style + ";" : "") + n[o] : !e[o] && o != "contenteditable" && o != "nodeName" && (e[o] = String(n[o]));
  }), e.translate || (e.translate = "no"), [En.node(0, t.state.doc.content.size, e)];
}
function Gp(t) {
  if (t.markCursor) {
    let e = document.createElement("img");
    e.className = "ProseMirror-separator", e.setAttribute("mark-placeholder", "true"), e.setAttribute("alt", ""), t.cursorWrapper = { dom: e, deco: En.widget(t.state.selection.from, e, { raw: !0, marks: t.markCursor }) };
  } else
    t.cursorWrapper = null;
}
function Jp(t) {
  return !t.someProp("editable", (e) => e(t.state) === !1);
}
function HE(t, e) {
  let n = Math.min(t.$anchor.sharedDepth(t.head), e.$anchor.sharedDepth(e.head));
  return t.$anchor.start(n) != e.$anchor.start(n);
}
function Xp(t) {
  let e = /* @__PURE__ */ Object.create(null);
  function n(o) {
    for (let r in o)
      Object.prototype.hasOwnProperty.call(e, r) || (e[r] = o[r]);
  }
  return t.someProp("nodeViews", n), t.someProp("markViews", n), e;
}
function UE(t, e) {
  let n = 0, o = 0;
  for (let r in t) {
    if (t[r] != e[r])
      return !0;
    n++;
  }
  for (let r in e)
    o++;
  return n != o;
}
function Yp(t) {
  if (t.spec.state || t.spec.filterTransaction || t.spec.appendTransaction)
    throw new RangeError("Plugins passed directly to the view must not have a state component");
}
var jo = {
  8: "Backspace",
  9: "Tab",
  10: "Enter",
  12: "NumLock",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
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
  44: "PrintScreen",
  45: "Insert",
  46: "Delete",
  59: ";",
  61: "=",
  91: "Meta",
  92: "Meta",
  106: "*",
  107: "+",
  108: ",",
  109: "-",
  110: ".",
  111: "/",
  144: "NumLock",
  145: "ScrollLock",
  160: "Shift",
  161: "Shift",
  162: "Control",
  163: "Control",
  164: "Alt",
  165: "Alt",
  173: "-",
  186: ";",
  187: "=",
  188: ",",
  189: "-",
  190: ".",
  191: "/",
  192: "`",
  219: "[",
  220: "\\",
  221: "]",
  222: "'"
}, Al = {
  48: ")",
  49: "!",
  50: "@",
  51: "#",
  52: "$",
  53: "%",
  54: "^",
  55: "&",
  56: "*",
  57: "(",
  59: ":",
  61: "+",
  173: "_",
  186: ":",
  187: "+",
  188: "<",
  189: "_",
  190: ">",
  191: "?",
  192: "~",
  219: "{",
  220: "|",
  221: "}",
  222: '"'
}, WE = typeof navigator < "u" && /Mac/.test(navigator.platform), qE = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (var Nt = 0; Nt < 10; Nt++) jo[48 + Nt] = jo[96 + Nt] = String(Nt);
for (var Nt = 1; Nt <= 24; Nt++) jo[Nt + 111] = "F" + Nt;
for (var Nt = 65; Nt <= 90; Nt++)
  jo[Nt] = String.fromCharCode(Nt + 32), Al[Nt] = String.fromCharCode(Nt);
for (var mc in jo) Al.hasOwnProperty(mc) || (Al[mc] = jo[mc]);
function KE(t) {
  var e = WE && t.metaKey && t.shiftKey && !t.ctrlKey && !t.altKey || qE && t.shiftKey && t.key && t.key.length == 1 || t.key == "Unidentified", n = !e && t.key || (t.shiftKey ? Al : jo)[t.keyCode] || t.key || "Unidentified";
  return n == "Esc" && (n = "Escape"), n == "Del" && (n = "Delete"), n == "Left" && (n = "ArrowLeft"), n == "Up" && (n = "ArrowUp"), n == "Right" && (n = "ArrowRight"), n == "Down" && (n = "ArrowDown"), n;
}
const GE = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), JE = typeof navigator < "u" && /Win/.test(navigator.platform);
function XE(t) {
  let e = t.split(/-(?!$)/), n = e[e.length - 1];
  n == "Space" && (n = " ");
  let o, r, i, s;
  for (let l = 0; l < e.length - 1; l++) {
    let a = e[l];
    if (/^(cmd|meta|m)$/i.test(a))
      s = !0;
    else if (/^a(lt)?$/i.test(a))
      o = !0;
    else if (/^(c|ctrl|control)$/i.test(a))
      r = !0;
    else if (/^s(hift)?$/i.test(a))
      i = !0;
    else if (/^mod$/i.test(a))
      GE ? s = !0 : r = !0;
    else
      throw new Error("Unrecognized modifier name: " + a);
  }
  return o && (n = "Alt-" + n), r && (n = "Ctrl-" + n), s && (n = "Meta-" + n), i && (n = "Shift-" + n), n;
}
function YE(t) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let n in t)
    e[XE(n)] = t[n];
  return e;
}
function gc(t, e, n = !0) {
  return e.altKey && (t = "Alt-" + t), e.ctrlKey && (t = "Ctrl-" + t), e.metaKey && (t = "Meta-" + t), n && e.shiftKey && (t = "Shift-" + t), t;
}
function QE(t) {
  return new sn({ props: { handleKeyDown: ZE(t) } });
}
function ZE(t) {
  let e = YE(t);
  return function(n, o) {
    let r = KE(o), i, s = e[gc(r, o)];
    if (s && s(n.state, n.dispatch, n))
      return !0;
    if (r.length == 1 && r != " ") {
      if (o.shiftKey) {
        let l = e[gc(r, o, !1)];
        if (l && l(n.state, n.dispatch, n))
          return !0;
      }
      if ((o.altKey || o.metaKey || o.ctrlKey) && // Ctrl-Alt may be used for AltGr on Windows
      !(JE && o.ctrlKey && o.altKey) && (i = jo[o.keyCode]) && i != r) {
        let l = e[gc(i, o)];
        if (l && l(n.state, n.dispatch, n))
          return !0;
      }
    }
    return !1;
  };
}
var eS = Object.defineProperty, yu = (t, e) => {
  for (var n in e)
    eS(t, n, { get: e[n], enumerable: !0 });
};
function Ma(t) {
  const { state: e, transaction: n } = t;
  let { selection: o } = n, { doc: r } = n, { storedMarks: i } = n;
  return {
    ...e,
    apply: e.apply.bind(e),
    applyTransaction: e.applyTransaction.bind(e),
    plugins: e.plugins,
    schema: e.schema,
    reconfigure: e.reconfigure.bind(e),
    toJSON: e.toJSON.bind(e),
    get storedMarks() {
      return i;
    },
    get selection() {
      return o;
    },
    get doc() {
      return r;
    },
    get tr() {
      return o = n.selection, r = n.doc, i = n.storedMarks, n;
    }
  };
}
var Aa = class {
  constructor(t) {
    this.editor = t.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = t.state;
  }
  get hasCustomState() {
    return !!this.customState;
  }
  get state() {
    return this.customState || this.editor.state;
  }
  get commands() {
    const { rawCommands: t, editor: e, state: n } = this, { view: o } = e, { tr: r } = n, i = this.buildProps(r);
    return Object.fromEntries(
      Object.entries(t).map(([s, l]) => [s, (...c) => {
        const d = l(...c)(i);
        return !r.getMeta("preventDispatch") && !this.hasCustomState && o.dispatch(r), d;
      }])
    );
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(t, e = !0) {
    const { rawCommands: n, editor: o, state: r } = this, { view: i } = o, s = [], l = !!t, a = t || r.tr, c = () => (!l && e && !a.getMeta("preventDispatch") && !this.hasCustomState && i.dispatch(a), s.every((u) => u === !0)), d = {
      ...Object.fromEntries(
        Object.entries(n).map(([u, f]) => [u, (...h) => {
          const m = this.buildProps(a, e), b = f(...h)(m);
          return s.push(b), d;
        }])
      ),
      run: c
    };
    return d;
  }
  createCan(t) {
    const { rawCommands: e, state: n } = this, o = !1, r = t || n.tr, i = this.buildProps(r, o);
    return {
      ...Object.fromEntries(
        Object.entries(e).map(([l, a]) => [l, (...c) => a(...c)({ ...i, dispatch: void 0 })])
      ),
      chain: () => this.createChain(r, o)
    };
  }
  buildProps(t, e = !0) {
    const { rawCommands: n, editor: o, state: r } = this, { view: i } = o, s = {
      tr: t,
      editor: o,
      view: i,
      state: Ma({
        state: r,
        transaction: t
      }),
      dispatch: e ? () => {
      } : void 0,
      chain: () => this.createChain(t, e),
      can: () => this.createCan(t),
      get commands() {
        return Object.fromEntries(
          Object.entries(n).map(([l, a]) => [l, (...c) => a(...c)(s)])
        );
      }
    };
    return s;
  }
}, zb = {};
yu(zb, {
  blur: () => tS,
  clearContent: () => nS,
  clearNodes: () => oS,
  command: () => rS,
  createParagraphNear: () => iS,
  cut: () => sS,
  deleteCurrentNode: () => lS,
  deleteNode: () => aS,
  deleteRange: () => cS,
  deleteSelection: () => dS,
  enter: () => uS,
  exitCode: () => fS,
  extendMarkRange: () => pS,
  first: () => hS,
  focus: () => gS,
  forEach: () => bS,
  insertContent: () => yS,
  insertContentAt: () => wS,
  joinBackward: () => SS,
  joinDown: () => ES,
  joinForward: () => CS,
  joinItemBackward: () => zS,
  joinItemForward: () => TS,
  joinTextblockBackward: () => NS,
  joinTextblockForward: () => OS,
  joinUp: () => kS,
  keyboardShortcut: () => AS,
  lift: () => _S,
  liftEmptyBlock: () => IS,
  liftListItem: () => DS,
  newlineInCode: () => RS,
  resetAttributes: () => PS,
  scrollIntoView: () => $S,
  selectAll: () => LS,
  selectNodeBackward: () => VS,
  selectNodeForward: () => FS,
  selectParentNode: () => jS,
  selectTextblockEnd: () => BS,
  selectTextblockStart: () => HS,
  setContent: () => US,
  setMark: () => aC,
  setMeta: () => cC,
  setNode: () => dC,
  setNodeSelection: () => uC,
  setTextSelection: () => fC,
  sinkListItem: () => pC,
  splitBlock: () => hC,
  splitListItem: () => mC,
  toggleList: () => gC,
  toggleMark: () => bC,
  toggleNode: () => yC,
  toggleWrap: () => vC,
  undoInputRule: () => xC,
  unsetAllMarks: () => wC,
  unsetMark: () => kC,
  updateAttributes: () => EC,
  wrapIn: () => SC,
  wrapInList: () => CC
});
var tS = () => ({ editor: t, view: e }) => (requestAnimationFrame(() => {
  var n;
  t.isDestroyed || (e.dom.blur(), (n = window == null ? void 0 : window.getSelection()) == null || n.removeAllRanges());
}), !0), nS = (t = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: t }), oS = () => ({ state: t, tr: e, dispatch: n }) => {
  const { selection: o } = e, { ranges: r } = o;
  return n && r.forEach(({ $from: i, $to: s }) => {
    t.doc.nodesBetween(i.pos, s.pos, (l, a) => {
      if (l.type.isText)
        return;
      const { doc: c, mapping: d } = e, u = c.resolve(d.map(a)), f = c.resolve(d.map(a + l.nodeSize)), p = u.blockRange(f);
      if (!p)
        return;
      const h = ni(p);
      if (l.type.isTextblock) {
        const { defaultType: m } = u.parent.contentMatchAt(u.index());
        e.setNodeMarkup(p.start, m);
      }
      (h || h === 0) && e.lift(p, h);
    });
  }), !0;
}, rS = (t) => (e) => t(e), iS = () => ({ state: t, dispatch: e }) => Bg(t, e), sS = (t, e) => ({ editor: n, tr: o }) => {
  const { state: r } = n, i = r.doc.slice(t.from, t.to);
  o.deleteRange(t.from, t.to);
  const s = o.mapping.map(e);
  return o.insert(s, i.content), o.setSelection(new Me(o.doc.resolve(Math.max(s - 1, 0)))), !0;
}, lS = () => ({ tr: t, dispatch: e }) => {
  const { selection: n } = t, o = n.$anchor.node();
  if (o.content.size > 0)
    return !1;
  const r = t.selection.$anchor;
  for (let i = r.depth; i > 0; i -= 1)
    if (r.node(i).type === o.type) {
      if (e) {
        const l = r.before(i), a = r.after(i);
        t.delete(l, a).scrollIntoView();
      }
      return !0;
    }
  return !1;
};
function pt(t, e) {
  if (typeof t == "string") {
    if (!e.nodes[t])
      throw Error(`There is no node type named '${t}'. Maybe you forgot to add the extension?`);
    return e.nodes[t];
  }
  return t;
}
var aS = (t) => ({ tr: e, state: n, dispatch: o }) => {
  const r = pt(t, n.schema), i = e.selection.$anchor;
  for (let s = i.depth; s > 0; s -= 1)
    if (i.node(s).type === r) {
      if (o) {
        const a = i.before(s), c = i.after(s);
        e.delete(a, c).scrollIntoView();
      }
      return !0;
    }
  return !1;
}, cS = (t) => ({ tr: e, dispatch: n }) => {
  const { from: o, to: r } = t;
  return n && e.delete(o, r), !0;
}, dS = () => ({ state: t, dispatch: e }) => ru(t, e), uS = () => ({ commands: t }) => t.keyboardShortcut("Enter"), fS = () => ({ state: t, dispatch: e }) => Xw(t, e);
function vu(t) {
  return Object.prototype.toString.call(t) === "[object RegExp]";
}
function _l(t, e, n = { strict: !0 }) {
  const o = Object.keys(e);
  return o.length ? o.every((r) => n.strict ? e[r] === t[r] : vu(e[r]) ? e[r].test(t[r]) : e[r] === t[r]) : !0;
}
function Tb(t, e, n = {}) {
  return t.find((o) => o.type === e && _l(
    // Only check equality for the attributes that are provided
    Object.fromEntries(Object.keys(n).map((r) => [r, o.attrs[r]])),
    n
  ));
}
function Qp(t, e, n = {}) {
  return !!Tb(t, e, n);
}
function xu(t, e, n) {
  var o;
  if (!t || !e)
    return;
  let r = t.parent.childAfter(t.parentOffset);
  if ((!r.node || !r.node.marks.some((d) => d.type === e)) && (r = t.parent.childBefore(t.parentOffset)), !r.node || !r.node.marks.some((d) => d.type === e) || (n = n || ((o = r.node.marks[0]) == null ? void 0 : o.attrs), !Tb([...r.node.marks], e, n)))
    return;
  let s = r.index, l = t.start() + r.offset, a = s + 1, c = l + r.node.nodeSize;
  for (; s > 0 && Qp([...t.parent.child(s - 1).marks], e, n); )
    s -= 1, l -= t.parent.child(s).nodeSize;
  for (; a < t.parent.childCount && Qp([...t.parent.child(a).marks], e, n); )
    c += t.parent.child(a).nodeSize, a += 1;
  return {
    from: l,
    to: c
  };
}
function mo(t, e) {
  if (typeof t == "string") {
    if (!e.marks[t])
      throw Error(`There is no mark type named '${t}'. Maybe you forgot to add the extension?`);
    return e.marks[t];
  }
  return t;
}
var pS = (t, e = {}) => ({ tr: n, state: o, dispatch: r }) => {
  const i = mo(t, o.schema), { doc: s, selection: l } = n, { $from: a, from: c, to: d } = l;
  if (r) {
    const u = xu(a, i, e);
    if (u && u.from <= c && u.to >= d) {
      const f = Me.create(s, u.from, u.to);
      n.setSelection(f);
    }
  }
  return !0;
}, hS = (t) => (e) => {
  const n = typeof t == "function" ? t(e) : t;
  for (let o = 0; o < n.length; o += 1)
    if (n[o](e))
      return !0;
  return !1;
};
function Nb(t) {
  return t instanceof Me;
}
function ir(t = 0, e = 0, n = 0) {
  return Math.min(Math.max(t, e), n);
}
function Ob(t, e = null) {
  if (!e)
    return null;
  const n = Pe.atStart(t), o = Pe.atEnd(t);
  if (e === "start" || e === !0)
    return n;
  if (e === "end")
    return o;
  const r = n.from, i = o.to;
  return e === "all" ? Me.create(t, ir(0, r, i), ir(t.content.size, r, i)) : Me.create(t, ir(e, r, i), ir(e, r, i));
}
function mS() {
  return navigator.platform === "Android" || /android/i.test(navigator.userAgent);
}
function wu() {
  return ["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(navigator.platform) || // iPad on iOS 13 detection
  navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
var gS = (t = null, e = {}) => ({ editor: n, view: o, tr: r, dispatch: i }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (wu() || mS()) && o.dom.focus(), requestAnimationFrame(() => {
      n.isDestroyed || (o.focus(), e != null && e.scrollIntoView && n.commands.scrollIntoView());
    });
  };
  if (o.hasFocus() && t === null || t === !1)
    return !0;
  if (i && t === null && !Nb(n.state.selection))
    return s(), !0;
  const l = Ob(r.doc, t) || n.state.selection, a = n.state.selection.eq(l);
  return i && (a || r.setSelection(l), a && r.storedMarks && r.setStoredMarks(r.storedMarks), s()), !0;
}, bS = (t, e) => (n) => t.every((o, r) => e(o, { ...n, index: r })), yS = (t, e) => ({ tr: n, commands: o }) => o.insertContentAt({ from: n.selection.from, to: n.selection.to }, t, e), Mb = (t) => {
  const e = t.childNodes;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const o = e[n];
    o.nodeType === 3 && o.nodeValue && /^(\n\s\s|\n)$/.test(o.nodeValue) ? t.removeChild(o) : o.nodeType === 1 && Mb(o);
  }
  return t;
};
function Is(t) {
  if (typeof window > "u")
    throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${t}</body>`, n = new window.DOMParser().parseFromString(e, "text/html").body;
  return Mb(n);
}
function es(t, e, n) {
  if (t instanceof Io || t instanceof ee)
    return t;
  n = {
    slice: !0,
    parseOptions: {},
    ...n
  };
  const o = typeof t == "object" && t !== null, r = typeof t == "string";
  if (o)
    try {
      if (Array.isArray(t) && t.length > 0)
        return ee.fromArray(t.map((l) => e.nodeFromJSON(l)));
      const s = e.nodeFromJSON(t);
      return n.errorOnInvalidContent && s.check(), s;
    } catch (i) {
      if (n.errorOnInvalidContent)
        throw new Error("[tiptap error]: Invalid JSON content", { cause: i });
      return console.warn("[tiptap warn]: Invalid content.", "Passed value:", t, "Error:", i), es("", e, n);
    }
  if (r) {
    if (n.errorOnInvalidContent) {
      let s = !1, l = "";
      const a = new gg({
        topNode: e.spec.topNode,
        marks: e.spec.marks,
        // Prosemirror's schemas are executed such that: the last to execute, matches last
        // This means that we can add a catch-all node at the end of the schema to catch any content that we don't know how to handle
        nodes: e.spec.nodes.append({
          __tiptap__private__unknown__catch__all__node: {
            content: "inline*",
            group: "block",
            parseDOM: [
              {
                tag: "*",
                getAttrs: (c) => (s = !0, l = typeof c == "string" ? c : c.outerHTML, null)
              }
            ]
          }
        })
      });
      if (n.slice ? Mi.fromSchema(a).parseSlice(Is(t), n.parseOptions) : Mi.fromSchema(a).parse(Is(t), n.parseOptions), n.errorOnInvalidContent && s)
        throw new Error("[tiptap error]: Invalid HTML content", {
          cause: new Error(`Invalid element found: ${l}`)
        });
    }
    const i = Mi.fromSchema(e);
    return n.slice ? i.parseSlice(Is(t), n.parseOptions).content : i.parse(Is(t), n.parseOptions);
  }
  return es("", e, n);
}
function vS(t, e, n) {
  const o = t.steps.length - 1;
  if (o < e)
    return;
  const r = t.steps[o];
  if (!(r instanceof xt || r instanceof wt))
    return;
  const i = t.mapping.maps[o];
  let s = 0;
  i.forEach((l, a, c, d) => {
    s === 0 && (s = d);
  }), t.setSelection(Pe.near(t.doc.resolve(s), n));
}
var xS = (t) => !("type" in t), wS = (t, e, n) => ({ tr: o, dispatch: r, editor: i }) => {
  var s;
  if (r) {
    n = {
      parseOptions: i.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...n
    };
    let l;
    const a = (b) => {
      i.emit("contentError", {
        editor: i,
        error: b,
        disableCollaboration: () => {
          "collaboration" in i.storage && typeof i.storage.collaboration == "object" && i.storage.collaboration && (i.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...n.parseOptions
    };
    if (!n.errorOnInvalidContent && !i.options.enableContentCheck && i.options.emitContentError)
      try {
        es(e, i.schema, {
          parseOptions: c,
          errorOnInvalidContent: !0
        });
      } catch (b) {
        a(b);
      }
    try {
      l = es(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = n.errorOnInvalidContent) != null ? s : i.options.enableContentCheck
      });
    } catch (b) {
      return a(b), !1;
    }
    let { from: d, to: u } = typeof t == "number" ? { from: t, to: t } : { from: t.from, to: t.to }, f = !0, p = !0;
    if ((xS(l) ? l : [l]).forEach((b) => {
      b.check(), f = f ? b.isText && b.marks.length === 0 : !1, p = p ? b.isBlock : !1;
    }), d === u && p) {
      const { parent: b } = o.doc.resolve(d);
      b.isTextblock && !b.type.spec.code && !b.childCount && (d -= 1, u += 1);
    }
    let m;
    if (f) {
      if (Array.isArray(e))
        m = e.map((b) => b.text || "").join("");
      else if (e instanceof ee) {
        let b = "";
        e.forEach((v) => {
          v.text && (b += v.text);
        }), m = b;
      } else typeof e == "object" && e && e.text ? m = e.text : m = e;
      o.insertText(m, d, u);
    } else {
      m = l;
      const b = o.doc.resolve(d), v = b.node(), w = b.parentOffset === 0, C = v.isText || v.isTextblock, T = v.content.size > 0;
      w && C && T && (d = Math.max(0, d - 1)), o.replaceWith(d, u, m);
    }
    n.updateSelection && vS(o, o.steps.length - 1, -1), n.applyInputRules && o.setMeta("applyInputRules", { from: d, text: m }), n.applyPasteRules && o.setMeta("applyPasteRules", { from: d, text: m });
  }
  return !0;
}, kS = () => ({ state: t, dispatch: e }) => Kw(t, e), ES = () => ({ state: t, dispatch: e }) => Gw(t, e), SS = () => ({ state: t, dispatch: e }) => Rg(t, e), CS = () => ({ state: t, dispatch: e }) => Vg(t, e), zS = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const o = Sa(t.doc, t.selection.$from.pos, -1);
    return o == null ? !1 : (n.join(o, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, TS = () => ({ state: t, dispatch: e, tr: n }) => {
  try {
    const o = Sa(t.doc, t.selection.$from.pos, 1);
    return o == null ? !1 : (n.join(o, 2), e && e(n), !0);
  } catch {
    return !1;
  }
}, NS = () => ({ state: t, dispatch: e }) => Ww(t, e), OS = () => ({ state: t, dispatch: e }) => qw(t, e);
function Ab() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function MS(t) {
  const e = t.split(/-(?!$)/);
  let n = e[e.length - 1];
  n === "Space" && (n = " ");
  let o, r, i, s;
  for (let l = 0; l < e.length - 1; l += 1) {
    const a = e[l];
    if (/^(cmd|meta|m)$/i.test(a))
      s = !0;
    else if (/^a(lt)?$/i.test(a))
      o = !0;
    else if (/^(c|ctrl|control)$/i.test(a))
      r = !0;
    else if (/^s(hift)?$/i.test(a))
      i = !0;
    else if (/^mod$/i.test(a))
      wu() || Ab() ? s = !0 : r = !0;
    else
      throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return o && (n = `Alt-${n}`), r && (n = `Ctrl-${n}`), s && (n = `Meta-${n}`), i && (n = `Shift-${n}`), n;
}
var AS = (t) => ({ editor: e, view: n, tr: o, dispatch: r }) => {
  const i = MS(t).split(/-(?!$)/), s = i.find((c) => !["Alt", "Ctrl", "Meta", "Shift"].includes(c)), l = new KeyboardEvent("keydown", {
    key: s === "Space" ? " " : s,
    altKey: i.includes("Alt"),
    ctrlKey: i.includes("Ctrl"),
    metaKey: i.includes("Meta"),
    shiftKey: i.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), a = e.captureTransaction(() => {
    n.someProp("handleKeyDown", (c) => c(n, l));
  });
  return a == null || a.steps.forEach((c) => {
    const d = c.map(o.mapping);
    d && r && o.maybeStep(d);
  }), !0;
};
function Bo(t, e, n = {}) {
  const { from: o, to: r, empty: i } = t.selection, s = e ? pt(e, t.schema) : null, l = [];
  t.doc.nodesBetween(o, r, (u, f) => {
    if (u.isText)
      return;
    const p = Math.max(o, f), h = Math.min(r, f + u.nodeSize);
    l.push({
      node: u,
      from: p,
      to: h
    });
  });
  const a = r - o, c = l.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => _l(u.node.attrs, n, { strict: !1 }));
  return i ? !!c.length : c.reduce((u, f) => u + f.to - f.from, 0) >= a;
}
var _S = (t, e = {}) => ({ state: n, dispatch: o }) => {
  const r = pt(t, n.schema);
  return Bo(n, r, e) ? Jw(n, o) : !1;
}, IS = () => ({ state: t, dispatch: e }) => Hg(t, e), DS = (t) => ({ state: e, dispatch: n }) => {
  const o = pt(t, e.schema);
  return lk(o)(e, n);
}, RS = () => ({ state: t, dispatch: e }) => jg(t, e);
function _a(t, e) {
  return e.nodes[t] ? "node" : e.marks[t] ? "mark" : null;
}
function Zp(t, e) {
  const n = typeof e == "string" ? [e] : e;
  return Object.keys(t).reduce((o, r) => (n.includes(r) || (o[r] = t[r]), o), {});
}
var PS = (t, e) => ({ tr: n, state: o, dispatch: r }) => {
  let i = null, s = null;
  const l = _a(
    typeof t == "string" ? t : t.name,
    o.schema
  );
  return l ? (l === "node" && (i = pt(t, o.schema)), l === "mark" && (s = mo(t, o.schema)), r && n.selection.ranges.forEach((a) => {
    o.doc.nodesBetween(a.$from.pos, a.$to.pos, (c, d) => {
      i && i === c.type && n.setNodeMarkup(d, void 0, Zp(c.attrs, e)), s && c.marks.length && c.marks.forEach((u) => {
        s === u.type && n.addMark(d, d + c.nodeSize, s.create(Zp(u.attrs, e)));
      });
    });
  }), !0) : !1;
}, $S = () => ({ tr: t, dispatch: e }) => (e && t.scrollIntoView(), !0), LS = () => ({ tr: t, dispatch: e }) => {
  if (e) {
    const n = new rn(t.doc);
    t.setSelection(n);
  }
  return !0;
}, VS = () => ({ state: t, dispatch: e }) => $g(t, e), FS = () => ({ state: t, dispatch: e }) => Fg(t, e), jS = () => ({ state: t, dispatch: e }) => Zw(t, e), BS = () => ({ state: t, dispatch: e }) => nk(t, e), HS = () => ({ state: t, dispatch: e }) => tk(t, e);
function gd(t, e, n = {}, o = {}) {
  return es(t, e, {
    slice: !1,
    parseOptions: n,
    errorOnInvalidContent: o.errorOnInvalidContent
  });
}
var US = (t, { errorOnInvalidContent: e, emitUpdate: n = !0, parseOptions: o = {} } = {}) => ({ editor: r, tr: i, dispatch: s, commands: l }) => {
  const { doc: a } = i;
  if (o.preserveWhitespace !== "full") {
    const c = gd(t, r.schema, o, {
      errorOnInvalidContent: e ?? r.options.enableContentCheck
    });
    return s && i.replaceWith(0, a.content.size, c).setMeta("preventUpdate", !n), !0;
  }
  return s && i.setMeta("preventUpdate", !n), l.insertContentAt({ from: 0, to: a.content.size }, t, {
    parseOptions: o,
    errorOnInvalidContent: e ?? r.options.enableContentCheck
  });
};
function _b(t, e) {
  const n = mo(e, t.schema), { from: o, to: r, empty: i } = t.selection, s = [];
  i ? (t.storedMarks && s.push(...t.storedMarks), s.push(...t.selection.$head.marks())) : t.doc.nodesBetween(o, r, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === n.name);
  return l ? { ...l.attrs } : {};
}
function Ib(t, e) {
  const n = new Ag(t);
  return e.forEach((o) => {
    o.steps.forEach((r) => {
      n.step(r);
    });
  }), n;
}
function WS(t) {
  for (let e = 0; e < t.edgeCount; e += 1) {
    const { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs())
      return n;
  }
  return null;
}
function qS(t, e, n) {
  const o = [];
  return t.nodesBetween(e.from, e.to, (r, i) => {
    n(r) && o.push({
      node: r,
      pos: i
    });
  }), o;
}
function KS(t, e) {
  for (let n = t.depth; n > 0; n -= 1) {
    const o = t.node(n);
    if (e(o))
      return {
        pos: n > 0 ? t.before(n) : 0,
        start: t.start(n),
        depth: n,
        node: o
      };
  }
}
function Ia(t) {
  return (e) => KS(e.$from, t);
}
function we(t, e, n) {
  return t.config[e] === void 0 && t.parent ? we(t.parent, e, n) : typeof t.config[e] == "function" ? t.config[e].bind({
    ...n,
    parent: t.parent ? we(t.parent, e, n) : null
  }) : t.config[e];
}
function ku(t) {
  return t.map((e) => {
    const n = {
      name: e.name,
      options: e.options,
      storage: e.storage
    }, o = we(e, "addExtensions", n);
    return o ? [e, ...ku(o())] : e;
  }).flat(10);
}
function Eu(t, e) {
  const n = Cr.fromSchema(e).serializeFragment(t), r = document.implementation.createHTMLDocument().createElement("div");
  return r.appendChild(n), r.innerHTML;
}
function Db(t) {
  return typeof t == "function";
}
function Je(t, e = void 0, ...n) {
  return Db(t) ? e ? t.bind(e)(...n) : t(...n) : t;
}
function GS(t = {}) {
  return Object.keys(t).length === 0 && t.constructor === Object;
}
function ts(t) {
  const e = t.filter((r) => r.type === "extension"), n = t.filter((r) => r.type === "node"), o = t.filter((r) => r.type === "mark");
  return {
    baseExtensions: e,
    nodeExtensions: n,
    markExtensions: o
  };
}
function Rb(t) {
  const e = [], { nodeExtensions: n, markExtensions: o } = ts(t), r = [...n, ...o], i = {
    default: null,
    validate: void 0,
    rendered: !0,
    renderHTML: null,
    parseHTML: null,
    keepOnSplit: !0,
    isRequired: !1
  };
  return t.forEach((s) => {
    const l = {
      name: s.name,
      options: s.options,
      storage: s.storage,
      extensions: r
    }, a = we(
      s,
      "addGlobalAttributes",
      l
    );
    if (!a)
      return;
    a().forEach((d) => {
      d.types.forEach((u) => {
        Object.entries(d.attributes).forEach(([f, p]) => {
          e.push({
            type: u,
            name: f,
            attribute: {
              ...i,
              ...p
            }
          });
        });
      });
    });
  }), r.forEach((s) => {
    const l = {
      name: s.name,
      options: s.options,
      storage: s.storage
    }, a = we(
      s,
      "addAttributes",
      l
    );
    if (!a)
      return;
    const c = a();
    Object.entries(c).forEach(([d, u]) => {
      const f = {
        ...i,
        ...u
      };
      typeof (f == null ? void 0 : f.default) == "function" && (f.default = f.default()), f != null && f.isRequired && (f == null ? void 0 : f.default) === void 0 && delete f.default, e.push({
        type: s.name,
        name: d,
        attribute: f
      });
    });
  }), e;
}
function Zt(...t) {
  return t.filter((e) => !!e).reduce((e, n) => {
    const o = { ...e };
    return Object.entries(n).forEach(([r, i]) => {
      if (!o[r]) {
        o[r] = i;
        return;
      }
      if (r === "class") {
        const l = i ? String(i).split(" ") : [], a = o[r] ? o[r].split(" ") : [], c = l.filter((d) => !a.includes(d));
        o[r] = [...a, ...c].join(" ");
      } else if (r === "style") {
        const l = i ? i.split(";").map((d) => d.trim()).filter(Boolean) : [], a = o[r] ? o[r].split(";").map((d) => d.trim()).filter(Boolean) : [], c = /* @__PURE__ */ new Map();
        a.forEach((d) => {
          const [u, f] = d.split(":").map((p) => p.trim());
          c.set(u, f);
        }), l.forEach((d) => {
          const [u, f] = d.split(":").map((p) => p.trim());
          c.set(u, f);
        }), o[r] = Array.from(c.entries()).map(([d, u]) => `${d}: ${u}`).join("; ");
      } else
        o[r] = i;
    }), o;
  }, {});
}
function Il(t, e) {
  return e.filter((n) => n.type === t.type.name).filter((n) => n.attribute.rendered).map((n) => n.attribute.renderHTML ? n.attribute.renderHTML(t.attrs) || {} : {
    [n.name]: t.attrs[n.name]
  }).reduce((n, o) => Zt(n, o), {});
}
function JS(t) {
  return typeof t != "string" ? t : t.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(t) : t === "true" ? !0 : t === "false" ? !1 : t;
}
function eh(t, e) {
  return "style" in t ? t : {
    ...t,
    getAttrs: (n) => {
      const o = t.getAttrs ? t.getAttrs(n) : t.attrs;
      if (o === !1)
        return !1;
      const r = e.reduce((i, s) => {
        const l = s.attribute.parseHTML ? s.attribute.parseHTML(n) : JS(n.getAttribute(s.name));
        return l == null ? i : {
          ...i,
          [s.name]: l
        };
      }, {});
      return { ...o, ...r };
    }
  };
}
function th(t) {
  return Object.fromEntries(
    // @ts-ignore
    Object.entries(t).filter(([e, n]) => e === "attrs" && GS(n) ? !1 : n != null)
  );
}
function nh(t) {
  var e, n, o;
  const r = {};
  return !((e = t == null ? void 0 : t.attribute) != null && e.isRequired) && ((n = t == null ? void 0 : t.attribute) == null ? void 0 : n.default) !== void 0 && (r.default = t.attribute.default), ((o = t == null ? void 0 : t.attribute) == null ? void 0 : o.validate) !== void 0 && (r.validate = t.attribute.validate), [t.name, r];
}
function XS(t, e) {
  var n;
  const o = Rb(t), { nodeExtensions: r, markExtensions: i } = ts(t), s = (n = r.find((c) => we(c, "topNode"))) == null ? void 0 : n.name, l = Object.fromEntries(
    r.map((c) => {
      const d = o.filter((v) => v.type === c.name), u = {
        name: c.name,
        options: c.options,
        storage: c.storage,
        editor: e
      }, f = t.reduce((v, w) => {
        const C = we(w, "extendNodeSchema", u);
        return {
          ...v,
          ...C ? C(c) : {}
        };
      }, {}), p = th({
        ...f,
        content: Je(we(c, "content", u)),
        marks: Je(we(c, "marks", u)),
        group: Je(we(c, "group", u)),
        inline: Je(we(c, "inline", u)),
        atom: Je(we(c, "atom", u)),
        selectable: Je(we(c, "selectable", u)),
        draggable: Je(we(c, "draggable", u)),
        code: Je(we(c, "code", u)),
        whitespace: Je(we(c, "whitespace", u)),
        linebreakReplacement: Je(
          we(c, "linebreakReplacement", u)
        ),
        defining: Je(we(c, "defining", u)),
        isolating: Je(we(c, "isolating", u)),
        attrs: Object.fromEntries(d.map(nh))
      }), h = Je(we(c, "parseHTML", u));
      h && (p.parseDOM = h.map(
        (v) => eh(v, d)
      ));
      const m = we(c, "renderHTML", u);
      m && (p.toDOM = (v) => m({
        node: v,
        HTMLAttributes: Il(v, d)
      }));
      const b = we(c, "renderText", u);
      return b && (p.toText = b), [c.name, p];
    })
  ), a = Object.fromEntries(
    i.map((c) => {
      const d = o.filter((b) => b.type === c.name), u = {
        name: c.name,
        options: c.options,
        storage: c.storage,
        editor: e
      }, f = t.reduce((b, v) => {
        const w = we(v, "extendMarkSchema", u);
        return {
          ...b,
          ...w ? w(c) : {}
        };
      }, {}), p = th({
        ...f,
        inclusive: Je(we(c, "inclusive", u)),
        excludes: Je(we(c, "excludes", u)),
        group: Je(we(c, "group", u)),
        spanning: Je(we(c, "spanning", u)),
        code: Je(we(c, "code", u)),
        attrs: Object.fromEntries(d.map(nh))
      }), h = Je(we(c, "parseHTML", u));
      h && (p.parseDOM = h.map(
        (b) => eh(b, d)
      ));
      const m = we(c, "renderHTML", u);
      return m && (p.toDOM = (b) => m({
        mark: b,
        HTMLAttributes: Il(b, d)
      })), [c.name, p];
    })
  );
  return new gg({
    topNode: s,
    nodes: l,
    marks: a
  });
}
function YS(t) {
  const e = t.filter((n, o) => t.indexOf(n) !== o);
  return Array.from(new Set(e));
}
function Su(t) {
  return t.sort((n, o) => {
    const r = we(n, "priority") || 100, i = we(o, "priority") || 100;
    return r > i ? -1 : r < i ? 1 : 0;
  });
}
function Pb(t) {
  const e = Su(ku(t)), n = YS(e.map((o) => o.name));
  return n.length && console.warn(
    `[tiptap warn]: Duplicate extension names found: [${n.map((o) => `'${o}'`).join(", ")}]. This can lead to issues.`
  ), e;
}
function $b(t, e, n) {
  const { from: o, to: r } = e, { blockSeparator: i = `

`, textSerializers: s = {} } = n || {};
  let l = "";
  return t.nodesBetween(o, r, (a, c, d, u) => {
    var f;
    a.isBlock && c > o && (l += i);
    const p = s == null ? void 0 : s[a.type.name];
    if (p)
      return d && (l += p({
        node: a,
        pos: c,
        parent: d,
        index: u,
        range: e
      })), !1;
    a.isText && (l += (f = a == null ? void 0 : a.text) == null ? void 0 : f.slice(Math.max(o, c) - c, r - c));
  }), l;
}
function QS(t, e) {
  const n = {
    from: 0,
    to: t.content.size
  };
  return $b(t, n, e);
}
function Lb(t) {
  return Object.fromEntries(
    Object.entries(t.nodes).filter(([, e]) => e.spec.toText).map(([e, n]) => [e, n.spec.toText])
  );
}
function ZS(t, e) {
  const n = pt(e, t.schema), { from: o, to: r } = t.selection, i = [];
  t.doc.nodesBetween(o, r, (l) => {
    i.push(l);
  });
  const s = i.reverse().find((l) => l.type.name === n.name);
  return s ? { ...s.attrs } : {};
}
function Vb(t, e) {
  const n = _a(
    typeof e == "string" ? e : e.name,
    t.schema
  );
  return n === "node" ? ZS(t, e) : n === "mark" ? _b(t, e) : {};
}
function eC(t, e = JSON.stringify) {
  const n = {};
  return t.filter((o) => {
    const r = e(o);
    return Object.prototype.hasOwnProperty.call(n, r) ? !1 : n[r] = !0;
  });
}
function tC(t) {
  const e = eC(t);
  return e.length === 1 ? e : e.filter((n, o) => !e.filter((i, s) => s !== o).some((i) => n.oldRange.from >= i.oldRange.from && n.oldRange.to <= i.oldRange.to && n.newRange.from >= i.newRange.from && n.newRange.to <= i.newRange.to));
}
function Fb(t) {
  const { mapping: e, steps: n } = t, o = [];
  return e.maps.forEach((r, i) => {
    const s = [];
    if (r.ranges.length)
      r.forEach((l, a) => {
        s.push({ from: l, to: a });
      });
    else {
      const { from: l, to: a } = n[i];
      if (l === void 0 || a === void 0)
        return;
      s.push({ from: l, to: a });
    }
    s.forEach(({ from: l, to: a }) => {
      const c = e.slice(i).map(l, -1), d = e.slice(i).map(a), u = e.invert().map(c, -1), f = e.invert().map(d);
      o.push({
        oldRange: {
          from: u,
          to: f
        },
        newRange: {
          from: c,
          to: d
        }
      });
    });
  }), tC(o);
}
function Cu(t, e, n) {
  const o = [];
  return t === e ? n.resolve(t).marks().forEach((r) => {
    const i = n.resolve(t), s = xu(i, r.type);
    s && o.push({
      mark: r,
      ...s
    });
  }) : n.nodesBetween(t, e, (r, i) => {
    !r || (r == null ? void 0 : r.nodeSize) === void 0 || o.push(
      ...r.marks.map((s) => ({
        from: i,
        to: i + r.nodeSize,
        mark: s
      }))
    );
  }), o;
}
var nC = (t, e, n, o = 20) => {
  const r = t.doc.resolve(n);
  let i = o, s = null;
  for (; i > 0 && s === null; ) {
    const l = r.node(i);
    (l == null ? void 0 : l.type.name) === e ? s = l : i -= 1;
  }
  return [s, i];
};
function bc(t, e) {
  return e.nodes[t] || e.marks[t] || null;
}
function Zs(t, e, n) {
  return Object.fromEntries(
    Object.entries(n).filter(([o]) => {
      const r = t.find((i) => i.type === e && i.name === o);
      return r ? r.attribute.keepOnSplit : !1;
    })
  );
}
var oC = (t, e = 500) => {
  let n = "";
  const o = t.parentOffset;
  return t.parent.nodesBetween(Math.max(0, o - e), o, (r, i, s, l) => {
    var a, c;
    const d = ((c = (a = r.type.spec).toText) == null ? void 0 : c.call(a, {
      node: r,
      pos: i,
      parent: s,
      index: l
    })) || r.textContent || "%leaf%";
    n += r.isAtom && !r.isText ? d : d.slice(0, Math.max(0, o - i));
  }), n;
};
function bd(t, e, n = {}) {
  const { empty: o, ranges: r } = t.selection, i = e ? mo(e, t.schema) : null;
  if (o)
    return !!(t.storedMarks || t.selection.$from.marks()).filter((u) => i ? i.name === u.type.name : !0).find((u) => _l(u.attrs, n, { strict: !1 }));
  let s = 0;
  const l = [];
  if (r.forEach(({ $from: u, $to: f }) => {
    const p = u.pos, h = f.pos;
    t.doc.nodesBetween(p, h, (m, b) => {
      if (!m.isText && !m.marks.length)
        return;
      const v = Math.max(p, b), w = Math.min(h, b + m.nodeSize), C = w - v;
      s += C, l.push(
        ...m.marks.map((T) => ({
          mark: T,
          from: v,
          to: w
        }))
      );
    });
  }), s === 0)
    return !1;
  const a = l.filter((u) => i ? i.name === u.mark.type.name : !0).filter((u) => _l(u.mark.attrs, n, { strict: !1 })).reduce((u, f) => u + f.to - f.from, 0), c = l.filter((u) => i ? u.mark.type !== i && u.mark.type.excludes(i) : !0).reduce((u, f) => u + f.to - f.from, 0);
  return (a > 0 ? a + c : a) >= s;
}
function rC(t, e, n = {}) {
  if (!e)
    return Bo(t, null, n) || bd(t, null, n);
  const o = _a(e, t.schema);
  return o === "node" ? Bo(t, e, n) : o === "mark" ? bd(t, e, n) : !1;
}
var iC = (t, e) => {
  const { $from: n, $to: o, $anchor: r } = t.selection;
  if (e) {
    const i = Ia((l) => l.type.name === e)(t.selection);
    if (!i)
      return !1;
    const s = t.doc.resolve(i.pos + 1);
    return r.pos + 1 === s.end();
  }
  return !(o.parentOffset < o.parent.nodeSize - 2 || n.pos !== o.pos);
}, sC = (t) => {
  const { $from: e, $to: n } = t.selection;
  return !(e.parentOffset > 0 || e.pos !== n.pos);
};
function oh(t, e) {
  return Array.isArray(e) ? e.some((n) => (typeof n == "string" ? n : n.name) === t.name) : e;
}
function rh(t, e) {
  const { nodeExtensions: n } = ts(e), o = n.find((s) => s.name === t);
  if (!o)
    return !1;
  const r = {
    name: o.name,
    options: o.options,
    storage: o.storage
  }, i = Je(we(o, "group", r));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function zu(t, {
  checkChildren: e = !0,
  ignoreWhitespace: n = !1
} = {}) {
  var o;
  if (n) {
    if (t.type.name === "hardBreak")
      return !0;
    if (t.isText)
      return /^\s*$/m.test((o = t.text) != null ? o : "");
  }
  if (t.isText)
    return !t.text;
  if (t.isAtom || t.isLeaf)
    return !1;
  if (t.content.childCount === 0)
    return !0;
  if (e) {
    let r = !0;
    return t.content.forEach((i) => {
      r !== !1 && (zu(i, { ignoreWhitespace: n, checkChildren: e }) || (r = !1));
    }), r;
  }
  return !1;
}
function lC(t, e, n) {
  var o;
  const { selection: r } = e;
  let i = null;
  if (Nb(r) && (i = r.$cursor), i) {
    const l = (o = t.storedMarks) != null ? o : i.marks();
    return i.parent.type.allowsMarkType(n) && (!!n.isInSet(l) || !l.some((c) => c.type.excludes(n)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: l, $to: a }) => {
    let c = l.depth === 0 ? t.doc.inlineContent && t.doc.type.allowsMarkType(n) : !1;
    return t.doc.nodesBetween(l.pos, a.pos, (d, u, f) => {
      if (c)
        return !1;
      if (d.isInline) {
        const p = !f || f.type.allowsMarkType(n), h = !!n.isInSet(d.marks) || !d.marks.some((m) => m.type.excludes(n));
        c = p && h;
      }
      return !c;
    }), c;
  });
}
var aC = (t, e = {}) => ({ tr: n, state: o, dispatch: r }) => {
  const { selection: i } = n, { empty: s, ranges: l } = i, a = mo(t, o.schema);
  if (r)
    if (s) {
      const c = _b(o, a);
      n.addStoredMark(
        a.create({
          ...c,
          ...e
        })
      );
    } else
      l.forEach((c) => {
        const d = c.$from.pos, u = c.$to.pos;
        o.doc.nodesBetween(d, u, (f, p) => {
          const h = Math.max(p, d), m = Math.min(p + f.nodeSize, u);
          f.marks.find((v) => v.type === a) ? f.marks.forEach((v) => {
            a === v.type && n.addMark(
              h,
              m,
              a.create({
                ...v.attrs,
                ...e
              })
            );
          }) : n.addMark(h, m, a.create(e));
        });
      });
  return lC(o, n, a);
}, cC = (t, e) => ({ tr: n }) => (n.setMeta(t, e), !0), dC = (t, e = {}) => ({ state: n, dispatch: o, chain: r }) => {
  const i = pt(t, n.schema);
  let s;
  return n.selection.$anchor.sameParent(n.selection.$head) && (s = n.selection.$anchor.parent.attrs), i.isTextblock ? r().command(({ commands: l }) => yp(i, { ...s, ...e })(n) ? !0 : l.clearNodes()).command(({ state: l }) => yp(i, { ...s, ...e })(l, o)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, uC = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: o } = e, r = ir(t, 0, o.content.size), i = ze.create(o, r);
    e.setSelection(i);
  }
  return !0;
}, fC = (t) => ({ tr: e, dispatch: n }) => {
  if (n) {
    const { doc: o } = e, { from: r, to: i } = typeof t == "number" ? { from: t, to: t } : t, s = Me.atStart(o).from, l = Me.atEnd(o).to, a = ir(r, s, l), c = ir(i, s, l), d = Me.create(o, a, c);
    e.setSelection(d);
  }
  return !0;
}, pC = (t) => ({ state: e, dispatch: n }) => {
  const o = pt(t, e.schema);
  return dk(o)(e, n);
};
function ih(t, e) {
  const n = t.storedMarks || t.selection.$to.parentOffset && t.selection.$from.marks();
  if (n) {
    const o = n.filter((r) => e == null ? void 0 : e.includes(r.type.name));
    t.tr.ensureMarks(o);
  }
}
var hC = ({ keepMarks: t = !0 } = {}) => ({ tr: e, state: n, dispatch: o, editor: r }) => {
  const { selection: i, doc: s } = e, { $from: l, $to: a } = i, c = r.extensionManager.attributes, d = Zs(c, l.node().type.name, l.node().attrs);
  if (i instanceof ze && i.node.isBlock)
    return !l.parentOffset || !uo(s, l.pos) ? !1 : (o && (t && ih(n, r.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock)
    return !1;
  const u = a.parentOffset === a.parent.content.size, f = l.depth === 0 ? void 0 : WS(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let p = u && f ? [
    {
      type: f,
      attrs: d
    }
  ] : void 0, h = uo(e.doc, e.mapping.map(l.pos), 1, p);
  if (!p && !h && uo(e.doc, e.mapping.map(l.pos), 1, f ? [{ type: f }] : void 0) && (h = !0, p = f ? [
    {
      type: f,
      attrs: d
    }
  ] : void 0), o) {
    if (h && (i instanceof Me && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, p), f && !u && !l.parentOffset && l.parent.type !== f)) {
      const m = e.mapping.map(l.before()), b = e.doc.resolve(m);
      l.node(-1).canReplaceWith(b.index(), b.index() + 1, f) && e.setNodeMarkup(e.mapping.map(l.before()), f);
    }
    t && ih(n, r.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return h;
}, mC = (t, e = {}) => ({ tr: n, state: o, dispatch: r, editor: i }) => {
  var s;
  const l = pt(t, o.schema), { $from: a, $to: c } = o.selection, d = o.selection.node;
  if (d && d.isBlock || a.depth < 2 || !a.sameParent(c))
    return !1;
  const u = a.node(-1);
  if (u.type !== l)
    return !1;
  const f = i.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== l || a.index(-2) !== a.node(-2).childCount - 1)
      return !1;
    if (r) {
      let v = ee.empty;
      const w = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let I = a.depth - w; I >= a.depth - 3; I -= 1)
        v = ee.from(a.node(I).copy(v));
      const C = (
        // eslint-disable-next-line no-nested-ternary
        a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3
      ), T = {
        ...Zs(f, a.node().type.name, a.node().attrs),
        ...e
      }, x = ((s = l.contentMatch.defaultType) == null ? void 0 : s.createAndFill(T)) || void 0;
      v = v.append(ee.from(l.createAndFill(null, x) || void 0));
      const A = a.before(a.depth - (w - 1));
      n.replace(A, a.after(-C), new he(v, 4 - w, 0));
      let S = -1;
      n.doc.nodesBetween(A, n.doc.content.size, (I, _) => {
        if (S > -1)
          return !1;
        I.isTextblock && I.content.size === 0 && (S = _ + 1);
      }), S > -1 && n.setSelection(Me.near(n.doc.resolve(S))), n.scrollIntoView();
    }
    return !0;
  }
  const p = c.pos === a.end() ? u.contentMatchAt(0).defaultType : null, h = {
    ...Zs(f, u.type.name, u.attrs),
    ...e
  }, m = {
    ...Zs(f, a.node().type.name, a.node().attrs),
    ...e
  };
  n.delete(a.pos, c.pos);
  const b = p ? [
    { type: l, attrs: h },
    { type: p, attrs: m }
  ] : [{ type: l, attrs: h }];
  if (!uo(n.doc, a.pos, 2))
    return !1;
  if (r) {
    const { selection: v, storedMarks: w } = o, { splittableMarks: C } = i.extensionManager, T = w || v.$to.parentOffset && v.$from.marks();
    if (n.split(a.pos, 2, b).scrollIntoView(), !T || !r)
      return !0;
    const x = T.filter((A) => C.includes(A.type.name));
    n.ensureMarks(x);
  }
  return !0;
}, yc = (t, e) => {
  const n = Ia((s) => s.type === e)(t.selection);
  if (!n)
    return !0;
  const o = t.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth);
  if (o === void 0)
    return !0;
  const r = t.doc.nodeAt(o);
  return n.node.type === (r == null ? void 0 : r.type) && Ho(t.doc, n.pos) && t.join(n.pos), !0;
}, vc = (t, e) => {
  const n = Ia((s) => s.type === e)(t.selection);
  if (!n)
    return !0;
  const o = t.doc.resolve(n.start).after(n.depth);
  if (o === void 0)
    return !0;
  const r = t.doc.nodeAt(o);
  return n.node.type === (r == null ? void 0 : r.type) && Ho(t.doc, o) && t.join(o), !0;
}, gC = (t, e, n, o = {}) => ({ editor: r, tr: i, state: s, dispatch: l, chain: a, commands: c, can: d }) => {
  const { extensions: u, splittableMarks: f } = r.extensionManager, p = pt(t, s.schema), h = pt(e, s.schema), { selection: m, storedMarks: b } = s, { $from: v, $to: w } = m, C = v.blockRange(w), T = b || m.$to.parentOffset && m.$from.marks();
  if (!C)
    return !1;
  const x = Ia((A) => rh(A.type.name, u))(m);
  if (C.depth >= 1 && x && C.depth - x.depth <= 1) {
    if (x.node.type === p)
      return c.liftListItem(h);
    if (rh(x.node.type.name, u) && p.validContent(x.node.content) && l)
      return a().command(() => (i.setNodeMarkup(x.pos, p), !0)).command(() => yc(i, p)).command(() => vc(i, p)).run();
  }
  return !n || !T || !l ? a().command(() => d().wrapInList(p, o) ? !0 : c.clearNodes()).wrapInList(p, o).command(() => yc(i, p)).command(() => vc(i, p)).run() : a().command(() => {
    const A = d().wrapInList(p, o), S = T.filter((I) => f.includes(I.type.name));
    return i.ensureMarks(S), A ? !0 : c.clearNodes();
  }).wrapInList(p, o).command(() => yc(i, p)).command(() => vc(i, p)).run();
}, bC = (t, e = {}, n = {}) => ({ state: o, commands: r }) => {
  const { extendEmptyMarkRange: i = !1 } = n, s = mo(t, o.schema);
  return bd(o, s, e) ? r.unsetMark(s, { extendEmptyMarkRange: i }) : r.setMark(s, e);
}, yC = (t, e, n = {}) => ({ state: o, commands: r }) => {
  const i = pt(t, o.schema), s = pt(e, o.schema), l = Bo(o, i, n);
  let a;
  return o.selection.$anchor.sameParent(o.selection.$head) && (a = o.selection.$anchor.parent.attrs), l ? r.setNode(s, a) : r.setNode(i, { ...a, ...n });
}, vC = (t, e = {}) => ({ state: n, commands: o }) => {
  const r = pt(t, n.schema);
  return Bo(n, r, e) ? o.lift(r) : o.wrapIn(r, e);
}, xC = () => ({ state: t, dispatch: e }) => {
  const n = t.plugins;
  for (let o = 0; o < n.length; o += 1) {
    const r = n[o];
    let i;
    if (r.spec.isInputRules && (i = r.getState(t))) {
      if (e) {
        const s = t.tr, l = i.transform;
        for (let a = l.steps.length - 1; a >= 0; a -= 1)
          s.step(l.steps[a].invert(l.docs[a]));
        if (i.text) {
          const a = s.doc.resolve(i.from).marks();
          s.replaceWith(i.from, i.to, t.schema.text(i.text, a));
        } else
          s.delete(i.from, i.to);
      }
      return !0;
    }
  }
  return !1;
}, wC = () => ({ tr: t, dispatch: e }) => {
  const { selection: n } = t, { empty: o, ranges: r } = n;
  return o || e && r.forEach((i) => {
    t.removeMark(i.$from.pos, i.$to.pos);
  }), !0;
}, kC = (t, e = {}) => ({ tr: n, state: o, dispatch: r }) => {
  var i;
  const { extendEmptyMarkRange: s = !1 } = e, { selection: l } = n, a = mo(t, o.schema), { $from: c, empty: d, ranges: u } = l;
  if (!r)
    return !0;
  if (d && s) {
    let { from: f, to: p } = l;
    const h = (i = c.marks().find((b) => b.type === a)) == null ? void 0 : i.attrs, m = xu(c, a, h);
    m && (f = m.from, p = m.to), n.removeMark(f, p, a);
  } else
    u.forEach((f) => {
      n.removeMark(f.$from.pos, f.$to.pos, a);
    });
  return n.removeStoredMark(a), !0;
}, EC = (t, e = {}) => ({ tr: n, state: o, dispatch: r }) => {
  let i = null, s = null;
  const l = _a(
    typeof t == "string" ? t : t.name,
    o.schema
  );
  return l ? (l === "node" && (i = pt(t, o.schema)), l === "mark" && (s = mo(t, o.schema)), r && n.selection.ranges.forEach((a) => {
    const c = a.$from.pos, d = a.$to.pos;
    let u, f, p, h;
    n.selection.empty ? o.doc.nodesBetween(c, d, (m, b) => {
      i && i === m.type && (p = Math.max(b, c), h = Math.min(b + m.nodeSize, d), u = b, f = m);
    }) : o.doc.nodesBetween(c, d, (m, b) => {
      b < c && i && i === m.type && (p = Math.max(b, c), h = Math.min(b + m.nodeSize, d), u = b, f = m), b >= c && b <= d && (i && i === m.type && n.setNodeMarkup(b, void 0, {
        ...m.attrs,
        ...e
      }), s && m.marks.length && m.marks.forEach((v) => {
        if (s === v.type) {
          const w = Math.max(b, c), C = Math.min(b + m.nodeSize, d);
          n.addMark(
            w,
            C,
            s.create({
              ...v.attrs,
              ...e
            })
          );
        }
      }));
    }), f && (u !== void 0 && n.setNodeMarkup(u, void 0, {
      ...f.attrs,
      ...e
    }), s && f.marks.length && f.marks.forEach((m) => {
      s === m.type && n.addMark(
        p,
        h,
        s.create({
          ...m.attrs,
          ...e
        })
      );
    }));
  }), !0) : !1;
}, SC = (t, e = {}) => ({ state: n, dispatch: o }) => {
  const r = pt(t, n.schema);
  return ok(r, e)(n, o);
}, CC = (t, e = {}) => ({ state: n, dispatch: o }) => {
  const r = pt(t, n.schema);
  return rk(r, e)(n, o);
}, zC = class {
  constructor() {
    this.callbacks = {};
  }
  on(t, e) {
    return this.callbacks[t] || (this.callbacks[t] = []), this.callbacks[t].push(e), this;
  }
  emit(t, ...e) {
    const n = this.callbacks[t];
    return n && n.forEach((o) => o.apply(this, e)), this;
  }
  off(t, e) {
    const n = this.callbacks[t];
    return n && (e ? this.callbacks[t] = n.filter((o) => o !== e) : delete this.callbacks[t]), this;
  }
  once(t, e) {
    const n = (...o) => {
      this.off(t, n), e.apply(this, o);
    };
    return this.on(t, n);
  }
  removeAllListeners() {
    this.callbacks = {};
  }
}, jb = class {
  constructor(t) {
    var e;
    this.find = t.find, this.handler = t.handler, this.undoable = (e = t.undoable) != null ? e : !0;
  }
}, TC = (t, e) => {
  if (vu(e))
    return e.exec(t);
  const n = e(t);
  if (!n)
    return null;
  const o = [n.text];
  return o.index = n.index, o.input = t, o.data = n.data, n.replaceWith && (n.text.includes(n.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), o.push(n.replaceWith)), o;
};
function Ds(t) {
  var e;
  const { editor: n, from: o, to: r, text: i, rules: s, plugin: l } = t, { view: a } = n;
  if (a.composing)
    return !1;
  const c = a.state.doc.resolve(o);
  if (
    // check for code node
    c.parent.type.spec.code || (e = c.nodeBefore || c.nodeAfter) != null && e.marks.find((f) => f.type.spec.code)
  )
    return !1;
  let d = !1;
  const u = oC(c) + i;
  return s.forEach((f) => {
    if (d)
      return;
    const p = TC(u, f.find);
    if (!p)
      return;
    const h = a.state.tr, m = Ma({
      state: a.state,
      transaction: h
    }), b = {
      from: o - (p[0].length - i.length),
      to: r
    }, { commands: v, chain: w, can: C } = new Aa({
      editor: n,
      state: m
    });
    f.handler({
      state: m,
      range: b,
      match: p,
      commands: v,
      chain: w,
      can: C
    }) === null || !h.steps.length || (f.undoable && h.setMeta(l, {
      transform: h,
      from: o,
      to: r,
      text: i
    }), a.dispatch(h), d = !0);
  }), d;
}
function NC(t) {
  const { editor: e, rules: n } = t, o = new sn({
    state: {
      init() {
        return null;
      },
      apply(r, i, s) {
        const l = r.getMeta(o);
        if (l)
          return l;
        const a = r.getMeta("applyInputRules");
        return !!a && setTimeout(() => {
          let { text: d } = a;
          typeof d == "string" ? d = d : d = Eu(ee.from(d), s.schema);
          const { from: u } = a, f = u + d.length;
          Ds({
            editor: e,
            from: u,
            to: f,
            text: d,
            rules: n,
            plugin: o
          });
        }), r.selectionSet || r.docChanged ? null : i;
      }
    },
    props: {
      handleTextInput(r, i, s, l) {
        return Ds({
          editor: e,
          from: i,
          to: s,
          text: l,
          rules: n,
          plugin: o
        });
      },
      handleDOMEvents: {
        compositionend: (r) => (setTimeout(() => {
          const { $cursor: i } = r.state.selection;
          i && Ds({
            editor: e,
            from: i.pos,
            to: i.pos,
            text: "",
            rules: n,
            plugin: o
          });
        }), !1)
      },
      // add support for input rules to trigger on enter
      // this is useful for example for code blocks
      handleKeyDown(r, i) {
        if (i.key !== "Enter")
          return !1;
        const { $cursor: s } = r.state.selection;
        return s ? Ds({
          editor: e,
          from: s.pos,
          to: s.pos,
          text: `
`,
          rules: n,
          plugin: o
        }) : !1;
      }
    },
    // @ts-ignore
    isInputRules: !0
  });
  return o;
}
function OC(t) {
  return Object.prototype.toString.call(t).slice(8, -1);
}
function Rs(t) {
  return OC(t) !== "Object" ? !1 : t.constructor === Object && Object.getPrototypeOf(t) === Object.prototype;
}
function Bb(t, e) {
  const n = { ...t };
  return Rs(t) && Rs(e) && Object.keys(e).forEach((o) => {
    Rs(e[o]) && Rs(t[o]) ? n[o] = Bb(t[o], e[o]) : n[o] = e[o];
  }), n;
}
var Tu = class {
  constructor(t = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = {
      name: this.name
    }, this.config = {
      ...this.config,
      ...t
    }, this.name = this.config.name;
  }
  get options() {
    return {
      ...Je(
        we(this, "addOptions", {
          name: this.name
        })
      ) || {}
    };
  }
  get storage() {
    return {
      ...Je(
        we(this, "addStorage", {
          name: this.name,
          options: this.options
        })
      ) || {}
    };
  }
  configure(t = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => Bb(this.options, t)
    });
    return e.name = this.name, e.parent = this.parent, e;
  }
  extend(t = {}) {
    const e = new this.constructor({ ...this.config, ...t });
    return e.parent = this, this.child = e, e.name = "name" in t ? t.name : e.parent.name, e;
  }
}, ys = class Hb extends Tu {
  constructor() {
    super(...arguments), this.type = "mark";
  }
  /**
   * Create a new Mark instance
   * @param config - Mark configuration object or a function that returns a configuration object
   */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new Hb(n);
  }
  static handleExit({ editor: e, mark: n }) {
    const { tr: o } = e.state, r = e.state.selection.$from;
    if (r.pos === r.end()) {
      const s = r.marks();
      if (!!!s.find((c) => (c == null ? void 0 : c.type.name) === n.name))
        return !1;
      const a = s.find((c) => (c == null ? void 0 : c.type.name) === n.name);
      return a && o.removeStoredMark(a), o.insertText(" ", r.pos), e.view.dispatch(o), !0;
    }
    return !1;
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const n = typeof e == "function" ? e() : e;
    return super.extend(n);
  }
};
function MC(t) {
  return typeof t == "number";
}
var AC = class {
  constructor(t) {
    this.find = t.find, this.handler = t.handler;
  }
}, _C = (t, e, n) => {
  if (vu(e))
    return [...t.matchAll(e)];
  const o = e(t, n);
  return o ? o.map((r) => {
    const i = [r.text];
    return i.index = r.index, i.input = t, i.data = r.data, r.replaceWith && (r.text.includes(r.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), i.push(r.replaceWith)), i;
  }) : [];
};
function IC(t) {
  const { editor: e, state: n, from: o, to: r, rule: i, pasteEvent: s, dropEvent: l } = t, { commands: a, chain: c, can: d } = new Aa({
    editor: e,
    state: n
  }), u = [];
  return n.doc.nodesBetween(o, r, (p, h) => {
    var m, b, v, w, C;
    if ((b = (m = p.type) == null ? void 0 : m.spec) != null && b.code || !(p.isText || p.isTextblock || p.isInline))
      return;
    const T = (C = (w = (v = p.content) == null ? void 0 : v.size) != null ? w : p.nodeSize) != null ? C : 0, x = Math.max(o, h), A = Math.min(r, h + T);
    if (x >= A)
      return;
    const S = p.isText ? p.text || "" : p.textBetween(x - h, A - h, void 0, "￼");
    _C(S, i.find, s).forEach((_) => {
      if (_.index === void 0)
        return;
      const D = x + _.index + 1, P = D + _[0].length, U = {
        from: n.tr.mapping.map(D),
        to: n.tr.mapping.map(P)
      }, se = i.handler({
        state: n,
        range: U,
        match: _,
        commands: a,
        chain: c,
        can: d,
        pasteEvent: s,
        dropEvent: l
      });
      u.push(se);
    });
  }), u.every((p) => p !== null);
}
var Ps = null, DC = (t) => {
  var e;
  const n = new ClipboardEvent("paste", {
    clipboardData: new DataTransfer()
  });
  return (e = n.clipboardData) == null || e.setData("text/html", t), n;
};
function RC(t) {
  const { editor: e, rules: n } = t;
  let o = null, r = !1, i = !1, s = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, l;
  try {
    l = typeof DragEvent < "u" ? new DragEvent("drop") : null;
  } catch {
    l = null;
  }
  const a = ({
    state: d,
    from: u,
    to: f,
    rule: p,
    pasteEvt: h
  }) => {
    const m = d.tr, b = Ma({
      state: d,
      transaction: m
    });
    if (!(!IC({
      editor: e,
      state: b,
      from: Math.max(u - 1, 0),
      to: f.b - 1,
      rule: p,
      pasteEvent: h,
      dropEvent: l
    }) || !m.steps.length)) {
      try {
        l = typeof DragEvent < "u" ? new DragEvent("drop") : null;
      } catch {
        l = null;
      }
      return s = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, m;
    }
  };
  return n.map((d) => new sn({
    // we register a global drag handler to track the current drag source element
    view(u) {
      const f = (h) => {
        var m;
        o = (m = u.dom.parentElement) != null && m.contains(h.target) ? u.dom.parentElement : null, o && (Ps = e);
      }, p = () => {
        Ps && (Ps = null);
      };
      return window.addEventListener("dragstart", f), window.addEventListener("dragend", p), {
        destroy() {
          window.removeEventListener("dragstart", f), window.removeEventListener("dragend", p);
        }
      };
    },
    props: {
      handleDOMEvents: {
        drop: (u, f) => {
          if (i = o === u.dom.parentElement, l = f, !i) {
            const p = Ps;
            p != null && p.isEditable && setTimeout(() => {
              const h = p.state.selection;
              h && p.commands.deleteRange({ from: h.from, to: h.to });
            }, 10);
          }
          return !1;
        },
        paste: (u, f) => {
          var p;
          const h = (p = f.clipboardData) == null ? void 0 : p.getData("text/html");
          return s = f, r = !!(h != null && h.includes("data-pm-slice")), !1;
        }
      }
    },
    appendTransaction: (u, f, p) => {
      const h = u[0], m = h.getMeta("uiEvent") === "paste" && !r, b = h.getMeta("uiEvent") === "drop" && !i, v = h.getMeta("applyPasteRules"), w = !!v;
      if (!m && !b && !w)
        return;
      if (w) {
        let { text: x } = v;
        typeof x == "string" ? x = x : x = Eu(ee.from(x), p.schema);
        const { from: A } = v, S = A + x.length, I = DC(x);
        return a({
          rule: d,
          state: p,
          from: A,
          to: { b: S },
          pasteEvt: I
        });
      }
      const C = f.doc.content.findDiffStart(p.doc.content), T = f.doc.content.findDiffEnd(p.doc.content);
      if (!(!MC(C) || !T || C === T.b))
        return a({
          rule: d,
          state: p,
          from: C,
          to: T,
          pasteEvt: s
        });
    }
  }));
}
var Da = class {
  constructor(t, e) {
    this.splittableMarks = [], this.editor = e, this.baseExtensions = t, this.extensions = Pb(t), this.schema = XS(this.extensions, e), this.setupExtensions();
  }
  /**
   * Get all commands from the extensions.
   * @returns An object with all commands where the key is the command name and the value is the command function
   */
  get commands() {
    return this.extensions.reduce((t, e) => {
      const n = {
        name: e.name,
        options: e.options,
        storage: this.editor.extensionStorage[e.name],
        editor: this.editor,
        type: bc(e.name, this.schema)
      }, o = we(e, "addCommands", n);
      return o ? {
        ...t,
        ...o()
      } : t;
    }, {});
  }
  /**
   * Get all registered Prosemirror plugins from the extensions.
   * @returns An array of Prosemirror plugins
   */
  get plugins() {
    const { editor: t } = this;
    return Su([...this.extensions].reverse()).flatMap((o) => {
      const r = {
        name: o.name,
        options: o.options,
        storage: this.editor.extensionStorage[o.name],
        editor: t,
        type: bc(o.name, this.schema)
      }, i = [], s = we(
        o,
        "addKeyboardShortcuts",
        r
      );
      let l = {};
      if (o.type === "mark" && we(o, "exitable", r) && (l.ArrowRight = () => ys.handleExit({ editor: t, mark: o })), s) {
        const f = Object.fromEntries(
          Object.entries(s()).map(([p, h]) => [p, () => h({ editor: t })])
        );
        l = { ...l, ...f };
      }
      const a = QE(l);
      i.push(a);
      const c = we(o, "addInputRules", r);
      if (oh(o, t.options.enableInputRules) && c) {
        const f = c();
        if (f && f.length) {
          const p = NC({
            editor: t,
            rules: f
          }), h = Array.isArray(p) ? p : [p];
          i.push(...h);
        }
      }
      const d = we(o, "addPasteRules", r);
      if (oh(o, t.options.enablePasteRules) && d) {
        const f = d();
        if (f && f.length) {
          const p = RC({ editor: t, rules: f });
          i.push(...p);
        }
      }
      const u = we(
        o,
        "addProseMirrorPlugins",
        r
      );
      if (u) {
        const f = u();
        i.push(...f);
      }
      return i;
    });
  }
  /**
   * Get all attributes from the extensions.
   * @returns An array of attributes
   */
  get attributes() {
    return Rb(this.extensions);
  }
  /**
   * Get all node views from the extensions.
   * @returns An object with all node views where the key is the node name and the value is the node view function
   */
  get nodeViews() {
    const { editor: t } = this, { nodeExtensions: e } = ts(this.extensions);
    return Object.fromEntries(
      e.filter((n) => !!we(n, "addNodeView")).map((n) => {
        const o = this.attributes.filter((a) => a.type === n.name), r = {
          name: n.name,
          options: n.options,
          storage: this.editor.extensionStorage[n.name],
          editor: t,
          type: pt(n.name, this.schema)
        }, i = we(n, "addNodeView", r);
        if (!i)
          return [];
        const s = i();
        if (!s)
          return [];
        const l = (a, c, d, u, f) => {
          const p = Il(a, o);
          return s({
            // pass-through
            node: a,
            view: c,
            getPos: d,
            decorations: u,
            innerDecorations: f,
            // tiptap-specific
            editor: t,
            extension: n,
            HTMLAttributes: p
          });
        };
        return [n.name, l];
      })
    );
  }
  get markViews() {
    const { editor: t } = this, { markExtensions: e } = ts(this.extensions);
    return Object.fromEntries(
      e.filter((n) => !!we(n, "addMarkView")).map((n) => {
        const o = this.attributes.filter((l) => l.type === n.name), r = {
          name: n.name,
          options: n.options,
          storage: this.editor.extensionStorage[n.name],
          editor: t,
          type: mo(n.name, this.schema)
        }, i = we(n, "addMarkView", r);
        if (!i)
          return [];
        const s = (l, a, c) => {
          const d = Il(l, o);
          return i()({
            // pass-through
            mark: l,
            view: a,
            inline: c,
            // tiptap-specific
            editor: t,
            extension: n,
            HTMLAttributes: d,
            updateAttributes: (u) => {
              KC(l, t, u);
            }
          });
        };
        return [n.name, s];
      })
    );
  }
  /**
   * Go through all extensions, create extension storages & setup marks
   * & bind editor event listener.
   */
  setupExtensions() {
    const t = this.extensions;
    this.editor.extensionStorage = Object.fromEntries(
      t.map((e) => [e.name, e.storage])
    ), t.forEach((e) => {
      var n;
      const o = {
        name: e.name,
        options: e.options,
        storage: this.editor.extensionStorage[e.name],
        editor: this.editor,
        type: bc(e.name, this.schema)
      };
      e.type === "mark" && ((n = Je(we(e, "keepOnSplit", o))) == null || n) && this.splittableMarks.push(e.name);
      const r = we(e, "onBeforeCreate", o), i = we(e, "onCreate", o), s = we(e, "onUpdate", o), l = we(
        e,
        "onSelectionUpdate",
        o
      ), a = we(e, "onTransaction", o), c = we(e, "onFocus", o), d = we(e, "onBlur", o), u = we(e, "onDestroy", o);
      r && this.editor.on("beforeCreate", r), i && this.editor.on("create", i), s && this.editor.on("update", s), l && this.editor.on("selectionUpdate", l), a && this.editor.on("transaction", a), c && this.editor.on("focus", c), d && this.editor.on("blur", d), u && this.editor.on("destroy", u);
    });
  }
};
Da.resolve = Pb;
Da.sort = Su;
Da.flatten = ku;
var PC = {};
yu(PC, {
  ClipboardTextSerializer: () => Wb,
  Commands: () => qb,
  Delete: () => Kb,
  Drop: () => Gb,
  Editable: () => Jb,
  FocusEvents: () => Yb,
  Keymap: () => Qb,
  Paste: () => Zb,
  Tabindex: () => ey,
  focusEventsPluginKey: () => Xb
});
var On = class Ub extends Tu {
  constructor() {
    super(...arguments), this.type = "extension";
  }
  /**
   * Create a new Extension instance
   * @param config - Extension configuration object or a function that returns a configuration object
   */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new Ub(n);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const n = typeof e == "function" ? e() : e;
    return super.extend(n);
  }
}, Wb = On.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return {
      blockSeparator: void 0
    };
  },
  addProseMirrorPlugins() {
    return [
      new sn({
        key: new Kn("clipboardTextSerializer"),
        props: {
          clipboardTextSerializer: () => {
            const { editor: t } = this, { state: e, schema: n } = t, { doc: o, selection: r } = e, { ranges: i } = r, s = Math.min(...i.map((d) => d.$from.pos)), l = Math.max(...i.map((d) => d.$to.pos)), a = Lb(n);
            return $b(o, { from: s, to: l }, {
              ...this.options.blockSeparator !== void 0 ? { blockSeparator: this.options.blockSeparator } : {},
              textSerializers: a
            });
          }
        }
      })
    ];
  }
}), qb = On.create({
  name: "commands",
  addCommands() {
    return {
      ...zb
    };
  }
}), Kb = On.create({
  name: "delete",
  onUpdate({ transaction: t, appendedTransactions: e }) {
    var n, o, r;
    const i = () => {
      var s, l, a, c;
      if ((c = (a = (l = (s = this.editor.options.coreExtensionOptions) == null ? void 0 : s.delete) == null ? void 0 : l.filterTransaction) == null ? void 0 : a.call(l, t)) != null ? c : t.getMeta("y-sync$"))
        return;
      const d = Ib(t.before, [t, ...e]);
      Fb(d).forEach((p) => {
        d.mapping.mapResult(p.oldRange.from).deletedAfter && d.mapping.mapResult(p.oldRange.to).deletedBefore && d.before.nodesBetween(p.oldRange.from, p.oldRange.to, (h, m) => {
          const b = m + h.nodeSize - 2, v = p.oldRange.from <= m && b <= p.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: h,
            from: m,
            to: b,
            newFrom: d.mapping.map(m),
            newTo: d.mapping.map(b),
            deletedRange: p.oldRange,
            newRange: p.newRange,
            partial: !v,
            editor: this.editor,
            transaction: t,
            combinedTransform: d
          });
        });
      });
      const f = d.mapping;
      d.steps.forEach((p, h) => {
        var m, b;
        if (p instanceof kn) {
          const v = f.slice(h).map(p.from, -1), w = f.slice(h).map(p.to), C = f.invert().map(v, -1), T = f.invert().map(w), x = (m = d.doc.nodeAt(v - 1)) == null ? void 0 : m.marks.some((S) => S.eq(p.mark)), A = (b = d.doc.nodeAt(w)) == null ? void 0 : b.marks.some((S) => S.eq(p.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: p.mark,
            from: p.from,
            to: p.to,
            deletedRange: {
              from: C,
              to: T
            },
            newRange: {
              from: v,
              to: w
            },
            partial: !!(A || x),
            editor: this.editor,
            transaction: t,
            combinedTransform: d
          });
        }
      });
    };
    (r = (o = (n = this.editor.options.coreExtensionOptions) == null ? void 0 : n.delete) == null ? void 0 : o.async) == null || r ? setTimeout(i, 0) : i();
  }
}), Gb = On.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [
      new sn({
        key: new Kn("tiptapDrop"),
        props: {
          handleDrop: (t, e, n, o) => {
            this.editor.emit("drop", {
              editor: this.editor,
              event: e,
              slice: n,
              moved: o
            });
          }
        }
      })
    ];
  }
}), Jb = On.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [
      new sn({
        key: new Kn("editable"),
        props: {
          editable: () => this.editor.options.editable
        }
      })
    ];
  }
}), Xb = new Kn("focusEvents"), Yb = On.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: t } = this;
    return [
      new sn({
        key: Xb,
        props: {
          handleDOMEvents: {
            focus: (e, n) => {
              t.isFocused = !0;
              const o = t.state.tr.setMeta("focus", { event: n }).setMeta("addToHistory", !1);
              return e.dispatch(o), !1;
            },
            blur: (e, n) => {
              t.isFocused = !1;
              const o = t.state.tr.setMeta("blur", { event: n }).setMeta("addToHistory", !1);
              return e.dispatch(o), !1;
            }
          }
        }
      })
    ];
  }
}), Qb = On.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const t = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      // maybe convert first text block node to default node
      () => s.command(({ tr: l }) => {
        const { selection: a, doc: c } = l, { empty: d, $anchor: u } = a, { pos: f, parent: p } = u, h = u.parent.isTextblock && f > 0 ? l.doc.resolve(f - 1) : u, m = h.parent.type.spec.isolating, b = u.pos - u.parentOffset, v = m && h.parent.childCount === 1 ? b === u.pos : Pe.atStart(c).from === f;
        return !d || !p.type.isTextblock || p.textContent.length || !v || v && u.parent.type.name === "paragraph" ? !1 : s.clearNodes();
      }),
      () => s.deleteSelection(),
      () => s.joinBackward(),
      () => s.selectNodeBackward()
    ]), e = () => this.editor.commands.first(({ commands: s }) => [
      () => s.deleteSelection(),
      () => s.deleteCurrentNode(),
      () => s.joinForward(),
      () => s.selectNodeForward()
    ]), o = {
      Enter: () => this.editor.commands.first(({ commands: s }) => [
        () => s.newlineInCode(),
        () => s.createParagraphNear(),
        () => s.liftEmptyBlock(),
        () => s.splitBlock()
      ]),
      "Mod-Enter": () => this.editor.commands.exitCode(),
      Backspace: t,
      "Mod-Backspace": t,
      "Shift-Backspace": t,
      Delete: e,
      "Mod-Delete": e,
      "Mod-a": () => this.editor.commands.selectAll()
    }, r = {
      ...o
    }, i = {
      ...o,
      "Ctrl-h": t,
      "Alt-Backspace": t,
      "Ctrl-d": e,
      "Ctrl-Alt-Backspace": e,
      "Alt-Delete": e,
      "Alt-d": e,
      "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
      "Ctrl-e": () => this.editor.commands.selectTextblockEnd()
    };
    return wu() || Ab() ? i : r;
  },
  addProseMirrorPlugins() {
    return [
      // With this plugin we check if the whole document was selected and deleted.
      // In this case we will additionally call `clearNodes()` to convert e.g. a heading
      // to a paragraph if necessary.
      // This is an alternative to ProseMirror's `AllSelection`, which doesn’t work well
      // with many other commands.
      new sn({
        key: new Kn("clearDocument"),
        appendTransaction: (t, e, n) => {
          if (t.some((m) => m.getMeta("composition")))
            return;
          const o = t.some((m) => m.docChanged) && !e.doc.eq(n.doc), r = t.some((m) => m.getMeta("preventClearDocument"));
          if (!o || r)
            return;
          const { empty: i, from: s, to: l } = e.selection, a = Pe.atStart(e.doc).from, c = Pe.atEnd(e.doc).to;
          if (i || !(s === a && l === c) || !zu(n.doc))
            return;
          const f = n.tr, p = Ma({
            state: n,
            transaction: f
          }), { commands: h } = new Aa({
            editor: this.editor,
            state: p
          });
          if (h.clearNodes(), !!f.steps.length)
            return f;
        }
      })
    ];
  }
}), Zb = On.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [
      new sn({
        key: new Kn("tiptapPaste"),
        props: {
          handlePaste: (t, e, n) => {
            this.editor.emit("paste", {
              editor: this.editor,
              event: e,
              slice: n
            });
          }
        }
      })
    ];
  }
}), ey = On.create({
  name: "tabindex",
  addProseMirrorPlugins() {
    return [
      new sn({
        key: new Kn("tabindex"),
        props: {
          attributes: () => this.editor.isEditable ? { tabindex: "0" } : {}
        }
      })
    ];
  }
}), $C = class Pr {
  constructor(e, n, o = !1, r = null) {
    this.currentNode = null, this.actualDepth = null, this.isBlock = o, this.resolvedPos = e, this.editor = n, this.currentNode = r;
  }
  get name() {
    return this.node.type.name;
  }
  get node() {
    return this.currentNode || this.resolvedPos.node();
  }
  get element() {
    return this.editor.view.domAtPos(this.pos).node;
  }
  get depth() {
    var e;
    return (e = this.actualDepth) != null ? e : this.resolvedPos.depth;
  }
  get pos() {
    return this.resolvedPos.pos;
  }
  get content() {
    return this.node.content;
  }
  set content(e) {
    let n = this.from, o = this.to;
    if (this.isBlock) {
      if (this.content.size === 0) {
        console.error(`You can’t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);
        return;
      }
      n = this.from + 1, o = this.to - 1;
    }
    this.editor.commands.insertContentAt({ from: n, to: o }, e);
  }
  get attributes() {
    return this.node.attrs;
  }
  get textContent() {
    return this.node.textContent;
  }
  get size() {
    return this.node.nodeSize;
  }
  get from() {
    return this.isBlock ? this.pos : this.resolvedPos.start(this.resolvedPos.depth);
  }
  get range() {
    return {
      from: this.from,
      to: this.to
    };
  }
  get to() {
    return this.isBlock ? this.pos + this.size : this.resolvedPos.end(this.resolvedPos.depth) + (this.node.isText ? 0 : 1);
  }
  get parent() {
    if (this.depth === 0)
      return null;
    const e = this.resolvedPos.start(this.resolvedPos.depth - 1), n = this.resolvedPos.doc.resolve(e);
    return new Pr(n, this.editor);
  }
  get before() {
    let e = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.from - 3)), new Pr(e, this.editor);
  }
  get after() {
    let e = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.to + 3)), new Pr(e, this.editor);
  }
  get children() {
    const e = [];
    return this.node.content.forEach((n, o) => {
      const r = n.isBlock && !n.isTextblock, i = n.isAtom && !n.isText, s = this.pos + o + (i ? 0 : 1);
      if (s < 0 || s > this.resolvedPos.doc.nodeSize - 2)
        return;
      const l = this.resolvedPos.doc.resolve(s);
      if (!r && l.depth <= this.depth)
        return;
      const a = new Pr(l, this.editor, r, r ? n : null);
      r && (a.actualDepth = this.depth + 1), e.push(new Pr(l, this.editor, r, r ? n : null));
    }), e;
  }
  get firstChild() {
    return this.children[0] || null;
  }
  get lastChild() {
    const e = this.children;
    return e[e.length - 1] || null;
  }
  closest(e, n = {}) {
    let o = null, r = this.parent;
    for (; r && !o; ) {
      if (r.node.type.name === e)
        if (Object.keys(n).length > 0) {
          const i = r.node.attrs, s = Object.keys(n);
          for (let l = 0; l < s.length; l += 1) {
            const a = s[l];
            if (i[a] !== n[a])
              break;
          }
        } else
          o = r;
      r = r.parent;
    }
    return o;
  }
  querySelector(e, n = {}) {
    return this.querySelectorAll(e, n, !0)[0] || null;
  }
  querySelectorAll(e, n = {}, o = !1) {
    let r = [];
    if (!this.children || this.children.length === 0)
      return r;
    const i = Object.keys(n);
    return this.children.forEach((s) => {
      o && r.length > 0 || (s.node.type.name === e && i.every((a) => n[a] === s.node.attrs[a]) && r.push(s), !(o && r.length > 0) && (r = r.concat(s.querySelectorAll(e, n, o))));
    }), r;
  }
  setAttribute(e) {
    const { tr: n } = this.editor.state;
    n.setNodeMarkup(this.from, void 0, {
      ...this.node.attrs,
      ...e
    }), this.editor.view.dispatch(n);
  }
}, LC = `.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}`;
function VC(t, e, n) {
  const o = document.querySelector("style[data-tiptap-style]");
  if (o !== null)
    return o;
  const r = document.createElement("style");
  return e && r.setAttribute("nonce", e), r.setAttribute("data-tiptap-style", ""), r.innerHTML = t, document.getElementsByTagName("head")[0].appendChild(r), r;
}
var FC = class extends zC {
  constructor(e = {}) {
    super(), this.css = null, this.className = "tiptap", this.editorView = null, this.isFocused = !1, this.isInitialized = !1, this.extensionStorage = {}, this.instanceId = Math.random().toString(36).slice(2, 9), this.options = {
      element: typeof document < "u" ? document.createElement("div") : null,
      content: "",
      injectCSS: !0,
      injectNonce: void 0,
      extensions: [],
      autofocus: !1,
      editable: !0,
      editorProps: {},
      parseOptions: {},
      coreExtensionOptions: {},
      enableInputRules: !0,
      enablePasteRules: !0,
      enableCoreExtensions: !0,
      enableContentCheck: !1,
      emitContentError: !1,
      onBeforeCreate: () => null,
      onCreate: () => null,
      onMount: () => null,
      onUnmount: () => null,
      onUpdate: () => null,
      onSelectionUpdate: () => null,
      onTransaction: () => null,
      onFocus: () => null,
      onBlur: () => null,
      onDestroy: () => null,
      onContentError: ({ error: r }) => {
        throw r;
      },
      onPaste: () => null,
      onDrop: () => null,
      onDelete: () => null
    }, this.isCapturingTransaction = !1, this.capturedTransaction = null, this.setOptions(e), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: r, slice: i, moved: s }) => this.options.onDrop(r, i, s)), this.on("paste", ({ event: r, slice: i }) => this.options.onPaste(r, i)), this.on("delete", this.options.onDelete);
    const n = this.createDoc(), o = Ob(n, this.options.autofocus);
    this.editorState = Lr.create({
      doc: n,
      schema: this.schema,
      selection: o || void 0
    }), this.options.element && this.mount(this.options.element);
  }
  /**
   * Attach the editor to the DOM, creating a new editor view.
   */
  mount(e) {
    if (typeof document > "u")
      throw new Error(
        "[tiptap error]: The editor cannot be mounted because there is no 'document' defined in this environment."
      );
    this.createView(e), this.emit("mount", { editor: this }), this.css && !document.head.contains(this.css) && document.head.appendChild(this.css), window.setTimeout(() => {
      this.isDestroyed || (this.options.autofocus !== !1 && this.options.autofocus !== null && this.commands.focus(this.options.autofocus), this.emit("create", { editor: this }), this.isInitialized = !0);
    }, 0);
  }
  /**
   * Remove the editor from the DOM, but still allow remounting at a different point in time
   */
  unmount() {
    if (this.editorView) {
      const e = this.editorView.dom;
      e != null && e.editor && delete e.editor, this.editorView.destroy();
    }
    if (this.editorView = null, this.isInitialized = !1, this.css && !document.querySelectorAll(`.${this.className}`).length)
      try {
        typeof this.css.remove == "function" ? this.css.remove() : this.css.parentNode && this.css.parentNode.removeChild(this.css);
      } catch (e) {
        console.warn("Failed to remove CSS element:", e);
      }
    this.css = null, this.emit("unmount", { editor: this });
  }
  /**
   * Returns the editor storage.
   */
  get storage() {
    return this.extensionStorage;
  }
  /**
   * An object of all registered commands.
   */
  get commands() {
    return this.commandManager.commands;
  }
  /**
   * Create a command chain to call multiple commands at once.
   */
  chain() {
    return this.commandManager.chain();
  }
  /**
   * Check if a command or a command chain can be executed. Without executing it.
   */
  can() {
    return this.commandManager.can();
  }
  /**
   * Inject CSS styles.
   */
  injectCSS() {
    this.options.injectCSS && typeof document < "u" && (this.css = VC(LC, this.options.injectNonce));
  }
  /**
   * Update editor options.
   *
   * @param options A list of options
   */
  setOptions(e = {}) {
    this.options = {
      ...this.options,
      ...e
    }, !(!this.editorView || !this.state || this.isDestroyed) && (this.options.editorProps && this.view.setProps(this.options.editorProps), this.view.updateState(this.state));
  }
  /**
   * Update editable state of the editor.
   */
  setEditable(e, n = !0) {
    this.setOptions({ editable: e }), n && this.emit("update", { editor: this, transaction: this.state.tr, appendedTransactions: [] });
  }
  /**
   * Returns whether the editor is editable.
   */
  get isEditable() {
    return this.options.editable && this.view && this.view.editable;
  }
  /**
   * Returns the editor state.
   */
  get view() {
    return this.editorView ? this.editorView : new Proxy(
      {
        state: this.editorState,
        updateState: (e) => {
          this.editorState = e;
        },
        dispatch: (e) => {
          this.dispatchTransaction(e);
        },
        // Stub some commonly accessed properties to prevent errors
        composing: !1,
        dragging: null,
        editable: !0,
        isDestroyed: !1
      },
      {
        get: (e, n) => {
          if (this.editorView)
            return this.editorView[n];
          if (n === "state")
            return this.editorState;
          if (n in e)
            return Reflect.get(e, n);
          throw new Error(
            `[tiptap error]: The editor view is not available. Cannot access view['${n}']. The editor may not be mounted yet.`
          );
        }
      }
    );
  }
  /**
   * Returns the editor state.
   */
  get state() {
    return this.editorView && (this.editorState = this.view.state), this.editorState;
  }
  /**
   * Register a ProseMirror plugin.
   *
   * @param plugin A ProseMirror plugin
   * @param handlePlugins Control how to merge the plugin into the existing plugins.
   * @returns The new editor state
   */
  registerPlugin(e, n) {
    const o = Db(n) ? n(e, [...this.state.plugins]) : [...this.state.plugins, e], r = this.state.reconfigure({ plugins: o });
    return this.view.updateState(r), r;
  }
  /**
   * Unregister a ProseMirror plugin.
   *
   * @param nameOrPluginKeyToRemove The plugins name
   * @returns The new editor state or undefined if the editor is destroyed
   */
  unregisterPlugin(e) {
    if (this.isDestroyed)
      return;
    const n = this.state.plugins;
    let o = n;
    if ([].concat(e).forEach((i) => {
      const s = typeof i == "string" ? `${i}$` : i.key;
      o = o.filter((l) => !l.key.startsWith(s));
    }), n.length === o.length)
      return;
    const r = this.state.reconfigure({
      plugins: o
    });
    return this.view.updateState(r), r;
  }
  /**
   * Creates an extension manager.
   */
  createExtensionManager() {
    var e, n;
    const r = [...this.options.enableCoreExtensions ? [
      Jb,
      Wb.configure({
        blockSeparator: (n = (e = this.options.coreExtensionOptions) == null ? void 0 : e.clipboardTextSerializer) == null ? void 0 : n.blockSeparator
      }),
      qb,
      Yb,
      Qb,
      ey,
      Gb,
      Zb,
      Kb
    ].filter((i) => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[i.name] !== !1 : !0) : [], ...this.options.extensions].filter((i) => ["extension", "node", "mark"].includes(i == null ? void 0 : i.type));
    this.extensionManager = new Da(r, this);
  }
  /**
   * Creates an command manager.
   */
  createCommandManager() {
    this.commandManager = new Aa({
      editor: this
    });
  }
  /**
   * Creates a ProseMirror schema.
   */
  createSchema() {
    this.schema = this.extensionManager.schema;
  }
  /**
   * Creates the initial document.
   */
  createDoc() {
    let e;
    try {
      e = gd(this.options.content, this.schema, this.options.parseOptions, {
        errorOnInvalidContent: this.options.enableContentCheck
      });
    } catch (n) {
      if (!(n instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(n.message))
        throw n;
      this.emit("contentError", {
        editor: this,
        error: n,
        disableCollaboration: () => {
          "collaboration" in this.storage && typeof this.storage.collaboration == "object" && this.storage.collaboration && (this.storage.collaboration.isDisabled = !0), this.options.extensions = this.options.extensions.filter((o) => o.name !== "collaboration"), this.createExtensionManager();
        }
      }), e = gd(this.options.content, this.schema, this.options.parseOptions, {
        errorOnInvalidContent: !1
      });
    }
    return e;
  }
  /**
   * Creates a ProseMirror view.
   */
  createView(e) {
    var n;
    this.editorView = new Cb(e, {
      ...this.options.editorProps,
      attributes: {
        // add `role="textbox"` to the editor element
        role: "textbox",
        ...(n = this.options.editorProps) == null ? void 0 : n.attributes
      },
      dispatchTransaction: this.dispatchTransaction.bind(this),
      state: this.editorState,
      markViews: this.extensionManager.markViews,
      nodeViews: this.extensionManager.nodeViews
    });
    const o = this.state.reconfigure({
      plugins: this.extensionManager.plugins
    });
    this.view.updateState(o), this.prependClass(), this.injectCSS();
    const r = this.view.dom;
    r.editor = this;
  }
  /**
   * Creates all node and mark views.
   */
  createNodeViews() {
    this.view.isDestroyed || this.view.setProps({
      markViews: this.extensionManager.markViews,
      nodeViews: this.extensionManager.nodeViews
    });
  }
  /**
   * Prepend class name to element.
   */
  prependClass() {
    this.view.dom.className = `${this.className} ${this.view.dom.className}`;
  }
  captureTransaction(e) {
    this.isCapturingTransaction = !0, e(), this.isCapturingTransaction = !1;
    const n = this.capturedTransaction;
    return this.capturedTransaction = null, n;
  }
  /**
   * The callback over which to send transactions (state updates) produced by the view.
   *
   * @param transaction An editor state transaction
   */
  dispatchTransaction(e) {
    if (this.view.isDestroyed)
      return;
    if (this.isCapturingTransaction) {
      if (!this.capturedTransaction) {
        this.capturedTransaction = e;
        return;
      }
      e.steps.forEach((d) => {
        var u;
        return (u = this.capturedTransaction) == null ? void 0 : u.step(d);
      });
      return;
    }
    const { state: n, transactions: o } = this.state.applyTransaction(e), r = !this.state.selection.eq(n.selection), i = o.includes(e), s = this.state;
    if (this.emit("beforeTransaction", {
      editor: this,
      transaction: e,
      nextState: n
    }), !i)
      return;
    this.view.updateState(n), this.emit("transaction", {
      editor: this,
      transaction: e,
      appendedTransactions: o.slice(1)
    }), r && this.emit("selectionUpdate", {
      editor: this,
      transaction: e
    });
    const l = o.findLast((d) => d.getMeta("focus") || d.getMeta("blur")), a = l == null ? void 0 : l.getMeta("focus"), c = l == null ? void 0 : l.getMeta("blur");
    a && this.emit("focus", {
      editor: this,
      event: a.event,
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      transaction: l
    }), c && this.emit("blur", {
      editor: this,
      event: c.event,
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      transaction: l
    }), !(e.getMeta("preventUpdate") || !o.some((d) => d.docChanged) || s.doc.eq(n.doc)) && this.emit("update", {
      editor: this,
      transaction: e,
      appendedTransactions: o.slice(1)
    });
  }
  /**
   * Get attributes of the currently selected node or mark.
   */
  getAttributes(e) {
    return Vb(this.state, e);
  }
  isActive(e, n) {
    const o = typeof e == "string" ? e : null, r = typeof e == "string" ? n : e;
    return rC(this.state, o, r);
  }
  /**
   * Get the document as JSON.
   */
  getJSON() {
    return this.state.doc.toJSON();
  }
  /**
   * Get the document as HTML.
   */
  getHTML() {
    return Eu(this.state.doc.content, this.schema);
  }
  /**
   * Get the document as text.
   */
  getText(e) {
    const { blockSeparator: n = `

`, textSerializers: o = {} } = e || {};
    return QS(this.state.doc, {
      blockSeparator: n,
      textSerializers: {
        ...Lb(this.schema),
        ...o
      }
    });
  }
  /**
   * Check if there is no content.
   */
  get isEmpty() {
    return zu(this.state.doc);
  }
  /**
   * Destroy the editor.
   */
  destroy() {
    this.emit("destroy"), this.unmount(), this.removeAllListeners();
  }
  /**
   * Check if the editor is already destroyed.
   */
  get isDestroyed() {
    var e, n;
    return (n = (e = this.editorView) == null ? void 0 : e.isDestroyed) != null ? n : !0;
  }
  $node(e, n) {
    var o;
    return ((o = this.$doc) == null ? void 0 : o.querySelector(e, n)) || null;
  }
  $nodes(e, n) {
    var o;
    return ((o = this.$doc) == null ? void 0 : o.querySelectorAll(e, n)) || null;
  }
  $pos(e) {
    const n = this.state.doc.resolve(e);
    return new $C(n, this);
  }
  get $doc() {
    return this.$pos(0);
  }
};
function ns(t) {
  return new jb({
    find: t.find,
    handler: ({ state: e, range: n, match: o }) => {
      const r = Je(t.getAttributes, void 0, o);
      if (r === !1 || r === null)
        return null;
      const { tr: i } = e, s = o[o.length - 1], l = o[0];
      if (s) {
        const a = l.search(/\S/), c = n.from + l.indexOf(s), d = c + s.length;
        if (Cu(n.from, n.to, e.doc).filter((p) => p.mark.type.excluded.find((m) => m === t.type && m !== p.mark.type)).filter((p) => p.to > c).length)
          return null;
        d < n.to && i.delete(d, n.to), c > n.from && i.delete(n.from + a, c);
        const f = n.from + a + s.length;
        i.addMark(n.from + a, f, t.type.create(r || {})), i.removeStoredMark(t.type);
      }
    },
    undoable: t.undoable
  });
}
function rs(t) {
  return new jb({
    find: t.find,
    handler: ({ state: e, range: n, match: o, chain: r }) => {
      const i = Je(t.getAttributes, void 0, o) || {}, s = e.tr.delete(n.from, n.to), a = s.doc.resolve(n.from).blockRange(), c = a && nu(a, t.type, i);
      if (!c)
        return null;
      if (s.wrap(a, c), t.keepMarks && t.editor) {
        const { selection: u, storedMarks: f } = e, { splittableMarks: p } = t.editor.extensionManager, h = f || u.$to.parentOffset && u.$from.marks();
        if (h) {
          const m = h.filter((b) => p.includes(b.type.name));
          s.ensureMarks(m);
        }
      }
      if (t.keepAttributes) {
        const u = t.type.name === "bulletList" || t.type.name === "orderedList" ? "listItem" : "taskList";
        r().updateAttributes(u, i).run();
      }
      const d = s.doc.resolve(n.from - 1).nodeBefore;
      d && d.type === t.type && Ho(s.doc, n.from - 1) && (!t.joinPredicate || t.joinPredicate(o, d)) && s.join(n.from - 1);
    },
    undoable: t.undoable
  });
}
var jC = {};
yu(jC, {
  createAtomBlockMarkdownSpec: () => BC,
  createBlockMarkdownSpec: () => HC,
  createInlineMarkdownSpec: () => qC,
  parseAttributes: () => Nu,
  parseIndentedBlocks: () => yd,
  renderNestedMarkdownContent: () => Mu,
  serializeAttributes: () => Ou
});
function Nu(t) {
  if (!(t != null && t.trim()))
    return {};
  const e = {}, n = [], o = t.replace(/["']([^"']*)["']/g, (c) => (n.push(c), `__QUOTED_${n.length - 1}__`)), r = o.match(/(?:^|\s)\.([a-zA-Z][\w-]*)/g);
  if (r) {
    const c = r.map((d) => d.trim().slice(1));
    e.class = c.join(" ");
  }
  const i = o.match(/(?:^|\s)#([a-zA-Z][\w-]*)/);
  i && (e.id = i[1]);
  const s = /([a-zA-Z][\w-]*)\s*=\s*(__QUOTED_\d+__)/g;
  Array.from(o.matchAll(s)).forEach(([, c, d]) => {
    var u;
    const f = parseInt(((u = d.match(/__QUOTED_(\d+)__/)) == null ? void 0 : u[1]) || "0", 10), p = n[f];
    p && (e[c] = p.slice(1, -1));
  });
  const a = o.replace(/(?:^|\s)\.([a-zA-Z][\w-]*)/g, "").replace(/(?:^|\s)#([a-zA-Z][\w-]*)/g, "").replace(/([a-zA-Z][\w-]*)\s*=\s*__QUOTED_\d+__/g, "").trim();
  return a && a.split(/\s+/).filter(Boolean).forEach((d) => {
    d.match(/^[a-zA-Z][\w-]*$/) && (e[d] = !0);
  }), e;
}
function Ou(t) {
  if (!t || Object.keys(t).length === 0)
    return "";
  const e = [];
  return t.class && String(t.class).split(/\s+/).filter(Boolean).forEach((o) => e.push(`.${o}`)), t.id && e.push(`#${t.id}`), Object.entries(t).forEach(([n, o]) => {
    n === "class" || n === "id" || (o === !0 ? e.push(n) : o !== !1 && o != null && e.push(`${n}="${String(o)}"`));
  }), e.join(" ");
}
function BC(t) {
  const {
    nodeName: e,
    name: n,
    parseAttributes: o = Nu,
    serializeAttributes: r = Ou,
    defaultAttributes: i = {},
    requiredAttributes: s = [],
    allowedAttributes: l
  } = t, a = n || e, c = (d) => {
    if (!l)
      return d;
    const u = {};
    return l.forEach((f) => {
      f in d && (u[f] = d[f]);
    }), u;
  };
  return {
    parseMarkdown: (d, u) => {
      const f = { ...i, ...d.attributes };
      return u.createNode(e, f, []);
    },
    markdownTokenizer: {
      name: e,
      level: "block",
      start(d) {
        var u;
        const f = new RegExp(`^:::${a}(?:\\s|$)`, "m"), p = (u = d.match(f)) == null ? void 0 : u.index;
        return p !== void 0 ? p : -1;
      },
      tokenize(d, u, f) {
        const p = new RegExp(`^:::${a}(?:\\s+\\{([^}]*)\\})?\\s*:::(?:\\n|$)`), h = d.match(p);
        if (!h)
          return;
        const m = h[1] || "", b = o(m);
        if (!s.find((w) => !(w in b)))
          return {
            type: e,
            raw: h[0],
            attributes: b
          };
      }
    },
    renderMarkdown: (d) => {
      const u = c(d.attrs || {}), f = r(u), p = f ? ` {${f}}` : "";
      return `:::${a}${p} :::`;
    }
  };
}
function HC(t) {
  const {
    nodeName: e,
    name: n,
    getContent: o,
    parseAttributes: r = Nu,
    serializeAttributes: i = Ou,
    defaultAttributes: s = {},
    content: l = "block",
    allowedAttributes: a
  } = t, c = n || e, d = (u) => {
    if (!a)
      return u;
    const f = {};
    return a.forEach((p) => {
      p in u && (f[p] = u[p]);
    }), f;
  };
  return {
    parseMarkdown: (u, f) => {
      let p;
      if (o) {
        const m = o(u);
        p = typeof m == "string" ? [{ type: "text", text: m }] : m;
      } else l === "block" ? p = f.parseChildren(u.tokens || []) : p = f.parseInline(u.tokens || []);
      const h = { ...s, ...u.attributes };
      return f.createNode(e, h, p);
    },
    markdownTokenizer: {
      name: e,
      level: "block",
      start(u) {
        var f;
        const p = new RegExp(`^:::${c}`, "m"), h = (f = u.match(p)) == null ? void 0 : f.index;
        return h !== void 0 ? h : -1;
      },
      tokenize(u, f, p) {
        var h;
        const m = new RegExp(`^:::${c}(?:\\s+\\{([^}]*)\\})?\\s*\\n`), b = u.match(m);
        if (!b)
          return;
        const [v, w = ""] = b, C = r(w);
        let T = 1;
        const x = v.length;
        let A = "";
        const S = /^:::([\w-]*)(\s.*)?/gm, I = u.slice(x);
        for (S.lastIndex = 0; ; ) {
          const _ = S.exec(I);
          if (_ === null)
            break;
          const D = _.index, P = _[1];
          if (!((h = _[2]) != null && h.endsWith(":::"))) {
            if (P)
              T += 1;
            else if (T -= 1, T === 0) {
              const U = I.slice(0, D);
              A = U.trim();
              const se = u.slice(0, x + D + _[0].length);
              let $ = [];
              if (A)
                if (l === "block")
                  for ($ = p.blockTokens(U), $.forEach((B) => {
                    B.text && (!B.tokens || B.tokens.length === 0) && (B.tokens = p.inlineTokens(B.text));
                  }); $.length > 0; ) {
                    const B = $[$.length - 1];
                    if (B.type === "paragraph" && (!B.text || B.text.trim() === ""))
                      $.pop();
                    else
                      break;
                  }
                else
                  $ = p.inlineTokens(A);
              return {
                type: e,
                raw: se,
                attributes: C,
                content: A,
                tokens: $
              };
            }
          }
        }
      }
    },
    renderMarkdown: (u, f) => {
      const p = d(u.attrs || {}), h = i(p), m = h ? ` {${h}}` : "", b = f.renderChildren(u.content || [], `

`);
      return `:::${c}${m}

${b}

:::`;
    }
  };
}
function UC(t) {
  if (!t.trim())
    return {};
  const e = {}, n = /(\w+)=(?:"([^"]*)"|'([^']*)')/g;
  let o = n.exec(t);
  for (; o !== null; ) {
    const [, r, i, s] = o;
    e[r] = i || s, o = n.exec(t);
  }
  return e;
}
function WC(t) {
  return Object.entries(t).filter(([, e]) => e != null).map(([e, n]) => `${e}="${n}"`).join(" ");
}
function qC(t) {
  const {
    nodeName: e,
    name: n,
    getContent: o,
    parseAttributes: r = UC,
    serializeAttributes: i = WC,
    defaultAttributes: s = {},
    selfClosing: l = !1,
    allowedAttributes: a
  } = t, c = n || e, d = (f) => {
    if (!a)
      return f;
    const p = {};
    return a.forEach((h) => {
      h in f && (p[h] = f[h]);
    }), p;
  }, u = c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return {
    parseMarkdown: (f, p) => {
      const h = { ...s, ...f.attributes };
      if (l)
        return p.createNode(e, h);
      const m = o ? o(f) : f.content || "";
      return m ? p.createNode(e, h, [p.createTextNode(m)]) : p.createNode(e, h, []);
    },
    markdownTokenizer: {
      name: e,
      level: "inline",
      start(f) {
        const p = l ? new RegExp(`\\[${u}\\s*[^\\]]*\\]`) : new RegExp(`\\[${u}\\s*[^\\]]*\\][\\s\\S]*?\\[\\/${u}\\]`), h = f.match(p), m = h == null ? void 0 : h.index;
        return m !== void 0 ? m : -1;
      },
      tokenize(f, p, h) {
        const m = l ? new RegExp(`^\\[${u}\\s*([^\\]]*)\\]`) : new RegExp(`^\\[${u}\\s*([^\\]]*)\\]([\\s\\S]*?)\\[\\/${u}\\]`), b = f.match(m);
        if (!b)
          return;
        let v = "", w = "";
        if (l) {
          const [, T] = b;
          w = T;
        } else {
          const [, T, x] = b;
          w = T, v = x || "";
        }
        const C = r(w.trim());
        return {
          type: e,
          raw: b[0],
          content: v.trim(),
          attributes: C
        };
      }
    },
    renderMarkdown: (f) => {
      let p = "";
      o ? p = o(f) : f.content && f.content.length > 0 && (p = f.content.filter((v) => v.type === "text").map((v) => v.text).join(""));
      const h = d(f.attrs || {}), m = i(h), b = m ? ` ${m}` : "";
      return l ? `[${c}${b}]` : `[${c}${b}]${p}[/${c}]`;
    }
  };
}
function yd(t, e, n) {
  var o, r, i, s;
  const l = t.split(`
`), a = [];
  let c = "", d = 0;
  const u = e.baseIndentSize || 2;
  for (; d < l.length; ) {
    const f = l[d], p = f.match(e.itemPattern);
    if (!p) {
      if (a.length > 0)
        break;
      if (f.trim() === "") {
        d += 1;
        continue;
      } else
        return;
    }
    const h = e.extractItemData(p), { indentLevel: m, mainContent: b } = h;
    c = `${c}${f}
`;
    const v = [b];
    for (d += 1; d < l.length; ) {
      const x = l[d];
      if (x.trim() === "") {
        const S = l.slice(d + 1).findIndex((D) => D.trim() !== "");
        if (S === -1)
          break;
        if ((((r = (o = l[d + 1 + S].match(/^(\s*)/)) == null ? void 0 : o[1]) == null ? void 0 : r.length) || 0) > m) {
          v.push(x), c = `${c}${x}
`, d += 1;
          continue;
        } else
          break;
      }
      if ((((s = (i = x.match(/^(\s*)/)) == null ? void 0 : i[1]) == null ? void 0 : s.length) || 0) > m)
        v.push(x), c = `${c}${x}
`, d += 1;
      else
        break;
    }
    let w;
    const C = v.slice(1);
    if (C.length > 0) {
      const x = C.map((A) => A.slice(m + u)).join(`
`);
      x.trim() && (e.customNestedParser ? w = e.customNestedParser(x) : w = n.blockTokens(x));
    }
    const T = e.createToken(h, w);
    a.push(T);
  }
  if (a.length !== 0)
    return {
      items: a,
      raw: c.trim()
    };
}
function Mu(t, e, n, o) {
  if (!t || !Array.isArray(t.content))
    return "";
  const r = typeof n == "function" ? n(o) : n, [i, ...s] = t.content, l = e.renderChildren([i]), a = [`${r}${l}`];
  return s && s.length > 0 && s.forEach((c) => {
    const d = e.renderChildren([c]);
    if (d) {
      const u = d.split(`
`).map((f) => f ? e.indent(f) : "").join(`
`);
      a.push(u);
    }
  }), a.join(`
`);
}
function KC(t, e, n = {}) {
  const { state: o } = e, { doc: r, tr: i } = o, s = t;
  r.descendants((l, a) => {
    const c = i.mapping.map(a), d = i.mapping.map(a) + l.nodeSize;
    let u = null;
    if (l.marks.forEach((p) => {
      if (p !== s)
        return !1;
      u = p;
    }), !u)
      return;
    let f = !1;
    if (Object.keys(n).forEach((p) => {
      n[p] !== u.attrs[p] && (f = !0);
    }), f) {
      const p = t.type.create({
        ...t.attrs,
        ...n
      });
      i.removeMark(c, d, t.type), i.addMark(c, d, p);
    }
  }), i.docChanged && e.view.dispatch(i);
}
var go = class ty extends Tu {
  constructor() {
    super(...arguments), this.type = "node";
  }
  /**
   * Create a new Node instance
   * @param config - Node configuration object or a function that returns a configuration object
   */
  static create(e = {}) {
    const n = typeof e == "function" ? e() : e;
    return new ty(n);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const n = typeof e == "function" ? e() : e;
    return super.extend(n);
  }
};
function Yr(t) {
  return new AC({
    find: t.find,
    handler: ({ state: e, range: n, match: o, pasteEvent: r }) => {
      const i = Je(t.getAttributes, void 0, o, r);
      if (i === !1 || i === null)
        return null;
      const { tr: s } = e, l = o[o.length - 1], a = o[0];
      let c = n.to;
      if (l) {
        const d = a.search(/\S/), u = n.from + a.indexOf(l), f = u + l.length;
        if (Cu(n.from, n.to, e.doc).filter((h) => h.mark.type.excluded.find((b) => b === t.type && b !== h.mark.type)).filter((h) => h.to > u).length)
          return null;
        f < n.to && s.delete(f, n.to), u > n.from && s.delete(n.from + d, u), c = n.from + d + l.length, s.addMark(n.from + d, c, t.type.create(i || {})), s.removeStoredMark(t.type);
      }
    }
  });
}
function sh(t) {
  return Cv((e, n) => ({
    get() {
      return e(), t;
    },
    set(o) {
      t = o, requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          n();
        });
      });
    }
  }));
}
var GC = class extends FC {
  constructor(t = {}) {
    return super(t), this.contentComponent = null, this.appContext = null, this.reactiveState = sh(this.view.state), this.reactiveExtensionStorage = sh(this.extensionStorage), this.on("beforeTransaction", ({ nextState: e }) => {
      this.reactiveState.value = e, this.reactiveExtensionStorage.value = this.extensionStorage;
    }), Jh(this);
  }
  get state() {
    return this.reactiveState ? this.reactiveState.value : this.view.state;
  }
  get storage() {
    return this.reactiveExtensionStorage ? this.reactiveExtensionStorage.value : super.storage;
  }
  /**
   * Register a ProseMirror plugin.
   */
  registerPlugin(t, e) {
    const n = super.registerPlugin(t, e);
    return this.reactiveState && (this.reactiveState.value = n), n;
  }
  /**
   * Unregister a ProseMirror plugin.
   */
  unregisterPlugin(t) {
    const e = super.unregisterPlugin(t);
    return this.reactiveState && e && (this.reactiveState.value = e), e;
  }
}, JC = /* @__PURE__ */ kt({
  name: "EditorContent",
  props: {
    editor: {
      default: null,
      type: Object
    }
  },
  setup(t) {
    const e = ue(), n = ya();
    return Bx(() => {
      const o = t.editor;
      o && o.options.element && e.value && We(() => {
        var r;
        if (!e.value || !((r = o.view.dom) != null && r.firstChild))
          return;
        const i = z(e.value);
        e.value.append(o.view.dom), o.contentComponent = n.ctx._, n && (o.appContext = {
          ...n.appContext,
          // Vue internally uses prototype chain to forward/shadow injects across the entire component chain
          // so don't use object spread operator or 'Object.assign' and just set `provides` as is on editor's appContext
          // @ts-expect-error forward instance's 'provides' into appContext
          provides: n.provides
        }), o.setOptions({
          element: i
        }), o.createNodeViews();
      });
    }), Wd(() => {
      const o = t.editor;
      o && (o.contentComponent = null, o.appContext = null);
    }), { rootEl: e };
  },
  render() {
    return gl("div", {
      ref: (t) => {
        this.rootEl = t;
      }
    });
  }
}), XC = (t = {}) => {
  const e = wv();
  return ei(() => {
    e.value = new GC(t);
  }), Wd(() => {
    var n, o, r;
    const i = (n = e.value) == null ? void 0 : n.view.dom, s = i == null ? void 0 : i.cloneNode(!0);
    (o = i == null ? void 0 : i.parentNode) == null || o.replaceChild(s, i), (r = e.value) == null || r.destroy();
  }), e;
}, YC = go.create({
  name: "doc",
  topNode: !0,
  content: "block+",
  renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `

`) : ""
}), QC = YC, ZC = go.create({
  name: "paragraph",
  priority: 1e3,
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  group: "block",
  content: "inline*",
  parseHTML() {
    return [{ tag: "p" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["p", Zt(this.options.HTMLAttributes, t), 0];
  },
  parseMarkdown: (t, e) => {
    const n = t.tokens || [];
    return n.length === 1 && n[0].type === "image" ? e.parseChildren([n[0]]) : e.createNode(
      "paragraph",
      void 0,
      // no attributes for paragraph
      e.parseInline(n)
    );
  },
  renderMarkdown: (t, e) => !t || !Array.isArray(t.content) ? "" : e.renderChildren(t.content),
  addCommands() {
    return {
      setParagraph: () => ({ commands: t }) => t.setNode(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Alt-0": () => this.editor.commands.setParagraph()
    };
  }
}), ez = ZC, tz = go.create({
  name: "text",
  group: "inline",
  parseMarkdown: (t) => ({
    type: "text",
    text: t.text || ""
  }),
  renderMarkdown: (t) => t.text || ""
}), nz = tz, lh = (t, e) => {
  if (t === "slot")
    return 0;
  if (t instanceof Function)
    return t(e);
  const { children: n, ...o } = e ?? {};
  if (t === "svg")
    throw new Error("SVG elements are not supported in the JSX syntax, use the array syntax instead");
  return [t, o, n];
}, oz = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/, rz = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g, iz = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/, sz = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g, lz = ys.create({
  name: "bold",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  parseHTML() {
    return [
      {
        tag: "strong"
      },
      {
        tag: "b",
        getAttrs: (t) => t.style.fontWeight !== "normal" && null
      },
      {
        style: "font-weight=400",
        clearMark: (t) => t.type.name === this.name
      },
      {
        style: "font-weight",
        getAttrs: (t) => /^(bold(er)?|[5-9]\d{2,})$/.test(t) && null
      }
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    return /* @__PURE__ */ lh("strong", { ...Zt(this.options.HTMLAttributes, t), children: /* @__PURE__ */ lh("slot", {}) });
  },
  markdownTokenName: "strong",
  parseMarkdown: (t, e) => e.applyMark("bold", e.parseInline(t.tokens || [])),
  renderMarkdown: (t, e) => `**${e.renderChildren(t)}**`,
  addCommands() {
    return {
      setBold: () => ({ commands: t }) => t.setMark(this.name),
      toggleBold: () => ({ commands: t }) => t.toggleMark(this.name),
      unsetBold: () => ({ commands: t }) => t.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-b": () => this.editor.commands.toggleBold(),
      "Mod-B": () => this.editor.commands.toggleBold()
    };
  },
  addInputRules() {
    return [
      ns({
        find: oz,
        type: this.type
      }),
      ns({
        find: iz,
        type: this.type
      })
    ];
  },
  addPasteRules() {
    return [
      Yr({
        find: rz,
        type: this.type
      }),
      Yr({
        find: sz,
        type: this.type
      })
    ];
  }
}), az = lz, cz = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/, dz = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g, uz = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/, fz = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g, pz = ys.create({
  name: "italic",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  parseHTML() {
    return [
      {
        tag: "em"
      },
      {
        tag: "i",
        getAttrs: (t) => t.style.fontStyle !== "normal" && null
      },
      {
        style: "font-style=normal",
        clearMark: (t) => t.type.name === this.name
      },
      {
        style: "font-style=italic"
      }
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["em", Zt(this.options.HTMLAttributes, t), 0];
  },
  addCommands() {
    return {
      setItalic: () => ({ commands: t }) => t.setMark(this.name),
      toggleItalic: () => ({ commands: t }) => t.toggleMark(this.name),
      unsetItalic: () => ({ commands: t }) => t.unsetMark(this.name)
    };
  },
  markdownTokenName: "em",
  parseMarkdown: (t, e) => e.applyMark("italic", e.parseInline(t.tokens || [])),
  renderMarkdown: (t, e) => `*${e.renderChildren(t)}*`,
  addKeyboardShortcuts() {
    return {
      "Mod-i": () => this.editor.commands.toggleItalic(),
      "Mod-I": () => this.editor.commands.toggleItalic()
    };
  },
  addInputRules() {
    return [
      ns({
        find: cz,
        type: this.type
      }),
      ns({
        find: uz,
        type: this.type
      })
    ];
  },
  addPasteRules() {
    return [
      Yr({
        find: dz,
        type: this.type
      }),
      Yr({
        find: fz,
        type: this.type
      })
    ];
  }
}), hz = pz, mz = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/, gz = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g, bz = ys.create({
  name: "strike",
  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },
  parseHTML() {
    return [
      {
        tag: "s"
      },
      {
        tag: "del"
      },
      {
        tag: "strike"
      },
      {
        style: "text-decoration",
        consuming: !1,
        getAttrs: (t) => t.includes("line-through") ? {} : !1
      }
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["s", Zt(this.options.HTMLAttributes, t), 0];
  },
  markdownTokenName: "del",
  parseMarkdown: (t, e) => e.applyMark("strike", e.parseInline(t.tokens || [])),
  renderMarkdown: (t, e) => `~~${e.renderChildren(t)}~~`,
  addCommands() {
    return {
      setStrike: () => ({ commands: t }) => t.setMark(this.name),
      toggleStrike: () => ({ commands: t }) => t.toggleMark(this.name),
      unsetStrike: () => ({ commands: t }) => t.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-s": () => this.editor.commands.toggleStrike()
    };
  },
  addInputRules() {
    return [
      ns({
        find: mz,
        type: this.type
      })
    ];
  },
  addPasteRules() {
    return [
      Yr({
        find: gz,
        type: this.type
      })
    ];
  }
}), yz = bz, vz = Object.defineProperty, xz = (t, e) => {
  for (var n in e)
    vz(t, n, { get: e[n], enumerable: !0 });
}, wz = "listItem", ah = "textStyle", ch = /^\s*([-+*])\s$/, ny = go.create({
  name: "bulletList",
  addOptions() {
    return {
      itemTypeName: "listItem",
      HTMLAttributes: {},
      keepMarks: !1,
      keepAttributes: !1
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  parseHTML() {
    return [{ tag: "ul" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["ul", Zt(this.options.HTMLAttributes, t), 0];
  },
  markdownTokenName: "list",
  parseMarkdown: (t, e) => t.type !== "list" || t.ordered ? [] : {
    type: "bulletList",
    content: t.items ? e.parseChildren(t.items) : []
  },
  renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "",
  markdownOptions: {
    indentsContent: !0
  },
  addCommands() {
    return {
      toggleBulletList: () => ({ commands: t, chain: e }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(wz, this.editor.getAttributes(ah)).run() : t.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-8": () => this.editor.commands.toggleBulletList()
    };
  },
  addInputRules() {
    let t = rs({
      find: ch,
      type: this.type
    });
    return (this.options.keepMarks || this.options.keepAttributes) && (t = rs({
      find: ch,
      type: this.type,
      keepMarks: this.options.keepMarks,
      keepAttributes: this.options.keepAttributes,
      getAttributes: () => this.editor.getAttributes(ah),
      editor: this.editor
    })), [t];
  }
}), oy = go.create({
  name: "listItem",
  addOptions() {
    return {
      HTMLAttributes: {},
      bulletListTypeName: "bulletList",
      orderedListTypeName: "orderedList"
    };
  },
  content: "paragraph block*",
  defining: !0,
  parseHTML() {
    return [
      {
        tag: "li"
      }
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["li", Zt(this.options.HTMLAttributes, t), 0];
  },
  markdownTokenName: "list_item",
  parseMarkdown: (t, e) => {
    if (t.type !== "list_item")
      return [];
    let n = [];
    if (t.tokens && t.tokens.length > 0)
      if (t.tokens.some((r) => r.type === "paragraph"))
        n = e.parseChildren(t.tokens);
      else {
        const r = t.tokens[0];
        if (r && r.type === "text" && r.tokens && r.tokens.length > 0) {
          if (n = [
            {
              type: "paragraph",
              content: e.parseInline(r.tokens)
            }
          ], t.tokens.length > 1) {
            const s = t.tokens.slice(1), l = e.parseChildren(s);
            n.push(...l);
          }
        } else
          n = e.parseChildren(t.tokens);
      }
    return n.length === 0 && (n = [
      {
        type: "paragraph",
        content: []
      }
    ]), {
      type: "listItem",
      content: n
    };
  },
  renderMarkdown: (t, e, n) => Mu(
    t,
    e,
    (o) => o.parentType === "bulletList" ? "- " : o.parentType === "orderedList" ? `${o.index + 1}. ` : "- ",
    n
  ),
  addKeyboardShortcuts() {
    return {
      Enter: () => this.editor.commands.splitListItem(this.name),
      Tab: () => this.editor.commands.sinkListItem(this.name),
      "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
    };
  }
}), kz = {};
xz(kz, {
  findListItemPos: () => vs,
  getNextListDepth: () => Au,
  handleBackspace: () => vd,
  handleDelete: () => xd,
  hasListBefore: () => ry,
  hasListItemAfter: () => Ez,
  hasListItemBefore: () => iy,
  listItemHasSubList: () => sy,
  nextListIsDeeper: () => ly,
  nextListIsHigher: () => ay
});
var vs = (t, e) => {
  const { $from: n } = e.selection, o = pt(t, e.schema);
  let r = null, i = n.depth, s = n.pos, l = null;
  for (; i > 0 && l === null; )
    r = n.node(i), r.type === o ? l = i : (i -= 1, s -= 1);
  return l === null ? null : { $pos: e.doc.resolve(s), depth: l };
}, Au = (t, e) => {
  const n = vs(t, e);
  if (!n)
    return !1;
  const [, o] = nC(e, t, n.$pos.pos + 4);
  return o;
}, ry = (t, e, n) => {
  const { $anchor: o } = t.selection, r = Math.max(0, o.pos - 2), i = t.doc.resolve(r).node();
  return !(!i || !n.includes(i.type.name));
}, iy = (t, e) => {
  var n;
  const { $anchor: o } = e.selection, r = e.doc.resolve(o.pos - 2);
  return !(r.index() === 0 || ((n = r.nodeBefore) == null ? void 0 : n.type.name) !== t);
}, sy = (t, e, n) => {
  if (!n)
    return !1;
  const o = pt(t, e.schema);
  let r = !1;
  return n.descendants((i) => {
    i.type === o && (r = !0);
  }), r;
}, vd = (t, e, n) => {
  if (t.commands.undoInputRule())
    return !0;
  if (t.state.selection.from !== t.state.selection.to)
    return !1;
  if (!Bo(t.state, e) && ry(t.state, e, n)) {
    const { $anchor: l } = t.state.selection, a = t.state.doc.resolve(l.before() - 1), c = [];
    a.node().descendants((f, p) => {
      f.type.name === e && c.push({ node: f, pos: p });
    });
    const d = c.at(-1);
    if (!d)
      return !1;
    const u = t.state.doc.resolve(a.start() + d.pos + 1);
    return t.chain().cut({ from: l.start() - 1, to: l.end() + 1 }, u.end()).joinForward().run();
  }
  if (!Bo(t.state, e) || !sC(t.state))
    return !1;
  const o = vs(e, t.state);
  if (!o)
    return !1;
  const i = t.state.doc.resolve(o.$pos.pos - 2).node(o.depth), s = sy(e, t.state, i);
  return iy(e, t.state) && !s ? t.commands.joinItemBackward() : t.chain().liftListItem(e).run();
}, ly = (t, e) => {
  const n = Au(t, e), o = vs(t, e);
  return !o || !n ? !1 : n > o.depth;
}, ay = (t, e) => {
  const n = Au(t, e), o = vs(t, e);
  return !o || !n ? !1 : n < o.depth;
}, xd = (t, e) => {
  if (!Bo(t.state, e) || !iC(t.state, e))
    return !1;
  const { selection: n } = t.state, { $from: o, $to: r } = n;
  return !n.empty && o.sameParent(r) ? !1 : ly(e, t.state) ? t.chain().focus(t.state.selection.from + 4).lift(e).joinBackward().run() : ay(e, t.state) ? t.chain().joinForward().joinBackward().run() : t.commands.joinItemForward();
}, Ez = (t, e) => {
  var n;
  const { $anchor: o } = e.selection, r = e.doc.resolve(o.pos - o.parentOffset - 2);
  return !(r.index() === r.parent.childCount - 1 || ((n = r.nodeAfter) == null ? void 0 : n.type.name) !== t);
}, Sz = On.create({
  name: "listKeymap",
  addOptions() {
    return {
      listTypes: [
        {
          itemName: "listItem",
          wrapperNames: ["bulletList", "orderedList"]
        },
        {
          itemName: "taskItem",
          wrapperNames: ["taskList"]
        }
      ]
    };
  },
  addKeyboardShortcuts() {
    return {
      Delete: ({ editor: t }) => {
        let e = !1;
        return this.options.listTypes.forEach(({ itemName: n }) => {
          t.state.schema.nodes[n] !== void 0 && xd(t, n) && (e = !0);
        }), e;
      },
      "Mod-Delete": ({ editor: t }) => {
        let e = !1;
        return this.options.listTypes.forEach(({ itemName: n }) => {
          t.state.schema.nodes[n] !== void 0 && xd(t, n) && (e = !0);
        }), e;
      },
      Backspace: ({ editor: t }) => {
        let e = !1;
        return this.options.listTypes.forEach(({ itemName: n, wrapperNames: o }) => {
          t.state.schema.nodes[n] !== void 0 && vd(t, n, o) && (e = !0);
        }), e;
      },
      "Mod-Backspace": ({ editor: t }) => {
        let e = !1;
        return this.options.listTypes.forEach(({ itemName: n, wrapperNames: o }) => {
          t.state.schema.nodes[n] !== void 0 && vd(t, n, o) && (e = !0);
        }), e;
      }
    };
  }
}), dh = /^(\s*)(\d+)\.\s+(.*)$/, Cz = /^\s/;
function zz(t) {
  const e = [];
  let n = 0, o = 0;
  for (; n < t.length; ) {
    const r = t[n], i = r.match(dh);
    if (!i)
      break;
    const [, s, l, a] = i, c = s.length;
    let d = a, u = n + 1;
    const f = [r];
    for (; u < t.length; ) {
      const p = t[u];
      if (p.match(dh))
        break;
      if (p.trim() === "")
        f.push(p), d += `
`, u += 1;
      else if (p.match(Cz))
        f.push(p), d += `
${p.slice(c + 2)}`, u += 1;
      else
        break;
    }
    e.push({
      indent: c,
      number: parseInt(l, 10),
      content: d.trim(),
      raw: f.join(`
`)
    }), o = u, n = u;
  }
  return [e, o];
}
function cy(t, e, n) {
  var o;
  const r = [];
  let i = 0;
  for (; i < t.length; ) {
    const s = t[i];
    if (s.indent === e) {
      const l = s.content.split(`
`), a = ((o = l[0]) == null ? void 0 : o.trim()) || "", c = [];
      a && c.push({
        type: "paragraph",
        raw: a,
        tokens: n.inlineTokens(a)
      });
      const d = l.slice(1).join(`
`).trim();
      if (d) {
        const p = n.blockTokens(d);
        c.push(...p);
      }
      let u = i + 1;
      const f = [];
      for (; u < t.length && t[u].indent > e; )
        f.push(t[u]), u += 1;
      if (f.length > 0) {
        const p = Math.min(...f.map((m) => m.indent)), h = cy(f, p, n);
        c.push({
          type: "list",
          ordered: !0,
          start: f[0].number,
          items: h,
          raw: f.map((m) => m.raw).join(`
`)
        });
      }
      r.push({
        type: "list_item",
        raw: s.raw,
        tokens: c
      }), i = u;
    } else
      i += 1;
  }
  return r;
}
function Tz(t, e) {
  return t.map((n) => {
    if (n.type !== "list_item")
      return e.parseChildren([n])[0];
    const o = [];
    return n.tokens && n.tokens.length > 0 && n.tokens.forEach((r) => {
      if (r.type === "paragraph" || r.type === "list" || r.type === "blockquote" || r.type === "code")
        o.push(...e.parseChildren([r]));
      else if (r.type === "text" && r.tokens) {
        const i = e.parseChildren([r]);
        o.push({
          type: "paragraph",
          content: i
        });
      } else {
        const i = e.parseChildren([r]);
        i.length > 0 && o.push(...i);
      }
    }), {
      type: "listItem",
      content: o
    };
  });
}
var Nz = "listItem", uh = "textStyle", fh = /^(\d+)\.\s$/, dy = go.create({
  name: "orderedList",
  addOptions() {
    return {
      itemTypeName: "listItem",
      HTMLAttributes: {},
      keepMarks: !1,
      keepAttributes: !1
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  addAttributes() {
    return {
      start: {
        default: 1,
        parseHTML: (t) => t.hasAttribute("start") ? parseInt(t.getAttribute("start") || "", 10) : 1
      },
      type: {
        default: null,
        parseHTML: (t) => t.getAttribute("type")
      }
    };
  },
  parseHTML() {
    return [
      {
        tag: "ol"
      }
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    const { start: e, ...n } = t;
    return e === 1 ? ["ol", Zt(this.options.HTMLAttributes, n), 0] : ["ol", Zt(this.options.HTMLAttributes, t), 0];
  },
  markdownTokenName: "list",
  parseMarkdown: (t, e) => {
    if (t.type !== "list" || !t.ordered)
      return [];
    const n = t.start || 1, o = t.items ? Tz(t.items, e) : [];
    return n !== 1 ? {
      type: "orderedList",
      attrs: { start: n },
      content: o
    } : {
      type: "orderedList",
      content: o
    };
  },
  renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "",
  markdownTokenizer: {
    name: "orderedList",
    level: "block",
    start: (t) => {
      const e = t.match(/^(\s*)(\d+)\.\s+/), n = e == null ? void 0 : e.index;
      return n !== void 0 ? n : -1;
    },
    tokenize: (t, e, n) => {
      var o;
      const r = t.split(`
`), [i, s] = zz(r);
      if (i.length === 0)
        return;
      const l = cy(i, 0, n);
      return l.length === 0 ? void 0 : {
        type: "list",
        ordered: !0,
        start: ((o = i[0]) == null ? void 0 : o.number) || 1,
        items: l,
        raw: r.slice(0, s).join(`
`)
      };
    }
  },
  markdownOptions: {
    indentsContent: !0
  },
  addCommands() {
    return {
      toggleOrderedList: () => ({ commands: t, chain: e }) => this.options.keepAttributes ? e().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(Nz, this.editor.getAttributes(uh)).run() : t.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-7": () => this.editor.commands.toggleOrderedList()
    };
  },
  addInputRules() {
    let t = rs({
      find: fh,
      type: this.type,
      getAttributes: (e) => ({ start: +e[1] }),
      joinPredicate: (e, n) => n.childCount + n.attrs.start === +e[1]
    });
    return (this.options.keepMarks || this.options.keepAttributes) && (t = rs({
      find: fh,
      type: this.type,
      keepMarks: this.options.keepMarks,
      keepAttributes: this.options.keepAttributes,
      getAttributes: (e) => ({ start: +e[1], ...this.editor.getAttributes(uh) }),
      joinPredicate: (e, n) => n.childCount + n.attrs.start === +e[1],
      editor: this.editor
    })), [t];
  }
}), Oz = /^\s*(\[([( |x])?\])\s$/, Mz = go.create({
  name: "taskItem",
  addOptions() {
    return {
      nested: !1,
      HTMLAttributes: {},
      taskListTypeName: "taskList",
      a11y: void 0
    };
  },
  content() {
    return this.options.nested ? "paragraph block*" : "paragraph+";
  },
  defining: !0,
  addAttributes() {
    return {
      checked: {
        default: !1,
        keepOnSplit: !1,
        parseHTML: (t) => {
          const e = t.getAttribute("data-checked");
          return e === "" || e === "true";
        },
        renderHTML: (t) => ({
          "data-checked": t.checked
        })
      }
    };
  },
  parseHTML() {
    return [
      {
        tag: `li[data-type="${this.name}"]`,
        priority: 51
      }
    ];
  },
  renderHTML({ node: t, HTMLAttributes: e }) {
    return [
      "li",
      Zt(this.options.HTMLAttributes, e, {
        "data-type": this.name
      }),
      [
        "label",
        [
          "input",
          {
            type: "checkbox",
            checked: t.attrs.checked ? "checked" : null
          }
        ],
        ["span"]
      ],
      ["div", 0]
    ];
  },
  parseMarkdown: (t, e) => {
    const n = [];
    if (t.tokens && t.tokens.length > 0 ? n.push(e.createNode("paragraph", {}, e.parseInline(t.tokens))) : t.text ? n.push(e.createNode("paragraph", {}, [e.createNode("text", { text: t.text })])) : n.push(e.createNode("paragraph", {}, [])), t.nestedTokens && t.nestedTokens.length > 0) {
      const o = e.parseChildren(t.nestedTokens);
      n.push(...o);
    }
    return e.createNode("taskItem", { checked: t.checked || !1 }, n);
  },
  renderMarkdown: (t, e) => {
    var n;
    const r = `- [${(n = t.attrs) != null && n.checked ? "x" : " "}] `;
    return Mu(t, e, r);
  },
  addKeyboardShortcuts() {
    const t = {
      Enter: () => this.editor.commands.splitListItem(this.name),
      "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
    };
    return this.options.nested ? {
      ...t,
      Tab: () => this.editor.commands.sinkListItem(this.name)
    } : t;
  },
  addNodeView() {
    return ({ node: t, HTMLAttributes: e, getPos: n, editor: o }) => {
      const r = document.createElement("li"), i = document.createElement("label"), s = document.createElement("span"), l = document.createElement("input"), a = document.createElement("div"), c = (d) => {
        var u, f;
        l.ariaLabel = ((f = (u = this.options.a11y) == null ? void 0 : u.checkboxLabel) == null ? void 0 : f.call(u, d, l.checked)) || `Task item checkbox for ${d.textContent || "empty task item"}`;
      };
      return c(t), i.contentEditable = "false", l.type = "checkbox", l.addEventListener("mousedown", (d) => d.preventDefault()), l.addEventListener("change", (d) => {
        if (!o.isEditable && !this.options.onReadOnlyChecked) {
          l.checked = !l.checked;
          return;
        }
        const { checked: u } = d.target;
        o.isEditable && typeof n == "function" && o.chain().focus(void 0, { scrollIntoView: !1 }).command(({ tr: f }) => {
          const p = n();
          if (typeof p != "number")
            return !1;
          const h = f.doc.nodeAt(p);
          return f.setNodeMarkup(p, void 0, {
            ...h == null ? void 0 : h.attrs,
            checked: u
          }), !0;
        }).run(), !o.isEditable && this.options.onReadOnlyChecked && (this.options.onReadOnlyChecked(t, u) || (l.checked = !l.checked));
      }), Object.entries(this.options.HTMLAttributes).forEach(([d, u]) => {
        r.setAttribute(d, u);
      }), r.dataset.checked = t.attrs.checked, l.checked = t.attrs.checked, i.append(l, s), r.append(i, a), Object.entries(e).forEach(([d, u]) => {
        r.setAttribute(d, u);
      }), {
        dom: r,
        contentDOM: a,
        update: (d) => d.type !== this.type ? !1 : (r.dataset.checked = d.attrs.checked, l.checked = d.attrs.checked, c(d), !0)
      };
    };
  },
  addInputRules() {
    return [
      rs({
        find: Oz,
        type: this.type,
        getAttributes: (t) => ({
          checked: t[t.length - 1] === "x"
        })
      })
    ];
  }
}), Az = go.create({
  name: "taskList",
  addOptions() {
    return {
      itemTypeName: "taskItem",
      HTMLAttributes: {}
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  parseHTML() {
    return [
      {
        tag: `ul[data-type="${this.name}"]`,
        priority: 51
      }
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["ul", Zt(this.options.HTMLAttributes, t, { "data-type": this.name }), 0];
  },
  parseMarkdown: (t, e) => e.createNode("taskList", {}, e.parseChildren(t.items || [])),
  renderMarkdown: (t, e) => t.content ? e.renderChildren(t.content, `
`) : "",
  markdownTokenizer: {
    name: "taskList",
    level: "block",
    start(t) {
      var e;
      const n = (e = t.match(/^\s*[-+*]\s+\[([ xX])\]\s+/)) == null ? void 0 : e.index;
      return n !== void 0 ? n : -1;
    },
    tokenize(t, e, n) {
      const o = (i) => {
        const s = yd(
          i,
          {
            itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
            extractItemData: (l) => ({
              indentLevel: l[1].length,
              mainContent: l[4],
              checked: l[3].toLowerCase() === "x"
            }),
            createToken: (l, a) => ({
              type: "taskItem",
              raw: "",
              mainContent: l.mainContent,
              indentLevel: l.indentLevel,
              checked: l.checked,
              text: l.mainContent,
              tokens: n.inlineTokens(l.mainContent),
              nestedTokens: a
            }),
            // Allow recursive nesting
            customNestedParser: o
          },
          n
        );
        return s ? [
          {
            type: "taskList",
            raw: s.raw,
            items: s.items
          }
        ] : n.blockTokens(i);
      }, r = yd(
        t,
        {
          itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
          extractItemData: (i) => ({
            indentLevel: i[1].length,
            mainContent: i[4],
            checked: i[3].toLowerCase() === "x"
          }),
          createToken: (i, s) => ({
            type: "taskItem",
            raw: "",
            mainContent: i.mainContent,
            indentLevel: i.indentLevel,
            checked: i.checked,
            text: i.mainContent,
            tokens: n.inlineTokens(i.mainContent),
            nestedTokens: s
          }),
          // Use the recursive parser for nested content
          customNestedParser: o
        },
        n
      );
      if (r)
        return {
          type: "taskList",
          raw: r.raw,
          items: r.items
        };
    }
  },
  markdownOptions: {
    indentsContent: !0
  },
  addCommands() {
    return {
      toggleTaskList: () => ({ commands: t }) => t.toggleList(this.name, this.options.itemTypeName)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-9": () => this.editor.commands.toggleTaskList()
    };
  }
});
On.create({
  name: "listKit",
  addExtensions() {
    const t = [];
    return this.options.bulletList !== !1 && t.push(ny.configure(this.options.bulletList)), this.options.listItem !== !1 && t.push(oy.configure(this.options.listItem)), this.options.listKeymap !== !1 && t.push(Sz.configure(this.options.listKeymap)), this.options.orderedList !== !1 && t.push(dy.configure(this.options.orderedList)), this.options.taskItem !== !1 && t.push(Mz.configure(this.options.taskItem)), this.options.taskList !== !1 && t.push(Az.configure(this.options.taskList)), t;
  }
});
var _z = ny, Iz = dy, Dz = oy, Rz = go.create({
  name: "hardBreak",
  markdownTokenName: "br",
  addOptions() {
    return {
      keepMarks: !0,
      HTMLAttributes: {}
    };
  },
  inline: !0,
  group: "inline",
  selectable: !1,
  linebreakReplacement: !0,
  parseHTML() {
    return [{ tag: "br" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["br", Zt(this.options.HTMLAttributes, t)];
  },
  renderText() {
    return `
`;
  },
  renderMarkdown: () => `  
`,
  parseMarkdown: () => ({
    type: "hardBreak"
  }),
  addCommands() {
    return {
      setHardBreak: () => ({ commands: t, chain: e, state: n, editor: o }) => t.first([
        () => t.exitCode(),
        () => t.command(() => {
          const { selection: r, storedMarks: i } = n;
          if (r.$from.parent.type.spec.isolating)
            return !1;
          const { keepMarks: s } = this.options, { splittableMarks: l } = o.extensionManager, a = i || r.$to.parentOffset && r.$from.marks();
          return e().insertContent({ type: this.name }).command(({ tr: c, dispatch: d }) => {
            if (d && a && s) {
              const u = a.filter((f) => l.includes(f.type.name));
              c.ensureMarks(u);
            }
            return !0;
          }).run();
        })
      ])
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Enter": () => this.editor.commands.setHardBreak(),
      "Shift-Enter": () => this.editor.commands.setHardBreak()
    };
  }
}), Pz = Rz;
const $z = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3nlop4pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2o0dyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos4niper7kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rckmsd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0stone5umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5mögensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12bcam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2olterskluwer11odside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2", Lz = "ελ1υ2бг1ел3дети4ею2католик6ом3мкд2он1сква6онлайн5рг3рус2ф2сайт3рб3укр3қаз3հայ3ישראל5קום3ابوظبي5رامكو5لاردن4بحرين5جزائر5سعودية6عليان5مغرب5مارات5یران5بارت2زار4يتك3ھارت5تونس4سودان3رية5شبكة4عراق2ب2مان4فلسطين6قطر3كاثوليك6وم3مصر2ليسيا5وريتانيا7قع4همراه5پاکستان7ڀارت4कॉम3नेट3भारत0म्3ोत5संगठन5বাংলা5ভারত2ৰত4ਭਾਰਤ4ભારત4ଭାରତ4இந்தியா6லங்கை6சிங்கப்பூர்11భారత్5ಭಾರತ4ഭാരതം5ලංකා4คอม3ไทย3ລາວ3გე2みんな3アマゾン4クラウド4グーグル4コム2ストア3セール3ファッション6ポイント4世界2中信1国1國1文网3亚马逊3企业2佛山2信息2健康2八卦2公司1益2台湾1灣2商城1店1标2嘉里0大酒店5在线2大拿2天主教3娱乐2家電2广东2微博2慈善2我爱你3手机2招聘2政务1府2新加坡2闻2时尚2書籍2机构2淡马锡3游戏2澳門2点看2移动2组织机构4网址1店1站1络2联通2谷歌2购物2通販2集团2電訊盈科4飞利浦3食品2餐厅2香格里拉3港2닷넷1컴2삼성2한국2", wd = "numeric", kd = "ascii", Ed = "alpha", Di = "asciinumeric", xi = "alphanumeric", Sd = "domain", uy = "emoji", Vz = "scheme", Fz = "slashscheme", xc = "whitespace";
function jz(t, e) {
  return t in e || (e[t] = []), e[t];
}
function sr(t, e, n) {
  e[wd] && (e[Di] = !0, e[xi] = !0), e[kd] && (e[Di] = !0, e[Ed] = !0), e[Di] && (e[xi] = !0), e[Ed] && (e[xi] = !0), e[xi] && (e[Sd] = !0), e[uy] && (e[Sd] = !0);
  for (const o in e) {
    const r = jz(o, n);
    r.indexOf(t) < 0 && r.push(t);
  }
}
function Bz(t, e) {
  const n = {};
  for (const o in e)
    e[o].indexOf(t) >= 0 && (n[o] = !0);
  return n;
}
function Yt(t = null) {
  this.j = {}, this.jr = [], this.jd = null, this.t = t;
}
Yt.groups = {};
Yt.prototype = {
  accepts() {
    return !!this.t;
  },
  /**
   * Follow an existing transition from the given input to the next state.
   * Does not mutate.
   * @param {string} input character or token type to transition on
   * @returns {?State<T>} the next state, if any
   */
  go(t) {
    const e = this, n = e.j[t];
    if (n)
      return n;
    for (let o = 0; o < e.jr.length; o++) {
      const r = e.jr[o][0], i = e.jr[o][1];
      if (i && r.test(t))
        return i;
    }
    return e.jd;
  },
  /**
   * Whether the state has a transition for the given input. Set the second
   * argument to true to only look for an exact match (and not a default or
   * regular-expression-based transition)
   * @param {string} input
   * @param {boolean} exactOnly
   */
  has(t, e = !1) {
    return e ? t in this.j : !!this.go(t);
  },
  /**
   * Short for "transition all"; create a transition from the array of items
   * in the given list to the same final resulting state.
   * @param {string | string[]} inputs Group of inputs to transition on
   * @param {Transition<T> | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   */
  ta(t, e, n, o) {
    for (let r = 0; r < t.length; r++)
      this.tt(t[r], e, n, o);
  },
  /**
   * Short for "take regexp transition"; defines a transition for this state
   * when it encounters a token which matches the given regular expression
   * @param {RegExp} regexp Regular expression transition (populate first)
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   * @returns {State<T>} taken after the given input
   */
  tr(t, e, n, o) {
    o = o || Yt.groups;
    let r;
    return e && e.j ? r = e : (r = new Yt(e), n && o && sr(e, n, o)), this.jr.push([t, r]), r;
  },
  /**
   * Short for "take transitions", will take as many sequential transitions as
   * the length of the given input and returns the
   * resulting final state.
   * @param {string | string[]} input
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   * @returns {State<T>} taken after the given input
   */
  ts(t, e, n, o) {
    let r = this;
    const i = t.length;
    if (!i)
      return r;
    for (let s = 0; s < i - 1; s++)
      r = r.tt(t[s]);
    return r.tt(t[i - 1], e, n, o);
  },
  /**
   * Short for "take transition", this is a method for building/working with
   * state machines.
   *
   * If a state already exists for the given input, returns it.
   *
   * If a token is specified, that state will emit that token when reached by
   * the linkify engine.
   *
   * If no state exists, it will be initialized with some default transitions
   * that resemble existing default transitions.
   *
   * If a state is given for the second argument, that state will be
   * transitioned to on the given input regardless of what that input
   * previously did.
   *
   * Specify a token group flags to define groups that this token belongs to.
   * The token will be added to corresponding entires in the given groups
   * object.
   *
   * @param {string} input character, token type to transition on
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of groups
   * @returns {State<T>} taken after the given input
   */
  tt(t, e, n, o) {
    o = o || Yt.groups;
    const r = this;
    if (e && e.j)
      return r.j[t] = e, e;
    const i = e;
    let s, l = r.go(t);
    if (l ? (s = new Yt(), Object.assign(s.j, l.j), s.jr.push.apply(s.jr, l.jr), s.jd = l.jd, s.t = l.t) : s = new Yt(), i) {
      if (o)
        if (s.t && typeof s.t == "string") {
          const a = Object.assign(Bz(s.t, o), n);
          sr(i, a, o);
        } else n && sr(i, n, o);
      s.t = i;
    }
    return r.j[t] = s, s;
  }
};
const Oe = (t, e, n, o, r) => t.ta(e, n, o, r), rt = (t, e, n, o, r) => t.tr(e, n, o, r), ph = (t, e, n, o, r) => t.ts(e, n, o, r), ne = (t, e, n, o, r) => t.tt(e, n, o, r), no = "WORD", Cd = "UWORD", fy = "ASCIINUMERICAL", py = "ALPHANUMERICAL", is = "LOCALHOST", zd = "TLD", Td = "UTLD", el = "SCHEME", $r = "SLASH_SCHEME", _u = "NUM", Nd = "WS", Iu = "NL", Ri = "OPENBRACE", Pi = "CLOSEBRACE", Dl = "OPENBRACKET", Rl = "CLOSEBRACKET", Pl = "OPENPAREN", $l = "CLOSEPAREN", Ll = "OPENANGLEBRACKET", Vl = "CLOSEANGLEBRACKET", Fl = "FULLWIDTHLEFTPAREN", jl = "FULLWIDTHRIGHTPAREN", Bl = "LEFTCORNERBRACKET", Hl = "RIGHTCORNERBRACKET", Ul = "LEFTWHITECORNERBRACKET", Wl = "RIGHTWHITECORNERBRACKET", ql = "FULLWIDTHLESSTHAN", Kl = "FULLWIDTHGREATERTHAN", Gl = "AMPERSAND", Jl = "APOSTROPHE", Xl = "ASTERISK", So = "AT", Yl = "BACKSLASH", Ql = "BACKTICK", Zl = "CARET", zo = "COLON", Du = "COMMA", ea = "DOLLAR", Dn = "DOT", ta = "EQUALS", Ru = "EXCLAMATION", cn = "HYPHEN", $i = "PERCENT", na = "PIPE", oa = "PLUS", ra = "POUND", Li = "QUERY", Pu = "QUOTE", hy = "FULLWIDTHMIDDLEDOT", $u = "SEMI", Rn = "SLASH", Vi = "TILDE", ia = "UNDERSCORE", my = "EMOJI", sa = "SYM";
var gy = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ALPHANUMERICAL: py,
  AMPERSAND: Gl,
  APOSTROPHE: Jl,
  ASCIINUMERICAL: fy,
  ASTERISK: Xl,
  AT: So,
  BACKSLASH: Yl,
  BACKTICK: Ql,
  CARET: Zl,
  CLOSEANGLEBRACKET: Vl,
  CLOSEBRACE: Pi,
  CLOSEBRACKET: Rl,
  CLOSEPAREN: $l,
  COLON: zo,
  COMMA: Du,
  DOLLAR: ea,
  DOT: Dn,
  EMOJI: my,
  EQUALS: ta,
  EXCLAMATION: Ru,
  FULLWIDTHGREATERTHAN: Kl,
  FULLWIDTHLEFTPAREN: Fl,
  FULLWIDTHLESSTHAN: ql,
  FULLWIDTHMIDDLEDOT: hy,
  FULLWIDTHRIGHTPAREN: jl,
  HYPHEN: cn,
  LEFTCORNERBRACKET: Bl,
  LEFTWHITECORNERBRACKET: Ul,
  LOCALHOST: is,
  NL: Iu,
  NUM: _u,
  OPENANGLEBRACKET: Ll,
  OPENBRACE: Ri,
  OPENBRACKET: Dl,
  OPENPAREN: Pl,
  PERCENT: $i,
  PIPE: na,
  PLUS: oa,
  POUND: ra,
  QUERY: Li,
  QUOTE: Pu,
  RIGHTCORNERBRACKET: Hl,
  RIGHTWHITECORNERBRACKET: Wl,
  SCHEME: el,
  SEMI: $u,
  SLASH: Rn,
  SLASH_SCHEME: $r,
  SYM: sa,
  TILDE: Vi,
  TLD: zd,
  UNDERSCORE: ia,
  UTLD: Td,
  UWORD: Cd,
  WORD: no,
  WS: Nd
});
const Qn = /[a-z]/, hi = new RegExp("\\p{L}", "u"), wc = new RegExp("\\p{Emoji}", "u"), Zn = /\d/, kc = /\s/, hh = "\r", Ec = `
`, Hz = "️", Uz = "‍", Sc = "￼";
let $s = null, Ls = null;
function Wz(t = []) {
  const e = {};
  Yt.groups = e;
  const n = new Yt();
  $s == null && ($s = mh($z)), Ls == null && (Ls = mh(Lz)), ne(n, "'", Jl), ne(n, "{", Ri), ne(n, "}", Pi), ne(n, "[", Dl), ne(n, "]", Rl), ne(n, "(", Pl), ne(n, ")", $l), ne(n, "<", Ll), ne(n, ">", Vl), ne(n, "（", Fl), ne(n, "）", jl), ne(n, "「", Bl), ne(n, "」", Hl), ne(n, "『", Ul), ne(n, "』", Wl), ne(n, "＜", ql), ne(n, "＞", Kl), ne(n, "&", Gl), ne(n, "*", Xl), ne(n, "@", So), ne(n, "`", Ql), ne(n, "^", Zl), ne(n, ":", zo), ne(n, ",", Du), ne(n, "$", ea), ne(n, ".", Dn), ne(n, "=", ta), ne(n, "!", Ru), ne(n, "-", cn), ne(n, "%", $i), ne(n, "|", na), ne(n, "+", oa), ne(n, "#", ra), ne(n, "?", Li), ne(n, '"', Pu), ne(n, "/", Rn), ne(n, ";", $u), ne(n, "~", Vi), ne(n, "_", ia), ne(n, "\\", Yl), ne(n, "・", hy);
  const o = rt(n, Zn, _u, {
    [wd]: !0
  });
  rt(o, Zn, o);
  const r = rt(o, Qn, fy, {
    [Di]: !0
  }), i = rt(o, hi, py, {
    [xi]: !0
  }), s = rt(n, Qn, no, {
    [kd]: !0
  });
  rt(s, Zn, r), rt(s, Qn, s), rt(r, Zn, r), rt(r, Qn, r);
  const l = rt(n, hi, Cd, {
    [Ed]: !0
  });
  rt(l, Qn), rt(l, Zn, i), rt(l, hi, l), rt(i, Zn, i), rt(i, Qn), rt(i, hi, i);
  const a = ne(n, Ec, Iu, {
    [xc]: !0
  }), c = ne(n, hh, Nd, {
    [xc]: !0
  }), d = rt(n, kc, Nd, {
    [xc]: !0
  });
  ne(n, Sc, d), ne(c, Ec, a), ne(c, Sc, d), rt(c, kc, d), ne(d, hh), ne(d, Ec), rt(d, kc, d), ne(d, Sc, d);
  const u = rt(n, wc, my, {
    [uy]: !0
  });
  ne(u, "#"), rt(u, wc, u), ne(u, Hz, u);
  const f = ne(u, Uz);
  ne(f, "#"), rt(f, wc, u);
  const p = [[Qn, s], [Zn, r]], h = [[Qn, null], [hi, l], [Zn, i]];
  for (let m = 0; m < $s.length; m++)
    vo(n, $s[m], zd, no, p);
  for (let m = 0; m < Ls.length; m++)
    vo(n, Ls[m], Td, Cd, h);
  sr(zd, {
    tld: !0,
    ascii: !0
  }, e), sr(Td, {
    utld: !0,
    alpha: !0
  }, e), vo(n, "file", el, no, p), vo(n, "mailto", el, no, p), vo(n, "http", $r, no, p), vo(n, "https", $r, no, p), vo(n, "ftp", $r, no, p), vo(n, "ftps", $r, no, p), sr(el, {
    scheme: !0,
    ascii: !0
  }, e), sr($r, {
    slashscheme: !0,
    ascii: !0
  }, e), t = t.sort((m, b) => m[0] > b[0] ? 1 : -1);
  for (let m = 0; m < t.length; m++) {
    const b = t[m][0], w = t[m][1] ? {
      [Vz]: !0
    } : {
      [Fz]: !0
    };
    b.indexOf("-") >= 0 ? w[Sd] = !0 : Qn.test(b) ? Zn.test(b) ? w[Di] = !0 : w[kd] = !0 : w[wd] = !0, ph(n, b, b, w);
  }
  return ph(n, "localhost", is, {
    ascii: !0
  }), n.jd = new Yt(sa), {
    start: n,
    tokens: Object.assign({
      groups: e
    }, gy)
  };
}
function by(t, e) {
  const n = qz(e.replace(/[A-Z]/g, (l) => l.toLowerCase())), o = n.length, r = [];
  let i = 0, s = 0;
  for (; s < o; ) {
    let l = t, a = null, c = 0, d = null, u = -1, f = -1;
    for (; s < o && (a = l.go(n[s])); )
      l = a, l.accepts() ? (u = 0, f = 0, d = l) : u >= 0 && (u += n[s].length, f++), c += n[s].length, i += n[s].length, s++;
    i -= u, s -= f, c -= u, r.push({
      t: d.t,
      // token type/name
      v: e.slice(i - c, i),
      // string value
      s: i - c,
      // start index
      e: i
      // end index (excluding)
    });
  }
  return r;
}
function qz(t) {
  const e = [], n = t.length;
  let o = 0;
  for (; o < n; ) {
    let r = t.charCodeAt(o), i, s = r < 55296 || r > 56319 || o + 1 === n || (i = t.charCodeAt(o + 1)) < 56320 || i > 57343 ? t[o] : t.slice(o, o + 2);
    e.push(s), o += s.length;
  }
  return e;
}
function vo(t, e, n, o, r) {
  let i;
  const s = e.length;
  for (let l = 0; l < s - 1; l++) {
    const a = e[l];
    t.j[a] ? i = t.j[a] : (i = new Yt(o), i.jr = r.slice(), t.j[a] = i), t = i;
  }
  return i = new Yt(n), i.jr = r.slice(), t.j[e[s - 1]] = i, i;
}
function mh(t) {
  const e = [], n = [];
  let o = 0, r = "0123456789";
  for (; o < t.length; ) {
    let i = 0;
    for (; r.indexOf(t[o + i]) >= 0; )
      i++;
    if (i > 0) {
      e.push(n.join(""));
      for (let s = parseInt(t.substring(o, o + i), 10); s > 0; s--)
        n.pop();
      o += i;
    } else
      n.push(t[o]), o++;
  }
  return e;
}
const ss = {
  defaultProtocol: "http",
  events: null,
  format: gh,
  formatHref: gh,
  nl2br: !1,
  tagName: "a",
  target: null,
  rel: null,
  validate: !0,
  truncate: 1 / 0,
  className: null,
  attributes: null,
  ignoreTags: [],
  render: null
};
function Lu(t, e = null) {
  let n = Object.assign({}, ss);
  t && (n = Object.assign(n, t instanceof Lu ? t.o : t));
  const o = n.ignoreTags, r = [];
  for (let i = 0; i < o.length; i++)
    r.push(o[i].toUpperCase());
  this.o = n, e && (this.defaultRender = e), this.ignoreTags = r;
}
Lu.prototype = {
  o: ss,
  /**
   * @type string[]
   */
  ignoreTags: [],
  /**
   * @param {IntermediateRepresentation} ir
   * @returns {any}
   */
  defaultRender(t) {
    return t;
  },
  /**
   * Returns true or false based on whether a token should be displayed as a
   * link based on the user options.
   * @param {MultiToken} token
   * @returns {boolean}
   */
  check(t) {
    return this.get("validate", t.toString(), t);
  },
  // Private methods
  /**
   * Resolve an option's value based on the value of the option and the given
   * params. If operator and token are specified and the target option is
   * callable, automatically calls the function with the given argument.
   * @template {keyof Opts} K
   * @param {K} key Name of option to use
   * @param {string} [operator] will be passed to the target option if it's a
   * function. If not specified, RAW function value gets returned
   * @param {MultiToken} [token] The token from linkify.tokenize
   * @returns {Opts[K] | any}
   */
  get(t, e, n) {
    const o = e != null;
    let r = this.o[t];
    return r && (typeof r == "object" ? (r = n.t in r ? r[n.t] : ss[t], typeof r == "function" && o && (r = r(e, n))) : typeof r == "function" && o && (r = r(e, n.t, n)), r);
  },
  /**
   * @template {keyof Opts} L
   * @param {L} key Name of options object to use
   * @param {string} [operator]
   * @param {MultiToken} [token]
   * @returns {Opts[L] | any}
   */
  getObj(t, e, n) {
    let o = this.o[t];
    return typeof o == "function" && e != null && (o = o(e, n.t, n)), o;
  },
  /**
   * Convert the given token to a rendered element that may be added to the
   * calling-interface's DOM
   * @param {MultiToken} token Token to render to an HTML element
   * @returns {any} Render result; e.g., HTML string, DOM element, React
   *   Component, etc.
   */
  render(t) {
    const e = t.render(this);
    return (this.get("render", null, t) || this.defaultRender)(e, t.t, t);
  }
};
function gh(t) {
  return t;
}
function yy(t, e) {
  this.t = "token", this.v = t, this.tk = e;
}
yy.prototype = {
  isLink: !1,
  /**
   * Return the string this token represents.
   * @return {string}
   */
  toString() {
    return this.v;
  },
  /**
   * What should the value for this token be in the `href` HTML attribute?
   * Returns the `.toString` value by default.
   * @param {string} [scheme]
   * @return {string}
   */
  toHref(t) {
    return this.toString();
  },
  /**
   * @param {Options} options Formatting options
   * @returns {string}
   */
  toFormattedString(t) {
    const e = this.toString(), n = t.get("truncate", e, this), o = t.get("format", e, this);
    return n && o.length > n ? o.substring(0, n) + "…" : o;
  },
  /**
   *
   * @param {Options} options
   * @returns {string}
   */
  toFormattedHref(t) {
    return t.get("formatHref", this.toHref(t.get("defaultProtocol")), this);
  },
  /**
   * The start index of this token in the original input string
   * @returns {number}
   */
  startIndex() {
    return this.tk[0].s;
  },
  /**
   * The end index of this token in the original input string (up to this
   * index but not including it)
   * @returns {number}
   */
  endIndex() {
    return this.tk[this.tk.length - 1].e;
  },
  /**
  	Returns an object  of relevant values for this token, which includes keys
  	* type - Kind of token ('url', 'email', etc.)
  	* value - Original text
  	* href - The value that should be added to the anchor tag's href
  		attribute
  		@method toObject
  	@param {string} [protocol] `'http'` by default
  */
  toObject(t = ss.defaultProtocol) {
    return {
      type: this.t,
      value: this.toString(),
      isLink: this.isLink,
      href: this.toHref(t),
      start: this.startIndex(),
      end: this.endIndex()
    };
  },
  /**
   *
   * @param {Options} options Formatting option
   */
  toFormattedObject(t) {
    return {
      type: this.t,
      value: this.toFormattedString(t),
      isLink: this.isLink,
      href: this.toFormattedHref(t),
      start: this.startIndex(),
      end: this.endIndex()
    };
  },
  /**
   * Whether this token should be rendered as a link according to the given options
   * @param {Options} options
   * @returns {boolean}
   */
  validate(t) {
    return t.get("validate", this.toString(), this);
  },
  /**
   * Return an object that represents how this link should be rendered.
   * @param {Options} options Formattinng options
   */
  render(t) {
    const e = this, n = this.toHref(t.get("defaultProtocol")), o = t.get("formatHref", n, this), r = t.get("tagName", n, e), i = this.toFormattedString(t), s = {}, l = t.get("className", n, e), a = t.get("target", n, e), c = t.get("rel", n, e), d = t.getObj("attributes", n, e), u = t.getObj("events", n, e);
    return s.href = o, l && (s.class = l), a && (s.target = a), c && (s.rel = c), d && Object.assign(s, d), {
      tagName: r,
      attributes: s,
      content: i,
      eventListeners: u
    };
  }
};
function Ra(t, e) {
  class n extends yy {
    constructor(r, i) {
      super(r, i), this.t = t;
    }
  }
  for (const o in e)
    n.prototype[o] = e[o];
  return n.t = t, n;
}
const bh = Ra("email", {
  isLink: !0,
  toHref() {
    return "mailto:" + this.toString();
  }
}), yh = Ra("text"), Kz = Ra("nl"), Vs = Ra("url", {
  isLink: !0,
  /**
  	Lowercases relevant parts of the domain and adds the protocol if
  	required. Note that this will not escape unsafe HTML characters in the
  	URL.
  		@param {string} [scheme] default scheme (e.g., 'https')
  	@return {string} the full href
  */
  toHref(t = ss.defaultProtocol) {
    return this.hasProtocol() ? this.v : `${t}://${this.v}`;
  },
  /**
   * Check whether this URL token has a protocol
   * @return {boolean}
   */
  hasProtocol() {
    const t = this.tk;
    return t.length >= 2 && t[0].t !== is && t[1].t === zo;
  }
}), an = (t) => new Yt(t);
function Gz({
  groups: t
}) {
  const e = t.domain.concat([Gl, Xl, So, Yl, Ql, Zl, ea, ta, cn, _u, $i, na, oa, ra, Rn, sa, Vi, ia]), n = [Jl, zo, Du, Dn, Ru, $i, Li, Pu, $u, Ll, Vl, Ri, Pi, Rl, Dl, Pl, $l, Fl, jl, Bl, Hl, Ul, Wl, ql, Kl], o = [Gl, Jl, Xl, Yl, Ql, Zl, ea, ta, cn, Ri, Pi, $i, na, oa, ra, Li, Rn, sa, Vi, ia], r = an(), i = ne(r, Vi);
  Oe(i, o, i), Oe(i, t.domain, i);
  const s = an(), l = an(), a = an();
  Oe(r, t.domain, s), Oe(r, t.scheme, l), Oe(r, t.slashscheme, a), Oe(s, o, i), Oe(s, t.domain, s);
  const c = ne(s, So);
  ne(i, So, c), ne(l, So, c), ne(a, So, c);
  const d = ne(i, Dn);
  Oe(d, o, i), Oe(d, t.domain, i);
  const u = an();
  Oe(c, t.domain, u), Oe(u, t.domain, u);
  const f = ne(u, Dn);
  Oe(f, t.domain, u);
  const p = an(bh);
  Oe(f, t.tld, p), Oe(f, t.utld, p), ne(c, is, p);
  const h = ne(u, cn);
  ne(h, cn, h), Oe(h, t.domain, u), Oe(p, t.domain, u), ne(p, Dn, f), ne(p, cn, h);
  const m = ne(p, zo);
  Oe(m, t.numeric, bh);
  const b = ne(s, cn), v = ne(s, Dn);
  ne(b, cn, b), Oe(b, t.domain, s), Oe(v, o, i), Oe(v, t.domain, s);
  const w = an(Vs);
  Oe(v, t.tld, w), Oe(v, t.utld, w), Oe(w, t.domain, s), Oe(w, o, i), ne(w, Dn, v), ne(w, cn, b), ne(w, So, c);
  const C = ne(w, zo), T = an(Vs);
  Oe(C, t.numeric, T);
  const x = an(Vs), A = an();
  Oe(x, e, x), Oe(x, n, A), Oe(A, e, x), Oe(A, n, A), ne(w, Rn, x), ne(T, Rn, x);
  const S = ne(l, zo), I = ne(a, zo), _ = ne(I, Rn), D = ne(_, Rn);
  Oe(l, t.domain, s), ne(l, Dn, v), ne(l, cn, b), Oe(a, t.domain, s), ne(a, Dn, v), ne(a, cn, b), Oe(S, t.domain, x), ne(S, Rn, x), ne(S, Li, x), Oe(D, t.domain, x), Oe(D, e, x), ne(D, Rn, x);
  const P = [
    [Ri, Pi],
    // {}
    [Dl, Rl],
    // []
    [Pl, $l],
    // ()
    [Ll, Vl],
    // <>
    [Fl, jl],
    // （）
    [Bl, Hl],
    // 「」
    [Ul, Wl],
    // 『』
    [ql, Kl]
    // ＜＞
  ];
  for (let U = 0; U < P.length; U++) {
    const [se, $] = P[U], B = ne(x, se);
    ne(A, se, B), ne(B, $, x);
    const oe = an(Vs);
    Oe(B, e, oe);
    const k = an();
    Oe(B, n), Oe(oe, e, oe), Oe(oe, n, k), Oe(k, e, oe), Oe(k, n, k), ne(oe, $, x), ne(k, $, x);
  }
  return ne(r, is, w), ne(r, Iu, Kz), {
    start: r,
    tokens: gy
  };
}
function Jz(t, e, n) {
  let o = n.length, r = 0, i = [], s = [];
  for (; r < o; ) {
    let l = t, a = null, c = null, d = 0, u = null, f = -1;
    for (; r < o && !(a = l.go(n[r].t)); )
      s.push(n[r++]);
    for (; r < o && (c = a || l.go(n[r].t)); )
      a = null, l = c, l.accepts() ? (f = 0, u = l) : f >= 0 && f++, r++, d++;
    if (f < 0)
      r -= d, r < o && (s.push(n[r]), r++);
    else {
      s.length > 0 && (i.push(Cc(yh, e, s)), s = []), r -= f, d -= f;
      const p = u.t, h = n.slice(r - d, r);
      i.push(Cc(p, e, h));
    }
  }
  return s.length > 0 && i.push(Cc(yh, e, s)), i;
}
function Cc(t, e, n) {
  const o = n[0].s, r = n[n.length - 1].e, i = e.slice(o, r);
  return new t(i, n);
}
const Xz = typeof console < "u" && console && console.warn || (() => {
}), Yz = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.", Xe = {
  scanner: null,
  parser: null,
  tokenQueue: [],
  pluginQueue: [],
  customSchemes: [],
  initialized: !1
};
function Qz() {
  return Yt.groups = {}, Xe.scanner = null, Xe.parser = null, Xe.tokenQueue = [], Xe.pluginQueue = [], Xe.customSchemes = [], Xe.initialized = !1, Xe;
}
function vh(t, e = !1) {
  if (Xe.initialized && Xz(`linkifyjs: already initialized - will not register custom scheme "${t}" ${Yz}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(t))
    throw new Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);
  Xe.customSchemes.push([t, e]);
}
function Zz() {
  Xe.scanner = Wz(Xe.customSchemes);
  for (let t = 0; t < Xe.tokenQueue.length; t++)
    Xe.tokenQueue[t][1]({
      scanner: Xe.scanner
    });
  Xe.parser = Gz(Xe.scanner.tokens);
  for (let t = 0; t < Xe.pluginQueue.length; t++)
    Xe.pluginQueue[t][1]({
      scanner: Xe.scanner,
      parser: Xe.parser
    });
  return Xe.initialized = !0, Xe;
}
function Vu(t) {
  return Xe.initialized || Zz(), Jz(Xe.parser.start, t, by(Xe.scanner.start, t));
}
Vu.scan = by;
function vy(t, e = null, n = null) {
  if (e && typeof e == "object") {
    if (n)
      throw Error(`linkifyjs: Invalid link type ${e}; must be a string`);
    n = e, e = null;
  }
  const o = new Lu(n), r = Vu(t), i = [];
  for (let s = 0; s < r.length; s++) {
    const l = r[s];
    l.isLink && (!e || l.t === e) && o.check(l) && i.push(l.toFormattedObject(o));
  }
  return i;
}
var Fu = "[\0-   ᠎ -\u2029 　]", eT = new RegExp(Fu), tT = new RegExp(`${Fu}$`), nT = new RegExp(Fu, "g");
function oT(t) {
  return t.length === 1 ? t[0].isLink : t.length === 3 && t[1].isLink ? ["()", "[]"].includes(t[0].value + t[2].value) : !1;
}
function rT(t) {
  return new sn({
    key: new Kn("autolink"),
    appendTransaction: (e, n, o) => {
      const r = e.some((c) => c.docChanged) && !n.doc.eq(o.doc), i = e.some((c) => c.getMeta("preventAutolink"));
      if (!r || i)
        return;
      const { tr: s } = o, l = Ib(n.doc, [...e]);
      if (Fb(l).forEach(({ newRange: c }) => {
        const d = qS(o.doc, c, (p) => p.isTextblock);
        let u, f;
        if (d.length > 1)
          u = d[0], f = o.doc.textBetween(
            u.pos,
            u.pos + u.node.nodeSize,
            void 0,
            " "
          );
        else if (d.length) {
          const p = o.doc.textBetween(c.from, c.to, " ", " ");
          if (!tT.test(p))
            return;
          u = d[0], f = o.doc.textBetween(u.pos, c.to, void 0, " ");
        }
        if (u && f) {
          const p = f.split(eT).filter(Boolean);
          if (p.length <= 0)
            return !1;
          const h = p[p.length - 1], m = u.pos + f.lastIndexOf(h);
          if (!h)
            return !1;
          const b = Vu(h).map((v) => v.toObject(t.defaultProtocol));
          if (!oT(b))
            return !1;
          b.filter((v) => v.isLink).map((v) => ({
            ...v,
            from: m + v.start + 1,
            to: m + v.end + 1
          })).filter((v) => o.schema.marks.code ? !o.doc.rangeHasMark(v.from, v.to, o.schema.marks.code) : !0).filter((v) => t.validate(v.value)).filter((v) => t.shouldAutoLink(v.value)).forEach((v) => {
            Cu(v.from, v.to, o.doc).some((w) => w.mark.type === t.type) || s.addMark(
              v.from,
              v.to,
              t.type.create({
                href: v.href
              })
            );
          });
        }
      }), !!s.steps.length)
        return s;
    }
  });
}
function iT(t) {
  return new sn({
    key: new Kn("handleClickLink"),
    props: {
      handleClick: (e, n, o) => {
        var r, i;
        if (o.button !== 0 || !e.editable)
          return !1;
        let s = null;
        if (o.target instanceof HTMLAnchorElement)
          s = o.target;
        else {
          let d = o.target;
          const u = [];
          for (; d.nodeName !== "DIV"; )
            u.push(d), d = d.parentNode;
          s = u.find((f) => f.nodeName === "A");
        }
        if (!s)
          return !1;
        const l = Vb(e.state, t.type.name), a = (r = s == null ? void 0 : s.href) != null ? r : l.href, c = (i = s == null ? void 0 : s.target) != null ? i : l.target;
        return t.enableClickSelection && t.editor.commands.extendMarkRange(t.type.name), s && a ? (window.open(a, c), !0) : !1;
      }
    }
  });
}
function sT(t) {
  return new sn({
    key: new Kn("handlePasteLink"),
    props: {
      handlePaste: (e, n, o) => {
        const { shouldAutoLink: r } = t, { state: i } = e, { selection: s } = i, { empty: l } = s;
        if (l)
          return !1;
        let a = "";
        o.content.forEach((d) => {
          a += d.textContent;
        });
        const c = vy(a, { defaultProtocol: t.defaultProtocol }).find(
          (d) => d.isLink && d.value === a
        );
        return !a || !c || r !== void 0 && !r(c.href) ? !1 : t.editor.commands.setMark(t.type, {
          href: c.href
        });
      }
    }
  });
}
function Qo(t, e) {
  const n = ["http", "https", "ftp", "ftps", "mailto", "tel", "callto", "sms", "cid", "xmpp"];
  return e && e.forEach((o) => {
    const r = typeof o == "string" ? o : o.scheme;
    r && n.push(r);
  }), !t || t.replace(nT, "").match(
    new RegExp(
      // eslint-disable-next-line no-useless-escape
      `^(?:(?:${n.join("|")}):|[^a-z]|[a-z0-9+.-]+(?:[^a-z+.-:]|$))`,
      "i"
    )
  );
}
var lT = ys.create({
  name: "link",
  priority: 1e3,
  keepOnSplit: !1,
  exitable: !0,
  onCreate() {
    this.options.validate && !this.options.shouldAutoLink && (this.options.shouldAutoLink = this.options.validate, console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")), this.options.protocols.forEach((t) => {
      if (typeof t == "string") {
        vh(t);
        return;
      }
      vh(t.scheme, t.optionalSlashes);
    });
  },
  onDestroy() {
    Qz();
  },
  inclusive() {
    return this.options.autolink;
  },
  addOptions() {
    return {
      openOnClick: !0,
      enableClickSelection: !1,
      linkOnPaste: !0,
      autolink: !0,
      protocols: [],
      defaultProtocol: "http",
      HTMLAttributes: {
        target: "_blank",
        rel: "noopener noreferrer nofollow",
        class: null
      },
      isAllowedUri: (t, e) => !!Qo(t, e.protocols),
      validate: (t) => !!t,
      shouldAutoLink: (t) => !!t
    };
  },
  addAttributes() {
    return {
      href: {
        default: null,
        parseHTML(t) {
          return t.getAttribute("href");
        }
      },
      target: {
        default: this.options.HTMLAttributes.target
      },
      rel: {
        default: this.options.HTMLAttributes.rel
      },
      class: {
        default: this.options.HTMLAttributes.class
      }
    };
  },
  parseHTML() {
    return [
      {
        tag: "a[href]",
        getAttrs: (t) => {
          const e = t.getAttribute("href");
          return !e || !this.options.isAllowedUri(e, {
            defaultValidate: (n) => !!Qo(n, this.options.protocols),
            protocols: this.options.protocols,
            defaultProtocol: this.options.defaultProtocol
          }) ? !1 : null;
        }
      }
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    return this.options.isAllowedUri(t.href, {
      defaultValidate: (e) => !!Qo(e, this.options.protocols),
      protocols: this.options.protocols,
      defaultProtocol: this.options.defaultProtocol
    }) ? ["a", Zt(this.options.HTMLAttributes, t), 0] : ["a", Zt(this.options.HTMLAttributes, { ...t, href: "" }), 0];
  },
  markdownTokenName: "link",
  parseMarkdown: (t, e) => e.applyMark("link", e.parseInline(t.tokens || []), {
    href: t.href,
    title: t.title || null
  }),
  renderMarkdown: (t, e) => {
    var n;
    const o = ((n = t.attrs) == null ? void 0 : n.href) || "";
    return `[${e.renderChildren(t)}](${o})`;
  },
  addCommands() {
    return {
      setLink: (t) => ({ chain: e }) => {
        const { href: n } = t;
        return this.options.isAllowedUri(n, {
          defaultValidate: (o) => !!Qo(o, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? e().setMark(this.name, t).setMeta("preventAutolink", !0).run() : !1;
      },
      toggleLink: (t) => ({ chain: e }) => {
        const { href: n } = t || {};
        return n && !this.options.isAllowedUri(n, {
          defaultValidate: (o) => !!Qo(o, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? !1 : e().toggleMark(this.name, t, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run();
      },
      unsetLink: () => ({ chain: t }) => t().unsetMark(this.name, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run()
    };
  },
  addPasteRules() {
    return [
      Yr({
        find: (t) => {
          const e = [];
          if (t) {
            const { protocols: n, defaultProtocol: o } = this.options, r = vy(t).filter(
              (i) => i.isLink && this.options.isAllowedUri(i.value, {
                defaultValidate: (s) => !!Qo(s, n),
                protocols: n,
                defaultProtocol: o
              })
            );
            r.length && r.forEach((i) => {
              this.options.shouldAutoLink(i.value) && e.push({
                text: i.value,
                data: {
                  href: i.href
                },
                index: i.start
              });
            });
          }
          return e;
        },
        type: this.type,
        getAttributes: (t) => {
          var e;
          return {
            href: (e = t.data) == null ? void 0 : e.href
          };
        }
      })
    ];
  },
  addProseMirrorPlugins() {
    const t = [], { protocols: e, defaultProtocol: n } = this.options;
    return this.options.autolink && t.push(
      rT({
        type: this.type,
        defaultProtocol: this.options.defaultProtocol,
        validate: (o) => this.options.isAllowedUri(o, {
          defaultValidate: (r) => !!Qo(r, e),
          protocols: e,
          defaultProtocol: n
        }),
        shouldAutoLink: this.options.shouldAutoLink
      })
    ), this.options.openOnClick === !0 && t.push(
      iT({
        type: this.type,
        editor: this.editor,
        enableClickSelection: this.options.enableClickSelection
      })
    ), this.options.linkOnPaste && t.push(
      sT({
        editor: this.editor,
        defaultProtocol: this.options.defaultProtocol,
        type: this.type,
        shouldAutoLink: this.options.shouldAutoLink
      })
    ), t;
  }
}), aT = lT;
const cT = { class: "zcode-rich-text-editor" }, dT = {
  key: 0,
  class: "zcode-rich-text-toolbar"
}, uT = /* @__PURE__ */ kt({
  __name: "RichTextEditor",
  props: {
    modelValue: { type: String },
    placeholder: { type: String }
  },
  emits: ["update:modelValue"],
  setup(t, { emit: e }) {
    const n = t, o = e, r = XC({
      extensions: [
        QC,
        ez,
        nz,
        az,
        hz,
        yz,
        _z,
        Iz,
        Dz,
        Pz,
        aT.configure({
          openOnClick: !1,
          HTMLAttributes: {
            class: "zcode-link"
          }
        })
        // 見出し（Heading）と画像（Image）は含めない
      ],
      content: n.modelValue || "",
      editorProps: {
        attributes: {
          class: "zcode-tiptap-editor",
          "data-placeholder": n.placeholder || "テキストを入力..."
        }
      },
      onUpdate: ({ editor: s }) => {
        const l = s.getHTML();
        o("update:modelValue", l);
      }
    });
    Ke(
      () => n.modelValue,
      (s) => {
        r.value && r.value.getHTML() !== s && r.value.commands.setContent(s || "");
      }
    );
    const i = () => {
      if (!r.value) return;
      const s = r.value.getAttributes("link").href, l = window.prompt("URLを入力してください", s);
      if (l !== null) {
        if (l === "") {
          r.value.chain().focus().extendMarkRange("link").unsetLink().run();
          return;
        }
        r.value.chain().focus().extendMarkRange("link").setLink({ href: l }).run();
      }
    };
    return ti(() => {
      r.value && r.value.destroy();
    }), (s, l) => (H(), q("div", cT, [
      z(r) ? (H(), q("div", dT, [
        g("button", {
          type: "button",
          onClick: l[0] || (l[0] = (a) => z(r).chain().focus().toggleBold().run()),
          class: Se([{ "is-active": z(r).isActive("bold") }, "zcode-toolbar-btn"]),
          title: "太字"
        }, [
          Z(z(G0), { size: 16 })
        ], 2),
        g("button", {
          type: "button",
          onClick: l[1] || (l[1] = (a) => z(r).chain().focus().toggleItalic().run()),
          class: Se([{ "is-active": z(r).isActive("italic") }, "zcode-toolbar-btn"]),
          title: "斜体"
        }, [
          Z(z(Q0), { size: 16 })
        ], 2),
        g("button", {
          type: "button",
          onClick: l[2] || (l[2] = (a) => z(r).chain().focus().toggleStrike().run()),
          class: Se([{ "is-active": z(r).isActive("strike") }, "zcode-toolbar-btn"]),
          title: "取り消し線"
        }, [
          Z(z(o1), { size: 16 })
        ], 2),
        l[5] || (l[5] = g("div", { class: "zcode-toolbar-divider" }, null, -1)),
        g("button", {
          type: "button",
          onClick: l[3] || (l[3] = (a) => z(r).chain().focus().toggleBulletList().run()),
          class: Se([{ "is-active": z(r).isActive("bulletList") }, "zcode-toolbar-btn"]),
          title: "箇条書き"
        }, [
          Z(z(t1), { size: 16 })
        ], 2),
        g("button", {
          type: "button",
          onClick: l[4] || (l[4] = (a) => z(r).chain().focus().toggleOrderedList().run()),
          class: Se([{ "is-active": z(r).isActive("orderedList") }, "zcode-toolbar-btn"]),
          title: "番号付きリスト"
        }, [
          Z(z(e1), { size: 16 })
        ], 2),
        l[6] || (l[6] = g("div", { class: "zcode-toolbar-divider" }, null, -1)),
        g("button", {
          type: "button",
          onClick: i,
          class: Se([{ "is-active": z(r).isActive("link") }, "zcode-toolbar-btn"]),
          title: "リンク"
        }, [
          Z(z(Z0), { size: 16 })
        ], 2)
      ])) : fe("", !0),
      Z(z(JC), {
        editor: z(r),
        class: "zcode-rich-text-editor-content"
      }, null, 8, ["editor"])
    ]));
  }
}), fT = { class: "zcode-image-modal-header" }, pT = {
  key: 0,
  class: "zcode-image-current"
}, hT = { class: "zcode-image-current-item" }, mT = ["src", "alt"], gT = { class: "zcode-image-current-name" }, bT = { class: "zcode-image-tabs" }, yT = { class: "zcode-image-grid" }, vT = ["onClick"], xT = ["src", "alt"], wT = { class: "zcode-image-name" }, kT = { class: "zcode-image-add" }, ET = { class: "zcode-image-modal-actions" }, ST = /* @__PURE__ */ kt({
  __name: "ImageSelectModal",
  props: {
    isOpen: { type: Boolean },
    imagesCommon: { type: Array },
    imagesIndividual: { type: Array },
    currentValue: { type: String }
  },
  emits: ["update:model-value", "add-image", "delete-image", "close"],
  setup(t, { emit: e }) {
    const n = t, o = e, r = ue("common"), i = ue(null), s = ue(n.currentValue || null), l = qe(() => r.value === "common" ? n.imagesCommon : n.imagesIndividual), a = () => n.currentValue && [...n.imagesCommon, ...n.imagesIndividual].find((m) => m.id === n.currentValue) || null, c = (h) => {
      s.value = h.id;
    }, d = () => {
      s.value && (o("update:model-value", s.value), p());
    }, u = () => {
      s.value && confirm("この画像を削除しますか？") && (o("delete-image", s.value), s.value = null);
    }, f = (h) => {
      var w;
      const b = (w = h.target.files) == null ? void 0 : w[0];
      if (!b) return;
      const v = new FileReader();
      v.onload = (C) => {
        var S;
        const T = (S = C.target) == null ? void 0 : S.result, x = {
          id: `img-${Date.now()}`,
          name: b.name,
          url: T,
          mimeType: b.type,
          needsUpload: !0
        }, A = r.value === "common" ? "common" : "individual";
        o("add-image", x, A), s.value = x.id;
      }, v.readAsDataURL(b);
    }, p = () => {
      o("close");
    };
    return (h, m) => {
      var b, v, w;
      return t.isOpen ? (H(), q("div", {
        key: 0,
        class: "zcode-image-modal",
        onClick: je(p, ["self"])
      }, [
        g("div", {
          class: "zcode-image-modal-content",
          onClick: m[3] || (m[3] = je(() => {
          }, ["stop"]))
        }, [
          g("div", fT, [
            m[4] || (m[4] = g("div", {
              class: "zcode-image-modal-header-title",
              role: "heading",
              "aria-level": "3"
            }, "画像を選択", -1)),
            g("button", {
              onClick: p,
              class: "zcode-close-btn",
              "aria-label": "閉じる"
            }, [
              Z(z(vt), { size: 18 })
            ])
          ]),
          t.currentValue && a() ? (H(), q("div", pT, [
            m[5] || (m[5] = g("div", {
              class: "zcode-image-current-title",
              role: "heading",
              "aria-level": "4"
            }, "現在選択中", -1)),
            g("div", hT, [
              g("img", {
                src: (b = a()) == null ? void 0 : b.url,
                alt: ((v = a()) == null ? void 0 : v.name) || "",
                class: "zcode-image-current-item-img"
              }, null, 8, mT),
              g("div", gT, Re((w = a()) == null ? void 0 : w.name), 1)
            ])
          ])) : fe("", !0),
          g("div", bT, [
            g("button", {
              onClick: m[0] || (m[0] = (C) => r.value = "common"),
              class: Se([{ active: r.value === "common" }, "zcode-image-tab"])
            }, " 共通 ", 2),
            g("button", {
              onClick: m[1] || (m[1] = (C) => r.value = "individual"),
              class: Se([{ active: r.value === "individual" }, "zcode-image-tab"])
            }, " 個別 ", 2)
          ]),
          g("div", yT, [
            (H(!0), q(Ue, null, It(l.value, (C) => (H(), q("div", {
              key: C.id,
              onClick: (T) => c(C),
              class: Se([{ selected: s.value === C.id }, "zcode-image-item"])
            }, [
              g("img", {
                src: C.url,
                alt: C.name,
                class: "zcode-image-item-img"
              }, null, 8, xT),
              g("div", wT, Re(C.name), 1)
            ], 10, vT))), 128))
          ]),
          g("div", kT, [
            g("input", {
              ref_key: "fileInput",
              ref: i,
              type: "file",
              accept: "image/*",
              onChange: f,
              style: { display: "none" }
            }, null, 544),
            g("button", {
              onClick: m[2] || (m[2] = (C) => {
                var T;
                return (T = i.value) == null ? void 0 : T.click();
              }),
              class: "zcode-image-add-btn"
            }, [
              Z(z(pr), { size: 16 }),
              m[6] || (m[6] = g("span", null, "画像を追加", -1))
            ])
          ]),
          g("div", ET, [
            s.value ? (H(), q("button", {
              key: 0,
              onClick: d,
              class: "zcode-btn-primary zcode-image-modal-actions-btn"
            }, [
              Z(z(qi), { size: 16 }),
              m[7] || (m[7] = g("span", null, "選択", -1))
            ])) : fe("", !0),
            s.value ? (H(), q("button", {
              key: 1,
              onClick: u,
              class: "zcode-btn-danger zcode-image-modal-actions-btn"
            }, [
              Z(z(_o), { size: 16 }),
              m[8] || (m[8] = g("span", null, "削除", -1))
            ])) : fe("", !0)
          ])
        ])
      ])) : fe("", !0);
    };
  }
}), CT = { class: "zcode-edit-panel-header" }, zT = {
  class: "zcode-panel-header-title",
  role: "heading",
  "aria-level": "3"
}, TT = {
  key: 0,
  class: "zcode-parent-selector"
}, NT = {
  key: 1,
  class: "zcode-group-tabs"
}, OT = ["onClick"], MT = {
  key: 2,
  class: "zcode-field-editor"
}, AT = {
  class: "zcode-field-item-title",
  role: "heading",
  "aria-level": "4"
}, _T = {
  key: 0,
  class: "zcode-text-editor"
}, IT = ["onUpdate:modelValue", "placeholder", "onInput"], DT = {
  key: 1,
  class: "zcode-text-editor"
}, RT = ["onUpdate:modelValue", "placeholder", "onInput"], PT = {
  key: 2,
  class: "zcode-rich-text-editor-wrapper"
}, $T = {
  key: 3,
  class: "zcode-radio-editor"
}, LT = { class: "zcode-radio-group" }, VT = ["name", "value", "onUpdate:modelValue", "onChange"], FT = { class: "zcode-radio-item-label" }, jT = {
  key: 4,
  class: "zcode-checkbox-editor"
}, BT = { class: "zcode-checkbox-group" }, HT = ["value", "onUpdate:modelValue", "onChange"], UT = { class: "zcode-checkbox-item-label" }, WT = {
  key: 5,
  class: "zcode-select-editor"
}, qT = ["onUpdate:modelValue", "onChange"], KT = ["value"], GT = {
  key: 6,
  class: "zcode-select-editor"
}, JT = ["onUpdate:modelValue", "onChange", "size"], XT = ["value"], YT = {
  key: 7,
  class: "zcode-boolean-editor"
}, QT = { class: "zcode-checkbox-item" }, ZT = ["onUpdate:modelValue", "onChange"], eN = { class: "zcode-checkbox-item-label" }, tN = {
  key: 8,
  class: "zcode-image-editor"
}, nN = { class: "zcode-image-editor-buttons" }, oN = ["onClick"], rN = ["onClick"], iN = {
  key: 0,
  class: "zcode-image-preview"
}, sN = ["src", "alt"], lN = {
  key: 3,
  class: "zcode-edit-fields"
}, aN = { class: "zcode-edit-fields-text" }, cN = { class: "zcode-edit-fields-text" }, dN = /* @__PURE__ */ kt({
  __name: "EditPanel",
  props: {
    editingComponent: { type: [Object, null] },
    editingAvailableFields: { type: Array },
    currentMode: { type: String },
    canSelectParent: { type: Boolean },
    imagesCommon: { type: Array },
    imagesIndividual: { type: Array }
  },
  emits: ["close", "select-parent", "save-field", "add-image", "delete-image"],
  setup(t, { emit: e }) {
    const n = t, o = ue("all"), r = qe(() => {
      const w = /* @__PURE__ */ new Map();
      return n.editingAvailableFields.forEach((C) => {
        const T = C.groupName || "other";
        w.set(T, (w.get(T) || 0) + 1);
      }), Array.from(w.entries()).map(([C, T]) => ({
        name: C,
        count: T
      }));
    }), i = qe(() => r.value.length > 1), s = qe(() => !i.value || o.value === "all" ? n.editingAvailableFields : n.editingAvailableFields.filter((w) => (w.groupName || "other") === o.value));
    Ke(
      () => i.value,
      (w) => {
        w ? o.value = "all" : o.value = void 0;
      },
      { immediate: !0 }
    ), Ke(
      () => n.editingAvailableFields,
      () => {
        if (i.value) {
          if (o.value === "all")
            return;
          r.value.some((C) => C.name === o.value) || (o.value = "all");
        }
      },
      { deep: !0 }
    );
    const l = e, a = ue(!1), c = ue(null), d = (w) => {
      c.value = w, a.value = !0;
    }, u = () => {
      a.value = !1, c.value = null;
    }, f = (w) => {
      w.currentValue = "", l("save-field", w);
    }, p = (w) => {
      c.value && (c.value.currentValue = w || "", l("save-field", c.value));
    }, h = (w, C) => {
      l("add-image", w, C);
    }, m = (w) => {
      var C;
      l("delete-image", w), ((C = c.value) == null ? void 0 : C.currentValue) === w && (c.value.currentValue = "", l("save-field", c.value));
    }, b = (w) => {
      if (!w) return null;
      const T = [...n.imagesCommon, ...n.imagesIndividual].find((x) => x.id === w);
      return (T == null ? void 0 : T.url) || null;
    }, v = (w, C) => {
      w.currentValue = C, l("save-field", w);
    };
    return (w, C) => {
      var T;
      return t.editingComponent && t.currentMode === "edit" ? (H(), q("div", {
        key: 0,
        class: "zcode-edit-panel",
        onClick: C[3] || (C[3] = je(() => {
        }, ["stop"]))
      }, [
        g("div", CT, [
          g("div", zT, " 編集中: " + Re(t.editingComponent.type), 1),
          g("button", {
            onClick: C[0] || (C[0] = (x) => w.$emit("close")),
            class: "zcode-close-btn",
            "aria-label": "閉じる"
          }, [
            Z(z(vt), { size: 18 })
          ])
        ]),
        t.canSelectParent ? (H(), q("div", TT, [
          g("button", {
            onClick: C[1] || (C[1] = (x) => w.$emit("select-parent")),
            class: "zcode-parent-select-btn"
          }, [
            Z(z(wa), { size: 16 }),
            C[4] || (C[4] = g("span", null, "親要素を選択", -1))
          ])
        ])) : fe("", !0),
        i.value ? (H(), q("div", NT, [
          g("button", {
            onClick: C[2] || (C[2] = (x) => o.value = "all"),
            class: Se([{ active: o.value === "all" }, "zcode-group-tab"])
          }, " all ", 2),
          (H(!0), q(Ue, null, It(r.value, (x) => (H(), q("button", {
            key: x.name,
            onClick: (A) => o.value = x.name,
            class: Se([{ active: o.value === x.name }, "zcode-group-tab"])
          }, Re(x.name), 11, OT))), 128))
        ])) : fe("", !0),
        s.value.length > 0 ? (H(), q("div", MT, [
          (H(!0), q(Ue, null, It(s.value, (x) => {
            var A;
            return H(), q("div", {
              key: x.fieldName,
              class: "zcode-field-item"
            }, [
              g("div", AT, Re(x.label), 1),
              x.type === "text" ? (H(), q("div", _T, [
                ct(g("input", {
                  type: "text",
                  "onUpdate:modelValue": (S) => x.currentValue = S,
                  placeholder: x.defaultValue,
                  onInput: (S) => w.$emit("save-field", x),
                  class: "zcode-text-input"
                }, null, 40, IT), [
                  [ao, x.currentValue]
                ])
              ])) : fe("", !0),
              x.type === "textarea" ? (H(), q("div", DT, [
                ct(g("textarea", {
                  "onUpdate:modelValue": (S) => x.currentValue = S,
                  placeholder: x.defaultValue,
                  onInput: (S) => w.$emit("save-field", x),
                  class: "zcode-textarea",
                  rows: "4"
                }, null, 40, RT), [
                  [ao, x.currentValue]
                ])
              ])) : fe("", !0),
              x.type === "rich" ? (H(), q("div", PT, [
                Z(uT, {
                  "model-value": x.currentValue || "",
                  placeholder: x.defaultValue,
                  "onUpdate:modelValue": (S) => v(x, S)
                }, null, 8, ["model-value", "placeholder", "onUpdate:modelValue"])
              ])) : fe("", !0),
              x.type === "radio" ? (H(), q("div", $T, [
                g("div", LT, [
                  (H(!0), q(Ue, null, It(x.options, (S) => (H(), q("label", {
                    key: S,
                    class: "zcode-radio-item"
                  }, [
                    ct(g("input", {
                      type: "radio",
                      name: x.fieldName,
                      value: S,
                      "onUpdate:modelValue": (I) => x.currentValue = I,
                      onChange: (I) => w.$emit("save-field", x)
                    }, null, 40, VT), [
                      [D0, x.currentValue]
                    ]),
                    g("span", FT, Re(S), 1)
                  ]))), 128))
                ])
              ])) : fe("", !0),
              x.type === "checkbox" ? (H(), q("div", jT, [
                g("div", BT, [
                  (H(!0), q(Ue, null, It(x.options, (S) => (H(), q("label", {
                    key: S,
                    class: "zcode-checkbox-item"
                  }, [
                    ct(g("input", {
                      type: "checkbox",
                      value: S,
                      "onUpdate:modelValue": (I) => x.currentValue = I,
                      onChange: (I) => w.$emit("save-field", x)
                    }, null, 40, HT), [
                      [qc, x.currentValue]
                    ]),
                    g("span", UT, Re(S), 1)
                  ]))), 128))
                ])
              ])) : fe("", !0),
              x.type === "select" ? (H(), q("div", WT, [
                ct(g("select", {
                  "onUpdate:modelValue": (S) => x.currentValue = S,
                  onChange: (S) => w.$emit("save-field", x),
                  class: "zcode-select"
                }, [
                  (H(!0), q(Ue, null, It(x.options, (S) => (H(), q("option", {
                    key: S,
                    value: S
                  }, Re(S), 9, KT))), 128))
                ], 40, qT), [
                  [Kc, x.currentValue]
                ])
              ])) : fe("", !0),
              x.type === "select-multiple" ? (H(), q("div", GT, [
                ct(g("select", {
                  "onUpdate:modelValue": (S) => x.currentValue = S,
                  onChange: (S) => w.$emit("save-field", x),
                  class: "zcode-select",
                  multiple: "",
                  size: Math.min(((A = x.options) == null ? void 0 : A.length) || 3, 5)
                }, [
                  (H(!0), q(Ue, null, It(x.options, (S) => (H(), q("option", {
                    key: S,
                    value: S
                  }, Re(S), 9, XT))), 128))
                ], 40, JT), [
                  [Kc, x.currentValue]
                ])
              ])) : fe("", !0),
              x.type === "boolean" ? (H(), q("div", YT, [
                g("label", QT, [
                  ct(g("input", {
                    type: "checkbox",
                    "onUpdate:modelValue": (S) => x.currentValue = S,
                    onChange: (S) => w.$emit("save-field", x)
                  }, null, 40, ZT), [
                    [qc, x.currentValue]
                  ]),
                  g("span", eN, Re(x.label) + "を表示", 1)
                ])
              ])) : fe("", !0),
              x.type === "image" ? (H(), q("div", tN, [
                g("div", nN, [
                  g("button", {
                    onClick: (S) => d(x),
                    class: "zcode-image-select-btn"
                  }, [
                    Z(z(Bm), { size: 16 }),
                    g("span", null, Re(x.currentValue ? "差し替え" : "画像を選択"), 1)
                  ], 8, oN),
                  x.currentValue ? (H(), q("button", {
                    key: 0,
                    onClick: (S) => f(x),
                    class: "zcode-image-clear-btn",
                    title: "画像をクリア"
                  }, [
                    Z(z(vt), { size: 16 }),
                    C[5] || (C[5] = g("span", null, "クリア", -1))
                  ], 8, rN)) : fe("", !0)
                ]),
                b(x.currentValue) ? (H(), q("div", iN, [
                  g("img", {
                    src: b(x.currentValue) || "",
                    alt: x.label,
                    class: "zcode-image-preview-img"
                  }, null, 8, sN)
                ])) : fe("", !0)
              ])) : fe("", !0)
            ]);
          }), 128))
        ])) : !i.value || s.value.length === 0 ? (H(), q("div", lN, [
          g("div", aN, "ID: " + Re(t.editingComponent.id), 1),
          g("div", cN, "Type: " + Re(t.editingComponent.type), 1)
        ])) : fe("", !0),
        Z(ST, {
          "is-open": a.value,
          "images-common": t.imagesCommon,
          "images-individual": t.imagesIndividual,
          "current-value": ((T = c.value) == null ? void 0 : T.currentValue) || void 0,
          "onUpdate:modelValue": p,
          onAddImage: h,
          onDeleteImage: m,
          onClose: u
        }, null, 8, ["is-open", "images-common", "images-individual", "current-value"])
      ])) : fe("", !0);
    };
  }
}), uN = { class: "zcode-delete-panel-header" }, fN = {
  key: 0,
  class: "zcode-parent-selector"
}, pN = { class: "zcode-delete-panel-content" }, hN = { class: "zcode-delete-warning" }, mN = { class: "zcode-delete-actions" }, gN = /* @__PURE__ */ kt({
  __name: "DeletePanel",
  props: {
    deleteConfirmComponent: { type: [Object, null] },
    currentMode: { type: String },
    canSelectParent: { type: Boolean }
  },
  emits: ["confirm", "cancel", "select-parent"],
  setup(t) {
    return (e, n) => t.deleteConfirmComponent && t.currentMode === "delete" ? (H(), q("div", {
      key: 0,
      class: "zcode-delete-panel",
      onClick: n[4] || (n[4] = je(() => {
      }, ["stop"]))
    }, [
      g("div", uN, [
        n[5] || (n[5] = g("div", {
          class: "zcode-panel-header-title",
          role: "heading",
          "aria-level": "3"
        }, "削除確認", -1)),
        g("button", {
          onClick: n[0] || (n[0] = (o) => e.$emit("cancel")),
          class: "zcode-close-btn",
          "aria-label": "閉じる"
        }, [
          Z(z(vt), { size: 18 })
        ])
      ]),
      t.canSelectParent ? (H(), q("div", fN, [
        g("button", {
          onClick: n[1] || (n[1] = (o) => e.$emit("select-parent")),
          class: "zcode-parent-select-btn"
        }, [
          Z(z(wa), { size: 16 }),
          n[6] || (n[6] = g("span", null, "親要素を選択", -1))
        ])
      ])) : fe("", !0),
      g("div", pN, [
        g("div", hN, [
          Z(z(r1), {
            size: 20,
            class: "zcode-delete-warning-icon"
          }),
          n[7] || (n[7] = g("div", { class: "zcode-delete-warning-text" }, "このパーツを削除しますか？", -1))
        ]),
        g("div", mN, [
          g("button", {
            onClick: n[2] || (n[2] = (o) => e.$emit("confirm")),
            class: "zcode-btn-danger"
          }, [
            Z(z(_o), { size: 16 }),
            n[8] || (n[8] = g("span", null, "削除", -1))
          ]),
          g("button", {
            onClick: n[3] || (n[3] = (o) => e.$emit("cancel")),
            class: "zcode-btn-cancel"
          }, [
            Z(z(vt), { size: 16 }),
            n[9] || (n[9] = g("span", null, "キャンセル", -1))
          ])
        ])
      ])
    ])) : fe("", !0);
  }
}), bN = { class: "zcode-reorder-panel-header" }, yN = {
  key: 0,
  class: "zcode-parent-selector"
}, vN = { class: "zcode-reorder-panel-content" }, xN = { class: "zcode-reorder-source" }, wN = /* @__PURE__ */ kt({
  __name: "ReorderPanel",
  props: {
    reorderSourcePath: { type: String },
    currentMode: { type: String },
    canSelectParent: { type: Boolean }
  },
  emits: ["cancel", "select-parent"],
  setup(t) {
    return (e, n) => t.reorderSourcePath && t.currentMode === "reorder" ? (H(), q("div", {
      key: 0,
      class: "zcode-reorder-panel",
      onClick: n[2] || (n[2] = je(() => {
      }, ["stop"]))
    }, [
      g("div", bN, [
        n[3] || (n[3] = g("div", {
          class: "zcode-panel-header-title",
          role: "heading",
          "aria-level": "3"
        }, " 並べ替え: 移動元を選択中 ", -1)),
        g("button", {
          onClick: n[0] || (n[0] = (o) => e.$emit("cancel")),
          class: "zcode-close-btn",
          "aria-label": "閉じる"
        }, [
          Z(z(vt), { size: 18 })
        ])
      ]),
      t.canSelectParent ? (H(), q("div", yN, [
        g("button", {
          onClick: n[1] || (n[1] = (o) => e.$emit("select-parent")),
          class: "zcode-parent-select-btn"
        }, [
          Z(z(wa), { size: 16 }),
          n[4] || (n[4] = g("span", null, "親要素を選択", -1))
        ])
      ])) : fe("", !0),
      g("div", vN, [
        n[5] || (n[5] = g("div", { class: "zcode-reorder-panel-content-text" }, "移動先の要素をクリックしてください", -1)),
        g("div", xN, "移動元: " + Re(t.reorderSourcePath), 1)
      ])
    ])) : fe("", !0);
  }
}), kN = { class: "zcode-add-panel-header" }, EN = {
  key: 0,
  class: "zcode-parent-selector"
}, SN = { class: "zcode-part-category-tabs" }, CN = {
  key: 1,
  class: "zcode-type-tabs"
}, zN = ["onClick"], TN = { class: "zcode-add-panel-content" }, NN = { class: "zcode-part-list" }, ON = { class: "zcode-part-type-section" }, MN = {
  key: 0,
  class: "zcode-module-buttons"
}, AN = { class: "zcode-module-preview-header" }, _N = ["innerHTML"], IN = {
  key: 1,
  class: "zcode-empty-parts"
}, DN = {
  class: "zcode-type-section-title",
  role: "heading",
  "aria-level": "3"
}, RN = {
  key: 0,
  class: "zcode-type-section-description"
}, PN = { class: "zcode-module-buttons" }, $N = ["onClick"], LN = { class: "zcode-module-preview-header" }, VN = { class: "zcode-module-preview-label zcode-module-preview-label-header" }, FN = ["onClick"], jN = ["innerHTML"], BN = {
  key: 0,
  class: "zcode-empty-parts"
}, HN = {
  key: 2,
  class: "zcode-insert-position"
}, UN = { class: "zcode-insert-header" }, WN = { class: "zcode-keep-adding-label zcode-keep-adding-label-position" }, qN = ["checked"], KN = { class: "zcode-insert-buttons" }, GN = { class: "zcode-preview-modal-header" }, JN = {
  class: "zcode-preview-modal-header-title",
  role: "heading",
  "aria-level": "4"
}, XN = ["innerHTML"], YN = /* @__PURE__ */ kt({
  __name: "AddPanel",
  props: {
    addTargetPath: { type: [String, null] },
    addPartCategory: { type: String },
    addTypeTab: { type: [String, null] },
    addSelectedPart: { type: [Object, null] },
    addSelectedType: { type: [Object, null] },
    clickedComponent: { type: [Object, null] },
    availablePartTypes: { type: Array },
    groupedPartsByType: { type: Array },
    canSelectParent: { type: Boolean },
    getPartPreviewHtml: { type: Function },
    getClickedComponentPreviewHtml: { type: Function },
    keepAdding: { type: Boolean }
  },
  emits: ["cancel", "select-parent", "category-tab-click", "type-tab-click", "select-part", "confirm-add", "update-keep-adding"],
  setup(t) {
    const e = t, n = ue(!1), o = ue(null);
    function r(l, a) {
      o.value = { type: l, part: a, isActiveParts: !1 }, n.value = !0;
    }
    function i() {
      e.addSelectedType && e.addSelectedPart && (o.value = {
        type: e.addSelectedType,
        part: e.addSelectedPart,
        isActiveParts: !0
      }, n.value = !0);
    }
    function s() {
      n.value = !1, o.value = null;
    }
    return (l, a) => t.addTargetPath ? (H(), q("div", {
      key: 0,
      class: "zcode-add-panel",
      onClick: a[11] || (a[11] = je(() => {
      }, ["stop"]))
    }, [
      g("div", kN, [
        a[12] || (a[12] = g("div", {
          class: "zcode-panel-header-title",
          role: "heading",
          "aria-level": "3"
        }, "追加", -1)),
        g("button", {
          onClick: a[0] || (a[0] = (c) => l.$emit("cancel")),
          class: "zcode-close-btn",
          "aria-label": "閉じる"
        }, [
          Z(z(vt), { size: 18 })
        ])
      ]),
      t.canSelectParent ? (H(), q("div", EN, [
        g("button", {
          onClick: a[1] || (a[1] = (c) => l.$emit("select-parent")),
          class: "zcode-parent-select-btn"
        }, [
          Z(z(wa), { size: 16 }),
          a[13] || (a[13] = g("span", null, "親要素を選択", -1))
        ])
      ])) : fe("", !0),
      g("div", SN, [
        g("button", {
          onClick: a[2] || (a[2] = (c) => l.$emit("category-tab-click", "common")),
          class: Se([{ active: t.addPartCategory === "common" && t.addTypeTab !== "selected" }, "zcode-category-tab"])
        }, " 共通 ", 2),
        g("button", {
          onClick: a[3] || (a[3] = (c) => l.$emit("category-tab-click", "individual")),
          class: Se([{ active: t.addPartCategory === "individual" && t.addTypeTab !== "selected" }, "zcode-category-tab"])
        }, " 個別 ", 2),
        g("button", {
          onClick: a[4] || (a[4] = (c) => l.$emit("type-tab-click", "selected")),
          class: Se([{ active: t.addTypeTab === "selected" }, "zcode-category-tab"])
        }, " 選択したパーツ ", 2)
      ]),
      t.availablePartTypes.length > 0 && t.addTypeTab !== "selected" ? (H(), q("div", CN, [
        g("button", {
          onClick: a[5] || (a[5] = (c) => l.$emit("type-tab-click", "all")),
          class: Se([{ active: t.addTypeTab === "all" }, "zcode-type-tab"])
        }, " all ", 2),
        (H(!0), q(Ue, null, It(t.availablePartTypes, (c) => (H(), q("button", {
          key: c,
          onClick: (d) => l.$emit("type-tab-click", c),
          class: Se([{ active: t.addTypeTab === c }, "zcode-type-tab"])
        }, Re(c), 11, zN))), 128))
      ])) : fe("", !0),
      g("div", TN, [
        g("div", NN, [
          ct(g("div", ON, [
            a[16] || (a[16] = g("div", {
              class: "zcode-type-section-title",
              role: "heading",
              "aria-level": "3"
            }, "active parts", -1)),
            a[17] || (a[17] = g("div", { class: "zcode-type-section-description" }, " プレビューエリアでクリックしたパーツを、現在のデータを含む状態で追加できます。 ", -1)),
            t.clickedComponent && t.addSelectedPart && t.addSelectedType ? (H(), q("div", MN, [
              g("div", {
                class: Se([{ active: !0 }, "zcode-module-preview"])
              }, [
                g("div", AN, [
                  a[14] || (a[14] = g("div", { class: "zcode-module-preview-label zcode-module-preview-label-header" }, "active parts", -1)),
                  g("button", {
                    type: "button",
                    class: "zcode-module-preview-icon-btn",
                    onClick: a[6] || (a[6] = je((c) => i(), ["stop"])),
                    "aria-label": "プレビューを表示"
                  }, [
                    Z(z(Hf), { size: 14 })
                  ])
                ]),
                g("div", {
                  class: "zcode-module-preview-content",
                  innerHTML: t.getClickedComponentPreviewHtml()
                }, null, 8, _N)
              ])
            ])) : (H(), q("div", IN, [...a[15] || (a[15] = [
              g("div", { class: "zcode-empty-parts-text" }, "プレビューエリアでパーツをクリックしてください", -1)
            ])]))
          ], 512), [
            [yl, t.addTypeTab === "selected"]
          ]),
          ct(g("div", null, [
            (H(!0), q(Ue, null, It(t.groupedPartsByType, (c) => (H(), q("div", {
              key: c.type,
              class: "zcode-part-type-section"
            }, [
              g("div", DN, Re(c.type), 1),
              c.description ? (H(), q("div", RN, Re(c.description), 1)) : fe("", !0),
              g("div", PN, [
                (H(!0), q(Ue, null, It(c.parts, (d) => {
                  var u, f, p;
                  return H(), q("div", {
                    key: d.title,
                    onClick: (h) => l.$emit("select-part", c.typeData, d),
                    class: Se([{
                      active: t.addTypeTab === "selected" && ((u = t.clickedComponent) == null ? void 0 : u.part_id) === d.id && ((f = t.clickedComponent) != null && f.id) ? !0 : t.addTypeTab !== "selected" && ((p = t.addSelectedPart) == null ? void 0 : p.id) === d.id
                    }, "zcode-module-preview"])
                  }, [
                    g("div", LN, [
                      g("div", VN, Re(d.title), 1),
                      g("button", {
                        type: "button",
                        class: "zcode-module-preview-icon-btn",
                        onClick: je((h) => r(c.typeData, d), ["stop"]),
                        "aria-label": "プレビューを表示"
                      }, [
                        Z(z(Hf), { size: 14 })
                      ], 8, FN)
                    ]),
                    g("div", {
                      class: "zcode-module-preview-content",
                      innerHTML: t.getPartPreviewHtml(c.typeData, d)
                    }, null, 8, jN)
                  ], 10, $N);
                }), 128))
              ])
            ]))), 128)),
            t.groupedPartsByType.length === 0 && !t.addSelectedPart ? (H(), q("div", BN, [...a[18] || (a[18] = [
              g("div", { class: "zcode-empty-parts-text" }, "利用可能なパーツがありません", -1)
            ])])) : fe("", !0)
          ], 512), [
            [yl, t.addTypeTab !== "selected"]
          ])
        ])
      ]),
      t.addSelectedPart ? (H(), q("div", HN, [
        g("div", UN, [
          a[20] || (a[20] = g("div", {
            class: "zcode-insert-position-title",
            role: "heading",
            "aria-level": "4"
          }, " 追加位置を選択 ", -1)),
          g("label", WN, [
            g("input", {
              type: "checkbox",
              checked: t.keepAdding,
              onChange: a[7] || (a[7] = (c) => l.$emit("update-keep-adding", c.target.checked)),
              class: "zcode-keep-adding-checkbox"
            }, null, 40, qN),
            a[19] || (a[19] = g("span", null, "パーツ追加を続ける", -1))
          ])
        ]),
        g("div", KN, [
          g("button", {
            onClick: a[8] || (a[8] = (c) => l.$emit("confirm-add", "before")),
            class: "zcode-insert-btn zcode-insert-before"
          }, " 前に追加 "),
          g("button", {
            onClick: a[9] || (a[9] = (c) => l.$emit("confirm-add", "after")),
            class: "zcode-insert-btn zcode-insert-after"
          }, " 後に追加 ")
        ])
      ])) : fe("", !0),
      (H(), zt(nr, { to: "body" }, [
        n.value && o.value ? (H(), q("div", {
          key: 0,
          class: "zcode-preview-modal",
          onClick: s
        }, [
          g("div", {
            class: "zcode-preview-modal-content",
            onClick: a[10] || (a[10] = je(() => {
            }, ["stop"]))
          }, [
            g("div", GN, [
              g("div", JN, " プレビュー: " + Re(o.value.isActiveParts ? "active parts" : o.value.part.title), 1),
              g("button", {
                onClick: s,
                class: "zcode-close-btn"
              }, [
                Z(z(vt), { size: 18 })
              ])
            ]),
            g("div", {
              class: "zcode-preview-modal-body",
              innerHTML: o.value.isActiveParts ? t.getClickedComponentPreviewHtml() : t.getPartPreviewHtml(o.value.type, o.value.part)
            }, null, 8, XN)
          ])
        ])) : fe("", !0)
      ]))
    ])) : fe("", !0);
  }
}), QN = /* @__PURE__ */ kt({
  __name: "ContextMenu",
  props: {
    isVisible: { type: Boolean },
    position: { type: Object },
    currentMode: { type: String }
  },
  emits: ["select-mode", "close"],
  setup(t, { emit: e }) {
    const n = e;
    function o(i) {
      n("select-mode", i), n("close");
    }
    function r() {
      n("close");
    }
    return (i, s) => t.isVisible ? (H(), q("div", {
      key: 0,
      class: "zcode-context-menu",
      style: da({ left: `${t.position.x}px`, top: `${t.position.y}px` }),
      onClick: s[4] || (s[4] = je(() => {
      }, ["stop"]))
    }, [
      g("button", {
        onClick: s[0] || (s[0] = (l) => o("edit")),
        class: Se(["zcode-context-menu-item", { active: t.currentMode === "edit" }])
      }, [
        Z(z(Hm), { size: 16 }),
        s[5] || (s[5] = g("span", null, "編集", -1))
      ], 2),
      g("button", {
        onClick: s[1] || (s[1] = (l) => o("add")),
        class: Se(["zcode-context-menu-item", { active: t.currentMode === "add" }])
      }, [
        Z(z(pr), { size: 16 }),
        s[6] || (s[6] = g("span", null, "追加", -1))
      ], 2),
      g("button", {
        onClick: s[2] || (s[2] = (l) => o("reorder")),
        class: Se(["zcode-context-menu-item", { active: t.currentMode === "reorder" }])
      }, [
        Z(z(Wi), { size: 16 }),
        s[7] || (s[7] = g("span", null, "並べ替え", -1))
      ], 2),
      g("button", {
        onClick: s[3] || (s[3] = (l) => o("delete")),
        class: Se(["zcode-context-menu-item", { active: t.currentMode === "delete" }])
      }, [
        Z(z(_o), { size: 16 }),
        s[8] || (s[8] = g("span", null, "削除", -1))
      ], 2),
      s[10] || (s[10] = g("div", { class: "zcode-context-menu-divider" }, null, -1)),
      g("button", {
        onClick: r,
        class: "zcode-context-menu-item"
      }, [
        Z(z(vt), { size: 16 }),
        s[9] || (s[9] = g("span", null, "閉じる", -1))
      ])
    ], 4)) : fe("", !0);
  }
});
function xy(t) {
  const e = $n({
    page: [],
    parts: { common: [], individual: [] },
    images: { common: [], individual: [] }
  });
  function n() {
    try {
      const i = t.page ? JSON.parse(t.page) : [], s = t.partsCommon ? JSON.parse(t.partsCommon) : [], l = t.partsIndividual ? JSON.parse(t.partsIndividual) : [], a = t.imagesCommon ? JSON.parse(t.imagesCommon) : [], c = t.imagesIndividual ? JSON.parse(t.imagesIndividual) : [];
      Object.assign(e, {
        page: i,
        parts: {
          common: s,
          individual: l
        },
        images: {
          common: a,
          individual: c
        }
      });
    } catch (i) {
      console.error("Failed to parse props:", i);
    }
  }
  function o(i) {
    if (!i) return e;
    const s = i.split(".");
    let l = e;
    for (const a of s)
      if (l = l[a], l === void 0) return;
    return l;
  }
  function r(i, s) {
    if (typeof i == "string") {
      const l = i.split(".");
      let a = e;
      for (let c = 0; c < l.length - 1; c++)
        a = a[l[c]];
      a[l[l.length - 1]] = s;
    } else
      Object.assign(e, i);
  }
  return {
    cmsData: e,
    loadDataFromProps: n,
    getData: o,
    setData: r
  };
}
function ZN() {
  const t = ue("edit"), e = ue(!1);
  function n(o) {
    t.value = o;
  }
  return {
    currentMode: t,
    switchMode: n,
    allowDynamicContentInteraction: e
  };
}
function Fn(t, e) {
  const n = t.split(".");
  let o = e;
  for (const r of n)
    if (/^\d+$/.test(r) ? o = o[parseInt(r)] : o = o[r], o === void 0) return null;
  return o;
}
function Mo() {
  return `zcode-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
function eO(t) {
  return t.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^\s*([a-zA-Z])/, (e) => e.toUpperCase());
}
function tO(t) {
  return eO(t);
}
function wy(t) {
  const e = t.split(".");
  if (e.length <= 2 && e[0] === "page")
    return null;
  if (e.includes("slots")) {
    let o = -1;
    for (let r = e.length - 1; r >= 0; r--)
      if (e[r] === "slots") {
        o = r;
        break;
      }
    if (o !== -1 && o < e.length - 1) {
      const r = e[e.length - 1];
      if (!isNaN(parseInt(r)))
        return e.slice(0, o).join(".");
    }
  }
  const n = e.slice(0, -1);
  return n.length === 0 ? null : n.join(".");
}
function ky(t) {
  const e = document.documentElement, o = {
    edit: "--zcode-color-edit",
    add: "--zcode-color-add",
    reorder: "--zcode-color-reorder",
    delete: "--zcode-color-delete"
  }[t] || "--zcode-color-edit";
  return getComputedStyle(e).getPropertyValue(o).trim() || "#3b82f6";
}
function un(t, e) {
  const n = ky(e);
  t.classList.remove(
    "zcode-outline-active-edit",
    "zcode-outline-active-add",
    "zcode-outline-active-reorder",
    "zcode-outline-active-delete"
  ), t.classList.add(`zcode-outline-active-${e}`), t.style.outlineColor = n, t.style.outlineStyle = "solid";
}
function pn(t) {
  t.style.outline = "", t.style.outlineOffset = "", t.classList.remove(
    "zcode-outline-active-edit",
    "zcode-outline-active-add",
    "zcode-outline-active-reorder",
    "zcode-outline-active-delete"
  );
}
function zc(t, e) {
  const n = ky(e);
  t.style.outline = `2px dashed ${n}`, t.style.outlineOffset = "2px";
}
function Pn(t) {
  t.style.outline = "", t.style.outlineOffset = "";
}
function nO(t, e) {
  const n = ue(null), o = ue(-1), r = ue(""), i = ue([]);
  function s(d) {
    const u = d.part_id, f = t.parts, p = [...f.common, ...f.individual];
    let h = null;
    for (const b of p) {
      const v = b.parts.find((w) => w.id === u);
      if (v) {
        h = v;
        break;
      }
    }
    return h ? hr(h.body).map((b) => {
      var w, C;
      const v = {
        fieldName: b.fieldName,
        groupName: b.groupName,
        // グループ名を追加
        label: tO(b.fieldName)
      };
      return b.type === "text" ? {
        ...v,
        type: "text",
        defaultValue: b.defaultValue,
        currentValue: d[b.fieldName] ?? b.defaultValue
      } : b.type === "textarea" ? {
        ...v,
        type: "textarea",
        defaultValue: b.defaultValue,
        currentValue: d[b.fieldName] ?? (b.defaultValue || "")
      } : b.type === "rich" ? {
        ...v,
        type: "rich",
        defaultValue: b.defaultValue,
        currentValue: d[b.fieldName] ?? (b.defaultValue || "")
      } : b.type === "radio" ? {
        ...v,
        type: "radio",
        options: b.options,
        currentValue: d[b.fieldName] ?? ((w = b.options) == null ? void 0 : w[0])
      } : b.type === "boolean" ? {
        ...v,
        type: "boolean",
        defaultValue: b.defaultValue,
        currentValue: d[b.fieldName] ?? !0
        // デフォルトはtrue（表示）
      } : b.type === "image" ? {
        ...v,
        type: "image",
        defaultValue: b.defaultValue,
        currentValue: d[b.fieldName] ?? (b.defaultValue || "")
      } : b.type === "select" ? {
        ...v,
        type: "select",
        options: b.options,
        currentValue: d[b.fieldName] ?? ((C = b.options) == null ? void 0 : C[0])
      } : b.type === "select-multiple" ? {
        ...v,
        type: "select-multiple",
        options: b.options,
        currentValue: Array.isArray(d[b.fieldName]) ? d[b.fieldName] : []
      } : {
        ...v,
        type: "checkbox",
        options: b.options,
        currentValue: Array.isArray(d[b.fieldName]) ? d[b.fieldName] : []
      };
    }) : [];
  }
  function l(d, u) {
    if (r.value === d) {
      c();
      return;
    }
    const f = d.split(".");
    let p = -1;
    if (f[0] === "page" && f.length >= 2 && (p = parseInt(f[1])), r.value && e.value) {
      const h = e.value.querySelector(
        `[data-zcode-path="${r.value}"]`
      );
      h && pn(h);
    }
    n.value = u, o.value = p, r.value = d, i.value = s(u), We(() => {
      if (e.value && r.value === d) {
        const h = e.value.querySelector(
          `[data-zcode-path="${d}"]`
        );
        h && (un(h, "edit"), Ki(h));
      }
    });
  }
  function a(d) {
    if (n.value && r.value) {
      const u = Fn(r.value, t);
      u && (u[d.fieldName] = d.currentValue);
    }
  }
  function c() {
    if (r.value && e.value) {
      const d = e.value.querySelector(
        `[data-zcode-path="${r.value}"]`
      );
      d && pn(d);
    }
    n.value = null, r.value = "", i.value = [];
  }
  return {
    editingComponent: n,
    editingComponentIndex: o,
    editingComponentPath: r,
    editingAvailableFields: i,
    handleEditClick: l,
    saveFieldEdit: a,
    closeEditPanel: c
  };
}
function oO(t, e, n) {
  const o = ue(null), r = ue(null), i = ue(null), s = ue("common"), l = ue("all"), a = ue(null), c = ue(!1);
  function d(D) {
    if (D.includes(".slots.")) {
      const P = D.split(".");
      let U = -1;
      for (let se = P.length - 1; se >= 0; se--)
        if (P[se] === "slots") {
          U = se;
          break;
        }
      if (U !== -1 && U + 1 < P.length)
        return P.slice(0, U + 2).join(".");
    }
    return D;
  }
  const u = qe(() => {
    const D = t.parts, P = s.value === "common" ? D.common : D.individual;
    if (o.value && o.value.includes(".slots.")) {
      const se = [...D.common, ...D.individual], $ = d(o.value);
      return h($, se, P);
    }
    return [...new Set(P.map((se) => se.type))];
  });
  function f(D, P) {
    var ae;
    const U = D.split(".");
    let se = -1;
    for (let ce = U.length - 1; ce >= 0; ce--)
      if (U[ce] === "slots") {
        se = ce;
        break;
      }
    if (se === -1)
      return null;
    const $ = U.slice(0, se).join("."), B = U[se + 1], oe = Fn($, t);
    if (!oe)
      return null;
    const k = oe.part_id;
    let V = null;
    for (const ce of P)
      if (ce.parts.some((de) => de.id === k)) {
        V = ce;
        break;
      }
    if (!V)
      return null;
    const te = V.parts.find((ce) => ce.id === k) || V.parts[0], W = (ae = te == null ? void 0 : te.slots) == null ? void 0 : ae[B];
    if (W) {
      const ce = W.allowedParts;
      if (ce && Array.isArray(ce))
        return ce;
    }
    return null;
  }
  const p = qe(() => {
    const D = t.parts, P = s.value === "common" ? D.common : D.individual, U = u.value;
    let se = P.filter((k) => U.includes(k.type));
    l.value && l.value !== "all" && l.value !== "selected" && (se = se.filter((k) => k.type === l.value));
    const $ = [...D.common, ...D.individual], B = o.value && o.value.includes(".slots.") ? f(d(o.value), $) : null, oe = /* @__PURE__ */ new Map();
    return se.forEach((k) => {
      oe.has(k.type) || oe.set(k.type, {
        type: k,
        parts: []
      });
      const V = oe.get(k.type);
      B !== null ? B.length > 0 && k.parts.forEach((te) => {
        B.includes(te.id) && V.parts.push(te);
      }) : k.parts.forEach((te) => {
        te.slotOnly || V.parts.push(te);
      });
    }), Array.from(oe.values()).map((k) => ({
      type: k.type.type,
      description: k.type.description,
      typeData: k.type,
      parts: k.parts
    }));
  });
  function h(D, P, U) {
    var ce;
    const se = D.split(".");
    let $ = -1;
    for (let de = se.length - 1; de >= 0; de--)
      if (se[de] === "slots") {
        $ = de;
        break;
      }
    if ($ === -1)
      return [...new Set(U.map((de) => de.type))];
    const B = se.slice(0, $).join("."), oe = se[$ + 1], k = Fn(B, t);
    if (!k)
      return [...new Set(U.map((de) => de.type))];
    const V = k.part_id;
    let te = null, W = null;
    for (const de of P) {
      const Le = de.parts.find((Ee) => Ee.id === V);
      if (Le) {
        te = de, W = Le;
        break;
      }
    }
    if (!te || !W)
      return [...new Set(U.map((de) => de.type))];
    const ae = (ce = W == null ? void 0 : W.slots) == null ? void 0 : ce[oe];
    if (ae) {
      const de = ae.allowedParts;
      if (de && Array.isArray(de)) {
        const Le = /* @__PURE__ */ new Set();
        P.forEach((st) => {
          st.parts.forEach((nt) => {
            de.includes(nt.id) && Le.add(st.type);
          });
        });
        let Ee = Array.from(Le);
        return Ee = Ee.filter((st) => U.some((nt) => nt.type === st)), Ee;
      }
    }
    return [...new Set(U.map((de) => de.type))];
  }
  function m(D, P = !1) {
    if (o.value === D) {
      _();
      return;
    }
    if (o.value && e.value) {
      const ae = e.value.querySelector(
        `[data-zcode-path="${o.value}"]`
      );
      ae && pn(ae);
      const ce = e.value.querySelector(
        `[data-zcode-slot-path="${o.value}"]`
      );
      ce && pn(ce);
    }
    o.value = D, l.value = "all", s.value = "common", r.value = null, i.value = null;
    const U = Fn(D, t);
    U && U.part_id ? a.value = U : a.value = null;
    const se = t.parts, $ = se.common, B = se.individual;
    let oe = [], k = [];
    if (D.includes(".slots.")) {
      const ae = [...$, ...B], ce = d(D);
      oe = h(ce, ae, $), k = h(ce, ae, B);
    } else
      oe = [...new Set($.map((ae) => ae.type))], k = [...new Set(B.map((ae) => ae.type))];
    const V = oe.length > 0, te = k.length > 0;
    let W = "common";
    !V && te ? W = "individual" : W = "common", s.value = W, We(() => {
      if (e.value && o.value === D) {
        const ae = e.value.querySelector(
          `[data-zcode-path="${D}"]`
        );
        if (ae)
          un(ae, "add"), Ki(ae);
        else {
          const ce = d(D);
          if (ce !== D) {
            const de = e.value.querySelector(
              `[data-zcode-slot-path="${ce}"]`
            );
            de && (un(de, "add"), Ki(de));
          }
        }
      }
    });
  }
  function b(D) {
    s.value = D, l.value = "all", r.value = null, i.value = null, c.value = !1;
  }
  function v(D) {
    if (l.value = D, D === "selected" && a.value && a.value.part_id) {
      const P = t.parts, U = [...P.common, ...P.individual];
      for (const se of U) {
        const $ = se.parts.find((B) => B.id === a.value.part_id);
        if ($) {
          r.value = se, i.value = $;
          break;
        }
      }
    } else D !== "selected" && (r.value = null, i.value = null);
    c.value = !1;
  }
  function w(D, P) {
    const U = T(D, P);
    return n(U, "");
  }
  function C() {
    return a.value ? n(a.value, "") : "";
  }
  function T(D, P) {
    const U = A(D, !1, /* @__PURE__ */ new Set(), P.id);
    return U.id = "preview", U;
  }
  function x(D, P) {
    var U;
    if (((U = i.value) == null ? void 0 : U.id) === P.id) {
      r.value = null, i.value = null;
      return;
    }
    r.value = D, i.value = P, l.value === "selected" && (l.value = "all"), c.value = !1;
  }
  function A(D, P = !1, U = /* @__PURE__ */ new Set(), se) {
    const $ = se ? D.parts.find((W) => W.id === se) || D.parts[0] : P && i.value ? i.value : D.parts[0];
    if (!$)
      throw new Error(`Part not found for type: ${D.type}`);
    const B = `${D.id}:${$.id}`;
    if (U.has(B)) {
      const W = hr($.body), ae = {};
      return W.forEach((ce) => {
        var de;
        ce.type === "text" ? ae[ce.fieldName] = ce.defaultValue : ce.type === "radio" ? ae[ce.fieldName] = (de = ce.options) == null ? void 0 : de[0] : ce.type === "checkbox" ? ae[ce.fieldName] = [] : ce.type === "boolean" ? ae[ce.fieldName] = !0 : ce.type === "rich" ? ae[ce.fieldName] = ce.defaultValue ? `<p>${ce.defaultValue}</p>` : "<p></p>" : ce.type === "image" && (ae[ce.fieldName] = ce.defaultValue || "");
      }), {
        id: Mo(),
        part_id: $.id,
        ...ae
      };
    }
    U.add(B);
    const oe = hr($.body), k = {};
    oe.forEach((W) => {
      var ae;
      W.type === "text" ? k[W.fieldName] = W.defaultValue : W.type === "radio" ? k[W.fieldName] = (ae = W.options) == null ? void 0 : ae[0] : W.type === "checkbox" ? k[W.fieldName] = [] : W.type === "boolean" ? k[W.fieldName] = !0 : W.type === "rich" ? k[W.fieldName] = W.defaultValue ? `<p>${W.defaultValue}</p>` : "<p></p>" : W.type === "image" && (k[W.fieldName] = W.defaultValue || "");
    });
    const V = {
      id: Mo(),
      part_id: $.id,
      ...k
    }, te = $.slots;
    if (te) {
      const W = {};
      Object.entries(te).forEach(([ae, ce]) => {
        const de = ce.allowedParts;
        if (de && de.length === 1) {
          const Le = de[0], Ee = t.parts, st = [...Ee.common, ...Ee.individual];
          let nt = null, ot = null;
          for (const K of st) {
            const G = K.parts.find((L) => L.id === Le);
            if (G) {
              nt = K, ot = G;
              break;
            }
          }
          if (nt && ot) {
            const K = A(
              nt,
              !1,
              U,
              ot.id
            );
            W[ae] = [K];
          } else
            W[ae] = [];
        } else
          W[ae] = [];
      }), Object.keys(W).length > 0 && (V.slots = W);
    }
    return V;
  }
  function S(D) {
    return A(D, !0);
  }
  function I(D) {
    if (!r.value || !i.value || !o.value) {
      console.error("Missing required values:", {
        addSelectedType: r.value,
        addSelectedPart: i.value,
        addTargetPath: o.value
      });
      return;
    }
    let P;
    if (l.value === "selected" && a.value) {
      if (P = JSON.parse(JSON.stringify(a.value)), P.id = Mo(), P.slots) {
        const $ = (B) => {
          B.forEach((oe) => {
            oe.id = Mo(), oe.slots && Object.values(oe.slots).forEach((k) => {
              Array.isArray(k) ? $(k) : k && typeof k == "object" && k.children && $(k.children || []);
            });
          });
        };
        Object.values(P.slots).forEach((B) => {
          Array.isArray(B) ? $(B) : B && typeof B == "object" && B.children && $(B.children || []);
        });
      }
    } else
      P = S(r.value);
    const U = o.value, se = U.split(".");
    if (se[0] === "page" && se.length === 2) {
      const $ = parseInt(se[1]);
      D === "before" ? (t.page.splice($, 0, P), c.value && (o.value = `page.${$ + 1}`)) : t.page.splice($ + 1, 0, P);
    } else if (se.includes("slots")) {
      const $ = d(U), B = $.split(".");
      let oe = -1;
      for (let de = B.length - 1; de >= 0; de--)
        if (B[de] === "slots") {
          oe = de;
          break;
        }
      if (oe === -1 || oe >= B.length - 1) {
        console.error("Invalid slot path:", $);
        return;
      }
      const k = B.slice(0, oe).join("."), V = B[oe + 1], te = U !== $ ? parseInt(se[se.length - 1]) : -1, W = Fn(k, t);
      if (!W) {
        console.error("Parent component not found:", k);
        return;
      }
      W.slots || (W.slots = {});
      const ae = W.slots[V];
      let ce = [];
      if (Array.isArray(ae) ? ce = ae : ae && typeof ae == "object" && ae.children ? (ce = ae.children || [], ae.children || (ae.children = [])) : (W.slots[V] = [], ce = W.slots[V]), te === -1)
        ce.push(P);
      else if (D === "before") {
        if (ce.splice(te, 0, P), c.value) {
          const de = d(U);
          if (U !== de) {
            const Le = [...se];
            Le[Le.length - 1] = String(te + 1), o.value = Le.join(".");
          } else {
            const Ee = [...de.split(".")];
            Ee.push("0"), o.value = Ee.join(".");
          }
        }
      } else
        ce.splice(te + 1, 0, P);
      Array.isArray(W.slots[V]) || (W.slots[V].children = ce);
    }
    if (a.value || l.value === "selected" && (l.value = "all"), !c.value)
      _();
    else if (D === "before" && e.value && o.value) {
      const $ = e.value.querySelector(
        `[data-zcode-path="${U}"]`
      );
      $ && pn($), We(() => {
        if (e.value && o.value) {
          const B = e.value.querySelector(
            `[data-zcode-path="${o.value}"]`
          );
          B && un(B, "add");
        }
      });
    }
  }
  function _() {
    if (o.value && e.value) {
      const D = e.value.querySelector(
        `[data-zcode-path="${o.value}"]`
      );
      D && pn(D);
      const P = e.value.querySelector(
        `[data-zcode-slot-path="${o.value}"]`
      );
      P && pn(P);
    }
    o.value = null, r.value = null, i.value = null, a.value = null, s.value = "common", l.value = "all", c.value = !1;
  }
  return {
    addTargetPath: o,
    addSelectedType: r,
    addSelectedPart: i,
    clickedComponent: a,
    addPartCategory: s,
    addTypeTab: l,
    keepAdding: c,
    availablePartTypes: u,
    groupedPartsByType: p,
    handleAddClick: m,
    handleCategoryTabClick: b,
    handleTypeTabClick: v,
    selectPart: x,
    getPartPreviewHtml: w,
    getClickedComponentPreviewHtml: C,
    confirmAddPart: I,
    cancelAdd: _
  };
}
function rO(t, e, n, o) {
  const r = ue(null), i = ue("");
  function s(u, f) {
    if (i.value === u) {
      d();
      return;
    }
    if (i.value && e.value) {
      const p = e.value.querySelector(
        `[data-zcode-path="${i.value}"]`
      );
      p && pn(p);
    }
    r.value = f, i.value = u, o(() => {
      if (e.value && i.value === u) {
        const p = e.value.querySelector(
          `[data-zcode-path="${u}"]`
        );
        p && (un(p, "delete"), Ki(p));
      }
    });
  }
  function l() {
    if (!i.value) return;
    const u = i.value, f = u.split(".");
    let p = null, h = null;
    if (f.length === 2 && f[0] === "page") {
      const m = parseInt(f[1]);
      !isNaN(m) && m >= 0 && m < t.page.length && (t.page.splice(m, 1), t.page.length === 0 && o(() => {
        n("add");
      }));
    } else if (f.length > 2 && f[0] === "page") {
      const m = parseInt(f[1]);
      if (isNaN(m) || m < 0 || m >= t.page.length) {
        console.error("Invalid top-level index:", m), d();
        return;
      }
      let b = t.page[m];
      const v = f.slice(2);
      v.length >= 3 && v[0] === "slots" && (h = v[1], p = `page.${m}`);
      for (let C = 0; C < v.length - 1; C++) {
        if (!b || typeof b != "object") {
          console.error("Invalid path:", u), d();
          return;
        }
        b = b[v[C]];
      }
      const w = v[v.length - 1];
      if (b && typeof b == "object")
        if (Array.isArray(b)) {
          const C = parseInt(w);
          !isNaN(C) && C >= 0 && C < b.length ? b.splice(C, 1) : console.error("Invalid array index:", w);
        } else w in b ? delete b[w] : console.error("Field not found:", u);
      else
        console.error("Invalid current object:", u);
    }
    p && h && o(() => {
      a(p, h);
    }), d();
  }
  function a(u, f) {
    var b;
    const p = Fn(u, t);
    if (!p) return;
    const h = p.slots;
    if (!h || !Array.isArray(h[f])) return;
    const m = h[f];
    if (m.length === 0) {
      const v = p.part_id, w = t.parts, C = [...w.common, ...w.individual];
      let T = null, x = null;
      for (const S of C) {
        const I = S.parts.find((_) => _.id === v);
        if (I) {
          T = S, x = I;
          break;
        }
      }
      if (!T || !x) return;
      const A = (b = x == null ? void 0 : x.slots) == null ? void 0 : b[f];
      if (A) {
        const S = A.allowedParts;
        if (S && S.length === 1) {
          const I = S[0];
          let _ = null, D = null;
          for (const P of C) {
            const U = P.parts.find((se) => se.id === I);
            if (U) {
              _ = P, D = U;
              break;
            }
          }
          if (_ && D) {
            const P = c(_, D.id);
            m.push(P);
          }
        }
      }
    }
  }
  function c(u, f) {
    const p = f && u.parts.find((w) => w.id === f) || u.parts[0];
    if (!p)
      throw new Error(`Part not found for type: ${u.type}`);
    const h = hr(p.body), m = {};
    h.forEach((w) => {
      var C;
      w.type === "text" ? m[w.fieldName] = w.defaultValue : w.type === "radio" ? m[w.fieldName] = (C = w.options) == null ? void 0 : C[0] : w.type === "checkbox" ? m[w.fieldName] = [] : w.type === "boolean" ? m[w.fieldName] = !0 : w.type === "rich" ? m[w.fieldName] = w.defaultValue ? `<p>${w.defaultValue}</p>` : "<p></p>" : w.type === "image" && (m[w.fieldName] = w.defaultValue || "");
    });
    const b = {
      id: Mo(),
      part_id: p.id,
      ...m
    }, v = p.slots;
    if (v) {
      const w = {};
      Object.entries(v).forEach(([C, T]) => {
        const x = T.allowedParts;
        if (x && x.length === 1) {
          const A = x[0], S = t.parts, I = [...S.common, ...S.individual];
          let _ = null, D = null;
          for (const P of I) {
            const U = P.parts.find((se) => se.id === A);
            if (U) {
              _ = P, D = U;
              break;
            }
          }
          if (_ && D) {
            const P = c(_, D.id);
            w[C] = [P];
          } else
            w[C] = [];
        } else
          w[C] = [];
      }), Object.keys(w).length > 0 && (b.slots = w);
    }
    return b;
  }
  function d() {
    if (i.value && e.value) {
      const u = e.value.querySelector(
        `[data-zcode-path="${i.value}"]`
      );
      u && pn(u);
    }
    r.value = null, i.value = "";
  }
  return {
    // 状態
    deleteConfirmComponent: r,
    deleteConfirmPath: i,
    // 関数
    handleDeleteClick: s,
    confirmDelete: l,
    cancelDelete: d
  };
}
function iO(t, e) {
  const n = ue("");
  function o(l, a) {
    if (!l || !a) return !1;
    const c = l.split("."), d = a.split(".");
    if (c.length !== d.length || l === a)
      return !1;
    if (c.includes("slots") && d.includes("slots")) {
      let u = -1, f = -1;
      for (let v = c.length - 1; v >= 0; v--)
        if (c[v] === "slots") {
          u = v;
          break;
        }
      for (let v = d.length - 1; v >= 0; v--)
        if (d[v] === "slots") {
          f = v;
          break;
        }
      if (u === -1 || f === -1)
        return !1;
      const p = c.slice(0, u).join("."), h = d.slice(0, f).join(".");
      if (p !== h)
        return !1;
      const m = c[u + 1], b = d[f + 1];
      return m === b;
    }
    if (c.length > 2) {
      const u = c.slice(0, -1).join("."), f = d.slice(0, -1).join(".");
      if (u !== f)
        return !1;
    }
    return !0;
  }
  function r(l) {
    if (!l)
      return;
    if (!n.value) {
      const c = wy(l);
      if (c && e.value) {
        const d = e.value.querySelector(
          `[data-zcode-path="${c}"]`
        );
        d && Pn(d);
      }
      if (n.value = l, e.value) {
        const d = e.value.querySelector(
          `[data-zcode-path="${l}"]`
        );
        d && (un(d, "reorder"), Ki(d));
      }
      return;
    }
    if (n.value === l) {
      i();
      return;
    }
    if (!o(n.value, l)) {
      alert("この要素とは並べ替えできません。同じ階層の要素を選択してください。"), i();
      return;
    }
    s(n.value, l) || alert("並べ替えに失敗しました。同じ階層の要素を選択してください。"), i();
  }
  function i() {
    if (n.value && e.value) {
      const l = e.value.querySelector(
        `[data-zcode-path="${n.value}"]`
      );
      l && pn(l);
    }
    n.value = "";
  }
  function s(l, a) {
    const c = l.split("."), d = a.split(".");
    if (c.length === 2 && d.length === 2 && c[0] === "page" && d[0] === "page") {
      const u = parseInt(c[1]), f = parseInt(d[1]);
      if (!isNaN(u) && !isNaN(f) && u !== f) {
        const p = [...t.page], [h] = p.splice(u, 1);
        return p.splice(f, 0, h), t.page = p, !0;
      }
      return !1;
    } else if (c.includes("slots") && d.includes("slots")) {
      let u = -1, f = -1;
      for (let S = c.length - 1; S >= 0; S--)
        if (c[S] === "slots") {
          u = S;
          break;
        }
      for (let S = d.length - 1; S >= 0; S--)
        if (d[S] === "slots") {
          f = S;
          break;
        }
      if (u === -1 || f === -1)
        return !1;
      const p = c.slice(0, u).join("."), h = d.slice(0, f).join(".");
      if (p !== h)
        return !1;
      const m = c[u + 1], b = d[f + 1];
      if (m !== b)
        return !1;
      const v = parseInt(c[c.length - 1]), w = parseInt(d[d.length - 1]);
      if (isNaN(v) || isNaN(w) || v === w)
        return !1;
      const C = Fn(p, t);
      if (!C || !C.slots || !C.slots[m])
        return !1;
      const T = C.slots[m];
      let x = [];
      if (Array.isArray(T))
        x = T;
      else if (T && typeof T == "object" && T.children)
        x = T.children || [];
      else
        return !1;
      const [A] = x.splice(v, 1);
      return x.splice(w, 0, A), !Array.isArray(T) && typeof T == "object" && T.children && (T.children = x), !0;
    } else if (c.length > 2 && d.length > 2) {
      const u = c.slice(0, -1).join("."), f = d.slice(0, -1).join(".");
      if (u === f) {
        const p = parseInt(c[c.length - 1]), h = parseInt(d[d.length - 1]);
        if (!isNaN(p) && !isNaN(h) && p !== h) {
          const m = parseInt(c[1]);
          let b = t.page[m];
          for (let v = 2; v < c.length - 1; v++)
            b = b[c[v]];
          if (Array.isArray(b)) {
            const [v] = b.splice(p, 1);
            return b.splice(h, 0, v), !0;
          }
        }
      }
    }
    return !1;
  }
  return {
    // 状態
    reorderSourcePath: n,
    // 関数
    handleReorderClick: r,
    canReorderWith: o,
    cancelReorder: i
  };
}
function sO(t, e, n, o, r, i, s, l, a) {
  const c = qe(() => o.value ? wy(o.value) : null), d = qe(() => {
    if (!c.value) return !1;
    const f = Fn(c.value, t);
    return f != null;
  });
  function u() {
    if (!c.value) return;
    const f = c.value;
    if (!e.value || !e.value.querySelector(
      `[data-zcode-path="${f}"]`
    )) return;
    const h = Fn(f, t);
    if (h) {
      if (o.value && e.value) {
        const m = e.value.querySelector(
          `[data-zcode-path="${o.value}"]`
        );
        m && Pn(m);
      }
      switch (n.value) {
        case "edit":
          r(f, h);
          break;
        case "add":
          i(f, !0);
          break;
        case "reorder":
          if (a.value) {
            const m = e.value.querySelector(
              `[data-zcode-path="${a.value}"]`
            );
            m && pn(m), a.value = "";
          }
          s(f);
          break;
        case "delete":
          l(f, h);
          break;
      }
    }
  }
  return {
    parentPath: c,
    canSelectParent: d,
    selectParentElement: u
  };
}
function lO(t, e, n, o, r, i, s, l, a, c, d, u, f, p) {
  const h = /* @__PURE__ */ new Map();
  function m() {
    if (!e.value) return;
    b();
    const v = e.value.querySelectorAll("[data-zcode-id]"), w = (S) => {
      const I = S.target;
      if (!I) return;
      const _ = I.closest("[data-zcode-add-slot]");
      if (!_) return;
      const D = _.closest("[data-zcode-slot-path]"), P = D == null ? void 0 : D.getAttribute("data-zcode-slot-path");
      if (!P) return;
      S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation();
      const U = () => {
        var $;
        const se = ($ = e.value) == null ? void 0 : $.querySelector(
          `[data-zcode-slot-path="${P}"]`
        );
        se && (Pn(se), un(se, "add"));
      };
      if (D && Pn(D), n.value !== "add") {
        f("add"), We(() => {
          a(P), We(() => {
            U();
          });
        });
        return;
      }
      U(), We(() => {
        a(P), We(() => {
          U();
        });
      });
    };
    let C = null;
    const T = (S) => o.value === S || r.value === S || i.value === S || s.value === S, x = (S) => {
      const _ = S.target;
      if (!_) return;
      const D = _.closest("[data-zcode-slot-path]");
      if (!D) {
        if (C) {
          const U = C.getAttribute("data-zcode-slot-path") || "";
          (!U || !T(U)) && Pn(C), C = null;
        }
        return;
      }
      if (C === D) return;
      if (C) {
        const U = C.getAttribute("data-zcode-slot-path") || "";
        (!U || !T(U)) && Pn(C);
      }
      C = D;
      const P = D.getAttribute("data-zcode-slot-path") || "";
      P && !T(P) && zc(D, n.value);
    }, A = (S) => {
      const I = S, _ = I.target;
      if (!_) return;
      const D = I.relatedTarget, P = _.closest("[data-zcode-slot-path]");
      if (!P || D && P.contains(D)) return;
      const U = P.getAttribute("data-zcode-slot-path") || "";
      (!U || !T(U)) && Pn(P), C === P && (C = null);
    };
    e.value.addEventListener("click", w, !0), e.value.addEventListener("mouseover", x, !0), e.value.addEventListener("mouseout", A, !0), h.set(e.value, [
      { type: "click", listener: w, options: !0 },
      { type: "mouseover", listener: x, options: !0 },
      { type: "mouseout", listener: A, options: !0 }
    ]), v.forEach((S) => {
      const I = S, _ = I.getAttribute("data-zcode-path");
      if (!_) return;
      const D = ($) => {
        const B = $.target, oe = B == null ? void 0 : B.closest("[data-zcode-path]"), k = oe == null ? void 0 : oe.getAttribute("data-zcode-path");
        if (k && k !== _)
          return;
        (B == null ? void 0 : B.closest("a[href]")) && (p.value || $.preventDefault()), p.value || ($.stopPropagation(), $.stopImmediatePropagation());
        const te = Fn(_, t);
        if (te)
          switch (Pn(I), n.value) {
            case "edit":
              l(_, te);
              break;
            case "add":
              a(_);
              break;
            case "reorder":
              if (i.value) {
                const W = i.value.split("."), ae = _.split(".");
                if (W.length !== ae.length && W.indexOf("rows") !== -1) {
                  const de = ae.indexOf("cells");
                  if (de !== -1) {
                    let Le = -1;
                    for (let Ee = de - 1; Ee >= 0; Ee--)
                      if (ae[Ee] === "slots") {
                        Le = Ee;
                        break;
                      }
                    if (Le !== -1) {
                      const Ee = ae.slice(0, Le).join(".");
                      if (Ee && u(i.value, Ee)) {
                        c(Ee);
                        return;
                      }
                    }
                  }
                }
              }
              c(_);
              break;
            case "delete":
              d(_, te);
              break;
          }
      }, P = ($) => {
        if (o.value === $ || r.value === $ || i.value === $ || s.value === $)
          return !0;
        if ($.includes(".slots.")) {
          const oe = $.split(".");
          let k = -1;
          for (let V = oe.length - 1; V >= 0; V--)
            if (oe[V] === "slots") {
              k = V;
              break;
            }
          if (k !== -1 && k + 1 < oe.length) {
            const V = oe.slice(0, k + 2).join(".");
            return r.value === V || o.value === V || i.value === V || s.value === V;
          }
        }
        return !1;
      }, U = () => {
        P(_) || (n.value === "reorder" && i.value ? u(i.value, _) && zc(I, n.value) : zc(I, n.value)), n.value === "reorder" ? I.style.cursor = i.value && u(i.value, _) ? "move" : i.value ? "not-allowed" : "move" : I.style.cursor = "pointer";
      }, se = () => {
        P(_) || Pn(I), I.style.cursor = "";
      };
      I.addEventListener("click", D, !0), I.addEventListener("mouseenter", U), I.addEventListener("mouseleave", se), h.set(I, [
        { type: "click", listener: D, options: !0 },
        { type: "mouseenter", listener: U },
        { type: "mouseleave", listener: se }
      ]);
    }), We(() => {
      We(() => {
        if (n.value === "edit" && o.value && e.value) {
          const S = e.value.querySelector(
            `[data-zcode-path="${o.value}"]`
          );
          S && un(S, "edit");
        }
        if (n.value === "add" && r.value && e.value) {
          const S = e.value.querySelector(
            `[data-zcode-path="${r.value}"]`
          );
          if (S)
            un(S, "add");
          else {
            const I = e.value.querySelector(
              `[data-zcode-slot-path="${r.value}"]`
            );
            I && un(I, "add");
          }
        }
        if (n.value === "reorder" && i.value && e.value) {
          const S = e.value.querySelector(
            `[data-zcode-path="${i.value}"]`
          );
          S && un(S, "reorder");
        }
        if (n.value === "delete" && s.value && e.value) {
          const S = e.value.querySelector(
            `[data-zcode-path="${s.value}"]`
          );
          S && un(S, "delete");
        }
      });
    });
  }
  function b() {
    h.forEach((v, w) => {
      v.forEach(({ type: C, listener: T, options: x }) => {
        w.removeEventListener(C, T, x);
      });
    }), h.clear();
  }
  return {
    setupClickHandlers: m,
    cleanupEventListeners: b
  };
}
function aO(t, e, n, o, r, i, s, l, a, c, d, u, f) {
  function p(h) {
    t.value && t.value.querySelectorAll(
      "[data-zcode-path], [data-zcode-slot-path]"
    ).forEach((b) => {
      pn(b), Pn(b);
    }), e.value === "edit" && o.value ? (l.value = null, o.value = "") : e.value === "add" && r.value ? (r.value = null, a.value = null, c.value = null, d.value = "common", u.value = null) : e.value === "reorder" && i.value ? i.value = "" : e.value === "delete" && s.value && f(), n(h);
  }
  return {
    switchMode: p
  };
}
function cO(t, e, n) {
  const o = ue(!1), r = ue({ x: 0, y: 0 });
  function i(f) {
    !e.value || !t.value || !f.target.closest("[data-zcode-path]") || (f.preventDefault(), f.stopPropagation(), r.value = {
      x: f.clientX,
      y: f.clientY
    }, o.value = !0);
  }
  function s(f) {
    n(f), o.value = !1;
  }
  function l() {
    o.value = !1;
  }
  function a(f) {
    f.target.closest(".zcode-context-menu") || l();
  }
  function c(f) {
    f.target.closest(".zcode-context-menu") || l();
  }
  function d() {
    !t.value || !e.value || (t.value.addEventListener("contextmenu", i), document.addEventListener("click", a), document.addEventListener("contextmenu", c));
  }
  function u() {
    t.value && (t.value.removeEventListener("contextmenu", i), document.removeEventListener("click", a), document.removeEventListener("contextmenu", c));
  }
  return {
    isVisible: o,
    position: r,
    handleModeSelect: s,
    closeMenu: l,
    setupContextMenu: d,
    cleanupContextMenu: u
  };
}
function dO(t) {
  const e = t;
  if (!e.page || !Array.isArray(e.page)) return !1;
  for (const n of e.page)
    if (!n.id || !n.part_id)
      return !1;
  return !0;
}
function Od(t, e) {
  const n = [], o = (r, i) => {
    Object.keys(r).forEach((s) => {
      s.includes("image") && r[s] === t && n.push({ path: i, component: r, fieldName: s });
    }), r.slots && Object.entries(r.slots).forEach(([s, l]) => {
      Array.isArray(l) && l.forEach((a, c) => {
        o(a, `${i}.slots.${s}.${c}`);
      });
    });
  };
  return e.forEach((r, i) => {
    o(r, `page.${i}`);
  }), n;
}
const Ey = "zcode-user-settings";
function xs() {
  try {
    const t = localStorage.getItem(Ey);
    return t ? JSON.parse(t) : {};
  } catch (t) {
    return console.warn("[ZeroCode] Failed to load user settings:", t), {};
  }
}
function Sy(t) {
  try {
    const e = xs(), n = {
      cms: { ...e.cms, ...t.cms },
      dev: { ...e.dev, ...t.dev }
    };
    localStorage.setItem(Ey, JSON.stringify(n));
  } catch (e) {
    console.warn("[ZeroCode] Failed to save user settings:", e);
  }
}
function Cy() {
  return xs().cms || {};
}
function Tc(t) {
  const e = xs();
  Sy({
    cms: { ...e.cms, ...t }
  });
}
function uO(t, e) {
  return Cy()[t] ?? e;
}
function zy() {
  return xs().dev || {};
}
function Ty(t) {
  const e = xs();
  Sy({
    dev: { ...e.dev, ...t }
  });
}
function fO(t, e) {
  return zy()[t] ?? e;
}
const pO = {
  key: 0,
  class: "zcode-save-controls-fixed"
}, Md = /* @__PURE__ */ kt({
  __name: "ZeroCodeCMS",
  props: {
    locale: { type: String },
    page: { type: String },
    partsCommon: { type: String },
    partsIndividual: { type: String },
    imagesCommon: { type: String },
    imagesIndividual: { type: String },
    config: { type: String },
    endpoints: { type: String }
  },
  setup(t, { expose: e }) {
    var Wo, qo, Ko;
    const n = t, o = ue("manage"), r = ue(!1), s = ((Ne) => {
      if (!Ne) return {};
      try {
        return JSON.parse(Ne);
      } catch (Ae) {
        return console.warn("[ZeroCodeCMS] Failed to parse config:", Ae), {};
      }
    })(n.config), l = (Ne, Ae, Qe) => {
      const ln = Cy();
      return ln[Ne] !== void 0 ? ln[Ne] : Qe !== void 0 ? Qe : Ae;
    }, a = ue(
      l("devRightPadding", !1, (Wo = s.cms) == null ? void 0 : Wo.devRightPadding)
    ), c = ue(
      l("enableContextMenu", !1, (qo = s.cms) == null ? void 0 : qo.enableContextMenu)
    ), d = qe(() => a.value), { cmsData: u, loadDataFromProps: f, getData: p, setData: h } = xy(n), { fullPageHtml: m, renderComponentToHtml: b } = ka(u, !0), v = ue(null), w = qe(() => {
      var Ne;
      return ((Ne = v.value) == null ? void 0 : Ne.previewArea) || null;
    }), {
      currentMode: C,
      switchMode: T,
      allowDynamicContentInteraction: x
    } = ZN(), A = l(
      "allowDynamicContentInteraction",
      !1,
      (Ko = s.cms) == null ? void 0 : Ko.allowDynamicContentInteraction
    ), S = ue(A);
    x.value = A;
    let I = !1;
    Ke(o, (Ne, Ae) => {
      Ne === "preview" ? (I = S.value, S.value = !0, x.value = !0, We(() => {
        me();
      })) : Ae === "preview" && (S.value = I, x.value = I, We(() => {
        me();
      }));
    });
    const {
      editingComponent: _,
      editingComponentPath: D,
      editingAvailableFields: P,
      handleEditClick: U,
      saveFieldEdit: se,
      closeEditPanel: $
    } = nO(u, w), {
      addTargetPath: B,
      addSelectedType: oe,
      addSelectedPart: k,
      clickedComponent: V,
      addPartCategory: te,
      addTypeTab: W,
      keepAdding: ae,
      availablePartTypes: ce,
      groupedPartsByType: de,
      handleAddClick: Le,
      handleCategoryTabClick: Ee,
      handleTypeTabClick: st,
      selectPart: nt,
      getPartPreviewHtml: ot,
      getClickedComponentPreviewHtml: K,
      confirmAddPart: G,
      cancelAdd: L
    } = oO(u, w, b), { reorderSourcePath: N, handleReorderClick: y, canReorderWith: E, cancelReorder: M } = iO(
      u,
      w
    ), {
      deleteConfirmComponent: F,
      deleteConfirmPath: j,
      handleDeleteClick: R,
      confirmDelete: J,
      cancelDelete: Q
    } = rO(u, w, T, We), { switchMode: X } = aO(
      w,
      C,
      T,
      D,
      B,
      N,
      j,
      _,
      oe,
      k,
      te,
      W,
      Q
    ), Y = qe(() => C.value === "edit" && D.value ? D.value : C.value === "add" && B.value ? B.value : C.value === "reorder" && N.value ? N.value : C.value === "delete" && j.value ? j.value : null), { canSelectParent: ge, selectParentElement: re } = sO(
      u,
      w,
      C,
      Y,
      U,
      Le,
      y,
      R,
      N
    ), pe = qe(() => !!(_.value || B.value || N.value || F.value)), me = () => {
      if (w.value) {
        const Ne = w.value.getRootNode();
        if (Ne instanceof ShadowRoot) {
          let ln = 0;
          const Ve = () => {
            if (ln++, Ne.__zcmsSetAllowDynamicContentInteraction) {
              Ne.__zcmsSetAllowDynamicContentInteraction(
                S.value
              );
              return;
            }
            ln < 30 && setTimeout(Ve, 50);
          };
          Ve();
        }
      }
    }, { setupClickHandlers: ke, cleanupEventListeners: De } = lO(
      u,
      w,
      C,
      D,
      B,
      N,
      j,
      U,
      Le,
      y,
      R,
      E,
      X,
      S
    ), {
      isVisible: Ie,
      position: ht,
      handleModeSelect: lt,
      closeMenu: Pt,
      setupContextMenu: mt,
      cleanupContextMenu: Gt
    } = cO(w, c, X);
    function it(Ne, Ae) {
      var Ve, en;
      const Qe = ya();
      if (Qe) {
        const ks = ((Ve = Qe.vnode.el) == null ? void 0 : Ve.closest("zcode-cms")) || ((en = Qe.vnode.el) == null ? void 0 : en.closest("zcode-editor"));
        if (ks) {
          const Es = new CustomEvent(Ne, {
            detail: Ae,
            bubbles: !0,
            composed: !0
          });
          ks.dispatchEvent(Es);
          return;
        }
      }
      const ln = new CustomEvent(Ne, {
        detail: Ae,
        bubbles: !0,
        composed: !0
      });
      typeof window < "u" && window.dispatchEvent(ln);
    }
    const Ye = (Ne, Ae) => {
      Ae === "common" ? u.images.common.push(Ne) : u.images.individual.push(Ne), it("save-request", {
        source: "cms",
        target: Ae === "common" ? "images-common" : "images-individual",
        timestamp: Date.now()
      });
    }, Mt = (Ne) => {
      Od(Ne, u.page).forEach((Ve) => {
        Object.keys(Ve.component).forEach((en) => {
          en.includes("image") && Ve.component[en] === Ne && (Ve.component[en] = "");
        });
      });
      const Qe = u.images.common.findIndex((Ve) => Ve.id === Ne);
      Qe !== -1 && u.images.common.splice(Qe, 1);
      const ln = u.images.individual.findIndex(
        (Ve) => Ve.id === Ne
      );
      ln !== -1 && u.images.individual.splice(ln, 1);
    };
    ei(() => {
      f(), We(() => {
        ke(), c.value && mt(), me(), it("zcode-dom-updated", {});
      });
    }), ti(() => {
      De(), Gt();
    }), Ke(
      [
        () => n.page,
        () => n.partsCommon,
        () => n.partsIndividual,
        () => n.imagesCommon,
        () => n.imagesIndividual
      ],
      () => {
        f();
      }
    ), Ke(u, (Ne) => {
      it("change", { data: Ne });
    }), Ke(
      u,
      () => {
        We(() => {
          ke(), it("zcode-dom-updated", {});
        });
      },
      { deep: !0 }
    ), Ke([o, w], ([Ne, Ae]) => {
      Ne === "manage" && Ae ? We(() => {
        ke(), c.value && mt(), me(), it("zcode-dom-updated", {});
      }) : Gt();
    }), Ke(C, () => {
      We(() => {
        it("zcode-dom-updated", {});
      });
    }), Ke(a, (Ne) => {
      Tc({ devRightPadding: Ne });
    }), Ke(S, (Ne) => {
      o.value === "manage" && Tc({ allowDynamicContentInteraction: Ne }), x.value = Ne, We(() => {
        ke(), me(), it("zcode-dom-updated", {});
      });
    }), Ke(c, (Ne) => {
      Tc({ enableContextMenu: Ne }), Ne ? We(() => {
        mt();
      }) : Gt();
    });
    function bo() {
      it("save-request", {
        source: "cms",
        target: "page",
        timestamp: Date.now()
      });
    }
    return e({
      getData: p,
      setData: h,
      validateData: dO,
      cmsData: u,
      currentMode: C,
      switchMode: X,
      allowDynamicContentInteraction: S,
      devRightPadding: a,
      devRightPaddingValue: d,
      settingsPanelOpen: r
    }), (Ne, Ae) => (H(), q("div", {
      class: Se(["zcode-cms-container", { "zcode-dev-padding": a.value && pe.value }])
    }, [
      Z(Zm, {
        "current-mode": z(C),
        "view-mode": o.value,
        "allow-dynamic-content-interaction": S.value,
        onSwitchMode: z(X),
        onSwitchViewMode: Ae[0] || (Ae[0] = (Qe) => o.value = Qe),
        onOpenSettings: Ae[1] || (Ae[1] = (Qe) => r.value = !0)
      }, null, 8, ["current-mode", "view-mode", "allow-dynamic-content-interaction", "onSwitchMode"]),
      o.value === "manage" ? (H(), q("div", pO, [
        g("button", {
          onClick: bo,
          class: "zcode-save-btn"
        }, [
          Z(z(Um), { size: 16 }),
          Ae[7] || (Ae[7] = g("span", null, "保存", -1))
        ])
      ])) : fe("", !0),
      o.value === "preview" ? (H(), zt(Qm, {
        key: 1,
        "cms-data": z(u),
        "allow-dynamic-content-interaction": !0
      }, null, 8, ["cms-data"])) : fe("", !0),
      o.value === "manage" ? (H(), q(Ue, { key: 2 }, [
        Z(qm, {
          ref_key: "previewAreaRef",
          ref: v,
          "cms-data": z(u),
          "full-page-html": z(m),
          "on-add-click": z(Le),
          "allow-dynamic-content-interaction": S.value
        }, null, 8, ["cms-data", "full-page-html", "on-add-click", "allow-dynamic-content-interaction"]),
        Z(dN, {
          "editing-component": z(_),
          "editing-available-fields": z(P),
          "current-mode": z(C),
          "can-select-parent": z(ge),
          "images-common": z(u).images.common,
          "images-individual": z(u).images.individual,
          onClose: z($),
          onSelectParent: z(re),
          onSaveField: z(se),
          onAddImage: Ye,
          onDeleteImage: Mt
        }, null, 8, ["editing-component", "editing-available-fields", "current-mode", "can-select-parent", "images-common", "images-individual", "onClose", "onSelectParent", "onSaveField"]),
        Z(gN, {
          "delete-confirm-component": z(F),
          "current-mode": z(C),
          "can-select-parent": z(ge),
          onConfirm: z(J),
          onCancel: z(Q),
          onSelectParent: z(re)
        }, null, 8, ["delete-confirm-component", "current-mode", "can-select-parent", "onConfirm", "onCancel", "onSelectParent"]),
        Z(wN, {
          "reorder-source-path": z(N),
          "current-mode": z(C),
          "can-select-parent": z(ge),
          onCancel: z(M),
          onSelectParent: z(re)
        }, null, 8, ["reorder-source-path", "current-mode", "can-select-parent", "onCancel", "onSelectParent"]),
        Z(YN, {
          "add-target-path": z(B),
          "add-part-category": z(te),
          "add-type-tab": z(W),
          "add-selected-part": z(k),
          "add-selected-type": z(oe),
          "clicked-component": z(V),
          "available-part-types": z(ce),
          "grouped-parts-by-type": z(de),
          "can-select-parent": z(ge),
          "get-part-preview-html": z(ot),
          "get-clicked-component-preview-html": z(K),
          "keep-adding": z(ae),
          onCancel: z(L),
          onSelectParent: z(re),
          onCategoryTabClick: z(Ee),
          onTypeTabClick: z(st),
          onSelectPart: z(nt),
          onConfirmAdd: z(G),
          onUpdateKeepAdding: Ae[2] || (Ae[2] = (Qe) => ae.value = Qe)
        }, null, 8, ["add-target-path", "add-part-category", "add-type-tab", "add-selected-part", "add-selected-type", "clicked-component", "available-part-types", "grouped-parts-by-type", "can-select-parent", "get-part-preview-html", "get-clicked-component-preview-html", "keep-adding", "onCancel", "onSelectParent", "onCategoryTabClick", "onTypeTabClick", "onSelectPart", "onConfirmAdd"])
      ], 64)) : fe("", !0),
      Z(eg, {
        "is-open": r.value,
        "view-mode": o.value,
        mode: "toolbar",
        "allow-dynamic-content-interaction": S.value,
        "dev-right-padding": d.value,
        "enable-context-menu": c.value,
        onClose: Ae[3] || (Ae[3] = (Qe) => r.value = !1),
        onToggleDynamicContent: Ae[4] || (Ae[4] = (Qe) => S.value = Qe),
        onToggleDevPadding: Ae[5] || (Ae[5] = (Qe) => a.value = Qe),
        onToggleContextMenu: Ae[6] || (Ae[6] = (Qe) => c.value = Qe)
      }, null, 8, ["is-open", "view-mode", "allow-dynamic-content-interaction", "dev-right-padding", "enable-context-menu"]),
      Z(QN, {
        "is-visible": z(Ie),
        position: z(ht),
        "current-mode": z(C),
        onSelectMode: z(lt),
        onClose: z(Pt)
      }, null, 8, ["is-visible", "position", "current-mode", "onSelectMode", "onClose"])
    ], 2));
  }
}), Ny = ":root{--zcode-color-edit: #3b82f6;--zcode-color-add: #10b981;--zcode-color-reorder: #f59e0b;--zcode-color-delete: #ef4444;--zcode-color-edit-hover: #2563eb;--zcode-color-edit-bg: #eff6ff;--zcode-color-edit-bg-active: #dbeafe;--zcode-color-edit-border-hover: #93c5fd;--zcode-color-add-hover: #059669;--zcode-color-add-bg: #ecfdf5;--zcode-color-add-bg-active: #d1fae5;--zcode-color-add-border-hover: #6ee7b7;--zcode-color-reorder-bg: #fffbeb;--zcode-color-reorder-bg-active: #fef3c7;--zcode-color-reorder-border-hover: #fcd34d;--zcode-color-delete-hover: #dc2626;--zcode-color-delete-bg: #fef2f2;--zcode-color-delete-bg-active: #fee2e2;--zcode-color-delete-border-hover: #fca5a5}:host{--zcode-color-edit: #3b82f6;--zcode-color-add: #10b981;--zcode-color-reorder: #f59e0b;--zcode-color-delete: #ef4444;--zcode-color-edit-hover: #2563eb;--zcode-color-edit-bg: #eff6ff;--zcode-color-edit-bg-active: #dbeafe;--zcode-color-edit-border-hover: #93c5fd;--zcode-color-add-hover: #059669;--zcode-color-add-bg: #ecfdf5;--zcode-color-add-bg-active: #d1fae5;--zcode-color-add-border-hover: #6ee7b7;--zcode-color-reorder-bg: #fffbeb;--zcode-color-reorder-bg-active: #fef3c7;--zcode-color-reorder-border-hover: #fcd34d;--zcode-color-delete-hover: #dc2626;--zcode-color-delete-bg: #fef2f2;--zcode-color-delete-bg-active: #fee2e2;--zcode-color-delete-border-hover: #fca5a5}[class*=zcode-]{box-sizing:border-box}[class*=zcode-]:before,[class*=zcode-]:after{box-sizing:border-box}.zcode-empty-state{text-align:center;padding:60px 20px;color:#666}.zcode-empty-state-btn{margin-top:20px;padding:10px 20px;font-size:16px;background:#42b983;color:#fff;border:none;border-radius:4px;cursor:pointer;transition:background .2s}.zcode-empty-state-btn:hover{background:#359268}.zcode-edit-panel,.zcode-add-panel,.zcode-reorder-panel,.zcode-delete-panel{position:fixed;top:0;right:0;width:375px;height:100vh;background:#fff;box-shadow:-2px 0 8px #0000001a;overflow:hidden;display:flex;flex-direction:column;z-index:1001}.zcode-edit-panel-header,.zcode-add-panel-header,.zcode-reorder-panel-header,.zcode-delete-panel-header{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid #e5e7eb;background:#f9fafb;flex-shrink:0}.zcode-panel-header-title{margin:0;font-size:14px;font-weight:600;color:#1f2937}.zcode-edit-panel-header .zcode-panel-header-title{color:var(--zcode-color-edit)}.zcode-add-panel-header .zcode-panel-header-title{color:var(--zcode-color-add)}.zcode-reorder-panel-header .zcode-panel-header-title{color:var(--zcode-color-reorder)}.zcode-delete-panel-header .zcode-panel-header-title{color:var(--zcode-color-delete)}.zcode-close-btn{background:none;border:none;cursor:pointer;color:#6b7280;padding:4px 8px;line-height:1;display:flex;align-items:center;justify-content:center}.zcode-close-btn:hover{color:#1f2937}.zcode-edit-fields{padding:16px;font-size:14px;color:#6b7280;overflow-y:auto;flex:1}.zcode-add-panel-content{overflow-y:auto;flex:1}.zcode-edit-fields-text{margin:8px 0}.zcode-component-developer{border:1px dashed #ccc;padding:10px}.zcode-error-message{padding:20px;background:#fff3cd;border:1px solid #ffc107;border-radius:4px;color:#856404}.zcode-for-item{margin-bottom:10px}.zcode-field-editor{padding:16px;overflow-y:auto}.zcode-field-item-title{margin:0 0 15px;color:#2c3e50;font-size:16px;border-bottom:1px solid #eee;padding-bottom:8px}.zcode-field-editor-label{display:block;margin-bottom:8px;font-weight:500;color:#555}.zcode-text-editor{margin-bottom:20px}.zcode-text-input{width:100%;padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;font-size:14px;transition:border-color .2s;box-sizing:border-box}.zcode-text-input:focus{outline:none;border-color:var(--zcode-color-edit);box-shadow:0 0 0 3px #3b82f61a}.zcode-radio-editor{margin-top:12px;margin-bottom:12px}.zcode-radio-group{display:flex;flex-direction:column;gap:6px}.zcode-radio-item{display:flex;align-items:center;gap:6px;cursor:pointer;margin-bottom:0;font-weight:400;color:inherit}.zcode-radio-item input[type=radio]{margin:0;cursor:pointer}.zcode-radio-item input[type=radio]:focus{outline:2px solid var(--zcode-color-edit);outline-offset:2px}.zcode-radio-item-label{font-size:14px;color:#4b5563}.zcode-checkbox-editor{margin-top:12px;margin-bottom:12px}.zcode-checkbox-item{display:flex;align-items:center;gap:6px;cursor:pointer;margin-bottom:0;font-weight:400;color:inherit}.zcode-checkbox-item input[type=checkbox]{margin:0;cursor:pointer}.zcode-checkbox-item input[type=checkbox]:focus{outline:2px solid var(--zcode-color-edit);outline-offset:2px}.zcode-checkbox-item-label{font-size:14px;color:#4b5563}.zcode-edit-actions{display:flex;gap:10px;margin-top:20px}.zcode-save-btn{flex:1;background:var(--zcode-color-edit);color:#fff;border:none;padding:10px 16px;border-radius:4px;cursor:pointer;font-size:14px;font-weight:500;transition:background .2s}.zcode-save-btn:hover{background:var(--zcode-color-edit-hover)}.zcode-cancel-btn{flex:1;background:#f8f9fa;color:#6c757d;border:1px solid #dee2e6;padding:10px 16px;border-radius:4px;cursor:pointer;font-size:14px;font-weight:500;transition:background .2s}.zcode-cancel-btn:hover{background:#e9ecef}[data-zcode-id],[data-zcode-slot-path]{transition:outline .2s;cursor:pointer;position:relative}[data-zcode-id].zcode-outline-active-edit,[data-zcode-id].zcode-outline-active-add,[data-zcode-id].zcode-outline-active-reorder,[data-zcode-id].zcode-outline-active-delete,[data-zcode-slot-path].zcode-outline-active-edit,[data-zcode-slot-path].zcode-outline-active-add,[data-zcode-slot-path].zcode-outline-active-reorder,[data-zcode-slot-path].zcode-outline-active-delete{outline-style:solid;animation:zcode-outline-pulse-edit 1.5s ease-in-out infinite}[data-zcode-id].zcode-outline-active-edit{animation-name:zcode-outline-pulse-edit}[data-zcode-id].zcode-outline-active-add{animation-name:zcode-outline-pulse-add}[data-zcode-id].zcode-outline-active-reorder{animation-name:zcode-outline-pulse-reorder}[data-zcode-id].zcode-outline-active-delete{animation-name:zcode-outline-pulse-delete}[data-zcode-slot-path].zcode-outline-active-edit{animation-name:zcode-outline-pulse-edit}[data-zcode-slot-path].zcode-outline-active-add{animation-name:zcode-outline-pulse-add}[data-zcode-slot-path].zcode-outline-active-reorder{animation-name:zcode-outline-pulse-reorder}[data-zcode-slot-path].zcode-outline-active-delete{animation-name:zcode-outline-pulse-delete}@keyframes zcode-outline-pulse-edit{0%{outline-width:4px;outline-offset:2px;outline-color:#3cd7f6}25%{outline-width:4px;outline-offset:2px;outline-color:#3c83f6}50%{outline-width:4px;outline-offset:2px;outline-color:#493cf6}75%{outline-width:4px;outline-offset:2px;outline-color:#3c83f6}to{outline-width:4px;outline-offset:2px;outline-color:#3cd7f6}}@keyframes zcode-outline-pulse-add{0%{outline-width:4px;outline-offset:2px;outline-color:#0fb82b}25%{outline-width:4px;outline-offset:2px;outline-color:#0fb880}50%{outline-width:4px;outline-offset:2px;outline-color:#0f9cb8}75%{outline-width:4px;outline-offset:2px;outline-color:#0fb880}to{outline-width:4px;outline-offset:2px;outline-color:#0fb82b}}@keyframes zcode-outline-pulse-reorder{0%{outline-width:4px;outline-offset:2px;outline-color:#f5800a}25%{outline-width:4px;outline-offset:2px;outline-color:#f59f0a}50%{outline-width:4px;outline-offset:2px;outline-color:#f5be0a}75%{outline-width:4px;outline-offset:2px;outline-color:#f59f0a}to{outline-width:4px;outline-offset:2px;outline-color:#f5800a}}@keyframes zcode-outline-pulse-delete{0%{outline-width:4px;outline-offset:2px;outline-color:#ef437c}25%{outline-width:4px;outline-offset:2px;outline-color:#ef4343}50%{outline-width:4px;outline-offset:2px;outline-color:#ef7c43}75%{outline-width:4px;outline-offset:2px;outline-color:#ef4343}to{outline-width:4px;outline-offset:2px;outline-color:#ef437c}}.zcode-view-mode-toggle{display:flex;gap:8px}.zcode-view-mode-btn{display:flex;align-items:center;gap:6px;padding:8px 16px;border:1px solid #e5e7eb;border-radius:6px;background:#fff;color:#6b7280;cursor:pointer;transition:all .2s;font-size:14px;font-weight:500}.zcode-dev-header{display:flex;align-items:center;justify-content:flex-start;padding:8px 16px;background:#f9fafb;border-bottom:1px solid #e5e7eb}.zcode-toolbar{position:sticky;top:0;display:flex;align-items:center;gap:8px;width:fit-content;background:#fffc;margin-bottom:10px;padding:8px 16px;border-radius:8px;box-shadow:0 2px 8px #0000001a;z-index:1001}.zcode-toolbar-separator{width:1px;height:24px;background-color:#e5e7eb;margin:0 4px}.zcode-dynamic-content-toggle-label{display:flex;align-items:center;gap:6px;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:14px;color:#374151;-webkit-user-select:none;user-select:none}.zcode-dynamic-content-toggle-label:hover{background-color:#f3f4f6}.zcode-dynamic-content-toggle-checkbox{margin:0;cursor:pointer}.zcode-dev-container .zcode-cms-container .zcode-toolbar{display:none}.zcode-save-controls-fixed{position:fixed;bottom:20px;left:20px;display:flex;align-items:center;gap:8px;padding:12px 20px;background:#fffc;border-radius:8px;box-shadow:0 4px 12px #00000026;z-index:1000}.zcode-save-btn{display:flex;align-items:center;gap:6px;padding:8px 16px;border:1px solid var(--zcode-color-edit);border-radius:6px;background:var(--zcode-color-edit);color:#fff;font-size:14px;cursor:pointer;transition:all .2s}.zcode-save-btn:hover{background:var(--zcode-color-edit-hover);border-color:var(--zcode-color-edit-hover)}.zcode-mode-btn{padding:8px 16px;border:2px solid #ddd;border-radius:6px;background:#fff;cursor:pointer;font-weight:500;transition:all .2s;font-size:14px;display:flex;align-items:center;gap:6px}.zcode-mode-btn:hover{background:#f3f4f6}.zcode-mode-edit:hover{color:var(--zcode-color-edit);background:var(--zcode-color-edit-bg);border-color:var(--zcode-color-edit-border-hover)}.zcode-mode-reorder:hover{color:var(--zcode-color-reorder);background:var(--zcode-color-reorder-bg);border-color:var(--zcode-color-reorder-border-hover)}.zcode-mode-add:hover{color:var(--zcode-color-add);background:var(--zcode-color-add-bg);border-color:var(--zcode-color-add-border-hover)}.zcode-mode-delete:hover{color:var(--zcode-color-delete);background:var(--zcode-color-delete-bg);border-color:var(--zcode-color-delete-border-hover)}.zcode-mode-btn.active{border-color:currentColor;font-weight:600}.zcode-mode-edit.active{color:var(--zcode-color-edit);background:var(--zcode-color-edit-bg-active);border-color:var(--zcode-color-edit)}.zcode-mode-reorder.active{color:var(--zcode-color-reorder);background:var(--zcode-color-reorder-bg-active);border-color:var(--zcode-color-reorder)}.zcode-mode-add.active{color:var(--zcode-color-add);background:var(--zcode-color-add-bg-active);border-color:var(--zcode-color-add)}.zcode-mode-delete.active{color:var(--zcode-color-delete);background:var(--zcode-color-delete-bg-active);border-color:var(--zcode-color-delete)}.zcode-view-mode-btn{padding:8px 16px;border:2px solid #ddd;border-radius:6px;background:#fff;color:#6b7280;cursor:pointer;transition:all .2s;font-size:14px;font-weight:500;display:flex;align-items:center;gap:6px}.zcode-view-mode-btn:hover{background:#f9fafb;border-color:#d1d5db;color:#374151}.zcode-view-mode-btn.active{background:#3b82f6;color:#fff;border-color:#3b82f6}.zcode-view-mode-btn.active:hover{background:#2563eb;border-color:#2563eb}.zcode-settings-btn{display:flex;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border:2px solid #ddd;border-radius:6px;background:#fff;color:#6b7280;cursor:pointer;transition:all .2s}.zcode-settings-btn:hover{background:#f9fafb;border-color:#d1d5db;color:#374151}.zcode-settings-panel-overlay{position:fixed;top:0;left:0;right:0;bottom:0;background:#00000080;display:flex;align-items:center;justify-content:center;z-index:2000}.zcode-settings-panel{background:#fff;border-radius:8px;box-shadow:0 10px 25px #0003;width:90%;max-width:500px;max-height:80vh;overflow-y:auto}.zcode-settings-panel-header{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid #e5e7eb}.zcode-settings-panel-header-title{margin:0;font-size:18px;font-weight:600;color:#111827}.zcode-settings-panel-content{padding:20px}.zcode-setting-item{margin-bottom:24px}.zcode-setting-item:last-child{margin-bottom:0}.zcode-setting-label{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:500;color:#374151;cursor:pointer;-webkit-user-select:none;user-select:none}.zcode-setting-checkbox{width:18px;height:18px;cursor:pointer}.zcode-info-btn{display:flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;margin-left:auto;background:none;border:none;color:#6b7280;cursor:pointer;border-radius:4px;transition:color .2s}.zcode-info-btn:hover{color:#374151}.zcode-setting-description{margin:8px 0 0 26px;font-size:13px;color:#6b7280;line-height:1.5}.zcode-setting-info{margin:0;padding:12px;background:#f3f4f6;border-radius:6px;font-size:13px;color:#6b7280;line-height:1.5}.zcode-delete-panel-content{padding:16px;flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:16px}.zcode-delete-warning{display:flex;align-items:flex-start;gap:12px;padding:12px;background:var(--zcode-color-delete-bg);border:1px solid var(--zcode-color-delete-border-hover);border-radius:6px;color:var(--zcode-color-delete)}.zcode-delete-warning svg{flex-shrink:0;margin-top:2px}.zcode-delete-warning p{margin:0;font-size:14px;font-weight:500;line-height:1.5}.zcode-delete-actions{display:flex;gap:8px;margin-top:16px}.zcode-btn-danger{flex:1;padding:10px;background:var(--zcode-color-delete);color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;font-size:14px;transition:background .2s;display:flex;align-items:center;justify-content:center;gap:6px}.zcode-btn-danger:hover{background:var(--zcode-color-delete-hover)}.zcode-btn-cancel{flex:1;padding:10px;background:#e5e7eb;color:#374151;border:none;border-radius:6px;cursor:pointer;font-weight:500;font-size:14px;transition:background .2s;display:flex;align-items:center;justify-content:center;gap:6px}.zcode-btn-cancel:hover{background:#d1d5db}.zcode-parent-selector{padding:12px 16px;border-bottom:1px solid #e5e7eb;background:#f9fafb}.zcode-parent-select-btn{width:100%;padding:8px 12px;background:var(--zcode-color-edit);color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;font-weight:500;transition:background .2s;display:flex;align-items:center;justify-content:center;gap:6px}.zcode-parent-select-btn:hover{background:var(--zcode-color-edit-hover)}.zcode-reorder-panel-content{padding:16px;flex:1;overflow-y:auto}.zcode-reorder-panel-content-text{margin:8px 0;color:#374151}.zcode-reorder-source{font-family:monospace;font-size:12px;color:#1f2937}.zcode-field-item{margin-bottom:20px}.zcode-field-item-title{margin:0 0 8px;font-size:14px;color:#374151;font-weight:600}.zcode-group-tabs{display:flex;gap:4px;padding:12px 16px;border-bottom:1px solid #e5e7eb;background:#f9fafb;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;flex-shrink:0;-webkit-overflow-scrolling:touch}.zcode-group-tab{padding:6px 12px;font-size:13px;font-weight:500;color:#6b7280;background:#fff;border:1px solid #d1d5db;border-radius:4px;cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:4px}.zcode-group-tab:hover{background:#f3f4f6;border-color:#9ca3af;color:#374151}.zcode-group-tab.active{background:var(--zcode-color-edit);border-color:var(--zcode-color-edit);color:#fff}.zcode-group-tab.active:hover{background:var(--zcode-color-edit-hover);border-color:var(--zcode-color-edit-hover)}@media (max-width: 768px){.zcode-edit-panel,.zcode-add-panel,.zcode-reorder-panel,.zcode-delete-panel{width:100%;height:auto;position:fixed;bottom:0;top:auto;right:0;left:0;border-radius:12px 12px 0 0;max-height:60vh;box-shadow:0 -4px 12px #00000026;z-index:1001;animation:zcode-slide-in-up .3s ease-out}@keyframes zcode-slide-in-up{0%{transform:translateY(100%)}to{transform:translateY(0)}}.zcode-insert-position{width:100%;right:0}.zcode-edit-actions{flex-direction:column;gap:12px}.zcode-edit-actions-btn{padding:10px 16px;font-size:14px}.zcode-toolbar{top:0;left:10px;right:10px;flex-wrap:nowrap;padding:6px 8px;gap:4px;overflow-x:auto;-webkit-overflow-scrolling:touch}.zcode-toolbar-btn{width:32px;height:32px;padding:0}.zcode-toolbar-btn-text{display:none}.zcode-view-mode-btn,.zcode-mode-btn{width:32px;height:32px;padding:0;justify-content:center}.zcode-view-mode-btn span,.zcode-mode-btn span{display:none}.zcode-settings-btn{width:36px;height:36px}.zcode-delete-dialog-content{width:95%;padding:16px}.zcode-save-controls-fixed{bottom:20px;left:20px;padding:0;background:transparent;box-shadow:none}.zcode-save-btn{width:48px;height:48px;padding:0;border-radius:50%;box-shadow:0 4px 12px #00000040;display:flex;align-items:center;justify-content:center;gap:0}.zcode-save-btn span{display:none}.zcode-save-btn svg{width:20px;height:20px}.zcode-edit-panel-header,.zcode-add-panel-header,.zcode-reorder-panel-header,.zcode-delete-panel-header{padding:10px 12px}.zcode-edit-fields{padding:12px}.zcode-field-item{margin-bottom:20px}.zcode-text-input,.zcode-textarea{padding:8px 12px}.zcode-textarea{min-height:100px}.zcode-btn,.zcode-btn-primary,.zcode-btn-danger,.zcode-btn-cancel{padding:10px}.zcode-group-tab,.zcode-image-select-btn,.zcode-image-clear-btn,.zcode-parent-select-btn{padding:8px 12px}}.zcode-part-category-tabs{display:flex;gap:4px;padding:8px 12px;border-bottom:1px solid #e5e7eb;background:#f9fafb;flex-shrink:0}.zcode-category-tab{padding:6px 12px;border:1px solid #d1d5db;border-radius:6px;background:#fff;cursor:pointer;font-size:13px;font-weight:500;color:#6b7280;transition:all .2s}.zcode-category-tab:hover{background:#f3f4f6;border-color:#9ca3af}.zcode-category-tab.active{background:var(--zcode-color-add);color:#fff;border-color:var(--zcode-color-add)}.zcode-type-tabs{display:flex;gap:4px;padding:8px 12px;border-bottom:1px solid #e5e7eb;background:#f9fafb;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;flex-shrink:0;-webkit-overflow-scrolling:touch}.zcode-type-tab{padding:6px 12px;border:1px solid #d1d5db;border-radius:6px;background:#fff;cursor:pointer;font-size:12px;font-weight:500;color:#6b7280;transition:all .2s;white-space:nowrap}.zcode-type-tab:hover{background:#f3f4f6;border-color:#9ca3af}.zcode-type-tab.active{background:var(--zcode-color-add);color:#fff;border-color:var(--zcode-color-add)}.zcode-part-list{flex:1;overflow-y:auto;padding:12px}.zcode-part-type-section{margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid #e5e7eb}.zcode-part-type-section:last-child{border-bottom:none;margin-bottom:0}.zcode-type-section-title{font-size:14px;font-weight:600;color:#1f2937;margin:0 0 6px}.zcode-type-section-description{font-size:12px;color:#6b7280;margin:0 0 8px;line-height:1.5}.zcode-module-buttons{display:grid;grid-template-columns:1fr;gap:6px}.zcode-empty-parts{text-align:center;padding:40px 20px;color:#9ca3af}.zcode-empty-parts-text{margin:0;font-size:14px}.zcode-module-preview{border:2px solid #d1d5db;border-radius:6px;background:#fff;cursor:pointer;transition:all .2s;overflow:hidden;display:flex;flex-direction:column}.zcode-module-preview:hover{border-color:#9ca3af;box-shadow:0 4px 6px #0000001a}.zcode-module-preview.active{border-color:var(--zcode-color-add);box-shadow:0 0 0 3px #10b9811a}.zcode-module-preview-label{padding:6px 10px;background:#f9fafb;border-bottom:1px solid #e5e7eb;font-size:11px;font-weight:600;color:#374151;text-align:center}.zcode-module-preview.active .zcode-module-preview-label{background:var(--zcode-color-add);color:#fff}.zcode-module-preview-header{display:flex;align-items:center;justify-content:space-between;padding:0;background:#f9fafb;border-bottom:1px solid #e5e7eb}.zcode-module-preview-header .zcode-module-preview-label{flex:1;padding:4px 8px;background:transparent;border-bottom:none;text-align:left}.zcode-module-preview-icon-btn{border:none;background:transparent;padding:0 6px 0 0;cursor:pointer;color:#6b7280;display:flex;align-items:center;justify-content:center}.zcode-module-preview-icon-btn:hover{color:#111827}.zcode-module-preview.active .zcode-module-preview-header{background:var(--zcode-color-add)}.zcode-module-preview.active .zcode-module-preview-header .zcode-module-preview-label{color:#fff}.zcode-module-preview.active .zcode-module-preview-icon-btn{color:#ecfeff}.zcode-module-preview-content{padding:0;flex:1;overflow:hidden;min-height:200px;overflow-y:hidden}.zcode-module-preview-content *{max-width:100%}.zcode-copy-notice{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#f0f9ff;border:1px solid #bae6fd;border-radius:4px;margin-bottom:12px}.zcode-copy-notice-icon{flex-shrink:0;color:#0ea5e9}.zcode-copy-notice-text{margin:0;font-size:13px;color:#075985}.zcode-insert-position{padding:12px 20px;border-top:1px solid #e5e7eb;background:#fff}.zcode-insert-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:16px}.zcode-insert-position-title{margin:0;font-size:14px;font-weight:600;color:#374151;flex-shrink:0}.zcode-keep-adding-label-position{margin-top:0;flex-shrink:0;white-space:nowrap}.zcode-keep-adding-label{display:flex;align-items:center;gap:6px;font-size:14px;cursor:pointer;-webkit-user-select:none;user-select:none}.zcode-keep-adding-checkbox{width:16px;height:16px;cursor:pointer}.zcode-insert-buttons{display:flex;gap:8px}.zcode-insert-btn{flex:1;padding:12px 16px;border:2px solid #d1d5db;border-radius:6px;background:#fff;cursor:pointer;font-size:14px;font-weight:600;color:#374151;transition:all .2s}.zcode-insert-btn:hover{background:#f3f4f6;border-color:#9ca3af}.zcode-insert-before{border-color:var(--zcode-color-add);color:var(--zcode-color-add)}.zcode-insert-before:hover{background:var(--zcode-color-add-bg);border-color:var(--zcode-color-add-hover)}.zcode-insert-after{border-color:var(--zcode-color-add);color:var(--zcode-color-add)}.zcode-insert-after:hover{background:var(--zcode-color-add-bg);border-color:var(--zcode-color-add-hover)}.zcode-empty-slot{padding:20px;text-align:center;border:2px dashed #d1d5db;border-radius:8px;background:#f9fafb}.zcode-add-slot-btn{padding:8px 16px;background:var(--zcode-color-add);color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;font-weight:500;transition:background .2s}.zcode-add-slot-btn:hover{background:var(--zcode-color-add-hover)}.zcode-add-btn{padding:10px 20px;font-size:16px;background:var(--zcode-color-add);color:#fff;border:none;border-radius:6px;cursor:pointer;transition:background .2s;font-weight:500}.zcode-add-btn:hover{background:var(--zcode-color-add-hover)}@media (max-width: 768px){.zcode-part-category-tabs,.zcode-type-tabs{padding:8px 12px}.zcode-part-list,.zcode-part-item{padding:12px}}.zcode-rich-text-editor{border:1px solid #d1d5db;border-radius:6px;overflow:hidden;background:#fff}.zcode-rich-text-toolbar{display:flex;align-items:center;gap:4px;padding:8px;border-bottom:1px solid #d1d5db;background:#f9fafb;flex-wrap:wrap}.zcode-toolbar-btn{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border:1px solid #d1d5db;border-radius:4px;background:#fff;cursor:pointer;font-size:14px;transition:all .2s;padding:0}.zcode-toolbar-btn:hover{background:#f3f4f6;border-color:#9ca3af}.zcode-toolbar-btn.is-active{background:var(--zcode-color-edit);color:#fff;border-color:var(--zcode-color-edit)}.zcode-toolbar-divider{width:1px;height:24px;background:#d1d5db;margin:0 4px}.zcode-rich-text-editor-content{min-height:200px;max-height:400px;overflow-y:auto;padding:12px}.zcode-tiptap-editor{outline:none}.zcode-tiptap-editor p.is-editor-empty:first-child:before{content:attr(data-placeholder);float:left;color:#9ca3af;pointer-events:none;height:0}.zcode-tiptap-editor p{margin:.5em 0}.zcode-tiptap-editor ul,.zcode-tiptap-editor ol{padding-left:1.5em;margin:.5em 0}.zcode-tiptap-editor ul{list-style-type:disc}.zcode-tiptap-editor ol{list-style-type:decimal}.zcode-rich-text-editor-content ul{list-style-type:disc}.zcode-rich-text-editor-content ol{list-style-type:decimal}.zcode-rich-text-editor-content ul,.zcode-rich-text-editor-content ol{padding-left:1.5em;margin:.5em 0}.zcode-tiptap-editor a.zcode-link{color:var(--zcode-color-edit);text-decoration:underline}.zcode-tiptap-editor strong{font-weight:600}.zcode-tiptap-editor em{font-style:italic}.zcode-tiptap-editor s{text-decoration:line-through}.zcode-image-editor{margin-bottom:16px}.zcode-image-editor-input{width:100%;margin-bottom:8px}.zcode-image-editor-buttons{display:flex;gap:8px;margin-bottom:12px}.zcode-image-select-btn{flex:1;padding:8px 16px;background:var(--zcode-color-edit);color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;font-weight:500;transition:background .2s;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:6px}.zcode-image-select-btn:hover{background:var(--zcode-color-edit-hover)}.zcode-image-clear-btn{flex:1;padding:8px 12px;background:#ef4444;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;font-weight:500;transition:background .2s;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:6px}.zcode-image-clear-btn:hover{background:#dc2626}.zcode-image-preview{margin-top:12px;border:1px solid #d1d5db;border-radius:6px;padding:8px;background:#f9fafb;display:flex;justify-content:center;align-items:center}.zcode-image-preview-img{max-width:100%;max-height:200px;object-fit:contain;border-radius:4px}.zcode-image-modal{position:fixed;top:0;left:0;right:0;bottom:0;background:#00000080;display:flex;align-items:center;justify-content:center;z-index:2000;padding:20px}.zcode-image-modal-content{background:#fff;border-radius:12px;box-shadow:0 4px 16px #0003;max-width:800px;width:90%;max-height:90vh;display:flex;flex-direction:column;overflow:hidden}.zcode-image-modal-content[data-edit-mode]{max-width:500px;width:100%;border-radius:8px;box-shadow:0 10px 40px #0003}.zcode-image-modal-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px;border-bottom:1px solid #e5e7eb}.zcode-image-modal-header-title{margin:0;font-size:20px;font-weight:600;color:#1f2937}.zcode-image-current{padding:16px 24px;border-bottom:1px solid #e5e7eb;background:#f9fafb}.zcode-image-current-title{margin:0 0 12px;font-size:14px;font-weight:600;color:#6b7280}.zcode-image-current-item{display:flex;align-items:center;gap:12px}.zcode-image-current-item-img{width:60px;height:60px;object-fit:cover;border-radius:6px;border:1px solid #d1d5db}.zcode-image-current-name{font-size:14px;color:#374151;font-weight:500}.zcode-image-tabs{display:flex;border-bottom:1px solid #e5e7eb;padding:0 24px}.zcode-image-tab{padding:12px 20px;background:none;border:none;border-bottom:2px solid transparent;cursor:pointer;font-size:14px;font-weight:500;color:#6b7280;transition:all .2s}.zcode-image-tab:hover{color:#1f2937;background:#f9fafb}.zcode-image-tab.active{color:var(--zcode-color-edit);border-bottom-color:var(--zcode-color-edit)}.zcode-image-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:16px;padding:24px;overflow-y:auto;flex:1}.zcode-image-name{padding:8px;font-size:12px;color:#374151;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}.zcode-image-add{padding:16px 24px;border-top:1px solid #e5e7eb;background:#f9fafb}.zcode-image-add-btn{width:100%;padding:10px 16px;background:var(--zcode-color-edit);color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:500;font-size:14px;transition:background .2s;display:flex;align-items:center;justify-content:center;gap:8px}.zcode-image-add-btn:hover{background:var(--zcode-color-edit-hover)}.zcode-image-modal-actions{display:flex;gap:8px;padding:16px 24px;border-top:1px solid #e5e7eb;background:#fff}.zcode-image-modal-actions-btn{flex:1}.zcode-dev-container{width:100%;min-height:100vh;display:flex;flex-direction:column;position:relative}.zcode-cms-container.zcode-dev-padding{padding-right:375px}@media (max-width: 768px){.zcode-cms-container.zcode-dev-padding{padding-right:0;padding-bottom:60vh}.zcode-dev-header{flex-direction:column;align-items:stretch;padding:0;gap:8px;background:none;border-bottom:none;box-shadow:none}.zcode-dev-tab{border-bottom:1px solid #e5e7eb}}.zcode-dev-container>zcode-cms{display:block}.zcode-loading-message{padding:40px;text-align:center;color:#6b7280}.zcode-loading-message-text{margin:8px 0;font-size:14px}.zcode-dev-tabs{display:flex;gap:8px;padding:0;flex-shrink:0;width:100%;box-sizing:border-box;background:#f9fafb;justify-content:space-between}.zcode-dev-tab{padding:10px 20px;border:1px solid #d1d5db;border-radius:6px;background:#fff;cursor:pointer;font-weight:500;font-size:14px;transition:background .15s ease,border-color .15s ease,color .15s ease,box-shadow .15s ease;display:flex;align-items:center;gap:6px;color:#6b7280;flex:1 1 0;justify-content:center;text-align:center}.zcode-dev-settings-btn{flex:0 0 auto;padding:6px;min-width:32px;justify-content:center;border-radius:4px;font-size:12px}.zcode-dev-tab:hover{background:#f3f4f6;border-color:#9ca3af;box-shadow:0 1px 3px #0f172a14}.zcode-dev-tab.active{background:var(--zcode-color-edit);color:#fff;border-color:var(--zcode-color-edit);font-weight:600;box-shadow:0 2px 6px #2563eb40}@media (max-width: 768px){.zcode-dev-tabs{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;background:transparent}.zcode-dev-tab{width:auto;flex:none;justify-content:flex-start;text-align:left;padding:10px 12px;font-size:13px}.zcode-dev-tab.zcode-dev-settings-btn{display:none}}.zcode-dev-settings-btn-fixed{display:none}@media (max-width: 768px){.zcode-dev-settings-btn-fixed{position:fixed;bottom:20px;right:20px;width:48px;height:48px;padding:0;border:2px solid #d1d5db;border-radius:50%;background:#fff;color:#6b7280;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px #00000040;z-index:1000;transition:all .2s ease}.zcode-dev-settings-btn-fixed:hover{background:#f3f4f6;border-color:#9ca3af}.zcode-dev-settings-btn-fixed svg{width:20px;height:20px}}.zcode-parts-manager{width:100%;background:#fff}.zcode-parts-manager-header{padding:16px;border-bottom:1px solid #e5e7eb;background:#f9fafb;display:flex;justify-content:space-between;align-items:center}.zcode-parts-manager-header-title{margin:0;font-size:18px;color:#1f2937}.zcode-parts-category-tabs,.zcode-images-category-tabs{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 12px;border-bottom:1px solid #e5e7eb;background:#f9fafb}.zcode-parts-category-tab-group,.zcode-images-category-tab-group{display:flex;gap:4px}.zcode-parts-manager-content{display:flex;flex-direction:column}.zcode-parts-list-header{padding:16px;border-bottom:1px solid #e5e7eb;display:flex;justify-content:space-between;align-items:center;background:#fff}.zcode-parts-list-header-title{margin:0;font-size:14px;font-weight:600;color:#1f2937}.zcode-parts-items{padding:16px}.zcode-part-item{padding:16px;border:1px solid #e5e7eb;border-radius:8px;cursor:pointer;transition:all .2s;background:#fff;height:100%;display:flex;flex-direction:column;position:relative}.zcode-part-item:hover{border-color:#d1d5db;box-shadow:0 2px 8px #0000001a}.zcode-part-item.zcode-reorder-source{border-color:var(--zcode-color-reorder);background:#f59e0b05;box-shadow:0 0 0 1px #f59e0b1a}.zcode-reorder-source-indicator{position:absolute;top:-10px;right:10px;background:var(--zcode-color-reorder);color:#fff;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600;z-index:10}.zcode-part-item-add{border:2px dashed #d1d5db;background:#f9fafb;display:flex;align-items:center;justify-content:center;min-height:120px;cursor:pointer}.zcode-part-item-add:hover{border-color:var(--zcode-color-add);background:var(--zcode-color-add-bg);transform:translateY(-2px)}.zcode-part-item-add-content{display:flex;flex-direction:column;align-items:center;gap:8px;color:#6b7280;font-size:14px;font-weight:500}.zcode-part-item-add:hover .zcode-part-item-add-content{color:var(--zcode-color-add)}.zcode-part-item-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.zcode-part-item-actions{display:flex;gap:4px;align-items:center}.zcode-action-btn{padding:4px 8px;border:none;border-radius:4px;background:#f3f4f6;color:#6b7280;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}.zcode-action-btn:hover{background:#e5e7eb;color:#374151}.zcode-action-btn.active{background:var(--zcode-color-reorder);color:#fff}.zcode-action-btn.zcode-delete-btn:hover{background:var(--zcode-color-delete-bg);color:var(--zcode-color-delete)}.zcode-part-duplicate-btn{padding:4px 8px;border:none;border-radius:4px;background:#f3f4f6;color:#6b7280;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}.zcode-part-duplicate-btn:hover{background:var(--zcode-color-add-bg);color:var(--zcode-color-add)}.zcode-part-type{font-weight:600;font-size:14px;color:#1f2937}.zcode-part-actions{display:flex;gap:4px}.zcode-part-edit-btn,.zcode-part-delete-btn,.zcode-module-delete-btn{padding:4px 8px;border:none;border-radius:4px;background:#f3f4f6;color:#6b7280;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}.zcode-part-edit-btn:hover{background:var(--zcode-color-edit-bg);color:var(--zcode-color-edit)}.zcode-part-delete-btn:hover,.zcode-module-delete-btn:hover{background:var(--zcode-color-delete-bg);color:var(--zcode-color-delete)}.zcode-part-description{font-size:13px;color:#6b7280;margin-bottom:4px}.zcode-description-empty{color:#9ca3af;font-style:italic}.zcode-part-modules{font-size:12px;color:#9ca3af}.zcode-part-type-group{margin-bottom:24px}.zcode-part-type-title{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:16px;font-weight:600;color:#1f2937;margin:0 0 12px;padding-bottom:8px;border-bottom:2px solid #e5e7eb}.zcode-part-type-actions{display:flex;align-items:center;gap:4px}.zcode-part-type-edit-btn{padding:4px 8px;border:1px solid #e5e7eb;border-radius:4px;background:#fff;cursor:pointer;display:flex;align-items:center;transition:all .2s}.zcode-part-type-edit-btn:hover{background:#f3f4f6;border-color:#d1d5db}.zcode-part-type-items{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}.zcode-part-preview{margin-top:12px;padding:8px;border:1px solid #e5e7eb;border-radius:6px;background:#f9fafb;max-height:150px;overflow:hidden;flex:1;min-height:0}.zcode-part-preview-content{font-size:11px;line-height:1.4;pointer-events:none;transform:scale(.75);transform-origin:top left;width:133.33%}.zcode-required{color:#ef4444;margin-left:2px}.zcode-part-modal{position:fixed;top:0;left:0;right:0;bottom:0;background:#00000080;display:flex;align-items:center;justify-content:center;z-index:2000;padding:20px}.zcode-part-modal-content{background:#fff;border-radius:8px;box-shadow:0 10px 40px #0003;width:100%;max-width:95vw;max-height:90vh;display:flex;flex-direction:column;overflow:hidden}.zcode-part-editor{display:flex;flex-direction:column;overflow:hidden;height:100%}.zcode-part-editor-header{padding:16px;border-bottom:1px solid #e5e7eb;background:#f9fafb;display:flex;justify-content:space-between;align-items:center;flex-shrink:0}.zcode-part-editor-header-title{margin:0;font-size:16px;color:#1f2937}.zcode-part-editor-form{flex:1;overflow-y:auto;padding:24px}.zcode-part-editor-main{display:grid;grid-template-columns:1fr 1fr;gap:24px}.zcode-part-editor-fields{display:flex;flex-direction:column;gap:16px}.zcode-part-editor-preview{border:1px solid #e5e7eb;border-radius:8px;padding:16px;background:#f9fafb;position:sticky;top:0;max-height:calc(90vh - 200px);display:flex;flex-direction:column}.zcode-part-editor-preview-title{margin:0 0 12px;font-size:14px;font-weight:600;color:#1f2937}.zcode-preview-module-selector{margin-bottom:12px}.zcode-select-input{width:100%;padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;font-size:14px;background:#fff;cursor:pointer}.zcode-select-input:focus{outline:none;border-color:var(--zcode-color-edit)}.zcode-editing-preview-content{flex:1;overflow-y:auto;padding:12px;background:#fff;border-radius:6px;min-height:200px;transform:scale(.9);transform-origin:top left;width:111.11%}.zcode-preview-empty{flex:1;display:flex;align-items:center;justify-content:center;color:#9ca3af;font-size:14px}.zcode-preview-modal{position:fixed;top:0;left:0;right:0;bottom:0;background:#000c;display:flex;align-items:center;justify-content:center;z-index:3000;padding:20px}.zcode-preview-modal-content{background:#fff;border-radius:8px;width:90%;max-width:1200px;max-height:90vh;display:flex;flex-direction:column;overflow:hidden}.zcode-preview-modal-header{padding:16px;border-bottom:1px solid #e5e7eb;background:#f9fafb;display:flex;justify-content:space-between;align-items:center;flex-shrink:0}.zcode-preview-modal-header-title{margin:0;font-size:16px;color:#1f2937}.zcode-preview-modal-body{padding:24px;overflow-y:auto;flex:1}.zcode-help-modal-overlay{position:fixed;top:0;left:0;right:0;bottom:0;background:#00000080;display:flex;align-items:center;justify-content:center;z-index:10000;padding:20px}.zcode-help-modal{background:#fff;border-radius:8px;width:90%;max-width:800px;max-height:80vh;overflow:auto;box-shadow:0 20px 25px -5px #0000001a}.zcode-help-modal-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px;border-bottom:1px solid #e5e7eb;background:#f9fafb;position:sticky;top:0;z-index:1}.zcode-help-modal-header-title{margin:0;font-size:18px;font-weight:600;color:#1f2937}.zcode-help-modal-body{padding:24px}.zcode-help-table{width:100%;border-collapse:collapse;margin-bottom:24px}.zcode-help-table-cell{padding:14px 16px;text-align:left;border-bottom:1px solid #e5e7eb;border-right:1px solid #e5e7eb;vertical-align:top}.zcode-help-table-cell:last-child{border-right:none}.zcode-help-table-header{background:#f9fafb;font-weight:600;color:#374151;font-size:13px;text-transform:uppercase;letter-spacing:.5px}.zcode-help-table-data{font-size:14px;color:#4b5563;line-height:1.6}.zcode-help-table-data:first-child{width:35%}.zcode-help-table-data:nth-child(2){width:30%}.zcode-help-table-data:nth-child(3){width:35%}.zcode-help-table-code{background:#f3f4f6;padding:3px 8px;border-radius:4px;font-size:13px;color:#dc2626;font-family:Courier New,Courier,monospace;white-space:nowrap;border:1px solid #e5e7eb}.zcode-help-table-row:hover{background:#fafafa}.zcode-help-section{background:#f9fafb;padding:12px 16px;border-radius:6px;border:1px solid #e5e7eb}.zcode-help-section-title{margin:0 0 8px;color:#374151;font-size:14px;font-weight:600}.zcode-help-section-list{margin:0;padding-left:0;list-style-position:inside}.zcode-help-section-item{margin-bottom:6px;color:#6b7280;font-size:13px;line-height:1.6}.zcode-help-section-item:last-child{margin-bottom:0}.zcode-help-section-code{background:#f3f4f6;padding:2px 6px;border-radius:3px;font-size:12px;color:#dc2626;font-family:Courier New,Courier,monospace;border:1px solid #e5e7eb}.zcode-slots-config{display:flex;flex-direction:column;gap:16px}.zcode-slot-config-item{border:1px solid #e5e7eb;border-radius:6px;padding:12px;background:#f9fafb}.zcode-slot-config-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid #e5e7eb}.zcode-slot-config-header-title{font-size:14px;color:#1f2937}.zcode-slot-config-body{display:flex;flex-direction:column;gap:8px}.zcode-slot-config-body-label{font-size:12px;font-weight:600;color:#6b7280;margin-bottom:4px}.zcode-checkbox-group{display:flex;flex-direction:column;gap:6px}.zcode-checkbox-item{display:flex;align-items:center;gap:6px;cursor:pointer}.zcode-checkbox-item:hover{background-color:transparent}.zcode-checkbox{width:16px;height:16px;cursor:pointer;accent-color:var(--zcode-color-edit);flex-shrink:0}.zcode-checkbox-item span{font-size:13px;color:#374151;-webkit-user-select:none;user-select:none}.zcode-module-slots-config{margin-top:16px;padding-top:16px;border-top:1px solid #e5e7eb}.zcode-slot-add-section{margin-top:16px;padding:12px;border:1px dashed #d1d5db;border-radius:6px;background:#f9fafb}.zcode-slot-add-section-label{display:block;font-size:13px;font-weight:600;color:#374151;margin-bottom:8px}.zcode-slot-add-controls{display:flex;gap:8px;align-items:center}.zcode-select-input{flex:1;padding:8px 12px;border:1px solid #d1d5db;border-radius:4px;background:#fff;font-size:14px;color:#1f2937;cursor:pointer;transition:border-color .2s}.zcode-select-input:hover{border-color:#9ca3af}.zcode-select-input:focus{outline:none;border-color:var(--zcode-color-edit);box-shadow:0 0 0 3px #3b82f61a}.zcode-select{width:100%;padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;font-size:14px;background:#fff;color:#1f2937;cursor:pointer;transition:border-color .2s}.zcode-select:hover{border-color:#9ca3af}.zcode-select:focus{outline:none;border-color:var(--zcode-color-edit);box-shadow:0 0 0 3px #3b82f61a}.zcode-select[multiple]{padding:4px;cursor:default}.zcode-select-option{padding:6px 8px;border-radius:4px;margin:2px 0}.zcode-select-option:checked{background:var(--zcode-color-edit-bg);color:var(--zcode-color-edit)}.zcode-slot-add-empty{margin-top:16px;padding:12px;text-align:center;color:#6b7280;font-size:13px;font-style:italic}.zcode-module-slots-config-label{font-size:13px;font-weight:600;color:#374151;margin-bottom:8px;display:block}.zcode-form-hint{font-size:12px;color:#6b7280;margin-top:4px;margin-bottom:12px;font-style:italic}.zcode-btn-small{padding:4px 8px;border:none;border-radius:4px;background:#f3f4f6;color:#6b7280;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s;font-size:12px}.zcode-btn-small:hover{background:var(--zcode-color-delete-bg);color:var(--zcode-color-delete)}.zcode-module-item.active{border-color:var(--zcode-color-edit);background:var(--zcode-color-edit-bg)}.zcode-module-delete-btn{padding:4px 8px;border:none;border-radius:4px;background:#f3f4f6;color:#6b7280;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}.zcode-module-delete-btn:hover:not(:disabled){background:var(--zcode-color-delete-bg);color:var(--zcode-color-delete)}.zcode-module-delete-btn:disabled{opacity:.4;cursor:not-allowed}.zcode-module-actions{display:flex;gap:4px;align-items:center}.zcode-module-duplicate-btn,.zcode-module-copy-btn{padding:4px 8px;border:none;border-radius:4px;background:#f3f4f6;color:#6b7280;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}.zcode-module-duplicate-btn:hover:not(:disabled),.zcode-module-copy-btn:hover:not(:disabled){background:var(--zcode-color-add-bg);color:var(--zcode-color-add)}.zcode-module-copy-btn:disabled{opacity:.4;cursor:not-allowed}.zcode-form-field{margin-bottom:16px}.zcode-form-field-label{display:block;font-size:14px;font-weight:500;color:#374151;margin-bottom:6px}.zcode-form-field-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}.zcode-form-field-header>.zcode-form-field-label:first-child{margin-bottom:0}.zcode-form-field-actions{display:flex;align-items:center;gap:8px}.zcode-help-btn{display:flex;align-items:center;justify-content:center;padding:4px;background:transparent;border:none;color:#6b7280;cursor:pointer;border-radius:4px;transition:all .2s}.zcode-help-btn:hover{color:#3b82f6;background:#eff6ff}.zcode-checkbox-label{display:flex;align-items:center;gap:6px;cursor:pointer;-webkit-user-select:none;user-select:none;margin-bottom:0}.zcode-checkbox-label-inline{margin-bottom:0}.zcode-checkbox-input{width:16px;height:16px;cursor:pointer;margin:0}.zcode-checkbox-label span{font-size:13px;color:#6b7280;font-weight:400}.zcode-text-input{width:100%;padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;font-size:14px;transition:border-color .2s}.zcode-text-input:focus{outline:none;border-color:var(--zcode-color-edit)}.zcode-monaco-editor{width:100%}.zcode-monaco-editor .monaco-editor-container{border:1px solid #d1d5db;border-radius:4px}.zcode-textarea{width:100%;padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;font-size:14px;font-family:monospace;resize:vertical;transition:border-color .2s}.zcode-textarea:focus{outline:none;border-color:var(--zcode-color-edit)}.zcode-modules-list{margin-bottom:12px}.zcode-module-item{padding:12px;border:1px solid #e5e7eb;border-radius:6px;margin-bottom:12px;background:#f9fafb;cursor:pointer;transition:all .2s}.zcode-module-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.zcode-module-title{font-weight:600;font-size:14px;color:#1f2937}.zcode-module-body{display:flex;flex-direction:column;gap:8px}.zcode-module-body-label{font-size:12px;font-weight:500;color:#6b7280}.zcode-part-editor-actions{display:flex;gap:8px;margin-top:16px;padding-top:16px;border-top:1px solid #e5e7eb}.zcode-part-editor-actions-btn{flex:1}.zcode-part-editor-actions-btn-primary,.zcode-btn-primary{padding:10px 20px;background:var(--zcode-color-edit);color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:600;font-size:14px;transition:background .2s;display:flex;align-items:center;justify-content:center;gap:6px}.zcode-parts-new-btn,.zcode-images-add-btn{padding:7px 12px;font-size:13px;border-radius:4px}.zcode-btn-primary:hover{background:var(--zcode-color-edit-hover)}.zcode-btn-secondary{padding:8px 16px;background:#f3f4f6;color:#374151;border:1px solid #d1d5db;border-radius:6px;cursor:pointer;font-weight:500;font-size:14px;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:6px}.zcode-btn-secondary:hover{background:#e5e7eb;border-color:#9ca3af}.zcode-images-manager{width:100%;background:#fff}.zcode-images-manager-header{padding:16px;border-bottom:1px solid #e5e7eb;background:#f9fafb;display:flex;justify-content:space-between;align-items:center}.zcode-images-manager-header-title{margin:0;font-size:18px;color:#1f2937}.zcode-images-manager-content{display:flex;flex-direction:column}.zcode-images-grid{padding:16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px;align-content:start}.zcode-image-item{position:relative;border:2px solid #e5e7eb;border-radius:8px;cursor:pointer;background:#f9fafb;display:flex;flex-direction:column;overflow:hidden}.zcode-image-item>img{width:100%;height:150px;object-fit:cover;display:block;flex-shrink:0}.zcode-image-item:hover{border-color:#d1d5db;box-shadow:0 2px 8px #0000001a}.zcode-image-item.zcode-reorder-source{border-color:var(--zcode-color-reorder);background:#f59e0b05;box-shadow:0 0 0 1px #f59e0b1a}.zcode-image-item.selected{border-color:var(--zcode-color-edit);box-shadow:0 0 0 3px #3b82f633}.zcode-image-item-clickable{cursor:pointer}.zcode-image-item-img{width:100%;height:150px;object-fit:cover;display:block}.zcode-image-item-overlay{position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none}.zcode-image-item-actions{position:absolute;top:8px;right:8px;display:flex;gap:4px;opacity:0;pointer-events:auto}.zcode-image-item:hover .zcode-image-item-actions{opacity:1}.zcode-image-edit-btn,.zcode-image-delete-btn{padding:8px;border:none;border-radius:4px;background:#ffffffe6;color:#374151;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}.zcode-image-edit-btn:hover{background:#fff;color:var(--zcode-color-edit)}.zcode-image-delete-btn:hover{background:#fff;color:var(--zcode-color-delete)}.zcode-image-item-name{padding:8px;font-size:12px;color:#374151;text-align:center;background:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;word-break:break-all;overflow-wrap:break-word;max-width:100%}.zcode-image-editor-panel{position:static;width:auto;height:auto;background:transparent;box-shadow:none;display:block;z-index:auto}.zcode-image-editor-header{padding:16px;border-bottom:1px solid #e5e7eb;background:#f9fafb;display:flex;justify-content:space-between;align-items:center;flex-shrink:0}.zcode-image-editor-header-title{margin:0;font-size:16px;color:#1f2937}.zcode-image-editor-form{flex:1;overflow-y:auto;padding:16px}.zcode-image-preview-large{margin-bottom:16px;border:1px solid #e5e7eb;border-radius:6px;padding:8px;background:#f9fafb;display:flex;justify-content:center;align-items:center}.zcode-image-preview-large-img{max-width:100%;max-height:200px;object-fit:contain;border-radius:4px}.zcode-image-editor-actions{display:flex;gap:8px;margin-top:16px;padding-top:16px;border-top:1px solid #e5e7eb}.zcode-image-editor-actions-btn{flex:1}@media (max-width: 768px){.zcode-part-type-items{grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}.zcode-part-modal{padding:10px}.zcode-part-modal-content{max-width:100%;max-height:95vh}.zcode-part-editor-main{grid-template-columns:1fr}.zcode-part-editor-preview{position:relative;max-height:400px}.zcode-images-grid{grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:12px}}.zcode-data-viewer{border-top:1px solid #e5e7eb;background:#fff;display:flex;flex-direction:column;min-height:200px;flex-shrink:0;height:100%;overflow:hidden}.zcode-data-viewer-header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px;border-bottom:1px solid #e5e7eb;background:#f9fafb}.zcode-data-viewer-content-tabs{display:flex;gap:4px}.zcode-data-viewer-content-tab{padding:6px 12px;font-size:13px;border:1px solid #d1d5db;border-radius:6px;background:#fff;color:#6b7280;cursor:pointer;font-weight:500;transition:all .2s}.zcode-data-viewer-content-tab:hover{background:#f3f4f6;border-color:#9ca3af}.zcode-data-viewer-content-tab.active{background:var(--zcode-color-edit);color:#fff;border-color:var(--zcode-color-edit)}.zcode-data-viewer-tabs{display:flex;gap:4px;align-items:center}.zcode-data-viewer-tab{padding:6px 12px;font-size:13px;border:1px solid #d1d5db;border-radius:6px;background:#fff;color:#6b7280;cursor:pointer;font-weight:500;transition:all .2s}.zcode-data-viewer-tab:hover{background:#f3f4f6;border-color:#9ca3af}.zcode-data-viewer-tab.active{background:var(--zcode-color-add);color:#fff;border-color:var(--zcode-color-add)}.zcode-data-viewer-error{padding:12px 16px;background:#fee;color:#c33;border-bottom:1px solid #e5e7eb;font-size:13px}.zcode-data-viewer-content{flex:1;overflow:auto;position:relative}.zcode-data-viewer-display-wrapper{position:relative;width:100%;height:100%}.zcode-data-viewer-display{margin:0;padding:16px;font-family:Monaco,Menlo,Ubuntu Mono,monospace;font-size:13px;line-height:1.6;color:#f9fafb;background:#111827;white-space:pre;overflow-x:auto;border-top:1px solid #374151}.zcode-data-viewer-copy-btn{position:absolute;top:12px;right:12px;display:flex;align-items:center;justify-content:center;width:32px;height:32px;border:1px solid rgba(255,255,255,.2);border-radius:4px;background:#111827cc;color:#f9fafb;cursor:pointer;transition:all .2s;z-index:10}.zcode-data-viewer-copy-btn:hover{background:#111827f2;border-color:#ffffff4d;color:#fff}.zcode-data-viewer-copy-btn:active{transform:scale(.95)}.zcode-input-readonly,.zcode-textarea-readonly{display:none}.zcode-dev-container .zcode-input-readonly,.zcode-dev-container .zcode-textarea-readonly{display:block;background-color:#f3f4f6;color:#6b7280;border-color:#d1d5db;cursor:default;pointer-events:none}.zcode-context-menu{position:fixed;background:#fff;border:1px solid #e5e7eb;border-radius:6px;box-shadow:0 4px 12px #00000026;padding:4px;z-index:10000;min-width:160px}.zcode-context-menu-item{display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:none;background:transparent;text-align:left;cursor:pointer;border-radius:4px;font-size:14px;color:#374151;transition:background .2s}.zcode-context-menu-item:hover{background:#f3f4f6}.zcode-context-menu-item.active{background:var(--zcode-color-edit-bg);color:var(--zcode-color-edit);font-weight:500}.zcode-context-menu-divider{height:1px;background:#e5e7eb;margin:4px 0}";
class hO extends HTMLElement {
  constructor() {
    super();
    Jo(this, "app", null);
    Jo(this, "componentInstance", null);
    Jo(this, "_shadowRoot", null);
  }
  connectedCallback() {
    if (this.app)
      return;
    this.getAttribute("use-shadow-dom") !== "false" ? (this.setupShadowDOM(), window.addEventListener("zcode-dom-updated", this.handleDOMUpdated.bind(this))) : (this.setupLightDOM(), window.addEventListener("zcode-dom-updated", this.handleLightDOMUpdated.bind(this)));
  }
  setupLightDOM() {
    const n = this.getAttribute("page") || "[]", o = this.getAttribute("parts-common") || "[]", r = this.getAttribute("parts-individual") || "[]", i = this.getAttribute("images-common") || "[]", s = this.getAttribute("images-individual") || "[]", l = Array.from(this.querySelectorAll('[slot="script"]'));
    l.length > 0 && (this.__savedScriptSlots = l.map((a) => ({
      src: a.src,
      type: a.type,
      async: a.async,
      defer: a.defer,
      integrity: a.integrity,
      crossOrigin: a.crossOrigin
    }))), this.app = vl(Md, {
      locale: this.getAttribute("locale") || "ja",
      page: n,
      partsCommon: o,
      partsIndividual: r,
      imagesCommon: i,
      imagesIndividual: s,
      config: this.getAttribute("config") || "",
      endpoints: this.getAttribute("endpoints") || ""
    }), this.componentInstance = this.app.mount(this), this.injectLightDOMCSS();
  }
  setupShadowDOM() {
    const n = this.shadowRoot, o = !!n;
    n ? (this._shadowRoot = n, this.clearScripts()) : (this._shadowRoot = this.attachShadow({ mode: "open" }), this.injectCSS());
    const r = this.getAttribute("page") || "[]", i = this.getAttribute("parts-common") || "[]", s = this.getAttribute("parts-individual") || "[]", l = this.getAttribute("images-common") || "[]", a = this.getAttribute("images-individual") || "[]";
    this.app = vl(Md, {
      locale: this.getAttribute("locale") || "ja",
      page: r,
      partsCommon: i,
      partsIndividual: s,
      imagesCommon: l,
      imagesIndividual: a,
      config: this.getAttribute("config") || "",
      endpoints: this.getAttribute("endpoints") || ""
    }), this.componentInstance = this.app.mount(this._shadowRoot), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTimeout(() => {
          this.injectScript(o);
        }, 100);
      });
    });
  }
  injectCSS() {
    if (!this._shadowRoot) return;
    const n = document.createElement("style");
    n.textContent = Ny, this._shadowRoot.appendChild(n), this.querySelectorAll('[slot="css"]').forEach((r) => {
      const i = r.cloneNode(!0);
      i.removeAttribute("slot"), this._shadowRoot.appendChild(i), r.remove();
    });
  }
  injectLightDOMCSS() {
    this.querySelectorAll('[slot="css"]').forEach((o) => {
      const r = o.cloneNode(!0);
      r.removeAttribute("slot"), document.head.appendChild(r);
    });
  }
  clearScripts() {
    if (!this._shadowRoot) return;
    this._shadowRoot.querySelectorAll("script").forEach((o) => {
      o.remove();
    });
  }
  injectScript(n = !1) {
    if (!this._shadowRoot) return;
    const o = this.querySelectorAll('[slot="script"]'), r = Array.from(o), i = [], s = [];
    r.forEach((c) => {
      const d = c;
      if (!d.src) {
        console.warn(
          "Inline scripts are not allowed. Only external script files with src attribute are supported."
        );
        return;
      }
      d.src.includes("jquery") || d.src.includes("code.jquery.com") ? i.push(d) : s.push(d);
    });
    const l = (c) => {
      let d = c.src;
      if (n)
        try {
          const f = new URL(c.src, window.location.href);
          f.searchParams.set("_t", Date.now().toString()), d = f.toString();
        } catch {
          d = c.src + (c.src.includes("?") ? "&" : "?") + "_t=" + Date.now();
        }
      const u = document.createElement("script");
      return u.src = d, c.type && (u.type = c.type), c.async && (u.async = !0), c.defer && (u.defer = !0), c.integrity && (u.integrity = c.integrity), c.crossOrigin && (u.crossOrigin = c.crossOrigin), u.onerror = (f) => {
        console.error(`Failed to load script: ${c.src}`, f);
      }, u;
    }, a = () => {
      r.forEach((c) => {
        c.remove();
      });
    };
    if (i.length > 0) {
      let c = 0;
      const d = i.length;
      i.forEach((u) => {
        const f = l(u);
        f.onload = () => {
          c++, c === d && (Br(this._shadowRoot, n), setTimeout(() => {
            s.forEach((p) => {
              this._shadowRoot.appendChild(l(p));
            }), a();
          }, 50));
        }, this._shadowRoot.appendChild(f);
      });
    } else
      Br(this._shadowRoot, n), s.forEach((c) => {
        this._shadowRoot.appendChild(l(c));
      }), a();
  }
  injectLightDOMScripts() {
    let n = [];
    if (this.__savedScriptSlots && this.__savedScriptSlots.length > 0)
      n = this.__savedScriptSlots.map((s) => {
        const l = document.createElement("script");
        return l.src = s.src, s.type && (l.type = s.type), s.async && (l.async = !0), s.defer && (l.defer = !0), s.integrity && (l.integrity = s.integrity), s.crossOrigin && (l.crossOrigin = s.crossOrigin), l;
      });
    else {
      const s = this.querySelectorAll('[slot="script"]');
      n = Array.from(s);
    }
    const o = [], r = [];
    n.forEach((s) => {
      const l = s;
      if (!l.src) {
        console.warn(
          "Inline scripts are not allowed. Only external script files with src attribute are supported."
        );
        return;
      }
      l.src.includes("jquery") || l.src.includes("code.jquery.com") ? o.push(l) : r.push(l);
    });
    const i = (s) => {
      const l = document.createElement("script");
      return l.src = s.src, s.type && (l.type = s.type), s.async && (l.async = !0), s.defer && (l.defer = !0), s.integrity && (l.integrity = s.integrity), s.crossOrigin && (l.crossOrigin = s.crossOrigin), l.onerror = (a) => {
        console.error(`Failed to load script: ${s.src}`, a);
      }, l;
    };
    if (o.length > 0) {
      let s = 0;
      const l = o.length;
      o.forEach((a) => {
        const c = i(a);
        c.onload = () => {
          s++, s === l && requestAnimationFrame(() => {
            r.forEach((d) => {
              document.body.appendChild(i(d));
            });
          });
        }, document.body.appendChild(c);
      });
    } else
      r.forEach((s) => {
        document.body.appendChild(i(s));
      });
  }
  getData(n) {
    return this.componentInstance && this.componentInstance.getData ? this.componentInstance.getData(n) : null;
  }
  setData(n, o) {
    return this.componentInstance && this.componentInstance.setData ? this.componentInstance.setData(n, o) : !1;
  }
  get allowDynamicContentInteraction() {
    if (this.componentInstance) {
      const n = this.componentInstance.allowDynamicContentInteraction;
      if (n !== void 0)
        return n && typeof n == "object" && "value" in n ? n.value : n;
    }
    return !0;
  }
  set allowDynamicContentInteraction(n) {
    if (this.componentInstance) {
      const o = this.componentInstance.allowDynamicContentInteraction;
      o !== void 0 && (o && typeof o == "object" && "value" in o ? o.value = n : this.componentInstance.allowDynamicContentInteraction = n);
    }
  }
  disconnectedCallback() {
    if (this.app && (this.app.unmount(), this.app = null), this.componentInstance = null, this._shadowRoot) {
      if (this._shadowRoot.__zecEventListeners) {
        const n = this._shadowRoot.__zecEventListeners, o = this._shadowRoot;
        n.forEach((r) => {
          r.forEach((i) => {
            o.removeEventListener(i.eventName, i.handler, !0);
          });
        }), n.clear();
      }
      if (window.__zecShadowRoots) {
        const n = window.__zecShadowRoots, o = this._shadowRoot;
        for (const [r, i] of n.entries())
          i === o && n.delete(r);
      }
    }
    this._shadowRoot = null, window.removeEventListener("zcode-dom-updated", this.handleDOMUpdated.bind(this)), window.removeEventListener("zcode-dom-updated", this.handleLightDOMUpdated.bind(this));
  }
  handleDOMUpdated() {
    if (!this._shadowRoot || this.getAttribute("use-shadow-dom") !== "true")
      return;
    this._shadowRoot.__zecJQueryExtended && delete this._shadowRoot.__zecJQueryExtended;
    const n = this._shadowRoot.querySelector("script[data-zec-shadow-extension]");
    n && n.remove(), Br(this._shadowRoot, !0);
  }
  handleLightDOMUpdated() {
    this.getAttribute("use-shadow-dom") !== "true" && (this.__lightDOMScriptsLoaded || (this.injectLightDOMScripts(), this.__lightDOMScriptsLoaded = !0));
  }
  static get observedAttributes() {
    return [
      "locale",
      "page",
      "parts-common",
      "parts-individual",
      "images-common",
      "images-individual",
      "config",
      "endpoints",
      "use-shadow-dom"
    ];
  }
  attributeChangedCallback(n, o, r) {
    if (o !== r) {
      if (n === "use-shadow-dom") {
        this.app && (this.app.unmount(), this.app = null), this.componentInstance = null, this._shadowRoot && (this._shadowRoot.innerHTML = "", this._shadowRoot = null), this.connectedCallback();
        return;
      }
      this.app && (this.app.unmount(), this.app = null, this.componentInstance = null, this.connectedCallback());
    }
  }
}
customElements.get("zcode-cms") || customElements.define("zcode-cms", hO);
function mO(t) {
  const e = ue("common"), n = ue(null), o = ue(null), r = ue(null), i = ue(null), s = ue(!1), l = ue(null), a = ue(null), { renderComponentToHtml: c } = ka(t, !1), d = qe(() => {
    const K = t.parts;
    return e.value === "common" ? K.common : K.individual;
  }), u = qe(() => {
    const K = d.value, G = /* @__PURE__ */ new Map();
    return K.forEach((L) => {
      G.has(L.type) || G.set(L.type, []), L.parts.forEach((N, y) => {
        G.get(L.type).push({ type: L, partIndex: y });
      });
    }), Array.from(G.entries()).map(([L, N]) => ({
      type: L,
      parts: N.map((y) => ({
        ...y.type,
        _partIndex: y.partIndex,
        _displayPart: y.type.parts[y.partIndex]
      }))
    }));
  });
  function f() {
    const K = t.parts;
    return e.value === "common" ? K.common : K.individual;
  }
  function p(K) {
    return d.value.find((G) => G.type === K) || null;
  }
  function h(K) {
    return r.value && r.value.partIndex === K && r.value.part.slots || null;
  }
  function m(K, G, L) {
    if (r.value && r.value.partIndex === K) {
      const N = r.value.part;
      return N.slots || (N.slots = {}), L(N.slots), !0;
    }
    return !1;
  }
  function b(K) {
    const G = {};
    return K.forEach((L) => {
      var N;
      switch (L.type) {
        case "text":
          G[L.fieldName] = L.defaultValue || "";
          break;
        case "radio":
          G[L.fieldName] = ((N = L.options) == null ? void 0 : N[0]) || "";
          break;
        case "checkbox":
          G[L.fieldName] = [];
          break;
        case "boolean":
          G[L.fieldName] = !0;
          break;
        case "rich":
          G[L.fieldName] = L.defaultValue ? `<p>${L.defaultValue}</p>` : "<p></p>";
          break;
        case "image":
          G[L.fieldName] = L.defaultValue || "";
          break;
      }
    }), G;
  }
  function v(K) {
    n.value = K, o.value = null, s.value = !1;
  }
  function w() {
    o.value = $n({
      id: Mo(),
      type: "",
      description: "",
      parts: [
        {
          id: Mo(),
          title: "part_1",
          description: "",
          body: "<div>{$content:コンテンツを入力}</div>"
        }
      ]
    }), i.value = "type", s.value = !0, n.value = null;
  }
  function C(K) {
    o.value = $n(JSON.parse(JSON.stringify(K))), i.value = "type", s.value = !1, n.value = K;
  }
  function T(K, G) {
    const L = K.parts[G];
    if (!L) return;
    const N = JSON.parse(JSON.stringify(L));
    N.slots || (N.slots = {}), r.value = {
      type: $n(JSON.parse(JSON.stringify(K))),
      partIndex: G,
      part: $n(N)
    }, i.value = "part";
  }
  async function x(K) {
    const G = p(K.type);
    if (!G) return;
    const L = $n(JSON.parse(JSON.stringify(G))), N = {
      id: Mo(),
      title: `part_${L.parts.length + 1}`,
      description: "",
      body: "<div>{$content:コンテンツを入力}</div>"
    };
    L.parts.push(N);
    const y = L.parts.length - 1;
    await We(), r.value = {
      type: L,
      partIndex: y,
      part: $n(JSON.parse(JSON.stringify(N))),
      isNewPart: !0
    }, i.value = "part";
  }
  async function A() {
    if (!o.value) return;
    const K = ot(o.value);
    if (!K.valid) {
      alert(`エラー:
` + K.errors.join(`
`));
      return;
    }
    const G = JSON.parse(JSON.stringify(Te(o.value))), L = f();
    if (s.value)
      L.push(G);
    else {
      const N = L.findIndex((y) => y.id === o.value.id);
      N !== -1 && (L[N] = G);
    }
    await We(), d.value, u.value, o.value = null, i.value = null, s.value = !1;
  }
  function S(K) {
    const G = [], L = K.toLowerCase(), N = ["script", "iframe", "object", "embed"], y = ["onclick", "onerror", "onload", "onmouseover", "onfocus", "onblur"];
    return N.forEach((E) => {
      L.includes(`<${E}`) && G.push(`<${E}> タグが含まれています。`);
    }), y.forEach((E) => {
      L.includes(`${E}=`) && G.push(`${E} 属性が含まれています。`);
    }), {
      hasWarning: G.length > 0,
      messages: G
    };
  }
  async function I() {
    if (!r.value) return;
    const K = r.value.part.body || "", G = S(K);
    if (G.hasWarning && !confirm(
      `テンプレートにセキュリティ上注意が必要な記述が含まれています。

${G.messages.join(
        `
`
      )}

このまま保存しますか？`
    ))
      return;
    const L = f(), N = L.findIndex((M) => M.id === r.value.type.id);
    if (N === -1) return;
    const y = L[N], E = JSON.parse(JSON.stringify(Te(r.value.part)));
    r.value.isNewPart ? y.parts.push(E) : y.parts[r.value.partIndex] = E, await We(), d.value, u.value, r.value = null, i.value = null;
  }
  function _(K) {
    const G = d.value.find((L) => L.id === K.id);
    if (G) {
      if (K._partIndex !== void 0 && K._partIndex !== null)
        if (G.parts.length > 1)
          G.parts.splice(K._partIndex, 1);
        else {
          const L = d.value.findIndex((N) => N.id === K.id);
          L !== -1 && d.value.splice(L, 1);
        }
      else {
        const L = d.value.findIndex((N) => N.id === K.id);
        L !== -1 && d.value.splice(L, 1);
      }
      n.value = null, o.value = null;
    }
  }
  function D(K) {
    const G = [], L = (N, y) => {
      const E = N.part_id, M = t.parts, F = [...M.common, ...M.individual];
      for (const j of F)
        if (j.parts.find((J) => J.id === E) && j.type === K) {
          G.push({ path: y, component: N });
          break;
        }
      N.slots && Object.entries(N.slots).forEach(([j, R]) => {
        Array.isArray(R) && R.forEach((J, Q) => {
          L(J, `${y}.slots.${j}.${Q}`);
        });
      });
    };
    return t.page.forEach((N, y) => {
      L(N, `page.${y}`);
    }), G;
  }
  function P(K, G) {
    const L = hr(G.body), N = b(L), y = {
      id: "preview",
      part_id: G.id,
      ...N
    }, E = /* @__PURE__ */ new Set();
    E.add(`${K.id}:${G.id}`);
    const M = G.slots;
    if (M) {
      const F = {};
      Object.entries(M).forEach(([j, R]) => {
        const J = R.allowedParts;
        if (J && J.length > 0) {
          const Q = J[J.length - 1], X = t.parts, Y = [...X.common, ...X.individual];
          let ge = null, re = null;
          for (const pe of Y) {
            const me = pe.parts.find((ke) => ke.id === Q);
            if (me) {
              ge = pe, re = me;
              break;
            }
          }
          if (ge && re) {
            const pe = U(
              ge,
              re.id,
              E
            );
            F[j] = [pe];
          } else
            F[j] = [];
        } else
          F[j] = [];
      }), Object.keys(F).length > 0 && (y.slots = F);
    }
    return y;
  }
  function U(K, G, L = /* @__PURE__ */ new Set()) {
    const N = G && K.parts.find((R) => R.id === G) || K.parts[0];
    if (!N)
      throw new Error(`Part not found for type: ${K.type}`);
    const y = `${K.id}:${N.id}`;
    if (L.has(y)) {
      const R = hr(N.body), J = b(R);
      return {
        id: "preview",
        part_id: N.id,
        ...J
      };
    }
    L.add(y);
    const E = hr(N.body), M = b(E), F = {
      id: "preview",
      part_id: N.id,
      ...M
    }, j = N.slots;
    if (j) {
      const R = {};
      Object.entries(j).forEach(([J, Q]) => {
        const X = Q.allowedParts;
        if (X && X.length > 0) {
          const Y = X[X.length - 1], ge = t.parts, re = [...ge.common, ...ge.individual];
          let pe = null, me = null;
          for (const ke of re) {
            const De = ke.parts.find((Ie) => Ie.id === Y);
            if (De) {
              pe = ke, me = De;
              break;
            }
          }
          if (pe && me) {
            const ke = U(
              pe,
              me.id,
              L
            );
            R[J] = [ke];
          } else
            R[J] = [];
        } else
          R[J] = [];
      }), Object.keys(R).length > 0 && (F.slots = R);
    }
    return F;
  }
  function se(K, G) {
    if (!G) return "";
    const L = P(K, G);
    return Zd(
      G.body,
      L,
      "",
      (N) => {
        const y = t.parts, E = [...y.common, ...y.individual];
        for (const M of E) {
          const F = M.parts.find((j) => j.id === N);
          if (F)
            return F;
        }
        return null;
      },
      (N, y) => c(N, y),
      !1,
      t.images.common,
      t.images.individual
    );
  }
  function $(K) {
    const G = [];
    try {
      const y = new DOMParser().parseFromString(`<template>${K}</template>`, "text/html").querySelector("template");
      if (!y) return G;
      y.content.querySelectorAll("[z-slot]").forEach((M) => {
        const F = M.getAttribute("z-slot") || "default";
        G.includes(F) || G.push(F);
      });
    } catch (L) {
      console.error("Failed to parse template:", L);
    }
    return G;
  }
  function B(K) {
    if (r.value && r.value.partIndex === K) {
      const G = r.value.part.body, L = $(G), N = Object.keys(r.value.part.slots || {});
      return L.filter((y) => !N.includes(y));
    }
    return [];
  }
  function oe(K, G) {
    let L = G || null;
    if (!L && (L = prompt("スロット名を入力してください:"), !(L != null && L.trim())))
      return;
    m(K, L.trim(), (y) => {
      if (y[L.trim()]) {
        alert("このスロット名は既に存在します");
        return;
      }
      y[L.trim()] = {};
    }) || alert("パーツが見つかりません");
  }
  function k(K, G) {
    const L = h(K);
    L != null && L[G] && confirm(`スロット「${G}」を削除しますか？`) && m(K, G, (N) => {
      delete N[G];
    });
  }
  function V(K, G, L) {
    m(K, G, (y) => {
      y[G] && (y[G].allowedParts = L);
    }) || console.warn(`Failed to update allowed parts for slot ${G}`);
  }
  function te(K, G) {
    if (!l.value) {
      l.value = { type: K.type, partIndex: G };
      return;
    }
    if (l.value.type === K.type && l.value.partIndex === G) {
      ce();
      return;
    }
    const L = l.value, N = { type: K.type, partIndex: G };
    if (!W(L, N)) {
      alert("同じタイプ内のパーツのみ並べ替えできます"), ce();
      return;
    }
    ae(L, N), ce();
  }
  function W(K, G) {
    return !(K.type !== G.type || K.partIndex === G.partIndex);
  }
  function ae(K, G) {
    const L = f(), N = L.findIndex((F) => F.type === K.type);
    if (N === -1) return;
    const E = L[N].parts, [M] = E.splice(K.partIndex, 1);
    E.splice(G.partIndex, 0, M);
  }
  function ce() {
    l.value = null;
  }
  function de(K) {
    const G = f(), L = D(K);
    if (L.length > 0) {
      if (!confirm(`タイプ「${K}」は${L.length}箇所で使用されています。削除しますか？`))
        return;
    } else if (!confirm(`タイプ「${K}」を削除しますか？`))
      return;
    for (let N = G.length - 1; N >= 0; N--)
      G[N].type === K && G.splice(N, 1);
  }
  function Le(K, G) {
    if (K === G) return;
    const L = f(), N = /* @__PURE__ */ new Map(), y = [];
    L.forEach((R) => {
      N.has(R.type) || (N.set(R.type, []), y.push(R.type)), N.get(R.type).push(R);
    });
    const E = y.map((R) => ({
      type: R,
      types: N.get(R)
    })), M = E.findIndex((R) => R.type === K), F = E.findIndex((R) => R.type === G);
    if (M === -1 || F === -1) return;
    const [j] = E.splice(M, 1);
    E.splice(F, 0, j), L.splice(0, L.length), E.forEach((R) => {
      R.types.forEach((J) => L.push(J));
    });
  }
  function Ee(K) {
    if (!a.value) {
      a.value = K;
      return;
    }
    if (a.value === K) {
      a.value = null;
      return;
    }
    Le(a.value, K), a.value = null;
  }
  function st() {
    o.value = null, i.value = null, s.value = !1;
  }
  function nt() {
    r.value = null, i.value = null;
  }
  function ot(K) {
    const G = [];
    if (!K.type || K.type.trim() === "")
      G.push("タイプ名は必須です");
    else if (s.value) {
      const L = t.parts;
      [...L.common, ...L.individual].some((E) => E.type === K.type.trim()) && G.push(`タイプ「${K.type}」は既に存在します`);
    }
    return !K.parts || K.parts.length === 0 ? G.push("最低1つのパーツが必要です") : K.parts.forEach((L, N) => {
      (!L.title || L.title.trim() === "") && G.push(`パーツ ${N + 1} のタイトルは必須です`), (!L.body || L.body.trim() === "") && G.push(`パーツ ${N + 1} のテンプレートは必須です`);
    }), {
      valid: G.length === 0,
      errors: G
    };
  }
  return {
    // 並べ替え
    reorderSourcePart: l,
    handleReorderClick: te,
    canReorderParts: W,
    cancelReorder: ce,
    // 既存のexport
    activeCategory: e,
    selectedType: n,
    editingType: o,
    editingPart: r,
    editingLevel: i,
    isCreatingNew: s,
    currentTypes: d,
    groupedPartsByType: u,
    selectType: v,
    startCreating: w,
    startEditingType: C,
    startEditingPart: T,
    addPartToType: x,
    saveType: A,
    savePart: I,
    deletePart: _,
    checkTypeUsage: D,
    cancelEditingType: st,
    cancelEditingPart: nt,
    getPartPreviewHtml: se,
    validateType: ot,
    addPartSlot: oe,
    removePartSlot: k,
    updatePartSlotAllowedParts: V,
    getAvailableSlotsForPart: B,
    extractSlotsFromTemplate: $,
    // タイプ単位の削除・並べ替え
    reorderSourceType: a,
    startReorderType: Ee,
    deletePartType: de
  };
}
function xh(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function gO(t) {
  if (Array.isArray(t)) return t;
}
function bO(t, e, n) {
  return (e = SO(e)) in t ? Object.defineProperty(t, e, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = n, t;
}
function yO(t, e) {
  var n = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n != null) {
    var o, r, i, s, l = [], a = !0, c = !1;
    try {
      if (i = (n = n.call(t)).next, e !== 0) for (; !(a = (o = i.call(n)).done) && (l.push(o.value), l.length !== e); a = !0) ;
    } catch (d) {
      c = !0, r = d;
    } finally {
      try {
        if (!a && n.return != null && (s = n.return(), Object(s) !== s)) return;
      } finally {
        if (c) throw r;
      }
    }
    return l;
  }
}
function vO() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function wh(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(t, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function kh(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? wh(Object(n), !0).forEach(function(o) {
      bO(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : wh(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function xO(t, e) {
  if (t == null) return {};
  var n, o, r = wO(t, e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(t);
    for (o = 0; o < i.length; o++) n = i[o], e.indexOf(n) === -1 && {}.propertyIsEnumerable.call(t, n) && (r[n] = t[n]);
  }
  return r;
}
function wO(t, e) {
  if (t == null) return {};
  var n = {};
  for (var o in t) if ({}.hasOwnProperty.call(t, o)) {
    if (e.indexOf(o) !== -1) continue;
    n[o] = t[o];
  }
  return n;
}
function kO(t, e) {
  return gO(t) || yO(t, e) || CO(t, e) || vO();
}
function EO(t, e) {
  if (typeof t != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (typeof o != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function SO(t) {
  var e = EO(t, "string");
  return typeof e == "symbol" ? e : e + "";
}
function CO(t, e) {
  if (t) {
    if (typeof t == "string") return xh(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xh(t, e) : void 0;
  }
}
function zO(t, e, n) {
  return e in t ? Object.defineProperty(t, e, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = n, t;
}
function Eh(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(t, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Sh(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Eh(Object(n), !0).forEach(function(o) {
      zO(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Eh(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function TO() {
  for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++)
    e[n] = arguments[n];
  return function(o) {
    return e.reduceRight(function(r, i) {
      return i(r);
    }, o);
  };
}
function wi(t) {
  return function e() {
    for (var n = this, o = arguments.length, r = new Array(o), i = 0; i < o; i++)
      r[i] = arguments[i];
    return r.length >= t.length ? t.apply(this, r) : function() {
      for (var s = arguments.length, l = new Array(s), a = 0; a < s; a++)
        l[a] = arguments[a];
      return e.apply(n, [].concat(r, l));
    };
  };
}
function la(t) {
  return {}.toString.call(t).includes("Object");
}
function NO(t) {
  return !Object.keys(t).length;
}
function ls(t) {
  return typeof t == "function";
}
function OO(t, e) {
  return Object.prototype.hasOwnProperty.call(t, e);
}
function MO(t, e) {
  return la(e) || $o("changeType"), Object.keys(e).some(function(n) {
    return !OO(t, n);
  }) && $o("changeField"), e;
}
function AO(t) {
  ls(t) || $o("selectorType");
}
function _O(t) {
  ls(t) || la(t) || $o("handlerType"), la(t) && Object.values(t).some(function(e) {
    return !ls(e);
  }) && $o("handlersType");
}
function IO(t) {
  t || $o("initialIsRequired"), la(t) || $o("initialType"), NO(t) && $o("initialContent");
}
function DO(t, e) {
  throw new Error(t[e] || t.default);
}
var RO = {
  initialIsRequired: "initial state is required",
  initialType: "initial state should be an object",
  initialContent: "initial state shouldn't be an empty object",
  handlerType: "handler should be an object or a function",
  handlersType: "all handlers should be a functions",
  selectorType: "selector should be a function",
  changeType: "provided value of changes should be an object",
  changeField: 'it seams you want to change a field in the state which is not specified in the "initial" state',
  default: "an unknown error accured in `state-local` package"
}, $o = wi(DO)(RO), Fs = {
  changes: MO,
  selector: AO,
  handler: _O,
  initial: IO
};
function PO(t) {
  var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  Fs.initial(t), Fs.handler(e);
  var n = {
    current: t
  }, o = wi(VO)(n, e), r = wi(LO)(n), i = wi(Fs.changes)(t), s = wi($O)(n);
  function l() {
    var c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function(d) {
      return d;
    };
    return Fs.selector(c), c(n.current);
  }
  function a(c) {
    TO(o, r, i, s)(c);
  }
  return [l, a];
}
function $O(t, e) {
  return ls(e) ? e(t.current) : e;
}
function LO(t, e) {
  return t.current = Sh(Sh({}, t.current), e), e;
}
function VO(t, e, n) {
  return ls(e) ? e(t.current) : Object.keys(n).forEach(function(o) {
    var r;
    return (r = e[o]) === null || r === void 0 ? void 0 : r.call(e, t.current[o]);
  }), n;
}
var FO = {
  create: PO
}, jO = {
  paths: {
    vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.54.0/min/vs"
  }
};
function BO(t) {
  return function e() {
    for (var n = this, o = arguments.length, r = new Array(o), i = 0; i < o; i++)
      r[i] = arguments[i];
    return r.length >= t.length ? t.apply(this, r) : function() {
      for (var s = arguments.length, l = new Array(s), a = 0; a < s; a++)
        l[a] = arguments[a];
      return e.apply(n, [].concat(r, l));
    };
  };
}
function HO(t) {
  return {}.toString.call(t).includes("Object");
}
function UO(t) {
  return t || Ch("configIsRequired"), HO(t) || Ch("configType"), t.urls ? (WO(), {
    paths: {
      vs: t.urls.monacoBase
    }
  }) : t;
}
function WO() {
  console.warn(Oy.deprecation);
}
function qO(t, e) {
  throw new Error(t[e] || t.default);
}
var Oy = {
  configIsRequired: "the configuration object is required",
  configType: "the configuration object should be an object",
  default: "an unknown error accured in `@monaco-editor/loader` package",
  deprecation: `Deprecation warning!
    You are using deprecated way of configuration.

    Instead of using
      monaco.config({ urls: { monacoBase: '...' } })
    use
      monaco.config({ paths: { vs: '...' } })

    For more please check the link https://github.com/suren-atoyan/monaco-loader#config
  `
}, Ch = BO(qO)(Oy), KO = {
  config: UO
}, GO = function() {
  for (var e = arguments.length, n = new Array(e), o = 0; o < e; o++)
    n[o] = arguments[o];
  return function(r) {
    return n.reduceRight(function(i, s) {
      return s(i);
    }, r);
  };
};
function My(t, e) {
  return Object.keys(e).forEach(function(n) {
    e[n] instanceof Object && t[n] && Object.assign(e[n], My(t[n], e[n]));
  }), kh(kh({}, t), e);
}
var JO = {
  type: "cancelation",
  msg: "operation is manually canceled"
};
function Nc(t) {
  var e = !1, n = new Promise(function(o, r) {
    t.then(function(i) {
      return e ? r(JO) : o(i);
    }), t.catch(r);
  });
  return n.cancel = function() {
    return e = !0;
  }, n;
}
var XO = ["monaco"], YO = FO.create({
  config: jO,
  isInitialized: !1,
  resolve: null,
  reject: null,
  monaco: null
}), Ay = kO(YO, 2), ws = Ay[0], Pa = Ay[1];
function QO(t) {
  var e = KO.config(t), n = e.monaco, o = xO(e, XO);
  Pa(function(r) {
    return {
      config: My(r.config, o),
      monaco: n
    };
  });
}
function ZO() {
  var t = ws(function(e) {
    var n = e.monaco, o = e.isInitialized, r = e.resolve;
    return {
      monaco: n,
      isInitialized: o,
      resolve: r
    };
  });
  if (!t.isInitialized) {
    if (Pa({
      isInitialized: !0
    }), t.monaco)
      return t.resolve(t.monaco), Nc(Oc);
    if (window.monaco && window.monaco.editor)
      return _y(window.monaco), t.resolve(window.monaco), Nc(Oc);
    GO(eM, nM)(oM);
  }
  return Nc(Oc);
}
function eM(t) {
  return document.body.appendChild(t);
}
function tM(t) {
  var e = document.createElement("script");
  return t && (e.src = t), e;
}
function nM(t) {
  var e = ws(function(o) {
    var r = o.config, i = o.reject;
    return {
      config: r,
      reject: i
    };
  }), n = tM("".concat(e.config.paths.vs, "/loader.js"));
  return n.onload = function() {
    return t();
  }, n.onerror = e.reject, n;
}
function oM() {
  var t = ws(function(n) {
    var o = n.config, r = n.resolve, i = n.reject;
    return {
      config: o,
      resolve: r,
      reject: i
    };
  }), e = window.require;
  e.config(t.config), e(["vs/editor/editor.main"], function(n) {
    var o = n.m;
    _y(o), t.resolve(o);
  }, function(n) {
    t.reject(n);
  });
}
function _y(t) {
  ws().monaco || Pa({
    monaco: t
  });
}
function rM() {
  return ws(function(t) {
    var e = t.monaco;
    return e;
  });
}
var Oc = new Promise(function(t, e) {
  return Pa({
    resolve: t,
    reject: e
  });
}), iM = {
  config: QO,
  init: ZO,
  __getMonacoInstance: rM
};
const sM = { class: "monaco-editor-wrapper" }, lM = {
  key: 0,
  class: "monaco-editor-error"
}, aM = /* @__PURE__ */ kt({
  __name: "MonacoEditor",
  props: {
    modelValue: { type: String },
    language: { type: String },
    theme: { type: String },
    readOnly: { type: Boolean },
    minimap: { type: Boolean },
    height: { type: String },
    autoHeight: { type: Boolean },
    maxHeight: { type: Number },
    enableSuggestions: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(t, { emit: e }) {
    const n = t, o = e, r = ue(null), i = ue(null);
    let s = null, l = null, a = !1;
    function c() {
      var d;
      if (!(!s || !r.value || !l) && n.autoHeight !== !1)
        try {
          const u = s.getOption(l.editor.EditorOption.lineHeight) || 19;
          let h = (((d = s.getModel()) == null ? void 0 : d.getLineCount()) || 1) * u + 20;
          n.maxHeight !== void 0 && (h = Math.min(h, n.maxHeight)), r.value.style.height = `${h}px`, s.layout();
        } catch {
          r.value.style.height = "200px";
        }
    }
    return ei(async () => {
      if (r.value)
        try {
          l = await iM.init(), l.languages.registerCompletionItemProvider("html", {
            provideCompletionItems: (u, f) => {
              const p = u.getWordUntilPosition(f), h = {
                startLineNumber: f.lineNumber,
                endLineNumber: f.lineNumber,
                startColumn: p.startColumn,
                endColumn: p.endColumn
              }, m = u.getValueInRange({
                startLineNumber: f.lineNumber,
                startColumn: Math.max(1, f.column - 10),
                endLineNumber: f.lineNumber,
                endColumn: f.column
              }), b = [];
              return (m.endsWith("$") || m.endsWith("{$")) && b.push(
                // テキストフィールド記法
                {
                  label: "{$field:default}",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "{$${1:field}:${2:default}}",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "テキストフィールド: {$変数名:デフォルト値}",
                  detail: "テンプレート記法 - テキスト",
                  range: {
                    startLineNumber: f.lineNumber,
                    endLineNumber: f.lineNumber,
                    startColumn: f.column - (m.endsWith("{$") ? 2 : 1),
                    endColumn: f.column
                  }
                },
                // テキストエリアフィールド記法
                {
                  label: "{$field:default:textarea}",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "{$${1:field}:${2:default}:textarea}",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "テキストエリアフィールド: {$変数名:デフォルト値:textarea}",
                  detail: "テンプレート記法 - テキストエリア",
                  range: {
                    startLineNumber: f.lineNumber,
                    endLineNumber: f.lineNumber,
                    startColumn: f.column - (m.endsWith("{$") ? 2 : 1),
                    endColumn: f.column
                  }
                },
                // リッチテキストフィールド記法
                {
                  label: "{$field:default:rich}",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "{$${1:field}:${2:default}:rich}",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "リッチテキストフィールド: {$変数名:デフォルト値:rich}",
                  detail: "テンプレート記法 - リッチテキスト",
                  range: {
                    startLineNumber: f.lineNumber,
                    endLineNumber: f.lineNumber,
                    startColumn: f.column - (m.endsWith("{$") ? 2 : 1),
                    endColumn: f.column
                  }
                },
                // 画像フィールド記法
                {
                  label: "{$field:default:image}",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "{$${1:field}:${2:default}:image}",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "画像フィールド: {$変数名:デフォルト値:image}",
                  detail: "テンプレート記法 - 画像",
                  range: {
                    startLineNumber: f.lineNumber,
                    endLineNumber: f.lineNumber,
                    startColumn: f.column - (m.endsWith("{$") ? 2 : 1),
                    endColumn: f.column
                  }
                }
              ), (m.endsWith("(") || m.endsWith("$(")) && b.push(
                // ラジオボタン記法
                {
                  label: "($field:option1|option2)",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "($${1:field}:${2:option1}|${3:option2})",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "ラジオボタン: ($フィールド名:選択肢1|選択肢2)",
                  detail: "テンプレート記法 - ラジオボタン",
                  range: {
                    startLineNumber: f.lineNumber,
                    endLineNumber: f.lineNumber,
                    startColumn: f.column - (m.endsWith("$(") ? 2 : 1),
                    endColumn: f.column
                  }
                },
                // チェックボックス記法
                {
                  label: "($field:option1,option2)",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "($${1:field}:${2:option1},${3:option2})",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "チェックボックス: ($フィールド名:選択肢1,選択肢2)",
                  detail: "テンプレート記法 - チェックボックス",
                  range: {
                    startLineNumber: f.lineNumber,
                    endLineNumber: f.lineNumber,
                    startColumn: f.column - (m.endsWith("$(") ? 2 : 1),
                    endColumn: f.column
                  }
                },
                // セレクトボックス（単一選択）記法
                {
                  label: "($field@:option1|option2)",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "($${1:field}@:${2:option1}|${3:option2})",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "セレクトボックス（単一選択）: ($フィールド名@:選択肢1|選択肢2)",
                  detail: "テンプレート記法 - セレクトボックス",
                  range: {
                    startLineNumber: f.lineNumber,
                    endLineNumber: f.lineNumber,
                    startColumn: f.column - (m.endsWith("$(") ? 2 : 1),
                    endColumn: f.column
                  }
                },
                // セレクトボックス（複数選択）記法
                {
                  label: "($field@:option1,option2)",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "($${1:field}@:${2:option1},${3:option2})",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "セレクトボックス（複数選択）: ($フィールド名@:選択肢1,選択肢2)",
                  detail: "テンプレート記法 - セレクトボックス（複数）",
                  range: {
                    startLineNumber: f.lineNumber,
                    endLineNumber: f.lineNumber,
                    startColumn: f.column - (m.endsWith("$(") ? 2 : 1),
                    endColumn: f.column
                  }
                }
              ), (m.endsWith("z-") || m.endsWith(" z-")) && b.push(
                // z-if属性
                {
                  label: 'z-if="show_xxx"',
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: 'z-if="show_${1:field}"',
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "条件分岐: z-if属性（フィールドがtrueの場合に表示）",
                  detail: "テンプレート記法 - 条件分岐",
                  range: {
                    startLineNumber: f.lineNumber,
                    endLineNumber: f.lineNumber,
                    startColumn: f.column - 2,
                    endColumn: f.column
                  }
                },
                // z-slot属性
                {
                  label: 'z-slot="slotName"',
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: 'z-slot="${1:slotName}"',
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "スロット: z-slot属性（子コンポーネントを挿入する位置）",
                  detail: "テンプレート記法 - スロット",
                  range: {
                    startLineNumber: f.lineNumber,
                    endLineNumber: f.lineNumber,
                    startColumn: f.column - 2,
                    endColumn: f.column
                  }
                }
              ), b.length === 0 && b.push(
                {
                  label: "{$field:default}",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "{$${1:field}:${2:default}}",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "テキストフィールド: {$変数名:デフォルト値}",
                  detail: "テンプレート記法 - テキスト",
                  range: h
                },
                {
                  label: "{$field:default:rich}",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "{$${1:field}:${2:default}:rich}",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "リッチテキストフィールド: {$変数名:デフォルト値:rich}",
                  detail: "テンプレート記法 - リッチテキスト",
                  range: h
                },
                {
                  label: "{$field:default:image}",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "{$${1:field}:${2:default}:image}",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "画像フィールド: {$変数名:デフォルト値:image}",
                  detail: "テンプレート記法 - 画像",
                  range: h
                },
                {
                  label: "($field:option1|option2)",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "($${1:field}:${2:option1}|${3:option2})",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "ラジオボタン: ($フィールド名:選択肢1|選択肢2)",
                  detail: "テンプレート記法 - ラジオボタン",
                  range: h
                },
                {
                  label: "($field:option1,option2)",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "($${1:field}:${2:option1},${3:option2})",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "チェックボックス: ($フィールド名:選択肢1,選択肢2)",
                  detail: "テンプレート記法 - チェックボックス",
                  range: h
                },
                {
                  label: "($field@:option1|option2)",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "($${1:field}@:${2:option1}|${3:option2})",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "セレクトボックス（単一選択）: ($フィールド名@:選択肢1|選択肢2)",
                  detail: "テンプレート記法 - セレクトボックス",
                  range: h
                },
                {
                  label: "($field@:option1,option2)",
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: "($${1:field}@:${2:option1},${3:option2})",
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "セレクトボックス（複数選択）: ($フィールド名@:選択肢1,選択肢2)",
                  detail: "テンプレート記法 - セレクトボックス（複数）",
                  range: h
                },
                {
                  label: 'z-if="show_xxx"',
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: 'z-if="show_${1:field}"',
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "条件分岐: z-if属性（フィールドがtrueの場合に表示）",
                  detail: "テンプレート記法 - 条件分岐",
                  range: h
                },
                {
                  label: 'z-slot="slotName"',
                  kind: l.languages.CompletionItemKind.Snippet,
                  insertText: 'z-slot="${1:slotName}"',
                  insertTextRules: l.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  documentation: "スロット: z-slot属性（子コンポーネントを挿入する位置）",
                  detail: "テンプレート記法 - スロット",
                  range: h
                }
              ), { suggestions: b };
            },
            triggerCharacters: ["$", "(", "z"]
          });
          const d = n.enableSuggestions !== !1;
          s = l.editor.create(r.value, {
            value: n.modelValue || "",
            language: n.language || "html",
            theme: n.theme || "vs-dark",
            readOnly: n.readOnly || !1,
            minimap: { enabled: n.minimap === !0 },
            automaticLayout: !0,
            fontSize: 14,
            tabSize: 2,
            wordWrap: "off",
            scrollBeyondLastLine: !1,
            formatOnPaste: !0,
            formatOnType: !0,
            lineNumbers: "on",
            folding: !0,
            suggestOnTriggerCharacters: d,
            quickSuggestions: d ? {
              other: !0,
              comments: !1,
              strings: !0
            } : !1,
            acceptSuggestionOnCommitCharacter: d,
            acceptSuggestionOnEnter: d ? "on" : "off",
            suggestSelection: "first",
            mouseWheelScrollSensitivity: 1,
            fastScrollSensitivity: 5,
            scrollbar: {
              alwaysConsumeMouseWheel: !1
            }
          }), s.onDidChangeModelContent(() => {
            if (!a) {
              const u = s.getValue();
              o("update:modelValue", u), c();
            }
          }), c();
        } catch (d) {
          i.value = `Monaco Editorの読み込みに失敗しました: ${d}`, console.error("Monaco Editor error:", d);
        }
    }), Ke(
      () => n.modelValue,
      async (d) => {
        s && s.getValue() !== d && (a = !0, await We(), s.setValue(d || ""), a = !1, c());
      }
    ), Ke(
      () => n.enableSuggestions,
      (d) => {
        if (s && l) {
          const u = d !== !1;
          s.updateOptions({
            suggestOnTriggerCharacters: u,
            quickSuggestions: u ? {
              other: !0,
              comments: !1,
              strings: !0
            } : !1,
            acceptSuggestionOnCommitCharacter: u,
            acceptSuggestionOnEnter: u ? "on" : "off"
          });
        }
      }
    ), ti(() => {
      s && (s.dispose(), s = null);
    }), (d, u) => (H(), q("div", sM, [
      g("div", {
        ref_key: "editorContainer",
        ref: r,
        class: "monaco-editor-container"
      }, null, 512),
      i.value ? (H(), q("div", lM, Re(i.value), 1)) : fe("", !0)
    ]));
  }
}), cM = ".monaco-editor-wrapper{width:100%}.monaco-editor-container{width:100%;min-height:100px;max-height:400px;border:1px solid #d1d5db;border-radius:4px;overflow:hidden}.monaco-editor-error{padding:8px;background:#fee;color:#c33;border-radius:4px;margin-top:8px;font-size:12px}", dM = (t, e) => {
  const n = t.__vccOpts || t;
  for (const [o, r] of e)
    n[o] = r;
  return n;
}, uM = /* @__PURE__ */ dM(aM, [["styles", [cM]]]), fM = { class: "zcode-parts-manager" }, pM = { class: "zcode-parts-category-tabs" }, hM = { class: "zcode-parts-category-tab-group" }, mM = { class: "zcode-parts-manager-content" }, gM = { class: "zcode-parts-items" }, bM = {
  class: "zcode-part-type-title",
  role: "heading",
  "aria-level": "5"
}, yM = { class: "zcode-part-type-actions" }, vM = ["onClick"], xM = ["onClick"], wM = ["onClick"], kM = { class: "zcode-part-type-items" }, EM = ["onClick"], SM = {
  key: 0,
  class: "zcode-reorder-source-indicator"
}, CM = { class: "zcode-part-item-header" }, zM = { class: "zcode-part-type" }, TM = { class: "zcode-part-item-actions" }, NM = ["onClick"], OM = ["onClick"], MM = ["onClick"], AM = { class: "zcode-part-item-content" }, _M = { class: "zcode-part-modules" }, IM = {
  key: 0,
  class: "zcode-part-preview"
}, DM = ["innerHTML"], RM = ["onClick"], PM = { class: "zcode-part-item-add-content" }, $M = { class: "zcode-part-editor-header" }, LM = {
  class: "zcode-part-editor-header-title",
  role: "heading",
  "aria-level": "4"
}, VM = { class: "zcode-part-editor-form" }, FM = { class: "zcode-form-field" }, jM = { class: "zcode-form-field" }, BM = { class: "zcode-part-editor-actions" }, HM = { class: "zcode-part-editor-header" }, UM = {
  class: "zcode-part-editor-header-title",
  role: "heading",
  "aria-level": "4"
}, WM = { class: "zcode-part-editor-form" }, qM = { class: "zcode-part-editor-main" }, KM = { class: "zcode-part-editor-fields" }, GM = { class: "zcode-form-field" }, JM = { class: "zcode-form-field" }, XM = { class: "zcode-form-field" }, YM = { class: "zcode-form-field-header" }, QM = { class: "zcode-form-field-actions" }, ZM = { class: "zcode-checkbox-label zcode-checkbox-label-inline" }, eA = {
  key: 0,
  class: "zcode-module-slots-config"
}, tA = { class: "zcode-slots-config" }, nA = { class: "zcode-slot-config-header" }, oA = ["onClick"], rA = { class: "zcode-slot-config-body" }, iA = { class: "zcode-checkbox-group" }, sA = ["onUpdate:modelValue"], lA = ["checked", "onChange"], aA = {
  key: 0,
  class: "zcode-slot-add-section"
}, cA = { class: "zcode-slot-add-controls" }, dA = ["value"], uA = ["disabled"], fA = { class: "zcode-part-editor-preview" }, pA = ["innerHTML"], hA = {
  key: 1,
  class: "zcode-preview-empty"
}, mA = { class: "zcode-part-editor-actions" }, gA = { class: "zcode-preview-modal-header" }, bA = {
  class: "zcode-preview-modal-header-title",
  role: "heading",
  "aria-level": "4"
}, yA = ["innerHTML"], vA = { class: "zcode-help-modal-header" }, xA = /* @__PURE__ */ kt({
  __name: "PartsManagerPanel",
  props: {
    cmsData: { type: Object }
  },
  setup(t, { expose: e }) {
    const n = t, o = ue(!1), r = ue(fO("enableTemplateSuggestions", !1)), i = ue(!1);
    function s() {
      i.value = !0;
    }
    function l() {
      i.value = !1;
    }
    Ke(r, (L) => {
      Ty({ enableTemplateSuggestions: L });
    });
    const {
      // 並べ替え
      reorderSourcePart: a,
      handleReorderClick: c,
      // 既存
      activeCategory: d,
      editingType: u,
      editingPart: f,
      editingLevel: p,
      isCreatingNew: h,
      groupedPartsByType: m,
      startCreating: b,
      startEditingType: v,
      startEditingPart: w,
      addPartToType: C,
      saveType: T,
      savePart: x,
      deletePart: A,
      checkTypeUsage: S,
      cancelEditingType: I,
      cancelEditingPart: _,
      getPartPreviewHtml: D,
      addPartSlot: P,
      removePartSlot: U,
      updatePartSlotAllowedParts: se,
      getAvailableSlotsForPart: $,
      extractSlotsFromTemplate: B,
      reorderSourceType: oe,
      startReorderType: k,
      deletePartType: V
    } = mO(n.cmsData);
    e({
      activeCategory: d
    });
    async function te() {
      await T();
    }
    const W = qe(() => f.value ? $(f.value.partIndex) : []), ae = qe(() => {
      if (!f.value) return !1;
      const L = f.value.part.body;
      return L ? B(L).length > 0 : !1;
    }), ce = ue(""), de = () => {
      !ce.value || !f.value || (P(f.value.partIndex, ce.value), ce.value = "");
    };
    Ke(
      () => {
        var L;
        return (L = f.value) == null ? void 0 : L.part.body;
      },
      () => {
        ce.value = "";
      }
    );
    const Le = qe(() => {
      const L = [], N = n.cmsData.parts;
      return [...N.common, ...N.individual].forEach((E) => {
        E.parts.forEach((M) => {
          L.push({
            id: M.id,
            title: M.title,
            typeName: E.type,
            description: M.description
          });
        });
      }), L.sort((E, M) => E.typeName !== M.typeName ? E.typeName.localeCompare(M.typeName) : E.title.localeCompare(M.title));
    }), Ee = ue({}), st = (L) => {
      const N = Ee.value[L] || "";
      if (!N) return Le.value;
      const y = N.toLowerCase();
      return Le.value.filter(
        (E) => E.title.toLowerCase().includes(y) || E.typeName.toLowerCase().includes(y)
      );
    }, nt = (L) => {
      var y;
      if (!f.value) return [];
      const N = (y = f.value.part.slots) == null ? void 0 : y[L];
      return N ? N.allowedParts || [] : [];
    }, ot = (L, N, y) => {
      var R;
      if (!f.value) return;
      const E = y.target.checked, M = (R = f.value.part.slots) == null ? void 0 : R[L], F = (M == null ? void 0 : M.allowedParts) || [];
      let j;
      E ? j = [...F, N] : j = F.filter((J) => J !== N), se(f.value.partIndex, L, j);
    };
    function K(L, N) {
      const y = ["zcode-part-item"];
      return a.value && a.value.type === L.type && a.value.partIndex === N && y.push("zcode-reorder-source"), y.join(" ");
    }
    function G(L) {
      const N = L._partIndex, y = N != null, E = y && N !== void 0 ? N + 1 : 0, M = L.parts.length;
      if (y && M > 1) {
        if (!confirm(`パーツ ${E} を削除しますか？
（タイプには他のパーツが残ります）`))
          return;
      } else {
        const F = S(L.type);
        if (F.length > 0) {
          if (!confirm(`このタイプは${F.length}箇所で使用されています。削除しますか？`))
            return;
        } else if (!confirm("このタイプを削除しますか？"))
          return;
      }
      A(L);
    }
    return (L, N) => (H(), q("div", fM, [
      g("div", pM, [
        g("div", hM, [
          g("button", {
            onClick: N[0] || (N[0] = (y) => d.value = "common"),
            class: Se([{ active: z(d) === "common" }, "zcode-category-tab"])
          }, " 共通 ", 2),
          g("button", {
            onClick: N[1] || (N[1] = (y) => d.value = "individual"),
            class: Se([{ active: z(d) === "individual" }, "zcode-category-tab"])
          }, " 個別 ", 2)
        ]),
        g("button", {
          onClick: N[2] || (N[2] = //@ts-ignore
          (...y) => z(b) && z(b)(...y)),
          class: "zcode-btn-primary zcode-parts-new-btn"
        }, [
          Z(z(pr), { size: 14 }),
          N[24] || (N[24] = g("span", null, "タイプを追加", -1))
        ])
      ]),
      g("div", mM, [
        g("div", gM, [
          (H(!0), q(Ue, null, It(z(m), (y) => (H(), q("div", {
            key: y.type,
            class: "zcode-part-type-group"
          }, [
            g("div", bM, [
              eo(Re(y.type) + " ", 1),
              g("div", yM, [
                y.parts.length > 0 ? (H(), q("button", {
                  key: 0,
                  onClick: je((E) => z(v)(y.parts[0]), ["stop"]),
                  class: "zcode-part-type-edit-btn",
                  title: "タイプ全体を編集"
                }, [
                  Z(z(Jc), { size: 14 })
                ], 8, vM)) : fe("", !0),
                g("button", {
                  onClick: je((E) => z(k)(y.type), ["stop"]),
                  class: Se(["zcode-action-btn", { active: z(oe) === y.type }]),
                  title: "タイプを並べ替え"
                }, [
                  Z(z(Wi), { size: 14 })
                ], 10, xM),
                g("button", {
                  onClick: je((E) => z(V)(y.type), ["stop"]),
                  class: "zcode-action-btn zcode-delete-btn",
                  title: "このタイプを削除（全パーツ含む）"
                }, [
                  Z(z(_o), { size: 14 })
                ], 8, wM)
              ])
            ]),
            g("div", kM, [
              (H(!0), q(Ue, null, It(y.parts, (E, M) => {
                var F, j, R, J, Q;
                return H(), q("div", {
                  key: `${y.type}-${M}`,
                  class: Se(K(E, E._partIndex ?? 0)),
                  onClick: (X) => z(w)(E, E._partIndex ?? 0)
                }, [
                  z(a) && z(a).type === E.type && z(a).partIndex === (E._partIndex ?? 0) ? (H(), q("div", SM, " 移動元 ")) : fe("", !0),
                  g("div", CM, [
                    g("span", zM, Re(((F = E._displayPart) == null ? void 0 : F.title) || E.type), 1),
                    g("div", TM, [
                      g("button", {
                        onClick: je((X) => z(w)(E, E._partIndex ?? 0), ["stop"]),
                        class: "zcode-action-btn",
                        title: "パーツを編集"
                      }, [
                        Z(z(Jc), { size: 14 })
                      ], 8, NM),
                      g("button", {
                        onClick: je((X) => z(c)(E, E._partIndex ?? 0), ["stop"]),
                        class: Se(["zcode-action-btn", {
                          active: ((j = z(a)) == null ? void 0 : j.type) === E.type && ((R = z(a)) == null ? void 0 : R.partIndex) === (E._partIndex ?? 0)
                        }]),
                        title: "並べ替え"
                      }, [
                        Z(z(Wi), { size: 14 })
                      ], 10, OM),
                      g("button", {
                        onClick: je((X) => G({ ...E, _partIndex: E._partIndex ?? 0 }), ["stop"]),
                        class: "zcode-action-btn zcode-delete-btn",
                        title: "削除"
                      }, [
                        Z(z(_o), { size: 14 })
                      ], 8, MM)
                    ])
                  ]),
                  g("div", AM, [
                    g("div", {
                      class: Se(["zcode-part-description", {
                        "zcode-description-empty": !((J = E._displayPart) != null && J.description) && !E.description
                      }])
                    }, Re(((Q = E._displayPart) == null ? void 0 : Q.description) || E.description || "説明なし"), 3),
                    g("div", _M, " パーツ " + Re((E._partIndex ?? 0) + 1) + " / " + Re(E.parts.length), 1),
                    E._displayPart ? (H(), q("div", IM, [
                      g("div", {
                        class: "zcode-part-preview-content",
                        innerHTML: z(D)(E, E._displayPart)
                      }, null, 8, DM)
                    ])) : fe("", !0)
                  ])
                ], 10, EM);
              }), 128)),
              y.parts.length > 0 ? (H(), q("div", {
                key: 0,
                onClick: je((E) => z(C)(y.parts[0]), ["stop"]),
                class: "zcode-part-item zcode-part-item-add"
              }, [
                g("div", PM, [
                  Z(z(pr), { size: 20 }),
                  N[25] || (N[25] = g("span", null, "パーツを追加", -1))
                ])
              ], 8, RM)) : fe("", !0)
            ])
          ]))), 128))
        ]),
        (H(), zt(nr, { to: "body" }, [
          z(u) && (z(p) === "type" || z(h)) ? (H(), q("div", {
            key: 0,
            class: "zcode-part-modal",
            onClick: N[8] || (N[8] = je(
              //@ts-ignore
              (...y) => z(I) && z(I)(...y),
              ["self"]
            ))
          }, [
            g("div", {
              class: "zcode-part-modal-content",
              onClick: N[7] || (N[7] = je(() => {
              }, ["stop"]))
            }, [
              g("div", $M, [
                g("div", LM, Re(z(h) ? "新規タイプ作成" : "タイプ編集"), 1),
                g("button", {
                  onClick: N[3] || (N[3] = //@ts-ignore
                  (...y) => z(I) && z(I)(...y)),
                  class: "zcode-close-btn",
                  "aria-label": "閉じる"
                }, [
                  Z(z(vt), { size: 18 })
                ])
              ]),
              g("div", VM, [
                g("div", FM, [
                  N[26] || (N[26] = g("label", null, [
                    eo("タイプ名 "),
                    g("span", { class: "zcode-required" }, "*")
                  ], -1)),
                  ct(g("input", {
                    "onUpdate:modelValue": N[4] || (N[4] = (y) => z(u).type = y),
                    type: "text",
                    placeholder: "例: hero, features",
                    class: "zcode-text-input",
                    required: ""
                  }, null, 512), [
                    [ao, z(u).type]
                  ])
                ]),
                g("div", jM, [
                  N[27] || (N[27] = g("label", null, "説明", -1)),
                  ct(g("input", {
                    "onUpdate:modelValue": N[5] || (N[5] = (y) => z(u).description = y),
                    type: "text",
                    placeholder: "タイプの説明",
                    class: "zcode-text-input"
                  }, null, 512), [
                    [ao, z(u).description]
                  ])
                ]),
                g("div", BM, [
                  g("button", {
                    onClick: te,
                    class: "zcode-btn-primary zcode-part-editor-actions-btn zcode-part-editor-actions-btn-primary"
                  }, [
                    Z(z(qi), { size: 16 }),
                    N[28] || (N[28] = g("span", null, "保存", -1))
                  ]),
                  g("button", {
                    onClick: N[6] || (N[6] = //@ts-ignore
                    (...y) => z(I) && z(I)(...y)),
                    class: "zcode-btn-cancel zcode-part-editor-actions-btn"
                  }, [
                    Z(z(vt), { size: 16 }),
                    N[29] || (N[29] = g("span", null, "キャンセル", -1))
                  ])
                ])
              ])
            ])
          ])) : fe("", !0)
        ])),
        (H(), zt(nr, { to: "body" }, [
          z(f) && z(p) === "part" ? (H(), q("div", {
            key: 0,
            class: "zcode-part-modal",
            onClick: N[19] || (N[19] = je(
              //@ts-ignore
              (...y) => z(_) && z(_)(...y),
              ["self"]
            ))
          }, [
            g("div", {
              class: "zcode-part-modal-content",
              onClick: N[18] || (N[18] = je(() => {
              }, ["stop"]))
            }, [
              g("div", HM, [
                g("div", UM, " パーツ編集: " + Re(z(f).part.title), 1),
                g("button", {
                  onClick: N[9] || (N[9] = //@ts-ignore
                  (...y) => z(_) && z(_)(...y)),
                  class: "zcode-close-btn",
                  "aria-label": "閉じる"
                }, [
                  Z(z(vt), { size: 18 })
                ])
              ]),
              g("div", WM, [
                g("div", qM, [
                  g("div", KM, [
                    g("div", GM, [
                      N[30] || (N[30] = g("label", null, [
                        eo("タイトル "),
                        g("span", { class: "zcode-required" }, "*")
                      ], -1)),
                      ct(g("input", {
                        "onUpdate:modelValue": N[10] || (N[10] = (y) => z(f).part.title = y),
                        type: "text",
                        class: "zcode-text-input",
                        required: ""
                      }, null, 512), [
                        [ao, z(f).part.title]
                      ])
                    ]),
                    g("div", JM, [
                      N[31] || (N[31] = g("label", null, "説明", -1)),
                      ct(g("input", {
                        "onUpdate:modelValue": N[11] || (N[11] = (y) => z(f).part.description = y),
                        type: "text",
                        class: "zcode-text-input",
                        placeholder: "パーツの説明"
                      }, null, 512), [
                        [ao, z(f).part.description]
                      ])
                    ]),
                    g("div", XM, [
                      g("div", YM, [
                        N[33] || (N[33] = g("label", null, [
                          eo("テンプレート "),
                          g("span", { class: "zcode-required" }, "*")
                        ], -1)),
                        g("div", QM, [
                          g("label", ZM, [
                            ct(g("input", {
                              "onUpdate:modelValue": N[12] || (N[12] = (y) => r.value = y),
                              type: "checkbox",
                              class: "zcode-checkbox-input"
                            }, null, 512), [
                              [qc, r.value]
                            ]),
                            N[32] || (N[32] = g("span", null, "テンプレート記法の予測変換", -1))
                          ]),
                          g("button", {
                            onClick: s,
                            class: "zcode-help-btn",
                            type: "button",
                            title: "テンプレート記法のヘルプ"
                          }, [
                            Z(z(Gc), { size: 16 })
                          ])
                        ])
                      ]),
                      Z(uM, {
                        modelValue: z(f).part.body,
                        "onUpdate:modelValue": N[13] || (N[13] = (y) => z(f).part.body = y),
                        language: "html",
                        theme: "vs-dark",
                        minimap: !1,
                        "auto-height": !0,
                        "enable-suggestions": r.value,
                        "max-height": 400,
                        class: "zcode-monaco-editor"
                      }, null, 8, ["modelValue", "enable-suggestions"])
                    ]),
                    ae.value ? (H(), q("div", eA, [
                      N[38] || (N[38] = g("label", null, "スロット設定（このパーツ専用）", -1)),
                      g("div", tA, [
                        (H(!0), q(Ue, null, It(z(f).part.slots || {}, (y, E) => (H(), q("div", {
                          key: `part-${z(f).partIndex}-${E}`,
                          class: "zcode-slot-config-item"
                        }, [
                          g("div", nA, [
                            g("strong", null, "スロット: " + Re(E), 1),
                            g("button", {
                              onClick: (M) => z(U)(z(f).partIndex, E),
                              class: "zcode-btn-small"
                            }, [
                              Z(z(_o), { size: 12 })
                            ], 8, oA)
                          ]),
                          g("div", rA, [
                            N[34] || (N[34] = g("label", null, "許可されるパーツ", -1)),
                            g("div", iA, [
                              ct(g("input", {
                                "onUpdate:modelValue": (M) => Ee.value[E] = M,
                                type: "text",
                                placeholder: "パーツを検索...",
                                class: "zcode-text-input",
                                style: { "margin-bottom": "8px" }
                              }, null, 8, sA), [
                                [ao, Ee.value[E]]
                              ]),
                              (H(!0), q(Ue, null, It(st(E), (M) => (H(), q("label", {
                                key: `allowed-${E}-${M.typeName}-${M.id}`,
                                class: "zcode-checkbox-item"
                              }, [
                                g("input", {
                                  type: "checkbox",
                                  checked: nt(E).includes(M.id),
                                  onChange: (F) => ot(E, M.id, F),
                                  class: "zcode-checkbox"
                                }, null, 40, lA),
                                g("span", null, Re(M.title) + " (" + Re(M.typeName) + ")", 1)
                              ]))), 128))
                            ])
                          ])
                        ]))), 128)),
                        W.value.length > 0 ? (H(), q("div", aA, [
                          N[37] || (N[37] = g("label", null, "スロットを追加", -1)),
                          g("div", cA, [
                            ct(g("select", {
                              "onUpdate:modelValue": N[14] || (N[14] = (y) => ce.value = y),
                              class: "zcode-select-input"
                            }, [
                              N[35] || (N[35] = g("option", { value: "" }, "スロットを選択...", -1)),
                              (H(!0), q(Ue, null, It(W.value, (y) => (H(), q("option", {
                                key: y,
                                value: y
                              }, Re(y === "default" ? "デフォルトスロット" : y), 9, dA))), 128))
                            ], 512), [
                              [Kc, ce.value]
                            ]),
                            g("button", {
                              onClick: de,
                              disabled: !ce.value,
                              class: "zcode-btn-secondary"
                            }, [
                              Z(z(pr), { size: 16 }),
                              N[36] || (N[36] = g("span", null, "追加", -1))
                            ], 8, uA)
                          ])
                        ])) : fe("", !0)
                      ])
                    ])) : fe("", !0)
                  ]),
                  g("div", fA, [
                    N[40] || (N[40] = g("div", {
                      class: "zcode-part-editor-preview-title",
                      role: "heading",
                      "aria-level": "5"
                    }, "プレビュー", -1)),
                    z(f) ? (H(), q("div", {
                      class: "zcode-editing-preview-content",
                      key: `preview-${z(f).partIndex}`,
                      innerHTML: z(D)(z(f).type, z(f).part),
                      onClick: N[15] || (N[15] = (y) => o.value = !0),
                      style: { cursor: "pointer" }
                    }, null, 8, pA)) : (H(), q("div", hA, [...N[39] || (N[39] = [
                      g("p", null, "プレビューを表示", -1)
                    ])]))
                  ])
                ]),
                g("div", mA, [
                  g("button", {
                    onClick: N[16] || (N[16] = //@ts-ignore
                    (...y) => z(x) && z(x)(...y)),
                    class: "zcode-btn-primary zcode-part-editor-actions-btn zcode-part-editor-actions-btn-primary"
                  }, [
                    Z(z(qi), { size: 16 }),
                    N[41] || (N[41] = g("span", null, "保存", -1))
                  ]),
                  g("button", {
                    onClick: N[17] || (N[17] = //@ts-ignore
                    (...y) => z(_) && z(_)(...y)),
                    class: "zcode-btn-cancel zcode-part-editor-actions-btn"
                  }, [
                    Z(z(vt), { size: 16 }),
                    N[42] || (N[42] = g("span", null, "キャンセル", -1))
                  ])
                ])
              ])
            ])
          ])) : fe("", !0)
        ])),
        (H(), zt(nr, { to: "body" }, [
          o.value && z(f) ? (H(), q("div", {
            key: 0,
            class: "zcode-preview-modal",
            onClick: N[22] || (N[22] = (y) => o.value = !1)
          }, [
            g("div", {
              class: "zcode-preview-modal-content",
              onClick: N[21] || (N[21] = je(() => {
              }, ["stop"]))
            }, [
              g("div", gA, [
                g("div", bA, " プレビュー: " + Re(z(f).part.title), 1),
                g("button", {
                  onClick: N[20] || (N[20] = (y) => o.value = !1),
                  class: "zcode-close-btn"
                }, [
                  Z(z(vt), { size: 18 })
                ])
              ]),
              g("div", {
                class: "zcode-preview-modal-body",
                innerHTML: z(D)(z(f).type, z(f).part)
              }, null, 8, yA)
            ])
          ])) : fe("", !0)
        ])),
        (H(), zt(nr, { to: "body" }, [
          i.value ? (H(), q("div", {
            key: 0,
            class: "zcode-help-modal-overlay",
            onClick: l
          }, [
            g("div", {
              class: "zcode-help-modal",
              onClick: N[23] || (N[23] = je(() => {
              }, ["stop"]))
            }, [
              g("div", vA, [
                N[43] || (N[43] = g("div", {
                  class: "zcode-help-modal-header-title",
                  role: "heading",
                  "aria-level": "3"
                }, " テンプレート記法 ヘルプ ", -1)),
                g("button", {
                  onClick: l,
                  class: "zcode-close-btn"
                }, [
                  Z(z(vt), { size: 20 })
                ])
              ]),
              N[44] || (N[44] = g("div", { class: "zcode-help-modal-body" }, [
                g("table", { class: "zcode-help-table" }, [
                  g("thead", null, [
                    g("tr", null, [
                      g("th", null, "記法"),
                      g("th", null, "説明"),
                      g("th", null, "例")
                    ])
                  ]),
                  g("tbody", null, [
                    g("tr", null, [
                      g("td", null, [
                        g("code", null, "{$field:default}")
                      ]),
                      g("td", null, "テキストフィールド"),
                      g("td", null, [
                        g("code", null, "{$title:タイトル}")
                      ])
                    ]),
                    g("tr", null, [
                      g("td", null, [
                        g("code", null, "{$field:default:rich}")
                      ]),
                      g("td", null, "リッチテキスト"),
                      g("td", null, [
                        g("code", null, "{$content:本文:rich}")
                      ])
                    ]),
                    g("tr", null, [
                      g("td", null, [
                        g("code", null, "{$field:default:textarea}")
                      ]),
                      g("td", null, "複数行テキスト"),
                      g("td", null, [
                        g("code", null, "{$description:説明:textarea}")
                      ])
                    ]),
                    g("tr", null, [
                      g("td", null, [
                        g("code", null, "{$field:default:image}")
                      ]),
                      g("td", null, "画像選択"),
                      g("td", null, [
                        g("code", null, "{$hero:default.jpg:image}")
                      ])
                    ]),
                    g("tr", null, [
                      g("td", null, [
                        g("code", null, "($field:option1|option2)")
                      ]),
                      g("td", null, "ラジオボタン"),
                      g("td", null, [
                        g("code", null, "($color:red|blue|green)")
                      ])
                    ]),
                    g("tr", null, [
                      g("td", null, [
                        g("code", null, "($field:option1,option2)")
                      ]),
                      g("td", null, "チェックボックス"),
                      g("td", null, [
                        g("code", null, "($features:fast,secure)")
                      ])
                    ]),
                    g("tr", null, [
                      g("td", null, [
                        g("code", null, "($field@:option1|option2)")
                      ]),
                      g("td", null, "セレクトボックス（単一選択）"),
                      g("td", null, [
                        g("code", null, "($size@:S|M|L)")
                      ])
                    ]),
                    g("tr", null, [
                      g("td", null, [
                        g("code", null, "($field@:option1,option2)")
                      ]),
                      g("td", null, "セレクトボックス（複数選択）"),
                      g("td", null, [
                        g("code", null, "($tags@:tag1,tag2,tag3)")
                      ])
                    ]),
                    g("tr", null, [
                      g("td", null, [
                        g("code", null, 'z-if="show_field"')
                      ]),
                      g("td", null, "条件分岐（表示/非表示）"),
                      g("td", null, [
                        g("code", null, '<div z-if="show_content">...</div>')
                      ])
                    ]),
                    g("tr", null, [
                      g("td", null, [
                        g("code", null, 'z-slot="name"')
                      ]),
                      g("td", null, "スロット（子要素挿入）"),
                      g("td", null, [
                        g("code", null, '<div z-slot="content"></div>')
                      ])
                    ])
                  ])
                ]),
                g("div", { class: "zcode-help-section" }, [
                  g("div", {
                    class: "zcode-help-section-title",
                    role: "heading",
                    "aria-level": "4"
                  }, "補足"),
                  g("div", {
                    role: "list",
                    class: "zcode-help-section-list"
                  }, [
                    g("div", {
                      role: "listitem",
                      class: "zcode-help-section-item"
                    }, [
                      eo(" 予測変換を有効にすると、"),
                      g("code", null, "$"),
                      eo("、"),
                      g("code", null, "("),
                      eo("、"),
                      g("code", null, "z"),
                      eo(" を入力時に自動補完が表示されます ")
                    ]),
                    g("div", {
                      role: "listitem",
                      class: "zcode-help-section-item"
                    }, "フィールド名は英数字とアンダースコアが使用できます"),
                    g("div", {
                      role: "listitem",
                      class: "zcode-help-section-item"
                    }, "デフォルト値は省略可能です（空文字になります）")
                  ])
                ])
              ], -1))
            ])
          ])) : fe("", !0)
        ]))
      ])
    ]));
  }
});
function wA(t) {
  const e = ue("common"), n = ue(null), o = ue(null), r = ue(!1), i = ue(null), s = qe(() => e.value === "common" ? t.images.common : t.images.individual);
  function l(v) {
    n.value = v, o.value = null, r.value = !1;
  }
  function a(v) {
    return new Promise((w, C) => {
      const T = new FileReader();
      T.onload = (x) => {
        var I;
        const A = (I = x.target) == null ? void 0 : I.result, S = {
          id: `img-${Date.now()}`,
          name: v.name,
          url: A,
          mimeType: v.type,
          needsUpload: !0
        };
        e.value === "common" ? t.images.common.push(S) : t.images.individual.push(S), w(S);
      }, T.onerror = C, T.readAsDataURL(v);
    });
  }
  function c(v) {
    var x;
    Od(v, t.page).forEach((A) => {
      Object.keys(A.component).forEach((S) => {
        S.includes("image") && A.component[S] === v && (A.component[S] = "");
      });
    });
    const C = t.images.common.findIndex((A) => A.id === v);
    C !== -1 && t.images.common.splice(C, 1);
    const T = t.images.individual.findIndex((A) => A.id === v);
    T !== -1 && t.images.individual.splice(T, 1), ((x = n.value) == null ? void 0 : x.id) === v && (n.value = null);
  }
  function d(v) {
    o.value = { ...v }, r.value = !1, n.value = v;
  }
  function u() {
    if (!o.value) return;
    const v = e.value === "common" ? t.images.common : t.images.individual, w = v.findIndex((C) => C.id === o.value.id);
    w !== -1 && (v[w] = o.value), o.value = null, r.value = !1;
  }
  function f() {
    o.value = null, r.value = !1;
  }
  function p(v) {
    return Od(v, t.page);
  }
  function h(v) {
    if (!i.value) {
      i.value = v;
      return;
    }
    if (i.value === v) {
      b();
      return;
    }
    m(i.value, v), b();
  }
  function m(v, w) {
    const C = e.value === "common" ? t.images.common : t.images.individual, T = C.findIndex((S) => S.id === v), x = C.findIndex((S) => S.id === w);
    if (T === -1 || x === -1) return;
    const [A] = C.splice(T, 1);
    C.splice(x, 0, A);
  }
  function b() {
    i.value = null;
  }
  return {
    // 並べ替え
    reorderSourceImage: i,
    handleReorderClick: h,
    cancelReorder: b,
    // 既存のexport
    activeCategory: e,
    selectedImage: n,
    editingImage: o,
    isCreatingNew: r,
    currentImages: s,
    selectImage: l,
    addImage: a,
    deleteImage: c,
    startEditing: d,
    saveImage: u,
    cancelEditing: f,
    checkImageUsage: p
  };
}
const kA = { class: "zcode-images-manager" }, EA = { class: "zcode-images-category-tabs" }, SA = { class: "zcode-images-category-tab-group" }, CA = { class: "zcode-images-add-wrapper" }, zA = { class: "zcode-images-manager-content" }, TA = { class: "zcode-images-grid" }, NA = ["onClick"], OA = {
  key: 0,
  class: "zcode-reorder-source-indicator"
}, MA = ["src", "alt"], AA = { class: "zcode-image-item-overlay" }, _A = { class: "zcode-image-item-actions" }, IA = ["onClick"], DA = ["onClick"], RA = { class: "zcode-image-item-name" }, PA = { class: "zcode-image-editor-header" }, $A = { class: "zcode-image-editor-form" }, LA = { class: "zcode-image-preview-large" }, VA = ["src", "alt"], FA = { class: "zcode-form-field" }, jA = { class: "zcode-form-field" }, BA = { class: "zcode-image-editor-actions" }, HA = /* @__PURE__ */ kt({
  __name: "ImagesManagerPanel",
  props: {
    cmsData: { type: Object }
  },
  emits: ["image-added"],
  setup(t, { expose: e, emit: n }) {
    const o = t, r = n, i = ue(null), {
      // 並べ替え
      reorderSourceImage: s,
      handleReorderClick: l,
      // 既存
      activeCategory: a,
      editingImage: c,
      currentImages: d,
      addImage: u,
      deleteImage: f,
      startEditing: p,
      saveImage: h,
      cancelEditing: m,
      checkImageUsage: b
    } = wA(o.cmsData);
    e({
      activeCategory: a
    });
    async function v(T) {
      var S;
      const x = T.target, A = (S = x.files) == null ? void 0 : S[0];
      if (A)
        try {
          await u(A), r("image-added", a.value), x && (x.value = "");
        } catch (I) {
          console.error("画像追加エラー:", I), alert("画像の追加に失敗しました");
        }
    }
    function w(T) {
      const x = ["zcode-image-item"];
      return s.value === T.id && x.push("zcode-reorder-source"), x.join(" ");
    }
    function C(T) {
      const x = b(T.id);
      if (x.length > 0) {
        if (!confirm(`この画像は${x.length}箇所で使用されています。削除しますか？`))
          return;
      } else if (!confirm("この画像を削除しますか？"))
        return;
      f(T.id);
    }
    return (T, x) => (H(), q("div", kA, [
      g("div", EA, [
        g("div", SA, [
          g("button", {
            onClick: x[0] || (x[0] = (A) => a.value = "common"),
            class: Se([{ active: z(a) === "common" }, "zcode-category-tab"])
          }, " 共通 ", 2),
          g("button", {
            onClick: x[1] || (x[1] = (A) => a.value = "individual"),
            class: Se([{ active: z(a) === "individual" }, "zcode-category-tab"])
          }, " 個別 ", 2)
        ]),
        g("div", CA, [
          g("input", {
            ref_key: "fileInput",
            ref: i,
            type: "file",
            accept: "image/*",
            onChange: v,
            style: { display: "none" }
          }, null, 544),
          g("button", {
            onClick: x[2] || (x[2] = (A) => {
              var S;
              return (S = i.value) == null ? void 0 : S.click();
            }),
            class: "zcode-btn-primary zcode-images-add-btn"
          }, [
            Z(z(pr), { size: 14 }),
            x[10] || (x[10] = g("span", null, "画像を追加", -1))
          ])
        ])
      ]),
      g("div", zA, [
        g("div", TA, [
          (H(!0), q(Ue, null, It(z(d), (A) => (H(), q("div", {
            key: A.id,
            class: Se(w(A)),
            onClick: (S) => z(p)(A)
          }, [
            z(s) === A.id ? (H(), q("div", OA, " 移動元 ")) : fe("", !0),
            g("img", {
              src: A.url,
              alt: A.name
            }, null, 8, MA),
            g("div", AA, [
              g("div", _A, [
                g("button", {
                  onClick: je((S) => z(l)(A.id), ["stop"]),
                  class: Se(["zcode-action-btn", { active: z(s) === A.id }]),
                  title: "並べ替え"
                }, [
                  Z(z(Wi), { size: 16 })
                ], 10, IA),
                g("button", {
                  onClick: je((S) => C(A), ["stop"]),
                  class: "zcode-action-btn zcode-delete-btn",
                  title: "削除"
                }, [
                  Z(z(_o), { size: 16 })
                ], 8, DA)
              ])
            ]),
            g("div", RA, Re(A.name), 1)
          ], 10, NA))), 128))
        ])
      ]),
      (H(), zt(nr, { to: "body" }, [
        z(c) ? (H(), q("div", {
          key: 0,
          class: "zcode-image-modal",
          onClick: x[9] || (x[9] = je(
            //@ts-ignore
            (...A) => z(m) && z(m)(...A),
            ["self"]
          ))
        }, [
          g("div", {
            class: "zcode-image-modal-content",
            "data-edit-mode": "",
            onClick: x[8] || (x[8] = je(() => {
            }, ["stop"]))
          }, [
            g("div", PA, [
              x[11] || (x[11] = g("div", {
                class: "zcode-image-editor-header-title",
                role: "heading",
                "aria-level": "4"
              }, "画像編集", -1)),
              g("button", {
                onClick: x[3] || (x[3] = //@ts-ignore
                (...A) => z(m) && z(m)(...A)),
                class: "zcode-close-btn",
                "aria-label": "閉じる"
              }, [
                Z(z(vt), { size: 18 })
              ])
            ]),
            g("div", $A, [
              g("div", LA, [
                g("img", {
                  src: z(c).url,
                  alt: z(c).name,
                  class: "zcode-image-preview-large-img"
                }, null, 8, VA)
              ]),
              g("div", FA, [
                x[12] || (x[12] = g("label", null, "画像ID", -1)),
                ct(g("input", {
                  "onUpdate:modelValue": x[4] || (x[4] = (A) => z(c).id = A),
                  type: "text",
                  class: "zcode-text-input",
                  disabled: ""
                }, null, 512), [
                  [ao, z(c).id]
                ])
              ]),
              g("div", jA, [
                x[13] || (x[13] = g("label", null, "画像名", -1)),
                ct(g("input", {
                  "onUpdate:modelValue": x[5] || (x[5] = (A) => z(c).name = A),
                  type: "text",
                  class: "zcode-text-input"
                }, null, 512), [
                  [ao, z(c).name]
                ])
              ]),
              g("div", BA, [
                g("button", {
                  onClick: x[6] || (x[6] = //@ts-ignore
                  (...A) => z(h) && z(h)(...A)),
                  class: "zcode-btn-primary zcode-image-editor-actions-btn"
                }, [
                  Z(z(qi), { size: 16 }),
                  x[14] || (x[14] = g("span", null, "保存", -1))
                ]),
                g("button", {
                  onClick: x[7] || (x[7] = //@ts-ignore
                  (...A) => z(m) && z(m)(...A)),
                  class: "zcode-btn-cancel zcode-image-editor-actions-btn"
                }, [
                  Z(z(vt), { size: 16 }),
                  x[15] || (x[15] = g("span", null, "キャンセル", -1))
                ])
              ])
            ])
          ])
        ])) : fe("", !0)
      ]))
    ]));
  }
}), UA = { class: "zcode-data-viewer" }, WA = { class: "zcode-data-viewer-header" }, qA = { class: "zcode-data-viewer-content-tabs" }, KA = { class: "zcode-data-viewer-tabs" }, GA = { class: "zcode-data-viewer-content" }, JA = { class: "zcode-data-viewer-display-wrapper" }, XA = { class: "zcode-data-viewer-display" }, YA = ["title"], QA = /* @__PURE__ */ kt({
  __name: "DataViewer",
  props: {
    cmsData: { type: Object }
  },
  setup(t, { expose: e }) {
    const n = t, o = ue("page"), r = ue("json"), i = ue("common"), s = ue(!1), { fullPageHtml: l } = ka(n.cmsData, !1), a = qe(() => {
      switch (o.value) {
        case "page":
          return n.cmsData.page;
        case "parts":
          return i.value === "common" ? n.cmsData.parts.common : n.cmsData.parts.individual;
        case "images":
          return i.value === "common" ? n.cmsData.images.common : n.cmsData.images.individual;
        default:
          return null;
      }
    }), c = ue("");
    let d = "";
    function u() {
      try {
        const b = a.value, v = JSON.stringify(b, null, 2);
        if (v === d)
          return;
        c.value = v, d = v;
      } catch {
        c.value = String(a.value), d = c.value;
      }
    }
    function f(b) {
      let v = b.replace(/\\\\/g, "\0").replace(/\\u([0-9a-fA-F]{4})/g, (w, C) => String.fromCharCode(parseInt(C, 16))).replace(/\\n/g, `
`).replace(/\\t/g, "	").replace(/\\r/g, "\r").replace(/\\"/g, '"').replace(/\\b/g, "\b").replace(/\\f/g, "\f").replace(/\\\//g, "/").replace(/\u0000/g, "\\");
      return v = v.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"), v;
    }
    function p(b) {
      if (!b) return "";
      const w = b.replace(/>\s+</g, "><").replace(/></g, `>
<`).split(`
`), C = [];
      let T = 0;
      for (const x of w) {
        const A = x.trim();
        if (!A) continue;
        const S = /^<\/[^>]+>/.test(A), I = /\/>$/.test(A) || /^<!/.test(A), _ = /^<[^/!][^>]*>$/.test(A) && !I;
        S && (T = Math.max(T - 1, 0)), C.push("  ".repeat(T) + A), _ && T++;
      }
      return C.join(`
`);
    }
    const h = qe(() => o.value === "page" && r.value === "html" ? p(l.value) : f(c.value));
    Ke(
      a,
      () => {
        u();
      },
      { deep: !0, immediate: !1 }
    ), Ke(
      () => n.cmsData,
      () => {
        u();
      },
      { deep: !0 }
    ), Ke(
      () => {
        switch (o.value) {
          case "page":
            return n.cmsData.page;
          case "parts":
            return i.value === "common" ? n.cmsData.parts.common : n.cmsData.parts.individual;
          case "images":
            return i.value === "common" ? n.cmsData.images.common : n.cmsData.images.individual;
          default:
            return null;
        }
      },
      () => {
        u();
      },
      { deep: !0 }
    ), Ke(i, () => {
      u();
    }), Ke(o, () => {
      i.value = "common", u();
    });
    const m = async () => {
      const b = h.value;
      try {
        await navigator.clipboard.writeText(b), s.value = !0, setTimeout(() => {
          s.value = !1;
        }, 2e3);
      } catch (v) {
        console.error("コピーに失敗しました:", v);
        const w = document.createElement("textarea");
        w.value = b, w.style.position = "fixed", w.style.opacity = "0", document.body.appendChild(w), w.select();
        try {
          document.execCommand("copy"), s.value = !0, setTimeout(() => {
            s.value = !1;
          }, 2e3);
        } catch (C) {
          console.error("コピーに失敗しました:", C);
        }
        document.body.removeChild(w);
      }
    };
    return u(), e({
      internalActiveTab: o,
      activeCategory: i
    }), (b, v) => (H(), q("div", UA, [
      g("div", WA, [
        g("div", qA, [
          g("button", {
            onClick: v[0] || (v[0] = (w) => o.value = "page"),
            class: Se([{ active: o.value === "page" }, "zcode-data-viewer-content-tab"])
          }, " ページ ", 2),
          g("button", {
            onClick: v[1] || (v[1] = (w) => o.value = "parts"),
            class: Se([{ active: o.value === "parts" }, "zcode-data-viewer-content-tab"])
          }, " パーツ ", 2),
          g("button", {
            onClick: v[2] || (v[2] = (w) => o.value = "images"),
            class: Se([{ active: o.value === "images" }, "zcode-data-viewer-content-tab"])
          }, " 画像 ", 2)
        ]),
        g("div", KA, [
          o.value === "page" ? (H(), q(Ue, { key: 0 }, [
            g("button", {
              onClick: v[3] || (v[3] = (w) => r.value = "json"),
              class: Se([{ active: r.value === "json" }, "zcode-data-viewer-tab"])
            }, " JSON ", 2),
            g("button", {
              onClick: v[4] || (v[4] = (w) => r.value = "html"),
              class: Se([{ active: r.value === "html" }, "zcode-data-viewer-tab"])
            }, " HTML ", 2)
          ], 64)) : (H(), q(Ue, { key: 1 }, [
            g("button", {
              onClick: v[5] || (v[5] = (w) => i.value = "common"),
              class: Se([{ active: i.value === "common" }, "zcode-data-viewer-tab"])
            }, " 共通 ", 2),
            g("button", {
              onClick: v[6] || (v[6] = (w) => i.value = "individual"),
              class: Se([{ active: i.value === "individual" }, "zcode-data-viewer-tab"])
            }, " 個別 ", 2)
          ], 64))
        ])
      ]),
      g("div", GA, [
        g("div", JA, [
          g("pre", XA, Re(h.value), 1),
          g("button", {
            onClick: m,
            class: "zcode-data-viewer-copy-btn",
            title: s.value ? "コピーしました" : "コピー"
          }, [
            s.value ? (H(), zt(z(qi), {
              key: 0,
              size: 18
            })) : (H(), zt(z(J0), {
              key: 1,
              size: 18
            }))
          ], 8, YA)
        ])
      ])
    ]));
  }
}), ZA = { class: "zcode-dev-container" }, e_ = { class: "zcode-dev-header" }, t_ = { class: "zcode-dev-tabs" }, n_ = {
  key: 1,
  class: "zcode-loading-message"
}, o_ = {
  key: 3,
  class: "zcode-loading-message"
}, r_ = {
  key: 3,
  class: "zcode-save-controls-fixed"
}, zh = /* @__PURE__ */ kt({
  __name: "ZeroCodeEditor",
  props: {
    locale: { type: String },
    page: { type: String },
    partsCommon: { type: String },
    partsIndividual: { type: String },
    imagesCommon: { type: String },
    imagesIndividual: { type: String },
    config: { type: String },
    endpoints: { type: String },
    enablePartsManager: { type: Boolean },
    enableImagesManager: { type: Boolean }
  },
  setup(t, { expose: e }) {
    var se;
    const n = t, o = qe(() => n.enablePartsManager !== !1), r = qe(() => n.enableImagesManager !== !1), i = ue("manage"), s = ue("edit"), l = ue(null), a = ue(null), c = ue(null), d = ue(null), u = ue(!1), p = (($) => {
      if (!$) return {};
      try {
        return JSON.parse($);
      } catch (B) {
        return console.warn("[ZeroCodeEditor] Failed to parse config:", B), {};
      }
    })(n.config), m = ue(
      (($, B, oe) => {
        const k = zy();
        return k[$] !== void 0 ? k[$] : oe !== void 0 ? oe : B;
      })("showDataViewer", !1, (se = p.dev) == null ? void 0 : se.showDataViewer)
    ), { cmsData: b, loadDataFromProps: v } = xy(n), w = qe(() => i.value === "manage" && l.value && l.value.cmsData ? l.value.cmsData : b), C = qe(() => {
      var $;
      return (($ = l.value) == null ? void 0 : $.currentMode) || "edit";
    }), T = ($) => {
      var B;
      (B = l.value) != null && B.switchMode && l.value.switchMode($);
    };
    function x($) {
      s.value = $, ($ === "parts" || $ === "images" || $ === "data") && (i.value = "manage");
    }
    function A() {
      l.value && (l.value.settingsPanelOpen = !0);
    }
    const S = qe(() => {
      if (i.value === "preview")
        return !0;
      if (l.value) {
        const $ = l.value.allowDynamicContentInteraction;
        if ($ && typeof $ == "object" && "value" in $)
          return $.value;
        if (typeof $ == "boolean")
          return $;
      }
      return uO("allowDynamicContentInteraction", !1);
    });
    function I($) {
      const B = w.value;
      if (!$)
        return B;
      const oe = $.split(".");
      let k = B;
      for (const V of oe)
        if (k = k == null ? void 0 : k[V], k === void 0) return;
      return k;
    }
    function _($, B) {
      return l.value && l.value.setData ? l.value.setData($, B) : !1;
    }
    ei(() => {
      v();
    }), Ke(
      [
        () => n.page,
        () => n.partsCommon,
        () => n.partsIndividual,
        () => n.imagesCommon,
        () => n.imagesIndividual
      ],
      () => {
        v();
      }
    ), Ke(m, ($) => {
      Ty({ showDataViewer: $ });
    });
    function D($, B) {
      const oe = document.querySelector("zcode-editor");
      if (oe) {
        const V = new CustomEvent($, {
          detail: B,
          bubbles: !0,
          composed: !0
        });
        oe.dispatchEvent(V);
        return;
      }
      const k = new CustomEvent($, {
        detail: B,
        bubbles: !0,
        composed: !0
      });
      typeof window < "u" && window.dispatchEvent(k);
    }
    function P($) {
      D("save-request", {
        source: "editor",
        target: $ === "common" ? "images-common" : "images-individual",
        timestamp: Date.now()
      });
    }
    function U() {
      var B, oe, k, V;
      if (!w.value) return;
      let $;
      if (s.value === "edit")
        $ = "page";
      else if (s.value === "parts")
        if (!a.value)
          console.warn(
            '[ZeroCode] partsManagerRefが設定されていません。デフォルトで"common"を使用します。'
          ), $ = "parts-common";
        else {
          const te = (B = a.value) == null ? void 0 : B.activeCategory;
          te == null ? (console.warn(
            '[ZeroCode] parts activeCategoryが取得できません。デフォルトで"common"を使用します。'
          ), $ = "parts-common") : $ = te === "common" ? "parts-common" : "parts-individual";
        }
      else if (s.value === "images")
        if (!c.value)
          console.warn(
            '[ZeroCode] imagesManagerRefが設定されていません。デフォルトで"common"を使用します。'
          ), $ = "images-common";
        else {
          const te = (oe = c.value) == null ? void 0 : oe.activeCategory;
          te == null ? (console.warn(
            '[ZeroCode] images activeCategoryが取得できません。デフォルトで"common"を使用します。'
          ), $ = "images-common") : $ = te === "common" ? "images-common" : "images-individual";
        }
      else if (s.value === "data")
        if (!d.value)
          console.warn(
            '[ZeroCode] dataViewerRefが設定されていません。デフォルトで"page"を使用します。'
          ), $ = "page";
        else {
          const te = (k = d.value) == null ? void 0 : k.internalActiveTab, W = (V = d.value) == null ? void 0 : V.activeCategory;
          if (te == null)
            console.warn(
              '[ZeroCode] dataViewer internalActiveTabが取得できません。デフォルトで"page"を使用します。'
            ), $ = "page";
          else if (te === "page")
            $ = "page";
          else if (te === "parts")
            W == null ? (console.warn(
              '[ZeroCode] dataViewer parts activeCategoryが取得できません。デフォルトで"common"を使用します。'
            ), $ = "parts-common") : $ = W === "common" ? "parts-common" : "parts-individual";
          else if (te === "images")
            W == null ? (console.warn(
              '[ZeroCode] dataViewer images activeCategoryが取得できません。デフォルトで"common"を使用します。'
            ), $ = "images-common") : $ = W === "common" ? "images-common" : "images-individual";
          else {
            console.warn(`[ZeroCode] dataViewer 不明なinternalActiveTab: ${te}`);
            return;
          }
        }
      else
        return;
      D("save-request", {
        source: "editor",
        target: $,
        timestamp: Date.now()
      });
    }
    return e({
      getData: I,
      setData: _,
      allowDynamicContentInteraction: S
    }), ($, B) => (H(), q("div", ZA, [
      g("div", e_, [
        g("div", t_, [
          g("button", {
            onClick: B[0] || (B[0] = (oe) => x("edit")),
            class: Se([{ active: s.value === "edit" }, "zcode-dev-tab"])
          }, [
            Z(z(Jc), { size: 16 }),
            B[7] || (B[7] = g("span", null, "ページ管理", -1))
          ], 2),
          o.value ? (H(), q("button", {
            key: 0,
            onClick: B[1] || (B[1] = (oe) => x("parts")),
            class: Se([{ active: s.value === "parts" }, "zcode-dev-tab"])
          }, [
            Z(z(n1), { size: 16 }),
            B[8] || (B[8] = g("span", null, "パーツ管理", -1))
          ], 2)) : fe("", !0),
          r.value ? (H(), q("button", {
            key: 1,
            onClick: B[2] || (B[2] = (oe) => x("images")),
            class: Se([{ active: s.value === "images" }, "zcode-dev-tab"])
          }, [
            Z(z(Bm), { size: 16 }),
            B[9] || (B[9] = g("span", null, "画像管理", -1))
          ], 2)) : fe("", !0),
          g("button", {
            onClick: B[3] || (B[3] = (oe) => x("data")),
            class: Se([{ active: s.value === "data" }, "zcode-dev-tab"])
          }, [
            Z(z(X0), { size: 16 }),
            B[10] || (B[10] = g("span", null, "データビューアー", -1))
          ], 2),
          g("button", {
            onClick: B[4] || (B[4] = (oe) => u.value = !0),
            class: "zcode-dev-tab zcode-dev-settings-btn",
            title: "設定"
          }, [
            Z(z(Wm), { size: 16 })
          ])
        ])
      ]),
      s.value === "edit" ? (H(), zt(Zm, {
        key: 0,
        "current-mode": C.value,
        "view-mode": i.value,
        "allow-dynamic-content-interaction": S.value,
        onSwitchMode: T,
        onSwitchViewMode: B[5] || (B[5] = (oe) => i.value = oe),
        onOpenSettings: A
      }, null, 8, ["current-mode", "view-mode", "allow-dynamic-content-interaction"])) : fe("", !0),
      i.value === "preview" && w.value ? (H(), zt(Qm, {
        key: 1,
        "cms-data": w.value,
        "allow-dynamic-content-interaction": S.value
      }, null, 8, ["cms-data", "allow-dynamic-content-interaction"])) : fe("", !0),
      i.value === "manage" ? (H(), q(Ue, { key: 2 }, [
        ct(Z(Md, {
          ref_key: "cmsRef",
          ref: l,
          locale: n.locale,
          page: n.page,
          "parts-common": n.partsCommon,
          "parts-individual": n.partsIndividual,
          "images-common": n.imagesCommon,
          "images-individual": n.imagesIndividual,
          config: n.config,
          endpoints: n.endpoints
        }, null, 8, ["locale", "page", "parts-common", "parts-individual", "images-common", "images-individual", "config", "endpoints"]), [
          [yl, s.value === "edit"]
        ]),
        o.value && s.value === "parts" && w.value ? (H(), zt(xA, {
          key: 0,
          ref_key: "partsManagerRef",
          ref: a,
          "cms-data": w.value
        }, null, 8, ["cms-data"])) : fe("", !0),
        o.value && s.value === "parts" && !w.value ? (H(), q("div", n_, [...B[11] || (B[11] = [
          g("div", { class: "zcode-loading-message-text" }, "データを読み込み中...", -1)
        ])])) : fe("", !0),
        r.value && s.value === "images" && w.value ? (H(), zt(HA, {
          key: 2,
          onImageAdded: P,
          ref_key: "imagesManagerRef",
          ref: c,
          "cms-data": w.value
        }, null, 8, ["cms-data"])) : fe("", !0),
        r.value && s.value === "images" && !w.value ? (H(), q("div", o_, [...B[12] || (B[12] = [
          g("div", { class: "zcode-loading-message-text" }, "データを読み込み中...", -1)
        ])])) : fe("", !0),
        ct(Z(QA, {
          ref_key: "dataViewerRef",
          ref: d,
          "cms-data": w.value
        }, null, 8, ["cms-data"]), [
          [yl, s.value === "data" && w.value]
        ])
      ], 64)) : fe("", !0),
      (H(), zt(nr, { to: "body" }, [
        u.value ? (H(), zt(eg, {
          key: 0,
          "is-open": u.value,
          "view-mode": i.value,
          mode: "dev-tabs",
          onClose: B[6] || (B[6] = (oe) => u.value = !1)
        }, null, 8, ["is-open", "view-mode"])) : fe("", !0)
      ])),
      i.value === "manage" ? (H(), q("div", r_, [
        g("button", {
          onClick: U,
          class: "zcode-save-btn"
        }, [
          Z(z(Um), { size: 16 }),
          B[13] || (B[13] = g("span", null, "保存", -1))
        ])
      ])) : fe("", !0)
    ]));
  }
});
class i_ extends HTMLElement {
  constructor() {
    super();
    Jo(this, "app", null);
    Jo(this, "componentInstance", null);
    Jo(this, "_shadowRoot", null);
  }
  connectedCallback() {
    if (this.app)
      return;
    this.getAttribute("use-shadow-dom") !== "false" ? (this.setupShadowDOM(), window.addEventListener("zcode-dom-updated", this.handleDOMUpdated.bind(this))) : (this.setupLightDOM(), window.addEventListener("zcode-dom-updated", this.handleLightDOMUpdated.bind(this)));
  }
  setupLightDOM() {
    const n = this.getAttribute("page") || "[]", o = this.getAttribute("parts-common") || "[]", r = this.getAttribute("parts-individual") || "[]", i = this.getAttribute("images-common") || "[]", s = this.getAttribute("images-individual") || "[]";
    this.app = vl(zh, {
      locale: this.getAttribute("locale") || "ja",
      page: n,
      partsCommon: o,
      partsIndividual: r,
      imagesCommon: i,
      imagesIndividual: s,
      config: this.getAttribute("config") || "",
      endpoints: this.getAttribute("endpoints") || "",
      enablePartsManager: this.getAttribute("enable-parts-manager") !== "false",
      enableImagesManager: this.getAttribute("enable-images-manager") !== "false"
    }), this.componentInstance = this.app.mount(this), this.injectLightDOMCSS();
  }
  setupShadowDOM() {
    const n = this.shadowRoot, o = !!n;
    n ? (this._shadowRoot = n, this.clearScripts()) : (this._shadowRoot = this.attachShadow({ mode: "open" }), this.injectCSS());
    const r = this.getAttribute("page") || "[]", i = this.getAttribute("parts-common") || "[]", s = this.getAttribute("parts-individual") || "[]", l = this.getAttribute("images-common") || "[]", a = this.getAttribute("images-individual") || "[]";
    this.app = vl(zh, {
      locale: this.getAttribute("locale") || "ja",
      page: r,
      partsCommon: i,
      partsIndividual: s,
      imagesCommon: l,
      imagesIndividual: a,
      config: this.getAttribute("config") || "",
      endpoints: this.getAttribute("endpoints") || "",
      enablePartsManager: this.getAttribute("enable-parts-manager") !== "false",
      enableImagesManager: this.getAttribute("enable-images-manager") !== "false"
    }), this.componentInstance = this.app.mount(this._shadowRoot), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTimeout(() => {
          this.injectScript(o);
        }, 100);
      });
    });
  }
  injectCSS() {
    if (!this._shadowRoot) return;
    const n = document.createElement("style");
    n.textContent = Ny, this._shadowRoot.appendChild(n), this.querySelectorAll('[slot="css"]').forEach((r) => {
      const i = r.cloneNode(!0);
      i.removeAttribute("slot"), this._shadowRoot.appendChild(i), r.remove();
    });
  }
  injectLightDOMCSS() {
    this.querySelectorAll('[slot="css"]').forEach((o) => {
      const r = o.cloneNode(!0);
      r.removeAttribute("slot"), document.head.appendChild(r);
    });
  }
  clearScripts() {
    if (!this._shadowRoot) return;
    this._shadowRoot.querySelectorAll("script").forEach((o) => {
      o.remove();
    });
  }
  injectScript(n = !1) {
    if (!this._shadowRoot) return;
    const o = this.querySelectorAll('[slot="script"]'), r = Array.from(o), i = [], s = [];
    r.forEach((c) => {
      const d = c;
      if (!d.src) {
        console.warn(
          "Inline scripts are not allowed. Only external script files with src attribute are supported."
        );
        return;
      }
      d.src.includes("jquery") || d.src.includes("code.jquery.com") ? i.push(d) : s.push(d);
    });
    const l = (c) => {
      let d = c.src;
      if (n)
        try {
          const f = new URL(c.src, window.location.href);
          f.searchParams.set("_t", Date.now().toString()), d = f.toString();
        } catch {
          d = c.src + (c.src.includes("?") ? "&" : "?") + "_t=" + Date.now();
        }
      const u = document.createElement("script");
      return u.src = d, c.type && (u.type = c.type), c.async && (u.async = !0), c.defer && (u.defer = !0), c.integrity && (u.integrity = c.integrity), c.crossOrigin && (u.crossOrigin = c.crossOrigin), u.onerror = (f) => {
        console.error(`Failed to load script: ${c.src}`, f);
      }, u;
    }, a = () => {
      r.forEach((c) => {
        c.remove();
      });
    };
    if (i.length > 0) {
      let c = 0;
      const d = i.length;
      i.forEach((u) => {
        const f = l(u);
        f.onload = () => {
          c++, c === d && (Br(this._shadowRoot, n), requestAnimationFrame(() => {
            s.forEach((p) => {
              this._shadowRoot.appendChild(l(p));
            }), a();
          }));
        }, this._shadowRoot.appendChild(f);
      });
    } else
      Br(this._shadowRoot, n), s.forEach((c) => {
        this._shadowRoot.appendChild(l(c));
      }), a();
  }
  injectLightDOMScripts() {
    const n = this.querySelectorAll('[slot="script"]'), o = [], r = [];
    n.forEach((s) => {
      const l = s;
      if (!l.src) {
        console.warn(
          "Inline scripts are not allowed. Only external script files with src attribute are supported."
        );
        return;
      }
      l.src.includes("jquery") || l.src.includes("code.jquery.com") ? o.push(l) : r.push(l);
    });
    const i = (s) => {
      const l = document.createElement("script");
      return l.src = s.src, s.type && (l.type = s.type), s.async && (l.async = !0), s.defer && (l.defer = !0), s.integrity && (l.integrity = s.integrity), s.crossOrigin && (l.crossOrigin = s.crossOrigin), l.onerror = (a) => {
        console.error(`Failed to load script: ${s.src}`, a);
      }, l;
    };
    if (o.length > 0) {
      let s = 0;
      const l = o.length;
      o.forEach((a) => {
        const c = i(a);
        c.onload = () => {
          s++, s === l && requestAnimationFrame(() => {
            r.forEach((d) => {
              document.body.appendChild(i(d));
            });
          });
        }, document.body.appendChild(c);
      });
    } else
      r.forEach((s) => {
        document.body.appendChild(i(s));
      });
  }
  getData(n) {
    return this.componentInstance && this.componentInstance.getData ? this.componentInstance.getData(n) : null;
  }
  setData(n, o) {
    return this.componentInstance && this.componentInstance.setData ? this.componentInstance.setData(n, o) : !1;
  }
  get allowDynamicContentInteraction() {
    if (this.componentInstance) {
      const n = this.componentInstance.allowDynamicContentInteraction;
      if (n !== void 0)
        return n && typeof n == "object" && "value" in n ? n.value : n;
    }
    return !0;
  }
  set allowDynamicContentInteraction(n) {
    if (this.componentInstance) {
      const o = this.componentInstance.allowDynamicContentInteraction;
      o !== void 0 && (o && typeof o == "object" && "value" in o ? o.value = n : this.componentInstance.allowDynamicContentInteraction = n);
    }
  }
  disconnectedCallback() {
    if (this.app && (this.app.unmount(), this.app = null), this.componentInstance = null, this._shadowRoot) {
      if (this._shadowRoot.__zecEventListeners) {
        const n = this._shadowRoot.__zecEventListeners, o = this._shadowRoot;
        n.forEach((r) => {
          r.forEach((i) => {
            o.removeEventListener(i.eventName, i.handler, !0);
          });
        }), n.clear();
      }
      if (window.__zecShadowRoots) {
        const n = window.__zecShadowRoots, o = this._shadowRoot;
        for (const [r, i] of n.entries())
          i === o && n.delete(r);
      }
    }
    this._shadowRoot = null, window.removeEventListener("zcode-dom-updated", this.handleDOMUpdated.bind(this)), window.removeEventListener("zcode-dom-updated", this.handleLightDOMUpdated.bind(this));
  }
  handleDOMUpdated() {
    if (!this._shadowRoot || this.getAttribute("use-shadow-dom") !== "true")
      return;
    this._shadowRoot.__zecJQueryExtended && delete this._shadowRoot.__zecJQueryExtended;
    const n = this._shadowRoot.querySelector("script[data-zec-shadow-extension]");
    n && n.remove(), Br(this._shadowRoot, !0);
  }
  handleLightDOMUpdated() {
    this.getAttribute("use-shadow-dom") !== "true" && (this.__lightDOMScriptsLoaded || (this.injectLightDOMScripts(), this.__lightDOMScriptsLoaded = !0));
  }
  // 属性変更を監視
  static get observedAttributes() {
    return [
      "locale",
      "page",
      "parts-common",
      "parts-individual",
      "images-common",
      "images-individual",
      "config",
      "endpoints",
      "enable-parts-manager",
      "enable-images-manager",
      "use-shadow-dom"
    ];
  }
  attributeChangedCallback(n, o, r) {
    if (o !== r) {
      if (n === "use-shadow-dom") {
        this.app && (this.app.unmount(), this.app = null), this.componentInstance = null, this._shadowRoot && (this._shadowRoot.innerHTML = "", this._shadowRoot = null), this.connectedCallback();
        return;
      }
      this.app && (this.app.unmount(), this.app = null, this.componentInstance = null, this.connectedCallback());
    }
  }
}
customElements.get("zcode-editor") || customElements.define("zcode-editor", i_);
class js extends Error {
  constructor(e, n, o) {
    super(o), this.code = e, this.path = n, this.name = "RenderError";
  }
}
function c_(t, e = {}) {
  const { enableEditorAttributes: n = !1 } = e;
  if (!t)
    throw new js("PARSE_ERROR", "", "データが提供されていません");
  const o = t.parts || { common: [], individual: [] }, r = t.images || { common: [], individual: [] }, i = t.page || [];
  function s(a) {
    const c = [...o.common, ...o.individual];
    for (const d of c) {
      const u = d.parts.find((f) => f.id === a);
      if (u)
        return u;
    }
    return null;
  }
  function l(a, c = "", d = /* @__PURE__ */ new Set()) {
    if (d.has(c))
      throw new js("CIRCULAR_REFERENCE", c, `循環参照が検出されました: ${c}`);
    d.add(c);
    const u = a.part_id, f = s(u);
    if (!f)
      throw new js("PART_NOT_FOUND", c, `パーツが見つかりません: ${u}`);
    const p = Zd(
      f.body,
      a,
      c,
      s,
      (h, m) => l(h, m, d),
      n,
      r.common,
      r.individual
    );
    return n ? Ym(p, {
      "data-zcode-id": a.id,
      "data-zcode-path": c,
      "data-zcode-part": u
    }) : p;
  }
  return i.map((a, c) => {
    try {
      return l(a, `page.${c}`);
    } catch (d) {
      if (d instanceof js)
        return `<div class="zcode-error-message" data-error-code="${d.code}">${d.message}</div>`;
      throw d;
    }
  }).join("");
}
export {
  js as RenderError,
  Md as ZeroCodeCMS,
  zh as ZeroCodeEditor,
  Qm as ZeroCodePreview,
  c_ as renderToHtml
};
//# sourceMappingURL=zerocode.es.js.map
