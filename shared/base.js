// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
export const mounted = Symbol();
export const event = (el, name, detail={}) => el.dispatchEvent(new CustomEvent('paper:'+name,{detail,bubbles:true,composed:true}));
export function field(parent,tag,cls,label) {
  const el=document.createElement(tag); if(cls) el.className=cls;
  if(label!==undefined) el.textContent=label;
  parent.append(el);return el;
}
