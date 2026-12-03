import deleteComment from "@/app/utils/deleteComment";

const Comment = ({ id, eventId, name, date, content }) => {
  return (
    <article className="mt-8">
      <p className="m-0 mt-12">
        {name} - <span className="text-accent1">Posted {date}</span>
      </p>

      <p className="text-subtle-text mb-5 mt-5 max-w-3xl">{content}</p>
      <form action={deleteComment} className="inline">
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="eventId" value={eventId} />
        <button
          type="submit"
          aria-label={`Delete comment by ${name}`}
          className="text-text hover:text-accent1 cursor-pointer"
        >
          X
        </button>
      </form>
    </article>
  );
};

export default Comment;
