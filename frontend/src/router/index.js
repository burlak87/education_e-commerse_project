import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router

// import { createRouter, createWebHashHistory } from 'vue-router'
// import { ref, computed } from 'vue'

// import HomePage from './views/home-page.vue'
// import AboutPage from './views/about-page.vue'
// import ServicesPage from './views/services-page.vue'
// import ServicesSinglePage from './views/services-single-page.vue'
// import TeamPage from './views/team-page.vue'
// import TeamSinglePage from './views/team-single-page.vue'
// import ContactPage from './views/contact-page.vue'
// import BlogPage from './views/blog-page.vue'
// import LocationsPage from './views/locations-page.vue'
// import ErrorPage from './views/error-page.vue'

// const routes = [
// 	{ name: 'Home', path: '/', component: HomePage },
//   { name: 'About', path: '/about', component: AboutPage },
//   { name: 'Services', path: '/services', component: ServicesPage },
//   { name: 'Services-Single', path: '/services/single', component: ServicesSinglePage },
//   { name: 'Team', path: '/team', component: TeamPage },
//   { name: 'Team-Single', path: '/team/single', component: TeamSinglePage },
//   { name: 'Contact', path: '/contact', component: ContactPage },
// 	{ name: 'Blog', path: '/blog', component: BlogPage },
//   { name: 'Locations', path: '/locations', component: LocationsPage },
//   { path: '/:catchAll(.*)', component: ErrorPage },
// ]

// const router = createRouter({
// 	history: createWebHashHistory(),
// 	routes,
// })

// const currentPath = ref(window.location.hash)

// window.addEventListener('hashchange', () => {
// 	currentPath.value = window.location.hash
// })

// const currentView = computed(() => {
// 	return routes[currentPath.value.slice(1) || '/'] || ErrorPage
// })

// export default router

// import { createRouter, createWebHashHistory } from 'vue-router'
// import { ref, computed } from 'vue'

// import SignInPage from './views/SignInPage.vue'
// import SignUpPage from './views/SignUpPage.vue'
// import Home from './views/Home.vue'
// import ProductList from './views/ProductList.vue'
// import ProductDetail from './views/ProductDetail.vue'
// import MyProfile from './views/MyProfile.vue'
// import AddToCart from './views/AddToCart.vue'
// import EmptyCart from './views/EmptyCart.vue'
// import ErrorPage from './views/ErrorPage.vue'
// import OrderDetails from './views/OrderDetails.vue'

// const routes = [
// 	{ name: 'Home', path: '/', component: Home },
// 	{ name: 'SignIn', path: '/signin', component: SignInPage },
// 	{ name: 'SignUp', path: '/signup', component: SignUpPage },
// 	{ name: 'ProductList', path: '/productlist', component: ProductList },
// 	{ name: 'ProductDetail', path: '/productdetail', component: ProductDetail },
// 	{ name: 'MyProfile', path: '/profile', component: MyProfile },
// 	{ name: 'OrderDetails', path: '/orderdetails', component: OrderDetails },
// 	{ name: 'AddToCart', path: '/addtocart', component: AddToCart },
// 	{ name: 'EmptyCart', path: '/emptycart', component: EmptyCart },
// 	{ path: '/:catchAll(.*)', component: ErrorPage },
// ]

// // работают 
// // Home
// // productlist
// // profile
// // orderdetails
// // addtocart
// // signUp
// // signIn

// // работают но только в строке
// // productdetail


// const router = createRouter({
// 	history: createWebHashHistory(),
// 	routes,
// })

// const currentPath = ref(window.location.hash)

// window.addEventListener('hashchange', () => {
// 	currentPath.value = window.location.hash
// })

// const currentView = computed(() => {
// 	return routes[currentPath.value.slice(1) || '/'] || ErrorPage
// })

// export default router