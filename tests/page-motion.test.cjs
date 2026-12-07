const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const context=vm.createContext({});
vm.runInContext(html.match(/class PageMotion \{[\s\S]*?(?=const PaperTexture)/)[0]+';this.PageMotion=PageMotion;',context);
const PageMotion=context.PageMotion;


function finish(m,now=0){for(let i=0;i<20&&m.busy;i++)m.tick(now+=1000);assert.equal(m.busy,false);return now;}
for(const reduced of [false,true]){
 const m=new PageMotion(6,reduced);m.request(4,0);let t=finish(m);assert.equal(m.pos,4);
 m.request(99,t);t=finish(m,t);assert.equal(m.pos,6);assert.equal(m.begin(1,t),false);
 m.request(0,t);t=finish(m,t);assert.equal(m.pos,0);assert.equal(m.begin(-1,t),false);
 m.request(4,t);m.tick(t+=300);m.request(0,t);t=finish(m,t);assert.equal(m.pos,0);
 m.begin(1,t);m.move(.4);assert.equal(m.value(0),.4);m.release(1,t,true);t=finish(m,t);assert.equal(m.pos,0);
 m.begin(1,t);m.move(.8);m.release(1,t);finish(m,t);assert.equal(m.pos,1);
}

assert.equal((html.match(/class="bulb"/g)||[]).length,13);
assert(html.includes('Bottiglia di vino in carta origami con luci natalizie'));
assert(!html.includes('class="wine-row"'));assert(!html.includes('Prezzi bottiglia'));
console.log('Christmas greetings: 6-leaf motion, gesture cancellation/reversal, reduced motion, 13 bottle lights and no product menu passed.');
