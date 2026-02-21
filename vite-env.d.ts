/// <reference types="vite/client" />

interface ImportMetaEnv {
    // 在这里定义您的环境变量，这样在其他地方写 import.meta.env 时就会有完美的自动提示
    readonly VITE_APP_BASE_API: string;
    // 更多环境变量...
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}