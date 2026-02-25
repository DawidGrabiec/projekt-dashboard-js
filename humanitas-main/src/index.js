import "./style.css";
import { createThemeSwitcher } from "./modules/theme.js";
import { renderDashboardStats } from "./modules/stats.js";
import { initializeNotesApp } from "./modules/notes.js";

function startApp() {
  createThemeSwitcher();
  renderDashboardStats();
  initializeNotesApp();
}

window.addEventListener("load", startApp);