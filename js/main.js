// Personality Analysis - main script

// 1. Mobile navigation toggle
var toggle = document.getElementById('nav-toggle');
var nav = document.getElementById('site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// 2. Contact form validation
var form = document.getElementById('contact-form');
var statusBox = document.getElementById('form-status');
if (form && statusBox) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var subject = document.getElementById('subject').value.trim();
    var message = document.getElementById('message').value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    statusBox.className = 'status-error';
    if (!name || !email || !subject || !message) {
      statusBox.textContent = 'Please fill in all fields.';
    } else if (!emailPattern.test(email)) {
      statusBox.textContent = 'Please enter a valid email address.';
    } else {
      statusBox.className = 'status-ok';
      statusBox.textContent = 'Thank you, ' + name + '! Your message has been received.';
      form.reset();
    }
  });
}

// 3. Quick quiz
var quiz = document.getElementById('quiz-form');
var quizResult = document.getElementById('quiz-result');
if (quiz && quizResult) {
  quiz.addEventListener('submit', function (event) {
    event.preventDefault();
    var picked = quiz.querySelectorAll('input[type="radio"]:checked');
    if (picked.length < 3) {
      quizResult.className = 'status-error';
      quizResult.textContent = 'Please answer all three questions.';
      return;
    }
    var v = Array.prototype.map.call(picked, function (p) { return p.value; });
    var social = v.indexOf('e') > -1 ? 'outgoing' : 'reflective';
    var style = v.indexOf('p') > -1 ? 'organized' : 'flexible';
    var mind = v.indexOf('l') > -1 ? 'analytical' : 'empathetic';
    quizResult.className = 'status-ok';
    quizResult.textContent = 'You seem ' + social + ', ' + style + ' and ' + mind + '. This is just a fun demo.';
  });
}
