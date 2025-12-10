const sidenav=document.getElementById("sidenav")
const menuicon=document.getElementById("menuicon")
const navclose=document.getElementById("navclose")

menuicon.addEventListener("click",function(){
    sidenav.style.right=0
})

navclose.addEventListener("click",function(){
    sidenav.style.right="-50%"
})

const product = document.getElementById("productcontainer");
const search = document.getElementById("search");

const productlist = product.children; // only direct product divs

search.addEventListener("keyup", function(e) {

    let entervalue = e.target.value.toUpperCase();

    for (let count = 0; count < productlist.length; count++) {

        let productname = productlist[count].querySelector("h1");

        if (productname) {
            let name = productname.textContent.toUpperCase();

            if (name.indexOf(entervalue) < 0) {
                productlist[count].style.display = "none";
            } else {
                productlist[count].style.display = "block";
            }
        }
    }
});
