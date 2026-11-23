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
        "what you would tell yourself a year ago . . .",
        "three things you want to remember about today . . .",
        "a question you want answered . . .",
        "the strangest thing that happened lately . . .",
        "a rule you would add to the world . . .",
        "what your perfect day would look like . . ."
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

// Pick any one of the dropdown options at random
function chooseRandomPrompt() {
    var number = Math.floor(Math.random() * options.length);
    choosePrompt(options[number].textContent);
}

options.forEach(function (option) {
    option.addEventListener("click", function () {
        choosePrompt(option.textContent);
    });
});

// The dice picks a random prompt
document.querySelector(".dice-button").addEventListener("click", chooseRandomPrompt);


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

// Forget: deletes the entry for good
forgetButton.addEventListener("click", function () {
    pages[0].innerHTML = "";
    pages[1].innerHTML = "";
    localStorage.removeItem("magicJournalEntry");
});