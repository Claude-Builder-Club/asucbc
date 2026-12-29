"use client";

import { useState } from "react";
import PageShell from "../components/ui/PageShell";
import {
  Heading,
  Text,
  Label,
  Input,
  Textarea,
  Button,
  Card,
  Container,
} from "../components/ui";

interface ContactFormData {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  company: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );

  const validate = () => {
    const newErrors: ContactFormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    const trimmedEmail = formData.email.trim();

    if (!trimmedEmail) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setErrors({});
    setSubmitStatus("idle");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const body = new FormData();
      body.append("name", formData.name.trim());
      body.append("email", formData.email.trim());
      body.append("company", formData.company.trim());
      body.append("subject", formData.subject.trim());
      body.append("message", formData.message.trim());

      const response = await fetch("/api/contact", {
        method: "POST",
        body,
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData(initialFormData);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Contact form submission failed", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell>
      <Container size="md" animate className="!px-0">
        <div className="mb-6 short:mb-4 xshort:mb-3 text-center space-y-3 short:space-y-1.5 xshort:space-y-1">
          <Heading
            level="h1"
            animate={false}
            className="md:!text-5xl short:!text-4xl xshort:!text-3xl"
          >
            Contact Our Team
          </Heading>
          <Text variant="secondary" className="text-balance lg:text-lg short:text-base">
            Ask about sponsorships and partnerships, or get help with
            membership, Claude Pro or API credits.
          </Text>
        </div>

        {submitStatus === "success" ? (
          <Card animated={false} gradient className="text-center">
            <div role="status" className="py-6">
              <Heading
                level="h3"
                animate={false}
                className="mb-2 short:!text-2xl"
              >
                Message received!
              </Heading>
              <Text variant="secondary" className="mb-6">
                Thanks for reaching out. We&apos;ll respond within 5 business days.
              </Text>
              <Button
                type="button"
                variant="secondary"
                onClick={resetForm}
                className="min-h-[44px]"
              >
                Send another message
              </Button>
            </div>
          </Card>
        ) : (
          <Card animated={false} gradient className="xshort:!p-4">
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-2 gap-5 short:gap-4 xshort:gap-3"
            >
              <div>
                <Label htmlFor="name" required>
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  error={errors.name}
                  fullWidth
                />
              </div>

              <div>
                <Label htmlFor="email" required>
                  Email
                </Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="fullname@asu.edu"
                  error={errors.email}
                  fullWidth
                />
              </div>

              <div>
                <Label htmlFor="subject" required>
                  Subject
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  error={errors.subject}
                  fullWidth
                />
              </div>

              <div>
                <Label htmlFor="company">
                  Company or Organization{" "}
                  <span className="text-xs opacity-60 font-normal">
                    (optional)
                  </span>
                </Label>
                <Input
                  id="company"
                  name="company"
                  autoComplete="organization"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company, school or club"
                  fullWidth
                />
              </div>

              <div className="lg:col-span-2">
                <Label htmlFor="message" required>
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Tell us what you need. For a project or sponsorship, include your goals and timeline."
                  error={errors.message}
                  fullWidth
                  className="!min-h-[150px] lg:!min-h-[180px] short:!min-h-[116px] xshort:!min-h-[92px]"
                />
              </div>

              {submitStatus === "error" && (
                <div
                  role="alert"
                  className="lg:col-span-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-200"
                >
                  We couldn&apos;t send your message. Please check your
                  connection or try again later.
                </div>
              )}

              <div className="lg:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Text size="sm" variant="secondary">
                  We&apos;ll respond within 5 business days.
                </Text>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[44px] shrink-0"
                >
                  {isSubmitting ? "Sending..." : "Send message"}
                </Button>
              </div>
            </form>
          </Card>
        )}
      </Container>
    </PageShell>
  );
}
