export type Theme = "default" | "light" | "dark" | "rose";

export const THEMES: Theme[] = ["default", "light", "dark", "rose"];

export const setTheme = (theme: Theme) => {
    if (!THEMES.includes(theme)) theme = "default";
    document.documentElement.setAttribute("data-theme", theme);
};

export const getTheme = (): Theme => {
    return (document.documentElement.getAttribute("data-theme") as Theme) || "default";
};