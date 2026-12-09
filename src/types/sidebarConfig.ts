export type WidgetComponentType =
	| "profile"
	| "announcement"
	| "categories"
	| "tags"
	| "sidebarToc"
	| "stats"
	| "calendar"
	| "music"
	| "siteInfo"
	| "dynamic";

export type WidgetComponentConfig = {
	type: WidgetComponentType;
	enable: boolean;
	showTitle?: boolean;
	position: "top" | "sticky";
	showOnPostPage?: boolean;
	hideOnNonPostPage?: boolean;
	specificConfig?: WidgetSpecificConfig;
	customProps?: Record<string, unknown>;
};

export type MobileBottomComponentConfig = {
	type: WidgetComponentType;
	enable: boolean;
	showTitle?: boolean;
	showOnPostPage?: boolean;
	hideOnNonPostPage?: boolean;
	specificConfig?: WidgetSpecificConfig;
	customProps?: Record<string, unknown>;
};

export type WidgetSpecificConfig = {
	hidden?: ("mobile" | "tablet" | "desktop")[];
	collapseThreshold?: number;
	calendar?: CalendarConfig;
	siteInfo?: SiteInfoConfig;
	dynamic?: DynamicWidgetConfig;
};

export type DynamicWidgetConfig = {
	limit?: number;
};

export type SiteInfoConfig = {
	unknownBuildPlatform?: string;
};

export type CalendarConfig = {
	showHeatmap: boolean;
};

export type SidebarLayoutConfig = {
	enable: boolean;
	position: "left" | "right" | "both";
	tabletSidebar?: "left" | "right";
	hideSidebarOnPostPage?: boolean;
	showBothSidebarsOnPostPage?: boolean;
	leftComponents: WidgetComponentConfig[];
	rightComponents: WidgetComponentConfig[];
	mobileBottomComponents: MobileBottomComponentConfig[];
};
