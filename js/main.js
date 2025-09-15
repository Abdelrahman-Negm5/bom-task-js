window.addEventListener("scroll",function(){
    var scrollvalue = window.scrollY;
    var navbar = this.document.querySelector(".navbar");
    if (scrollvalue > 300){
        navbar.setAttribute("class","navbar navbar-expand-lg navbar-dark bg-success fixed-top");
    }else{
        navbar.setAttribute("class","navbar navbar-expand-lg navbar-dark bg-secondary fixed-top");
    }
})


var mouse = setInterval(myTimer,1000);

function myTimer(){
    var date = new Date();
    document.querySelector(".demo").innerHTML = date;
}

function getData(){
    alert(123);
}