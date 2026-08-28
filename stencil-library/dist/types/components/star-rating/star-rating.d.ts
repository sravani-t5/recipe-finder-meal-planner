import { EventEmitter } from '../../stencil-public-runtime';
export declare class StarRating {
    /** Current rating value */
    rating: number;
    /** Max number of stars */
    max: number;
    /** Read-only display mode (no interaction) */
    readonly: boolean;
    hovered: number;
    /** Emitted with the new rating value when a user clicks a star */
    ratingChange: EventEmitter<number>;
    private select;
    render(): any;
}
