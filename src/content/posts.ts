import type { Post } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE BLOG
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  To write a post, copy a block and change the words. Posts sort themselves
 *  newest-first from the date, so you can paste a new one anywhere.
 *
 *  FORMATTING INSIDE `body`
 *  Leave a blank line between paragraphs. At the start of a line:
 *
 *     ## A heading
 *     > A pulled-out quote
 *     - A bullet point
 *     ![description of the picture](/media/thesis/01.jpg)
 *     ---                                (a divider line)
 *
 *  A `.mp4` works the same way as a picture — its poster frame is found
 *  automatically:
 *
 *     ![description of the clip](/media/thesis/faroud.mp4)
 *
 *  Put two or more picture lines together, with no blank line between them,
 *  and they sit side by side in one row.
 *
 *  Inside a paragraph: **bold**, *italic*, [link text](https://example.com).
 *  That's the whole list.
 */

export const posts: Post[] = [
  {
    slug: "walking-into-the-coffeehouse",
    title: "Walking into the Coffeehouse: From Painting to VR and AR",
    date: "2026-12-08",
    excerpt:
      "Building a Persian coffeehouse in VR, and testing Shahnameh characters in AR.",
    cover: {
      src: "/media/coffeehouse/cover.jpg",
      alt: "A painting of a crowded Persian coffeehouse, with people drinking tea, smoking water pipes, and listening under a vaulted brick ceiling",
    },
    body: `Iranian coffeehouse paintings were never meant to be seen alone. A large painted canvas hung on the wall, a storyteller (naqqal) stood in front of it and pointed to the scenes with a cane, and people listened over their tea. Today these coffeehouses are rare, and I have never seen a performance live. So I started building one.

As part of my MFA thesis, I am building a 3D coffeehouse. I based my sketches for the space on old Iranian coffeehouse paintings, so that the room could stay as close as possible to the coffeehouses they show. Inside, a naqqal stands in front of a large painting and tells its story. I am now working on the VR part of the project, where the viewer can walk into this space.

![My design for the coffeehouse, based on old Iranian coffeehouse paintings](/media/coffeehouse/01.jpg)

![Character studies for Rostam and other heroes of the Shahnameh](/media/coffeehouse/02.jpg)
![Studies for the divs of the Shahnameh](/media/coffeehouse/03.jpg)

![Prop studies for the naqqal's lectern, an oil lamp, and a backgammon board, with reference images](/media/coffeehouse/04.jpg)
![Prop studies for a water pipe and the coffeehouse fountain, with reference images](/media/coffeehouse/05.jpg)

![Color studies for the naqqal's lectern and the oil lamp](/media/coffeehouse/05b.jpg)

![3D models of objects in the coffeehouse](/media/coffeehouse/06.jpg)

![Textures for the walls, ceiling, and floor of the coffeehouse](/media/coffeehouse/07.jpg)

At the same time, I have been testing AR. I designed characters from the Shahnameh, the Persian Book of Kings, because its stories were among the ones most often told in coffeehouses. I worked on characters such as Rostam, the White Div, and the Akvan Div, and tried them in AR as sample characters:

- **AR portal:** a stained-glass door opens on an ordinary wall and leads into the coffeehouse room.
- **Rostam and the Div:** a WebAR animation that plays when the phone scans the QR code.
- **Rostam walking:** an AR test that uses photo recognition to bring the character to life from the printed image.
- **Face filters:** filters based on the Div and Rostam. Scan the QR code to try them.

![AR portal, built in Unity](/media/coffeehouse/ar-portal.mp4)

![Rostam walking on the printed image](/media/coffeehouse/ar-rostam-walking.mp4)
![Rostam and the Div appearing on the QR code](/media/coffeehouse/ar-rostam-div.mp4)

![Rostam as a 3D character](/media/coffeehouse/rostam.mp4)
![The Div as a 3D character](/media/coffeehouse/div.mp4)

![Textures for face filters inspired by Shahnameh characters and the stories in coffeehouse paintings](/media/coffeehouse/08.jpg)

![Face filters based on the Div and Rostam. Scan the QR code to try them](/media/coffeehouse/09.jpg)

The portal is the experiment I find most exciting. As someone living today, I can never sit in one of these coffeehouses. The portal lets me look inside, see the architecture and the space, and feel a little of what it was like to be there.`,
  },

  {
    slug: "raw-2025-shahnameh-ye-saba",
    title: "Visual Characteristics and Cultural Reflections in the Illustrations of Shahnameh-ye Saba",
    // ⚠️ Placeholder date — replace with when you actually presented at RAW 2025.
    date: "2025-04-15",
    excerpt:
      "Presenting my research on a Qajar-era manuscript's visual language at RAW 2025, the graduate research conference at UT Dallas.",
    cover: {
      src: "/media/journal/02.jpg",
      alt: "Presenting at RAW 2025, the Research, Art, and Writing graduate conference at UT Dallas",
    },
    body: `At RAW 2025 (Research, Art, Writing) at the University of Texas at Dallas, I presented my research on the visual language of Shahnameh-ye Saba, a nineteenth-century Persian manuscript from the Qajar period, held at the Malek National Library and Museum in Tehran.

The manuscript I studied was written by Fath-Ali Khan Kashani, known as Saba, a court poet under Fath-Ali Shah Qajar. The work draws on Iran's long tradition of epic storytelling but adapts it to the political world of nineteenth-century Iran. It presents Fath-Ali Shah through the language of epic poetry, placing a contemporary ruler alongside the heroic figures of Iran's legendary past. At a time when the newly established Qajar dynasty was working to strengthen its authority, this connection between the present ruler and Iran's heroic past carried an important political meaning.

In my research, I closely examined the manuscript's illustrations, focusing on composition, color, character design, clothing, and the way historical scenes and figures were represented. I also compared the Malek manuscript with three other illustrated copies of Shahnameh-ye Saba: a manuscript in the National Library of Tabriz, one held by the British Library in London (IO Islamic 3442), and another in the Majles Library in Tehran (no. 1104).

The comparison began with an observation I made while studying the Malek manuscript: although these manuscripts were created by different artists and at different times, their illustrations share a surprisingly similar visual language. The same types of compositions appear repeatedly, along with similar ways of enlarging the Shah, depicting his clothing and jewelry, and positioning him within the scene.

Seeing these similarities made me look beyond style and ask why the images were so closely connected. I began to see them as part of a deliberate visual approach to presenting Fath-Ali Shah as a powerful and legitimate ruler. The images were not simply illustrating the stories; they also shaped how the Shah was meant to be seen. What interested me most was how the text and images worked together. The poetry and paintings reinforced each other, creating a strong and consistent image of the king.

Through this research, I explored how historical visual traditions can be adapted to tell new stories, shape ideas of power and identity, and give political meaning to images.`,
  },

  {
    slug: "recreating-a-meiji-era-artifact",
    title: "Bringing Peanut to Life: Returning a Meiji-Era Ceramic Figure to Its World",
    // ⚠️ Placeholder date — replace with when the Crow Museum project actually happened.
    date: "2026-05-01",
    excerpt:
      "Research, concept art, texturing, and lighting for a 45-second film made with the Crow Museum of Asian Art, giving a small Meiji-era ceramic puppy back its context.",
    cover: {
      src: "/media/journal/03.jpg",
      alt: "Research and concept work for the Crow Museum of Asian Art artifact project",
    },
    body: `Research, concept art, texturing, and lighting · 2026 · In collaboration with the Crow Museum of Asian Art at The University of Texas at Dallas

In a museum, an object is usually seen alone. It sits in a case, cut off from the people who made it, the people who bought it, and the places where it was used. Peanut is a small ceramic puppy from Meiji-era Japan, a folk object of the kind later valued by Japan's mingei (folk craft) movement. In this project, a team of seven artists worked with the Crow Museum of Asian Art to digitize, reconstruct, and animate the figure in a 45-second short film. My part was the historical research behind the film's visual world: I designed the character's costumes, built the main environments as matte paintings, and developed the lighting in 2D before it moved into 3D. I also worked on texturing.

![The final film, Meet Peanut](/media/museum/18.mp4)

The question behind my part of the work was this:

> Can historical research help an animated film give a museum object back its context, so that viewers understand not only what the object looks like, but how it lived in its own time?

## The object and the problem

Peanut is easy to love and hard to read. On its own, it tells a viewer very little about who made it, who owned it, or what it meant to them. Even its label needs care. The mingei movement was named in the 1920s, after the Meiji period had ended, so calling a Meiji object "mingei" already involves a later way of looking at it. From the start, the project asked us to think about the difference between the object itself and the ideas that have gathered around it.

Our task was not only to make Peanut move. It was to build a believable world around it, in which the object's history could be seen.

![Peanut, the Meiji-era ceramic puppy, at the Crow Museum](/media/museum/01.jpg)

## Three kinds of evidence

My research drew on three kinds of evidence, and each one shaped the film in a different way.

**The object.** As a team, we photographed Peanut from every angle and used photogrammetry to turn those photographs into an accurate 3D model. This was close looking in a very literal sense. Every surface, curve, and painted mark had to be recorded before it could be reconstructed. The process also produced a digital record of the artifact, which has value beyond the film itself.

![Photogrammetry model of Peanut](/media/museum/02.jpg)

![Photogrammetry model of Peanut, bounding box view](/media/museum/04.jpg)

![Photogrammetry model of Peanut, side view](/media/museum/03.jpg)

![Photogrammetry model of Peanut, underside and base](/media/museum/05.jpg)

![Photogrammetry model of Peanut, close view of the base](/media/museum/20.jpg)

**Period images.** To design the human character and the spaces of the film, I gathered visual references from the Meiji period. Written and photographic sources on everyday dress and ordinary spaces were limited, so I relied mostly on Meiji-era paintings. I studied clothing, interiors, and street life in these images and used them to design the character's costumes and to build the artist's workshop and the market as matte paintings. I also designed a decorative motif based on the spider chrysanthemum, which appears on the walls and partitions of the set and on Peanut itself, so that the object and its world share one visual language.

![Costume designs for the human character, with Meiji-era references](/media/museum/07.jpg)

![Layout of the store, the yard by the store, and the street in front of it](/media/museum/06.jpg)

![Sketch of the artist's workshop](/media/museum/09.jpg)

![Sketch of the courtyard](/media/museum/12.jpg)

![Garden matte painting, from sketch to color](/media/museum/08.jpg)

![Garden and stream matte painting, from sketch to color](/media/museum/10.jpg)

**Curatorial knowledge.** The museum reviewed our work at every stage. Their comments acted as a second layer of research: they tested our visual choices against expert knowledge of the period.

## When research changes the image

The most useful moments in the project came when the evidence showed us that a choice was wrong.

Early on, we placed a folding screen in the outdoor market. It suited the period visually, but not the way the space was used. The museum pointed out that screens belonged to interiors and homes, and that an open market would have used fabric partitions. An element can look right for a period and still be wrong for a particular place, and only the evidence can tell the difference.

In the same way, we enlarged a stone lantern to match Meiji-era proportions. We also changed the market's lighting from a foggy, dramatic early morning to warm, ordinary daylight, so that it read as an everyday public place.

![The enlarged stone lantern outside the workshop](/media/museum/16.jpg)

The most important change was about meaning. The museum wanted the film to show that Peanut was an everyday object, made for ordinary people and not only for the elite. To make that idea visible, we added a market scene in which Peanut sits among many other ceramic animals for sale. A single shot of a market stall said more about the object's place in society than any close-up could.

![Peanut among many other ceramic animals at the market stall](/media/museum/15.jpg)

These changes taught me that representing a historical period is not a matter of adding more period detail. It depends on choosing the right details, the ones that carry meaning about how people lived and used things.

## Lighting as a research tool

I developed the film's lighting in 2D before it moved into 3D. In Photoshop, I could test mood, color, and time of day much faster than in Unreal Engine, and compare several versions of each shot side by side. These studies became the shared reference for the 3D lighting stage. They also worked as a way of asking questions: what time of day is this scene, what kind of place is this, and how should a viewer feel in it? In a historical film, light is part of the argument about the world being shown.

![Lighting study for the market stall](/media/museum/13.jpg)

![A second lighting study for the market stall](/media/museum/14.jpg)

![Lit render of Peanut on a pedestal](/media/museum/17.mp4)

## Working process

After the photography and digitization stage, we divided the production into clear roles and worked in short sprints using Scrum, with tasks tracked on a shared Miro board and regular online meetings. At the end of each sprint, the museum reviewed our progress as our client. This rhythm of making, review, and revision kept the research connected to the production from beginning to end. It also gave me experience in carrying historical research through a full professional pipeline, from documentation to final film.

## Outcome

We presented the film, the digitized artifact, and our research process at the Crow Museum of Asian Art. The museum responded with real enthusiasm, and the film has since been submitted to the Asian Film Festival.

![The team at the Crow Museum presentation](/media/museum/19.jpg)

## What this project taught me

Working on Peanut changed how I think about museum objects and moving images. An object's meaning lives not only in its form, but in its use, its makers and owners, and the spaces it moved through. A museum case cannot show those things. Animation can, but only if every visual choice is grounded in evidence. In this project, research decided what the film could honestly say about the object.

This is the question I keep returning to in my work: how historical images and objects carry cultural memory, and how contemporary media such as animation and digital reconstruction can make that memory visible again without losing what makes it historical.

## Selected sources

- Brandt, Kim. *Kingdom of Beauty: Mingei and the Politics of Folk Art in Imperial Japan.* Duke University Press, 2007.
- Kikuchi, Yuko. *Japanese Modernisation and Mingei Theory: Cultural Nationalism and Oriental Orientalism.* RoutledgeCurzon, 2004.
- Yanagi, Sōetsu. *The Unknown Craftsman: A Japanese Insight into Beauty.* Adapted by Bernard Leach, Kodansha International, 1972.`,
  },

  {
    slug: "shahanshahnama-yi-saba-manuscript",
    title: "Visual Characteristics of Selected Illustrations from the Shahanshahnama-yi Saba",
    // ⚠️ Placeholder date — replace with when this research was actually done.
    date: "2024-11-01",
    excerpt:
      "Studying a Qajar-era manuscript at the Malek Library in Tehran, and what its illustrations reveal about images as tools of power.",
    cover: {
      src: "/media/journal/01.jpg",
      alt: "An illustration of Fath Ali Shah from the Shahanshahnama-yi Saba manuscript",
    },
    body: `For my graduate research in Illustration, I studied a Qajar-era Persian manuscript: the Shahanshahnama-yi Saba, an epic poem written about Fath Ali Shah Qajar, of which several illustrated manuscripts survive. I focused on manuscript no. 5998 at the Malek Library in Tehran, which contains 25 illustrations depicting battles, court ceremonies, and the victories of Fath Ali Shah.

Accessing this manuscript was itself part of the challenge. At the time, there was no independent study specifically focused on this manuscript. During the COVID-19 pandemic, despite the restrictions at the time, I personally went to the Malek Library and completed the necessary administrative process. In the end, I was not given permission to view the original manuscript directly and was only able to access images of the illustrations. These images became the main source for my analysis.

As I studied the illustrations, what caught my attention most was the distinct visual identity of Qajar art: a recognizable style and visual language that appears clearly across the paintings of this period. Fath Ali Shah strongly supported the arts and literature, and much of the visual language of the time served the interests of its patrons, particularly the Shah and the court. In other words, alongside their aesthetic value, these works of art also functioned as a way of promoting and reinforcing the power of the ruling dynasty. This can be seen repeatedly and clearly in the surviving work from this period.

It was this repetition of visual patterns that made me look at the illustrations differently: not simply as visual accounts of historical events, but as deliberate ways of constructing and reinforcing the image of a powerful king in the minds of viewers. My research explores this idea: how composition, color, and the placement of figures within an image can become tools of power, rather than simply decorative elements.

This question continues to be at the center of my interests as an artist and researcher: how images carry cultural memory, and how visual languages from the past can be revisited and used to tell new stories.

Finally, based on what I learned through this research and the visual analysis I conducted, I developed the practical part of the project by selecting a story from Ferdowsi's Shahnameh and creating my own illustrations for it, drawing inspiration from the visual style and language of the Shahanshahnama-yi Saba.

## The practical project: Forud, Son of Siavash

![](/media/thesis/faroud.mp4)

![](/media/thesis/01.jpg)

![](/media/thesis/02.jpg)

![](/media/thesis/03.jpg)

![](/media/thesis/04.jpg)

![](/media/thesis/05.jpg)

![](/media/thesis/06.jpg)

![](/media/thesis/07.jpg)

![](/media/thesis/08.jpg)

![](/media/thesis/09.jpg)

![](/media/thesis/10.jpg)

![](/media/thesis/11.jpg)

![](/media/thesis/12.jpg)

![](/media/thesis/13.jpg)`,
  },

  {
    slug: "the-bird-of-fortune",
    title: "The Bird of Fortune: Illustrating a Folktale in the Visual Language of Varqa and Gulshah",
    // ⚠️ Placeholder date — replace with when this project actually happened (2024, before the MFA).
    date: "2024-08-01",
    excerpt:
      "A study of one of the oldest surviving illustrated Persian manuscripts, and ten paintings on cotton that use its visual language to tell an Iranian folktale.",
    cover: {
      src: "/media/varqa-and-gulshah/poster-cover.jpg",
      alt: "A painting from the Varqa and Gulshah manuscript showing two riders in combat",
    },
    body: `Research and illustration project

In 2024, before starting my MFA in Animation at UT Dallas, I studied the paintings of Varqa and Gulshah, one of the oldest surviving illustrated Persian manuscripts, and used their visual language to illustrate an Iranian folktale, The Bird of Fortune (Morgh-e Sa'adat). The result was a series of ten paintings on cotton fabric.

My question was simple: can the visual language of a thirteenth-century manuscript be used to tell a different story?

![The painting series, The Bird of Fortune](/media/varqa-and-gulshah/01.jpg)

## The manuscript

Varqa and Gulshah is a Persian love story in verse by the poet ʿAyyuqi, probably written in the early eleventh century. The poem survives in a single illustrated copy, now in the Topkapı Palace Museum Library in Istanbul (H.841). It was made in the thirteenth century, probably in Anatolia under the Seljuks of Rum, although some scholars connect it with northwestern Iran. It contains 71 paintings, and one of them carries the signature of the painter, ʿAbd al-Muʾmin ibn Muhammad al-Khuyi. His name ties him to the city of Khoy in northwestern Iran. Very few illustrated Persian manuscripts have survived from this early period, which makes this one especially valuable.

## Why this manuscript

Most of what people know as Persian miniature painting comes from the later Timurid and Safavid courts, with their detailed landscapes and crowded scenes. The paintings in Varqa and Gulshah are much plainer. Coming from graphic design and illustration, I was drawn to that plainness: clear silhouettes, readable gestures, a few flat colors, and pictures meant to be read one after another. These are still the basic tools of visual storytelling, and I wanted to understand them from the inside rather than admire them from a distance.

## What I found

In studying the paintings, I focused on three things.

**Shape language.** The figures are built from a few bold forms. Faces are round and full, bodies are compact, and gestures are large and easy to read. Horses, trees, and plants turn into flat, decorative shapes.

**Color.** The painter works with a small set of saturated colors laid down in flat areas, and some scenes are set against a gold background. Color is not used to model form or create depth. Its job is to separate the figures from the ground and to set the mood of each scene.

**Composition.** Nearly all the paintings sit in wide horizontal bands between lines of text. The figures stand side by side, as if on a narrow stage, and each picture shows one moment of action. Read in order, the paintings move the story forward much like the panels of a storyboard.

Taken together, these choices point in one direction. The painter gives up realism and depth in exchange for clarity. Each image is meant to be understood quickly, next to the verses it illustrates, as one step in a longer sequence. The more I looked, the less I saw the paintings as a "style" and the more I saw them as a set of rules for telling a story in pictures.

## Illustrating The Bird of Fortune

For the practical part of the project, I chose The Bird of Fortune, an Iranian folktale I grew up hearing. It is a story of journeys, separation, and reunion, with many moments that can each be shown in one clear image.

I made ten illustrations of the story. I used the shape language of Varqa and Gulshah for the figures and settings and built my palette from the colors of the manuscript. My aim was not to copy the old paintings. I wanted to use their visual language to tell a new story.

![The Bird of Fortune, painting detail](/media/varqa-and-gulshah/02.jpg)

![The Bird of Fortune, painting detail](/media/varqa-and-gulshah/03.jpg)

![The Bird of Fortune, birds and a pomegranate tree](/media/varqa-and-gulshah/04.jpg)

![The Bird of Fortune, painting detail](/media/varqa-and-gulshah/05.jpg)

![The Bird of Fortune, painting detail](/media/varqa-and-gulshah/06.jpg)

![The Bird of Fortune, a seated figure in an arch](/media/varqa-and-gulshah/07.jpg)

![The Bird of Fortune, painting detail](/media/varqa-and-gulshah/08.jpg)

## Painting on fabric

I painted the series on cotton instead of paper, and this added a second question to the project, this time about materials. Persian manuscript painters did not paint on raw paper. They first coated the sheet with a starch-based size and burnished it smoothly, so that the pigments would stay on the surface and keep their brightness. Raw cloth has the opposite problem. It soaks up paint, which dulls the color and softens the line.

Following the same principle the old painters used, I tested several mixtures and developed my own ground, which I applied to the fabric before painting. It cut down the absorption enough for the colors to stay strong and the lines to stay sharp. Here I relied on my years as a mural painter, where preparing the surface has always been part of making the image. The cloth also gave the paintings a texture and warmth that paper could not.

## What I learned

This project taught me that historical visual language can be studied closely enough to be used again. Every historical tradition has its own graphic character. When that character fits a story, it can carry new narratives, including contemporary ones. I still work this way. I start with historical images and stories, study how they work, and bring what I learn into new work. Many Iranian folktales like this one were passed down by word of mouth, and illustrating them is one way I try to keep them alive.

## The story in brief

A poor thorn-gatherer finds a beautiful bird that lays golden eggs. A goldsmith recognizes it as the Bird of Fortune: whoever eats its head will become a king, and whoever eats its heart and liver will find gold under his pillow every night. He talks the man's wife into cooking the bird for him, but the man's two young sons, Sa'd and Sa'id, eat those parts first and run away to save their lives. At a crossroads they are forced to part. Sa'd becomes king of a distant city when a royal falcon lands on his head. Sa'id loses his gift to a clever princess, wins it back with the help of King Solomon's magic carpet and a tree with healing leaves, and in the end finds his father and his brother again.

## Selected sources

- Khaleghi-Motlagh, Djalal. "ʿAyyūqī." *Encyclopaedia Iranica*, vol. 3, fasc. 2, 1987, pp. 167–68.
- Melikian-Chirvani, Assadullah Souren. "Le roman de Varqe et Golšâh: Essai sur les rapports de l'esthétique littéraire et de l'esthétique plastique dans l'Iran pré-mongol." *Arts Asiatiques*, vol. 22, 1970, pp. 1–262.
- Porter, Yves. *Painters, Paintings and Books: An Essay on Indo-Persian Technical Literature, 12–19th Centuries.* Translated by S. Butani, Manohar, 1994.
- *Varqa and Gulshah.* Illustrated manuscript, Topkapı Palace Museum Library, Istanbul, H.841.`,
  },

  {
    slug: "anushirvan-and-the-wise-old-man",
    title: "The Tale of King Anushirvan and the Wise Old Man",
    // ⚠️ Placeholder date — replace with when this project actually began.
    date: "2025-09-01",
    excerpt:
      "An independent research project on the history and material culture of Sasanian Iran, starting from a Persian story about wisdom, justice, and planting for a future you won't see.",
    cover: {
      src: "/media/sasanian/medallion.jpg",
      alt: "A Sasanian-era silver medallion depicting a crowned king",
    },
    body: `This independent project began with a Persian story I grew up hearing about King Anushirvan and an old man who plants a tree for future generations. The story speaks about wisdom, justice, responsibility, and the relationship between generations. I use it as a starting point for exploring the history, visual culture, and material world of Sasanian Iran.

I am interested not only in the story itself, but also in how historical figures such as Anushirvan were remembered and reimagined through Persian literature and storytelling. Rather than treating the tale as a direct historical record, I am exploring the cultural values and ideas that shaped the image of Anushirvan as a wise and just ruler.

My research focuses on the visual and material culture of the Sasanian period. I am studying archaeological evidence, museum collections, historical sources, architecture, landscapes, royal imagery, textiles, ceramics, coins, clothing, and other material objects. I pay particular attention to materials, patterns, motifs, colors, and visual details that can help me understand the environments and social worlds of the period.

A central part of this project is exploring how historical research can inform contemporary visual storytelling. I use what I learn about Sasanian architecture, clothing, objects, landscapes, and social life as a foundation for developing characters and environments for the story. At the same time, I distinguish between documented historical evidence, scholarly interpretation, and artistic imagination.

My interest in this project also comes from my long-standing connection to Iranian folktales and oral storytelling. I am fascinated by how stories survive across generations, change through retelling, and become part of cultural memory. Through drawing and visual experiments, I am exploring how these narratives can be researched, preserved, and reimagined through contemporary image-making.

As the project develops, my goal is to transform research and visual experiments into a children's storybook. I hope to create a work that introduces audiences to the cultural and visual world of Sasanian Iran while demonstrating how historical research, storytelling, and contemporary visual practice can come together to keep cultural heritage alive.

## Visual research

![](/media/sasanian/1.jpg)

![](/media/sasanian/2.jpg)

![](/media/sasanian/3.jpg)

![](/media/sasanian/4.jpg)

![](/media/sasanian/5.jpg)

![](/media/sasanian/6.jpg)

![](/media/sasanian/7.jpg)

![](/media/sasanian/8.jpg)

![](/media/sasanian/9.jpg)

![](/media/sasanian/10.jpg)

![](/media/sasanian/11.jpg)

![](/media/sasanian/12.jpg)

## Storyboard: planting the tree

![](/media/sasanian/storyboard.jpg)`,
  },
];

/** Newest first. */
export const orderedPosts: Post[] = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
