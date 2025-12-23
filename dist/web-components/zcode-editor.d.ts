/**
 * Web Component for ZeroCode.js Editor (エンジニア用管理画面)
 * Light DOM（デフォルト）またはShadow DOM（オプション）をサポート
 */
declare class ZeroCodeEditorElement extends HTMLElement {
    private app;
    private componentInstance;
    private _shadowRoot;
    constructor();
    connectedCallback(): void;
    private setupLightDOM;
    private setupShadowDOM;
    private injectCSS;
    private injectLightDOMCSS;
    private clearScripts;
    private injectScript;
    private injectLightDOMScripts;
    getData(path?: string): any;
    setData(path: string | object, value?: any): any;
    get allowDynamicContentInteraction(): boolean;
    set allowDynamicContentInteraction(value: boolean);
    disconnectedCallback(): void;
    private handleDOMUpdated;
    private handleLightDOMUpdated;
    static get observedAttributes(): string[];
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
}
export { ZeroCodeEditorElement };
//# sourceMappingURL=zcode-editor.d.ts.map