import { n as createFileRoute, t as lazyRouteComponent } from "./lazyRouteComponent-C2uNwoII.js";
// src/routes/share/$token.tsx
var $$splitComponentImporter = () => import("./_token-CS3LKpKR.js");
var Route = createFileRoute("/share/$token")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
/**
* Landing page for a Files share link (`/share/<token>`).
* Resolving a share requires sign-in (the token alone never exposes data
* to anonymous visitors); signed-out visitors get the normal sign-in
* screen here and the share resolves in place once they are in.
* File bodies render through the same safe classification as the Viewer —
* shared HTML/SVG is shown as source, never executed.
*/
export { Route as t };

//# sourceMappingURL=_token-BHuUzcS-.js.map