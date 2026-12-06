/** Smoothly scrolls to a section by id. Returns false when the section is not on this page. */
export function scrollToSection(id: string): boolean {
    const target = document.getElementById(id);
    if (!target) return false;

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
    return true;
}
