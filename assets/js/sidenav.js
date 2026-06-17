var sideLinks = document.querySelectorAll('.sidebar a');
var titlebar = document.querySelector('.titlebar');

// These are the functions for the sidenav to open and close when you click the + and the element has a downdown element as a child

	function sidebar(e) {
		//e.firstElementChild.setAttribute('style', 'transform:rotateZ(0deg);');
		e.innerHTML = "-";
		e.setAttribute('onclick', 'sidebarClose(this)');
		e.parentElement.nextElementSibling.setAttribute('style', 'display:block;');
	}
	function sidebarClose(e) {
		//e.firstElementChild.setAttribute('style', '');
		e.innerHTML = "+";
		e.setAttribute('onclick', 'sidebar(this)');
		e.parentElement.nextElementSibling.setAttribute('style', 'display:none;');
  }
  
  // function sidebar(e) {
	// 	e.firstElementChild.setAttribute('style', 'transform:rotateX(180deg);');
	// 	e.setAttribute('onclick', 'sidebarClose(this)');
	// 	e.parentElement.nextElementSibling.setAttribute('style', 'display:block;');
	// }
	// function sidebarClose(e) {
	// 	e.firstElementChild.setAttribute('style', 'transform:rotateX(0deg);');
	// 	e.setAttribute('onclick', 'sidebar(this)');
	// 	e.parentElement.nextElementSibling.setAttribute('style', 'display:none;');
	// }


// this for loop checks the hrefs in the side nav. and compares them against the current url in the window. If they match (and you're on the page) it applies a style and opens a child dropdown if present
// for (var i = 0; i < sideLinks.length; i++) {
//     if (window.location.href == sideLinks[i].href) {

//         //this sets styles for the area parent title, styles can be changed to do anything
//         if (sideLinks[i].className == "sidebartitle") { 
//             sideLinks[i].setAttribute('style', 'font-weight:800');
//             sideLinks[i].nextElementSibling.click();
//          } else { sideLinks[i].setAttribute('style', 'font-weight:800');}                                                     
                                                                                                                              
// 	 //this sets styles for the child links, styles can be changed to anything                                             
//         if (sideLinks[i].parentElement.className == "dropdown") {                                                             
//             sideLinks[i].parentElement.previousElementSibling.querySelector('.open-button').click();                                               
//         }  
//         if (sideLinks[i].nextElementSibling != null && sideLinks[i].nextElementSibling.className =="dropdown") {              
//              sideLinks[i].nextElementSibling.setAttribute('style', 'display:block;');                                         
//         }                                                                                                                     
                                                                                                                              
  // function capital_letter(str) {                                                                                             
    //   str = str.toLowerCase();                                                                                               
      // str = str.split(" ");                                                                                                  
                                                                                                                              
     //  for (var i = 0, x = str.length; i < x; i++) {                                                                          
      //     str[i] = str[i][0].toUpperCase() + str[i].substr(1);                                                               
     //  }                                                                                                                      
                                                                                                                              
     //  str = str.join(" ");                                                                                                   
     //  document.querySelector('.titlebar .title').innerHTML = str;                                                            
  // }                                                                                                                          
 //  titleBarText = sideLinks[i].innerHTML;                                                                                     
 //  capital_letter(titleBarText);                                                                                              
//    }                                                                                                                          
// }                                                                                                                             
// this for loop checks the hrefs in the side nav. and compares them against the current url in the window. If they match (and you're on the page) it applies a style and opens a child dropdown if present
for (var i = 0; i < sideLinks.length; i++) {
  if (window.location.href == sideLinks[i].href) {

    sideLinks[i].setAttribute('style', 'font-weight:700;text-decoration: underline');
    sideLinks[i].classList.add('active');

    const buttonWrapper = sideLinks[i].parentElement;
    if (buttonWrapper && buttonWrapper.classList.contains('button-wrapper')) {
      const dropdown = buttonWrapper.nextElementSibling;
      if (dropdown && dropdown.classList.contains('dropdown')) {
        dropdown.style.display = 'block';
        
        const openBtn = buttonWrapper.querySelector('.open-button');
        if (openBtn) {
          openBtn.innerHTML = '<img src="/assets/images/down-chev.svg" alt="">';
          openBtn.setAttribute('onclick', 'sidebarClose(this)');
        }
      }
    }

    let parent = sideLinks[i].parentElement;
    while (parent) {
      if (parent.classList.contains('dropdown')) {
        parent.style.display = 'block';
        
        const prevButtonWrapper = parent.previousElementSibling;
        if (prevButtonWrapper && prevButtonWrapper.classList.contains('button-wrapper')) {
          const openBtn = prevButtonWrapper.querySelector('.open-button');
          if (openBtn) {
            openBtn.innerHTML = '<img src="/assets/images/down-chev.svg" alt="">';
            openBtn.setAttribute('onclick', 'sidebarClose(this)');
          }
        }
      }
      parent = parent.parentElement;
    }

  }
}
    