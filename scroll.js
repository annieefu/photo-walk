// This is the scroll.js code from the HTML review. I'm modifying it to work with the photo walk, using the basic
// variable logic

// This piece sets the (--vh) variable to be 85% of the viewport height, maxing out at 640px.
window.onload = () => {
    const root = document.querySelector(':root');
    root.style.setProperty('--vh', Math.min(640, Math.floor(window.innerHeight * .85)) + 'px')

    handleScroll()
}

// This is the scroll coordination. It sets the --scroll variable to track how many pixels have been scrolled
window.onscroll = () => handleScroll()

function handleScroll() {
    if (window.innerWidth > 800) {
        const root = document.querySelector(':root');
        root.style.setProperty('--scroll', Math.floor(window.scrollY) + 'px')

        root.style.setProperty('--visible', (Math.floor(window.scrollY - 16700) / -100).toFixed(1))
        let active = null;

    }
}
