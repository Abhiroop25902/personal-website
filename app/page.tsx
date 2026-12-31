import type { Metadata } from "next";
import HomepageSection from "@/app/components/HomepageSection";
import ProfileHeader from "@/app/components/ProfileHeader";
import HomepageSurprise from "@/app/components/HomepageSurprise";
import { personalLinks } from "@/app/data/personal_links";
import { formatPostMonth, posts } from "@/app/data/writing";
import { projects } from "./data/projects";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://abhiroop.dev/",
  },
};

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: "https://abhiroop.dev/",
  mainEntity: {
    "@type": "Person",
    name: "Abhiroop Mukherjee",
    url: "https://abhiroop.dev/",
    description: "Application Software Engineer 2 @Oracle | CS @IIEST",
    sameAs: personalLinks
      .filter(({ label }) =>
        ["GitHub", "LinkedIn", "Google Scholar"].includes(label),
      )
      .map(({ href }) => href),
  },
};

export default function Home() {
  const latestPost = posts[0];
  const writingEntries = latestPost
    ? [
        {
          title: latestPost.metadata.title,
          href: latestPost.href,
          description: (
            <>
              <time dateTime={latestPost.publishedMonth}>
                {formatPostMonth(latestPost.publishedMonth)}
              </time>
              {" | "}
              {latestPost.metadata.description}
            </>
          ),
        },
      ]
    : [];

  return (
    <HomepageSurprise>
      <main className="mx-auto min-h-svh w-full max-w-5xl flex-1 px-6 py-12 font-sans sm:px-8 sm:py-16">
        <ProfileHeader />
        <HomepageSection
          title="In Print"
          headingId="in-print-heading"
          entries={[
            {
              title:
                "Detection of Cipher Types Using Machine Learning Techniques",
              href: "https://link.springer.com/chapter/10.1007/978-981-99-3734-9_25",
              target: "_blank",
              description: (
                <>
                  Computational Intelligence in Pattern Recognition | Springer | {" "}
                  <time dateTime="2023">2023</time>
                </>
              ),
            },
          ]}
        />
        <HomepageSection
          title="In Code"
          headingId="in-code-heading"
          entries={projects.filter((project) => project.featured)}
          archiveLink={{ href: "/projects", label: "View all projects" }}
        />
        <HomepageSection
          title="Latest Writing"
          headingId="writing-heading"
          entries={writingEntries}
          archiveLink={{ href: "/writing", label: "View all writings" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
          }}
        />
      </main>
    </HomepageSurprise>
  );
}
