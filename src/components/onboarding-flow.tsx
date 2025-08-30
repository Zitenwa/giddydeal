"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Check, Edit, Sparkles, User, Heart, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "./ui/badge"

const categories = ["Food", "Entertainment", "Shopping", "Wellness", "Travel", "Beauty"]

export function OnboardingFlow() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [name, setName] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [dealPreference, setDealPreference] = useState("balanced")

  const totalSteps = 4

  const handleNext = () => setStep((prev) => Math.min(prev + 1, totalSteps))
  const handleBack = () => setStep((prev) => Math.max(prev - 1, 0))

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }
  
  const finishOnboarding = () => {
    router.push("/")
  }

  const renderStep = () => {
    switch (step) {
      case 0: // Welcome
        return (
          <div className="text-center">
            <Sparkles className="mx-auto h-12 w-12 text-primary" />
            <CardTitle className="mt-4 text-2xl">Welcome to GiddyGo!</CardTitle>
            <CardDescription className="mt-2">Let's personalize your deal experience. It'll only take a moment.</CardDescription>
          </div>
        )
      case 1: // Name
        return (
            <div>
                <CardHeader className="items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <User className="h-6 w-6 text-primary" />
                    </div>
                </CardHeader>
                <CardTitle className="text-center text-2xl">What should we call you?</CardTitle>
                <CardDescription className="text-center mt-2">A nickname works great!</CardDescription>
                <div className="mt-6">
                    <Input placeholder="e.g., Alex" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
            </div>
        )
      case 2: // Categories
        return (
            <div>
                <CardHeader className="items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <Heart className="h-6 w-6 text-primary" />
                    </div>
                </CardHeader>
                <CardTitle className="text-center text-2xl">What are you into?</CardTitle>
                <CardDescription className="text-center mt-2">Select a few categories to get started.</CardDescription>
                <div className="mt-6 grid grid-cols-2 gap-4">
                    {categories.map((category) => (
                    <div key={category} className="flex items-center space-x-2 rounded-md border p-4 hover:bg-accent/50">
                        <Checkbox id={category} checked={selectedCategories.includes(category)} onCheckedChange={() => toggleCategory(category)} />
                        <label htmlFor={category} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            {category}
                        </label>
                    </div>
                    ))}
                </div>
            </div>
        )
      case 3: // Deal Preference
        return (
            <div>
                <CardHeader className="items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <Star className="h-6 w-6 text-primary" />
                    </div>
                </CardHeader>
                <CardTitle className="text-center text-2xl">What kind of deals excite you?</CardTitle>
                <CardDescription className="text-center mt-2">This helps us find the perfect match.</CardDescription>
                <RadioGroup defaultValue="balanced" className="mt-6 space-y-4" value={dealPreference} onValueChange={setDealPreference}>
                    <div className="flex items-center space-x-2 rounded-md border p-4 hover:bg-accent/50">
                        <RadioGroupItem value="discount" id="discount" />
                        <Label htmlFor="discount">Deepest Discounts</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded-md border p-4 hover:bg-accent/50">
                        <RadioGroupItem value="premium" id="premium" />
                        <Label htmlFor="premium">Premium Experiences</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded-md border p-4 hover:bg-accent/50">
                        <RadioGroupItem value="balanced" id="balanced" />
                        <Label htmlFor="balanced">A Bit of Both</Label>
                    </div>
                </RadioGroup>
            </div>
        )
      case 4: // Summary
        return (
            <div>
                <CardHeader className="items-center">
                     <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10">
                        <Check className="h-6 w-6 text-green-500" />
                    </div>
                </CardHeader>
                <CardTitle className="text-center text-2xl">Ready to go, {name || "friend"}?</CardTitle>
                <CardDescription className="text-center mt-2">Here's a summary of your preferences.</CardDescription>
                <div className="mt-6 space-y-4 text-sm">
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Name</span>
                        <span className="font-medium">{name} <Button variant="ghost" size="sm" className="h-auto p-1" onClick={() => setStep(1)}><Edit className="h-3 w-3"/></Button></span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Categories</span>
                        <span className="font-medium flex flex-wrap gap-1 justify-end">{selectedCategories.map(c => <Badge key={c}>{c}</Badge>)} <Button variant="ghost" size="sm" className="h-auto p-1" onClick={() => setStep(2)}><Edit className="h-3 w-3"/></Button></span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Deal Style</span>
                        <span className="font-medium capitalize">{dealPreference} <Button variant="ghost" size="sm" className="h-auto p-1" onClick={() => setStep(3)}><Edit className="h-3 w-3"/></Button></span>
                    </div>
                </div>
            </div>
        )
      default:
        return null
    }
  }

  return (
    <Card className="w-full max-w-lg shadow-2xl">
      <CardHeader>
        <Progress value={(step / totalSteps) * 100} className="w-full" />
      </CardHeader>
      <CardContent className="min-h-[350px] flex items-center justify-center">
        <AnimatePresence mode="wait">
            <motion.div
                key={step}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="w-full"
            >
                {renderStep()}
            </motion.div>
        </AnimatePresence>
      </CardContent>
      <CardFooter className="flex justify-between">
        {step > 0 && <Button variant="outline" onClick={handleBack}>Back</Button>}
        {step < totalSteps && <Button onClick={handleNext}>
            {step === 0 ? "Get Started" : "Continue"} <ArrowRight className="ml-2 h-4 w-4" />
        </Button>}
        {step === totalSteps && <Button onClick={finishOnboarding} className="bg-green-500 hover:bg-green-600">
            All Set, Let's Go! <Sparkles className="ml-2 h-4 w-4" />
        </Button>}
      </CardFooter>
    </Card>
  )
}
