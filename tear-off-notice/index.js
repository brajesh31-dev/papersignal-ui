// SPDX-License-Identifier: MIT
import {clamp,mounted,event,field} from '../shared/base.js';
import {mountPressScene} from '../shared/press-art.js';
import {tear} from './material.js';
export function mountMaterial(host){ mountPressScene(host,'tear',tear); }
export function registerTear(registry=globalThis.customElements,Base=globalThis.HTMLElement){
 if(!registry||!Base||registry.get('paper-tear'))return;
 class Tear extends Base {
  connectedCallback(){if(this[mounted])return;this[mounted]=true;const body=this.textContent.trim();this.textContent='';
    this.notice=field(this,'p','ps-perforated',body);this.live=field(this,'span','ps-sr');this.live.setAttribute('role','status');
    this.btn=field(this,'button','ps-btn','Tear off notice');this.btn.type='button';
    this.btn.addEventListener('click',()=>{const removed=this.toggleAttribute('data-torn');this.btn.textContent=removed?'Restore notice':'Tear off notice';
      this.notice.setAttribute('aria-hidden',String(removed));this.live.textContent=removed?'Notice dismissed':'Notice restored';event(this,'tear',{removed});});
  }
}
 registry.define('paper-tear',Tear);
}
registerTear();
