<template>
  <div v-if="product">
    <p>Product id: {{ productId }}</p>
    <p>CartItems: {{ cartItems.length }}</p>
    <p>ItemAlreadyInCart: {{ alreadyInCart }}</p>
    <p>user email: {{ user?.email || 'not logged in!' }}</p>
    <div class="img-wrap">
      <img :src="product.imageUrl" />
    </div>
    <div class="product-details">
      <h1>{{ product.name }}</h1>
      <h3 class="price">{{ product.price }}</h3>
      <button v-if="user && !alreadyInCart" :class="{'btn-disabled': alreadyInCart}" :disabled="alreadyInCart" @click="addToCart" class="add-to-cart">Add to cart</button>
      <button v-if="!user" @click="signIn" class="sign-in">Sign in to add to cart</button>
      <button v-if="user && alreadyInCart" class="sign-in">Item is already in cart</button>
    </div>
  </div>
  <div v-else>
    <NotFoundPage />
  </div>
</template>

<script>
import NotFoundPage from './NotFoundPage.vue'
import axios from 'axios';
import { getAuth, sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink } from 'firebase/auth';

export default {
  name: "ProductDetailPage",
  components: {
    NotFoundPage
  },
  props: ['user'],
  data() {
    return {
      product: {},
      cartItems: [],
    }
  },
  computed: {
    productId() {
      return this.$route.params.productId;
    },
    alreadyInCart() {
      return this.cartItems.some(item => item.id === this.productId);
    }
  },
  watch: {
    async user(newUserValue) {
      if (newUserValue) {
        const cartResponse = await axios.get(`/api/users/${newUserValue.uid}/cart`);
        this.cartItems = cartResponse.data;  
      }
    }
  },
  async created() {
    console.log('CREATED HOOK :>> STARTS HERE');
    const auth = getAuth()
    if (isSignInWithEmailLink(auth, window.location.href)) {
      const email = window.localStorage.getItem('emailForSignIn')
      await signInWithEmailLink(auth, email, window.location.href)
      alert('Successfully signed in!')
      window.localStorage.removeItem('emailForSignIn')
    }
    console.log('isSignInWithEmailLink :>> ', isSignInWithEmailLink(auth, window.location.href));
    console.log('email :>> ', window.localStorage.getItem('emailForSignIn'));
    console.log('auth :>> ', auth);

    const productResponse = await axios.get(`/api/products/${this.$route.params.productId}`);
    this.product = productResponse.data;

    if (this.user) {
      const cartResponse = await axios.get(`/api/users/${this.user.uid}/cart`);
      this.cartItems = cartResponse.data;  
    }
    console.log('CREATED HOOK :>> ENDS HERE');
  },
  methods: {
    async addToCart() {
      await axios.post(`/api/users/${this.user.uid}/cart`, { id: this.$route.params.productId });
      alert('Product item has been added to cart!');
    },
    async signIn() {
      const email = prompt('Please enter your email to sign-in:');

      if (!email) return;

      const auth = getAuth();

      const actionCodeSettings = {
        url: `${process.env.VUE_APP_FIREBASE_AUTH_REDIRECT_URL}/products/${this.$route.params.productId}`,
        handleCodeInApp: true,
      };

      console.log('Sending email link to:', email);
      console.log('Action code settings:', actionCodeSettings);
      console.log('Firebase project:', auth.app.options.projectId);
      console.log('Firebase auth domain:', auth.app.options.authDomain);

      try {
        const result = await sendSignInLinkToEmail(
          auth,
          email,
          actionCodeSettings
        );

        console.log('Firebase email request completed:', result);

        window.localStorage.setItem('emailForSignIn', email);

        alert('A login link was sent to the email you provided');

      } catch (error) {
        console.error('Firebase error code:', error.code);
        console.error('Firebase error message:', error.message);
      }
    }

  }
}
</script>