var script = document.createElement('script');
script.onload = function () {

    $('.homepage .glider').slick({
        autoplay: true,
        centerMode: false,
        speed: 900,
        autoplaySpeed: 2000,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        useTransform: false,
        arrows: true,
	scrollIntoView: true,
        swipeToSlide: true,
        responsive: [
            {
		breakpoint: 1100,
		settings: {
		centerMode: false,
                    slidesToShow: 2,
					}
			},
            {
                breakpoint: 800,
                settings: {
                    centerMode: true,
                    arrows: true,
                    autoplay: true,
                    speed: 700,
                    autoplaySpeed: 2000,
                    slidesToShow: 1,
                }
            },
        ]
    });

};
script.src = '/assets/js/slick.min.js';
document.head.appendChild(script);
