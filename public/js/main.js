console.log("hei")
const container = document.querySelector('.scrollContainer');
const slides = document.querySelectorAll('.slide');
const nav = document.querySelector('.dots');

slides.forEach((slide, i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', `Gå til slide ${i + 1}`);
  dot.addEventListener('click', () => slide.scrollIntoView({ behavior: 'smooth' }));
  nav.appendChild(dot);
});

const dots = nav ? nav.querySelectorAll('button') : [];

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const index = [...slides].indexOf(entry.target);
      dots.forEach(d => d.classList.remove('active'));
      dots[index].classList.add('active');
    }
  });
}, { root: container, threshold: 0.6 });

slides.forEach(slide => observer.observe(slide));


//dette fetcher svaret og endrer state på card

document.querySelectorAll(".quizForm").forEach(form => {
    form.addEventListener("submit", async (e) => {
        e.preventDefault(); //e står for event
    
        const svar = form.querySelector("input").value;
        const spørsmål = Number(form.dataset.spørsmål);

        const res = await fetch("/adminQuiz", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ svar, spørsmål })
        });
        const { riktig } = await res.json();
        const feilSvar = document.getElementById("feilSvar" + (spørsmål));

        if (!riktig) {
          feilSvar.classList.remove("hidden");
          return;
        }

        const neste = document.getElementById("spørsmål" + (spørsmål + 1));

        if (neste) {
            neste.classList.remove("hidden");
            neste.scrollIntoView({ behavior: "smooth" });
        } else {
            window.location.href = "/";
        }
    });
});