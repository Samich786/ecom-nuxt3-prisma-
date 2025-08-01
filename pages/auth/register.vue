<template>
    <div class="flex items-center justify-center min-h-screen">

        <Card class="w-full max-w-md">
          <CardHeader>
            <CardTitle class="text-2xl">
              Register
            </CardTitle>
            <CardDescription>
              Enter your information below to register to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
              <form @submit.prevent="onSubmit">
            <div class="grid gap-4">
                    <div class="grid gap-2">
                      <Label for="name">Name</Label>
                      <Input
                        id="name"
                        type="text"
                        v-model="form.name"
                      />
                    </div>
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
                      </div>
                      <Input id="password" type="password" v-model="form.password" required />
                    </div>
                    <Button type="submit" :disabled="loading" class="w-full">
                      Register
                    </Button>
                    <Button type="button" variant="outline" class="w-full" @click="onGitLogin">
                        Login with GitHub
                    </Button>
                </div>
                <div class="mt-4 text-center text-sm">
                    Already have an account?
                    <NuxtLink to="/auth/login" class="underline text-gray-500">
                        Sign In
                    </NuxtLink>
                </div>
            </form>
          </CardContent>
        </Card>
    </div>
</template>
<script setup lang="ts">
type FormData = {
    name: string;
    email: string;
    password: string;
}

const form = ref<FormData>({
    name: '',
    email: '',
    password: '',
})

const router = useRouter()
const loading = ref(false)
const onSubmit = async () => {
  try{
    loading.value = true
    const res = await $fetch('/api/auth/register', {
      method: 'POST',
      body:form.value
    })
    router.push('/auth/login')
  }catch (error) {
    console.error('Registration failed:', error)
  }finally {
    loading.value = false
  }
}
const onGitLogin = () => {
    window.location.href='/api/auth/github'
}
</script>
