import type { PortableTextBlock } from "next-sanity";
import type { BlogPost } from "./blog-data";

type Passage = { text: string; href?: string };

function block(key: string, style: string, ...passages: Passage[]): PortableTextBlock {
  return {
    _type: "block", _key: key, style,
    markDefs: passages.flatMap((passage, index) => passage.href
      ? [{ _type: "link", _key: `${key}-link-${index}`, href: passage.href }] : []),
    children: passages.map((passage, index) => ({
      _type: "span", _key: `${key}-${index}`, text: passage.text,
      marks: passage.href ? [`${key}-link-${index}`, "underline", "strong"] : [],
    })),
  };
}

const p = (key: string, text: string) => block(key, "normal", { text });
const h = (key: string, text: string) => block(key, "h2", { text });

export const builderFloorDaylightPost: BlogPost = {
  slug: "natural-light-ventilation-south-delhi-builder-floors",
  title: "Natural Light and Ventilation in South Delhi Builder Floors: How to Check",
  category: "Buyer Guides",
  excerpt: "A bright living room can hide a dim bedroom. Learn to judge daylight, airflow and privacy before you choose your next builder floor.",
  description: "Buying a builder floor in South Delhi? Learn to check natural light, cross ventilation, window placement and privacy on a Lajpat Nagar property visit.",
  date: "2026-12-20T09:00:00+05:30",
  displayDate: "20 December 2026",
  readTime: "6 min read",
  image: "/assets/blogs/builder-floor-daylight-south-delhi.webp",
  imageAlt: "Editorial illustration of daylight entering a residential living room through open windows",
  imageSource: "Original generated editorial illustration, not a photograph of a Sky Skrabers property.",
  keywords: ["natural light and ventilation in South Delhi builder floors", "cross ventilation in builder floors", "sunlight in Lajpat Nagar homes", "South Delhi property for sale"],
  pullQuotes: ["A bright living room is not proof of a bright home.", "Buy the light and privacy you can enjoy every day, not just the view you see during the first visit."],
  metrics: [],
  body: [
    p("opening", "Imagine you are choosing between two builder floors in Lajpat Nagar. Both have the same number of bedrooms and a beautiful living room. In the first one, you walk into the bedroom at two in the afternoon and reach for the light switch. In the second, you sit beside the window with your book and forget that the lights are off. Which difference will matter more after five years of living there?"),
    p("answer", "When buying a builder floor in South Delhi, look for useful natural light in the rooms you actually occupy, openings that allow fresh air when outdoor conditions are suitable, and enough privacy to use those openings comfortably. A large balcony, a corner plot or the words 'two-side open' can be promising, but none tells you how the individual rooms will feel. That is something you can start to establish on a site visit."),
    h("light", "Turn off the lights and walk past the living room"),
    p("showing", "A beautifully prepared home is usually shown in its best condition. All the lights may be on, the curtains pulled back and the furniture arranged to make the living room inviting. Enjoy the presentation, then ask to see the home with the artificial lights switched off. Let your eyes adjust. Walk into each bedroom, the kitchen and the area where you expect to work or study. Do not judge the whole floor from the first room."),
    p("task", "Stand where you would actually put your desk or dining table. Look at whether daylight reaches that position or only the first metre beside the window. Check whether a recessed window, deep balcony or building across the lane blocks part of the sky. This is not a professional daylight assessment; it is a practical way to identify which rooms deserve a closer look."),
    p("family", "Ask your family which rooms they would use most during the day. Someone who works from home may spend more waking hours in a small study than in the drawing room. An older parent may prefer a bedroom that feels bright in the morning. A family that cooks together may care more about the kitchen window than a second decorative balcony. There is no single ideal answer, but there is an answer for your family."),
    h("sun", "Winter sunshine and summer shade are different questions"),
    p("seasons", "A December viewing is a lovely time to appreciate sunshine in Delhi. But do not assume the same pattern will be there in May or July. The sun follows different paths during the year, and shading from nearby buildings, balcony overhangs and trees changes what actually reaches the window. Ask for the floor plan with its north direction and, where available, information about seasonal shading."),
    p("orientation", "An east-facing opening may receive morning sun; a west-facing opening can receive afternoon sun. How much reaches you depends on the surrounding obstructions and the window itself. Direct sun can be welcome on a cold morning and uncomfortable on a hot afternoon. Useful daylight does not have to mean a beam of sunlight hitting the sofa. A room with shaded windows and a good view of the sky can still feel bright."),
    block("reference", "normal", { text: "The Bureau of Energy Efficiency's " }, { text: "residential building energy guidance", href: "https://beeindia.gov.in/show_content.php?lang=1&level=2&lid=328&ls_id=202" }, { text: " considers daylight, natural ventilation and heat transfer together. That is a helpful distinction for a buyer: ask about light, shading and comfort as a group, rather than assuming that more glass automatically means a better home." }),
    h("air", "Follow the route air can take"),
    p("open", "A window that looks generous in a photograph may have only a small opening section. With the site team's permission, operate the windows and balcony doors normally. Note which panels actually open, whether the mesh or hardware limits the opening and whether there is another opening to the outdoors on a different side. Airflow depends on wind, temperature and the path through the rooms; two windows are an opportunity, not a guarantee."),
    p("rooms", "Follow that possible path through the floor. If the only way air can travel from the front balcony to the rear bedroom is by keeping all the bedroom doors open, ask how the arrangement works at night when the family wants privacy. Look separately at the kitchen and bathrooms, especially where a window faces a narrow shaft. Ask where any extract fan or exhaust duct discharges, and whether the relevant equipment is installed and operational."),
    p("outdoors", "Natural ventilation is something you want to be able to control. Delhi has days when outdoor air quality is poor, when it is very hot or when rain makes an open window impractical. Do not assume opening everything is always desirable. Ask how the home is meant to be ventilated and cooled when you choose to keep windows shut. Have any technical ventilation or filtration claims explained by the relevant specialist."),
    h("privacy", "Would you actually leave the curtains open?"),
    p("neighbours", "Here is a simple test that has nothing to do with the size of the window. Stand next to it and look out from your normal seating position. Is there another balcony opposite? Can someone on the staircase or in a nearby building look straight into the bedroom? If the answer is yes, imagine how you would live with that arrangement. A sheer curtain, a screen or a different furniture layout might help, but think through how these choices affect light and airflow too."),
    p("lane", "On a park-facing or corner property, buyers often value the sense of openness. In a narrower lane in Lajpat Nagar, East of Kailash or other South Delhi neighbourhoods, the experience can change between floors of the very same building. Look at what is outside every major opening today and ask about any known nearby building work. Do not assume that an open view across a vacant private plot is permanently protected."),
    block("floor-guide", "normal", { text: "If you are comparing heights in the same building, our " }, { text: "first-floor versus top-floor guide for Lajpat Nagar", href: "/blogs/first-floor-vs-top-floor-in-lajpat-nagar-which-one-should-you-buy" }, { text: " will help you weigh access and other trade-offs alongside daylight. A higher floor is not automatically the better choice for every household." }),
    h("visit", "Make your second visit at a different time"),
    p("repeat", "If a property makes your shortlist, book another walkthrough at a different time of day. If possible, see it in the morning and later in the afternoon. Record the date, time and weather, which rooms felt comfortably bright, where glare bothered you, and whether you could open the windows without sacrificing privacy. A short note for each room makes comparisons much easier when two or three properties seem equally attractive."),
    p("under-construction", "For an under-construction home, ask to see the relevant drawings and discuss the window openings and neighbouring structures with the site team. If the finishes, glass or external conditions are incomplete, treat your observations as provisional. Ask which specifications are fixed and which are still subject to change. A rendering can help you understand the proposed layout, but it is not an observation of finished daily conditions."),
    block("reel", "normal", { text: "Our " }, { text: "Sky Skrabers House vs Home reel", href: "https://www.instagram.com/p/Dd1guZnIh8c/" }, { text: " is a reminder of why decisions about everyday living matter. Bring that perspective to your viewing: the room you will enjoy at breakfast tomorrow is as important as the room that impresses you today." }),
    block("projects", "normal", { text: "When you explore " }, { text: "Sky Skrabers' Lajpat Nagar projects", href: "/projects/lajpat-nagar-1-2" }, { text: " or our other " }, { text: "ongoing South Delhi projects", href: "/ongoing-projects" }, { text: ", bring your family and ask to walk through the actual floor you are considering, where its construction stage permits. Discuss your daily routine, preferred window arrangements and privacy needs with the team. Compare usable space with our " }, { text: "carpet-area guide", href: "/blogs/carpet-area-vs-built-up-area-in-lajpat-nagar" }, { text: " as well, so you can judge the space and its quality together." }),
    block("closing", "normal", { text: "You are welcome to " }, { text: "arrange a site visit", href: "/contact-us" }, { text: " at a time that helps you see the home as you would normally use it. Take your time in the smaller rooms. Open the windows where it is safe to do so. A home should work on an ordinary Tuesday morning, not only during the ten minutes when someone is showing it to you." }),
  ],
};
