import { EventEmitter } from '../../stencil-public-runtime';
export declare class SearchBar {
    value: string;
    placeholder: string;
    /** Emitted on every keystroke with the current input value */
    searchChange: EventEmitter<string>;
    /** Emitted when the user presses Enter or clicks the search button */
    searchSubmit: EventEmitter<string>;
    private onInput;
    private onKeyDown;
    render(): any;
}
