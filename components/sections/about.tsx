"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

type AboutSectionProps = {
  isVisible: boolean
  setSectionRef: (id: string, element: HTMLElement | null) => void
  bioOpen: boolean
  setBioOpen: (open: boolean) => void
}

export function AboutSection({ isVisible, setSectionRef }: AboutSectionProps) {
  const imageRef = useRef<HTMLDivElement>(null)
  const [imageScale, setImageScale] = useState(false)

  useEffect(() => {
    if (!imageRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setImageScale(true); observer.disconnect() } },
      { threshold: 0.3 },
    )
    observer.observe(imageRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="chi-siamo"
      ref={(element) => setSectionRef("chi-siamo", element)}
      style={{ background: "radial-gradient(ellipse at 20% 60%, #161616 0%, #111111 60%, #0A0A0A 100%)" }}
      className={`bg-card py-20 transition-all duration-700 sm:py-28 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div
            ref={imageRef}
            className={`transition-transform duration-1000 ${imageScale ? "scale-105" : "scale-100"}`}
            style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
          >
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] overflow-hidden rounded-sm border border-border bg-secondary">
              <Image src="/turin danza2.0/chisiamo.jpg" alt="Napoli Danza chi siamo" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
          <div className="mx-auto flex max-w-xl flex-col justify-center self-center lg:mx-0 lg:py-6">
            <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-primary uppercase">CHI SIAMO</p>
            <h2 className="mb-5 font-serif text-4xl font-bold text-foreground sm:text-5xl">Asd Turin Dance Academy 2.0 nasce dalla passione per la danza</h2>
            <div className="space-y-4 text-lg leading-relaxed text-pretty text-foreground">
              <p>Asd Turin Dance Academy 2.0 nasce dalla passione per la danza e dal desiderio di creare uno spazio dove bambini, ragazzi e adulti possano esprimersi, crescere e divertirsi attraverso il movimento.</p>
              <p>La nostra scuola offre un ambiente accogliente e dinamico, dove ogni allievo viene seguito con attenzione nel proprio percorso, indipendentemente dallet&agrave; o dal livello di esperienza. Crediamo che la danza sia molto pi&ugrave; di una disciplina: &egrave; un linguaggio universale che aiuta a sviluppare fiducia, coordinazione, creativit&agrave; e spirito di squadra.</p>
              <p>Dalle Danze Caraibiche al Tango Argentino, dallHip Hop alla Break Dance e alle discipline urban, proponiamo corsi pensati per chi desidera imparare, migliorarsi e vivere la danza come una vera passione.</p>
              <p>Ogni lezione &egrave; unoccasione per mettersi in gioco, fare nuove amicizie e condividere emozioni in un ambiente positivo e stimolante.</p>
              <div className="pt-4">
                <h3 className="mb-3 font-serif text-2xl font-bold text-foreground">Perch&eacute; scegliere Turin Dance Academy 2.0</h3>
                <ul className="space-y-2">
                  <li>Corsi per bambini, ragazzi e adulti</li>
                  <li>Insegnanti qualificati e appassionati</li>
                  <li>Ambiente inclusivo e familiare</li>
                  <li>Percorsi per principianti e livelli avanzati</li>
                  <li>Spettacoli, eventi e momenti di condivisione durante lanno</li>
                </ul>
              </div>
              <p>Entra a far parte della nostra grande famiglia e scopri il piacere di ballare insieme a noi.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
