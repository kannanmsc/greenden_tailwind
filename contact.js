const sidenav=document.getElementById("sidenav")
const menuicon=document.getElementById("menuicon")
const navclose=document.getElementById("navclose")

menuicon.addEventListener("click",function(){
    sidenav.style.right=0
})

navclose.addEventListener("click",function(){
    sidenav.style.right="-50%"
})