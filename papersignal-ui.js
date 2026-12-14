// SPDX-License-Identifier: MIT
import {registerStamp} from './stamp-toast/index.js';
import {registerFold} from './paper-fold/index.js';
import {registerPunch} from './punch-progress/index.js';
import {registerTear} from './tear-off-notice/index.js';
import {registerFlip} from './flip-status/index.js';
import {registerReceipt} from './receipt-panel/index.js';
export {clamp} from './shared/base.js';
export const components=['paper-stamp', 'paper-fold', 'paper-punch', 'paper-tear', 'paper-flip', 'paper-receipt'];
export function register(registry=globalThis.customElements,Base=globalThis.HTMLElement){
 registerStamp(registry,Base);
 registerFold(registry,Base);
 registerPunch(registry,Base);
 registerTear(registry,Base);
 registerFlip(registry,Base);
 registerReceipt(registry,Base);
}
register();
