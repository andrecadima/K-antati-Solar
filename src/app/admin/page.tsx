import { authorized } from "@/lib/security";
import { Admin, Login } from "@/components/admin";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Solicitudes | K’antati Solar",
  robots: { index: false, follow: false },
};
export default async function Page() {
  return (await authorized()) ? <Admin /> : <Login />;
}
