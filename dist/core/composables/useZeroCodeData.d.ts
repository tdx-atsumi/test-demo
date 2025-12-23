export declare function useZeroCodeData(props: any): {
    cmsData: {
        page: {
            [x: string]: any;
            id: string;
            part_id: string;
            slots?: Record<string, import('../..').ComponentData[] | import('../..').SlotConfig> | undefined;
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
    loadDataFromProps: () => void;
    getData: (path?: string) => any;
    setData: (pathOrData: string | any, value?: any) => void;
};
//# sourceMappingURL=useZeroCodeData.d.ts.map