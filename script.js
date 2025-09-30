// Navigation active link highlight
document.addEventListener('DOMContentLoaded', function() {
	const navLinks = document.querySelectorAll('.nav ul li a');
	navLinks.forEach(link => {
		if (link.href === window.location.href) {
			link.classList.add('active');
		} else {
			link.classList.remove('active');
		}
	});

	// Contact form validation and smooth message
	const contactForm = document.getElementById('contactForm');
	if (contactForm) {
		contactForm.addEventListener('submit', function(e) {
			e.preventDefault();
			const name = document.getElementById('name').value.trim();
			const email = document.getElementById('email').value.trim();
			const message = document.getElementById('message').value.trim();
			const formMessage = document.getElementById('formMessage');
			if (name && email && message) {
				formMessage.style.opacity = '0';
				setTimeout(() => {
					formMessage.textContent = `Terima kasih, ${name}! Pesan Anda telah dikirim.`;
					formMessage.style.opacity = '1';
				}, 300);
				contactForm.reset();
			} else {
				formMessage.style.opacity = '0';
				setTimeout(() => {
					formMessage.textContent = 'Mohon isi semua field.';
					formMessage.style.opacity = '1';
				}, 300);
			}
		});
	}
});

// Highlight active navigation link
document.addEventListener('DOMContentLoaded', function() {
	const navLinks = document.querySelectorAll('nav ul li a');
	navLinks.forEach(link => {
		if (link.href === window.location.href) {
			link.classList.add('active');
		} else {
			link.classList.remove('active');
		}
	});

	// Contact form validation and message
	const contactForm = document.getElementById('contactForm');
	if (contactForm) {
		contactForm.addEventListener('submit', function(e) {
			e.preventDefault();
			const name = document.getElementById('name').value.trim();
			const email = document.getElementById('email').value.trim();
			const message = document.getElementById('message').value.trim();
			const formMessage = document.getElementById('formMessage');
			if (name && email && message) {
				formMessage.textContent = 'Thank you for reaching out, ' + name + '!';
				contactForm.reset();
			} else {
				formMessage.textContent = 'Please fill in all fields.';
			}
		});
	}
});
