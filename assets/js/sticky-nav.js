window.onscroll = function() {
    // Get the header element
      var header = document.getElementById("sticky-header");

    // Get the scroll position
      var scrollPosition = window.pageYOffset || document.documentElement.scrollTop;

    // Check if the scroll position is greater than or equal to 100 pixels
      if (scrollPosition >= 100) {
      // Add the "sticky" class to the header
          header.classList.add("sticky");
      } else {
      // Remove the "sticky" class from the header
          header.classList.remove("sticky");
      }

    // Get the header element
      var headercls = document.getElementById("mobileheader");

      // Get the scroll position
      var scrollPositioncls = window.pageYOffset || document.documentElement.scrollTop;

      // Check if the scroll position is greater than or equal to 100 pixels
      if (scrollPositioncls >= 100) {
        // Add the "sticky" class to the header
          headercls.classList.add("sticky");
      } else {
        // Remove the "sticky" class from the header
          headercls.classList.remove("sticky");
      }
  };