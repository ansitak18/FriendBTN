var istatus = document.querySelector("h5")

var btn = document.querySelector("#add")
var check= 0

btn.addEventListener("click",function(){
    if(check == 0){
      istatus.innerHTML = "Friends"
      istatus.style.color = "Green"
      btn.innerHTML = "Remove Friend"
      btn.style.backgroundColor = "grey"
      check = 1
    }else{
       istatus.innerHTML= "Stranger"
       istatus.style.color = "red"
       btn.innerHTML = "Add Friends"
       btn.style.backgroundColor = "cadetBlue"
       check = 0
    } 
})
