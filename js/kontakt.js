(function () {
    var form = document.getElementById('contactForm');
    var errEl = document.getElementById('cfErr');
    var okEl = document.getElementById('cfOk');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            errEl.style.display = 'none';
            okEl.style.display = 'none';
            var name = form.name.value.trim();
            var email = form.email.value.trim();
            var message = form.message.value.trim();
            if (!name || !email || !message) {
                errEl.textContent = 'Vyplňte prosím jméno, e-mail a zprávu.';
                errEl.style.display = 'block';
                return;
            }
            var subject = form.subject.value.trim() || 'Zpráva z matyas.intstudio.cz';
            var body = message + '\n\n– ' + name + ' (' + email + ')';
            window.location.href = 'mailto:matyas@intstudio.cz?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
            okEl.style.display = 'block';
        });
    }

    var emailBtn = document.getElementById('emailBtn');
    if (emailBtn) {
        emailBtn.addEventListener('click', function () {
            var email = 'matyas@intstudio.cz';
            if (navigator.clipboard) {
                navigator.clipboard.writeText(email);
            }
            emailBtn.classList.add('copied');
            emailBtn.querySelector('.roman').textContent = 'zkopírováno';
            emailBtn.dataset.label = 'zkopírováno';
            setTimeout(function () {
                emailBtn.classList.remove('copied');
                emailBtn.querySelector('.roman').textContent = email;
                emailBtn.dataset.label = email;
            }, 1500);
        });
    }
})();
