import { ComponentData, ImageData } from '../../../types';

declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    editingComponent: ComponentData | null;
    editingAvailableFields: Array<{
        type: "text" | "textarea" | "radio" | "checkbox" | "boolean" | "rich" | "image" | "select" | "select-multiple";
        fieldName: string;
        groupName?: string;
        label: string;
        defaultValue?: string;
        options?: string[];
        currentValue: any;
    }>;
    currentMode: "edit" | "add" | "reorder" | "delete";
    canSelectParent: boolean;
    imagesCommon: ImageData[];
    imagesIndividual: ImageData[];
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => void;
    "add-image": (imageData: ImageData, target: "common" | "individual") => void;
    "delete-image": (imageId: string) => void;
    "select-parent": () => void;
    "save-field": (field: any) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    editingComponent: ComponentData | null;
    editingAvailableFields: Array<{
        type: "text" | "textarea" | "radio" | "checkbox" | "boolean" | "rich" | "image" | "select" | "select-multiple";
        fieldName: string;
        groupName?: string;
        label: string;
        defaultValue?: string;
        options?: string[];
        currentValue: any;
    }>;
    currentMode: "edit" | "add" | "reorder" | "delete";
    canSelectParent: boolean;
    imagesCommon: ImageData[];
    imagesIndividual: ImageData[];
}>>> & Readonly<{
    onClose?: (() => any) | undefined;
    "onAdd-image"?: ((imageData: ImageData, target: "common" | "individual") => any) | undefined;
    "onDelete-image"?: ((imageId: string) => any) | undefined;
    "onSelect-parent"?: (() => any) | undefined;
    "onSave-field"?: ((field: any) => any) | undefined;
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
//# sourceMappingURL=EditPanel.vue.d.ts.map