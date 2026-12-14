// SPDX-License-Identifier: MIT
import {clamp,mounted,event,field} from '../shared/base.js';
import {mountPressScene} from '../shared/press-art.js';
import {flip} from './material.js';
export function mountMaterial(host){ mountPressScene(host,'flip',flip); }
export function registerFlip(registry=globalThis.customElements,Base=globalThis.HTMLElement){
 if(!registry||!Base||registry.get('paper-flip'))return;
 class Flip extends Base {
  connectedCallback(){if(this[mounted])return;this[mounted]=true;
    this.btn=field(this,'button','ps-flip');this.btn.type='button';this.btn.setAttribute('aria-label',this.getAttribute('label')||'Mark ready');this.btn.setAttribute('aria-pressed','false');
    field(this.btn,'span','ps-face ps-front','Queued');field(this.btn,'span','ps-face ps-back','Ready');
    for(const el of this.btn.children)el.setAttribute('aria-hidden','true');
    this.btn.addEventListener('click',()=>{const ready=this.toggleAttribute('data-ready');this.btn.setAttribute('aria-pressed',String(ready));event(this,'flip',{ready});});
  }
}
 registry.define('paper-flip',Flip);
}
registerFlip();
