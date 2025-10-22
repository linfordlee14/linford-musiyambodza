"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { personalInfo, achievements } from "@/lib/portfolio-data";

export default function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {personalInfo.tagline}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Professional Background</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  As the <strong>Founder & CEO of {personalInfo.company}</strong>, 
                  I specialize in delivering comprehensive IT consulting services 
                  that span web development, cybersecurity, and data analytics.
                </p>
                <p className="text-muted-foreground">
                  I completed the intensive <strong>ALX Africa Data Science Programme</strong> in 
                  partnership with Explore AI Academy, where I mastered SQL, Python, 
                  Power BI, Tableau, and cloud computing.
                </p>
                <p className="text-muted-foreground">
                  My approach combines technical expertise with a passion for solving 
                  real-world problems, from healthcare technology to conservation innovation.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Mission & Values</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  <strong>"{personalInfo.bio}"</strong>
                </p>
                <div className="space-y-2">
                  <div className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span className="text-muted-foreground">Data-driven decision making</span>
                  </div>
                  <div className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span className="text-muted-foreground">Security-first mindset</span>
                  </div>
                  <div className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span className="text-muted-foreground">Innovation and continuous learning</span>
                  </div>
                  <div className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span className="text-muted-foreground">Real-world impact through technology</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Key Achievements</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="text-4xl mb-3">{achievement.icon}</div>
                    <h4 className="font-bold mb-2">{achievement.title}</h4>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">{achievement.date}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
