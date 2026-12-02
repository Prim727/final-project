function play(player) {
    
    let computer = Math.floor(Math.random() * 3) + 1;

    console.log("Player:", player);
    console.log("Computer:", computer);

    if (player === computer) {
        window.location.href = "tie.html";
    }

    else if (
        (player === 1 && computer === 3) ||
        (player === 2 && computer === 1) ||
        (player === 3 && computer === 2) 
    ) {
        window.location.href = "victory.html";
    }

    else {
        window.location.href = "defeat.html";
    }
}

document.addEventListener("keydown", function(event1) {
    if (event1.code === "KeyW") {
        event.preventDefault();
        play(1);
    }
});

document.addEventListener("keydown", function(event2) {
    if (event2.code === "KeyA") {
        event.preventDefault();
        play(2);
    }
});

document.addEventListener("keydown", function(event3) {
    if (event3.code === "KeyD") {
        event.preventDefault();
        play(3);
    }
});