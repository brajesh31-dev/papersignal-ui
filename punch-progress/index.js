// SPDX-License-Identifier: MIT
import {clamp,mounted,event,field} from '../shared/base.js';
import {mountPressScene} from '../shared/press-art.js';
import {punch} from './material.js';
export function mountMaterial(host){ mountPressScene(host,'punch',punch); }
export function registerPunch(registry=globalThis.customElements,Base=globalThis.HTMLElement){
 if(!registry||!Base||registry.get('paper-punch'))return;
 class Punch extends Base {
  connectedCallback(){if(this[mounted])return;this[mounted]=true;
    const label=field(this,'label','ps-range');field(label,'span','',this.getAttribute('label')||'Progress');
    this.range=field(label,'input');this.range.type='range';this.range.min=0;this.range.max=5;this.range.value=0;
    this.holes=field(this,'div','ps-holes');this.holes.setAttribute('aria-hidden','true');
    this.marks=Array.from({length:5},()=>field(this.holes,'i'));
    this.output=field(this,'output');this.range.addEventListener('input',()=>this.setValue(this.range.value));this.setValue(this.getAttribute('value')||0,false);
  }
  setValue(n,notify=true){if(!this.range)return;const value=clamp(Math.round(Number(n)||0),0,5);this.range.value=value;
    this.marks.forEach((m,i)=>m.toggleAttribute('data-punched',i<value));this.output.value=value+' of 5';
    if(notify)event(this,'punch',{value});}
}
 registry.define('paper-punch',Punch);
}
registerPunch();
