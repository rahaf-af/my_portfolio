import type { MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { scrollToSection } from '../../../shared/lib/scrollToSection';

/**
 * Click handler for links to a home-page section.
 * On the home page it scrolls smoothly; on any other page it goes home first
 * (HomePage then scrolls to the hash).
 */
export function useSectionLink() {
    const navigate = useNavigate();

    return (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        if (!scrollToSection(id)) navigate({ pathname: '/', hash: id });
    };
}
