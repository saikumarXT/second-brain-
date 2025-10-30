export function random(len:number){
const randomHash="sai-kumar883dfz";
let ans="";
for(let i=0; i<=len; i++){
    ans=ans+randomHash[Math.floor((Math.random()) * randomHash.length)];
}
    return ans;
}