# Decisions — Signalnest home page (Part 2)

**What I chose:** I selected the Premium Home Page track and invented Signalnest, a believable calm-planning product. The page’s job is not to overwhelm with features; it makes the product and its point of view immediately visible, then shows a working product mockup rather than relying on claims.

**Why this visual direction:** The light, warm-paper palette and dark ink feel intentional without looking clinical. Blue is reserved for the product’s focus state and orange for moments of attention. I rejected the obvious dark, glassy AI-dashboard treatment because it would fight the promise of less visual noise.

**Time trade-off:** I built a high-fidelity interactive product surface in CSS/React instead of a full backend and account flow. Given a week, I would validate the information architecture with usability sessions, build the actual capture-to-plan workflow, and add motion informed by those interactions.

**Interaction and responsiveness:** The mobile navigation is usable, the product preview has functional view tabs, all access CTAs provide feedback, and the Konami-code easter egg is optional. Layout changes at tablet and phone widths with no horizontal scrolling. Motion is limited to entrances and useful UI feedback; `prefers-reduced-motion` disables it.

**Honesty:** There are no testimonials, customer logos, invented user counts, or fabricated outcomes. The product view is explicitly a demonstration of an invented product.

**AI usage and verification:** I used AI to accelerate the initial React/CSS implementation and then personally reviewed the visual hierarchy, copy, responsive breakpoints, interaction states, semantics, and keyboard/reduced-motion behavior. I can explain and modify the component structure and every page interaction.
