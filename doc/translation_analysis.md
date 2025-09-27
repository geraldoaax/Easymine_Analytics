# Translation System Analysis

This document provides a detailed analysis of the translation system in the Easymine-Frontend project.

## 1. Overview

The project uses the `umi-plugin-locale` library for internationalization (i18n). The default language is Portuguese (Brazil) (`pt-BR`), and the translations are organized in a modular way.

## 2. File Structure

The translation files are located in the `src/locales` directory. For each supported language, there is a directory (e.g., `pt-BR`, `en-US`) and a main `.js` file (e.g., `pt-BR.js`, `en-US.js`).

*   **`src/locales/<lang>`:** This directory contains the translation files for a specific language, broken down by module.
*   **`src/locales/<lang>.js`:** This is the main entry point for a language. It imports all the modular translation files and exports a single object with all the translations for that language.

For example, the `pt-BR` translations are organized as follows:

*   `src/locales/pt-BR.js`: The main file for Portuguese translations.
*   `src/locales/pt-BR/login.js`: Translations for the login page.
*   `src/locales/pt-BR/menu.js`: Translations for the menu.
*   `src/locales/pt-BR/report.js`: Translations for the reports.

## 3. Usage

The `umi-plugin-locale` library automatically handles the loading of the correct translation file based on the user's browser settings or a language switcher in the application.

To use the translations in the components, the `formatMessage` function from `umi` is used. This function takes an object with an `id` property, which corresponds to the translation key in the translation files.

**Example:**

```jsx
import { formatMessage } from 'umi';

const MyComponent = () => {
  return (
    <div>
      {formatMessage({ id: 'app.login.login' })}
    </div>
  );
};
```

## 4. Proposal for New Project

To replicate the translation system in the new project, the following steps are required:

1.  **Install `umi-plugin-locale`:** Add the `umi-plugin-locale` library to the new project's dependencies.
2.  **Configure the plugin:** Configure the plugin in the `config/config.js` file, specifying the default language and other options.
3.  **Migrate the translation files:** Copy the relevant translation files from the `src/locales` directory of the original project to the new project.
4.  **Use `formatMessage`:** Use the `formatMessage` function in the components to display the translated strings.
