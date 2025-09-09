document.addEventListener("DOMContentLoaded", function() {
    const subtitleElement = document.getElementById('subtitle');
    const textOptions = [
        "Gestora de TI | Analista de Projetos | Profissional de Cloud"
    ];

    let currentTextIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = textOptions[currentTextIndex];
        const currentDisplayedText = isDeleting
            ? currentText.substring(0, charIndex--)
            : currentText.substring(0, charIndex++);

        subtitleElement.textContent = currentDisplayedText;

        if (!isDeleting && charIndex === currentText.length + 1) {
            setTimeout(() => isDeleting = true, 1000);
        } else if (isDeleting && charIndex === -1) {
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % textOptions.length;
        }

        const typingSpeed = isDeleting ? 50 : 100;
        setTimeout(type, typingSpeed);
    }

    type();
});