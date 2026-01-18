<script setup lang="ts">
import Button from './components/ui/button.vue'
import Card from './components/ui/card.vue'
import CardContent from './components/ui/card-content.vue'
import CardDescription from './components/ui/card-description.vue'
import CardHeader from './components/ui/card-header.vue'
import CardTitle from './components/ui/card-title.vue'
</script>

<template>
  <div class="min-h-screen bg-background">
    <div class="container mx-auto py-10">
      <div class="flex flex-col items-center space-y-6">
        <div class="space-y-2 text-center">
          <h1 class="text-4xl font-bold">Shadcn-vue + Vite</h1>
          <p class="text-muted-foreground">
            A sample Vue 3 project with shadcn-vue components
          </p>
        </div>

        <div class="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>

        <div class="flex space-x-4">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </Button>
        </div>

        <Card class="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>
              Card description goes here
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>This is a sample card component from shadcn-vue.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
