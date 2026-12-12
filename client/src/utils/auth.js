const TOKEN_KEY = "resolvedesk_token";

const listeners = new Set();

export const getToken = () => {
    return sessionStorage.getItem(TOKEN_KEY);
};

export const setToken = (token) => {
    sessionStorage.setItem(TOKEN_KEY, token);
    listeners.forEach((listener) => listener());
};

export const removeToken = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    listeners.forEach((listener) => listener());
};

export const subscribeAuth = (listener) => {
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
};