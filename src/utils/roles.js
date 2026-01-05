export const ROLES = {
    SUPER_ADMIN: 'Super Admin',
    ADMIN: 'Admin',
    MANAGER: 'Manager',
    STAFF: 'Staff',
    DELIVERY_PARTNER: 'Delivery Partner',
    CUSTOMER: 'Customer',
};

export const ROLE_DETAILS = {
    [ROLES.SUPER_ADMIN]: {
        label: 'Super Admin',
        description: 'System Owner with complete control.',
        permissions: ['all'],
        dashboardRoute: '/super-admin',
    },
    [ROLES.ADMIN]: {
        label: 'Branch Admin',
        description: 'Manages operations for a specific branch.',
        permissions: ['manage_branch', 'view_revenue', 'assign_orders'],
        dashboardRoute: '/admin',
    },
    [ROLES.MANAGER]: {
        label: 'Manager',
        description: 'Supervises staff and ensures quality.',
        permissions: ['view_orders', 'assign_tasks', 'handle_issues'],
        dashboardRoute: '/manager',
    },
    [ROLES.STAFF]: {
        label: 'Staff',
        description: 'Washer / Ironer / Packer.',
        permissions: ['view_tasks', 'update_status'],
        dashboardRoute: '/staff',
    },
    [ROLES.DELIVERY_PARTNER]: {
        label: 'Delivery Partner',
        description: 'Handles pickup and delivery.',
        permissions: ['view_deliveries', 'update_delivery_status'],
        dashboardRoute: '/delivery',
    },
    [ROLES.CUSTOMER]: {
        label: 'Customer',
        description: 'End user who places orders.',
        permissions: ['place_order', 'view_history'],
        dashboardRoute: '/customer',
    },
};
