/* Portfolio home page · Author: Samir Vijay Kumar · © 2026 Samir Vijay Kumar. All rights reserved.
   Each preview plays its three steps once when it scrolls into view. Choosing a step takes over. */
(function () {
  "use strict";
  var STEP = 2400;
  var still = matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll(".work").forEach(function (work) {
    var stage = work.querySelector(".stage");
    var shots = work.querySelectorAll(".shot");
    var buttons = work.querySelectorAll(".steps button");
    var timer = 0;
    var played = false;

    function show(n) {
      shots.forEach(function (s, i) { s.classList.toggle("on", i === n); });
      buttons.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === n)); });
    }
    function stop() {
      clearTimeout(timer);
      work.classList.remove("auto");
    }
    function play(n) {
      show(n);
      timer = setTimeout(function () {
        if (n < shots.length - 1) { play(n + 1); return; }
        stop();
        stage.classList.remove("playing");
        show(0);
      }, STEP);
    }

    show(0);
    buttons.forEach(function (b, i) {
      b.addEventListener("click", function () {
        played = true;
        stop();
        stage.classList.add("in", "playing");
        show(i);
      });
    });

    if (!("IntersectionObserver" in window)) { stage.classList.add("in"); return; }
    new IntersectionObserver(function (entries, seen) {
      if (!entries[0].isIntersecting) return;
      stage.classList.add("in");
      seen.disconnect();
    }, { threshold: 0.15 }).observe(stage);
    new IntersectionObserver(function (entries, seen) {
      if (!entries[0].isIntersecting) return;
      seen.disconnect();
      if (played || still.matches) return;
      played = true;
      timer = setTimeout(function () {
        work.classList.add("auto");
        stage.classList.add("playing");
        play(0);
      }, 700);
    }, { threshold: 0.6 }).observe(stage);
  });
})();
