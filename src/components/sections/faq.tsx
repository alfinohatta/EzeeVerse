import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "What are the transaction fees?",
    answer: "Our standard transaction fee is 1.5% for ZAR-based transactions. We offer custom, volume-based pricing for enterprise clients. There are no setup fees or monthly charges.",
  },
  {
    question: "Which cryptocurrencies do you support?",
    answer: "We support a wide range of popular cryptocurrencies, including Bitcoin (BTC), Ethereum (ETH), and stablecoins like Tether (USDT). Our list of supported assets is constantly expanding.",
  },
  {
    question: "How long do fiat settlements take?",
    answer: "We offer next-business-day settlement. This means that funds from your crypto transactions will be converted to ZAR and deposited into your linked bank account on the following business day.",
  },
  {
    question: "Is Ezeebit compliant with South African regulations?",
    answer: "Yes, compliance is at the core of our platform. We adhere to all relevant financial regulations in South Africa to ensure a secure and legal payment environment for our merchants.",
  },
  {
    question: "Do I need technical knowledge to use Ezeebit?",
    answer: "Not at all! Our ePOS system is designed to be as intuitive as a traditional card machine, and our online checkout integration is straightforward with plugins for major e-commerce platforms.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Have questions? We have answers.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full mt-12">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
