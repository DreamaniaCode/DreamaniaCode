"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/lib/i18n/language-context";

import { submitMessage } from "@/actions/messages";

export function ContactSection() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            toast.error(t("contact.form.error") || "Please fill in all fields");
            return;
        }

        const loadId = toast.loading("Sending...");

        try {
            // 1. Save to Database
            const data = new FormData();
            data.append("name", formData.name);
            data.append("email", formData.email);
            data.append("message", formData.message);

            await submitMessage(null, data);

            // 2. Open WhatsApp
            const text = `Name: ${formData.name}%0AEmail: ${formData.email}%0A%0A${formData.message}`;
            const whatsappUrl = `https://wa.me/212707031614?text=${text}`;
            window.open(whatsappUrl, '_blank');

            toast.dismiss(loadId);
            toast.success(t("contact.form.success") || "Message sent! Opening WhatsApp...");
            setFormData({ name: "", email: "", message: "" });
        } catch (error) {
            toast.dismiss(loadId);
            toast.error("Failed to save message, but opening WhatsApp...");
            // Fallback to WhatsApp even if DB fails
            const text = `Name: ${formData.name}%0AEmail: ${formData.email}%0A%0A${formData.message}`;
            const whatsappUrl = `https://wa.me/212707031614?text=${text}`;
            window.open(whatsappUrl, '_blank');
        }
    };

    return (
        <section id="contact" className="py-24">
            <div className="container px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-start">

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                                {t("contact.title")}
                            </span>
                        </h2>
                        <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                            {t("contact.subtitle")}
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                    <Mail className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">{t("contact.email")}</h3>
                                    <p className="text-muted-foreground">contact@dreamaniacode.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                    <Phone className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">{t("contact.call")}</h3>
                                    <p className="text-muted-foreground">+212 707-031614</p>
                                    <Button variant="link" className="p-0 h-auto text-green-600 hover:text-green-700 font-normal" asChild>
                                        <a href="https://wa.me/212707031614" target="_blank" rel="noopener noreferrer">
                                            {t("contact.chat_whatsapp")}
                                        </a>
                                    </Button>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                    <MapPin className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">{t("contact.location")}</h3>
                                    <p className="text-muted-foreground">{t("contact.location_desc")}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <Card className="border-primary/10 shadow-lg">
                        <CardHeader>
                            <CardTitle>{t("contact.form.title")}</CardTitle>
                            <CardDescription>
                                {t("contact.form.desc")}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">{t("contact.form.name") || "Name"}</Label>
                                    <Input
                                        id="name"
                                        placeholder={t("contact.form.name_placeholder") || "Your name"}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">{t("contact.form.email")}</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder={t("contact.form.email_placeholder")}
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="message">{t("contact.form.message")}</Label>
                                    <Textarea
                                        id="message"
                                        placeholder={t("contact.form.message_placeholder")}
                                        className="min-h-[150px]"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                    />
                                </div>
                                <Button type="submit" className="w-full group">
                                    {t("contact.form.send")}
                                    <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
