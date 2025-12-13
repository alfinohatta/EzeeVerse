import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "What are the transaction fees?",
    answer: "Our standard transaction fee is a competitive 1.5% for all ZAR-based transactions, with no hidden costs. We provide custom, volume-based pricing for enterprise clients. There are absolutely no setup fees or monthly subscription charges.",
  },
  {
    question: "Which cryptocurrencies do you support?",
    answer: "We support a wide range of popular cryptocurrencies, including Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and major stablecoins like Tether (USDT) and USDC. Our list of supported assets is constantly expanding based on market demand and partner requests.",
  },
  {
    question: "How does the fiat settlement process work?",
    answer: "Our system offers next-business-day settlement. This means funds from your crypto transactions are automatically converted to ZAR and deposited into your linked South African bank account on the following business day, protecting you from crypto price volatility.",
  },
  {
    question: "Is EzeeVerse compliant with South African regulations?",
    answer: "Yes, compliance is at the very core of our platform. We are registered with the necessary financial authorities and adhere to all relevant regulations in South Africa to ensure a secure, transparent, and legal payment environment for our merchants.",
  },
  {
    question: "How do I handle refunds or chargebacks?",
    answer: "While crypto transactions are final by nature, our platform provides a managed refund process. You can initiate ZAR-equivalent refunds to customers directly from your merchant dashboard for a specified period after the transaction.",
  },
  {
    question: "What kind of support do you offer merchants?",
    answer: "We offer comprehensive support to all our merchants, including email and telephonic support during business hours. Enterprise clients receive a dedicated account manager and 24/7 premium support for any urgent issues.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Answering Your Questions</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Everything you need to know about integrating crypto payments with EzeeVerse.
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
