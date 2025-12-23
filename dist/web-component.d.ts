/**
 * Light DOM Web Component for ZeroCode.js CMS
 * Shadow DOMを使用せず、外部CSSを完全に適用可能
 */
declare class ZeroCodeCMSElement extends HTMLElement {
    private app;
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    static get observedAttributes(): string[];
    attributeChangedCallback(_name: string, oldValue: string, newValue: string): void;
}
export { ZeroCodeCMSElement };
//# sourceMappingURL=web-component.d.ts.map