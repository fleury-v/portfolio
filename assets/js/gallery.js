$(document).ready(function () {
  $("ul.hover_block li").hover(
    function () {
      $(this)
        .find("img")
        .animate({ opacity: 0.1 }, { queue: false, duration: 200 });
    },
    function () {
      $(this)
        .find("img")
        .animate({ opacity: 1 }, { queue: false, duration: 300 });
    }
  );
});