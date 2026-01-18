if (typeof window !== 'undefined') {
    const originalWarn = console.warn;
    console.warn = (...args) => {
        if (
            typeof args[0] === 'string' &&
            args[0].includes('[antd: compatible]')
        ) {
            return;
        }
        originalWarn(...args);
    };

    const originalError = console.error;
    console.error = (...args) => {
        if (
            typeof args[0] === 'string' &&
            args[0].includes('Failed to execute \'removeChild\'')
        ) {
            return;
        }
        originalError(...args);
    };
}
