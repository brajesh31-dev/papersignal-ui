// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const mounted = Symbol();
const event = (el, name, detail={}) => el.dispatchEvent(new CustomEvent('paper:'+name,{detail,bubbles:true,composed:true}));
function field(parent,tag,cls,label) {
  const el=document.createElement(tag); if(cls) el.className=cls;
  if(label!==undefined) el.textContent=label;
  parent.append(el);return el;
}
export const components = ['paper-stamp','paper-fold','paper-punch','paper-tear','paper-flip','paper-receipt'];
export function register(registry=globalThis.customElements, Base=globalThis.HTMLElement) {
  if(!registry || !Base) return;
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
  class Fold extends Base {
    connectedCallback(){if(this[mounted])return;this[mounted]=true;const body=this.textContent.trim();this.textContent='';
      const panel=field(this,'details','ps-fold');field(panel,'summary','',this.getAttribute('label')||'Open notes');
      field(panel,'p','ps-fold-paper',body);panel.addEventListener('toggle',()=>event(this,'fold',{open:panel.open}));
    }
  }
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
  class Tear extends Base {
    connectedCallback(){if(this[mounted])return;this[mounted]=true;const body=this.textContent.trim();this.textContent='';
      this.notice=field(this,'p','ps-perforated',body);this.live=field(this,'span','ps-sr');this.live.setAttribute('role','status');
      this.btn=field(this,'button','ps-btn','Tear off notice');this.btn.type='button';
      this.btn.addEventListener('click',()=>{const removed=this.toggleAttribute('data-torn');this.btn.textContent=removed?'Restore notice':'Tear off notice';
        this.notice.setAttribute('aria-hidden',String(removed));this.live.textContent=removed?'Notice dismissed':'Notice restored';event(this,'tear',{removed});});
    }
  }
  class Flip extends Base {
    connectedCallback(){if(this[mounted])return;this[mounted]=true;
      this.btn=field(this,'button','ps-flip');this.btn.type='button';this.btn.setAttribute('aria-label',this.getAttribute('label')||'Mark ready');this.btn.setAttribute('aria-pressed','false');
      field(this.btn,'span','ps-face ps-front','Queued');field(this.btn,'span','ps-face ps-back','Ready');
      for(const el of this.btn.children)el.setAttribute('aria-hidden','true');
      this.btn.addEventListener('click',()=>{const ready=this.toggleAttribute('data-ready');this.btn.setAttribute('aria-pressed',String(ready));event(this,'flip',{ready});});
    }
  }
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
  [Stamp,Fold,Punch,Tear,Flip,Receipt].forEach((element,i)=>{if(!registry.get(components[i]))registry.define(components[i],element);});
}
register();
