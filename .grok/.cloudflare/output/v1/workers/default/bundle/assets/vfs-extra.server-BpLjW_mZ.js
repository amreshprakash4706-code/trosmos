import { randomBytes } from "node:crypto";
import { r as getSql } from "./db-CKlq0bnm.js";
import { n as fail } from "./errors-kkf-wnkX.js";
import { E as uniqueCandidate, S as safeName, T as uid, f as isDescendantPath, g as joinPath, h as isTextMime, m as isSystemPath, o as basename, p as isImageMime, v as normalizePath, y as parentPath } from "./core-Bo3BzTQ8.js";
import { copyNode, createFile, getNodeByPath, getTree, listDirectory, mkdirp, moveNode, permanentlyDelete, readFile, renameNode, restoreNode, trashNode, writeFile } from "./vfs.server-GS5vnjiA.js";
// src/lib/trosmos/conflict.ts
function pickConflictName(name, taken, action) {
	if (!taken.has(name)) return name;
	if (action === "skip") return null;
	if (action === "overwrite") return name;
	return uniqueCandidate(name, taken);
}
function emptyBulk() {
	return {
		ok: true,
		succeeded: [],
		failed: [],
		skipped: []
	};
}
function finishBulk(r) {
	r.ok = r.failed.length === 0;
	return r;
}
// node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]);
var fdeb = new u8([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]);
var clim = new u8([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]);
var freb = function(eb, start) {
	var b = new u16(31);
	for (var i = 0; i < 31; ++i) b[i] = start += 1 << eb[i - 1];
	var r = new i32(b[30]);
	for (var i = 1; i < 30; ++i) for (var j = b[i]; j < b[i + 1]; ++j) r[j] = j - b[i] << 5 | i;
	return {
		b,
		r
	};
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (var i = 0; i < 32768; ++i) {
	var x = (i & 43690) >> 1 | (i & 21845) << 1;
	x = (x & 52428) >> 2 | (x & 13107) << 2;
	x = (x & 61680) >> 4 | (x & 3855) << 4;
	rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var hMap = (function(cd, mb, r) {
	var s = cd.length;
	var i = 0;
	var l = new u16(mb);
	for (; i < s; ++i) if (cd[i]) ++l[cd[i] - 1];
	var le = new u16(mb);
	for (i = 1; i < mb; ++i) le[i] = le[i - 1] + l[i - 1] << 1;
	var co;
	if (r) {
		co = new u16(1 << mb);
		var rvb = 15 - mb;
		for (i = 0; i < s; ++i) if (cd[i]) {
			var sv = i << 4 | cd[i];
			var r_1 = mb - cd[i];
			var v = le[cd[i] - 1]++ << r_1;
			for (var m = v | (1 << r_1) - 1; v <= m; ++v) co[rev[v] >> rvb] = sv;
		}
	} else {
		co = new u16(s);
		for (i = 0; i < s; ++i) if (cd[i]) co[i] = rev[le[cd[i] - 1]++] >> 15 - cd[i];
	}
	return co;
});
var flt = new u8(288);
for (var i = 0; i < 144; ++i) flt[i] = 8;
for (var i = 144; i < 256; ++i) flt[i] = 9;
for (var i = 256; i < 280; ++i) flt[i] = 7;
for (var i = 280; i < 288; ++i) flt[i] = 8;
var fdt = new u8(32);
for (var i = 0; i < 32; ++i) fdt[i] = 5;
var flm = /*#__PURE__*/ hMap(flt, 9, 0);
var flrm = /*#__PURE__*/ hMap(flt, 9, 1);
var fdm = /*#__PURE__*/ hMap(fdt, 5, 0);
var fdrm = /*#__PURE__*/ hMap(fdt, 5, 1);
var max = function(a) {
	var m = a[0];
	for (var i = 1; i < a.length; ++i) if (a[i] > m) m = a[i];
	return m;
};
var bits = function(d, p, m) {
	var o = p / 8 | 0;
	return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
	var o = p / 8 | 0;
	return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
	return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
	if (s == null || s < 0) s = 0;
	if (e == null || e > v.length) e = v.length;
	return new u8(v.subarray(s, e));
};
var ec = [
	"unexpected EOF",
	"invalid block type",
	"invalid length/literal",
	"invalid distance",
	"stream finished",
	"no stream handler",
	,
	"no callback",
	"invalid UTF-8 data",
	"invalid extra field",
	"date not in range 1980-2099",
	"filename too long",
	"stream finishing",
	"invalid zip data",
	"comment too long"
];
var err = function(ind, msg, nt) {
	var e = new Error(msg || ec[ind]);
	e.code = ind;
	if (Error.captureStackTrace) Error.captureStackTrace(e, err);
	if (!nt) throw e;
	return e;
};
var inflt = function(dat, st, buf, dict) {
	var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
	var noBuf = !buf, fst = st.i;
	var resize = noBuf || fst != 2;
	var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
	if (!sl || final && !lm) return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
	if (noBuf) buf = new u8(sl * 3);
	var cbuf = function(l) {
		var bl = buf.length;
		if (l > bl) {
			var nbuf = new u8(Math.max(bl * 2, l));
			nbuf.set(buf);
			buf = nbuf;
		}
	};
	do {
		if (!lm) {
			final = bits(dat, pos, 1);
			var type = bits(dat, pos + 1, 3);
			pos += 3;
			if (!type) {
				var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
				if (t > sl) {
					if (fst) err(0);
					break;
				}
				if (resize) cbuf(bt + l);
				buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
				st.b = bt += l, st.p = pos = t * 8, st.f = final;
				continue;
			} else if (type == 1) lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
			else if (type == 2) {
				var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
				var tl = hLit + bits(dat, pos + 5, 31) + 1;
				pos += 14;
				var ldt = new u8(tl);
				var clt = new u8(19);
				for (var i = 0; i < hcLen; ++i) clt[clim[i]] = bits(dat, pos + i * 3, 7);
				pos += hcLen * 3;
				var clb = max(clt), clbmsk = (1 << clb) - 1;
				var clm = hMap(clt, clb, 1);
				for (var i = 0; i < tl;) {
					var r = clm[bits(dat, pos, clbmsk)];
					pos += r & 15;
					var s = r >> 4;
					if (s < 16) ldt[i++] = s;
					else {
						var c = 0, n = 0;
						if (s == 16) n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i - 1];
						else if (s == 17) n = 3 + bits(dat, pos, 7), pos += 3;
						else if (s == 18) n = 11 + bits(dat, pos, 127), pos += 7;
						while (n--) ldt[i++] = c;
					}
				}
				var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
				lbt = max(lt);
				dbt = max(dt);
				lm = hMap(lt, lbt, 1);
				dm = hMap(dt, dbt, 1);
			} else err(1);
			if (pos > tbts) {
				if (fst) err(0);
				break;
			}
		}
		if (resize) cbuf(bt + 131072);
		var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
		var lpos = pos;
		for (;; lpos = pos) {
			var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
			pos += c & 15;
			if (pos > tbts) {
				if (fst) err(0);
				break;
			}
			if (!c) err(2);
			if (sym < 256) buf[bt++] = sym;
			else if (sym == 256) {
				lpos = pos, lm = null;
				break;
			} else {
				var add = sym - 254;
				if (sym > 264) {
					var i = sym - 257, b = fleb[i];
					add = bits(dat, pos, (1 << b) - 1) + fl[i];
					pos += b;
				}
				var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
				if (!d) err(3);
				pos += d & 15;
				var dt = fd[dsym];
				if (dsym > 3) {
					var b = fdeb[dsym];
					dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
				}
				if (pos > tbts) {
					if (fst) err(0);
					break;
				}
				if (resize) cbuf(bt + 131072);
				var end = bt + add;
				if (bt < dt) {
					var shift = dl - dt, dend = Math.min(dt, end);
					if (shift + bt < 0) err(3);
					for (; bt < dend; ++bt) buf[bt] = dict[shift + bt];
				}
				for (; bt < end; ++bt) buf[bt] = buf[bt - dt];
			}
		}
		st.l = lm, st.p = lpos, st.b = bt, st.f = final;
		if (lm) final = 1, st.m = lbt, st.d = dm, st.n = dbt;
	} while (!final && (resize || bt < buf.length));
	return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var wbits = function(d, p, v) {
	v <<= p & 7;
	var o = p / 8 | 0;
	d[o] |= v;
	d[o + 1] |= v >> 8;
};
var wbits16 = function(d, p, v) {
	v <<= p & 7;
	var o = p / 8 | 0;
	d[o] |= v;
	d[o + 1] |= v >> 8;
	d[o + 2] |= v >> 16;
};
var hTree = function(d, mb) {
	var t = [];
	for (var i = 0; i < d.length; ++i) if (d[i]) t.push({
		s: i,
		f: d[i]
	});
	var s = t.length;
	var t2 = t.slice();
	if (s <= 1) {
		var c = s && t[0].s;
		var v = new u8(c + 1);
		v[c] = 1;
		return {
			t: v,
			l: 1
		};
	}
	t.sort(function(a, b) {
		return a.f - b.f;
	});
	t.push({
		s: -1,
		f: 25001
	});
	var l = t[0], r = t[1], i0 = 0, i1 = 1, i2 = 2;
	t[0] = {
		s: -1,
		f: l.f + r.f,
		l,
		r
	};
	while (i1 != s - 1) {
		l = t[t[i0].f < t[i2].f ? i0++ : i2++];
		r = t[i0 != i1 && t[i0].f < t[i2].f ? i0++ : i2++];
		t[i1++] = {
			s: -1,
			f: l.f + r.f,
			l,
			r
		};
	}
	var maxSym = t2[0].s;
	for (var i = 1; i < s; ++i) if (t2[i].s > maxSym) maxSym = t2[i].s;
	var tr = new u16(maxSym + 1);
	var mbt = ln(t[i1 - 1], tr, 0);
	if (mbt > mb) {
		var i = 0, dt = 0;
		var lft = mbt - mb, cst = 1 << lft;
		t2.sort(function(a, b) {
			return tr[b.s] - tr[a.s] || a.f - b.f;
		});
		for (; i < s; ++i) {
			var i2_1 = t2[i].s;
			if (tr[i2_1] > mb) {
				dt += cst - (1 << mbt - tr[i2_1]);
				tr[i2_1] = mb;
			} else break;
		}
		dt >>= lft;
		while (dt > 0) {
			var i2_2 = t2[i].s;
			if (tr[i2_2] < mb) dt -= 1 << mb - tr[i2_2]++ - 1;
			else ++i;
		}
		for (; i >= 0 && dt; --i) {
			var i2_3 = t2[i].s;
			if (tr[i2_3] == mb) {
				--tr[i2_3];
				++dt;
			}
		}
		mbt = mb;
	}
	return {
		t: new u8(tr),
		l: mbt
	};
};
var ln = function(n, l, d) {
	return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function(c) {
	var s = c.length;
	while (s && !c[--s]);
	var cl = new u16(++s);
	var cli = 0, cln = c[0], cls = 1;
	var w = function(v) {
		cl[cli++] = v;
	};
	for (var i = 1; i <= s; ++i) if (c[i] == cln && i != s) ++cls;
	else {
		if (!cln && cls > 2) {
			for (; cls > 138; cls -= 138) w(32754);
			if (cls > 2) {
				w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
				cls = 0;
			}
		} else if (cls > 3) {
			w(cln), --cls;
			for (; cls > 6; cls -= 6) w(8304);
			if (cls > 2) w(cls - 3 << 5 | 8208), cls = 0;
		}
		while (cls--) w(cln);
		cls = 1;
		cln = c[i];
	}
	return {
		c: cl.subarray(0, cli),
		n: s
	};
};
var clen = function(cf, cl) {
	var l = 0;
	for (var i = 0; i < cl.length; ++i) l += cf[i] * cl[i];
	return l;
};
var wfblk = function(out, pos, dat) {
	var s = dat.length;
	var o = shft(pos + 2);
	out[o] = s;
	out[o + 1] = s >> 8;
	out[o + 2] = out[o] ^ 255;
	out[o + 3] = out[o + 1] ^ 255;
	for (var i = 0; i < s; ++i) out[o + i + 4] = dat[i];
	return (o + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
	wbits(out, p++, final);
	++lf[256];
	var _a = hTree(lf, 15), dlt = _a.t, mlb = _a.l;
	var _b = hTree(df, 15), ddt = _b.t, mdb = _b.l;
	var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
	var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
	var lcfreq = new u16(19);
	for (var i = 0; i < lclt.length; ++i) ++lcfreq[lclt[i] & 31];
	for (var i = 0; i < lcdt.length; ++i) ++lcfreq[lcdt[i] & 31];
	var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
	var nlcc = 19;
	for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc);
	var flen = bl + 5 << 3;
	var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
	var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
	if (bs >= 0 && flen <= ftlen && flen <= dtlen) return wfblk(out, p, dat.subarray(bs, bs + bl));
	var lm, ll, dm, dl;
	wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
	if (dtlen < ftlen) {
		lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
		var llm = hMap(lct, mlcb, 0);
		wbits(out, p, nlc - 257);
		wbits(out, p + 5, ndc - 1);
		wbits(out, p + 10, nlcc - 4);
		p += 14;
		for (var i = 0; i < nlcc; ++i) wbits(out, p + 3 * i, lct[clim[i]]);
		p += 3 * nlcc;
		var lcts = [lclt, lcdt];
		for (var it = 0; it < 2; ++it) {
			var clct = lcts[it];
			for (var i = 0; i < clct.length; ++i) {
				var len = clct[i] & 31;
				wbits(out, p, llm[len]), p += lct[len];
				if (len > 15) wbits(out, p, clct[i] >> 5 & 127), p += clct[i] >> 12;
			}
		}
	} else lm = flm, ll = flt, dm = fdm, dl = fdt;
	for (var i = 0; i < li; ++i) {
		var sym = syms[i];
		if (sym > 255) {
			var len = sym >> 18 & 31;
			wbits16(out, p, lm[len + 257]), p += ll[len + 257];
			if (len > 7) wbits(out, p, sym >> 23 & 31), p += fleb[len];
			var dst = sym & 31;
			wbits16(out, p, dm[dst]), p += dl[dst];
			if (dst > 3) wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
		} else wbits16(out, p, lm[sym]), p += ll[sym];
	}
	wbits16(out, p, lm[256]);
	return p + ll[256];
};
var deo = /*#__PURE__*/ new i32([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]);
var et = /*#__PURE__*/ new u8(0);
var dflt = function(dat, lvl, plvl, pre, post, st) {
	var s = st.z == null ? dat.length : st.z;
	var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
	var w = o.subarray(pre, o.length - post);
	var lst = st.l;
	var pos = (st.r || 0) & 7, wi = st.w || 0;
	if (lvl) {
		if (pos) w[0] = st.r >> 3;
		var opt = deo[lvl - 1];
		var n = opt >> 13, c = opt & 8191;
		var msk_1 = (1 << plvl) - 1;
		var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
		var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
		var hsh = function(i) {
			return (dat[i] ^ dat[i + 1] << bs1_1 ^ dat[i + 2] << bs2_1) & msk_1;
		};
		var syms = new i32(25e3);
		var lf = new u16(288), df = new u16(32);
		var lc_1 = 0, eb = 0, i = st.i || 0, li = 0, bs = wi;
		for (; i + 2 < s; ++i) {
			var hv = hsh(i);
			var imod = i & 32767, pimod = head[hv];
			prev[imod] = pimod;
			head[hv] = imod;
			if (wi <= i) {
				var rem = s - i;
				if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
					pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i - bs, pos);
					li = lc_1 = eb = 0, bs = i;
					for (var j = 0; j < 286; ++j) lf[j] = 0;
					for (var j = 0; j < 30; ++j) df[j] = 0;
				}
				var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
				if (rem > 2 && hv == hsh(i - dif)) {
					var maxn = Math.min(n, rem) - 1;
					var maxd = Math.min(32767, i);
					var ml = Math.min(258, rem);
					while (dif <= maxd && --ch_1 && imod != pimod) {
						if (dat[i + l] == dat[i + l - dif]) {
							var nl = 0;
							for (; nl < ml && dat[i + nl] == dat[i + nl - dif]; ++nl);
							if (nl > l) {
								l = nl, d = dif;
								if (nl > maxn) break;
								var mmd = Math.min(dif, nl - 2);
								var md = 0;
								for (var j = 0; j < mmd; ++j) {
									var ti = i - dif + j & 32767;
									var cd = ti - prev[ti] & 32767;
									if (cd > md) md = cd, pimod = ti;
								}
							}
						}
						imod = pimod, pimod = prev[imod];
						dif += imod - pimod & 32767;
					}
				}
				if (d) {
					syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
					var lin = revfl[l] & 31, din = revfd[d] & 31;
					eb += fleb[lin] + fdeb[din];
					++lf[257 + lin];
					++df[din];
					wi = i + l;
					++lc_1;
				} else {
					syms[li++] = dat[i];
					++lf[dat[i]];
				}
			}
		}
		for (i = Math.max(i, wi); i < s; ++i) {
			syms[li++] = dat[i];
			++lf[dat[i]];
		}
		pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i - bs, pos);
		if (!lst) {
			st.r = pos & 7 | w[pos / 8 | 0] << 3;
			pos -= 7;
			st.h = head, st.p = prev, st.i = i;
		}
	} else {
		var z = Math.max(s, wi + lst);
		for (var i = wi; i < z; i += 65535) {
			var e = i + 65535;
			if (e >= s) {
				w[pos / 8 | 0] = lst;
				e = s;
			}
			pos = wfblk(w, pos + 1, dat.subarray(i, e));
		}
		st.i = s;
	}
	return slc(o, 0, pre + shft(pos) + post);
};
var crct = /*#__PURE__*/ (function() {
	var t = /* @__PURE__ */ new Int32Array(256);
	for (var i = 0; i < 256; ++i) {
		var c = i, k = 9;
		while (--k) c = (c & 1 && -306674912) ^ c >>> 1;
		t[i] = c;
	}
	return t;
})();
var crc = function() {
	var c = -1;
	return {
		p: function(d) {
			var cr = c;
			for (var i = 0; i < d.length; ++i) cr = crct[cr & 255 ^ d[i]] ^ cr >>> 8;
			c = cr;
		},
		d: function() {
			return ~c;
		}
	};
};
var dopt = function(dat, opt, pre, post, st) {
	if (!st) {
		st = { l: 1 };
		if (opt.dictionary) {
			var dict = opt.dictionary.subarray(-32768);
			var newDat = new u8(dict.length + dat.length);
			newDat.set(dict);
			newDat.set(dat, dict.length);
			dat = newDat;
			st.w = dict.length;
		}
	}
	return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var mrg = function(a, b) {
	var o = {};
	for (var k in a) o[k] = a[k];
	for (var k in b) o[k] = b[k];
	return o;
};
var b2 = function(d, b) {
	return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
	return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
	return b4(d, b) + b4(d, b + 4) * 4294967296;
};
var wbytes = function(d, b, v) {
	for (; v; ++b) d[b] = v, v >>>= 8;
};
var wbytes8 = function(d, b, v) {
	for (; v; ++b) v -= d[b] = v % 256, v /= 256;
};
/**
* Compresses data with DEFLATE without any wrapper
* @param data The data to compress
* @param opts The compression options
* @returns The deflated version of the data
*/
function deflateSync(data, opts) {
	return dopt(data, opts || {}, 0, 0);
}
function inflateSync(data, opts) {
	return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var fltn = function(d, p, t, o) {
	for (var k in d) {
		var val = d[k], n = p + k, op = o;
		if (Array.isArray(val)) op = mrg(o, val[1]), val = val[0];
		if (ArrayBuffer.isView(val)) t[n] = [val, op];
		else {
			t[n += "/"] = [new u8(0), op];
			fltn(val, n, t, o);
		}
	}
};
var te = typeof TextEncoder != "undefined" && /*#__PURE__*/ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /*#__PURE__*/ new TextDecoder();
try {
	td.decode(et, { stream: true });
} catch (e) {}
var dutf8 = function(d) {
	for (var r = "", i = 0;;) {
		var c = d[i++];
		var eb = (c > 127) + (c > 223) + (c > 239);
		if (i + eb > d.length) return {
			s: r,
			r: slc(d, i - 1)
		};
		if (!eb) r += String.fromCharCode(c);
		else if (eb == 3) c = ((c & 15) << 18 | (d[i++] & 63) << 12 | (d[i++] & 63) << 6 | d[i++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
		else if (eb & 1) r += String.fromCharCode((c & 31) << 6 | d[i++] & 63);
		else r += String.fromCharCode((c & 15) << 12 | (d[i++] & 63) << 6 | d[i++] & 63);
	}
};
/**
* Converts a string into a Uint8Array for use with compression/decompression methods
* @param str The string to encode
* @param latin1 Whether or not to interpret the data as Latin-1. This should
*               not need to be true unless decoding a binary string.
* @returns The string encoded in UTF-8/Latin-1 binary
*/
function strToU8(str, latin1) {
	if (latin1) {
		var ar_1 = new u8(str.length);
		for (var i = 0; i < str.length; ++i) ar_1[i] = str.charCodeAt(i);
		return ar_1;
	}
	if (te) return te.encode(str);
	var l = str.length;
	var ar = new u8(str.length + (str.length >> 1));
	var ai = 0;
	var w = function(v) {
		ar[ai++] = v;
	};
	for (var i = 0; i < l; ++i) {
		if (ai + 5 > ar.length) {
			var n = new u8(ai + 8 + (l - i << 1));
			n.set(ar);
			ar = n;
		}
		var c = str.charCodeAt(i);
		if (c < 128 || latin1) w(c);
		else if (c < 2048) w(192 | c >> 6), w(128 | c & 63);
		else if (c > 55295 && c < 57344) c = 65536 + ((c & 1023) << 10) | str.charCodeAt(++i) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
		else w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
	}
	return slc(ar, 0, ai);
}
/**
* Converts a Uint8Array to a string
* @param dat The data to decode to string
* @param latin1 Whether or not to interpret the data as Latin-1. This should
*               not need to be true unless encoding to binary string.
* @returns The original UTF-8/Latin-1 string
*/
function strFromU8(dat, latin1) {
	if (latin1) {
		var r = "";
		for (var i = 0; i < dat.length; i += 16384) r += String.fromCharCode.apply(null, dat.subarray(i, i + 16384));
		return r;
	} else if (td) return td.decode(dat);
	else {
		var _a = dutf8(dat), s = _a.s, r = _a.r;
		if (r.length) err(8);
		return s;
	}
}
var slzh = function(d, b) {
	return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var dzs = function(d, u, c) {
	return u ? strFromU8(d) : c ? c(d) : strFromU8(d, true);
};
var rzd = function(e) {
	return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
};
var zh = function(d, b, c) {
	var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = dzs(d.subarray(b + 46, b + 46 + fnl), b2(d, b + 8) & 2048, c), es = b + 46 + fnl;
	var _a = z64hs(d, es, efl, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a[0], su = _a[1], off = _a[2];
	return [
		b2(d, b + 10),
		rzd(b4(d, b + 12)),
		sc,
		su,
		fn,
		es + efl + b2(d, b + 32),
		b4(d, b + 38),
		off
	];
};
var z64hs = function(d, b, l, sc, su, off) {
	var nsc = sc == 0xffffffff, nsu = su == 0xffffffff, noff = off == 0xffffffff, e = b + l;
	if (nsc + nsu + noff) {
		for (; b + 4 < e; b += 4 + b2(d, b + 2)) if (b2(d, b) == 1) return [
			nsc ? b8(d, b + 4 + 8 * nsu) : sc,
			nsu ? b8(d, b + 4) : su,
			noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
			1
		];
	}
	return [
		sc,
		su,
		off,
		0
	];
};
var exfl = function(ex) {
	var le = 0;
	if (ex) for (var k in ex) {
		var l = ex[k].length;
		le += l + 4;
	}
	if (le > 65535) err(9);
	return le;
};
var z64es = function(su, sc, lh) {
	return Math.max(su, sc, lh) > 0xffffffff ? lh < 0 ? 20 : 28 : 0;
};
var wzh = function(d, b, f, fn, u, c, ce, co) {
	var fl = fn.length, col = co && co.length;
	var ex = f.extra, su = f.size;
	if (ex && ex[1]) err(9);
	wbytes(d, b, ce >= 0 ? 33639248 : 67324752), b += 4;
	if (ce >= 0) d[b++] = 20, d[b++] = f.os;
	d[b] = 20, b += 2;
	d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
	d[b++] = f.compression, d[b++] = f.compression >> 8;
	var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
	if (y < 0 || y > 119) err(10);
	wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
	if (c >= 0) {
		var z64s = z64es(su, c, ce);
		if (z64s) {
			var z64e = new u8(z64s - 4);
			ex = mrg(ex || {}, { 1: z64e });
			wbytes8(z64e, 0, su);
			wbytes8(z64e, 8, c);
			if (ce >= 0) {
				wbytes8(z64e, 16, ce);
				ce = 0xffffffff;
			}
			su = c = 0xffffffff;
		}
		wbytes(d, b, f.crc);
		wbytes(d, b + 4, c);
		wbytes(d, b + 8, su);
	}
	wbytes(d, b + 12, fl);
	wbytes(d, b + 14, exfl(ex)), b += 16;
	if (ce >= 0) {
		wbytes(d, b, col);
		wbytes(d, b + 6, f.attrs);
		wbytes(d, b + 10, ce), b += 14;
	}
	d.set(fn, b);
	b += fl;
	for (var k in ex) {
		var exf = ex[k], l = exf.length;
		wbytes(d, b, +k);
		wbytes(d, b + 2, l);
		d.set(exf, b + 4), b += 4 + l;
	}
	if (col) d.set(co, b), b += col;
	return b;
};
var zfl = function(c, e) {
	return c > 65535 || e > 0xffffffff ? 98 : 22;
};
var wzf = function(o, b, p, c, d, e) {
	if (c > 65535 || e > 0xffffffff) {
		wbytes(o, b, 0x6064b50);
		o[b + 4] = 44;
		o[b + 12] = o[b + 14] = 45;
		wbytes8(o, b + 24, c);
		wbytes8(o, b + 32, c);
		wbytes8(o, b + 40, d);
		wbytes8(o, b + 48, e);
		wbytes(o, b + 56, 0x7064b50);
		wbytes8(o, b + 64, b + p);
		o[b + 72] = 1;
		c = 65535, d = e = 0xffffffff, b += 76;
	}
	wbytes(o, b, 0x6054b50);
	wbytes(o, b + 8, c);
	wbytes(o, b + 10, c);
	wbytes(o, b + 12, d);
	wbytes(o, b + 16, e);
};
/**
* Synchronously creates a ZIP file. Prefer using `zip` for better performance
* with more than one file.
* @param data The directory structure for the ZIP archive
* @param opts The main options, merged with per-file options
* @returns The generated ZIP archive
*/
function zipSync(data, opts) {
	if (!opts) opts = {};
	var r = Object.create(null);
	var files = [];
	fltn(data, "", r, opts);
	var o = 0;
	var tot = 0;
	for (var fn in r) {
		var _a = r[fn], file = _a[0], p = _a[1];
		var compression = p.level == 0 ? 0 : 8;
		var f = strToU8(fn), s = f.length;
		var com = p.comment, m = com && strToU8(com), ms = m ? m.length : 0;
		var exl = exfl(p.extra);
		if (s > 65535) err(11);
		if (ms > 65535) err(15);
		var d = compression ? deflateSync(file, p) : file, l = d.length;
		var c = crc();
		c.p(file);
		files.push(mrg(p, {
			size: file.length,
			crc: c.d(),
			c: d,
			f,
			m,
			u: s != fn.length || m && com.length != ms,
			o,
			compression
		}));
		var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
		tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms;
		o += linc;
	}
	var out = new u8(tot + zfl(files.length, o)), oe = o, cdl = tot - o;
	for (var i = 0; i < files.length; ++i) {
		var f = files[i];
		out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
		o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
	}
	wzf(out, o, 0, files.length, cdl, oe);
	return out;
}
/**
* Synchronously decompresses a ZIP archive. Prefer using `unzip` for better
* performance with more than one file.
* @param data The raw compressed ZIP file
* @param opts The ZIP extraction options
* @returns The decompressed files
*/
function unzipSync(data, opts) {
	var files = Object.create(null);
	var l = data.length;
	var e = l - 22;
	for (; b4(data, e) != 0x6054b50; --e) if (e < 0 || l - e > 65558) err(13);
	var c = b2(data, e + 8);
	var o = b4(data, e + 16);
	if (b4(data, e - 20) == 0x7064b50) {
		var ze = b8(data, e - 12);
		if (b4(data, ze) == 0x6064b50) {
			c = b4(data, ze + 32);
			o = b8(data, ze + 48);
		}
	}
	if (!c) return files;
	var fltr = opts && opts.filter;
	var fnd = opts && opts.filenameDecoder;
	for (var i = 0; i < c; ++i) {
		var _a = zh(data, o, fnd), c_1 = _a[0], mtm = _a[1], sc = _a[2], su = _a[3], fn = _a[4], no = _a[5], ea = _a[6], b = slzh(data, _a[7]);
		o = no;
		if (o > l || b + sc > l || c_1 == 8 && su > sc * 1032) err(13);
		if (!fltr || fltr({
			name: fn,
			compression: c_1,
			mtime: mtm,
			attrs: ea,
			size: sc,
			originalSize: su
		})) {
			if (!c_1) files[fn] = slc(data, b, b + sc);
			else if (c_1 == 8) files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
			else err(14, "unknown compression type " + c_1);
		}
	}
	return files;
}
function encodeZip(entries) {
	const tree = {};
	for (const e of entries) {
		const p = e.path.replace(/^\/+/, "");
		if (!p) continue;
		if (e.isDir) {
			tree[p.endsWith("/") ? p : p + "/"] = /* @__PURE__ */ new Uint8Array(0);
			continue;
		}
		tree[p] = typeof e.data === "string" ? strToU8(e.data) : e.data;
	}
	return zipSync(tree, { level: 6 });
}
function decodeZip(bytes, destRoot = "/Home/Downloads") {
	let unzipped;
	try {
		unzipped = unzipSync(bytes);
	} catch (err) {
		throw new Error(err instanceof Error ? err.message : "Invalid ZIP archive", { cause: err });
	}
	const entries = [];
	const skipped = [];
	let uncompressed = 0;
	const names = Object.keys(unzipped);
	if (names.length > 200) throw new Error(`Archive has too many entries (${names.length}; max 200)`);
	const dest = normalizePath(destRoot);
	for (const name of names) {
		const data = unzipped[name];
		const isDir = name.endsWith("/") || data.length === 0 && name.endsWith("/");
		const cleaned = name.replace(/\\/g, "/").replace(/^\/+/, "");
		if (!cleaned || cleaned.includes("\0")) {
			skipped.push({
				path: name,
				reason: "invalid name"
			});
			continue;
		}
		const parts = cleaned.split("/").filter((p) => p && p !== "." && p !== "..");
		if (parts.length !== cleaned.split("/").filter(Boolean).length) {
			skipped.push({
				path: name,
				reason: "path traversal"
			});
			continue;
		}
		const safe = parts.map(safeName).join("/");
		const full = joinPath(dest, safe);
		if (!isDescendantPath(dest, full) && full !== dest) {
			skipped.push({
				path: name,
				reason: "path traversal"
			});
			continue;
		}
		if (!isDir && data.length > 15e5) {
			skipped.push({
				path: name,
				reason: "entry too large"
			});
			continue;
		}
		uncompressed += data.length;
		if (uncompressed > 2e7) throw new Error("Archive uncompressed size exceeds safety limit");
		entries.push({
			path: full,
			content: data,
			isDir: Boolean(isDir || name.endsWith("/"))
		});
	}
	return {
		entries,
		skipped,
		uncompressed
	};
}
function bytesToBase64(bytes) {
	if (typeof Buffer !== "undefined") return Buffer.from(bytes).toString("base64");
	let bin = "";
	for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
	return btoa(bin);
}
function base64ToBytes(b64) {
	const clean = b64.replace(/\s/g, "");
	if (typeof Buffer !== "undefined") return new Uint8Array(Buffer.from(clean, "base64"));
	const bin = atob(clean);
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
	return out;
}
function utf8FromBytes(bytes) {
	return strFromU8(bytes);
}
// src/lib/trosmos/vfs-extra.server.ts
async function takenNames(userId, dest) {
	const items = await listDirectory(userId, dest);
	return new Set(items.map((n) => n.name));
}
async function applyConflict(userId, dest, name, action) {
	const taken = await takenNames(userId, dest);
	const next = pickConflictName(name, taken, action);
	if (next == null) return {
		name: null,
		overwrite: false
	};
	return {
		name: next,
		overwrite: action === "overwrite" && taken.has(name)
	};
}
async function bulkTrash(userId, paths) {
	const r = emptyBulk();
	for (const path of paths) try {
		await trashNode(userId, path);
		r.succeeded.push({ path: normalizePath(path) });
	} catch (err) {
		r.failed.push({
			path,
			error: err instanceof Error ? err.message : "Failed"
		});
	}
	return finishBulk(r);
}
async function bulkRestore(userId, paths) {
	const r = emptyBulk();
	for (const path of paths) try {
		r.succeeded.push(await restoreNode(userId, path));
	} catch (err) {
		r.failed.push({
			path,
			error: err instanceof Error ? err.message : "Failed"
		});
	}
	return finishBulk(r);
}
async function bulkDelete(userId, paths) {
	const r = emptyBulk();
	for (const path of paths) try {
		await permanentlyDelete(userId, path);
		r.succeeded.push({ path: normalizePath(path) });
	} catch (err) {
		r.failed.push({
			path,
			error: err instanceof Error ? err.message : "Failed"
		});
	}
	return finishBulk(r);
}
async function bulkMove(userId, paths, destination, onConflict = "rename") {
	const r = emptyBulk();
	const dest = normalizePath(destination);
	for (const path of paths) {
		const p = normalizePath(path);
		try {
			if (isSystemPath(p)) {
				r.failed.push({
					path: p,
					error: "Cannot move system folders"
				});
				continue;
			}
			const node = await getNodeByPath(userId, p);
			if (!node) {
				r.failed.push({
					path: p,
					error: "Not found"
				});
				continue;
			}
			const { name, overwrite } = await applyConflict(userId, dest, node.name, onConflict);
			if (!name) {
				r.skipped.push(p);
				continue;
			}
			if (overwrite) {
				const existing = joinPath(dest, name);
				if (existing !== p) await permanentlyDelete(userId, existing);
			}
			let moved = await moveNode(userId, p, dest);
			if (moved.name !== name) moved = await renameNode(userId, moved.path, name);
			r.succeeded.push(moved);
		} catch (err) {
			r.failed.push({
				path: p,
				error: err instanceof Error ? err.message : "Failed"
			});
		}
	}
	return finishBulk(r);
}
async function bulkCopy(userId, paths, destination, onConflict = "rename") {
	const r = emptyBulk();
	const dest = normalizePath(destination);
	for (const path of paths) {
		const p = normalizePath(path);
		try {
			const node = await getNodeByPath(userId, p);
			if (!node) {
				r.failed.push({
					path: p,
					error: "Not found"
				});
				continue;
			}
			const { name, overwrite } = await applyConflict(userId, dest, node.name, onConflict);
			if (!name) {
				r.skipped.push(p);
				continue;
			}
			if (overwrite) {
				const existing = joinPath(dest, name);
				if (existing !== p) await permanentlyDelete(userId, existing);
			}
			r.succeeded.push(await copyNode(userId, p, dest, name));
		} catch (err) {
			r.failed.push({
				path: p,
				error: err instanceof Error ? err.message : "Failed"
			});
		}
	}
	return finishBulk(r);
}
function rowToShare(row) {
	return {
		id: row.id,
		token: row.token,
		path: row.path,
		title: row.title,
		expiresAt: row.expires_at ? String(row.expires_at) : null,
		revokedAt: row.revoked_at ? String(row.revoked_at) : null,
		accessCount: Number(row.access_count) || 0,
		createdAt: String(row.created_at)
	};
}
async function createShare(userId, path, opts = {}) {
	const p = normalizePath(path);
	const node = await getNodeByPath(userId, p);
	if (!node) fail(404, "Path not found");
	const sql = await getSql();
	const id = uid("shr");
	const token = randomBytes(18).toString("base64url");
	await sql.query(`insert into share_grants (id, user_id, token, path, title, expires_at, created_at)
     values ($1,$2,$3,$4,$5,$6,now())`, [
		id,
		userId,
		token,
		p,
		opts.title || node.name,
		opts.expiresAt || null
	]);
	return rowToShare((await sql.query(`select id, token, path, title, expires_at, revoked_at, access_count, created_at
       from share_grants where id = $1 and user_id = $2`, [id, userId]))[0]);
}
async function listShares(userId) {
	return (await (await getSql()).query(`select id, token, path, title, expires_at, revoked_at, access_count, created_at
       from share_grants where user_id = $1 order by created_at desc`, [userId])).map(rowToShare);
}
async function revokeShare(userId, id) {
	const sql = await getSql();
	if (!(await sql.query(`select id from share_grants where id = $1 and user_id = $2`, [id, userId]))[0]) fail(404, "Share not found");
	await sql.query(`update share_grants set revoked_at = now() where id = $1 and user_id = $2`, [id, userId]);
	return { ok: true };
}
async function resolveShare(userId, token) {
	const sql = await getSql();
	const row = (await sql.query(`select * from share_grants where token = $1 limit 1`, [token]))[0];
	if (!row) fail(404, "Share not found");
	if (row.revoked_at) fail(403, "This share has been revoked");
	if (row.expires_at && new Date(row.expires_at).getTime() < Date.now()) fail(403, "This share has expired");
	const ownerId = row.user_id;
	const readOnly = ownerId !== userId;
	await sql.query(`update share_grants set access_count = access_count + 1, last_accessed_at = now() where id = $1`, [row.id]);
	const node = await getNodeByPath(ownerId, row.path);
	if (!node) fail(404, "Shared path is no longer available");
	if (node.isDir) {
		const items = await listDirectory(ownerId, row.path);
		return {
			grant: rowToShare(row),
			node,
			items,
			file: null,
			readOnly
		};
	}
	const file = await readFile(ownerId, row.path);
	return {
		grant: rowToShare(row),
		node,
		items: [],
		file,
		readOnly
	};
}
async function listComments(userId, path) {
	const sql = await getSql();
	const p = normalizePath(path);
	return (await sql.query(`select id, path, body, created_at, updated_at from file_comments
      where user_id = $1 and path = $2 order by created_at asc`, [userId, p])).map((r) => ({
		id: r.id,
		path: r.path,
		body: r.body,
		createdAt: String(r.created_at),
		updatedAt: String(r.updated_at)
	}));
}
async function addComment(userId, path, body) {
	const p = normalizePath(path);
	if (!await getNodeByPath(userId, p)) fail(404, "File not found");
	const text = String(body || "").trim().slice(0, 4e3);
	if (!text) fail(400, "Comment required");
	const sql = await getSql();
	const id = uid("cmt");
	await sql.query(`insert into file_comments (id, user_id, path, body, created_at, updated_at) values ($1,$2,$3,$4,now(),now())`, [
		id,
		userId,
		p,
		text
	]);
	return (await listComments(userId, p)).find((c) => c.id === id);
}
async function deleteComment(userId, id) {
	await (await getSql()).query(`delete from file_comments where id = $1 and user_id = $2`, [id, userId]);
	return { ok: true };
}
async function setTags(userId, path, tags) {
	const p = normalizePath(path);
	if (!await getNodeByPath(userId, p)) fail(404, "Not found");
	const clean = [...new Set(tags.map((t) => String(t).trim().toLowerCase().slice(0, 32)).filter(Boolean))].slice(0, 16);
	const sql = await getSql();
	await sql.query(`delete from file_tags where user_id = $1 and path = $2`, [userId, p]);
	for (const tag of clean) await sql.query(`insert into file_tags (user_id, path, tag, created_at) values ($1,$2,$3,now())`, [
		userId,
		p,
		tag
	]);
	return {
		path: p,
		tags: clean
	};
}
async function listTags(userId, path) {
	const sql = await getSql();
	if (path) return (await sql.query(`select tag from file_tags where user_id = $1 and path = $2 order by tag`, [userId, normalizePath(path)])).map((r) => r.tag);
	return (await sql.query(`select tag, count(*) as c from file_tags where user_id = $1 group by tag order by c desc, tag`, [userId])).map((r) => ({
		tag: r.tag,
		count: Number(r.c) || 0
	}));
}
async function filesByTag(userId, tag) {
	const rows = await (await getSql()).query(`select path from file_tags where user_id = $1 and tag = $2 order by path`, [userId, tag.trim().toLowerCase()]);
	const out = [];
	for (const r of rows) {
		const n = await getNodeByPath(userId, r.path);
		if (n) out.push(n);
	}
	return out;
}
async function thumbnailFor(userId, path) {
	const file = await readFile(userId, path);
	if (!isImageMime(file.mimeType, file.name)) fail(400, "Not an image");
	const mime = file.mimeType || "image/png";
	if (file.encoding === "base64") return {
		path: file.path,
		mimeType: mime,
		dataUrl: `data:${mime};base64,${file.content}`,
		size: file.size
	};
	if (mime === "image/svg+xml" || file.name.endsWith(".svg")) return {
		path: file.path,
		mimeType: mime,
		dataUrl: `data:image/svg+xml,${encodeURIComponent(file.content)}`,
		size: file.size
	};
	fail(400, "Unsupported image encoding");
}
async function createZipArchive(userId, paths, destParent, name, onProgress) {
	const parent = normalizePath(destParent || "/Home/Documents");
	const zipName = safeName(name.endsWith(".zip") ? name : `${name}.zip`);
	const entries = [];
	const files = [];
	for (const raw of paths) {
		const p = normalizePath(raw);
		const node = await getNodeByPath(userId, p);
		if (!node) continue;
		if (node.isDir) {
			const tree = await getTree(userId, p);
			const rootParent = parentPath(p) || "/";
			const prefix = rootParent === "/" ? "" : rootParent;
			for (const n of tree) {
				const rel = prefix ? n.path.slice(prefix.length).replace(/^\//, "") : n.path.replace(/^\//, "");
				if (n.isDir) entries.push({
					path: rel || n.name,
					data: /* @__PURE__ */ new Uint8Array(0),
					isDir: true
				});
				else files.push({
					path: n.path,
					rel: rel || n.name
				});
			}
		} else files.push({
			path: p,
			rel: node.name
		});
	}
	let i = 0;
	for (const fp of files) {
		const file = await readFile(userId, fp.path);
		const data = file.encoding === "base64" ? base64ToBytes(file.content) : new TextEncoder().encode(file.content);
		entries.push({
			path: fp.rel,
			data
		});
		i += 1;
		if (onProgress) await onProgress(i / Math.max(1, files.length));
	}
	const bytes = encodeZip(entries);
	if (bytes.length > 15e5) fail(413, "Archive exceeds maximum file size");
	return await createFile(userId, parent, zipName, bytesToBase64(bytes), "base64");
}
async function extractZipArchive(userId, zipPath, destParent, onProgress) {
	const dest = normalizePath(destParent || "/Home/Downloads");
	await mkdirp(userId, dest);
	const file = await readFile(userId, zipPath);
	if (file.encoding !== "base64" && file.mimeType !== "application/zip") fail(400, "Not a zip archive");
	const { entries, skipped } = decodeZip(file.encoding === "base64" ? base64ToBytes(file.content) : new TextEncoder().encode(file.content), dest);
	const created = [];
	let i = 0;
	for (const e of entries) {
		const parent = parentPath(e.path) || dest;
		await mkdirp(userId, parent);
		if (e.isDir) try {
			await mkdirp(userId, e.path);
		} catch {}
		else {
			const name = basename(e.path);
			const textish = isTextMime(null, name);
			const existing = await getNodeByPath(userId, e.path);
			const content = textish ? utf8FromBytes(e.content) : bytesToBase64(e.content);
			const enc = textish ? "utf8" : "base64";
			if (existing && !existing.isDir) await writeFile(userId, e.path, content, enc);
			else if (!existing) created.push(await createFile(userId, parent, name, content, enc));
		}
		i += 1;
		if (onProgress) await onProgress(i / Math.max(1, entries.length));
	}
	return {
		created: created.length,
		skipped,
		dest
	};
}
async function listZipEntries(userId, zipPath) {
	const file = await readFile(userId, zipPath);
	const { entries, skipped, uncompressed } = decodeZip(file.encoding === "base64" ? base64ToBytes(file.content) : new TextEncoder().encode(file.content), "/inspect");
	return {
		path: file.path,
		name: file.name,
		size: file.size,
		uncompressed,
		entries: entries.map((e) => ({
			path: e.path.replace(/^\/inspect\/?/, ""),
			isDir: e.isDir,
			size: e.content.length
		})),
		skipped
	};
}
async function bulkTag(userId, paths, tags) {
	const r = emptyBulk();
	for (const path of paths) try {
		const out = await setTags(userId, path, tags);
		r.succeeded.push(out);
	} catch (err) {
		r.failed.push({
			path,
			error: err instanceof Error ? err.message : "Failed"
		});
	}
	return finishBulk(r);
}
export { addComment, bulkCopy, bulkDelete, bulkMove, bulkRestore, bulkTag, bulkTrash, createShare, createZipArchive, deleteComment, extractZipArchive, filesByTag, listComments, listShares, listTags, listZipEntries, resolveShare, revokeShare, setTags, thumbnailFor };

//# sourceMappingURL=vfs-extra.server-BpLjW_mZ.js.map