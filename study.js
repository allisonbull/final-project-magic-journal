// =====================================================
// STUDY PAGE
// (bold / italic / underline / bullets are in editor.js)
// =====================================================

// ---------- Pomodoro timers ----------
var timers = [];

// Turns a number of seconds into text like 25:00 or 4:07
function formatTime(totalSeconds) {
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    if (seconds < 10) {
        seconds = "0" + seconds;
    }
    return minutes + ":" + seconds;
}

// Sets up one timer box (the time text + its button)
function makeTimer(timerBox, minutes) {
    var timeText = timerBox.querySelector(".timer-time");
    var button = timerBox.querySelector(".timer-start");
    var secondsLeft = minutes * 60;
    var interval = null;
    var endTime = 0;

    // Stops the clock ticking
    function stopClock() {
        clearInterval(interval);
        interval = null;
    }

    // Runs 4 times a second and updates the time on screen
    function tick() {
        secondsLeft = Math.ceil((endTime - Date.now()) / 1000);

        if (secondsLeft <= 0) {
            secondsLeft = 0;
            stopClock();
            button.textContent = "Reset";
        }

        timeText.textContent = formatTime(secondsLeft);
    }

    // The timer object, so other timers can pause this one
    var timer = {
        pause: function () {
            if (interval !== null) {
                stopClock();
                button.textContent = "Resume";
            }
        }
    };

    button.addEventListener("click", function () {
        // Running right now: pause it
        if (interval !== null) {
            timer.pause();
            return;
        }

        // Finished: put it back to the full time
        if (secondsLeft === 0) {
            secondsLeft = minutes * 60;
            timeText.textContent = formatTime(secondsLeft);
            button.textContent = "Start";
            return;
        }

        // Start (or resume). Pause the other timer first.
        timers.forEach(function (other) {
            other.pause();
        });
        endTime = Date.now() + secondsLeft * 1000;
        interval = setInterval(tick, 250);
        button.textContent = "Pause";
    });

    return timer;
}

var timerBoxes = document.querySelectorAll(".timer-set");
timers.push(makeTimer(timerBoxes[0], 25));
timers.push(makeTimer(timerBoxes[1], 5));


// ---------- Save ----------
// The three typing areas: to-do list, notes, and more notes
var boxes = document.querySelectorAll(".entry-text");
var saveButton = document.querySelector(".save-button");

// If a notes box looks empty, clear it so the hint text comes back
boxes.forEach(function (box) {
    box.addEventListener("input", function () {
        if (box.textContent === "" && !box.querySelector("ul")) {
            box.innerHTML = "";
        }
    });
});

// Bring back the saved text when the page opens
var savedStudy = localStorage.getItem("magicJournalStudy");
if (savedStudy) {
    var savedBoxes = JSON.parse(savedStudy);
    boxes.forEach(function (box, number) {
        box.innerHTML = savedBoxes[number];
    });
}

// Save: keeps everything in this browser
saveButton.addEventListener("click", function () {
    var contents = [];
    boxes.forEach(function (box) {
        contents.push(box.innerHTML);
    });
    localStorage.setItem("magicJournalStudy", JSON.stringify(contents));

    saveButton.textContent = "Saved!";
    setTimeout(function () {
        saveButton.textContent = "Save";
    }, 1500);
});