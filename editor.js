// =====================================================
// BOLD / ITALIC / UNDERLINE / BULLET BUTTONS
// Used by the write page and the study page.
// =====================================================

var formatButtons = [
    { className: "bold-button", command: "bold" },
    { className: "italic-button", command: "italic" },
    { className: "underline-button", command: "underline" },
    { className: "bullet-button", command: "insertUnorderedList" }
];

// Highlights each button while that formatting is on where the cursor is
function updateFormatButtons() {
    formatButtons.forEach(function (item) {
        var button = document.querySelector("." + item.className);
        var isOn = document.queryCommandState(item.command);
        button.classList.toggle("active-tool", isOn);
    });
}

formatButtons.forEach(function (item) {
    var button = document.querySelector("." + item.className);

    // Keeps your text selected when you click the button
    button.addEventListener("mousedown", function (event) {
        event.preventDefault();
    });

    button.addEventListener("click", function () {
        document.execCommand(item.command);
        updateFormatButtons();
    });
});

// Update the highlights whenever the cursor or selection moves
document.addEventListener("selectionchange", updateFormatButtons);