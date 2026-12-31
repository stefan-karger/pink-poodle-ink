import { createApi } from '../index.js';
import { ClippyRenderer as clippy } from '../renderers/clippy.js';
window.PinkPoodle = createApi({ clippy });
