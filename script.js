// Select all gallery images
let images = document.querySelectorAll(".gallery img");

// Lightbox elements
let lightbox = document.getElementById("lightbox");
let lightboxImage = document.getElementById("lightboxImage");

// Store current image index
let currentIndex = 0;



// Open Image
function openImage(index) {

    currentIndex = index;
    lightbox.style.display = "flex";
    lightboxImage.src = images[currentIndex].src;
}


// Close Lightbox
function closeImage() {

    lightbox.style.display = "none";
}


// Next Image
function nextImage() {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    lightboxImage.src = images[currentIndex].src;
}


// Previous Image
function previousImage() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    lightboxImage.src = images[currentIndex].src;
}


// Filter Images
function filterImages(category) {

    images.forEach(function(image) {

        if (category === "all") {

            image.style.display = "block";

        } else if (image.classList.contains(category)) {

            image.style.display = "block";

        } else {

            image.style.display = "none";
        }
    });
}


// Close Lightbox by Clicking Background
lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        closeImage();
    }

});


// Keyboard Controls
document.addEventListener("keydown", function(event) {

    if (lightbox.style.display === "flex") {

        if (event.key === "ArrowRight") {
            nextImage();
        }

        if (event.key === "ArrowLeft") {
            previousImage();
        }

        if (event.key === "Escape") {
            closeImage();
        }
    }

});