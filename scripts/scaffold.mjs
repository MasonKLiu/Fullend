import {scaffold,listDesignStyles,recipes} from '../src/library.mjs';
const args=process.argv.slice(2);
if(args.includes('--list-styles')||args.includes('--styles')){
  const styles=listDesignStyles();
  console.log(JSON.stringify({count:styles.length,styles:styles.map(s=>s.id)},null,2));
  process.exit(0);
}
if(args.includes('--list-recipes')||args.includes('--recipes')){
  const list=recipes();
  console.log(JSON.stringify({count:list.length,recipes:list.map(r=>({id:r.id,name:r.name,designStyles:r.designStyles,projectCount:r.projectIds.length}))},null,2));
  process.exit(0);
}
let designStyle='',brief='',recipe='';
const positional=[];
for(let i=0;i<args.length;i++){
  const a=args[i];
  if(a==='--style'&&args[i+1]){designStyle=args[++i];continue}
  if(a.startsWith('--style=')){designStyle=a.slice('--style='.length);continue}
  if(a==='--recipe'&&args[i+1]){recipe=args[++i];continue}
  if(a.startsWith('--recipe=')){recipe=a.slice('--recipe='.length);continue}
  if(a==='--brief'&&args[i+1]){brief=args[++i];continue}
  if(a.startsWith('--brief=')){brief=a.slice('--brief='.length);continue}
  positional.push(a);
}
console.log(JSON.stringify(scaffold({name:positional[0],projectIds:positional.slice(1),brief,designStyle,recipe}),null,2));
