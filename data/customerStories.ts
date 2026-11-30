/**
 * Customer stories. Every story is anonymized at the client's request:
 * no firm, auditor, consultant, vendor or individual names, and no detail
 * that would identify the client. Stories that come from the same client use
 * different descriptions and share no specific details, so they cannot be
 * linked. Keep it that way when editing.
 */
export type StoryId = "audit-evidence" | "ai-supervision" | "phishing-blocked" | "tabletop-exercise" | "due-diligence-rebuild";

export interface CustomerStoryData {
  id: StoryId;
  /** Short service label shown on the card. */
  tag: string;
  title: string;
  client: string;
  summary: string;
  situation: string;
  actions: string[];
  result: string;
}

export const customerStories: CustomerStoryData[] = [
  {
    id: "audit-evidence",
    tag: "Evidence & audit",
    title: "Audit and due diligence, answered from records already kept.",
    client: "A New York investment manager",
    summary: "An audit IT walkthrough and a due diligence request, both answered from records we already keep.",
    situation:
      "The firm's annual financial statement audit included a walkthrough of its IT controls: who can grant access to the systems holding financial data, how users sign in, and how access changes are approved. Separately, the firm received a due diligence request covering its technology and security controls.",
    actions: [
      "Walked the audit team through the firm's access, authentication and change controls.",
      "Supplied the follow-up evidence they asked for: a record of who holds administrator rights and a complete user-access listing for the financial data system.",
      "Produced the due diligence evidence from records we already keep as part of running the firm's environment.",
    ],
    result:
      "The audit walkthrough went smoothly, and the evidence was ready when it was asked for. The reviewers on the due diligence request remarked on how quickly it was available.",
  },
  {
    id: "ai-supervision",
    tag: "AI governance",
    title: "Bringing an AI tool in under supervision.",
    client: "An alternative investment firm",
    summary: "A firm-wide AI rollout with a written policy, vendor records, usage visibility and cost allocation.",
    situation:
      "The firm wanted its team using an AI assistant, but compliance had questions first: are AI conversations books and records, who reviews what the tool produces, and what do the vendor agreements say? Once use began, it nearly doubled in a single month.",
    actions: [
      "Worked with the firm on a written AI policy that requires a person to review AI output.",
      "Collected the vendor's agreements and security documentation for the compliance file.",
      "Gave leadership a view of usage by person and by model, which showed new conversations defaulting to the most expensive model.",
      "Set up an allocation of AI costs between the firm and its funds, with records to support it.",
    ],
    result:
      "Leadership can see who uses AI, how much and at what cost, and AI costs are allocated between the firm and its funds with a record behind each split. Moving routine work to a lower-cost model was projected to cut usage roughly in half.",
  },
  {
    id: "phishing-blocked",
    tag: "Managed cybersecurity",
    title: "A targeted phishing attempt, stopped at the door.",
    client: "A private investment firm",
    summary: "A convincing email naming a not-yet-public entity, traced to a compromised domain and blocked.",
    situation:
      "An email arrived referring by name to an entity the firm had just formed and had not yet made public, which raised the fear that the firm's own systems had been compromised. A staff member recognized the sender's company and asked for the message to be released.",
    actions: [
      "Traced the message and confirmed the sending domain had been compromised and was being used for phishing and credential theft.",
      "Kept the email blocked and blocked the entire domain.",
      "Identified the likely source: the entity's name had been collected from public registration filings and used in a phishing campaign.",
    ],
    result:
      "The message never reached the staff member, the firm understood where the information had come from, and the domain remains blocked.",
  },
  {
    id: "tabletop-exercise",
    tag: "Incident readiness",
    title: "An incident-response exercise, with the IT team at the table.",
    client: "An SEC-registered investment adviser",
    summary: "The firm's annual tabletop exercise, run by its outside compliance consultant, with Centience taking part.",
    situation:
      "The firm's outside compliance consultant ran its annual incident-response tabletop exercise. The scenario: a senior executive's phone is lost while unlocked, and days later emails from it surface on a dark web forum.",
    actions: [
      "Took part alongside the firm, answering the facilitator's questions in real time.",
      "Confirmed the screen-lock and device management settings already in force.",
      "Walked through the escalation route to our support desk, with a named backup contact.",
      "Explained how we would revoke sessions and remove company data from the device.",
    ],
    result:
      "The facilitator said the team did well and prepared a formal report for the firm's compliance records. Their recommendations, including fuller mobile device management and a tighter screen-lock policy, became part of our next round of work with the firm.",
  },
  {
    id: "due-diligence-rebuild",
    tag: "Managed IT",
    title: "Rebuilding an environment to stand up to due diligence.",
    client: "A compliance consulting firm serving investment managers",
    summary: "A predecessor firm failed an investor-side cybersecurity review. Our client passed it.",
    situation:
      "Investment managers vet their compliance consultants through third-party cybersecurity due diligence. A firm that previously held this kind of engagement had failed that review, so our client needed an environment that would stand up to the same scrutiny.",
    actions: [
      "Moved the firm's files to SharePoint, with access limited to each consultant's assigned client folders and downloads outside the firm's environment blocked.",
      "Gave contractors virtual desktops, so firm data never sits on personal devices.",
      "Brought company laptops under central management and sign-in, with a written policy for personal phones.",
      "Added security awareness training with phishing simulations.",
      "Built a standard due diligence response package, so every questionnaire is answered the same way.",
    ],
    result:
      "The firm passed the same kind of cybersecurity due diligence review its predecessor had failed, and now answers each new questionnaire from a documented environment and a standard response package.",
  },
];

export const getStory = (id: StoryId) => customerStories.find((s) => s.id === id)!;
