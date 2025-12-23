import { TypeData, PartData, ComponentData } from '../../../types';

declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    addTargetPath: string | null;
    addPartCategory: "common" | "individual";
    addTypeTab: string | "all" | "selected" | null;
    addSelectedPart: PartData | null;
    addSelectedType: TypeData | null;
    clickedComponent: ComponentData | null;
    availablePartTypes: string[];
    groupedPartsByType: Array<{
        type: string;
        description?: string;
        typeData: TypeData;
        parts: PartData[];
    }>;
    canSelectParent: boolean;
    getPartPreviewHtml: (type: TypeData, part: PartData) => string;
    getClickedComponentPreviewHtml: () => string;
    keepAdding: boolean;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    cancel: () => void;
    "select-parent": () => void;
    "category-tab-click": (category: "common" | "individual") => void;
    "type-tab-click": (type: string) => void;
    "select-part": (type: TypeData, part: PartData) => void;
    "confirm-add": (position: "before" | "after") => void;
    "update-keep-adding": (value: boolean) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    addTargetPath: string | null;
    addPartCategory: "common" | "individual";
    addTypeTab: string | "all" | "selected" | null;
    addSelectedPart: PartData | null;
    addSelectedType: TypeData | null;
    clickedComponent: ComponentData | null;
    availablePartTypes: string[];
    groupedPartsByType: Array<{
        type: string;
        description?: string;
        typeData: TypeData;
        parts: PartData[];
    }>;
    canSelectParent: boolean;
    getPartPreviewHtml: (type: TypeData, part: PartData) => string;
    getClickedComponentPreviewHtml: () => string;
    keepAdding: boolean;
}>>> & Readonly<{
    onCancel?: (() => any) | undefined;
    "onSelect-parent"?: (() => any) | undefined;
    "onCategory-tab-click"?: ((category: "common" | "individual") => any) | undefined;
    "onType-tab-click"?: ((type: string) => any) | undefined;
    "onSelect-part"?: ((type: TypeData, part: PartData) => any) | undefined;
    "onConfirm-add"?: ((position: "before" | "after") => any) | undefined;
    "onUpdate-keep-adding"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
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
//# sourceMappingURL=AddPanel.vue.d.ts.map