// github.com/llamabyday

const requiredString = "Please enter a value";
const integerString = "Please enter an integer";
const rangeString = "Please enter a value between -99 and 99";
const equalString = "Please enter two different values";
var formValidator;

$(document).ready(function() {
    jQuery.validator.addMethod("noLeadingZero", function(value, element) {
        //Regex making sure number doesn't lead with a zero, also happens to catch -0
        //Covering for notEqualTo not being able to tell 01 and 1 are the same number
        //Technically made redundant by the greaterThan/lessThan additions I think but extra security is never bad 
        return this.optional(element) || /^(0|(-?[1-9][0-9]*))$/.test(value); 
    }, "Please remove leading zeroes");

    jQuery.validator.addMethod( "greaterThanInt", function( value, element, param ) {
        //Literally copying this code from the validator library's greaterThan method to fix the fact that it compares string values alphabetically (100 < 20 < 3)
        //Probably should have done this with notEqualTo but hindsight is 20/20
        var target = $( param );
        if (target.val() == "" || target.val() == "-") { //To prevent accidental triggers
            return true;
        }
        return parseInt(value) > parseInt(target.val());
    }, "Please enter a value greater than the entered minimum." );

    jQuery.validator.addMethod( "lessThanInt", function( value, element, param ) {
        //For the sake of symmetry
        var target = $( param );
        if (target.val() == "" || target.val() == "-") {
            return true;
        }
        return parseInt(value) < parseInt(target.val());
    }, "Please enter a value lesser than the entered maximum." );

    formValidator = $("#rangeForm").validate({
        errorClass: "errorText",
        validClass: "valid",

        errorPlacement: function(error, element) {
            if (element.attr("id") == "horizontalMin" || element.attr("id") == "verticalMin") {
                error.appendTo( element.parent().prev() ); //Puts errors inside empty <p> before or after input range
            } else {
                error.appendTo( element.parent().next() );
            }
        },

        //Don't want error class to apply the same styling to both input box and error message
        highlight: function(element, errorClass, validClass) { 
            $(element).addClass("invalid").removeClass(validClass);
        },
        unhighlight: function(element, errorClass, validClass) {
            $(element).removeClass("invalid").addClass(validClass);
        },

        rules: {
            horizontalMin: {
                required: true,
                integer: true,
                range: [-99, 99],
                notEqualTo: "#horizontalMax",
                noLeadingZero: true,
                lessThanInt: "#horizontalMax"
            },
            horizontalMax: {
                required: true,
                integer: true,
                range: [-99, 99],
                notEqualTo: "#horizontalMin",
                noLeadingZero: true,
                greaterThanInt: "#horizontalMin"
            },
            verticalMin: {
                required: true,
                integer: true,
                range: [-99, 99],
                notEqualTo: "#verticalMax",
                noLeadingZero: true,
                lessThanInt: "#verticalMax"
            },
            verticalMax: {
                required: true,
                integer: true,
                range: [-99, 99],
                notEqualTo: "#verticalMin",
                noLeadingZero: true,
                greaterThanInt: "#verticalMin",
            }
        },
        messages: {
            horizontalMin: {
                required: requiredString,
                integer: integerString,
                range: rangeString,
                notEqualTo: equalString
            },
            horizontalMax: {
                required: requiredString,
                integer: integerString,
                range: rangeString,
                notEqualTo: equalString,
            },
            verticalMin: {
                required: requiredString,
                integer: integerString,
                range: rangeString,
                notEqualTo: equalString
            },
            verticalMax: {
                required: requiredString,
                integer: integerString,
                range: rangeString,
                notEqualTo: equalString,
            }
        }
    });
});