import { documented } from "./data";

export const questions = [
  {
    id: "format",
    question: "What is an oral film?",
    answer:
      "It’s a thin strip that dissolves on your tongue. Our illustrated guide shows how to handle it.",
    link: ["/how-strips-work/", "See the three steps"],
  },
  {
    id: "range",
    question: "Which strips can I explore?",
    answer:
      documented
        .map((p) => p.name + " for " + p.goal.toLowerCase())
        .join(" and ") +
      ". The other three names in the collection are fictional packaging studies.",
    link: ["/products/", "Explore the collection"],
  },
  {
    id: "ingredients",
    question: "How do I compare ingredients?",
    answer:
      "Choose Ingredients in the comparison view to see both lists together. The amounts come from the pack mockups. Serving sizes and daily reference values still need confirmation.",
    link: ["/compare/#ingredients", "Compare ingredients"],
  },
  {
    id: "labels",
    question: "Are the labels complete?",
    answer:
      "We have partial information for two products. Each label lists the details still awaiting approval, including warnings, storage instructions and the FSSAI licence number.",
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
      "The foil, colours and illustrations are concept renders. The artwork doesn’t tell you a strip’s flavour, ingredients or size.",
    link: ["/about/#designs", "Explore the artwork"],
  },
  {
    id: "orders",
    question: "Can I order here?",
    answer:
      "This is a design preview. Orders, payments and prescription uploads are unavailable.",
  },
  {
    id: "enquiry",
    question: "Where does my enquiry go?",
    answer:
      "Your draft stays on the open page. You can copy the text for later. The form cannot send messages yet, so please leave out personal health details.",
    link: ["/contact/", "Prepare an enquiry"],
  },
];
