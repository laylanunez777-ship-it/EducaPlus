const menuMobile = document.getElementById("menuMobile");
const menu = document.querySelector(".menu");

if (menuMobile && menu) {
    menuMobile.addEventListener("click", () => {
        menu.classList.toggle("show");
    });
}


// ================================
// MENÚ ACTIVO
// ================================

const links = document.querySelectorAll(".menu a");

links.forEach(link => {
    link.addEventListener("click", () => {
        links.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

        // Ocultar menú móvil
        if (menu) {
            menu.classList.remove("show");
        }
    });
});


// ================================
// BOTONES O ENLACES DE CURSOS
// ================================

const courseActions = document.querySelectorAll(".course-bottom button, .course-bottom a");

courseActions.forEach(action => {
    action.addEventListener("click", (event) => {
        const href = action.getAttribute("href");

        // Si apunta a un archivo HTML real (y no solo a un ancla #), permite navegar
        if (href && !href.startsWith("#")) {
            return;
        }

        event.preventDefault();
        alert(
            "¡Excelente! Próximamente podrás comenzar este curso."
        );
    });
});


// ================================
// ACTIVIDADES
// ================================

const activityButtons = document.querySelectorAll(".activity-card button");

activityButtons.forEach(button => {
    button.addEventListener("click", () => {
        alert(
            "La actividad estará disponible próximamente."
        );
    });
});


// ================================
// FILTRO DE ANALÍTICA
// ================================

const periodFilter = document.getElementById("periodFilter");

if (periodFilter) {
    periodFilter.addEventListener("change", () => {
        const selected = periodFilter.value;

        if (selected === "3") {
            alert("Mostrando datos de los últimos 3 meses.");
        } else if (selected === "6") {
            alert("Mostrando datos de los últimos 6 meses.");
        } else {
            alert("Mostrando datos del último año.");
        }
    });
}


// ================================
// BOTÓN INICIAR SESIÓN
// ================================

const loginButton = document.querySelector(".login-btn");

if (loginButton) {
    loginButton.addEventListener("click", () => {
        alert(
            "Aquí colocaremos posteriormente el formulario de inicio de sesión."
        );
    });
}


// ================================
// EDITAR PERFIL
// ================================

const editProfile = document.querySelector(".profile .primary-btn");

if (editProfile) {
    editProfile.addEventListener("click", () => {
        alert(
            "Aquí podremos agregar posteriormente la edición del perfil."
        );
    });
}
