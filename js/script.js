document.addEventListener("DOMContentLoaded", () => {
	const body = document.body;
	const darkModeToggle = document.getElementById("darkModeToggle");
	const savedTheme = localStorage.getItem("brisaCaribeTheme");

	// Guarda y restaura el tema elegido por el visitante.
	const setDarkMode = (enabled) => {
		body.classList.toggle("dark-mode", enabled);
		document.documentElement.setAttribute("data-bs-theme", enabled ? "dark" : "light");
		localStorage.setItem("brisaCaribeTheme", enabled ? "dark" : "light");

		if (darkModeToggle) {
			const icon = darkModeToggle.querySelector("i");
			const label = darkModeToggle.querySelector("span");
			darkModeToggle.setAttribute("aria-pressed", String(enabled));

			if (icon) {
				icon.className = enabled ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
			}

			if (label) {
				label.textContent = enabled ? "Modo claro" : "Modo oscuro";
			}
		}
	};

	setDarkMode(savedTheme === "dark");

	if (darkModeToggle) {
		darkModeToggle.addEventListener("click", () => {
			setDarkMode(!body.classList.contains("dark-mode"));
		});
	}

	const year = document.getElementById("year");
	if (year) {
		year.textContent = new Date().getFullYear();
	}

	const reservaForm = document.getElementById("reservaForm");
	if (reservaForm) {
		reservaForm.addEventListener("submit", (event) => {
			event.preventDefault();
			event.stopPropagation();

			if (!reservaForm.checkValidity()) {
				reservaForm.classList.add("was-validated");
				return;
			}

			const alerta = document.getElementById("alertaReserva");
			if (alerta) {
				alerta.classList.remove("d-none");
			}

			const modalElement = document.getElementById("reservaModal");
			if (modalElement && window.bootstrap) {
				const modal = new bootstrap.Modal(modalElement);
				modal.show();
			}

			reservaForm.reset();
			reservaForm.classList.remove("was-validated");
		});
	}

	const articleButtons = document.querySelectorAll(".btn-leer-mas");
	const articleModal = document.getElementById("articuloModal");

	// Carga el contenido del artículo seleccionado dentro del modal compartido.
	if (articleButtons.length && articleModal && window.bootstrap) {
		const modal = new bootstrap.Modal(articleModal);
		const title = articleModal.querySelector(".modal-title");
		const date = articleModal.querySelector("[data-modal-date]");
		const content = articleModal.querySelector("[data-modal-content]");

		articleButtons.forEach((button) => {
			button.addEventListener("click", () => {
				if (title) {
					title.textContent = button.dataset.title || "Artículo de viaje";
				}

				if (date) {
					date.textContent = button.dataset.date || "";
				}

				if (content) {
					content.textContent = button.dataset.content || "";
				}

				modal.show();
			});
		});
	}
});
