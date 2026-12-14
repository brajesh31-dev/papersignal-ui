import { mountPressScenes } from './shared/press-scenes.js';
await Promise.all(['fold','punch','tear','flip','receipt'].map(name=>customElements.whenDefined('paper-'+name)));
mountPressScenes();
const key=new URLSearchParams(location.search).get('component');
const cards=[...document.querySelectorAll('.grid article')];
const names=['stamp','fold','punch','tear','flip','receipt'];
for(let i=0;i<cards.length;i++)cards[i].id=names[i];
const i=names.indexOf(key);
if(i>=0){document.body.classList.add('isolated');for(const [n,card] of cards.entries()){card.hidden=n!==i;if(n===i){const a=card.querySelector('a');a.href='./#specimens';a.textContent='Back to all components';}}document.title=cards[i].querySelector('h3').textContent+' · PaperSignal UI';}
