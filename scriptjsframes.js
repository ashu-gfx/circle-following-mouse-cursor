var circle = document.querySelector(".circle");
var frames = document.querySelectorAll(".frame");
const lerp = (x, y, a) => x * (1 - a) + y * a;


frames.forEach(frame =>{

    frame.addEventListener("mousemove", function (dets) {
        var dims = frame.getBoundingClientRect();
        console.log(dims);
      
        var xstart = dims.x;
        var xend = dims.x + dims.width;
      
       var zeroone = gsap.utils.mapRange(xstart, xend, 0, 1, dets.clientX)
      
       
      
        gsap.to(circle, {
          scale: 8,
        });
      
        gsap.to(frame.children, {
          color: "#fff",
          duration: 0.4,
          y: "-5vw",
        });
      
        gsap.to(frame.children,{
          x:  lerp(-90, 90, zeroone),
          duration: .3
        })
      
      });
      
      frame.addEventListener("mouseleave", function (dets) {
        gsap.to(circle, {
          scale: 1,
        });
      
        gsap.to(frame.children, {
          color: "#000",
          duration: 0.4,
          y: 0,
        });
      
        gsap.to(frame.children,{
          x:  0,
          duration: .3
        })
      });

})

window.addEventListener("mousemove", function (dets) {
  //   console.log(dets.clientX, dets.clientY);
  //   circle.style.transform = `translate(${dets.clientX}px,${dets.clientY}px)`;

  gsap.to(circle, {
    x: dets.clientX,
    y: dets.clientY,
    duration: 0.2,
    ease: Expo,
  });
});


