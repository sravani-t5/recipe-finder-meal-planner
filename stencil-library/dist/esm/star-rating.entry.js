import { r as registerInstance, c as createEvent, h } from './index-BLJrasXx.js';

const starRatingCss = () => `:host{display:inline-block;font-family:system-ui, sans-serif}.stars{display:inline-flex;gap:2px}.star{font-size:1.3rem;color:#d8d8d8;cursor:pointer;transition:color 0.1s ease}.star.filled{color:#ffb400}.star.readonly{cursor:default}`;

const StarRating = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.ratingChange = createEvent(this, "ratingChange");
        /** Current rating value */
        this.rating = 0;
        /** Max number of stars */
        this.max = 5;
        /** Read-only display mode (no interaction) */
        this.readonly = false;
        this.hovered = 0;
    }
    select(value) {
        if (this.readonly)
            return;
        this.rating = value;
        this.ratingChange.emit(value);
    }
    render() {
        const stars = Array.from({ length: this.max }, (_, i) => i + 1);
        return (h("div", { key: '4ccdce61fbe9ef7ac5fdb03acac51c633fa265fa', class: "stars", role: "radiogroup", "aria-label": "Rating" }, stars.map(i => (h("span", { class: { star: true, filled: i <= (this.hovered || this.rating), readonly: this.readonly }, onClick: () => this.select(i), onMouseEnter: () => !this.readonly && (this.hovered = i), onMouseLeave: () => !this.readonly && (this.hovered = 0) }, "\u2605")))));
    }
};
StarRating.style = starRatingCss();

export { StarRating as star_rating };
