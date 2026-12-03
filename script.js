"use strict";

// Draw the Apple-style mark on the Apple Card tile with Canvas bezier curves.
function drawBezierAppleLogo() {
  const canvas = document.getElementById("bezier-apple-logo");
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  // The canvas is 3x its displayed dimensions for a sharper result on high-DPI screens.
  context.scale(3, 3);
  context.fillStyle = "#1d1d1f";

  // Leaf.
  context.beginPath();
  context.moveTo(16.4, 10.2);
  context.bezierCurveTo(15.7, 6.4, 18.4, 2.1, 23.2, 0.8);
  context.bezierCurveTo(24.4, 5.1, 21.8, 9.3, 16.4, 10.2);
  context.closePath();
  context.fill();

  // Body. The inward curve on the upper-right side suggests the familiar bite.
  context.beginPath();
  context.moveTo(16.4, 13);
  context.bezierCurveTo(13.7, 13, 11.6, 14.7, 9.3, 14.7);
  context.bezierCurveTo(7.4, 14.7, 5.9, 13.1, 4.2, 13.1);
  context.bezierCurveTo(1.7, 13.1, 0.6, 16.1, 0.6, 19.5);
  context.bezierCurveTo(0.6, 24.7, 4, 30.7, 6.8, 33.8);
  context.bezierCurveTo(8.1, 35.2, 9.4, 35.8, 10.9, 35.4);
  context.bezierCurveTo(12.3, 35.1, 13.5, 34.2, 15.2, 34.2);
  context.bezierCurveTo(16.9, 34.2, 18.2, 35.4, 19.8, 35.4);
  context.bezierCurveTo(21.5, 35.4, 23.2, 33.1, 24.9, 30.3);
  context.bezierCurveTo(26, 28.5, 26.8, 26.5, 27.5, 24.5);
  context.bezierCurveTo(24.1, 23.2, 22, 20.6, 22, 17.4);
  context.bezierCurveTo(22, 14.9, 23.3, 12.7, 25.5, 11.3);
  context.bezierCurveTo(23.7, 9.6, 21.1, 9.2, 18.8, 10.3);
  context.bezierCurveTo(17.8, 10.8, 17, 11.5, 16.4, 13);
  context.closePath();
  context.fill();
}

function showHomepageNotice() {
  const message = "This is only a replica of the Apple homepage.";

  if (window.Swal && typeof window.Swal.fire === "function") {
    window.Swal.fire({
      title: "Homepage replica",
      text: message,
      icon: "info",
      confirmButtonText: "Got it",
      confirmButtonColor: "#0071e3"
    });
    return;
  }

  // Fallback in case the SweetAlert2 CDN cannot be reached.
  window.alert(message);
}

function attachHomepageNotices() {
  // The page uses links for its Apple-style calls to action and buttons for carousel dots.
  // Treat both as controls so every clickable item displays the same notice.
  document.querySelectorAll("a, button").forEach((control) => {
    control.addEventListener("click", (event) => {
      if (control instanceof HTMLAnchorElement) {
        event.preventDefault();
      }
      showHomepageNotice();
    });
  });
}

function attachCarouselControls() {
  const track = document.querySelector(".carousel");
  if (!track) return;

  const cards = track.querySelectorAll(".show-card");
  const dots = document.querySelectorAll(".dots button");
  const firstCard = cards[0];
  if (!firstCard) return;

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      const cardWidth = firstCard.getBoundingClientRect().width;
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      track.scrollTo({
        left: index * (cardWidth + gap),
        behavior: "smooth"
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  drawBezierAppleLogo();
  attachHomepageNotices();
  attachCarouselControls();
});
