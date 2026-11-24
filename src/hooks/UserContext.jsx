import { createContext, useContext, useState } from 'react';

const UserContext = createContext({});

export const UserProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState(() => {
        const storedUser = localStorage.getItem('devburguer:userData');

        if (!storedUser) return {};

        try {
            return JSON.parse(storedUser);
        } catch {
            localStorage.removeItem('devburguer:userData');
            return {};
        }
    });

    const putUserData = (userInfo) => {
        setUserInfo(userInfo);

        localStorage.setItem('devburguer:userData', JSON.stringify(userInfo));
    };

    const logout = () => {
        setUserInfo({});
        localStorage.removeItem('devburguer:userData');
    };

    return (
        <UserContext.Provider value={{ userInfo, putUserData, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error('useUser must be used a valid context');
    }
    return context;
};
