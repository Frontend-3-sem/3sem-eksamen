const Comment = ({ name, date, content }) => {
  return (
    <article className="mt-8">
      <p className="m-0 mt-12">
        {name} - <span className="text-accent1">Posted {date}</span>
      </p>
      <p className="text-subtle-text mb-5 mt-5 max-w-3xl">{content}</p>
    </article>
  );
};

export default Comment;
