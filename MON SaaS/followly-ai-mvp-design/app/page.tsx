import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Zap, Clock, Mail, ArrowRight } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Mail className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold">Followly.ai</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground">
              Tarifs
            </Link>
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Connexion
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Essai gratuit</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm">
            <Zap className="h-4 w-4 text-chart-1" />
            <span className="text-muted-foreground">Généré par IA en 30 secondes</span>
          </div>
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight lg:text-6xl">
            Transformez vos appels en emails de suivi professionnels
          </h1>
          <p className="mb-8 text-pretty text-lg text-muted-foreground lg:text-xl">
            Followly.ai génère automatiquement des emails de suivi personnalisés après chaque call commercial. Gagnez du
            temps, restez professionnel, convertissez plus.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto">
                Commencer gratuitement
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              Voir la démo
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            14 jours gratuits · Sans carte bancaire · Annulation à tout moment
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-muted/30 py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Pourquoi Followly.ai ?</h2>
            <p className="text-lg text-muted-foreground">Simple, rapide, efficace. Tout ce dont vous avez besoin.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <Clock className="mb-4 h-10 w-10 text-chart-1" />
                <CardTitle>Gagnez du temps</CardTitle>
                <CardDescription>
                  Générez un email de suivi professionnel en 30 secondes au lieu de 15 minutes
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Mail className="mb-4 h-10 w-10 text-chart-2" />
                <CardTitle>Emails personnalisés</CardTitle>
                <CardDescription>
                  Chaque email est adapté au contexte de votre call et au profil de votre prospect
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Zap className="mb-4 h-10 w-10 text-chart-3" />
                <CardTitle>Conversion optimisée</CardTitle>
                <CardDescription>
                  Des formulations testées et optimisées pour augmenter vos taux de réponse
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Comment ça marche ?</h2>
            <p className="text-lg text-muted-foreground">3 étapes simples pour des emails parfaits</p>
          </div>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  1
                </div>
              </div>
              <h3 className="mb-2 font-semibold">Notez les points clés</h3>
              <p className="text-sm text-muted-foreground">
                Ajoutez les informations importantes de votre call en quelques lignes
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  2
                </div>
              </div>
              <h3 className="mb-2 font-semibold">L'IA génère l'email</h3>
              <p className="text-sm text-muted-foreground">
                Notre IA crée un email professionnel et personnalisé en 30 secondes
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  3
                </div>
              </div>
              <h3 className="mb-2 font-semibold">Copiez et envoyez</h3>
              <p className="text-sm text-muted-foreground">
                Relisez, ajustez si besoin, et envoyez directement à votre prospect
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="border-t border-border bg-muted/30 py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Tarifs simples et transparents</h2>
            <p className="text-lg text-muted-foreground">Commencez gratuitement. Sans carte bancaire.</p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <Card className="relative">
              <CardHeader>
                <CardTitle>Essai gratuit</CardTitle>
                <CardDescription>Parfait pour tester</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">0€</span>
                  <span className="text-muted-foreground"> / 14 jours</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-5 w-5 text-chart-2" />
                    <span className="text-sm">10 emails générés inclus</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-5 w-5 text-chart-2" />
                    <span className="text-sm">Historique complet</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-5 w-5 text-chart-2" />
                    <span className="text-sm">Support email</span>
                  </li>
                </ul>
                <Link href="/signup" className="mt-6 block">
                  <Button variant="outline" className="w-full bg-transparent">
                    Commencer gratuitement
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="relative border-2 border-primary shadow-lg">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                Recommandé
              </div>
              <CardHeader>
                <CardTitle>Pro</CardTitle>
                <CardDescription>Pour les professionnels actifs</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">29€</span>
                  <span className="text-muted-foreground"> / mois</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-5 w-5 text-chart-2" />
                    <span className="text-sm font-medium">Emails illimités</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-5 w-5 text-chart-2" />
                    <span className="text-sm">Historique illimité</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-5 w-5 text-chart-2" />
                    <span className="text-sm">Templates personnalisés</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-5 w-5 text-chart-2" />
                    <span className="text-sm">Support prioritaire</span>
                  </li>
                </ul>
                <Link href="/signup" className="mt-6 block">
                  <Button className="w-full">Démarrer l'essai gratuit</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Tous les plans incluent 14 jours d'essai gratuit. Aucune carte bancaire requise.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="mb-4 text-3xl font-bold">Prêt à transformer vos suivis ?</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Rejoignez les freelances et consultants qui gagnent du temps chaque jour
          </p>
          <Link href="/signup">
            <Button size="lg">
              Commencer gratuitement
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
                  <Mail className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-semibold">Followly.ai</span>
              </div>
              <p className="text-sm text-muted-foreground">Emails de suivi générés par IA</p>
            </div>
            <div>
              <h4 className="mb-3 font-semibold">Produit</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#pricing" className="hover:text-foreground">
                    Tarifs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Fonctionnalités
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-semibold">Légal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    CGU
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Confidentialité
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-semibold">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Documentation
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            2024 Followly.ai. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  )
}
