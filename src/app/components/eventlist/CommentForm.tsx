"use client";

// Utils
import { initialCommentForm } from "@/app/schema/commentSchema";
import postComment from "@/app/utils/postComment";

// Next
import { useActionState, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// Components
import Button from "../general/Button";

const CommentForm = ({ eventId }) => {
  // States
  const [state, postCommentAction, isPending] = useActionState(postComment, {
    success: null,
    message: "",
  });

  const router = useRouter();

  const [formFields, setFormFields] = useState(initialCommentForm);

  useEffect(() => {
    if (state.success) {
      setFormFields(initialCommentForm);
      router.refresh();
    }
  }, [state.success, router]);

  // Eventhandlers
  function handleChange(event) {
    const { name, value } = event.target;

    setFormFields((currentFields) => ({
      ...currentFields,
      [name]: value,
    }));
  }

  return (
    <section className="flex flex-col pb-16">
      <form action={postCommentAction}>
        <div className="grid grid-cols-2 gap-x-5 py-4">
          <div>
            <input
              type="text"
              name="name"
              value={formFields.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="p-4 w-full border border-text focus:outline-0 focus:border-accent1"
            />

            {state.fieldErrors?.name?.[0] && (
              <p className="mt-2 text-accent1">{state.fieldErrors.name[0]}</p>
            )}
          </div>
          <div>
            <input
              type="email"
              name="email"
              value={formFields.email}
              onChange={handleChange}
              placeholder="Your Email"

              className="p-4 w-full border border-text focus:outline-0 focus:border-accent1"
            />

            {state.fieldErrors?.email?.[0] && (
              <p className="mt-2 text-accent1">{state.fieldErrors.email[0]}</p>
            )}
          </div>
        </div>
        <div className="col-span-2 mt-2">
          <textarea
            name="content"
            id="content"
            value={formFields.content}
            onChange={handleChange}
            placeholder="Your Comment"
            className="p-4 w-full border border-text focus:outline-0 focus:border-accent1 min-h-60"
          />
          {state.fieldErrors?.content?.[0] && (
            <p className="text-accent1">{state.fieldErrors.content[0]}</p>
          )}
        </div>
        <div className="col-span-2 grid w-full grid-cols-2 items-center mt-4">
          {state?.message && (
            <p className={state.success ? "text-text" : "text-accent1"}>
              {state.message}
            </p>
          )}
        </div>
        <div className="flex justify-end mt-4">
          <Button type="submit" className="col-start-2 justify-self-end">
            {isPending ? "Sending" : "Submit"}
          </Button>
        </div>
        <input type="hidden" name="eventId" value={eventId} />
      </form>
    </section>
  );
};

export default CommentForm;
