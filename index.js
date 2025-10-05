let aashu = document.querySelector(".list-container");
let vicky =document.querySelector("button");
let inputBox=document.querySelector("input");




vicky.addEventListener("click",(e)=>{
    if(inputBox.value ===""){
    
    alert("first type in input box");

}else{
    let li = document.createElement("li");
    li.innerHTML= inputBox.value;
    aashu.appendChild(li);
    let span=document.createElement("span");
    span.innerHTML= "\u00d7";
    li.appendChild(span);
}
  inputBox.value="";
}
);
aashu.addEventListener("click",())