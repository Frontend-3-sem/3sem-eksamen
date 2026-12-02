import PageHeader from "@/app/components/general/PageHeader";
import Image from "next/image";
import EventId from "@/app/components/eventlist/EventId";
import formatDate from "@/app/utils/formatDate";
import formatYear from "@/app/utils/formatYear";
import formatTime from "@/app/utils/formatTime";
import Comment from "@/app/components/eventlist/Comment";
import CommentForm from "@/app/components/eventlist/CommentForm";
import { Suspense } from "react";
import SkeletonEvent from "@/components/ui/skeletonEvent";
import Header from "@/app/components/general/Header";

async function fetchEvent(id: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/events/${id}`,
  );
  if (!response.ok) return null;
  return response.json();
}

async function fetchComments(id: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/comments?eventId=${id}`,
    { cache: "no-store" },
  );
  if (!response.ok) return [];
  return response.json();
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense fallback={<SkeletonEvent />}>
      <EventContent id={id} />
    </Suspense>
  );
}

async function EventContent({ id }: { id: string }) {
  const event = await fetchEvent(id);
  const comments = await fetchComments(id);

  return (
    <>
      <Header />
      <PageHeader title={event.title} />
      <div className="mx-auto max-w-5xl">
        <Image
          width={event.asset.width}
          height={event.asset.height}
          loading="eager"
          src="/assets/content-img/event-hero.png"
          alt={event.asset.alt}
          className="w-full aspect-21/8 object-top object-cover"
        />
        <div className="mt-10">
          {event.schedule.map((item) => (
            <div key={item.time} className="flex gap-4">
              <span className="font-semibold">{item.time}</span>
              <span className="text-subtle-text">{item.label}</span>
            </div>
          ))}
        </div>
        <h3 className="mt-10">{event.category}</h3>
        <h3>{event.lineup.join(" - ")}</h3>

        <EventId
          id={event.id}
          ageLimit={event.ageLimit}
          price={event.price}
          date={formatDate(event.date)}
          time={formatTime(event.date)}
          open={formatTime(event.doorsOpen)}
          location={event.location}
          description={event.description}
        />
        <section className="mt-30">
          <h3 className="font-extrabold">
            {comments.length} {comments.length === 1 ? "comment" : "comments"}
          </h3>

          {comments.map((comment) => (
            <Comment
              key={comment.id}
              id={comment.id}
              eventId={event.id}
              name={comment.name}
              date={formatYear(comment.date)}
              content={comment.content}
            />
          ))}
          <h3 className="mt-20 font-extrabold">Leave a comment</h3>
          <CommentForm eventId={event.id} />
        </section>
      </div>
    </>
  );
}
