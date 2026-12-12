// Cristian Villarreal 12/11/26
"use strict";

// connect html id elements to js variables
// gallery div elements
const imgElement = document.querySelector("#gallery");
const captionElement = document.querySelector("#artist-name");
const headingElement = document.querySelector("#gallery-heading");
const titleElement = document.querySelector("#album-title");

// button elements
const nextButton = document.querySelector("#next");
const prevButton = document.querySelector("#prev");

// object holding album images, artist names, and album titles
const albums = [
    {
        src: "album1.jpg",
        alt: "Skepta",
        title: "The Fork and Knife"
    },
    {
        src: "album2.jpg",
        alt: "Z-Ro",
        title: "The Ghetto Gospel"
    },
    {
        src: "album3.jpg",
        alt: "Isaiah Rashad",
        title: "IT'S BEEN AWFUL"
    },
    {
        src: "album4.jpg",
        alt: "Drake",
        title: "ICEMAN"
    },
    {
        src: "album5.jpg",
        alt: "Action Bronson",
        title: "Planet Frog"
    }
];

// track current album
let currentAlbum = 0; // the first image starts at index 0 

function showAlbum(index) {
    const album = albums[index];

    // the image gets updated with the information stored inside the object
    imgElement.src = album.src;
    imgElement.alt = album.alt;

    // the artist name gets updated from the object
    captionElement.textContent = album.alt;

    // update the album title from the object
    titleElement.textContent = album.title;

    // index + 1 is used 
    headingElement.textContent = `Album ${index + 1} of ${albums.length}`;
}

// show the first album
showAlbum(currentAlbum);

// next button handling
function handleNextClick() {
    // increase currentAlbum value to move forward to the next image
    currentAlbum++;
    
    // reset currentAlbum counter after last available image to continue looping
    if (currentAlbum >= albums.length) {
        currentAlbum = 0;
    }

    showAlbum(currentAlbum);
}

// previous button handling
function handlePrevClick() {
    // decrease currentAlbum value to move backwards to previous image
    currentAlbum--;

    if (currentAlbum < 0) {

        // the -1 is because indexx starts at 0.
        // set currentAlbum to albums.length - 1 to continue cycling through carousel
        currentAlbum = albums.length - 1;
    }

    showAlbum(currentAlbum);
}

// connectthe functions to the button for when a user clicks on the button
nextButton.addEventListener("click", handleNextClick);
prevButton.addEventListener("click", handlePrevClick);

/*
************************************** READ ME ****************************************

This project showed me the foundation to how a common website feature works. This was
a fun way to see how eventListeners and objects work to interect with webistes.

***************************************************************************************
*/ 