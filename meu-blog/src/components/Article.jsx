function Article({ post }) {
  return (
    <article>
      <h2>{post.titulo}</h2>

      <p>{post.texto1}</p>
      <p>{post.texto2}</p>

      <img src={post.imagem} width="400" />

      <p>Data da publicação:</p>
      <time>{post.data}</time>
    </article>
  );
}

export default Article;