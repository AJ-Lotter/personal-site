
function expandAboutMe() {
    const content = document.querySelector(".content");
    const aboutMe = document.querySelector(".about-me");

    // FIRST: Record original positions and sizes
    const elements = [...content.children];

    const firstPositions = new Map(
        elements.map(element => [
            element,
            element.getBoundingClientRect()
        ])
    );

    // LAST: Change the layout
    aboutMe.classList.toggle("about-me-expanded");

    // Force the browser to calculate the new layout
    content.offsetHeight;

    // INVERT + PLAY: Animate from old positions to new positions
    elements.forEach(element => {
        const first = firstPositions.get(element);
        const last = element.getBoundingClientRect();

        if (!first || !last.width || !last.height) return;

        const x = first.left - last.left;
        const y = first.top - last.top;

        const scaleX = first.width / last.width;
        const scaleY = first.height / last.height;

        element.animate(
            [
                {
                    transformOrigin: "top left",
                    transform: `
                        translate(${x}px, ${y}px)
                        scale(${scaleX}, ${scaleY})
                    `
                },
                {
                    transformOrigin: "top left",
                    transform: "translate(0, 0) scale(1, 1)"
                }
            ],
            {
                duration: 750,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "both"
            }
        );
    });
}
