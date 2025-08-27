import axios from "axios";
import { PropsWithChildren, createContext, useEffect, useState } from "react";

type User = {
  user_email: string;
  user_password: string;
};

type AuthContextType = {
  user: User | null;
  signed: boolean;
  signin: (user_email: string, user_password: string) => void | string;
  signup: (user_email: string, user_password: string) => void | string;
  signout: () => void;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  signed: false,
  signin: () => {},
  signup: () => {},
  signout: () => {},
});

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const userToken = localStorage.getItem("user_token");
    const usersStorage = localStorage.getItem("users_db");

    if (userToken && usersStorage) {
      const hasUser = JSON.parse(usersStorage)?.find(
        (user: User) => user.user_email === JSON.parse(userToken).user_email
      );

      if (hasUser) setUser(hasUser);
    }
  }, []);

  const signin = (user_email: string, user_password: string): void | string => {
    const usersStorage: User[] = JSON.parse(localStorage.getItem("users_db")!);

    const hasUser = usersStorage?.filter(
      (user: User) => user.user_email === user_email
    );

    if (hasUser?.length) {
      if (hasUser[0].user_email === user_email && hasUser[0].user_password === user_password) {
        const token = Math.random().toString(36).substring(2);
        localStorage.setItem(
          "user_token",
          JSON.stringify({ user_email, token })
        );
        setUser({ user_email, user_password });
        return;
      } else {
        return "E-mail ou senha incorretos";
      }
    } else {
      return "Usuário não cadastrado";
    }
  };

  const signup = (user_email: string, user_password: string): void | string  => {
    const usersStorage: User[] = JSON.parse(localStorage.getItem("users_db") || '[]');

    axios.post('http://192.168.177.198:3060/users', { user_email, user_password });
    localStorage.setItem("user_token", JSON.stringify({ user_email }));
    setUser({ user_email, user_password });

    const hasUser = usersStorage?.filter(
      (user: User) => user.user_email === user_email
    );

    if (hasUser?.length) {
      return "Já tem uma conta com esse E-mail";
    }

    let newUser;

    if (usersStorage) {
      newUser = [...usersStorage, { user_email, user_password }];
    } else {
      newUser = [{ user_email, user_password }];
    }

    localStorage.setItem("users_db", JSON.stringify(newUser));

    return;
  };

  const signout = (): void => {
    setUser(null);
    localStorage.setItem('user_token', '');
  };

  return (
    <AuthContext.Provider
      value={{ user, signed: !!user, signin, signup, signout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
