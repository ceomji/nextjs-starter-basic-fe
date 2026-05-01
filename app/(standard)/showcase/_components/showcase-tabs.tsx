"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const ShowcaseTabs = () => (
  <Tabs defaultValue="tab1" className="w-80">
    <TabsList>
      <TabsTrigger value="tab1">Account</TabsTrigger>
      <TabsTrigger value="tab2">Password</TabsTrigger>
      <TabsTrigger value="tab3">Notifications</TabsTrigger>
    </TabsList>
    <TabsContent value="tab1">
      <p className="text-sm text-muted-foreground p-2">Manage your account settings here.</p>
    </TabsContent>
    <TabsContent value="tab2">
      <p className="text-sm text-muted-foreground p-2">Change your password and security options.</p>
    </TabsContent>
    <TabsContent value="tab3">
      <p className="text-sm text-muted-foreground p-2">Configure how you receive notifications.</p>
    </TabsContent>
  </Tabs>
)
