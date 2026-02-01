<script>
// import Posts from "./components/Posts.vue";

// export default {
//   components: { Posts },
// };
</script>
<template>
  <div>
    <!-- Navigation bar -->
    <nav class="p-4 bg-gray-800 text-white flex gap-4">
      <router-link to="/posts">Posts</router-link>
      <router-link to="/about">About</router-link>
    </nav>

    <!-- Route content here -->
    <router-view />
  </div>
</template>
