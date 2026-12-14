const {chromium}=require('playwright')
const {execFileSync}=require('node:child_process')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:400,height:850},isMobile:true,hasTouch:true})
 p.on('console',x=>x.type()==='error'&&console.log(x.text()))
 await p.goto('http://127.0.0.1:54784/')
 const snap=async(name,i,wait=155)=>{await p.waitForTimeout(wait);await p.locator('main').screenshot({path:'/tmp/'+name+i+'.jpg',quality:84})}
 const sheet=(name,dims)=>execFileSync('ffmpeg',['-y','-v','error','-i','/tmp/'+name+'%d.jpg','-vf','scale=175:-1,tile='+dims,'-frames:v','1','/tmp/'+name+'.jpg'])
 await p.locator('#status').waitFor({state:'hidden'})
 await p.getByRole('button',{name:'POV'}).click()
 for(let j=0;j<10;j++){await p.locator('#roster button').nth(j).tap();await snap('cam',j)}
 sheet('cam','5x2')
 await p.getByRole('button',{name:'Court',exact:true}).tap()
 const times=[0,45,100,129,170,180,195,212,224,256,281,307,340,370,387,400,435,475,501,563,590,622,658,675,699]
 for(let j=0;j<times.length;j++){
   await p.locator('#time').evaluate((e,k)=>{e.value=k;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))},times[j])
   await snap('court-sample',j,380)
 }
 sheet('court-sample','5x5')
}finally{await b.close()}
})()
