// Nama file: page.tsx
"use client";
import { useState } from "react";
// Pastikan Anda sudah menginstall komponen-komponen ini dari shadcn/ui atau library lain
// Contoh: npx shadcn-ui@latest add button card
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Menu,
  X,
  Phone,
  Shield,
  Wrench,
  ArrowRight,
  MessageCircle,
  Settings,
  Smartphone,
  Laptop,
  Tablet,
  Search,
  Zap,
  ThumbsUp,
  Clock,
} from "lucide-react";

export default function TeknisiGadgetLandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Nomor WhatsApp yang akan digunakan
  const contactNumber = "0899-7119-569";
  // Link WhatsApp (gunakan format 62 untuk kode negara Indonesia)
  const whatsappLink = `https://wa.me/628997119569?text=Halo, saya ingin konsultasi masalah gadget saya.`;

  const services = [
    {
      icon: Smartphone,
      title: "Servis Smartphone",
      description: "Perbaikan layar pecah, ganti baterai, mati total, masalah software untuk iPhone & Android.",
    },
    {
      icon: Laptop,
      title: "Servis Laptop & PC",
      description: "Instalasi ulang OS, upgrade SSD/RAM, perbaikan keyboard, dan servis motherboard.",
    },
    {
      icon: Tablet,
      title: "Servis Tablet",
      description: "Ahli dalam perbaikan layar, konektor charger, dan baterai untuk iPad dan tablet lainnya.",
    },
  ];

  const features = [
    {
      icon: Settings,
      title: "Teknisi Profesional",
      description: "Ditangani oleh teknisi berpengalaman lebih dari 5 tahun di bidangnya.",
    },
    {
      icon: Shield,
      title: "Garansi Servis",
      description: "Kami memberikan garansi 30-90 hari untuk setiap perbaikan yang dilakukan.",
    },
    {
      icon: Clock,
      title: "Proses Cepat",
      description: "Pengecekan bisa ditunggu dan proses perbaikan dengan estimasi waktu yang jelas.",
    },
    {
      icon: Wrench,
      title: "Sparepart Terbaik",
      description: "Menggunakan suku cadang original atau dengan kualitas setara yang terbaik.",
    },
  ];

  const howItWorks = [
    {
      icon: MessageCircle,
      title: "1. Konsultasi Gratis",
      description: "Hubungi kami via WhatsApp untuk menceritakan masalah gadget Anda.",
    },
    {
      icon: Search,
      title: "2. Diagnosa Kerusakan",
      description: "Bawa gadget Anda untuk kami cek secara menyeluruh (gratis pengecekan).",
    },
    {
      icon: Zap,
      title: "3. Proses Perbaikan",
      description: "Kami akan memperbaiki gadget Anda setelah Anda menyetujui biayanya.",
    },
    {
      icon: ThumbsUp,
      title: "4. Selesai & Bergaransi",
      description: "Gadget siap digunakan kembali, lengkap dengan garansi servis dari kami.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="text-2xl font-bold text-blue-600">
            TeknisiAhli
          </a>
          <nav className="hidden items-center space-x-8 md:flex">
            <a href="#services" className="text-sm font-medium transition-colors hover:text-blue-600">Layanan</a>
            <a href="#why-us" className="text-sm font-medium transition-colors hover:text-blue-600">Keunggulan</a>
            <a href="#how-it-works" className="text-sm font-medium transition-colors hover:text-blue-600">Alur Servis</a>
          </nav>
          <div className="flex items-center gap-4">
             <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hidden sm:block">
                <Button className="bg-blue-600 text-white shadow-md hover:bg-blue-700">
                   <MessageCircle className="mr-2 h-4 w-4" /> Hubungi Kami
                </Button>
            </a>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="border-t px-4 pb-4 pt-2 md:hidden">
            <nav className="flex flex-col space-y-2">
                <a href="#services" onClick={() => setIsMenuOpen(false)} className="block rounded-md px-3 py-2 hover:bg-gray-100">Layanan</a>
                <a href="#why-us" onClick={() => setIsMenuOpen(false)} className="block rounded-md px-3 py-2 hover:bg-gray-100">Keunggulan</a>
                <a href="#how-it-works" onClick={() => setIsMenuOpen(false)} className="block rounded-md px-3 py-2 hover:bg-gray-100">Alur Servis</a>
                 <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-blue-600 text-white shadow-md hover:bg-blue-700">
                       <MessageCircle className="mr-2 h-4 w-4" /> Hubungi Kami
                    </Button>
                </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main>
        <section className="py-16 sm:py-24">
          <div className="container mx-auto grid grid-cols-1 gap-12 px-4 text-center lg:grid-cols-2 lg:gap-16 lg:text-left">
            <div className="flex flex-col items-center justify-center lg:items-start">
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                Solusi Perbaikan Gadget <span className="text-blue-600">Cepat, Profesional, dan Terpercaya</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-gray-600">
                Punya masalah dengan Smartphone, Laptop, atau Tablet Anda? Serahkan pada ahlinya. Gratis konsultasi dan pengecekan awal!
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="w-full bg-blue-600 px-8 text-white shadow-lg hover:bg-blue-700">
                    Konsultasi via WhatsApp <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
                <div className="flex items-center justify-center gap-2 text-lg font-semibold text-gray-700">
                  <Phone className="h-5 w-5 text-blue-600" />
                  <span>{contactNumber}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <img
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4590f209-a1b7-4a0d-83b3-851de9b1efd6.png"
                alt="Teknisi ahli sedang memperbaiki komponen laptop dengan teliti di meja kerja yang terang"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="bg-white py-20">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">Layanan Perbaikan Kami</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
                Kami menangani hampir semua jenis kerusakan pada berbagai perangkat.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {services.map((service) => (
                <Card key={service.title} className="text-center transition-transform hover:-translate-y-2 hover:shadow-xl">
                  <CardHeader className="items-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                      <service.icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* How It Works Section */}
        <section id="how-it-works" className="py-20">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">Alur Servis yang Mudah & Transparan</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
                Hanya 4 langkah mudah untuk membuat gadget Anda kembali normal.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {howItWorks.map((step) => (
                <div key={step.title} className="text-center">
                  <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-blue-500 bg-white shadow-md">
                    <step.icon className="h-10 w-10 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Us Section */}
        <section id="why-us" className="bg-white py-20">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">Kenapa Memilih Kami?</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
                Kami memberikan lebih dari sekadar perbaikan, kami memberikan kepuasan.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                            <feature.icon className="h-6 w-6 text-blue-600" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">{feature.title}</h3>
                        <p className="mt-1 text-gray-600">{feature.description}</p>
                    </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="bg-blue-600 text-white">
          <div className="container mx-auto px-4 py-16 text-center">
            <h2 className="text-3xl font-extrabold">Gadget Anda Bermasalah?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
              Jangan biarkan kerusakan kecil menjadi besar. Hubungi kami sekarang untuk mendapatkan penawaran dan konsultasi gratis!
            </p>
            <div className="mt-8">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-white text-blue-600 shadow-lg hover:bg-gray-100">
                  <MessageCircle className="mr-2 h-5 w-5" /> Chat WhatsApp Sekarang
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-gray-100 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} TeknisiAhli. Hak Cipta Dilindungi.</p>
          <p className="mt-1">Bandung, Jawa Barat</p>
        </div>
      </footer>
    </div>
  );
}
