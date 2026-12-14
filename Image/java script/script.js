const mySkills = [
];

$(document).ready(function () {
  initCommonUI();

  // Smooth scrolling for navigation links
  $('a[href*="#"]').on('click', function (e) {
      e.preventDefault();

      $('html, body').animate({
          scrollTop: $($(this).attr('href')).offset().top,
      }, 1000, 'linear');
  });

  // Active link on scroll
  $(window).on('scroll', function () {
      $('section').each(function () {
          let top = $(window).scrollTop();
          let height = $(this).height();
          let offset = $(this).offset().top - 150; // Adjust offset as needed for header height
          let id = $(this).attr('id');

          if (top >= offset && top < offset + height) {
              $('.navbar ul li a').removeClass('active');
              $('.navbar').find(`[href="#${id}"]`).addClass('active');
          }
      });
  });

  // <!-- emailjs to mail contact form data -->
  $("#contact-form").submit(function (event) {
      emailjs.init("user_TTDmetQLYgWCLzHTDgqxm");

      emailjs.sendForm('contact_service', 'template_contact', '#contact-form')
          .then(function (response) {
              console.log('SUCCESS!', response.status, response.text);
              document.getElementById("contact-form").reset();
              alert("Form Submitted Successfully");
          }, function (error) {
              console.log('FAILED...', error);
              alert("Form Submission Failed! Try Again");
          });
      event.preventDefault();
  });
  // <!-- emailjs to mail contact form data -->
});

function handleVisibilityChange(title, favicon) {
  if (document.hidden) {
    document.title = "Come back to Portfolio";
    $("#favicon").attr("href", "/images/favhand.png");
  } else {
    document.title = title;
    $("#favicon").attr("href", favicon);
  }
}

// <!-- typed js effect starts -->
var typed = new Typed(".typing-text", {
    strings: ["frontend development", "backend development", "web designing", "android development", "web development"],
    loop: true,
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 500,
});
// <!-- typed js effect ends -->

function openPage(pageId) {
    // This function is no longer needed as the projects section has been removed.
}
// <!-- tilt js effect starts -->
    VanillaTilt.init(document.querySelectorAll(".tilt"), {
        max: 15,
    });
    // <!-- tilt js effect ends -->

    /* ===== SCROLL REVEAL ANIMATION ===== */
    const srtop = ScrollReveal({
        origin: 'top',
        distance: '80px',
        duration: 1000,
        reset: true
    });


// pre loader start
// function loader() {
//     document.querySelector('.loader-container').classList.add('fade-out');
// }
// function fadeOut() {
//     setInterval(loader, 500);
// }
// window.onload = fadeOut;
// pre loader end
function disableDeveloperMode() {
    // disable right click
    document.addEventListener('contextmenu', event => event.preventDefault());

    document.onkeydown = function (e) {
        // disable F12 key
        if (e.keyCode == 123) {
            return false;
        }
        // disable I key
        if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
            return false;
        }
        // disable J key
        if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
            return false;
        }
        // disable U key
        if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
            return false;
        }
    }
}
function initTawkChat() {
    var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
    (function () {
        var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
        s1.async = true;
        s1.src = 'https://embed.tawk.to/60df10bf7f4b00000004f2fe/1f9keen9c';
        s1.charset = 'UTF-8';
        s1.setAttribute('crossorigin', '*');
        s0.parentNode.insertBefore(s1, s0);
    })();
}
function initCommonUI() {
    handleVisibilityChange("Portfolio | GeorgeBernandas", "/images/favicon.png");
    disableDeveloperMode();
    initTawkChat();
}

/* SCROLL HOME */
srtop.reveal('.home .content h3', { delay: 200 });
srtop.reveal('.home .content p', { delay: 200 });
srtop.reveal('.home .content .btn', { delay: 200 });

srtop.reveal('.home .image', { delay: 400 });
srtop.reveal('.home .linkedin', { interval: 600 });
srtop.reveal('.home .github', { interval: 800 });
srtop.reveal('.home .twitter', { interval: 1000 });
srtop.reveal('.home .telegram', { interval: 600 });
srtop.reveal('.home .instagram', { interval: 600 });
srtop.reveal('.home .dev', { interval: 600 });

/* SCROLL ABOUT */
srtop.reveal('.about .content h3', { delay: 200 });
srtop.reveal('.about .content .tag', { delay: 200 });
srtop.reveal('.about .content p', { delay: 200 });
srtop.reveal('.about .content .box-container', { delay: 200 });
srtop.reveal('.about .content .resumebtn', { delay: 200 });


/* SCROLL EDUCATION */
srtop.reveal('.education .box', { interval: 200 });

/* SCROLL EXPERIENCE */
srtop.reveal('.experience .timeline', { delay: 400 });
srtop.reveal('.experience .timeline .container', { interval: 400 }); // This selector is correct

/* SCROLL CONTACT */
srtop.reveal('.contact .contact-wrapper', { delay: 400 });
srtop.reveal('.contact .contact-form .form-group', { delay: 400 });