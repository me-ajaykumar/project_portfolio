document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    document.getElementById("message").innerHTML =
    "Thank you! Your message has been received.";

    this.reset();
});