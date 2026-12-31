import { createApi } from '../index.js';
import { WidgetRenderer as widget } from '../renderers/widget.js';
import { PeekRenderer as peek } from '../renderers/peek.js';
import { ClippyRenderer as clippy } from '../renderers/clippy.js';
window.PinkPoodle = createApi({ widget, peek, clippy });
