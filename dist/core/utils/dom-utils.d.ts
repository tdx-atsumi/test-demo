/**
 * DOM操作のユーティリティ
 * 環境に応じて適切なDOMParserを返す
 */
export declare function getDOMParser(): typeof DOMParser;
/**
 * Shadow DOM内で実行されるスクリプトに対して、そのShadow DOM内の要素にアクセスできるようにする拡張スクリプトを生成
 * @param shadowRoot - Shadow DOMのルート要素
 * @returns 拡張スクリプトのテキストコンテンツ
 */
export declare function createShadowDOMExtensionScript(shadowRoot: ShadowRoot): string;
/**
 * Shadow DOM内に拡張スクリプトを注入
 * @param shadowRoot - Shadow DOMのルート要素
 * @param forceReInject - 強制的に再注入するかどうか
 */
export declare function injectShadowDOMExtension(shadowRoot: ShadowRoot, forceReInject?: boolean): void;
/**
 * zcode-toolbarの高さを取得
 * @returns toolbarの高さ（px）。見つからない場合は20を返す（デフォルトオフセット）
 */
export declare function getToolbarHeight(): number;
/**
 * 要素までスクロール（toolbarの高さを考慮）
 * @param element - スクロール先の要素
 * @param offset - 追加のオフセット（デフォルト: 0）
 */
export declare function scrollToElement(element: HTMLElement, offset?: number): void;
//# sourceMappingURL=dom-utils.d.ts.map