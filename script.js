// Screenshots and trailers
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('.lightbox-image');
const lightboxVideo = lightbox.querySelector('.lightbox-video');

document.querySelectorAll('.shot').forEach((shot) => {
    shot.addEventListener('click', () => {
        const image = shot.querySelector('img');
        const video = shot.dataset.video;
        lightbox.setAttribute('aria-label', video ? image.alt : 'Screenshot');
        lightboxImage.hidden = Boolean(video);
        lightboxVideo.hidden = !video;
        if (video) {
            lightboxVideo.poster = image.src;
            lightboxVideo.src = video;
        } else {
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;
        }
        lightbox.showModal();
        // If the browser blocks playback, the controls are still there
        if (video) lightboxVideo.play().catch(() => {});
    });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());

// Also runs when the dialog is closed with Escape
lightbox.addEventListener('close', () => lightboxVideo.pause());

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
});
