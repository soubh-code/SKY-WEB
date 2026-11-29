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

export const builderFloorPossessionPost: BlogPost = {
  slug: "builder-floor-possession-checklist-south-delhi",
  title: "Builder Floor Possession Checklist for South Delhi: Before You Take the Keys",
  category: "Buyer Guides",
  excerpt: "The keys are on the table and the movers are booked. Before you sign, find out what works, what still needs fixing and who will put it right.",
  description: "Use this South Delhi builder floor possession checklist to inspect rooms and shared services, record snags and review documents before taking the keys.",
  date: "2026-11-29T09:00:00+05:30",
  displayDate: "29 November 2026",
  readTime: "6 min read",
  image: "/assets/blogs/builder-floor-possession-south-delhi.webp",
  imageAlt: "House keys and an inspection notebook on a green stone console beside an open front door",
  imageSource: "Original AI-generated editorial illustration, not a photograph of a Sky Skrabers property.",
  keywords: ["builder floor possession checklist South Delhi", "pre-possession inspection", "builder floor handover in Lajpat Nagar", "home snag list"],
  pullQuotes: ["A key opens the door. It doesn't tell you what's still unfinished.", "A repair is closed when you've checked it, not when someone says it's done."],
  metrics: [],
  body: [
    p("opening", "The keys are on the counter. Your parents have already picked the room with the morning light, and the movers are booked for Saturday. Then someone opens the vanity cabinet and finds a drop of water hanging from the waste pipe. You could wipe it away and sign. Or you could ask the question that matters more than the drop itself: what happens to this repair once everyone has gone home?"),
    p("answer", "A builder floor possession checklist should give you three things: a record of what you've tested, a written list of what still needs attention and a folder containing the documents and contacts you'll need after you move in. Whether your new floor is in Lajpat Nagar or elsewhere in South Delhi, set aside time for the walkthrough before the celebrations and the moving van arrive."),
    h("before", "Book an inspection, not just a key collection"),
    p("setup", "Ask for a daylight visit with someone who knows the building and can demonstrate the services. Confirm in advance whether water, electricity and the lift will be ready to demonstrate. Bring the signed specification schedule, any agreed changes, a charged phone and a notebook. If a service cannot be shown, write down that it wasn't tested and ask for a separate demonstration. An untested fitting belongs in a different column from one that works."),
    p("scope", "Put a simple route on the first page: entrance, living and dining, bedrooms, kitchen, bathrooms, balconies, then shared areas. Follow the same order on your return visit. Bring whoever will use the home with you if they can come. A parent might notice a threshold that you step over without thinking; the person who cooks may catch a cramped opening under the sink."),
    p("untested", "Suppose the bathroom taps run, but the team is still waiting to demonstrate the permanent water supply. Record the taps as checked under the conditions you saw, and the permanent supply as not yet demonstrated. Ask when the team can show it in normal use. That distinction keeps a successful demonstration of one fixture from standing in for a check of the whole system."),
    block("before-link", "normal", { text: "Still comparing homes? Start with our " }, { text: "Lajpat Nagar guide to checks before paying a token", href: "/blogs/property-for-sale-in-lajpat-nagar-before-paying-token" }, { text: ". That's when you want to clarify what comes with the floor. The handover visit is when you check it against what was agreed." }),
    h("rooms", "Walk the floor as though you've already moved in"),
    p("dry", "Open each internal door and window. Try the latches, handles and locks. Look for a wardrobe door that runs into a switchboard, a drawer that catches on the next handle or a balcony door that needs lifting to close. In daylight, look along tile edges, glass and painted surfaces for chips or damage. Record what you see without guessing what caused it."),
    p("wet", "Ask the site team to run taps, flush toilets and demonstrate bathroom and balcony drainage safely. Check the cabinets beneath sinks while the water runs and again after it drains. Note any standing water, visible seepage or persistent slow drainage. A brief demonstration doesn't prove long-term waterproofing. If you see recurring dampness or a concerning crack, ask a qualified inspector to investigate before treating it as a paint repair."),
    p("services", "Ask for a demonstration of installed lights, fans, exhausts and appliances that form part of the agreed specification. Have a qualified electrician handle testing that requires tools or access to wiring, panels or earthing. Don't open electrical enclosures or test unfinished fittings yourself. Note any equipment that hasn't been commissioned so it doesn't get mistaken for a working service on the handover sheet."),
    block("reel", "normal", { text: "Our " }, { text: "House vs Home reel", href: "https://www.instagram.com/p/Dd1guZnIh8c/" }, { text: " is a reminder of why this visit matters. It's hard to settle into a home when you're still booking repairs around school runs and work calls." }),
    h("shared", "Take the lift back down before you finish"),
    p("common", "A builder floor doesn't end at the front door. When the lift is cleared for use, ask the team to show how it operates and who handles servicing or a breakdown. Walk the stairs and landing, checking ordinary things like lighting, clear access and door operation. Find out who you'll contact about the water pump, shared lighting or entrance gate. Ask how shared upkeep and charges will be handled and where that arrangement is recorded."),
    block("parking", "normal", { text: "Ask the team to point out the parking arrangement described in your documents. Try the gate or remote if it's ready, and check the walk from your bay to the lift. Our " }, { text: "builder floor parking guide", href: "/blogs/buying-a-builder-floor-in-lajpat-nagar-check-the-parking-first" }, { text: " explains how to test turning room and independent exit. At handover, the question is whether the arrangement being delivered matches the one you agreed to." }),
    h("snags", "Write a snag list somebody can actually fix"),
    p("example", "A snag list is a record of unfinished work or defects. Instead of writing 'plumbing problem', try: 'Common bathroom, basin cabinet: drip at waste connection after draining a full basin. Photo 04. Site team to inspect, repair and demonstrate again at the revisit.' One clear observation, one location and one recheck give both sides a way to tell whether the problem is resolved."),
    p("priority", "Separate cosmetic items from functional faults, and flag possible safety issues for professional assessment. A scuff on a skirting board isn't the same as an unusable bathroom or an electrical concern. Send the dated list to the designated contact, ask for acknowledgement, and agree who will address each item and when you'll check it again. Keep the photos and the reply together. Retest a repair under the conditions that exposed it in the first place."),
    p("revisit", "At the revisit, open the original list rather than starting a new one from memory. If the contractor says the basin connection has been fixed, ask for the same fill-and-drain demonstration and look under the cabinet afterward. Mark the item closed only after you've checked it. If it still drips, add the new observation and date under the same entry. That record is more useful than a fresh thread of messages that nobody can match to the original problem."),
    h("papers", "Leave with more than a key ring"),
    block("certificate", "normal", { text: "Ask your property lawyer which approvals and completion or occupancy documents apply to your building, and check that what you're shown covers the right address and floor. The " }, { text: "Municipal Corporation of Delhi's building department", href: "https://mcdonline.nic.in/portal/citizenCharter" }, { text: " lists a completion-cum-occupancy certificate service. Seeing keys or finished interiors doesn't answer whether the paperwork for your property is in order." }),
    p("file", "Request the relevant plans, warranty papers, service contacts and final statement of account. Record the meter identifiers and readings with the site team, count the keys and remotes, and ask how accounts or service contacts will be transferred. If the possession document says everything has been accepted but your snag list is still open, have your lawyer review the wording before signing. Keep a copy of what both sides actually agree to."),
    h("visit", "Ask about handover while you're still shortlisting"),
    block("projects", "normal", { text: "When you compare Sky Skrabers' " }, { text: "Lajpat Nagar projects", href: "/projects/lajpat-nagar-1-2" }, { text: " or our " }, { text: "ongoing South Delhi projects", href: "/ongoing-projects" }, { text: ", ask what can be demonstrated at the current construction stage, who coordinates the pre-possession visit and how outstanding items are recorded. Enquire about the specific floor you're considering; timings and specifications depend on the property." }),
    block("close", "normal", { text: "Bring this checklist when you " }, { text: "arrange a Sky Skrabers site visit", href: "/contact-us" }, { text: ". The moment you're handed the keys should feel like the start of living there. A calm walkthrough, a written list and a clear next step for each open item make it easier to get on with that first Saturday." }),
  ],
};
