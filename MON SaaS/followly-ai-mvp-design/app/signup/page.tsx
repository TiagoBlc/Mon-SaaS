import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail } from "lucide-react"

export default function SignupPage() {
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
        </div>
      </header>

      {/* Signup Form */}
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Créer un compte</CardTitle>
            <CardDescription>Commencez votre essai gratuit de 14 jours</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom complet</Label>
                <Input id="name" type="text" placeholder="Jean Dupont" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email professionnel</Label>
                <Input id="email" type="email" placeholder="vous@entreprise.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input id="password" type="password" required />
                <p className="text-xs text-muted-foreground">Minimum 8 caractères</p>
              </div>
              <Button type="submit" className="w-full">
                Démarrer l'essai gratuit
              </Button>
            </form>
            <div className="mt-4 text-center text-xs text-muted-foreground">
              En créant un compte, vous acceptez nos{" "}
              <Link href="#" className="underline">
                conditions d'utilisation
              </Link>{" "}
              et notre{" "}
              <Link href="#" className="underline">
                politique de confidentialité
              </Link>
            </div>
            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">Déjà un compte ? </span>
              <Link href="/login" className="font-medium text-foreground hover:underline">
                Se connecter
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
