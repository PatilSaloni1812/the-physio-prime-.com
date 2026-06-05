document.querySelectorAll(".appointment-form")
.forEach(form => {

    form.addEventListener("submit", function(event){

        event.preventDefault();

        alert(
            "Appointment Request Submitted Successfully!"
        );

    });

});