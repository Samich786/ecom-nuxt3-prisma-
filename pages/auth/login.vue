
<template>
    <div class="flex items-center justify-center min-h-screen">
        <Card class="w-full max-w-md">
          <CardHeader>
            <CardTitle class="text-2xl">
              Login
            </CardTitle>
            <CardDescription>
              Enter your email below to login to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
              <form @submit.prevent="onSubmit">
            <div class="grid gap-4">
              <div class="grid gap-2">
                <Label for="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  v-model="form.email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div class="grid gap-2">
                <div class="flex items-center">
                  <Label for="password">Password</Label>
                  <!-- <a href="#" class="ml-auto inline-block text-sm underline">
                    Forgot your password?
                  </a> -->
                </div>
                <Input id="password" type="password" v-model="form.password" required />
              </div>
              <Button type="submit" :disabled="isLoading" class="w-full">
                Login
              </Button>
              <Button variant="outline" type="button" class="w-full" @click="onGitLogin">
                  Login with GitHub
                </Button>
            </div>
            <div class="mt-4 text-center text-sm">
                Don't have an account?
                <NuxtLink to="/auth/register" class="underline text-gray-500">
                    Sign Up
                </NuxtLink>
            </div>
        </form>
          </CardContent>
        </Card>
    </div>
</template>
<script setup lang="ts">
import userStore from '~/composables/userStore';


type formData = {
    email: string;
    password: string;
}

const form = ref<formData>({
    email: '',
    password: '',
})

const { showError, showMessage, toggleLoading, isLoading } = userStore()
const onSubmit = async () => {
  try{
    toggleLoading(true)
    const res = await $fetch('/api/auth/login', {
      method: 'POST',
      body: form.value
    })
    navigateTo('/')
    
  }catch(e: any){    
    showError(e)
  } finally {
    toggleLoading(false)
  }
}
const onGitLogin = () => {
    window.location.href='/api/auth/github'
}
</script>
