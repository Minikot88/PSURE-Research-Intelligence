import fs from 'node:fs';
let s=fs.readFileSync('public/strategic-executive.js','utf8').replace('pager,human,colorFor','pager,human,topicLabel,colorFor').replaceAll('esc(t.label)','esc(topicLabel(t))');fs.writeFileSync('public/strategic-executive.js',s);
s=fs.readFileSync('public/network-executive.js','utf8').replace("import {identityLabel,identityTitle} from '/identity.js';","import {identityLabel} from '/identity.js';\nimport {identityTitleText as identityTitle} from '/ui-kit.js';");fs.writeFileSync('public/network-executive.js',s);
fs.appendFileSync('public/executive.css','\n.split{align-items:start}\n');
