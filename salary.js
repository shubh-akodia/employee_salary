// $(document).ready(function()
// {
    
    $("#epd").keyup(function()
    {
        var TDIM = parseInt($("#tdim").val());
        var EPDS = parseInt($("#epds").val());
        var EPD = parseInt($("#epd").val());
        var EAD = parseInt($("#eabsentd").val());
        EAD = TDIM - EPD;
        $("#eabsentd").val(EAD);
        // var CL=parseInt($("#cl_days").val());
    });
    $(".cl_days").click(function()
    {
        var selected=$(".cl_days:checked").val();
        if(selected==="yes")
        {
            $("#cl_fields").show();
        }
        if(selected==="No")
        {
            $("#cl_fields").hide();
        }

    });

    $("#ecld, #epd").keyup(function(){
    var ECLD=parseInt($("#ecld").val()); 
    var ETPD=parseInt($("#etpd").val());
    var ETAD=parseInt($("#etad").val());
    var EBS=parseInt($("#ebs").val());
    var EPD = parseInt($("#epd").val());
    ETPD= ECLD+EPD;
    $("#etpd").val(ETPD)
    });

    $("#tdim, #etpd, #ecld, #epd").keyup(function()
    {
        var TDIM = parseInt($("#tdim").val());
        var ETPD=parseInt($("#etpd").val());
        // var ETAD=parseInt($("#etad").val());
        var ETAD= TDIM-ETPD;
        $("#etad").val(ETAD)
    });

    $("#tdim, #etpd, #ecld, #epd, #epds,#etpd,#ebs").keyup(function()
    {
        var EPDS = parseInt($("#epds").val());
        var ETPD = parseInt($("#etpd").val());
        var EBS= EPDS*ETPD;
         $("#ebs").val(EBS)

    });

    $("#month").change(function()
    {
        var year = new Date().getFullYear();
        var month= parseInt($("#month").val());
        var maxdays=31;
        
        if(month === 2)
        {
            if((year%4===0 && year % 100 !==0) || (year % 400 ===0))
            {
                maxdays=29;
            }
            else
            {
                maxdays=28;
            }
        }
        else if ([4,6,9,11].includes(month))
        {
            maxdays=30;
        }
        else
        {
            maxdays=31;
        }

        $("#tdim").attr("max", maxdays);
        var currentVal = parseInt($("#tdim").val()) || 0;
        if(currentVal > maxdays) $("#tdim").val(maxdays); 
    });

        $("#tdim").keyup( function()
        {
            var max = parseInt($(this).attr("max")) || 31;
            var val = parseInt($(this).val()) || 0;

            if(val > max){
                $(this).val(max);  
            }
            else if(val < 1){
                $(this).val(""); 
            }
         });
         $("#ecld").keyup( function(){
        var TDIM = parseInt($("#tdim").val());
        var EPD = parseInt($("#epd").val());
        var ECLD = parseInt($("#ecld").val());

        if(ECLD + EPD > TDIM){
            $("#ecld").val(TDIM - EPD);
        } else if(val < 0){
            $("#tdim").val(0);
        }

        // Update Total Present Days
        var ETPD = EPD + (parseInt($("#epd").val()));
        $("#etpd").val(ETPD);

        // Update Total Absent Days
        $("#etad").val(TDIM - ETPD);

        // Update Basic Salary
        var EPDS = parseInt($("#epds").val()) ;
        $("#ebs").val(EPDS * ETPD);
    });
    $(document).ready(function() {

    function calculate_total_salary(){
        var EBS = parseFloat($("#ebs").val()) ;
        var HR = parseFloat($("#hr").val()) ;
        var Travel = parseFloat($("#travel").val()) ;
        var SD = parseFloat($("#sd").val()) ;
        var MB = parseFloat($("#mb").val()) ;
        var Food = parseFloat($("#Food").val()) ;

        var HR_amt     = (HR / 100) * EBS;
        var Travel_amt = (Travel / 100) * EBS;
        var SD_amt     = (SD / 100) * EBS;
        var MB_amt     = (MB / 100) * EBS;
        var Food_amt   = (Food / 100) * EBS;

        // 🔹 FIX: Always update spans here
        $("#hr").next("span").text(  HR_amt);
        $("#travel").next("span").text( Travel_amt);
        $("#sd").next("span").text( SD_amt);
        $("#mb").next("span").text( MB_amt);
        $("#Food").next("span").text( Food_amt);

        var final_addition = HR_amt + Travel_amt + SD_amt + MB_amt + Food_amt;
        $("#final_amount").val(final_addition);
        $("#emp_total_salary").val((EBS + final_addition));
    }

    function calculate_basic_salary(){
        var TDIM = parseInt($("#tdim").val()) ;
        var EPD = parseInt($("#epd").val()) ;
        var ECLD = parseInt($("#ecld").val()) ;

        var ETPD = EPD + ECLD;
        $("#etpd").val(ETPD);

        $("#etad").val(TDIM - ETPD);
        $("#eabsentd").val(TDIM - EPD);

        var EPDS = parseFloat($("#epds").val());
        $("#ebs").val((EPDS * ETPD));

        // 🔹 FIX: Update HR/allowance spans after basic salary calculation
        calculate_total_salary();
    }

    $("#epd, #ecld, #tdim, #epds").on("input", calculate_basic_salary);
    $("#hr, #travel, #sd, #mb, #Food").on("input", calculate_total_salary);

});
$("#year_date").on("input change", function() {
        if ($("#year_date").val()) {  
            $("#month").prop("disabled", false);
        } else {
            $("#month").prop("disabled", true);
        }
    });
     $("#month").on("change", function() {
        if ($("#month").val()) {  
            $("#tdim, #epds, #epd, #eabsentd").prop("disabled", false);
        } else {
            $("#tdim, #epds, #epd, #eabsentd").prop("disabled", true);
        }
    });
    var year = parseInt($("#year_date").val()) || new Date().getFullYear();
    $(document).ready(function()
{
    
    $("#epd").keyup(function()
    {
        var TDIM = parseInt($("#tdim").val());
        var EPDS = parseInt($("#epds").val());
        var EPD = parseInt($("#epd").val());
        var EAD = parseInt($("#eabsentd").val());
        EAD = TDIM - EPD;
        $("#eabsentd").val(EAD);
        // var CL=parseInt($("#cl_days").val());
    });
    $(".cl_days").click(function()
    {
        var selected=$(".cl_days:checked").val();
        if(selected==="yes")
        {
            $("#cl_fields").show();
        }
        if(selected==="No")
        {
            $("#cl_fields").hide();
        }

    });

    $("#ecld, #epd").keyup(function(){
    var ECLD=parseInt($("#ecld").val()); 
    var ETPD=parseInt($("#etpd").val());
    var ETAD=parseInt($("#etad").val());
    var EBS=parseInt($("#ebs").val());
    var EPD = parseInt($("#epd").val());
    ETPD= ECLD+EPD;
    $("#etpd").val(ETPD)
    });

    $("#tdim, #etpd, #ecld, #epd").keyup(function()
    {
        var TDIM = parseInt($("#tdim").val());
        var ETPD=parseInt($("#etpd").val());
        // var ETAD=parseInt($("#etad").val());
        var ETAD= TDIM-ETPD;
        $("#etad").val(ETAD)
    });

    $("#tdim, #etpd, #ecld, #epd, #epds,#etpd,#ebs").keyup(function()
    {
        var EPDS = parseInt($("#epds").val());
        var ETPD = parseInt($("#etpd").val());
        var EBS= EPDS*ETPD;
         $("#ebs").val(EBS)

    });

    $("#month").change(function()
    {
        var year = new Date().getFullYear();
        var month= parseInt($("#month").val());
        var maxdays=31;
        
        if (month === 2) {
            if (isLeapYear(year)) {
                maxdays = 29;
                leapYearMsg = " (Leap Year)";
            } else {
                maxdays = 28;
            }
        }
        else if ([4,6,9,11].includes(month))
        {
            maxdays=30;
        }
        else
        {
            maxdays=31;
        }

        $("#tdim").attr("max", maxdays);
        var currentVal = parseInt($("#tdim").val()) || 0;
        if(currentVal > maxdays) $("#tdim").val(maxdays); 
    });

        $("#tdim").keyup( function()
        {
            var max = parseInt($(this).attr("max")) || 31;
            var val = parseInt($(this).val()) || 0;

            if(val > max){
                $(this).val(max);  
            }
            else if(val < 1){
                $(this).val(""); 
            }
         });
         $("#ecld").keyup( function(){
        var TDIM = parseInt($("#tdim").val());
        var EPD = parseInt($("#epd").val());
        var ECLD = parseInt($("#ecld").val());

        if(ECLD + EPD > TDIM){
            $("#ecld").val(TDIM - EPD);
        } else if(val < 0){
            $("#tdim").val(0);
        }

        // Update Total Present Days
        var ETPD = EPD + (parseInt($("#epd").val()));
        $("#etpd").val(ETPD);

        // Update Total Absent Days
        $("#etad").val(TDIM - ETPD);

        // Update Basic Salary
        var EPDS = parseInt($("#epds").val()) ;
        $("#ebs").val(EPDS * ETPD);
    });
    $(document).ready(function() {

    function calculate_total_salary(){
        var EBS = parseFloat($("#ebs").val()) ;
        var HR = parseFloat($("#hr").val()) ;
        var Travel = parseFloat($("#travel").val()) ;
        var SD = parseFloat($("#sd").val()) ;
        var MB = parseFloat($("#mb").val()) ;
        var Food = parseFloat($("#Food").val()) ;

        var HR_amt     = (HR / 100) * EBS;
        var Travel_amt = (Travel / 100) * EBS;
        var SD_amt     = (SD / 100) * EBS;
        var MB_amt     = (MB / 100) * EBS;
        var Food_amt   = (Food / 100) * EBS;

        // 🔹 FIX: Always update spans here
        $("#hr").next("span").text(  HR_amt);
        $("#travel").next("span").text( Travel_amt);
        $("#sd").next("span").text( SD_amt);
        $("#mb").next("span").text( MB_amt);
        $("#Food").next("span").text( Food_amt);

        var final_addition = HR_amt + Travel_amt + SD_amt + MB_amt + Food_amt;
        $("#final_amount").val(final_addition);
        $("#emp_total_salary").val((EBS + final_addition));
    }

    function calculate_basic_salary(){
        var TDIM = parseInt($("#tdim").val()) ;
        var EPD = parseInt($("#epd").val()) ;
        var ECLD = parseInt($("#ecld").val()) ;

        var ETPD = EPD + ECLD;
        $("#etpd").val(ETPD);

        $("#etad").val(TDIM - ETPD);
        $("#eabsentd").val(TDIM - EPD);

        var EPDS = parseFloat($("#epds").val());
        $("#ebs").val((EPDS * ETPD));

        // 🔹 FIX: Update HR/allowance spans after basic salary calculation
        calculate_total_salary();
    }

    $("#epd, #ecld, #tdim, #epds").on("input", calculate_basic_salary);
    $("#hr, #travel, #sd, #mb, #Food").on("input", calculate_total_salary);

});
$("#year_date").on("input change", function() {
        if ($("#year_date").val()) {  
            $("#month").prop("disabled", false);
        } else {
            $("#month").prop("disabled", true);
        }
    });
     $("#month").on("change", function() {
        if ($("#month").val()) {  
            $("#tdim, #epds, #epd, #eabsentd").prop("disabled", false);
        } else {
            $("#tdim, #epds, #epd, #eabsentd").prop("disabled", true);
        }
    });
    var year = parseInt($("#year_date").val()) || new Date().getFullYear();
});
$(document).ready(function() {
    // Populate year dropdown
    let startYear = 1990;
    let endYear = new Date().getFullYear();
    for (let i = endYear; i >= startYear; i--) {
        $('#year_date').append($('<option/>').val(i).text(i));
    }
});





  





    



