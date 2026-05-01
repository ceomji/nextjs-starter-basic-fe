"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export const ShowcaseSelect = () => (
  <Select>
    <SelectTrigger className="w-48">
      <SelectValue placeholder="Pick a framework" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="next">Next.js</SelectItem>
      <SelectItem value="remix">Remix</SelectItem>
      <SelectItem value="astro">Astro</SelectItem>
      <SelectItem value="sveltekit">SvelteKit</SelectItem>
    </SelectContent>
  </Select>
)
