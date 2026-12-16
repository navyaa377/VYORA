// jsdom has no matchMedia; motion checks it for reduced-motion.
window.matchMedia = window.matchMedia || ((q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));

import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
afterEach(cleanup); // unmount between tests (vitest has no globals by default)
