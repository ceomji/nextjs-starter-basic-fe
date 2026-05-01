"use client"

import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export const ShowcaseSonner = () => (
  <Button
    variant="outline"
    onClick={() =>
      toast("Event has been created", {
        description: "Friday, February 10, 2024 at 5:57 PM",
        action: {
          label: "Undo",
          onClick: () => {},
        },
      })
    }
  >
    Show toast
  </Button>
)
