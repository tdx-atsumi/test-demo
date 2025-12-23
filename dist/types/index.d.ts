export interface ZeroCodeData {
    page: ComponentData[];
    parts: {
        common: TypeData[];
        individual: TypeData[];
    };
    images: {
        common: ImageData[];
        individual: ImageData[];
    };
}
export interface ComponentData {
    id: string;
    part_id: string;
    [key: string]: any;
    slots?: Record<string, ComponentData[] | SlotConfig>;
}
export interface SlotConfig {
    allowedParts?: string[];
    children?: ComponentData[];
}
export interface TypeData {
    id: string;
    type: string;
    description: string;
    parts: PartData[];
}
export interface PartData {
    id: string;
    title: string;
    description: string;
    body: string;
    slots?: Record<string, {
        allowedParts?: string[];
    }>;
    slotOnly?: boolean;
}
export interface ImageData {
    id: string;
    name: string;
    url: string;
    mimeType?: string;
    needsUpload?: boolean;
}
export interface CMSSettings {
    allowDynamicContentInteraction?: boolean;
    devRightPadding?: boolean;
    enableContextMenu?: boolean;
}
export interface DevSettings {
    showDataViewer?: boolean;
    enableTemplateSuggestions?: boolean;
}
export interface UserSettings {
    cms?: CMSSettings;
    dev?: DevSettings;
}
export interface CMSConfig {
    enableVirtualization?: boolean;
    autoSaveInterval?: number;
    maxBackups?: number;
    theme?: 'light' | 'dark';
    cms?: CMSSettings;
    dev?: DevSettings;
}
export interface CMSEndpoints {
    save?: string;
    upload?: string;
    preview?: string;
}
//# sourceMappingURL=index.d.ts.map