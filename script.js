// Alternar tema claro/escuro
document.getElementById('themeButton').addEventListener('click', function(){
    const body = document.body;
    body.setAttribute('data-theme', body.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
});

// Fade-in das seções
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.2 });
sections.forEach(section => observer.observe(section));
const feedbackBtn = document.getElementById("feedback-btn");
const feedbackBox = document.getElementById("feedback-box");

feedbackBtn.addEventListener("click", () => {
  feedbackBox.style.display = feedbackBox.style.display === "block" ? "none" : "block";
});

function enviarFeedback() {
  alert("Obrigado pelo seu feedback! 💖");
  feedbackBox.querySelector("textarea").value = "";
  feedbackBox.style.display = "none";
}

