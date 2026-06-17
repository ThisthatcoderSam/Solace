const darkCard = document.querySelector(".dark-card");
const lightCard = document.querySelector(".light-card");

if (darkCard) {

    darkCard.addEventListener("click", () => {

        document.body.style.transition = "0.8s ease";
        document.body.style.opacity = "0";

        setTimeout(() => {

            window.location.href = "dark.html";

        }, 800);

    });

}

if (lightCard) {

    lightCard.addEventListener("click", () => {

        document.body.style.transition = "0.8s ease";
        document.body.style.opacity = "0";

        setTimeout(() => {

            window.location.href = "light.html";

        }, 800);

    });

}

/* Progress Bar */

const progressBar =
    document.querySelector(".progress-bar");

if (progressBar) {

    window.addEventListener("scroll", () => {

        const scrollTop = window.scrollY;

        const docHeight =
            document.documentElement.scrollHeight
            - window.innerHeight;

        const progress =
            (scrollTop / docHeight) * 100;

        progressBar.style.width =
            progress + "%";

    });

}

/* Reveal Animation */

const reveals =
    document.querySelectorAll(".reveal");

if (reveals.length > 0) {

    const observer =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "active"
                        );

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

    reveals.forEach(item => {

        observer.observe(item);

    });

}

console.log("Script Loaded Successfully");


const lightArchiveBtn =
    document.querySelector(".light-btn");

if (lightArchiveBtn) {

    lightArchiveBtn.addEventListener("click", () => {

        window.location.href =
            "light-archive.html";

    });

}