
const layoutAnimations = new WeakMap();

function animateLayoutChange(content, updateLayout) {
    const elements = [...content.children];
    elements.forEach(element => {
        layoutAnimations.get(element)?.cancel();
        layoutAnimations.delete(element);
    });

    const firstPositions = new Map(
        elements.map(element => [element, element.getBoundingClientRect()])
    );

    updateLayout();
    content.offsetHeight;

    elements.forEach(element => {
        const first = firstPositions.get(element);
        const last = element.getBoundingClientRect();

        if (!first || !last.width || !last.height) return;

        const animation = element.animate(
            [
                {
                    transformOrigin: "top left",
                    transform: `translate(${first.left - last.left}px, ${first.top - last.top}px) scale(${first.width / last.width}, ${first.height / last.height})`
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

        layoutAnimations.set(element, animation);
        animation.onfinish = () => {
            if (layoutAnimations.get(element) !== animation) return;
            animation.cancel();
            layoutAnimations.delete(element);
        };
    });
}

function toggleExpandedPanel(panelClass, otherPanelClass) {
    const content = document.querySelector(".content");
    const panel = content.querySelector(`.${panelClass}`);
    const otherPanel = content.querySelector(`.${otherPanelClass}`);
    const shouldExpand = !panel.classList.contains(`${panelClass}-expanded`);

    animateLayoutChange(content, () => {
        panel.classList.remove(`${panelClass}-expanded`);
        otherPanel.classList.remove(`${otherPanelClass}-expanded`);

        if (shouldExpand) {
            panel.classList.add(`${panelClass}-expanded`);
        }
    });
}

function expandAboutMe() {
    toggleExpandedPanel("about-me", "projects");
}

function expandProjectSection() {
    toggleExpandedPanel("projects", "about-me");
}

document.querySelector(".projects").addEventListener("click", event => {
    if (event.target.closest("button, .project-pagination")) return;
    expandProjectSection();
});

const PreviousBtn = document.querySelector(".project-prev");
const NextBtn = document.querySelector(".project-next");

const body = document.querySelector("body");

let slideCount = 1;

NextBtn.addEventListener("click", NextSlide);

PreviousBtn.addEventListener("click", PrevSlide);

function NextSlide() {
  if (slideCount < 3) {
    slideCount = slideCount + 1;
  }
  body.style.setProperty("--index", slideCount - 1);
}

function PrevSlide() {
  if (slideCount > 1) {
    slideCount = slideCount - 1;
  }
  body.style.setProperty("--index", slideCount - 1);
}