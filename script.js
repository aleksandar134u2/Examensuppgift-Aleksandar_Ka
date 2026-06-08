document.addEventListener("keydown", function(event) {

    let key = document.querySelector(
        `[data-key="${event.key}"]`
    );

    if (key) {
        key.classList.add("active");
    }
});

document.addEventListener("keyup", function(event) {

    let key = document.querySelector(
        `[data-key="${event.key}"]`
    );

    if (key) {
        key.classList.remove("active");
    }
});