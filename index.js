const input=document.getElementById("inputBox");
const button=document.querySelectorAll("button");
let string="";
//niche wale Array.from se ek array ban gaya hai
const arr=Array.from(button);
arr.forEach(button =>{
    button.addEventListener('click',(e) =>{
        if(e.target.innerHTML=='='){
            //eval se string number me convert ho jayega 
            string=eval(string);
            input.value=string;
        }
        else if(e.target.innerHTML=='AC'){
            string="";
            input.value=string;
        }
        //for del button
        else if(e.target.innerHTML=="DEL"){
            string=string.substring(0,string.length-1);
            input.value=string;
        }
        else{
            string+=e.target.innerHTML;
            input.value=string;
        }
    })
})
