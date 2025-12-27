import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

/* ================================
    COLOR SCHEME INTERFACE
   ================================ */
/* ================================
   COLOR SCHEME INTERFACE
================================ */
export interface ColorScheme {
    bg: string;
    surface: string;
    text: string;
    textMuted: string;
    border: string;
    primary: string;
    success: string;
    warning: string;
    danger: string;
    shadow: string;
    gradients: {
        background: [string, string];
        surface: [string, string];
        primary: [string, string];
        success: [string, string];
        warning: [string, string];
        danger: [string, string];
        muted: [string, string];
        empty: [string, string];
    };
    backgrounds: {
        input: string;
        editInput: string;
    };
    statusBarStyle: "light" | "dark";
};


/* ================================
    COLOR THEMES
   ================================ */

export const lightColors: ColorScheme = {
    bg: "#f8fafc",
    surface: "#ffffff",
    text: "#0f172a",
    textMuted: "#475569",
    border: "#e2e8f0",
    primary: "#2563eb",
    success: "#16a34a",
    warning: "#d97706",
    danger: "#dc2626",
    shadow: "rgba(0,0,0,0.15)",
    gradients: {
        background: ["#f8fafc", "#e2e8f0"],
        surface: ["#ffffff", "#f1f5f9"],
        primary: ["#2563eb", "#1d4ed8"],
        success: ["#16a34a", "#15803d"],
        warning: ["#d97706", "#b45309"],
        danger: ["#dc2626", "#b91c1c"],
        muted: ["#cbd5f5", "#94a3b8"],
        empty: ["#f1f5f9", "#e5e7eb"],
    },
    backgrounds: {
        input: "#f8fafc",
        editInput: "#ffffff",
    },
    statusBarStyle: "dark",
};


export const darkColors: ColorScheme = {
    bg: "#020617",
    surface: "#0f172a",
    text: "#f8fafc",
    textMuted: "#94a3b8",
    border: "#1e293b",
    primary: "#60a5fa",
    success: "#34d399",
    warning: "#fbbf24",
    danger: "#f87171",
    shadow: "rgba(0,0,0,0.6)",
    gradients: {
        background: ["#020617", "#0f172a"],
        surface: ["#0f172a", "#1e293b"],
        primary: ["#3b82f6", "#1d4ed8"],
        success: ["#10b981", "#059669"],
        warning: ["#f59e0b", "#d97706"],
        danger: ["#ef4444", "#dc2626"],
        muted: ["#334155", "#475569"],
        empty: ["#020617", "#020617"],
    },
    backgrounds: {
        input: "#020617",
        editInput: "#0f172a",
    },
    statusBarStyle: "light",
};


export const forestColors: ColorScheme = {
    bg: "#ecfdf5",
    surface: "#d1fae5",
    text: "#052e22",
    textMuted: "#166534",
    border: "#a7f3d0",
    primary: "#047857",
    success: "#15803d",
    warning: "#a16207",
    danger: "#b91c1c",
    shadow: "rgba(0,0,0,0.15)",
    gradients: {
        background: ["#ecfdf5", "#a7f3d0"],
        surface: ["#d1fae5", "#a7f3d0"],
        primary: ["#047857", "#065f46"],
        success: ["#15803d", "#166534"],
        warning: ["#a16207", "#854d0e"],
        danger: ["#b91c1c", "#991b1b"],
        muted: ["#bbf7d0", "#86efac"],
        empty: ["#ecfdf5", "#d1fae5"],
    },
    backgrounds: {
        input: "#ecfdf5",
        editInput: "#d1fae5",
    },
    statusBarStyle: "dark",
};


export const sunsetColors: ColorScheme = {
    bg: "#fff7ed",
    surface: "#ffedd5",
    text: "#431407",
    textMuted: "#7c2d12",
    border: "#fed7aa",
    primary: "#ea580c",
    success: "#16a34a",
    warning: "#ca8a04",
    danger: "#dc2626",
    shadow: "rgba(0,0,0,0.15)",
    gradients: {
        background: ["#fff7ed", "#fed7aa"],
        surface: ["#ffedd5", "#fed7aa"],
        primary: ["#ea580c", "#c2410c"],
        success: ["#16a34a", "#15803d"],
        warning: ["#ca8a04", "#a16207"],
        danger: ["#dc2626", "#b91c1c"],
        muted: ["#fdba74", "#fb923c"],
        empty: ["#fff7ed", "#ffedd5"],
    },
    backgrounds: {
        input: "#fff7ed",
        editInput: "#ffedd5",
    },
    statusBarStyle: "dark",
};


export const iceBlueColors: ColorScheme = {
    bg: "#f1f5f9",
    surface: "#e2e8f0",
    text: "#020617",
    textMuted: "#475569",
    border: "#cbd5f5",
    primary: "#0ea5e9",
    success: "#22c55e",
    warning: "#eab308",
    danger: "#ef4444",
    shadow: "#000000",
    gradients: {
        background: ["#f1f5f9", "#e2e8f0"],
        surface: ["#e2e8f0", "#cbd5f5"],
        primary: ["#0ea5e9", "#0284c7"],
        success: ["#22c55e", "#16a34a"],
        warning: ["#eab308", "#ca8a04"],
        danger: ["#ef4444", "#dc2626"],
        muted: ["#94a3b8", "#64748b"],
        empty: ["#f8fafc", "#e2e8f0"],
    },
    backgrounds: {
        input: "#ffffff",
        editInput: "#e2e8f0",
    },
    statusBarStyle: "dark",
};

export const roseColors: ColorScheme = {
    bg: "#fff1f2",
    surface: "#ffe4e6",
    text: "#500724",
    textMuted: "#9f1239",
    border: "#fecdd3",
    primary: "#f43f5e",
    success: "#22c55e",
    warning: "#f59e0b",
    danger: "#be123c",
    shadow: "#000000",
    gradients: {
        background: ["#fff1f2", "#fecdd3"],
        surface: ["#ffe4e6", "#fecdd3"],
        primary: ["#f43f5e", "#e11d48"],
        success: ["#22c55e", "#16a34a"],
        warning: ["#f59e0b", "#d97706"],
        danger: ["#be123c", "#9f1239"],
        muted: ["#fda4af", "#fb7185"],
        empty: ["#fff1f2", "#fecdd3"],
    },
    backgrounds: {
        input: "#ffffff",
        editInput: "#ffe4e6",
    },
    statusBarStyle: "dark",
};

export const amethystColors: ColorScheme = {
    bg: "#faf5ff",
    surface: "#f3e8ff",
    text: "#3b0764",
    textMuted: "#6b21a8",
    border: "#e9d5ff",
    primary: "#9333ea",
    success: "#22c55e",
    warning: "#f59e0b",
    danger: "#ef4444",
    shadow: "#000000",
    gradients: {
        background: ["#faf5ff", "#e9d5ff"],
        surface: ["#f3e8ff", "#e9d5ff"],
        primary: ["#9333ea", "#7e22ce"],
        success: ["#22c55e", "#16a34a"],
        warning: ["#f59e0b", "#d97706"],
        danger: ["#ef4444", "#dc2626"],
        muted: ["#c4b5fd", "#a78bfa"],
        empty: ["#faf5ff", "#e9d5ff"],
    },
    backgrounds: {
        input: "#ffffff",
        editInput: "#f3e8ff",
    },
    statusBarStyle: "dark",
};

export const amoledColors: ColorScheme = {
    bg: "#000000",
    surface: "#020617",
    text: "#ffffff",
    textMuted: "#9ca3af",
    border: "#111827",
    primary: "#3b82f6",
    success: "#22c55e",
    warning: "#eab308",
    danger: "#ef4444",
    shadow: "rgba(0,0,0,0.8)",
    gradients: {
        background: ["#000000", "#000000"],
        surface: ["#020617", "#020617"],
        primary: ["#3b82f6", "#1d4ed8"],
        success: ["#22c55e", "#16a34a"],
        warning: ["#eab308", "#ca8a04"],
        danger: ["#ef4444", "#dc2626"],
        muted: ["#374151", "#4b5563"],
        empty: ["#000000", "#000000"],
    },
    backgrounds: {
        input: "#020617",
        editInput: "#000000",
    },
    statusBarStyle: "light",
};

export const oceanBlueColors: ColorScheme = {
    bg: "#f0f9ff",
    surface: "#e0f2fe",
    text: "#082f49",
    textMuted: "#075985",
    border: "#bae6fd",
    primary: "#0284c7",
    success: "#16a34a",
    warning: "#f59e0b",
    danger: "#dc2626",
    shadow: "rgba(0,0,0,0.15)",
    gradients: {
        background: ["#f0f9ff", "#bae6fd"],
        surface: ["#e0f2fe", "#bae6fd"],
        primary: ["#0284c7", "#0369a1"],
        success: ["#16a34a", "#15803d"],
        warning: ["#f59e0b", "#d97706"],
        danger: ["#dc2626", "#b91c1c"],
        muted: ["#7dd3fc", "#38bdf8"],
        empty: ["#f0f9ff", "#e0f2fe"],
    },
    backgrounds: {
        input: "#f0f9ff",
        editInput: "#e0f2fe",
    },
    statusBarStyle: "dark",
};

export const mountainColors: ColorScheme = {
    bg: "#f8fafc",
    surface: "#e5e7eb",
    text: "#1f2937",
    textMuted: "#4b5563",
    border: "#d1d5db",
    primary: "#16a34a",
    success: "#15803d",
    warning: "#ca8a04",
    danger: "#dc2626",
    shadow: "rgba(0,0,0,0.18)",
    gradients: {
        background: ["#f8fafc", "#d1d5db"],
        surface: ["#e5e7eb", "#d1d5db"],
        primary: ["#16a34a", "#166534"],
        success: ["#15803d", "#14532d"],
        warning: ["#ca8a04", "#a16207"],
        danger: ["#dc2626", "#b91c1c"],
        muted: ["#a7f3d0", "#86efac"],
        empty: ["#f8fafc", "#e5e7eb"],
    },
    backgrounds: {
        input: "#ffffff",
        editInput: "#e5e7eb",
    },
    statusBarStyle: "dark",
};


export const sunsetTravelColors: ColorScheme = {
    bg: "#fff7ed",
    surface: "#ffedd5",
    text: "#431407",
    textMuted: "#7c2d12",
    border: "#fed7aa",
    primary: "#f97316",
    success: "#22c55e",
    warning: "#eab308",
    danger: "#ef4444",
    shadow: "rgba(0,0,0,0.15)",
    gradients: {
        background: ["#fff7ed", "#fed7aa"],
        surface: ["#ffedd5", "#fed7aa"],
        primary: ["#f97316", "#ea580c"],
        success: ["#22c55e", "#16a34a"],
        warning: ["#eab308", "#ca8a04"],
        danger: ["#ef4444", "#dc2626"],
        muted: ["#fdba74", "#fb923c"],
        empty: ["#fff7ed", "#ffedd5"],
    },
    backgrounds: {
        input: "#fff7ed",
        editInput: "#ffedd5",
    },
    statusBarStyle: "dark",
};


export const cityExplorerColors: ColorScheme = {
    bg: "#f8fafc",
    surface: "#ffffff",
    text: "#0f172a",
    textMuted: "#475569",
    border: "#e2e8f0",
    primary: "#6366f1",
    success: "#16a34a",
    warning: "#f59e0b",
    danger: "#dc2626",
    shadow: "rgba(0,0,0,0.15)",
    gradients: {
        background: ["#f8fafc", "#e2e8f0"],
        surface: ["#ffffff", "#f1f5f9"],
        primary: ["#6366f1", "#4f46e5"],
        success: ["#16a34a", "#15803d"],
        warning: ["#f59e0b", "#d97706"],
        danger: ["#dc2626", "#b91c1c"],
        muted: ["#c7d2fe", "#a5b4fc"],
        empty: ["#f8fafc", "#ffffff"],
    },
    backgrounds: {
        input: "#f8fafc",
        editInput: "#ffffff",
    },
    statusBarStyle: "dark",
};


export const islandColors: ColorScheme = {
    bg: "#ecfeff",
    surface: "#cffafe",
    text: "#083344",
    textMuted: "#155e75",
    border: "#a5f3fc",
    primary: "#06b6d4",
    success: "#22c55e",
    warning: "#facc15",
    danger: "#ef4444",
    shadow: "rgba(0,0,0,0.15)",
    gradients: {
        background: ["#ecfeff", "#a5f3fc"],
        surface: ["#cffafe", "#a5f3fc"],
        primary: ["#06b6d4", "#0891b2"],
        success: ["#22c55e", "#16a34a"],
        warning: ["#facc15", "#eab308"],
        danger: ["#ef4444", "#dc2626"],
        muted: ["#67e8f9", "#22d3ee"],
        empty: ["#ecfeff", "#cffafe"],
    },
    backgrounds: {
        input: "#ecfeff",
        editInput: "#cffafe",
    },
    statusBarStyle: "dark",
};



/* ================================
    THEME NAME TYPE
   ================================ */

export type ThemeName =
    | "light"
    | "dark"
    | "neon"
    | "forest"
    | "sunset"
    | "iceBlue"
    | "rose"
    | "amethyst"
    | "amoled"
    | "oceanBlue"
    | "mountain"
    | "sunsetTravel"
    | "cityExplorer"
    | "island";

/* ================================
    THEME REGISTRY
   ================================ */

const themes: Record<ThemeName, ColorScheme> = {
    light: lightColors,
    dark: darkColors,
    neon: darkColors,
    forest: forestColors,
    sunset: sunsetColors,
    iceBlue: iceBlueColors,
    rose: roseColors,
    amethyst: amethystColors,
    amoled: amoledColors,
    oceanBlue: oceanBlueColors,
    mountain: mountainColors,
    sunsetTravel: sunsetTravelColors,
    cityExplorer: cityExplorerColors,
    island: islandColors,
};

/* ================================
    CONTEXT
   ================================ */

interface ThemeContextType {
    themeName: ThemeName;
    setTheme: (theme: ThemeName) => void;
    colors: ColorScheme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/* ================================
    PROVIDER
   ================================ */

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [themeName, setThemeName] = useState<ThemeName>("cityExplorer");

    useEffect(() => {
        AsyncStorage.getItem("theme").then((value) => {
            if (value) setThemeName(value as ThemeName);
        });
    }, []);

    const setTheme = async (theme: ThemeName) => {
        setThemeName(theme);
        await AsyncStorage.setItem("theme", theme);
    };

    const colors = themes[themeName];

    return (
        <ThemeContext.Provider value={{ themeName, setTheme, colors }}>
            {children}
        </ThemeContext.Provider>
    );
};

/* ================================
    HOOK
   ================================ */

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within ThemeProvider");
    }
    return context;
};