import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, History, User, LogOut, Sparkles } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Mail className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold">Followly.ai</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <Sparkles className="mr-2 h-4 w-4" />
                Nouveau
              </Button>
            </Link>
            <Link href="/history">
              <Button variant="ghost" size="sm">
                <History className="mr-2 h-4 w-4" />
                Historique
              </Button>
            </Link>
            <Button variant="ghost" size="sm">
              <User className="mr-2 h-4 w-4" />
              Profil
            </Button>
            <Button variant="ghost" size="sm">
              <LogOut className="h-4 w-4" />
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-6 py-12">
          <div className="mx-auto max-w-4xl">
            {/* Trial Banner */}
            <Card className="mb-8 border-chart-1 bg-chart-1/10">
              <CardContent className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium">Essai gratuit actif</p>
                  <p className="text-sm text-muted-foreground">Il vous reste 12 jours et 8 emails gratuits</p>
                </div>
                <Button variant="outline">Passer à Pro</Button>
              </CardContent>
            </Card>

            {/* Form Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-chart-1" />
                  Générer un email de suivi
                </CardTitle>
                <CardDescription>
                  Remplissez les informations de votre call et laissez l'IA créer votre email
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="prospect-name">Nom du prospect</Label>
                      <Input id="prospect-name" type="text" placeholder="Marie Martin" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Entreprise</Label>
                      <Input id="company" type="text" placeholder="TechCorp" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="call-context">Contexte du call</Label>
                    <Textarea
                      id="call-context"
                      placeholder="Ex: Premier appel découverte. Marie cherche une solution pour automatiser la prospection. Budget: 5K€/mois. Timeline: 2 mois."
                      rows={4}
                    />
                    <p className="text-xs text-muted-foreground">
                      Décrivez les points clés: besoins, budget, timeline, objections, prochaines étapes...
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="next-steps">Prochaines étapes proposées</Label>
                    <Input id="next-steps" type="text" placeholder="Ex: Démo produit mardi prochain" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tone">Ton de l'email (optionnel)</Label>
                    <Input id="tone" type="text" placeholder="Ex: Professionnel et chaleureux" />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Générer l'email
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Result Preview (Hidden by default, shown after generation) */}
            <Card className="mt-8 hidden">
              <CardHeader>
                <CardTitle>Votre email de suivi</CardTitle>
                <CardDescription>Relisez, modifiez si besoin, puis copiez pour l'envoyer</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">OBJET</Label>
                    <p className="mt-1 font-medium">Suite à notre échange - Automatisation de votre prospection</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">CORPS DU MESSAGE</Label>
                    <div className="mt-2 rounded-lg border border-border bg-muted/50 p-4 text-sm leading-relaxed">
                      <p className="mb-3">Bonjour Marie,</p>
                      <p className="mb-3">
                        Merci pour notre échange aujourd'hui. J'ai bien noté votre besoin d'automatiser votre processus
                        de prospection avec un budget de 5K€/mois.
                      </p>
                      <p className="mb-3">
                        Comme discuté, je vous propose une démo personnalisée mardi prochain pour vous montrer comment
                        notre solution peut répondre à vos objectifs.
                      </p>
                      <p className="mb-3">Cordialement,</p>
                      <p>Votre nom</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button className="flex-1">
                      <Mail className="mr-2 h-4 w-4" />
                      Copier l'email
                    </Button>
                    <Button variant="outline">Régénérer</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
