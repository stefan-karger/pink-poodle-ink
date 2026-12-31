import { createApi } from '../index.js';
import { PeekRenderer as peek } from '../renderers/peek.js';
window.PinkPoodle = createApi({ peek });
