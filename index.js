// EmailJS
emailjs.init('-nl6NdE5lpu3f4hKu');

function sendEmail() {

    const btn = document.getElementById('submitBtn');
    const status = document.getElementById('formStatus');

    const params = {
        from_name: document.getElementById('fname').value,
        reply_to: document.getElementById('femail').value,
        subject: document.getElementById('fsubject').value,
        message: document.getElementById('fmsg').value
    };

    if (!params.from_name || !params.reply_to || !params.message) {

        status.textContent = 'Please fill in all required fields.';
        status.className = 'form-status err';

        return;
    }

    btn.disabled = true;
    btn.textContent = 'Sending...';
    status.textContent = '';

    emailjs.send(
        'service_vvcjdy5',
        'template_627c21o',
        params
    )

        .then(() => {

            status.textContent = 'Message sent successfully!';
            status.className = 'form-status ok';

            btn.textContent = 'Send Message';
            btn.disabled = false;

            ['fname', 'femail', 'fsubject', 'fmsg']
                .forEach(id => {
                    document.getElementById(id).value = '';
                });

        })

        .catch(() => {

            status.textContent = 'Failed to send. Please email directly.';
            status.className = 'form-status err';

            btn.textContent = 'Send Message';
            btn.disabled = false;

        });
}

window.addEventListener('scroll', () => {

    document
        .getElementById('navbar')
        .classList.toggle('scrolled', window.scrollY > 40);

});

const obs = new IntersectionObserver(entries => {

    entries.forEach(e => {

        if (e.isIntersecting) {
            e.target.classList.add('visible');
        }

    });

}, {
    threshold: .1
});

document
    .querySelectorAll('.reveal')
    .forEach(el => obs.observe(el));