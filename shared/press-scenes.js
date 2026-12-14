import {mountMaterial as mountFold} from '../paper-fold/index.js';
import {mountMaterial as mountPunch} from '../punch-progress/index.js';
import {mountMaterial as mountTear} from '../tear-off-notice/index.js';
import {mountMaterial as mountFlip} from '../flip-status/index.js';
import {mountMaterial as mountReceipt} from '../receipt-panel/index.js';
export {dragOutcome,springStep} from './press-art.js';
export function mountPressScenes(root=document){
for(const node of root.querySelectorAll('paper-fold')) mountFold(node);
for(const node of root.querySelectorAll('paper-punch')) mountPunch(node);
for(const node of root.querySelectorAll('paper-tear')) mountTear(node);
for(const node of root.querySelectorAll('paper-flip')) mountFlip(node);
for(const node of root.querySelectorAll('paper-receipt')) mountReceipt(node);
}
