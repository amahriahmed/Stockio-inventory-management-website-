import { requireLogin, initHeader, requireAdmin } from "./common.js";
requireLogin();
initHeader();
requireAdmin();
