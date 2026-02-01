<script>
import axios from "axios";

export default {
  data() {
    return {
      contacts: {},
      form: {
        email: "",
        description: "",
      },
      errors: {}, // validation errors
      successMessage: "", // success msg
    };
  },
  methods: {
    async getContacts(url = "/api/contacts") {
      const {data} = await axios.get(url);
      this.contacts = data;
    },
    async submitContact() {
      this.errors = {};
      this.successMessage = "";
      try {
        const res = await axios.post("/api/contacts", this.form);

        // success
        this.successMessage = "Contact request sent successfully ✅";

        // reset form
        this.form = {
          email: "",
          description: "",
        };

        // redirect after 2 seconds
        setTimeout(() => {
          this.$router.push("/posts");
        }, 2000);
      } catch (error) {
        if (error.response && error.response.status === 422) {
          this.errors = error.response.data.errors;
        }
      }
    },
  },
  mounted() {
    this.getContacts();
  },
};
</script>

<template>
  <div class="max-w-4xl mx-auto p-4">
    <h1 class="text-3xl font-bold">Contact US</h1>
    <p>Please feel free to contact us</p>

    <!-- SUCCESS MESSAGE -->
    <div v-if="successMessage" class="bg-green-100 text-green-700 p-3 my-4 rounded-md">
      {{ successMessage }}
    </div>

    <form
      class="p-2 rounded-md border-amber-950 shadow-2xs"
      @submit.prevent="submitContact"
    >
      <div class="m-4">
        <input
          type="text"
          v-model="form.email"
          class="w-full p-2 rounded-2xl border border-amber-200 focus:outline-none focus:ring focus:ring-amber-500"
          placeholder="Email.."
        />
        <!-- ERROR -->
        <p v-if="errors.email" class="text-red-600 text-sm mt-1">
          {{ errors.email[0] }}
        </p>
      </div>
      <div class="m-4">
        <textarea
          v-model="form.description"
          class="w-full p-2 rounded-2xl border border-amber-200 focus:outline-none focus:ring focus:ring-amber-500"
          placeholder="Please write your requirement..."
        ></textarea>

        <!-- ERROR -->
        <p v-if="errors.description" class="text-red-600 text-sm mt-1">
          {{ errors.description[0] }}
        </p>
      </div>
      <div class="m-4">
        <button
          type="submit"
          class="p-2 border bg-indigo-500 rounded-md hover:bg-amber-300"
        >
          Submit
        </button>
      </div>
    </form>

    <div v-for="(contact, index) in contacts.data">
      <h3 class="mb-2 text-gray-400">{{ contact.email }}</h3>
      <p class="mb-2 text-gray-500">{{ contact.description }}</p>
    </div>
  </div>
</template>
