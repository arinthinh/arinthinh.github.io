// Screenshots
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('.lightbox-image');

document.querySelectorAll('.shot').forEach((shot) => {
    shot.addEventListener('click', () => {
        const image = shot.querySelector('img');
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.showModal();
    });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
});
