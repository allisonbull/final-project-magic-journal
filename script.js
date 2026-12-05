// =====================================================
// WRITE PAGE
// (bold / italic / underline / bullets are in editor.js)
// =====================================================

// ---------- Prompt dropdown ----------
var dropdown = document.querySelector(".prompt-dropdown");
var label = document.querySelector(".prompt-label");
var options = document.querySelectorAll(".prompt-option");

// Ideas that show in the writing box after a prompt is picked.
// The names on the left must match the dropdown options exactly.
var promptIdeas = {
    "Free response": [
        "What's on your mind? Click here and start typing . . ."
    ],
    "Tell journal . . .": [
        "about a time when you last felt excited . . .",
        "about something that made you laugh this week . . .",
        "about a place that makes you feel calm . . .",
        "about someone you are grateful for . . .",
        "about something you are looking forward to . . .",
        "about a memory you keep coming back to . . ."
    ],
    "write a poem about . . .": [
        "the way it looks outside right now . . .",
        "your favorite color . . .",
        "a song you can't stop playing . . .",
        "the last dream you remember . . .",
        "something small you noticed today . . .",
        "a place you want to go . . ."
    ],
    "???": [
        "What's on your mind? Click here and start typing . . ."
    ]
};

var firstPage = document.querySelector(".left-text");

// Puts a random idea for this prompt into the writing box's hint text
function showRandomIdea(promptName) {
    var ideas = promptIdeas[promptName];
    if (ideas) {
        var number = Math.floor(Math.random() * ideas.length);
        firstPage.setAttribute("data-placeholder", ideas[number]);
    }
}

// Show a prompt in the bar, close the dropdown, and update the hint text
function choosePrompt(text) {
    label.textContent = text;
    dropdown.removeAttribute("open");
    showRandomIdea(text);
}

// How a prompt starts when the dice shows a full prompt by itself
var promptStarts = {
    "Tell journal . . .": "Tell journal ",
    "write a poem about . . .": "Write a poem about "
};

// The dice only changes the idea in the writing box. The dropdown stays as it is.
function rollDice() {
    var current = label.textContent;
    var ideas = promptIdeas[current];

    if (ideas && ideas.length > 1) {
        // A prompt is picked: show a new idea for that same prompt
        showRandomIdea(current);
    } else {
        // Nothing picked yet (or Free response / ???): show a full random prompt
        var names = Object.keys(promptStarts);
        var name = names[Math.floor(Math.random() * names.length)];
        var list = promptIdeas[name];
        var idea = list[Math.floor(Math.random() * list.length)];
        firstPage.setAttribute("data-placeholder", promptStarts[name] + idea);
    }
}

options.forEach(function (option) {
    option.addEventListener("click", function () {
        choosePrompt(option.textContent);
    });
});

// The dice shows a random idea in the writing box
document.querySelector(".dice-button").addEventListener("click", rollDice);


// ---------- Save and Forget ----------
var pages = document.querySelectorAll(".entry-text");
var saveButton = document.querySelector(".save-button");
var forgetButton = document.querySelector(".forget-button");

// If the writing area looks empty, clear it so the hint text comes back
pages.forEach(function (page) {
    page.addEventListener("input", function () {
        if (page.textContent === "" && !page.querySelector("ul")) {
            page.innerHTML = "";
        }
    });
});

// Bring back the saved entry when the page opens
var savedEntry = localStorage.getItem("magicJournalEntry");
if (savedEntry) {
    var savedPages = JSON.parse(savedEntry);
    pages[0].innerHTML = savedPages[0];
    pages[1].innerHTML = savedPages[1];
}

// Save: keeps the entry in this browser
saveButton.addEventListener("click", function () {
    var entry = [pages[0].innerHTML, pages[1].innerHTML];
    localStorage.setItem("magicJournalEntry", JSON.stringify(entry));

    saveButton.textContent = "Saved!";
    setTimeout(function () {
        saveButton.textContent = "Save";
    }, 1500);
});

// Empties both pages and the saved copy
function clearEntry() {
    pages[0].innerHTML = "";
    pages[1].innerHTML = "";
    localStorage.removeItem("magicJournalEntry");
}

var isReleasing = false;

// Forget: deletes the entry for good
forgetButton.addEventListener("click", function () {
    var hasText = pages[0].textContent.trim() !== "" || pages[1].textContent.trim() !== "";

    // Writing done under the ??? prompt gets a special goodbye animation
    if (label.textContent === "???" && hasText) {
        if (isReleasing) {
            return;
        }
        isReleasing = true;

        pages.forEach(function (page) {
            page.classList.add("releasing");
        });

        // After the 2 second animation, clear everything
        setTimeout(function () {
            clearEntry();
            pages.forEach(function (page) {
                page.classList.remove("releasing");
            });
            isReleasing = false;
        }, 2000);
    } else {
        clearEntry();
    }
});