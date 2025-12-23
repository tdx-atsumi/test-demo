import { validateData as validateDataUtil } from '../core/utils/validation';

declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    locale?: string;
    page?: string;
    partsCommon?: string;
    partsIndividual?: string;
    imagesCommon?: string;
    imagesIndividual?: string;
    config?: string;
    endpoints?: string;
}>>, {
    getData: (path?: string) => any;
    setData: (pathOrData: string | any, value?: any) => void;
    validateData: typeof validateDataUtil;
    cmsData: {
        page: {
            [x: string]: any;
            id: string;
            part_id: string;
            slots?: Record<string, import('..').ComponentData[] | import('..').SlotConfig> | undefined;
        }[];
        parts: {
            common: {
                id: string;
                type: string;
                description: string;
                parts: {
                    id: string;
                    title: string;
                    description: string;
                    body: string;
                    slots?: Record<string, {
                        allowedParts?: string[];
                    }> | undefined;
                    slotOnly?: boolean | undefined;
                }[];
            }[];
            individual: {
                id: string;
                type: string;
                description: string;
                parts: {
                    id: string;
                    title: string;
                    description: string;
                    body: string;
                    slots?: Record<string, {
                        allowedParts?: string[];
                    }> | undefined;
                    slotOnly?: boolean | undefined;
                }[];
            }[];
        };
        images: {
            common: {
                id: string;
                name: string;
                url: string;
                mimeType?: string | undefined;
                needsUpload?: boolean | undefined;
            }[];
            individual: {
                id: string;
                name: string;
                url: string;
                mimeType?: string | undefined;
                needsUpload?: boolean | undefined;
            }[];
        };
    };
    currentMode: import('vue').Ref<import('../features/editor/composables/useEditorMode').EditorMode, import('../features/editor/composables/useEditorMode').EditorMode>;
    switchMode: (mode: import('../features/editor/composables/useEditorMode').EditorMode) => void;
    allowDynamicContentInteraction: import('vue').Ref<NonNullable<boolean | undefined>, NonNullable<boolean | undefined>>;
    devRightPadding: import('vue').Ref<NonNullable<boolean | undefined>, NonNullable<boolean | undefined>>;
    devRightPaddingValue: import('vue').ComputedRef<NonNullable<boolean | undefined>>;
    settingsPanelOpen: import('vue').Ref<boolean, boolean>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    locale?: string;
    page?: string;
    partsCommon?: string;
    partsIndividual?: string;
    imagesCommon?: string;
    imagesIndividual?: string;
    config?: string;
    endpoints?: string;
}>>> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export default _default;
type __VLS_NonUndefinedable<T> = T extends undefined ? never : T;
type __VLS_TypePropsToRuntimeProps<T> = {
    [K in keyof T]-?: {} extends Pick<T, K> ? {
        type: import('vue').PropType<__VLS_NonUndefinedable<T[K]>>;
    } : {
        type: import('vue').PropType<T[K]>;
        required: true;
    };
};
//# sourceMappingURL=ZeroCodeCMS.vue.d.ts.map