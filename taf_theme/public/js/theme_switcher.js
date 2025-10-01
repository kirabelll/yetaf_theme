frappe.provide("frappe.ui");

frappe.ui.ThemeSwitcher = class CustomThemeSwitcher extends (
  frappe.ui.ThemeSwitcher
) {
  constructor() {
    super();
  }

  fetch_themes() {
    return new Promise((resolve) => {
      this.themes = [
        {
          name: "light",
          label: "Frappe Light",
          info: "Light Theme",
        },
        {
          name: "dark",
          label: "Timeless Night",
          info: "Dark Theme",
        },
        {
          name: "automatic",
          label: "Automatic",
          info: "Uses system's theme to switch between light and dark mode",
        },
        {
          name: "cotton_candy",
          label: "Cotton Candy",
          info: "Cotton Candy Blue Theme",
        },
        {
          name: "cherry",
          label: "Cherry",
          info: "Cherry Theme",
        },
        {
          name: "apricot",
          label: "Apricot",
          info: "Apricot Theme",
        },
        {
          name: "watermelon",
          label: "Watermelon",
          info: "watermelon Theme",
        },
        {
          name: "crimson",
          label: "Crimson",
          info: "Red Sidebar Theme",
        },
        {
          name: "kira",
          label: "Kira",
          info: "Blue & Golden Theme",
        },
        {
          name: "ocean",
          label: "Ocean",
          info: "Deep Ocean Blue Theme",
        },
        {
          name: "forest",
          label: "Forest",
          info: "Nature Green Theme",
        },
        {
          name: "sunset",
          label: "Sunset",
          info: "Warm Orange & Pink Theme",
        },
        {
          name: "midnight",
          label: "Midnight",
          info: "Dark Purple Theme",
        },
      ];

      resolve(this.themes);
    });
  }
};
