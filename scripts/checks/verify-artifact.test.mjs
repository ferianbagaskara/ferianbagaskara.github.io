import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const verifier=fileURLToPath(new URL('./verify-artifact.mjs',import.meta.url));
const valid='<html><head><link href="/assets/site.css" rel="stylesheet"><link href="/favicon.svg" rel="icon"></head><body><script type="module" src="/assets/site.js"></script></body></html>';
for (const [name,html,missing,passes] of [
  ['compiled artifact passes',valid,null,true],
  ['missing HTML fails',null,null,false],
  ['raw source entry fails',valid.replace('/assets/site.js','/src/main.tsx'),null,false],
  ['missing JavaScript fails',valid,'site.js',false],
  ['missing CSS fails',valid,'site.css',false],
  ['no compiled CSS reference fails',valid.replace('<link href="/assets/site.css" rel="stylesheet">',''),null,false],
  ['missing referenced icon fails',valid,'favicon.svg',false],
]) {
  test(name,()=>{
    const root=mkdtempSync(path.join(tmpdir(),'portfolio-artifact-'));
    try {
      mkdirSync(path.join(root,'dist/assets'),{recursive:true});
      if(html!==null)writeFileSync(path.join(root,'dist/index.html'),html);
      for(const file of ['site.js','site.css','favicon.svg']) {
        if(file!==missing)writeFileSync(path.join(root,'dist',file==='favicon.svg'?'': 'assets',file),'fixture');
      }
      const run=spawnSync(process.execPath,[verifier],{cwd:root,encoding:'utf8'});
      assert.equal(run.status===0,passes,run.stdout+run.stderr);
    } finally { rmSync(root,{recursive:true,force:true}); }
  });
}
