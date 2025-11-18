// Admin Configuration
export const ADMIN_CONFIG = {
  credentials: [
    {
      id: 1,
      email: 'admin@sisaket-charity.com',
      password: 'Admin123!',
      name: 'ผู้ดูแลระบบหลัก',
      role: 'super_admin',
      permissions: ['all']
    },
    {
      id: 2,
      email: 'manager@sisaket-charity.com', 
      password: 'Manager456!',
      name: 'ผู้จัดการ',
      role: 'manager',
      permissions: ['orders', 'users', 'reports']
    },
    {
      id: 3,
      email: 'staff@sisaket-charity.com',
      password: 'Staff789!', 
      name: 'เจ้าหน้าที่',
      role: 'staff',
      permissions: ['orders', 'users']
    }
  ]
};

export const validateAdminLogin = (email: string, password: string) => {
  const admin = ADMIN_CONFIG.credentials.find(
    cred => cred.email === email && cred.password === password
  );
  
  if (admin) {
    return {
      success: true,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
        permissions: admin.permissions
      }
    };
  }
  
  return {
    success: false,
    admin: null
  };
};