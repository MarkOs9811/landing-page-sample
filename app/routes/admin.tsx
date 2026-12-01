import { redirect } from "react-router";
import { ADMIN_URL } from "~/lib/api";

export function loader() {
  return redirect(ADMIN_URL);
}
