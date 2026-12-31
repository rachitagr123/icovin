import { products } from "./data";

export const questions = [
  {
    id: "format",
    question: "What is an oral film?",
    answer:
      "It’s a thin strip that dissolves on your tongue. Our guide shows how to take a strip out of the sachet and place it on your tongue.",
    link: ["/how-strips-work/", "See the three steps"],
  },
  {
    id: "range",
    question: "Which strips can I explore?",
    answer: products.map((p) => p.name + " (" + p.goal + ")").join(", ") + ".",
    link: ["/products/", "Explore the collection"],
  },
  {
    id: "ingredients",
    question: "How do I compare ingredients?",
    answer:
      "Choose Ingredients in the comparison view to see both lists together. The amounts come from the box fronts. Serving sizes and daily reference values still need confirmation.",
    link: ["/compare/#ingredients", "Compare ingredients"],
  },
  {
    id: "box",
    question: "What’s in a box?",
    answer:
      "Each sealed sachet holds one strip. Snooz, Visionz and Wingz come in boxes of 30. Twelvz contains 10. The Sparkz box count is pending.",
    link: ["/products/#label", "See details for each box"],
  },
  {
    id: "labels",
    question: "Are the labels complete?",
    answer:
      "We currently have the front of each box. Each label lists the details still awaiting approval, including warnings, storage instructions and the FSSAI licence number.",
    link: ["/products/#label", "Read label details"],
  },
  {
    id: "frequency",
    question: "How often can I use a strip?",
    answer:
      "The directions, including frequency and duration, have yet to be confirmed. Refer to the approved pack and ask a healthcare professional if you have questions.",
  },
  {
    id: "artwork",
    question: "Is this the final packaging?",
    answer:
      "The collection shows our box fronts. The sachets and loose strips are illustrations.",
    link: ["/products/", "Choose a box to inspect"],
  },
  {
    id: "guide",
    question: "Where can I look up an ingredient?",
    answer:
      "Search by name in the ingredient guide. Each entry explains the term, links to further reading and shows which boxes list it.",
    link: ["/ingredients/", "Open the ingredient guide"],
  },
  {
    id: "enquiry",
    question: "Where does my enquiry go?",
    answer:
      "Your draft stays on the open page. You can copy the text for later. The form cannot send messages yet, so please leave out personal health details.",
    link: ["/contact/", "Prepare a draft"],
  },
];
