let stickyTrigger;

window.onload = function() {
    gsap.registerPlugin(ScrollTrigger);

    function updateScrollTrigger() {
        let stickyDivHeight = document.querySelector(".sticky-div").offsetHeight;

        // Update the end value
        stickyTrigger.scrollTrigger.end = `-=${stickyDivHeight} top`;

        // Refresh the ScrollTrigger
        stickyTrigger.scrollTrigger.refresh();
    }

    stickyTrigger = gsap.to(".sticky-div", {
        scrollTrigger: {
            trigger: ".sticky-div",
            start: "top top",
            endTrigger: "footer",
            end: function() {
                return `-=${document.querySelector(".sticky-div").offsetHeight} top`;
            },
            pin: true,
        }
    });

    window.addEventListener("resize", function() {
        // Introduce a slight delay to ensure the browser has completed layout recalculations
        setTimeout(updateScrollTrigger, 500);
    });
};

// add to page 
// <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.9.1/gsap.min.js" async></script>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.9.1/ScrollTrigger.min.js" async></script>
