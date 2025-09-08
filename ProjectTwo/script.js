function locomotiveAnimation(){
    gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});





// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();

}
locomotiveAnimation();

function navbarAnimation(){
    gsap.to("#nav-part1 svg",{
    transform: "translateY(-100%)",
    scrollTrigger:{
        trigger: "page1",
        scroller:"#main",
        start: "top 0",
        end: "top -5%",
        scrub:1
    }
    });
    gsap.to("#nav-part2 #links",{
        transform: "translateY(-100%)",
        opacity:0,
        scrollTrigger:{
            trigger: "page1",
            scroller:"#main",
            start: "top 0",
            end: "top -5%",
            scrub:1
        }
    });
}
navbarAnimation();

function videoconAnimation(){
    var videocon = document.querySelector("#video-container");
    var playbtn = document.querySelector("#play");
    var playStopper = document.getElementById("play-stopper");
    videocon.addEventListener("mouseenter", function () {
        gsap.to(playbtn, {
            scale: 1,
            opacity: 1,
        });
    });

    videocon.addEventListener("mousemove", function (dets) {
        let rect = videocon.getBoundingClientRect();
        gsap.to(playbtn, {
            left: dets.clientX - rect.left - playbtn.offsetWidth / 2,
            top: dets.clientY - rect.top - playbtn.offsetHeight / 2,
            duration: 1,
            ease: "power3.out"
        });
    });

    videocon.addEventListener("mouseleave", function () {
        gsap.to(playbtn, {
            scale: 0,
            opacity: 0,
        });
    });
};
videoconAnimation();

function loadingAnimation(){
    gsap.from("#page1 h1",{
    y: 100,
    opacity: 0,
    delay: 0.5,
    duration: 0.7,
    stagger: 0.3
    });
    gsap.from("#page1 #video-container",{
    scale: 0.9,
    opacity: 0,
    delay: 1.3,
    duration: 0.5,
    });
}
loadingAnimation();

function elemAnimation(){
    function eleAnimation(elem , elemBox){

        elem.addEventListener("mouseenter",function(){
            gsap.to(elemBox, {
                scale: 1,
                opacity: 1,
            });
        })

        elem.addEventListener("mouseleave",function(){
            gsap.to(elemBox, {
                scale: 0,
                opacity: 0,
            });
        })

        elemBox.addEventListener("mouseenter",function(){
            gsap.to(elemBox, {
                height: "200px",
            });
        })

        elemBox.addEventListener("mouseleave",function(){
            gsap.to(elemBox, {
                height: "50px"
            });
        })
    }
    let elem1 = document.querySelector("#elem1");
    let elemBox1 = document.querySelector("#dets1")
    let elem2 = document.querySelector("#elem2");
    let elemBox2 = document.querySelector("#dets2")
    let elem3 = document.querySelector("#elem3");
    let elemBox3 = document.querySelector("#dets3")
    eleAnimation(elem1,elemBox1);
    eleAnimation(elem2,elemBox2);
    eleAnimation(elem3,elemBox3);
}
elemAnimation();

function PageThreeAnimation(){
    document.addEventListener("mousemove",function(dets){
        gsap.to("#cursor", {
            left: dets.x ,
            top: dets.y ,
        });
    });

    document.querySelectorAll(".child").forEach(function(elem){
        elem.addEventListener("mouseenter",function(){
            gsap.to("#cursor",{
                transform: "translate(-50%,-50%) scale(1)"
            });
        })
        elem.addEventListener("mouseleave",function(){
            gsap.to("#cursor",{
                transform: "translate(-50%,-50%) scale(0)"
            });
        })
    });
}
PageThreeAnimation();
