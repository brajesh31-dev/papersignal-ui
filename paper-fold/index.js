// SPDX-License-Identifier: MIT
import {clamp,mounted,event,field} from '../shared/base.js';
import {mountPressScene} from '../shared/press-art.js';
import {fold} from './material.js';
export function mountMaterial(host){ mountPressScene(host,'fold',fold); }
export function registerFold(registry=globalThis.customElements,Base=globalThis.HTMLElement){
 if(!registry||!Base||registry.get('paper-fold'))return;
 class Fold extends Base {
  connectedCallback(){if(this[mounted])return;this[mounted]=true;const body=this.textContent.trim();this.textContent='';
    const panel=field(this,'details','ps-fold');field(panel,'summary','',this.getAttribute('label')||'Open notes');
    field(panel,'p','ps-fold-paper',body);panel.addEventListener('toggle',()=>event(this,'fold',{open:panel.open}));
  }
}
 registry.define('paper-fold',Fold);
}
registerFold();
