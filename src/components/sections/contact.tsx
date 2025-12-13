"use client";

import { useEffect } from 'react';
import { useActionState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { handleContactForm } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactSection() {
  const { toast } = useToast();
  const [state, formAction] = useActionState(handleContactForm, null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
    },
  });

  useEffect(() => {
    if (state?.type === 'success') {
      toast({
        title: 'Inquiry Sent!',
        description: state.message,
      });
      form.reset();
    } else if (state?.type === 'error') {
      toast({
        title: 'Submission Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast, form]);

  const { formState } = form;

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container max-w-3xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Let's Build Together</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Every great partnership begins with a conversation. Whether you are ready to onboard, require a bespoke enterprise solution, or have technical questions for our team, we're ready to connect. Fill out the form below, and our integration specialists will be in touch.
          </p>
        </div>

        <Form {...form}>
          <form
            action={formAction}
            className="mt-12 space-y-6"
            onSubmit={form.handleSubmit(() => {
                const formData = new FormData();
                const data = form.getValues();
                Object.keys(data).forEach(key => {
                    formData.append(key, (data as any)[key]);
                });
                formAction(formData);
            })}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Jabu Nkosi" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Business Email</FormLabel>
                    <FormControl>
                      <Input placeholder="you@yourcompany.co.za" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Name (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Safari Supply Online" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Please tell us a bit about your business, your estimated monthly transaction volume, and any specific requirements or questions you have."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" size="lg" disabled={formState.isSubmitting}>
              {formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit Inquiry
            </Button>
          </form>
        </Form>
      </div>
    </section>
  );
}
