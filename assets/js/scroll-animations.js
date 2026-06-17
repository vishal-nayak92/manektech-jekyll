// Set data-offsetY and data-speed as attributes on your div

// PARALLAX DEFINING VARIABLES
var parallaxBackground = Array.from(document.querySelectorAll('.parallax-background'));

// RUN ONCE TO SET INITIAL PARALLAX SETTINGS
for (var i = 0; i < parallaxBackground.length; i++) {
  var speed = parseFloat(parallaxBackground[i].getAttribute('data-speed')) || 1;
  var offsetY = parseFloat(parallaxBackground[i].getAttribute('data-offsetY')) || 0;

  parallaxBackground[i].style.backgroundPosition = '50% ' + ((((parallaxBackground[i].getBoundingClientRect().top * 100) / window.innerHeight) / speed) + offsetY) + '%';
}

// THIS IS THE FUNCTION FOR PARALLAX SCROLLING
function parallax() {
  for (var i = 0; i < parallaxBackground.length; i++) {
    var speed = parseFloat(parallaxBackground[i].getAttribute('data-speed')) || 1;
    var offsetY = parseFloat(parallaxBackground[i].getAttribute('data-offsetY')) || 0;

    parallaxBackground[i].style.backgroundPosition = '50% ' + ((((parallaxBackground[i].getBoundingClientRect().top * 100) / window.innerHeight) / speed) + offsetY) + '%';
  }
}

window.addEventListener('scroll', parallax);


// ----------------------


// this is the parallax for the titlebars. slightly different rules.



// if (document.querySelector('.titlebar') !== null) {

//    //PARALLAX DEFINING VARIABLES

//    var parallaxTitleBar = document.querySelector('.titlebar');


//    //RUN ONCE TO SET INITIAL PARALLAX SETTINGS

//       parallaxTitleBar.setAttribute('style', 'background-position: 50% ' + (0 + (((parallaxTitleBar.getBoundingClientRect().top * 100) / window.innerHeight) / 2)) + '%;');


//    //THIS IS THE FUNCTION FOR PARALLAX SCROLLING

//    function addparallaxTitleBar() {
//       parallaxTitleBar.setAttribute('style', 'background-position: 50% ' + (0 + (((parallaxTitleBar.getBoundingClientRect().top * 100) / window.innerHeight) / 2)) + '%;');
//   }

//    window.addEventListener("scroll", addparallaxTitleBar);
//   }
