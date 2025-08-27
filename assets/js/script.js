$(function() {
    $(".toggle-menu").click(function() {
      $('.slide').toggleClass("open");
    });
  });

    // Hide the extra content initially:
    $('.read-more-content').addClass('hide_content')
    $('.read-more-show, .read-more-hide').removeClass('hide_content')
  
    // Set up the toggle effect:
    $('.read-more-show').on('click', function(e) {
      $(this).next('.read-more-content').removeClass('hide_content');
      $(this).addClass('hide_content');
      e.preventDefault();
    });
    $('.read-more-hide').on('click', function(e) {
      var p = $(this).parent('.read-more-content');
      p.addClass('hide_content');
      p.prev('.read-more-show').removeClass('hide_content'); // Hide only the preceding "Read More"
      e.preventDefault();
    });
    

    var swiper = new Swiper(".gallarysliders", {
      slidesPerView: 4,
      grid: {
        rows: 3,
      },
      spaceBetween: 0,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-nextbtn",
        prevEl: ".swiper-button-prevbtn",
      },
      breakpoints: {
        0: {
          slidesPerView:2,
          // spaceBetweenSlides: 30
          grid: {
            rows: 1,
          },
      },
        // when window width is <= 499px
        400: {
            slidesPerView:3 ,
            // spaceBetweenSlides: 30
            grid: {
              rows: 2,
            },
        },
        // when window width is <= 999px
        999: {
            slidesPerView: 3,
            // spaceBetweenSlides: 40
            grid: {
              rows: 3,
            },
        },
        1400: {
          slidesPerView: 4,
          // spaceBetweenSlides: 40
          grid: {
            rows: 3,
          },
      }
    }
    });

    $(document).ready(() => {
      var swiper = new Swiper(".mySwiper", {
        slidesPerView: 3,
        slidesPerGroup: 1,
        speed: 1500,
        loopFillGroupWithBlank: true,
        navigation : false,
        navigation: {
        nextEl: ".swiper-button-next1",
        prevEl: ".swiper-button-prev1",
      }, 
      breakpoints: {
        // when window width is >= 320px
        200: {
          slidesPerView: 1,
          spaceBetween: 10
        },
        // when window width is >= 480px
        600: {
          slidesPerView: 2,
          spaceBetween: 20
        },
        // when window width is >= 640px
        800: {
          slidesPerView: 3,
          spaceBetween: 30
        }
      }
      });

      var swiper2 = new Swiper(".mySwiper2", {
        slidesPerView: 3,
        slidesPerGroup: 1,
        speed: 1500,
        loopFillGroupWithBlank: true,
        navigation : false,
        navigation: {
        nextEl: ".swiper-button-next2",
        prevEl: ".swiper-button-prev2",
      },
      breakpoints: {
        // when window width is >= 320px
        200: {
          slidesPerView: 1,
          spaceBetween: 10
        },
        // when window width is >= 480px
        475: {
          slidesPerView: 2,
          spaceBetween: 20
        },
        // when window width is >= 640px
        767: {
          slidesPerView: 3,
          spaceBetween: 30
        },
        992: {
          slidesPerView: 4,
          spaceBetween: 30
        }
      }
    });

    var swiperr = new Swiper(".mySwiperr", {
      slidesPerView: 3,
    spaceBetween: 40,
    speed:1000,
    centeredSlides: true,
    loop: true,
    navigation : false,
    navigation: {
      nextEl: ".swiper-button-nextt",
      prevEl: ".swiper-button-prevv",
    },
    breakpoints: {
        // when window width is >= 320px
        200: {
          slidesPerView: 1,
          spaceBetween: 10
        },
        // when window width is >= 480px
        575: {
          slidesPerView: 2,
          spaceBetween: 20,
    centeredSlides: false,

        },
        // when window width is >= 640px
        767: {
          slidesPerView: 3,
          spaceBetween: 30,
          centeredSlides: true,
        },
      }
    });

    });

    // couter number 
    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {
      counter.innerText = "0";
      const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = target / 600;
        if (count < target) {
          counter.innerText = `${Math.ceil(count + increment)}`;
          setTimeout(updateCounter, 1);
        } else counter.innerText = target;
      };
      updateCounter();
    });


    // sub header slider
    var swiper = new Swiper(".perjobslider", {
      slidesPerView:5,
      slidesPerGroup: 5,
      // centeredSlides: true,
      spaceBetween: 20,
      loop:false,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-nextbtnn",
        prevEl: ".swiper-button-prevbtnn",
      },
      breakpoints: {
        0: {
          slidesPerView:2,
        },
        // when window width is <= 499px
        400: {
            slidesPerView:3 ,
        },
        // when window width is <= 999px
        999: {
            slidesPerView: 5,
        },
        1400: {
          slidesPerView: 4.5,
        }
    }
    });


  