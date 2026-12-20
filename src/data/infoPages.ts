import { formatNaira } from "../lib/format";
import { site } from "./site";

export type InfoSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type InfoPageData = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: InfoSection[];
  /** Shown as a notice at the top, e.g. for legal templates */
  notice?: string;
};

// All copy below is a sensible starting point. Edit it so it matches how you
// really operate before launch.

export const infoPages: Record<string, InfoPageData> = {
  "shipping-returns": {
    eyebrow: "Client care",
    title: "Shipping & returns",
    intro: "Clear, simple policies so you always know what to expect.",
    sections: [
      {
        heading: "Delivery",
        paragraphs: [
          `We deliver across Nigeria. Delivery within Kano is ${formatNaira(site.deliveryFeeKano)} and delivery to other states is ${formatNaira(site.deliveryFeeElsewhere)}. Orders over ${formatNaira(site.freeShippingThreshold)} ship free.`,
          "Ready-to-wear orders are usually dispatched within a few working days of payment confirmation. Bespoke pieces follow the timeline agreed with you during your consultation.",
        ],
      },
      {
        heading: "Tracking your order",
        paragraphs: [
          "Once your order is on its way we'll message you on WhatsApp with delivery details. If anything changes, we'll let you know straight away.",
        ],
      },
      {
        heading: "Returns & exchanges",
        paragraphs: [
          `You can return ready-to-wear items within ${site.returnWindowDays} days of delivery, provided they are unworn, unwashed and have their original tags.`,
        ],
        list: [
          "Message us on WhatsApp or email to start a return before sending anything back.",
          "Return delivery costs are covered by the customer unless the item arrived faulty or incorrect.",
          "Refunds are issued to the original payment method once we've inspected the item.",
          "Bespoke and made-to-measure pieces are final sale, but we'll happily adjust them for fit.",
        ],
      },
      {
        heading: "Damaged or incorrect items",
        paragraphs: [
          `If something isn't right, contact us within 48 hours of delivery at ${site.email} with a photo and we'll make it right.`,
        ],
      },
    ],
  },

  "care-instructions": {
    eyebrow: "Client care",
    title: "Care instructions",
    intro: "A little care keeps your pieces looking their best for years.",
    sections: [
      {
        heading: "Tailoring & suiting",
        list: [
          "Dry clean only when necessary. Over-cleaning shortens the life of a suit.",
          "Brush after wearing and hang on a shaped hanger.",
          "Let jackets rest for a day between wears.",
        ],
      },
      {
        heading: "Knitwear",
        list: [
          "Hand wash cold or use a wool cycle, with a gentle detergent.",
          "Dry flat. Never hang a wet knit.",
          "Fold rather than hang to keep its shape.",
        ],
      },
      {
        heading: "Native & printed fabrics",
        list: [
          "Wash dark and bright colours separately for the first few washes.",
          "Iron on the reverse side at the temperature the care label suggests.",
          "Avoid prolonged direct sunlight when drying.",
        ],
      },
      {
        heading: "Always",
        paragraphs: ["Follow the care label inside each garment. When in doubt, ask us and we'll advise."],
      },
    ],
  },

  craftsmanship: {
    eyebrow: "The house",
    title: "Craftsmanship",
    intro: "Good clothing is built slowly, with attention at every stage.",
    sections: [
      {
        heading: "Design",
        paragraphs: [
          "Each piece begins as a sketch and a fabric swatch. We consider how it will move, how it will layer and how it will age.",
        ],
      },
      {
        heading: "Cutting & construction",
        paragraphs: [
          "Patterns are cut with care and constructed with clean seams, thoughtful interior finishing and stitching that is made to last.",
        ],
      },
      {
        heading: "Fitting & finishing",
        paragraphs: [
          "Final pressing, trimming and quality checks happen before anything leaves our hands. If it isn't right, it doesn't ship.",
        ],
      },
    ],
  },

  careers: {
    eyebrow: "The house",
    title: "Careers",
    intro: "We're always interested in meeting talented, curious people.",
    sections: [
      {
        heading: "Open roles",
        paragraphs: [
          "There are no open positions at the moment. If you are a tailor, pattern cutter, designer, stylist or sales professional, we'd still love to hear from you.",
        ],
      },
      {
        heading: "Get in touch",
        paragraphs: [
          `Send a short introduction and your portfolio or CV to ${site.email} with the subject line "Careers".`,
        ],
      },
    ],
  },

  press: {
    eyebrow: "The house",
    title: "Press",
    intro: "For media enquiries, collaborations and editorial requests.",
    sections: [
      {
        heading: "Contact",
        paragraphs: [
          `Write to ${site.email} with the subject "Press" and tell us about your project, publication and deadline.`,
          "We can provide lookbook images, product information and samples for editorial use on request.",
        ],
      },
    ],
  },

  privacy: {
    eyebrow: "Legal",
    title: "Privacy policy",
    intro: "How we handle the personal information you share with us.",
    notice:
      "This is a general template. Please have it reviewed by a legal professional to make sure it fits your business and local law before relying on it.",
    sections: [
      {
        heading: "What we collect",
        paragraphs: [
          "When you place an order, enquire about a bespoke piece or contact us, we collect the details you provide, such as your name, email address, phone number and delivery address.",
          "Your bag and wishlist are stored in your own browser. We do not receive them.",
        ],
      },
      {
        heading: "How we use it",
        list: [
          "To process and deliver your orders and handle returns.",
          "To reply to your messages and provide client care.",
          "To send marketing emails, only if you've subscribed. You can unsubscribe at any time.",
        ],
      },
      {
        heading: "Sharing",
        paragraphs: [
          "We share information only with the people who help us fulfil your order, such as delivery partners. We do not sell your personal information.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          `You may ask to see, correct or delete the personal information we hold about you by emailing ${site.email}.`,
        ],
      },
      {
        heading: "Contact",
        paragraphs: [`Questions about this policy can be sent to ${site.email}.`],
      },
    ],
  },

  terms: {
    eyebrow: "Legal",
    title: "Terms of service",
    intro: "The terms that apply when you use our website and buy from us.",
    notice:
      "This is a general template. Please have it reviewed by a legal professional to make sure it fits your business and local law before relying on it.",
    sections: [
      {
        heading: "Orders",
        paragraphs: [
          "Placing an order is an offer to buy. We confirm each order by message, and an order is accepted once we've confirmed availability and payment.",
        ],
      },
      {
        heading: "Pricing",
        paragraphs: [
          "All prices are shown in Nigerian Naira (NGN). We may change prices or correct errors at any time before an order is confirmed.",
        ],
      },
      {
        heading: "Bespoke orders",
        paragraphs: [
          "Bespoke and made-to-measure pieces are produced to your specifications and are final sale. Timelines and any deposit are agreed with you before work begins.",
        ],
      },
      {
        heading: "Returns",
        paragraphs: [
          `Returns are handled as described on our shipping and returns page, within ${site.returnWindowDays} days of delivery.`,
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The designs, text and images on this website belong to Stiche Royale and may not be copied or reused without permission.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [`For questions about these terms, write to ${site.email}.`],
      },
    ],
  },
};
