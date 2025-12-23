import { UserSettings, CMSSettings, DevSettings } from '../../types';

export declare function loadUserSettings(): UserSettings;
export declare function saveUserSettings(settings: Partial<UserSettings>): void;
export declare function loadCMSSettings(): CMSSettings;
export declare function saveCMSSettings(cmsSettings: Partial<CMSSettings>): void;
export declare function getCMSSetting<K extends keyof CMSSettings>(key: K, defaultValue: NonNullable<CMSSettings[K]>): NonNullable<CMSSettings[K]>;
export declare function loadDevSettings(): DevSettings;
export declare function saveDevSettings(devSettings: Partial<DevSettings>): void;
export declare function getDevSetting<K extends keyof DevSettings>(key: K, defaultValue: NonNullable<DevSettings[K]>): NonNullable<DevSettings[K]>;
export declare function clearUserSettings(): void;
//# sourceMappingURL=storage.d.ts.map