//NOTES HAVE BEEN MADE FOR PERSONAL UNDERSTANDING!!!-------------------------------
// Step 1: Grab all the elements we need from the HTML
let compareBtn = document.getElementById("compare-btn");
let clearBtn = document.getElementById("clear-btn");
let expectedArea = document.getElementById("expected");
let actualArea = document.getElementById("actual");
let resultList = document.getElementById("result");
let validationMsg = document.getElementById("validation-msg");

//-------------------- COMPARE BUTTON ------------------------------
compareBtn.addEventListener("click", function () {
  // Step 2: Wipe the screen clean before every new comparison
  // (so old results don't stack up)
  resultList.innerHTML = "";
  resultList.className = "";
  validationMsg.textContent = "";

  // Also remove the "Texts are different" heading if it was added before
  let oldHeader = document.getElementById("diff-header");
  if (oldHeader) {
    oldHeader.remove();
  }

  // Step 3: Read what the user typed into each text area
  let expectedText = expectedArea.value;
  let actualText = actualArea.value;

  // Step 4: Validation – if BOTH boxes are empty, warn the user and stop
  if (expectedText.trim() === "" && actualText.trim() === "") {
    validationMsg.textContent =
      "Please enter text in both text areas before comparing.";
    return; // stop here, don't run the rest of the function
  }

  // Step 5: Split each block of text into an array of lines
  // e.g. "apple\nbanana" becomes ["apple", "banana"]
  let expectedLines = expectedText.split("\n");
  let actualLines = actualText.split("\n");

  // Step 6: Find the length of whichever array is longer
  // so we can loop through ALL lines, not just the shorter one
  let maxLen = Math.max(expectedLines.length, actualLines.length);

  // Step 7: Loop through every line and compare them
  let diffs = []; // empty list to collect any differences we find

  for (let i = 0; i < maxLen; i++) {
    let expLine = expectedLines[i]; // the line from the expected box
    let actLine = actualLines[i]; // the line from the actual box

    // If the two lines don't match, save the difference
    if (expLine !== actLine) {
      diffs.push({
        lineNum: i + 1, // line numbers start at 1, not 0
        expected: expLine,
        actual: actLine,
      });
    }
  }

  // Step 8: Check if the two text areas have a different number of lines
  let lengthsDiffer = expectedLines.length !== actualLines.length;

  // -----------------------Step 9: Show the results---------------------------------------

  if (diffs.length === 0 && !lengthsDiffer) {
    // ── No differences at all ──
    resultList.className = "nochange"; // green background from CSS

    let li = document.createElement("li");
    li.textContent = "No differences found";
    resultList.appendChild(li);
  } else {
    //--------------------------""There are differences""----------------
    resultList.className = "change"; // red background from CSS

    // Add a heading above the list saying "Texts are different"
    let header = document.createElement("p");
    header.id = "diff-header";
    header.textContent = "Texts are different";
    resultList.parentNode.insertBefore(header, resultList);

    // For each difference, add a list item showing what was expected vs actual
    for (let i = 0; i < diffs.length; i++) {
      let diff = diffs[i];

      // If a line is missing entirely, show "(missing)" instead of undefined
      let expDisplay =
        diff.expected !== undefined ? diff.expected : "(missing)";
      let actDisplay = diff.actual !== undefined ? diff.actual : "(missing)";

      let li = document.createElement("li");
      li.textContent =
        "Line " +
        diff.lineNum +
        ":\n" +
        "  < " +
        expDisplay +
        "\n" +
        "  > " +
        actDisplay;

      resultList.appendChild(li);
    }

    // If the number of lines is different, add that message at the bottom
    if (lengthsDiffer) {
      let li = document.createElement("li");
      li.textContent =
        "Lengths differ: < " +
        expectedLines.length +
        ", > " +
        actualLines.length;
      resultList.appendChild(li);
    }
  }
});

//------------------------------CLEAR BUTTON ----------------------------------------------
clearBtn.addEventListener("click", function () {
  // Wipe both text areas
  expectedArea.value = "";
  actualArea.value = "";

  // Remove the results list and its styling
  resultList.innerHTML = "";
  resultList.className = "";

  // Remove the validation message
  validationMsg.textContent = "";

  // Remove the "Texts are different" heading if it exists
  let oldHeader = document.getElementById("diff-header");
  if (oldHeader) {
    oldHeader.remove();
  }
});
