(() => {
    const navigation = document.querySelector(".home-sidebar nav");
    if (!navigation) return;

    const entries = [...navigation.querySelectorAll("[data-home-section]")]
        .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
        .filter(entry => entry.section);
    if (!entries.length) return;

    let active = navigation.querySelector("[aria-current='location']");
    let frame = 0;

    function update() {
        frame = 0;
        const readingLine = Math.max(
            window.innerHeight * 0.25,
            parseFloat(getComputedStyle(entries[0].section).scrollMarginTop) + 1
        );
        const root = document.documentElement;
        const atBottom = window.scrollY > 0 &&
            window.scrollY + window.innerHeight >= root.scrollHeight - 2;
        const requested = entries.find(entry => entry.link.hash === window.location.hash);
        const requestedAtBottom = requested?.section.getBoundingClientRect().top >=
            parseFloat(getComputedStyle(entries[0].section).scrollMarginTop) - 1;
        const bottomEntry = requestedAtBottom ? requested : entries[entries.length - 1];
        const current = atBottom ? bottomEntry :
            entries.findLast(entry => entry.section.getBoundingClientRect().top <= readingLine) || entries[0];
        if (current.link === active) return;
        active?.removeAttribute("aria-current");
        current.link.setAttribute("aria-current", "location");
        active = current.link;
    }

    function scheduleUpdate() {
        if (!frame) frame = window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("load", scheduleUpdate);
    document.fonts.ready.then(scheduleUpdate);
    scheduleUpdate();
})();
