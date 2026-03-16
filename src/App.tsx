import { Admin, radiantDarkTheme, radiantLightTheme, Resource } from "react-admin";
import { UserList, UserCreate, UserEdit, UserShow } from "./users";
import { TodoList, TodoShow } from "./todos";
import { PostList, PostEdit, PostCreate, PostShow } from "./posts";
import { Dashboard } from "./Dashboard";
import { LogList, LogShow } from "./logs";
import { SettingsPage } from "./settings";
import authProvider from './authProvider';
import PostIcon from "@mui/icons-material/Book";
import UserIcon from "@mui/icons-material/Group";
import TudoIcon from "@mui/icons-material/Assignment";
import LogIcon from "@mui/icons-material/History";
import { dataProvider } from "./dataProvider";
import { useEffect, useState } from "react";

type UserRole = 'admin' | 'site_builder' | 'expert_reviewer' | null;

export const App = () => {
  const [userRole, setUserRole] = useState<UserRole>(null);

    useEffect(() => {
        const authData = localStorage.getItem('auth');
        if (authData) {
            try {
                const parsedAuth = JSON.parse(authData);
                const role = parsedAuth.role as UserRole;
                setUserRole(role);
            } catch (error) {
                console.error('Failed to parse auth data:', error);
            }
        }
    }, []);
  console.log('userRole:', userRole);

  const renderResources = () => {
    switch (userRole) {
      case "admin":
        return (
          <>
            <Resource
              name="posts"
              list={PostList}
              show={PostShow}
              edit={PostEdit}
              create={PostCreate}
              icon={PostIcon}
            />
            <Resource
              name="todos"
              list={TodoList}
              show={TodoShow}
              icon={TudoIcon}
            />
            <Resource
              name="users"
              list={UserList}
              edit={UserEdit}
              create={UserCreate}
              show={UserShow}
              icon={UserIcon}
            />
            <Resource
              name="logs"
              list={LogList}
              show={LogShow}
              icon={LogIcon}
            />
            <Resource
              name="settings"
              options={{ label: "Settings" }}
              list={SettingsPage}
            />
          </>
        );
      case "site_builder":
        return (
          <Resource
            name="posts"
            list={PostList}
            show={PostShow}
            create={PostCreate}
            icon={PostIcon}
          />
        );
      case "expert_reviewer":
        return (
          <>
            <Resource
              name="posts"
              list={PostList}
              show={PostShow}
              edit={PostEdit}
              icon={PostIcon}
            />
            <Resource
              name="todos"
              list={TodoList}
              show={TodoShow}
              icon={TudoIcon}
            />
          </>
        );
      default:
        return <div>Please log in to see available resources.</div>;
    }
  };

  return (
    <Admin
      authProvider={authProvider}
      dataProvider={dataProvider}
      dashboard={Dashboard}
      theme={radiantLightTheme}
      darkTheme={radiantDarkTheme}
    >
      {renderResources()}
    </Admin>
  );
}           