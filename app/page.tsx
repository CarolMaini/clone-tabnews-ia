import ConfettiEffect from "./confetti-effect";

export default function Home() {
  return (
    <main className="construction-page">
      <ConfettiEffect />
      <section className="construction-card" aria-labelledby="page-title">
        <p className="eyebrow">TabNews · Em construção</p>
        <h1 id="page-title">Estamos em construção</h1>
        <p className="message">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalhar com tecnologia e pprecisa consum,ir
          conteudos com valor concreto
        </p>
        <a
          className="official-link"
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noreferrer"
        >
          Visite a página oficial do TabNews
          <span aria-hidden="true"> ↗</span>
        </a>
      </section>
    </main>
  );
}
