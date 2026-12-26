import {
  getSession,
  initHeader,
  requireLogin,
  requireAdmin,
} from "./common.js";

requireAdmin();
requireLogin();
initHeader();
const session = getSession();
