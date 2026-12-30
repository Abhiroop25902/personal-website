import type { Metadata } from "next";
import ArchivePage from "@/app/components/ArchivePage";
import { formatPostMonth, posts } from "@/app/data/writing";

export const metadata: Metadata = {
  title: "Writing | Abhiroop Mukherjee",
  description: "Posts by Abhiroop Mukherjee about projects and experiments.",
  alternates: { canonical: "/writing" },
};

export default function Writing() {
  return (
    <ArchivePage
      title="Writings"
      timelineLabel="Writing timeline"
      entries={posts.map(
        ({ href, publishedMonth, metadata: { title, description } }) => ({
          title,
          description,
          href,
          dateTime: publishedMonth,
          displayDate: formatPostMonth(publishedMonth),
        }),
      )}
    />
  );
}
