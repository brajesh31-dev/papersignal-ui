// SPDX-License-Identifier: MIT
import {clamp,mounted,event,field} from '../shared/base.js';
import {mountPressScene} from '../shared/press-art.js';
import {receipt} from './material.js';
export function mountMaterial(host){ mountPressScene(host,'receipt',receipt); }
export function registerReceipt(registry=globalThis.customElements,Base=globalThis.HTMLElement){
 if(!registry||!Base||registry.get('paper-receipt'))return;
 class Receipt extends Base {
  connectedCallback(){if(this[mounted])return;this[mounted]=true;
    this.control=field(this,'button','ps-btn','Print next line');this.control.type='button';
    this.list=field(this,'ol','ps-receipt');this.list.hidden=true;this.live=field(this,'span','ps-sr');this.live.setAttribute('role','status');
    this.lines=(this.getAttribute('lines')||'Order received|Paper stock prepared|Dispatch ready').split('|').map(v=>v.trim()).filter(Boolean).slice(0,12);
    this.control.addEventListener('click',()=>{if(this.list.children.length===this.lines.length){this.list.replaceChildren();this.list.hidden=true;this.control.textContent='Print next line';this.live.textContent='Receipt reset';event(this,'receipt',{count:0,done:false});return;}
      const line=this.lines[this.list.children.length];field(this.list,'li','',line);this.list.hidden=false;
      const count=this.list.children.length,done=count===this.lines.length;this.control.textContent=done?'Reset receipt':'Print next line';this.live.textContent=line;
      event(this,'receipt',{count,done});});
  }
}
 registry.define('paper-receipt',Receipt);
}
registerReceipt();
