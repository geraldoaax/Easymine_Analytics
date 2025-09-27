
# Project Analysis for Reports and Dashboards Separation

This document provides a detailed analysis of the Easymine-Frontend project, with the goal of separating the reports and dashboards into a new, independent project.

## 1. Project Overview

The Easymine-Frontend project is a large, monolithic enterprise application built with **UmiJS**, a React-based framework. It uses **Ant Design** for its UI components and **DVA** for state management. The project is highly modular, with features organized into different modules under the `src/pages` directory.

**Key Technologies:**

*   **Framework:** UmiJS (v3)
*   **UI Library:** Ant Design (v4)
*   **State Management:** DVA (based on Redux)
*   **Charting:** Ant Design Charts, Ant Design Plots, ECharts, Recharts
*   **Mapping:** Deck.gl, MapboxGL
*   **Styling:** Less
*   **Build Tool:** UmiJS (with custom Webpack configuration)

## 2. Project Structure

The project follows a modular structure, with each module located in its own directory under `src/pages`. For example, the `Operation` module is in `src/pages/Operation`. Each module has its own `menu.js` file that defines its routes and menu structure.

The reports and dashboards are typically located in `reports` and `dashboards` subdirectories within each module's page directory. For example: `src/pages/Operation/reports/` and `src/pages/Operation/dashboards/`.

## 3. Build and Configuration

The project is built using UmiJS's built-in build tools. The main configuration files are located in the `config` directory:

*   **`config/config.js`:** The main UmiJS configuration file. It defines plugins, theme, environment variables, and other project-wide settings.
*   **`config/router.config.js`:** The main router configuration file. It imports the `menu.js` files from each module to build the application's routing tree.
*   **`config/plugin.config.js`:** A custom Webpack configuration file. It includes settings for code splitting and theme customization.

The project relies heavily on environment variables (defined in `.env` files) to configure API endpoints and other settings.

## 4. Routing

The routing is managed by UmiJS's routing system. The main routes are defined in `config/router.config.js`, which aggregates the routes from each module's `menu.js` file. This modular approach to routing makes it easy to identify and extract the routes related to reports and dashboards.

Each route is associated with a component and can have an `authority` property for role-based access control.

## 5. Authentication and Authorization

The application uses a wrapper component `wrappers/Auth` to protect routes that require authentication. The `authority` property in the route definition is used to implement role-based access control. When separating the project, the new project will need to implement a similar authentication and authorization mechanism.

## 6. Report/Dashboard Implementation Pattern

The reports and dashboards in the project follow a consistent implementation pattern, as observed in the analysis of the `RSOperatingIndices` report.

**Key Components:**

*   **Main Component (`index.js`):** The entry point for the report/dashboard. It wraps the other components in a `ReportProvider`.
*   **Context Provider (`Context/ReportContext.js`):** A React Context provider that manages the state of the report, including filter values and loading state. It also provides functions for fetching data and handling user interactions.
*   **Header (`components/Header/`):** The header section of the report, which contains the filters and action buttons.
*   **Filters (`components/Header/Filters/`):** The filter components, which are often split into "imperative" and "optional" filters. The filter definitions are usually stored in a `Settings` directory.
*   **Data (`Data/`):** The main content area of the report, which displays the data in tables, charts, or other visualizations.
*   **`ReportServerView` Component:** A generic component used to fetch and display data from the report server. It takes a `reportPath` and `reportParams` as props.

**Data Flow:**

1.  The user interacts with the filter components in the `Header`.
2.  The filter values are updated in the `ReportContext`.
3.  The user clicks the "Search" button, which triggers the `Search` function in the `ReportContext`.
4.  The `Search` function updates a `searchData` state variable.
5.  The `Data` component, which is subscribed to the `ReportContext`, detects the change in `searchData` and triggers a data fetch using the `ReportServerView` component.
6.  The `ReportServerView` component sends a request to the report server with the appropriate `reportPath` and `reportParams`.
7.  The data is returned from the server and displayed in the `Data` component.

## 7. Key Components and Dependencies

The following is a list of key components and libraries that are essential for the reports and dashboards:

**Libraries:**

*   `umi`: The React framework.
*   `antd`: The UI component library.
*   `dva`: The state management library.
*   `@ant-design/charts`, `@ant-design/plots`, `echarts`, `recharts`: Charting libraries.
*   `moment-timezone`: For date and time manipulation.
*   `axios`: For making HTTP requests (although `ReportServerView` might use its own mechanism).

**Custom Components and Hooks:**

*   `ReportServerView`: The generic component for fetching and displaying report data.
*   `useImperativeFilter`, `useOptionalFilter`: Custom hooks for managing filters.
*   `Xls`: A component for exporting data to XLS.
*   `Collapsable`: A generic component for creating collapsible sections.

## 8. Proposal for Project Separation

The following is a high-level plan for separating the reports and dashboards into a new project:

1.  **Create a New UmiJS Project:** Set up a new UmiJS project with the same version of UmiJS, React, and Ant Design as the original project.
2.  **Install Dependencies:** Install all the necessary dependencies, including the charting libraries, `dva`, `moment-timezone`, etc.
3.  **Migrate Generic Components:** Migrate the generic components and hooks that are used by the reports and dashboards, such as `ReportServerView`, `useImperativeFilter`, `useOptionalFilter`, `Xls`, and `Collapsable`.
4.  **Migrate a Single Report:** Start by migrating a single report (e.g., `RSOperatingIndices`) to the new project. This will involve:
    *   Copying the report's directory (`src/pages/Operation/reports/RSOperatingIndices`) to the new project.
    *   Creating the necessary routes in the new project's `config/router.config.js`.
    *   Setting up the required environment variables for the report server.
    *   Implementing a mock authentication and authorization system to get the report to render.
5.  **Refactor Data Fetching:** The `ReportServerView` component will likely need to be refactored to work in the new project. This might involve creating a new data fetching service that handles authentication and communication with the report server.
6.  **Migrate Other Reports and Dashboards:** Once a single report is working, the other reports and dashboards can be migrated one by one, following the same process.
7.  **Implement Authentication and Authorization:** Implement a proper authentication and authorization system in the new project, using the same logic as the original project.
8.  **Configure the Build:** Configure the build process for the new project, including code splitting and any other necessary optimizations.

By following this plan, the reports and dashboards can be successfully separated into a new, independent project, which will be easier to maintain and develop in the future.
