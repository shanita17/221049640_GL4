//NOTES HAVE BEEN MADE FOR PERSONAL UNDERSTANDING!!!-------------------------------

// Step 1: Grab the elements we need from the HTML
let picsDiv = document.getElementById("pics");
let favDiv = document.getElementById("favorites");
let actionsList = document.getElementById("actions");

// Step 2: Set up tracking variables
let remaining = 6; // how many images are left to select
let favouriteCount = 0; // how many images are in favourites

// Step 3: Remember the original order of images before anything moves
let originalOrder = Array.from(picsDiv.getElementsByTagName("img"));

// Step 4: Create and add a counter paragraph above the pics div
let counterEl = document.createElement("p");
picsDiv.parentNode.insertBefore(counterEl, picsDiv);
counterEl.textContent = "Remaining images to select: " + remaining;

// Step 5: Create and add a confirmation paragraph above the counter
let confirmEl = document.createElement("p");
picsDiv.parentNode.insertBefore(confirmEl, counterEl);

// -------------WHEN AN IMAGE IN PICS IS CLICKED ---------------------------------------------
picsDiv.addEventListener("click", function (event) {
  // Ignore clicks that are not on an image
  if (event.target.tagName !== "IMG") return;

  let img = event.target;

  // Update the scores
  favouriteCount++;
  remaining--;

  // Give it a green border
  img.style.border = "3px solid green";

  // Move the image into the favourites fieldset
  favDiv.appendChild(img);

  // Add a bullet point to the actions list
  let li = document.createElement("li");
  li.textContent = "Moved " + img.src + " to favorites";
  actionsList.appendChild(li);

  // Show a confirmation message
  confirmEl.textContent =
    "Image selected as favorite number " + favouriteCount + ".";

  // If all 6 have been selected show a final message
  if (remaining === 0) {
    confirmEl.textContent = "All images have been selected!";
  }

  // Update the counter on screen
  counterEl.textContent = "Remaining images to select: " + remaining;
});

// ---------------WHEN AN IMAGE IN FAVOURITES IS CLICKED -------------------------
favDiv.addEventListener("click", function (event) {
  // Ignore clicks that are not on an image
  if (event.target.tagName !== "IMG") return;

  let img = event.target;

  // Update the scores
  favouriteCount--;
  remaining++;

  // Remove the green border
  img.style.border = "";

  // Find what position this image was in originally (0, 1, 2, 3, 4, or 5)
  let imgIndex = originalOrder.indexOf(img);

  // Look at what images are still in picsDiv
  let imgsStillInPics = Array.from(picsDiv.getElementsByTagName("img"));

  // Try to find the correct spot to put the image back
  let putBack = false;

  for (let i = 0; i < imgsStillInPics.length; i++) {
    // What position was this image originally?
    let thisImgIndex = originalOrder.indexOf(imgsStillInPics[i]);

    // If this image was originally AFTER ours, insert our image before it
    if (thisImgIndex > imgIndex) {
      picsDiv.insertBefore(img, imgsStillInPics[i]);
      putBack = true;
      break;
    }
  }

  // If no image was found after it, just add it to the end
  if (putBack === false) {
    picsDiv.appendChild(img);
  }

  // Add a bullet point to the actions list
  let li = document.createElement("li");
  li.textContent = "Reverted " + img.src + " back to the main list";
  actionsList.appendChild(li);

  // Update the confirmation and counter
  confirmEl.textContent = "Image reverted back to the main list.";
  counterEl.textContent = "Remaining images to select: " + remaining;
});
