import type { Ref } from 'react';
import type { LogFn } from '../../hooks/useStackConsole';

/** Every demo receives a logger already tied to its layer, and may expose
 *  a small handle so the "send a request" run can drive it. */
export interface DemoProps<Handle> {
    log: LogFn;
    ref?: Ref<Handle>;
}
