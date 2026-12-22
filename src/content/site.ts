/**
 * Everything about you: name, bio, email, links.
 * Change it here and it updates across the whole site.
 */

/**
 * The real domain, used for the sitemap and for link previews. Set
 * NEXT_PUBLIC_SITE_URL to override it before going live on a different domain.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mahsaabri.com";

export const site = {
  name: "Mahsa Abri",
  /** The line under your name. Keep it short. */
  role: "Concept Artist",
  /** Used for the browser tab and for link previews when the site is shared. */
  tagline: "Concept art, illustration and visual development.",

  email: "mahsacloud@gmail.com",
  /** More addresses, shown smaller under the main one. Leave as [] to hide. */
  otherEmails: ["Zeinab.Abri@UTDallas.edu"],
  /** Leave as "" to hide it. */
  location: "",

  /** Delete any line you don't use. */
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/mahsaabri74/" },
    { label: "ArtStation", href: "https://www.artstation.com/mahsaabri" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mahsa-abri/" },
  ],

  about: {
    /** The picture on the About page. Any image from `public/media/`. */
    portrait: {
      src: "/media/about/portrait.jpg",
      alt: "Mahsa Abri",
    },
    /**
     * Blank lines separate paragraphs. The same formatting as `posts.ts` works
     * here too (## headings, > quotes, - lists, **bold**, links).
     */
    body: `I'm a visual development artist and art educator. I design worlds, characters and stories for animation, and I teach. I'm finishing my MFA in Animation at the University of Texas at Dallas, where I teach my own section of Design I.

Art has been my path since high school, when I went to an art school to study graphic design. I went on to earn a bachelor's in graphic design, a master's in illustration at the University of Art in Tehran, and now an MFA in animation. Along the way I painted murals for many years and worked on animated series as a concept artist, background artist, color artist and storyboard artist, most recently as a visual development intern with Empyrean Entertainment, a Los Angeles studio.

I've been teaching art since 2019, in Iran and now in the US: animation, drawing, illustration, graphic design and digital painting, for students from teenagers to adults. At UT Dallas I teach Design I. I often record step-by-step videos students can watch at home, and I use critiques to help them build confidence.

Much of my work starts with research into Iranian visual culture: old manuscripts, coffeehouse painting, carpets and folk tales. I look at where these images come from and use what I find to build new stories, in 2D, in stop motion, and lately in VR and AR.`,
  },

  contact: {
    /** ⚠️ PLACEHOLDER — replace with your own words. */
    intro: "For commissions, freelance work, or anything else, write to me.",
    /**
     * The form sends messages here using Formspree (free).
     * Sign up at formspree.io, make a form, paste its address in.
     * Left empty, the form opens the visitor's email app instead.
     */
    formEndpoint: "",
  },
};

export type Site = typeof site;
