// 蝶
document.querySelectorAll(".butterfly").forEach(function(el){

    el.addEventListener("mouseover", function(){

        el.style.left = (60 + Math.random() * 620) + "px";
        el.style.top  = (320 + Math.random() * 150) + "px";

    });

});


// 青い生き物
document.querySelectorAll(".foo").forEach(function(el){

    el.addEventListener("mouseover", function(){

        el.style.left = (360 + Math.random() * 400) + "px";
        el.style.top  = (200 + Math.random() * 110) + "px";

    });

});