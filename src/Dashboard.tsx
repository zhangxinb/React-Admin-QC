import { Card, CardContent, CardHeader } from "@mui/material";
import { useEffect, useState } from "react";

type UserRole = 'admin' | 'site_builder' | 'expert_reviewer' | null;

export const Dashboard = () => {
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

    const renderContent = () => {
        switch (userRole) {
            case 'admin':
                return <div>Admin Dashboard: You can manage all tasks and users.</div>;
            case 'site_builder':
                return <div>Site Builder Dashboard: Mingalarpar.</div>;
            case 'expert_reviewer':
                return <div>Expert Reviewer Dashboard: You can assign tasks and review items.</div>;
            default:
                return <div>Welcome! Please log in to see your dashboard.</div>;
        }
    };

    return (
        <Card>
            <CardHeader title="Welcome to the team 'CodeFusion'" />
            <CardContent>{renderContent()}</CardContent>
        </Card>
    );
};
