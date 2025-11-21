document.getElementById("registrationForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("popup").style.display = "flex";

    setTimeout(() => {
        document.getElementById("popup").style.display = "none";
        this.reset();
    }, 3000);
});
