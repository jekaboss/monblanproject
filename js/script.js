document.addEventListener('DOMContentLoaded', () => {
	const buttons = document.querySelectorAll('.switch-btn');
	const cards = Array.from(document.querySelectorAll('.item-card'));
	const loadMoreButton = document.querySelector('.load-more');
	let visibleCount = 8;

	function updateCardVisibility() {
		cards.forEach((card, index) => {
			if (index >= visibleCount) {
				card.classList.add('hidden');
			} else {
				card.classList.remove('hidden');
			}
		});
	}

	buttons.forEach(button => {
		button.addEventListener('click', () => {
			buttons.forEach(btn => btn.classList.remove('active'));
			button.classList.add('active');

			const view = button.dataset.view;

			cards.forEach(card => {
				card.classList.remove('grid-view', 'list-view');
				card.classList.add(view + '-view');
			});
		});
	});

	const calendarIcons = document.querySelectorAll('.calendar-icon');
	calendarIcons.forEach(icon => {
		icon.addEventListener('click', () => {
			const input = icon.closest('.date-input')?.querySelector('.date-picker');
			if (!input) return;
			input.focus();
			if (typeof input.showPicker === 'function') {
				input.showPicker();
			}
		});
	});

	if (loadMoreButton) {
		loadMoreButton.addEventListener('click', () => {
			visibleCount += 8;
			updateCardVisibility();
		});
	}

	updateCardVisibility();
});