//Global Scope
const var1="Global Scope";

function globalscope(){
    console.log(var1);
}
globalscope();

//Local Scope
function localscope(){
    const var2="Local Scope";
    console.log(var2);
}
localscope();