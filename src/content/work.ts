import generated from "./work.generated.json";
import type { Figure, Media, Work, WorkSet } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  YOUR WORK
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  The projects themselves come from your folders of artwork. To add, remove or
 *  change a project you don't edit code — you move files around:
 *
 *  ADD A PROJECT
 *    1. Make a folder in `artwork-source/` and put the pictures in it.
 *    2. Next to it (not inside), add the picture for the landing page, named
 *       after the folder with `_poster` on the end:
 *         artwork-source/Sketches/…            ← the pictures
 *         artwork-source/sketches_poster.jpg   ← the landing page image
 *    3. Run `npm run media`.
 *
 *  REORDER THE PICTURES INSIDE A PROJECT
 *    They appear in filename order. Run `npm run number` once and every picture
 *    is renamed 01, 02, 03…; after that, moving one is just renaming it —
 *    make it `01` to put it first, then run `npm run media` again.
 *
 *  ADD A VIDEO
 *    Put a `.mp4` in a project folder like any other picture — it gets a number
 *    the same way, and appears in that position. `npm run media` needs `ffmpeg`
 *    installed on your computer to shrink it and make its poster frame.
 *
 *  This file is only for the words: what each project is called, the order they
 *  appear on the landing page, an optional line of description, and (for
 *  Animation) each clip's screen-reader description.
 */

/**
 * What each project is called on the website.
 *
 * The key is the folder name turned into a web address — lowercase, spaces
 * become dashes. If you add a project and don't list it here, its folder name
 * is used as the title, so this is optional.
 */
const TITLES: Record<string, string> = {
  "concept-art": "Concept Art",
  "the-parrot-and-the-merchant": "The Parrot and the Merchant",
  "nini-mina": "Nini Mina",
  illustration: "Illustrations",
  mural: "Murals",
  sketches: "Sketches & Teaching",
  animation: "Animation",
  "stop-motion": "Stop Motion",
  "parable-of-the-seeds": "Parable of the Seeds",
};

/**
 * An optional single line shown under a project's title.
 *
 * Leave a project out and nothing is shown, which is usually the better
 * choice — the work speaks first. Add one like this:
 *
 *   "nini-mina": "Environment and layout design for an animated short.",
 */
const BLURBS: Record<string, string> = {};

/**
 * The order projects appear on the landing page.
 * Anything not listed here goes at the end, alphabetically.
 */
const ORDER = [
  "concept-art",
  "the-parrot-and-the-merchant",
  "nini-mina",
  "parable-of-the-seeds",
  "illustration",
  "animation",
  "stop-motion",
  "sketches",
  "mural",
];

/**
 * Screen-reader descriptions for individual pictures inside a project, by
 * index — used for the Animation reel, so each clip is announced by its own
 * name rather than a generic "image 3". Leave a project out and its pictures
 * get the generic description.
 */
const CAPTIONS: Record<string, string[]> = {
  animation: [
    "Start Here",
    "Solo Project 1",
    "Group Project: Peanut",
    "Group Project: BeanSquad",
    "Solo Project 2",
    "Solo Project 3",
    "Solo Project 4",
    "Solo Project 5",
    "Solo Project 6",
    "Solo Project 7",
    "Solo Project 8",
    "Solo Project 10",
    "Solo Project 11",
    "Solo Project 9",
  ],
};

/**
 * A longer writeup shown on a project's own page, under its hero. Same
 * formatting as a blog post — see `posts.ts`.
 */
const BODY: Record<string, string> = {
  "nini-mina": `Nini Mina is an animated series for children, currently in production. It follows a little girl through everyday adventures, and each episode leaves young viewers with something to learn. I work on the series as part of the team, as a concept artist and storyboard artist, helping shape the look of her world and planning how each story plays out on screen.`,

  sketches: `Throughout my drawing and painting classes, I guided students through a range of techniques, walking them step by step through the creative process. I documented much of this through photos and videos and occasionally put together short instructional clips to explain concepts further, help students work through specific challenges, or demonstrate techniques in more depth. My teaching covered a range of mediums: oil painting, soft pastel, charcoal, colored pencil, and watercolor.

This video captures a glimpse of that teaching experience.`,

  "the-parrot-and-the-merchant": `This project is a visual development project for an animation concept based on "The Story of the Merchant and the Parrot," a well-known allegorical story from Rumi's Masnavi, written in the thirteenth century. It follows a caged parrot who receives a message from the free parrots of India and eventually escapes by pretending to be dead. Through this didactic poem, Rumi explores freedom, transformation, and the search for deeper meaning.

Literature has long played an important role in Iranian culture, carrying knowledge, experience, and cultural values through poetry, storytelling, and oral traditions. What interests me about this story is how complex ideas such as freedom are communicated through a simple narrative, using metaphor, character, and transformation. Because of my cultural background, I have always been interested in how stories and poetry preserve ideas across generations, particularly through the long relationship between image and text in Iranian culture and illustrated manuscripts.

I approached this project as a visual research project, exploring how historical stories and cultural traditions can inform contemporary artistic practice. My research included Iranian art and architecture, traditional clothing and jewelry, carpets, everyday objects, courtyard pools, and poshti (traditional cushions and backrests used in Iranian homes). I studied these elements as part of the cultural and visual context of the story rather than simply as decoration.

In my conceptual designs, I combined traditional references with contemporary elements. For example, I imagined the merchant travelling to India by airplane rather than using historical transportation. This contrast allowed me to explore how cultural references can exist within new visual contexts and how stories from the past can be reinterpreted through contemporary images and media.

The designs are not intended to represent one specific historical period or region of Iran. Instead, I brought together references from different cultural and historical contexts to create a diverse visual world. My aim was not to reconstruct the past with complete historical accuracy, but to use research as a foundation for developing a contemporary visual language, incorporating forms, materials, patterns, architectural details, and everyday objects into my interpretation of the story.

Through this project, I became increasingly interested in how traditional cultural elements can continue to exist within contemporary visual culture. More broadly, it reflects my interest in folklore, art history, literature, and visual culture from different parts of the world, and in finding contemporary ways to reinterpret and preserve them while retaining their cultural meaning and emotional depth.`,
};

/**
 * Tidy, labelled groups for a project's pictures, instead of the usual grid.
 *
 * Pictures are taken in filename order. `rows` says how many go on each row —
 * [3] is one row of three, [4, 4] is two rows of four. Everything on a row is
 * shown at the same height. `captions` are short labels, one per picture.
 *
 * To add another piece of work to a project, add its pictures to the folder
 * (numbered after the last one) and add another { … } block to its list here.
 */
type SetConfig = {
  title?: string;
  text?: string;
  chapters: { heading: string; text?: string; rows: number[]; captions?: string[] }[];
};

const SETS: Record<string, SetConfig[]> = {
  "parable-of-the-seeds": [
    {
      text: `A 2D animated short, in progress since December 2025. The project was conceived and is led by Tod Polson. It retells the Parable of the Sower from the Bible: a farmer scatters seeds, and only the ones that land on good soil grow and bear fruit. Seeds on the path are eaten by birds, seeds on rocky ground dry up in the sun, and seeds among thorns are choked.

The look grew out of research into Persian miniature painting. We studied its major schools, from Shiraz and Herat to Tabriz and Isfahan, and especially the work of Sultan Mohammad, one of the leading painters of the Safavid court. From these paintings we took the patterned, layered space and the way a single frame can show several moments of a story at once. To bring the story closer to today's audience, we then moved the sower from a classical garden to the rooftops of present-day Tehran, where old and new buildings stand side by side, and collected images of real rooftops as reference.

I'm part of the team as a concept artist and storyboard artist. Here are some of my early studies for the project.`,
      chapters: [
        {
          heading: "Early Studies",
          rows: [1, 1, 3, 1],
        },
      ],
    },
  ],
  "stop-motion": [
    {
      title: "Royal Court Photographer",
      text: `This stop-motion film began with an old photograph.

In nineteenth-century Iran, photography was new at the Qajar court, and Naser al-Din Shah loved it. He took photos himself, often of the women of the royal household. One of those photos shows a woman standing by a balustrade in a dark headscarf and a short, full skirt. She is usually identified as Princess Esmat al-Dowleh, his daughter. The photo is often said to have been taken by the Shah himself, though some sources credit her husband.

I kept wondering what happened before that photo was taken. So I built a character inspired by her and by the look of that period: the round face, the joined eyebrows, the headscarf and the full skirt. In my version of the story, a court photographer stands behind the camera. A servant tells her he is waiting. She gets ready, checks herself in the mirror and then tries to follow his directions. Turn a little. Look at the camera. Smile. The shutter clicks, and the film ends on the real photograph.

I made every part of this project myself, from the character design and storyboard to the puppet, costume, set and animation. It is still in progress.`,
      chapters: [
        {
          heading: "The Film",
          rows: [2],
          captions: ["The film, still in progress", "The original photograph, Qajar court, nineteenth century"],
        },
        {
          heading: "Character Design",
          text: "Front and side views, drawn as the reference for the build, and the finished puppet.",
          rows: [3],
          captions: ["Front view", "The finished puppet", "Side view"],
        },
        {
          heading: "Storyboard",
          text: "She gets ready, checks herself in the mirror and poses for a photographer. The shutter clicks, and the last shot is the real photograph.",
          rows: [2],
        },
        {
          heading: "Building the Puppet",
          text: "Wire armature, sculpted head, foam body and a sewn costume.",
          rows: [4, 4],
          captions: [
            "Blocking out the head in clay",
            "Refining the face, with the armature behind",
            "The armature with its hands",
            "Building up the body in foam",
            "Foam body and head next to the design",
            "Covered body and cast head",
            "Fitting the costume",
            "Costume pieces cut in satin",
          ],
        },
        {
          heading: "Set Design",
          text: "The room she lives in: painted walls with stained-glass doors, built as a miniature set with carpets and furniture.",
          rows: [4],
          captions: [
            "Wall design with stained-glass doors",
            "Wall design with painted panels",
            "The walls and carpets put together as a set",
            "The puppet in the finished set",
          ],
        },
      ],
    },
    {
      title: "Mr. Bear",
      text: `A bear character I designed and built for lip-sync animation. I drew him first, then designed a full set of mouth shapes for speech and made each one as a separate replacement piece, so his mouth can be changed frame by frame to match the dialogue. Every part, from the drawings to the animation, is my own work.`,
      chapters: [
        {
          heading: "Character Design",
          text: "Expressions and poses, then front and side views of the head, checked against an early clay sketch.",
          rows: [3],
          captions: ["Expressions and poses", "Head views with the first clay sketch", "Matching the clay to the drawing"],
        },
        {
          heading: "Replacement Mouths",
          text: "The mouth shapes were designed on paper first, then made, painted and kept together as a set.",
          rows: [3],
          captions: ["Mouth shapes for speech", "Painted mouths and the face", "The finished puppet with its mouths"],
        },
        {
          heading: "Lip Sync",
          rows: [2],
          captions: ["Lip-sync test", "Final lip sync"],
        },
      ],
    },
    {
      title: "Animation Studies",
      text: `Short stop-motion exercises in timing, weight and acting, animated frame by frame with posable puppets and clay.`,
      chapters: [
        {
          heading: "Weight and Timing",
          rows: [3],
          captions: ["Bucket swing", "Light jump", "Walk cycle"],
        },
        {
          heading: "Acting",
          rows: [3],
          captions: ["Wave", "Two puppets, low energy", "Clay character"],
        },
      ],
    },
  ],
};

/** Hands out a project's pictures, in order, to the groups set up in SETS. */
function buildSets(config: SetConfig[], images: Media[]): WorkSet[] {
  let next = 0;
  return config.map((set) => ({
    title: set.title,
    text: set.text,
    chapters: set.chapters.map((chapter) => {
      let c = 0;
      return {
        heading: chapter.heading,
        text: chapter.text,
        rows: chapter.rows
          .map((count) =>
            images.slice(next, (next += count)).map((image): Figure => {
              const caption = chapter.captions?.[c++];
              return { ...image, alt: caption ?? `${chapter.heading}: ${image.alt}`, caption };
            })
          )
          .filter((row) => row.length > 0),
      };
    }),
  }));
}

/**
 * The showreel: which project's clip it is and where that clip sits in the
 * folder (1 = the first file). It plays first on the landing page and is left
 * out of that project's own page so it isn't shown twice.
 */
const REEL = { project: "animation", file: 1 };

/**
 * A short note shown under one picture or clip in a project's grid, keyed by
 * project and then by file name.
 */
const NOTES: Record<string, Record<string, string>> = {
  animation: {
    "14.mp4":
      "Peanut: a group film made with the Crow Museum of Asian Art at UT Dallas. I worked on concept art, texturing and lighting.",
    "13.mp4":
      "BeanSquad: a short 3D animated film made with a team of fellow animators. I worked on the 2D animation and the compositing in After Effects.",
    "10.mp4": "A biographical animated film. I worked on character design and backgrounds.",
    "03.mp4":
      "A small driving game I built myself in Unity, with models made in Maya and gameplay coded in C#. I made it while working as a teaching assistant for Animation and Game Fundamentals at UT Dallas.",
  },
};

// ── nothing below here needs editing ────────────────────────────────────────

let reelMedia: Media | undefined;

/** Turns a folder name into a title if one hasn't been set above. */
function titleFor(slug: string, folder: string) {
  return TITLES[slug] ?? folder.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export const work: Work[] = generated
  .map((project): Work => {
    const title = titleFor(project.slug, project.folder);
    const captions = CAPTIONS[project.slug];
    const notes = NOTES[project.slug];
    const images = project.images.map((image, i): Media => ({
      src: image.src,
      alt: captions?.[i] ?? `${title} (image ${i + 1})`,
      kind: image.kind === "video" ? "video" : undefined,
      poster: image.poster,
      note: notes?.[image.src.split("/").pop() ?? ""],
    }));
    if (project.slug === REEL.project && images[REEL.file - 1]?.kind === "video") {
      [reelMedia] = images.splice(REEL.file - 1, 1);
    }
    const sets = SETS[project.slug];
    return {
      slug: project.slug,
      title,
      blurb: BLURBS[project.slug],
      body: BODY[project.slug],
      poster: { src: project.poster.src, alt: title },
      images,
      sets: sets ? buildSets(sets, images) : undefined,
    };
  })
  .sort((a, b) => {
    const ai = ORDER.indexOf(a.slug);
    const bi = ORDER.indexOf(b.slug);
    if (ai === -1 && bi === -1) return a.title.localeCompare(b.title);
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });

/** The showreel clip, if there is one. */
export const reel: Media | undefined = reelMedia;

export function getWork(slug: string): Work | undefined {
  return work.find((project) => project.slug === slug);
}

/** The project after this one, wrapping around — for the "next" link. */
export function nextWork(slug: string): Work {
  const i = work.findIndex((project) => project.slug === slug);
  return work[(i + 1) % work.length];
}
