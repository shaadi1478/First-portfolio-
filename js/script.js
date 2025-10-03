let section = document.querySelectorAll('section');
let navlinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
	sections.forEach(sec => {
		let top = window.scrollY;
		let offset = sec.offsetTop - 150;
		let height = sec.offsetHeight;
		let id = sec.getAttribute('id');

		if(top >= offset && top < offset + height){
			navlinks.forEach(links => {
				links.classList.remove('active');
				document.querySelector('header nav a[href*=' + id +']').classList.add('active');
			});
		};
	});
};

let header = document.querySelector('header');

header.classList.toggle('sticky',window.scrollY > 100);

};

// const header = document.querySelector("header");

// window.addEventListener ("scroll", function() {
// 	header.classList.toggle ("sticky", window.scrollY >0);
// });

// let menu = document.querySelector('#menu-icon');
// let navbar = document.querySelector('.navbar');

// menu.onclick = () => {
// 	menu.classList.toggle('bx-x');
// 	navbar.classList.toggle('active');
// };

// window.onscroll = () => {
// 	menu.classList.remove('bx-x');
// 	navbar.classList.remove('active');
// };

// const sr = ScrollReveal ({
// 	distance: '25px',
// 	duration: 2500,
// 	reset: true
// })

// sr.reveal('.home-text',{delay:190, origin:'bottom'})

// sr.reveal('.about,.services,.portfolio,.contact',{delay:200, origin:'bottom'})