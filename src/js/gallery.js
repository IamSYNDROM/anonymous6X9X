const THUMBNAILS = document.querySelectorAll('.portfolio-box img');
const POPUP = document.querySelector('.popup');
const POPUP__CLOSE = document.querySelector('.popup__close');
const POPUP__IMG = document.querySelector('.popup__img');
const ARROW_LEFT = document.querySelector('.popup__arrow--left');
const ARROW_RIGHT = document.querySelector('.popup__arrow--right');

let currentImgIndex;

const showNextImg = () => {
    if (currentImgIndex === THUMBNAILS.length - 1) {
        currentImgIndex = 0;
    } else {
        currentImgIndex++;
    }
    POPUP__IMG.src = THUMBNAILS[currentImgIndex].src;
};

const showPreviousImg = () => {
    if (currentImgIndex === 0) {
        currentImgIndex = THUMBNAILS.length - 1;
    } else {
        currentImgIndex--;
    }
    POPUP__IMG.src = THUMBNAILS[currentImgIndex].src;
};

const closePopup = () => {
    POPUP.classList.add('fade-out');
    setTimeout(() => {
        POPUP.classList.add('hidden');
        POPUP.classList.remove('fade-out');
        THUMBNAILS.forEach((element) => {
            element.setAttribute('tabidex', 1);
        });
    }, 300)
};

THUMBNAILS.forEach((thumbnail, index) => {
    const showPopup = (e) => {
        POPUP.classList.remove('hidden');
        POPUP__IMG.src = e.target.src;
        currentImgIndex = index;
        THUMBNAILS.forEach((element) => {
            element.setAttribute('tabidex', -1);
        });
    };

    thumbnail.addEventListener('click', showPopup);

    thumbnail.addEventListener('keydown', (e) => {
        if (e.code === 'Enter' || e.keyCode === 13) {
            showPopup(e);
        }
    });
});

POPUP__CLOSE.addEventListener('click', closePopup);

ARROW_RIGHT.addEventListener('click', showNextImg);

ARROW_LEFT.addEventListener('click', showPreviousImg);

document.addEventListener('keydown', (e) => {
    if (!POPUP.classList.contains('hidden')) {
        if (e.code === 'ArrowRight' || e.keyCode === 39) {
            showNextImg();
        }

        if (e.code === 'ArrowLeft' || e.keyCode === 37) {
            showPreviousImg();
        }
        if (e.code === 'Escape' || e.keyCode === 27) {
            closePopup();
        }
    }
});

POPUP.addEventListener('click', (e) => {
    if (e.target === POPUP) {
        closePopup();
    }
});