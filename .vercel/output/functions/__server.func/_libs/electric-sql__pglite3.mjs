import * as o from "fs";
import * as r from "path";
import { I, Le, u } from "./electric-sql__pglite.mjs";
// node_modules/@electric-sql/pglite/dist/fs/nodefs.js
u();
var m = class extends Le {
	constructor(t) {
		super(t), this.rootDir = r.resolve(t), o.existsSync(r.join(this.rootDir)) || o.mkdirSync(this.rootDir);
	}
	async init(t, e) {
		return this.pg = t, { emscriptenOpts: {
			...e,
			preRun: [...e.preRun || [], (s) => {
				let c = s.NODEFS;
				s.FS.mkdirTree(I), s.FS.mount(c, { root: this.rootDir }, I);
			}]
		} };
	}
	async closeFs() {
		this.pg.Module.FS.quit();
	}
};
export { m as NodeFS };
