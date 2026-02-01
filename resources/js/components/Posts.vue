<script>
import axios from "axios";
export default {
  data() {
    return {
      posts: {},
      form: {
        title: "",
        content: "",
      },
      editMode: false,
      editId: null,
    };
  },
  methods: {
    async fetchPosts(url = "/api/posts") {
      const { data } = await axios.get(url);
      this.posts = data;
    },
    async savePost() {
      if (this.editMode) {
        await axios.put(`/api/posts/${this.editId}`, this.form);
        this.editMode = false;
        this.editId = "";
      } else {
        await axios.post("/api/posts", this.form);
      }
      this.form = {
        title: "",
        content: "",
      };
      this.fetchPosts();
      this.$router.push("/about");
    },
    editPost(post) {
      this.form = {
        title: post.title,
        content: post.content,
      };
      this.editMode = true;
      this.editId = post.id;
    },
    async deletePost(id) {
      await axios.delete(`/api/posts/${id}`);
      this.fetchPosts();
    },
  },
  mounted() {
    this.fetchPosts();
  },
};
</script>

<template>
  <div class="max-w-4xl mx-auto p-4">
    <h1 class="text-3xl font-bold mb-6">This is Posts component</h1>
    <RouterLink
      to="/contact"
      class="ml-auto p-2 text-blue-700"
      >Contact US</RouterLink
    >
    <form class="mb-6 bg-white p-4 shadow-md rounded-3xl" @submit.prevent="savePost">
      <div class="mb-4">
        <input
          type="text"
          placeholder="Title"
          v-model="form.title"
          class="w-full p-2 rounded-2xl border border-amber-200 focus:outline-none focus:ring focus:ring-amber-500"
        />
      </div>
      <div class="mb-4">
        <textarea
          placeholder="Write content here"
          v-model="form.content"
          class="w-full p-2 rounded-2xl border border-amber-200 focus:outline-none focus:ring focus:ring-amber-500"
        ></textarea>
      </div>
      <div class="mb-4">
        <button
          type="submit"
          class="p-2 border border-amber-200 bg-indigo-500 text-white rounded-md hover:bg-indigo-600"
        >
          {{ editMode ? "Update" : "Create" }}
        </button>
      </div>
    </form>

    <div
      v-for="post in posts.data"
      :key="post.id"
      class="mb-4 bg-white p-4 shadow-orange-50 rounded-md border border-amber-50 shadow-2xs"
    >
      <h1 class="text-xl font-semibold">{{ post.title }}</h1>
      <p class="text text-gray-700">{{ post.content }}</p>
      <button
        type="button"
        @click="editPost(post)"
        class="m-2 p-2 rounded-md border border-amber-700 bg-blue-500 hover:bg-blue-800 text-red-50"
      >
        Edit
      </button>
      <button
        type="button"
        @click="deletePost(post.id)"
        class="mx-1 p-2 rounded-md border border-amber-700 bg-red-500 hover:bg-red-800 text-blue-500"
      >
        Delete
      </button>
    </div>
  </div>
</template>
