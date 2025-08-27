(function ($) {
  $("#sidebar_menu").metisMenu();
  $("#admin_profile_active").metisMenu();

  $(".bell_notification_clicker").on("click", function () {
    $(".Menu_NOtification_Wrap").toggleClass("active");
  });
  $(".open_miniSide").click(function () {
    $(".sidebar").toggleClass("mini_sidebar");
    $(".main_content ").toggleClass("full_main_content");
    $(".footer_part ").toggleClass("full_footer");
  });
  $(".sidebar_icon").on("click", function () {
    $(".sidebar").toggleClass("active_sidebar");
  });
  $(".sidebar_close_icon i").on("click", function () {
    $(".sidebar").removeClass("active_sidebar");
  });
  $(document).click(function (event) {
    if (!$(event.target).closest(".sidebar_icon, .sidebar").length) {
      $("body").find(".sidebar").removeClass("active_sidebar");
    }
  });
  $(document).click(function (event) {
    if (
      !$(event.target).closest(
        ".bell_notification_clicker ,.Menu_NOtification_Wrap"
      ).length
    ) {
      $("body").find(".Menu_NOtification_Wrap").removeClass("active");
    }
  });

  $("#sidebar_menu").find("a").removeClass("active");
  $("#sidebar_menu").find("li").removeClass("mm-active");
  $("#sidebar_menu").find("li ul").removeClass("mm-show");
  var current = window.location.pathname;
  console.log(current.indexOf());

  $("#sidebar_menu >li a").filter(function () {
    var link = $(this).attr("href");
    console.log(current.indexOf(link));
    if (link) {
      if (current.indexOf(link) != -1) {
        console.log("hello");
        $(this)
          .parents()
          .parents()
          .children("ul.mm-collapse")
          .addClass("mm-show")
          .closest("li")
          .addClass("mm-active");
        $(this).addClass("active");
        return false;
      }
    }
  });
})(jQuery);

// Date Picker
$(function () {
  $("#datepicker").datepicker({
    dateFormat: "dd-mm-yy",
    duration: "fast",
  });
  $("#createdate").datepicker({
    dateFormat: "dd-mm-yy",
    duration: "fast",
  });
  $("#receiveddate").datepicker({
    dateFormat: "dd-mm-yy",
    duration: "fast",
  });
});

// Process Bar

