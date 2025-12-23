import { ZeroCodeData } from '../../types';

/**
 * レンダリングエラー
 */
export declare class RenderError extends Error {
    code: 'PART_NOT_FOUND' | 'CIRCULAR_REFERENCE' | 'PARSE_ERROR';
    path: string;
    constructor(code: 'PART_NOT_FOUND' | 'CIRCULAR_REFERENCE' | 'PARSE_ERROR', path: string, message: string);
}
/**
 * データからHTMLを生成（サーバーサイド/クライアントサイド両対応）
 *
 * @param data - ZeroCodeData形式のデータ
 * @param options - レンダリングオプション
 * @returns 生成されたHTML文字列
 */
export declare function renderToHtml(data: ZeroCodeData, options?: {
    enableEditorAttributes?: boolean;
}): string;
//# sourceMappingURL=renderer.d.ts.map