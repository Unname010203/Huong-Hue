/*
 * Hương Huế — cấu hình Tailwind dùng chung cho tất cả các trang (thư mục pages/)
 * File này phải được tải SAU script CDN Tailwind (cdn.tailwindcss.com) trong <head>.
 */
/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				"imperial-purple": "#6B2D5C",
				"imperial-gold": "#D4A017",
				"brick-red": "#B5442E",
				"cream-bg": "#FBF6EC",
				"ink-text": "#2E2327",
				primary: "#6B2D5C",
				"on-primary": "#FFFFFF",
				"primary-container": "#FFECF5",
				"on-primary-container": "#3A0130",
				secondary: "#D4A017",
				"on-secondary": "#261A00",
				"secondary-container": "#FFEFD5",
				"on-secondary-container": "#402D00",
				tertiary: "#B5442E",
				"on-tertiary": "#FFFFFF",
				"tertiary-container": "#FFEDE9",
				"on-tertiary-container": "#650B00",
				surface: "#FBF6EC",
				"on-surface": "#2E2327",
				"surface-container-lowest": "#FFFFFF",
				"surface-container-low": "#F5F0E6",
				"surface-container": "#E7E2D8",
				"on-surface-variant": "#50434B",
				outline: "#82737B",
				"outline-variant": "#E7E2D8",
				error: "#BA1A1A",
				"on-error": "#FFFFFF",
			},
			borderRadius: {
				sm: "4px",
				DEFAULT: "8px",
				md: "12px",
				lg: "16px",
				xl: "24px",
				full: "9999px",
			},
			spacing: {
				"gutter-xs": "4px",
				"gutter-sm": "8px",
				"gutter-md": "16px",
				"gutter-lg": "24px",
				"gutter-xl": "32px",
				section: "48px",
				"section-lg": "64px",
				"page-margin": "24px",
			},
			fontFamily: {
				display: ['"Playfair Display"', "sans-serif"],
				headline: ['"Playfair Display"', "sans-serif"],
				title: ['"Nunito"', "sans-serif"],
				body: ['"Nunito"', "sans-serif"],
				label: ['"Nunito"', "sans-serif"],
			},
			fontSize: {
				"display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.5px", fontWeight: "700" }],
				"display-lg-mobile": [
					"32px",
					{ lineHeight: "40px", letterSpacing: "-0.25px", fontWeight: "700" },
				],
				"headline-lg": [
					"34px",
					{ lineHeight: "42px", letterSpacing: "-0.25px", fontWeight: "700" },
				],
				"headline-lg-mobile": [
					"26px",
					{ lineHeight: "34px", letterSpacing: "-0.15px", fontWeight: "700" },
				],
				"headline-md": ["24px", { lineHeight: "32px", letterSpacing: "0px", fontWeight: "600" }],
				"title-lg": ["20px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "600" }],
				"title-md": ["16px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "700" }],
				"body-lg": ["16px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "400" }],
				"body-md": ["14px", { lineHeight: "22px", letterSpacing: "0px", fontWeight: "400" }],
				"label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.25px", fontWeight: "700" }],
				"label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.3px", fontWeight: "700" }],
			},
			transitionDuration: {
				"state-change": "150ms",
				"card-hover": "200ms",
			},
			transitionDelay: {
				"state-change": "0ms",
				"card-hover": "0ms",
			},
			transitionTimingFunction: {
				"state-change": "ease-out",
				"card-hover": "cubic-bezier(0.2, 0, 0, 1)",
			},
		},
	},
};
if (typeof module !== "undefined") module.exports = globalThis.tailwind.config;
