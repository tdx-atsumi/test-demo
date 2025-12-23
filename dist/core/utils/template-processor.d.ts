import { ComponentData, PartData } from '../../types';

export declare const TEMPLATE_REGEX: {
    readonly TEXT_FIELD_WITH_GROUP: RegExp;
    readonly TEXT_FIELD: RegExp;
    readonly RICH_TEXT_FIELD_WITH_GROUP: RegExp;
    readonly RICH_TEXT_FIELD: RegExp;
    readonly TEXTAREA_FIELD_WITH_GROUP: RegExp;
    readonly TEXTAREA_FIELD: RegExp;
    readonly IMAGE_FIELD_WITH_GROUP: RegExp;
    readonly IMAGE_FIELD: RegExp;
    readonly SELECT_FIELD_WITH_GROUP: RegExp;
    readonly SELECT_FIELD: RegExp;
    readonly RADIO_CHECKBOX_FIELD_WITH_GROUP: RegExp;
    readonly RADIO_FIELD: RegExp;
    readonly CHECKBOX_FIELD: RegExp;
};
export interface FieldInfo {
    fieldName: string;
    groupName?: string;
    type: 'text' | 'textarea' | 'radio' | 'checkbox' | 'boolean' | 'rich' | 'image' | 'select' | 'select-multiple';
    defaultValue?: string;
    options?: string[];
}
export declare function extractFieldsFromTemplate(template: string): FieldInfo[];
export declare function injectAttributesToRootElement(html: string, attrs: Record<string, string>): string;
export declare function processImageField(value: string, defaultValue: string | undefined, imagesCommon: Array<{
    id: string;
    url: string;
}>, imagesIndividual: Array<{
    id: string;
    url: string;
}>): string;
export declare function processTemplateWithDOM(html: string, component: ComponentData, path: string, _findPart: (partId: string) => PartData | null, renderComponentToHtml: (component: ComponentData, path: string) => string, enableEditorAttributes?: boolean, imagesCommon?: Array<{
    id: string;
    url: string;
}>, imagesIndividual?: Array<{
    id: string;
    url: string;
}>): string;
//# sourceMappingURL=template-processor.d.ts.map