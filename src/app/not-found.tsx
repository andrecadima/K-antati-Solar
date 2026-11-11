import { Header, Footer } from "@/components/shared";
export default function NotFound() {
  return (
    <>
      <Header />
      <main className="section privacy" id="contenido">
        <h1>Esta página no existe.</h1>
        <a className="button primary" href="/">
          Volver al inicio
        </a>
      </main>
      <Footer />
    </>
  );
}
