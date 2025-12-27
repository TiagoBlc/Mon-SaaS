import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, History, User, LogOut, Sparkles, Copy, Eye } from "lucide-react"

export default function HistoryPage() {
  // Mock data for demo
  const emails = [
    {
      id: 1,
      prospect: "Marie Martin",
      company: "TechCorp",
      subject: "Suite à notre échange - Automatisation de votre prospection",
      date: "2024-01-15",
      status: "Copié",
    },
    {
      id: 2,
      prospect: "Thomas Dubois",
      company: "StartupXYZ",
      subject: "Points clés de notre discussion",
      date: "2024-01-14",
      status: "Copié",
    },
    {
      id: 3,
      prospect: "Sophie Bernard",
      company: "ConsultPro",
      subject: "Prochaines étapes - Proposition commerciale",
      date: "2024-01-13",
      status: "Copié",
    },
  ]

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
            <div className="mb-8">
              <h1 className="text-3xl font-bold">Historique des emails</h1>
              <p className="mt-2 text-muted-foreground">Retrouvez tous vos emails de suivi générés</p>
            </div>

            {/* Stats Cards */}
            <div className="mb-8 grid gap-4 md:grid-cols-3">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">8</div>
                  <p className="text-sm text-muted-foreground">Emails restants</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">2</div>
                  <p className="text-sm text-muted-foreground">Générés ce mois</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-sm text-muted-foreground">Jours restants</p>
                </CardContent>
              </Card>
            </div>

            {/* Email List */}
            <div className="space-y-4">
              {emails.map((email) => (
                <Card key={email.id} className="transition-shadow hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{email.prospect}</h3>
                          <Badge variant="secondary" className="text-xs">
                            {email.company}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{email.subject}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(email.date).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          Voir
                        </Button>
                        <Button variant="outline" size="sm">
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty State (show when no emails) */}
            <Card className="hidden">
              <CardContent className="py-16 text-center">
                <Mail className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-semibold">Aucun email généré</h3>
                <p className="mb-6 text-sm text-muted-foreground">Commencez par créer votre premier email de suivi</p>
                <Link href="/dashboard">
                  <Button>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Générer un email
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
