import { products } from "./data";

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
      products
        .map((p) => p.name + " (" + p.goal.toLowerCase() + ")")
        .join(", ") + ".",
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
    link: ["/how-strips-work/", "How strips work"],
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
