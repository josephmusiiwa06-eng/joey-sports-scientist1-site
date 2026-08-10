// global. currently active menu item 
var current_item = 0;

// few settings
var section_hide_time = 1300;
var section_show_time = 1300;

// jQuery stuff
jQuery(document).ready(function($) {

	// Switch section — bound to any in-page anchor (nav menu or inline buttons)
	$('a[href^="#"]').click(function()
	{
		var target = $(this).attr('href');
		var nav_link = $('.mainmenu a[href="' + target + '"]');

		if( ! nav_link.hasClass('active') ) {
			current_item = nav_link.length ? nav_link : this;
			// close all visible divs with the class of .section
			$('.section:visible').fadeOut( section_hide_time, function() {
				$('a', '.mainmenu').removeClass( 'active' );
				nav_link.addClass( 'active' );
				var new_section = $( target );
				new_section.fadeIn( section_show_time );
			} );
		}
		return false;
	});
});