
    const scriptURL = "https://script.google.com/macros/s/AKfycbxAYriGiPSN_ZIVQ0MNunW8TPfkkDXEd0RMlYpeDliORY5CHylvT08NVS8XX7Po970qqg/exec";

    async function handleContactSubmit(event) {
        event.preventDefault();
        const form = event.target;
        const submitBtn = form.querySelector(".contact-submit-btn");
        const originalBtnText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin ml-2 ms-2"></i>';

        try {
            const response = await fetch(scriptURL, {
                method: "POST",
                body: new FormData(form)
            });

            if (response.ok) {
                alert("Thank you! Your message has been saved.");
                form.reset();
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            alert("Error submitting form. Please check your internet connection.");
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    }

    const canvas = document.getElementById("red-sparks-canvas");
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const sparks = Array.from({ length: 35 }, () => createSpark(true));

    function createSpark(randomY = false) {
        return {
            x: Math.random() * canvas.width,
            y: randomY ? Math.random() * canvas.height : canvas.height + 10,
            size: Math.random() * 3 + 1.5,
            speedY: Math.random() * 1.2 + 0.4,
            speedX: (Math.random() - 0.5) * 0.8,
            opacity: Math.random() * 0.8 + 0.2,
            fade: Math.random() * 0.005 + 0.002
        };
    }

    function animateSparks() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        sparks.forEach((spark, index) => {
            spark.y -= spark.speedY;
            spark.x += spark.speedX + Math.sin(spark.y * 0.03) * 0.3;
            spark.opacity -= spark.fade;

            if (spark.y < -10 || spark.opacity <= 0) {
                sparks[index] = createSpark(false);
            }

            ctx.beginPath();
            ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 45, 30, ${spark.opacity})`;
            ctx.shadowBlur = 10;
            ctx.shadowColor = "#ff1e00";
            ctx.fill();
        });

        requestAnimationFrame(animateSparks);
    }

    animateSparks();


    $(function () {
        $('[data-toggle="tooltip"]').tooltip();
    });




    document.addEventListener("DOMContentLoaded", () => {
        const aboutSection = document.querySelector("#about-me");
        const aboutImages = document.querySelectorAll(".about-image");

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    aboutImages.forEach((img) => img.classList.add("animate-in"));
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.25
        });

        if (aboutSection) {
            observer.observe(aboutSection);
        }
    });


