// SPDX-License-Identifier: MIT
import {clamp,mounted,event,field} from '../shared/base.js';
export function registerStamp(registry=globalThis.customElements,Base=globalThis.HTMLElement){
 if(!registry||!Base||registry.get('paper-stamp'))return;
 class Stamp extends Base {
  connectedCallback(){
    if(this[mounted])return;this[mounted]=true;
    this.status=field(this,'span','ps-sr');this.status.setAttribute('role','status');
    this.sheet=field(this,'div','ps-slip');this.sheet.setAttribute('aria-hidden','true');
    field(this.sheet,'span','','Dispatch confirmation');this.ink=field(this.sheet,'strong','ps-ink','Saved');
    const btn=field(this,'button','ps-btn',this.getAttribute('action')||'Save draft');btn.type='button';
    btn.addEventListener('click',()=>this.stamp(this.getAttribute('message')||'Saved'));
  }
  stamp(message='Saved'){
    if(!this.sheet)return;this.ink.textContent=message;this.status.textContent=message;
    this.removeAttribute('data-stamped');void this.offsetWidth;this.setAttribute('data-stamped','');
    event(this,'stamp',{message});
  }
}
 registry.define('paper-stamp',Stamp);
}
registerStamp();
