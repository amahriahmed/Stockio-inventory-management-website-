import { getSession, initHeader, requireLogin } from "./common.js";

requireLogin();
initHeader();
const session = getSession();
