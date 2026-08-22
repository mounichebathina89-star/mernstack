let btn=document.getElementById("btn")
btn.addEventListener("click",()=>{
    document.querySelector(".box").
    innerHTML="<b>I have created succesfully</b>"
})
btn.addEventListener("contextmenu",()=>{
    alert("Dont hack us by right click please")
    document.addEventListener("keydown",e=>{
        console.log(e.key)
    })
})