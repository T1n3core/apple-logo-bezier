"use strict";


// Draw the Apple-style mark using Canvas bezier curves.
function drawBezierAppleLogo() {
  const canvas = document.getElementById("bezier-apple-logo");
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  // The canvas is 3x its displayed dimensions for high-DPI rendering.
  context.scale(3, 3);
  context.fillStyle = "#1d1d1f";

  context.beginPath();

  // Body.
  context.moveTo(12.152, 6.896);
  context.bezierCurveTo(11.204, 6.896, 9.737, 5.818, 8.192, 5.856);
  context.bezierCurveTo(6.152, 5.883, 4.282, 7.039, 3.231, 8.87);
  context.bezierCurveTo(1.114, 12.545, 2.685, 17.973, 4.75, 20.96);
  context.bezierCurveTo(5.763, 22.414, 6.958, 24.05, 8.542, 23.999);
  context.bezierCurveTo(10.062, 23.934, 10.632, 23.012, 12.477, 23.012);
  context.bezierCurveTo(14.308, 23.012, 14.827, 23.999, 16.437, 23.96);
  context.bezierCurveTo(18.074, 23.934, 19.113, 22.48, 20.113, 21.012);
  context.bezierCurveTo(21.269, 19.324, 21.749, 17.687, 21.775, 17.597);
  context.bezierCurveTo(21.736, 17.584, 18.593, 16.376, 18.555, 12.74);
  context.bezierCurveTo(18.529, 9.7, 21.035, 8.246, 21.152, 8.181);
  context.bezierCurveTo(19.723, 6.091, 17.529, 5.857, 16.762, 5.805);
  context.bezierCurveTo(14.762, 5.649, 13.087, 6.896, 12.152, 6.896);

  context.closePath();
  context.fill();

  // Leaf.
  context.beginPath();
  context.moveTo(15.53, 3.83);
  context.bezierCurveTo(16.373, 2.818, 16.93, 1.403, 16.775, 0);
  context.bezierCurveTo(15.568, 0.052, 14.113, 0.805, 13.243, 1.818);
  context.bezierCurveTo(12.463, 2.714, 11.789, 4.156, 11.97, 5.532);
  context.bezierCurveTo(13.308, 5.636, 14.686, 4.844, 15.53, 3.83);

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
