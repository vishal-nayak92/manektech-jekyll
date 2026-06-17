window.addEventListener('load', 
  function() { 
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".parallaxbg", {
          scrollTrigger: {
          scrub: true,
          },
          y: (index, target) => -ScrollTrigger.maxScroll(window) * target.dataset.speed,
    });
  });

 window.addEventListener('load', 
  function() { 
      gsap.to('.fade-in', {
        opacity: 1,
        duration: .5,
        delay: 0.05,
        stagger: 0.3,
      });
    });

 window.addEventListener('load', 
  function() { 
    gsap.utils.toArray('.fade-in-scroll').forEach((element, index) => {
      gsap.from(element, {
        opacity: 0,
        y: -15,
        duration: 0.3,
        scrollTrigger: {
          trigger: element,
          start: 'top center+=100', // Adjust the starting position for the trigger
        },
        onComplete: () => {
          gsap.to(element, { opacity: 1 }); // Set opacity to 1 when the animation is complete
        },
        delay: index * 0.05, // Add a delay based on the index to stagger the animations
      });
    });

      gsap.utils.toArray('.fade-up-scroll').forEach((element, index) => {
      gsap.from(element, {
        opacity: 0, // Start with opacity set to 0
        y: -20,
        duration: .2,
        scrollTrigger: {
          trigger: element,
          start: 'top center+=100', // Adjust the starting position for the trigger
        },
        onComplete: () => {
          gsap.to(element, { opacity: 1 }); // Set opacity to 1 when the animation is complete
        },
        delay: index * 0.2, // Add a delay based on the index to stagger the animations
      });
    });
  });

 window.addEventListener('load', 
  function() { 
        gsap.to(".fade-up", {
         y: -20,
         duration: .5,
         delay:.9,
          opacity: 1,
          stagger: .3,
         })
        });
