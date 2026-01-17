import React, { useEffect } from 'react';
import { useState } from 'react';
import { createContext } from 'react';

export const AuthContext = createContext();

// Fake user credentials
const FAKE_USER = {
    email: "admin@portfolio.com",
    password: "admin123",
    displayName: "Admin",
    photoURL: "https://via.placeholder.com/150"
};

const UserContext = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Check if user is stored in localStorage
        const storedUser = localStorage.getItem('fakeUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const createAccount = (email, password) => {
        setLoading(true);
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                setLoading(false);
                reject(new Error("Registration not available in demo mode"));
            }, 1000);
        });
    }

    const googleLogin = () => {
        return new Promise((resolve, reject) => {
            reject(new Error("Google login not available in demo mode"));
        });
    }

    const signIn = (email, password) => {
        setLoading(true);
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === FAKE_USER.email && password === FAKE_USER.password) {
                    const fakeUser = {
                        email: FAKE_USER.email,
                        displayName: FAKE_USER.displayName,
                        photoURL: FAKE_USER.photoURL
                    };
                    setUser(fakeUser);
                    localStorage.setItem('fakeUser', JSON.stringify(fakeUser));
                    setLoading(false);
                    resolve({ user: fakeUser });
                } else {
                    setLoading(false);
                    reject(new Error("Invalid email or password"));
                }
            }, 1000);
        });
    }

    const updateUser = (userInfo) => {
        return new Promise((resolve) => {
            const updatedUser = { ...user, ...userInfo };
            setUser(updatedUser);
            localStorage.setItem('fakeUser', JSON.stringify(updatedUser));
            resolve(updatedUser);
        });
    }

    const logOut = () => {
        setUser(null);
        localStorage.removeItem('fakeUser');
    }

    const authInfo = {
        createAccount,
        googleLogin,
        signIn,
        logOut,
        updateUser,
        loading,
        user
    }

    return (
        <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
    );
};

export default UserContext;