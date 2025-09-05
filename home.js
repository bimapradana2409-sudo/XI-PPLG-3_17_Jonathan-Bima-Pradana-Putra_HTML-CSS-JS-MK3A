const slider = document.querySelector('.slider-inner');
let position = 0;
const totalImages = 2; // Sudah diubah menjadi 2
const slideDuration = 3000; // 3 detik per gambar

function autoSlide() {
    position++;
    if (position >= totalImages) {
        position = 0;
    }
    const newTransform = -position * (100 / totalImages);
    slider.style.transform = `translateX(${newTransform}%)`;
}

setInterval(autoSlide, slideDuration);