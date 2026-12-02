(function($) {

    $('select[name="products_ordering"]').change(function() {

        drrf_reload_flashcards_page_filters( 'orderby', $(this).val() );

    });


    function drrf_reload_flashcards_page_filters( filter_name, filter_value ){

        let href = window.location.href;
        let url = new URL(href);

        if( url.searchParams.has(filter_name) == false ){

            url.searchParams.append(filter_name, filter_value);

        } else {

            if( filter_value == 0 ) {
                url.searchParams.delete(filter_name);
            } else {
                url.searchParams.set(filter_name, filter_value);
            }
            
        }

        window.location = url.toString();

    }

    $('.products-filtering-button').on('click', function( e ){
        e.preventDefault(); e.stopPropagation();
        if($('.products-filters-container').is(':visible')){
            $('.products-filters-container').slideUp(300);
        } else {
            $('.products-filters-container').slideDown(300);
        }
    });

    $('.woocommerce-result-count').insertBefore('#products_search_container');

    $(document).ready(function(){
        $( "#delivery_date" ).datepicker({
            dayNamesShort: ['D', 'L', 'M', 'M', 'J', 'V', 'S'],
            dayNamesMin: ['Du','Lu','Ma','Mi','Jo','Vi','Sa'],
            dayNames: ['Duminică', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă'],
            monthNames: ['Ianuarie','Februarie','Martie','Aprilie','Mai','Iunie','Iulie','August','Septembrie','Octombrie','Noiembrie','Decembrie'],
            monthNamesShort: ['Ian','Feb','Mar','Apr','Mai','Iun','Iul','Aug','Sept','Oct','Nov','Dec'],
            firstDay: 1,
            dateFormat: "DD, d MM, yy",
            minDate: "0D"
        });
    });
    

})(jQuery);