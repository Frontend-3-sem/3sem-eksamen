import Button from "../general/Button";
import * as z from "zod";
import { initialCommentForm } from "@/app/schema/commentSchema";

const CommentForm = ({ eventId }) => {
  return (
    <section className="flex flex-col pb-16">
      <form>
        <div className="grid grid-cols-2 w-full gap-x-5">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="p-4 w-full border border-text focus:outline-0 focus:border-accent1"
            />

            <p className="mt-2 text-accent1"></p>
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Your Email"

              className="p-4 w-full border border-text focus:outline-0 focus:border-accent1"
            />

            <p className="mt-2 text-accent1"></p>
          </div>
        </div>
        <div className="col-span-2 mt-2">
          <textarea
            name="content"
            id="content"
            placeholder="Your Comment"
            className="p-4 w-full border border-text focus:outline-0 focus:border-accent1 min-h-50"
          ></textarea>
        </div>
        <div className="flex justify-end mt-4">
          <Button type="submit" className="col-start-2 justify-self-end">
            Submit
          </Button>
        </div>
      </form>
    </section>
  );
};

export default CommentForm;
