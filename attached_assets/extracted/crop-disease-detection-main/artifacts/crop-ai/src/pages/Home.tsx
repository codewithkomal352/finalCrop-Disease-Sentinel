import React from 'react';
import { motion } from 'framer-motion';
import { NavbarLayout } from '@/components/layout/NavbarLayout';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { Sprout, Scan, Calculator, ShieldCheck, Leaf, CloudSun, Map } from 'lucide-react';

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <NavbarLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-24 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
              <Sprout className="w-4 h-4" />
              <span>Precision Agriculture</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-8 text-foreground">
              AI-Powered Crop Disease Detection & Yield Prediction
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Empowering farmers with machine learning. Instantly detect crop diseases from leaf images and predict your harvest yield with data-driven accuracy.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8" asChild>
                <Link href="/disease/detect">Detect Crop Disease</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8" asChild>
                <Link href="/yield/predict">Predict Crop Yield</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-muted/50 border-y border-border/50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground">Three simple steps to smarter farming.</p>
          </div>
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {[
              { title: "Upload Image", desc: "Snap a photo of a leaf or input field data.", icon: Scan },
              { title: "AI Analysis", desc: "Our models process the visual and environmental data instantly.", icon: CloudSun },
              { title: "Get Results", desc: "Receive actionable insights, remedies, and yield forecasts.", icon: ShieldCheck }
            ].map((step, i) => (
              <motion.div key={i} variants={item} className="relative p-8 rounded-2xl bg-card border shadow-sm text-center">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Supported Crops */}
      <section id="crops" className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl font-serif font-bold mb-4">Supported Crops</h2>
              <p className="text-muted-foreground text-lg">Our models are trained on diverse datasets for the most common and vital crops globally.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {['Tomato', 'Potato', 'Corn', 'Apple', 'Grape', 'Pepper'].map((crop) => (
              <div key={crop} className="flex flex-col items-center p-6 bg-muted rounded-xl border border-transparent hover:border-primary/20 transition-colors">
                <Leaf className="w-10 h-10 text-primary mb-4" />
                <span className="font-medium text-foreground">{crop}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-3xl">
          <h2 className="text-4xl font-serif font-bold mb-6 text-white">Ready to optimize your harvest?</h2>
          <p className="text-primary-foreground/80 text-lg mb-10">
            Join modern farmers using AI to protect their crops and maximize yield. Free to get started.
          </p>
          <Button size="lg" variant="secondary" className="text-lg h-14 px-8 bg-white text-primary hover:bg-white/90" asChild>
            <Link href="/register">Create Your Account</Link>
          </Button>
        </div>
      </section>
    </NavbarLayout>
  );
}