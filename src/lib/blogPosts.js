// blog posts. free to read on the site and in Simple Mode, but kept out of llms.txt and
// the crawler copy: staticSite.js doesn't import this file.

// what the Blog window calls itself (the app and its icon are still just "Blog")
export const BLOG_TITLE = "hotaru's memdump";

// shown wherever the blog is (app, widgets, Simple Mode) while there are no posts
export const NO_POSTS = "This is where I'd put my blog posts, IF I HAD ANY!!!";

// newest first. `date` is YYYY-MM-DD; `body` is paragraphs, **double asterisks** for
// emphasis and _underscores_ for italics. an item of `body` is a paragraph (a string) or a bulleted list ({ list:
// ["...", "..."] }). lists preview the first paragraph, so keep that one a string
export const posts = [
  {
    id: "the-lack-of-a-looming-threat",
    title: "The lack of a looming threat",
    date: "2026-11-30",
    body: [
      "Two days since finishing what was probably the last exam of my undergrad (since I've finished all required credits ahead of time to skip the last semester), this is the first time in at least 5 years where I didn't feel anything \"looming\" around.",
      "I'm not counting down the days until the next semester starts. I'm not checking off a list of things I want to do at home before I go back to college. There's no impending exams or events to keep in mind, I'm just in the mood to do what I want. In fact, I participated in two hackathons impromptu since coming back home. There is just one \"looming\" thing to wrap up, my NYU ITP application tomorrow, which isn't really a looming \"threat\" since it has been legitimately fun working on it.",
      "Just wanted to log this feeling. Wonder how long this will last.",
      "Songs of the month:",
      {
        list: [
          "Odd Dice by _millsage_",
          "I can do what I want by _Mei Semones_",
          "Silent by _MyGO!!!!!_",
        ],
      },
    ],
  },
  {
    id: "not-my-first-post",
    title: "(Not my) first post!",
    date: "2026-11-18",
    body: [
      "This is technically not my first blog post, since I had a blog back in high school (which doesn't exist anymore). I do have the posts backed up in a text file on my PC back at home, and it had some fun outlook on things from my pov then, iirc. Might try curating some good ones from there when I get back (assuming it's still there). 99% chance you won't see it.",
      "New content incoming though. Eventually. Toodles for now!",
    ],
  },
];

/** the start of a post, plain: lists clamp it to a couple of lines with an ellipsis */
export function preview(post) {
  return post.body[0].replace(/\*\*|_(?=\S)(.+?)_/g, (m, inner) => inner ?? "");
}

/** "Nov 18, 2026" (from 2026-11-18), or "Apr 2025" when only the month is given (2025-04) */
export function formatPostDate(iso) {
  const monthOnly = /^\d{4}-\d{2}$/.test(iso);
  return new Date(
    monthOnly ? iso + "-01T00:00:00" : iso + "T00:00:00",
  ).toLocaleDateString("en-US", {
    month: "short",
    ...(monthOnly ? {} : { day: "numeric" }),
    year: "numeric",
  });
}
