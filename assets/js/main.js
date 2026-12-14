/*
	Hyperspace by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {
	var $window = $(window),
		$body = $('body'),
		$sidebar = $('#sidebar');

	breakpoints({
		xlarge: [ '1281px', '1680px' ],
		large: [ '981px', '1280px' ],
		medium: [ '737px', '980px' ],
		small: [ '481px', '736px' ],
		xsmall: [ null, '480px' ]
	});

	if (browser.name == 'ie')
		$body.addClass('is-ie');

	$window.on('load', function() {
		window.setTimeout(function() {
			$body.removeClass('is-preload');
		}, 100);
	});

	$('form').on('click', '.submit', function(event) {
		event.stopPropagation();
		event.preventDefault();
		$(this).parents('form').submit();
	});

	// Use native smooth scrolling for in-page links. It avoids animating scrollTop in JavaScript.
	var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
	$('a.scrolly, #sidebar a[href^="#"]').on('click', function(event) {
		var id = this.getAttribute('href');
		if (!id || id.length < 2)
			return;
		var target = document.getElementById(id.slice(1));
		if (!target)
			return;

		event.preventDefault();
		var offset = breakpoints.active('<=large') && !breakpoints.active('<=small') && $sidebar.length
			? $sidebar.height() : 0;
		window.scrollTo({
			top: Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - offset),
			behavior: reducedMotion && reducedMotion.matches ? 'auto' : 'smooth'
		});
	});

	// Keep the active sidebar link in sync without measuring every section on every scroll event.
	var links = $sidebar.find('a[href^="#"]');
	if (links.length && 'IntersectionObserver' in window) {
		var sectionObserver = new IntersectionObserver(function(entries) {
			entries.forEach(function(entry) {
				if (!entry.isIntersecting)
					return;
				links.removeClass('active');
				links.filter('[href="#' + entry.target.id + '"]').addClass('active');
			});
		}, { rootMargin: '-49% 0px -49% 0px' });
		links.each(function() {
			var section = document.getElementById(this.hash.slice(1));
			if (section)
				sectionObserver.observe(section);
		});
	} else {
		links.first().addClass('active');
	}

	// Reveal each section once as it enters the viewport.
	var revealElements = document.querySelectorAll('.wrapper.fade-up, .spotlights > section, .features');
	if ('IntersectionObserver' in window) {
		var revealObserver = new IntersectionObserver(function(entries) {
			entries.forEach(function(entry) {
				if (entry.isIntersecting) {
					entry.target.classList.remove('inactive');
					revealObserver.unobserve(entry.target);
				}
			});
		}, { rootMargin: '0px 0px -10% 0px' });
		revealElements.forEach(function(element) {
			element.classList.add('inactive');
			revealObserver.observe(element);
		});
	}

	// The template uses each image as the background of its spotlight card.
	$('.spotlights > section').each(function() {
		var $image = $(this).find('.image'),
			$img = $image.find('img'),
			position = $img.data('position');
		$image.css('background-image', 'url(' + $img.attr('src') + ')');
		if (position)
			$image.css('background-position', position);
		$img.hide();
	});
})(jQuery);
