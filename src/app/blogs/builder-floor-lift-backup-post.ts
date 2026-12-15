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

export const builderFloorLiftBackupPost: BlogPost = {
  slug: "lift-and-power-backup-south-delhi-builder-floors",
  title: "Lift and Power Backup in South Delhi Builder Floors: What to Check",
  category: "Buyer Guides",
  excerpt: "The lift works on viewing day. Now walk the route from the gate and find out whether it can still take your family home during a power cut.",
  description: "Comparing South Delhi builder floors with lift and power backup? Check the route from the gate, what runs during an outage and who maintains the lift.",
  date: "2026-12-13T09:00:00+05:30",
  displayDate: "13 December 2026",
  readTime: "6 min read",
  image: "/assets/blogs/builder-floor-lift-backup-south-delhi.webp",
  imageAlt: "Illustrated residential lift with open doors and a clear approach across the lobby",
  imageSource: "Original generated editorial illustration, not a photograph of a Sky Skrabers property.",
  keywords: ["builder floor lift and power backup in South Delhi", "builder floor with lift in Lajpat Nagar", "lift backup during power cuts", "lift access in South Delhi"],
  pullQuotes: ["A lift that lets you out during a power cut may not take you up during the same cut.", "The lift is only one part of the journey from the gate to your front door."],
  metrics: [],
  body: [
    p("opening", "You've found a builder floor in Lajpat Nagar, and your mother likes it enough to start choosing a bedroom. On the way out, she asks whether the lift will still take her upstairs if the power goes. The listing says 'lift' and 'power backup'. The lights in the lobby might indeed stay on. But that tells you nothing about whether the lift will make another trip."),
    p("answer", "Before buying a South Delhi builder floor with a lift, check three things separately: can your household reach and use it without difficulty, what does it do during a power cut, and who is responsible when it stops working? If a family member can't comfortably take the stairs, those aren't small details. They determine whether everyone can get home independently."),
    h("route", "Start at the drop-off point"),
    p("arrival", "On the first visit, don't let the lift ride start at the lift. Start where you can actually get out of a car, whether that's near the gate or in the assigned parking bay. Walk to the cabin and from the cabin to the front door. Note steps, steep approaches, narrow turns and doors you would have to hold open. Ask the site team to show you the usual route, not an alternative they can unlock for a viewing."),
    p("mobility", "If someone uses a walker or wheelchair, ask them what they need from the route. Where practical, arrange a visit together. Otherwise, bring the dimensions of the mobility aid and check the lift's clear door opening, the cabin and the room to turn on both landings. A cabin can be large enough to enter while the approach outside is too tight to line up comfortably."),
    p("floor", "Take a normal lift ride if the installation is cleared for use. Check it stops on the floor you're buying and see whether there are any steps or thresholds between the landing and the front door. Ask whether the lift is shared and how residents and visitors access it. If someone calls it a private lift, establish whether that means exclusive use or a shared lift that opens at a private landing."),
    block("parking", "normal", { text: "If you're also checking the approach from your car, our " }, { text: "Lajpat Nagar builder-floor parking guide", href: "/blogs/buying-a-builder-floor-in-lajpat-nagar-check-the-parking-first" }, { text: " helps you look at where passengers get out, not just whether the car fits." }),
    h("backup", "Ask whether the lift can make the next trip"),
    p("distinction", "Use this example at the viewing: the power goes off while your mother is downstairs, waiting for the lift. Is she able to call it and ride to her floor, or does she need to wait for mains power to return? Then ask a different question: what happens if the power fails while somebody is already in the cabin? A good explanation answers both scenarios, not just one."),
    block("source", "normal", { text: "An automatic rescue device can be designed to bring a lift to a landing and open the doors after a power failure. " }, { text: "Schindler's description of automatic rescue", href: "https://au.schindler.com/en/elevators/packages/precaution.html" }, { text: " gives an example of that function. It's not a promise of repeated passenger trips. For the building you're viewing, ask the lift provider or site team to identify the installed equipment and explain how that particular installation behaves." }),
    p("circuits", "Also ask what 'backup' covers in the first place. It might refer to selected lights or sockets in the home, common-area lights, or a system configured to run the lift. Those are different answers. If continued operation is offered, ask who operates or starts the system, whether all stops remain available, and what limits there are in practice. Ask to see the coverage and limits in writing, rather than inferring them from a brochure icon."),
    p("demo", "Any outage or rescue demonstration should be arranged with and performed by qualified lift personnel. Don't cut the power, operate service controls or try to force doors yourself. If the lift isn't commissioned or the technician isn't available, record that the feature hasn't been demonstrated. Ask when it can be checked and what evidence is available in the meantime."),
    p("notes", "Write the answer in your own words before you leave. For example: 'The rescue feature is documented, but continued passenger trips during an outage haven't been confirmed.' Show that note to the seller or site team and ask whether they agree. If the answer is different on the next visit, ask for the specification that settles it. Keep the name and date attached to each answer so you can distinguish a checked feature from a promise still to be confirmed."),
    block("reel", "normal", { text: "Our " }, { text: "Sky Skrabers property-quality reel", href: "https://www.instagram.com/p/DdLjo3WIal5/" }, { text: " is a starting point for thinking about what to inspect beyond the finish. Apply that thinking here: a polished cabin is easy to see, but the service arrangement and backup coverage take a conversation." }),
    h("maintenance", "Find out who gets the call on a Sunday"),
    p("service", "For a completed South Delhi builder floor, ask who currently coordinates servicing, how to reach the maintenance provider and what residents do if the lift is out of service. Ask for evidence of the current service arrangement, who pays routine costs, and how larger repair or replacement bills are agreed. In a building under construction, ask who is expected to take on those responsibilities after handover and where that arrangement will be documented."),
    p("records", "On a resale visit, you can ask the seller or a willing resident about past downtime, but don't treat a casual recollection as a service record. Ask to see the available maintenance history and whether recurring issues have been resolved. If a shared expense isn't included in the quoted maintenance charge, find out how it's collected. You don't need an estimate from a different building; you need to understand this one's arrangement."),
    block("handover", "normal", { text: "At handover, add the lift demonstration, relevant paperwork and contact details to the same list as the rest of the home's outstanding items. Our " }, { text: "South Delhi possession checklist", href: "/blogs/builder-floor-possession-checklist-south-delhi" }, { text: " shows how to record what has been demonstrated and what still needs a return visit." }),
    h("decision", "Compare the floors on a day when the lift is unavailable"),
    p("compare", "Imagine two homes your family would happily live in. In one, the higher floor offers more privacy, but the lift arrangement doesn't meet an essential access need. In the other, your household can manage the fallback route, and the service arrangements are clear. Don't score the two homes as equal simply because both listings say 'lift'. A feature matters because of what it lets your family do."),
    p("fallback", "Think beyond the power cut. A lift can also be unavailable while it's being serviced. Ask how residents are told about planned downtime, and look at the stairs as a real route, not a line on the floor plan. If a member of your household couldn't use them, don't assume they will manage on the day. Decide together what would make that home workable before you shortlist it."),
    block("projects", "normal", { text: "When viewing " }, { text: "Sky Skrabers' Lajpat Nagar projects", href: "/projects/lajpat-nagar-1-2" }, { text: " or other " }, { text: "ongoing South Delhi projects", href: "/ongoing-projects" }, { text: ", ask about the specific building and floor. Bring the person who depends on the lift, or bring their requirements. Walk the route, ask what can be demonstrated at that stage and request the exact backup and maintenance details in writing." }),
    block("close", "normal", { text: "When you " }, { text: "arrange a site visit", href: "/contact-us" }, { text: ", tell us where you want the walkthrough to start. For some families it's the parking bay; for others it's the gate. Follow the same route you'd take on an ordinary day, then ask what changes when the lift can't run." }),
  ],
};
