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

export const lajpatNagarTerraceRightsPost: BlogPost = {
  slug: "terrace-rights-in-lajpat-nagar",
  title: "Terrace Rights in Lajpat Nagar: What Does 'With Terrace' Include?",
  category: "Buyer Guides",
  excerpt: "You've picked the spot for Sunday breakfast. Now find out who else needs that same patch of roof, and what the documents actually say.",
  description: "Buying a top-floor home? Understand terrace rights in Lajpat Nagar, from exclusive use and shared access to roof upkeep and what to check before you pay.",
  date: "2026-12-06T09:00:00+05:30",
  displayDate: "6 December 2026",
  readTime: "6 min read",
  image: "/assets/blogs/terrace-rights-lajpat-nagar.webp",
  imageAlt: "Illustrated South Delhi rooftop at dusk with seating beside a clear route to the stair door and water tanks",
  imageSource: "Original editorial illustration; not a photograph of a Sky Skrabers property.",
  keywords: ["terrace rights in Lajpat Nagar", "top floor with terrace in Lajpat Nagar", "South Delhi builder floor roof access", "exclusive terrace use"],
  pullQuotes: ["A key to the roof is not an answer to who can use it.", "Price the terrace you can actually use, not the whole roof you can see."],
  metrics: [],
  body: [
    p("opening", "The agent opens the terrace door. You see a sunny wall for plants and a corner where you could have Sunday breakfast. Your partner sees dinner with friends. Then you notice the water tanks behind the chairs. If a pipe fails on a Tuesday morning, does the plumber use the stairs, pass through your home or wait for you to come back from work? The answer tells you more about this terrace than the view does."),
    p("answer", "When a Lajpat Nagar builder floor is advertised as 'with terrace', ask the seller to show you three things: the exact area you'd be entitled to use, who else can access it and who handles repairs. Ask for the documents as well as a site walkthrough. Buying the top floor, being handed a roof key and acquiring exclusive terrace use are three different things. None should be inferred from the other."),

    h("meaning", "One terrace, three very different offers"),
    p("examples", "Imagine three viewings on the same afternoon. At the first, the seller describes a roof all residents can use. At the second, the offer is for exclusive use of a defined seating area, with a route kept clear for servicing the building's tanks. At the third, the seller says the entire roof is included but shows you no document that explains what that means. The sunlight might be equally good at all three. The offers are not equivalent."),
    block("rera", "normal", { text: "Where applicable, the " }, { text: "Real Estate (Regulation and Development) Act, 2016", href: "https://www.indiacode.nic.in/bitstream/123456789/5363/1/the_real_estate_%28regulation_%26_development%29_act%2C_2016.pdf#page=3" }, { text: " distinguishes exclusive open terrace area from common terraces and shared service installations in its definitions. That distinction is a starting point, not a ruling on an individual roof. Have an independent property lawyer establish which rules apply to the building and whether the seller can grant the right being offered." }),
    p("terms", "Ask the seller to unpack 'private', 'exclusive use', 'roof rights' and 'ownership' rather than accepting them as interchangeable. If someone says no other resident comes up, ask whether that's today's habit or a documented arrangement. An informal understanding can be convenient while everyone gets along, but you need to know what a new neighbour or future buyer would find in writing."),

    h("route", "Walk the route a plumber would take"),
    p("walk", "Start at the common entrance, not the terrace. Ask the site team to show you the normal route to the roof, the doors you pass through and where the lift actually stops. If there is a separate service approach, stand where a visitor enters it and see where it leads. If access passes through a space you expect to keep private, ask how the building handles routine visits and urgent repairs."),
    p("services", "Look for tanks, pipes, outlets, solar equipment or any other shared installation on the actual roof. Ask which equipment serves which floors, how a technician reaches it and who holds any necessary keys. A clear route may leave plenty of room for outdoor living. A route that crosses the spot where you planned to put a table may change how much space you can comfortably use."),
    p("route-note", "A useful viewing note is specific: 'The stair door opens next to the seating area. The route to the tanks runs along its far edge. Need written confirmation of who can enter and how.' Sketch what you saw, then ask the seller to point to those same features on the drawing. If the floor is still being built and you can't walk the route safely, ask for the drawing now and arrange a walkthrough when the site team can show it safely."),
    block("reel", "normal", { text: "Before a viewing, our " }, { text: "Sky Skrabers property-tour reel", href: "https://www.instagram.com/p/Dc8FnJAqYOw/" }, { text: " is a starting point for thinking about how you'll move through a home. At the property itself, make the route to the terrace part of your own tour. A video can't establish who has the right to use a door." }),

    h("documents", "Make the drawing and the documents tell the same story"),
    p("delineate", "Ask for a drawing that identifies the claimed terrace area and shows where the steps, doors and service equipment sit. Then ask where that same area is described in the draft agreement or sale deed and what earlier documents support it. Your lawyer should check the seller's authority to transfer the stated rights and whether other owners' documents or applicable rules affect what can be promised."),
    p("plan", "A sanctioned plan helps establish what was approved. A marketing drawing helps you picture the space. Neither should be treated as proof, on its own, of the specific rights a seller is transferring. If the plan and the site don't match, or a buyer is assured that the necessary wording can be added later, resolve that difference with your advisers before relying on the offer."),
    block("token", "normal", { text: "Keep those questions alongside our " }, { text: "guide to buying property in Lajpat Nagar before paying a token", href: "/blogs/property-for-sale-in-lajpat-nagar-before-paying-token" }, { text: ". It is much easier to ask for a clear description while you're comparing two homes than when you've already started planning the move." }),

    h("upkeep", "Ask about the first heavy rain, not just the first dinner"),
    p("repair", "The terrace is also a roof over someone's rooms. Ask who arranges drain cleaning, who looks after shared equipment and how waterproofing repairs are managed and paid for. On a resale visit, ask about earlier leaks and any repair or warranty records. If you see ponding marks or damp patches on the ceiling below, have a qualified professional investigate rather than trying to diagnose the source from a walk-through."),
    p("changes", "If what you really want is a covered sitting room, a heavy planter setup or a permanent structure, say so before you buy. Have the proposal checked for permitted use, required approvals and structural suitability. Don't assume a right to use open space includes permission to enclose it, build above it or block a service route. If your purchase only makes sense with that change, treat the answer as essential."),

    h("value", "Price what your household will really use"),
    p("compare", "Try this when two deals look similar. Write down the cost of each indoor floor, the terrace access and use confirmed so far, and the storage, parking or other features that differ. Visit at the time you'd actually use the terrace. Notice shade, privacy from adjoining windows and how you would carry a tray upstairs. If you'll use it only a few evenings a year, a better indoor layout might be worth more to you than a bigger roof."),
    p("tradeoff", "Back at the kitchen table, compare the notes with your family. Would you still choose the same home if the roof were shared? Would you prefer a smaller area if it were easier to reach and the route to the tanks didn't cross it? Those two questions separate the value of extra outdoor space from the value of privacy. Decide which one matters to you before paying more for either."),
    block("floor", "normal", { text: "Our " }, { text: "first floor versus top floor guide for Lajpat Nagar", href: "/blogs/first-floor-vs-top-floor-in-lajpat-nagar-which-one-should-you-buy" }, { text: " helps put the terrace back into the whole decision. A top floor should make sense for everyday access, light and comfort even before you imagine friends coming over." }),
    block("projects", "normal", { text: "If you're shortlisting " }, { text: "Sky Skrabers' Lajpat Nagar projects", href: "/projects/lajpat-nagar-1-2" }, { text: " or browsing our " }, { text: "ongoing South Delhi projects", href: "/ongoing-projects" }, { text: ", ask about the particular floor you're considering. Walk its access route, ask to see the drawings and clarify proposed terms in writing. Don't assume every floor or building offers the same arrangement." }),
    block("close", "normal", { text: "When you " }, { text: "arrange a site visit", href: "/contact-us" }, { text: ", tell us what you'd actually use the terrace for. You can still enjoy imagining that Sunday breakfast. You'll just know where the table can go, who might need to pass it and what you're paying for." }),
  ],
};
