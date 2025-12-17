import { NavItem } from "../types/components";

export const Roles = {
  ADMIN: "ADMIN" as const,
  KOOPA_SALES: "KOOPA_SALES" as const,
};
export const roleLabelForUser = {
  [Roles.ADMIN]: "Admin",
  [Roles.KOOPA_SALES]: "Ventas",
};
export const RolesByRoutes = {
  Dashboard: {
    route: "/koopa/dashboard",
    apiRoute: "/api/v1/tickets/stats",
    roles: [Roles.ADMIN, Roles.KOOPA_SALES],
    methods: undefined,
  },
  Quotes: {
    route: "/koopa/dashboard/quotes",
    apiRoute: "",
    roles: [Roles.ADMIN, Roles.KOOPA_SALES],
    methods: undefined,
  },
  SalesAnalysis: {
    route: "/koopa/dashboard/sales-analysis",
    apiRoute: "",
    roles: [Roles.ADMIN, Roles.KOOPA_SALES],
    methods: undefined,
  },
  CompetitivePrices: {
    route: "/koopa/dashboard/competitive-prices",
    apiRoute: "",
    roles: [Roles.ADMIN, Roles.KOOPA_SALES],
    methods: undefined,
  },
  QuotationParams: {
    route: "/koopa/dashboard/quotation-params",
    apiRoute: "",
    roles: [Roles.ADMIN],
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
  Sales: {
    route: "/koopa/dashboard/sales",
    apiRoute: "",
    roles: [Roles.ADMIN, Roles.KOOPA_SALES],
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
  SettingPrices: {
    route: "/koopa/dashboard/settings-prices",
    apiRoute: "",
    roles: [Roles.ADMIN],
    methods: ["GET", "PUT"],
  },
  Inspections: {
    route: "/koopa/dashboard/inspections",
    apiRoute: "",
    roles: [Roles.ADMIN],
    methods: ["GET", "PUT"],
  },
  Users: {
    route: "/koopa/dashboard/users",
    apiRoute: "/api/v1/users",
    roles: [Roles.ADMIN],
    methods: undefined,
  },
};
export const navItemsForUser = (role: TRoles): NavItem[][] => [
  [
    {
      title: "Dashboard",
      href: RolesByRoutes.Dashboard.route,
      icon: "dashboard",
      label: "Dashboard",
      roles: RolesByRoutes.Dashboard.roles,
    },
    {
      title: "Cotizaciones",
      href: RolesByRoutes.Quotes.route,
      icon: "clipboardList",
      label: "Quotes",
      roles: RolesByRoutes.Quotes.roles,
    },
    {
      title: "Análisis de Ventas",
      href: RolesByRoutes.SalesAnalysis.route,
      icon: "barChart",
      label: "sales",
      roles: RolesByRoutes.SalesAnalysis.roles,
    },
    {
      title: "Precios Competencia",
      href: RolesByRoutes.CompetitivePrices.route,
      icon: "shoppingCart",
      label: "competitive-prices",
      roles: RolesByRoutes.CompetitivePrices.roles,
    },
    {
      title: "Parámetros de Cotización",
      href: RolesByRoutes.QuotationParams.route,
      icon: "calculator",
      label: "quotation-params",
      roles: RolesByRoutes.QuotationParams.roles,
    },
    {
      title: "Registro de Ventas",
      href: RolesByRoutes.Sales.route,
      icon: "shoppingCart",
      label: "sales",
      roles: RolesByRoutes.Sales.roles,
    },
    {
      title: "Ajustes de Precios",
      href: RolesByRoutes.SettingPrices.route,
      icon: "settings2",
      label: "settings-prices",
      roles: RolesByRoutes.SettingPrices.roles,
    },
    {
      title: "Inspecciones",
      href: RolesByRoutes.Inspections.route,
      icon: "clipboardList",
      label: "inspections",
      roles: RolesByRoutes.Inspections.roles,
    },
  ],
  [
    {
      title: "Gestión de Usuarios",
      href: RolesByRoutes.Users.route,
      icon: "employee",
      label: "users",
      roles: [Roles.ADMIN],
    },
    {
      title: "Perfil",
      href: "/koopa/dashboard/profile",
      icon: "user",
      label: "profile",
      roles: Object.values(Roles),
    },
    {
      title: "Cerrar sesión",
      href: "/koopa",
      icon: "login",
      label: "logout",
      roles: Object.values(Roles),
    },
  ],
];

export type TRoles = keyof typeof Roles;
