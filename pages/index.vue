<template>
    <div>Index
        <Button type="button" variant="outline" @click="logOut">Logout</Button>
    </div>
</template>

<script setup lang="ts">
const { user,clear } = useUserSession()

const logOut = async () => {
    // Assuming you have access to 'useRequestEvent' composable for req/res
    await clear()
    navigateTo('/auth/login')
}

</script>