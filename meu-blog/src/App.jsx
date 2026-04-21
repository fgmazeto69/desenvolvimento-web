import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Article from "./components/Article";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

function App() {
  const post = {
    titulo: "Fotos de Viagem",
    texto1: "Essa foi uma das melhores viagens que já fiz.",
    texto2: "Conheci lugares incríveis e tirei muitas fotos.",
    imagem: "https://www.ytravelblog.com/wp-content/uploads/2025/04/19773072_congreso-de-la-nacion-argentina-in-buenos-aires-argentina-2-768x1024.jpg",
    data: "26 de fevereiro de 2024"
  };

  const relacionados = [
    "Viagem para o Chile",
    "Dicas de viagem",
    "Melhores destinos 2024"
  ];

  return (
    <>
      <Header titulo="Meu Blog de Viagem" />
      <Navigation />

      <main style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
        <Article post={post} />
        <Sidebar posts={relacionados} />
      </main>

      <Footer />
    </>
  );
}

export default App;