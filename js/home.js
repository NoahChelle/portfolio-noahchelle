document.addEventListener("DOMContentLoaded", () => {
    const sections = Array.from(document.querySelectorAll("section.content-row[id]"));
    const dots = Array.from(document.querySelectorAll("nav.dots a"));

    if (!sections.length || !dots.length) return;

    const setActiveDot = (id) => {
        dots.forEach((dot) => {
            dot.classList.toggle("active", dot.getAttribute("href") === `#${id}`);
        });
    };

    const observer = new IntersectionObserver(
        (entries) => {
            const visibleEntries = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

            if (visibleEntries.length > 0) {
                setActiveDot(visibleEntries[0].target.id);
            }
        },
        {
            root: null,
            threshold: [0.25, 0.5, 0.75],
        }
    );

    sections.forEach((section) => observer.observe(section));

    dots.forEach((dot) => {
        dot.addEventListener("click", () => {
            const href = dot.getAttribute("href");
            if (href && href.startsWith("#")) {
                setActiveDot(href.slice(1));
            }
        });
    });

    setActiveDot(sections[0].id);
});