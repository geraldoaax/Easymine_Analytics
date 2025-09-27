# Menu System Analysis

This document provides a detailed analysis of the menu system in the Easymine-Frontend project.

## 1. Overview

The menu system is built on top of UmiJS's routing system and Ant Design's `ProLayout` component. It's a modular system that allows each feature module to define its own menu structure.

## 2. File Structure

The key files related to the menu system are:

*   **`config/router.config.js`:** The main router configuration file.
*   **`src/pages/<module>/menu.js`:** The menu definition file for each module.
*   **`src/layouts/DashboardLayout.jsx`:** The main layout component that renders the menu.
*   **`src/layouts/Utils/Filter/index.js`:** Utility functions for filtering the menu.
*   **`src/layouts/Utils/MenuPermission/index.js`:** Utility function for checking menu permissions.

## 3. Menu Definition

The menu structure is defined in `menu.js` files within each module's directory (e.g., `src/pages/Operation/menu.js`). These files export a JavaScript object that represents the menu structure for that module.

Each menu item is an object with the following properties:

*   `path`: The URL path for the menu item.
*   `name`: The name of the menu item, used for display.
*   `icon`: The icon for the menu item.
*   `authority`: An array that defines the permission required to see the menu item (e.g., `['FUNCTIONALITY', '-150']`).
*   `routes`: An array of child menu items.

## 4. Routing

The main router configuration file, `config/router.config.js`, imports the `menu.js` files from each module and combines them to create the application's complete routing tree. This tree is then used by UmiJS to handle navigation.

## 5. Rendering

The menu is rendered by the `DashboardLayout.jsx` component, which uses the `ProLayout` component from `@ant-design/pro-layout`. The `ProLayout` component takes the `routes` from the router configuration and renders the sidebar menu.

The `DashboardLayout.jsx` component also implements the following features:

*   **Menu Filtering:** It uses a `SearchBox` component to allow users to search for menu items. The `postMenuData` prop of `ProLayout` is used to filter the menu data based on the user's search query.
*   **Permission Checking:** The `menuDataRender` prop of `ProLayout` is used to recursively render the menu items. This function calls the `check` utility function to determine if the current user has permission to see each menu item.

## 6. Authorization

Authorization is handled by the `check` function in `src/layouts/Utils/MenuPermission/index.js`. This function retrieves the user's permissions from `localStorage` and compares them with the `authority` property of the menu item.

The user's permissions are stored in `localStorage` under keys like `AREA`, `MODULE`, `DIRECTORY`, and `FUNCTIONALITY`. The values are comma-separated strings of IDs.

If the user does not have the required permission, the `check` function returns an empty array, which effectively hides the menu item from the UI.

## 7. Proposal for New Project

To replicate the menu system in the new project, the following steps are required:

1.  **Replicate the `ProLayout` setup:** Use the `@ant-design/pro-layout` component to create the main layout of the new application.
2.  **Create a new `router.config.js`:** Create a new router configuration file that defines the routes for the reports and dashboards.
3.  **Implement a `menu.js` for reports/dashboards:** Create a `menu.js` file that defines the menu structure for the reports and dashboards.
4.  **Replicate the permission checking logic:** Implement a similar permission checking mechanism, either by using `localStorage` or by fetching the user's permissions from an API.
5.  **Replicate the menu filtering logic:** If menu filtering is a desired feature, the `filterMenu` and `mapMenuOptions` functions can be migrated to the new project.
